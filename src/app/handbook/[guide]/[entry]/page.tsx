import type { Metadata } from "next";
import { GUIDES } from "@/data/handbook";
import { BASE_PATH, SITE_URL } from "@/data/portfolio";

type Props = { params: Promise<{ guide: string; entry: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.flatMap((g) => g.entries.map((e) => ({ guide: g.slug, entry: e.id })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { guide } = await params;
  return { title: "Topic moved | Hong Sovichet", alternates: { canonical: `${SITE_URL}/handbook/${guide}/` } };
}

/** Topics used to have their own page. GitHub Pages has no redirects, so this sends old links to the topic in its guide. */
export default async function MovedTopic({ params }: Props) {
  const { guide, entry } = await params;
  const href = `${BASE_PATH}/handbook/${guide}/#${entry}`;
  return (
    <main className="min-h-dvh bg-paper text-ink px-5 pt-24 text-lg">
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      This topic moved.{" "}
      <a href={href} className="text-accent-text underline underline-offset-4">
        Open it in its guide
      </a>
    </main>
  );
}
