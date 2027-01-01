import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { REVIEWED_AT } from "@/content/recommendations";
import { themePageCopies, themePath } from "@/content/theme-pages";
import { themes } from "@/content/themes";
import { isLightColor } from "@/lib/color";
import { formatLongDate } from "@/lib/dates";
import { breadcrumbJsonLd, collectionPageJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const PATH = "/lucky-color-themes";
const TITLE = "Lucky Color Themes: Love, Career, Creativity & Calm";
const DESCRIPTION =
  "Four editorial color themes for 2027 — love, career, creativity and calm — each with a three-color palette, zodiac pairings and calculator links.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  ogImage: "/og/lucky-color-themes.png",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Lucky Color Themes", path: PATH },
];

export default function ThemeHubPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Theme guide · Reviewed {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
          Lucky Colors by Theme for 2027
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Not every color question is about a sign or a birth year. The calculator also offers four reflective
          themes — love, career, creativity and calm — each with a three-color palette our editors chose for it.
          Here is what each one contains, and how it behaves on its own or beside a zodiac sign.
        </p>
      </header>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <section aria-labelledby="method-heading" className="card-surface p-5 sm:p-6">
          <h2 id="method-heading" className="font-display text-2xl leading-snug text-ink">
            How the theme palettes were made
          </h2>
          <ul className="mt-3 list-none space-y-2.5 p-0 text-sm leading-relaxed text-ink-soft">
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
              <span>
                Each theme is a reflective prompt — warmth, steadiness, play, quiet — rather than a prediction or a
                calendar system.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
              <span>
                Our editors chose three colors for each theme and one accent from that palette, which the
                calculator adds when you pair a theme with a zodiac sign or a year pillar.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
              <span>
                The theme palettes do not change from year to year. The 2027 date reflects when the guides were
                reviewed; for year-specific readings see the{" "}
                <Link href="/2027-lucky-colors" className="link-inline">
                  2027 lucky colors guide
                </Link>
                .
              </span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="limits-heading" className="rounded-2xl border border-line bg-parchment/70 p-5 sm:p-6">
          <h2 id="limits-heading" className="font-display text-2xl leading-snug text-ink">
            What these palettes are not
          </h2>
          <ul className="mt-3 list-none space-y-2.5 p-0 text-sm leading-relaxed text-ink-soft">
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>Not a traditional system. No classical text or element chart assigns these trios to these themes.</span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>Not a psychological or medical treatment. Calm colors do not lower stress by themselves.</span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>Not a forecast. Wearing a color does not change a relationship, a career or an outcome.</span>
            </li>
          </ul>
        </section>
      </div>

      <section aria-labelledby="themes-heading" className="mt-14">
        <div className="max-w-3xl">
          <h2 id="themes-heading" className="font-display text-3xl leading-tight text-ink">
            The four themes
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            Each card previews the theme&rsquo;s three-color palette and links to its guide, where you will find the
            reasoning, all 12 zodiac pairings and the theme questions answered.
          </p>
        </div>

        <ul className="mt-7 grid list-none gap-4 p-0 sm:grid-cols-2">
          {themes.map((theme) => {
            const copy = themePageCopies.find((item) => item.id === theme.id);
            return (
              <li key={theme.id} className="h-full min-w-0">
                <article className="flex h-full flex-col rounded-2xl border border-line bg-card p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl leading-tight text-ink">
                      <Link
                        href={themePath(theme.id)}
                        className="rounded underline-offset-4 hover:underline hover:decoration-gold-soft hover:decoration-2"
                      >
                        {theme.label}
                      </Link>
                    </h3>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                      Accent: {theme.accent.name}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{theme.prompt}</p>

                  <ul className="mt-4 flex list-none gap-2.5 p-0" aria-label={`${theme.label} palette`}>
                    {theme.generalPalette.map((color) => (
                      <li key={color.hex} className="min-w-0 flex-1">
                        <span
                          aria-hidden="true"
                          className={`block h-14 w-full rounded-xl ${isLightColor(color.hex) ? "ring-1 ring-inset ring-ink/20" : "ring-1 ring-inset ring-ink/5"}`}
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="mt-2 block truncate text-sm font-semibold text-ink">{color.name}</span>
                        <span className="block font-mono text-xs text-ink-muted">{color.hex}</span>
                      </li>
                    ))}
                  </ul>

                  {copy ? <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{copy.lead}</p> : null}

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                    <Link
                      href={themePath(theme.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-gold-soft decoration-2 underline-offset-4 hover:decoration-gold"
                    >
                      Read the {theme.label} guide
                      <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      href={`/lucky-color-calculator/?tradition=general&theme=${theme.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 hover:text-ink hover:decoration-gold"
                    >
                      Open {theme.label} in the calculator
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-14 max-w-3xl" aria-labelledby="calculator-heading">
        <h2 id="calculator-heading" className="font-display text-3xl leading-tight text-ink">
          How a theme works in the calculator
        </h2>
        <div className="prose-editorial mt-4">
          <p>
            In <strong>general mode</strong>, picking a theme returns exactly the three-color palette above — no birth
            date needed, and the share link is simply{" "}
            <code>/lucky-color-calculator/?tradition=general&amp;theme=love</code> with the theme changed.
          </p>
          <p>
            In <strong>Western zodiac mode</strong>, the theme keeps the sign&rsquo;s two editorial colors and adds
            the theme accent as a third. In <strong>Chinese zodiac mode</strong>, it adds the same accent to the stem
            and branch element colors of your year pillar. The quickest way to see the difference is to open the{" "}
            <Link href="/lucky-color-calculator" className="link-inline">
              lucky color calculator
            </Link>{" "}
            and switch the theme.
          </p>
        </div>
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <RelatedGuides
        heading="Related guides"
        items={[
          {
            href: "/2027-lucky-colors",
            label: "2027 Lucky Colors",
            description: "The five-color reading of Ding Wei and our editorial Quiet Ochre palette, with sources.",
          },
          {
            href: "/2027-lucky-colors-by-zodiac",
            label: "Colors by Zodiac Sign",
            description: "Twelve editorial sign palettes, each with its own guide and calculator links.",
          },
          {
            href: "/lucky-colors-by-birth-year",
            label: "Colors by Birth Year",
            description: "Look up any birth year from 1930 to 2035 and read its five-element colors.",
          },
        ]}
      />

      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs.map((crumb) => ({ name: crumb.name, path: crumb.path }))),
          collectionPageJsonLd({
            path: PATH,
            name: TITLE,
            description: DESCRIPTION,
            items: themes.map((theme) => ({
              name: `${theme.label} color palette`,
              path: themePath(theme.id),
            })),
          }),
        ]}
      />
    </div>
  );
}
