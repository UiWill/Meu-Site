// Recorta as poses de uma folha 3x2 com fundo transparente.
// Uso: node slice.mjs <folha.png> <pastaSaida> nome1,nome2,...,nome6
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [, , file, outDir, namesArg] = process.argv;
const names = namesArg.split(',');
mkdirSync(outDir, { recursive: true });

const img = sharp(file).ensureAlpha();
const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;
const A = (x, y) => data[(y * W + x) * C + 3];
const TH = Number(process.env.TH ?? 40); // alfa mínimo para contar como "tinta"

// Faixas vazias horizontais → linhas da grade
function runs(proj, minGap, minLen) {
  const out = [];
  let start = -1, gap = 0;
  for (let i = 0; i < proj.length; i++) {
    if (proj[i] > 0) {
      if (start < 0) start = i;
      gap = 0;
    } else if (start >= 0) {
      gap++;
      if (gap >= minGap) {
        out.push([start, i - gap]);
        start = -1;
        gap = 0;
      }
    }
  }
  if (start >= 0) out.push([start, proj.length - 1 - gap]);
  return out.filter(([a, b]) => b - a >= minLen);
}

const rowProj = new Array(H).fill(0);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (A(x, y) > TH) rowProj[y]++;
const rows = runs(rowProj, Number(process.env.ROWGAP ?? 25), 80);
console.log('linhas', rows);

let k = 0;
for (const [y0, y1] of rows) {
  const colProj = new Array(W).fill(0);
  for (let y = y0; y <= y1; y++) for (let x = 0; x < W; x++) if (A(x, y) > TH) colProj[x]++;
  const cols = runs(colProj, 40, 80);
  console.log('  colunas', cols);
  for (const [x0, x1] of cols) {
    // aperta o recorte verticalmente dentro da coluna
    let top = y1, bot = y0;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (A(x, y) > TH) { if (y < top) top = y; if (y > bot) bot = y; }
    const pad = 6;
    const left = Math.max(0, x0 - pad), t = Math.max(0, top - pad);
    const w = Math.min(W, x1 + pad + 1) - left, h = Math.min(H, bot + pad + 1) - t;
    const name = names[k++] ?? `pose-${k}`;
    await sharp(file).extract({ left, top: t, width: w, height: h }).png({ compressionLevel: 9 }).toFile(join(outDir, `${name}.png`));
    console.log(`  ${name}: ${w}x${h} @ ${left},${t}`);
  }
}
