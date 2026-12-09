import { readFileSync, writeFileSync } from "node:fs";
import { blogPosts } from "../content/blog";
import { contentForPath } from "../lib/cms/content-for-path";
import { wrapCms } from "../lib/cms/deep-merge";

type ExportFile = {
  version: number;
  records: Array<{
    collection: "pages" | "posts";
    legacyId: string;
    sourceUrl: string;
    data: Record<string, unknown>;
  }>;
  globals?: Record<string, unknown>;
};

const file = "data/content-export.json";
const exported = JSON.parse(readFileSync(file, "utf8")) as ExportFile;
let filled = 0;
let unmapped = 0;

for (const record of exported.records) {
  record.data._status = "draft";
  const spec = contentForPath(record.sourceUrl);
  if (!spec || spec.collection !== record.collection) {
    unmapped += 1;
    continue;
  }
  if (record.collection === "posts") {
    record.data.content = wrapCms(spec.content);
  } else {
    record.data.template = spec.template;
    const current =
      record.data.content && typeof record.data.content === "object"
        ? (record.data.content as Record<string, unknown>)
        : {};
    record.data.content = {
      ...current,
      [spec.slot]: wrapCms(spec.content),
    };
  }
  filled += 1;
}

const have = new Set(exported.records.map((record) => record.sourceUrl));

function addRecord(sourceUrl: string, title: string) {
  if (have.has(sourceUrl)) return;
  const spec = contentForPath(sourceUrl);
  const collection = spec?.collection ?? "pages";
  const slug = sourceUrl === "/" ? "home" : sourceUrl.replace(/^\//, "").replaceAll("/", "--");
  const data: Record<string, unknown> = {
    title,
    slug,
    path: sourceUrl,
    legacyId: `${collection}:${sourceUrl}`,
    sourceUrl,
    _status: "draft",
  };
  if (spec?.collection === "posts") data.content = wrapCms(spec.content);
  else if (spec) {
    data.template = spec.template;
    data.content = { [spec.slot]: wrapCms(spec.content) };
  }
  exported.records.push({
    collection,
    legacyId: `${collection}:${sourceUrl}`,
    sourceUrl,
    data,
  });
  have.add(sourceUrl);
  filled += 1;
}

for (const post of blogPosts) addRecord(`/blog/${post.slug}`, post.title);
addRecord("/free-discovery-call/video", "Detox Detective Program");

writeFileSync(file, `${JSON.stringify(exported, null, 2)}\n`);
console.log(`Filled ${filled} draft records. ${unmapped} existing records have no designed slot yet.`);
