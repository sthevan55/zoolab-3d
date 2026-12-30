// Peças comuns: matemática, mouse, vida dos bichos e palcos que rolam com a página
import * as T from 'three';
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const calmo = matchMedia('(prefers-reduced-motion: reduce)');
export const suave = (a, b, v, dt) => a + (b - a) * (1 - Math.exp(-v * dt));
export const lim = (v, a, b) => Math.min(b, Math.max(a, v));
export const mouse = { x: 0, y: 0 };
export const G = { R: null, env: null, leve: false };
addEventListener('pointermove', (e) => { mouse.px = e.clientX; mouse.py = e.clientY; mouse.tx = (e.clientX / innerWidth) * 2 - 1; mouse.ty = 1 - (e.clientY / innerHeight) * 2; }, { passive: true });

/** Recorta o desenho no retângulo de um elemento. Devolve falso quando ele está fora da tela. */
export function recortar(r, W, H) {
  const top = Math.max(0, r.top), bot = Math.min(H, r.bottom);
  if (bot - top < 2 || r.width < 2) return false;
  G.R.setViewport(r.left, H - r.bottom, r.width, r.height); G.R.setScissor(Math.max(0, r.left), H - bot, Math.min(W, r.right) - Math.max(0, r.left), bot - top);
  return true;
}
export function luzPrincipal(cena, alvo, lado, forca = 2.5, mapa = 1024) {
  const l = new T.DirectionalLight(0xfff4e2, forca); l.position.set(alvo[0] - 3.2, alvo[1] + 6, alvo[2] + 5.4); l.target.position.set(...alvo); l.castShadow = true;
  l.shadow.mapSize.set(mapa, mapa); l.shadow.radius = 5; l.shadow.normalBias = 0.025; l.shadow.bias = -0.0004;
  Object.assign(l.shadow.camera, { left: -lado, right: lado, top: lado, bottom: -lado, near: 0.5, far: 24 }); cena.add(l, l.target); return l;
}
/** Arrastar e clicar sobre um elemento, sem travar a rolagem no celular */
export function gesto(el, { arrastar, soltar, clicar, passar }) {
  let on = false, x0 = 0, xi = 0, yi = 0, mov = 0, tu = 0, v = 0;
  el.addEventListener('pointerdown', (e) => { if (e.button) return; on = true; x0 = xi = e.clientX; yi = e.clientY; mov = v = 0; tu = e.timeStamp; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => {
    if (on) { const dx = e.clientX - x0; x0 = e.clientX; mov = Math.max(mov, Math.hypot(e.clientX - xi, e.clientY - yi)); if (mov > 6) { v = lim((dx * 9) / Math.max(8, e.timeStamp - tu), -7, 7); arrastar(dx * 0.009); el.classList.add('girando'); } tu = e.timeStamp; }
    else if (e.pointerType === 'mouse' && e.timeStamp - tu > 60) { tu = e.timeStamp; el.classList.toggle('clicavel', !!passar?.(e)); }
  });
  const fim = (e, ok) => { if (!on) return; on = false; el.classList.remove('girando'); soltar?.(v); if (ok && mov <= 6) clicar?.(e); };
  el.addEventListener('pointerup', (e) => fim(e, true)); el.addEventListener('pointercancel', (e) => fim(e, false)); el.addEventListener('pointerleave', () => passar?.(null));
}
const raio = new T.Raycaster();
export function mirar(e, el, cam, raiz) {
  const r = el.getBoundingClientRect(); raio.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), cam);
  for (const h of raio.intersectObject(raiz, true)) for (let o = h.object; o; o = o.parent) if (o.userData.id) return o.userData.id;
  return null;
}
export function vida(b, { segue = 1, ritmo = 2.4 } = {}) {
  const p = b.partes, y0 = b.position.y, ry0 = b.rotation.y, ey = b.scale.y; let t = Math.random() * 9, pisca = 2, festa = 0, tomba = 0;
  return {
    festejar() { festa = 1; tomba = 1; },
    passo(dt, alvo) {
      const q = calmo.matches; t += q ? 0 : dt; festa = Math.max(0, festa - dt * 0.55); tomba = Math.max(0, tomba - dt * 0.4);
      p.cabeca.rotation.y = suave(p.cabeca.rotation.y, lim(alvo.x * 0.75 * segue, -0.75, 0.75), 5, dt);
      p.cabeca.rotation.x = suave(p.cabeca.rotation.x, lim(-alvo.y * 0.32 * segue, -0.28, 0.24), 5, dt);
      p.cabeca.rotation.z = suave(p.cabeca.rotation.z, tomba > 0.15 ? 0.32 : Math.sin(t * 0.5) * 0.035, 6, dt);
      // o corpo acompanha a cabeça de leve, e respira
      b.rotation.y = suave(b.rotation.y, ry0 + lim(alvo.x, -1, 1) * 0.13, 2.6, dt); b.rotation.z = suave(b.rotation.z, q ? 0 : lim(-alvo.x, -1, 1) * 0.025, 3, dt); b.scale.y = ey * (q ? 1 : 1 + Math.sin(t * 1.7) * 0.006);
      if (p.cauda) p.cauda.rotation.y = q ? 0.2 : Math.sin(t * (festa > 0 ? 17 : ritmo * 2.2)) * (0.28 + festa * 0.35);
      b.position.y = y0 + (q ? 0 : Math.abs(Math.sin(festa * Math.PI * 2)) * festa * 0.28);
      pisca -= dt; if (pisca < -0.13) pisca = 2 + Math.random() * 3.5;
      p.olhos.forEach((o) => { o.scale.y = suave(o.scale.y, pisca < 0 ? 0.08 : 1, 40, dt); });
    },
  };
}
/** Direção do olhar a partir de um ponto da tela (em pixels) até o mouse */
export const olhar = (cx, cy) => ({ x: lim(((mouse.px ?? cx - 120) - cx) / (innerWidth * 0.42), -1.1, 1.1), y: lim(-((mouse.py ?? cy) - cy) / (innerHeight * 0.5), -1, 1) });
export const olharDe = (el, dx = 0) => { const r = el.getBoundingClientRect(); return olhar(r.left + r.width * (0.5 + dx), r.top + r.height * 0.4); };

export class Palco {
  constructor(id, o) {
    Object.assign(this, { fov: 28, alt: 0.14, az: 0, sombra: 0x04363b, chao: 0, forca: 0.3, ...o });
    this.secao = $('#' + id); this.el = $('.palco', this.secao); this.giro = 0; this.giroV = 0; this.t = 0;
    gesto(this.el, {
      arrastar: (d) => { this.solto = false; this.giro += d; this.giroV = 0; }, soltar: (v) => { this.solto = true; this.giroV = v; },
      clicar: (e) => { const id = this.alvo(e); if (id) this.clicar?.(id); }, passar: (e) => (this.perto = e && this.clicar ? this.alvo(e) : null),
    });
    this.solto = true;
  }
  alvo(e) { if (!this.pronto) return null; this.cam.clearViewOffset(); this.cam.updateMatrixWorld(); return mirar(e, this.el, this.cam, this.raiz); }
  iniciar() {
    const s = (this.cena = new T.Scene()); s.environment = G.env; s.environmentIntensity = 0.62; this.cam = new T.PerspectiveCamera(this.fov, 1, 0.1, 80);
    luzPrincipal(s, this.centro, this.L * 0.62, 2.3, G.leve ? 512 : 1024);
    if (this.chao !== null) { const c = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ color: this.sombra, opacity: this.forca })); c.rotation.x = -Math.PI / 2; c.position.y = this.chao; c.receiveShadow = true; s.add(c); }
    this.raiz = new T.Group(); s.add(this.raiz); this.montar(this.raiz, this); this.pronto = true;
  }
  /** Longe da tela: libera a memória de vídeo. O Three.js reenvia tudo quando a seção volta. */
  guardar() { this.guardado = true; this.cena.traverse((o) => { o.geometry?.dispose(); if (o.isLight && o.shadow?.map) { o.shadow.map.dispose(); o.shadow.map = null; } }); }
  desenhar(dt, W, H) {
    const sr = this.secao.getBoundingClientRect();
    if (!this.pronto) { if (sr.top < H * 1.4 && sr.bottom > 0) this.iniciar(); else return; }
    if (sr.top > H * 3 || sr.bottom < -H * 2) { if (!this.guardado) this.guardar(); return; }
    if (!recortar(sr, W, H)) return;
    this.guardado = false; const er = this.el.getBoundingClientRect(), asp = er.width / er.height; this.t += dt;
    if (this.solto) { this.giro = suave(this.giro + this.giroV * dt, 0, 0.7, dt); this.giroV *= Math.exp(-3 * dt); }
    const prog = lim((er.top + er.height / 2 - H / 2) / H, -1, 1); this.raiz.rotation.y = this.giro + (calmo.matches ? 0 : prog * (this.rolagem ?? 0.35)); this.animar?.(dt, this);
    const tg = Math.tan((this.fov * Math.PI) / 360), d = Math.max(this.A / 2 / tg, this.L / 2 / (tg * asp)), k = calmo.matches ? 0 : 1;
    const az = this.az + mouse.x * 0.07 * k, al = Math.max(0.01, this.alt + mouse.y * 0.035 * k), c = this.centro;
    this.cam.position.set(c[0] + Math.sin(az) * Math.cos(al) * d, c[1] + Math.sin(al) * d, c[2] + Math.cos(az) * Math.cos(al) * d); this.cam.lookAt(...c); this.cam.aspect = asp;
    this.cam.setViewOffset(er.width, er.height, sr.left - er.left, sr.top - er.top, sr.width, sr.height); G.R.render(this.cena, this.cam);
  }
}
