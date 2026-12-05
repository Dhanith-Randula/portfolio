import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { MdOutlineMail } from "react-icons/md";
import { profile } from "../data";

const contactItems = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: MdOutlineMail,
    external: false,
  },
  {
    label: "WhatsApp",
    value: profile.whatsapp,
    href: profile.whatsappLink,
    Icon: FaWhatsapp,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "danith-randula-drr100",
    href: profile.linkedin,
    Icon: FaLinkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "Dhanith-Randula",
    href: profile.github,
    Icon: FaGithub,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl px-6 py-24">
        <p className="text-center text-sm text-muted">Let's talk</p>
        <h2 className="mt-1 text-center text-3xl font-semibold text-white">
          Contact
        </h2>
        <p className="mx-auto mt-4 max-w-md text-center text-muted">
          Have a question or a project in mind? Feel free to reach out directly.
        </p>
        <p className="mt-2 text-center text-sm text-muted">
          Location: {profile.location}
        </p>

        <ul className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2">
          {contactItems.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="flex items-center gap-4 rounded-2xl border border-line bg-panel p-4 transition-colors hover:border-white/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-ink text-muted">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{label}</span>
                  <span className="block truncate text-sm font-medium text-white">
                    {value}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex justify-center">
          <a
            href={profile.cv}
            download="Dhanith_CV_SE.pdf"
            className="glow-on-hover inline-flex items-center justify-center gap-2 text-sm font-medium"
          >
            <FiDownload size={16} aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>
    </section>
  );
}
