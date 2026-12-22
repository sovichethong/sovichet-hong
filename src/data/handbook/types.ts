export type EntryKind = "Workflow" | "Pattern" | "Algorithm" | "Checklist" | "Concept";

export type Figure =
  | { type: "flow"; caption: string; steps: { label: string; note: string }[] }
  | {
      type: "sequence";
      caption: string;
      actors: string[];
      /** from and to are indexes into actors. */
      messages: { from: number; to: number; text: string }[];
    };

export interface HandbookEntry {
  id: string;
  kind: EntryKind;
  title: string;
  context: string;
  /** The one sentence to remember. */
  rule: string;
  figure?: Figure;
  steps: { title: string; text: string }[];
  code?: { label: string; lines: string[] };
  table?: { head: string[]; rows: string[][] };
  /** A test that proves the entry was applied correctly, or for a Concept, something to try. */
  check: string;
  pitfalls?: string[];
  links?: { label: string; href: string }[];
}

export interface Guide {
  slug: string;
  title: string;
  summary: string;
  /** What this stage of the roadmap teaches. Leave out for optional guides. */
  roadmap?: string;
  /** The three topics that open the guide page, in order. */
  readFirst: [string, string, string];
  entries: HandbookEntry[];
}
