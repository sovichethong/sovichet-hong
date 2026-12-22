import CopyButton from "@/components/handbook/CopyButton";
import type { HandbookEntry } from "@/data/handbook/types";

const COMMENT: Record<string, string> = { java: "\\/\\/.*", sql: "--.*" };
const HASH_COMMENT = "(?<!\\S)#.*";

/** Dims comments and tints strings. Enough to scan short snippets without a highlighting library. */
function highlight(line: string, label: string) {
  const comment = COMMENT[label.split(".").pop() ?? ""] ?? HASH_COMMENT;
  const parts = line.split(new RegExp(`("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|${comment})`));
  // split() puts every match at an odd index.
  return parts.map((part, i) =>
    i % 2 === 0 ? (
      part
    ) : (
      <span key={i} className={/^["']/.test(part) ? "text-accent-2" : "text-graphite-muted"}>
        {part}
      </span>
    )
  );
}

export default function CodeBlock({ label, lines }: NonNullable<HandbookEntry["code"]>) {
  return (
    <figure className="rounded-[var(--radius-card)] bg-graphite text-graphite-ink overflow-hidden break-inside-avoid">
      <figcaption className="pl-5 pr-3 py-2.5 bg-graphite-2 flex items-center justify-between gap-3">
        <span className="min-w-0 font-mono text-[13px] text-graphite-ink-2 [overflow-wrap:anywhere]">{label}</span>
        <CopyButton text={lines.join("\n")} />
      </figcaption>
      {/* Focusable so keyboard users can scroll long lines. */}
      <pre
        tabIndex={0}
        role="region"
        aria-label={`Code: ${label}`}
        className="px-5 py-5 font-mono text-sm leading-[1.75] overflow-x-auto focus-visible:outline-2 focus-visible:outline-accent-light focus-visible:-outline-offset-2"
      >
        <code>
          {lines.map((line, i) => (
            <span key={i}>
              {highlight(line, label)}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
