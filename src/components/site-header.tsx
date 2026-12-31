import Link from "next/link";
import { primaryNav } from "@/content/site";

const MARK_COLORS = ["#BF3B2B", "#D4A13C", "#234A42", "#1F1D1A"];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-ivory/95 backdrop-blur-sm">
      <div className="container-page flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 self-start rounded-md font-display text-xl font-semibold tracking-tight text-ink"
          aria-label="The Lucky Hue — home"
        >
          <span className="flex items-center gap-1" aria-hidden="true">
            {MARK_COLORS.map((hex) => (
              <span
                key={hex}
                className="block h-4 w-4 rounded-[5px] ring-1 ring-ink/10"
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
          <span>The Lucky Hue</span>
        </Link>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-0.5 gap-y-1 text-sm sm:justify-end">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 font-medium text-ink-soft transition-colors hover:bg-gold-wash hover:text-ink sm:px-3"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
