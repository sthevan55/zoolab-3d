// O roteiro da rolagem: quando cada capítulo entra, sai, e o que a cena faz em cada ponto
import { calmo } from './base.js';
export const FIM = 9.75;
export const CELULAR = 860, cel = () => innerWidth <= CELULAR;
// [entrada, saída] de cada capítulo e a parada usada pelos botões de navegação
export const CAPS = [[null, 0.32], [0.9, 1.6], [2.3, 3.05], [3.55, 4.35], [4.77, 6.13], [6.78, 7.95], [8.5, null]];
export const PARADAS = [0, 1.4, 2.78, 3.97, 6.03, 7.4, 9.45];
// Tudo que a rolagem controla. x e y vão de -1 a 1 na tela.
export const S = { pos: 0 };

// a página abre na apresentação: o tubo já está no espaço reservado ao lado (ou embaixo) da logo, #lugar-tubo
const inicio = (m) => ({ tx: m ? 0 : 0.5, ty: 0, ts: m ? 0.6 : 0.95, rx: 0.1, ry: 0, rz: m ? 1.07 : 0.21, jato: 0.3, marca: 1, vaga: 0, fila: 0, k: 0, sep: 0, giro: 0, rotor: 0, iris: 0, zc: 0, bicho: 0, frente: -1 });
// "Cada célula conta.", a tela da área: o mesmo tubo cresce e se inclina para o outro lado
const area = (m) => ({ tx: m ? 0.1 : 0.4, ty: m ? -0.1 : -0.09, ts: m ? (innerHeight < 720 ? 0.54 : 0.62) : 1.08, rx: 0.16, ry: -0.42, rz: m ? -0.26 : -0.3, marca: 0 });
// as hemácias sobem com a rolagem; entre as duas telas elas somem (jato 0 em TROCA) e voltam já na posição da tela da área
const TROCA = 0.72;
export const deriva = () => S.pos + (S.pos < TROCA ? PARADAS[1] : -PARADAS[1]);

export function roteiro(tl, m) {
  const de = (t, d, v, ease = 'power2.inOut') => tl.to(S, { ...v, duration: d, ease }, t);
  const baixo = innerHeight < 700; // celular de tela curta: o tubo da centrífuga desce para não passar atrás do texto
  Object.assign(S, inicio(m));
  // as células desfocadas da frente sobem, param na tela da área e só aceleram para fora depois que o texto some
  de(0, PARADAS[1], { frente: 0 }, 'none'); de(PARADAS[1], 0.9, { frente: 1 }, 'power1.in');
  de(0.4, 0.8, area(m)); de(0.36, TROCA - 0.36, { jato: 0 }, 'none'); de(TROCA, 0.5, { jato: 1 }, 'none');
  // as sete áreas: primeiro o tubo endireita e ocupa a vaga dele (vaga), só depois os outros sobem (fila)
  de(1.7, 0.45, { jato: 0 }); de(1.8, 0.42, { vaga: 1 }, 'none'); de(2.18, 0.56, { fila: 1 }, 'none');
  tl.set(S, { tx: m ? 0 : 0.03, ty: m ? -0.03 : -0.08, ts: m ? 0.55 : 1.0, rx: 0.06, ry: -0.2, rz: 0 }, 2.75);
  // na saída é o contrário: os outros descem e só então o tubo cresce e vai para o centro
  de(3.02, 0.3, { fila: 0 }, 'none'); de(3.32, 0.26, { vaga: 0 }, 'none');
  // a centrífuga gira ao fundo e separa o sangue
  // no celular o tubo fica reto no eixo da centrífuga, e ela só sobe depois que o texto sai; em tela estreita os dois vão um pouco à esquerda para os balões caberem
  de(4.35, 0.6, { tx: m ? (innerWidth < 480 ? -0.11 : 0) : 0.26, ty: m ? (baixo ? -0.2 : -0.12) : -0.05, ts: m ? (baixo ? 0.47 : 0.55) : 1.0, rx: 0.1, rz: cel() ? 0 : 0.04, k: 1 }); de(cel() ? 4.62 : 4.3, cel() ? 0.55 : 0.75, { rotor: 1 }, 'power3.out');
  de(4.7, 1.3, { giro: calmo.matches ? 0 : Math.PI * 3.5 }, 'power2.inOut'); de(4.85, 1.15, { sep: 1 }, 'power1.inOut');
  // a lente nasce sobre a camada clara e vira o microscópio
  de(6.15, 0.95, { ts: m ? 1.5 : 2.2, ty: m ? 0.2 : 0.3, tx: m ? 0 : 0.2 }, 'power2.in');
  de(6.3, 0.85, { iris: 1 }, 'power2.inOut'); de(6.3, 2.4, { zc: 1 }, 'none');
  tl.set(S, { ts: 0.001, k: 0, sep: 0, rz: 0, rotor: 0 }, 8.1);
  // o microscópio escurece e dá lugar às fotografias dos animais (página, não 3D)
  de(8.15, 0.55, { bicho: 1 }, 'none');
}
