// Generates public/og.png — the 1200x630 Open Graph / social link-preview card.
// Run: node scripts/og.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 630;

const SANS = "Segoe UI, Arial, Helvetica, sans-serif";
const SERIF = "Georgia, Times New Roman, serif";
const MONO = "Consolas, DejaVu Sans Mono, monospace";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="glowLime" cx="15%" cy="18%" r="48%">
      <stop offset="0%" stop-color="#789c3f" stop-opacity="0.17"/>
      <stop offset="100%" stop-color="#f5f5ee" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowMint" cx="85%" cy="22%" r="45%">
      <stop offset="0%" stop-color="#287e82" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#f5f5ee" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#18231b" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="#f5f5ee"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#glowLime)"/>
  <rect width="${W}" height="${H}" fill="url(#glowMint)"/>

  <rect x="36" y="36" width="${W - 72}" height="${H - 72}" rx="28" fill="#fffefa" fill-opacity="0.94" stroke="#18231b" stroke-opacity="0.1"/>

  <rect x="78" y="78" width="430" height="38" rx="19" fill="#789c3f" fill-opacity="0.14"/>
  <circle cx="101" cy="97" r="5" fill="#789c3f"/>
  <text x="118" y="102" font-family="${MONO}" font-size="13.5" font-weight="600" fill="#587c2c">
    AVAILABLE FOR CONTRACTS, INTERNSHIPS &amp; SWE
  </text>

  <text x="78" y="232" font-family="${SANS}" font-size="76" font-weight="800" letter-spacing="-2" fill="#18231b">
    Lakshya Jadon
  </text>
  <text x="78" y="298" font-family="${SERIF}" font-style="italic" font-size="40" fill="#789c3f">
    Software Developer · MERN &amp; Java DSA
  </text>

  <text x="78" y="360" font-family="${SANS}" font-size="22" fill="#758176">
    BCA Undergraduate (8.0 CGPA) · Lovely Professional University
  </text>

  <rect x="78" y="418" width="235" height="118" rx="20" fill="#789c3f" fill-opacity="0.12"/>
  <text x="102" y="468" font-family="${SANS}" font-size="34" font-weight="800" fill="#587c2c">8.0 / 10</text>
  <text x="102" y="504" font-family="${MONO}" font-size="13" fill="#46564a">CURRENT CGPA · LPU</text>

  <rect x="333" y="418" width="235" height="118" rx="20" fill="#dc684c" fill-opacity="0.1"/>
  <text x="357" y="468" font-family="${SANS}" font-size="34" font-weight="800" fill="#c45940">4+ Years</text>
  <text x="357" y="504" font-family="${MONO}" font-size="13" fill="#46564a">CLIENT DELIVERY</text>

  <rect x="588" y="418" width="534" height="118" rx="20" fill="#e9eddf"/>
  <text x="614" y="464" font-family="${MONO}" font-size="15" fill="#18231b">MERN STACK · JAVA · C · DSA · GCP · OPEN SOURCE</text>
  <text x="614" y="504" font-family="${MONO}" font-size="14" fill="#6468c8">lakshyajadon1104@gmail.com · Aligarh, India</text>
</svg>`;

const out = await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9, palette: true, quality: 92, effort: 10 })
  .toBuffer();

writeFileSync(join(root, "public", "og.png"), out);
const meta = await sharp(out).metadata();
console.log(`og.png ${meta.width}x${meta.height} · ${(out.length / 1024).toFixed(0)}KB`);
