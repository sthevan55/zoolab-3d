// A fila das sete áreas: cada tubo em sua base, com nome clicável
import * as T from 'three';
import * as M from './modelos.js';
import { AREAS } from './dados.js';
import { $$, lim, suave } from './base.js';
import { S } from './roteiro.js';

const c1 = new T.Color(), c2 = new T.Color(), c3 = new T.Color();
/** Tubo (ou lâmina) já pintado com as cores da área */
export function montarAmostra(a, o) {
  const g = new T.Group();
  if (a.lamina) { const s = M.lamina('Citologia', o); s.scale.setScalar(2.7); s.position.y = -1.92; g.add(s); return g; }
  const t = M.tuboGigante(o), h = M.TG.h, [n, c] = a.liquido;
  t.papel.estampa(M.etiqueta(a.nome, a.cor, a.textoEtiqueta)); t.tampa.color.set(a.tampa ?? a.cor); t.nivel(n[0] * h, n[1] * h, n[2] * h, c1.set(c[0]), c2.set(c[1]), c3.set(c[2])); g.add(t); g.tubo = t; return g;
}

export function criarFila(cena, mancha, estado) {
  const itens = AREAS.map((a) => { const g = new T.Group(), am = montarAmostra(a, { refrata: true }), base = M.pote().clone(); base.position.y = -2.1; g.add(am, base); g.userData.id = 'f-' + a.id; cena.add(g); return { g, am, sombra: mancha(0.7), sobe: 0 }; });
  const nomes = $$('[data-tubo]'), v = new T.Vector3();
  const vaga = (i, q) => {
    if (!q.m || q.h < 520) return { x: -0.78 + i * 0.26, y: q.m ? -0.24 : -0.2, s: q.m ? 0.5 : Math.min(0.66, (0.26 * q.hw) / 1.5) };
    const cima = i < 4; return { x: cima ? -0.76 + i * 0.46 : -0.53 + (i - 4) * 0.46, y: cima ? 0.22 : -0.5, s: q.h < 700 ? 0.37 : 0.4 };
  };
  /** Desenha a fila e devolve onde fica o tubo principal dentro dela */
  return function desenhar(q, perto, camera) {
    const on = S.fila > 0.002, sel = AREAS.findIndex((a) => a.id === estado.area); let casa = null;
    itens.forEach((o, i) => {
      o.g.visible = o.sombra.visible = on; if (!on) return;
      const z = vaga(i, q), p = i === sel ? 1 : lim(S.fila * 1.75 - Math.min(5, Math.abs(i - sel)) * 0.14, 0, 1), e = 1 - (1 - p) ** 3, chao = z.y * q.hh - (1 - e) * 1.9 * q.hh, some = i === sel ? lim(S.fila * 2.2 - 1.1, 0, 1) : 1;
      o.sobe = suave(o.sobe, i === sel ? 1 : perto === 'f-' + AREAS[i].id || nomes[i].matches(':hover, :focus-visible') ? 0.55 : 0, 9, q.dt);
      o.g.position.set(z.x * q.hw, chao, 0); o.g.scale.setScalar(z.s); o.am.visible = i !== sel; o.am.position.y = o.sobe * 0.5; o.am.rotation.y = -0.2 - z.x * 0.35 + q.mx * 0.22 + o.sobe * 0.2; o.g.children[1].scale.setScalar(Math.max(0.001, some));
      o.sombra.position.set(z.x * q.hw, chao - 2.12 * z.s, -0.4); o.sombra.scale.set(2.5 * z.s, 0.6 * z.s, 1); o.sombra.material.opacity = 0.7 * e * some;
      if (i === sel) casa = { x: z.x * q.hw, y: chao + o.sobe * 0.5 * z.s, s: z.s, ry: o.am.rotation.y };
      v.set(z.x * q.hw, chao - 2.3 * z.s, 0).project(camera); nomes[i].style.transform = `translate(${((v.x + 1) / 2) * q.w}px,${((1 - v.y) / 2) * q.h}px) translateX(-50%)`;
    });
    return casa;
  };
}
