import { skillCategories } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
        <p className="text-center text-sm text-muted">Tech &amp; expertise</p>
        <h2 className="mb-12 mt-1 text-center text-3xl font-semibold text-white">
          Skills
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map(({ category, skills }) => (
            <article
              key={category}
              className="rounded-2xl border border-line bg-panel p-6"
            >
              <h3 className="mb-4 text-lg font-medium text-white">{category}</h3>
              <ul className="flex flex-wrap gap-2">
                {skills.map(({ name, Icon }) => (
                  <li
                    key={name}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-ink px-3 py-1.5 text-sm text-muted transition-colors hover:border-white/40 hover:text-white"
                  >
                    <Icon size={15} className="shrink-0" aria-hidden="true" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
    </section>
  );
}
