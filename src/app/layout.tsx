import type { Metadata } from "next";
import type { ReactNode } from "react";
import { publicRelease, siteUrl } from "@/lib/config";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Petar Clicks | Petar Taneski",
    template: "%s | Petar Clicks",
  },
  description:
    "Software engineering, AI training and workflow automation. Meet Petar Taneski and explore his work.",
  robots: publicRelease
    ? { index: true, follow: true }
    : { index: false, follow: false },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/icon.svg" },
};
// The root layout stays bare: site navigation, footer, analytics and profile
// data live in SiteChrome so standalone pages can leave them out.
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
