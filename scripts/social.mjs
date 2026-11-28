import sharp from "sharp";
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#fafbf8"/><path d="M74 64H64v52h10M112 64h10v52h-10" fill="none" stroke="#20583e" stroke-width="6"/><path d="M83 110V76h12a10 10 0 010 20H83" fill="none" stroke="#16271f" stroke-width="6"/><text x="146" y="101" font-family="Arial" font-size="29" fill="#16271f">Petar Taneski</text><text x="64" y="280" font-family="Arial" font-size="112" font-weight="bold" letter-spacing="-6" fill="#16271f">Make it</text><text x="64" y="390" font-family="Arial" font-size="112" font-weight="bold" letter-spacing="-6" fill="#20583e">click.</text><rect x="66" y="414" width="251" height="8" fill="#c4ee78"/><text x="66" y="513" font-family="Arial" font-size="25" fill="#59665f">Software engineering. AI training. People.</text></svg>`;
const face = await sharp("public/images/portrait-960.webp")
  .resize({ height: 560 })
  .png()
  .toBuffer();
await sharp(Buffer.from(svg))
  .composite([{ input: face, left: 795, top: 60, blend: "multiply" }])
  .png()
  .toFile("public/images/social.png");
