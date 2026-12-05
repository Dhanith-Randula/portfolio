import { techStack } from "../data";

export default function TechMarquee() {
  // Duplicate the list so the loop is seamless (translates -50%).
  const loop = [...techStack, ...techStack];
  return (
    <div
      className="marquee overflow-hidden py-6"
      aria-label="Technologies I work with"
    >
      <ul className="marquee-track flex w-max gap-10">
        {loop.map(({ name, Icon }, i) => (
          <li
            key={i}
            aria-hidden={i >= techStack.length}
            className="flex items-center gap-2 text-muted"
          >
            <Icon size={22} />
            <span className="text-sm">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
