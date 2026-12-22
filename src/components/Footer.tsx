import Link from "next/link";
import ExportCvButton from "@/components/ExportCvButton";
import AsciiWordmark from "@/components/motion/AsciiWordmark";
import { PROFILE } from "@/data/portfolio";

const LINKS = [
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Handbook", href: "/handbook/" },
  { label: "Contact", href: "/#contact" },
];

const LINK_CLASS =
  "w-fit py-2.5 text-ink hover:text-accent-text hover:underline decoration-accent-text underline-offset-4 transition-colors rounded";

export default function Footer() {
  return (
    <footer className="no-print bg-paper border-t border-rule overflow-hidden px-5 sm:px-8 pt-14 sm:pt-20 pb-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <p className="md:col-span-6 font-display text-[28px] sm:text-[32px] font-medium leading-tight text-ink max-w-[18ch]">
            Backend systems built for reliability and trust.
          </p>

          <nav
            aria-label="Footer"
            className="md:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-x-6 content-start md:-mt-1 font-sans text-base"
          >
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={LINK_CLASS}>
                {link.label}
              </Link>
            ))}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              LinkedIn
            </a>
            <ExportCvButton className={`${LINK_CLASS} text-left`}>Resume</ExportCvButton>
          </nav>
        </div>

        <AsciiWordmark
          text="Secure by design"
          className="mt-12 sm:mt-16 w-full max-w-2xl aspect-[7.4] block pointer-events-none select-none"
        />

        <div className="mt-8 sm:mt-10 pt-5 border-t border-rule flex flex-wrap justify-between gap-x-6 gap-y-1 font-sans text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <p>Phnom Penh, Cambodia</p>
        </div>
      </div>
    </footer>
  );
}
