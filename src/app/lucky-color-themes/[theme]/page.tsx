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
  THEME_BASE_PATH,
  themeOgImage,
  themePages,
  themePath,
  type ThemePageCopy,
} from "@/content/theme-pages";
import { themes } from "@/content/themes";
import type { Color, FaqItem, Theme } from "@/content/types";
import { getZodiacRecommendation, zodiacGuides } from "@/content/zodiac";
import { isLightColor } from "@/lib/color";
import { formatLongDate } from "@/lib/dates";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

type Params = { theme: string };

/** Only the four defined themes exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return themes.map((theme) => ({ theme: theme.id }));
}

function resolveTheme(id: string): Theme | null {
  return themes.find((theme) => theme.id === id) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { theme: themeId } = await params;
  const theme = resolveTheme(themeId);
  if (!theme) return {};
  const copy = themePages[theme.id];

  return buildMetadata({
    title: copy.metaTitle,
    description: copy.metaDescription,
    path: themePath(theme.id),
    ogImage: themeOgImage(theme.id),
    type: "article",
    publishedTime: REVIEWED_AT,
    modifiedTime: REVIEWED_AT,
  });
}

function buildFaqs(theme: Theme, copy: ThemePageCopy, colors: Color[]): FaqItem[] {
  const [first, second, third] = colors;
  const label = theme.label.toLowerCase();

  return [
    {
      question: `What are the lucky colors for ${label} in 2027?`,
      answer: `Our editorial ${label} palette is ${first?.name} (${first?.hex}), ${second?.name} (${second?.hex}) and ${third?.name} (${third?.hex}). It is the same palette the calculator returns for the ${label} theme in general mode, and it is an editorial choice rather than a traditional formula.`,
    },
    {
      question: `Are the ${label} colors traditional?`,
      answer: copy.faqTraditional,
    },
    {
      question: `How does the ${label} theme work with zodiac signs?`,
      answer: `In Western zodiac mode the calculator keeps the sign's two editorial colors and adds ${theme.accent.name} (${theme.accent.hex}), the ${label} accent. In Chinese zodiac mode it adds the same accent to the stem and branch colors of the year pillar. General mode returns the three-color palette on this page.`,
    },
    {
      question: `Can I share a ${label} color card?`,
      answer: `Yes. Open the calculator with the theme selected and use "Copy share link": the link carries only the tradition, the theme and — in zodiac modes — a sign or a 60-year pillar. It never contains a birth date.`,
    },
  ];
}

export default async function ThemePage({ params }: { params: Promise<Params> }) {
  const { theme: themeId } = await params;
  const theme = resolveTheme(themeId);
  if (!theme) notFound();

  const copy = themePages[theme.id];
  const colors = theme.generalPalette;
  const path = themePath(theme.id);
  const faqs = buildFaqs(theme, copy, colors);
  const label = theme.label.toLowerCase();

  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Lucky Color Themes", path: THEME_BASE_PATH },
    { name: `${theme.label} Colors`, path },
  ];

  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Color theme · Editorial palette · Reviewed {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
          Lucky Colors for {theme.label} in 2027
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
          The {theme.label} theme palette is{" "}
          {colors.map((color, index) => (
            <span key={color.hex}>
              {index === 0 ? null : index === colors.length - 1 ? " and " : ", "}
              <strong className="font-semibold">{color.name}</strong>{" "}
              <span className="font-mono text-sm">{color.hex}</span>
            </span>
          ))}
          . It is an editorial palette, not a traditional formula.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          <a href="#palette" className="link-inline">
            Jump to the palette
          </a>
          <a href="#signs" className="link-inline">
            Jump to zodiac pairings
          </a>
        </p>
      </aside>

      {/* Palette */}
      <section id="palette" aria-labelledby="palette-heading" className="mt-12 max-w-4xl scroll-mt-28">
        <div className="max-w-2xl">
          <h2 id="palette-heading" className="font-display text-3xl leading-tight text-ink">
            The {theme.label.toLowerCase()} palette
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Three colors chosen for the theme&rsquo;s prompt, each with its reasoning and a few ways to use it.
            The theme{" "}
            <strong className="font-semibold text-ink">accent</strong> is {theme.accent.name} (
            {theme.accent.hex}) — the color the calculator adds when the theme is paired with a zodiac sign or a
            year pillar.
          </p>
        </div>
        <div className="mt-6">
          <ColorPalette colors={colors} columns={3} />
        </div>
        <p className="mt-4 text-sm">
          <Link
            href={`/lucky-color-calculator/?tradition=general&theme=${theme.id}`}
            className="link-inline"
          >
            Open this {label} palette in the calculator
          </Link>
        </p>

        <div className="mt-6 max-w-3xl">
          <MethodologyNote
            provenance="editorial"
            title="How this theme palette was chosen"
            reviewedAt={REVIEWED_AT}
            caveat="Editorial palette — not a traditional formula and not a prediction."
          >
            <p>
              The {label} theme is a reflective prompt: {theme.prompt.toLowerCase()} Our editors chose three colors
              that suit that mood and one accent — {theme.accent.name} ({theme.accent.hex}) — that stands in for
              the theme when it is combined with a zodiac sign or a year pillar.
            </p>
          </MethodologyNote>
        </div>
      </section>

      {/* About the palette */}
      <section className="mt-16 max-w-3xl" aria-labelledby="about-heading">
        <h2 id="about-heading" className="font-display text-3xl leading-tight text-ink">
          About the {label} palette
        </h2>
        <div className="prose-editorial mt-4">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
          <p>
            Like every editorial palette on this site, it is labeled as an editorial choice rather than a tradition;
            the labeling rules are on the{" "}
            <Link href="/editorial-methodology" className="link-inline">
              editorial methodology
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      {/* Zodiac combinations */}
      <section id="signs" aria-labelledby="signs-heading" className="mt-16 scroll-mt-28">
        <div className="max-w-3xl">
          <h2 id="signs-heading" className="font-display text-3xl leading-tight text-ink">
            {theme.label} colors with each zodiac sign
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            In Western zodiac mode, the calculator keeps a sign&rsquo;s two editorial colors and adds{" "}
            {theme.accent.name} ({theme.accent.hex}) as the {label} accent. Each combination below opens the card
            with that sign and theme already selected.
          </p>
        </div>

        <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {zodiacGuides.map((guide) => {
            const signColors = getZodiacRecommendation(guide).colors;
            const combo = [...signColors, theme.accent];
            return (
              <li key={guide.slug} className="h-full min-w-0">
                <Link
                  href={`/lucky-color-calculator/?tradition=western&sign=${guide.slug}&theme=${theme.id}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-card p-4 transition-colors hover:border-gold-soft hover:bg-white"
                >
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-xl leading-tight text-ink">{guide.name}</span>
                    <span className="text-xs text-ink-muted">{guide.element}</span>
                  </span>
                  <span className="mt-3 flex gap-1.5" aria-hidden="true">
                    {combo.map((color, index) => (
                      <span
                        key={`${color.hex}-${index}`}
                        className={`block h-9 min-w-0 flex-1 rounded-md ${isLightColor(color.hex) ? "ring-1 ring-inset ring-ink/20" : "ring-1 ring-inset ring-ink/5"}`}
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </span>
                  <span className="mt-2.5 flex-1 text-xs leading-relaxed text-ink-soft">
                    {signColors.map((color) => color.name).join(" + ")} + {theme.accent.name}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                    Open {guide.name} · {theme.label}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 2027 context */}
      <section className="mt-16 max-w-3xl" aria-labelledby="year-heading">
        <h2 id="year-heading" className="font-display text-3xl leading-tight text-ink">
          {theme.label} colors and the 2027 year
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            The theme palette is not calculated from the calendar — it stays the same every year, and 2027 in the
            title marks when this guide was last reviewed. For colors tied to the year itself, read the{" "}
            <Link href="/2027-lucky-colors" className="link-inline">
              2027 lucky colors guide
            </Link>
            , which sets out the five-color reading of Ding Wei and our editorial Quiet Ochre palette. If you follow
            the Chinese calendar, the{" "}
            <Link href="/2027-chinese-zodiac" className="link-inline">
              2027 Chinese zodiac guide
            </Link>{" "}
            explains the Fire Goat year, and the{" "}
            <Link href="/lucky-colors-by-birth-year" className="link-inline">
              birth-year lookup
            </Link>{" "}
            covers the element colors of any year from 1930 to 2035.
          </p>
        </div>
      </section>

      {/* Other themes */}
      <section className="mt-16" aria-labelledby="other-themes-heading">
        <div className="max-w-2xl">
          <h2 id="other-themes-heading" className="font-display text-3xl leading-tight text-ink">
            The other color themes
          </h2>
          <p className="mt-2 text-base leading-relaxed text-ink-soft">
            Love, career, creativity and calm share the same structure: three editorial colors, one accent and
            pairings with all 12 zodiac signs.
          </p>
        </div>
        <ul className="mt-5 flex list-none flex-wrap gap-2 p-0">
          {themes
            .filter((item) => item.id !== theme.id)
            .map((item) => (
              <li key={item.id}>
                <Link
                  href={themePath(item.id)}
                  className="inline-flex items-baseline gap-1.5 rounded-full border border-line bg-card px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:border-gold-soft hover:bg-gold-wash/50"
                >
                  {item.label}
                  <span className="text-xs font-normal text-ink-muted">{item.accent.name}</span>
                </Link>
              </li>
            ))}
          <li>
            <Link
              href={THEME_BASE_PATH}
              className="inline-flex items-center rounded-full border border-transparent bg-ink px-3.5 py-1.5 text-sm font-semibold text-ivory transition-colors hover:bg-ink-soft"
            >
              All four themes
            </Link>
          </li>
        </ul>
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <FAQSection items={faqs} heading={`${theme.label} color questions`} id={`${theme.id}-faq`} />

      <RelatedGuides
        heading="Related guides"
        items={[
          {
            href: THEME_BASE_PATH,
            label: "Lucky Color Themes",
            description: "All four editorial theme palettes — love, career, creativity and calm — side by side.",
          },
          {
            href: "/lucky-color-calculator",
            label: "Lucky Color Calculator",
            description: "Try this theme on its own or with a zodiac sign or birth year and copy a shareable card.",
          },
          {
            href: "/2027-lucky-colors-by-zodiac",
            label: "Colors by Zodiac Sign",
            description: "Twelve editorial sign palettes, each with its own guide and calculator links.",
          },
        ]}
      />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs.map((crumb) => ({ name: crumb.name, path: crumb.path }))),
          articleJsonLd({
            path,
            headline: `Lucky Colors for ${theme.label} in 2027`,
            description: copy.metaDescription,
            datePublished: REVIEWED_AT,
            dateModified: REVIEWED_AT,
            section: "Lucky color themes",
          }),
        ]}
      />
    </div>
  );
}
