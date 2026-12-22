import Link from "next/link";
import { GUIDES } from "@/data/handbook";

export default function HandbookSection() {
  return (
    <section
      id="handbook"
      className="relative scroll-mt-16 py-24 sm:py-28 lg:py-32 px-5 sm:px-8 bg-paper-2"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.08] text-ink mb-4">
          Handbook
        </h2>
        <p className="text-base text-ink-2 leading-relaxed max-w-[52ch] mb-12 sm:mb-14">
          How I approach the problems that come up again and again. Every entry ends with a way to
          check the result.
        </p>

        <div className="divide-y divide-rule border-y border-rule">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/handbook/${guide.slug}/`}
              className="py-6 sm:py-7 rounded-[6px] grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-baseline group"
            >
              <h3 className="lg:col-span-4 font-display text-lg sm:text-xl font-medium text-ink group-hover:text-accent-text transition-colors">
                {guide.title}
              </h3>
              <p className="lg:col-span-6 text-sm sm:text-[15px] text-ink-2 leading-relaxed">
                {guide.summary}
              </p>
              <span className="lg:col-span-2 lg:text-right text-sm text-muted tabular-nums">
                {guide.entries.length} entries
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
