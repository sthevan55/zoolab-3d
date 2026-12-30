// Cenas das seções depois da jornada: crachás, relógio e placa do endereço
import * as T from 'three';
import * as M from './modelos.js';
import { EQUIPE } from './dados.js';
import { Palco, calmo, lim, mouse, suave } from './base.js';
import { agora } from './horario.js';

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
/** Relógio e placa do endereço na mesma parede: um sobre o outro ou, em espaço largo e baixo, lado a lado */
const horario = () => new Palco('horario', { L: 5.2, A: 4.9, centro: [0, 0, 0], alt: 0.03, az: -0.2, chao: null, rolagem: 0.8,
  montar(g, p) { p.r = M.relogio(); p.placa = M.placaRua(); g.add(p.r, p.placa); const par = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x3a1500, opacity: 0.2 })); par.position.z = -0.16; par.receiveShadow = true; p.cena.add(par); },
  animar(dt, p) {
    const lado = p.el.clientWidth > p.el.clientHeight * 1.5; p.L = lado ? 5.95 : 2.95; p.A = lado ? 3.05 : 4.9; p.rolagem = lado ? 0.35 : 0.8; p.limite = lado ? 0.55 : 0.9;
    p.r.position.set(lado ? -1.45 : 0, lado ? 0 : 0.94, 0); p.placa.position.set(lado ? 1.45 : 0, lado ? 0 : -1.44, 0);
    const { h, m, s } = agora(), { hora, minuto, seg } = p.r.ponteiros, v = Math.PI * 2; hora.rotation.z = -(((h % 12) + m / 60) / 12) * v; minuto.rotation.z = -((m + s / 60) / 60) * v; seg.rotation.z = -(s / 60) * v;
  },
});
const local = () => new Palco('local', { L: 3.3, A: 2.7, centro: [0, 0, 0], alt: 0.05, az: -0.34, chao: null, rolagem: 0.35, limite: 0.55,
  montar(g, p) { g.add(M.placaRua()); const par = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ color: 0x4a3a22, opacity: 0.42 })); par.position.z = -0.1; par.receiveShadow = true; p.cena.add(par); },
});
export const criarPalcos = () => [equipe(), horario(), local()];
