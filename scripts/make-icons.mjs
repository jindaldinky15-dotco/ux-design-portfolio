// Generates the social preview image (og.png) and PNG favicons.
// Run with:  node scripts/make-icons.mjs   (only needed if you change the design)
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f3f0e8"/>
  <g stroke="#cfc7b5" stroke-width="1">
    ${Array.from({ length: 140 }, (_, i) => `<line x1="${80 + i * 7.5}" y1="96" x2="${80 + i * 7.5}" y2="${i % 10 === 0 ? 84 : 90}"/>`).join('')}
    <line x1="80" y1="96" x2="1120" y2="96"/>
  </g>
  <text x="80" y="66" font-family="Consolas, 'Courier New', monospace" font-size="20" letter-spacing="3" fill="#6c675e">DINKY JINDAL — UI/UX &amp; PRODUCT DESIGNER</text>
  <text x="80" y="250" font-family="Georgia, 'Times New Roman', serif" font-size="96" fill="#15161a" letter-spacing="-3">Complex health</text>
  <text x="80" y="350" font-family="Georgia, 'Times New Roman', serif" font-size="96" fill="#15161a" letter-spacing="-3">information,</text>
  <text x="80" y="450" font-family="Georgia, 'Times New Roman', serif" font-size="96" fill="#15161a" letter-spacing="-3">made <tspan font-style="italic" fill="#1f3bd6">legible.</tspan></text>
  <rect x="80" y="476" width="1040" height="3" fill="#1f3bd6"/>
  <text x="80" y="560" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#47443e">Case studies · Radiology background · Mysuru, India</text>
</svg>`;

await sharp(Buffer.from(og)).png().toFile('public/og.png');

const fav = await readFile('public/favicon.svg');
await sharp(fav, { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(fav, { density: 600 }).resize(180, 180).flatten({ background: '#15161a' }).png().toFile('public/apple-touch-icon.png');

console.log('Icons and social image created in /public');
