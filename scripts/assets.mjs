import sharp from "sharp";
import {
  mkdir,
  copyFile,
  readdir,
  writeFile,
  readFile,
} from "node:fs/promises";
import path from "node:path";
const source = path.resolve("../prototype/dist/assets");
await mkdir("public/images", { recursive: true });
const images = [
  ["petar-looking-left-v2.png", "portrait"],
  ["petar-laptop-v6.png", "laptop"],
  ["amala-page.png", "amala"],
  ["squeeze-page.png", "squeeze"],
  ["redefinance-page.png", "redefinance"],
];
const outlines = {};
for (const [file, name] of images) {
  for (const width of [480, 960, 1440])
    await sharp(path.join(source, file))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile(`public/images/${name}-${width}.webp`);
  if (name === "portrait" || name === "laptop") {
    const { data, info } = await sharp(path.join(source, file))
      .resize(160)
      .flatten({ background: "#fafbf8" })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const light = (x, y) => {
      const i = (y * info.width + x) * info.channels;
      return (
        (data[i] ?? 255) * 0.21 +
        (data[i + 1] ?? 255) * 0.72 +
        (data[i + 2] ?? 255) * 0.07
      );
    };
    const points = [];
    for (let y = 3; y < info.height - 3; y += 3) {
      let l = -1,
        r = -1;
      for (let x = 2; x < info.width - 2; x++)
        if (light(x, y) < 205) {
          if (l < 0) l = x;
          r = x;
        }
      if (l >= 0)
        points.push(
          [l / info.width, y / info.height],
          [r / info.width, y / info.height],
        );
      for (let x = 3; x < info.width - 3; x += 3)
        if (
          Math.abs(light(x + 1, y) - light(x - 1, y)) +
            Math.abs(light(x, y + 1) - light(x, y - 1)) >
          90
        )
          points.push([x / info.width, y / info.height]);
    }
    const stride = Math.max(1, Math.ceil(points.length / 420));
    outlines[name] = points
      .filter((_, i) => i % stride === 0)
      .map((p) => p.map((n) => +n.toFixed(4)));
  }
}
await writeFile("src/content/outlines.json", JSON.stringify(outlines));
for (const file of await readdir(path.join(source, "logos"))) {
  const input = path.join(source, "logos", file);
  if (file.endsWith(".svg")) {
    let svg = await readFile(input, "utf8");
    svg = svg
      .replace(/<foreignObject\b[\s\S]*?<\/foreignObject>/g, "")
      .replace(/<metadata\b[\s\S]*?<\/metadata>/g, "");
    if (
      /<script|\son\w+\s*=|<foreignObject|(?:href|src)=["']https?:/i.test(svg)
    )
      throw Error(`Unsafe SVG: ${file}`);
    await writeFile(path.join("public/logos", file), svg);
    continue;
  }
  await copyFile(input, path.join("public/logos", file));
}
console.log("Approved images optimized; outlines precomputed; logos checked.");
