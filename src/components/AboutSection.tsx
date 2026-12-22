import { ENGINEERING_PRINCIPLES as PRINCIPLES, PROFILE, PROFILE_LEDGER as LEDGER } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-16 py-24 sm:py-28 lg:py-32 px-5 sm:px-8 bg-paper-2 border-y border-rule"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.08] text-ink mb-12 sm:mb-14">
          About
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <p className="font-display text-xl sm:text-2xl font-medium text-ink leading-[1.3] mb-4 max-w-[38ch]">
              {PROFILE.aboutStatement}
            </p>
            <p className="font-sans text-base text-ink-2 leading-[1.7] max-w-[58ch] mb-10">
              {PROFILE.aboutBio}
            </p>

            <div className="divide-y divide-rule border-y border-rule">
              {PRINCIPLES.map((p) => (
                <div
                  key={p.title}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
                >
                  <p className="sm:col-span-4 font-display font-medium text-base text-ink">
                    {p.title}
                  </p>
                  <p className="sm:col-span-8 text-sm sm:text-[15px] text-muted leading-relaxed">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <dl className="divide-y divide-rule border-y border-rule">
              {LEDGER.map((row) => (
                <div
                  key={row.label}
                  className="py-4 flex items-baseline justify-between gap-4 text-sm sm:text-[15px]"
                >
                  <dt className="font-sans text-sm text-muted shrink-0">{row.label}</dt>
                  <dd className="text-right text-ink font-normal">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
