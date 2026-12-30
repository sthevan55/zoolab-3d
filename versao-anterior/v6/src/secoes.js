// Cenas das seções depois da jornada: lista de exames, crachás, relógio e placa do endereço
import * as T from 'three';
import * as M from './modelos.js';
import { AREAS, EQUIPE } from './dados.js';
import { $, $$, G, Palco, calmo, contraluz, lim, luzPrincipal, mouse, recortar, suave } from './base.js';
import { cel } from './roteiro.js';
import { montarAmostra } from './fila.js';
import { agora } from './horario.js';

/** O tubo da linha ativa aparece sobre a lista. No celular, vale a linha no meio da tela. */
export function criarExames() {
  const secao = $('#exames'), linhas = $$('#lista-exames li'), c = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 0.1, 40), itens = {}; let sobre = -1, ativa = -1, y = 0, x = 0, surge = 0, mostrada = 0, gira = 0;
  c.environment = G.env; c.environmentIntensity = 0.75; luzPrincipal(c, [0, 0, 0], 3, 2.2, 1024); contraluz(c); cam.position.set(0, 0.1, 12); cam.lookAt(0, 0, 0);
  linhas.forEach((l, i) => { l.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') sobre = i; }); l.addEventListener('pointerleave', () => { sobre = -1; }); l.addEventListener('focusin', () => { sobre = i; }); l.addEventListener('focusout', () => { sobre = -1; }); });
  const maisPerto = (rs, H) => { let m = 0; rs.forEach((r, i) => { if (Math.abs(r.top + r.height / 2 - H / 2) < Math.abs(rs[m].top + rs[m].height / 2 - H / 2)) m = i; }); return m; };
  return (dt, W, H) => {
    const s = secao.getBoundingClientRect(); if (s.bottom < 0 || s.top > H) return; const rs = linhas.map((l) => l.getBoundingClientRect()), i = sobre >= 0 ? sobre : maisPerto(rs, H), k = calmo.matches ? 1 : 0;
    if (i !== ativa) { ativa = i; linhas.forEach((l, j) => l.classList.toggle('ativa', j === i)); }
    if (mostrada !== ativa) { surge = k ? 0 : suave(surge, 0, 22, dt); if (surge < 0.08) { mostrada = ativa; gira = -0.7; } } else surge = suave(surge, 1, 9, dt); // some, troca e assenta
    const r = rs[mostrada], m = cel(), lado = m ? Math.min(230, W * 0.52) : Math.min(480, W * 0.34), yy = r.top + r.height / 2 - s.top, xx = m ? W - lado * 0.36 : W * 0.6 + (k ? 0 : mouse.x * 26); y = surge < 0.1 ? yy : suave(y, yy, 14, dt); x = suave(x || xx, xx, 7, dt); gira = suave(gira, 0, 5, dt);
    const top = s.top + y - lado / 2; if (!recortar({ left: x - lado / 2, right: x + lado / 2, top, bottom: top + lado, width: lado, height: lado }, W, H)) return;
    const a = AREAS[mostrada], o = (itens[a.id] ??= (() => { const g = montarAmostra(a); c.add(g); return g; })()); for (const id in itens) itens[id].visible = id === a.id;
    o.rotation.set(0.1, 0, m ? -0.28 : -0.42); o.children[0].rotation.y = -0.15 + gira + (k ? 0 : mouse.x * 0.45); o.scale.setScalar(0.86 + surge * 0.16); o.updateMatrixWorld(true); o.tubo?.assentar(k ? 0 : dt); cam.aspect = 1; cam.updateProjectionMatrix(); G.R.render(c, cam);
  };
}

/** Crachás pendurados: balançam com a rolagem e com o mouse, e viram ao clicar */
const equipe = () => new Palco('equipe', { L: 4.7, A: 3.5, centro: [0, -0.15, 0], chao: null, rolagem: 0.12, alt: 0.02, sombra: 0x021f22,
  montar(g, p) {
    p.itens = EQUIPE.map((e, i) => { const c = M.cracha(e), eixo = new T.Group(); c.position.y = -7 + [0, -0.42, 0.1][i % 3]; eixo.position.set((i - (EQUIPE.length - 1) / 2) * 1.52, 7.9, [0, 0.22, 0.05][i % 3]); c.userData.id = 'c' + i; eixo.add(c); g.add(eixo); return { eixo, c, a: 0, v: 0, b: 0, bv: 0, gira: 0, alvo: 0, k: 1 - i * 0.09 }; });
    const par = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x021f22, opacity: 0.32 })); par.position.z = -0.7; par.receiveShadow = true; p.cena.add(par); p.mx = 0; p.yy = null;
  },
  animar(dt, p) {
    const topo = p.el.getBoundingClientRect().top, q = calmo.matches ? 0 : 1, dy = p.yy === null ? 0 : lim(topo - p.yy, -60, 60), dx = lim(mouse.x - p.mx, -0.08, 0.08); p.yy = topo; p.mx = mouse.x;
    p.itens.forEach((i, n) => {
      i.v += (-26 * i.k * i.a - 1.7 * i.v) * dt + q * dx * 0.9; i.a += i.v * dt; i.bv += (-30 * i.k * i.b - 2 * i.bv) * dt + q * dy * 0.004; i.b += i.bv * dt; i.gira = suave(i.gira, i.alvo, 4.5, dt);
      i.eixo.rotation.z = lim(i.a, -0.5, 0.5) * 0.12; i.c.rotation.z = lim(i.a, -0.5, 0.5); i.c.placa.rotation.x = lim(i.b, -0.5, 0.5); i.c.placa.rotation.y = i.gira + q * mouse.x * 0.14 + (p.perto === 'c' + n ? 0.18 : 0);
    });
  },
  clicar(id) { const i = this.itens[+id.slice(1)]; i.alvo += Math.PI; i.v += 0.5; },
});
const horario = () => new Palco('horario', { L: 2.95, A: 3.05, centro: [0, 0, 0], alt: 0.03, az: -0.2, chao: null, rolagem: 0.8,
  montar(g, p) { p.r = M.relogio(); g.add(p.r); const par = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x3a1500, opacity: 0.2 })); par.position.z = -0.16; par.receiveShadow = true; p.cena.add(par); },
  animar(dt, p) { const { h, m, s } = agora(), { hora, minuto, seg } = p.r.ponteiros, v = Math.PI * 2; hora.rotation.z = -(((h % 12) + m / 60) / 12) * v; minuto.rotation.z = -((m + s / 60) / 60) * v; seg.rotation.z = -(s / 60) * v; },
});
const local = () => new Palco('local', { L: 3.3, A: 2.7, centro: [0, 0, 0], alt: 0.05, az: -0.34, chao: null, rolagem: 0.35, limite: 0.55,
  montar(g, p) { g.add(M.placaRua()); const par = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x4a3a22, opacity: 0.42 })); par.position.z = -0.1; par.receiveShadow = true; p.cena.add(par); },
});
export const criarPalcos = () => [equipe(), horario(), local()];
