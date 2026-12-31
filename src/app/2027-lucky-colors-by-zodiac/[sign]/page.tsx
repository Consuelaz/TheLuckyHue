import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { ColorPalette } from "@/components/color-palette";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { FAQSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { MethodologyNote } from "@/components/methodology-note";
import { RelatedGuides } from "@/components/related-guides";
import { REVIEWED_AT } from "@/content/recommendations";
import {
  ZODIAC_SIGN_BASE_PATH,
  signPageCopy,
  zodiacSignOgImage,
  zodiacSignPath,
} from "@/content/sign-pages";
import { themes } from "@/content/themes";
import type { FaqItem, ZodiacGuide } from "@/content/types";
import { getZodiacRecommendation, zodiacGuides } from "@/content/zodiac";
import { formatLongDate } from "@/lib/dates";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

type Params = { sign: string };

/** Only the 12 generated sign slugs exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return zodiacGuides.map((guide) => ({ sign: guide.slug }));
}

function resolveGuide(sign: string): ZodiacGuide | null {
  return zodiacGuides.find((guide) => guide.slug === sign) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { sign } = await params;
  const guide = resolveGuide(sign);
  if (!guide) return {};
  const copy = signPageCopy[guide.slug];

  return buildMetadata({
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: zodiacSignPath(guide.slug),
    ogImage: zodiacSignOgImage(guide.slug),
    type: "article",
    publishedTime: REVIEWED_AT,
    modifiedTime: REVIEWED_AT,
  });
}

function buildFaqs(guide: ZodiacGuide, colorsLabel: Array<{ name: string; hex: string }>): FaqItem[] {
  const first = colorsLabel[0];
  const second = colorsLabel[1];
  const pair = `${first?.name} (${first?.hex}) and ${second?.name} (${second?.hex})`;

  return [
    {
      question: `What are the ${guide.name} lucky colors for 2027?`,
      answer: `Our 2027 editorial palette for ${guide.name} pairs ${pair}. It is an editorial choice inspired by ${guide.name}'s ${guide.element} element and common color symbolism — not a chart reading and not a forecast.`,
    },
    {
      question: `How were the ${guide.name} colors chosen?`,
      answer: `Our editors matched ${guide.name} to its ${guide.element} element in the commonly published tropical table, then chose two colors that fit the element and the sign's usual symbolism. ${guide.editorialNote} No ephemeris, birth chart or classical color text is calculated.`,
    },
    {
      question: `When does ${guide.name} start and end?`,
      answer: `${guide.name} runs from ${guide.dateRange} in the tropical table used across this site. The Sun changes signs at a slightly different moment each year, so people born on the first or last listed day are treated as cusp birthdays and results may differ by source. The calculator shows the exact date table it used on every card.`,
    },
    {
      question: `Do I need to be ${guide.name} to use this palette?`,
      answer: `No. The palette is a styling suggestion for anyone who likes the combination. Astrology is treated here as a cultural and entertainment tradition, so the colors are simply a starting point for clothes, stationery or a room.`,
    },
  ];
}

export default async function ZodiacSignPage({ params }: { params: Promise<Params> }) {
  const { sign } = await params;
  const guide = resolveGuide(sign);
  if (!guide) notFound();

  const copy = signPageCopy[guide.slug];
  const recommendation = getZodiacRecommendation(guide);
  const colors = recommendation.colors;
  const first = colors[0];
  const second = colors[1];
  const path = zodiacSignPath(guide.slug);
  const hubPath = ZODIAC_SIGN_BASE_PATH;
  const faqs = buildFaqs(guide, colors);
  const otherGuides = zodiacGuides.filter((item) => item.slug !== guide.slug);

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "2027 Lucky Colors by Zodiac", path: hubPath },
    { name: `${guide.name} Lucky Colors`, path },
  ];

  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          {guide.name} · {guide.element} sign · {guide.dateRange} · Reviewed {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
          {guide.name} Lucky Colors for 2027
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{copy.lead}</p>
      </header>

      {/* Short answer */}
      <aside
        aria-label="Short answer"
        className="mt-8 max-w-3xl rounded-2xl border border-line border-l-4 border-l-gold bg-card p-5 sm:p-6"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold">Short answer</p>
        <p className="mt-2 text-base leading-relaxed text-ink">
          The 2027 palette for {guide.name} is{" "}
          <strong className="font-semibold">{first?.name}</strong>{" "}
          <span className="font-mono text-sm">{first?.hex}</span> paired with{" "}
          <strong className="font-semibold">{second?.name}</strong>{" "}
          <span className="font-mono text-sm">{second?.hex}</span> — an editorial{" "}
          {guide.element.toLowerCase()}-sign palette, not a prediction.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href="#palette" className="link-inline">
            Jump to the palette
          </a>
          <a href="#themes" className="link-inline">
            Jump to theme pairings
          </a>
        </p>
      </aside>

      {/* Palette */}
      <section id="palette" aria-labelledby="palette-heading" className="mt-12 max-w-4xl scroll-mt-28">
        <div className="max-w-2xl">
          <h2 id="palette-heading" className="font-display text-3xl leading-tight text-ink">
            The {guide.name} palette for 2027
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Two colors, each with the reasoning behind it and a few low-stakes ways to use it. There is no single
            classical mapping from Western signs to colors, so this pairing is our own editorial choice and is
            labeled as such.
          </p>
        </div>
        <div className="mt-6">
          <ColorPalette colors={colors} columns={2} />
        </div>

        <div className="mt-6 max-w-3xl">
          <MethodologyNote
            provenance={recommendation.provenance}
            title={`How the ${guide.name} palette was chosen`}
            reviewedAt={recommendation.reviewedAt}
            sourceName={recommendation.sourceName}
            sourceUrl={recommendation.sourceUrl}
            caveat={recommendation.disclaimer}
          >
            <p>{guide.editorialNote}</p>
            <p className="mt-2">{recommendation.methodology}</p>
          </MethodologyNote>
        </div>
      </section>

      {/* Themes */}
      <section id="themes" aria-labelledby="themes-heading" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <h2 id="themes-heading" className="font-display text-3xl leading-tight text-ink">
            {guide.name} colors by theme
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            In the calculator, a theme adds one accent color to the sign&rsquo;s two colors. Pick a theme below to
            open the full card with {guide.name} already selected — the share link carries only the sign and theme,
            never a birth date.
          </p>
        </div>
        <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {themes.map((theme) => (
            <li key={theme.id} className="h-full min-w-0">
              <Link
                href={`/lucky-color-calculator/?tradition=western&sign=${guide.slug}&theme=${theme.id}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-gold-soft hover:bg-white"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="block h-9 w-9 shrink-0 rounded-lg ring-1 ring-inset ring-ink/10"
                    style={{ backgroundColor: theme.accent.hex }}
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-xl leading-tight text-ink">{theme.label}</span>
                    <span className="block truncate text-xs text-ink-muted">
                      {theme.accent.name} <span className="font-mono">{theme.accent.hex}</span>
                    </span>
                  </span>
                </span>
                <span className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{theme.prompt}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                  Open {guide.name} · {theme.label}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* About the sign */}
      <section className="mt-16 max-w-3xl" aria-labelledby="about-heading">
        <h2 id="about-heading" className="font-display text-3xl leading-tight text-ink">
          About {guide.name}
        </h2>
        <div className="prose-editorial mt-4">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
          <p>
            Date ranges and element groupings follow the commonly published tropical table, which you can check on
            the{" "}
            <Link href="/editorial-methodology" className="link-inline">
              editorial methodology
            </Link>{" "}
            page. Star signs are a cultural tradition, not a science, and nothing on this page predicts an outcome.
          </p>
        </div>
      </section>

      {/* 2027 context */}
      <section className="mt-16 max-w-3xl" aria-labelledby="year-heading">
        <h2 id="year-heading" className="font-display text-3xl leading-tight text-ink">
          {guide.name} and the 2027 year
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            The Western sign palette above is independent of the Chinese calendar. In 2027 the Chinese zodiac year
            is Ding Wei, the Fire Goat, beginning at Lunar New Year on February 6, 2027 — which is why our{" "}
            <Link href="/2027-lucky-colors" className="link-inline">
              2027 lucky colors guide
            </Link>{" "}
            reads the year as red and yellow. If you follow both systems, the{" "}
            <Link href="/2027-chinese-zodiac/goat" className="link-inline">
              Goat colors in 2027
            </Link>{" "}
            page explains the Chinese side, and the{" "}
            <Link href="/2027-chinese-zodiac" className="link-inline">
              2027 Chinese zodiac guide
            </Link>{" "}
            covers the calendar boundaries.
          </p>
        </div>
      </section>

      {/* Other signs */}
      <section className="mt-16" aria-labelledby="other-signs-heading">
        <div className="max-w-2xl">
          <h2 id="other-signs-heading" className="font-display text-3xl leading-tight text-ink">
            The other zodiac signs
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-soft">
            Every sign has its own guide with the palette, the reasoning and theme pairings.
          </p>
        </div>
        <ul className="mt-5 flex list-none flex-wrap gap-2 p-0">
          {otherGuides.map((item) => (
            <li key={item.slug}>
              <Link
                href={zodiacSignPath(item.slug)}
                className="inline-flex items-baseline gap-1.5 rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:border-gold-soft hover:bg-gold-wash/50"
              >
                {item.name}
                <span className="text-xs font-normal text-ink-muted">{item.element}</span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href={hubPath}
              className="inline-flex items-center rounded-full border border-transparent bg-ink px-3.5 py-1.5 text-sm font-semibold text-ivory transition-colors hover:bg-ink-soft"
            >
              All 12 sign guides
            </Link>
          </li>
        </ul>
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <FAQSection items={faqs} heading={`${guide.name} color questions`} id={`${guide.slug}-faq`} />

      <RelatedGuides
        heading="Related guides"
        items={[
          {
            href: hubPath,
            label: "2027 Lucky Colors by Zodiac",
            description: "All 12 editorial sign palettes side by side, with the method and limits explained.",
          },
          {
            href: "/lucky-color-calculator",
            label: "Lucky Color Calculator",
            description: "Combine any sign with a theme accent and copy a shareable card — no birth date in the link.",
          },
          {
            href: "/2027-lucky-colors",
            label: "2027 Lucky Colors",
            description: "The Chinese five-color reading of Ding Wei and our editorial Quiet Ochre palette.",
          },
        ]}
      />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs.map((crumb) => ({ name: crumb.name, path: crumb.path }))),
          articleJsonLd({
            path,
            headline: `${guide.name} Lucky Colors for 2027`,
            description: copy.metaDescription,
            datePublished: REVIEWED_AT,
            dateModified: REVIEWED_AT,
            section: "Zodiac sign colors",
          }),
        ]}
      />
    </div>
  );
}
