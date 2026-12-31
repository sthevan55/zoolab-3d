// Convite "Veja por dentro / Role para continuar": como entra, respira e sai de cena. Quando isso acontece está em atencao.js
import { gsap } from 'gsap';
import { criarAtencao } from './atencao.js';
import { calmo } from './base.js';

/** Liga o convite ao elemento e devolve a função chamada a cada quadro. */
export function criarConvite(aba) {
  const titulo = aba.querySelector('strong'), texto = aba.querySelector('span'), seta = aba.querySelector('svg'), partes = [titulo, texto, seta], atencao = criarAtencao();
  let cena = null, visivel = false;
  const recuar = () => gsap.set(partes, { opacity: 0, y: calmo.matches ? 0 : 12 }); recuar();
  function entrar() {
    cena?.kill();
    if (calmo.matches) { gsap.set(partes, { y: 0 }); cena = gsap.timeline().to(partes, { opacity: 1, duration: 0.3, ease: 'none' }); return; }
    // a seta desce e o texto suaviza junto; os dois voltam mais devagar do que foram
    const respiro = gsap.timeline({ repeat: -1, repeatDelay: 0.35, defaults: { ease: 'sine.inOut' } }).to(seta, { y: 6, duration: 1.1 }, 0).to(texto, { opacity: 0.68, duration: 1.1 }, 0).to(seta, { y: 0, duration: 1.6 }, 1.1).to(texto, { opacity: 1, duration: 1.6 }, 1.1);
    cena = gsap.timeline({ defaults: { opacity: 1, y: 0, ease: 'power2.out' } }).to(titulo, { duration: 1.2 }, 0).to(texto, { duration: 1 }, 0.25).to(seta, { duration: 1 }, 0.4).add(respiro, 1.6);
  }
  function sair() { cena?.kill(); cena = gsap.timeline({ onComplete: recuar }).to(partes, { opacity: 0, duration: calmo.matches ? 0.2 : 0.5, ease: 'power1.out' }); }
  calmo.addEventListener('change', () => { if (visivel) entrar(); else { cena?.kill(); recuar(); } });
  return (zona, t) => {
    const v = atencao({ zona, y: scrollY, t }) || aba.matches(':focus-visible'); if (v === visivel) return;
    visivel = v; aba.classList.toggle('vista', v); if (v) entrar(); else sair();
  };
}
