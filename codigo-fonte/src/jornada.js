// A cena fixa que atravessa os sete capítulos: junta estúdio, tubo, fila, centrífuga (ou microscópio, na citologia) e lente
import * as T from 'three';
import { gsap } from 'gsap';
import * as M from './modelos.js';
import { AREAS, MARCA } from './dados.js';
import { $, $$, G, calmo, contraluz, elastico, gesto, lim, luzPrincipal, mirar, mola, mouse, preparar, recortar } from './base.js';
import { PARADAS, S, cel, deriva } from './roteiro.js';
import { celulasDesfocadas, corVec, criarCenario, criarLente } from './fundo.js';
import { criarFila } from './fila.js';
import { criarMicroscopio } from './microscopio.js';

const D = 12, TH = M.TG.h, macio = (x) => x * x * (3 - 2 * x), mistura = (a, b, k) => a + (b - a) * k;
const semente = (n) => () => (n = (n * 16807) % 2147483647) / 2147483647;
const NOMES = { hemacia: 'Hemácia', plaqueta: 'Plaqueta', saudavel: 'Neutrófilo', erliquiose: 'Monócito', leishmaniose: 'Macrófago' };

function texturaSombra() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(44,32,22,.6)'); g.addColorStop(0.35, 'rgba(44,32,22,.3)'); g.addColorStop(0.7, 'rgba(44,32,22,.08)'); g.addColorStop(1, 'rgba(44,32,22,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
}

export function criarJornada({ aoArea, estado }) {
  const fixo = $('#fixo'), pega = $('#pega'), dica = $('#dica'), camadas = $$('.camada', fixo), rnd = semente(11);
  const camera = new T.PerspectiveCamera(26, 1, 0.1, 60), area0 = AREAS.find((a) => a.id === estado.area), lente = criarLente();

  /* cena clara */
  const A = new T.Scene(), cenario = criarCenario(estado.marca ? MARCA : area0); A.add(cenario); A.environment = G.env; A.environmentIntensity = 0.82; luzPrincipal(A, [0.4, 0, 0], 5.6, 2.2, G.leve ? 1024 : 1536); contraluz(A);
  const texS = texturaSombra(), geoS = new T.PlaneGeometry(1, 1), mancha = (o = 0.8) => { const m = new T.Mesh(geoS, new T.MeshBasicMaterial({ map: texS, transparent: true, depthWrite: false, opacity: o, toneMapped: false })); m.raycast = () => {}; A.add(m); return m; };
  const suporte = new T.Group(), tubo = M.tuboGigante({ refrata: true }), lam = M.lamina('Citologia', { refrata: true }), caixaLam = new T.Group(); lam.scale.setScalar(2.7); lam.position.y = -1.92; caixaLam.add(lam); const lab = M.microscopio(); lab.visible = false; lab.traverse((o) => { if (o.isMesh) o.raycast = function (r, i) { if (lab.visible) T.Mesh.prototype.raycast.call(this, r, i); }; }); suporte.add(tubo, caixaLam, lab); suporte.userData.id = 'tubo'; A.add(suporte);
  const topo = $('header');
  const fila = criarFila(A, mancha, estado), sTubo = mancha(), rotor = M.rotor(); rotor.visible = false; rotor.traverse((o) => { o.raycast = () => {}; }); A.add(rotor);
  const N = G.leve ? 20 : 34, geoH = G.leve ? M.geoHemacia(12, 28) : M.geoHemacia(20, 56), jato = new T.InstancedMesh(geoH, M.matHemacia(), N); jato.frustumCulled = false; jato.castShadow = false; jato.raycast = () => {}; A.add(jato);
  const gotas = Array.from({ length: N }, (_, i) => { const a = i * 2.399 + rnd() * 0.5, r = 1.0 + Math.sqrt(rnd()) * 1.7, z = -2.4 + rnd() * 3.6; return { x: Math.cos(a) * r * (Math.cos(a) < 0 ? 0.62 : 0.95), y: Math.sin(a) * r * 1.05, z, s: 0.3 + rnd() ** 2 * 0.55, a: rnd() * 6.3, b: rnd() * 6.3, v: 0.4 + rnd() }; });
  const desfocadas = celulasDesfocadas(A, geoH, M.matHemacia());
  /* cena da lente */
  const B = new T.Scene(), micro = criarMicroscopio(B, estado, rnd);

  /* troca de área */
  const cv = { a: 0, b: 0, c: 0, ca: new T.Color(), cb: new T.Color(), cc: new T.Color(), lam: 0, entra: calmo.matches ? 1 : 0 };
  let muda = null; const rotulo = (a) => M.etiqueta(a.nome, a.cor, a.textoEtiqueta), niveis = (a) => ({ a: a.liquido[0][0], b: a.liquido[0][1], c: a.liquido[0][2], lam: a.lamina ? 1 : 0 });
  const pintar = (a, d) => [[tubo.tampa.color, a.tampa ?? a.cor], [cv.ca, a.liquido[1][0]], [cv.cb, a.liquido[1][1]], [cv.cc, a.liquido[1][2]]].forEach(([o, h]) => { const c = new T.Color(h); gsap.killTweensOf(o); if (d) gsap.to(o, { r: c.r, g: c.g, b: c.b, duration: d, ease: 'power2.inOut' }); else o.copy(c); });
  Object.assign(cv, niveis(area0)); pintar(area0, 0); tubo.papel.estampa(rotulo(area0));
  function trocar(a) {
    const d = calmo.matches ? 0 : 1.1, u = cenario.u, tr = tubo.papel.u.troca;
    for (const [o, h] of [[u.fundo, a.fundo], [u.c1, a.cor], [u.c3, a.claro]]) { const n = corVec(h); gsap.to(o.value, { x: n.x, y: n.y, z: n.z, duration: d, ease: 'power2.inOut', overwrite: true }); }
    gsap.killTweensOf(cv, 'a,b,c,lam'); gsap.killTweensOf(tr);
    // na fila, o tubo principal assume na hora o lugar do escolhido; fora dela, só os materiais mudam: forma e luz ficam
    if (S.vaga > 0.6 || !d) { Object.assign(cv, niveis(a)); pintar(a, 0); tubo.papel.estampa(rotulo(a)); return; }
    pintar(a, d * 0.8); muda = gsap.to(cv, { ...niveis(a), duration: d, ease: 'power2.inOut' }); tubo.papel.proxima(rotulo(a)); gsap.to(tr, { value: 1, duration: d * 0.9, ease: 'power2.inOut', onComplete: () => tubo.papel.estampa(rotulo(a)) });
  }

  /* interação: molas dão peso ao tubo */
  const giro = mola(2.6, 0.86), tomba = mola(3.2, 0.86), incX = mola(4.2, 1), incY = mola(4.2, 1), g = { solto: true, perto: null }, dentro = () => S.iris > 0.5;
  const achar = (e) => (camera.updateMatrixWorld(), mirar(e, fixo, camera, dentro() ? micro.campo : A));
  gesto(pega, {
    arrastar: (dx, dy) => { g.solto = false; elastico(giro, dx, 1.9); elastico(tomba, dy, 0.55); },
    soltar: (v, vy) => { g.solto = true; giro.v = v; tomba.v = vy * 0.6; },
    passar: (e) => (g.perto = e && achar(e)),
    clicar: (e) => { const id = achar(e); g.perto = id; if (!id) return; if (id === 'tubo') giro.v += 1.6; else if (id === 'celula') micro.socar(); else if (id.startsWith('f-')) aoArea(id.slice(2)); else if (id.startsWith('par-')) par[id.slice(4)].v.chamar(); },
  });

  const v3 = new T.Vector3(), o3 = new T.Object3D(), mist = { v: new T.Color(), b: new T.Color(), s: new T.Color() }, SG = new T.Color(M.SANGUE), HE = new T.Color(0x5e0714), FX = new T.Color(0xf1e3cd), PL = new T.Color(M.PLASMA);
  // citologia: a lâmina deita na frente da mesa e entra embaixo da lente. DEITADA: face para cima, etiqueta para a esquerda
  const DEITADA = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0, 0, -1), new T.Vector3(-1, 0, 0), new T.Vector3(0, 1, 0))), LAM = 0.44, q1 = new T.Quaternion(), q2 = new T.Quaternion(), pl = new T.Vector3(), trecho = (v, a, b) => macio(lim((v - a) / (b - a), 0, 1)); let naLamina = 0;
  const PONTOS = [[0.17, 0.42, 0.1], [0.62, 0.02, 0.2], [0.33, -1.42, 0.2]]; // onde saem os balões: lente, lâmina e luz
  function desenharMicroscopio(q, kl) {
    const sobe = S.rotor * kl, E = q.m && q.h > 700 ? 1.04 : 0.88; lab.scale.setScalar(E); lab.visible = sobe > 0.01 && S.k > 0.01; if (S.k < 0.001) { caixaLam.scale.setScalar(1); return; }
    lab.position.set(0, -0.28 - (1 - S.rotor) * 5.5 + (kl - 1) * 6.5, 0); lab.rotation.set(0.24, -0.62 + (giro.x + incX.x * 0.3) * 0.8, 0); lab.updateMatrix();
    lab.ajustar(calmo.matches ? 1 : trecho(S.sep, 0.3, 0.62), trecho(S.sep, 0.6, 0.88), trecho(S.sep, 0.42, 0.7));
    const a = macio(S.k), entra = trecho(S.sep, 0.02, 0.32), casaY = -0.28 + (kl - 1) * 6.5; pl.set(-0.516 * LAM, 0.004 + (1 - entra) * 0.5, (1 - entra) * (q.m ? 1.35 : 1.75)).multiplyScalar(E).applyQuaternion(lab.quaternion); pl.y += casaY;
    q1.copy(caixaLam.quaternion); q2.copy(lab.quaternion).multiply(DEITADA); caixaLam.quaternion.copy(q1.slerp(q2, a)); caixaLam.position.lerp(pl, a); caixaLam.scale.setScalar(mistura(1, LAM * E, a));
  }
  const alt = [0, 0, 0], pBase = -TH * 0.56; let t = 0;

  function desenharTubo(q) {
    if (muda && S.vaga > 0.6) { muda.progress(1); muda = null; } // a troca de área termina antes de os outros tubos chegarem
    const casa = fila(q, g.perto, camera), e = calmo.matches ? +(S.vaga > 0.5) : macio(S.vaga), reto = calmo.matches ? 1 - e : 1 - macio(lim(S.vaga / 0.6, 0, 1)), en = cv.entra, livre = 1 - e, x = S.tx * q.hw, y = S.ty * q.hh + (1 - en) * 1.1;
    if (g.solto) { giro.passo(0, q.dt); tomba.passo(0, q.dt); } incX.passo(q.mx, q.dt); incY.passo(q.my, q.dt);
    let sn = S.ts, xn = x, yn = y;
    // no celular, o tubo da tela da área cabe entre o título e o texto de baixo; deitado, entre o cabeçalho e o chão
    const baixa = q.h <= 520; if ((q.m || baixa) && S.pos < 2.5 && caixaTitulo[4]) { const a = baixa ? q.topo + 2 : caixaTitulo[3] + 6, b = baixa ? q.h - 32 : caixaTitulo[4] - 10; sn = Math.min(sn, (b - a) / (0.72 * q.h)); yn = (1 - ((a + b) / q.h)) * q.hh + (1 - en) * 1.1; }
    // na ficha da área, em pé no celular, o tubo cabe entre o parágrafo e a tabela
    if (q.m && !baixa && S.pos > 3 && S.pos < 4.9) {
      if (vez++ % 12 === 0) { const a = topoEm(areaTexto) + areaTexto.offsetHeight + 12, b = topoEm(ficha) - 14; vao[0] = vez === 1 ? a : mistura(vao[0], a, 0.6); vao[1] = vez === 1 ? b : mistura(vao[1], b, 0.6); }
      const k = lim((S.pos - 3.3) * 4, 0, 1) * (1 - lim((S.pos - 4.4) * 2.5, 0, 1)), s = Math.min(sn, (vao[1] - vao[0]) / (0.76 * q.h)), meia = 0.38 * s * q.h, c = (1 - yn / q.hh) * q.h / 2; sn = mistura(sn, s, k); yn = mistura(yn, (1 - (lim(c, vao[0] + meia, vao[1] - meia) / q.h) * 2) * q.hh, k);
    }
    // ao lado da logo, o tubo cabe inteiro no espaço que o CSS reserva em #lugar-tubo, em qualquer tela
    if (S.marca > 0.001) {
      const [a, b, c, d] = medirApresentacao(q).lugar, sen = Math.abs(Math.sin(S.rz)), cos = Math.abs(Math.cos(S.rz)), px = q.h / (2 * q.hh);
      sn = mistura(sn, Math.min(S.ts, (d - b) / px / (TUBO.h * cos + TUBO.l * sen), (c - a) / px / (TUBO.h * sen + TUBO.l * cos)), S.marca); xn = mistura(xn, ((a + c) / q.w - 1) * q.hw, S.marca); yn = mistura(yn, (1 - (b + d) / q.h) * q.hh + (1 - en) * 1.1, S.marca);
    }
    suporte.position.set(casa ? mistura(xn, casa.x, e) : xn, casa ? mistura(yn, casa.y, e) : yn, 0.8 * Math.sin(Math.PI * e)); suporte.scale.setScalar(casa ? mistura(sn, casa.s, e) : sn); suporte.visible = S.ts > 0.01;
    suporte.rotation.set((S.rx + tomba.x - incY.x * 0.13) * reto, 0, (S.rz - (q.m ? 0 : incX.x * 0.07) - (1 - en) * 0.22) * reto);
    const kl = (naLamina = macio(cv.lam)), ry = S.ry + S.giro * 0.09 + giro.x + incX.x * 0.3 - (1 - en) * 0.9; tubo.rotation.y = casa ? mistura(ry, casa.ry, e) : ry; caixaLam.rotation.set(0, tubo.rotation.y, 0);
    tubo.position.y = kl * 6.5; caixaLam.position.set(0, (kl - 1) * 6.5, 0); desenharMicroscopio(q, kl); tubo.visible = kl < 0.98; caixaLam.visible = kl > 0.02;
    // sangue misturado -> três camadas
    const s = macio(S.sep), hv = mistura(cv.a, 0.74 - 0.4 * s, S.k) * TH, hb = mistura(cv.b, 0.03 * s, S.k) * TH, hs = mistura(cv.c, 0.02 + 0.35 * s, S.k) * TH;
    mist.v.copy(cv.ca).lerp(mist.b.copy(SG).lerp(HE, s), S.k); mist.s.copy(cv.cc).lerp(mist.b.copy(SG).lerp(PL, s), S.k); mist.b.copy(cv.cb).lerp(FX, S.k); tubo.nivel(hv, hb, hs, mist.v, mist.b, mist.s);
    alt[0] = pBase + hv + hb + hs * 0.5; alt[1] = pBase + hv + hb * 0.5; alt[2] = pBase + hv * 0.55;
    const pap = 1 - lim((S.k - 0.2) * 2, 0, 1); tubo.etiquetaMalha.visible = pap > 0.01; tubo.papel.transparent = pap < 0.99; tubo.papel.opacity = pap; tubo.papel.alphaTest = 0.5 * pap;
    suporte.updateMatrixWorld(true); tubo.assentar(calmo.matches ? 0 : q.dt);
    const deita = Math.abs(Math.sin(S.rz)); sTubo.position.set(suporte.position.x + S.rz * mistura(-1.1, 2.2, S.marca), suporte.position.y - 2.35 * sn, -1.4); const ls = mistura(S.ts, sn, S.marca); sTubo.scale.set((2.6 + deita * 2) * ls, 0.5 * ls, 1); sTubo.material.opacity = 0.75 * livre * en * (1 - S.marca * Math.min(1, deita * 1.2)) * mistura(1 - S.rotor, lim(1 - S.rotor * 2, 0, 1), kl);
    if (lab.visible && S.rotor > 0.5) { const k = suporte.scale.x; sTubo.position.set(suporte.position.x + 0.12 * k, suporte.position.y - 2.05 * lab.scale.x * k - 0.28 * k, -1.4); sTubo.scale.set(3.9 * k * lab.scale.x, 1.25 * k * lab.scale.x, 1); sTubo.material.opacity = 0.8 * lim(S.rotor * 2 - 1, 0, 1) * kl; }
    const girando = S.rotor * (1 - kl); rotor.visible = girando > 0.01; if (rotor.visible) { const z = q.m ? 1.15 : 2.05; rotor.scale.setScalar(z); rotor.position.set((q.m ? S.tx * (1 + 3.4 / D) : 0.34) * q.hw, -q.hh * (q.m ? 0.86 : 0.98) - (1 - girando) * 3.2, -3.4); rotor.rotation.x = 0.5; rotor.gira.rotation.y = S.giro; }
  }
  const areaTexto = $('#amostra .area-texto'), ficha = $('#ficha'), vao = [0, 0], topoEm = (e) => { let y = 0; for (; e && e !== fixo; e = e.offsetParent) y += e.offsetTop; return y; }; let vez = 0;
  const titulo = $('#titulo'), baixo = $('.baixo'), caixaTitulo = [0, 0, 0, 0, 0]; let conta = 0;
  function medirTitulo() { if (S.pos > 2.5 || conta++ % 12) return; const e = titulo; [e.offsetLeft, e.offsetTop, e.offsetLeft + e.offsetWidth, e.offsetTop + e.offsetHeight, baixo.offsetTop].forEach((v, i) => { caixaTitulo[i] = conta < 2 ? v : mistura(caixaTitulo[i], v, 0.5); }); }
  // a logo, os textos e o espaço do tubo na apresentação, em pixels a partir do canto do quadro
  const TUBO = { h: 4.05, l: 1.2 }, partes = ['#logo', '#laboratorio .frase', '#laboratorio .descricao'].map((s) => $(s)), vagaLogo = $('#lugar-tubo'), apresenta = { tela: '', lugar: null, textos: [] }; document.fonts?.ready.then(() => { apresenta.tela = ''; }); // a fonte pode chegar depois do primeiro quadro
  const caixaDe = (el) => { let x = 0; for (let e = el; e && e !== fixo; e = e.offsetParent) x += e.offsetLeft; const y = topoEm(el); return [x, y, x + el.offsetWidth, y + el.offsetHeight]; };
  function medirApresentacao(q) { const tela = q.w + 'x' + q.h; if (apresenta.tela !== tela) Object.assign(apresenta, { tela, lugar: caixaDe(vagaLogo), textos: partes.map(caixaDe) }); return apresenta; }
  /** As hemácias encolhem antes de chegar ao cabeçalho, à logo e aos textos: enfeite nenhum passa por cima de texto */
  function livreDeTexto(q, p, s) {
    const e = q.h / 2 / (q.hh * (1 - p.z / D)), x = q.w / 2 + p.x * e, y = q.h / 2 - p.y * e, r = s * e; let k = lim((y - r - q.topo) / 36, 0, 1);
    const afasta = ([a, b, c, d], forca) => { const fora = Math.max(a - x, x - c, b - y, y - d) - r; k *= 1 - forca * (1 - lim(fora / 30, 0, 1)); }; if (S.marca > 0.01) for (const c of medirApresentacao(q).textos) afasta(c, S.marca); if (S.marca < 0.99) afasta(caixaTitulo, 1 - S.marca);
    return k;
  }
  function desenharCelulasSoltas(q) {
    const forca = S.jato * cv.entra, sobe = deriva(); jato.visible = forca > 0.01; medirTitulo();
    if (jato.visible) { gotas.forEach((c, i) => { const k = (0.8 + 0.2 * forca) * (q.m ? 0.72 : 1), p = (c.z + 2.4) / 3.6; o3.position.set(suporte.position.x + c.x * k * 1.25 - q.mx * (0.05 + p * 0.16), S.ty * q.hh + c.y * k + sobe * (0.4 + p) - q.my * (0.03 + p * 0.1), c.z); o3.rotation.set(c.a + sobe * c.v, c.b + sobe * 0.5 * c.v, 0); o3.scale.setScalar(c.s * livreDeTexto(q, o3.position, c.s) * Math.min(1, forca * 1.6) * (q.m ? lim((o3.position.y / q.hh + 0.42) * 8, 0, 1) : 1)); o3.updateMatrix(); jato.setMatrixAt(i, o3.matrix); }); jato.instanceMatrix.needsUpdate = true; }
    // a terceira chega por cima, porque por baixo cruzaria a frente do tubo
    [[-1.0, -0.98, 1.6, 0.5], [1.12, q.m ? 0.52 : 0.78, 1.7, 0.9], [0.5, 1.2, 1.1, -0.5]].forEach(([x, y, s, v], i) => { const d = desfocadas[i]; d.position.set((x + Math.sign(x) * Math.max(S.marca, S.frente) * 0.6) * q.hw * 0.78 - q.mx * 0.22, (y + (i === 2 ? Math.abs(S.frente) : S.frente) * 2.6 * (0.7 + i * 0.25)) * q.hh * 0.78 - q.my * 0.14, 2.6); d.scale.setScalar(s * (q.m ? 0.6 : 1)); d.material.rotation = v + (S.pos - PARADAS[1]) * 0.3; d.visible = S.frente < 0.98; });
  }
  const balao = { tela: '', h: [0, 0, 0], linha: 0 }, xs = [0, 0, 0], ys = [0, 0, 0], cs = [0, 0, 0];
  /** Cada balão aponta para a sua camada. Quando as camadas ficam próximas, os balões se afastam e a linha se inclina. */
  function rotulosCamadas(q) {
    const on = S.k > 0.5 && S.iris < 0.4; if (!on) { camadas.forEach((c) => { c.style.opacity = 0; }); return; }
    const tela = q.w + 'x' + q.h + estado.area, mic = naLamina > 0.5; if (balao.tela !== tela) { balao.tela = tela; balao.h = camadas.map((c) => c.offsetHeight); balao.linha = parseFloat(getComputedStyle(camadas[0]).getPropertyValue('--linha')) || 70; }
    camadas.forEach((c, i) => { if (mic) lab.localToWorld(v3.set(...PONTOS[i])); else suporte.localToWorld(v3.set(M.TG.r + 0.02, alt[i], 0)); v3.project(camera); xs[i] = ((v3.x + 1) / 2) * q.w; ys[i] = ((1 - v3.y) / 2) * q.h; });
    const [a, b, d] = balao.h, vao = q.h <= 520 ? 17 : q.m ? 18 : 24; cs[1] = ys[1]; cs[0] = Math.min(ys[0], cs[1] - (a + b) / 2 - vao); cs[2] = Math.max(ys[2], cs[1] + (b + d) / 2 + vao);
    const passa = Math.max(0, cs[2] + d / 2 - (q.h - 14)); camadas.forEach((c, i) => {
      const y = cs[i] - passa, dy = y - ys[i]; c.style.transform = `translate(${Math.round(xs[i])}px,${Math.round(y)}px) translateY(-50%)`; c.style.setProperty('--dy', dy.toFixed(1) + 'px'); c.style.setProperty('--comp', Math.hypot(balao.linha, dy).toFixed(1) + 'px'); c.style.setProperty('--incl', Math.atan2(dy, balao.linha).toFixed(3) + 'rad'); c.style.opacity = lim((S.sep - 0.55 - i * 0.1) * 5, 0, 1) * lim((6.32 - S.pos) * 6, 0, 1);
    });
  }
  function abrirLente(q) {
    const { u } = lente, saindo = S.pos > 8, k = macio(lim(S.iris * 1.5, 0, 1)), fx = q.w * (q.m ? 0.5 : 0.6), fy = q.h * 0.5; let ox = q.w * (q.m ? 0.5 : 0.68), oy = q.h * (q.m ? 0.4 : 0.42);
    if (!saindo) { if (naLamina > 0.5) lab.localToWorld(v3.set(0, 0.02, 0)); else suporte.localToWorld(v3.set(0, alt[1], 0)); v3.project(camera); ox = ((v3.x + 1) / 2) * q.w; oy = ((v3.y + 1) / 2) * q.h; } // nasce na camada das células de defesa ou, na citologia, na amostra da lâmina
    const cx = mistura(ox, fx, k), cy = mistura(oy, fy, k), max = Math.hypot(Math.max(fx, q.w - fx), Math.max(fy, q.h - fy)) + 50;
    u.tam.value.set(q.w, q.h); u.c.value.set(cx, cy); u.r.value = S.iris * max; u.w.value = Math.min(q.m ? 20 : 34, S.iris * 220); lente.desenhar();
    camera.zoom = saindo ? 1 : mistura(0.42, 1, macio(S.iris)); camera.updateProjectionMatrix(); micro.desenhar(q, g.perto, camera); // o zoom dá a sensação de mergulho
    if (camera.zoom !== 1) { camera.zoom = 1; camera.updateProjectionMatrix(); }
  }
  function mostrarDica(q, r) {
    const texto = dentro() && S.iris > 0.95 && NOMES[g.perto === 'celula' ? estado.campo : g.perto]; dica.classList.toggle('visivel', !!texto); if (texto) { dica.textContent = texto; dica.style.transform = `translate(${Math.round(lim((mouse.px ?? 0) - r.left + 18, 8, q.w - 130))}px,${Math.round((mouse.py ?? 0) - r.top - 42)}px)`; }
  }

  let longe = 0;
  function desenhar(dt, W, H) {
    const r = fixo.getBoundingClientRect(); if (!recortar(r, W, H) || S.bicho > 0.99) { if (longe++ === 30) micro.descansar(); return; } longe = 0; // fora da tela ou atrás das fotos, devolve a memória do desfoque
    const mov = calmo.matches ? 0 : 1, hh = D * Math.tan((13 * Math.PI) / 180), q = { w: r.width, h: r.height, hh, hw: (hh * r.width) / r.height, m: cel(), topo: topo.offsetHeight, dt, mov, mx: mouse.x * mov, my: mouse.y * mov, t: (t += dt * mov) };
    camera.aspect = r.width / r.height; camera.position.set(q.mx * 0.3, q.my * 0.16, D); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (S.iris < 0.999) {
      const u = cenario.u; u.tam.value.set(q.w, q.h); u.foco.value.set(S.tx * (1 - macio(S.vaga)), q.m ? 0.05 : 0.02); u.forca.value = 1 - S.fila * 0.35;
      desenharTubo(q); desenharCelulasSoltas(q); G.R.clearDepth(); G.R.render(A, camera);
    }
    rotulosCamadas(q); if (S.iris > 0.001) abrirLente(q); mostrarDica(q, r);
  }
  /** Rótulos, células entram em fila, um por vez, para não travar a página */
  const obras = [...AREAS.map((a) => () => G.R.initTexture(rotulo(a))), ...micro.montar, () => { preparar(A, camera, { refletida: !G.leve }); micro.aquecer(camera); }];
  return {
    desenhar, trocar, entrar: () => gsap.to(cv, { entra: 1, duration: 2.1, ease: 'expo.out' }), construir: () => { obras.shift()?.(); return obras.length; },
    preparar: () => preparar(A, camera, { refletida: !G.leve }),
    menos() { jato.count = Math.floor(N * 0.55); micro.menos(); },
  };
}
