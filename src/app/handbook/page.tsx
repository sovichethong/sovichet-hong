import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import HandbookIndex from "@/components/handbook/HandbookIndex";
import { GUIDES } from "@/data/handbook";
import { SITE_URL } from "@/data/portfolio";

const title = "Backend handbook | Hong Sovichet";
const description =
  "Practical notes on identity, service patterns, and delivery. Every entry ends with a way to check the result.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "./", images: [`${SITE_URL}/og.png`] },
  twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og.png`] },
};

export default function HandbookPage() {
  const guides = GUIDES.map((g) => ({
    slug: g.slug,
    title: g.title,
    summary: g.summary,
    entries: g.entries.map((e) => ({
      id: e.id,
      kind: e.kind,
      title: e.title,
      context: e.context,
      search: [g.title, e.title, e.kind, e.context, e.rule, ...e.steps.flatMap((s) => [s.title, s.text])]
        .join(" ")
        .toLowerCase(),
    })),
  }));

  return (
    <div className="min-h-dvh bg-paper text-ink">
      <Navbar />
      <main>
        <header className="hero-grid pt-32 sm:pt-40 pb-10 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[72px] leading-[1.02] text-ink mb-5">
            Handbook
          </h1>
          <p className="text-lg text-ink-2 leading-relaxed max-w-[50ch]">
            Notes on backend problems that come up again and again. Each entry gives one rule, the
            steps, and a way to check the result.
          </p>
          </div>
        </header>
        <div className="max-w-[76rem] mx-auto px-5 sm:px-8 pb-20">
          <HandbookIndex guides={guides} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
