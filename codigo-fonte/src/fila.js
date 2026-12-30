// A fila das sete áreas: cada tubo em sua base, com nome clicável
import * as T from 'three';
import * as M from './modelos.js';
import { AREAS } from './dados.js';
import { $, $$, calmo, lim, suave } from './base.js';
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
  const nomes = $$('[data-tubo]'), v = new T.Vector3(), titulo = $('#fila h2'), duas = (q) => q.m && q.h >= 520; let conta = 0, fimTitulo = 0;
  const vaga = (i, q) => {
    if (!duas(q)) return { x: -0.78 + i * 0.26, y: q.m ? -0.24 : -0.2, s: q.m ? 0.5 : Math.min(0.66, (0.26 * q.hw) / 1.5) };
    // celular: duas linhas. O espaço entre o título e o fim da tela é dividido para que nenhum nome encoste no tubo de baixo.
    // ALTO e BAIXO: do centro do tubo até a tampa levantada e até o nome. NOME: altura do botão, em pixels.
    const ALTO = 2.65, BAIXO = 2.3, NOME = 36, FOLGA = 28, px = q.h / (2 * q.hh), a = fimTitulo + 12, livre = q.h - 12 - a - 2 * NOME - FOLGA, s = Math.min(0.56, (0.44 * q.hw) / 1.4, livre / (2 * (ALTO + BAIXO) * px)), sobra = livre - 2 * (ALTO + BAIXO) * s * px;
    const cima = i < 4, topo = a + sobra * 0.4 + (cima ? 0 : (ALTO + BAIXO) * s * px + NOME + FOLGA + sobra * 0.35);
    return { x: cima ? -0.76 + i * 0.46 : -0.53 + (i - 4) * 0.46, y: 1 - (topo / px + ALTO * s) / q.hh, s };
  };
  /** Como cada tubo chega. Todos sobem de baixo da tela na própria coluna, do mais distante ao vizinho do escolhido, que vem por último.
      Exceção no celular: com o escolhido já na linha de baixo, subir faria a linha de cima passar por ele, então ela entra pelos lados. */
  const entrada = (i, sel, q) => {
    const d = duas(q), cima = i < 4;
    if (d && cima && sel > 3) return { lado: i < 2 ? -1 : 1, perto: i < 2 ? 1 : 2, ordem: i === 1 || i === 2 ? 0 : 1 };
    if (d) return { lado: 0, ordem: cima ? Math.max(sel, 3 - sel) - Math.abs(i - sel) : 5 + (sel > 3 ? 2 - Math.abs(i - sel) : i - 4) };
    return { lado: 0, ordem: Math.max(sel, 6 - sel) - Math.abs(i - sel) };
  };
  /** Desenha a fila e devolve onde fica o tubo principal dentro dela */
  return function desenhar(q, perto, camera) {
    const on = S.vaga > 0.002 || S.fila > 0.002, sel = AREAS.findIndex((a) => a.id === estado.area); let casa = null; if (on && conta++ % 12 === 0) fimTitulo = titulo.offsetTop + titulo.offsetHeight;
    itens.forEach((o, i) => {
      o.g.visible = o.sombra.visible = on; nomes[i].style.visibility = ''; if (!on) { o.g.position.y = -99; return; } // invisível ainda recebe clique: fica longe da tela
      const z = vaga(i, q), chao = z.y * q.hh, some = i === sel ? lim(S.vaga * 4 - 3, 0, 1) : 1; let x = z.x * q.hw, y = chao, e = 1, lado = 0;
      if (i !== sel && calmo.matches) { if (S.fila < 0.5) { o.g.visible = o.sombra.visible = false; o.g.position.y = -99; nomes[i].style.visibility = 'hidden'; return; } } // menos movimento: aparece já no lugar
      else if (i !== sel) { const n = entrada(i, sel, q); lado = n.lado; e = 1 - (1 - lim(S.fila * 1.8 - n.ordem * 0.11, 0, 1)) ** 3; if (lado) x += lado * (1 - e) * (q.hw * (1 - lado * vaga(n.perto, q).x) + z.s); else y -= (1 - e) * (chao + q.hh + 2.9 * z.s); }
      o.sobe = suave(o.sobe, i === sel ? 1 : perto === 'f-' + AREAS[i].id || nomes[i].matches(':hover, :focus-visible') ? 0.55 : 0, 9, q.dt);
      o.g.position.set(x, y, 0); o.g.scale.setScalar(z.s); o.am.visible = i !== sel; o.am.position.y = o.sobe * 0.5; o.am.rotation.y = -0.2 - z.x * 0.35 + q.mx * 0.22 + o.sobe * 0.2 + lado * (1 - e) * 1.6; o.g.children[1].scale.setScalar(Math.max(0.001, some));
      o.sombra.position.set(x, y - 2.12 * z.s, -0.4); o.sombra.scale.set(2.5 * z.s, 0.6 * z.s, 1); o.sombra.material.opacity = 0.7 * some;
      if (i === sel) casa = { x, y: chao + o.sobe * 0.5 * z.s, s: z.s, ry: o.am.rotation.y };
      v.set(x, y - 2.3 * z.s, 0).project(camera); nomes[i].style.transform = `translate(${((v.x + 1) / 2) * q.w}px,${((1 - v.y) / 2) * q.h}px) translateX(-50%)`;
    });
    return casa;
  };
}
