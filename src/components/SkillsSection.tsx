import CapabilityMap from "@/components/CapabilityMap";
import { STACK_LAYERS } from "@/data/portfolio";

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="band-dusk relative scroll-mt-16 py-16 sm:py-24 lg:py-28 px-5 sm:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-4xl sm:text-[44px] lg:text-[52px] font-medium leading-[1.08] text-ink mb-10 sm:mb-12">
          How I build services
        </h2>

        <CapabilityMap />

        <h3 className="font-display text-2xl font-medium text-ink mt-20 sm:mt-24 mb-8">
          Technical stack
        </h3>

        <div className="divide-y divide-rule border-y border-rule">
          {STACK_LAYERS.map((group) => (
            <div
              key={group.layer}
              className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-10 items-baseline"
            >
              <p
                className={`lg:col-span-4 font-display text-xl font-medium ${
                  group.highlight ? "text-accent-text" : "text-ink"
                }`}
              >
                {group.layer}
              </p>
              <div className="lg:col-span-8 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`font-sans text-[15px] px-3 py-1 rounded-[4px] border ${
                      group.highlight
                        ? "bg-accent-soft border-accent-text/35 text-ink font-medium"
                        : group.muted
                          ? "bg-transparent border-rule text-muted"
                          : "bg-paper-2 border-rule text-ink-2"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
