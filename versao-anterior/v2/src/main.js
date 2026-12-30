import * as T from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as M from './modelos.js';
import { AREAS, CAMPOS, ORGAOS } from './dados.js';
import { $, $$, G, Palco, calmo, mouse, olharDe, recortar, suave, vida } from './base.js';
import { FIM, S, criarJornada, roteiro } from './jornada.js';
gsap.registerPlugin(ScrollTrigger);

const raizDoc = document.documentElement, com3d = () => raizDoc.classList.contains('com3d');
const zap = (t) => `https://wa.me/5567991416405?text=${encodeURIComponent(t)}`;
const pega = (id) => AREAS.find((a) => a.id === id), nomeDe = (a) => a.completo ?? a.nome;
let inicial = 'bioquimica'; try { inicial = pega(new URLSearchParams(location.search).get('area'))?.id ?? inicial; } catch {}
const estado = { area: inicial, campo: 'saudavel', orgao: 'rins', pedido: { quem: 'vet', animal: 'cao', area: '' } };
let jornada = null, lenis = null, linha = null;

/* ---------- textos que mudam com a área ---------- */
const marcar = (sel, v) => $$(sel).forEach((b) => b.setAttribute('aria-pressed', b.value === v));
$('#escala').innerHTML = AREAS.map((a) => `<button type="button" value="${a.id}" style="--c:${a.tampa ?? a.cor}" aria-label="${nomeDe(a)}"><i></i></button>`).join('');
$('#menu-areas').innerHTML = AREAS.map((a) => `<button type="button" value="${a.id}" style="--c:${a.tampa ?? a.cor}"><i></i>${nomeDe(a)}</button>`).join('');
$('#pedido-area').innerHTML = '<option value="">Ainda não sei</option>' + AREAS.map((a) => `<option value="${a.id}">${nomeDe(a)}</option>`).join('');
$('#cartoes').insertAdjacentHTML('afterbegin', AREAS.map((a) => `<li class="cartao" style="--c:${a.cor};--f:${a.fundo}"><div class="vaso" data-area="${a.id}"></div><h3>${nomeDe(a)}</h3><p>${a.itens.join(', ')}</p><p class="acoes"><button type="button" class="botao" value="${a.id}">Explorar</button><a class="botao claro" target="_blank" rel="noopener" href="${zap(`Olá! Gostaria de saber sobre os exames de ${nomeDe(a).toLowerCase()} do ZooLab.`)}">Perguntar</a></p></li>`).join(''));

function textos(a) {
  const t = $$('#titulo .l > span'); t[0].textContent = a.titulo[0]; t[1].firstChild.textContent = a.titulo[1];
  $('#area-atual').textContent = nomeDe(a); $('#intro').textContent = a.texto; $('#ir-area').firstChild.textContent = `Conhecer ${a.nome.toLowerCase()}`;
  $('#ficha-nome').textContent = nomeDe(a).replace(' e ', ' e\u00a0'); $('#ficha-texto').textContent = a.texto;
  $('#ficha').innerHTML = `<div><dt>Amostra</dt><dd>${a.amostra}</dd></div><div><dt>Exemplos</dt>${a.itens.map((i) => `<dd>${i}</dd>`).join('')}</div>`;
  const p = $('#pedir-topo'); p.lastElementChild.textContent = a.nome;
}
function cores(a) { const e = raizDoc.style; e.setProperty('--cor', a.cor); e.setProperty('--corescura', a.escuro); e.setProperty('--tinte', a.fundo); }
function escolherArea(id, topo) {
  const a = pega(id), mudou = id !== estado.area; estado.area = id; marcar('#escala button, #menu-areas button', id);
  const i = AREAS.indexOf(a); $('#escala').style.setProperty('--i', i); cores(a); fecharMenu();
  estado.pedido.area = id; $('#pedido-area').value = id; atualizarPedido();
  if (mudou) {
    jornada?.trocar(a);
    if (calmo.matches || !com3d()) textos(a);
    else { const l = $$('#titulo .l > span'), f = $$('#intro, #ficha-nome, #ficha-texto, #ficha'); gsap.killTweensOf([l, f]);
      gsap.timeline().to(l, { yPercent: -112, duration: 0.32, ease: 'power3.in', stagger: 0.05 }).to(f, { opacity: 0, duration: 0.25 }, 0).add(() => textos(a)).set(l, { yPercent: 112 }).to(l, { yPercent: 0, duration: 0.65, ease: 'power4.out', stagger: 0.07 }).to(f, { opacity: 1, duration: 0.4 }, '<'); }
    try { history.replaceState(null, '', `?area=${id}${location.hash}`); } catch {}
  }
  if (topo) irPara(0);
}
const menu = $('#menu-areas'), abre = $('#abre-menu');
function fecharMenu() { menu.hidden = true; abre.setAttribute('aria-expanded', 'false'); }
abre.addEventListener('click', () => { menu.hidden = !menu.hidden; abre.setAttribute('aria-expanded', String(!menu.hidden)); if (!menu.hidden) $('[aria-pressed=true]', menu)?.focus(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { fecharMenu(); abre.focus(); } });
document.addEventListener('click', (e) => { if (!e.target.closest('.troca')) fecharMenu(); });
const ouvir = (sel, f) => $(sel).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) f(b.value); });
ouvir('#escala', (v) => escolherArea(v)); ouvir('#menu-areas', (v) => { escolherArea(v); abre.focus(); }); ouvir('#cartoes', (v) => escolherArea(v, true));

function escolherCampo(id) { estado.campo = id; marcar('#lista-campos button', id); $('#campo-nome').textContent = CAMPOS[id].nome; $('#campo-texto').textContent = CAMPOS[id].texto; }
function escolherOrgao(id) {
  if (!ORGAOS[id]) return; estado.orgao = id; const o = ORGAOS[id]; $$('[data-orgao]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.orgao === id));
  $('#orgao-nome').textContent = o.nome; $('#orgao-texto').textContent = o.texto; const b = $('#orgao-area'); b.textContent = `Ver ${pega(o.area).nome.toLowerCase()}`; b.value = o.area;
}
ouvir('#lista-campos', escolherCampo); $$('[data-orgao]').forEach((b) => b.addEventListener('click', () => escolherOrgao(b.dataset.orgao)));
$('#orgao-area').addEventListener('click', (e) => { escolherArea(e.currentTarget.value); irPara(1); });
$$('[data-gira]').forEach((b) => b.addEventListener('click', () => jornada?.girarCao(+b.dataset.gira)));

function atualizarPedido() {
  const p = estado.pedido, q = { vet: 'Sou médico(a) veterinário(a)', tutor: 'Sou tutor(a)' }[p.quem], an = { cao: 'um cão', gato: 'um gato', outro: 'outro animal' }[p.animal], a = pega(p.area);
  const t = `Olá, ZooLab! ${q} e preciso de exame para ${an}. ` + (a ? `Área: ${nomeDe(a).toLowerCase()}. ` : 'Ainda não sei qual exame pedir. ') + 'Pode me orientar sobre preparo, coleta e valores?';
  $('#previa').textContent = t; $('#pedido-zap').href = zap(t);
}
$('#form-pedido').addEventListener('change', (e) => { estado.pedido[e.target.name] = e.target.value; atualizarPedido(); });
$('#form-pedido').addEventListener('submit', (e) => e.preventDefault());
$('#copiar').addEventListener('click', async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#endereco').innerText.replace(/\s*\n\s*/g, ', ')); b.textContent = 'Endereço copiado'; } catch { b.textContent = 'Selecione o texto acima'; } setTimeout(() => { b.textContent = 'Copiar endereço'; }, 2500); });

/* ---------- horário de Três Lagoas ---------- */
const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Campo_Grande', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
let ag, agT = -1;
function agora() { const s = Math.floor(Date.now() / 1000); if (s === agT) return ag; agT = s; const p = Object.fromEntries(fmt.formatToParts(new Date()).map((x) => [x.type, x.value])); return (ag = { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), h: +p.hour, m: +p.minute, s: +p.second }); }
function situacao() {
  const { d, h, m } = agora(), t = h + m / 60, util = d > 0 && d < 6, ab = util && ((t >= 8 && t < 11) || (t >= 13 && t < 17));
  $('#hora').textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; $('#situacao').textContent = ab ? 'Horário de atendimento' : 'Fora do horário'; $('#situacao').dataset.aberto = ab;
  $('#proxima').textContent = ab ? `Atendimento até as ${t < 11 ? 11 : 17}h.` : util && t < 8 ? 'Voltamos hoje às 8h.' : util && t < 13 ? 'Voltamos hoje às 13h.' : d >= 5 ? 'Voltamos na segunda-feira às 8h.' : 'Voltamos amanhã às 8h.';
}

/* ---------- rolagem: GSAP conduz os capítulos, Lenis suaviza ---------- */
// entrada, permanência e saída de cada capítulo, na régua de 0 a FIM
const CAPS = [[null, 0.32], [0.82, 1.72], [2.12, 3.48], [4.12, 5.3], [5.95, 7.12], [7.75, null]], PARADAS = [0, 1.25, 3.38, 4.75, 6.5, 8.7];
const secJ = $('#jornada'), pontos = $$('#pontos button');
const yDe = (i) => secJ.offsetTop + (PARADAS[i] / FIM) * (secJ.offsetHeight - innerHeight);
function rolar(y) { if (lenis) lenis.scrollTo(y, { duration: 1.6 }); else scrollTo({ top: y, behavior: calmo.matches ? 'auto' : 'smooth' }); }
function irPara(i) { if (com3d()) rolar(yDe(i)); else $$('.cap')[i].scrollIntoView(); }
$$('[data-cap]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); irPara(+b.dataset.cap); }));
$$('a[href^="#"]:not([data-cap])').forEach((a) => a.addEventListener('click', (e) => { const el = $(a.getAttribute('href')); if (!el || !com3d()) return; e.preventDefault(); rolar(el.getBoundingClientRect().top + scrollY - (el.id === 'topo' ? 0 : 60)); el.tabIndex = -1; el.focus({ preventScroll: true }); }));

function montarRolagem() {
  linha?.scrollTrigger?.kill(); linha?.kill();
  const caps = $$('.cap'); gsap.set(caps, { clearProps: 'all' }); gsap.set($$('.cap > *'), { clearProps: 'opacity,transform' });
  linha = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: secJ, start: 'top top', end: 'bottom bottom', scrub: calmo.matches ? true : 0.35 } });
  roteiro(linha);
  linha.to({}, { duration: 0.001 }, FIM - 0.001);
  caps.forEach((c, i) => {
    const [a, b] = CAPS[i], f = [...c.children];
    if (a !== null) linha.fromTo(c, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, a).fromTo(f, { y: 56, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.035, ease: 'power3.out', immediateRender: true }, a);
    if (b !== null) linha.to(f, { y: -46, opacity: 0, duration: 0.24, stagger: 0.02, ease: 'power2.in', overwrite: false }, b).to(c, { autoAlpha: 0, duration: 0.05 }, b + 0.3);
  });
  ScrollTrigger.refresh();
}
let ativo = -1, escuro = null;
function acompanhar() {
  S.pos = linha ? linha.time() : 0; const p = S.pos; let i = PARADAS.length - 1; while (i > 0 && p < (CAPS[i][0] ?? 0) - 0.15) i--;
  if (i !== ativo) { ativo = i; pontos.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); }
  const r = secJ.getBoundingClientRect(), fora = r.bottom < innerHeight - 30, e = S.iris > 0.62 && r.bottom > 40;
  raizDoc.classList.toggle('fora', fora); raizDoc.classList.toggle('desceu', p > 0.5); if (e !== escuro) { escuro = e; raizDoc.classList.toggle('noite', e); }
}

/* ---------- vitrine e seções finais ---------- */
function criarVitrine() {
  const vasos = $$('.vaso'), c = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.1, 40), itens = {}; c.environment = G.env; c.environmentIntensity = 0.75;
  const l = new T.DirectionalLight(0xfff4e2, 2.4); l.position.set(-3, 5, 6); c.add(l); cam.position.set(0, 0.25, 12.5); cam.lookAt(0, 0, 0); const kk = new T.Color(), k2 = new T.Color(), k3 = new T.Color();
  vasos.forEach((el) => { el.addEventListener('pointerenter', () => { el.v = 1; }); el.addEventListener('pointerleave', () => { el.v = 0; }); el.closest('li').addEventListener('pointerenter', () => { el.v = 1; }); el.closest('li').addEventListener('pointerleave', () => { el.v = 0; }); el.g = 0; });
  const fazer = (a) => { const g = new T.Group(); if (a.lamina) { const s = M.lamina('Citologia'); s.scale.setScalar(2.6); s.position.y = -1.85; g.add(s); } else { const t = M.tuboGigante(), h = M.TG.h, q = a.liquido; t.papel.map = M.etiqueta(a.nome, a.cor, a.textoEtiqueta); t.tampa.color.set(a.tampa ?? a.cor); t.nivel(q[0][0] * h, q[0][1] * h, q[0][2] * h, kk.set(q[1][0]), k2.set(q[1][1]), k3.set(q[1][2])); g.add(t); } g.rotation.z = -0.2; c.add(g); return g; };
  return (dt, W, H) => vasos.forEach((el, i) => {
    const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return; const a = AREAS[i], o = (itens[a.id] ??= fazer(a)); if (!recortar(r, W, H)) return;
    for (const k in itens) itens[k].visible = k === a.id; el.g = suave(el.g, el.v ? 1 : 0, 5, dt); o.rotation.y = calmo.matches ? 0 : -0.25 + el.g * 0.65 + mouse.x * 0.12; o.rotation.z = -0.2 + el.g * 0.14; o.scale.setScalar(1 + el.g * 0.07);
    cam.aspect = r.width / r.height; cam.updateProjectionMatrix(); G.R.render(c, cam);
  });
}
const palcosFinais = () => [
  new Palco('horario', { L: 2.95, A: 3.05, centro: [0, 0, 0], alt: 0.03, az: -0.2, chao: null, rolagem: 0.8,
    montar(g, p) { p.r = M.relogio(); g.add(p.r); const par = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x3a1500, opacity: 0.2 })); par.position.z = -0.16; par.receiveShadow = true; p.cena.add(par); },
    animar(dt, p) { const { h, m, s } = agora(), { hora, minuto, seg } = p.r.ponteiros, v = Math.PI * 2; hora.rotation.z = -(((h % 12) + m / 60) / 12) * v; minuto.rotation.z = -((m + s / 60) / 60) * v; seg.rotation.z = -(s / 60) * v; } }),
  new Palco('contato', { L: 3.1, A: 2.75, centro: [0.05, 1.1, 0], forca: 0.45, sombra: 0x000000,
    montar(g, p) { p.pino = M.pino(); p.pino.scale.setScalar(1.35); p.pino.position.set(-0.5, 0.02, -0.25); p.pino.userData.id = 'pino'; const c = M.gato(); c.scale.setScalar(1.12); c.position.set(0.85, 0, 0.2); c.rotation.y = -0.3; c.userData.id = 'gato'; g.add(p.pino, c); p.gato = vida(c); p.salto = 0; },
    animar(dt, p) { p.gato.passo(dt, olharDe(p.el, 0.2)); p.salto = Math.max(0, p.salto - dt); const q = calmo.matches ? 0 : 1; p.pino.position.y = 0.02 + q * Math.abs(Math.sin(p.salto * Math.PI * 2)) * p.salto * 0.4; p.pino.rotation.y = 0.2 + q * Math.sin(p.t * 0.7) * 0.25; },
    clicar(id) { if (id === 'gato') this.gato.festejar(); else this.salto = 1; } }),
];

/* ---------- partida ---------- */
textos(pega(estado.area)); escolherArea(estado.area); estado.pedido.area = ''; $('#pedido-area').value = '';
{ for (const [k, v] of new FormData($('#form-pedido'))) estado.pedido[k] = v; atualizarPedido(); }
escolherCampo('saudavel'); escolherOrgao('rins'); situacao(); setInterval(situacao, 5000);

async function partida() {
  if (!com3d()) return;
  try { await Promise.race([Promise.all([document.fonts.load('900 60px "Gabarito Variable"'), document.fonts.load('600 60px "Gabarito Variable"')]), new Promise((r) => setTimeout(r, 1500))]); } catch {}
  const tela = $('#cena'), R = (G.R = new T.WebGLRenderer({ canvas: tela, antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' }));
  R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.autoClear = false;
  const pm = new T.PMREMGenerator(R); G.env = pm.fromScene(new RoomEnvironment(), 0.03).texture; pm.dispose();
  jornada = criarJornada({ estado, aoOrgao: escolherOrgao }); const vitrine = criarVitrine(), palcos = palcosFinais(); R.setScissorTest(true);
  montarRolagem(); let largo = innerWidth > 860; addEventListener('resize', () => { if (innerWidth > 860 !== largo) { largo = !largo; montarRolagem(); } });
  if (!calmo.matches) { lenis = new Lenis({ lerp: 0.1 }); lenis.on('scroll', ScrollTrigger.update); }
  let W = 0, H = 0, dpr = 0, ant = performance.now(), lento = 0, corte = 1.75;
  R.setAnimationLoop((t) => {
    const dt = Math.min(0.05, Math.max(0, (t - ant) / 1000)); ant = t; lenis?.raf(t); acompanhar();
    lento = dt > 0.024 ? lento + 1 : Math.max(0, lento - 0.5); if (lento > 40 && corte > 1) { corte = Math.max(1, corte - 0.25); lento = 0; } // aparelho lento: menos resolução
    const w = tela.clientWidth, h = tela.clientHeight, q = Math.min(devicePixelRatio || 1, corte); if (w !== W || h !== H || q !== dpr) { W = w; H = h; dpr = q; R.setPixelRatio(q); R.setSize(w, h, false); }
    mouse.x = suave(mouse.x, mouse.tx ?? 0, 4, dt); mouse.y = suave(mouse.y, mouse.ty ?? 0, 4, dt);
    R.setViewport(0, 0, W, H); R.setScissor(0, 0, W, H); R.clear(); jornada.desenhar(dt, W, H); vitrine(dt, W, H); for (const p of palcos) p.desenhar(dt, W, H);
  });
  raizDoc.classList.add('pronto');
  // se a placa de vídeo reiniciar, a página recarrega (no máximo uma vez por minuto) para refazer as texturas
  tela.addEventListener('webglcontextrestored', () => { try { if (Date.now() - (+sessionStorage.recarga || 0) < 6e4) return; sessionStorage.recarga = Date.now(); } catch { return; } location.reload(); });
}
partida().catch((e) => { console.warn('3D indisponível neste navegador:', e.message); raizDoc.classList.remove('com3d'); jornada = null; linha?.scrollTrigger?.kill(); });
