// Animais e raio X: usam as malhas esculpidas de animais.js, carregadas depois do primeiro quadro
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { G, lim, suave, calmo } from './base.js';
import { mat, pelagem, raioX } from './materiais.js';

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer, cache = {};
/** Baixa as malhas uma única vez. Funciona também com o arquivo aberto direto do computador. */
let espera = null;
export const carregarMalhas = () => (espera ??= new Promise((ok, erro) => { if (window.ZOO_MALHAS) return ok(); const s = document.createElement('script'); s.src = 'animais.js'; s.onload = () => ok(); s.onerror = () => erro(new Error('animais.js não carregou')); document.head.append(s); }));
export const temMalhas = () => !!window.ZOO_MALHAS;
export function malha(nome) {
  if (cache[nome]) return cache[nome]; const d = window.ZOO_MALHAS[nome], g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(Float32Array.from(new Int16Array(bytes(d.p)), (v) => (v / 32767) * d.esc), 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bytes(d.n)), 3, true));
  g.setAttribute('color', new T.BufferAttribute(Float32Array.from(new Uint8Array(bytes(d.c)), (v) => (v / 255) ** 2.2), 3)); g.setAttribute('ao', new T.BufferAttribute(new Uint8Array(bytes(d.a)), 1, true)); g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(d.i)), 1)); g.computeBoundingSphere();
  d.p = d.n = d.c = d.a = d.i = null; return (cache[nome] = g);
}
/** Cascas de pelo: a mesma malha repetida em camadas, em uma única chamada de desenho */
const cascas = (nome, n) => (cache[nome + n] ??= (() => { const b = malha(nome), g = new T.InstancedBufferGeometry(); g.index = b.index; for (const k in b.attributes) g.setAttribute(k, b.attributes[k]); g.instanceCount = n; g.setAttribute('camada', new T.InstancedBufferAttribute(Float32Array.from({ length: n }, (_, i) => (i + 1) / n), 1)); g.boundingSphere = b.boundingSphere; return g; })());

function texturaOlho(tipo, a, b) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.translate(128, 128); x.fillStyle = '#120c09'; x.fillRect(-128, -128, 256, 256); const R = tipo === 'gato' ? 92 : 86, g = x.createRadialGradient(0, 0, 14, 0, 0, R); g.addColorStop(0, a); g.addColorStop(0.75, b); g.addColorStop(1, '#0d0806'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill();
  for (let i = 0; i < 150; i++) { const an = i * 2.399, r = 24 + ((i * 37) % 20); x.strokeStyle = i % 2 ? 'rgba(255,225,170,.13)' : 'rgba(10,5,2,.2)'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(Math.cos(an) * r, Math.sin(an) * r); x.lineTo(Math.cos(an + 0.05) * (R - 5), Math.sin(an + 0.05) * (R - 5)); x.stroke(); }
  x.fillStyle = '#040303'; x.beginPath(); if (tipo === 'gato') x.ellipse(0, 0, 17, 60, 0, 0, 7); else if (tipo === 'casco') x.ellipse(0, 0, 58, 32, 0, 0, 7); else x.arc(0, 0, 40, 0, 7); x.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}
const fio = (pts, r0, r1, seg = 10, lados = 4) => { const c = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), g = new T.TubeGeometry(c, seg, 1, lados), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i <= seg; i++) { const k = i / seg, r = r0 + (r1 - r0) * k, o = c.getPointAt(k); for (let j = 0; j <= lados; j++) { const q = i * (lados + 1) + j; p.setXYZ(q, o.x + n.getX(q) * r, o.y + n.getY(q) * r, o.z + n.getZ(q) * r); } } g.deleteAttribute('uv'); return g; };
const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
function crina(tipo) {
  const r = rnd(31), fs = [], n = G.leve ? 0.5 : 1;
  if (tipo === 'crina') for (let i = 0; i < 330 * n; i++) { const t = r(), x = 0.4 + t * 0.6 + (r() - 0.5) * 0.02, y = 1.52 + t * 0.47 + Math.sin(t * Math.PI) * 0.035, L = 0.2 + r() * 0.14 + Math.sin(t * Math.PI) * 0.07, s = r() < 0.86 ? 1 : -1, z = s * (0.055 + r() * 0.03); fs.push(fio([[x, y - 0.015, 0], [x - 0.012, y + 0.02, z * 0.45], [x - 0.02 - r() * 0.02, y - L * 0.35, z * 1.4], [x + 0.03 - r() * 0.07, y - L, z * 1.55 + r() * 0.012]], 0.0062, 0.0012, 8, 3)); }
  if (tipo === 'crina') for (let i = 0; i < 60 * n; i++) { const z = (r() - 0.5) * 0.07, L = 0.12 + r() * 0.1; fs.push(fio([[1.04, 2.02, z * 0.5], [1.1, 2.03, z], [1.15 + r() * 0.015, 1.965, z * 1.1], [1.155 + L * 0.42, 1.98 - L * 0.9, z * 1.25]], 0.0052, 0.001, 8, 3)); }
  if (tipo === 'rabo') for (let i = 0; i < 300 * n; i++) { const a = r() * 6.3, k = Math.sqrt(r()), y = Math.sin(a) * k, z = Math.cos(a) * k, L = 0.75 + r() * 0.42; fs.push(fio([[-1.0, 1.36 + y * 0.025, z * 0.025], [-1.1, 1.32 + y * 0.03, z * 0.04], [-1.16 + y * 0.03, 1.02, z * 0.075], [-1.15 + y * 0.05, 1.36 - L, z * 0.06 + (r() - 0.5) * 0.03]], 0.0068, 0.0014, 9, 3)); }
  const g = mergeGeometries(fs), c = new Float32Array(g.attributes.position.count * 3), ao = new Uint8Array(g.attributes.position.count).fill(235); for (let i = 0; i < c.length; i += 3) { const v = 0.013 + r() * 0.006; c[i] = v * 1.25; c[i + 1] = v; c[i + 2] = v * 0.85; } g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setAttribute('ao', new T.BufferAttribute(ao, 1, true)); return g;
}
// mesma conta de bake.mjs: o que fica preso à cabeça do cão acompanha a malha
const sm = (a, b, v) => { const t = lim((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const poseCao = ([x, y, z]) => { const w = sm(1.36, 1.72, y) * sm(0.55, 0.82, x); return [x + w * (0.05 + (x - 0.98) * 0.12), y + w * (-0.13 + (y - 1.86) * 0.12), z * (1 + w * 0.12)]; };
const TIPOS = {
  cao: { comp: 0.0105, dens: 175, pivo: [0.83, 1.47, 0], eixo: [0.66, 0.75, 0], faixa: [-0.24, 0.2], olho: { p: poseCao([1.128, 1.884, 0.082]), r: 0.0308, ang: 0.62, iris: ['cao', '#8a5324', '#3a1c0b'] }, bigode: [poseCao([1.36, 1.768, 0.052]), 0.1] },
  gato: { comp: 0.0165, dens: 215, pivo: [0.16, 0.92, 0], eixo: [0.45, 0.89, 0], faixa: [-0.13, 0.07], olho: { p: [0.3165, 1.0665, 0.0585], r: 0.0265, ang: 0.42, iris: ['gato', '#c8cf6a', '#5f7a35'] }, bigode: [[0.375, 1.0, 0.036], 0.17] },
  cavalo: { comp: 0.006, dens: 190, pivo: [0.84, 1.66, 0], eixo: [0.6, 0.8, 0], faixa: [-0.42, 0.3], brilho: 0.6, olho: { p: [1.158, 1.859, 0.071], r: 0.0255, ang: 1.1, iris: ['casco', '#3a2013', '#170b06'] } },
  boi: { comp: 0.0075, dens: 170, pivo: [0.86, 1.38, 0], eixo: [0.86, 0.5, 0], faixa: [-0.3, 0.2], olho: { p: [1.153, 1.418, 0.1], r: 0.0258, ang: 1.05, iris: ['casco', '#2f1d14', '#130a06'] } },
};
/** Animal em proporção real. Olha para +z; "olhar(giro, altura)" vira a cabeça em radianos. */
export function bicho(tipo, camadas) {
  const c = TIPOS[tipo], fora = new T.Group(), g = new T.Group(); g.rotation.y = -Math.PI / 2; fora.add(g);
  const giro = { giroC: { value: new T.Vector4() }, pivoC: { value: new T.Vector3(...c.pivo) }, faixaC: { value: new T.Vector2(...c.faixa) }, eixoC: { value: new T.Vector3(...c.eixo).normalize() } }, m = pelagem({ ...c, giro }), n = G.leve ? 7 : camadas ?? (tipo === 'cao' || tipo === 'gato' ? 20 : 11);
  for (const p of ['Corpo', 'Cabeca']) { const base = new T.Mesh(malha(tipo + p), m); base.castShadow = base.receiveShadow = true; const pe = new T.Mesh(cascas(tipo + p, n), m); pe.receiveShadow = true; pe.raycast = () => {}; base.frustumCulled = pe.frustumCulled = false; g.add(base, pe); }
  if (tipo === 'cavalo') { const mc = pelagem({ comp: 0, dens: 300, giro, brilho: 0.05 }); mc.roughness = 0.62; mc.side = T.DoubleSide; for (const t of ['crina', 'rabo']) { const o = new T.Mesh((cache[t] ??= crina(t)), mc); o.castShadow = true; o.frustumCulled = false; o.raycast = () => {}; g.add(o); } }
  const cabeca = new T.Group(); cabeca.position.set(...c.pivo); cabeca.rotation.order = 'YZX'; g.add(cabeca); const mo = (cache['olho' + tipo] ??= mat(0xffffff, { map: texturaOlho(...c.olho.iris), roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 0.9 })), go = (cache.olho ??= new T.SphereGeometry(1, 32, 24).rotateY(-Math.PI / 2));
  for (const s of [1, -1]) { const o = new T.Mesh(go, mo); o.position.set(c.olho.p[0] - c.pivo[0], c.olho.p[1] - c.pivo[1], s * c.olho.p[2]); o.scale.setScalar(c.olho.r); o.rotation.y = Math.PI / 2 - s * c.olho.ang; cabeca.add(o); }
  if (c.bigode) { const r = rnd(9), [p, L] = c.bigode, fs = []; for (const s of [1, -1]) for (let i = 0; i < 9; i++) { const a = (i % 3) - 1, l = L * (0.7 + r() * 0.5); fs.push(fio([[p[0] - (i / 9) * 0.03, p[1] + a * 0.009, s * p[2]], [p[0] + 0.015, p[1] + a * l * 0.16, s * (p[2] + l * 0.55)], [p[0] - 0.035, p[1] + a * l * 0.32 - l * 0.12, s * (p[2] + l)]], 0.0011, 0.0003, 8, 3)); } const b = new T.Mesh((cache['bigode' + tipo] ??= mergeGeometries(fs)), mat(tipo === 'gato' ? 0xf3eee6 : 0x3a2c22, { roughness: 0.4 })); b.position.set(-c.pivo[0], -c.pivo[1], 0); b.raycast = () => {}; cabeca.add(b); }
  return Object.assign(fora, { menosPelo() { g.traverse((o) => { if (o.geometry?.isInstancedBufferGeometry) o.geometry.instanceCount = Math.ceil(n * 0.6); }); }, olhar(y, p) { giro.giroC.value.set(y, p, 0, 0); cabeca.rotation.set(0, y, p); } });
}
/** Comportamento discreto: a cabeça acompanha o cursor devagar e o corpo quase não se move */
export function presenca(b, alcance = 0.42) {
  let y = 0, p = 0, atento = 0, t = Math.random() * 6; const ey = b.scale.y;
  return { chamar() { atento = 1.6; }, passo(dt, alvo) { atento = Math.max(0, atento - dt); t += calmo.matches ? 0 : dt; const v = calmo.matches ? 30 : atento ? 3.4 : 1.7, a = atento ? { x: 0, y: 0.1 } : alvo; y = suave(y, lim(a.x * alcance, -alcance, alcance), v, dt); p = suave(p, lim(a.y * 0.16, -0.12, 0.14), v, dt); b.olhar(y, p); b.scale.y = ey * (calmo.matches ? 1 : 1 + Math.sin(t * 1.35) * 0.0016); } };
}

/* ---------- cão em raio X ---------- */
export function caoRaioX() {
  const g = new T.Group(), GELO = 0xb9d6ff, pele = raioX(0x86aee0, { base: 0.018, borda: 0.62, pot: 2.5 }), osso = raioX(GELO, { base: 0.13, borda: 0.62, pot: 1.35 }), poe = (nome, m, o) => { const x = new T.Mesh(malha(nome), m); x.renderOrder = o; x.frustumCulled = false; g.add(x); return x; };
  poe('caoCorpo', pele, 5); poe('caoCabeca', pele, 5); for (const n of ['ossoTronco', 'ossoFrente', 'ossoTras', 'cranio']) poe(n, osso, 6);
  const orgao = (id, cor) => { const x = new T.Group(); x.userData.id = id; x.mat = raioX(cor, { base: 0.34, borda: 0.7, pot: 1.6 }); g.add(x); return x; }, peca = (geo, o, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, o.mat); m.position.set(x, y, z); m.renderOrder = 7; m.frustumCulled = false; o.add(m); return m; };
  const fig = orgao('figado', 0xd2503a); peca(malha('figado'), fig); const rins = orgao('rins', 0xf07a9c); peca(malha('rim'), rins, -0.34, 1.235, 0.1).rotation.z = 0.1; peca(malha('rim'), rins, -0.25, 1.25, -0.1).rotation.z = 0.1;
  const tir = orgao('tireoide', 0xffc83d); for (const s of [1, -1]) { const m = peca((cache.tir ??= new T.SphereGeometry(1, 28, 20)), tir, ...poseCao([0.9, 1.605, s * 0.052])); m.scale.set(0.026, 0.058, 0.02); m.rotation.z = -0.5; }
  const area = new T.Mesh(new T.SphereGeometry(0.11, 10, 8), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false, transparent: true })); area.position.set(...poseCao([0.9, 1.605, 0])); tir.add(area);
  const med = orgao('medula', 0xff8a4a), haste = (a, b, r) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), m = peca(new T.CapsuleGeometry(r, d.length(), 6, 16), med, ...A.add(B).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()); };
  for (const s of [1, -1]) { haste([-0.625, 1.11, s * 0.171], [-0.475, 0.86, s * 0.179], 0.017); haste([0.575, 1.0, s * 0.186], [0.44, 0.89, s * 0.189], 0.016); haste([-0.51, 0.72, s * 0.18], [-0.755, 0.535, s * 0.18], 0.0135); }
  return Object.assign(g, { orgaos: [fig, rins, tir, med], revelar(k) { pele.uniforms.forca.value = k; osso.uniforms.forca.value = k; } });
}
