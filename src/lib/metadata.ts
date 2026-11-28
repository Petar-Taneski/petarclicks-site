import type { Metadata } from "next";
import { siteUrl } from "@/lib/config";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const home = path === "/";
  return {
    title: home ? { absolute: title } : title,
    description,
    alternates: { canonical: new URL(path, siteUrl).href },
    openGraph: {
      title: home ? title : `${title} | Petar Clicks`,
      description,
      url: new URL(path, siteUrl).href,
      type: "website",
      images: [{ url: "/images/social.png", width: 1200, height: 630 }],
    },
  };
}
