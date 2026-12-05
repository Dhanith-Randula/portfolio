import { services } from "../data";

export default function Services() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="mb-12 text-center text-3xl font-semibold text-white">
          What I do?
        </h2>
        <p className="mb-12 text-center text-lg text-white">I build modern, responsive, and user-friendly digital experiences by combining clean development practices with thoughtful design. From websites and mobile applications to intuitive UI/UX designs, I help turn ideas into functional digital products.</p>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map(({ title, items }) => (
            <article
              key={title}
              className="rounded-2xl border border-line bg-panel p-6"
            >
              <h3 className="mb-4 text-center text-lg font-medium text-white">{title}</h3>
              <ul className="space-y-2 text-sm text-muted">
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden>•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
    </section>
  );
}
