import { entertainmentDisclaimerShort } from "@/content/site";

type EntertainmentDisclaimerProps = {
  /** "panel" adds a card background; "inline" is a compact paragraph. */
  variant?: "panel" | "inline";
  className?: string;
};

export function EntertainmentDisclaimer({ variant = "panel", className = "" }: EntertainmentDisclaimerProps) {
  if (variant === "inline") {
    return (
      <p className={`flex gap-2 text-sm leading-relaxed text-ink-muted ${className}`}>
        <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold-soft" />
        <span>
          <span className="font-semibold text-ink-soft">For entertainment and cultural exploration. </span>
          {entertainmentDisclaimerShort}
        </span>
      </p>
    );
  }

  return (
    <aside
      aria-label="Entertainment disclaimer"
      className={`rounded-2xl border border-gold-soft/50 bg-gold-wash/60 p-5 sm:p-6 ${className}`}
    >
      <p className="font-display text-lg leading-snug text-ink">A note before you use these colors</p>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{entertainmentDisclaimerShort}</p>
    </aside>
  );
}
