import { useEffect, useRef } from "react";
import { profile } from "../data";
import Socials from "./Socials";

const FRAME_COUNT = 238;

function getFrameSrc(index) {
  const padded = String(index + 1).padStart(3, "0");
  return `/animation%20video/ezgif-frame-${padded}.jpg`;
}

export default function Hero() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const images = new Array(FRAME_COUNT);
    let currentFrame = 0;
    let targetFrame = 0;
    let lastDrawn = -1;
    let rafId = 0;

    function drawCover(img) {
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const dx = (width - drawW) / 2;
      const dy = (height - drawH) / 2;

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(img, dx, dy, drawW, drawH);
    }

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFrameSrc(i);
      if (i === 0) {
        img.onload = () => {
          if (lastDrawn === -1) {
            drawCover(img);
            lastDrawn = 0;
          }
        };
      }
      images[i] = img;
    }

    function updateTargetFromScroll() {
      if (prefersReducedMotion) {
        targetFrame = 0;
        return;
      }
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      targetFrame = progress * (FRAME_COUNT - 1);
    }

    function tick() {
      currentFrame += (targetFrame - currentFrame) * 0.14;
      const frameIndex = Math.round(currentFrame);

      if (frameIndex !== lastDrawn) {
        const img = images[frameIndex];
        if (img && img.complete && img.naturalWidth > 0) {
          drawCover(img);
          lastDrawn = frameIndex;
        }
      }

      if (Math.abs(targetFrame - currentFrame) > 0.05) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function onScroll() {
      updateTargetFromScroll();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function onResize() {
      const idx = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(currentFrame)));
      drawCover(images[idx]);
    }

    updateTargetFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative h-[240vh]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-ink/75 backdrop-blur-sm"
        />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-3 text-lg text-muted">{profile.role}</p>
          <p className="mt-6 max-w-xl text-balance text-muted">{profile.tagline}</p>
          <div className="mt-8">
            <Socials />
          </div>
        </div>
      </div>
    </section>
  );
}
