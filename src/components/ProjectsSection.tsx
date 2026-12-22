"use client";

import { useEffect, useRef, useState } from "react";

import { PROJECTS } from "@/data/portfolio";

export default function ProjectsSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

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
    if (!activeId || !dialog.current) return;
    if (!dialog.current.open) dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }, [activeId]);

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 py-16 sm:py-24 lg:py-28 px-5 sm:px-8 bg-paper-2 border-y border-rule"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-4xl sm:text-[44px] lg:text-[52px] font-medium leading-[1.08] text-ink mb-8 sm:mb-12">
          Selected work
        </h2>

        <article className="cut-panel relative hover:border-accent-text/60 p-6 sm:p-8 lg:p-10 mb-12 transition-colors duration-150 group">
          <p className="font-sans text-[15px] font-medium text-accent-text mb-3">
            Featured work, {featured.organization}
          </p>
          <h3 className="font-display text-[28px] sm:text-4xl leading-tight font-medium text-ink mb-3">
            {featured.name}
          </h3>
          <p className="font-sans text-[17px] text-ink-2 leading-relaxed max-w-[64ch]">
            {featured.summary}
          </p>
          <p className="mt-3 font-sans text-sm text-muted">{featured.primaryStack}</p>
          {/* after:inset-0 makes the whole card open the case study. */}
          <button
            type="button"
            onClick={() => setActiveId(featured.id)}
            className="key-secondary mt-7 inline-flex items-center cursor-pointer after:absolute after:inset-0 after:content-['']"
          >
            Read case study
          </button>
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
                <h3 className="font-display text-[22px] sm:text-2xl font-medium text-ink group-hover:text-accent-text transition-colors">
                  {project.name}
                </h3>
                <p className="font-sans text-sm text-muted mt-1">{project.organization}</p>
              </div>

              <div className="lg:col-span-6">
                <p className="font-sans text-base sm:text-[17px] text-ink-2 leading-relaxed">
                  {project.summary}
                </p>
                <p className="font-sans text-sm text-muted mt-2">{project.primaryStack}</p>
              </div>

              <div className="lg:col-span-2 lg:text-right">
                <span className="font-sans text-[15px] text-ink underline decoration-rule-2 underline-offset-4 group-hover:text-accent-text group-hover:decoration-accent-text transition-colors whitespace-nowrap">
                  Read case study
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="project-modal-title"
        onClose={() => setActiveId(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="no-print fixed m-auto w-[calc(100%-1.5rem)] max-w-2xl max-h-[88dvh] overflow-y-auto overscroll-contain rounded-[var(--radius-card)] bg-paper text-ink shadow-[var(--shadow-liquid)] backdrop:bg-shade/40 backdrop:backdrop-blur-[3px]"
      >
        {activeProject && (
          <div className="relative p-6 sm:p-9">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="absolute top-4 right-4 w-11 h-11 rounded-[var(--radius-input)] text-ink-2 hover:bg-paper-2 hover:text-ink flex items-center justify-center transition-colors cursor-pointer"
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

            <p className="font-sans text-[15px] font-medium text-accent-text mb-1.5">
              {activeProject.organization}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-[28px] sm:text-[32px] leading-tight font-medium text-ink pr-10 mb-6"
            >
              {activeProject.name}
            </h3>

            <div className="mb-6 py-4 border-y border-rule">
              <p className="font-sans text-sm text-muted mb-3">System flow</p>
              <div className="flex flex-wrap items-center gap-1.5">
                {activeProject.flow.map((step, idx) => (
                  <div key={step} className="flex items-center gap-1.5">
                    <span className="font-mono text-sm px-2.5 py-1 rounded-[4px] bg-paper border border-rule-2 text-ink">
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

            <div className="space-y-7">
              {activeProject.sections.map((section) => (
                <div key={section.label}>
                  <p className="font-display text-xl font-medium text-ink mb-1.5">
                    {section.label}
                  </p>
                  {section.type === "text" && (
                    <p className="font-sans text-base sm:text-[17px] text-ink-2 leading-relaxed">
                      {section.content}
                    </p>
                  )}
                  {section.type === "list" && (
                    <ul className="space-y-2">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 font-sans text-base sm:text-[17px] text-ink-2 leading-relaxed"
                        >
                          <span
                            className="mt-[0.8em] w-2 h-px bg-accent-text/75 shrink-0"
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
                          className="font-sans text-sm px-2.5 py-1 rounded-[4px] bg-paper border border-rule text-muted"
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
                  className="min-h-11 font-sans text-[15px] text-ink-2 hover:text-accent-text transition-colors cursor-pointer text-left"
                >
                  Previous: {prevProject.name}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveId(nextProject.id)}
                  className="min-h-11 font-sans text-[15px] text-ink-2 hover:text-accent-text transition-colors cursor-pointer text-right"
                >
                  Next: {nextProject.name}
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
