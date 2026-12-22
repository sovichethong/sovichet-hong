import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import HandbookIndex from "@/components/handbook/HandbookIndex";
import { SITE_URL } from "@/data/portfolio";

const title = "Backend handbook | Hong Sovichet";
const description =
  "Backend notes on identity, cryptography, service patterns, delivery, and observability. Every topic ends with something to check or try.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "./", images: [`${SITE_URL}/og.png`] },
  twitter: { card: "summary_large_image", title, description, images: [`${SITE_URL}/og.png`] },
};

export default function HandbookPage() {
  return (
    <div className="min-h-dvh bg-paper text-ink">
      <Navbar />
      <main>
        <header className="hero-grid pt-32 sm:pt-40 pb-10 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 lg:items-end">
            <h1 className="lg:col-span-7 font-display text-[56px] sm:text-[80px] leading-[0.98] text-ink">Handbook</h1>
            <p className="lg:col-span-5 text-lg text-ink-2 leading-relaxed">
              Backend problems that come up again and again. Each topic gives one rule to remember, the
              steps, and a way to check the result.
            </p>
          </div>
        </header>
        <div className="max-w-[76rem] mx-auto px-5 sm:px-8 pb-20">
          <HandbookIndex />
        </div>
      </main>
      <Footer />
    </div>
  );
}
