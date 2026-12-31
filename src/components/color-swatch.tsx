import type { Color } from "@/content/types";
import { isLightColor } from "@/lib/color";

type ColorSwatchProps = {
  color: Color;
  /** Hide the long meaning text, e.g. inside dense result cards. */
  compact?: boolean;
};

/**
 * An accessible palette card: the swatch itself is decorative, while the name,
 * HEX code and meaning are real text so contrast never depends on the swatch.
 */
export function ColorSwatch({ color, compact = false }: ColorSwatchProps) {
  const pale = isLightColor(color.hex);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card">
      <div
        className={`relative flex h-24 items-end p-3 sm:h-28 ${pale ? "border-b border-ink/15" : ""}`}
        style={{ backgroundColor: color.hex }}
      >
        <span className="rounded-full bg-ivory/95 px-2.5 py-0.5 font-mono text-xs font-medium tracking-wide text-ink ring-1 ring-ink/10">
          {color.hex}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg leading-snug text-ink">{color.name}</h3>
        {!compact ? (
          <>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{color.meaning}</p>
            {color.usageTips && color.usageTips.length > 0 ? (
              <ul className="mt-3 space-y-1.5 text-sm leading-snug text-ink-muted">
                {color.usageTips.map((tip) => (
                  <li key={tip} className="flex gap-2">
                    <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </>
        ) : null}
      </div>
    </article>
  );
}
