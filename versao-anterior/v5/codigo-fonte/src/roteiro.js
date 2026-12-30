// O roteiro da rolagem: quando cada capítulo entra, sai, e o que a cena faz em cada ponto
import { calmo } from './base.js';
export const FIM = 11.4;
export const CELULAR = 860, cel = () => innerWidth <= CELULAR;
// [entrada, saída] de cada capítulo e a parada usada pelos botões de navegação
export const CAPS = [[null, 0.32], [0.9, 1.72], [2.3, 3.05], [3.55, 4.35], [4.77, 6.13], [6.78, 7.95], [8.6, 9.77], [10.4, null]];
export const PARADAS = [0, 1.4, 2.78, 3.97, 6.03, 7.4, 9.15, 11.1];
// Tudo que a rolagem controla. x e y vão de -1 a 1 na tela.
export const S = { pos: 0 };

const abertura = (m) => ({ tx: m ? 0.1 : 0.4, ty: m ? -0.1 : -0.09, ts: m ? (innerHeight < 720 ? 0.54 : 0.62) : 1.08, rx: 0.16, ry: -0.42, rz: m ? -0.26 : -0.3, jato: 1, nome: 0, fila: 0, k: 0, sep: 0, giro: 0, rotor: 0, iris: 0, zc: 0, noite: 0, xr: 0, bicho: 0, frente: 0 });

export function roteiro(tl, m) {
  const de = (t, d, v, ease = 'power2.inOut') => tl.to(S, { ...v, duration: d, ease }, t);
  Object.assign(S, abertura(m));
  de(0, 2, { frente: 1 }, 'none');
  // apresentação: o tubo deita acima de LAB, onde ficam os animais na logo
  de(0.4, 0.8, { tx: m ? 0.27 : 0.26, ty: m ? 0.55 : 0.35, ts: m ? 0.42 : 0.78, rx: 0.1, ry: 0.0, rz: 1.42, jato: 0.3, nome: 1 });
  de(1.2, 0.8, { rz: 1.34 }, 'none');
  // as sete áreas: o tubo entra na fila com os outros
  de(1.8, 0.45, { nome: 0, jato: 0 }); de(1.95, 0.7, { fila: 1 }, 'none');
  tl.set(S, { tx: m ? 0 : 0.03, ty: m ? -0.03 : -0.08, ts: m ? 0.55 : 1.0, rx: 0.06, ry: -0.2, rz: 0 }, 2.75);
  de(3.05, 0.6, { fila: 0 }, 'none');
  // a centrífuga gira ao fundo e separa o sangue
  de(4.35, 0.6, { tx: m ? -0.36 : 0.26, ty: m ? -0.12 : -0.05, rx: 0.1, rz: 0.04, k: 1 }); de(4.3, 0.75, { rotor: 1 }, 'power3.out');
  de(4.7, 1.3, { giro: calmo.matches ? 0 : Math.PI * 3.5 }, 'power2.inOut'); de(4.85, 1.15, { sep: 1 }, 'power1.inOut');
  // a lente nasce sobre a camada clara e vira o microscópio
  de(6.15, 0.95, { ts: m ? 1.5 : 2.2, ty: m ? 0.2 : 0.3, tx: m ? 0 : 0.2 }, 'power2.in');
  de(6.3, 0.85, { iris: 1 }, 'power2.inOut'); de(6.3, 2.4, { zc: 1 }, 'none');
  de(8.12, 0.55, { noite: 1 }); de(8.22, 0.7, { xr: 1 });
  tl.set(S, { ts: 0.001, k: 0, sep: 0, rz: 0, rotor: 0 }, 9.15);
  // a lente fecha e revela os animais já em cena
  tl.set(S, { bicho: 0.02 }, 9.8); de(9.8, 1.15, { bicho: 1 }, 'power2.out'); de(9.85, 0.7, { iris: 0 });
}
