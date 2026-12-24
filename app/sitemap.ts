import type { MetadataRoute } from "next";
import {
  getAllTeardowns,
  getAllThinking,
  getAllWork,
} from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/work`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/teardowns`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/thinking`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const workRoutes: MetadataRoute.Sitemap = getAllWork().map((item) => ({
    url: `${base}/work/${item.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const thinkingRoutes: MetadataRoute.Sitemap = getAllThinking().map((item) => ({
    url: `${base}/thinking/${item.slug}`,
    lastModified: new Date(item.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const teardownRoutes: MetadataRoute.Sitemap = getAllTeardowns().map((item) => ({
    url: `${base}/teardowns/${item.slug}`,
    lastModified: new Date(item.date),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...workRoutes,
    ...teardownRoutes,
    ...thinkingRoutes,
  ];
}
