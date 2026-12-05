import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8 text-center text-sm text-muted  border-sky-400/50 bg-ink/20 backdrop-blur-lg shadow-[0_0_30px_rgba(56,189,248,0.25),inset_0_0_24px_rgba(56,189,248,0.06)]">
      <p></p>
      <p className="mt-2">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
