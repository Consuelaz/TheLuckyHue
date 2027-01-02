import { describe, expect, it } from "vitest";
import { resolveSharedResult } from "./calculator";
import { shareCardUrl } from "./share-card";
import { INSTAGRAM_URL, buildShareIntents } from "./share-social";

describe("buildShareIntents", () => {
  const western = resolveSharedResult({ tradition: "western", sign: "leo", theme: "love" })!;

  it("returns the six web share intents with the encoded short share URL", () => {
    const intents = buildShareIntents(western);
    expect(intents.map((i) => i.id)).toEqual(["whatsapp", "x", "facebook", "pinterest", "telegram", "email"]);
    const url = shareCardUrl(western);
    const encoded = encodeURIComponent(url);
    const byId = Object.fromEntries(intents.map((i) => [i.id, i.href]));

    expect(byId.whatsapp).toContain(encoded);
    expect(byId.x).toContain(`url=${encoded}`);
    expect(byId.facebook).toContain(`u=${encoded}`);
    expect(byId.pinterest).toContain(`url=${encoded}`);
    expect(byId.pinterest).toContain(encodeURIComponent("https://theluckyhue.com/og/zodiac/leo.png"));
    expect(byId.telegram).toContain(`url=${encoded}`);
    expect(byId.email ?? "").toMatch(/^mailto:\?subject=/);

    for (const intent of intents) {
      expect(intent.href).not.toMatch(/birth|1990/i);
    }
  });

  it("uses the calculator OG image as the Pinterest media for non-western modes", () => {
    const general = resolveSharedResult({ tradition: "general", theme: "calm" })!;
    const pinterest = buildShareIntents(general).find((i) => i.id === "pinterest")!;
    expect(pinterest.href).toContain(encodeURIComponent("https://theluckyhue.com/og/lucky-color-calculator.png"));
  });

  it("exposes the Instagram profile URL used by the download-and-open action", () => {
    expect(INSTAGRAM_URL).toBe("https://www.instagram.com/");
  });
});
