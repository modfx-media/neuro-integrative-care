import { blogPosts, findBlogPost } from "@/content/blog";
import { findConditionArticle } from "@/content/conditionArticles";
import { conditions } from "@/content/conditions";
import { homeDefaults } from "@/content/defaults/home";
import { marketingByPath } from "@/content/defaults/marketing";
import { cityLocations, findCityLocation } from "@/content/locations";
import { buildCityConditionCopy } from "@/content/pseo/cityConditionCopy";
import { buildCityServiceCopy } from "@/content/pseo/cityServiceCopy";
import { findResourceGuide } from "@/content/resources";
import { sectorPageContent } from "@/content/sectorPageContent";
import { tools } from "@/content/tools";
import {
  toArticleSlot,
  toCitySlot,
  toLocationSlot,
  toPostSlot,
  toResourceSlot,
  toSectorSlot,
  toServiceSlot,
  toToolSlot,
} from "@/lib/cms/slots";

export type ContentRecord = {
  collection: "pages" | "posts";
  template?: string;
  slot: string;
  content: unknown;
};

function subCondition(parentSlug: string, subSlug: string) {
  const parent = conditions.find((condition) => condition.slug === parentSlug);
  const sub = parent?.subConditions?.find((condition) => condition.slug === subSlug);
  const sector = sectorPageContent[subSlug];
  if (!sub || !sector) return null;
  return { sub, sector };
}

/** Designed defaults for a public path. Null when that route has no CMS slot yet. */
export function contentForPath(path: string): ContentRecord | null {
  if (path === "/") {
    return { collection: "pages", template: "home", slot: "home", content: homeDefaults };
  }

  const marketing = marketingByPath[path];
  if (marketing) {
    return { collection: "pages", template: marketing.template, slot: "sheet", content: marketing.content };
  }

  const blog = path.match(/^\/blog\/([^/]+)$/);
  if (blog) {
    const post = findBlogPost(blog[1]);
    if (!post) return null;
    return { collection: "posts", slot: "content", content: toPostSlot(post) };
  }

  const resource = path.match(/^\/resources\/([^/]+)$/);
  if (resource) {
    const guide = findResourceGuide(resource[1]);
    if (!guide) return null;
    return { collection: "pages", template: "resource", slot: "resource", content: toResourceSlot(guide) };
  }

  const location = path.match(/^\/locations\/([^/]+)$/);
  if (location) {
    const city = findCityLocation(location[1]);
    if (!city) return null;
    return { collection: "pages", template: "location", slot: "location", content: toLocationSlot(city) };
  }

  const cityTool = path.match(/^\/tools\/([^/]+)\/([^/]+)$/);
  if (cityTool) {
    const tool = tools.find((item) => item.slug === cityTool[1]);
    const city = findCityLocation(cityTool[2]);
    if (!tool || !city) return null;
    const cityIndex = cityLocations.findIndex((item) => item.slug === city.slug);
    return {
      collection: "pages",
      template: "service",
      slot: "service",
      content: toServiceSlot(buildCityServiceCopy(tool, city, cityIndex), tool),
    };
  }

  const toolPath = path.match(/^\/tools\/([^/]+)$/);
  if (toolPath) {
    const tool = tools.find((item) => item.slug === toolPath[1]);
    if (!tool) return null;
    return { collection: "pages", template: "tool", slot: "tool", content: toToolSlot(tool) };
  }

  const cityCondition = path.match(/^\/conditions\/([^/]+)\/([^/]+)\/([^/]+)$/);
  if (cityCondition) {
    const article = findConditionArticle(cityCondition[1], cityCondition[2]);
    const city = findCityLocation(cityCondition[3]);
    if (!article || !city) return null;
    const cityIndex = cityLocations.findIndex((item) => item.slug === city.slug);
    return {
      collection: "pages",
      template: "city",
      slot: "city",
      content: toCitySlot(buildCityConditionCopy(article, city, cityIndex), article),
    };
  }

  const conditionChild = path.match(/^\/conditions\/([^/]+)\/([^/]+)$/);
  if (conditionChild) {
    const article = findConditionArticle(conditionChild[1], conditionChild[2]);
    if (article) {
      return { collection: "pages", template: "article", slot: "article", content: toArticleSlot(article) };
    }
    const sub = subCondition(conditionChild[1], conditionChild[2]);
    if (!sub) return null;
    return {
      collection: "pages",
      template: "sector",
      slot: "sector",
      content: toSectorSlot(sub.sub, sub.sector),
    };
  }

  const conditionParent = path.match(/^\/conditions\/([^/]+)$/);
  if (conditionParent) {
    const condition = conditions.find((item) => item.slug === conditionParent[1]);
    const sector = condition ? sectorPageContent[condition.slug] : undefined;
    if (!condition || !sector) return null;
    return {
      collection: "pages",
      template: "sector",
      slot: "sector",
      content: toSectorSlot(condition, sector),
    };
  }

  return null;
}

export const mappedBlogPaths = blogPosts.map((post) => `/blog/${post.slug}`);
