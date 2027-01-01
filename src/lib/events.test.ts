import { afterEach, describe, expect, it, vi } from "vitest";
import { trackEvent } from "./events";

describe("trackEvent", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("does not throw when gtag is absent or analytics is disabled", () => {
    vi.stubGlobal("window", {});
    expect(() => trackEvent("calculator_start", { mode: "western" })).not.toThrow();
  });

  it("forwards only the provided non-personal params to gtag when available", () => {
    const gtag = vi.fn();
    vi.stubGlobal("window", { gtag });
    const params = { mode: "western", theme: "love", sign: "leo", year: 2027 };
    trackEvent("calculator_result", params);
    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith("event", "calculator_result", params);
  });
});
