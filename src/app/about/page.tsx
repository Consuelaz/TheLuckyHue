import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

const PATH = "/about";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Why Lucky Colors exists: an independent, source-showing guide to 2027 lucky colors, zodiac color traditions and a transparent, entertainment-only color calculator.",
  path: PATH,
  ogImage: "/og/about.png",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "About", path: PATH },
];

export default function AboutPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          About
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">About Lucky Colors</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Lucky Colors is an independent editorial site about color symbolism, zodiac traditions and the idea of a
          “lucky color”. It exists to be useful for a small styling decision, honest about what it cannot tell
          you, and quick to load.
        </p>
      </header>

      <div className="prose-editorial mt-10">
        <h2>Why this site exists</h2>
        <p>
          Most pages about lucky colors do one of three things: they blend several traditions into one confident
          list, they invent predictions, or they copy each other until nobody remembers where the claim started.
          We wanted to try the opposite approach.
        </p>
        <p>
          Here, every palette says whether it comes from a documented system — such as the Chinese five-color
          reading of the 2027 Ding Wei year — or from our editors’ own styling choices. Methods are written out,
          references are linked, and each page carries the date it was last reviewed.
        </p>

        <h2>Who it is for</h2>
        <p>
          Anyone curious about New Year color traditions, zodiac color lists or Chinese five-element symbolism —
          whether you are picking a scarf, planning a print project, or simply comparing what different
          traditions say. No prior knowledge is assumed.
        </p>

        <h2>What we will not do</h2>
        <ul>
          <li>We will not claim a color brings wealth, health, love or good luck.</li>
          <li>We will not give medical, financial or legal advice, and nothing here should replace a professional.</li>
          <li>We will not invent sources, experts, testimonials or search-volume numbers.</li>
          <li>We will not ask for an account, email address or birth time, or store your birth date.</li>
          <li>We will not publish mass-generated pages that repeat the same answer for every keyword variant.</li>
        </ul>

        <h2>How the site is funded</h2>
        <p>
          The site is supported by display advertising served through Google AdSense. Ads are kept separate from
          editorial decisions: advertisers do not review, approve or influence palettes, guides, rankings or
          corrections, and no color recommendation is paid for. There are no affiliate links or sponsored
          placements at the moment. If either is added, it will be labeled where it appears and this page will
          be updated before it goes live. We also use Google Analytics 4 to measure aggregate traffic; details
          of the data advertising and analytics use are in the{" "}
          <Link href="/privacy">privacy policy</Link>.
        </p>

        <h2>Corrections and contact</h2>
        <p>
          If you spot a wrong date, a mislabeled tradition, a broken link or wording that overstates what a
          tradition claims, please write to{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>. We read every message,
          correct genuine errors, and update the review date on the affected page. The full process is described
          in our{" "}
          <Link href="/editorial-methodology">editorial methodology</Link>.
        </p>
      </div>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <nav aria-label="Site guides" className="mt-10 max-w-3xl">
        <p className="text-sm font-semibold text-ink">Start here</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {[
            { href: "/2027-lucky-colors", label: "2027 Lucky Colors" },
            { href: "/2027-lucky-colors-by-zodiac", label: "Colors by Zodiac" },
            { href: "/2027-chinese-zodiac", label: "2027 Chinese Zodiac" },
            { href: "/lucky-color-calculator", label: "Calculator" },
            { href: "/editorial-methodology", label: "Editorial Methodology" },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-medium text-ink-soft transition-colors hover:border-gold-soft hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
