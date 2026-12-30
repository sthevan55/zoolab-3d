// Esculpe os animais com campos de distância e grava as malhas em src/animais.js
import { writeFileSync } from 'node:fs';
const { sqrt, max, min, abs, exp, hypot, cos, sin } = Math;

// primitivas: cada uma devolve a distância até a superfície
const ell = (c, r, rot = [0, 0, 0]) => {
  const [cx, sx, cy, sy, cz, sz] = [cos(rot[0]), sin(rot[0]), cos(rot[1]), sin(rot[1]), cos(rot[2]), sin(rot[2])];
  return (x, y, z) => {
    x -= c[0]; y -= c[1]; z -= c[2];
    let t = x * cz + y * sz; y = -x * sz + y * cz; x = t;
    t = x * cy - z * sy; z = x * sy + z * cy; x = t;
    t = y * cx + z * sx; z = -y * sx + z * cx; y = t;
    const k0 = hypot(x / r[0], y / r[1], z / r[2]);
    const k1 = hypot(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2);
    return k1 < 1e-9 ? -min(...r) : (k0 * (k0 - 1)) / k1;
  };
};
const cap = (a, b, r1, r2 = r1) => {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], dd = d[0] ** 2 + d[1] ** 2 + d[2] ** 2;
  return (x, y, z) => {
    x -= a[0]; y -= a[1]; z -= a[2];
    const h = max(0, min(1, (x * d[0] + y * d[1] + z * d[2]) / dd));
    return hypot(x - d[0] * h, y - d[1] * h, z - d[2] * h) - (r1 + (r2 - r1) * h);
  };
};
const espelha = (f) => [f(1), f(-1)];

function malha(prims, { h = 0.026, k = 0.07, box, pivo = [0, 0, 0] }) {
  const dist = (x, y, z) => {
    let d = 1e9;
    for (const p of prims) {
      const e = p.f(x, y, z), kk = p.k ?? k;
      const m = max(kk - abs(d - e), 0) / kk;
      d = min(d, e) - m * m * kk * 0.25;
    }
    return d;
  };
  const cor = (x, y, z) => {
    let s = 0, c = [0, 0, 0];
    for (const p of prims) {
      const w = exp(-(p.nitidez ?? 26) * max(p.f(x, y, z), -0.02)) * (p.peso ?? 1);
      s += w; for (let i = 0; i < 3; i++) c[i] += w * p.c[i];
    }
    return c.map((v) => v / s);
  };
  const [lo, hi] = box, n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / h) + 1);
  const id = (i, j, l) => i + n[0] * (j + n[1] * l);
  const g = new Float32Array(n[0] * n[1] * n[2]);
  for (let l = 0; l < n[2]; l++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++)
    g[id(i, j, l)] = dist(lo[0] + i * h, lo[1] + j * h, lo[2] + l * h);
  const pos = [], nor = [], col = [], idx = [], mapa = new Int32Array(g.length).fill(-1);
  const grad = (p) => {
    const e = 0.004, v = [
      dist(p[0] + e, p[1], p[2]) - dist(p[0] - e, p[1], p[2]),
      dist(p[0], p[1] + e, p[2]) - dist(p[0], p[1] - e, p[2]),
      dist(p[0], p[1], p[2] + e) - dist(p[0], p[1], p[2] - e)];
    const m = hypot(...v) || 1; return v.map((a) => a / m);
  };
  for (let l = 0; l < n[2] - 1; l++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let s = [0, 0, 0], q = 0;
    for (let a = 0; a < 8; a++) for (let b = 0; b < 3; b++) {
      if (a & (1 << b)) continue;
      const c = a | (1 << b);
      const va = g[id(i + (a & 1), j + ((a >> 1) & 1), l + (a >> 2))], vc = g[id(i + (c & 1), j + ((c >> 1) & 1), l + (c >> 2))];
      if (va < 0 === vc < 0) continue;
      const t = va / (va - vc), P = [a & 1, (a >> 1) & 1, a >> 2]; P[b] += t;
      for (let m = 0; m < 3; m++) s[m] += P[m]; q++;
    }
    if (!q) continue;
    let p = [lo[0] + (i + s[0] / q) * h, lo[1] + (j + s[1] / q) * h, lo[2] + (l + s[2] / q) * h];
    for (let r = 0; r < 2; r++) { const G = grad(p), d = dist(...p); p = p.map((v, m) => v - G[m] * d * 0.8); }
    mapa[id(i, j, l)] = pos.length / 3;
    pos.push(p[0] - pivo[0], p[1] - pivo[1], p[2] - pivo[2]); nor.push(...grad(p)); col.push(...cor(...p));
  }
  for (let l = 1; l < n[2] - 1; l++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const a = g[id(i, j, l)] < 0;
    [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, b) => {
      const c = g[id(i + e[0], j + e[1], l + e[2])] < 0;
      if (a === c) return;
      const u = [0, 0, 0], v = [0, 0, 0]; u[(b + 1) % 3] = 1; v[(b + 2) % 3] = 1;
      const q = [mapa[id(i - u[0] - v[0], j - u[1] - v[1], l - u[2] - v[2])], mapa[id(i - v[0], j - v[1], l - v[2])],
        mapa[id(i, j, l)], mapa[id(i - u[0], j - u[1], l - u[2])]];
      if (q.includes(-1)) return;
      if (a) idx.push(q[0], q[1], q[2], q[0], q[2], q[3]); else idx.push(q[0], q[2], q[1], q[0], q[3], q[2]);
    });
  }
  const esc = max(...pos.map(abs)) || 1;
  const b64 = (t) => Buffer.from(t.buffer).toString('base64');
  if (pos.length / 3 > 65535) throw new Error('malha grande demais');
  return {
    v: pos.length / 3, esc,
    p: b64(Int16Array.from(pos, (v) => Math.round((v / esc) * 32767))),
    n: b64(Int8Array.from(nor, (v) => Math.round(v * 127))),
    c: b64(Uint8Array.from(col, (v) => Math.round(max(0, min(1, v)) * 255))),
    i: b64(Uint16Array.from(idx)),
  };
}

const rgb = (h) => [16, 8, 0].map((s) => ((h >> s) & 255) / 255);
const CARAMELO = rgb(0xd08a45), CREME = rgb(0xf6e3c4), ORELHA = rgb(0x9c5a28);
const PRETO = rgb(0x39434c), BRANCO = rgb(0xfaf6f0), ROSA = rgb(0xe9a3a0);

// ---- cão sentado
const caoCorpo = [
  { f: cap([0, 1.24, 0.1], [0, 0.46, -0.28], 0.29, 0.4), c: CARAMELO, k: 0.12 },
  { f: ell([0, 0.98, 0.2], [0.3, 0.42, 0.26], [0.12, 0, 0]), c: CARAMELO, k: 0.14 },
  { f: ell([0, 1.0, 0.335], [0.17, 0.34, 0.16], [0.1, 0, 0]), c: CREME, k: 0.08, nitidez: 40, peso: 2.4 },
  { f: cap([0, 1.24, 0.12], [0, 1.62, 0.23], 0.25, 0.2), c: CARAMELO, k: 0.14 },
  ...espelha((s) => ({ f: ell([s * 0.3, 0.37, -0.16], [0.2, 0.34, 0.38], [-0.35, 0, 0]), c: CARAMELO, k: 0.1 })),
  ...espelha((s) => ({ f: cap([s * 0.36, 0.1, -0.02], [s * 0.41, 0.1, 0.3], 0.1, 0.095), c: CARAMELO })),
  ...espelha((s) => ({ f: ell([s * 0.415, 0.095, 0.38], [0.115, 0.095, 0.14]), c: CREME, k: 0.05, peso: 1.6 })),
  ...espelha((s) => ({ f: cap([s * 0.2, 0.92, 0.2], [s * 0.185, 0.14, 0.4], 0.14, 0.092), c: CARAMELO, k: 0.09 })),
  ...espelha((s) => ({ f: ell([s * 0.185, 0.095, 0.47], [0.12, 0.095, 0.15]), c: CREME, k: 0.06, peso: 1.8 })),
];
const caoPivo = [0, 1.6, 0.2];
const caoCabeca = [
  { f: cap([0, 1.56, 0.2], [0, 1.72, 0.24], 0.19, 0.2), c: CARAMELO },
  { f: ell([0, 1.89, 0.27], [0.335, 0.3, 0.315]), c: CARAMELO, k: 0.12 },
  { f: ell([0, 1.77, 0.38], [0.27, 0.19, 0.23]), c: CARAMELO, k: 0.1 },
  { f: cap([0, 1.775, 0.5], [0, 1.755, 0.74], 0.165, 0.128), c: CREME, k: 0.1, nitidez: 34, peso: 1.8 },
  { f: ell([0, 1.67, 0.62], [0.1, 0.06, 0.16]), c: CREME, k: 0.05 },
  { f: ell([0, 2.03, 0.49], [0.04, 0.15, 0.085], [-0.5, 0, 0]), c: CREME, k: 0.08, nitidez: 60, peso: 1.6 },
  ...espelha((s) => ({ f: ell([s * 0.385, 1.86, 0.2], [0.06, 0.27, 0.155], [0.1, 0, s * 0.24]), c: ORELHA, k: 0.05, nitidez: 50, peso: 1.4 })),
  ...espelha((s) => ({ f: ell([s * 0.29, 2.06, 0.19], [0.1, 0.06, 0.12], [0, 0, s * -0.5]), c: ORELHA, k: 0.06, nitidez: 50 })),
];
const caudaPivo = [0, 0.26, -0.58];
const caoCauda = [[0, 0.26, -0.55], [0, 0.32, -0.76], [0, 0.5, -0.94], [0, 0.74, -1.0], [0, 0.94, -0.93]]
  .flatMap((p, i, a) => i ? [{ f: cap(a[i - 1], p, 0.105 - i * 0.012, 0.093 - i * 0.012), c: i > 3 ? CREME : CARAMELO, k: 0.05 }] : []);

// ---- gato sentado
const gatoCorpo = [
  { f: cap([0, 0.36, -0.14], [0, 0.9, 0.04], 0.31, 0.18), c: PRETO, k: 0.1 },
  { f: ell([0, 0.72, 0.16], [0.13, 0.26, 0.1], [0.2, 0, 0]), c: BRANCO, k: 0.07, nitidez: 45, peso: 2.4 },
  { f: cap([0, 0.88, 0.04], [0, 1.12, 0.09], 0.17, 0.15), c: PRETO },
  ...espelha((s) => ({ f: ell([s * 0.22, 0.27, -0.06], [0.14, 0.25, 0.28], [-0.3, 0, 0]), c: PRETO, k: 0.08 })),
  ...espelha((s) => ({ f: cap([s * 0.1, 0.62, 0.12], [s * 0.095, 0.09, 0.25], 0.09, 0.062), c: PRETO })),
  ...espelha((s) => ({ f: ell([s * 0.095, 0.062, 0.3], [0.08, 0.062, 0.1]), c: BRANCO, k: 0.04, peso: 2 })),
  ...espelha((s) => ({ f: ell([s * 0.26, 0.06, 0.18], [0.075, 0.06, 0.12]), c: BRANCO, k: 0.04, peso: 1.6 })),
];
const gCauda = [[0.14, 0.09, -0.42], [0.36, 0.08, -0.36], [0.5, 0.07, -0.12], [0.5, 0.07, 0.16], [0.38, 0.07, 0.38], [0.2, 0.07, 0.46]];
gatoCorpo.push(...gCauda.flatMap((p, i, a) => i ? [{ f: cap(a[i - 1], p, 0.072 - i * 0.003, 0.069 - i * 0.003), c: i > 4 ? BRANCO : PRETO, k: 0.04 }] : []));
const gatoPivo = [0, 1.1, 0.08];
const gatoCabeca = [
  { f: cap([0, 1.06, 0.07], [0, 1.18, 0.1], 0.14, 0.15), c: PRETO },
  { f: ell([0, 1.31, 0.14], [0.275, 0.225, 0.225]), c: PRETO, k: 0.08 },
  { f: ell([0, 1.24, 0.2], [0.21, 0.13, 0.17]), c: PRETO, k: 0.08 },
  ...espelha((s) => ({ f: ell([s * 0.05, 1.215, 0.36], [0.07, 0.055, 0.055]), c: BRANCO, k: 0.03, nitidez: 45, peso: 2 })),
  { f: ell([0, 1.165, 0.33], [0.055, 0.04, 0.05]), c: BRANCO, k: 0.03, nitidez: 45, peso: 1.6 },
  ...espelha((s) => ({ f: cap([s * 0.16, 1.44, 0.1], [s * 0.215, 1.62, 0.09], 0.085, 0.018), c: PRETO, k: 0.05 })),
  ...espelha((s) => ({ f: ell([s * 0.178, 1.5, 0.165], [0.035, 0.07, 0.02], [-0.3, 0, s * -0.3]), c: ROSA, k: 0.02, nitidez: 70, peso: 1.6 })),
];

// ---- cavalo em pé, de frente
const ALAZAO = rgb(0xa35a32), CRINA = rgb(0x3b2318), FOCINHO = rgb(0x6e3f2a), CASCO = rgb(0x2f2622);
const patas = (x, z0, z1, alto, r, cor) => espelha((s) => [
  { f: cap([s * x, alto, z0], [s * x, 0.22, z1], r * 1.45, r), c: cor, k: 0.1 },
  { f: ell([s * x, 0.1, z1 + 0.03], [r * 1.3, 0.12, r * 1.45]), c: CASCO, k: 0.03, nitidez: 60, peso: 1.8 }]).flat();
const cavaloCorpo = [
  { f: cap([0, 1.36, 0], [0, 1.34, -1.1], 0.4, 0.42), c: ALAZAO, k: 0.12 },
  { f: ell([0, 1.32, 0.12], [0.37, 0.44, 0.32]), c: ALAZAO, k: 0.12 },
  { f: cap([0, 1.55, 0.12], [0, 2.2, 0.36], 0.31, 0.21), c: ALAZAO, k: 0.16 },
  ...patas(0.21, 0.1, 0.12, 1.1, 0.105, ALAZAO), ...patas(0.24, -1.12, -1.16, 1.15, 0.115, ALAZAO),
  { f: cap([0, 2.5, 0.16], [0, 2.05, 0.0], 0.1, 0.12), c: CRINA, k: 0.05, nitidez: 45, peso: 1.7 },
  { f: cap([0, 2.05, 0.0], [0.05, 1.7, -0.2], 0.12, 0.09), c: CRINA, k: 0.05, nitidez: 45, peso: 1.7 },
  { f: cap([0, 1.5, -1.5], [0.05, 0.75, -1.72], 0.1, 0.13), c: CRINA, k: 0.05, nitidez: 45, peso: 1.6 },
];
const cavaloPivo = [0, 2.2, 0.36];
const cavaloCabeca = [
  { f: cap([0, 2.12, 0.34], [0, 2.4, 0.42], 0.2, 0.2), c: ALAZAO },
  { f: ell([0, 2.5, 0.5], [0.25, 0.25, 0.27]), c: ALAZAO, k: 0.1 },
  { f: cap([0, 2.42, 0.62], [0, 2.02, 0.98], 0.205, 0.15), c: ALAZAO, k: 0.1 },
  { f: ell([0, 1.96, 1.04], [0.185, 0.14, 0.15]), c: FOCINHO, k: 0.06, nitidez: 32, peso: 1.6 },
  { f: cap([0, 2.62, 0.72], [0, 2.17, 1.06], 0.05, 0.045), c: BRANCO, k: 0.05, nitidez: 60, peso: 2.6 },
  ...espelha((s) => ({ f: cap([s * 0.13, 2.68, 0.42], [s * 0.175, 2.98, 0.42], 0.085, 0.022), c: ALAZAO, k: 0.05 })),
  { f: ell([0, 2.75, 0.5], [0.09, 0.09, 0.2], [0.4, 0, 0]), c: CRINA, k: 0.04, nitidez: 55, peso: 1.8 },
  { f: ell([0.03, 2.66, 0.71], [0.07, 0.13, 0.05], [-0.5, 0, 0.2]), c: CRINA, k: 0.03, nitidez: 60, peso: 2 },
];

// ---- boi nelore, com cupim e orelhas caídas
const NELORE = rgb(0xefe8dc), SOMBRA = rgb(0xb9b0a6), FUCA = rgb(0x5a4f50), CHIFRE = rgb(0xd8c39a), PONTA = rgb(0x4a4038);
const boiCorpo = [
  { f: cap([0, 1.2, 0], [0, 1.16, -1.15], 0.48, 0.47), c: NELORE, k: 0.12 },
  { f: ell([0, 1.76, -0.22], [0.2, 0.26, 0.32]), c: SOMBRA, k: 0.14 },
  { f: cap([0, 1.36, 0.12], [0, 1.74, 0.42], 0.37, 0.27), c: NELORE, k: 0.14 },
  { f: ell([0, 1.05, 0.42], [0.1, 0.42, 0.17]), c: NELORE, k: 0.14 },
  ...patas(0.27, 0.1, 0.12, 0.95, 0.125, NELORE), ...patas(0.28, -1.15, -1.18, 0.98, 0.13, NELORE),
  { f: cap([0, 1.4, -1.6], [0, 0.7, -1.72], 0.05, 0.05), c: NELORE, k: 0.05 },
  { f: ell([0, 0.58, -1.72], [0.08, 0.17, 0.08]), c: PONTA, k: 0.04 },
];
const boiPivo = [0, 1.78, 0.42];
const boiCabeca = [
  { f: cap([0, 1.7, 0.38], [0, 1.9, 0.48], 0.26, 0.25), c: NELORE },
  { f: ell([0, 2.0, 0.56], [0.3, 0.27, 0.26]), c: NELORE, k: 0.1 },
  { f: cap([0, 1.92, 0.7], [0, 1.66, 0.98], 0.22, 0.185), c: NELORE, k: 0.1 },
  { f: ell([0, 1.6, 1.05], [0.225, 0.155, 0.14]), c: FUCA, k: 0.06, nitidez: 38, peso: 1.7 },
  { f: ell([0, 2.24, 0.48], [0.21, 0.09, 0.14]), c: NELORE, k: 0.08 },
  ...espelha((s) => ({ f: ell([s * 0.48, 1.84, 0.4], [0.09, 0.28, 0.11], [0, 0, s * 0.95]), c: NELORE, k: 0.05 })),
  ...espelha((s) => ({ f: ell([s * 0.5, 1.825, 0.48], [0.05, 0.2, 0.05], [0, 0, s * 0.95]), c: ROSA, k: 0.02, nitidez: 70, peso: 1.6 })),
  ...espelha((s) => [[[0.18, 2.2, 0.42], [0.4, 2.24, 0.4], 0.1, 0.088, CHIFRE], [[0.4, 2.24, 0.4], [0.54, 2.44, 0.41], 0.088, 0.066, CHIFRE], [[0.54, 2.44, 0.41], [0.53, 2.68, 0.45], 0.066, 0.043, CHIFRE], [[0.53, 2.68, 0.45], [0.46, 2.88, 0.49], 0.043, 0.018, PONTA]].map(([a, b, r1, r2, c]) => ({ f: cap([s * a[0], a[1], a[2]], [s * b[0], b[1], b[2]], r1, r2), c, k: 0.03, nitidez: 50, peso: 1.7 }))).flat(),
];

// ---- cão em pé, usado na vista por dentro
const N = CREME;
const caoPe = [
  { f: cap([-0.72, 1.2, 0], [0.5, 1.18, 0], 0.29, 0.38), c: N, k: 0.12 },
  { f: ell([0.45, 1.08, 0], [0.34, 0.38, 0.29]), c: N, k: 0.12 },
  ...espelha((s) => ({ f: ell([-0.78, 1.02, s * 0.17], [0.26, 0.36, 0.15], [0, 0, 0.15]), c: N, k: 0.1 })),
  ...espelha((s) => ({ f: cap([-0.78, 0.8, s * 0.19], [-0.98, 0.47, s * 0.19], 0.14, 0.085), c: N, k: 0.08 })),
  ...espelha((s) => ({ f: cap([-0.98, 0.47, s * 0.19], [-0.9, 0.1, s * 0.19], 0.082, 0.075), c: N, k: 0.05 })),
  ...espelha((s) => ({ f: ell([-0.84, 0.075, s * 0.19], [0.15, 0.075, 0.1]), c: N, k: 0.05 })),
  ...espelha((s) => ({ f: cap([0.52, 0.95, s * 0.19], [0.5, 0.5, s * 0.18], 0.15, 0.092), c: N, k: 0.08 })),
  ...espelha((s) => ({ f: cap([0.5, 0.5, s * 0.18], [0.52, 0.1, s * 0.18], 0.09, 0.076), c: N, k: 0.05 })),
  ...espelha((s) => ({ f: ell([0.58, 0.075, s * 0.18], [0.15, 0.075, 0.1]), c: N, k: 0.05 })),
  { f: cap([0.62, 1.34, 0], [0.98, 1.78, 0], 0.27, 0.2), c: N, k: 0.14 },
  { f: ell([1.08, 1.96, 0], [0.3, 0.27, 0.28]), c: N, k: 0.1 },
  { f: cap([1.22, 1.87, 0], [1.52, 1.83, 0], 0.155, 0.12), c: N, k: 0.09 },
  { f: ell([1.63, 1.89, 0], [0.05, 0.045, 0.06]), c: N, k: 0.02 },
  ...espelha((s) => ({ f: ell([1.0, 1.92, s * 0.32], [0.14, 0.25, 0.05], [s * -0.2, 0, 0.1]), c: N, k: 0.05 })),
  { f: cap([-0.96, 1.32, 0], [-1.22, 1.46, 0], 0.1, 0.085), c: N, k: 0.08 },
  { f: cap([-1.22, 1.46, 0], [-1.38, 1.74, 0], 0.085, 0.07), c: N, k: 0.04 },
  { f: cap([-1.38, 1.74, 0], [-1.32, 1.98, 0], 0.07, 0.045), c: N, k: 0.04 },
];

const saida = {
  caoCorpo: malha(caoCorpo, { h: 0.034, box: [[-0.65, -0.08, -0.85], [0.65, 1.95, 0.75]] }),
  caoCabeca: malha(caoCabeca, { h: 0.025, box: [[-0.62, 1.25, -0.15], [0.62, 2.3, 1.0]], pivo: caoPivo }),
  caoCauda: malha(caoCauda, { h: 0.024, box: [[-0.2, 0.05, -1.2], [0.2, 1.1, -0.38]], pivo: caudaPivo }),
  gatoCorpo: malha(gatoCorpo, { h: 0.028, box: [[-0.5, -0.08, -0.6], [0.68, 1.4, 0.62]] }),
  gatoCabeca: malha(gatoCabeca, { h: 0.018, box: [[-0.4, 0.85, -0.2], [0.4, 1.75, 0.5]], pivo: gatoPivo }),
  cavaloCorpo: malha(cavaloCorpo, { h: 0.042, box: [[-0.7, -0.08, -2.0], [0.7, 2.75, 0.75]] }),
  cavaloCabeca: malha(cavaloCabeca, { h: 0.026, box: [[-0.45, 1.7, 0.0], [0.45, 3.1, 1.35]], pivo: cavaloPivo }),
  boiCorpo: malha(boiCorpo, { h: 0.044, box: [[-0.8, -0.08, -2.0], [0.8, 2.2, 0.85]] }),
  boiCabeca: malha(boiCabeca, { h: 0.027, box: [[-0.95, 1.3, -0.05], [0.95, 3.02, 1.35]], pivo: boiPivo }),
  caoPe: malha(caoPe, { h: 0.038, box: [[-1.6, -0.08, -0.55], [1.8, 2.4, 0.55]] }),
};
writeFileSync('src/animais.js', 'export default ' + JSON.stringify(saida));
for (const [k, v] of Object.entries(saida)) console.log(k, v.v, 'vértices');
