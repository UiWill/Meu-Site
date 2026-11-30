// Contorno de "adesivo" em volta da silhueta (para o gato preto não sumir no fundo preto).
// Dilatação real por distância (chamfer 3-4), com borda suavizada — engrossa por igual,
// inclusive em partes finas como a cauda e as pernas.
// Uso: node outline.mjs <entrada.png> <saida.png> <cor-hex> <raio-px> [escala]
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');

const [, , input, output, hex = '#ded5c5', rArg = '6', scaleArg = '1'] = process.argv;
const R = Number(rArg);
const scale = Number(scaleArg);

let base = sharp(input).ensureAlpha();
if (scale !== 1) {
  const m = await sharp(input).metadata();
  base = base.resize(Math.round(m.width * scale), null, { kernel: 'lanczos3' }).sharpen({ sigma: 0.6 });
}
const pad = Math.ceil(R + 4);
const { data, info } = await base
  .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .raw()
  .toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

// distância (em px * 3) até o pixel "sólido" mais próximo
const INF = 1e9;
const d = new Float64Array(W * H);
for (let p = 0; p < W * H; p++) d[p] = data[p * 4 + 3] > 110 ? 0 : INF;
for (let y = 0; y < H; y++)
  for (let x = 0; x < W; x++) {
    const p = y * W + x;
    if (x > 0) d[p] = Math.min(d[p], d[p - 1] + 3);
    if (y > 0) {
      d[p] = Math.min(d[p], d[p - W] + 3);
      if (x > 0) d[p] = Math.min(d[p], d[p - W - 1] + 4);
      if (x < W - 1) d[p] = Math.min(d[p], d[p - W + 1] + 4);
    }
  }
for (let y = H - 1; y >= 0; y--)
  for (let x = W - 1; x >= 0; x--) {
    const p = y * W + x;
    if (x < W - 1) d[p] = Math.min(d[p], d[p + 1] + 3);
    if (y < H - 1) {
      d[p] = Math.min(d[p], d[p + W] + 3);
      if (x < W - 1) d[p] = Math.min(d[p], d[p + W + 1] + 4);
      if (x > 0) d[p] = Math.min(d[p], d[p + W - 1] + 4);
    }
  }

const [cr, cg, cb] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const ring = [cr, cg, cb];
const out = Buffer.alloc(W * H * 4);
for (let p = 0; p < W * H; p++) {
  const ringA = Math.max(0, Math.min(1, R + 0.5 - d[p] / 3)); // contorno com borda suave
  const fa = data[p * 4 + 3] / 255;
  const a = fa + ringA * (1 - fa); // personagem por cima do contorno
  out[p * 4 + 3] = Math.round(a * 255);
  if (a > 0) {
    for (let k = 0; k < 3; k++) {
      out[p * 4 + k] = Math.round((data[p * 4 + k] * fa + ring[k] * ringA * (1 - fa)) / a);
    }
  }
}
const merged = await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer();
await sharp(merged).trim({ threshold: 1 }).png({ compressionLevel: 9 }).toFile(output);
console.log(output);
