const sharp = require('sharp');
const pngToIco = require('png-to-ico').default;
const fs = require('fs');

const BG = '#0ea5e9'; // sky-500, matches the new accent
const CART = 'M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 2-1.6L21 7H6.2';

function svg(size) {
  const g = 300 / 24; // glyph scale: 24-unit icon drawn at ~300px
  const off = (512 - 300) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
    <rect width="512" height="512" fill="${BG}"/>
    <g transform="translate(${off},${off}) scale(${g})" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="9" cy="21" r="1.4" fill="#ffffff" stroke="none"/>
      <circle cx="19" cy="21" r="1.4" fill="#ffffff" stroke="none"/>
      <path d="${CART}"/>
    </g>
  </svg>`;
}

async function main() {
  const targets = [
    ['static/icon-512.png', 512],
    ['static/icon-192.png', 192],
    ['static/apple-touch-icon.png', 180],
    ['static/favicon-96.png', 96],
  ];
  for (const [path, size] of targets) {
    await sharp(Buffer.from(svg(512)))
      .resize(size, size)
      .png()
      .toFile(path);
    console.log('wrote', path);
  }

  const icoSizes = [16, 32, 48];
  const buffers = await Promise.all(
    icoSizes.map((s) => sharp(Buffer.from(svg(512))).resize(s, s).png().toBuffer())
  );
  const ico = await pngToIco(buffers);
  fs.writeFileSync('static/favicon.ico', ico);
  console.log('wrote static/favicon.ico');
}

main().catch((e) => { console.error(e); process.exit(1); });
