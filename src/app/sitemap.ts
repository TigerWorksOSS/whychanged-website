import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://whychanged.vercel.app";
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/docs`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/changelog`, changeFrequency: "weekly", priority: 0.7 },
  ];
}
