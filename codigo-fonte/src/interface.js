// Textos, seletores e formulário. Não depende do 3D: funciona igual sem ele.
import { gsap } from 'gsap';
import { AREAS, CAMPOS, EQUIPE, ETAPA, MARCA, WHATSAPP, nomeDe } from './dados.js';
import { $, $$, calmo } from './base.js';

const raiz = document.documentElement, pega = (id) => AREAS.find((a) => a.id === id);
export const com3d = () => raiz.classList.contains('com3d');
const zap = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const areaDaUrl = () => { try { return pega(new URLSearchParams(location.search).get('area'))?.id; } catch { return null; } };
// "marca" vale até alguém escolher uma área: o site abre com as cores do laboratório
export const estado = { area: areaDaUrl() ?? 'hematologia', marca: !areaDaUrl(), campo: 'saudavel', pedido: { quem: 'vet', animal: 'cao', area: '' } };
/** main.js liga aqui o que a cena precisa saber */
export const ligar = { trocar: null, irPara: null, irSecao: null };

const marcar = (sel, v) => $$(sel).forEach((b) => b.setAttribute('aria-pressed', b.value === v));
function montarListas() {
  const bot = (a, dentro, extra = '') => `<button type="button" value="${a.id}" style="--c:${a.tampa ?? a.cor}" ${extra}>${dentro}</button>`;
  $('#escala').innerHTML = AREAS.map((a) => bot(a, '<i></i>', `aria-label="${nomeDe(a)}"`)).join('');
  $('#menu-areas').innerHTML = AREAS.map((a) => bot(a, `<i></i>${nomeDe(a)}`)).join('') + `<nav aria-label="Seções">${$('header>nav').innerHTML}</nav>`; $('#menu-areas nav').addEventListener('click', () => fecharMenu());
  $('#nomes-fila').innerHTML = AREAS.map((a) => bot(a, a.nome, `data-tubo="${a.id}"`)).join('');
  const foto = (a, sizes) => `<img src="exames/${a.id}.webp" srcset="exames/${a.id}-p.webp 560w, exames/${a.id}.webp 960w" sizes="${sizes}" width="960" height="720" alt="" loading="lazy" decoding="async">`, cores = (a) => `--c:${a.cor};--e:${a.escuro};--f:${a.fundo};--l:${a.claro}`;
  $('#pedido-areas').insertAdjacentHTML('beforeend', AREAS.map((a) => `<label style="${cores(a)}"><input type="radio" name="area" value="${a.id}"><span>${foto(a, '48px')}<b>${a.nome}</b><small>${a.dica}</small></span></label>`).join('') + '<label><input type="radio" name="area" value="" checked><span><i aria-hidden="true">?</i><b>Não sei</b><small>O laboratório orienta</small></span></label>');
  $('#lista-exames').innerHTML = AREAS.map((a) => `<li class="cartao" data-area="${a.id}" style="${cores(a)}"><div class="foto">${foto(a, '(max-width:860px) 43vw, 21vw')}</div><div class="corpo"><h3><button type="button" value="${a.id}" aria-expanded="false" aria-controls="detalhe">${nomeDe(a)}</button></h3><p>${a.curto}</p><p class="exemplos">${a.itens.join(' · ')}</p><span class="ver" aria-hidden="true"><span>Ver exames</span><svg width="12" height="8" viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div></li>`).join('') + '<li id="detalhe" role="region" aria-label="Exames da área" inert><div><div class="dentro"></div></div></li>';
  const falta = EQUIPE.some((p) => !p.nome); $('#equipe-aviso').hidden = !falta; $('#equipe-lista').innerHTML = EQUIPE.map((p) => `<li>${p.nome || 'Nome a confirmar'}, ${p.funcao || 'função a confirmar'}</li>`).join('');
}

function textos(a) {
  const t = $$('#titulo .l > span'); t[0].textContent = a.titulo[0]; t[1].firstChild.textContent = a.titulo[1];
  $('#area-atual').textContent = nomeDe(a); $('#ir-area').firstChild.textContent = `Conhecer ${a.nome.toLowerCase()}`; $$('.area-texto').forEach((e) => { e.textContent = a.texto; }); $$('.area-nome').forEach((e) => { e.textContent = nomeDe(a).replace(' e ', ' e\u00a0'); });
  $('#ficha').innerHTML = `<div><dt>Amostra</dt><dd>${a.amostra}</dd></div><div><dt>Exemplos</dt>${a.itens.map((i) => `<dd>${i}</dd>`).join('')}</div>`; $('#pedir-topo').lastElementChild.textContent = a.nome;
  const e = a.etapa ?? ETAPA; $('#separa h2').firstChild.textContent = e.titulo; $('#separa p').textContent = e.texto; $('#pontos [data-cap="1"]').setAttribute('aria-label', a.nome); $('#pontos [data-cap="4"]').setAttribute('aria-label', e.ponto); $$('.camada').forEach((c, i) => { c.firstElementChild.textContent = e.rotulos[i][0]; c.lastChild.textContent = ' ' + e.rotulos[i][1]; });
}
let troca = null, apaga = [];
// o esmaecer usa element.animate, por cima do estilo: mexer na opacidade com o GSAP quebraria as entradas ligadas à rolagem
function trocarTextos(a) {
  if (calmo.matches || !com3d()) return textos(a);
  const l = $$('#titulo .l > span'), f = $$('.area-nome, .area-texto, #ficha'); troca?.kill(); apaga.forEach((x) => x.cancel());
  apaga = [...f].map((e) => e.animate({ opacity: 0 }, { duration: 180, fill: 'forwards' }));
  troca = gsap.timeline().to(l, { yPercent: -112, duration: 0.26, ease: 'power3.in', stagger: 0.04 }).add(() => { textos(a); apaga.forEach((x) => x.cancel()); apaga = [...f].map((e) => e.animate([{ opacity: 0, offset: 0 }], { duration: 350, easing: 'ease-out' })); }).set(l, { yPercent: 112 }).to(l, { yPercent: 0, duration: 0.65, ease: 'power4.out', stagger: 0.07 });
}
export function escolherArea(id, capitulo) {
  const mudou = id !== estado.area || estado.marca; estado.marca = false; mostrarArea(id, mudou); pedirArea(id); try { history.replaceState(null, '', `?area=${id}${location.hash}`); } catch { /* arquivo local */ }
  if (capitulo !== undefined) ligar.irPara?.(capitulo);
}
function mostrarArea(id, mudou) {
  const a = pega(id), p = estado.marca ? MARCA : a, antes = pega(estado.area); estado.area = id; marcar('#escala button, #menu-areas button, #nomes-fila button', id); $('#escala').style.setProperty('--i', AREAS.indexOf(a));
  for (const [n, v] of [['--cor', p.cor], ['--corescura', p.escuro], ['--tinte', p.fundo], ['--clara', p.claro]]) raiz.style.setProperty(n, v);
  fecharMenu(); if (mudou) { if (a.campo !== antes.campo) escolherCampo(a.campo ?? 'saudavel'); ligar.trocar?.(a); trocarTextos(a); }
}
function escolherCampo(id) { estado.campo = id; marcar('#lista-campos button', id); $('#campo-nome').textContent = CAMPOS[id].nome; $('#campo-texto').textContent = CAMPOS[id].texto; }
function atualizarPedido() {
  const p = estado.pedido, a = pega(p.area), quem = { vet: 'Sou médico(a) veterinário(a)', tutor: 'Sou tutor(a)' }[p.quem], animal = { cao: 'um cão', gato: 'um gato', cavalo: 'um cavalo', boi: 'um bovino', outro: 'outro animal' }[p.animal];
  const t = `Olá, ZooLab! ${quem} e preciso de exame para ${animal}. ${a ? `Área: ${nomeDe(a).toLowerCase()}. ` : 'Ainda não sei qual exame pedir. '}Pode me orientar sobre preparo, coleta e valores?`; $('#previa').textContent = t; $('#area-resumo').innerHTML = a ? `<b>${nomeDe(a)}:</b> ${a.itens.map((x, i) => (i && /^.[a-zà-ú]/.test(x) ? x[0].toLowerCase() + x.slice(1) : x)).join(', ')}. <button type="button" class="ligacao" value="${a.id}">Ver exames</button>` : 'Tudo bem não saber. O laboratório indica o exame pelo WhatsApp.'; $('#pedido-zap').href = zap(t); $('#contato').dataset.animal = p.animal;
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
  for (const [k, v] of new FormData($('#form-pedido'))) estado.pedido[k] = v; if (estado.marca) atualizarPedido(); else pedirArea(estado.area); escolherCampo(pega(estado.area).campo ?? 'saudavel');
  const ouvir = (sel, f) => $(sel).addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) f(b.value); });
  ouvir('#escala', (v) => escolherArea(v)); ouvir('#nomes-fila', (v) => escolherArea(v)); ouvir('#menu-areas', (v) => { escolherArea(v); abre().focus(); }); ligarCartoes(); ouvir('#area-resumo', verExames); ouvir('#lista-campos', escolherCampo); $('#pedir-topo').addEventListener('click', () => escolherArea(estado.area));
  const form = $('#form-pedido'); $$('.retratos a').forEach((l) => l.addEventListener('click', () => { const r = $(`[name=animal][value=${l.dataset.animal}]`); r.checked = true; estado.pedido.animal = r.value; atualizarPedido(); })); form.addEventListener('change', (e) => { const { name, value } = e.target; if (name === 'area') { if (value) escolherArea(value); else try { history.replaceState(null, '', location.pathname + location.hash); } catch { /* arquivo local */ } } estado.pedido[name] = value; atualizarPedido(); }); form.addEventListener('submit', (e) => e.preventDefault()); $('#copiar').addEventListener('click', copiarEndereco);
}
/* ---------- cards de exames: um painel só, que abre logo abaixo da linha do card escolhido ---------- */
let aberto = null;
function posicionar() { const p = $('#detalhe'), cs = $$('.cartao'), c = cs.find((x) => x.dataset.area === aberto); if (!c) return; const fim = cs.filter((x) => Math.abs(x.offsetTop - c.offsetTop) < 8).at(-1); if (fim.nextElementSibling !== p) fim.after(p); p.style.setProperty('--x', `${c.offsetLeft + c.offsetWidth / 2 - p.offsetLeft}px`); }
function abrirCartao(id) {
  const p = $('#detalhe'), a = pega(id), antes = aberto; aberto = id; $$('.cartao').forEach((c) => { const s = c.dataset.area === id; c.classList.toggle('aberto', s); $('button', c).setAttribute('aria-expanded', s); $('.ver span', c).textContent = s ? 'Fechar' : 'Ver exames'; }); p.inert = !id; if (!id) { p.classList.remove('aberto'); return; }
  const linha = p.previousElementSibling; p.style.cssText = `--c:${a.cor};--e:${a.escuro};--f:${a.fundo};--l:${a.claro}`; $('.dentro', p).innerHTML = `<div><h3>${nomeDe(a)}</h3><p>${a.texto}</p><p class="amostra">Amostra: <b>${a.amostra}</b></p></div><div><h4>Exemplos de exames</h4><ul>${a.itens.map((t) => `<li>${t}</li>`).join('')}</ul></div><div class="acoes"><a class="botao" href="#contato" data-ir="pedir">Pedir exame</a><a class="botao claro" href="${zap(`Olá! Gostaria de saber sobre os exames de ${nomeDe(a).toLowerCase()} do ZooLab.`)}" target="_blank" rel="noopener">Perguntar<span class="so-leitor"> sobre ${nomeDe(a)}</span></a>${com3d() ? '<button type="button" class="ligacao" data-ir="amostra">Ver a amostra em 3D</button>' : ''}</div>`;
  posicionar(); if (!antes || linha !== p.previousElementSibling) { p.classList.remove('aberto'); void p.offsetHeight; } p.classList.add('aberto');
}
function clicarCartao(id) { if (aberto === id) return abrirCartao(null); escolherArea(id); abrirCartao(id); }
/** Leva até a seção de exames com a área já aberta (usado pela anatomia e pelo pedido) */
export function verExames(id) { escolherArea(id); if (aberto !== id) abrirCartao(id); ligar.irSecao?.($(`.cartao[data-area=${id}]`)); $(`.cartao[data-area=${id}] button`).focus({ preventScroll: true }); }
function ligarCartoes() {
  $('#lista-exames').addEventListener('click', (e) => { const c = e.target.closest('.cartao'), ir = e.target.closest('[data-ir]')?.dataset.ir; if (c) clicarCartao(c.dataset.area); else if (ir === 'amostra') escolherArea(aberto, 3); else if (ir === 'pedir') { e.preventDefault(); escolherArea(aberto); pedirArea(aberto); ligar.irSecao?.($('#contato .texto')); $('#pedido-areas input:checked').focus({ preventScroll: true }); } });
  addEventListener('resize', posicionar);
}
/** Marca a área no formulário e atualiza o resumo e a mensagem */
function pedirArea(id) { estado.pedido.area = id; $(`#pedido-areas [value="${id}"]`).checked = true; atualizarPedido(); }
