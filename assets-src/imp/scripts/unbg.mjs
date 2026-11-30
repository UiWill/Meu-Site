// Tira o fundo liso de uma folha de personagens: preenche a partir das bordas
// (tudo que é da cor do fundo e está ligado à borda vira transparente) e suaviza
// o contorno, devolvendo a cor do traço sem o "halo" bege.
// Uso: node unbg.mjs <entrada> <saida.png>
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');

const [, , input, output] = process.argv;
const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

// cor do fundo: média dos cantos
const corner = (x, y) => { const i = (y * W + x) * 3; return [data[i], data[i + 1], data[i + 2]]; };
const cs = [corner(2, 2), corner(W - 3, 2), corner(2, H - 3), corner(W - 3, H - 3)];
const bg = [0, 1, 2].map((k) => cs.reduce((s, c) => s + c[k], 0) / cs.length);
const dist = (i) => Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2]);

const LOW = 22;  // até aqui é fundo
const HIGH = 95; // a partir daqui é personagem
const alpha = new Uint8Array(W * H).fill(255);
const seen = new Uint8Array(W * H);
const stack = [];
const push = (p) => { if (!seen[p]) { seen[p] = 1; stack.push(p); } };
for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }

while (stack.length) {
  const p = stack.pop();
  const d = dist(p * 3);
  if (d >= HIGH) continue; // borda do personagem: para aqui
  // fundo puro ou faixa de transição
  alpha[p] = d <= LOW ? 0 : Math.round(((d - LOW) / (HIGH - LOW)) * 255);
  if (d > LOW + 25) continue; // não atravessa a transição
  const x = p % W, y = (p / W) | 0;
  if (x > 0) push(p - 1);
  if (x < W - 1) push(p + 1);
  if (y > 0) push(p - W);
  if (y < H - 1) push(p + W);
}

// 2ª passada: "buracos" de fundo presos dentro do desenho (entre braço e corpo etc.).
// Só pega regiões com a cor EXATA do fundo e de bom tamanho — olhos, luvas e papel
// têm tom diferente e ficam intactos.
const EXACT = 5, GROW = 12, MIN_AREA = 150;
for (let s = 0; s < W * H; s++) {
  if (seen[s] || dist(s * 3) > EXACT) continue;
  const region = [], edge = [];
  const st = [s];
  seen[s] = 2;
  while (st.length) {
    const p = st.pop();
    const d = dist(p * 3);
    if (d > GROW) { edge.push(p); continue; }
    region.push(p);
    const x = p % W, y = (p / W) | 0;
    for (const q of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1]) {
      if (q >= 0 && !seen[q]) { seen[q] = 2; st.push(q); }
    }
  }
  if (region.length < MIN_AREA) continue;
  for (const p of region) alpha[p] = 0;
  for (const p of edge) {
    const d = dist(p * 3);
    if (d < HIGH) alpha[p] = Math.round(((d - GROW) / (HIGH - GROW)) * 255);
  }
}

const out = Buffer.alloc(W * H * 4);
for (let p = 0; p < W * H; p++) {
  const a = alpha[p] / 255;
  const i = p * 3, o = p * 4;
  for (let k = 0; k < 3; k++) {
    // descontamina: tira a parte do bege que vazou no pixel semitransparente
    const c = a > 0.02 ? (data[i + k] - (1 - a) * bg[k]) / a : 0;
    out[o + k] = Math.max(0, Math.min(255, Math.round(c)));
  }
  out[o + 3] = alpha[p];
}
await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png({ compressionLevel: 9 }).toFile(output);
console.log('fundo', bg.map(Math.round), '→', output);
