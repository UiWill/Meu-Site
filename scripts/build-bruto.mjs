/**
 * Clube do Bruto (wmnoir.com.br/bruto) — gera o ícone e a imagem de compartilhamento
 * a partir do mascote recortado. Uso: node scripts/build-bruto.mjs
 *   public/bruto-icon.png (180x180)  ·  public/bruto-og.png (1200x630)
 */
import * as fontkit from 'fontkit';
import sharp from 'sharp';

const MASCOTE = 'src/assets/bruto/mascote.png';
const C = { cream: '#fdf2df', navy: '#152436', blue: '#2d4064', deep: '#22324f' };

const bowlby = fontkit.openSync('node_modules/@fontsource/bowlby-one/files/bowlby-one-latin-400-normal.woff2');

function text(str, { size, x, y, fill }) {
  const run = bowlby.layout(str);
  const k = size / bowlby.unitsPerEm;
  let cx = x;
  const parts = run.glyphs.map((g, i) => {
    const d = g.path.toSVG();
    const out = d ? `<path transform="translate(${cx.toFixed(2)} ${y}) scale(${k} ${-k})" d="${d}"/>` : '';
    cx += run.positions[i].xAdvance * k;
    return out;
  });
  return { svg: `<g fill="${fill}">${parts.join('')}</g>`, width: cx - x };
}
const shadowed = (str, o, drop) => text(str, { ...o, y: o.y + drop, fill: C.navy }).svg + text(str, o).svg;

// --- ícone: o rosto do Bruto -----------------------------------------------------
const face = await sharp(MASCOTE).extract({ left: 270, top: 0, width: 530, height: 530 }).resize(180, 180).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 3, background: C.cream } })
  .composite([{ input: face }])
  .png({ compressionLevel: 9 })
  .toFile('public/bruto-icon.png');

// --- compartilhamento -----------------------------------------------------------------
const W = 1200, H = 630, SPLIT = 600;
const figure = await sharp(MASCOTE).resize({ width: 590 }).png().toBuffer();
const fm = await sharp(figure).metadata();
const maxW = W - SPLIT - 96;
const probe = text('BRUTO', { size: 100, x: 0, y: 0, fill: C.cream }).width;
const big = Math.floor((100 * maxW) / probe);
const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">` +
  `<defs><pattern id="h" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="3.6" fill="${C.deep}"/></pattern></defs>` +
  `<rect width="${SPLIT}" height="${H}" fill="${C.cream}"/>` +
  `<rect x="${SPLIT}" width="${W - SPLIT}" height="${H}" fill="${C.blue}"/><rect x="${SPLIT}" width="${W - SPLIT}" height="${H}" fill="url(#h)"/>` +
  `<rect x="${SPLIT}" width="8" height="${H}" fill="${C.navy}"/>` +
  shadowed('CLUBE DO', { size: 58, x: SPLIT + 52, y: 270, fill: C.cream }, 7) +
  shadowed('BRUTO', { size: big, x: SPLIT + 48, y: 270 + big * 0.86, fill: C.cream }, 10) +
  `</svg>`;
await sharp(Buffer.from(svg))
  .composite([{ input: figure, left: 4, top: H - fm.height }])
  .png({ compressionLevel: 9 })
  .toFile('public/bruto-og.png');

console.log('Clube do Bruto: public/bruto-icon.png e public/bruto-og.png');
