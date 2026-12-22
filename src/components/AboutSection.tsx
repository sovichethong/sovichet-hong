import { ENGINEERING_PRINCIPLES as PRINCIPLES, PROFILE, PROFILE_LEDGER as LEDGER } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-16 py-16 sm:py-24 lg:py-28 px-5 sm:px-8 bg-paper-2 border-y border-rule"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-4xl sm:text-[44px] lg:text-[52px] font-medium leading-[1.08] text-ink mb-8 sm:mb-12">
          About
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <p className="font-display text-2xl sm:text-[28px] leading-tight font-medium text-ink leading-[1.3] mb-4 max-w-[38ch]">
              {PROFILE.aboutStatement}
            </p>
            <p className="font-sans text-[17px] text-ink-2 leading-[1.7] max-w-[58ch] mb-10">
              {PROFILE.aboutBio}
            </p>

            <div className="divide-y divide-rule border-y border-rule">
              {PRINCIPLES.map((p) => (
                <div
                  key={p.title}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
                >
                  <p className="sm:col-span-4 font-display font-medium text-xl text-ink">
                    {p.title}
                  </p>
                  <p className="sm:col-span-8 text-base sm:text-[17px] text-muted leading-relaxed">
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
                  className="py-4 flex items-baseline justify-between gap-4 text-base sm:text-[17px]"
                >
                  <dt className="font-sans text-[15px] text-muted shrink-0">{row.label}</dt>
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
