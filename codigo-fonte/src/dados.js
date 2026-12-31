// Textos e cores de cada área. Para mudar um exame, edite aqui e rode "npm run build".
// curto: frase do card. dica: legenda no seletor do pedido.
// liquido: [células, faixa clara, parte líquida] em fração da altura do tubo, com as três cores.
const SANGUE = 0xa3122a, ESCURO = 0x7d0d20, SORO = 0xf4c95d, PLASMA = 0xf2bf45, FAIXA = 0xf6ead8;
// Etapa depois da ficha: a maioria das áreas vai à centrífuga. rotulos: os três balões, de cima para baixo.
export const ETAPA = { ponto: 'Centrífuga', titulo: 'Girar separa o sangue', texto: 'Na centrífuga, as células pesadas descem e a parte líquida sobe.', rolar: 'Role a página para girar.', rotulos: [['Plasma', 'a parte líquida'], ['Células de defesa', 'e plaquetas'], ['Hemácias', 'levam oxigênio']] };
// Cores da marca, usadas enquanto ninguém escolheu uma área
export const MARCA = { cor: '#0b6e75', claro: '#ffe2a3', escuro: '#07474c', fundo: '#fdf8f1' };
export const AREAS = [
  { id: 'bioquimica', nome: 'Bioquímica', titulo: ['Os órgãos', 'dão sinais'], amostra: 'Soro', cor: '#d6263c', claro: '#ff9d8f', escuro: '#8f1128', fundo: '#fff1ec',
    liquido: [[0.26, 0.03, 0.46], [ESCURO, FAIXA, SORO]], curto: 'Como rins, fígado e metabolismo estão trabalhando.', dica: 'Rins, fígado e glicose', texto: 'Mede substâncias no soro para mostrar como os órgãos estão trabalhando, com destaque para rins e fígado.', itens: ['Função renal', 'Função hepática', 'Glicose e proteínas'] },
  { id: 'hematologia', nome: 'Hematologia', titulo: ['Cada célula', 'conta'], amostra: 'Sangue total', cor: '#7b3fa0', claro: '#cfa6ea', escuro: '#4a2168', fundo: '#f8f0fb',
    liquido: [[0.4, 0, 0.36], [SANGUE, SANGUE, SANGUE]], curto: 'As células do sangue, contadas e observadas.', dica: 'Células do sangue', texto: 'Conta e observa as células do sangue. É por aqui que aparecem sinais de anemia, inflamação e queda de plaquetas.', itens: ['Hemograma', 'Contagem de plaquetas', 'Hemoparasitas'] },
  { id: 'hemostasia', nome: 'Hemostasia', titulo: ['Coagular na', 'hora certa'], amostra: 'Plasma', cor: '#1f86c7', claro: '#9fd6f5', escuro: '#0d4f7d', fundo: '#eef7fc',
    liquido: [[0.34, 0.02, 0.4], [SANGUE, FAIXA, PLASMA]], curto: 'Se o sangue coagula no tempo certo.', dica: 'Coagulação', texto: 'Avalia se o sangue coagula no tempo certo. Ajuda a planejar cirurgias e a investigar sangramentos.', itens: ['TP', 'TTPa', 'Pré-cirúrgico'] },
  { id: 'sorologia', nome: 'Sorologia', titulo: ['O rastro da', 'infecção'], amostra: 'Soro', cor: '#f0ac1c', claro: '#ffe08f', escuro: '#9c5c00', fundo: '#fff8e6', textoEtiqueta: '#2b1a00',
    liquido: [[0.24, 0.07, 0.44], [ESCURO, 0xf5ecd2, SORO]], curto: 'Sinais de contato com agentes infecciosos.', dica: 'Anticorpos e antígenos', texto: 'Procura anticorpos e antígenos que indicam contato com agentes infecciosos.', itens: ['Leishmaniose', 'Erliquiose'] },
  { id: 'hormonios', nome: 'Hormônios', completo: 'Hormônios e imunologia', titulo: ['O ritmo', 'do corpo'], amostra: 'Soro', cor: '#1f8f5a', claro: '#a4e0bf', escuro: '#0b5432', fundo: '#eff9f2',
    liquido: [[0.3, 0.02, 0.42], [0xf0cf7a, 0xf0cf7a, 0xf0cf7a]], curto: 'Tireoide, adrenais, reprodução e defesa do corpo.', dica: 'Tireoide e cortisol', texto: 'Dosa hormônios e marcadores imunológicos para investigar tireoide, adrenais e reprodução.', itens: ['Tireoide', 'Cortisol', 'Reprodutivos'] },
  { id: 'molecular', nome: 'Molecular', completo: 'Biologia molecular', titulo: ['O DNA entrega', 'a infecção'], amostra: 'Sangue total', cor: '#0b8a92', claro: '#9be0df', escuro: '#07525a', fundo: '#edf8f7', tampa: '#f4f2ea',
    liquido: [[0.36, 0, 0.34], [0x8e1530, 0x8e1530, 0x8e1530]], curto: 'O material genético do agente, direto na amostra.', dica: 'DNA do agente', texto: 'Busca o material genético do agente na amostra. Pode encontrar a infecção mesmo quando há poucos parasitas.', itens: ['PCR leishmaniose', 'PCR hemoparasitas'] },
  { id: 'citologia', nome: 'Citologia', titulo: ['A resposta', 'na lâmina'], amostra: 'Células em lâmina', cor: '#ee7326', claro: '#ffc397', escuro: '#9c3f08', fundo: '#fff3ea', lamina: true,
    liquido: [[0.4, 0, 0.36], [SANGUE, SANGUE, SANGUE]], curto: 'Células de nódulos, líquidos e órgãos, vistas de perto.', dica: 'Células na lâmina', texto: 'Analisa células colhidas de nódulos, líquidos e órgãos, já espalhadas em uma lâmina.', itens: ['Nódulos e massas', 'Líquidos cavitários', 'Pele e ouvido'], campo: 'leishmaniose',
    etapa: { ponto: 'Lâmina no microscópio', titulo: 'A lâmina vai ao microscópio', texto: 'A luz atravessa o vidro e a lente aumenta as células.', rolar: 'Role a página para aproximar.', rotulos: [['Lente', 'aumenta a imagem'], ['Lâmina', 'leva as células'], ['Luz', 'ilumina por baixo']] } },
];
export const CAMPOS = {
  saudavel: { cel: 'neutrofilo', nome: 'Sangue sem alterações', texto: 'As hemácias têm o centro mais claro e tamanho parecido. Em destaque está um neutrófilo, célula de defesa com o núcleo dividido em lóbulos.' },
  erliquiose: { cel: 'monocito', nome: 'Erliquiose', texto: 'A bactéria Ehrlichia vive dentro das células de defesa e forma um aglomerado chamado mórula: é a bolinha escura no canto do monócito.' },
  leishmaniose: { cel: 'macrofago', nome: 'Leishmaniose', texto: 'O macrófago aparece cheio de amastigotas, a forma arredondada da Leishmania. Costumam ser vistas em amostras de linfonodo ou de medula óssea.' },
};
// Equipe: preencha nome e funcao para trocar os crachás provisórios pelos reais.
// Enquanto algum nome estiver vazio, o site mostra o aviso "provisório".
export const EQUIPE = [
  { nome: '', funcao: '', cor: '#15191c' },
  { nome: '', funcao: '', cor: '#ffc83d', corTexto: '#15191c' },
  { nome: '', funcao: '', cor: '#f3e7d3', corTexto: '#15191c' },
];
export const WHATSAPP = '5567991416405';
export const nomeDe = (a) => a.completo ?? a.nome;
