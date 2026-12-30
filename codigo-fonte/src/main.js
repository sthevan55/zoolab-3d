// Partida: liga interface, rolagem e cenas, e cuida do desempenho
import * as T from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { $, $$, G, calmo, mouse, suave } from './base.js';
import { estudio } from './materiais.js';
import { carregarMalhas } from './celulas.js';
import { com3d, escolherArea, estado, iniciarInterface, ligar, verExames } from './interface.js';
import { CAPS, FIM, PARADAS, S, cel, roteiro } from './roteiro.js';
import { criarJornada } from './jornada.js';
import { criarRetratos } from './retratos.js';
import { criarPalcos } from './secoes.js';
import { criarAnatomia } from './anatomia.js';
import { situacao } from './horario.js';
gsap.registerPlugin(ScrollTrigger);

const raiz = document.documentElement, sec = $('#jornada'), pontos = $$('#pontos button'); let lenis = null, linha = null;

/* ---------- navegação ---------- */
const rolar = (y) => { if (lenis) lenis.scrollTo(y, { duration: 1.6 }); else scrollTo({ top: y, behavior: 'auto' }); };
function irPara(i) { if (com3d()) rolar(sec.offsetTop + (PARADAS[i] / FIM) * (sec.offsetHeight - innerHeight)); else $$('.cap')[i].scrollIntoView(); }
function ligarLinks() {
  $$('[data-cap]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); irPara(+b.dataset.cap); }));
  $$('a[href^="#"]:not([data-cap])').forEach((a) => a.addEventListener('click', (e) => { const el = $(a.getAttribute('href')); if (!el || !com3d()) return; e.preventDefault(); rolar(el.getBoundingClientRect().top + scrollY - (el.id === 'topo' ? 0 : 60)); el.tabIndex = -1; el.focus({ preventScroll: true }); }));
}

/* ---------- capítulos ---------- */
function montarRolagem() {
  linha?.scrollTrigger?.kill(); linha?.kill(); const caps = $$('.cap'), partes = (c) => [...c.querySelectorAll('.sobe')]; gsap.set(caps, { clearProps: 'all' }); caps.forEach((c) => gsap.set(partes(c), { clearProps: 'opacity,transform,clipPath' }));
  linha = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: calmo.matches ? true : 0.35 } }); roteiro(linha, cel() && innerHeight > 520); linha.to({}, { duration: 0.001 }, FIM - 0.001);
  caps.forEach((c, i) => {
    const [a, b] = CAPS[i], p = partes(c), t = p.filter((e) => e.matches('h1, h2')), o = p.filter((e) => !e.matches('h1, h2'));
    if (a !== null) { if (c.id !== 'bichos') linha.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, a); if (t.length) linha.fromTo(t, { clipPath: 'inset(0% -5% 100% -5%)', y: 70 }, { clipPath: 'inset(-12% -5% -25% -5%)', y: 0, duration: 0.34, ease: 'power3.out' }, a); if (o.length) linha.fromTo(o, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.24, stagger: 0.04, ease: 'power3.out' }, a + 0.12); }
    if (b !== null) linha.to(p, { y: (_, e) => (e.id === 'nomes-fila' ? 0 : -46), opacity: 0, duration: 0.24, stagger: 0.02, ease: 'power2.in', overwrite: false }, b).to(c, { autoAlpha: 0, duration: 0.05 }, b + 0.3);
  });
  // retratos: a foto surge da escuridão, do fundo para a frente
  const quadro = $('.retratos'), fotos = $$('.retratos a'); gsap.set([quadro, fotos], { clearProps: 'opacity,transform' }); linha.set('#bichos', { autoAlpha: 1 }, 8.15).fromTo(quadro, { opacity: 0 }, { opacity: 1, duration: 0.5 }, 8.15); const anda = calmo.matches ? 0 : 1;
  // cão, gato, cavalo e boi: cada um chega do seu lado e, até o fim, quem está atrás sobe devagar
  fotos.forEach((f, k) => { const t = 8.27 + [0.24, 0.3, 0, 0.12][k]; linha.fromTo(f, { opacity: 0, x: [-50, -30, 0, 60][k] * anda * (cel() && k < 2 ? -1 : 1), y: [30, 40, 56, 34][k] * anda, scale: 1 + 0.06 * anda }, { opacity: 1, x: 0, y: [0, 4, 14, 20][k] * anda, scale: 1, duration: 0.5, ease: 'power2.out' }, t).to(f, { y: 0, duration: FIM - t - 0.5 }, t + 0.5); });
  // o começo da próxima seção aparece embaixo das fotos, para ninguém achar que o site acabou
  const aba = $('#continua'); gsap.set(aba, { clearProps: 'transform' }); linha.fromTo(aba, { yPercent: 105 }, { yPercent: 0, duration: 0.4, ease: 'power3.out' }, 8.4);
  ScrollTrigger.refresh();
}
let ativo = -1; const tituloDentro = $('#anatomia h2');
function acompanhar() {
  S.pos = linha ? linha.time() : 0; let i = PARADAS.length - 1; while (i > 0 && S.pos < (CAPS[i][0] ?? 0) - 0.15) i--;
  if (i !== ativo) { ativo = i; pontos.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); }
  const fim = sec.getBoundingClientRect().bottom, fora = fim < innerHeight - 30; raiz.classList.toggle('fora', fora); raiz.classList.toggle('titulo-dentro', fora && tituloDentro.getBoundingClientRect().top < innerHeight - 40); raiz.classList.toggle('retratando', S.bicho > 0.3); raiz.classList.toggle('noite', S.iris > 0.62 && !fora);
}

/* ---------- desempenho: começa leve em aparelhos simples e reduz em etapas se os quadros caírem ---------- */
G.leve = cel() || (navigator.hardwareConcurrency ?? 8) <= 4 || (navigator.deviceMemory ?? 8) <= 4;
function criarVigia(jornada) {
  let lento = 0; const v = { corte: 1.5 }, etapas = [() => { v.corte = 1.25; }, () => jornada.menos(), () => { v.corte = 1; }, () => { v.corte = 0.8; }];
  v.medir = (dt) => { lento = dt > 0.024 ? lento + 1 : Math.max(0, lento - 0.5); if (lento > 45 && etapas.length) { lento = 0; etapas.shift()(); raiz.dataset.economia = 4 - etapas.length; } };
  return v;
}

function criarRenderizador() {
  const R = (G.R = new T.WebGLRenderer({ canvas: $('#cena'), antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' })); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.autoClear = false;
  const pm = new T.PMREMGenerator(R); G.env = pm.fromScene(estudio(), 0.008).texture; pm.dispose();
  // se a placa de vídeo reiniciar, a página recarrega (no máximo uma vez por minuto) para refazer as texturas
  R.domElement.addEventListener('webglcontextrestored', () => { try { if (Date.now() - (+sessionStorage.recarga || 0) < 6e4) return; sessionStorage.recarga = Date.now(); } catch { return; } location.reload(); });
  return R;
}
async function partida() {
  if (!com3d()) return;
  try { await Promise.race([Promise.all(['700 60px "Instrument Sans Variable"', '450 60px "Newsreader Variable"'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 1500))]); } catch { /* segue com a fonte do sistema */ }
  const R = criarRenderizador(), jornada = criarJornada({ estado, aoArea: (id) => escolherArea(id) }), retratos = criarRetratos(), palcos = criarPalcos(), anatomia = criarAnatomia({ aoArea: (id) => verExames(id) }), vigia = criarVigia(jornada), tela = R.domElement; R.setScissorTest(true);
  ligar.trocar = jornada.trocar;
  const formato = () => (cel() ? (innerHeight > 520 ? 'em pé' : 'deitado') : 'computador');
  montarRolagem(); let m = formato(); addEventListener('resize', () => { if (formato() !== m) { m = formato(); montarRolagem(); } });
  if (!calmo.matches) { lenis = new Lenis({ lerp: 0.1 }); lenis.on('scroll', ScrollTrigger.update); }
  let W = 0, H = 0, dpr = 0, ant = performance.now(), quadros = 0, ativo = 0, falta = -1, pronta = false; jornada.preparar().then(() => { pronta = true; ant = performance.now(); });
  const buscarMalhas = (vezes = 4) => carregarMalhas().then(() => { falta = 99; }).catch((e) => { console.warn(e.message); if (vezes > 1) setTimeout(buscarMalhas, 5000, vezes - 1); });
  R.setAnimationLoop((t) => {
    const dt = Math.min(0.05, Math.max(0, (t - ant) / 1000)); ant = t; lenis?.raf(t); acompanhar(); if (!pronta) return; if (++quadros > 90) vigia.medir(dt);
    const w = tela.clientWidth, h = tela.clientHeight, q = Math.min(devicePixelRatio || 1, vigia.corte); if (w !== W || h !== H || q !== dpr) { W = w; H = h; dpr = q; R.setPixelRatio(q); R.setSize(w, h, false); }
    ativo = suave(ativo, t - mouse.quando < 900 ? 1 : 0, t - mouse.quando < 900 ? 6 : 1.3, dt); mouse.x = suave(mouse.x, (mouse.tx ?? 0) * ativo, 3.4, dt); mouse.y = suave(mouse.y, (mouse.ty ?? 0) * ativo, 3.4, dt); // cursor parado: tudo volta ao repouso
    if (G.pintou) { G.pintou = false; R.setViewport(0, 0, W, H); R.setScissor(0, 0, W, H); R.clear(); } // sem cena na tela, a tela transparente já está limpa: não gasta bateria
    jornada.desenhar(dt, W, H); if (!raiz.classList.contains('fora')) retratos(dt); anatomia.desenhar(dt, W, H); for (const p of palcos) p.desenhar(dt, W, H);
    if (quadros === 1) { raiz.classList.add('pronto'); jornada.entrar(); } if (quadros === 40) buscarMalhas(); if (falta > 0 && quadros % 3 === 0) falta = jornada.construir();
  });
}

ligar.irPara = irPara; ligar.irSecao = (el) => { if (com3d()) rolar(el.getBoundingClientRect().top + scrollY - 76); else el.scrollIntoView(); }; iniciarInterface(); ligarLinks(); situacao(); setInterval(situacao, 5000);
partida().catch((e) => { console.warn('3D indisponível neste navegador:', e.message); raiz.classList.remove('com3d'); ligar.trocar = null; linha?.scrollTrigger?.kill(); G.R?.setAnimationLoop(null); });
