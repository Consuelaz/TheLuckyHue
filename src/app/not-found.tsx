import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-start py-20 sm:py-28">
      <p className="eyebrow">404 · Page not found</p>
      <h1 className="mt-3 max-w-2xl font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
        This color isn’t on our palette.
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
        The page may have moved, or the link may be mistyped. These guides are a better place to start.
      </p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {[
          { href: "/", label: "Home" },
          { href: "/2027-lucky-colors", label: "2027 Lucky Colors" },
          { href: "/2027-lucky-colors-by-zodiac", label: "Colors by Zodiac" },
          { href: "/2027-chinese-zodiac", label: "2027 Chinese Zodiac" },
          { href: "/lucky-color-calculator", label: "Calculator" },
        ].map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-flex rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-gold-soft hover:text-ink"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
