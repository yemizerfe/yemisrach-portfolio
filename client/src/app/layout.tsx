import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { defaultMetadata, siteUrl } from "@/lib/seo";
import { siteConfig } from "@/data/site";

import "./globals.css";

export const metadata: Metadata = defaultMetadata;

/** Structured data: who the site is about, stated factually. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteUrl,
  jobTitle: siteConfig.role,
  description:
    "Software engineer focused on backend development, APIs, databases and system design.",
  sameAs: [siteConfig.github],
  knowsAbout: [
    "Backend development",
    "REST APIs",
    "Databases",
    "System design",
    "Web application development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      // The page scrolls smoothly for section links; telling Next about it
      // keeps its route transitions from fighting the CSS behaviour.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-[60] focus-visible:rounded-lg focus-visible:bg-primary focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-medium focus-visible:text-primary-foreground"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main">{children}</main>

        <Footer />

        <script
          type="application/ld+json"
          // Serialised server-side; content is a static object, no user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
