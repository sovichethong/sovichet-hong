import CopyButton from "@/components/handbook/CopyButton";
import EntryFigure from "@/components/handbook/EntryFigure";
import type { HandbookEntry } from "@/data/handbook/types";

export default function EntryView({ entry }: { entry: HandbookEntry }) {
  return (
    <article id={entry.id} className="scroll-mt-20 py-14 sm:py-16 border-t border-rule first:border-t-0 first:pt-0">
      <p className="text-sm font-medium text-accent-text mb-2">{entry.kind}</p>
      <h2 className="font-display text-[28px] sm:text-4xl font-medium leading-[1.12] text-ink mb-3">
        {entry.title}
      </h2>
      <p className="text-base text-muted leading-relaxed max-w-[62ch]">{entry.context}</p>
      <p className="mt-6 rounded-[var(--radius-input)] bg-accent-wash px-5 py-4 font-display text-xl leading-snug text-accent-deep">
        {entry.rule}
      </p>

      {entry.figure && <EntryFigure figure={entry.figure} />}

      <ol className="mt-8 divide-y divide-rule border-y border-rule">
        {entry.steps.map((step, i) => (
          <li key={step.title} className="py-4 grid grid-cols-[1.5rem_1fr] sm:grid-cols-[1.5rem_12rem_1fr] gap-x-3 gap-y-1">
            <span className="text-sm leading-6 text-muted tabular-nums">{i + 1}</span>
            <span className="text-[15px] leading-6 font-medium text-ink">{step.title}</span>
            <span className="col-start-2 sm:col-start-3 text-[15px] leading-6 text-ink-2 [overflow-wrap:anywhere]">
              {step.text}
            </span>
          </li>
        ))}
      </ol>

      {entry.code && (
        <figure className="mt-8 rounded-[var(--radius-input)] bg-graphite text-graphite-ink overflow-hidden break-inside-avoid">
          <figcaption className="px-4 py-2.5 border-b border-graphite-rule bg-graphite-2 flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-graphite-ink-2">{entry.code.label}</span>
            <CopyButton text={entry.code.lines.join("\n")} />
          </figcaption>
          {/* Focusable so keyboard users can scroll long lines. */}
          <pre
            tabIndex={0}
            role="region"
            aria-label={`Code: ${entry.code.label}`}
            className="px-4 py-4 font-mono text-[13px] leading-[1.7] overflow-x-auto focus-visible:outline-2 focus-visible:outline-accent-light focus-visible:-outline-offset-2"
          >
            <code>{entry.code.lines.join("\n")}</code>
          </pre>
        </figure>
      )}

      {entry.table && (
        <table className="mt-8 w-full text-left text-sm sm:text-[15px] leading-snug">
          <thead>
            <tr className="border-b border-rule-2">
              {entry.table.head.map((h) => (
                <th key={h} scope="col" className="py-2.5 pr-4 last:pr-0 font-medium text-muted text-sm">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {entry.table.rows.map((row) => (
              <tr key={row[0]} className="border-b border-rule align-top">
                {row.map((cell, i) => (
                  <td
                    key={i}
                    className={`py-3 pr-4 last:pr-0 [overflow-wrap:anywhere] ${i === 0 ? "text-ink font-medium" : "text-ink-2"}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className="cut-panel mt-8 px-5 py-5 sm:px-6 break-inside-avoid">
        <h3 className="font-display text-lg font-medium text-ink mb-1.5">
          {entry.kind === "Concept" ? "Try it yourself" : "How to check it"}
        </h3>
        <p className="text-[15px] text-ink-2 leading-relaxed">{entry.check}</p>
      </div>

      {entry.pitfalls && (
        <div className="mt-8">
          <h3 className="font-display text-lg font-medium text-ink mb-2.5">Watch out for</h3>
          <ul className="space-y-2.5">
            {entry.pitfalls.map((p) => (
              <li key={p} className="flex gap-3.5 text-[15px] text-ink-2 leading-relaxed">
                <span className="mt-3 w-2 h-px bg-accent-text shrink-0" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {entry.links && (
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {entry.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted underline decoration-rule-2 underline-offset-4 hover:text-accent-text hover:decoration-accent-text transition-colors rounded"
            >
              {l.label}
            </a>
          ))}
        </p>
      )}
    </article>
  );
}
