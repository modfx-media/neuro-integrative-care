import { readFileSync } from "fs";
import { contentForPath } from "../lib/cms/content-for-path";
import { deepMerge, unwrapCms } from "../lib/cms/deep-merge";
import { conditions } from "../content/conditions";
import { tools } from "../content/tools";
import { conditionArticles } from "../content/conditionArticles";
import { cityLocations } from "../content/locations";
import { blogPosts } from "../content/blog";
import { resourceGuides } from "../content/resources";

type ExportFile = {
  records: Array<{
    collection: "pages" | "posts";
    sourceUrl: string;
    data: { _status?: string; template?: string; content?: unknown };
  }>;
};

function collectSitemapPaths(): string[] {
  const paths = new Set<string>([
    "/",
    "/about/dr-thomas-santucci",
    "/conditions",
    "/how-it-works",
    "/technology",
    "/programs",
    "/programs/virtual",
    "/out-of-town",
    "/locations",
    "/results",
    "/start",
    "/blog",
    "/sitemap",
    "/resources",
    "/brain-assessment",
    "/free-discovery-call",
    "/free-discovery-call/video",
    "/free-discovery-call/thank-you",
  ]);

  cityLocations.forEach((city) => paths.add(`/locations/${city.slug}`));
  tools.forEach((tool) => {
    paths.add(`/tools/${tool.slug}`);
    cityLocations.forEach((city) => paths.add(`/tools/${tool.slug}/${city.slug}`));
  });
  conditions.forEach((parent) => {
    paths.add(`/conditions/${parent.slug}`);
    parent.subConditions?.forEach((sub) => {
      paths.add(`/conditions/${parent.slug}/${sub.slug}`);
    });
  });
  conditionArticles.forEach((article) => {
    paths.add(`/conditions/${article.parentSlug}/${article.slug}`);
    cityLocations.forEach((city) =>
      paths.add(`/conditions/${article.parentSlug}/${article.slug}/${city.slug}`),
    );
  });
  resourceGuides.forEach((guide) => paths.add(`/resources/${guide.slug}`));
  blogPosts.forEach((post) => paths.add(`/blog/${post.slug}`));
  return [...paths];
}

const exported = JSON.parse(
  readFileSync("data/content-export.json", "utf8"),
) as ExportFile;
const exportedPaths = new Set(exported.records.map((record) => record.sourceUrl));
const required = collectSitemapPaths();
const missing = required.filter((path) => !exportedPaths.has(path));

if (missing.length) {
  console.error(`Missing ${missing.length} paths:`);
  missing.slice(0, 50).forEach((path) => console.error(`  ${path}`));
  process.exit(1);
}

const drafts = exported.records.filter((record) => record.data?._status !== "draft");
if (drafts.length) {
  console.error(`${drafts.length} records are not drafts.`);
  process.exit(1);
}

const mismatched: string[] = [];
const unmapped: string[] = [];
for (const record of exported.records) {
  const spec = contentForPath(record.sourceUrl);
  if (!spec) {
    unmapped.push(record.sourceUrl);
    continue;
  }
  const stored =
    record.collection === "posts"
      ? record.data.content
      : (record.data.content as Record<string, unknown> | undefined)?.[spec.slot];
  const merged = deepMerge(spec.content, unwrapCms(stored));
  if (JSON.stringify(merged) !== JSON.stringify(spec.content)) {
    mismatched.push(record.sourceUrl);
  }
}

if (mismatched.length) {
  console.error(`${mismatched.length} exports do not round-trip onto designed defaults:`);
  mismatched.slice(0, 20).forEach((path) => console.error(`  ${path}`));
  process.exit(1);
}

console.log(
  `Export covers ${required.length} required public/LP paths (${exported.records.length} records, ${unmapped.length} without a designed content slot).`,
);
if (unmapped.length) {
  console.log("Unmapped routes still render their coded page and are not filled:");
  unmapped.forEach((path) => console.log(`  ${path}`));
}
