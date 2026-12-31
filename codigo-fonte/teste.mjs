// Testes sem navegador do que já quebrou uma vez: `npm test`
import assert from 'node:assert/strict';
import { test } from 'node:test';

const scripts = [];
Object.assign(globalThis, {
  window: globalThis, innerWidth: 390, innerHeight: 800, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }),
  document: { documentElement: { classList: { contains: () => true } }, querySelector: () => null, querySelectorAll: () => [], createElement: () => ({ remove() { this.fora = true; } }), head: { append: (s) => scripts.push(s) } },
});
const { gesto } = await import('./src/base.js'), { carregarMalhas } = await import('./src/celulas.js'), { criarAtencao } = await import('./src/atencao.js');

function palco() {
  const ouvintes = {}, giros = [], fins = [];
  gesto({ addEventListener: (t, f) => { ouvintes[t] = f; }, setPointerCapture() {}, classList: { add() {}, remove() {}, toggle() {} } }, { arrastar: (dx) => giros.push(dx), soltar: (v) => fins.push(v), clicar: () => fins.push('clique') });
  return { giros, fins, ev: (tipo, id, x, t) => ouvintes[tipo]({ button: 0, pointerId: id, pointerType: 'touch', clientX: x, clientY: 100, timeStamp: t }) };
}
test('um dedo gira o modelo', () => { const p = palco(); p.ev('pointerdown', 1, 100, 0); p.ev('pointermove', 1, 140, 16); p.ev('pointerup', 1, 140, 20); assert.equal(p.giros.length, 1); assert.ok(p.fins[0] > 0); });
test('um dedo parado em outro canto da tela não impede o giro', () => { const p = palco(); p.ev('pointerdown', 7, 100, 0); p.ev('pointermove', 7, 140, 16); assert.equal(p.giros.length, 1); });
test('pinça com dois dedos não gira nem solta o modelo girando', () => {
  const p = palco(); p.ev('pointerdown', 1, 100, 0); p.ev('pointerdown', 2, 300, 10);
  for (let i = 1; i < 6; i++) { p.ev('pointermove', 1, 100 - i * 4, 10 + i * 16); p.ev('pointermove', 2, 300 + i * 4, 12 + i * 16); }
  p.ev('pointerup', 2, 320, 95); p.ev('pointerup', 1, 80, 97); assert.deepEqual(p.giros, []); assert.deepEqual(p.fins, [0]);
});
test('células: depois de uma falha de rede, pede o arquivo de novo', async () => {
  const a = carregarMalhas(); scripts[0].onerror(); await assert.rejects(a);
  const b = carregarMalhas(); assert.equal(scripts.length, 2); scripts[1].onload(); await b; assert.ok(scripts[0].fora);
});
test('convite: entra ao chegar, some ao seguir descendo e volta só depois de uma parada longa', () => {
  const a = criarAtencao(), q = (y, t, zona = true) => a({ zona, y, t });
  assert.equal(q(0, 0, false), false); assert.equal(q(100, 16), true); assert.equal(q(300, 32), true); // ainda chegando: continua à vista
  assert.equal(q(300, 400), true); assert.equal(q(310, 416), true); assert.equal(q(330, 432), false); // leu e seguiu
  assert.equal(q(330, 1500), false); assert.equal(q(330, 2100), true); // parou de novo
  assert.equal(q(900, 2116, false), false); assert.equal(q(880, 2132), true); // saiu da tela e voltou
});
test('convite: rolar para cima não o dispensa', () => { const a = criarAtencao(); a({ zona: true, y: 500, t: 0 }); a({ zona: true, y: 500, t: 400 }); assert.equal(a({ zona: true, y: 300, t: 416 }), true); });
