import type { FaqItem } from "@/content/types";

type FAQSectionProps = {
  items: FaqItem[];
  heading?: string;
  intro?: string;
  /** Anchor id used by in-page links. */
  id?: string;
};

/**
 * Native <details> disclosure: works without JavaScript and keeps keyboard
 * behavior consistent across browsers.
 */
export function FAQSection({
  items,
  heading = "Frequently asked questions",
  intro,
  id = "faq",
}: FAQSectionProps) {
  return (
    <section aria-labelledby={`${id}-heading`} className="mt-16">
      <div className="max-w-2xl">
        <h2 id={`${id}-heading`} className="font-display text-3xl leading-tight text-ink">
          {heading}
        </h2>
        {intro ? <p className="mt-2 text-base leading-relaxed text-ink-soft">{intro}</p> : null}
      </div>
      <div className="mt-5 max-w-3xl border-t border-line">
        {items.map((item) => (
          <details key={item.question} className="group border-b border-line py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-3 text-left font-display text-lg leading-snug text-ink">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-base text-ink-soft transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="pb-4 pr-8 text-[0.95rem] leading-relaxed text-ink-soft">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
