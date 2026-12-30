import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import dados from './animais.js';
import { G } from './base.js';
import { MARINHO, marca, nome as nomeMarca } from './marca.js';

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;
const cache = {};
function geo(nome) {
  if (cache[nome]) return cache[nome];
  const d = dados[nome], g = new T.BufferGeometry();
  const p = Float32Array.from(new Int16Array(bytes(d.p)), (v) => (v / 32767) * d.esc);
  const c = Float32Array.from(new Uint8Array(bytes(d.c)), (v) => (v / 255) ** 2.2);
  g.setAttribute('position', new T.BufferAttribute(p, 3));
  g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bytes(d.n)), 3, true));
  g.setAttribute('color', new T.BufferAttribute(c, 3));
  g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(d.i)), 1));
  g.computeBoundingSphere();
  return (cache[nome] = g);
}

export const mat = (color, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: 0.5, ...o });
const pelo = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.72, sheen: 0.5, sheenRoughness: 0.5, sheenColor: 0xfff0d8 });
const brilhoPreto = mat(0x15100e, { roughness: 0.12, clearcoat: 1 });
const metal = mat(0xdfe5e6, { metalness: 0.9, roughness: 0.28 });
const vidro = () => mat(0xe9fbfb, { transparent: true, opacity: 0.24, roughness: 0.04, clearcoat: 1, depthWrite: false, side: T.DoubleSide, envMapIntensity: 1.6 });

const guarda = {}, uma = (nome, fazer) => (guarda[nome] ??= fazer()); // peças reaproveitadas
export function peca(g, m, x = 0, y = 0, z = 0, pai) {
  const o = new T.Mesh(g, m);
  o.position.set(x, y, z);
  o.castShadow = o.receiveShadow = true;
  pai?.add(o);
  return o;
}
const esfera = (r, a = 32) => new T.SphereGeometry(r, a, Math.round(a * 0.7));
const cil = (a, b, h, s = 40) => new T.CylinderGeometry(a, b, h, s);
const caixa = (x, y, z, r = 0.05) => new RoundedBoxGeometry(x, y, z, 4, r);
const tubo = (pts, r, n = 24) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), n, r, 8);

export function cao({ coleira = 0x0f8a25 } = {}) {
  const g = new T.Group(), cabeca = new T.Group(), cauda = new T.Group();
  peca(geo('caoCorpo'), pelo, 0, 0, 0, g);
  cabeca.position.set(0, 1.6, 0.2); cauda.position.set(0, 0.26, -0.58);
  peca(geo('caoCabeca'), pelo, 0, 0, 0, cabeca);
  peca(geo('caoCauda'), pelo, 0, 0, 0, cauda);
  cabeca.scale.setScalar(1.07); g.add(cabeca, cauda);
  const olhos = [1, -1].map((s) => {
    const o = new T.Group(); o.position.set(s * 0.148, 0.325, 0.335); o.rotation.y = s * 0.32;
    const e = peca(esfera(0.066), brilhoPreto, 0, 0, 0, o); e.scale.z = 0.7; e.castShadow = false;
    peca(esfera(0.017, 12), new T.MeshBasicMaterial({ color: 0xffffff }), 0.02, 0.026, 0.036, o).castShadow = false;
    cabeca.add(o); return o;
  });
  const nariz = peca(esfera(0.075), brilhoPreto, 0, 0.225, 0.652, cabeca); nariz.scale.set(1.1, 0.76, 0.66);
  const boca = mat(0x5d3420, { roughness: 0.7 });
  for (const s of [1, -1]) peca(tubo([[0, 0.16, 0.672], [s * 0.03, 0.106, 0.672], [s * 0.09, 0.095, 0.628], [s * 0.135, 0.13, 0.545]], 0.0085), boca, 0, 0, 0, cabeca).castShadow = false;
  const lingua = peca(esfera(0.05), mat(0xe8707a, { roughness: 0.4 }), 0, 0.055, 0.63, cabeca); lingua.scale.set(0.9, 1.25, 0.36);
  const col = new T.Group(); col.position.set(0, 1.41, 0.165); col.rotation.x = 0.3;
  peca(new T.TorusGeometry(0.262, 0.04, 16, 56), mat(coleira, { roughness: 0.4 }), 0, 0, 0, col).rotation.x = Math.PI / 2;
  const med = peca(cil(0.075, 0.075, 0.022), mat(0xffc83d, { metalness: 0.75, roughness: 0.25 }), 0, -0.1, 0.3, col); med.rotation.x = Math.PI / 2 - 0.25;
  g.add(col);
  return Object.assign(g, { partes: { cabeca, cauda, olhos } });
}

export function gato() {
  const g = new T.Group(), cabeca = new T.Group();
  peca(geo('gatoCorpo'), pelo, 0, 0, 0, g);
  cabeca.position.set(0, 1.1, 0.08); g.add(cabeca);
  peca(geo('gatoCabeca'), pelo, 0, 0, 0, cabeca);
  const iris = mat(0xb9d94c, { roughness: 0.15, clearcoat: 1 });
  const olhos = [1, -1].map((s) => {
    const o = new T.Group(); o.position.set(s * 0.108, 0.232, 0.244); o.rotation.y = s * 0.3;
    const e = peca(esfera(0.055), iris, 0, 0, 0, o); e.scale.z = 0.6; e.castShadow = false;
    const p = peca(esfera(0.032, 20), brilhoPreto, 0, 0, 0.021, o); p.scale.set(0.62, 1.25, 0.6); p.castShadow = false;
    peca(esfera(0.009, 10), new T.MeshBasicMaterial({ color: 0xffffff }), 0.014, 0.02, 0.038, o).castShadow = false;
    cabeca.add(o); return o;
  });
  const n = peca(esfera(0.024, 16), mat(0xe58f92, { roughness: 0.35 }), 0, 0.152, 0.335, cabeca); n.scale.set(1.15, 0.75, 0.7);
  const fio = new T.MeshBasicMaterial({ color: 0xffffff });
  for (const s of [1, -1]) for (const a of [-1, 0, 1])
    peca(tubo([[s * 0.09, 0.11 + a * 0.014, 0.315], [s * 0.21, 0.12 + a * 0.045, 0.33], [s * 0.33, 0.1 + a * 0.08, 0.29]], 0.0028, 8), fio, 0, 0, 0, cabeca).castShadow = false;
  const col = peca(new T.TorusGeometry(0.168, 0.026, 14, 48), mat(0xffc83d, { roughness: 0.4 }), 0, 1.03, 0.078, g); col.rotation.x = Math.PI / 2 + 0.2;
  return Object.assign(g, { partes: { cabeca, olhos } });
}

/** Cavalo e boi: corpo, cabeça móvel, olhos nas laterais e narinas */
function grande(id, pivo, { olho, narina, cilios }) {
  const g = new T.Group(), cabeca = new T.Group(); peca(geo(id + 'Corpo'), pelo, 0, 0, 0, g); cabeca.position.set(...pivo); g.add(cabeca); peca(geo(id + 'Cabeca'), pelo, 0, 0, 0, cabeca);
  const olhos = [1, -1].map((s) => {
    const o = new T.Group(); o.position.set(s * olho[0], olho[1], olho[2]); o.rotation.y = s * 0.85; const e = peca(esfera(0.07), brilhoPreto, 0, 0, 0, o); e.scale.z = 0.6; e.castShadow = false;
    peca(esfera(0.018, 12), new T.MeshBasicMaterial({ color: 0xffffff }), -s * 0.012, 0.028, 0.036, o).castShadow = false;
    const c = peca(new T.TorusGeometry(0.074, 0.012, 8, 20, Math.PI), cilios, 0, 0.004, 0.008, o); c.castShadow = false; cabeca.add(o); return o;
  });
  for (const s of [1, -1]) { const n = peca(esfera(0.034, 16), brilhoPreto, s * narina[0], narina[1], narina[2], cabeca); n.scale.set(0.8, 1.15, 0.5); n.rotation.z = s * 0.35; n.castShadow = false; }
  return Object.assign(g, { partes: { cabeca, olhos } });
}
export const cavalo = () => grande('cavalo', [0, 2.2, 0.36], { olho: [0.205, 0.3, 0.29], narina: [0.085, -0.225, 0.815], cilios: uma('cilioC', () => mat(0x3b2318)) });
export function boi() {
  const g = grande('boi', [0, 1.78, 0.42], { olho: [0.25, 0.245, 0.27], narina: [0.1, -0.145, 0.76], cilios: uma('cilioB', () => mat(0x5a4f50)) });
  return g;
}

export function pata(cor = 0xd6263c) {
  const g = new T.Group(), m = mat(cor, { roughness: 0.32, clearcoat: 0.7 });
  const e = (x, y, sx, sy, r) => { const o = peca(esfera(1, 48), m, x, y, 0, g); o.scale.set(sx, sy, 0.2); o.rotation.z = r; };
  e(0, 0.62, 0.34, 0.27, 0); e(-0.17, 0.53, 0.24, 0.2, 0.35); e(0.17, 0.53, 0.24, 0.2, -0.35);
  e(-0.47, 0.98, 0.14, 0.2, 0.45); e(-0.18, 1.24, 0.15, 0.23, 0.12); e(0.18, 1.24, 0.15, 0.23, -0.12); e(0.47, 0.98, 0.14, 0.2, -0.45);
  return g;
}

function rotulo(texto) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 176;
  const x = c.getContext('2d');
  x.fillStyle = '#fffdf8'; x.fillRect(0, 0, 512, 176);
  x.fillStyle = MARINHO; x.font = '700 62px "Gabarito Variable", sans-serif'; x.textBaseline = 'middle';
  const w = x.measureText(texto).width; if (w > 460) x.font = `700 ${Math.floor((62 * 460) / w)}px "Gabarito Variable", sans-serif`;
  x.fillText(texto, 26, 64);
  let p = 26; for (let i = 0; p < 480; i++) { const l = 3 + ((i * 7) % 5) * 2; if (i % 2 === 0) x.fillRect(p, 112, l, 44); p += l; }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.center.set(0.5, 0.5); t.rotation = -Math.PI / 2;
  return t;
}

const perfil = (r, h, base = r) => {
  const p = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI / 2; p.push(new T.Vector2(Math.sin(a) * r, base - Math.cos(a) * base)); }
  p.push(new T.Vector2(r, h)); return p;
};
// tampa e ranhuras em uma malha só: menos chamadas de desenho
/** Tubo de coleta. camadas: [altura relativa, cor][] de baixo para cima */
export function lamina(texto) {
  const g = new T.Group();
  const v = peca(caixa(0.42, 1.42, 0.035, 0.012), mat(0xd8f3f2, { transparent: true, opacity: 0.5, roughness: 0.05, clearcoat: 1 }), 0, 0.71, 0, g);
  v.castShadow = false;
  const t = rotulo(texto); t.rotation = 0;
  peca(caixa(0.422, 0.32, 0.04, 0.012), mat(0xff8a3c), 0, 1.28, 0, g);
  const e = new T.Mesh(new T.PlaneGeometry(0.38, 0.135), new T.MeshStandardMaterial({ map: t, roughness: 0.7 })); e.position.set(0, 1.28, 0.022); g.add(e);
  const s = peca(esfera(0.13), mat(0xb0407f, { transparent: true, opacity: 0.8 }), 0, 0.8, 0.02, g); s.scale.set(1, 1.5, 0.08); s.castShadow = false;
  return g;
}

export const SANGUE = 0xa3122a, PLASMA = 0xf2bf45, SORO = 0xf4c95d;

// ---- células
export const geoHemacia = (n = 26, voltas = 40) => {
  const p = []; const R = 0.3;
  const alt = (r) => { const q = (r / R) ** 2; return 0.5 * R * Math.sqrt(Math.max(0, 1 - q)) * (0.24 + 2.0 * q - 1.12 * q * q); };
  for (let i = 0; i <= n; i++) { const r = R * Math.sin((i / n) * Math.PI / 2); p.push(new T.Vector2(r, -alt(r))); }
  for (let i = n - 1; i >= 0; i--) { const r = R * Math.sin((i / n) * Math.PI / 2); p.push(new T.Vector2(r, alt(r))); }
  return new T.LatheGeometry(p, voltas);
};
const roxo = () => mat(0x5b2a86, { roughness: 0.45, clearcoat: 0.3 });
const membrana = (c, o = 0.36) => mat(c, { transparent: true, opacity: o, roughness: 0.2, clearcoat: 0.8, depthWrite: false });
export function leucocito(tipo) {
  const g = new T.Group();
  const bola = (r, x, y, z, m, sx = 1, sy = 1, sz = 1) => { const o = peca(esfera(r), m, x, y, z, g); o.scale.set(sx, sy, sz); return o; };
  if (tipo === 'neutrofilo') {
    bola(0.52, 0, 0, 0, membrana(0xf0b9d6, 0.42)); const n = roxo();
    bola(0.17, -0.2, 0.12, 0.1, n, 1.1, 0.9); bola(0.16, 0.02, 0.22, 0.1, n); bola(0.17, 0.2, 0.05, 0.1, n, 0.9, 1.15); bola(0.15, 0.06, -0.19, 0.1, n, 1.2, 0.9);
    peca(tubo([[-0.2, 0.12, 0.1], [0.02, 0.22, 0.1], [0.2, 0.05, 0.1], [0.06, -0.19, 0.1]], 0.055), n, 0, 0, 0, g);
  } else if (tipo === 'monocito') {
    bola(0.72, 0, 0, 0, membrana(0xb9b4e6, 0.45), 1.05, 0.95, 0.9);
    peca(new T.TorusGeometry(0.29, 0.17, 20, 40, Math.PI * 1.15), roxo(), -0.12, 0.05, 0.1, g).rotation.z = 0.9;
    const m = mat(0x26105e, { roughness: 0.5 }), c = new T.Group(); c.position.set(0.32, -0.26, 0.42);
    for (let i = 0; i < 26; i++) { const y = 1 - (i / 25) * 2, r = Math.sqrt(1 - y * y), a = i * 2.399; peca(esfera(0.036, 12), m, Math.cos(a) * r * 0.1, y * 0.1, Math.sin(a) * r * 0.1, c); }
    g.add(c); g.alvo = c;
  } else {
    bola(0.86, 0, 0, 0, membrana(0xc3b3e8, 0.42), 1.1, 0.95, 0.8); bola(0.4, 0.55, 0.36, 0, membrana(0xc3b3e8, 0.3));
    bola(0.3, -0.42, 0.22, 0.08, roxo(), 1.15, 0.95, 0.9);
    const corpo = mat(0xe4c9f2, { roughness: 0.4 }), n = mat(0x4a1a78), k = mat(0x2a0d50);
    for (let i = 0; i < 17; i++) {
      const a = i * 2.399, r = 0.14 + 0.108 * Math.sqrt(i), a2 = new T.Group();
      a2.position.set(0.2 + Math.cos(a) * r, -0.12 + Math.sin(a) * r * 0.85, 0.42 - r * 0.22); a2.rotation.z = a * 1.7;
      peca(esfera(0.07, 18), corpo, 0, 0, 0, a2).scale.set(1.35, 0.9, 0.8);
      peca(esfera(0.034, 12), n, -0.028, 0, 0.044, a2); const b = peca(cil(0.01, 0.01, 0.055, 8), k, 0.042, 0, 0.05, a2); b.rotation.z = 0.3;
      g.add(a2);
    }
  }
  return g;
}
/** Plaqueta: fragmento pequeno e irregular */
export const geoPlaqueta = () => { const g = new T.IcosahedronGeometry(0.1, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.22 * Math.sin(x * 38 + 1) * Math.cos(y * 33) + 0.1 * Math.sin(z * 60); p.setXYZ(i, x * k * 1.25, y * k * 0.95, z * k * 0.6); } g.computeVertexNormals(); return g; };

// ---- cão por dentro
export function caoRaioX() {
  const g = new T.Group();
  const pele = new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { cor: { value: new T.Color(0x7fe3dc) } },
    vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 cor;varying vec3 n,v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float a=.1+1.05*pow(f,1.5);gl_FragColor=vec4(cor*a,a*.7);}',
  });
  // grava só a profundidade da pele, para não somar as faces de trás
  const prof = new T.Mesh(geo('caoPe'), new T.MeshBasicMaterial({ colorWrite: false, transparent: true })); prof.renderOrder = 5; g.add(prof);
  const casca = new T.Mesh(geo('caoPe'), pele); casca.renderOrder = 6; g.add(casca);
  const osso = mat(0xd9f2ee, { transparent: true, opacity: 0.62, roughness: 0.6, emissive: 0x3f8f8a, emissiveIntensity: 0.5 });
  const o = (pts, r) => { const m = peca(tubo(pts, r), osso, 0, 0, 0, g); m.castShadow = false; };
  const col = new T.CatmullRomCurve3([[1.0, 1.82, 0], [0.82, 1.62, 0], [0.55, 1.42, 0], [0.1, 1.43, 0], [-0.45, 1.41, 0], [-0.9, 1.36, 0], [-1.22, 1.47, 0]].map((p) => new T.Vector3(...p)));
  for (let i = 0; i <= 30; i++) { const p = col.getPoint(i / 30), v = peca(caixa(0.05, 0.075, 0.09, 0.018), osso, p.x, p.y, p.z, g); v.castShadow = false; v.rotation.z = Math.atan2(col.getTangent(i / 30).y, -col.getTangent(i / 30).x) * -1; }
  for (let i = 0; i < 8; i++) for (const s of [1, -1]) { const x = 0.52 - i * 0.095, d = 0.245 - Math.abs(i - 3) * 0.008; o([[x, 1.41, 0], [x - 0.02, 1.3, s * d], [x + 0.01, 1.06, s * (d + 0.01)], [x + 0.07, 0.86 + i * 0.012, s * 0.08]], 0.013); }
  peca(esfera(0.2), osso, 1.07, 1.98, 0, g).scale.set(1.05, 0.9, 0.8); o([[1.2, 1.92, 0], [1.5, 1.86, 0]], 0.065);
  const orgao = (id, cor) => { const x = new T.Group(); x.userData.id = id; x.cor = new T.Color(cor); x.mat = mat(cor, { roughness: 0.35, clearcoat: 0.6, emissive: cor, emissiveIntensity: 0.25 }); g.add(x); return x; };
  const fig = orgao('figado', 0xb5382c);
  for (const [x, y, z, a, b, c, r] of [[0.06, 1.13, 0.06, 0.15, 0.2, 0.14, 0.2], [0.0, 1.05, -0.08, 0.14, 0.18, 0.12, 0.1], [-0.09, 1.02, 0.1, 0.13, 0.14, 0.1, -0.3], [0.14, 1.2, -0.04, 0.09, 0.13, 0.13, 0]]) { const m = peca(esfera(1), fig.mat, x, y, z, fig); m.scale.set(a, b, c); m.rotation.z = r; }
  const rins = orgao('rins', 0xe0568a);
  for (const [x, z] of [[-0.36, 0.14], [-0.28, -0.14]]) { const m = peca(new T.TorusGeometry(0.05, 0.058, 20, 32, Math.PI), rins.mat, x, 1.27, z, rins); m.scale.set(1.25, 1.1, 0.95); m.rotation.z = 0; for (const s of [1, -1]) peca(esfera(0.058, 20), rins.mat, x + s * 0.0625, 1.27, z, rins).scale.set(1.25, 1.1, 0.95); }
  const tir = orgao('tireoide', 0xffc83d);
  for (const s of [1, -1]) { const m = peca(esfera(1), tir.mat, 0.94, 1.55, s * 0.085, tir); m.scale.set(0.055, 0.1, 0.045); m.rotation.z = -0.7; }
  const area = new T.Mesh(esfera(0.17, 12), new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false, transparent: true })); area.position.set(0.94, 1.55, 0); tir.add(area);
  const med = orgao('medula', 0xff6b4a);
  for (const s of [1, -1]) {
    for (const [a, b] of [[[-0.74, 1.06, s * 0.19], [-0.94, 0.52, s * 0.19]], [[0.55, 0.98, s * 0.19], [0.5, 0.56, s * 0.18]]]) { peca(tubo([a, b], 0.032), med.mat, 0, 0, 0, med); peca(esfera(0.055, 18), med.mat, ...a, med); peca(esfera(0.052, 18), med.mat, ...b, med); }
    o([[-0.94, 0.5, s * 0.19], [-0.9, 0.1, s * 0.19]], 0.026); o([[0.5, 0.54, s * 0.18], [0.52, 0.1, s * 0.18]], 0.026);
  }
  return Object.assign(g, { orgaos: [fig, rins, tir, med] });
}

// ---- relógio
export function relogio() {
  const g = new T.Group();
  const aro = peca(new T.TorusGeometry(1.28, 0.12, 24, 96), mat(0x0f8a25, { roughness: 0.3, clearcoat: 0.6 }), 0, 0, 0.02, g); aro.castShadow = true;
  peca(cil(1.26, 1.26, 0.1, 96), mat(0xffffff, { roughness: 0.6 }), 0, 0, -0.04, g).rotation.x = Math.PI / 2;
  const arco = (de, ate, cor) => {
    const s = new T.Shape(), a = Math.PI / 2 - (de / 12) * Math.PI * 2, b = Math.PI / 2 - (ate / 12) * Math.PI * 2;
    s.absarc(0, 0, 1.12, a, b, true); s.absarc(0, 0, 0.74, b, a, false);
    peca(new T.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, curveSegments: 48 }), mat(cor, { roughness: 0.4 }), 0, 0, 0.012, g);
  };
  arco(8, 11, 0xb4d334); arco(1, 5, 0xb4d334);
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d');
  x.fillStyle = MARINHO; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 92px "Gabarito Variable", sans-serif';
  for (let h = 1; h <= 12; h++) { const a = (h / 12) * Math.PI * 2; x.fillText(h, 512 + Math.sin(a) * 372, 518 - Math.cos(a) * 372); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
  const n = new T.Mesh(new T.PlaneGeometry(2.56, 2.56), new T.MeshBasicMaterial({ map: t, transparent: true })); n.position.z = 0.082; g.add(n);
  const pont = (l, w, z, cor) => { const p = new T.Group(); peca(caixa(w, l, 0.035, 0.016), mat(cor, { roughness: 0.35 }), 0, l / 2 - 0.1, z, p); g.add(p); return p; };
  const hora = pont(0.72, 0.085, 0.13, 0x14185c), minuto = pont(1.02, 0.055, 0.18, 0x14185c), seg = pont(1.08, 0.02, 0.22, 0xd6263c);
  peca(cil(0.075, 0.075, 0.22), mat(0xd6263c, { clearcoat: 1 }), 0, 0, 0.15, g).rotation.x = Math.PI / 2;
  return Object.assign(g, { ponteiros: { hora, minuto, seg } });
}

export function pino() {
  const g = new T.Group(), p = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40; let r, y; if (t < 0.5) { const u = t / 0.5; y = u * 0.95; r = 0.03 + 0.545 * Math.sin((u * Math.PI) / 2) ** 1.25; } else { const a = ((t - 0.5) / 0.5) * Math.PI / 2; y = 0.95 + Math.sin(a) * 0.575; r = 0.575 * Math.cos(a); } p.push(new T.Vector2(Math.max(r, 0.0001), y)); }
  peca(new T.LatheGeometry(p, 64), mat(0x1b2180, { roughness: 0.25, clearcoat: 1 }), 0, 0, 0, g);
  const d = peca(cil(0.3, 0.3, 0.08, 48), mat(0xffffff, { roughness: 0.4 }), 0, 1.0, 0.54, g); d.rotation.x = Math.PI / 2;
  const f = pata(0x0f8a25); f.scale.setScalar(0.24); f.position.set(0, 0.8, 0.58); g.add(f);
  return g;
}

// ---- tubo gigante, o personagem principal da rolagem
export const TG = { r: 0.46, h: 3.5 };
const cores = {};
/** Etiqueta com o nome da área, lida ao longo do tubo */
export function etiqueta(nome, cor, corTexto = '#ffffff') {
  if (cores[nome]) return cores[nome];
  const W = 720, H = 1600, k = G.leve ? 0.6 : 1, c = document.createElement('canvas'); c.width = W * k; c.height = H * k;
  const x = c.getContext('2d'); x.scale(k, k); const f = (p, t) => `${p} ${t}px "Gabarito Variable", sans-serif`;
  x.translate(W, 0); x.rotate(Math.PI / 2);
  x.fillStyle = '#fffdf8'; x.fillRect(0, 0, H, W); x.fillStyle = cor; x.fillRect(0, 0, H, 470);
  x.fillStyle = corTexto; x.textBaseline = 'alphabetic';
  let t = 330; x.font = f(900, t); const l = x.measureText(nome).width; if (l > H - 120) { t = Math.floor((t * (H - 120)) / l); x.font = f(900, t); }
  x.fillText(nome, 56, 250 + t * 0.34);
  nomeMarca(x, 56, 546, 420); x.fillStyle = MARINHO;
  x.font = f(600, 46); x.fillText('Laboratório veterinário', 520, 575); x.fillText('Três Lagoas, MS', 520, 632);
  let p = 1110; for (let i = 0; p < H - 60; i++) { const e = 5 + ((i * 7) % 5) * 4; if (i % 2 === 0) x.fillRect(p, 520, e, 130); p += e; }
  const m = new T.CanvasTexture(c); m.colorSpace = T.SRGBColorSpace; m.anisotropy = 8;
  return (cores[nome] = m);
}
function geoTampaGigante(r, h) {
  const p = [cil(r * 1.2, r * 1.24, 0.62, 72).translate(0, h + 0.13, 0), cil(r * 1.1, r * 1.2, 0.06, 72).translate(0, h + 0.47, 0), cil(r * 1.3, r * 1.3, 0.09, 72).translate(0, h - 0.2, 0)];
  for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; p.push(new T.CapsuleGeometry(r * 0.045, 0.44, 3, 8).rotateY(-a).translate(Math.cos(a) * r * 1.225, h + 0.14, Math.sin(a) * r * 1.225)); }
  return mergeGeometries(p.map((q) => (q.index ? q.toNonIndexed() : q)));
}
export function tuboGigante() {
  const g = new T.Group(), { r, h } = TG, eixo = new T.Group(); eixo.position.y = -h * 0.56; g.add(eixo);
  const v = peca(uma('vidro', () => new T.LatheGeometry(perfil(r, h), 72)), mat(0xf2ffff, { transparent: true, opacity: 0.2, roughness: 0.03, clearcoat: 1, clearcoatRoughness: 0.02, depthWrite: false, side: T.DoubleSide, envMapIntensity: 2.2 }), 0, 0, 0, eixo); v.castShadow = false; v.renderOrder = 3;
  const ri = r * 0.9, ml = () => mat(0xffffff, { roughness: 0.16, clearcoat: 0.8 });
  const fundo = peca(uma('fundo', () => new T.SphereGeometry(ri, 56, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)), ml(), 0, r, 0, eixo);
  const cam = [fundo.material, ml(), ml()].map((m) => peca(uma('camada', () => cil(ri, ri, 1, 56)), m, 0, 0, 0, eixo));
  const mt = mat(0xffffff, { roughness: 0.36, clearcoat: 0.45 }); peca(uma('tampa', () => geoTampaGigante(r, h)), mt, 0, 0, 0, eixo);
  const me = new T.MeshPhysicalMaterial({ roughness: 0.55, clearcoat: 0.25 });
  const e = peca(uma('rotulo', () => new T.CylinderGeometry(r * 1.012, r * 1.012, 2.24, 64, 1, true, -1.15, 2.3)), me, 0, h * 0.545, 0, eixo); e.castShadow = false;
  // alturas em unidades da cena; cores são THREE.Color
  const nivel = (hv, hb, hs, cv, cb, cs) => {
    let y = r; [[Math.max(hv - r, 0.001), cv], [hb, cb], [hs, cs]].forEach(([a, c], i) => { const o = cam[i]; o.visible = a > 0.004; o.scale.y = Math.max(a, 0.001); o.position.y = y + a / 2; y += a; o.material.color.copy(c); });
  };
  return Object.assign(g, { eixo, nivel, tampa: mt, papel: me, etiquetaMalha: e });
}

/** Mostrador no chão, com marcas de grau */
export function mostrador(cor = 0x8fe3dc) {
  const g = new T.Group(), p = [];
  for (let i = 0; i < 120; i++) { const a = (i / 120) * Math.PI * 2, r1 = 1.86, r2 = i % 10 ? 1.95 : 2.1; p.push(Math.cos(a) * r1, 0, Math.sin(a) * r1, Math.cos(a) * r2, 0, Math.sin(a) * r2); }
  const b = new T.BufferGeometry(); b.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  g.add(new T.LineSegments(b, new T.LineBasicMaterial({ color: cor, transparent: true, opacity: 0.75 })));
  const d = new T.Mesh(new T.CylinderGeometry(1.75, 1.75, 0.05, 96), mat(0x1d2670, { roughness: 0.85, envMapIntensity: 0.4 })); d.position.y = -0.04; d.receiveShadow = true; g.add(d);
  return g;
}

/** Base onde cada tubo da fila fica apoiado */
export const pote = () => peca(uma('pote', () => new T.LatheGeometry([[0, 0], [0.62, 0], [0.7, 0.05], [0.72, 0.12], [0.63, 0.5], [0.6, 0.56], [0.54, 0.56], [0.52, 0.5], [0.52, 0.1], [0, 0.1]].map((v) => new T.Vector2(...v)), 56)), uma('matPote', () => mat(0xfffdf8, { roughness: 0.4, clearcoat: 0.4 })));

/** O nome do laboratório em letras enormes, atrás do tubo */
export function nomeGigante() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 832; marca(c.getContext('2d'), 4, 4, 2040);
  const t = new T.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = T.SRGBColorSpace; return new T.Mesh(new T.PlaneGeometry(1, 832 / 2048), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, toneMapped: false }));
}

function desenhaPata(x, cx, cy, r, cor) { x.fillStyle = cor; for (const [a, b, c, d] of [[0, 0.32, 0.62, 0.5], [-0.72, -0.2, 0.24, 0.32], [-0.27, -0.62, 0.25, 0.35], [0.27, -0.62, 0.25, 0.35], [0.72, -0.2, 0.24, 0.32]]) { x.beginPath(); x.ellipse(cx + a * r, cy + b * r, c * r, d * r, a * 0.4, 0, 7); x.fill(); } }
/** Crachá da equipe. Sem nome informado, sai marcado como provisório. */
export function cracha({ nome, funcao, cor, corTexto = '#ffffff' }) {
  const face = (verso) => {
    const c = document.createElement('canvas'), W = (c.width = 640), H = (c.height = 880), x = c.getContext('2d'), f = (p, t) => { x.font = `${p} ${t}px "Gabarito Variable", sans-serif`; }; x.textAlign = 'center';
    x.fillStyle = verso ? cor : '#fffdf8'; x.fillRect(0, 0, W, H);
    if (verso) { desenhaPata(x, W / 2, H / 2, 170, corTexto); nomeMarca(x, 130, H - 190, W - 260, corTexto); }
    else {
      x.fillStyle = cor; x.fillRect(0, 0, W, 235); nomeMarca(x, 85, 90, W - 170, corTexto); x.fillStyle = cor; x.beginPath(); x.arc(W / 2, 425, 135, 0, 7); x.fill(); desenhaPata(x, W / 2, 432, 78, corTexto);
      x.fillStyle = MARINHO; const linhas = nome ? nome.split(' ') : ['Nome', 'a confirmar'], meio = Math.ceil(linhas.length / 2), l = nome ? [linhas.slice(0, meio).join(' '), linhas.slice(meio).join(' ')] : linhas; f(900, 72); x.fillText(l[0], W / 2, 655); x.fillText(l[1], W / 2, 727); f(500, 42); x.fillText(funcao || 'Função a confirmar', W / 2, 800);
    }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return new T.MeshPhysicalMaterial({ map: t, roughness: 0.42, clearcoat: 0.55 });
  };
  const g = new T.Group(), placa = new T.Group(); g.add(placa); peca(caixa(1.2, 1.64, 0.05, 0.02), mat(0xffffff, { roughness: 0.3, clearcoat: 0.8 }), 0, -0.98, 0, placa);
  for (const s of [1, -1]) { const p = new T.Mesh(new T.PlaneGeometry(1.14, 1.568), face(s < 0)); p.position.set(0, -0.98, s * 0.0262); p.rotation.y = s < 0 ? Math.PI : 0; p.receiveShadow = true; placa.add(p); }
  peca(caixa(0.2, 0.24, 0.07, 0.03), metal, 0, -0.1, 0, placa); peca(new T.TorusGeometry(0.075, 0.018, 10, 28), metal, 0, 0.06, 0, g);
  const fita = mat(cor, { roughness: 0.7 }); for (const s of [1, -1]) { const f = peca(caixa(0.12, 7, 0.018, 0.006), fita, s * 0.24, 3.55, -0.01 * s, g); f.rotation.z = -s * 0.066; }
  return Object.assign(g, { placa });
}

/** Quarteirão ilustrativo sob o pino do mapa */
export function quarteirao() {
  const g = new T.Group(), rua = mat(0xfff6e2, { roughness: 0.9 }); peca(caixa(4.4, 0.2, 3.3, 0.09), mat(0x9ed9b4, { roughness: 0.8 }), 0, -0.1, 0, g);
  peca(caixa(4.36, 0.02, 0.5, 0.008), rua, 0, 0.008, 0.35, g); peca(caixa(0.5, 0.02, 3.26, 0.008), rua, 0.95, 0.01, 0, g);
  const casa = (x, z, l, a, p, c, t) => { peca(caixa(l, a, p, 0.05), mat(c), x, a / 2, z, g); peca(caixa(l + 0.08, 0.09, p + 0.08, 0.035), mat(t), x, a + 0.03, z, g); peca(caixa(0.16, 0.26, 0.03, 0.01), mat(t), x - l * 0.22, 0.13, z + p / 2 + 0.005, g); };
  casa(-1.6, -0.75, 0.75, 0.62, 0.7, 0xfffdf8, 0x0f8a25); casa(-0.62, -0.95, 0.7, 0.85, 0.62, 0xe3f0a3, 0x14185c); casa(1.68, -0.85, 0.72, 0.55, 0.75, 0xcfa6ea, 0x4a2168); casa(1.7, 1.12, 0.7, 0.7, 0.55, 0x9fd6f5, 0x0d4f7d);
  for (const [x, z, e] of [[-2, 0.95, 1], [-1.62, 1.3, 0.7], [0.45, -1.3, 0.8], [0.35, -0.55, 0.6], [2, 0.75, 0.55]]) { peca(cil(0.04 * e, 0.05 * e, 0.3 * e, 10), mat(0x8a5a34), x, 0.15 * e, z, g); peca(esfera(0.24 * e, 20), mat(0x1f8f5a, { roughness: 0.8 }), x, 0.44 * e, z, g); }
  return g;
}

/** Estúdio de luz: caixas difusas que desenham os reflexos no vidro e no plástico */
export function estudio() {
  const c = new T.Scene(), sala = new T.Mesh(new T.BoxGeometry(12, 9, 12), new T.MeshBasicMaterial({ color: new T.Color(0.62, 0.62, 0.64), side: T.BackSide })); c.add(sala);
  const luz = (l, a, x, y, z, f, cor = [1, 1, 1]) => { const m = new T.Mesh(new T.PlaneGeometry(l, a), new T.MeshBasicMaterial({ color: new T.Color(...cor).multiplyScalar(f), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); c.add(m); };
  luz(6, 5, 0, 4.4, 1, 6.5); luz(1.5, 7, -5.6, 0.6, 2.4, 13, [1, 0.97, 0.92]); luz(0.7, 7, 5.6, 0.6, 1.2, 9, [0.94, 0.98, 1]); luz(5, 1.2, 0, 0.8, 5.8, 1.6); luz(9, 9, 0, -4.4, 0, 0.42, [1, 0.94, 0.88]);
  return c;
}
