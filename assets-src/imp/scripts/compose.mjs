// Fotos com o Imp: coloca uma pose do gato dentro de uma foto do William, sem
// mexer na pessoa — só acrescenta o personagem, a sombra dele no chão, uma luz de
// contorno na cor da luz da cena, um leve tom da foto e granulado.
// As fotos originais não são alteradas: o resultado vai para src/assets/photos/imp/.
//
// Uso (na raiz do site): node assets-src/imp/scripts/compose.mjs [nome]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const sharp = createRequire(import.meta.url)('sharp');

const POSES = 'assets-src/imp/limpas/';
const PHOTOS = 'src/assets/photos/';
const OUT = 'src/assets/photos/imp/';

/**
 * x, y: ponto dos pés (fração da largura/altura da foto); h: altura do gato (fração da altura).
 * air: no ar (sem sombra; x,y passam a ser o centro). flip: espelha a pose.
 * tint/tintAmt: puxa as cores para a luz da cena. light: multiplica o brilho.
 * rim/rimAmt: luz de contorno. shadow: opacidade da sombra no chão.
 * off: cena guardada, não gerada (o William pediu o gato só onde há espaço e combina).
 *      Para gerar mesmo assim: node assets-src/imp/scripts/compose.mjs <nome>
 */
const scenes = [
  { name: 'moto-night-camera', photo: 'moto-night', pose: 'camera', x: 0.74, y: 0.84, h: 0.23, tint: '#9fb0c8', tintAmt: 0.12, light: 0.95, rim: '#dfe6f0', rimAmt: 0.55, shadow: 0.7 },
  { off: true, name: 'pool-night-point', photo: 'pool-night', pose: 'point', x: 0.3, y: 0.775, h: 0.2, tint: '#ffd9a8', tintAmt: 0.14, light: 1, rim: '#ffd59a', rimAmt: 0.5, shadow: 0.55 },
  { off: true, name: 'stone-wall-wave', photo: 'stone-wall', pose: 'wave', x: 0.885, y: 0.87, h: 0.22, tint: '#c9ced4', tintAmt: 0.1, light: 1, rim: '#ffffff', rimAmt: 0.18, shadow: 0.45 },
  { name: 'red-spotlight-popcorn', photo: 'red-spotlight', pose: 'popcorn', x: 0.77, y: 0.955, h: 0.24, tint: '#ff6a5a', tintAmt: 0.18, light: 0.92, rim: '#ff6b55', rimAmt: 0.55, shadow: 0.6 },
  { off: true, name: 'aquarium-startled', photo: 'aquarium', pose: 'startled', x: 0.2, y: 0.5, h: 0.27, air: true, tint: '#3b6dff', tintAmt: 0.32, light: 1, rim: '#9cc2ff', rimAmt: 0.6, shadow: 0 },
  { name: 'moto-storm-hero', photo: 'moto-storm', pose: 'hero', x: 0.23, y: 0.955, h: 0.27, tint: '#aeb4b8', tintAmt: 0.16, light: 0.88, rim: '#d9dde0', rimAmt: 0.35, shadow: 0.55 },
];

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

async function compose(sc) {
  const photoPath = `${PHOTOS}${sc.photo}.webp`;
  const pm = await sharp(photoPath).metadata();
  const W = pm.width, H = pm.height;
  const ch = Math.round(H * sc.h);

  let pose = sharp(`${POSES}${sc.pose}.png`).resize({ height: ch, kernel: 'lanczos3' });
  if (sc.flip) pose = pose.flop();
  const { data, info } = await pose.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const cw = info.width;

  // tom da cena + brilho + granulado
  const [tr, tg, tb] = hex(sc.tint);
  const t = sc.tintAmt;
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) - 0.5;
  for (let p = 0; p < cw * ch; p++) {
    const i = p * 4;
    if (!data[i + 3]) continue;
    const g = rnd() * 10;
    data[i] = Math.max(0, Math.min(255, (data[i] * (1 - t) + ((data[i] * tr) / 255) * t) * sc.light + g));
    data[i + 1] = Math.max(0, Math.min(255, (data[i + 1] * (1 - t) + ((data[i + 1] * tg) / 255) * t) * sc.light + g));
    data[i + 2] = Math.max(0, Math.min(255, (data[i + 2] * (1 - t) + ((data[i + 2] * tb) / 255) * t) * sc.light + g));
  }
  const figure = await sharp(data, { raw: { width: cw, height: ch, channels: 4 } }).png().toBuffer();

  // luz de contorno: alfa desfocado (por fora da silhueta), na cor da luz da cena
  const pad = 12;
  const padded = await sharp(figure).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const blurA = await sharp(padded).extractChannel('alpha').blur(2.2).raw().toBuffer();
  const baseA = await sharp(padded).extractChannel('alpha').raw().toBuffer();
  const [rr, rg, rb] = hex(sc.rim);
  const PW = cw + pad * 2, PH = ch + pad * 2;
  const rim = Buffer.alloc(PW * PH * 4);
  for (let p = 0; p < PW * PH; p++) {
    const ring = Math.max(0, Math.min(255, blurA[p] * 2.4 - baseA[p] * 1.2));
    rim[p * 4] = rr;
    rim[p * 4 + 1] = rg;
    rim[p * 4 + 2] = rb;
    rim[p * 4 + 3] = Math.round(ring * sc.rimAmt);
  }
  const rimPng = await sharp(rim, { raw: { width: PW, height: PH, channels: 4 } }).png().toBuffer();

  const left = Math.round(sc.x * W - cw / 2);
  const top = sc.air ? Math.round(sc.y * H - ch / 2) : Math.round(sc.y * H - ch);
  const layers = [];

  if (sc.shadow > 0) {
    const sw = cw * 0.62, sh = ch * 0.07;
    const cx = sc.x * W, cy = sc.y * H - sh * 0.15;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${(sh * 0.45).toFixed(1)}"/></filter></defs><ellipse cx="${cx}" cy="${cy}" rx="${sw / 2}" ry="${sh / 2}" fill="#000" fill-opacity="${sc.shadow}" filter="url(#b)"/></svg>`;
    layers.push({ input: Buffer.from(svg), left: 0, top: 0 });
  }
  layers.push({ input: rimPng, left: left - pad, top: top - pad });
  layers.push({ input: figure, left, top });

  mkdirSync(OUT, { recursive: true });
  await sharp(photoPath).composite(layers).webp({ quality: 88 }).toFile(`${OUT}${sc.name}.webp`);
  console.log(`${OUT}${sc.name}.webp  (${W}x${H})`);
}

const only = process.argv[2];
for (const sc of scenes) if (only ? sc.name === only : !sc.off) await compose(sc);
