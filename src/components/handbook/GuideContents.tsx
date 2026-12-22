"use client";

import { useEffect, useRef, useState } from "react";

type Topic = { id: string; title: string };

/** The topics of one guide, marking the one being read: a line that fills on desktop, a bar under the menu on phones. */
export default function GuideContents({ title, topics }: { title: string; topics: Topic[] }) {
  const [currentId, setCurrentId] = useState(topics[0].id);
  const bar = useRef<HTMLDetailsElement>(null);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const at = topics.findIndex((t) => t.id === currentId);

  useEffect(() => {
    const articles = topics.map((t) => document.getElementById(t.id));
    const update = () => {
      // The reader's place is a line a quarter of the way down the screen.
      const line = window.innerHeight / 4;
      let current = 0;
      articles.forEach((article, i) => {
        if (!article) return;
        const { top, height } = article.getBoundingClientRect();
        if (top <= line) current = i;
        const read = Math.min(1, Math.max(0, (line - top) / height));
        fills.current[i]?.style.setProperty("scale", `1 ${read}`);
      });
      setCurrentId(topics[current].id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [topics]);

  return (
    <nav
      aria-label={`Topics in ${title}`}
      className="no-print sticky top-16 z-20 -mx-5 sm:-mx-8 lg:-mx-1 lg:px-1 lg:top-24 lg:self-start lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto"
    >
      <details ref={bar} className="lg:hidden border-b border-rule bg-paper px-5 sm:px-8">
        <summary className="flex cursor-pointer items-center gap-3 py-3.5 text-base text-ink">
          <span className="min-w-0 flex-1 truncate font-medium">{topics[at].title}</span>
          <span className="shrink-0 text-[15px] text-muted tabular-nums">
            {at + 1} of {topics.length}
          </span>
          <svg viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m1 1.5 5 5 5-5" />
          </svg>
        </summary>
        <div className="-mx-3 max-h-[60dvh] overflow-y-auto overscroll-contain pb-4">
          <ul className="space-y-0.5">
            {topics.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  aria-current={t.id === currentId ? "location" : undefined}
                  onClick={() => bar.current?.removeAttribute("open")}
                  className={`block rounded-[var(--radius-input)] px-3 py-2.5 text-base leading-snug ${
                    t.id === currentId ? "bg-accent-wash text-accent-deep font-medium" : "text-ink-2"
                  }`}
                >
                  {t.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </details>
      {/* With a mouse, the other names wait until the line is hovered or focused. Touch screens always show them. */}
      <ul className="group hidden lg:block py-1">
        {topics.map((t, i) => (
          <li key={t.id}>
            <a
              href={`#${t.id}`}
              aria-current={t.id === currentId ? "location" : undefined}
              className="flex min-h-11 gap-4 py-0.5 text-[15px] leading-snug rounded"
            >
              <span aria-hidden="true" className="relative w-1 shrink-0 overflow-hidden rounded-full bg-rule-2">
                <span
                  ref={(el) => {
                    fills.current[i] = el;
                  }}
                  className="absolute inset-0 origin-top scale-y-0 bg-accent"
                />
              </span>
              <span
                className={`self-center py-1.5 transition-[opacity,color] duration-200 hover:text-accent-text ${
                  t.id === currentId
                    ? "text-accent-deep font-medium"
                    : "text-ink-2 [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                }`}
              >
                {t.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
