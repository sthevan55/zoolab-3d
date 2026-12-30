// A cena fixa que atravessa os oito capítulos: junta fundo, tubo, fila, lente e animais
import * as T from 'three';
import { gsap } from 'gsap';
import * as M from './modelos.js';
import { AREAS, MARCA } from './dados.js';
import { $, $$, G, calmo, gesto, lim, luzPrincipal, mirar, mouse, olhar, recortar, suave, vida } from './base.js';
import { S, cel } from './roteiro.js';
import { celulasDesfocadas, corVec, criarFitas, criarLente } from './fundo.js';
import { criarFila } from './fila.js';
import { criarMicroscopio } from './microscopio.js';

const D = 12, TH = M.TG.h, macio = (x) => x * x * (3 - 2 * x), mistura = (a, b, k) => a + (b - a) * k;
const semente = (n) => () => (n = (n * 16807) % 2147483647) / 2147483647;
const NOMES = { hemacia: 'Hemácia', plaqueta: 'Plaqueta', saudavel: 'Neutrófilo', erliquiose: 'Monócito', leishmaniose: 'Macrófago' };

function texturaSombra() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(20,16,30,.55)'); g.addColorStop(0.5, 'rgba(20,16,30,.2)'); g.addColorStop(1, 'rgba(20,16,30,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
}

export function criarJornada({ aoOrgao, aoArea, estado }) {
  const fixo = $('#fixo'), pega = $('#pega'), dica = $('#dica'), camadas = $$('.camada', fixo), rnd = semente(11);
  const camera = new T.PerspectiveCamera(26, 1, 0.1, 60), area0 = AREAS.find((a) => a.id === estado.area), fitas = criarFitas(estado.marca ? MARCA : area0), lente = criarLente();
  const matCelula = () => M.mat(0xd93a4b, { roughness: 0.36, clearcoat: 0.4, side: T.DoubleSide });

  /* cena clara */
  const A = new T.Scene(); A.environment = G.env; A.environmentIntensity = 0.75; luzPrincipal(A, [0.4, 0, 0], 5.6, 2.3, G.leve ? 1024 : 1536);
  const texS = texturaSombra(), mancha = (o = 0.8) => { const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: texS, transparent: true, depthWrite: false, opacity: o, toneMapped: false })); A.add(m); return m; };
  const suporte = new T.Group(), tubo = M.tuboGigante(), lam = M.lamina('Citologia'), caixaLam = new T.Group(); lam.scale.setScalar(2.7); lam.position.y = -1.92; caixaLam.add(lam); suporte.add(tubo, caixaLam); suporte.userData.id = 'tubo'; A.add(suporte);
  const nome = M.nomeGigante(); nome.renderOrder = -1; A.add(nome);
  const fila = criarFila(A, mancha, estado), sTubo = mancha();
  const bicho = (g, id) => { g.userData.id = id; A.add(g); return { g, s: mancha(), v: vida(g.children[0]) }; }, caixa = (o, ry) => { const g = new T.Group(); o.rotation.y = ry; g.add(o); return g; };
  const guia = bicho(caixa(M.cao(), -0.42), 'cao'), par = [M.cavalo(), M.boi(), M.cao({ coleira: 0x1b2180 }), M.gato()].map((o, i) => bicho(caixa(o, [0.3, -0.12, 0.12, -0.28][i]), 'par-' + i)) // na mesma ordem da logo;
  const N = G.leve ? 90 : 170, jato = new T.InstancedMesh(M.geoHemacia(8, 16), matCelula(), N); jato.frustumCulled = false; A.add(jato);
  const gotas = Array.from({ length: N }, (_, i) => { const lado = i % 5 < 3 ? 1 : -1, r = 0.35 + rnd() ** 1.7 * 2.9, a = (rnd() - 0.5) * (0.5 + 0.5 / r) * 1.7 + 0.12; return { x: lado * Math.cos(a) * r * (lado > 0 ? 1.05 : 0.6), y: Math.sin(a) * r + (lado > 0 ? 0.35 : -0.75), z: -0.3 + (rnd() - 0.5) * 1.6, s: i < 8 ? 0.5 + rnd() * 0.45 : 0.08 + rnd() ** 3 * 0.32, a: rnd() * 6.3, b: rnd() * 6.3, v: 0.4 + rnd() }; });
  const desfocadas = celulasDesfocadas(A, M.geoHemacia(), matCelula());
  /* cena da lente */
  const B = new T.Scene(), micro = criarMicroscopio(B, estado, rnd, matCelula());

  /* troca de área */
  const cv = { a: 0, b: 0, c: 0, ca: new T.Color(), cb: new T.Color(), cc: new T.Color(), lam: 0, volta: 0, entra: calmo.matches ? 1 : 0 };
  const papel = (a) => { tubo.papel.map = M.etiqueta(a.nome, a.cor, a.textoEtiqueta); tubo.papel.needsUpdate = true; }, niveis = (a) => ({ a: a.liquido[0][0], b: a.liquido[0][1], c: a.liquido[0][2], lam: a.lamina ? 1 : 0 });
  const pintar = (a, d) => [[tubo.tampa.color, a.tampa ?? a.cor], [cv.ca, a.liquido[1][0]], [cv.cb, a.liquido[1][1]], [cv.cc, a.liquido[1][2]]].forEach(([o, h]) => { const c = new T.Color(h); gsap.killTweensOf(o); if (d) gsap.to(o, { r: c.r, g: c.g, b: c.b, duration: d, ease: 'power2.inOut' }); else o.copy(c); });
  Object.assign(cv, niveis(area0)); pintar(area0, 0); papel(area0);
  function trocar(a) {
    const d = calmo.matches ? 0 : 1.05, naFila = S.fila > 0.6, u = fitas.u;
    for (const [o, h] of [[u.fundo, a.fundo], [u.c1, a.cor], [u.c2, a.escuro], [u.c3, a.claro]]) { const n = corVec(h); gsap.to(o.value, { x: n.x, y: n.y, z: n.z, duration: d * 0.9, ease: 'power2.inOut', overwrite: true }); }
    gsap.killTweensOf(cv, 'a,b,c,lam,volta'); cv.volta = 0;
    // na fila, o tubo principal assume na hora o lugar do escolhido; fora dela, gira e troca de rótulo no meio da volta
    if (naFila || !d) { Object.assign(cv, niveis(a)); pintar(a, 0); papel(a); return; }
    pintar(a, d * 0.7); gsap.to(cv, { ...niveis(a), duration: d * 0.8, ease: 'power2.inOut' }); gsap.to(cv, { volta: Math.PI * 2, duration: d, ease: 'power3.inOut', onComplete: () => { cv.volta = 0; } }); gsap.delayedCall(d * 0.5, () => papel(AREAS.find((x) => x.id === estado.area)));
  }

  /* interação */
  const g = { tubo: 0, tv: 0, solto: true, perto: null }, dentro = () => S.iris > 0.5, noCao = () => dentro() && S.xr > 0.4;
  const achar = (e) => (camera.updateMatrixWorld(), mirar(e, fixo, camera, dentro() ? (noCao() ? micro.orgaos : micro.campo) : A));
  gesto(pega, {
    arrastar: (d) => { if (noCao()) return micro.arrastar(d); g.solto = false; g.tubo += d; g.tv = 0; },
    soltar: (v) => { g.solto = true; if (noCao()) micro.soltar(v); else g.tv = v; },
    passar: (e) => (g.perto = e && achar(e)),
    clicar: (e) => {
      const id = achar(e); g.perto = id; if (!id) return;
      if (noCao()) aoOrgao(id); else if (id === 'cao') guia.v.festejar(); else if (id === 'tubo') { if (S.fila < 0.5) g.tv = 9; } else if (id === 'celula') micro.socar(); else if (id.startsWith('f-')) aoArea(id.slice(2)); else if (id.startsWith('par-')) par[id.slice(4)].v.festejar();
    },
  });

  const v3 = new T.Vector3(), o3 = new T.Object3D(), mist = { v: new T.Color(), b: new T.Color(), s: new T.Color() }, SG = new T.Color(M.SANGUE), HE = new T.Color(0x860b20), FX = new T.Color(0xf8ecdc), PL = new T.Color(M.PLASMA);
  const nevoa = [new T.Color(0x8f1128), new T.Color(0x0a0e3a)], borda = [corVec('#7d0c21'), corVec('#070a30')], meio = [corVec('#c2263f'), corVec('#1c2478')], alt = [0, 0, 0], pBase = -TH * 0.56; let t = 0;

  function desenharTubo(q) {
    const casa = fila(q, g.perto, camera), e = macio(S.fila), en = cv.entra, x = S.tx * q.hw, y = S.ty * q.hh + Math.sin(t * 0.9) * 0.05 * (1 - e) + (1 - en) * 2.6;
    suporte.position.set(casa ? mistura(x, casa.x, e) : x, casa ? mistura(y, casa.y, e) : y, 0); suporte.scale.setScalar(casa ? mistura(S.ts, casa.s, e) : S.ts); suporte.rotation.set(S.rx * (1 - e), 0, S.rz * (1 - e) - (1 - en) * 0.5); suporte.visible = S.ts > 0.01;
    const kl = cv.lam * (1 - S.k), ry = S.ry + S.giro + g.tubo + cv.volta + (1 - en) * 5; tubo.rotation.y = caixaLam.rotation.y = casa ? mistura(ry, casa.ry, e) : ry;
    tubo.scale.setScalar(Math.max(0.001, 1 - kl)); caixaLam.scale.setScalar(Math.max(0.001, kl)); tubo.visible = kl < 0.98; caixaLam.visible = kl > 0.02;
    // sangue misturado -> três camadas
    const s = macio(S.sep), hv = mistura(cv.a, 0.74 - 0.4 * s, S.k) * TH, hb = mistura(cv.b, 0.035 * s, S.k) * TH, hs = mistura(cv.c, 0.02 + 0.345 * s, S.k) * TH;
    mist.v.copy(cv.ca).lerp(mist.b.copy(SG).lerp(HE, s), S.k); mist.s.copy(cv.cc).lerp(mist.b.copy(SG).lerp(PL, s), S.k); mist.b.copy(cv.cb).lerp(FX, S.k); tubo.nivel(hv, hb, hs, mist.v, mist.b, mist.s);
    alt[0] = pBase + hv + hb + hs * 0.5; alt[1] = pBase + hv + hb * 0.5; alt[2] = pBase + hv * 0.55;
    const pap = 1 - lim((S.k - 0.2) * 2, 0, 1); tubo.etiquetaMalha.visible = pap > 0.01; tubo.papel.transparent = pap < 0.99; tubo.papel.opacity = pap;
    sTubo.position.set(suporte.position.x + S.rz * -1.2, S.ty * q.hh - 2.42 * S.ts, -1.2); sTubo.scale.set(4.2 * S.ts, 0.85 * S.ts, 1); sTubo.material.opacity = 0.7 * (1 - e) * en * (1 - S.nome); suporte.updateMatrixWorld();
    nome.visible = S.nome > 0.01; if (nome.visible) { const baixa = q.h < 520, l = q.hw * 1.13 * (baixa ? 1.15 : q.m ? 1.7 : 1.6); nome.scale.set(l, l, 1); nome.position.set(-mouse.x * 0.12 * q.mov, (q.m && !baixa ? 0.34 : baixa ? 0.3 : 0.14) * q.hh * 1.13 + (1 - S.nome) * -0.7, -1.6); nome.material.opacity = S.nome; }
  }
  function desenharBichos(q) {
    guia.g.position.set(S.dx * q.hw, S.dy * q.hh, 1.1); guia.g.scale.setScalar(S.ds); guia.g.visible = guia.s.visible = S.dx < 1.45; guia.s.position.set(guia.g.position.x + 0.15, guia.g.position.y + 0.06, 0.2); guia.s.scale.set(2.9 * S.ds, 0.6 * S.ds, 1);
    if (guia.g.visible) guia.v.passo(q.dt, olhar(((S.dx + 1) / 2) * q.w, q.h * 0.55));
    const deitado = q.m && q.h < 520, lugar = q.m && !deitado ? [[-0.4, -0.46, 0.66, -0.6], [0.24, -0.46, 0.68, -0.6], [-0.1, -0.72, 0.56, 0.8], [0.52, -0.74, 0.7, 0.8]] : [[0.17, -0.68, 1.36, -0.9], [0.52, -0.68, 1.4, -0.9], [0.35, -0.86, 1.04, 0.9], [0.72, -0.88, 1.3, 0.9]];
    par.forEach((b, i) => {
      b.g.visible = b.s.visible = S.bicho > 0.01; if (!b.g.visible) return; const [x, y, e, z] = lugar[i], s = e * Math.max(0.001, S.bicho); b.g.position.set(x * q.hw, y * q.hh, z); b.g.scale.setScalar(s); b.s.position.set(x * q.hw + 0.1, y * q.hh + 0.05, z - 0.5); b.s.scale.set(2.9 * s, 0.6 * s, 1); b.v.passo(q.dt, olhar(((x + 1) / 2) * q.w, q.h * 0.45));
    });
  }
  function desenharCelulasSoltas(q) {
    const forca = S.jato * cv.entra; jato.visible = forca > 0.01;
    if (jato.visible) { gotas.forEach((c, i) => { const k = forca * (q.m ? 0.72 : 1); o3.position.set(suporte.position.x + c.x * k * 1.15, S.ty * q.hh + c.y * k + Math.sin(t * c.v + c.a) * 0.05, c.z); o3.rotation.set(c.a + t * c.v * 0.5, c.b + t * 0.3 * c.v, 0); o3.scale.setScalar(c.s * Math.min(1, forca * 1.6)); o3.updateMatrix(); jato.setMatrixAt(i, o3.matrix); }); jato.instanceMatrix.needsUpdate = true; }
    [[-0.93, -0.86, 1.75, 0.5], [0.98, 0.66, 1.9, 0.9], [0.42, 1.02, 1.2, -0.5]].forEach(([x, y, s, v], i) => { const d = desfocadas[i]; d.position.set((x + Math.sign(x) * S.nome * 0.6) * q.hw * 0.78 + mouse.x * 0.12 * q.mov, (y + S.frente * 2.6 * (0.7 + i * 0.25)) * q.hh * 0.78 + Math.sin(t * 0.7 + i * 2) * 0.05, 2.6); d.scale.setScalar(s * (q.m ? 0.6 : 1)); d.material.rotation = Math.sin(t * 0.25 + i) * 0.4 + v; d.visible = S.frente < 0.98; });
  }
  function rotulosCamadas(q) {
    const on = S.k > 0.5 && S.iris < 0.4; camadas.forEach((c, i) => {
      if (!on) { c.style.opacity = 0; return; } v3.set(M.TG.r + 0.02, alt[i], 0); suporte.localToWorld(v3).project(camera);
      c.style.transform = `translate(${((v3.x + 1) / 2) * q.w}px,${((1 - v3.y) / 2) * q.h}px)`; c.style.opacity = lim((S.sep - 0.55 - i * 0.1) * 5, 0, 1) * lim((6.32 - S.pos) * 6, 0, 1);
    });
  }
  function abrirLente(q) {
    const { u } = lente, saindo = S.xr > 0.5, k = macio(lim(S.iris * 1.5, 0, 1)), fx = q.w * (q.m ? 0.5 : 0.6), fy = q.h * 0.5; let ox = q.w * (q.m ? 0.5 : 0.68), oy = q.h * (q.m ? 0.4 : 0.42);
    if (!saindo) { v3.set(0, alt[1], 0); suporte.localToWorld(v3).project(camera); ox = ((v3.x + 1) / 2) * q.w; oy = ((v3.y + 1) / 2) * q.h; } // nasce na camada das células de defesa
    const cx = mistura(ox, fx, k), cy = mistura(oy, fy, k), max = Math.hypot(Math.max(fx, q.w - fx), Math.max(fy, q.h - fy)) + 50;
    u.tam.value.set(q.w, q.h); u.c.value.set(cx, cy); u.r.value = S.iris * max; u.w.value = Math.min(q.m ? 20 : 34, S.iris * 220); u.cor.value.lerpVectors(borda[0], borda[1], S.noite); u.meio.value.lerpVectors(meio[0], meio[1], S.noite); B.fog.color.copy(nevoa[0]).lerp(nevoa[1], S.noite); lente.desenhar();
    camera.zoom = saindo ? 1 : mistura(0.42, 1, macio(S.iris)); camera.updateProjectionMatrix(); micro.desenhar(q, g.perto, camera); G.R.render(B, camera); // o zoom dá a sensação de mergulho
    if (camera.zoom !== 1) { camera.zoom = 1; camera.updateProjectionMatrix(); }
  }
  function mostrarDica(q, r) {
    const texto = dentro() && !noCao() && S.iris > 0.95 && NOMES[g.perto === 'celula' ? estado.campo : g.perto]; dica.classList.toggle('visivel', !!texto); if (texto) { dica.textContent = texto; dica.style.transform = `translate(${lim((mouse.px ?? 0) - r.left + 18, 8, q.w - 130)}px,${(mouse.py ?? 0) - r.top - 42}px)`; }
  }

  function desenhar(dt, W, H) {
    const r = fixo.getBoundingClientRect(); if (!recortar(r, W, H)) return;
    const mov = calmo.matches ? 0 : 1, hh = D * Math.tan((13 * Math.PI) / 180), q = { w: r.width, h: r.height, hh, hw: (hh * r.width) / r.height, m: cel(), dt, mov, t: (t += dt * mov) };
    camera.aspect = r.width / r.height; camera.position.set(mouse.x * 0.35 * mov, mouse.y * 0.2 * mov, D); camera.lookAt(0, 0, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (g.solto) { g.tubo = suave(g.tubo + g.tv * dt, 0, 1.1, dt); g.tv *= Math.exp(-2.4 * dt); }
    if (S.iris < 0.999) {
      const u = fitas.u; u.tam.value.set(q.w, q.h); u.t.value = t; u.f.value = S.fita; u.forca.value = 1 - Math.max(S.fila * 0.45, S.nome * 0.35, (1 - S.bicho * 0.4) * 0.55 * T.MathUtils.smoothstep(S.fita, 0.2, 0.3)); // mais suave atrás dos textos
      fitas.desenhar();
      desenharTubo(q); desenharBichos(q); desenharCelulasSoltas(q); G.R.clearDepth(); G.R.render(A, camera);
    }
    rotulosCamadas(q); if (S.iris > 0.001) abrirLente(q); mostrarDica(q, r);
  }
  return {
    desenhar, trocar, girarCao: (d) => micro.soltar(d * 3.2), entrar: () => gsap.to(cv, { entra: 1, duration: 1.7, ease: 'expo.out' }),
    aquecer() { G.R.compile(B, camera); AREAS.forEach((a) => G.R.initTexture(M.etiqueta(a.nome, a.cor, a.textoEtiqueta))); }, // evita engasgos na primeira passagem
    menos() { jato.count = Math.floor(N * 0.55); micro.menos(); },
  };
}
