import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { SITE_URL } from "@/data/portfolio";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Hong Sovichet | Senior Backend Developer",
  description:
    "Senior Backend Developer specializing in microservices, enterprise APIs, and distributed backend systems in Cambodia.",
  keywords: [
    "Backend Developer",
    "Java",
    "Spring Boot",
    "Microservices",
    "Enterprise APIs",
    "Cambodia",
    "Hong Sovichet",
  ],
  authors: [{ name: "Hong Sovichet" }],
  creator: "Hong Sovichet",
  metadataBase: new URL(`${SITE_URL}/`),
  // Relative, so every page declares its own address.
  alternates: { canonical: "./" },
  openGraph: {
    title: "Hong Sovichet | Senior Backend Developer",
    description:
      "Senior Backend Developer building reliable microservices and enterprise APIs. 7+ years in backend engineering.",
    url: "./",
    images: [`${SITE_URL}/og.png`],
    siteName: "Hong Sovichet",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hong Sovichet | Senior Backend Developer",
    description:
      "Senior Backend Developer building reliable microservices and enterprise APIs.",
    images: [`${SITE_URL}/og.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
