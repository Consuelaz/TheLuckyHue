import type { Color } from "@/content/types";
import { ColorSwatch } from "./color-swatch";

type ColorPaletteProps = {
  colors: Color[];
  title?: string;
  description?: string;
  /** Column count at the largest breakpoint. Defaults to 3 or 4 based on size. */
  columns?: 2 | 3 | 4;
  compact?: boolean;
};

const COLUMN_CLASSES: Record<2 | 3 | 4, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

export function ColorPalette({ colors, title, description, columns, compact = false }: ColorPaletteProps) {
  const resolvedColumns = columns ?? (colors.length >= 4 ? 4 : 3);

  return (
    <div>
      {title ? (
        <div className="mb-4 max-w-2xl">
          <h3 className="font-display text-2xl leading-tight text-ink">{title}</h3>
          {description ? <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{description}</p> : null}
        </div>
      ) : null}
      <ul className={`grid list-none gap-4 p-0 ${COLUMN_CLASSES[resolvedColumns]}`}>
        {colors.map((color) => (
          <li key={`${color.name}-${color.hex}`} className="h-full min-w-0">
            <ColorSwatch color={color} compact={compact} />
          </li>
        ))}
      </ul>
    </div>
  );
}
