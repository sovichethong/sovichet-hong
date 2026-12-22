import Link from "next/link";
import { SearchButton } from "@/components/handbook/HandbookSearch";
import Roadmap from "@/components/handbook/Roadmap";
import { GUIDES } from "@/data/handbook";

export default function HandbookIndex() {
  return (
    <>
      <SearchButton className="no-print mb-8 sm:mb-10 flex w-full sm:w-[30rem] h-14 items-center gap-3 px-5 rounded-[var(--radius-input)] border border-rule-2 bg-key-face text-[17px] text-ink-2 hover:border-accent transition-colors cursor-pointer">
        Search {GUIDES.reduce((n, g) => n + g.entries.length, 0)} topics
      </SearchButton>

      <Roadmap />

      <h2 className="mb-6 font-display text-[28px] sm:text-[32px] font-medium leading-tight text-ink">All topics</h2>
      {GUIDES.map((guide) => (
        <section key={guide.slug} className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-12 border-t border-rule py-8 sm:py-10">
          <h3 className="lg:col-span-4 font-display text-2xl font-medium leading-snug text-ink">
            <Link href={`/handbook/${guide.slug}/`} className="hover:text-accent-text transition-colors rounded">
              {guide.title}
            </Link>
          </h3>
          <ul className="lg:col-span-8 sm:columns-2 gap-12">
            {guide.entries.map((entry) => (
              <li key={entry.id} className="break-inside-avoid">
                <Link
                  href={`/handbook/${guide.slug}/#${entry.id}`}
                  className="block py-2 text-[17px] leading-snug text-ink-2 hover:text-accent-text transition-colors rounded"
                >
                  {entry.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
