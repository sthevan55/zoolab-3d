// Cenas das seções depois da jornada: lista de exames, crachás, relógio, endereço e animais do pedido
import * as T from 'three';
import * as M from './modelos.js';
import { AREAS, EQUIPE } from './dados.js';
import { $, $$, G, Palco, calmo, lim, luzPrincipal, mouse, olharDe, recortar, suave, vida } from './base.js';
import { cel } from './roteiro.js';
import { montarAmostra } from './fila.js';
import { agora } from './horario.js';

/** O tubo da linha ativa flutua sobre a lista. No celular, vale a linha no meio da tela. */
export function criarExames() {
  const secao = $('#exames'), linhas = $$('#lista-exames li'), c = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.1, 40), itens = {}; let sobre = -1, ativa = -1, y = 0, x = 0, surge = 0, mostrada = 0, gira = 0;
  c.environment = G.env; c.environmentIntensity = 0.75; luzPrincipal(c, [0, 0, 0], 3, 2.2, 512); cam.position.set(0, 0.1, 12); cam.lookAt(0, 0, 0);
  linhas.forEach((l, i) => { l.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') sobre = i; }); l.addEventListener('pointerleave', () => { sobre = -1; }); l.addEventListener('focusin', () => { sobre = i; }); l.addEventListener('focusout', () => { sobre = -1; }); });
  const maisPerto = (rs, H) => { let m = 0; rs.forEach((r, i) => { if (Math.abs(r.top + r.height / 2 - H / 2) < Math.abs(rs[m].top + rs[m].height / 2 - H / 2)) m = i; }); return m; };
  return (dt, W, H) => {
    const s = secao.getBoundingClientRect(); if (s.bottom < 0 || s.top > H) return; const rs = linhas.map((l) => l.getBoundingClientRect()), i = sobre >= 0 ? sobre : maisPerto(rs, H), k = calmo.matches ? 1 : 0;
    if (i !== ativa) { ativa = i; linhas.forEach((l, j) => l.classList.toggle('ativa', j === i)); }
    if (mostrada !== ativa) { surge = k ? 0 : suave(surge, 0, 22, dt); if (surge < 0.08) { mostrada = ativa; gira = -2.2; } } else surge = suave(surge, 1, 9, dt); // some, troca e volta girando
    const r = rs[mostrada], m = cel(), lado = m ? Math.min(230, W * 0.52) : Math.min(480, W * 0.34), yy = r.top + r.height / 2 - s.top, xx = m ? W - lado * 0.36 : W * 0.6 + (k ? 0 : mouse.x * 26); y = surge < 0.1 ? yy : suave(y, yy, 14, dt); x = suave(x || xx, xx, 7, dt); gira = suave(gira, 0, 5, dt);
    const top = s.top + y - lado / 2; if (!recortar({ left: x - lado / 2, right: x + lado / 2, top, bottom: top + lado, width: lado, height: lado }, W, H)) return;
    const a = AREAS[mostrada], o = (itens[a.id] ??= (() => { const g = montarAmostra(a); c.add(g); return g; })()); for (const id in itens) itens[id].visible = id === a.id;
    o.rotation.set(0.1, 0, m ? -0.28 : -0.42); o.children[0].rotation.y = -0.15 + gira + (k ? 0 : mouse.x * 0.45); o.scale.setScalar(0.62 + surge * 0.4); cam.aspect = 1; cam.updateProjectionMatrix(); G.R.render(c, cam);
  };
}

/** Crachás pendurados: balançam com a rolagem e com o mouse, e viram ao clicar */
const equipe = () => new Palco('equipe', { L: 4.7, A: 3.5, centro: [0, -0.15, 0], chao: null, rolagem: 0.12, alt: 0.02, sombra: 0x04340d,
  montar(g, p) {
    p.itens = EQUIPE.map((e, i) => { const c = M.cracha(e), eixo = new T.Group(); c.position.y = -7 + [0, -0.42, 0.1][i % 3]; eixo.position.set((i - (EQUIPE.length - 1) / 2) * 1.52, 7.9, [0, 0.22, 0.05][i % 3]); c.userData.id = 'c' + i; eixo.add(c); g.add(eixo); return { eixo, c, a: 0, v: 0, b: 0, bv: 0, gira: 0, alvo: 0, k: 1 - i * 0.09 }; });
    const par = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x04340d, opacity: 0.32 })); par.position.z = -0.7; par.receiveShadow = true; p.cena.add(par); p.mx = 0; p.yy = null;
  },
  animar(dt, p) {
    const topo = p.el.getBoundingClientRect().top, q = calmo.matches ? 0 : 1, dy = p.yy === null ? 0 : lim(topo - p.yy, -60, 60), dx = lim(mouse.x - p.mx, -0.08, 0.08); p.yy = topo; p.mx = mouse.x;
    p.itens.forEach((i, n) => {
      i.v += (-26 * i.k * i.a - 1.7 * i.v) * dt + q * dx * 0.9; i.a += i.v * dt; i.bv += (-30 * i.k * i.b - 2 * i.bv) * dt + q * dy * 0.004; i.b += i.bv * dt; i.gira = suave(i.gira, i.alvo, 6, dt);
      i.eixo.rotation.z = lim(i.a, -0.5, 0.5) * 0.12; i.c.rotation.z = lim(i.a, -0.5, 0.5); i.c.placa.rotation.x = lim(i.b, -0.5, 0.5); i.c.placa.rotation.y = i.gira + q * (Math.sin(p.t * 0.6 + n * 2) * 0.09 + mouse.x * 0.16) + (p.perto === 'c' + n ? 0.18 : 0);
    });
  },
  clicar(id) { const i = this.itens[+id.slice(1)]; i.alvo += Math.PI; i.v += 1.2; },
});
const horario = () => new Palco('horario', { L: 2.95, A: 3.05, centro: [0, 0, 0], alt: 0.03, az: -0.2, chao: null, rolagem: 0.8,
  montar(g, p) { p.r = M.relogio(); g.add(p.r); const par = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x3a1500, opacity: 0.2 })); par.position.z = -0.16; par.receiveShadow = true; p.cena.add(par); },
  animar(dt, p) { const { h, m, s } = agora(), { hora, minuto, seg } = p.r.ponteiros, v = Math.PI * 2; hora.rotation.z = -(((h % 12) + m / 60) / 12) * v; minuto.rotation.z = -((m + s / 60) / 60) * v; seg.rotation.z = -(s / 60) * v; },
});
const local = () => new Palco('local', { L: 5, A: 3.7, centro: [0, 0.62, 0], alt: 0.5, az: -0.42, chao: -0.2, forca: 0.22, sombra: 0x6b4a1a, rolagem: 0.7,
  montar(g, p) { p.pino = M.pino(); p.pino.scale.setScalar(1.15); p.pino.position.set(0.95, 5, 0.35); p.pino.userData.id = 'pino'; const c = M.gato(); c.scale.setScalar(0.82); c.position.set(-0.55, 0.02, 1.02); c.rotation.y = -0.3; c.userData.id = 'gato'; g.add(M.quarteirao(), p.pino, c); p.gato = vida(c); p.salto = 0; p.y = calmo.matches ? 0 : 4.5; p.vy = 0; },
  animar(dt, p) {
    p.gato.passo(dt, olharDe(p.el, -0.1)); const r = p.el.getBoundingClientRect(); p.pino.visible = p.y !== 4.5; if (r.top < innerHeight * 0.62 && p.y !== 0) { p.vy -= 26 * dt; p.y += p.vy * dt; if (p.y < 0) { p.y = Math.abs(p.vy) < 1 ? 0 : 0.001; p.vy = Math.abs(p.vy) < 1 ? 0 : -p.vy * 0.36; } } // cai e quica uma vez
    p.salto = Math.max(0, p.salto - dt); p.pino.position.y = 0.02 + p.y + (calmo.matches ? 0 : Math.abs(Math.sin(p.salto * Math.PI * 2)) * p.salto * 0.4); p.pino.rotation.y = -0.5 + (calmo.matches ? 0 : Math.sin(p.t * 0.7) * 0.25);
  },
  clicar(id) { if (id === 'gato') this.gato.festejar(); else this.salto = 1; },
});
const contato = (estado) => new Palco('contato', { L: 2.7, A: 2.75, centro: [0, 1.12, 0], forca: 0.28, sombra: 0x14185c, rolagem: 0.5,
  montar(g, p) { p.b = { cao: M.cao({ coleira: 0x1b2180 }), gato: M.gato(), cavalo: M.cavalo(), boi: M.boi(), outro: M.pata(0x0f8a25) }; p.tam = { cao: 1, gato: 1.32, cavalo: 0.8, boi: 0.82, outro: 1.35 }; p.k = {}; p.v = {}; for (const k in p.b) { const b = p.b[k]; b.userData.id = k; b.rotation.y = 0.2; g.add(b); p.k[k] = k === estado.pedido.animal ? 1 : 0; if (k !== 'outro') p.v[k] = vida(b); } },
  animar(dt, p) { const al = olharDe(p.el); for (const k in p.v) p.v[k].passo(dt, al); for (const k in p.b) { const sel = k === estado.pedido.animal; p.k[k] = suave(p.k[k], sel ? 1 : 0, sel ? 7 : 16, dt); p.b[k].scale.setScalar(Math.max(0.001, p.k[k] * p.tam[k])); p.b[k].visible = p.k[k] > 0.03; } p.b.outro.rotation.y = calmo.matches ? 0 : Math.sin(p.t * 0.9) * 0.6; },
  clicar(id) { this.v[id]?.festejar(); },
});
export const criarPalcos = (estado) => [equipe(), horario(), local(), contato(estado)];
