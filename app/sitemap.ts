import type { MetadataRoute } from "next";
import { conditions } from "@/content/conditions";
import { tools } from "@/content/tools";
import { conditionArticles } from "@/content/conditionArticles";
import { cityLocations } from "@/content/locations";
import { blogPosts } from "@/content/blog";
import { resourceGuides } from "@/content/resources";
import { SITE_URL } from "@/lib/site";
import { querySitemapEntries } from "@/lib/cms/query";


export const revalidate = 3600;
function hardcodedSitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about/dr-thomas-santucci`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/conditions`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/how-it-works`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/technology`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/programs`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/programs/virtual`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/out-of-town`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/locations`, lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/results`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/start`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/sitemap`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];

  cityLocations.forEach((city) => {
    entries.push({
      url: `${SITE_URL}/locations/${city.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });

  tools.forEach((tool) => {
    entries.push({
      url: `${SITE_URL}/tools/${tool.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  });

  conditions.forEach((parent) => {
    entries.push({
      url: `${SITE_URL}/conditions/${parent.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });
    parent.subConditions?.forEach((sub) => {
      const superseded = conditionArticles.some(
        (article) =>
          article.supersedes?.parentSlug === parent.slug &&
          article.supersedes?.subSlug === sub.slug,
      );
      if (superseded) return;
      entries.push({
        url: `${SITE_URL}/conditions/${parent.slug}/${sub.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    });
  });

  conditionArticles.forEach((article) => {
    entries.push({
      url: `${SITE_URL}/conditions/${article.parentSlug}/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    });
    cityLocations.forEach((city) => {
      entries.push({
        url: `${SITE_URL}/conditions/${article.parentSlug}/${article.slug}/${city.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    });
  });

  tools.forEach((tool) => {
    cityLocations.forEach((city) => {
      entries.push({
        url: `${SITE_URL}/tools/${tool.slug}/${city.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    });
  });

  entries.push({
    url: `${SITE_URL}/resources`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  });
  resourceGuides.forEach((guide) => {
    entries.push({
      url: `${SITE_URL}/resources/${guide.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.55,
    });
  });

  blogPosts.forEach((post) => {
    entries.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.date ? new Date(post.date) : now,
      changeFrequency: "monthly",
      priority: 0.65,
    });
  });

  return entries;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = hardcodedSitemap();
  // Strict CMS read: runtime failures throw so the previous sitemap is kept.
  // During `next build`, querySitemapEntries may return [] if the DB is down.
  const cmsDocs = await querySitemapEntries();
  if (!cmsDocs.length) return entries;

  const byUrl = new Map(entries.map((entry) => [entry.url, entry]));
  for (const doc of cmsDocs) {
    if (!doc.path) continue;
    const url = `${SITE_URL}${doc.path === "/" ? "/" : doc.path}`;
    const lastModified = doc.sourceUpdatedAt
      ? new Date(doc.sourceUpdatedAt)
      : doc.updatedAt
        ? new Date(doc.updatedAt)
        : new Date();
    const existing = byUrl.get(url);
    byUrl.set(url, {
      ...(existing ?? { url, changeFrequency: "monthly" as const, priority: 0.5 }),
      lastModified,
    });
  }

  const excluded = new Set(
    cmsDocs
      .filter((doc) => doc.meta?.excludeFromSitemap || doc.meta?.noIndex)
      .map((doc) => `${SITE_URL}${doc.path === "/" ? "/" : doc.path}`),
  );

  return [...byUrl.values()].filter((entry) => !excluded.has(entry.url));
}
