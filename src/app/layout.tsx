import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/content/site";
import { gtagConfigSnippet, gtagLoaderSrc } from "@/lib/analytics";
import { organizationJsonLd, websiteJsonLd } from "@/lib/jsonld";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const defaultTitle = "Lucky Colors — 2027 Lucky Color Guides & Calculator";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "lifestyle",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, address: false, email: false },
  // Tells Google which AdSense account this site belongs to (site verification
  // alongside the loader script below).
  ...(siteConfig.adsenseClient
    ? { other: { "google-adsense-account": siteConfig.adsenseClient } }
    : {}),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#faf6ee",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="flex min-h-dvh flex-col bg-ivory text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ivory"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <JsonLd data={[websiteJsonLd(), organizationJsonLd()]} />
        {/*
          Google Analytics 4. Loaded only when NEXT_PUBLIC_GA_MEASUREMENT_ID is
          set at build time; React 19 hoists the async loader into <head>.
          Page views and client-side route changes are counted by GA4's
          enhanced measurement.
        */}
        {siteConfig.gaMeasurementId ? (
          <>
            <script async src={gtagLoaderSrc(siteConfig.gaMeasurementId)} />
            <script
              dangerouslySetInnerHTML={{ __html: gtagConfigSnippet(siteConfig.gaMeasurementId) }}
            />
          </>
        ) : null}
        {/*
          Google AdSense loader. React 19 hoists async scripts with a `src` into
          the document head during server rendering, so the static export ships
          it in <head> of every page. Publisher id lives in src/content/site.ts.
        */}
        {siteConfig.adsenseClient ? (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsenseClient}`}
            crossOrigin="anonymous"
          />
        ) : null}
      </body>
    </html>
  );
}
