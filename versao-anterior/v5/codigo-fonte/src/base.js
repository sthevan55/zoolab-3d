// Peças comuns: matemática, mouse, molas, luzes e palcos que rolam com a página
import * as T from 'three';
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calmo = matchMedia('(prefers-reduced-motion: reduce)');
export const suave = (a, b, v, dt) => a + (b - a) * (1 - Math.exp(-v * dt));
export const lim = (v, a, b) => Math.min(b, Math.max(a, v));
/** Mola amortecida: segue um alvo com inércia. z = 1 não passa do ponto; abaixo disso, passa de leve. */
export const mola = (w = 6, z = 1) => ({ x: 0, v: 0, passo(alvo, dt) { for (let n = Math.ceil(dt / 0.008), h = dt / n; n-- > 0;) { this.v += (w * w * (alvo - this.x) - 2 * z * w * this.v) * h; this.x += this.v * h; } return this.x; } });
export const mouse = { x: 0, y: 0, quando: -1e9 };
export const G = { R: null, env: null, leve: false };
addEventListener('pointermove', (e) => { mouse.quando = performance.now(); mouse.px = e.clientX; mouse.py = e.clientY; mouse.tx = (e.clientX / innerWidth) * 2 - 1; mouse.ty = 1 - (e.clientY / innerHeight) * 2; }, { passive: true });

/** Recorta o desenho no retângulo de um elemento. Devolve falso quando ele está fora da tela. */
export function recortar(r, W, H) {
  const top = Math.max(0, r.top), bot = Math.min(H, r.bottom);
  if (bot - top < 2 || r.width < 2) return false;
  G.R.setViewport(r.left, H - r.bottom, r.width, r.height); G.R.setScissor(Math.max(0, r.left), H - bot, Math.min(W, r.right) - Math.max(0, r.left), bot - top);
  return true;
}
/** Arraste com limite natural: perto do fim, a peça resiste cada vez mais */
export const elastico = (m, d, limite) => { const k = Math.sign(d) === Math.sign(m.x) ? Math.max(0.06, 1 - (Math.abs(m.x) / limite) ** 2) : 1; m.x += d * k; m.v = 0; };
/** Contraluz e preenchimento: recortam a silhueta sem lavar as sombras */
export function contraluz(cena, alvo = [0, 0, 0], forca = 1.7) { const l = new T.DirectionalLight(0xe3edff, forca); l.position.set(alvo[0] + 4.5, alvo[1] + 3.2, alvo[2] - 5); l.target.position.set(...alvo); const p = new T.DirectionalLight(0xfff0dc, forca * 0.22); p.position.set(alvo[0] + 5, alvo[1] + 0.5, alvo[2] + 5); p.target.position.set(...alvo); cena.add(l, l.target, p, p.target); }
/** Compila os materiais em segundo plano, sem travar a página. refletida: inclui a versão usada dentro do vidro e do desfoque. */
let alvoP; export async function preparar(cena, cam, { refletida = false, direta = true } = {}) {
  const R = G.R, vidros = []; if (refletida) { alvoP ??= new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType }); cena.traverse((o) => { if (o.material?.transmission > 0) { vidros.push([o, o.material]); o.material = null; } }); R.setRenderTarget(alvoP); R.compile(cena, cam); R.setRenderTarget(null); vidros.forEach(([o, m]) => { o.material = m; }); }
  if (direta) R.compile(cena, cam); const fim = performance.now() + 15000;
  await new Promise((ok) => { const v = () => (performance.now() > fim || R.info.programs.every((p) => p.isReady()) ? ok() : setTimeout(v, 16)); v(); });
}
export function luzPrincipal(cena, alvo, lado, forca = 2.5, mapa = 1024) {
  const l = new T.DirectionalLight(0xfff4e2, forca); l.position.set(alvo[0] - 3.2, alvo[1] + 6, alvo[2] + 5.4); l.target.position.set(...alvo); l.castShadow = true;
  l.shadow.mapSize.set(mapa, mapa); l.shadow.radius = 5; l.shadow.normalBias = 0.025; l.shadow.bias = -0.0004;
  Object.assign(l.shadow.camera, { left: -lado, right: lado, top: lado, bottom: -lado, near: 0.5, far: 24 }); cena.add(l, l.target); return l;
}
/** Arrastar e clicar sobre um elemento, sem travar a rolagem no celular */
export function gesto(el, { arrastar, soltar, clicar, passar }) {
  let on = false, x0 = 0, y0 = 0, xi = 0, yi = 0, mov = 0, tu = 0, v = 0, vy = 0;
  el.addEventListener('pointerdown', (e) => { if (e.button) return; on = true; x0 = xi = e.clientX; y0 = yi = e.clientY; mov = v = vy = 0; tu = e.timeStamp; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => {
    if (on) { const dx = e.clientX - x0, dy = e.clientY - y0, dtE = Math.max(8, e.timeStamp - tu); x0 = e.clientX; y0 = e.clientY; mov = Math.max(mov, Math.hypot(e.clientX - xi, e.clientY - yi)); if (mov > 6) { v = lim(v * 0.4 + 0.6 * ((dx * 7) / dtE), -6, 6); vy = lim(vy * 0.4 + 0.6 * ((dy * 7) / dtE), -6, 6); arrastar(dx * 0.007, dy * 0.007); el.classList.add('girando'); } tu = e.timeStamp; }
    else if (e.pointerType === 'mouse' && e.timeStamp - tu > 60) { tu = e.timeStamp; el.classList.toggle('clicavel', !!passar?.(e)); }
  });
  const fim = (e, ok) => { if (!on) return; on = false; el.classList.remove('girando'); if (e.timeStamp - tu > 90) v = vy = 0; soltar?.(v, vy); if (ok && mov <= 6) clicar?.(e); };
  el.addEventListener('pointerup', (e) => fim(e, true)); el.addEventListener('pointercancel', (e) => fim(e, false)); el.addEventListener('pointerleave', () => passar?.(null));
}
const raio = new T.Raycaster();
export function mirar(e, el, cam, raiz) {
  const r = el.getBoundingClientRect(); raio.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), cam);
  for (const h of raio.intersectObject(raiz, true)) for (let o = h.object; o; o = o.parent) if (o.userData.id) return o.userData.id;
  return null;
}
/** Direção do olhar a partir de um ponto da tela (em pixels) até o mouse */
export const olhar = (cx, cy) => ({ x: lim(((mouse.px ?? cx - 120) - cx) / (innerWidth * 0.42), -1.1, 1.1), y: lim(-((mouse.py ?? cy) - cy) / (innerHeight * 0.5), -1, 1) });
export const olharDe = (el, dx = 0) => { const r = el.getBoundingClientRect(); return olhar(r.left + r.width * (0.5 + dx), r.top + r.height * 0.4); };

export class Palco {
  constructor(id, o) {
    Object.assign(this, { giroM: mola(3.4, 0.9), fov: 28, alt: 0.14, az: 0, sombra: 0x04363b, chao: 0, forca: 0.3, ...o });
    this.secao = $('#' + id); this.el = $('.palco', this.secao); this.t = 0;
    gesto(this.el, {
      arrastar: (d) => { this.solto = false; elastico(this.giroM, d, this.limite ?? 1.3); }, soltar: (v) => { this.solto = true; this.giroM.v = v; },
      clicar: (e) => { const id = this.alvo(e); if (id) this.clicar?.(id); }, passar: (e) => (this.perto = e && this.clicar ? this.alvo(e) : null),
    });
    this.solto = true;
  }
  alvo(e) { if (!this.pronto) return null; this.cam.clearViewOffset(); this.cam.updateMatrixWorld(); return mirar(e, this.el, this.cam, this.raiz); }
  iniciar() {
    const s = (this.cena = new T.Scene()); s.environment = G.env; s.environmentIntensity = 0.72; this.cam = new T.PerspectiveCamera(this.fov, 1, 0.1, 80);
    luzPrincipal(s, this.centro, this.L * 0.62, 2.3, G.leve ? 512 : 1024); contraluz(s, this.centro);
    if (this.chao !== null) { const c = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ color: this.sombra, opacity: this.forca })); c.rotation.x = -Math.PI / 2; c.position.y = this.chao; c.receiveShadow = true; s.add(c); }
    this.raiz = new T.Group(); s.add(this.raiz); this.montar(this.raiz, this); this.pronto = true; preparar(s, this.cam).then(() => { this.pode = true; });
  }
  /** Longe da tela: libera a memória de vídeo. O Three.js reenvia tudo quando a seção volta. */
  guardar() { this.guardado = true; this.cena.traverse((o) => { o.geometry?.dispose(); if (o.isLight && o.shadow?.map) { o.shadow.map.dispose(); o.shadow.map = null; } }); }
  desenhar(dt, W, H) {
    const sr = this.secao.getBoundingClientRect();
    if (!this.pronto) { if (sr.top < H * 1.4 && sr.bottom > 0 && (!this.precisa || this.precisa())) this.iniciar(); else return; }
    if (sr.top > H * 3 || sr.bottom < -H * 2) { if (!this.guardado) this.guardar(); return; }
    if (!this.pode || !recortar(sr, W, H)) return;
    this.guardado = false; const er = this.el.getBoundingClientRect(), asp = er.width / er.height; this.t += dt;
    if (this.solto) this.giroM.passo(0, dt);
    const prog = lim((er.top + er.height / 2 - H / 2) / H, -1, 1); this.raiz.rotation.y = this.giroM.x + (calmo.matches ? 0 : prog * (this.rolagem ?? 0.35)); this.animar?.(dt, this);
    const tg = Math.tan((this.fov * Math.PI) / 360), d = Math.max(this.A / 2 / tg, this.L / 2 / (tg * asp)), k = calmo.matches ? 0 : 1;
    const az = this.az + mouse.x * 0.07 * k, al = Math.max(0.01, this.alt + mouse.y * 0.035 * k), c = this.centro;
    this.cam.position.set(c[0] + Math.sin(az) * Math.cos(al) * d, c[1] + Math.sin(al) * d, c[2] + Math.cos(az) * Math.cos(al) * d); this.cam.lookAt(...c); this.cam.aspect = asp;
    this.cam.setViewOffset(er.width, er.height, sr.left - er.left, sr.top - er.top, sr.width, sr.height); G.R.render(this.cena, this.cam);
  }
}
