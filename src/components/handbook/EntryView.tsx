import CodeBlock from "@/components/handbook/CodeBlock";
import EntryFigure from "@/components/handbook/EntryFigure";
import type { EntryKind, HandbookEntry } from "@/data/handbook/types";

const STEPS_HEADING: Record<EntryKind, string> = {
  Workflow: "Step by step",
  Pattern: "How to do it",
  Algorithm: "Step by step",
  Checklist: "What to check",
  Concept: "How it works",
};

const HEADING = "font-display text-[24px] sm:text-[26px] font-medium leading-tight text-ink mb-5 break-after-avoid";

export default function EntryView({ entry }: { entry: HandbookEntry }) {
  return (
    // The top padding is part of the scroll target, so the title lands below the menu and the topic bar.
    <article
      id={entry.id}
      aria-labelledby={`${entry.id}-title`}
      className="scroll-mt-20 lg:scroll-mt-10 border-t border-rule first:border-t-0 pt-14 pb-16 lg:pt-20 lg:pb-24"
    >
      <h2 id={`${entry.id}-title`} className="font-display text-[34px] sm:text-[44px] leading-[1.08] text-ink mb-5">
        {entry.title}
      </h2>
      <p className="text-lg sm:text-xl text-ink-2 leading-relaxed">{entry.context}</p>

      <p className="rule-plate mt-7 px-6 py-5 sm:px-8 sm:py-6 font-display text-[22px] sm:text-[26px] leading-[1.3] text-balance">
        {entry.rule}
      </p>

      {entry.figure && <EntryFigure figure={entry.figure} />}

      <section className="mt-11">
        <h3 className={HEADING}>{STEPS_HEADING[entry.kind]}</h3>
        <ol>
          {entry.steps.map((step, i) => (
            <li key={step.title} className="group relative grid grid-cols-[2rem_1fr] gap-x-4 pb-7 last:pb-0 break-inside-avoid">
              {/* The line joins the numbers, so the order is visible at a glance. */}
              <span
                aria-hidden="true"
                className="absolute left-4 top-9 bottom-1 w-px bg-rule-2 group-last:hidden"
              />
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-wash text-[15px] font-medium text-accent-deep tabular-nums">
                {i + 1}
              </span>
              <div className="pt-0.5">
                <h4 className="font-sans text-[17px] leading-7 font-semibold tracking-normal text-ink">{step.title}</h4>
                <p className="text-[17px] leading-[1.65] text-ink-2 [overflow-wrap:anywhere]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {entry.code && (
        <section className="mt-11">
          <h3 className={HEADING}>Example</h3>
          <CodeBlock {...entry.code} />
        </section>
      )}

      {entry.table && (
        <section className="mt-11">
          <h3 className={HEADING}>At a glance</h3>
          <table className="w-full text-left text-[15px] sm:text-base leading-snug">
            <thead>
              <tr>
                {entry.table.head.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="bg-paper-2 px-3 sm:px-4 py-3 font-medium text-sm text-ink-2 first:rounded-l-[var(--radius-input)] last:rounded-r-[var(--radius-input)]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {entry.table.rows.map((row) => (
                <tr key={row[0]} className="border-b border-rule last:border-b-0 align-top">
                  {row.map((cell, i) => (
                    <td
                      key={i}
                      className={`px-3 sm:px-4 py-3.5 [overflow-wrap:anywhere] ${i === 0 ? "text-ink font-medium" : "text-ink-2"}`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="mt-11 rounded-[var(--radius-card)] bg-accent-wash px-6 py-6 sm:px-8 sm:py-7 break-inside-avoid">
        <h3 className="font-display text-[22px] font-medium leading-tight text-accent-deep mb-2.5">
          {entry.kind === "Concept" ? "Try it yourself" : "How to check it"}
        </h3>
        <p className="text-[17px] text-ink leading-[1.65]">{entry.check}</p>
      </section>

      {entry.pitfalls && (
        <section className="mt-5 rounded-[var(--radius-card)] bg-warn-wash px-6 py-6 sm:px-8 sm:py-7 break-inside-avoid">
          <h3 className="font-display text-[22px] font-medium leading-tight text-warn-ink mb-3">Watch out for</h3>
          <ul className="space-y-3 list-disc pl-5 marker:text-warn-ink">
            {entry.pitfalls.map((p) => (
              <li key={p} className="pl-1 text-[17px] text-ink leading-[1.6]">
                {p}
              </li>
            ))}
          </ul>
        </section>
      )}

      {entry.links && (
        <section className="mt-10">
          <h3 className="font-sans text-[15px] font-semibold tracking-normal text-ink mb-2">Read more</h3>
          <ul className="space-y-1.5">
            {entry.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base text-accent-text underline decoration-rule-2 underline-offset-4 hover:decoration-accent-text transition-colors rounded"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
