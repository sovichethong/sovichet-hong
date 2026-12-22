import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import EntryView from "@/components/handbook/EntryView";
import GuideContents from "@/components/handbook/GuideContents";
import { GUIDES } from "@/data/handbook";
import { SITE_URL } from "@/data/portfolio";

type Props = { params: Promise<{ guide: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ guide: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { guide: slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return {};
  const title = `${guide.title} | Hong Sovichet`;
  const description = guide.summary;
  return {
    title,
    description,
    openGraph: { title, description, url: "./", type: "article", images: [`${SITE_URL}/og.png`] },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og.png`] },
  };
}

export default async function GuidePage({ params }: Props) {
  const { guide: slug } = await params;
  const index = GUIDES.findIndex((g) => g.slug === slug);
  if (index < 0) notFound();
  const guide = GUIDES[index];
  const next = GUIDES[(index + 1) % GUIDES.length];

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <Navbar />
      <main>
        <header className="hero-grid pt-28 sm:pt-36 pb-12 sm:pb-16 px-5 sm:px-8 border-b border-rule">
          <div className="max-w-6xl mx-auto">
            <Link
              href="/handbook/"
              className="no-print text-sm text-muted underline decoration-rule-2 underline-offset-4 hover:text-accent-text transition-colors rounded"
            >
              All guides
            </Link>
            <h1 className="mt-5 font-display text-[40px] sm:text-6xl leading-[1.04] text-ink mb-5 max-w-[18ch]">
              {guide.title}
            </h1>
            <p className="text-lg text-ink-2 leading-relaxed max-w-[58ch]">{guide.summary}</p>
          </div>
        </header>

        <div className="max-w-[76rem] mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-3">
            <GuideContents entries={guide.entries.map(({ id, title }) => ({ id, title }))} />
          </div>
          <div className="lg:col-span-9 min-w-0">
            {guide.entries.map((entry) => (
              <EntryView key={entry.id} entry={entry} />
            ))}
            <p className="no-print border-t border-rule pt-8 text-sm text-muted">
              Next guide:{" "}
              <Link
                href={`/handbook/${next.slug}/`}
                className="font-medium text-ink underline decoration-rule-2 underline-offset-4 hover:text-accent-text transition-colors rounded"
              >
                {next.title}
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
