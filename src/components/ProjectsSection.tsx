"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { PROJECTS } from "@/data/portfolio";

export default function ProjectsSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const featured = PROJECTS[0];
  const others = PROJECTS.slice(1);
  const activeIndex = activeId ? PROJECTS.findIndex((p) => p.id === activeId) : -1;
  const activeProject = activeIndex >= 0 ? PROJECTS[activeIndex] : null;
  const prevProject =
    activeIndex >= 0 ? PROJECTS[(activeIndex - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = activeIndex >= 0 ? PROJECTS[(activeIndex + 1) % PROJECTS.length] : null;

  useEffect(() => {
    if (!activeId) return;
    const idx = PROJECTS.findIndex((p) => p.id === activeId);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveId(null);
      if (idx < 0) return;
      if (e.key === "ArrowLeft") {
        setActiveId(PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length].id);
      }
      if (e.key === "ArrowRight") {
        setActiveId(PROJECTS[(idx + 1) % PROJECTS.length].id);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeId]);

  useEffect(() => {
    document.body.style.overflow = activeId ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeId]);

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 py-24 sm:py-28 lg:py-32 px-5 sm:px-8 bg-paper-2 border-y border-rule"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-12 sm:mb-14">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.08] text-ink">
            Selected work
          </h2>
          <p className="text-sm text-muted">Select any project to read the case study</p>
        </div>

        <article
          onClick={() => setActiveId(featured.id)}
          className="cut-panel w-full text-left hover:border-accent-text/60 p-6 sm:p-8 lg:p-10 mb-12 transition-colors duration-150 group cursor-pointer"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
            <span className="font-sans text-sm font-medium text-accent-text">
              Featured work, {featured.organization}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveId(featured.id);
              }}
              className="font-sans text-sm text-muted group-hover:text-accent-text transition-colors whitespace-nowrap text-left sm:text-right cursor-pointer rounded"
            >
              Read case study
            </button>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-medium text-ink mb-3">
            {featured.name}
          </h3>
          <p className="font-sans text-base text-ink-2 leading-relaxed max-w-[64ch]">
            {featured.summary}
          </p>
          <p className="mt-6 pt-5 border-t border-rule font-sans text-xs text-muted">
            {featured.primaryStack}
          </p>
        </article>

        <div className="divide-y divide-rule border-y border-rule">
          {others.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveId(project.id)}
              className="w-full text-left py-6 sm:py-7 rounded-[6px] grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-baseline group cursor-pointer"
            >
              <div className="lg:col-span-4">
                <h3 className="font-display text-lg sm:text-xl font-medium text-ink group-hover:text-accent-text transition-colors">
                  {project.name}
                </h3>
                <p className="font-sans text-xs text-muted mt-1">{project.organization}</p>
              </div>

              <div className="lg:col-span-6">
                <p className="font-sans text-sm sm:text-[15px] text-ink-2 leading-relaxed">
                  {project.summary}
                </p>
                <p className="font-sans text-xs text-muted mt-2">{project.primaryStack}</p>
              </div>

              <div className="lg:col-span-2 lg:text-right">
                <span className="font-sans text-sm text-muted group-hover:text-accent-text transition-colors whitespace-nowrap">
                  Case study
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveId(null)}
            className="no-print fixed inset-0 z-[100] bg-shade/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="cut-panel liquid-glass-strong max-w-xl w-full max-h-[86vh] overflow-y-auto p-6 sm:p-8 relative"
            >
              <button
                type="button"
                onClick={() => setActiveId(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-[5px] border border-rule-2 bg-paper text-muted hover:text-ink hover:border-accent-text flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close case study"
              >
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
                  <path
                    d="M3.5 3.5l9 9m0-9l-9 9"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <p className="font-sans text-sm font-medium text-accent-text mb-1.5">
                {activeProject.organization}
              </p>
              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-[26px] font-medium text-ink pr-10 mb-6"
              >
                {activeProject.name}
              </h3>

              <div className="mb-6 py-4 border-y border-rule">
                <p className="font-sans text-xs text-muted mb-3">System flow</p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeProject.flow.map((step, idx) => (
                    <div key={step} className="flex items-center gap-1.5">
                      <span className="font-mono text-xs px-2.5 py-1 rounded-[4px] bg-paper border border-rule-2 text-ink">
                        {step}
                      </span>
                      {idx < activeProject.flow.length - 1 && (
                        <svg
                          viewBox="0 0 16 12"
                          width="13"
                          height="10"
                          fill="none"
                          aria-hidden="true"
                          className="hidden sm:block text-accent-text shrink-0"
                        >
                          <path
                            d="M1 6h12m0 0-3.5-3.5M13 6l-3.5 3.5"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-5">
                {activeProject.sections.map((section) => (
                  <div key={section.label}>
                    <p className="font-display text-sm font-medium text-ink mb-2">
                      {section.label}
                    </p>
                    {section.type === "text" && (
                      <p className="font-sans text-sm sm:text-[15px] text-ink-2 leading-relaxed">
                        {section.content}
                      </p>
                    )}
                    {section.type === "list" && (
                      <ul className="space-y-2">
                        {section.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 font-sans text-sm sm:text-[15px] text-ink-2 leading-relaxed"
                          >
                            <span
                              className="mt-2.5 w-2 h-px bg-accent-text/75 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.type === "tags" && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {section.items.map((tag) => (
                          <span
                            key={tag}
                            className="font-sans text-xs px-2.5 py-1 rounded-[4px] bg-paper border border-rule text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {prevProject && nextProject && (
                <div className="mt-6 pt-5 border-t border-rule flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveId(prevProject.id)}
                    className="font-sans text-xs text-muted hover:text-accent-text transition-colors cursor-pointer text-left"
                  >
                    Previous: {prevProject.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveId(nextProject.id)}
                    className="font-sans text-xs text-muted hover:text-accent-text transition-colors cursor-pointer text-right"
                  >
                    Next: {nextProject.name}
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
