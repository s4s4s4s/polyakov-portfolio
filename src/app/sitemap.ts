import type { MetadataRoute } from "next";

import { getAllCases } from "@/lib/mdx";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/portfolio`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/blog`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/contact`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  const caseUrls: MetadataRoute.Sitemap = getAllCases().map((c) => ({
    url: `${base}/portfolio/${c.slug}`,
    lastModified: new Date(c.date),
    changeFrequency: "yearly",
    priority: 0.8,
  }));

  return [...staticUrls, ...caseUrls];
}
