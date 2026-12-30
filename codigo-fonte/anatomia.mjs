// Converte os modelos anatômicos (GLB do Vet Atlas) nos arquivos leves de zoolab-site/anatomia/.
// Uso: node anatomia.mjs <pasta com cat-skeletal.glb, dog-visceral.glb...>
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { deflateRawSync } from 'node:zlib';
import * as T from 'three';
import { MeshoptDecoder as D } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

const pasta = process.argv[2], saida = new URL('../zoolab-site/anatomia/', import.meta.url); mkdirSync(saida, { recursive: true }); await D.ready;
const ESPECIES = { gato: 'cat', cao: 'dog', cavalo: 'horse', boi: 'cow' }, CAMADAS = { ossos: 'skeletal', musculos: 'muscular', orgaos: 'visceral', pele: 'integumentary' };
// Fora do site: ossos do cão com licença não comercial (pata dianteira) ou contraditória (tíbia, fíbula, rádio e atlas, da Universidade Massey), peças esquemáticas ou mal encaixadas e as que não interessam ao tema
const FORA = { cao: /^(carpus|metacarpus|phalanges-thoracic|tibia|fibula|radius|atlas|brain)/, cavalo: /^(trachea|esophagus|thyroid)/, boi: /^(trachea|esophagus|thyroid|brain)/, todas: /^(os-penis|prostate|uterus|ovaries|eyes|udder)/ };
// Órgãos do cão vieram de outro animal: estreita os que passavam por fora das costelas
const AJUSTE = { cao: [[/^lungs/, 0.8], [/^(liver|stomach|heart)/, 0.88]] };

function ler(arquivo) {
  const b = readFileSync(arquivo), n = b.readUInt32LE(12), j = JSON.parse(b.toString('utf8', 20, 20 + n)), bin = b.subarray(28 + n), vistas = [];
  const vista = (i) => (vistas[i] ??= (() => { const e = j.bufferViews[i].extensions.EXT_meshopt_compression, o = new Uint8Array(e.count * e.byteStride); D.decodeGltfBuffer(o, e.count, e.byteStride, new Uint8Array(bin.subarray(e.byteOffset || 0, (e.byteOffset || 0) + e.byteLength)), e.mode, e.filter); return { d: o, s: e.byteStride }; })());
  const TIPOS = { 5120: [1, 'getInt8', 127], 5121: [1, 'getUint8', 255], 5122: [2, 'getInt16', 32767], 5123: [2, 'getUint16', 65535], 5125: [4, 'getUint32', 1], 5126: [4, 'getFloat32', 1] }, COMP = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
  const dados = (i) => { const a = j.accessors[i], k = COMP[a.type], [t, le, m] = TIPOS[a.componentType], { d, s } = vista(a.bufferView), v = new DataView(d.buffer, d.byteOffset), o = new Float64Array(a.count * k); for (let x = 0; x < a.count; x++) for (let c = 0; c < k; c++) { const q = v[le]((a.byteOffset || 0) + x * (s || t * k) + c * t, true); o[x * k + c] = a.normalized ? Math.max(-1, q / m) : q; } return Object.assign(o, { k }); };
  return j.nodes.filter((x) => x.mesh != null).map((x) => { const pr = j.meshes[x.mesh].primitives[0], a = pr.attributes, p = dados(a.POSITION), e = x.scale || [1, 1, 1], t = x.translation || [0, 0, 0]; for (let i = 0; i < p.length; i++) p[i] = p[i] * e[i % 3] + t[i % 3]; return { nome: x.name.split('_').slice(2).join('_'), p, n: dados(a.NORMAL), c: dados(a.COLOR_0), f: a._FIBRE != null ? dados(a._FIBRE) : null, i: dados(pr.indices) }; });
}
/** Junta vértices próximos: a pele só aparece como contorno translúcido e não precisa do detalhe original */
function simplificar(m, malha) {
  const mapa = new Map(), de = new Int32Array(m.p.length / 3), s = []; for (let i = 0; i < de.length; i++) { const k = [0, 1, 2].map((c) => Math.round(m.p[i * 3 + c] / malha)).join() + (m.n[i * 3] > 0 ? 'a' : 'b'); let q = mapa.get(k); if (q === undefined) { mapa.set(k, (q = s.length)); s.push([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]); } const o = s[q]; for (let c = 0; c < 3; c++) { o[c] += m.p[i * 3 + c]; o[3 + c] += m.n[i * 3 + c]; } o[6] += m.c[i * m.c.k]; o[7]++; if (m.f) { const sg = o[8] * m.f[i * 4] + o[9] * m.f[i * 4 + 1] + o[10] * m.f[i * 4 + 2] < 0 ? -1 : 1; for (let c = 0; c < 3; c++) o[8 + c] += m.f[i * 4 + c] * sg; o[11] += m.f[i * 4 + 3]; } de[i] = q; }
  const idx = []; for (let t = 0; t < m.i.length; t += 3) { const [a, b, c] = [de[m.i[t]], de[m.i[t + 1]], de[m.i[t + 2]]]; if (a !== b && b !== c && a !== c) idx.push(a, b, c); }
  return { nome: m.nome, p: s.flatMap((o) => [o[0] / o[7], o[1] / o[7], o[2] / o[7]]), n: s.flatMap((o) => { const l = Math.hypot(o[3], o[4], o[5]) || 1; return [o[3] / l, o[4] / l, o[5] / l]; }), c: Object.assign(s.map((o) => o[6] / o[7]), { k: 1 }), f: m.f && Float64Array.from(s.flatMap((o) => { const l = Math.hypot(o[8], o[9], o[10]) || 1; return [o[8] / l, o[9] / l, o[10] / l, o[11] / o[7]]; })), i: idx };
}
const octa = (x, y, z) => { const l = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1; x /= l; y /= l; if (z < 0) { const a = (1 - Math.abs(y)) * (x < 0 ? -1 : 1), b = (1 - Math.abs(x)) * (y < 0 ? -1 : 1); x = a; y = b; } return [Math.round(x * 127), Math.round(y * 127)]; };
const zig = (v) => (v << 1) ^ (v >> 31);

/** Une todas as peças da camada num só desenho e grava as diferenças entre vizinhos, que comprimem muito melhor */
function gravar(nome, pecas, caixa) {
  const nv = pecas.reduce((s, m) => s + m.p.length / 3, 0), ni = pecas.reduce((s, m) => s + m.i.length, 0), fibra = !!pecas[0].f, planos = fibra ? 13 : 10, B = new Uint8Array(nv * planos), IX = []; let v = 0, i0 = 0; const lista = [], ant = [0, 0, 0], antN = [0, 0], antF = [0, 0]; let proximo = 0;
  pecas.forEach((m, id) => {
    const n = m.p.length / 3, base = v, mi = [9, 9, 9], ma = [-9, -9, -9];
    for (let i = 0; i < n; i++, v++) {
      for (let c = 0; c < 3; c++) { const x = m.p[i * 3 + c]; mi[c] = Math.min(mi[c], x); ma[c] = Math.max(ma[c], x); const q = Math.round(((x - caixa.min[c]) / caixa.lado) * 65535), d = zig(((q - ant[c]) << 16) >> 16) & 0xffff; ant[c] = q; B[v + nv * c * 2] = d & 255; B[v + nv * (c * 2 + 1)] = d >> 8; }
      octa(m.n[i * 3], m.n[i * 3 + 1], m.n[i * 3 + 2]).forEach((q, c) => { B[v + nv * (6 + c)] = (q - antN[c]) & 255; antN[c] = q; }); B[v + nv * 8] = Math.round(m.c[i * m.c.k] * 255) & 0xfc; B[v + nv * 9] = id;
      if (fibra) { const [fx, fy, fz, w] = m.f.subarray(i * 4, i * 4 + 4), [a, b] = octa(fx, fy, fz); B[v + nv * 10] = (a - antF[0]) & 255; B[v + nv * 11] = (b - antF[1]) & 255; antF[0] = a; antF[1] = b; B[v + nv * 12] = Math.round(Math.min(1, Math.max(0, w)) * 255) & 0xf8; }
    }
    for (const q of m.i) { const x = q + base; IX.push(proximo - x); if (x >= proximo) proximo = x + 1; } lista.push([m.nome, i0, m.i.length, ...mi.concat(ma).map((x) => +x.toFixed(4))]); i0 += m.i.length;
  });
  const I = new Uint8Array(ni * 3); IX.forEach((d, i) => { const z = zig(d); I[i] = z & 255; I[i + ni] = (z >> 8) & 255; I[i + ni * 2] = (z >> 16) & 255; });
  const d = deflateRawSync(Buffer.concat([B, I]), { level: 9 }).toString('base64'); writeFileSync(new URL(nome + '.js', saida), `(window.ZOO_ANAT??={})[${JSON.stringify(nome)}]=${JSON.stringify({ nv, ni, planos, min: caixa.min.map((x) => +x.toFixed(5)), lado: +caixa.lado.toFixed(5), pecas: lista, d })};`);
  console.log(nome.padEnd(16), (d.length / 1e6).toFixed(2) + ' MB', Math.round(ni / 3), 'faces', nv, 'vértices', pecas.length, 'peças');
}
for (const [esp, en] of Object.entries(ESPECIES)) for (const [cam, sis] of Object.entries(CAMADAS)) {
  let m; try { m = ler(`${pasta}/${en}-${sis}.glb`); } catch (e) { if (e.code === 'ENOENT') continue; throw e; }
  m = m.filter((x) => !FORA.todas.test(x.nome) && !FORA[esp]?.test(x.nome)); const min = [9, 9, 9], max = [-9, -9, -9]; for (const x of m) for (let i = 0; i < x.p.length; i++) { min[i % 3] = Math.min(min[i % 3], x.p[i]); max[i % 3] = Math.max(max[i % 3], x.p[i]); }
  for (const x of m) { const a = AJUSTE[esp]?.find(([q]) => q.test(x.nome)); if (a) for (let i = 0; i < x.p.length; i += 3) x.p[i] *= a[1]; }
  const alt = max[1] - min[1], caixa = { min, lado: Math.max(...max.map((x, i) => x - min[i])) }; if (cam === 'pele') { gravar(`${esp}-pele`, m.filter((x) => /^skin/.test(x.nome)).map((x) => simplificar(x, alt / 150)), caixa); continue; }
  gravar(`${esp}-${cam}`, m, caixa); gravar(`${esp}-${cam}-leve`, m.map((x) => simplificar(x, alt / (cam === 'ossos' ? 200 : 125))), caixa); // versão leve para celulares
}
