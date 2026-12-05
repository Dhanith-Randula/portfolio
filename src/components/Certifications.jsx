import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiExternalLink } from "react-icons/fi";
import { certifications } from "../data";

const INITIAL_VISIBLE = 4;

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);
  const hasMore = certifications.length > INITIAL_VISIBLE;
  const visibleCertifications = showAll
    ? certifications
    : certifications.slice(0, INITIAL_VISIBLE);

  return (
    <section id="certifications" className="mx-auto max-w-3xl px-6 py-24">
      <p className="text-center text-sm text-muted">Credentials</p>
      <h2 className="mb-12 mt-1 text-center text-3xl font-semibold text-white">
        Certifications
      </h2>

      <ul className="divide-y divide-line border-y border-line">
        {visibleCertifications.map(({ name, company, credentialUrl }) => (
          <li
            key={name}
            className="flex items-center justify-between gap-4 py-5"
          >
            <div>
              <h3 className="font-medium text-white">{name}</h3>
              <p className="mt-1 text-sm text-muted">{company}</p>
            </div>
            <a
              href={credentialUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${name} credential`}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-white hover:text-white"
            >
              <FiExternalLink size={16} />
            </a>
          </li>
        ))}
      </ul>

      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-5 py-2 text-sm text-muted transition-colors hover:border-white/40 hover:text-white"
          >
            <span>{showAll ? "Show less" : "Show more certifications"}</span>
            {showAll ? (
              <FiChevronUp size={16} aria-hidden="true" />
            ) : (
              <FiChevronDown size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </section>
  );
}
