"use client";

import { useState } from "react";
import Link from "next/link";
import type { EntryKind } from "@/data/handbook/types";

export interface IndexGuide {
  slug: string;
  title: string;
  summary: string;
  entries: { id: string; kind: EntryKind; title: string; context: string; search: string }[];
}

export default function HandbookIndex({ guides }: { guides: IndexGuide[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = guides
    .map((g) => ({ ...g, entries: g.entries.filter((e) => words.every((w) => e.search.includes(w))) }))
    .filter((g) => g.entries.length > 0);
  const count = shown.reduce((sum, g) => sum + g.entries.length, 0);

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-12 sm:mb-14">
        <label htmlFor="handbook-search" className="sr-only">
          Search the handbook
        </label>
        <input
          id="handbook-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search, for example WSO2 or retry"
          className="w-full sm:w-80 h-11 px-3.5 rounded-[var(--radius-input)] border border-rule-2 bg-key-face text-base sm:text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-2"
        />
        <p role="status" className="text-sm text-muted tabular-nums">
          {count} {count === 1 ? "entry" : "entries"}
        </p>
      </div>

      {shown.length === 0 && (
        <p className="text-base text-ink-2 border-t border-rule pt-8">
          Nothing matches. Try a shorter word, or{" "}
          <button
            type="button"
            onClick={() => setQuery("")}
            className="text-accent-text underline underline-offset-4 cursor-pointer rounded"
          >
            clear the search
          </button>
          .
        </p>
      )}

      {shown.map((guide) => (
        <section
          key={guide.slug}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-10 sm:py-12 border-t border-rule"
        >
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-[28px] font-medium leading-tight text-ink mb-3">
              <Link href={`/handbook/${guide.slug}/`} className="hover:text-accent-text transition-colors rounded">
                {guide.title}
              </Link>
            </h2>
            <p className="text-[15px] text-muted leading-relaxed">{guide.summary}</p>
          </div>
          <ul className="lg:col-span-8 divide-y divide-rule border-y border-rule">
            {guide.entries.map((entry) => (
              <li key={entry.id}>
                <Link
                  href={`/handbook/${guide.slug}/#${entry.id}`}
                  className="group block py-4 rounded-[6px]"
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-lg font-medium text-ink group-hover:text-accent-text transition-colors">
                      {entry.title}
                    </span>
                    <span className="text-xs text-muted shrink-0">{entry.kind}</span>
                  </span>
                  <span className="block mt-1 text-sm text-ink-2 leading-relaxed">{entry.context}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
