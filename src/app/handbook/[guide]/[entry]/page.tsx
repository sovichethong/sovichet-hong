import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import EntryView from "@/components/handbook/EntryView";
import GuideContents from "@/components/handbook/GuideContents";
import { GUIDES } from "@/data/handbook";
import { SITE_URL } from "@/data/portfolio";

type Props = { params: Promise<{ guide: string; entry: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.flatMap((g) => g.entries.map((e) => ({ guide: g.slug, entry: e.id })));
}

// One reading order through the whole handbook, for the previous and next links.
const ORDER = GUIDES.flatMap((guide) => guide.entries.map((entry) => ({ guide, entry })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { guide, entry } = await params;
  const page = ORDER.find((p) => p.guide.slug === guide && p.entry.id === entry);
  if (!page) return {};
  const title = `${page.entry.title} | Hong Sovichet`;
  const description = `${page.entry.context} ${page.entry.rule}`;
  return {
    title,
    description,
    openGraph: { title, description, url: "./", type: "article", images: [`${SITE_URL}/og.png`] },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og.png`] },
  };
}

function TurnLink({ label, page }: { label: string; page?: (typeof ORDER)[number] }) {
  if (!page) return <span />;
  return (
    <Link
      href={`/handbook/${page.guide.slug}/${page.entry.id}/`}
      className={`group block rounded-[var(--radius-card)] bg-paper-2 hover:bg-paper-3 px-5 py-4 transition-colors ${
        label === "Next" ? "sm:text-right" : ""
      }`}
    >
      <span className="block text-sm text-muted">{label}</span>
      <span className="block mt-1 font-display text-xl leading-snug text-ink group-hover:text-accent-text transition-colors">
        {page.entry.title}
      </span>
    </Link>
  );
}

export default async function EntryPage({ params }: Props) {
  const { guide: slug, entry: id } = await params;
  const at = ORDER.findIndex((p) => p.guide.slug === slug && p.entry.id === id);
  if (at < 0) notFound();
  const { guide, entry } = ORDER[at];

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <Navbar />
      <main className="max-w-[76rem] mx-auto px-5 sm:px-8 pt-24 lg:pt-28 pb-24 grid grid-cols-1 lg:grid-cols-[15rem_minmax(0,46rem)] gap-8 lg:gap-20">
        <GuideContents guide={guide} currentId={entry.id} />
        <div className="min-w-0">
          <nav aria-label="Breadcrumb" className="no-print mb-5 text-[15px] text-muted">
            <Link href="/handbook/" className="hover:text-accent-text transition-colors rounded">
              Handbook
            </Link>
            <span aria-hidden="true" className="mx-2 text-rule-2">
              /
            </span>
            <Link href={`/handbook/${guide.slug}/`} className="hover:text-accent-text transition-colors rounded">
              {guide.title}
            </Link>
          </nav>
          <EntryView entry={entry} />
          <nav aria-label="Previous and next topic" className="no-print mt-16 grid gap-3 sm:grid-cols-2">
            <TurnLink label="Previous" page={ORDER[at - 1]} />
            <TurnLink label="Next" page={ORDER[at + 1]} />
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  );
}
