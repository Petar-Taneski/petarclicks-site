import { existsSync } from "node:fs";
import { workflows, workflowSchema } from "../src/content/workflows";
import { publicRelease, siteUrl } from "../src/lib/config";
const ids = new Set<string>();
for (const flow of workflows) {
  workflowSchema.parse(flow);
  if (ids.has(flow.id)) throw Error("Duplicate workflow ID");
  ids.add(flow.id);
  for (const logo of [...flow.logos, ...flow.steps.flatMap((s) => s.logos)])
    if (!existsSync(`public/logos/${logo}`))
      throw Error(`Missing logo: ${logo}`);
}
if (publicRelease && (!process.env.SITE_URL || !siteUrl.startsWith("https://")))
  throw Error("Public release requires the verified HTTPS SITE_URL");
console.log(
  `Content validated. ${publicRelease ? "Public release: pending cases/references excluded." : "Private draft: noindex enabled."}`,
);
