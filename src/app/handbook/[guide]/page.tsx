import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ReadingPath from "@/components/handbook/ReadingPath";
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
        <header className="hero-grid pt-28 sm:pt-36 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <nav aria-label="Breadcrumb" className="no-print text-[15px] text-muted">
              <Link href="/handbook/" className="hover:text-accent-text transition-colors rounded">
                Handbook
              </Link>
            </nav>
            <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 lg:items-end">
              <h1 className="lg:col-span-7 font-display text-[44px] sm:text-[64px] leading-[1.02] text-ink">
                {guide.title}
              </h1>
              <p className="lg:col-span-5 text-lg text-ink-2 leading-relaxed">{guide.summary}</p>
            </div>
          </div>
        </header>

        <div className="max-w-[76rem] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-24">
          <ReadingPath guide={guide} />
          <p className="no-print mt-12 text-base text-muted">
            Next guide:{" "}
            <Link
              href={`/handbook/${next.slug}/`}
              className="font-medium text-ink underline decoration-rule-2 underline-offset-4 hover:text-accent-text transition-colors rounded"
            >
              {next.title}
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
