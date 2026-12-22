import { EXPERIENCES } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-16 py-24 sm:py-28 lg:py-32 px-5 sm:px-8 bg-paper"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.08] text-ink mb-12 sm:mb-14">
          Experience
        </h2>

        <div className="divide-y divide-rule border-y border-rule">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.company}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-xl sm:text-2xl font-medium text-ink">
                    {exp.company}
                  </h3>
                  {exp.current && (
                    <span className="font-sans text-xs font-medium text-accent-text">Current</span>
                  )}
                </div>
                <p className="font-sans text-sm text-ink-2 mt-1.5 tabular-nums">{exp.span}</p>
                <p className="text-sm text-muted mt-1">{exp.location}</p>
              </div>

              <div className="lg:col-span-8 divide-y divide-rule">
                {exp.roles.map((role, idx) => (
                  <div key={role.title} className={idx === 0 ? "pb-8 last:pb-0" : "pt-8"}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-5">
                      <h4 className="font-display text-lg font-medium text-ink">{role.title}</h4>
                      {exp.roles.length > 1 && (
                        <span className="font-sans text-xs text-muted tabular-nums">
                          {role.dateRange}
                        </span>
                      )}
                    </div>

                    <ul className="space-y-3 mb-6 max-w-[66ch]">
                      {role.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex gap-3.5 font-sans text-[15px] text-ink-2 leading-relaxed"
                        >
                          <span
                            className="mt-2.5 w-2 h-px bg-accent-text/75 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-sans text-xs px-2.5 py-1 rounded-[4px] bg-paper-2 border border-rule text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
