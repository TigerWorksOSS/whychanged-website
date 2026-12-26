import type { MetadataRoute } from "next";
import { guidePath, guides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://whychanged.vercel.app";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/docs`, changeFrequency: "monthly", priority: 0.8 },
    ...Object.keys(guides).map((slug) => ({
      url: `${base}${guidePath(slug)}`,
      changeFrequency: "monthly" as const,
    })),
    { url: `${base}/changelog`, changeFrequency: "weekly", priority: 0.7 },
  ];
}
