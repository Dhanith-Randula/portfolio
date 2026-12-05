import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "career", label: "Timeline" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-4 left-1/2 z-50 -translate-x-1/2">
      <nav
        aria-label="Primary"
        className="flex gap-1 rounded-full border border-sky-400/50 bg-ink/20 p-1 backdrop-blur-lg shadow-[0_0_30px_rgba(56,189,248,0.25),inset_0_0_24px_rgba(56,189,248,0.06)]"
      >
        {links.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "page" : undefined}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              active === id
                ? "bg-white text-black"
                : "text-muted hover:text-white"
            }`}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
