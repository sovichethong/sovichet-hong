import Link from "next/link";
import type { Guide } from "@/data/handbook/types";

// Each stair is taller and deeper in colour than the one before it, so the order shows without arrows.
const STAIRS = [
  "lg:min-h-[17rem] lg:rounded-tl-[var(--radius-card)] bg-accent-wash text-ink",
  "lg:min-h-[21rem] lg:rounded-tl-[var(--radius-card)] bg-accent-light text-ink",
  "lg:min-h-[25rem] lg:rounded-t-[var(--radius-card)] bg-accent-deep text-accent-ink",
];

export default function ReadingPath({ guide }: { guide: Guide }) {
  const first = guide.entries.slice(0, STAIRS.length);
  const later = guide.entries.slice(STAIRS.length);

  return (
    <>
      <section aria-labelledby="read-first">
        <h2 id="read-first" className="font-display text-[28px] sm:text-[32px] font-medium leading-tight text-ink mb-6 lg:mb-0">
          Read these three first
        </h2>
        <ol className="grid grid-cols-1 lg:grid-cols-3 lg:items-end overflow-hidden rounded-[var(--radius-card)] lg:rounded-t-none">
          {first.map((entry, i) => (
            // The id keeps older links of the form /handbook/guide/#entry working.
            <li key={entry.id} id={entry.id} className="scroll-mt-24">
              <Link
                href={`/handbook/${guide.slug}/${entry.id}/`}
                className={`group flex h-full flex-col px-6 py-7 sm:px-8 sm:py-8 focus-visible:-outline-offset-4 ${i === 2 ? "focus-visible:outline-accent-ink" : ""} ${STAIRS[i]}`}
              >
                <span aria-hidden="true" className="font-display text-2xl leading-none tabular-nums">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-display text-[26px] font-medium leading-[1.15] underline decoration-transparent underline-offset-4 group-hover:decoration-current transition-colors">
                  {entry.title}
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed">{entry.rule}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {later.length > 0 && (
        <section aria-labelledby="read-later" className="mt-16 sm:mt-20">
          <h2 id="read-later" className="font-display text-[28px] sm:text-[32px] font-medium leading-tight text-ink mb-5">
            Then open what you need
          </h2>
          <ul className="border-t border-rule">
            {later.map((entry) => (
              <li key={entry.id} id={entry.id} className="scroll-mt-24 border-b border-rule">
                <Link
                  href={`/handbook/${guide.slug}/${entry.id}/`}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-1.5 lg:gap-12 lg:items-baseline py-5 sm:py-6 rounded-[var(--radius-input)]"
                >
                  <h3 className="lg:col-span-5 font-display text-2xl font-medium leading-snug text-ink group-hover:text-accent-text transition-colors">
                    {entry.title}
                  </h3>
                  <p className="lg:col-span-7 text-[17px] leading-relaxed text-ink-2">{entry.context}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
