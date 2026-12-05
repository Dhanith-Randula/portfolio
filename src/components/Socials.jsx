import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { profile } from "../data";

const items = [
  {
    label: "GitHub",
    href: profile.github,
    Icon: FaGithub,
    neonClass:
      "border-[#7b30e6] shadow-[0_0_10px_rgba(190,1,47,0.65)] hover:border-[#be012f] hover:shadow-[0_0_16px_rgba(190,1,47,0.95)]",
  },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    Icon: FaLinkedin,
    neonClass:
      "border-[#0d65c6] shadow-[0_0_10px_rgba(13,101,198,0.65)] hover:border-[#0d65c6] hover:shadow-[0_0_16px_rgba(13,101,198,0.95)]",
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    Icon: MdOutlineMail,
    neonClass:
      "border-[#34a855] shadow-[0_0_10px_rgba(52,168,85,0.65)] hover:border-[#34a855] hover:shadow-[0_0_16px_rgba(52,168,85,0.95)]",
  },
];

export default function Socials() {
  return (
    <ul className="flex items-center gap-3">
      {items.map(({ label, href, Icon, neonClass }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className={`flex h-10 w-10 items-center justify-center rounded-full border text-muted transition-all hover:text-white ${neonClass}`}
          >
            <Icon size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
