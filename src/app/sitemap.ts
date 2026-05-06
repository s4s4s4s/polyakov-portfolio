import type { MetadataRoute } from "next";

import { getAllCases } from "@/lib/mdx";
import { siteConfig } from "@/lib/site-config";
import { locales, localeMeta } from "@/lib/i18n/config";

type StaticRoute = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const STATIC_ROUTES: readonly StaticRoute[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/portfolio", changeFrequency: "weekly", priority: 0.9 },
  { path: "/blog", changeFrequency: "monthly", priority: 0.5 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();

  const buildAlternates = (path: string) =>
    Object.fromEntries(
      locales.map((loc) => [
        localeMeta[loc].htmlLang,
        `${base}/${loc}${path}`,
      ]),
    );

  const staticUrls: MetadataRoute.Sitemap = STATIC_ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: `${base}/${locale}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages: buildAlternates(route.path) },
    })),
  );

  const allCases = getAllCases();
  const caseUrls: MetadataRoute.Sitemap = allCases.flatMap((c) =>
    locales.map((locale) => ({
      url: `${base}/${locale}/portfolio/${c.slug}`,
      lastModified: new Date(c.date),
      changeFrequency: "yearly" as const,
      priority: 0.8,
      alternates: {
        languages: buildAlternates(`/portfolio/${c.slug}`),
      },
    })),
  );

  return [...staticUrls, ...caseUrls];
}
