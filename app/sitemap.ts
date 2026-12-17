import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteConfig.url, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/recruiters`, lastModified, changeFrequency: "monthly", priority: 0.6 },
  ];
}
