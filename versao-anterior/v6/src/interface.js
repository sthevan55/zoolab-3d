// Textos, seletores e formulário. Não depende do 3D: funciona igual sem ele.
import { gsap } from 'gsap';
import { AREAS, CAMPOS, EQUIPE, MARCA, ORGAOS, WHATSAPP, nomeDe } from './dados.js';
import { $, $$, calmo } from './base.js';

const raiz = document.documentElement, pega = (id) => AREAS.find((a) => a.id === id);
export const com3d = () => raiz.classList.contains('com3d');
const zap = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const areaDaUrl = () => { try { return pega(new URLSearchParams(location.search).get('area'))?.id; } catch { return null; } };
// "marca" vale até alguém escolher uma área: o site abre com as cores do laboratório
export const estado = { area: areaDaUrl() ?? 'hematologia', marca: !areaDaUrl(), campo: 'saudavel', orgao: 'rins', pedido: { quem: 'vet', animal: 'cao', area: '' } };
/** main.js liga aqui o que a cena precisa saber */
export const ligar = { trocar: null, girar: null, irPara: null };

const marcar = (sel, v) => $$(sel).forEach((b) => b.setAttribute('aria-pressed', b.value === v));
function montarListas() {
  const bot = (a, dentro, extra = '') => `<button type="button" value="${a.id}" style="--c:${a.tampa ?? a.cor}" ${extra}>${dentro}</button>`;
  $('#escala').innerHTML = AREAS.map((a) => bot(a, '<i></i>', `aria-label="${nomeDe(a)}"`)).join('');
  $('#menu-areas').innerHTML = AREAS.map((a) => bot(a, `<i></i>${nomeDe(a)}`)).join('');
  $('#nomes-fila').innerHTML = AREAS.map((a) => bot(a, a.nome, `data-tubo="${a.id}"`)).join('');
  $('#pedido-area').innerHTML = '<option value="">Ainda não sei</option>' + AREAS.map((a) => `<option value="${a.id}">${nomeDe(a)}</option>`).join('');
  $('#lista-exames').innerHTML = AREAS.map((a) => `<li data-area="${a.id}" style="--c:${a.cor};--e:${a.escuro};--f:${a.fundo};--l:${a.claro}"><h3><button type="button" value="${a.id}">${nomeDe(a)}</button></h3><div><p><b>${a.amostra}</b></p><p>${a.itens.map((t, i) => (i && /^.[a-zà-ú]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t)).join(', ')}</p><a href="${zap(`Olá! Gostaria de saber sobre os exames de ${nomeDe(a).toLowerCase()} do ZooLab.`)}" target="_blank" rel="noopener">Perguntar<span class="so-leitor"> sobre ${nomeDe(a)}</span></a></div></li>`).join('');
  const falta = EQUIPE.some((p) => !p.nome); $('#equipe-aviso').hidden = !falta; $('#equipe-lista').innerHTML = EQUIPE.map((p) => `<li>${p.nome || 'Nome a confirmar'}, ${p.funcao || 'função a confirmar'}</li>`).join('');
}

function textos(a) {
  const t = $$('#titulo .l > span'); t[0].textContent = a.titulo[0]; t[1].firstChild.textContent = a.titulo[1];
  $('#area-atual').textContent = nomeDe(a); $('#ir-area').firstChild.textContent = `Conhecer ${a.nome.toLowerCase()}`; $$('.area-texto').forEach((e) => { e.textContent = a.texto; }); $$('.area-nome').forEach((e) => { e.textContent = nomeDe(a).replace(' e ', ' e\u00a0'); });
  $('#ficha').innerHTML = `<div><dt>Amostra</dt><dd>${a.amostra}</dd></div><div><dt>Exemplos</dt>${a.itens.map((i) => `<dd>${i}</dd>`).join('')}</div>`; $('#pedir-topo').lastElementChild.textContent = a.nome;
}
function trocarTextos(a) {
  if (calmo.matches || !com3d()) return textos(a);
  const l = $$('#titulo .l > span'), f = $$('.area-nome, .area-texto, #ficha'); gsap.killTweensOf([l, f]);
  gsap.timeline().to(l, { yPercent: -112, duration: 0.26, ease: 'power3.in', stagger: 0.04 }).to(f, { opacity: 0, duration: 0.18 }, 0).add(() => textos(a)).set(l, { yPercent: 112 }).to(l, { yPercent: 0, duration: 0.65, ease: 'power4.out', stagger: 0.07 }).to(f, { opacity: 1, duration: 0.35 }, '<');
}
export function escolherArea(id, capitulo) {
  const mudou = id !== estado.area || estado.marca; estado.marca = false; mostrarArea(id, mudou);
  if (capitulo !== undefined) ligar.irPara?.(capitulo);
}
function mostrarArea(id, mudou) {
  const a = pega(id), p = estado.marca ? MARCA : a; estado.area = id; marcar('#escala button, #menu-areas button, #nomes-fila button', id); $('#escala').style.setProperty('--i', AREAS.indexOf(a));
  for (const [n, v] of [['--cor', p.cor], ['--corescura', p.escuro], ['--tinte', p.fundo], ['--clara', p.claro]]) raiz.style.setProperty(n, v);
  fecharMenu(); if (mudou) { estado.pedido.area = id; $('#pedido-area').value = id; atualizarPedido(); ligar.trocar?.(a); trocarTextos(a); try { history.replaceState(null, '', `?area=${id}${location.hash}`); } catch { /* arquivo local */ } }
}
export function escolherOrgao(id) {
  const o = ORGAOS[id]; if (!o) return; estado.orgao = id; $$('[data-orgao]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.orgao === id));
  $('#orgao-nome').textContent = o.nome; $('#orgao-texto').textContent = o.texto; const b = $('#orgao-area'); b.textContent = `Ver ${pega(o.area).nome.toLowerCase()}`; b.value = o.area;
}
function escolherCampo(id) { estado.campo = id; marcar('#lista-campos button', id); $('#campo-nome').textContent = CAMPOS[id].nome; $('#campo-texto').textContent = CAMPOS[id].texto; }
function atualizarPedido() {
  const p = estado.pedido, a = pega(p.area), quem = { vet: 'Sou médico(a) veterinário(a)', tutor: 'Sou tutor(a)' }[p.quem], animal = { cao: 'um cão', gato: 'um gato', cavalo: 'um cavalo', boi: 'um bovino', outro: 'outro animal' }[p.animal];
  const t = `Olá, ZooLab! ${quem} e preciso de exame para ${animal}. ${a ? `Área: ${nomeDe(a).toLowerCase()}. ` : 'Ainda não sei qual exame pedir. '}Pode me orientar sobre preparo, coleta e valores?`; $('#previa').textContent = t; $('#pedido-zap').href = zap(t); $('#contato').dataset.animal = p.animal;
}

const menu = () => $('#menu-areas'), abre = () => $('#abre-menu');
function fecharMenu(focar) { if (menu().hidden) return; menu().hidden = true; abre().setAttribute('aria-expanded', 'false'); if (focar) abre().focus(); }
function ligarMenu() {
  abre().addEventListener('click', () => { const abrir = menu().hidden; menu().hidden = !abrir; abre().setAttribute('aria-expanded', String(abrir)); if (abrir) $('[aria-pressed=true]', menu())?.focus(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(true); }); document.addEventListener('click', (e) => { if (!e.target.closest('.troca')) fecharMenu(); });
}
async function copiarEndereco(e) { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#endereco').innerText.replace(/\s*\n\s*/g, ', ')); b.textContent = 'Endereço copiado'; } catch { b.textContent = 'Selecione o texto acima'; } setTimeout(() => { b.textContent = 'Copiar endereço'; }, 2500); }

export function iniciarInterface() {
  montarListas(); textos(pega(estado.area)); mostrarArea(estado.area); ligarMenu();
  for (const [k, v] of new FormData($('#form-pedido'))) estado.pedido[k] = v; atualizarPedido(); escolherCampo('saudavel'); escolherOrgao('rins');
  const ouvir = (sel, f) => $(sel).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) f(b.value); });
  ouvir('#escala', (v) => escolherArea(v)); ouvir('#nomes-fila', (v) => escolherArea(v)); ouvir('#menu-areas', (v) => { escolherArea(v); abre().focus(); }); ouvir('#lista-exames', (v) => escolherArea(v, 3)); ouvir('#lista-campos', escolherCampo);
  $('#orgao-area').addEventListener('click', (e) => escolherArea(e.currentTarget.value, 3)); $$('[data-orgao]').forEach((b) => b.addEventListener('click', () => escolherOrgao(b.dataset.orgao))); $$('[data-gira]').forEach((b) => b.addEventListener('click', () => ligar.girar?.(+b.dataset.gira)));
  const form = $('#form-pedido'); $$('.retratos a').forEach((l) => l.addEventListener('click', () => { const r = $(`[name=animal][value=${l.dataset.animal}]`); r.checked = true; estado.pedido.animal = r.value; atualizarPedido(); })); form.addEventListener('change', (e) => { estado.pedido[e.target.name] = e.target.value; atualizarPedido(); }); form.addEventListener('submit', (e) => e.preventDefault()); $('#copiar').addEventListener('click', copiarEndereco);
}
