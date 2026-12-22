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

export default function Footer() {
  return (
    <footer className="no-print bg-paper border-t border-rule overflow-hidden px-5 sm:px-8 pt-14 sm:pt-20 pb-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <Link href="/" className="font-display text-xl font-medium text-ink rounded">
              {PROFILE.name}
            </Link>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="font-sans text-[17px] text-ink-2 leading-relaxed">
              Backend Systems built for reliability and trust.
            </p>

            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[15px] font-medium text-ink"
            >
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-2.5 underline decoration-rule-2 underline-offset-4 hover:text-accent-text hover:decoration-accent-text transition-colors rounded"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 underline decoration-rule-2 underline-offset-4 hover:text-accent-text hover:decoration-accent-text transition-colors rounded"
              >
                LinkedIn
              </a>
              <ExportCvButton className="py-2.5 underline decoration-rule-2 underline-offset-4 hover:text-accent-text hover:decoration-accent-text transition-colors rounded">
                Resume
              </ExportCvButton>
            </nav>
          </div>

          <div className="lg:col-span-3 lg:text-right text-sm text-muted">
            © {new Date().getFullYear()} {PROFILE.name}
          </div>
        </div>

        <div className="mt-12 sm:mt-16">
          <AsciiWordmark
            text="Sovichet"
            className="w-full h-[120px] sm:h-[170px] lg:h-[205px] block pointer-events-none select-none"
          />
        </div>
      </div>
    </footer>
  );
}
