import Link from "next/link";
import { SearchButton } from "@/components/handbook/HandbookSearch";
import { GUIDES } from "@/data/handbook";

export default function HandbookIndex() {
  return (
    <>
      <SearchButton className="no-print mb-8 sm:mb-10 flex w-full sm:w-[30rem] h-14 items-center gap-3 px-5 rounded-[var(--radius-input)] border border-rule-2 bg-key-face text-[17px] text-ink-2 hover:border-accent transition-colors cursor-pointer">
        Search {GUIDES.reduce((n, g) => n + g.entries.length, 0)} topics
      </SearchButton>

      <div className="lg:columns-2 gap-5 space-y-5">
        {GUIDES.map((guide) => (
          <section
            key={guide.slug}
            className="break-inside-avoid rounded-[var(--radius-card)] bg-paper-2 px-5 py-6 sm:px-8 sm:py-8"
          >
            <h2 className="font-display text-[28px] sm:text-[32px] font-medium leading-tight text-ink">
              <Link href={`/handbook/${guide.slug}/`} className="hover:text-accent-text transition-colors rounded">
                {guide.title}
              </Link>
            </h2>
            <p className="mt-2 text-base text-muted leading-relaxed">{guide.summary}</p>
            <ul className="mt-5 -mx-3">
              {guide.entries.map((entry) => (
                <li key={entry.id}>
                  <Link
                    href={`/handbook/${guide.slug}/${entry.id}/`}
                    className="block rounded-[var(--radius-input)] px-3 py-2 text-[17px] leading-snug font-medium text-ink hover:bg-key-face hover:text-accent-text transition-colors"
                  >
                    {entry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
