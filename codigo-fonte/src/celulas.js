// Núcleos das células: malhas esculpidas de celulas.js, carregadas depois do primeiro quadro
import * as T from 'three';

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer, cache = {};
/** Baixa as malhas uma única vez; se a rede falhar, a próxima chamada tenta de novo. Funciona também com o arquivo aberto direto do computador. */
let espera = null;
export const carregarMalhas = () => (espera ??= new Promise((ok, erro) => { if (window.ZOO_MALHAS) return ok(); const s = document.createElement('script'); s.src = 'celulas.js'; s.onload = () => ok(); s.onerror = () => { espera = null; s.remove(); erro(new Error('celulas.js não carregou')); }; document.head.append(s); }));
export function malha(nome) {
  if (cache[nome]) return cache[nome]; const d = window.ZOO_MALHAS[nome], g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(Float32Array.from(new Int16Array(bytes(d.p)), (v) => (v / 32767) * d.esc), 3)); g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bytes(d.n)), 3, true));
  g.setAttribute('color', new T.BufferAttribute(Float32Array.from(new Uint8Array(bytes(d.c)), (v) => (v / 255) ** 2.2), 3)); g.setAttribute('ao', new T.BufferAttribute(new Uint8Array(bytes(d.a)), 1, true)); g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(d.i)), 1)); g.computeBoundingSphere();
  d.p = d.n = d.c = d.a = d.i = null; return (cache[nome] = g);
}
