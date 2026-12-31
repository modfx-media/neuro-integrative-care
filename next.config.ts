import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import { BLOG_SLUG_REDIRECTS } from "./lib/cms/post-slug";

const nextConfig: NextConfig = {
  serverExternalPackages: [
    "pg",
    "@payloadcms/db-vercel-postgres",
    "@neondatabase/serverless",
    "@vercel/postgres",
  ],
  async redirects() {
    return [
      { source: "/how-we-work", destination: "/how-it-works", permanent: true },
      { source: "/approach", destination: "/how-it-works", permanent: true },
      { source: "/patient-stories", destination: "/results", permanent: true },
      { source: "/start-here", destination: "/start", permanent: true },
      { source: "/home2", destination: "/about/dr-thomas-santucci", permanent: true },
      { source: "/about", destination: "/about/dr-thomas-santucci", permanent: true },
      ...BLOG_SLUG_REDIRECTS.map((redirect) => ({
        ...redirect,
        permanent: true,
      })),
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
