/**
 * WM NOIR — gerador da identidade tipográfica.
 *
 * Converte o texto do logotipo em contornos vetoriais (paths) usando as próprias
 * fontes do projeto (Bodoni Moda e Inter, licença SIL OFL), para que os arquivos
 * de marca não dependam de fontes instaladas no computador de quem os abre.
 *
 * Gera em public/:
 *   favicon.svg, favicon-32.png, apple-touch-icon.png, og.png
 *   brand/*.svg e brand/*.png (versões oficiais do logotipo)
 *
 * Uso: npm run brand
 */
import * as fontkit from 'fontkit';
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';

const C = {
  black: '#000000',
  wine: '#711D2B',
  ivory: '#DED5C5',
  tobacco: '#504038',
  ash: '#929292',
  soft: '#141414',
};

const FONT_DIR = 'node_modules/@fontsource-variable';
const bodoni = fontkit
  .openSync(`${FONT_DIR}/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2`)
  .getVariation({ opsz: 96, wght: 400 });
// Tamanho óptico menor = hastes finas mais robustas (para o "WM" pequeno e o favicon).
const bodoniSmall = fontkit
  .openSync(`${FONT_DIR}/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2`)
  .getVariation({ opsz: 28, wght: 500 });
const bodoniIcon = fontkit
  .openSync(`${FONT_DIR}/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2`)
  .getVariation({ opsz: 11, wght: 600 });
const bodoniItalic = fontkit
  .openSync(`${FONT_DIR}/bodoni-moda/files/bodoni-moda-latin-opsz-italic.woff2`)
  .getVariation({ opsz: 96, wght: 400 });
const inter = fontkit
  .openSync(`${FONT_DIR}/inter/files/inter-latin-wght-normal.woff2`)
  .getVariation({ wght: 400 });

/** Mede e desenha um texto como paths. letterSpacing em em. anchor: start | middle | end */
function text(font, str, { size, x = 0, y = 0, letterSpacing = 0, anchor = 'start', fill }) {
  const run = font.layout(str);
  const scale = size / font.unitsPerEm;
  const ls = letterSpacing * size;
  const advances = run.positions.map((p) => p.xAdvance * scale);
  const width = advances.reduce((a, b) => a + b, 0) + ls * Math.max(0, str.length - 1);
  let cx = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  const parts = [];
  run.glyphs.forEach((g, i) => {
    const d = g.path.toSVG();
    if (d) {
      const px = (cx + run.positions[i].xOffset * scale).toFixed(2);
      parts.push(
        `<path transform="translate(${px} ${y}) scale(${scale.toFixed(5)} ${(-scale).toFixed(5)})" d="${d}"/>`,
      );
    }
    cx += advances[i] + ls;
  });
  return { svg: `<g fill="${fill}">${parts.join('')}</g>`, width };
}

const svgDoc = (w, h, bg, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}">` +
  `<title>${title}</title>` +
  (bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : '') +
  body +
  `</svg>`;

/** Logotipo empilhado: WM / NOIR / linha vinho / THE ART OF IRREVERENCE. */
function stacked({ fg, bg, rule = C.wine, tagline = fg }) {
  const W = 1200;
  const H = 760;
  const wm = text(bodoniSmall, 'WM', { size: 92, x: W / 2, y: 190, letterSpacing: 0.42, anchor: 'middle', fill: fg });
  const noir = text(bodoni, 'NOIR', { size: 330, x: W / 2, y: 470, letterSpacing: 0.01, anchor: 'middle', fill: fg });
  const tag = text(inter, 'THE ART OF IRREVERENCE', {
    size: 34, x: W / 2, y: 650, letterSpacing: 0.42, anchor: 'middle', fill: tagline,
  });
  const line = `<rect x="${W / 2 - 75}" y="540" width="150" height="5" fill="${rule}"/>`;
  return svgDoc(W, H, bg, wm.svg + noir.svg + line + tag.svg, 'WM NOIR — The Art of Irreverence');
}

/** Versão horizontal: WM | NOIR. */
function horizontal({ fg, bg, rule = C.wine }) {
  const H = 240;
  const wm = text(bodoniSmall, 'WM', { size: 64, x: 60, y: 152, letterSpacing: 0.3, fill: fg });
  const sepX = 60 + wm.width + 44;
  const noir = text(bodoni, 'NOIR', { size: 150, x: sepX + 44, y: 172, letterSpacing: 0.01, fill: fg });
  const W = Math.ceil(sepX + 44 + noir.width + 60);
  const line = `<rect x="${sepX}" y="58" width="3" height="124" fill="${rule}"/>`;
  return svgDoc(W, H, bg, wm.svg + line + noir.svg, 'WM NOIR');
}

/** Monograma WM: as duas letras sobrepostas com uma linha vinho. */
function monogram({ fg, bg, size = 512, radius = 0, font = bodoni }) {
  const w = text(font, 'W', { size: 300, x: 0, y: 0, fill: fg });
  const m = text(font, 'M', { size: 300, x: 0, y: 0, fill: fg });
  const overlap = 62;
  const total = w.width + m.width - overlap;
  const x0 = (size - total) / 2;
  const base = size / 2 + 100;
  const W = text(font, 'W', { size: 300, x: x0, y: base, fill: fg });
  const M = text(font, 'M', { size: 300, x: x0 + w.width - overlap, y: base, fill: fg });
  const bgRect = bg ? `<rect width="${size}" height="${size}" rx="${radius}" fill="${bg}"/>` : '';
  const line = `<rect x="${size / 2 - 70}" y="${base + 44}" width="140" height="10" fill="${C.wine}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="WM"><title>WM</title>${bgRect}${W.svg}${M.svg}${line}</svg>`;
}

/** Imagem de compartilhamento (Open Graph) 1200x630. */
function ogImage() {
  const W = 1200;
  const H = 630;
  const kicker = text(inter, 'THE INDEPENDENT WORLD OF', {
    size: 22, x: W / 2, y: 150, letterSpacing: 0.32, anchor: 'middle', fill: C.ash,
  });
  const will = text(bodoni, 'WILLIAM', { size: 168, x: W / 2, y: 320, anchor: 'middle', fill: C.ivory });
  const mart = text(bodoni, 'MARTINS.', { size: 168, x: 0, y: 0, fill: C.ivory });
  const martIt = text(bodoniItalic, 'MARTINS.', { size: 172, x: W / 2 - mart.width / 2, y: 470, fill: C.ivory });
  const tag = text(inter, 'WM NOIR  —  THE ART OF IRREVERENCE', {
    size: 20, x: W / 2, y: 570, letterSpacing: 0.3, anchor: 'middle', fill: C.ivory,
  });
  const line = `<rect x="${W / 2 - 50}" y="512" width="100" height="3" fill="${C.wine}"/>`;
  const frame = `<rect x="24" y="24" width="${W - 48}" height="${H - 48}" fill="none" stroke="${C.ivory}" stroke-opacity=".18"/>`;
  return svgDoc(W, H, C.black, frame + kicker.svg + will.svg + martIt.svg + line + tag.svg, 'William Martins — WM NOIR');
}

async function png(svg, out, width) {
  await sharp(Buffer.from(svg)).resize({ width }).png({ compressionLevel: 9 }).toFile(out);
}

mkdirSync('public/brand', { recursive: true });

const files = {
  'brand/wm-noir-ivory-on-black.svg': stacked({ fg: C.ivory, bg: C.black }),
  'brand/wm-noir-black-on-ivory.svg': stacked({ fg: C.black, bg: C.ivory }),
  'brand/wm-noir-wine-on-ivory.svg': stacked({ fg: C.wine, bg: C.ivory, rule: C.black }),
  'brand/wm-noir-ivory-on-wine.svg': stacked({ fg: C.ivory, bg: C.wine, rule: C.black }),
  'brand/wm-noir-ivory-transparent.svg': stacked({ fg: C.ivory, bg: null }),
  'brand/wm-noir-horizontal-ivory-on-black.svg': horizontal({ fg: C.ivory, bg: C.black }),
  'brand/wm-noir-horizontal-black-on-ivory.svg': horizontal({ fg: C.black, bg: C.ivory }),
  'brand/wm-monogram-ivory-on-black.svg': monogram({ fg: C.ivory, bg: C.black }),
  'brand/wm-monogram-black-on-ivory.svg': monogram({ fg: C.black, bg: C.ivory }),
  'favicon.svg': monogram({ fg: C.ivory, bg: C.black, radius: 96, font: bodoniIcon }),
};

for (const [name, svg] of Object.entries(files)) writeFileSync(`public/${name}`, svg);

await png(files['brand/wm-noir-ivory-on-black.svg'], 'public/brand/wm-noir-ivory-on-black.png', 2400);
await png(files['brand/wm-noir-black-on-ivory.svg'], 'public/brand/wm-noir-black-on-ivory.png', 2400);
await png(files['brand/wm-monogram-ivory-on-black.svg'], 'public/brand/wm-monogram-ivory-on-black.png', 1024);
await png(monogram({ fg: C.ivory, bg: C.black, font: bodoniIcon }), 'public/apple-touch-icon.png', 180);
await png(files['favicon.svg'], 'public/favicon-32.png', 32);
await png(ogImage(), 'public/og.png', 1200);

console.log(`Identidade gerada: ${Object.keys(files).length} SVGs + PNGs (og, apple-touch-icon, favicon-32).`);
