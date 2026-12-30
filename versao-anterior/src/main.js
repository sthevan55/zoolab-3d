import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as M from './modelos.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
const suave = (a, b, v, dt) => a + (b - a) * (1 - Math.exp(-v * dt));
const lim = (v, a, b) => Math.min(b, Math.max(a, v));
const ZAP = '5567991416405';
const zap = (t) => `https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`;

/* ---------- conteúdo ---------- */
const AREAS = [
  { id: 'hematologia', nome: 'Hematologia', tampa: 0x7b3fa0, camadas: [[0.76, M.SANGUE]], texto: 'Conta e observa as células do sangue. É por aqui que aparecem sinais de anemia, inflamação e queda de plaquetas.', itens: ['Hemograma', 'Contagem de plaquetas', 'Pesquisa de hemoparasitas'] },
  { id: 'bioquimica', nome: 'Bioquímica', tampa: 0xd6263c, camadas: [[0.2, 0x7d0d20], [0.5, M.SORO]], texto: 'Mede substâncias no soro para mostrar como os órgãos estão trabalhando, com destaque para rins e fígado.', itens: ['Função renal', 'Função hepática', 'Glicose e proteínas'] },
  { id: 'hemostasia', nome: 'Hemostasia', tampa: 0x49a8dc, camadas: [[0.34, M.SANGUE], [0.42, M.PLASMA]], texto: 'Avalia se o sangue coagula no tempo certo. Ajuda a planejar cirurgias e a investigar sangramentos.', itens: ['Tempo de protrombina (TP)', 'Tempo de tromboplastina (TTPa)'] },
  { id: 'sorologia', nome: 'Sorologia', tampa: 0xffc83d, camadas: [[0.22, 0x7d0d20], [0.06, 0xf5ecd2], [0.44, M.SORO]], texto: 'Procura anticorpos e antígenos que indicam contato com agentes infecciosos.', itens: ['Leishmaniose', 'Erliquiose'] },
  { id: 'hormonios', nome: 'Hormônios e imunologia', curto: 'Hormônios', tampa: 0x2f9e63, camadas: [[0.62, 0xf0cf7a]], texto: 'Dosa hormônios e marcadores imunológicos para investigar alterações da tireoide, das adrenais e da reprodução.', itens: ['Hormônios da tireoide', 'Cortisol', 'Hormônios reprodutivos'] },
  { id: 'molecular', nome: 'Biologia molecular', curto: 'Molecular', tampa: 0xf2f2ee, camadas: [[0.6, 0x8e1530]], texto: 'Busca o material genético do agente na amostra. Encontra a infecção mesmo quando há poucos parasitas.', itens: ['PCR para hemoparasitas', 'PCR para leishmaniose'] },
  { id: 'citologia', nome: 'Citologia', lamina: true, texto: 'Analisa células colhidas de nódulos, líquidos e órgãos, já espalhadas em uma lâmina.', itens: ['Nódulos e massas', 'Líquidos cavitários', 'Pele e ouvido'] },
];
const CAMPOS = {
  saudavel: { cel: 'neutrofilo', nome: 'Sangue sem alterações', texto: 'As hemácias têm o centro mais claro e tamanho parecido. No meio está um neutrófilo, célula de defesa com o núcleo dividido em lóbulos. Os pontos lilases são plaquetas.' },
  erliquiose: { cel: 'monocito', nome: 'Erliquiose', texto: 'A bactéria Ehrlichia vive dentro das células de defesa e forma um aglomerado chamado mórula: é a bolinha escura no canto do monócito. Repare que há menos plaquetas em volta.' },
  leishmaniose: { cel: 'macrofago', nome: 'Leishmaniose', texto: 'O macrófago aparece cheio de amastigotas, a forma arredondada da Leishmania. Costumam ser vistas em amostras de linfonodo ou de medula óssea.' },
};
const ORGAOS = {
  rins: { nome: 'Rins', texto: 'Filtram o sangue e controlam a água do corpo. A bioquímica acompanha a função renal com dosagens como ureia e creatinina.', area: 'bioquimica' },
  figado: { nome: 'Fígado', texto: 'Processa nutrientes, remédios e toxinas. Enzimas como ALT e fosfatase alcalina ajudam a perceber lesões hepáticas.', area: 'bioquimica' },
  medula: { nome: 'Medula óssea', texto: 'Fabrica as células do sangue. Leishmaniose e erliquiose podem afetar essa produção, e o hemograma costuma dar o primeiro sinal.', area: 'hematologia' },
  tireoide: { nome: 'Tireoide', texto: 'Regula o ritmo do metabolismo. As dosagens hormonais ajudam a investigar cansaço, ganho de peso e queda de pelo.', area: 'hormonios' },
};

/* ---------- motor: um canvas fixo, uma câmera por seção ---------- */
const tela = $('#cena');
let R, env, palcos = [];
const mouse = { x: 0, y: 0 };

class Palco {
  constructor(id, o) {
    Object.assign(this, { fov: 28, alt: 0.14, az: 0, sombra: 0x04363b, chao: 0, forca: 0.3, ...o });
    this.secao = $('#' + id); this.el = $('.palco', this.secao);
    this.giro = 0; this.giroV = 0; this.t = 0; this.perto = null;
    this.ponteiro();
  }
  iniciar() {
    const s = (this.cena = new T.Scene()); s.environment = env; s.environmentIntensity = this.luzAmb ?? 0.62;
    this.cam = new T.PerspectiveCamera(this.fov, 1, 0.1, 80);
    const luz = new T.DirectionalLight(0xfff4e2, this.luz ?? 2.5), c = this.centro, a = this.L * 0.62;
    luz.position.set(c[0] - 3.2, c[1] + 6, c[2] + 4.4); luz.target.position.set(...c); luz.castShadow = true;
    luz.shadow.mapSize.set(1024, 1024); luz.shadow.radius = 5; luz.shadow.normalBias = 0.025; luz.shadow.bias = -0.0004;
    Object.assign(luz.shadow.camera, { left: -a, right: a, top: a, bottom: -a, near: 0.5, far: 20 });
    s.add(luz, luz.target);
    if (this.chao !== null) {
      const ch = new T.Mesh(new T.PlaneGeometry(60, 60), new T.ShadowMaterial({ color: this.sombra, opacity: this.forca }));
      ch.rotation.x = -Math.PI / 2; ch.position.y = this.chao; ch.receiveShadow = true; s.add(ch);
    }
    this.raiz = new T.Group(); s.add(this.raiz);
    this.montar(this.raiz, this);
    this.pronto = true;
  }
  desenhar(dt, W, H) {
    const sr = this.secao.getBoundingClientRect();
    if (!this.pronto) { if (sr.top < H * 1.6 && sr.bottom > -H * 0.6) this.iniciar(); else return; }
    const top = Math.max(0, sr.top), bot = Math.min(H, sr.bottom);
    if (bot - top < 2) return;
    const er = this.el.getBoundingClientRect(), asp = er.width / er.height;
    this.t += dt;
    if (!this.arrasto) { this.giro += this.giroV * dt; this.giroV *= Math.exp(-3 * dt); if (!this.livre) this.giro = suave(this.giro, 0, 0.7, dt); }
    this.prog = lim((er.top + er.height / 2 - H / 2) / H, -1, 1);
    this.raiz.rotation.y = this.giro + (calmo.matches ? 0 : this.prog * (this.rolagem ?? 0.35));
    this.animar?.(dt, this);
    const tg = Math.tan((this.fov * Math.PI) / 360), d = Math.max(this.A / 2 / tg, this.L / 2 / (tg * asp));
    const px = calmo.matches ? 0 : mouse.x * 0.07, py = calmo.matches ? 0 : mouse.y * 0.035;
    const az = this.az + px, al = Math.max(0.01, this.alt + py), c = this.centro;
    this.cam.position.set(c[0] + Math.sin(az) * Math.cos(al) * d, c[1] + Math.sin(al) * d, c[2] + Math.cos(az) * Math.cos(al) * d);
    this.cam.lookAt(...c);
    this.cam.aspect = asp;
    this.cam.setViewOffset(er.width, er.height, -er.left, top - er.top, W, bot - top);
    R.setViewport(0, H - bot, W, bot - top); R.setScissor(0, H - bot, W, bot - top);
    R.render(this.cena, this.cam);
  }
  mirar(e) {
    if (!this.pronto) return null;
    const r = this.el.getBoundingClientRect();
    // a câmera usa recorte (setViewOffset); para o raio, vale o quadro inteiro do palco
    this.cam.clearViewOffset(); this.cam.updateMatrixWorld();
    const rc = new T.Raycaster();
    rc.setFromCamera(new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), this.cam);
    for (const h of rc.intersectObject(this.raiz, true)) for (let o = h.object; o; o = o.parent) if (o.userData.id) return o.userData.id;
    return null;
  }
  ponteiro() {
    const el = this.el; let x0 = 0, xi = 0, yi = 0, mov = 0, tu = 0;
    el.addEventListener('pointerdown', (e) => { if (e.button) return; this.arrasto = true; x0 = xi = e.clientX; yi = e.clientY; mov = 0; tu = e.timeStamp; this.giroV = 0; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => {
      if (this.arrasto) {
        const dx = e.clientX - x0; x0 = e.clientX; mov = Math.max(mov, Math.hypot(e.clientX - xi, e.clientY - yi));
        if (mov > 6) { this.giro += dx * 0.009; this.giroV = lim((dx * 0.009 * 1000) / Math.max(8, e.timeStamp - tu), -7, 7); el.classList.add('girando'); }
        tu = e.timeStamp;
      } else if (e.pointerType === 'mouse' && e.timeStamp - tu > 60) { tu = e.timeStamp; this.perto = this.mirar(e); el.classList.toggle('clicavel', !!this.perto && !!this.clicar); }
    });
    const fim = (e, ok) => { if (!this.arrasto) return; this.arrasto = false; el.classList.remove('girando'); if (ok && mov <= 6) { const id = this.mirar(e); if (id) this.clicar?.(id); } };
    el.addEventListener('pointerup', (e) => fim(e, true)); el.addEventListener('pointercancel', (e) => fim(e, false));
    el.addEventListener('pointerleave', () => { this.perto = null; });
  }
}

/* ---------- comportamento dos bichos ---------- */
function vida(b, { segue = 1, ritmo = 2.4 } = {}) {
  const p = b.partes, y0 = b.position.y, s0 = b.scale.x; let t = Math.random() * 9, pisca = 2, festa = 0, tomba = 0;
  return {
    festejar() { festa = 1; tomba = 1; },
    passo(dt, alvo) {
      const quieto = calmo.matches; t += quieto ? 0 : dt;
      festa = Math.max(0, festa - dt * 0.55); tomba = Math.max(0, tomba - dt * 0.4);
      p.cabeca.rotation.y = suave(p.cabeca.rotation.y, lim(alvo.x * 0.75 * segue, -0.75, 0.75), 5, dt);
      p.cabeca.rotation.x = suave(p.cabeca.rotation.x, lim(-alvo.y * 0.32 * segue, -0.28, 0.24), 5, dt);
      p.cabeca.rotation.z = suave(p.cabeca.rotation.z, tomba > 0.15 ? 0.32 : Math.sin(t * 0.5) * 0.035, 6, dt);
      if (p.cauda) { p.cauda.rotation.y = quieto ? 0.2 : Math.sin(t * (festa > 0 ? 17 : ritmo * 2.2)) * (0.28 + festa * 0.35); }
      const pulo = quieto ? 0 : Math.abs(Math.sin(festa * Math.PI * 2)) * festa * 0.28;
      b.position.y = y0 + pulo; b.scale.y = s0 * (1 + Math.sin(t * 1.7) * 0.006);
      pisca -= dt; if (pisca < -0.13) pisca = 2 + Math.random() * 3.5;
      const f = pisca < 0 ? 0.08 : 1; p.olhos.forEach((o) => { o.scale.y = suave(o.scale.y, f, 40, dt); });
    },
  };
}
const olharDe = (palco, dx = 0) => {
  const r = palco.el.getBoundingClientRect(), x = (mouse.px ?? innerWidth / 2) - (r.left + r.width * (0.5 + dx)), y = (mouse.py ?? innerHeight * 0.45) - (r.top + r.height * 0.4);
  return { x: lim(x / (innerWidth * 0.42), -1.1, 1.1), y: lim(-y / (innerHeight * 0.5), -1, 1) };
};

/* ---------- seções ---------- */
function criar() {
  // abertura
  palcos.push(new Palco('inicio', {
    L: 3.7, A: 2.95, centro: [0.02, 1.16, 0], alt: 0.12, forca: 0.42,
    montar(g, p) {
      const c = M.cao(); c.position.set(-0.18, 0, 0.1); c.rotation.y = -0.12; c.userData.id = 'cao';
      const f = M.gato(); f.position.set(0.98, 0, 0.5); f.rotation.y = -0.34; f.userData.id = 'gato';
      const m = M.microscopio(); m.position.set(-1.3, 0, -0.42); m.rotation.y = 0.75; m.scale.setScalar(1.08); m.userData.id = 'micro';
      const e = new T.Group(); e.position.set(1.0, 0, -0.8); e.rotation.y = -0.25; e.userData.id = 'tubos';
      e.add(M.estante(4, 0.42));
      p.tubos = [0, 2, 1, 3].map((i, k) => { const a = AREAS[i], t = M.tuboColeta({ ...a, h: 1.5 }); t.position.set((k - 1.5) * 0.42, 0.1, 0); e.add(t); return t; });
      g.add(c, f, m, e); p.cao = vida(c); p.gato = vida(f, { segue: 0.8 }); p.pulo = 0;
    },
    animar(dt, p) { p.cao.passo(dt, olharDe(p, -0.05)); p.gato.passo(dt, olharDe(p, 0.25)); p.pulo = Math.max(0, p.pulo - dt * 0.8); p.tubos.forEach((t, i) => { t.position.y = 0.1 + Math.max(0, Math.sin((p.pulo * 1.6 - i * 0.16) * Math.PI)) * 0.4 * Math.ceil(p.pulo); }); },
    clicar(id) { if (id === 'cao') this.cao.festejar(); else if (id === 'gato') this.gato.festejar(); else if (id === 'tubos') this.pulo = 1; else ir('microscopio'); },
  }));

  // áreas de exame
  const passo = 0.52;
  palcos.push(new Palco('exames', {
    L: 4.4, A: 2.75, centro: [0, 1.12, 0], alt: 0.2, sombra: 0x0a3a40, forca: 0.24, rolagem: 0.45,
    montar(g, p) {
      g.add(M.estante(7, passo));
      p.itens = AREAS.map((a, i) => {
        const o = a.lamina ? M.lamina('Citologia') : M.tuboColeta({ ...a, texto: a.curto ?? a.nome });
        o.position.set((i - 3) * passo, 0.1, 0); o.userData.id = a.id; g.add(o); return o;
      });
    },
    animar(dt, p) {
      p.itens.forEach((o, i) => {
        const sel = AREAS[i].id === area, perto = p.perto === AREAS[i].id;
        o.position.y = suave(o.position.y, sel ? 0.82 : perto ? 0.24 : 0.1, 7, dt); o.position.z = suave(o.position.z, sel ? 0.0 : 0, 7, dt);
        const s = suave(o.scale.x, sel ? 1.12 : 1, 7, dt); o.scale.setScalar(s);
        o.rotation.y = sel && !calmo.matches ? Math.sin(p.t * 0.9) * 0.45 : suave(o.rotation.y, 0, 5, dt);
      });
    },
    clicar(id) { escolherArea(id); },
  }));

  // centrífuga
  palcos.push(new Palco('centrifuga', {
    L: 4.0, A: 2.85, centro: [0.34, 1.02, 0], alt: 0.42, sombra: 0x7a4b00, forca: 0.32, rolagem: 0.25,
    montar(g, p) {
      p.maq = M.centrifuga(); p.maq.position.set(-0.32, 0, -0.1); p.maq.rotation.y = 0.18; p.maq.userData.id = 'maquina'; g.add(p.maq);
      p.tubo = M.tuboColeta({ tampa: 0x7b3fa0, r: 0.25, h: 1.95, camadas: [[0.35, 0x8a0c22], [0.01, 0xf6e8dc], [0.4, M.SANGUE]] });
      p.tubo.position.set(1.55, 0.03, 0.55); p.tubo.userData.id = 'maquina'; g.add(p.tubo);
      const pe = new T.Mesh(new T.CylinderGeometry(0.36, 0.42, 0.24, 48), M.mat(0x24383c, { roughness: 0.4 })); pe.position.set(1.55, 0.12, 0.55); pe.castShadow = pe.receiveShadow = true; g.add(pe);
      p.vel = 0; p.sep = 0; p.cS = new T.Color(M.SANGUE); p.cP = new T.Color(M.PLASMA);
    },
    animar(dt, p) {
      const gira = centri === 'girando';
      if (gira) { p.rel = (p.rel ?? 0) + dt; if (p.rel > 5.2) { p.rel = 0; mudarCentri('pronta'); } } else p.rel = 0;
      p.vel = suave(p.vel, gira ? 26 : 0, gira ? 1.2 : 1.8, dt); p.maq.rotor.rotation.y += p.vel * dt;
      p.sep = centri === 'cheia' ? suave(p.sep, 0, 3, dt) : calmo.matches ? 1 : gira ? Math.min(1, p.sep + (dt * p.vel) / 26 / 3.6) : 1;
      p.maq.tampa.rotation.x = suave(p.maq.tampa.rotation.x, gira ? 0 : -1.2, 5, dt);
      p.maq.position.x = -0.32 + (gira ? Math.sin(p.t * 70) * 0.003 * (p.vel / 26) : 0);
      p.maq.luz.material.color.set(gira ? 0xffc83d : centri === 'pronta' ? 0x7dffb2 : 0x9fe8d8);
      const k = p.sep * p.sep * (3 - 2 * p.sep), h = 1.95, [v, b, s] = p.tubo.liquido, tot = 0.76 * h;
      const hv = tot * (0.96 - 0.52 * k), hb = tot * (0.001 + 0.03 * k), hs = tot - hv - hb;
      v.scale.y = hv; b.scale.y = hb; b.position.y = 0.018 + hv + hb / 2; s.scale.y = hs; s.position.y = 0.018 + hv + hb + hs / 2;
      s.material.color.copy(p.cS).lerp(p.cP, k);
    },
    clicar() { acionar(); },
  }));

  // microscópio
  palcos.push(new Palco('microscopio', {
    L: 5.5, A: 5.5, fov: 24, centro: [0, 0, 0], alt: 0.01, chao: null, livre: false, rolagem: 0.5, luz: 2.2, luzAmb: 0.8,
    montar(g, p) {
      const RAIO = 2.35, pts = []; let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 4000 && pts.length < 62; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * RAIO, x = Math.cos(a) * r, y = Math.sin(a) * r; if (Math.hypot(x, y) > 1.08 && pts.every((q) => Math.hypot(q.x - x, q.y - y) > 0.47)) pts.push({ x, y, z: (rnd() - 0.5) * 0.9, a: rnd() * 6, b: rnd() * 6, v: 0.3 + rnd() * 0.5 }); }
      p.pts = pts; p.hem = new T.InstancedMesh(M.geoHemacia(), M.mat(0xdd4a58, { roughness: 0.38, clearcoat: 0.35, side: T.DoubleSide }), pts.length); p.hem.castShadow = p.hem.receiveShadow = true; p.hem.frustumCulled = false; g.add(p.hem);
      p.plaq = Array.from({ length: 15 }, (_, i) => { const o = M.plaqueta(), a = i * 2.399, r = 0.98 + 0.33 * Math.sqrt(i); o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.45); o.rotation.z = a; g.add(o); return o; });
      p.cels = Object.fromEntries(Object.entries(CAMPOS).map(([k, c]) => { const o = M.leucocito(c.cel); o.scale.setScalar(k === campo ? 1.25 : 0.001); o.userData.id = 'cel'; g.add(o); return [k, o]; }));
      p.obj = new T.Object3D(); p.soco = 0;
    },
    animar(dt, p) {
      p.soco = Math.max(0, p.soco - dt * 0.9);
      const t = calmo.matches ? 0 : p.t, o = p.obj;
      p.pts.forEach((q, i) => {
        const e = 1 + Math.sin(p.soco * Math.PI) * 0.22;
        o.position.set(q.x * e + Math.sin(t * q.v * 0.6 + q.a) * 0.045, q.y * e + Math.cos(t * q.v * 0.5 + q.b) * 0.045, q.z + Math.sin(p.soco * Math.PI) * 0.5);
        o.rotation.set(Math.PI / 2 + Math.sin(t * q.v * 0.5 + q.a) * 0.5 + p.soco * 3 * q.v, Math.sin(q.b) * 0.3, Math.cos(t * q.v * 0.4 + q.b) * 0.5);
        o.updateMatrix(); p.hem.setMatrixAt(i, o.matrix);
      });
      p.hem.instanceMatrix.needsUpdate = true; p.hem.boundingSphere = null;
      const n = campo === 'erliquiose' ? 4 : campo === 'leishmaniose' ? 8 : 15;
      p.plaq.forEach((q, i) => { const s = suave(q.scale.y / 0.9, i < n ? 1 : 0.001, 6, dt); q.scale.set(1.2 * s, 0.9 * s, 0.6 * s); });
      for (const k in p.cels) { const c = p.cels[k]; c.scale.setScalar(suave(c.scale.x, k === campo ? 1.25 : 0.001, k === campo ? 5 : 11, dt)); c.visible = c.scale.x > 0.02; c.rotation.set(Math.sin(t * 0.5) * 0.12, Math.sin(t * 0.36) * 0.2, 0); }
    },
    clicar() { this.soco = 1; },
  }));

  // cão por dentro
  palcos.push(new Palco('dentro', {
    L: 3.5, A: 2.65, centro: [0.1, 1.15, 0], alt: 0.1, az: 0.12, forca: 0.0, luz: 2.6, luzAmb: 0.7, livre: true, rolagem: 0.7,
    montar(g, p) {
      p.cao = M.caoRaioX(); g.add(p.cao);
      const d = new T.Mesh(new T.CylinderGeometry(1.75, 1.8, 0.07, 96), M.mat(0x0a4850, { roughness: 0.85, envMapIntensity: 0.4 })); d.position.y = -0.04; d.receiveShadow = true; g.add(d);
      p.branco = new T.Color(0xffffff);
    },
    animar(dt, p) {
      p.cao.orgaos.forEach((o) => {
        const s = o.userData.id === orgao, q = p.perto === o.userData.id;
        o.mat.emissiveIntensity = suave(o.mat.emissiveIntensity, s ? 0.75 + (calmo.matches ? 0 : Math.sin(p.t * 3.2) * 0.25) : q ? 0.5 : 0.04, 8, dt);
        o.mat.color.copy(o.cor).multiplyScalar(s || q ? 1 : 0.55);
      });
    },
    clicar(id) { escolherOrgao(id); },
  }));

  // mensagem
  palcos.push(new Palco('pedido', {
    L: 2.5, A: 2.75, centro: [0, 1.08, 0], alt: 0.16, sombra: 0x0a3a40, forca: 0.26, rolagem: 0.5, livre: false,
    montar(g, p) {
      const d = new T.Mesh(new T.CylinderGeometry(1.0, 1.04, 0.1, 96), M.mat(0xffc83d, { roughness: 0.4, clearcoat: 0.4 })); d.position.y = 0.05; d.receiveShadow = d.castShadow = true; g.add(d);
      const c = M.cao({ coleira: 0x0f7f87 }), f = M.gato(), o = M.pata(); c.position.set(0, 0.1, 0.02); f.position.set(-0.05, 0.1, 0); f.scale.setScalar(1.22); o.position.set(0, -0.05, 0); o.scale.setScalar(1.25);
      p.b = { cao: c, gato: f, outro: o }; p.s = { cao: 1, gato: 1.22, outro: 1.25 };
      for (const k in p.b) { p.b[k].userData.id = k; g.add(p.b[k]); p.b[k].rotation.y = -0.2; }
      p.v = { cao: vida(c), gato: vida(f) }; p.k = { cao: 0, gato: 0, outro: 0 };
    },
    animar(dt, p) {
      p.v.cao.passo(dt, olharDe(p)); p.v.gato.passo(dt, olharDe(p));
      for (const k in p.b) { p.k[k] = suave(p.k[k], k === pedido.animal ? 1 : 0, k === pedido.animal ? 6 : 14, dt); const s = p.k[k] * p.s[k]; p.b[k].scale.setScalar(Math.max(s, 0.001)); p.b[k].visible = p.k[k] > 0.03; }
      if (!calmo.matches) p.b.outro.rotation.y = Math.sin(p.t * 0.9) * 0.6;
    },
    clicar(id) { this.v[id]?.festejar(); },
  }));

  // horário
  palcos.push(new Palco('horario', {
    L: 2.95, A: 3.05, centro: [0, 0, 0], alt: 0.03, az: -0.2, chao: null, rolagem: 0.8, forca: 0.3,
    montar(g, p) {
      p.r = M.relogio(); g.add(p.r);
      const par = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x0a3a40, opacity: 0.24 })); par.position.z = -0.16; par.receiveShadow = true; p.cena.add(par);
    },
    animar(dt, p) {
      const { h, m, s } = agora(), { hora, minuto, seg } = p.r.ponteiros, v = Math.PI * 2;
      hora.rotation.z = -(((h % 12) + m / 60) / 12) * v; minuto.rotation.z = -((m + s / 60) / 60) * v; seg.rotation.z = -(s / 60) * v;
    },
  }));

  // avaliação
  palcos.push(new Palco('avaliacao', {
    L: 5.3, A: 1.7, centro: [0, 0, 0], alt: 0.06, chao: null, rolagem: 0.3,
    montar(g, p) {
      const geo = M.estrela(), m = M.mat(0xffc83d, { roughness: 0.22, metalness: 0.25, clearcoat: 1 });
      p.e = [0, 1, 2, 3, 4].map((i) => { const o = M.peca(geo, m, (i - 2) * 1.04, 0, 0, g); o.userData.id = 'e' + i; o.v = 0; return o; });
    },
    animar(dt, p) { p.e.forEach((o, i) => { if (p.perto === 'e' + i && o.v < 1) o.v = 9; o.v *= Math.exp(-1.6 * dt); o.rotation.y += o.v * dt; if (o.v < 1) o.rotation.y = suave(o.rotation.y, Math.round(o.rotation.y / Math.PI) * Math.PI, 3, dt); o.position.y = calmo.matches ? 0 : Math.sin(p.t * 1.5 + i * 0.7) * 0.05; }); },
    clicar(id) { this.e[+id[1]].v = 14; },
  }));

  // contato
  palcos.push(new Palco('contato', {
    L: 3.3, A: 2.75, centro: [0.1, 1.1, 0], alt: 0.12, forca: 0.42,
    montar(g, p) {
      p.pino = M.pino(); p.pino.scale.setScalar(1.35); p.pino.position.set(-0.55, 0.02, -0.25); p.pino.rotation.y = 0.2; p.pino.userData.id = 'pino';
      const c = M.cao({ coleira: 0xffc83d }); c.scale.setScalar(0.8); c.position.set(0.86, 0, 0.1); c.rotation.y = -0.3; c.userData.id = 'cao'; g.add(p.pino, c); p.cao = vida(c); p.salto = 0;
    },
    animar(dt, p) { p.cao.passo(dt, olharDe(p, 0.2)); p.salto = Math.max(0, p.salto - dt); p.pino.position.y = 0.02 + (calmo.matches ? 0 : Math.abs(Math.sin(p.salto * Math.PI * 2)) * p.salto * 0.4); if (!calmo.matches) p.pino.rotation.y = 0.2 + Math.sin(p.t * 0.7) * 0.25; },
    clicar(id) { if (id === 'cao') this.cao.festejar(); else this.salto = 1; },
  }));
}

/* ---------- estado e interface ---------- */
let area = 'hematologia', campo = 'saudavel', orgao = 'rins', centri = 'cheia';
const pedido = { quem: 'vet', animal: 'cao', area: '' };
const ir = (id) => $('#' + id).scrollIntoView({ behavior: calmo.matches ? 'auto' : 'smooth' });
const marcar = (sel, v) => $$(sel + ' button').forEach((b) => b.setAttribute('aria-pressed', b.value === v));
const hex = (n) => '#' + n.toString(16).padStart(6, '0');

function escolherArea(id) {
  area = id; const a = AREAS.find((x) => x.id === id); marcar('#lista-areas', id);
  $('#area-nome').textContent = a.nome; $('#area-texto').textContent = a.texto;
  $('#area-itens').replaceChildren(...a.itens.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
  $('#area-zap').href = zap(`Olá! Gostaria de saber sobre os exames de ${a.nome.toLowerCase()} do ZooLab.`);
}
function escolherCampo(id) { campo = id; marcar('#lista-campos', id); $('#campo-nome').textContent = CAMPOS[id].nome; $('#campo-texto').textContent = CAMPOS[id].texto; }
function escolherOrgao(id) {
  orgao = id; const o = ORGAOS[id]; marcar('#lista-orgaos', id); $('#orgao-nome').textContent = o.nome; $('#orgao-texto').textContent = o.texto;
  const a = AREAS.find((x) => x.id === o.area), l = $('#orgao-area'); l.textContent = `Ver ${a.nome.toLowerCase()}`; l.dataset.area = a.id;
}
function mudarCentri(e) {
  centri = e; const b = $('#centri-botao');
  b.textContent = { cheia: 'Ligar a centrífuga', girando: 'Girando…', pronta: 'Misturar de novo' }[e]; b.setAttribute('aria-disabled', e === 'girando');
  $('#centri-estado').textContent = { cheia: 'A amostra chega misturada: tudo parece vermelho.', girando: 'O giro empurra as células, mais pesadas, para o fundo do tubo.', pronta: 'Pronto. O sangue se separou em três camadas.' }[e];
  $('#camadas').classList.toggle('separado', e === 'pronta');
}
function acionar() { if (centri === 'girando') return; mudarCentri(centri === 'cheia' ? (calmo.matches || !R ? 'pronta' : 'girando') : 'cheia'); }
function atualizarPedido() {
  const q = { vet: 'sou médico(a) veterinário(a)', tutor: 'sou tutor(a)' }[pedido.quem], an = { cao: 'um cão', gato: 'um gato', outro: 'outro animal' }[pedido.animal];
  const a = AREAS.find((x) => x.id === pedido.area);
  const t = `Olá, ZooLab! ${q[0].toUpperCase() + q.slice(1)} e preciso de exame para ${an}. ` + (a ? `Área: ${a.nome.toLowerCase()}. ` : 'Ainda não sei qual exame pedir. ') + 'Pode me orientar sobre preparo, coleta e valores?';
  $('#previa').textContent = t; $('#pedido-zap').href = zap(t);
}
const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Campo_Grande', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
let ag, agT = -1;
function agora() {
  const s = Math.floor(Date.now() / 1000); if (s === agT) return ag; agT = s;
  const p = Object.fromEntries(fmt.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return (ag = { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), h: +p.hour, m: +p.minute, s: +p.second });
}
function situacao() {
  const { d, h, m } = agora(), t = h + m / 60, util = d > 0 && d < 6, ab = util && ((t >= 8 && t < 11) || (t >= 13 && t < 17));
  $('#hora').textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  $('#situacao').textContent = ab ? 'Horário de atendimento' : 'Fora do horário';
  $('#situacao').dataset.aberto = ab;
  $('#proxima').textContent = ab ? `Atendimento até as ${t < 11 ? 11 : 17}h.` : util && t < 8 ? 'Voltamos hoje às 8h.' : util && t < 13 ? 'Voltamos hoje às 13h.' : d >= 5 || d === 0 ? (d === 0 ? 'Voltamos amanhã às 8h.' : 'Voltamos na segunda-feira às 8h.') : 'Voltamos amanhã às 8h.';
}

$('#lista-areas').innerHTML = AREAS.map((a) => `<button type="button" value="${a.id}" style="--cor:${a.lamina ? '#ff8a3c' : hex(a.tampa)}"><i></i>${a.nome}</button>`).join('');
$('#pedido-area').innerHTML = '<option value="">Ainda não sei</option>' + AREAS.map((a) => `<option value="${a.id}">${a.nome}</option>`).join('');
const ouvir = (sel, f) => $(sel).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) f(b.value); });
ouvir('#lista-areas', escolherArea); ouvir('#lista-campos', escolherCampo); ouvir('#lista-orgaos', escolherOrgao);
$('#centri-botao').addEventListener('click', acionar);
$('#orgao-area').addEventListener('click', (e) => { e.preventDefault(); escolherArea(e.currentTarget.dataset.area); ir('exames'); });
$('#form-pedido').addEventListener('change', (e) => { pedido[e.target.name] = e.target.value; atualizarPedido(); });
$('#form-pedido').addEventListener('submit', (e) => e.preventDefault());
$('#copiar').addEventListener('click', async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#endereco').innerText.replace(/\s*\n\s*/g, ', ')); b.textContent = 'Endereço copiado'; } catch { b.textContent = 'Selecione o texto acima'; } setTimeout(() => { b.textContent = 'Copiar endereço'; }, 2500); });
escolherArea(area); escolherCampo(campo); escolherOrgao(orgao); mudarCentri('cheia');
{ const f = new FormData($('#form-pedido')); for (const [k, v] of f) pedido[k] = v; atualizarPedido(); }
situacao(); setInterval(situacao, 5000);

/* ---------- partida ---------- */
addEventListener('pointermove', (e) => { mouse.px = e.clientX; mouse.py = e.clientY; mouse.tx = (e.clientX / innerWidth) * 2 - 1; mouse.ty = 1 - (e.clientY / innerHeight) * 2; }, { passive: true });

async function partida() {
  try { await Promise.race([document.fonts.load('700 62px "Gabarito Variable"'), new Promise((r) => setTimeout(r, 1500))]); } catch {}
  R = new T.WebGLRenderer({ canvas: tela, antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02;
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setScissorTest(true);
  const pm = new T.PMREMGenerator(R); env = pm.fromScene(new RoomEnvironment(), 0.03).texture; pm.dispose();
  criar();
  let W = 0, H = 0, dpr = 0, ant = performance.now(), lento = 0, corte = 2;
  const quadro = (t, passo) => {
    const dt = passo ?? Math.min(0.05, Math.max(0, (t - ant) / 1000)); ant = t;
    // aparelho lento: baixa a resolução antes de perder fluidez
    if (dt > 0.032) lento++; else lento = Math.max(0, lento - 0.5);
    if (lento > 40 && corte > 1) { corte = corte > 1.5 ? 1.5 : 1; lento = 0; }
    const w = tela.clientWidth, h = tela.clientHeight, q = Math.min(devicePixelRatio || 1, corte);
    if (w !== W || h !== H || q !== dpr) { W = w; H = h; dpr = q; R.setPixelRatio(q); R.setSize(w, h, false); }
    mouse.x = suave(mouse.x, mouse.tx ?? 0, 4, dt); mouse.y = suave(mouse.y, mouse.ty ?? 0, 4, dt);
    R.setViewport(0, 0, W, H); R.setScissor(0, 0, W, H); R.clear();
    for (const p of palcos) p.desenhar(dt, W, H);
  };
  R.setAnimationLoop((t) => quadro(t));
  document.documentElement.classList.add('com3d');
  tela.addEventListener('webglcontextlost', (e) => { e.preventDefault(); document.documentElement.classList.remove('com3d'); });
  tela.addEventListener('webglcontextrestored', () => document.documentElement.classList.add('com3d'));
}
partida().catch((e) => { R = null; console.warn('3D indisponível neste navegador:', e.message); document.documentElement.classList.add('sem3d'); });
