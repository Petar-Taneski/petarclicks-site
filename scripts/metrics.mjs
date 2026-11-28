import { readFile, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
const report = {};
for (const route of ["", "training", "engineering", "redefinance", "cv"]) {
  const html = await readFile(
    `out/${route ? route + "/" : ""}index.html`,
    "utf8",
  );
  const urls = [
    ...new Set(
      [...html.matchAll(/<script[^>]*src="([^"]+)"/g)].map((m) => m[1]),
    ),
  ];
  let bytes = 0;
  for (const url of urls) {
    bytes += gzipSync(await readFile(`out${url}`)).length;
  }
  report[route || "home"] = { initialJsGzip: bytes };
}
console.log(report);
await writeFile("docs/bundle-report.json", JSON.stringify(report, null, 2));
