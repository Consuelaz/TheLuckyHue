import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, type Crumb } from "@/components/breadcrumbs";
import { CalculatorForm } from "@/components/calculator-form";
import { EntertainmentDisclaimer } from "@/components/entertainment-disclaimer";
import { FAQSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { RelatedGuides } from "@/components/related-guides";
import { calculatorFaqs } from "@/content/faqs";
import { REVIEWED_AT } from "@/content/recommendations";
import { formatLongDate } from "@/lib/dates";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

const PATH = "/lucky-color-calculator";

export const metadata: Metadata = buildMetadata({
  title: "Lucky Color Calculator: Shareable Color Card",
  description:
    "Pick a theme for a general palette or enter a birth date for a Western zodiac card. Deterministic, clearly labeled, and the share link never includes your birth date.",
  path: PATH,
  ogImage: "/og/lucky-color-calculator.png",
});

const crumbs: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "Lucky Color Calculator", path: PATH },
];

export default function CalculatorPage() {
  return (
    <div className="container-page py-8 sm:py-12">
      <Breadcrumbs items={crumbs} />

      <header className="max-w-3xl">
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold-soft" />
          Interactive tool · Reviewed {formatLongDate(REVIEWED_AT)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-[1.1] text-ink sm:text-5xl">Lucky Color Calculator</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Choose a theme for a general color palette, or add your date of birth to build a card from your Western
          zodiac sign or your Chinese zodiac year. The result is calculated in your browser from small, published
          data tables — and the share link never contains your birth date.
        </p>
      </header>

      <div className="mt-9">
        <CalculatorForm />
      </div>

      {/* How it works */}
      <section className="mt-16 max-w-4xl" aria-labelledby="how-heading">
        <h2 id="how-heading" className="font-display text-3xl leading-tight text-ink">
          How the calculator works
        </h2>
        <ol className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-3">
          {[
            {
              title: "1 · Read your choices",
              body: "A theme (love, career, creativity or calm) is required. A date of birth is only needed for the Western or Chinese zodiac modes.",
            },
            {
              title: "2 · Look up, don’t guess",
              body: "General mode returns the editorial palette for your theme. Western mode maps your date to a sign with a fixed date table and adds the theme accent to the sign’s two colors. Chinese mode resolves the zodiac year at Lunar New Year and uses the five-color elements of its stem and branch.",
            },
            {
              title: "3 · Explain and link",
              body: "Every card states the method, the relevant date range or stem-branch, the review date and the entertainment caveat — and gives you a link with only tradition, sign or pillar, and theme.",
            },
          ].map((step) => (
            <li key={step.title} className="card-surface p-5">
              <h3 className="font-display text-xl leading-snug text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          The date tables, palettes and boundary conventions are documented on the{" "}
          <Link href="/editorial-methodology" className="link-inline">
            editorial methodology
          </Link>{" "}
          page. Results are deterministic: the same inputs always produce the same card, and no AI model or random
          number generator is involved.
        </p>
      </section>

      {/* Privacy */}
      <section className="mt-12 max-w-4xl" aria-labelledby="privacy-heading">
        <div className="rounded-2xl border border-line bg-parchment/70 p-5 sm:p-6">
          <h2 id="privacy-heading" className="font-display text-2xl leading-snug text-ink">
            What happens to your date of birth
          </h2>
          <ul className="mt-3 grid list-none gap-2.5 p-0 text-sm leading-relaxed text-ink-soft sm:grid-cols-3">
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>It stays in this browser tab. The form has no server action and nothing is stored.</span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>
                It is never placed in the URL. The share link carries only the tradition, your Western sign or
                60-year pillar, and the theme.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span aria-hidden="true" className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span>
                No account, email address, birth time or birthplace is asked for. The only third-party scripts
                are Google AdSense for advertising and Google Analytics 4 for aggregate traffic statistics — see
                the{" "}
                <Link href="/privacy" className="link-inline">
                  privacy policy
                </Link>
                .
              </span>
            </li>
          </ul>
        </div>
      </section>

      <div className="mt-12 max-w-3xl">
        <EntertainmentDisclaimer />
      </div>

      <FAQSection items={calculatorFaqs} heading="Calculator questions" id="calculator-faq" />

      <RelatedGuides
        heading="Read the method behind the card"
        items={[
          {
            href: "/2027-lucky-colors",
            label: "2027 Lucky Colors",
            description: "The traditional five-color reading and the editorial Quiet Ochre palette.",
          },
          {
            href: "/2027-lucky-colors-by-zodiac",
            label: "Colors by Zodiac Sign",
            description: "The 12 sign palettes used by the Western zodiac mode, with their date ranges and limits.",
          },
          {
            href: "/editorial-methodology",
            label: "Editorial Methodology",
            description: "Sources, labeling rules, boundary conventions and the corrections policy.",
          },
        ]}
      />

      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, path: c.path })))} />
    </div>
  );
}
