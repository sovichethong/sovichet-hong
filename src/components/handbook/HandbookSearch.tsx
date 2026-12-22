"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BASE_PATH } from "@/data/portfolio";
import { searchTopics, type SearchTopic } from "@/lib/handbook-search";

const OPEN_EVENT = "open-handbook-search";

export function SearchButton({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-keyshortcuts="Meta+K Control+K"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={className}
    >
      <svg viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <circle cx="8.5" cy="8.5" r="5.5" />
        <path d="m13 13 4.5 4.5" />
      </svg>
      {children}
    </button>
  );
}

export default function HandbookSearch() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [topics, setTopics] = useState<SearchTopic[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [query, setQuery] = useState("");
  const [activeHref, setActiveHref] = useState("");

  useEffect(() => {
    let loaded = false;
    const open = async () => {
      if (!dialog.current || dialog.current.open) return;
      dialog.current.showModal();
      input.current?.select();
      if (loaded) return;
      setStatus("loading");
      try {
        const res = await fetch(`${BASE_PATH}/handbook/search.json`);
        if (!res.ok) throw new Error(String(res.status));
        setTopics(await res.json());
        loaded = true;
        setStatus("ready");
      } catch {
        setStatus("failed");
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener(OPEN_EVENT, open);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener(OPEN_EVENT, open);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const asked = query.trim() !== "";
  const hits = searchTopics(topics, query);
  // The answer on the right follows the pointer or the arrow keys, and falls back to the best match.
  const active = hits.find((t) => t.href === activeHref) ?? hits[0];

  // Arrow keys walk through the search box and the results; Enter in the box opens the topic on show.
  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    const links = [...e.currentTarget.querySelectorAll<HTMLAnchorElement>("li a")];
    const at = links.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      links[Math.min(at + 1, links.length - 1)]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (at > 0) links[at - 1].focus();
      else input.current?.focus();
    } else if (e.key === "Enter" && !e.nativeEvent.isComposing && document.activeElement === input.current) {
      e.preventDefault();
      if (asked && active) links[hits.indexOf(active)]?.click();
    }
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Search the handbook"
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="no-print fixed m-0 sm:mx-auto sm:mt-[8vh] h-dvh w-full max-h-none max-w-none sm:h-auto sm:max-h-[80dvh] sm:w-[calc(100%-3rem)] sm:max-w-[46rem] lg:h-[min(42rem,80dvh)] lg:max-w-[68rem] sm:rounded-[var(--radius-card)] bg-paper text-ink shadow-[var(--shadow-liquid)] backdrop:bg-shade/40 backdrop:backdrop-blur-[3px] overflow-hidden"
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        <div className="flex items-center gap-3 px-5 sm:px-8 pt-5 pb-3 sm:pt-7 sm:pb-5">
          <input
            ref={input}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveHref("");
            }}
            aria-label="What do you want to solve?"
            placeholder="What do you want to solve?"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
            className="min-w-0 flex-1 bg-transparent font-display text-[22px] sm:text-[30px] leading-tight text-ink placeholder:text-muted outline-none"
          />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="shrink-0 rounded-[var(--radius-input)] px-3 py-2 text-[15px] text-ink-2 hover:bg-paper-2 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

        <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="overflow-y-auto overscroll-contain px-2 sm:px-5 pb-6">
            <p role="status" className="px-3 pb-3 text-[15px] text-muted">
              {status === "loading" && "Loading topics"}
              {status === "failed" && "Search could not load. Check your connection, then close this and open it again."}
              {status === "ready" && !asked && "Does one of these sound familiar?"}
              {status === "ready" && asked && hits.length > 0 && `${hits.length} ${hits.length === 1 ? "topic" : "topics"}`}
              {status === "ready" && asked && hits.length === 0 && "Nothing matches. Try one shorter word, such as token or retry."}
            </p>
            <ul className="space-y-1">
              {hits.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    prefetch={false}
                    onClick={() => dialog.current?.close()}
                    onFocus={() => setActiveHref(t.href)}
                    onMouseMove={() => setActiveHref(t.href)}
                    className={`block rounded-[var(--radius-input)] px-3 py-3 ${t === active ? "lg:bg-accent-wash" : ""}`}
                  >
                    {asked ? (
                      <>
                        <span className="block font-display text-xl leading-snug text-ink">{t.title}</span>
                        <span className="mt-1 block text-base leading-relaxed text-ink-2 lg:sr-only">{t.rule}</span>
                        {t.found && (
                          <span className="mt-1 block text-[15px] leading-relaxed text-muted line-clamp-2 [overflow-wrap:anywhere]">
                            {t.found}
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <span className="block text-[17px] leading-[1.5] text-ink">{t.context}</span>
                        <span className="mt-1 block text-[15px] text-accent-text">{t.title}</span>
                      </>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* A visual preview of the focused link, so it is hidden from screen readers. */}
          {active && (
            <div aria-hidden="true" className="hidden lg:flex min-h-0 flex-col bg-paper-2 rounded-tl-[var(--radius-card)]">
              {/* The key starts each preview at the top. */}
              <div key={active.href} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-8 py-7">
                <p className="rule-plate px-7 py-7 font-display text-[26px] leading-[1.22] text-balance">{active.rule}</p>
                <ol className="mt-6 space-y-4">
                  {active.steps.map((step, i) => (
                    <li key={step.title} className="grid grid-cols-[1.5rem_1fr] text-base leading-relaxed text-ink-2">
                      <span className="font-medium text-accent-text tabular-nums">{i + 1}</span>
                      <span>
                        <span className="block font-semibold text-ink">{step.title}</span>
                        {step.text}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="border-t border-rule-2 px-8 py-4">
                <Link
                  href={active.href}
                  prefetch={false}
                  tabIndex={-1}
                  onClick={() => dialog.current?.close()}
                  className="key-primary inline-flex items-center"
                >
                  Open the full topic
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
