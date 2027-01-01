import Link from "next/link";
import { entertainmentDisclaimerFull, footerNav, siteConfig } from "@/content/site";
import { formatLongDate } from "@/lib/dates";

const exploreHrefs = [
  "/2027-lucky-colors",
  "/2027-lucky-colors-by-zodiac",
  "/2027-chinese-zodiac",
  "/lucky-color-calculator",
  "/lucky-color-themes",
  "/lucky-colors-by-birth-year",
];

export function SiteFooter() {
  const explore = footerNav.filter((item) => exploreHrefs.includes(item.href));
  const about = footerNav.filter((item) => !exploreHrefs.includes(item.href));

  return (
    <footer className="mt-20 bg-ink text-ivory">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12">
        <div>
          <p className="font-display text-2xl font-semibold">{siteConfig.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/75">{entertainmentDisclaimerFull}</p>
        </div>

        <nav aria-label="Explore" className="text-sm">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-soft">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded text-ivory/85 transition-colors hover:text-ivory hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="About this site" className="text-sm">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-gold-soft">Site</h2>
          <ul className="mt-4 space-y-2.5">
            {about.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded text-ivory/85 transition-colors hover:text-ivory hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="rounded text-ivory/85 transition-colors hover:text-ivory hover:underline"
              >
                Corrections: {siteConfig.contactEmail}
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-ivory/15">
        <div className="container-page flex flex-col gap-1.5 py-5 text-xs text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.name}. For cultural exploration and entertainment.</p>
          <p>Editorially reviewed {formatLongDate(siteConfig.lastReviewed)}</p>
        </div>
      </div>
    </footer>
  );
}
