// Peças do laboratório: tubo de coleta, lâmina, rotor, células, crachás, relógio e maquete
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { G } from './base.js';
import { injetar, liquido, mat, organico, papel, plastico, relevoTecido, vidro, vidroFino } from './materiais.js';
import { malha } from './celulas.js';
import { folha as folhaMarca, nome as nomeMarca } from './marca.js';
export { mat };

export const TINTA = '#15191c', TEAL = '#0b6e75', AMARELO = '#ffc83d';
const guarda = {}, uma = (nome, fazer) => (guarda[nome] ??= fazer()); // peças reaproveitadas entre as cenas
export function peca(g, m, x = 0, y = 0, z = 0, pai) { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; pai?.add(o); return o; }
const esfera = (r, a = 32) => new T.SphereGeometry(r, a, Math.round(a * 0.7)), cil = (a, b, h, s = 40) => new T.CylinderGeometry(a, b, h, s), caixa = (x, y, z, r = 0.05) => new RoundedBoxGeometry(x, y, z, 4, r);
const torno = (pts, n = 72) => new T.LatheGeometry(pts.map((p) => new T.Vector2(...p)), n);
const semente = (n) => () => (n = (n * 16807) % 2147483647) / 2147483647;
const tela = (w, h, f, k = 1) => { const c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const x = c.getContext('2d'); x.scale(k, k); f(x, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
const fonte = (p, t) => `${p} ${t}px "Instrument Sans Variable", sans-serif`;
const metalEscovado = () => uma('escovado', () => mat(0xb9bec2, { metalness: 1, roughness: 0.3 })), metalEscuro = () => uma('escuro', () => mat(0x34383c, { metalness: 0.85, roughness: 0.36, clearcoat: 0.2, clearcoatRoughness: 0.4 })), borracha = () => uma('borracha', () => mat(0x858a8c, { roughness: 0.8 }));

/* ---------- tubo de coleta ---------- */
export const TG = { r: 0.46, h: 3.5 };
const RI = TG.r * 0.895, codigo = (x, p, y, fim, alt) => { for (let i = 0; p < fim; i++) { const e = 3 + ((i * 7) % 5) * 2.4; if (i % 2 === 0) x.fillRect(p, y, e, alt); p += e; } };
const rotulos = {};
/** Etiqueta adesiva impressa, lida ao longo do tubo */
export function etiqueta(nome, cor, corTexto = '#ffffff') {
  return (rotulos[nome] ??= tela(720, 1600, (x, W, H) => {
    x.translate(W, 0); x.rotate(Math.PI / 2); x.beginPath(); x.roundRect(3, 3, H - 6, W - 6, 30); x.clip(); x.fillStyle = '#fbf8f1'; x.fillRect(0, 0, H, W); x.fillStyle = cor; x.fillRect(0, 0, H, 420);
    x.fillStyle = corTexto; let t = 300; x.font = fonte(700, t); const l = x.measureText(nome).width; if (l > H - 130) { t = Math.floor((t * (H - 130)) / l); x.font = fonte(700, t); } x.fillText(nome, 60, 218 + t * 0.34);
    nomeMarca(x, 60, 470, 372); x.fillStyle = TINTA; x.font = fonte(700, 37); x.fillText('Laboratório veterinário', 60, 614); x.fillText('Três Lagoas, MS', 60, 658);
    x.font = fonte(700, 36); x.strokeStyle = 'rgba(21,25,28,.7)'; x.lineWidth = 3.5; ['Paciente', 'Espécie', 'Coleta'].forEach((c, i) => { const y = 508 + i * 66; x.fillText(c, 520, y); x.beginPath(); x.moveTo(680, y + 6); x.lineTo(1010, y + 6); x.stroke(); });
    codigo(x, 1080, 468, 1525, 150); x.strokeStyle = 'rgba(21,25,28,.18)'; x.lineWidth = 2; x.strokeRect(28, 446, H - 56, W - 474);
  }, G.leve ? 0.6 : 1));
}
/** Papel com duas estampas: a nova se revela ao longo do tubo quando a área muda */
function materialEtiqueta() {
  const m = papel({ alphaTest: 0.5 }), u = { mapB: { value: null }, troca: { value: 0 } };
  injetar(m, 'rotulo', (s) => { Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D mapB; uniform float troca;').replace('#include <map_fragment>', 'vec4 ea=texture2D(map,vMapUv), eb=texture2D(mapB,vMapUv); diffuseColor*=mix(ea,eb,smoothstep(0.,.12,troca*1.12-(1.-vMapUv.y)));'); });
  return Object.assign(m, { u, estampa(t) { this.map = u.mapB.value = t; u.troca.value = 0; }, proxima(t) { if (u.troca.value > 0.5) this.map = u.mapB.value; u.mapB.value = t; u.troca.value = 0; } });
}
/** Tampa de plástico injetado: aba, estrias finas, anel chanfrado e furo central */
function geoTampa(r, h) {
  const P = [[1.02, -0.37], [1.16, -0.37], [1.19, -0.362], [1.2, -0.345], [1.2, -0.275], [1.19, -0.258], [1.165, -0.25], [1.13, -0.245], [1.122, -0.23, 1], [1.12, -0.2, 1], [1.116, 0, 1], [1.112, 0.2, 1], [1.108, 0.31, 1], [1.108, 0.335, 0.6], [1.112, 0.35], [1.14, 0.356], [1.148, 0.368], [1.146, 0.455], [1.13, 0.49], [1.1, 0.51], [1.06, 0.516], [0.68, 0.516], [0.63, 0.512], [0.595, 0.495], [0.58, 0.465], [0.57, 0.3], [0.565, 0.16]];
  const e = 48, n = e * (G.leve ? 5 : 8), pos = [], idx = []; for (const [a, y, w = 0] of P) for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2, c = 0.5 + 0.5 * Math.cos(t * e), R = r * (a + w * 0.045 * Math.min(1, c * 1.7)); pos.push(Math.cos(t) * R, h + y, Math.sin(t) * R); }
  for (let j = 0; j < P.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + ((i + 1) % n); idx.push(a, a + n, b, b, a + n, b + n); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(pos.flatMap((v, i) => (i % 3 === 0 ? [v * 3 + pos[i + 1], pos[i + 1] * 2] : [])), 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const geoRolha = (r, h) => torno([[0, h - 0.5], [r * 0.7, h - 0.5], [r * 0.86, h - 0.47], [r * 0.885, h - 0.42], [r * 0.885, h + 0.1], [r * 0.56, h + 0.12], [r * 0.55, h + 0.36], [r * 0.5, h + 0.385], [r * 0.42, h + 0.36], [r * 0.3, h + 0.27], [0, h + 0.24]], 48);
/** Fundo arredondado, parede e superfície do líquido em uma malha só (a altura é calculada na placa de vídeo) */
function geoLiquido() {
  const n = G.leve ? 40 : 64, pos = [], nor = [], parte = [], idx = [], anel = (R, y, nr, ny, p) => { for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI * 2; pos.push(Math.cos(t) * R, y, Math.sin(t) * R); nor.push(Math.cos(t) * nr, ny, Math.sin(t) * nr); parte.push(p); } }, liga = (de, ate) => { for (let j = de; j < ate; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); } };
  for (let j = 0; j <= 14; j++) { const a = (j / 14) * Math.PI / 2; anel(Math.sin(a) * RI, RI - Math.cos(a) * RI, Math.sin(a), -Math.cos(a), 0); } for (let j = 0; j <= 24; j++) anel(RI, j / 24, 1, 0, 1); for (let j = 0; j <= 18; j++) anel(RI * (1 - (j / 18) ** 1.8), 0, 0, 1, 2);
  liga(0, 14); liga(15, 39); liga(40, 58); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('parte', new T.Float32BufferAttribute(parte, 1)); g.setIndex(idx); g.boundingSphere = new T.Sphere(new T.Vector3(0, TG.h / 2, 0), TG.h); return g;
}
const arco = (r, h, n = 14) => [...Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI / 2; return [Math.sin(a) * r, r - Math.cos(a) * r]; }), [r, h * 0.35], [r, h * 0.7], [r, h - 0.02], [r * 0.985, h], [r * 0.93, h], [r * 0.915, h - 0.02], [r * 0.915, h - 0.6]];
const qv = new T.Quaternion(), cima = new T.Vector3();
/** refrata: vidro com transmissão real. Só funciona em cenas que desenham o próprio fundo. */
export function tuboGigante({ refrata = false } = {}) {
  const g = new T.Group(), { r, h } = TG, eixo = new T.Group(); eixo.position.y = -h * 0.56; g.add(eixo);
  const real = refrata && !G.leve, v = peca(uma('vidro', () => torno(arco(r, h), 96)), uma('mv' + real, () => (real ? vidro() : vidroFino({}, 0.035, 0.5))), 0, 0, 0, eixo); v.castShadow = false; v.receiveShadow = false; v.renderOrder = 3;
  const ml = liquido(), liq = peca(uma('liquido', geoLiquido), ml, 0, r - RI, 0, eixo); ml.u.raio.value = RI; liq.receiveShadow = false;
  const mt = plastico(0xffffff), tampa = peca(uma('tampa', () => geoTampa(r, h)), mt, 0, 0, 0, eixo); peca(uma('rolha', () => geoRolha(r, h)), borracha(), 0, 0, 0, eixo);
  const me = materialEtiqueta(), e = peca(uma('rotulo', () => new T.CylinderGeometry(r * 1.014, r * 1.014, 2.0, 64, 1, true, -0.95, 1.9)), me, 0, h * 0.545, 0, eixo); e.castShadow = false;
  const incl = ml.u.incl.value, vel = new T.Vector2(), alvo = new T.Vector2(); let pronto = false;
  return Object.assign(g, { eixo, tampa: mt, papel: me, etiquetaMalha: e, tampaMalha: tampa, liquido: ml,
    // alturas em unidades da cena; cores são THREE.Color
    nivel(hv, hb, hs, cv, cb, cs) { const b = r - RI; ml.u.alt.value.set(hv - b, hv + hb - b, hv + hb + hs - b); ml.u.ca.value.copy(cv); ml.u.cb.value.copy(cb); ml.u.cc.value.copy(cs); },
    /** A superfície procura ficar na horizontal, com atraso e amortecimento de líquido de verdade */
    assentar(dt) {
      liq.getWorldQuaternion(qv).invert(); cima.set(0, 1, 0).applyQuaternion(qv); const y = Math.max(0.3, Math.abs(cima.y)); alvo.set(-cima.x / y, -cima.z / y); if (!pronto || !dt) { incl.copy(alvo); vel.set(0, 0); pronto = true; return; }
      for (const k of ['x', 'y']) { vel[k] += (-95 * (incl[k] - alvo[k]) - 7.5 * vel[k]) * dt; incl[k] += vel[k] * dt; incl[k] = Math.min(3.2, Math.max(-3.2, incl[k])); }
    } });
}

/* ---------- lâmina de citologia ---------- */
const esfregaco = () => uma('esfregaco', () => tela(420, 900, (x, W, H) => {
  const r = semente(23), g = x.createLinearGradient(0, H * 0.94, 0, H * 0.08); g.addColorStop(0, 'rgba(146,62,128,.78)'); g.addColorStop(0.45, 'rgba(176,86,150,.55)'); g.addColorStop(0.85, 'rgba(196,120,172,.22)'); g.addColorStop(1, 'rgba(200,130,180,0)');
  x.beginPath(); x.moveTo(74, H - 60); x.bezierCurveTo(40, H * 0.6, 60, H * 0.28, 120, 130); x.bezierCurveTo(180, 40, 260, 60, 306, 140); x.bezierCurveTo(364, H * 0.3, 380, H * 0.62, 344, H - 56); x.bezierCurveTo(260, H - 30, 150, H - 34, 74, H - 60); x.fillStyle = g; x.fill(); x.save(); x.clip();
  for (let i = 0; i < 2600; i++) { const y = H * (0.06 + 0.9 * r() ** 0.8), a = 0.1 + r() * 0.35; x.fillStyle = r() < 0.12 ? `rgba(72,28,110,${a + 0.2})` : `rgba(150,50,100,${a * 0.6})`; x.beginPath(); x.arc(r() * W, y, 0.8 + r() * 2.1, 0, 7); x.fill(); } x.restore();
}));
export function lamina(texto, { refrata = false } = {}) {
  const g = new T.Group(), real = refrata && !G.leve, v = peca(uma('laminaG', () => caixa(0.42, 1.36, 0.024, 0.008)), uma('ml' + real, () => (real ? vidro() : vidroFino({}, 0.12, 0.4))), 0, 0.69, 0, g); v.castShadow = false; v.renderOrder = 3;
  peca(uma('fosco', () => caixa(0.4215, 0.33, 0.0252, 0.008)), uma('foscoM', () => papel({ color: 0xee7326 })), 0, 1.206, 0, g);
  const e = new T.Mesh(new T.PlaneGeometry(0.39, 0.165), papel({ map: tela(512, 216, (x) => { x.fillStyle = '#fbf8f1'; x.beginPath(); x.roundRect(4, 4, 504, 208, 18); x.fill(); x.fillStyle = TINTA; x.font = fonte(700, 88); x.textBaseline = 'middle'; x.fillText(texto, 30, 72, 452); codigo(x, 32, 132, 480, 52); }), alphaTest: 0.5 })); e.position.set(0, 1.2, 0.0131); g.add(e);
  const s = new T.Mesh(new T.PlaneGeometry(0.38, 0.92), mat(0xffffff, { map: esfregaco(), transparent: true, roughness: 0.55, depthWrite: false })); s.position.set(0, 0.52, 0.0135); s.renderOrder = 4; g.add(s);
  return g;
}

/* ---------- rotor da centrífuga ---------- */
export function rotor(n = 8) {
  const g = new T.Group(), gira = new T.Group(); g.add(gira); const corpo = peca(torno([[0, 0.34], [0.2, 0.34], [0.3, 0.31], [0.34, 0.24], [0.4, 0.2], [0.75, 0.16], [0.82, 0.12], [1.62, -0.18], [1.74, -0.2], [1.8, -0.24], [1.82, -0.32], [1.82, -0.62], [1.78, -0.7], [1.66, -0.74], [0, -0.74]].reverse(), 128), metalEscuro(), 0, 0, 0, gira);
  peca(new T.TorusGeometry(1.79, 0.022, 14, 128).rotateX(Math.PI / 2), metalEscovado(), 0, -0.25, 0, gira); peca(cil(0.15, 0.17, 0.2, 6), metalEscovado(), 0, 0.42, 0, gira); peca(new T.TorusGeometry(0.25, 0.02, 12, 48).rotateX(Math.PI / 2), metalEscovado(), 0, 0.335, 0, gira);
  const f = 0.27, { r, h } = TG, o = new T.Object3D(), eixo = new T.Vector3(), corta = (y0, y1) => cil(RI, RI, (y1 - y0) * h, 28).translate(0, ((y0 + y1) / 2) * h, 0);
  const partes = [[new T.TorusGeometry(r * 1.3, r * 0.16, 12, 40).rotateX(Math.PI / 2).translate(0, h * 0.62, 0), metalEscovado()], [uma('vidro', () => torno(arco(r, h), 96)), vidroFino({}, 0.05, 0.4)], [corta(0.3, 0.6), mat(0x5a0a18, { roughness: 0.2 })], [corta(0.6, 0.625), mat(0xf0e2cb, { roughness: 0.5 })], [corta(0.625, 0.86), mat(0xe0a02e, { roughness: 0.12, emissive: 0x8a5200, emissiveIntensity: 0.35 })], [uma('tampa', () => geoTampa(r, h)), plastico(0xc8202e)], [uma('rolha', () => geoRolha(r, h)), borracha()]];
  for (const [geo, m] of partes) { const im = new T.InstancedMesh(geo, m, n); im.castShadow = im.receiveShadow = !m.transparent; if (m.transparent) im.renderOrder = 3; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; eixo.set(-Math.cos(a) * 0.52, 1, -Math.sin(a) * 0.52).normalize(); o.quaternion.setFromUnitVectors(o.up, eixo); o.position.set(Math.cos(a) * 1.5, -0.62, Math.sin(a) * 1.5); o.scale.setScalar(f); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } gira.add(im); }
  corpo.castShadow = false; return Object.assign(g, { gira });
}

/* ---------- microscópio da citologia ---------- */
/** A origem é o ponto da amostra, em cima da mesa. `ajustar`: troca (0 a 1) gira as objetivas, foco (0 a 1) desce a lente e luz (0 a 1) acende a lâmpada. */
export function microscopio() {
  const g = new T.Group(), esmalte = mat(0xf3ecdf, { roughness: 0.34, clearcoat: 0.45, clearcoatRoughness: 0.25 }), escuro = metalEscuro(), metal = metalEscovado(), laranja = plastico(0xee7326);
  const s = new T.Shape(); s.moveTo(-0.55, -1.7); s.lineTo(-1.25, -1.7); s.bezierCurveTo(-1.62, -1.2, -1.7, 0.2, -1.35, 1.15); s.bezierCurveTo(-1.2, 1.55, -0.8, 1.8, -0.3, 1.85); s.lineTo(0.35, 1.85); s.quadraticCurveTo(0.5, 1.85, 0.5, 1.7); s.lineTo(0.5, 1.5); s.quadraticCurveTo(0.5, 1.36, 0.35, 1.36); s.lineTo(-0.35, 1.36); s.bezierCurveTo(-0.8, 1.3, -1.0, 1.0, -1.1, 0.4); s.bezierCurveTo(-1.2, -0.3, -1.12, -1.1, -0.55, -1.45); s.closePath();
  peca(new T.ExtrudeGeometry(s, { depth: 0.4, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 5, curveSegments: 28 }).translate(0, 0, -0.2).rotateY(-Math.PI / 2), esmalte, 0, 0, 0, g);
  peca(caixa(1.6, 0.3, 2.2, 0.12), esmalte, 0, -1.8, -0.25, g); peca(caixa(1.62, 0.07, 2.22, 0.03), escuro, 0, -1.97, -0.25, g);
  // lâmpada, facho e condensador
  peca(torno([[0, -1.66], [0.4, -1.66], [0.4, -1.52], [0.33, -1.4], [0.27, -1.38], [0.25, -1.4], [0, -1.4]], 48), escuro, 0, 0, 0, g);
  const lampada = mat(0xfff3cf, { roughness: 0.3, emissive: 0xffd98a, emissiveIntensity: 0 }), facho = new T.MeshBasicMaterial({ color: 0xffd257, transparent: true, opacity: 0, depthWrite: false, side: T.DoubleSide, toneMapped: false });
  peca(cil(0.245, 0.245, 0.03), lampada, 0, -1.385, 0, g).castShadow = false; const f = peca(new T.CylinderGeometry(0.17, 0.24, 0.8, 40, 1, true), facho, 0, -0.97, 0, g); f.castShadow = f.receiveShadow = false; f.renderOrder = 2;
  peca(torno([[0, -0.6], [0.2, -0.6], [0.26, -0.5], [0.26, -0.3], [0.32, -0.26], [0.32, -0.12], [0, -0.12]], 48), escuro, 0, 0, 0, g);
  // mesa, presilhas e botões de foco
  peca(caixa(1.9, 0.11, 1.5, 0.04), escuro, 0, -0.087, -0.05, g); peca(caixa(0.46, 0.34, 0.5, 0.05), escuro, 0, -0.3, -0.95, g);
  for (const x of [-0.72, 0.42]) { const p = peca(caixa(0.07, 0.022, 0.62, 0.01), metal, x, 0.012, -0.24, g); p.rotation.y = x < 0 ? 0.22 : -0.22; peca(cil(0.055, 0.055, 0.07, 24), metal, x, 0, -0.52, g); }
  for (const l of [-1, 1]) { peca(cil(0.25, 0.25, 0.16, 48).rotateZ(Math.PI / 2), escuro, l * 0.36, -0.98, -1.28, g); peca(cil(0.14, 0.14, 0.12, 36).rotateZ(Math.PI / 2), metal, l * 0.49, -0.98, -1.28, g); }
  // cabeça e oculares
  peca(torno([[0, 1.86], [0.34, 1.86], [0.37, 1.92], [0.37, 2.02], [0.3, 2.12], [0, 2.14]], 48), esmalte, 0, 0, 0, g);
  for (const l of [-1, 1]) { const t = new T.Group(); t.position.set(l * 0.17, 1.98, 0); t.rotation.x = 0.8; g.add(t); peca(cil(0.12, 0.13, 0.5), esmalte, 0, 0.25, 0, t); peca(cil(0.145, 0.135, 0.24), escuro, 0, 0.6, 0, t); peca(cil(0.09, 0.09, 0.012), mat(0x1d2f36, { roughness: 0.05, clearcoat: 1 }), 0, 0.722, 0, t); }
  // revólver: três objetivas em volta de um eixo inclinado; a da vez fica na vertical
  const torre = new T.Group(), gira = new T.Group(), I = 0.42; torre.rotation.x = I; torre.add(gira); g.add(torre); peca(torno([[0, -0.14], [0.24, -0.14], [0.36, -0.04], [0.38, 0.06], [0.34, 0.16], [0, 0.2]], 56), metal, 0, 0, 0, gira);
  [[laranja, 0], [plastico(0xffc83d), 0.16], [plastico(0x0b6e75), 0.3]].forEach(([anel, curta], i) => {
    const b = new T.Group(), c = new T.Group(); b.rotation.y = (i / 3) * Math.PI * 2; c.rotation.x = -I; b.add(c); gira.add(b);
    peca(torno([[0, -0.99 + curta], [0.055, -0.99 + curta], [0.07, -0.97 + curta], [0.13, -0.74 + curta], [0.165, -0.68 + curta], [0.165, -0.2], [0.19, -0.18], [0.19, -0.08], [0, -0.08]], 40), metal, 0, 0, 0, c); peca(cil(0.169, 0.169, 0.07), anel, 0, -0.52 + curta * 0.5, 0, c);
  });

  return Object.assign(g, { ajustar(troca, foco, luz) { gira.rotation.y = (troca - 1) * (Math.PI * 2) / 3; torre.position.y = 1.34 - foco * 0.27; lampada.emissiveIntensity = luz * 2.2; facho.opacity = luz * 0.42; } });
}

/** Base de alumínio onde cada tubo da fila fica encaixado */
export const pote = () => peca(uma('pote', () => torno([[0, 0], [0.66, 0], [0.69, 0.015], [0.7, 0.05], [0.7, 0.4], [0.69, 0.435], [0.66, 0.45], [0.54, 0.45], [0.515, 0.435], [0.51, 0.4], [0.51, 0.08], [0, 0.08]], 72)), uma('matPote', () => mat(0xd9dcdc, { metalness: 0.9, roughness: 0.34 })));

/* ---------- células ---------- */
export const SANGUE = 0x9c1022, PLASMA = 0xedbb52;
export const geoHemacia = (n = 26, voltas = 40) => {
  const p = [], R = 0.3, alt = (r) => { const q = (r / R) ** 2; return 0.5 * R * Math.sqrt(Math.max(0, 1 - q)) * (0.2 + 2.0 * q - 1.12 * q * q); };
  for (let i = 0; i <= n; i++) { const r = R * Math.sin((i / n) * Math.PI / 2); p.push(new T.Vector2(r, -alt(r))); } for (let i = n - 1; i >= 0; i--) { const r = R * Math.sin((i / n) * Math.PI / 2); p.push(new T.Vector2(r, alt(r))); } return new T.LatheGeometry(p, voltas);
};
export const matHemacia = () => organico(0x960c1a, { escala: 7, relevo: 0.2, borda: 0xff8468, fb: 0.7, dentro: 0.3, roughness: 0.38, clearcoat: 0 });
/** Fragmento pequeno e irregular */
export const geoPlaqueta = () => { const g = new T.IcosahedronGeometry(0.1, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.24 * Math.sin(x * 34 + 1) * Math.cos(y * 29) + 0.13 * Math.sin(z * 52 + x * 20) + 0.07 * Math.sin(y * 80); p.setXYZ(i, x * k * 1.25, y * k * 0.95, z * k * 0.55); } g.computeVertexNormals(); return g; };
export const matPlaqueta = () => organico(0xb58ac6, { escala: 26, relevo: 0.4, borda: 0xffe2f0, fb: 0.5, dentro: 0.22 });
/** Membrana viva: esfera deformada em várias escalas, com pequenas pregas */
function membrana(R, sx, sy, sz, ondas = 0.05) {
  const g = new T.SphereGeometry(R, G.leve ? 56 : 96, G.leve ? 40 : 68), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / R, y = p.getY(i) / R, z = p.getZ(i) / R, k = 1 + ondas * (Math.sin(x * 3.1 + y * 2.3 + 1) + 0.6 * Math.sin(y * 5.7 - z * 4.1 + 2) + 0.35 * Math.sin(x * 11 + z * 9.3) * Math.cos(y * 10.1)) + ondas * 0.22 * Math.sin(x * 23) * Math.sin(y * 21 + 1) * Math.sin(z * 22); p.setXYZ(i, x * R * k * sx, y * R * k * sy, z * R * k * sz); } g.computeVertexNormals(); return g;
}
const cromatina = () => uma('cromatina', () => organico(0x4a1d74, { escala: 10, relevo: 0.5, borda: 0xc79bff, fb: 0.42, dentro: 0.3, roughness: 0.5 }));
const citoplasma = (cor, borda) => { const m = organico(cor, { escala: 6, relevo: 0.26, borda, fb: 0.75, dentro: 0.18, transparent: true, opacity: 0.62, roughness: 0.3 }); return m; };
/** Muitas bolinhas em uma chamada: grânulos, vacúolos e parasitas */
function graos(g, geo, m, lista) { const o = new T.InstancedMesh(geo, m, lista.length), t = new T.Object3D(); o.frustumCulled = false; lista.forEach(([x, y, z, s, a = 0, e = 1], i) => { t.position.set(x, y, z); t.rotation.set(0, 0, a); t.scale.set(s * e, s, s); t.updateMatrix(); o.setMatrixAt(i, t.matrix); }); g.add(o); return o; }
export function leucocito(tipo) {
  const g = new T.Group(), r = semente(tipo.length * 97), nucleo = (nome, x, y, z, s, rz = 0) => { const o = peca(malha(nome), cromatina(), x, y, z, g); o.scale.setScalar(s); o.rotation.z = rz; return o; }, pele = (R, sx, sy, sz, cor, borda, ondas) => { const o = peca(membrana(R, sx, sy, sz, ondas), citoplasma(cor, borda), 0, 0, 0, g); o.castShadow = false; o.renderOrder = 6; return o; };
  const dentro = (n, R, s0, s1, z0 = 1) => Array.from({ length: n }, () => { const a = r() * 6.283, u = r() * 2 - 1, q = Math.cbrt(0.25 + r() * 0.75) * R, w = Math.sqrt(1 - u * u); return [Math.cos(a) * w * q, u * q, Math.sin(a) * w * q * z0, s0 + r() * (s1 - s0)]; }), bola = () => uma('grao', () => new T.SphereGeometry(1, 12, 9));
  if (tipo === 'neutrofilo') { pele(0.54, 1.02, 0.98, 0.96, 0xe7a9c4, 0xffe0ee, 0.026); nucleo('nucleoN', 0, 0, 0, 0.98); graos(g, bola(), uma('gran', () => mat(0xc07aa2, { roughness: 0.4 })), dentro(G.leve ? 110 : 220, 0.47, 0.006, 0.013)); }
  else if (tipo === 'monocito') {
    pele(0.74, 1.05, 0.95, 0.9, 0xa9a6d6, 0xe6e4ff, 0.04); nucleo('nucleoM', -0.08, 0.06, 0, 1); graos(g, bola(), uma('vac', () => mat(0xd6d3f2, { roughness: 0.15, transparent: true, opacity: 0.55 })), dentro(34, 0.62, 0.014, 0.036, 0.85));
    const c = new T.Group(); c.position.set(0.33, -0.27, 0.4); g.add(c); const l = [], n = 30; for (let i = 0; i < n; i++) { const y = 1 - (i / (n - 1)) * 2, w = Math.sqrt(1 - y * y), a = i * 2.399, q = 0.092 + r() * 0.018; l.push([Math.cos(a) * w * q, y * q, Math.sin(a) * w * q, 0.026 + r() * 0.012]); } graos(c, bola(), uma('morula', () => mat(0x2a1458, { roughness: 0.42, clearcoat: 0.3 })), l); g.alvo = c;
  } else {
    pele(0.88, 1.12, 0.94, 0.78, 0xb7a5da, 0xece2ff, 0.075); nucleo('rim', -0.42, 0.24, 0.02, 3.3, 0.7); graos(g, bola(), uma('vac', () => mat(0xd6d3f2, { roughness: 0.15, transparent: true, opacity: 0.55 })), dentro(40, 0.72, 0.02, 0.06, 0.7));
    const am = []; for (let i = 0; i < 26; i++) { const a = i * 2.399, q = 0.1 + 0.105 * Math.sqrt(i); am.push([0.2 + Math.cos(a) * q, -0.12 + Math.sin(a) * q * 0.85, 0.44 - q * 0.42 + r() * 0.05, 0.055 + r() * 0.012, a * 1.7]); }
    graos(g, bola(), uma('amast', () => mat(0xdcc0ea, { roughness: 0.35, clearcoat: 0.3 })), am.map((v) => [...v, 1.45])); graos(g, bola(), uma('amastN', () => mat(0x451a70)), am.map(([x, y, z, s, a]) => [x - Math.cos(a) * s * 0.45, y - Math.sin(a) * s * 0.45, z + s * 0.72, s * 0.46, a])); graos(g, bola(), uma('amastK', () => mat(0x250b45)), am.map(([x, y, z, s, a]) => [x + Math.cos(a) * s * 0.6, y + Math.sin(a) * s * 0.6, z + s * 0.72, s * 0.15, a + 1.4, 2.4]));
  }
  return g;
}

/* ---------- relógio de parede ---------- */
export function relogio() {
  const g = new T.Group(), aro = peca(torno([[1.2, -0.12], [1.36, -0.12], [1.4, -0.09], [1.4, 0.06], [1.375, 0.115], [1.33, 0.135], [1.29, 0.125], [1.265, 0.09], [1.258, 0.03], [1.258, -0.02]], 128), plastico(0x0b6e75, { roughness: 0.28, clearcoat: 0.5 }), 0, 0, 0, g); aro.rotation.x = Math.PI / 2;
  const face = tela(1024, 1024, (x) => {
    x.fillStyle = '#fbf8f1'; x.fillRect(0, 0, 1024, 1024); x.translate(512, 512); const setor = (a, b) => { x.beginPath(); x.arc(0, 0, 470, (a / 12) * 6.2832 - 1.5708, (b / 12) * 6.2832 - 1.5708); x.arc(0, 0, 432, (b / 12) * 6.2832 - 1.5708, (a / 12) * 6.2832 - 1.5708, true); x.fill(); }; x.fillStyle = AMARELO; setor(8, 11); setor(1, 5);
    x.fillStyle = TINTA; for (let i = 0; i < 60; i++) { x.save(); x.rotate((i / 60) * 6.2832); const g5 = i % 5 === 0; x.fillRect(g5 ? -5 : -1.8, -424, g5 ? 10 : 3.6, g5 ? 34 : 18); x.restore(); } x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = fonte(700, 84); for (let h = 1; h <= 12; h++) { const a = (h / 12) * 6.2832; x.fillText(h, Math.sin(a) * 336, 6 - Math.cos(a) * 336); } nomeMarca(x, -84, 118, 168);
  });
  const d = peca(new T.CircleGeometry(1.262, 96), papel({ map: face }), 0, 0, 0, g); d.castShadow = false;
  const pont = (l, w, z, cor) => { const p = new T.Group(); peca(caixa(w, l, 0.016, 0.007), mat(cor, { roughness: 0.35 }), 0, l / 2 - 0.12, z, p); g.add(p); return p; }, hora = pont(0.74, 0.07, 0.05, 0x15191c), minuto = pont(1.08, 0.045, 0.075, 0x15191c), seg = pont(1.14, 0.014, 0.098, 0xd6263c);
  peca(cil(0.05, 0.05, 0.11), metalEscovado(), 0, 0, 0.055, g).rotation.x = Math.PI / 2; const v = peca(new T.SphereGeometry(3.4, 64, 24, 0, Math.PI * 2, 0, 0.379), vidroFino({}, 0.0, 0.25), 0, 0, -3.045, g); v.rotation.x = Math.PI / 2; v.castShadow = v.receiveShadow = false; v.renderOrder = 4;
  return Object.assign(g, { ponteiros: { hora, minuto, seg } });
}

/* ---------- placa do endereço ---------- */
/** Placa de rua em chapa esmaltada, presa por quatro parafusos */
export function placaRua() {
  const g = new T.Group(), L = 2.7, A = 1.75, R = 0.16, forma = (l, a, r) => { const s = new T.Shape(), x = l / 2, y = a / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5); return s; };
  const pinta = (fundo, claro) => (x, W, H) => { const k = W / L; x.fillStyle = fundo; x.fillRect(0, 0, W, H); x.strokeStyle = x.fillStyle = claro; x.lineWidth = 0.022 * k; x.beginPath(); x.roundRect(0.085 * k, 0.085 * k, W - 0.17 * k, H - 0.17 * k, 0.1 * k); x.stroke(); x.textAlign = 'center'; x.font = fonte(600, 0.128 * k); x.fillText('Rua Capitão Bernardo Antônio Leite', W / 2, 0.36 * k); x.font = fonte(700, 1.12 * k); x.fillText('436', W / 2, 1.33 * k); x.font = fonte(500, 0.105 * k); x.fillText('Jardim Primaveril', W / 2, 1.555 * k); };
  const W = 1620, H = 1050, esmalte = new T.MeshPhysicalMaterial({ map: tela(W, H, pinta('#07525a', '#f4eee1')), bumpMap: tela(W, H, pinta('#000', '#fff')), bumpScale: 0.9, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.5 });
  const corpo = new T.ExtrudeGeometry(forma(L, A, R), { depth: 0.03, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 5, curveSegments: 20 }); peca(corpo, mat(0x07525a, { roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 }), 0, 0, -0.052, g);
  // frente levemente abaulada, como chapa estampada: é o que faz o reflexo correr pela superfície
  const f = new T.ShapeGeometry(forma(L - 0.01, A - 0.01, R), 20), grade = new T.PlaneGeometry(L - 0.01, A - 0.01, 72, 46), p = grade.attributes.position, n = grade.attributes.normal, v = new T.Vector3(); f.dispose();
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i); const qx = Math.abs(x) - (L / 2 - 0.005 - R), qy = Math.abs(y) - (A / 2 - 0.005 - R); if (qx > 0 && qy > 0) { const d = Math.max(qx, qy) / Math.hypot(qx, qy); x = Math.sign(x) * (Math.abs(x) - qx + qx * d); y = Math.sign(y) * (Math.abs(y) - qy + qy * d); } const u = (2 * x) / L, w = (2 * y) / A; p.setXYZ(i, x, y, 0.0005 + 0.028 * (1 - u * u) * (1 - w * w)); v.set(0.2 * u * u * u + 0.05 * u, 0.24 * w * w * w + 0.05 * w, 1).normalize(); n.setXYZ(i, v.x, v.y, v.z); }
  for (let i = 0; i < p.count; i++) grade.attributes.uv.setXY(i, p.getX(i) / (L - 0.01) + 0.5, p.getY(i) / (A - 0.01) + 0.5); peca(grade, esmalte, 0, 0, 0, g);
  const cab = new T.LatheGeometry([[0.05, 0], [0.05, 0.008], [0.041, 0.021], [0.023, 0.029], [0, 0.031]].map((q) => new T.Vector2(...q)), 40).rotateX(Math.PI / 2), fenda = caixa(0.066, 0.011, 0.012, 0.002), escuro = mat(0x14110e, { roughness: 0.7 });
  [[-1, 1, 0.5], [1, 1, -0.7], [-1, -1, 1.2], [1, -1, 0.1]].forEach(([x, y, r]) => { const s = new T.Group(); s.position.set(x * (L / 2 - 0.19), y * (A / 2 - 0.19), 0.004); s.rotation.z = r; g.add(s); peca(cab, metalEscovado(), 0, 0, 0, s); peca(fenda, escuro, 0, 0, 0.0262, s); }); return g;
}

/** O nome do laboratório em letras enormes, atrás do tubo */
/** O nome gigante. Tamanho, peso e espaço entre letras vêm do CSS (#nome): aqui ele só é redesenhado, letra por letra, no mesmo lugar, para o tubo poder passar na frente. */
export function nomeGigante(el, quadro) {
  const c = document.createElement('canvas'), x = c.getContext('2d'), t = new T.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = T.SRGBColorSpace; let chave = ''; document.fonts.ready.then(() => { chave = ''; });
  const o = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: t, blending: T.CustomBlending, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, depthWrite: false, toneMapped: false }));
  /** Caixa do desenho e das letras em pixels, a partir do canto do quadro */
  o.medir = (w, h) => {
    if (chave === w + 'x' + h) return o.caixa; chave = w + 'x' + h; const q = quadro.getBoundingClientRect(), r = el.getBoundingClientRect(), e = getComputedStyle(el), n = parseFloat(e.fontSize), L = r.left - q.left, Y = r.top - q.top, fonteNome = (k) => `${e.fontWeight} ${n * k}px ${e.fontFamily}`;
    const k = Math.min(Math.min(devicePixelRatio || 1, 2) * 1.15, 3600 / r.width), borda = n * 0.06, larguraFolha = n * 1.02; x.font = fonteNome(1); const m = x.measureText('Z'), base = Y + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2, topo = base - n * 0.7, x0 = L - borda, y0 = topo - larguraFolha * 0.6 - n * 0.09, W = r.width + borda * 2, H = base + n * 0.08 - y0;
    c.width = Math.ceil(W * k); c.height = Math.ceil(H * k); x.fillStyle = e.color; x.font = fonteNome(k); const faixa = document.createRange(), nos = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), alto = []; let no;
    while ((no = nos.nextNode())) for (let j = 0; j < no.length; j++) { faixa.setStart(no, j); faixa.setEnd(no, j + 1); const g = faixa.getBoundingClientRect(); alto.push(g.top); x.fillText(no.data[j], (g.left - q.left - x0) * k, (base - y0 + g.top - alto[0]) * k); }
    folhaMarca(x, n * 0.02 * k + borda * k, 0, larguraFolha * k); t.dispose(); t.needsUpdate = true; return (o.caixa = { x: x0 + W / 2, y: y0 + H / 2, w: W, h: H, letras: [L, topo, L + r.width, base] });
  };
  return o;
}

function desenhaPata(x, cx, cy, r, cor) { x.fillStyle = cor; for (const [a, b, c, d] of [[0, 0.32, 0.62, 0.5], [-0.72, -0.2, 0.24, 0.32], [-0.27, -0.62, 0.25, 0.35], [0.27, -0.62, 0.25, 0.35], [0.72, -0.2, 0.24, 0.32]]) { x.beginPath(); x.ellipse(cx + a * r, cy + b * r, c * r, d * r, a * 0.4, 0, 7); x.fill(); } }
/** Crachá da equipe em PVC laminado. Sem nome informado, sai marcado como provisório. */
export function cracha({ nome, funcao, cor, corTexto = '#ffffff' }) {
  const face = (verso) => new T.MeshPhysicalMaterial({ roughness: 0.38, clearcoat: 0.7, clearcoatRoughness: 0.12, map: tela(640, 880, (x, W, H) => {
    x.textAlign = 'center'; x.fillStyle = verso ? cor : '#fbf8f1'; x.fillRect(0, 0, W, H); if (verso) { desenhaPata(x, W / 2, H / 2, 170, corTexto); nomeMarca(x, 130, H - 190, W - 260, corTexto); return; }
    x.fillStyle = cor; x.fillRect(0, 0, W, 235); nomeMarca(x, 85, 90, W - 170, corTexto); x.fillStyle = cor; x.beginPath(); x.arc(W / 2, 425, 135, 0, 7); x.fill(); desenhaPata(x, W / 2, 432, 78, corTexto);
    x.fillStyle = TINTA; const l0 = nome ? nome.split(' ') : ['Nome', 'a confirmar'], meio = Math.ceil(l0.length / 2), l = nome ? [l0.slice(0, meio).join(' '), l0.slice(meio).join(' ')] : l0; x.font = fonte(700, 72); x.fillText(l[0], W / 2, 655); x.fillText(l[1], W / 2, 727); x.font = fonte(500, 42); x.fillText(funcao || 'Função a confirmar', W / 2, 800);
  }) });
  const g = new T.Group(), placa = new T.Group(); g.add(placa); peca(uma('cartao', () => caixa(1.2, 1.64, 0.034, 0.015)), uma('pvc', () => mat(0xf4f1ea, { roughness: 0.3, clearcoat: 0.6 })), 0, -0.98, 0, placa);
  for (const s of [1, -1]) { const p = new T.Mesh(uma('facec', () => new T.PlaneGeometry(1.14, 1.568)), face(s < 0)); p.position.set(0, -0.98, s * 0.0182); p.rotation.y = s < 0 ? Math.PI : 0; p.receiveShadow = true; placa.add(p); }
  peca(uma('presilha', () => mergeGeometries([caixa(0.17, 0.2, 0.05, 0.015), new T.CylinderGeometry(0.035, 0.035, 0.075, 20).rotateX(Math.PI / 2).translate(0, -0.03, 0).toNonIndexed()].map((q) => { const n = q.index ? q.toNonIndexed() : q; return n; }))), metalEscovado(), 0, -0.1, 0, placa); peca(uma('argola', () => new T.TorusGeometry(0.075, 0.014, 14, 40)), metalEscovado(), 0, 0.06, 0, g);
  const tr = relevoTecido().clone(); tr.repeat.set(4, 220); tr.needsUpdate = true; const fita = mat(cor, { roughness: 0.75, normalMap: tr, normalScale: new T.Vector2(0.5, 0.5), sheen: 0.3 }); for (const s of [1, -1]) { const f = peca(caixa(0.12, 7, 0.014, 0.005), fita, s * 0.24, 3.55, -0.01 * s, g); f.rotation.z = -s * 0.066; }
  return Object.assign(g, { placa });
}
