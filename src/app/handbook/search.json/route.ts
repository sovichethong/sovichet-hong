import { GUIDES } from "@/data/handbook";
import type { SearchTopic } from "@/lib/handbook-search";

export const dynamic = "force-static";

// Shown before anything is typed: topics whose context reads like a problem someone has right now.
const SUGGESTED = [
  "failed-rollout",
  "incident-triage",
  "timeouts-retries",
  "record-ownership",
  "secrets-outside",
  "refresh-rotation",
];

export function GET() {
  const topics: SearchTopic[] = GUIDES.flatMap((g) =>
    g.entries.map((e) => ({
      href: `/handbook/${g.slug}/#${e.id}`,
      guide: g.title,
      title: e.title,
      context: e.context,
      rule: e.rule,
      steps: e.steps,
      suggested: SUGGESTED.includes(e.id),
      lines: [
        e.context,
        ...e.steps.map((s) => `${s.title}. ${s.text}`),
        ...(e.table?.rows.map((r) => r.join(", ")) ?? []),
        ...(e.pitfalls ?? []),
        e.check,
        ...(e.code ? [e.code.label, ...e.code.lines] : []),
      ],
    }))
  );
  return Response.json(topics);
}
