import type { MetadataRoute } from "next";
import { cvUrl, routes } from "@/content/site";
import { siteUrl, publicRelease } from "@/lib/config";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return publicRelease
    ? [...routes.map((r) => r.href), cvUrl, "/llms.txt"].map((href) => ({
        url: new URL(href, siteUrl).href,
      }))
    : [];
}
