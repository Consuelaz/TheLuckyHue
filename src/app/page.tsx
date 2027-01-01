import type { Metadata } from "next";
import Link from "next/link";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { FAQSection } from "@/components/faq-section";
import { homeFaqs } from "@/content/faqs";
import { editorialRecommendation, fiveColorRecommendation } from "@/content/recommendations";
import { siteConfig } from "@/content/site";
import { formatLongDate } from "@/lib/dates";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Lucky Colors — 2027 Lucky Color Guides & Calculator",
  description:
    "Explore 2027 lucky colors by tradition: Chinese five-color symbolism for the Ding Wei year and clearly labeled editorial palettes. Then make a shareable color card for fun.",
  path: "/",
  absoluteTitle: true,
  ogImage: "/og/home.png",
});

const guideCards = [
  {
    href: "/2027-lucky-colors",
    label: "2027 Lucky Colors",
    description: "The five-color year reading and an editorial palette, each with its method and source.",
  },
  {
    href: "/2027-lucky-colors-by-zodiac",
    label: "Lucky Colors by Zodiac",
    description: "Editorial palettes for all 12 Western zodiac signs, with boundaries and caveats stated.",
  },
  {
    href: "/2027-chinese-zodiac",
    label: "2027 Chinese Zodiac",
    description: "The Fire Goat, Lunar New Year dates, and why January birthdays can get the wrong animal.",
  },
  {
    href: "/lucky-color-themes",
    label: "Lucky Color Themes",
    description: "Love, career, creativity and calm — four editorial palettes and how they pair with each sign.",
  },
  {
    href: "/lucky-colors-by-birth-year",
    label: "Colors by Birth Year",
    description: "Look up any birth year from 1930 to 2035 for its animal, stem–branch pillar and element colors.",
  },
];

const pillars = [
  {
    title: "Traditions, named",
    body: "Every palette says whether it comes from a documented system — like the Chinese five colors — or from our editors' own choices. We never dress up an editorial pick as an ancient rule.",
  },
  {
    title: "Methods, shown",
    body: "The calculator is a small date lookup, not a model making things up. You can see the date table, the palette data and the exact steps that produced your card.",
  },
  {
    title: "No promises",
    body: "No color here is claimed to bring wealth, health or love. Different schools disagree with each other, and we would rather tell you that than sell certainty.",
  },
];

export default function HomePage() {
  const five = fiveColorRecommendation.colors;
  const editorial = editorialRecommendation.colors;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-20">
          <div>
            <p className="eyebrow">
              <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
              2027 · Sources showing
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
              Lucky colors for 2027, explained by the tradition behind them.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
              Compare the Chinese five-color reading of the 2027 Ding Wei year with an editorial palette, see the
              method behind each one, then make a shareable color card for fun.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/lucky-color-calculator" className="btn-primary w-full sm:w-auto">
                Find Your Lucky Colors for 2027
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/2027-lucky-colors" className="btn-secondary w-full sm:w-auto">
                Read the 2027 guide
              </Link>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-muted">
              <li>Sources cited</li>
              <li aria-hidden="true">·</li>
              <li>No predictions</li>
              <li aria-hidden="true">·</li>
              <li>Birth date stays in your browser</li>
            </ul>
          </div>

          {/* Palette preview card */}
          <div className="card-surface rounded-[2rem] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">2027 palettes at a glance</p>
              <span className="rounded-full bg-gold-wash px-2.5 py-1 text-xs font-semibold text-ink">Ding Wei year</span>
            </div>

            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Chinese five-color reading
            </p>
            <ul className="mt-2.5 grid list-none grid-cols-3 gap-2.5 p-0">
              {five.map((color) => (
                <li key={color.hex}>
                  <span
                    aria-hidden="true"
                    className="block h-20 rounded-xl ring-1 ring-inset ring-ink/10 sm:h-24"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="mt-1.5 block text-xs font-semibold text-ink">{color.name}</span>
                  <span className="block font-mono text-[0.7rem] text-ink-muted">{color.hex}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-line pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Editorial · Quiet Ochre
              </p>
              <ul className="mt-2.5 flex list-none gap-1.5 p-0">
                {editorial.map((color) => (
                  <li key={color.hex} className="flex-1">
                    <span
                      aria-hidden="true"
                      className="block h-9 rounded-lg ring-1 ring-inset ring-ink/15"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="sr-only">
                      {color.name}, {color.hex}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              A traditional frame on top, an editorial palette below. Different starting points, different answers —
              and both are labeled.
            </p>
          </div>
        </div>
      </section>

      {/* What lucky color means here */}
      <section aria-labelledby="meaning-heading" className="border-y border-line bg-parchment/60">
        <div className="container-page py-12 sm:py-16">
          <div className="max-w-2xl">
            <h2 id="meaning-heading" className="font-display text-3xl leading-tight text-ink sm:text-4xl">
              What “lucky color” means on this site
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Color luck is a cultural idea, not a scientific one. We keep it useful by telling you where each
              answer comes from and how far it can be trusted.
            </p>
          </div>
          <ul className="mt-8 grid list-none gap-5 p-0 md:grid-cols-3">
            {pillars.map((pillar, index) => (
              <li key={pillar.title} className="rounded-2xl border border-line bg-card p-5">
                <span className="font-mono text-xs font-semibold text-gold">0{index + 1}</span>
                <h3 className="mt-2 font-display text-xl leading-snug text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pillar.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2027 at a glance */}
      <section aria-labelledby="glance-heading" className="container-page py-12 sm:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 id="glance-heading" className="font-display text-3xl leading-tight text-ink sm:text-4xl">
              2027 at a glance
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              A few facts the rest of the site builds on, each traceable to the calendar sources listed in our
              methodology.
            </p>
          </div>
          <Link href="/2027-chinese-zodiac" className="link-inline self-start text-sm sm:self-auto">
            How the 2027 zodiac year works
          </Link>
        </div>
        <dl className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { term: "Zodiac year", detail: "Ding Wei — the Fire Goat" },
            { term: "Lunar New Year", detail: "Saturday, February 6, 2027" },
            { term: "Zodiac year ends", detail: "January 25, 2028" },
            { term: "Five-color reading", detail: "Red (Fire) and yellow (Earth)" },
          ].map((item) => (
            <div key={item.term} className="card-surface p-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">{item.term}</dt>
              <dd className="mt-2 font-display text-xl leading-snug text-ink">{item.detail}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-ink-muted">
          Editorially reviewed {formatLongDate(siteConfig.lastReviewed)}. Dates follow published conversion tables.
        </p>
      </section>

      {/* Guides */}
      <section className="container-page">
        <div className="rounded-[2rem] border border-line bg-card px-5 py-8 sm:px-8 sm:py-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl leading-tight text-ink sm:text-4xl">Start with a guide</h2>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              Five guides cover the year, the signs, the calendar, the color themes and birth-year readings. The
              calculator turns any of them into a card you can share.
            </p>
          </div>
          <ul className="mt-7 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {guideCards.map((card) => (
              <li key={card.href} className="h-full">
                <Link
                  href={card.href}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-ivory p-5 transition-colors hover:border-gold-soft hover:bg-white"
                >
                  <span className="font-display text-xl leading-snug text-ink">{card.label}</span>
                  <span className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-soft">{card.description}</span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                    Open the guide
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page">
        <FAQSection
          items={homeFaqs}
          heading="Quick answers"
          intro="The questions visitors ask before they use a color calculator."
          id="home-faq"
        />
      </section>

      {/* Disclaimer + CTA */}
      <section className="container-page mt-14">
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <EntertainmentDisclaimer />
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/lucky-color-calculator" className="btn-primary">
              Find Your Lucky Colors for 2027
            </Link>
            <Link href="/editorial-methodology" className="btn-secondary">
              Read the methodology
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
