// Esculpe animais, esqueleto e núcleos com campos de distância e grava ../zoolab-site/animais.js
// Convenção: o animal olha para +x, y é a altura e z é a largura. Uso: npm run animais [nomes]
import { writeFileSync, readFileSync, existsSync } from 'node:fs';
const { sqrt, max, min, abs, exp, hypot, cos, sin, floor, PI } = Math;
const rgb = (h) => [16, 8, 0].map((s) => ((h >> s) & 255) / 255);
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), sm = (a, b, v) => { const t = max(0, min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (x, y, z) => { const s = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - floor(s); };
const ruido = (x, y, z) => { const i = floor(x), j = floor(y), k = floor(z), f = [x - i, y - j, z - k].map((t) => t * t * (3 - 2 * t)); let r = 0; for (let a = 0; a < 8; a++) r += hash(i + (a & 1), j + ((a >> 1) & 1), k + (a >> 2)) * (a & 1 ? f[0] : 1 - f[0]) * (a & 2 ? f[1] : 1 - f[1]) * (a & 4 ? f[2] : 1 - f[2]); return r; };

/* ---------- primitivas ---------- */
const ell = (c, r, rot = [0, 0, 0]) => {
  const [cx, sx, cy, sy, cz, sz] = [cos(rot[0]), sin(rot[0]), cos(rot[1]), sin(rot[1]), cos(rot[2]), sin(rot[2])];
  const f = (x, y, z) => {
    x -= c[0]; y -= c[1]; z -= c[2]; let t = x * cz + y * sz; y = -x * sz + y * cz; x = t; t = x * cy - z * sy; z = x * sy + z * cy; x = t; t = y * cx + z * sx; z = -y * sx + z * cx; y = t;
    const k0 = hypot(x / r[0], y / r[1], z / r[2]), k1 = hypot(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2); return k1 < 1e-9 ? -min(...r) : (k0 * (k0 - 1)) / k1;
  };
  return { f, c, R: max(...r) };
};
/** Cápsula de raio variável; zs achata na largura */
const seg = (a, b, r1, r2 = r1, zs = 1) => {
  const az = (a[2] ?? 0) / zs, bz = (b[2] ?? 0) / zs, d = [b[0] - a[0], b[1] - a[1], bz - az], dd = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1e-9, e = min(1, zs);
  const f = (x, y, z) => { x -= a[0]; y -= a[1]; z = z / zs - az; const h = max(0, min(1, (x * d[0] + y * d[1] + z * d[2]) / dd)); return (hypot(x - d[0] * h, y - d[1] * h, z - d[2] * h) - (r1 + (r2 - r1) * h)) * e; };
  return { f, c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, ((a[2] ?? 0) + (b[2] ?? 0)) / 2], R: hypot(b[0] - a[0], b[1] - a[1], (b[2] ?? 0) - (a[2] ?? 0)) / 2 + max(r1, r2) * max(1, zs) };
};
const P = (g, c, o = {}) => ({ ...g, cor: c, ...o });
const linha = (pts, r, c, o = {}) => pts.slice(1).map((p, i) => P(seg(pts[i], p, Array.isArray(r) ? r[i] : r, Array.isArray(r) ? r[i + 1] : r, o.zs), c, o));
const dois = (f) => [f(1), f(-1)].flat();

/* ---------- malha ---------- */
function malha(prims, { h = 0.03, k = 0.06, box, pinta, fora, pose }) {
  const todas = prims, dist0 = (ps, x, y, z) => { let d = 1e3; for (const p of ps) { const e = p.f(x, y, z), kk = p.k ?? k; if (p.tira) { const m = max(kk - abs(d + e), 0) / kk; d = max(d, -e) + m * m * kk * 0.25; } else { const m = max(kk - abs(d - e), 0) / kk; d = min(d, e) - m * m * kk * 0.25; } } return d; };
  const [lo, hi] = box, n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / h) + 1), id = (i, j, l) => i + n[0] * (j + n[1] * l);
  // só as primitivas próximas de cada bloco entram na conta
  const B = 8, nb = n.map((v) => Math.ceil(v / B)), blocos = new Map(), perto = (x, y, z) => {
    const b = [x, y, z].map((v, i) => max(0, min(nb[i] - 1, floor((v - lo[i]) / h / B)))), q = b[0] + nb[0] * (b[1] + nb[1] * b[2]); let r = blocos.get(q);
    if (!r) { const c = b.map((v, i) => lo[i] + (v + 0.5) * B * h), D = B * h * 0.87 + 0.17; r = todas.filter((p) => hypot(c[0] - p.c[0], c[1] - p.c[1], c[2] - p.c[2]) < p.R + D); blocos.set(q, r); } return r;
  };
  const dist = (x, y, z) => dist0(perto(x, y, z), x, y, z), g = new Float32Array(n[0] * n[1] * n[2]);
  for (let l = 0; l < n[2]; l++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) g[id(i, j, l)] = dist(lo[0] + i * h, lo[1] + j * h, lo[2] + l * h);
  const grad = (p) => { const e = h * 0.18, v = [dist(p[0] + e, p[1], p[2]) - dist(p[0] - e, p[1], p[2]), dist(p[0], p[1] + e, p[2]) - dist(p[0], p[1] - e, p[2]), dist(p[0], p[1], p[2] + e) - dist(p[0], p[1], p[2] - e)], m = hypot(...v) || 1; return { n: v.map((a) => a / m), m: m / (2 * e) }; };
  const cor = (x, y, z) => { let s = 1e-9, c = [0, 0, 0]; for (const p of perto(x, y, z)) { if (p.tira) continue; const w = exp(-(p.nit ?? 40) * max(p.f(x, y, z), -0.015)) * (p.peso ?? 1); s += w; for (let i = 0; i < 3; i++) c[i] += w * p.cor[i]; } return c.map((v) => v / s); };
  const pos = [], nor = [], col = [], ao = [], idx = [], mapa = new Int32Array(g.length).fill(-1);
  for (let l = 0; l < n[2] - 1; l++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let s = [0, 0, 0], q = 0;
    for (let a = 0; a < 8; a++) for (let b = 0; b < 3; b++) { if (a & (1 << b)) continue; const c = a | (1 << b), va = g[id(i + (a & 1), j + ((a >> 1) & 1), l + (a >> 2))], vc = g[id(i + (c & 1), j + ((c >> 1) & 1), l + (c >> 2))]; if (va < 0 === vc < 0) continue; const t = va / (va - vc), Q = [a & 1, (a >> 1) & 1, a >> 2]; Q[b] += t; for (let m = 0; m < 3; m++) s[m] += Q[m]; q++; }
    if (!q || fora?.(lo[0] + (i + 0.5) * h, lo[1] + (j + 0.5) * h)) continue; let p = [lo[0] + (i + s[0] / q) * h, lo[1] + (j + s[1] / q) * h, lo[2] + (l + s[2] / q) * h];
    for (let r = 0; r < 2; r++) { const G = grad(p), d = max(-h, min(h, dist(...p) / max(0.5, G.m))); p = p.map((v, m) => v - G.n[m] * d * 0.8); }
    mapa[id(i, j, l)] = pos.length / 3; const N = grad(p).n; let o = 0; for (const [d, w] of [[0.03, 0.5], [0.07, 0.3], [0.14, 0.2]]) o += w * max(0, min(1, 1 - dist(p[0] + N[0] * d, p[1] + N[1] * d, p[2] + N[2] * d) / d));
    pos.push(...p); nor.push(...N); let c = cor(...p); if (pinta) c = pinta(c, ...p, N); col.push(...c); ao.push(1 - o * 0.9);
  }
  for (let l = 1; l < n[2] - 1; l++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const a = g[id(i, j, l)] < 0;
    for (let b = 0; b < 3; b++) { const c = g[id(i + (b === 0), j + (b === 1), l + (b === 2))] < 0; if (a === c) continue; const u = [0, 0, 0], v = [0, 0, 0]; u[(b + 1) % 3] = 1; v[(b + 2) % 3] = 1; const q = [mapa[id(i - u[0] - v[0], j - u[1] - v[1], l - u[2] - v[2])], mapa[id(i - v[0], j - v[1], l - v[2])], mapa[id(i, j, l)], mapa[id(i - u[0], j - u[1], l - u[2])]]; if (q.includes(-1)) continue; if (a) idx.push(q[0], q[1], q[2], q[0], q[2], q[3]); else idx.push(q[0], q[2], q[1], q[0], q[3], q[2]); }
  }
  if (pose) for (let i = 0; i < pos.length; i += 3) { const p = pose(pos[i], pos[i + 1], pos[i + 2]); pos[i] = p[0]; pos[i + 1] = p[1]; pos[i + 2] = p[2]; }
  let esc = 0; for (const v of pos) esc = max(esc, abs(v)); const N = pos.length / 3, b64 = (t) => Buffer.from(t.buffer).toString('base64'); if (N > 65535) throw new Error('malha grande demais: ' + N);
  return { v: N, esc, p: b64(Int16Array.from(pos, (v) => Math.round((v / esc) * 32767))), n: b64(Int8Array.from(nor, (v) => Math.round(v * 127))), c: b64(Uint8Array.from(col, (v) => Math.round(max(0, min(1, v)) * 255))), a: b64(Uint8Array.from(ao, (v) => Math.round(max(0, min(1, v)) * 255))), i: b64(Uint16Array.from(idx)) };
}

/* ---------- cão (labrador) ---------- */
const PELO = rgb(0xb9925f), CLARO = rgb(0xdcc39c), ORELHA = rgb(0x99683a), PRETO = rgb(0x171210), LABIO = rgb(0x2b1d17);
const dedos = (x, y, z, dir, c, r = 0.036) => [-0.055, -0.019, 0.019, 0.055].flatMap((d, i) => { const l = i === 0 || i === 3 ? 0.075 : 0.1; return [P(seg([x, y + 0.03, z + d * 0.8], [x + dir * l, y, z + d], r, r * 0.92), c, { k: 0.022 }), P(seg([x + dir * (l + 0.03), y - 0.002, z + d], [x + dir * (l + 0.052), y - 0.018, z + d], 0.009, 0.005), PRETO, { k: 0.006, nit: 160, peso: 3 })]; });
const cao = [
  P(seg([0.5, 1.13], [-0.05, 1.15], 0.335, 0.31, 0.74), PELO, { k: 0.12 }), P(seg([-0.05, 1.17], [-0.52, 1.22], 0.27, 0.2, 0.84), PELO, { k: 0.14 }), P(seg([-0.5, 1.23], [-0.76, 1.19], 0.215, 0.17, 0.86), PELO, { k: 0.12 }),
  P(ell([0.66, 1.02, 0], [0.13, 0.2, 0.13], [0, 0, 0.35]), CLARO, { k: 0.12 }), P(ell([0.25, 0.92, 0], [0.42, 0.12, 0.13]), CLARO, { k: 0.12 }), P(ell([0.36, 1.41, 0], [0.2, 0.07, 0.07]), PELO, { k: 0.1 }),
  P(seg([0.56, 1.28], [0.8, 1.56], 0.235, 0.16, 0.82), PELO, { k: 0.13 }), P(seg([0.8, 1.56], [0.96, 1.78], 0.156, 0.138, 0.9), PELO, { k: 0.1 }),
  // cabeça
  P(ell([0.985, 1.885, 0], [0.185, 0.14, 0.142], [0, 0, -0.1]), PELO, { k: 0.07 }), P(ell([1.03, 1.8, 0], [0.15, 0.115, 0.14]), PELO, { k: 0.06 }), ...dois((s) => P(ell([1.03, 1.815, s * 0.075], [0.11, 0.09, 0.07]), PELO, { k: 0.05 })),
  P(seg([1.13, 1.835], [1.375, 1.79], 0.088, 0.062, 0.92), PELO, { k: 0.06 }), P(ell([1.29, 1.772, 0], [0.125, 0.055, 0.072], [0, 0, -0.12]), PELO, { k: 0.04 }), P(seg([1.06, 1.74], [1.34, 1.712], 0.06, 0.036, 1), CLARO, { k: 0.035 }),
  P(ell([1.405, 1.77, 0], [0.036, 0.04, 0.05]), PELO, { k: 0.03 }), P(ell([1.427, 1.813, 0], [0.032, 0.029, 0.041]), PRETO, { k: 0.012, nit: 150, peso: 6 }), ...dois((s) => P(ell([1.452, 1.808, s * 0.019], [0.012, 0.009, 0.0085]), PRETO, { tira: 1, k: 0.006 })),
  ...dois((s) => P(ell([1.105, 1.935, s * 0.07], [0.055, 0.03, 0.04], [0, 0, -0.3]), PELO, { k: 0.035 })), ...dois((s) => P(ell([1.143, 1.885, s * 0.094], [0.036, 0.026, 0.03], [0, s * -0.6, -0.15]), LABIO, { tira: 1, k: 0.02 })),
  ...dois((s) => [P(ell([0.93, 1.925, s * 0.125], [0.085, 0.035, 0.045], [s * 0.3, 0, -0.1]), ORELHA, { k: 0.035 }), P(ell([0.955, 1.81, s * 0.172], [0.09, 0.115, 0.02], [s * -0.14, s * 0.12, 0.12]), ORELHA, { k: 0.028, nit: 80, peso: 2 }), P(ell([0.99, 1.725, s * 0.182], [0.048, 0.055, 0.017], [s * -0.1, s * 0.15, 0.3]), ORELHA, { k: 0.03, nit: 80, peso: 2 })]),
  // membros da frente
  ...dois((s) => [P(ell([0.5, 1.16, s * 0.185], [0.13, 0.29, 0.085], [0, 0, 0.35]), PELO, { k: 0.08 }), P(seg([0.62, 1.03, s * 0.19], [0.4, 0.85, s * 0.2], 0.1, 0.082), PELO, { k: 0.07 }), P(ell([0.355, 0.875, s * 0.2], [0.05, 0.055, 0.045]), PELO, { k: 0.04 }),
    P(seg([0.41, 0.85, s * 0.2], [0.445, 0.6, s * 0.195], 0.079, 0.057), PELO, { k: 0.05 }), P(seg([0.445, 0.6, s * 0.195], [0.46, 0.4, s * 0.19], 0.056, 0.045), PELO, { k: 0.04 }), P(ell([0.468, 0.385, s * 0.19], [0.05, 0.058, 0.05]), PELO, { k: 0.03 }), P(seg([0.462, 0.36, s * 0.19], [0.5, 0.15, s * 0.19], 0.042, 0.043), PELO, { k: 0.03 }), P(ell([0.525, 0.075, s * 0.19], [0.075, 0.06, 0.068]), CLARO, { k: 0.03 }), ...dedos(0.54, 0.042, s * 0.19, 1, CLARO)]),
  // membros de trás
  ...dois((s) => [P(ell([-0.62, 1.02, s * 0.15], [0.2, 0.3, 0.1], [0, 0, -0.25]), PELO, { k: 0.09 }), P(seg([-0.64, 1.1, s * 0.15], [-0.42, 0.8, s * 0.185], 0.165, 0.105, 0.8), PELO, { k: 0.08 }), P(seg([-0.42, 0.79, s * 0.185], [-0.64, 0.6, s * 0.185], 0.098, 0.068), PELO, { k: 0.06 }), P(seg([-0.64, 0.6, s * 0.185], [-0.82, 0.46, s * 0.18], 0.066, 0.043), PELO, { k: 0.05 }),
    P(seg([-0.62, 0.82, s * 0.17], [-0.88, 0.505, s * 0.18], 0.05, 0.018, 0.6), PELO, { k: 0.06 }), P(ell([-0.868, 0.5, s * 0.18], [0.034, 0.045, 0.03]), PELO, { k: 0.03 }), P(seg([-0.835, 0.45, s * 0.18], [-0.795, 0.14, s * 0.18], 0.043, 0.041), PELO, { k: 0.03 }), P(ell([-0.765, 0.07, s * 0.18], [0.072, 0.056, 0.064]), CLARO, { k: 0.03 }), ...dedos(-0.75, 0.04, s * 0.18, 1, CLARO, 0.034)]),
  ...linha([[-0.84, 1.25], [-1.0, 1.2], [-1.17, 1.05], [-1.32, 0.9], [-1.47, 0.84]], [0.075, 0.066, 0.052, 0.036, 0.016], PELO, { k: 0.05 }),
];
const linhaBoca = (x, y, z, a, b, w) => exp(-(((y - (a[1] + (b[1] - a[1]) * ((x - a[0]) / (b[0] - a[0])))) / w) ** 2)) * sm(a[0] - 0.01, a[0] + 0.02, x) * (1 - sm(b[0] - 0.01, b[0] + 0.02, x));
const olhosEm = (lista) => (c, x, y, z, r, cor) => { let t = 0; for (const o of lista) for (const s of [1, -1]) t = max(t, 1 - sm(r * 0.8, r * 1.35, hypot(x - o[0], y - o[1], z - s * o[2]))); return mix(c, cor, t); };
const olhoCao = olhosEm([[1.146, 1.886, 0.097]]);
const pintaCao = (c, x, y, z, N) => { if (x < 0.95 || y < 1.55) { c = mix(c, CLARO, sm(0.2, 0.95, -N[1]) * 0.55); c = mix(c, ORELHA, sm(0.55, 1, N[1]) * 0.3); } c = mix(c, LABIO, 0.85 * linhaBoca(x, y, z, [1.13, 1.742], [1.425, 1.745], 0.0075)); c = olhoCao(c, x, y, z, 0.034, PRETO); const r = ruido(x * 7, y * 7, z * 7) - 0.5; return c.map((v) => v * (1 + r * 0.14)); };

/* ---------- esqueleto do cão, nas mesmas medidas ---------- */
const OS = rgb(0xffffff), o = (g, e = {}) => P(g, OS, { k: 0.014, ...e });
const curva = (pts) => (t) => { const n = pts.length - 1, u = min(n - 1e-6, max(0, t * n)), i = floor(u), f = u - i, g = (k) => pts[max(0, min(n, k))]; return [0, 1, 2].map((a) => { const [p, q, r, s] = [g(i - 1), g(i), g(i + 1), g(i + 2)].map((v) => v[a] ?? 0); return 0.5 * (2 * q + (r - p) * f + (2 * p - 5 * q + 4 * r - s) * f * f + (3 * q - p - 3 * r + s) * f ** 3); }); };
const vertebras = (c, n, t0, t1, r, esp, tr, inc) => Array.from({ length: n }, (_, i) => {
  const t = t0 + ((i + 0.5) / n) * (t1 - t0), p = c(t), q = c(t + 0.004), d = hypot(q[0] - p[0], q[1] - p[1]) || 1, T = [(q[0] - p[0]) / d, (q[1] - p[1]) / d], N = [T[1], -T[0]], up = N[1] < 0 ? [-N[0], -N[1]] : N, f = i / max(1, n - 1), [R, E, L, I] = [r, esp, tr, inc].map((v) => (typeof v === 'function' ? v(f) : v)), a = (u, v, z = 0) => [p[0] + T[0] * u + up[0] * v, p[1] + T[1] * u + up[1] * v, z];
  return [o(seg(a(-R * 0.62, 0), a(R * 0.62, 0), R * 0.8, R * 0.8, 1.05)), o(seg(a(0, R), a(I, R + E), R * 0.36, R * 0.25, 0.7)), ...dois((s) => [o(seg(a(0, R * 0.5, s * R * 0.5), a(-I * 0.4, R * 0.35, s * (R + L)), R * 0.34, R * 0.2)), o(seg(a(-R * 0.8, R * 0.95, s * R * 0.55), a(R * 0.8, R * 1.05, s * R * 0.6), R * 0.27, R * 0.27))])];
}).flat();
const espinha = curva([[0.93, 1.78], [0.84, 1.62], [0.72, 1.45], [0.56, 1.36], [0.36, 1.345], [0.1, 1.335], [-0.15, 1.33], [-0.4, 1.335], [-0.62, 1.325], [-0.78, 1.28]]), rabo = curva([[-0.8, 1.27], [-0.94, 1.22], [-1.1, 1.11], [-1.27, 0.94], [-1.45, 0.845]]);
const coluna = [...vertebras(espinha, 7, 0, 0.32, 0.037, 0.03, 0.05, 0.01), ...vertebras(espinha, 13, 0.325, 0.72, 0.026, (f) => 0.1 - f * 0.06, 0.03, (f) => -0.05 + f * 0.04), ...vertebras(espinha, 7, 0.725, 0.94, 0.031, 0.05, 0.075, 0.014), ...vertebras(rabo, 16, 0.02, 1, (f) => 0.022 - f * 0.014, (f) => 0.012 * (1 - f), (f) => 0.016 * (1 - f), 0), o(seg([-0.64, 1.325], [-0.78, 1.285], 0.036, 0.026, 1.5))];
const costelas = Array.from({ length: 13 }, (_, i) => { const p = espinha(0.335 + (i / 12.4) * 0.38), f = i / 12, L = 0.17 + 0.075 * sin(min(1, f * 1.5) * PI * 0.5) - max(0, f - 0.7) * 0.12, fundo = 0.86 + f * f * 0.2, fim = i < 9; return dois((s) => { const c = curva([[p[0], p[1] + 0.01, s * 0.025], [p[0] - 0.025, p[1] - 0.02, s * L * 0.72], [p[0] - 0.045, p[1] - 0.16, s * L], [p[0] - 0.02 - f * 0.05, p[1] - 0.32, s * L * 0.88], [p[0] + 0.05 - f * 0.1, fundo + 0.02, s * (fim ? 0.055 + f * 0.05 : 0.13)]]); const m = i > 10 ? 0.8 : 1; return linha(Array.from({ length: 12 }, (_, j) => c((j / 11) * m)), 0.0125, OS, { k: 0.004 }); }); }).flat();
const esterno = Array.from({ length: 8 }, (_, i) => o(seg([0.64 - i * 0.075, 0.87 - sin(i / 7 * PI) * 0.03 + i * 0.006], [0.59 - i * 0.075, 0.868 - sin(i / 7 * PI) * 0.03 + i * 0.006], 0.017, 0.017), { k: 0.006 }));
const osso = (a, b, r, ea, eb, off = [0, 0]) => { const m = [(a[0] + b[0]) / 2 + off[0], (a[1] + b[1]) / 2 + off[1], (a[2] + b[2]) / 2]; return [o(seg(a, m, r * 1.12, r)), o(seg(m, b, r, r * 1.1)), ...[[a, ea], [b, eb]].flatMap(([p, e]) => [-0.55, 0.55].map((d) => o(ell([p[0], p[1], p[2] + d * e], [e, e * 0.95, e * 0.72]), { k: 0.02 })))]; };
const maos = (x, y, z, xc, yc, fr) => [...Array.from({ length: 6 }, (_, i) => o(ell([x + (i % 2) * 0.03 - 0.012, y + 0.012 - floor(i / 2) * 0.004, z + (floor(i / 2) - 1) * 0.028], [0.019, 0.017, 0.016]), { k: 0.006 })), ...[-0.045, -0.015, 0.015, 0.045].flatMap((d, i) => { const l = i === 0 || i === 3 ? 0.82 : 1; return [...linha([[x + 0.004, y - 0.015, z + d * 0.7], [xc, yc, z + d * 0.9]], [0.0115, 0.0135], OS, { k: 0.006 }), ...linha([[xc + 0.006, yc - 0.008, z + d], [xc + 0.05 * l, yc - 0.035, z + d * 1.05]], [0.012, 0.0105], OS, { k: 0.005 }), ...linha([[xc + 0.056 * l, yc - 0.036, z + d * 1.05], [xc + 0.095 * l, yc - 0.055, z + d * 1.08]], [0.0105, 0.009], OS, { k: 0.004 }), ...linha([[xc + 0.1 * l, yc - 0.057, z + d * 1.08], [xc + 0.135 * l, yc - 0.075, z + d * 1.08]], [0.009, 0.003], OS, { k: 0.003 })]; })];
const pernasF = dois((s) => { const z = s * 0.19; return [
  o(seg([0.4, 1.43, s * 0.125], [0.6, 1.08, s * 0.175], 0.062, 0.032, 0.16)), o(seg([0.47, 1.42, s * 0.135], [0.61, 1.1, s * 0.185], 0.012, 0.016, 1.3)), o(ell([0.612, 1.068, s * 0.178], [0.034, 0.03, 0.026])),
  ...osso([0.605, 1.03, s * 0.185], [0.405, 0.86, z], 0.025, 0.043, 0.034, [0.012, -0.012]), ...osso([0.415, 0.825, z], [0.462, 0.42, z], 0.0195, 0.026, 0.027, [0.012, 0]), ...linha([[0.335, 0.905, z], [0.375, 0.83, z], [0.418, 0.6, z + s * 0.012], [0.44, 0.415, z + s * 0.024]], [0.022, 0.024, 0.014, 0.013], OS, { k: 0.012 }), ...maos(0.462, 0.375, z, 0.505, 0.15)]; });
const pernasT = dois((s) => { const z = s * 0.18; return [
  o(seg([-0.52, 1.365, s * 0.125], [-0.68, 1.235, s * 0.12], 0.07, 0.028, 0.22)), o(seg([-0.68, 1.23, s * 0.12], [-0.86, 1.13, s * 0.085], 0.03, 0.032, 0.7)), o(seg([-0.69, 1.19, s * 0.1], [-0.74, 1.1, s * 0.02], 0.018, 0.018)), o(seg([-0.74, 1.1, s * 0.02], [-0.85, 1.11, s * 0.075], 0.017, 0.02)), o(ell([-0.68, 1.215, s * 0.125], [0.04, 0.038, 0.03])),
  o(ell([-0.672, 1.205, s * 0.145], [0.034, 0.034, 0.032])), ...osso([-0.665, 1.165, s * 0.17], [-0.445, 0.81, z], 0.0255, 0.036, 0.047, [0.02, 0.012]), o(ell([-0.385, 0.825, z], [0.017, 0.032, 0.02])), ...osso([-0.45, 0.755, z], [-0.815, 0.485, z], 0.0215, 0.045, 0.026, [0.012, -0.004]), ...linha([[-0.475, 0.735, z + s * 0.035], [-0.65, 0.6, z + s * 0.034], [-0.825, 0.475, z + s * 0.026]], [0.012, 0.0085, 0.012], OS, { k: 0.008 }),
  o(seg([-0.83, 0.455, z], [-0.885, 0.525, z], 0.025, 0.02)), ...maos(-0.828, 0.425, z, -0.79, 0.14)]; });
const cranio = [
  o(ell([0.985, 1.89, 0], [0.135, 0.092, 0.09], [0, 0, -0.1]), { k: 0.03 }), o(seg([0.87, 1.925], [1.06, 1.965], 0.013, 0.012, 0.8), { k: 0.025 }), o(ell([0.885, 1.845, 0], [0.045, 0.045, 0.055])), o(seg([1.09, 1.9], [1.385, 1.812], 0.055, 0.031, 0.95), { k: 0.035 }), o(seg([1.12, 1.865], [1.375, 1.79], 0.058, 0.036, 1.05), { k: 0.03 }),
  ...dois((s) => [o(ell([1.13, 1.9, s * 0.07], [0.056, 0.052, 0.045]), { tira: 1, k: 0.014 }), ...linha([[1.17, 1.845, s * 0.075], [1.09, 1.825, s * 0.118], [1.0, 1.838, s * 0.118], [0.935, 1.855, s * 0.085]], [0.02, 0.016, 0.014, 0.018], OS, { k: 0.012 }), o(seg([1.085, 1.945, s * 0.07], [1.1, 1.93, s * 0.092], 0.012, 0.007)),
    ...linha([[0.965, 1.79, s * 0.085], [1.03, 1.735, s * 0.08], [1.18, 1.725, s * 0.056], [1.36, 1.732, s * 0.016]], [0.022, 0.03, 0.024, 0.017], OS, { k: 0.02, zs: 0.6 }), o(seg([1.0, 1.77, s * 0.085], [1.025, 1.86, s * 0.09], 0.026, 0.013, 0.35)),
    o(seg([1.352, 1.768, s * 0.027], [1.37, 1.72, s * 0.028], 0.0125, 0.003), { k: 0.004 }), o(seg([1.335, 1.745, s * 0.022], [1.342, 1.785, s * 0.026], 0.011, 0.003), { k: 0.004 }), ...[0, 1, 2, 3, 4, 5].flatMap((i) => [o(seg([1.31 - i * 0.034, 1.782 + i * 0.004, s * (0.034 + i * 0.0055)], [1.31 - i * 0.034, 1.757, s * (0.035 + i * 0.0055)], 0.013 + i * 0.0006, 0.004), { k: 0.003 }), o(seg([1.29 - i * 0.034, 1.74, s * (0.028 + i * 0.006)], [1.29 - i * 0.034, 1.758, s * (0.029 + i * 0.006)], 0.012, 0.004), { k: 0.003 })])]),
  o(ell([1.41, 1.828, 0], [0.028, 0.022, 0.02]), { tira: 1, k: 0.01 }), ...[-0.012, 0, 0.012].map((z) => o(seg([1.392, 1.775, z], [1.4, 1.755, z], 0.0062, 0.003), { k: 0.002 })),
];

/* ---------- núcleos e vísceras ---------- */
const nucleoN = [P(ell([-0.2, 0.12, 0.02], [0.165, 0.135, 0.14], [0, 0, 0.5]), OS), P(ell([0.03, 0.235, 0.06], [0.14, 0.12, 0.13]), OS), P(ell([0.225, 0.05, 0.02], [0.135, 0.165, 0.14], [0, 0, 0.2]), OS), P(ell([0.06, -0.19, 0.05], [0.165, 0.12, 0.135], [0, 0, 0.3]), OS), ...linha([[-0.2, 0.12, 0.02], [0.03, 0.235, 0.06], [0.225, 0.05, 0.02], [0.06, -0.19, 0.05]], 0.042, OS)];
const nucleoM = linha([[0.14, 0.27, 0.02], [-0.13, 0.27, 0.05], [-0.27, 0.05, 0.06], [-0.18, -0.19, 0.04], [0.06, -0.24, 0]], [0.13, 0.17, 0.19, 0.17, 0.12], OS, { k: 0.08 });
const figado = [P(ell([0.06, 1.12, 0.055], [0.12, 0.19, 0.115], [0, 0, 0.25]), OS), P(ell([-0.02, 1.05, -0.07], [0.115, 0.17, 0.1], [0, 0, 0.1]), OS), P(ell([-0.1, 1.04, 0.095], [0.115, 0.13, 0.08], [0, 0, -0.3]), OS), P(ell([0.12, 1.19, -0.05], [0.075, 0.12, 0.11]), OS), P(ell([-0.13, 1.14, -0.09], [0.1, 0.09, 0.07], [0, 0, 0.5]), OS)];
const rim = [P(seg([-0.055, 0, 0], [0.055, 0, 0], 0.05, 0.052, 0.86), OS, { k: 0.03 }), P(seg([-0.03, 0.022, 0], [0.03, 0.022, 0], 0.05, 0.05, 0.86), OS, { k: 0.04 }), P(ell([0, -0.064, 0], [0.036, 0.034, 0.05]), OS, { tira: 1, k: 0.024 })];

const enruga = (ps, a, f) => ps.map((p) => ({ ...p, f: (x, y, z) => p.f(x, y, z) + (ruido(x * f, y * f, z * f) - 0.5) * a }));
/** Encurta o pescoço do cão e aproxima a cabeça da proporção de um labrador. A mesma conta existe em src/bichos.js */
const poseCao = (x, y, z) => { const w = sm(1.36, 1.72, y) * sm(0.55, 0.82, x); return [x + w * (0.05 + (x - 0.98) * 0.12), y + w * (-0.13 + (y - 1.86) * 0.12), z * (1 + w * 0.12)]; };
const obra = {
  caoCorpo: () => malha(cao, { h: 0.0225, box: [[-1.56, -0.04, -0.36], [1.08, 1.74, 0.36]], fora: (x, y) => x > 0.83 && y > 1.34, pose: poseCao, pinta: pintaCao }), caoCabeca: () => malha(cao, { h: 0.0125, box: [[0.8, 1.28, -0.27], [1.52, 2.1, 0.27]], fora: (x, y) => x < 0.815 || y < 1.315, pose: poseCao, pinta: pintaCao }),
  ossoTronco: () => malha([...coluna, ...costelas, ...esterno], { pose: poseCao, h: 0.0105, k: 0.01, box: [[-1.52, 0.78, -0.3], [0.99, 1.85, 0.3]] }), ossoFrente: () => malha(pernasF, { h: 0.0098, k: 0.01, box: [[0.28, 0.02, -0.3], [0.72, 1.56, 0.3]] }), ossoTras: () => malha(pernasT, { h: 0.0098, k: 0.01, box: [[-0.96, 0.02, -0.3], [-0.34, 1.5, 0.3]] }), cranio: () => malha(cranio, { pose: poseCao, h: 0.0068, k: 0.01, box: [[0.8, 1.66, -0.17], [1.47, 2.02, 0.17]] }),
  nucleoN: () => malha(enruga(nucleoN, 0.045, 14), { h: 0.018, k: 0.07, box: [[-0.5, -0.45, -0.3], [0.5, 0.5, 0.35]] }), nucleoM: () => malha(enruga(nucleoM, 0.05, 12), { h: 0.021, box: [[-0.6, -0.5, -0.32], [0.45, 0.55, 0.36]] }),
  figado: () => malha(enruga(figado, 0.012, 16), { h: 0.013, k: 0.02, box: [[-0.32, 0.78, -0.26], [0.26, 1.42, 0.26]] }), rim: () => malha(rim, { h: 0.0068, box: [[-0.15, -0.11, -0.09], [0.15, 0.12, 0.09]] }),
};
const alvo = new URL('../zoolab-site/animais.js', import.meta.url), PRE = 'window.ZOO_MALHAS=', pedidas = process.argv.slice(2), guardadas = pedidas.length && existsSync(alvo) ? JSON.parse(readFileSync(alvo, 'utf8').slice(PRE.length, -2)) : {};
for (const n of pedidas.length ? pedidas : Object.keys(obra)) { const t = Date.now(); guardadas[n] = obra[n](); console.log(n, guardadas[n].v, 'vértices', ((Date.now() - t) / 1000).toFixed(1) + 's'); }
const txt = PRE + JSON.stringify(guardadas) + ';\n'; writeFileSync(alvo, txt); console.log((txt.length / 1e6).toFixed(1) + ' MB');
