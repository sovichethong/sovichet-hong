"use client";

import { useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable; the code stays selectable.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="no-print font-sans text-xs font-medium px-2.5 py-1 rounded-[5px] border border-graphite-rule bg-graphite text-graphite-ink-2 hover:text-graphite-ink hover:border-accent-light transition-colors cursor-pointer"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
