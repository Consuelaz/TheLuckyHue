import Link from "next/link";
import { chineseAnimalPath, type ChineseAnimalPageCopy } from "@/content/animal-pages";
import { FIVE_ELEMENT_COLORS } from "@/content/five-elements";
import { EARTHLY_BRANCHES } from "@/lib/chinese-zodiac";
import { isLightColor } from "@/lib/color";

type AnimalCardProps = {
  page: ChineseAnimalPageCopy;
};

/**
 * Compact guide card used on the 2027 Chinese zodiac hub and on the other
 * animal pages. The color shown is the animal's fixed earthly-branch color.
 */
export function AnimalCard({ page }: AnimalCardProps) {
  const branch = EARTHLY_BRANCHES[page.order - 1];
  if (!branch) {
    throw new Error(`Animal "${page.slug}" has an out-of-range order (${page.order}).`);
  }
  const color = FIVE_ELEMENT_COLORS[branch.element];
  const href = chineseAnimalPath(page.slug);

  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-line bg-card p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold">
            {page.order} of 12
          </p>
          <h3 className="mt-1 font-display text-2xl leading-tight text-ink">
            <Link
              href={href}
              className="rounded underline-offset-4 hover:underline hover:decoration-gold-soft hover:decoration-2"
            >
              {page.name}
            </Link>
          </h3>
        </div>
        <span aria-hidden="true" className="font-display text-3xl leading-none text-ink-muted">
          {branch.hanzi}
        </span>
      </div>

      <p className="mt-2 text-sm text-ink-soft">
        {branch.hanzi} {branch.pinyin} · {branch.element} branch
      </p>

      <div className="mt-3 flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className={`block h-8 w-8 shrink-0 rounded-lg ${isLightColor(color.hex) ? "ring-1 ring-inset ring-ink/20" : "ring-1 ring-inset ring-ink/5"}`}
          style={{ backgroundColor: color.hex }}
        />
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-ink">{color.name}</span>
          <span className="block font-mono text-xs text-ink-muted">{color.hex}</span>
        </span>
      </div>

      <Link
        href={href}
        className="mt-auto inline-flex w-fit items-center gap-1.5 pt-4 text-sm font-semibold text-ink underline decoration-gold-soft decoration-2 underline-offset-4 hover:decoration-gold"
      >
        Read the {page.name} guide
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
