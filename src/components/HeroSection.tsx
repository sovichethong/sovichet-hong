"use client";

import { useState } from "react";
import Link from "next/link";
import CodeGlyphWave from "@/components/motion/CodeGlyphWave";
import { PROFILE } from "@/data/portfolio";

function scrollToId(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

const STATS = [
  { value: PROFILE.yearsExperience, label: "Years backend" },
  { value: PROFILE.systemsBuilt, label: "Systems built" },
  { value: "MSc IT", label: "Phnom Penh" },
  { value: "Java & Spring", label: "Primary runtime" },
];

export default function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyLinkedin = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.linkedinUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="hero-grid relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24 border-b border-rule bg-paper">
      <CodeGlyphWave className="absolute inset-0 w-full h-full pointer-events-none select-none" />
      <div className="relative z-10 max-w-[76rem] mx-auto w-full px-5 sm:px-8">
        <div className="max-w-2xl">
          <h1 className="font-display text-[52px] sm:text-7xl lg:text-[84px] font-normal leading-[0.98] text-ink mb-6">
            {PROFILE.name}
          </h1>

          <p className="font-sans text-lg sm:text-xl text-ink-2 leading-[1.6] max-w-[46ch] mb-9">
            {PROFILE.heroSummary}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 w-full sm:w-auto mb-7">
            <a
              href="#projects"
              onClick={(e) => scrollToId(e, "#projects")}
              className="key-primary inline-flex items-center justify-center whitespace-nowrap"
            >
              View selected work
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="key-secondary inline-flex items-center justify-center whitespace-nowrap"
            >
              Message on LinkedIn
            </a>
            <Link
              href="/handbook/"
              className="inline-flex items-center justify-center px-3 py-3 font-sans text-sm text-muted hover:text-ink underline decoration-rule-2 underline-offset-4 hover:decoration-accent-text transition-colors whitespace-nowrap rounded"
            >
              Read the handbook
            </Link>
          </div>

          <div className="inline-flex items-center justify-between gap-3 max-w-full rounded-[7px] border border-rule-2 bg-key-face/90 backdrop-blur-md pl-3.5 pr-1.5 py-1.5 shadow-[var(--shadow-card)]">
            <code className="font-mono text-xs text-ink-2 truncate">
              {PROFILE.linkedinHandle}
            </code>
            <button
              type="button"
              onClick={handleCopyLinkedin}
              className="shrink-0 font-sans text-xs font-medium px-2.5 py-1 rounded-[5px] border border-rule bg-paper-2 text-ink hover:border-accent hover:text-accent-deep transition-colors cursor-pointer"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>

        <div className="mt-14 sm:mt-16 liquid-glass-strong rounded-[12px] px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 tabular-nums">
          {STATS.map((s, idx) => (
            <div
              key={s.label}
              className={idx > 0 ? "sm:border-l sm:border-rule sm:pl-6" : undefined}
            >
              <p className="font-display text-lg sm:text-xl font-medium text-ink">{s.value}</p>
              <p className="text-xs text-muted mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
