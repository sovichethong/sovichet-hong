import Link from "next/link";
import type { Guide } from "@/data/handbook/types";

function EntryLinks({ guide, currentId }: { guide: Guide; currentId: string }) {
  return (
    <ul className="space-y-0.5">
      {guide.entries.map((e) => {
        const current = e.id === currentId;
        return (
          <li key={e.id}>
            <Link
              href={`/handbook/${guide.slug}/${e.id}/`}
              aria-current={current ? "page" : undefined}
              className={`block rounded-[var(--radius-input)] px-3 py-2 text-[15px] leading-snug transition-colors ${
                current ? "bg-ink text-paper font-medium" : "text-ink-2 hover:bg-paper-2 hover:text-ink"
              }`}
            >
              {e.title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function GuideContents({ guide, currentId }: { guide: Guide; currentId: string }) {
  return (
    <nav aria-label={`Topics in ${guide.title}`} className="no-print lg:sticky lg:top-24">
      <details className="lg:hidden rounded-[var(--radius-card)] bg-paper-2 px-4 py-3">
        <summary className="cursor-pointer text-[15px] font-medium text-ink rounded">
          All {guide.entries.length} topics in this guide
        </summary>
        <div className="mt-3 -mx-1">
          <EntryLinks guide={guide} currentId={currentId} />
        </div>
      </details>
      <div className="hidden lg:block -ml-3">
        <p className="px-3 mb-3 font-display text-lg text-ink">{guide.title}</p>
        <EntryLinks guide={guide} currentId={currentId} />
      </div>
    </nav>
  );
}
