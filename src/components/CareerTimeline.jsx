import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { careerTimeline } from "../data";

export default function CareerTimeline() {
  return (
    <section id="career" className="mx-auto max-w-3xl px-6 py-24">
          <p className="text-center text-sm text-muted">My journey</p>
          <h2 className="mb-12 mt-1 text-center text-3xl font-semibold text-white">
            Career Timeline
          </h2>

          <ol className="relative border-l border-line pl-8 space-y-10">
            {careerTimeline.map(({ period, type, role, organization, highlights }) => {
              const Icon = type === "Experience" ? FaBriefcase : FaGraduationCap;
              return (
                <li key={`${role}-${period}`} className="relative">
                  <span
                    className="absolute -left-[45px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-line bg-panel text-muted"
                    aria-hidden="true"
                  >
                    <Icon size={12} />
                  </span>

                  <div className="rounded-2xl border border-line bg-panel p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-line bg-ink px-3 py-0.5 text-xs text-muted">
                        {type}
                      </span>
                      <time className="text-xs text-muted">{period}</time>
                    </div>

                    <h3 className="mt-3 text-lg font-medium text-white">{role}</h3>
                    <p className="text-sm text-muted">{organization}</p>

                    {highlights?.length > 0 && (
                      <ul className="mt-4 space-y-1.5 text-sm text-muted">
                        {highlights.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span aria-hidden="true">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
    </section>
  );
}
