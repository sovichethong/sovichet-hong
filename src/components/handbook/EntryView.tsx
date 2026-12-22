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

const HEADING = "font-display text-[26px] sm:text-[28px] font-medium leading-tight text-ink mb-5 break-after-avoid";

export default function EntryView({ entry }: { entry: HandbookEntry }) {
  return (
    <article>
      <h1 className="font-display text-[38px] sm:text-[52px] leading-[1.06] text-ink mb-5">{entry.title}</h1>
      <p className="text-lg sm:text-xl text-ink-2 leading-relaxed">{entry.context}</p>

      <p className="rule-plate mt-8 px-6 py-7 sm:px-9 sm:py-9 font-display text-[26px] sm:text-[34px] leading-[1.22] text-balance">
        {entry.rule}
      </p>

      {entry.figure && <EntryFigure figure={entry.figure} />}

      <section className="mt-14">
        <h2 className={HEADING}>{STEPS_HEADING[entry.kind]}</h2>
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
                <h3 className="font-sans text-[17px] leading-7 font-semibold tracking-normal text-ink">{step.title}</h3>
                <p className="text-[17px] leading-[1.65] text-ink-2 [overflow-wrap:anywhere]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {entry.code && (
        <section className="mt-14">
          <h2 className={HEADING}>Example</h2>
          <CodeBlock {...entry.code} />
        </section>
      )}

      {entry.table && (
        <section className="mt-14">
          <h2 className={HEADING}>At a glance</h2>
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

      <section className="mt-14 rounded-[var(--radius-card)] bg-accent-wash px-6 py-6 sm:px-8 sm:py-7 break-inside-avoid">
        <h2 className="font-display text-[22px] font-medium leading-tight text-accent-deep mb-2.5">
          {entry.kind === "Concept" ? "Try it yourself" : "How to check it"}
        </h2>
        <p className="text-[17px] text-ink leading-[1.65]">{entry.check}</p>
      </section>

      {entry.pitfalls && (
        <section className="mt-5 rounded-[var(--radius-card)] bg-warn-wash px-6 py-6 sm:px-8 sm:py-7 break-inside-avoid">
          <h2 className="font-display text-[22px] font-medium leading-tight text-warn-ink mb-3">Watch out for</h2>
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
          <h2 className="font-sans text-[15px] font-semibold tracking-normal text-ink mb-2">Read more</h2>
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
