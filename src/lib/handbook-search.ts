export interface SearchTopic {
  href: string;
  guide: string;
  title: string;
  context: string;
  rule: string;
  steps: { title: string; text: string }[];
  /** Suggested before anything is typed. */
  suggested: boolean;
  /** Everything else that can be searched: context, steps, code, table rows, warnings. */
  lines: string[];
}

export interface SearchHit extends SearchTopic {
  /** The line that matched, when the title and rule do not show why this topic was found. */
  found?: string;
}

export function searchTopics(topics: SearchTopic[], query: string): SearchHit[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return topics.filter((t) => t.suggested);

  return topics
    .flatMap((t) => {
      const title = t.title.toLowerCase();
      const visible = `${title} ${t.guide} ${t.rule}`.toLowerCase();
      const all = `${visible} ${t.lines.join(" ")}`.toLowerCase();
      if (!words.every((w) => all.includes(w))) return [];
      const hidden = words.find((w) => !visible.includes(w));
      const found = hidden ? t.lines.find((l) => l.toLowerCase().includes(hidden))?.trim() : undefined;
      const score = words.reduce((n, w) => n + (title.includes(w) ? 2 : visible.includes(w) ? 1 : 0), 0);
      return [{ hit: { ...t, found }, score }];
    })
    .sort((a, b) => b.score - a.score)
    .map((r) => r.hit);
}
