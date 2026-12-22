"use client";

import { useEffect, useState } from "react";

export default function GuideContents({ entries }: { entries: { id: string; title: string }[] }) {
  const [activeId, setActiveId] = useState(entries[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (seen) => {
        const visible = seen.find((e) => e.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-20% 0px -75% 0px" }
    );
    entries.forEach((e) => {
      const el = document.getElementById(e.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [entries]);

  return (
    <nav aria-label="In this guide" className="no-print lg:sticky lg:top-24">
      <p className="text-sm font-medium text-ink mb-3">In this guide</p>
      <ol className="border-l border-rule-2">
        {entries.map((e) => (
          <li key={e.id}>
            <a
              href={`#${e.id}`}
              aria-current={activeId === e.id ? "location" : undefined}
              className={`block -ml-px border-l pl-4 py-1.5 text-sm leading-snug transition-colors ${
                activeId === e.id
                  ? "border-accent-text text-accent-text font-medium"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {e.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
