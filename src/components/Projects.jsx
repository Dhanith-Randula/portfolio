import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FaGithub } from "react-icons/fa";
import {
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiExternalLink,
  FiX,
} from "react-icons/fi";
import { projects, profile } from "../data";

const INITIAL_VISIBLE = 4;
const AUTO_ADVANCE_MS = 5000;

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);

  const hasMore = projects.length > INITIAL_VISIBLE;
  const visibleProjects = showAll ? projects : projects.slice(0, INITIAL_VISIBLE);
  const images = selectedProject?.images ?? [];

  useEffect(() => {
    if (!selectedProject || images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, AUTO_ADVANCE_MS);

    return () => clearInterval(timer);
  }, [selectedProject, images.length, currentImage]);

  useEffect(() => {
    if (!selectedProject) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setSelectedProject(null);
      } else if (e.key === "ArrowRight" && images.length > 1) {
        setCurrentImage((prev) => (prev + 1) % images.length);
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, images.length]);

  function openPreview(project) {
    setSelectedProject(project);
    setCurrentImage(0);
  }

  return (
    <section id="projects" className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-center text-sm text-muted">My work</p>
      <h2 className="mb-12 mt-1 text-center text-3xl font-semibold text-white">
        Projects
      </h2>

      <ul className="divide-y divide-line border-y border-line">
        {visibleProjects.map((project) => {
          const { title, status, technologies, highlights, github, live, images: projectImages } =
            project;
          const hasPreview = Boolean(
            projectImages?.length || !live || live === "#"
          );

          return (
            <li key={title} className="flex items-start justify-between gap-4 py-6">
              <div>
                <h3 className="font-medium text-white">{title}</h3>
                <p className="mt-1 text-xs text-neutral-500">{status}</p>

                {technologies && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                {highlights && (
                  <ul className="mt-4 space-y-2 text-[13px] text-muted">
                    {highlights.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span aria-hidden>•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex shrink-0 gap-2">
                <a
                  href={github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${title} on GitHub`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#7b30e6] text-muted shadow-[0_0_10px_rgba(190,1,47,0.65)] transition-all hover:border-[#7b30e6] hover:text-white hover:shadow-[0_0_16px_rgba(190,1,47,0.95)]"
                >
                  <FaGithub size={16} />
                </a>
                {hasPreview ? (
                  <button
                    type="button"
                    onClick={() => openPreview(project)}
                    aria-label={`Preview ${title}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#be012f] text-muted shadow-[0_0_10px_rgba(190,1,47,0.65)] transition-all hover:border-[#be012f] hover:text-white hover:shadow-[0_0_16px_rgba(190,1,47,0.95)]"
                  >
                    <FiExternalLink size={16} />
                  </button>
                ) : (
                  <a
                    href={live}
                    target={live.startsWith("http") ? "_blank" : undefined}
                    rel={live.startsWith("http") ? "noreferrer" : undefined}
                    aria-label={`${title} live site`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#be012f] text-muted shadow-[0_0_10px_rgba(190,1,47,0.65)] transition-all hover:border-[#be012f] hover:text-white hover:shadow-[0_0_16px_rgba(190,1,47,0.95)]"
                  >
                    <FiExternalLink size={16} />
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-2 text-sm text-muted transition-colors hover:border-white/40 hover:text-white"
          >
            <span>{showAll ? "Show less" : "Show more projects"}</span>
            {showAll ? (
              <FiChevronUp size={16} aria-hidden="true" />
            ) : (
              <FiChevronDown size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      )}

      <p className="mt-8 text-center text-sm text-muted">
        More projects on{" "}
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="text-white underline underline-offset-4"
        >
          GitHub
        </a>
      </p>

      {selectedProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line bg-panel shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-4">
                <div>
                  <h3 id="project-modal-title" className="text-lg font-semibold text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs text-muted">{selectedProject.status}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-white hover:text-white"
                >
                  <FiX size={18} />
                </button>
              </div>

              {images.length > 0 && (
                <div className="relative bg-ink">
                  <img
                    src={images[currentImage]}
                    alt={`${selectedProject.title} screenshot ${currentImage + 1}`}
                    className="h-72 w-full object-contain sm:h-96"
                  />

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
                        }
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel/80 text-white backdrop-blur transition-colors hover:border-white"
                      >
                        <FiChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCurrentImage((prev) => (prev + 1) % images.length)
                        }
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-panel/80 text-white backdrop-blur transition-colors hover:border-white"
                      >
                        <FiChevronRight size={18} />
                      </button>

                      <div className="flex items-center justify-between border-t border-line bg-panel/60 px-6 py-2.5 text-xs text-muted">
                        <span>
                          Image {currentImage + 1} of {images.length}
                        </span>
                        <div className="flex gap-1.5">
                          {images.map((src, idx) => (
                            <button
                              key={src}
                              type="button"
                              onClick={() => setCurrentImage(idx)}
                              aria-label={`Go to image ${idx + 1}`}
                              className={`h-2 w-2 rounded-full transition-colors ${
                                idx === currentImage ? "bg-white" : "bg-line hover:bg-muted"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}

              <div className="space-y-4 px-6 py-5">
                {Array.isArray(selectedProject.description) ? (
                  <ul className="space-y-2 text-sm leading-relaxed text-muted">
                    {selectedProject.description.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span aria-hidden>•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : (
                  selectedProject.description && (
                    <p className="text-sm leading-relaxed text-muted">
                      {selectedProject.description}
                    </p>
                  )
                )}

                {selectedProject.technologies?.length > 0 && (
                  <ul className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-line bg-ink px-3 py-1 text-xs text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
