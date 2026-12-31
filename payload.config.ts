import path from "path";
import { fileURLToPath } from "url";
import { buildConfig, type Plugin } from "payload";
import { vercelPostgresAdapter } from "@payloadcms/db-vercel-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { seoPlugin } from "@payloadcms/plugin-seo";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import sharp from "sharp";
import { Users } from "./collections/Users";
import { Media } from "./collections/Media";
import { Pages } from "./collections/Pages";
import { Posts } from "./collections/Posts";
import { Header, Footer, SiteSettings } from "./globals/Site";
import { getCorsOrigins, getServerURL } from "./lib/cms/serverURL";
import { normalizePath } from "./lib/cms/path";

import { scheduledPublishPlugin } from "./scheduled-publish";
import { blobUniqueClientUploads } from "./lib/cms/blob-unique-upload";
import { payloadSchemaPushEnabled } from "./lib/cms/schema-push";
import { repairPostSlugs } from "./lib/cms/repair-post-slugs";
const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const plugins: Plugin[] = [
  seoPlugin({
    collections: ["pages", "posts"],
    uploadsCollection: "media",
    generateTitle: ({ doc }) =>
      typeof doc?.title === "string" ? doc.title : "NeuroIntegrative Care",
    generateURL: ({ doc }) => {
      const pathValue = normalizePath(
        typeof doc?.path === "string" ? doc.path : undefined,
      );
      if (!pathValue) return getServerURL();
      return `${getServerURL()}${pathValue === "/" ? "" : pathValue}`;
    },
    fields: ({ defaultFields }) => [
      ...defaultFields,
      {
        name: "canonicalUrl",
        type: "text",
        admin: { description: "Must match the public path (absolute or path)." },
      },
      {
        name: "noIndex",
        type: "checkbox",
        defaultValue: false,
      },
      {
        name: "noFollow",
        type: "checkbox",
        defaultValue: false,
      },
      {
        name: "excludeFromSitemap",
        type: "checkbox",
        defaultValue: false,
      },
    ],
  }),
];

if (process.env.BLOB_READ_WRITE_TOKEN) {
  plugins.push(
    vercelBlobStorage({
      collections: {
        // Public reads use the blob URL; the /api/media/file proxy returns 404 on Vercel
        // for files in Blob, which left uploaded images broken in the editor and on the site.
        media: {
          disablePayloadAccessControl: true,
        },
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
    blobUniqueClientUploads(),
  );
}

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
      importMapFile: path.resolve(dirname, "app/(payload)/admin/importMap.js"),
    },
    livePreview: {
      breakpoints: [
        { label: "Mobile", name: "mobile", width: 375, height: 667 },
        { label: "Tablet", name: "tablet", width: 768, height: 1024 },
        { label: "Desktop", name: "desktop", width: 1440, height: 900 },
      ],
    },
  },
  collections: [Users, Media, Pages, Posts],
  globals: [Header, Footer, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  onInit: async (payload) => {
    try {
      await repairPostSlugs(payload);
    } catch (error) {
      payload.logger.error({ err: error, msg: "[cms] post slug repair failed" });
    }
  },
  serverURL: getServerURL(),
  cors: getCorsOrigins(),
  csrf: getCorsOrigins(),
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: vercelPostgresAdapter({
    forceUseVercelPostgres: true,
    push: payloadSchemaPushEnabled(),
    pool: {
      connectionString: process.env.DATABASE_URL || "",
    },
  }),
  plugins: [scheduledPublishPlugin(), ...plugins],
});
