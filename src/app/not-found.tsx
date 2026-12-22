import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-dvh bg-paper text-ink flex items-center px-5 sm:px-8">
      <div className="max-w-6xl mx-auto w-full">
        <h1 className="font-display text-5xl sm:text-6xl leading-[1.04] mb-5">This page does not exist</h1>
        <p className="text-lg text-ink-2 leading-relaxed max-w-[46ch] mb-8">
          The address may be wrong, or the page has moved. Every handbook topic is listed in one place.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/handbook/" className="key-primary inline-flex items-center">
            Open the handbook
          </Link>
          <Link href="/" className="key-secondary inline-flex items-center">
            Go to the home page
          </Link>
        </div>
      </div>
    </main>
  );
}
