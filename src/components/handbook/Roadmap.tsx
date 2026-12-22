import Link from "next/link";
import { GUIDES } from "@/data/handbook";

// Guides without a roadmap line are optional reading.
const STAGES = GUIDES.filter((g) => g.roadmap);
const OPTIONAL = GUIDES.filter((g) => !g.roadmap);

const link = "underline underline-offset-4 transition-colors rounded";

/** The guides in reading order, as stops on one line: across on desktop, down on phones. */
export default function Roadmap() {
  return (
    <section aria-labelledby="roadmap" className="mb-14 sm:mb-16">
      <h2 id="roadmap" className="font-display text-[28px] sm:text-[32px] font-medium leading-tight text-ink">
        Where to start
      </h2>
      <p className="mt-2 text-[17px] leading-relaxed text-ink-2">
        New here? Read the guides in this order. If you came with a problem, search for it.
      </p>
      <ol className="mt-7 grid grid-cols-1 lg:grid-cols-5">
        {STAGES.map((guide, i) => (
          <li key={guide.slug} className="group relative pl-14 pb-7 last:pb-0 lg:pl-0 lg:pb-0 lg:pt-14 lg:pr-6">
            <span
              aria-hidden="true"
              className="absolute left-[17px] top-0 bottom-0 w-0.5 bg-rule-2 group-last:hidden lg:left-0 lg:right-0 lg:top-[17px] lg:bottom-auto lg:h-0.5 lg:w-auto"
            />
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 grid size-9 place-items-center rounded-full bg-accent text-accent-ink font-medium tabular-nums"
            >
              {i + 1}
            </span>
            <h3 className="pt-1 lg:pt-0 font-display text-[22px] font-medium leading-snug text-ink">
              <Link
                href={`/handbook/${guide.slug}/`}
                className={`${link} decoration-rule-2 hover:text-accent-text hover:decoration-current`}
              >
                {guide.title}
              </Link>
            </h3>
            <p className="mt-1.5 text-base leading-relaxed text-ink-2">{guide.roadmap}</p>
          </li>
        ))}
      </ol>
      {OPTIONAL.map((guide) => (
        <p key={guide.slug} className="mt-7 text-base leading-relaxed text-muted">
          Optional:{" "}
          <Link
            href={`/handbook/${guide.slug}/`}
            className={`${link} font-medium text-ink decoration-rule-2 hover:text-accent-text`}
          >
            {guide.title}
          </Link>{" "}
          explains the theory. Read it any time after stage 2.
        </p>
      ))}
    </section>
  );
}
