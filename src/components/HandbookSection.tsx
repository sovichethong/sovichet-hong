import Link from "next/link";
import { GUIDES } from "@/data/handbook";

export default function HandbookSection() {
  return (
    <section
      id="handbook"
      className="relative scroll-mt-16 py-16 sm:py-24 lg:py-28 px-5 sm:px-8 bg-paper-2"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-4xl sm:text-[44px] lg:text-[52px] font-medium leading-[1.08] text-ink mb-4">
          Handbook
        </h2>
        <p className="text-[17px] text-ink-2 leading-relaxed max-w-[52ch] mb-8 sm:mb-12">
          How I approach the problems that come up again and again. Every topic ends with a way to
          check the result.
        </p>

        <div className="divide-y divide-rule border-y border-rule">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/handbook/${guide.slug}/`}
              className="py-4 sm:py-7 rounded-[6px] grid grid-cols-[1fr_auto] lg:grid-cols-12 gap-3 lg:gap-6 items-baseline group"
            >
              <h3 className="lg:col-span-4 font-display text-[22px] sm:text-2xl font-medium text-ink group-hover:text-accent-text transition-colors">
                {guide.title}
              </h3>
              <p className="hidden sm:block max-lg:order-last max-lg:col-span-2 lg:col-span-6 text-base sm:text-[17px] text-ink-2 leading-relaxed">
                {guide.summary}
              </p>
              <span className="lg:col-span-2 lg:text-right text-[15px] text-muted tabular-nums">
                {guide.entries.length} topics
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
