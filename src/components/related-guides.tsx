import Link from "next/link";

export type GuideLink = {
  href: string;
  label: string;
  description: string;
};

type RelatedGuidesProps = {
  items: GuideLink[];
  heading?: string;
  intro?: string;
};

export function RelatedGuides({ items, heading = "Related guides", intro }: RelatedGuidesProps) {
  return (
    <section aria-labelledby="related-guides-heading" className="mt-16">
      <div className="max-w-2xl">
        <h2 id="related-guides-heading" className="font-display text-3xl leading-tight text-ink">
          {heading}
        </h2>
        {intro ? <p className="mt-2 text-base leading-relaxed text-ink-soft">{intro}</p> : null}
      </div>
      <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.href} className="h-full min-w-0">
            <Link
              href={item.href}
              className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-gold-soft hover:bg-white"
            >
              <span className="font-display text-xl leading-snug text-ink">{item.label}</span>
              <span className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-soft">{item.description}</span>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                Read the guide
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
