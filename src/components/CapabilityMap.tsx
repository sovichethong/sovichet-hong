import { CAPABILITIES } from "@/data/portfolio";

export default function CapabilityMap() {
  return (
    <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 border-t border-rule">
      {CAPABILITIES.map((cap) => (
        <li key={cap.id} className="py-8 sm:py-10 border-b border-rule min-w-0">
          <div className="flex items-baseline gap-4 mb-3">
            <span className="font-display text-[15px] font-medium text-accent-text tabular-nums">
              {cap.index}
            </span>
            <p className="font-sans text-[15px] text-muted">{cap.label}</p>
          </div>
          <h3 className="font-display text-2xl sm:text-[28px] leading-tight font-medium text-ink mb-3">
            {cap.title}
          </h3>
          {/* The list below says the same in more detail, so phones skip this. */}
          <p className="hidden sm:block text-[17px] text-ink-2 leading-relaxed mb-5 max-w-[52ch]">{cap.detail}</p>
          <ul className="space-y-2.5">
            {cap.highlights.map((h) => (
              <li key={h} className="flex gap-3.5 text-[15px] text-muted leading-relaxed">
                <span className="mt-[0.8em] w-2 h-px bg-accent-text shrink-0" aria-hidden="true" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
