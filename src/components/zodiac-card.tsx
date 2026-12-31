import Link from "next/link";
import { zodiacSignPath } from "@/content/sign-pages";
import type { Color, ZodiacGuide } from "@/content/types";
import { isLightColor } from "@/lib/color";

type ZodiacCardProps = {
  guide: ZodiacGuide;
  colors: Color[];
  /** Pre-filtered calculator URL that preselects this sign. */
  calculatorHref: string;
};

export function ZodiacCard({ guide, colors, calculatorHref }: ZodiacCardProps) {
  const guideHref = zodiacSignPath(guide.slug);

  return (
    <article id={guide.slug} className="flex h-full min-w-0 scroll-mt-28 flex-col rounded-2xl border border-line bg-card p-5">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl leading-tight text-ink">
            <Link
              href={guideHref}
              className="rounded underline-offset-4 hover:underline hover:decoration-gold-soft hover:decoration-2"
            >
              {guide.name}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm text-ink-muted">{guide.dateRange}</p>
        </div>
        <span className="rounded-full bg-juniper-wash px-2.5 py-1 text-xs font-semibold text-juniper">
          {guide.element}
        </span>
      </header>

      <ul className="mt-4 flex list-none gap-3 p-0" aria-label={`${guide.name} palette`}>
        {colors.map((color) => (
          <li key={color.hex} className="flex min-w-0 flex-1 items-center gap-2.5">
            <span
              aria-hidden="true"
              className={`block h-10 w-10 shrink-0 rounded-xl ${isLightColor(color.hex) ? "ring-1 ring-inset ring-ink/20" : "ring-1 ring-inset ring-ink/5"}`}
              style={{ backgroundColor: color.hex }}
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-ink">{color.name}</span>
              <span className="block font-mono text-xs text-ink-muted">{color.hex}</span>
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{guide.editorialNote}</p>

      <div className="mt-4 flex flex-col gap-2.5">
        <Link
          href={guideHref}
          className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-ink underline decoration-gold-soft decoration-2 underline-offset-4 hover:decoration-gold"
        >
          Read the {guide.name} 2027 guide
          <span aria-hidden="true">→</span>
        </Link>
        <Link
          href={calculatorHref}
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-ink-soft underline decoration-line underline-offset-4 hover:text-ink hover:decoration-gold"
        >
          Try {guide.name} in the calculator
        </Link>
      </div>
    </article>
  );
}
