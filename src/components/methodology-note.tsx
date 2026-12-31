import type { Provenance } from "@/content/types";
import { formatLongDate } from "@/lib/dates";

type MethodologyNoteProps = {
  provenance: Provenance;
  /** Heading for the note, e.g. "How this palette was chosen". */
  title?: string;
  reviewedAt: string;
  sourceName?: string;
  sourceUrl?: string;
  /** Extra caveat shown at the bottom of the note. */
  caveat?: string;
  children?: React.ReactNode;
};

const PROVENANCE_LABEL: Record<Provenance, { text: string; className: string }> = {
  traditional: {
    text: "Traditional system · source cited",
    className: "bg-juniper-wash text-juniper",
  },
  editorial: {
    text: "Editorial inspiration · no tradition claimed",
    className: "bg-gold-wash text-ink",
  },
  "astrological-editorial": {
    text: "Editorial palette · element-inspired",
    className: "bg-gold-wash text-ink",
  },
};

/**
 * Shows where a color recommendation comes from, how it was selected and when
 * it was last reviewed. Every published palette is paired with one of these.
 */
export function MethodologyNote({
  provenance,
  title = "How this palette was chosen",
  reviewedAt,
  sourceName,
  sourceUrl,
  caveat,
  children,
}: MethodologyNoteProps) {
  const badge = PROVENANCE_LABEL[provenance];

  return (
    <aside
      aria-label={title}
      className="rounded-2xl border border-line bg-parchment/70 p-5 sm:p-6"
    >
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${badge.className}`}
      >
        {badge.text}
      </span>
      <h3 className="mt-3 font-display text-xl leading-snug text-ink">{title}</h3>
      {children ? <div className="mt-2 text-sm leading-relaxed text-ink-soft">{children}</div> : null}

      <dl className="mt-4 grid gap-1.5 border-t border-line pt-4 text-sm text-ink-soft">
        <div className="flex flex-wrap gap-x-2">
          <dt className="font-semibold text-ink">Reviewed:</dt>
          <dd>
            <time dateTime={reviewedAt}>{formatLongDate(reviewedAt)}</time>
          </dd>
        </div>
        {sourceName && sourceUrl ? (
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-semibold text-ink">Reference:</dt>
            <dd>
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-inline break-words"
              >
                {sourceName}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </div>
        ) : null}
        {!sourceUrl && sourceName ? (
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-semibold text-ink">Reference:</dt>
            <dd>{sourceName}</dd>
          </div>
        ) : null}
      </dl>

      {caveat ? <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-ink-muted">{caveat}</p> : null}
    </aside>
  );
}
