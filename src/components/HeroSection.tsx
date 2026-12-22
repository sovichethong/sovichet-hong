"use client";

import Link from "next/link";
import GlyphShapes from "@/components/motion/GlyphShapes";
import HoverCipher from "@/components/motion/HoverCipher";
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
  return (
    <section className="hero-grid relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24 border-b border-rule bg-paper">
      <HoverCipher />
      <div className="relative z-10 max-w-[76rem] mx-auto w-full px-5 sm:px-8">
        <div className="max-w-2xl">
          <h1 className="font-display text-[52px] sm:text-7xl lg:text-[84px] font-normal leading-[0.98] text-ink mb-6">
            {PROFILE.name}
          </h1>

          <p className="font-sans text-lg sm:text-xl text-ink-2 leading-[1.6] max-w-[46ch] mb-9">
            {PROFILE.heroSummary}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 w-full sm:w-auto">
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
              className="inline-flex items-center justify-center px-3 py-3 font-sans text-[17px] text-ink-2 hover:text-ink underline decoration-rule-2 underline-offset-4 hover:decoration-accent-text transition-colors whitespace-nowrap rounded"
            >
              Read the handbook
            </Link>
          </div>
        </div>

        <GlyphShapes className="block mt-2 lg:mt-0 mx-auto w-full max-w-sm h-[230px] lg:absolute lg:right-8 lg:-top-[56px] lg:w-[34%] xl:w-[36%] lg:max-w-none lg:h-[340px] pointer-events-none select-none" />

        <div className="mt-6 lg:mt-16 liquid-glass-strong rounded-[12px] px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 tabular-nums">
          {STATS.map((s, idx) => (
            <div
              key={s.label}
              className={idx > 0 ? "sm:border-l sm:border-rule sm:pl-6" : undefined}
            >
              <p className="font-display text-[22px] lg:text-[28px] font-medium leading-tight text-ink">{s.value}</p>
              <p className="text-sm text-muted mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
