import { z } from "zod";
export const publicRelease = process.env.PUBLIC_RELEASE === "true";
export const siteUrl = process.env.SITE_URL
  ? z.url().parse(process.env.SITE_URL)
  : "http://localhost:3000";
