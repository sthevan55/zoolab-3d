// Cão em raio X e núcleos: usam as malhas esculpidas de animais.js, carregadas depois do primeiro quadro
import * as T from 'three';
import { lim } from './base.js';
import { raioX } from './materiais.js';

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer, cache = {};
/** Baixa as malhas uma única vez. Funciona também com o arquivo aberto direto do computador. */
let espera = null;
export const carregarMalhas = () => (espera ??= new Promise((ok, erro) => { if (window.ZOO_MALHAS) return ok(); const s = document.createElement('script'); s.src = 'animais.js'; s.onload = () => ok(); s.onerror = () => erro(new Error('animais.js não carregou')); document.head.append(s); }));
export function malha(nome) {
  if (cache[nome]) return cache[nome]; const d = window.ZOO_MALHAS[nome], g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(Float32Array.from(new Int16Array(bytes(d.p)), (v) => (v / 32767) * d.esc), 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bytes(d.n)), 3, true));
  g.setAttribute('color', new T.BufferAttribute(Float32Array.from(new Uint8Array(bytes(d.c)), (v) => (v / 255) ** 2.2), 3)); g.setAttribute('ao', new T.BufferAttribute(new Uint8Array(bytes(d.a)), 1, true)); g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(d.i)), 1)); g.computeBoundingSphere();
  d.p = d.n = d.c = d.a = d.i = null; return (cache[nome] = g);
}
// mesma conta de bake.mjs: o que fica preso à cabeça do cão acompanha a malha
const sm = (a, b, v) => { const t = lim((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const poseCao = ([x, y, z]) => { const w = sm(1.36, 1.72, y) * sm(0.55, 0.82, x); return [x + w * (0.05 + (x - 0.98) * 0.12), y + w * (-0.13 + (y - 1.86) * 0.12), z * (1 + w * 0.12)]; };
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
