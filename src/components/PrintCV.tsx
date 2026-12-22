import { IBM_Plex_Sans_Thai } from "next/font/google";
import {
  EARLY_EXPERIENCE,
  EDUCATION,
  EXPERIENCES,
  PAYMENT_SKILLS,
  PROFILE,
  PROJECTS,
  SITE_URL,
  STACK_LAYERS,
  TRAINING,
} from "@/data/portfolio";

// Same Latin letters as the site's IBM Plex Sans. That one is a variable font, and Chrome
// writes those to PDF in a form that makes some readers split words ("ba n king").
const resumeFont = IBM_Plex_Sans_Thai({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  preload: false,
});

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-sans text-[10pt] font-bold uppercase tracking-[0.08em] text-ink pb-[1.4mm] mb-[3.2mm] border-b-[1.5px] border-accent-light">
      {children}
    </h2>
  );
}

// Hidden on screen; `npm run cv` prints it to the resume PDF. Run that after changing CV text.
export default function PrintCV() {
  const skillGroups = [...STACK_LAYERS.filter((l) => !l.muted && !l.highlight), PAYMENT_SKILLS];
  const pageOneExperiences = EXPERIENCES.slice(0, 3);
  const pageTwoExperiences = EXPERIENCES.slice(3);
  const nameParts = PROFILE.name.split(" ");

  return (
    <article
      className={`${resumeFont.variable} print-only-cv font-sans text-ink text-[9.2pt] leading-[1.48]`}
    >
      {/* =====================================================
          PAGE 1: Two-Column Curved Sidebar + Primary Experience
          ===================================================== */}
      <section className="cv-page">
        <div className="absolute top-0 left-0 right-0 h-[7mm] bg-paper-2" />

        <div className="grid grid-cols-[66mm_1fr] h-full pt-[7mm]">
          {/* Left Curved Sidebar */}
          <aside className="bg-paper-2 h-[290mm] px-[6.5mm] pt-[6mm] pb-[7mm] pl-[7.5mm] rounded-br-[14mm] flex flex-col gap-[4.5mm]">
            <section className="cv-block">
              <h2 className="font-sans text-[9.2pt] font-bold uppercase tracking-[0.08em] text-accent-text mb-[1.6mm]">
                Profile
              </h2>
              <p className="text-[8pt] leading-[1.48] text-ink-2">
                {PROFILE.cvSummary}
              </p>
            </section>

            <section className="cv-block">
              <h2 className="font-sans text-[9.2pt] font-bold uppercase tracking-[0.08em] text-accent-text mb-[1.6mm]">
                Contact
              </h2>
              <dl className="space-y-[2mm]">
                <div>
                  <dt className="text-[7.5pt] font-semibold text-muted">
                    Location
                  </dt>
                  <dd className="text-[8pt] text-ink">{PROFILE.remoteNote}</dd>
                </div>
                <div>
                  <dt className="text-[7.5pt] font-semibold text-muted">
                    LinkedIn
                  </dt>
                  <dd className="text-[8pt] font-medium text-accent-text break-words">
                    <a href={PROFILE.linkedinUrl}>{PROFILE.linkedinHandle}</a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[7.5pt] font-semibold text-muted">
                    Portfolio
                  </dt>
                  <dd className="text-[8pt] font-medium text-accent-text break-words">
                    <a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a>
                  </dd>
                </div>
              </dl>
            </section>

            <section className="cv-block">
              <h2 className="font-sans text-[9.2pt] font-bold uppercase tracking-[0.08em] text-accent-text mb-[1.6mm]">
                Skills
              </h2>
              <div className="space-y-[1.8mm]">
                {skillGroups.map((group) => (
                  <div key={group.layer}>
                    <p className="text-[7.6pt] font-semibold text-ink mb-[0.3mm]">
                      {group.layer}
                    </p>
                    <p className="text-[7.7pt] leading-[1.4] text-ink-2">
                      {group.items.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="cv-block">
              <h2 className="font-sans text-[9.2pt] font-bold uppercase tracking-[0.08em] text-accent-text mb-[1.6mm]">
                Hobbies
              </h2>
              <p className="text-[8pt] leading-[1.48] text-ink-2">
                Surfing the internet, Traveling, Camping, Researching, Technology
              </p>
            </section>
          </aside>

          {/* Right Main Column */}
          <div className="pt-[8mm] pr-[12mm] pb-[10mm] pl-[10mm] flex flex-col gap-[5mm]">
            <header className="pb-[1mm]">
              {/* Not an h1: the page already has one, and this copy only shows in print. */}
              <p className="font-sans text-[26pt] font-semibold leading-[1.08] tracking-[0.04em] uppercase text-ink">
                {nameParts[0]}
                <br />
                {nameParts.slice(1).join(" ")}
              </p>
              <p className="mt-[2mm] text-[10.5pt] font-medium text-accent-text">
                {PROFILE.role}
              </p>
            </header>

            <section>
              <SectionHeading>Work Experience</SectionHeading>
              <div className="space-y-[4.5mm]">
                {pageOneExperiences.flatMap((exp) =>
                  exp.roles.map((role) => (
                    <div key={`${exp.company}-${role.title}`} className="cv-block">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-[9.4pt] font-semibold text-ink">
                          {exp.company}{" "}
                          <span className="font-medium text-accent-text">
                            ({role.title})
                          </span>
                        </p>
                        <span className="text-[8.1pt] font-medium text-muted shrink-0 tabular-nums">
                          {role.dateRange}
                        </span>
                      </div>
                      <ul className="list-disc pl-[4.2mm] mt-[1.6mm] space-y-[1.1mm] text-[8.4pt] leading-[1.44] text-ink-2 marker:text-accent-text">
                        {role.resumeBullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  )),
                )}
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* =====================================================
          PAGE 2: Full-Width Experience, Projects & Education
          ===================================================== */}
      <section className="cv-page">
        <div className="absolute top-0 left-0 right-0 h-[7mm] bg-paper-2" />

        <div className="pt-[13mm] px-[14mm] pb-[12mm] h-full flex flex-col gap-[6.5mm]">
          <section className="space-y-[4.8mm]">
            {pageTwoExperiences.flatMap((exp) =>
              exp.roles.map((role) => (
                <div key={`${exp.company}-${role.title}`} className="cv-block">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[9.4pt] font-semibold text-ink">
                      {exp.company}{" "}
                      <span className="font-medium text-accent-text">
                        ({role.title})
                      </span>
                    </p>
                    <span className="text-[8.1pt] font-medium text-muted shrink-0 tabular-nums">
                      {role.dateRange}
                    </span>
                  </div>
                  <ul className="list-disc pl-[4.2mm] mt-[1.6mm] space-y-[1.1mm] text-[8.45pt] leading-[1.45] text-ink-2 marker:text-accent-text">
                    {role.resumeBullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              )),
            )}

            {EARLY_EXPERIENCE.map((e) => (
              <div key={e.title} className="cv-block">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-[9.4pt] font-semibold text-ink">
                    {e.company}{" "}
                    <span className="font-medium text-accent-text">
                      ({e.title})
                    </span>
                  </p>
                  <span className="text-[8.1pt] font-medium text-muted shrink-0 tabular-nums">
                    {e.span}
                  </span>
                </div>
                <ul className="list-disc pl-[4.2mm] mt-[1.6mm] space-y-[1.1mm] text-[8.45pt] leading-[1.45] text-ink-2 marker:text-accent-text">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="cv-block">
            <SectionHeading>Selected Projects</SectionHeading>
            <div className="grid grid-cols-2 gap-x-[8mm] gap-y-[3.5mm]">
              {PROJECTS.slice(0, 4).map((p) => (
                <div key={p.id}>
                  <p className="text-[8.8pt] font-semibold text-ink">
                    {p.name}{" "}
                    <span className="font-medium text-accent-text">
                      ({p.organization})
                    </span>
                  </p>
                  <p className="text-[8.1pt] leading-[1.44] text-ink-2 mt-[0.6mm]">
                    {p.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-[10mm]">
            <section>
              <SectionHeading>Education</SectionHeading>
              <div className="space-y-[3.4mm]">
                {EDUCATION.map((e) => (
                  <div key={e.school} className="cv-block">
                    <p className="text-[8.8pt] font-semibold text-ink">{e.school}</p>
                    <p className="text-[7.9pt] font-medium text-accent-text tabular-nums">
                      {e.span}
                    </p>
                    <p className="text-[8.2pt] text-ink-2 mt-[0.4mm]">{e.degree}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading>Qualifications &amp; Training</SectionHeading>
              <div className="space-y-[3.4mm]">
                {TRAINING.map((t) => (
                  <div key={t.name} className="cv-block">
                    <p className="text-[8.8pt] font-semibold text-ink">{t.provider}</p>
                    <p className="text-[7.9pt] font-medium text-accent-text tabular-nums">
                      {t.span}
                    </p>
                    <p className="text-[8.2pt] text-ink-2 mt-[0.4mm]">{t.name}</p>
                  </div>
                ))}
              </div>

              <div className="mt-[5mm] cv-block">
                <SectionHeading>References</SectionHeading>
                <p className="text-[8.4pt] text-ink-2">Available upon request.</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </article>
  );
}
