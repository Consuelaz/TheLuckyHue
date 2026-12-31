import { describe, expect, it } from "vitest";
import { siteConfig } from "@/content/site";
import { gtagConfigSnippet, gtagLoaderSrc, parseGaMeasurementId } from "./analytics";

describe("parseGaMeasurementId", () => {
  it("accepts a standard GA4 measurement id and trims whitespace", () => {
    expect(parseGaMeasurementId("G-ABC1234567")).toBe("G-ABC1234567");
    expect(parseGaMeasurementId("  G-1a2b3c4d5e \n")).toBe("G-1a2b3c4d5e");
  });

  it("returns null when the value is missing or not a GA4 id", () => {
    expect(parseGaMeasurementId(undefined)).toBeNull();
    expect(parseGaMeasurementId("")).toBeNull();
    expect(parseGaMeasurementId("   ")).toBeNull();
    expect(parseGaMeasurementId("G-")).toBeNull();
    expect(parseGaMeasurementId("G-abc 123")).toBeNull();
    expect(parseGaMeasurementId("UA-123456789-1")).toBeNull();
    expect(parseGaMeasurementId("GTM-ABC1234")).toBeNull();
  });

  it("rejects values that could break out of the script URL or snippet", () => {
    expect(parseGaMeasurementId("G-abc' );alert(1);//")).toBeNull();
    expect(parseGaMeasurementId("G-abc</script>")).toBeNull();
    expect(parseGaMeasurementId("https://evil.example/G-123456")).toBeNull();
  });
});

describe("gtag helpers", () => {
  it("builds the loader URL for the given id", () => {
    expect(gtagLoaderSrc("G-ABC1234567")).toBe(
      "https://www.googletagmanager.com/gtag/js?id=G-ABC1234567",
    );
  });

  it("builds a config snippet that sets up dataLayer and configures the id", () => {
    const snippet = gtagConfigSnippet("G-ABC1234567");
    expect(snippet).toContain("window.dataLayer = window.dataLayer || []");
    expect(snippet).toContain("function gtag(){window.dataLayer.push(arguments);}");
    expect(snippet).toContain("gtag('js', new Date())");
    expect(snippet).toContain("gtag('config', 'G-ABC1234567')");
  });
});

describe("site analytics configuration", () => {
  it("only exposes a well-formed GA4 id from the build environment", () => {
    const id = siteConfig.gaMeasurementId;
    expect(id === null || /^G-[A-Za-z0-9]{4,20}$/.test(id)).toBe(true);
  });
});
