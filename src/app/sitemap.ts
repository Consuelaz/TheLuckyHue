import type { MetadataRoute } from "next";
import { chineseAnimalPath, chineseAnimalPages } from "@/content/animal-pages";
import { REVIEWED_AT } from "@/content/recommendations";
import { zodiacGuides } from "@/content/zodiac";
import { zodiacSignPath } from "@/content/sign-pages";
import { absoluteUrl, canonicalPath } from "@/lib/seo";

// Required for `output: "export"`: emit sitemap.xml at build time.
export const dynamic = "force-static";

const routes: Array<{
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/2027-lucky-colors", changeFrequency: "monthly", priority: 0.9 },
  { path: "/lucky-color-calculator", changeFrequency: "monthly", priority: 0.9 },
  { path: "/2027-lucky-colors-by-zodiac", changeFrequency: "monthly", priority: 0.8 },
  { path: "/2027-chinese-zodiac", changeFrequency: "monthly", priority: 0.8 },
  { path: "/editorial-methodology", changeFrequency: "yearly", priority: 0.5 },
  { path: "/about", changeFrequency: "yearly", priority: 0.4 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  ...zodiacGuides.map((guide) => ({
    path: zodiacSignPath(guide.slug),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  })),
  ...chineseAnimalPages.map((page) => ({
    path: chineseAnimalPath(page.slug),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${REVIEWED_AT}T00:00:00.000Z`);

  return routes.map((route) => ({
    url: absoluteUrl(canonicalPath(route.path)),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
