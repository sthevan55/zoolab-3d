// Fotografias dos animais: profundidade discreta, cada foto se desloca um pouco conforme o cursor
import { $$, calmo, mola, mouse } from './base.js';
import { S } from './roteiro.js';

// cão, gato, cavalo e boi: quem está mais perto da câmera se move mais (em pixels)
const PERTO = [15, 20, 7, 10];
export function criarRetratos() {
  const itens = $$('.retratos a img').map((el, i) => ({ el, d: PERTO[i], x: mola(2.4, 1), y: mola(2.4, 1) }));
  return (dt) => { if (calmo.matches || S.bicho < 0.02) return; for (const f of itens) { f.x.passo(-mouse.x * f.d, dt); f.y.passo(mouse.y * f.d * 0.4, dt); f.el.style.transform = `translate3d(${f.x.x.toFixed(2)}px,${f.y.x.toFixed(2)}px,0)`; } };
}
