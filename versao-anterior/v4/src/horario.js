// Hora de Três Lagoas e situação do atendimento
import { $ } from './base.js';
const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Campo_Grande', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
let guardada, ultimo = -1;
export function agora() {
  const s = Math.floor(Date.now() / 1000); if (s === ultimo) return guardada; ultimo = s;
  const p = Object.fromEntries(fmt.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return (guardada = { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), h: +p.hour, m: +p.minute, s: +p.second });
}
function proxima(t, util, d) {
  if (util && t < 8) return 'Voltamos hoje às 8h.';
  if (util && t < 13) return 'Voltamos hoje às 13h.';
  return d >= 5 ? 'Voltamos na segunda-feira às 8h.' : d === 0 ? 'Voltamos amanhã, segunda-feira, às 8h.' : 'Voltamos amanhã às 8h.';
}
export function situacao() {
  const { d, h, m } = agora(), t = h + m / 60, util = d > 0 && d < 6, aberto = util && ((t >= 8 && t < 11) || (t >= 13 && t < 17)), s = $('#situacao');
  $('#hora').textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; s.textContent = aberto ? 'Horário de atendimento' : 'Fora do horário'; s.dataset.aberto = aberto;
  $('#proxima').textContent = aberto ? `Atendimento até as ${t < 11 ? 11 : 17}h.` : proxima(t, util, d);
}
