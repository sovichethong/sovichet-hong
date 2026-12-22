"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ResumeLink from "@/components/ResumeLink";
import HandbookSearch, { SearchButton } from "@/components/handbook/HandbookSearch";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "handbook", label: "Handbook", href: "/handbook/" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [overDark, setOverDark] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const checkDarkBand = () => {
      const bands = document.querySelectorAll<HTMLElement>("main .band-dusk, footer.band-dusk");
      let dark = false;
      bands.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 32 && rect.bottom >= 32) dark = true;
      });
      setOverDark(dark);
    };

    checkDarkBand();
    window.addEventListener("scroll", checkDarkBand, { passive: true });
    window.addEventListener("resize", checkDarkBand, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkDarkBand);
      window.removeEventListener("resize", checkDarkBand);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const pathname = usePathname();
  const onHome = pathname === "/";
  const inHandbook = pathname.startsWith("/handbook");
  // Off the home page, section links are plain links back to "/#section".
  const hrefFor = (href: string) =>
    onHome || !href.startsWith("#") ? href : href === "#top" ? "/" : `/${href}`;

  const scrollToHref = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false);
    if (!onHome || !href.startsWith("#")) return;
    e.preventDefault();
    if (href === "#top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveId("");
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`no-print nav-glass fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          overDark ? "band-dusk" : ""
        }`}
      >
        <nav
          aria-label="Primary"
          className="max-w-[76rem] mx-auto h-16 px-5 sm:px-8 flex items-center justify-between"
        >
          <Link
            href={hrefFor("#top")}
            onClick={(e) => scrollToHref(e, "#top")}
            className="font-display text-[19px] text-ink whitespace-nowrap rounded"
          >
            Hong Sovichet
          </Link>

          <div className="hidden md:flex items-center gap-4 lg:gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = onHome ? activeId === link.id : link.id === "handbook";
              return (
                <Link
                  key={link.id}
                  href={hrefFor(link.href)}
                  onClick={(e) => scrollToHref(e, link.href)}
                  aria-current={isActive ? "page" : undefined}
                  className={`text-[15px] transition-colors duration-150 ${
                    isActive
                      ? "text-accent-text font-medium"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            {inHandbook && (
              <SearchButton className="inline-flex items-center gap-2 font-sans text-[15px] font-medium px-3.5 py-1.5 tray-key cursor-pointer">
                Search
              </SearchButton>
            )}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hidden md:flex w-8 h-8 rounded items-center justify-center text-muted hover:text-ink transition-colors"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>
            {!inHandbook && (
              <ResumeLink className="hidden md:inline-flex items-center font-sans text-[15px] font-medium px-3.5 py-1.5 tray-key">
                Resume
              </ResumeLink>
            )}

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              className="md:hidden flex flex-col justify-center items-center w-11 h-11 -mr-2 gap-1.5"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-ink"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-px bg-ink"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-5 h-px bg-ink"
              />
            </button>
          </div>
        </nav>
      </header>

      {inHandbook && <HandbookSearch />}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 flex flex-col items-start justify-center px-8 gap-6 bg-paper"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.id}
                href={hrefFor(link.href)}
                onClick={(e) => scrollToHref(e, link.href)}
                className={`font-display text-2xl font-medium transition-colors ${
                  activeId === link.id ? "text-accent-text" : "text-ink-2 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex flex-wrap items-center gap-5 pt-6 mt-2 border-t border-rule w-full">
              <ResumeLink
                onClick={() => setIsOpen(false)}
                className="key-primary inline-flex items-center justify-center"
              />
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] text-muted hover:text-ink transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
