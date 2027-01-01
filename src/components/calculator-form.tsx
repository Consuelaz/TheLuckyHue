"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { themes } from "@/content/themes";
import type { ThemeId } from "@/content/types";
import {
  calculateLuckyColors,
  resolveSharedResult,
  traditionOptions,
  type CalculatorErrors,
  type CalculatorResult,
} from "@/lib/calculator";
import type { CalendarDate } from "@/lib/dates";
import { trackEvent } from "@/lib/events";
import { shareEventParams } from "@/lib/share-card";
import { ShareableResultCard } from "./shareable-result-card";

export type TraditionChoice = "western" | "chinese" | "general";

/**
 * The site is a static export, so a shared card is rebuilt in the browser from
 * the query string. `useSyncExternalStore` gives an empty snapshot during the
 * static render (no hydration mismatch) and the real query after hydration —
 * without calling setState inside an effect.
 */
const subscribeToLocation = () => () => {};
const getServerSearch = () => "";
const getClientSearch = () => window.location.search;

function localToday(): CalendarDate {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
}

export function CalculatorForm() {
  const search = useSyncExternalStore(subscribeToLocation, getClientSearch, getServerSearch);
  const sharedResult = useMemo(() => {
    if (!search) return null;
    const params = new URLSearchParams(search);
    return resolveSharedResult({
      tradition: params.get("tradition"),
      sign: params.get("sign"),
      pillar: params.get("pillar"),
      theme: params.get("theme"),
    });
  }, [search]);

  // `null` means the visitor has not chosen yet, so a shared link's tradition
  // and theme show as preselected until they change them.
  const [traditionChoice, setTraditionChoice] = useState<TraditionChoice | null>(null);
  const [themeChoice, setThemeChoice] = useState<ThemeId | null>(null);
  const [birthDate, setBirthDate] = useState("");
  const [errors, setErrors] = useState<CalculatorErrors>({});
  // undefined = nothing submitted yet (fall back to the shared result);
  // null = submitted and invalid or cleared.
  const [submittedResult, setSubmittedResult] = useState<CalculatorResult | null | undefined>(undefined);

  const tradition: TraditionChoice = traditionChoice ?? sharedResult?.mode ?? "western";
  const theme: ThemeId | "" = themeChoice ?? sharedResult?.themeId ?? "";
  const result: CalculatorResult | null = submittedResult !== undefined ? submittedResult : sharedResult;

  const birthDateRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const shouldFocusResult = useRef(false);
  const startedRef = useRef(false);

  /** Fires calculator_start once per form interaction, with non-personal state only. */
  function markStarted() {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("calculator_start", {
      mode: tradition,
      ...(theme ? { theme } : {}),
      year: new Date().getFullYear(),
    });
  }

  // Future dates are rejected by calculateLuckyColors with a clear message, so
  // the input does not need a client-computed `max` that could disagree with
  // the server-rendered markup around midnight.
  useEffect(() => {
    if (shouldFocusResult.current && result) {
      shouldFocusResult.current = false;
      resultRef.current?.focus();
    }
  }, [result]);

  const selectedTheme = themes.find((t) => t.id === theme);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    markStarted();
    const outcome = calculateLuckyColors(
      { tradition, theme, birthDate: tradition === "general" ? null : birthDate },
      { today: localToday() },
    );

    if (!outcome.ok) {
      setErrors(outcome.errors);
      setSubmittedResult(null);
      window.history.replaceState(null, "", window.location.pathname);
      if (outcome.errors.birthDate) {
        birthDateRef.current?.focus();
      } else if (outcome.errors.theme) {
        document.getElementById("theme-love")?.focus();
      } else if (outcome.errors.tradition) {
        document.getElementById("tradition-western")?.focus();
      }
      return;
    }

    setErrors({});
    setSubmittedResult(outcome.result);
    trackEvent("calculator_result", shareEventParams(outcome.result));
    shouldFocusResult.current = true;
    const nextUrl = `${window.location.pathname}?${outcome.result.shareQuery}`;
    window.history.replaceState(null, "", nextUrl);
  }

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
      <form noValidate onSubmit={handleSubmit} aria-describedby="calculator-privacy" className="card-surface p-5 sm:p-7">
        {/* Tradition */}
        <fieldset aria-describedby={errors.tradition ? "tradition-error" : "tradition-hint"}>
          <legend className="field-label text-base">Tradition</legend>
          <p id="tradition-hint" className="field-hint">
            Where the color logic comes from. Each mode states its method on the result card.
          </p>
          <div className="mt-3 grid gap-2.5">
            {traditionOptions.map((option) => {
              const id = `tradition-${option.id}`;
              const checked = tradition === option.id;
              const disabled = !option.available;
              return (
                <label
                  key={id}
                  htmlFor={id}
                  className={`flex gap-3 rounded-2xl border p-3.5 transition-colors ${
                    disabled
                      ? "cursor-not-allowed border-line/70 bg-parchment/50"
                      : checked
                        ? "cursor-pointer border-gold bg-gold-wash/50"
                        : "cursor-pointer border-line bg-card hover:border-gold-soft"
                  }`}
                >
                  <input
                    id={id}
                    type="radio"
                    name="tradition"
                    value={option.id}
                    checked={checked}
                    disabled={disabled}
                    onChange={() => {
                      if (option.id === "western" || option.id === "chinese" || option.id === "general") {
                        markStarted();
                        setTraditionChoice(option.id);
                        setErrors((prev) => ({ ...prev, tradition: undefined, birthDate: undefined }));
                      }
                    }}
                    aria-describedby={`${id}-description`}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[#7f5c1c]"
                  />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
                      {option.label}
                      {disabled ? (
                        <span className="rounded-full bg-sand px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-ink-soft">
                          In development
                        </span>
                      ) : null}
                    </span>
                    <span id={`${id}-description`} className="mt-0.5 block text-sm leading-relaxed text-ink-soft">
                      {option.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
          {errors.tradition ? (
            <p id="tradition-error" role="alert" className="field-error">
              {errors.tradition}
            </p>
          ) : null}
        </fieldset>

        {/* Theme */}
        <fieldset className="mt-7" aria-describedby={errors.theme ? "theme-error" : "theme-hint"}>
          <legend className="field-label text-base">Theme</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {themes.map((t) => {
              const checked = theme === t.id;
              return (
                <label
                  key={t.id}
                  htmlFor={`theme-${t.id}`}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
                    checked
                      ? "border-gold bg-gold-wash font-semibold text-ink"
                      : "border-line bg-card text-ink-soft hover:border-gold-soft"
                  }`}
                >
                  <input
                    id={`theme-${t.id}`}
                    type="radio"
                    name="theme"
                    value={t.id}
                    checked={checked}
                    onChange={() => {
                      markStarted();
                      setThemeChoice(t.id);
                      setErrors((prev) => ({ ...prev, theme: undefined }));
                    }}
                    className="h-4 w-4 accent-[#7f5c1c]"
                  />
                  {t.label}
                </label>
              );
            })}
          </div>
          <p id="theme-hint" className="field-hint">
            {selectedTheme
              ? `${selectedTheme.label}: ${selectedTheme.prompt}`
              : "Theme sets the accent color and the reflective prompt behind the result."}
          </p>
          {errors.theme ? (
            <p id="theme-error" role="alert" className="field-error">
              {errors.theme}
            </p>
          ) : null}
        </fieldset>

        {/* Birth date */}
        {tradition !== "general" ? (
          <div className="mt-7">
            <label htmlFor="birth-date" className="field-label text-base">
              Date of birth <span className="font-normal text-ink-muted">(optional if you switch to general inspiration)</span>
            </label>
            <p id="birth-date-hint" className="field-hint">
              {tradition === "chinese"
                ? "Used only in your browser to find your Chinese zodiac year at the Lunar New Year boundary."
                : "Used only in your browser to find your Western zodiac sign."}
            </p>
            <input
              ref={birthDateRef}
              id="birth-date"
              name="birthDate"
              type="date"
              min="1900-01-01"
              value={birthDate}
              onChange={(event) => {
                markStarted();
                setBirthDate(event.target.value);
                setErrors((prev) => ({ ...prev, birthDate: undefined }));
              }}
              aria-invalid={errors.birthDate ? "true" : undefined}
              aria-describedby={errors.birthDate ? "birth-date-hint birth-date-error" : "birth-date-hint"}
              className="text-input mt-2 max-w-xs"
            />
            {errors.birthDate ? (
              <p id="birth-date-error" role="alert" className="field-error">
                {errors.birthDate}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="mt-7 rounded-2xl border border-dashed border-line bg-parchment/60 p-4 text-sm leading-relaxed text-ink-soft">
            <span className="font-semibold text-ink">No birth date needed. </span>
            General mode returns the editorial palette for your chosen theme.
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
          <button type="submit" className="btn-primary w-full sm:w-auto">
            Show my colors
          </button>
          <p id="calculator-privacy" className="text-sm leading-relaxed text-ink-muted">
            The calculation runs in your browser. Your date of birth is never sent, stored or added to the link.
          </p>
        </div>
      </form>

      <div>
        <p role="status" className="sr-only">
          {result ? `Your color card is ready: ${result.heading}` : ""}
        </p>
        <div ref={resultRef} tabIndex={-1} className="scroll-mt-28 rounded-3xl focus:outline-none">
          {result ? (
            <ShareableResultCard key={result.shareQuery} result={result} />
          ) : (
            <div className="flex h-full min-h-64 flex-col justify-center rounded-3xl border border-dashed border-line bg-parchment/50 p-6 text-center sm:p-10">
              <p className="eyebrow justify-center">Your color card</p>
              <p className="mx-auto mt-3 max-w-sm font-display text-2xl leading-snug text-ink">
                Choose a tradition and a theme, then press “Show my colors”.
              </p>
              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
                You will get three colors with HEX codes, a plain-language explanation of the method, and a
                share link that never includes your birth date.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
