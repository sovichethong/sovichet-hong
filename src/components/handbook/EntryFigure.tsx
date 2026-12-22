import type { Figure } from "@/data/handbook/types";

function Arrow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 16 12" width="16" height="12" fill="none" aria-hidden="true" className={className}>
      <path
        d="M1 6h13m0 0-4-4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Flow({ steps }: Extract<Figure, { type: "flow" }>) {
  return (
    <ol
      style={{ "--n": steps.length } as React.CSSProperties}
      className="grid gap-7 sm:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
    >
      {steps.map((step, i) => (
        <li key={step.label} className="relative rounded-[7px] border border-rule-2 bg-key-face px-3 py-3">
          <p className="text-sm font-medium text-ink leading-snug">{step.label}</p>
          <p className="text-[13px] text-muted leading-snug mt-1">{step.note}</p>
          {i < steps.length - 1 && (
            <Arrow className="absolute text-accent-text left-1/2 -bottom-5 -ml-2 rotate-90 sm:rotate-0 sm:ml-0 sm:left-auto sm:-right-[23px] sm:bottom-auto sm:top-1/2 sm:-mt-1.5" />
          )}
        </li>
      ))}
    </ol>
  );
}

function Sequence({ actors, messages }: Extract<Figure, { type: "sequence" }>) {
  return (
    <>
      {/* Drawn from sm up; the list below carries the same content on phones and for screen readers. */}
      <div aria-hidden="true" className="hidden sm:block relative">
        <div className="absolute inset-0 flex">
          {actors.map((actor) => (
            <span key={actor} className="flex-1 flex justify-center">
              <span className="w-px bg-rule-2" />
            </span>
          ))}
        </div>
        <div className="relative flex">
          {actors.map((actor) => (
            <span key={actor} className="flex-1 flex justify-center">
              <span className="rounded-[7px] border border-rule-2 bg-key-face px-3.5 py-2 text-sm font-medium text-ink">
                {actor}
              </span>
            </span>
          ))}
        </div>
        {/* Two grid columns per actor, so every lifeline sits on a grid line. */}
        <div
          style={{ "--n": actors.length * 2 } as React.CSSProperties}
          className="relative grid grid-cols-[repeat(var(--n),minmax(0,1fr))] gap-y-4 pt-5 pb-3"
        >
          {messages.map((m, i) => {
            const self = m.from === m.to;
            const left = Math.min(m.from, m.to);
            const right = Math.max(m.from, m.to);
            return (
              <div
                key={i}
                style={{
                  gridRow: i + 1,
                  gridColumn: self ? `${m.from * 2 + 1} / span 2` : `${left * 2 + 2} / ${right * 2 + 2}`,
                }}
                className="flex flex-col items-center justify-end"
              >
                <p
                  className={`text-[13px] leading-snug text-center text-ink-2 bg-paper px-1.5 mx-3 ${
                    self ? "rounded-[5px] border border-rule-2 px-2.5 py-1.5" : ""
                  }`}
                >
                  {m.text}
                </p>
                {!self && (
                  <div
                    className={`relative w-full h-3 text-accent-text ${m.to < m.from ? "rotate-180" : ""}`}
                  >
                    <span className="absolute left-0 right-1 top-1/2 h-px bg-current" />
                    <Arrow className="absolute right-0 top-0" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <ol className="sm:sr-only space-y-3">
        {messages.map((m, i) => (
          <li key={i} className="flex gap-3 text-sm leading-snug">
            <span className="text-muted tabular-nums shrink-0">{i + 1}</span>
            <span>
              <span className="block text-muted">
                {m.from === m.to ? actors[m.from] : `${actors[m.from]} to ${actors[m.to]}`}
              </span>
              <span className="text-ink">{m.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

export default function EntryFigure({ figure }: { figure: Figure }) {
  return (
    <figure className="my-8 rounded-[var(--radius-card)] border border-rule bg-paper p-5 sm:p-6 break-inside-avoid">
      {figure.type === "flow" ? <Flow {...figure} /> : <Sequence {...figure} />}
      <figcaption className="mt-5 pt-4 border-t border-rule text-sm text-muted">{figure.caption}</figcaption>
    </figure>
  );
}
