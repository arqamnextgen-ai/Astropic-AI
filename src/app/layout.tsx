import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BRAND_CONFIG } from "@/config/brand";

export const metadata: Metadata = {
  title: {
    default: `${BRAND_CONFIG.company.name} — ${BRAND_CONFIG.company.tagline}`,
    template: `%s | ${BRAND_CONFIG.company.parentName}`,
  },
  description: BRAND_CONFIG.company.mission,
  keywords: [
    "ASTROPIC AI",
    "ASTROPIC",
    "ASTRA university intelligence",
    "AURIX autonomous task execution",
    "enterprise AI automation",
    "codebase analysis",
    "agentic workflows",
  ],
  authors: [{ name: BRAND_CONFIG.company.parentName }],
  metadataBase: new URL(BRAND_CONFIG.domains.baseUrl),
  openGraph: {
    title: `${BRAND_CONFIG.company.name} — ${BRAND_CONFIG.company.tagline}`,
    description: BRAND_CONFIG.company.mission,
    url: BRAND_CONFIG.domains.baseUrl,
    siteName: BRAND_CONFIG.company.parentName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_CONFIG.company.name} — ${BRAND_CONFIG.company.tagline}`,
    description: BRAND_CONFIG.company.mission,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400;1,6..72,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0F172A] font-sans antialiased selection:bg-oxford-100 selection:text-oxford-900 bg-parchment-pattern">
        {/* Skip to Content for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-oxford focus:text-white focus:rounded-md shadow-lg"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
