// Quando o convite de rolagem deve estar à vista (sem DOM nem GSAP, para `npm test`)
const PAUSA = 250, VOLTA = 1600, PASSO = 24; // ms parado para contar como leitura; ms parado para o convite voltar; px de descida que o dispensam

/** Decide a cada quadro se o convite deve estar à vista. */
export function criarAtencao() {
  let vista = false, chegou = false, lido = null, antes = null, mexeu = 0;
  return ({ zona, y, t }) => {
    if (antes === null || Math.abs(y - antes) > 0.5) { antes = y; mexeu = t; }
    const parado = t - mexeu;
    if (!zona) { vista = chegou = false; lido = null; } else if (!chegou) { vista = chegou = true; lido = null; } // quem chega ainda está rolando: só vale como "seguiu em frente" depois de uma pausa
    else if (!vista) { if (parado > VOLTA) { vista = true; lido = y; } } // parou de novo na mesma tela: lembra que há mais embaixo
    else if (lido === null) { if (parado > PAUSA) lido = y; } else if (y - lido > PASSO) vista = false; else lido = Math.min(lido, y);
    return vista;
  };
}
