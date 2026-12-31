# Código-fonte do site ZooLab

O site pronto fica em `../zoolab-site`. Esta pasta só é necessária para mudar as cenas 3D, as animações, as áreas de exame ou a equipe.

Ferramentas: Three.js 0.170, GSAP 3.12.5 (com ScrollTrigger), Lenis 1.1.20 e esbuild.

## Onde mudar cada coisa

**Conteúdo**
- `src/dados.js`: áreas de exame, textos, cores, equipe e WhatsApp. `curto` é a frase do card, `dica` é a legenda no seletor do pedido e `itens` são os exemplos de exames. Para trocar os crachás provisórios, preencha `nome` e `funcao` em `EQUIPE`.
- `src/anatomia-dados.js`: animais, camadas, nomes das peças em português, cores e textos da anatomia.
- `src/marca.js`: cores e desenho da logo usados nos rótulos e crachás. A logo completa está em `../zoolab-site/logo.svg`.
- `../zoolab-site/index.html`: textos fixos, endereço, contatos e créditos.
- `../zoolab-site/estilo.css`: visual e adaptação às telas.

**Interface**
- `src/interface.js`: cards de exames, seletor de área do pedido, menu e formulário. Tudo usa a mesma função, `escolherArea`.
- `src/horario.js`: relógio e aviso de aberto ou fechado.
- `src/main.js`: partida, rolagem e ajuste automático de desempenho.

**Cenas 3D**
- `src/roteiro.js`: o que acontece em cada ponto da rolagem. `src/jornada.js`: cena principal dos sete capítulos.
- Primeira tela (`#laboratorio`): a logo oficial é `../zoolab-site/logo.svg`; para trocar a arte, troque só esse arquivo e mantenha a proporção de 472 por 270. `#lugar-tubo` é o espaço que o `estilo.css` reserva para o tubo em cada tamanho de tela: a cena encaixa o tubo ali dentro, então ele não encosta na logo. No `roteiro.js`, `marca` começa em 1, com o tubo já ali, e volta a 0 quando ele segue para a segunda tela (`#abertura`, "Cada célula conta.").
- `src/anatomia.js`: seção de anatomia (espécies, camadas, zoom, seleção de peças).
- `src/fila.js`: os sete tubos. `vaga` divide o espaço da tela e `entrada` diz como e em que ordem cada tubo chega, para nenhum atravessar outro. No `roteiro.js`, `vaga` leva o tubo principal ao lugar dele e `fila` traz os outros.
- `#continua` (no `index.html` e no `estilo.css`): o aviso "Veja por dentro / Role para continuar", sem fundo, direto sobre o pé das fotos, que somem no preto por `mask-image`. A altura é `--aba`. A animação está em `src/convite.js`: entra ao chegar, some quando a pessoa segue descendo e volta se ela parar na mesma tela.
- Citologia: em vez da centrífuga, a lâmina vai ao microscópio. O modelo é `microscopio` em `modelos.js`, o movimento é `desenharMicroscopio` em `jornada.js` e os textos são `etapa` em `dados.js`.
- `src/microscopio.js`: células. `src/fundo.js`: fitas e lente. `src/retratos.js`: fotos dos animais. Cada foto em `../zoolab-site/fotos` tem uma versão `-p`, com 720 px de largura, usada na jornada em telas menores: ao trocar uma foto, troque as duas.
- `src/secoes.js`: crachás e a cena do relógio com a placa do endereço. Os textos de horário e de endereço ficam na mesma seção, `#horario`.
- `src/modelos.js` e `src/materiais.js`: objetos e materiais (vidro, plástico, papel, líquidos).
- `src/celulas.js`: carrega `../zoolab-site/celulas.js`, gerado por `bake.mjs` (não editar à mão).

## Gerar de novo

Com Node instalado, dentro desta pasta:
- `npm install`, uma vez.
- `npm run build`: gera `../zoolab-site/site.js`. É o único passo necessário depois de mudar `src`.
- `npm test`: confere o gesto de girar e o carregamento das células.
- `npm run anatomia`: lê `modelos-originais/*.glb` e gera `../zoolab-site/anatomia`. As versões `-leve` são para celulares.
- `npm run cartoes`: prepara `cartoes.html`. Sirva a pasta de cima em um servidor local, abra a página, rode `foto('hematologia')` no console e salve o resultado em `../zoolab-site/exames`. Salve também a versão `-p`, com 560 px de largura.

## Colocar os músculos do cão (ou do cavalo e do boi)

1. Consiga um modelo GLB realista, com peças separadas e licença que permita uso comercial.
2. Alinhe o modelo ao esqueleto que já está em `modelos-originais` e salve no mesmo padrão de nome.
3. Rode `npm run anatomia`.
4. Em `src/anatomia-dados.js`, inclua `'musculos'` nas `camadas` do animal, acrescente os nomes das peças e ajuste a `nota`. O botão aparece sozinho.
5. Rode `npm run build`.

## O que ficou de fora da anatomia, e por quê

- Patas da frente do cão: os ossos disponíveis proíbem uso comercial.
- Tíbia, fíbula, rádio e atlas do cão (Universidade Massey): o modelo reunido permite uso comercial, mas as páginas avulsas desses quatro ossos dizem que não. Saíram até a universidade confirmar por escrito.
- Costelas do cão (também da Massey): ficaram. Não têm página avulsa; a única licença que as cobre é a do modelo reunido, que permite uso comercial. Peça a confirmação delas na mesma mensagem.
- Os arquivos originais e as pastas em `../versao-anterior` ainda contêm esses ossos; `anatomia.mjs` os remove do site. Publique só a pasta `zoolab-site`.
- Para devolver um osso: tire o nome dele da lista `FORA` em `anatomia.mjs`, rode `npm run anatomia`, corrija os textos do cão em `src/anatomia-dados.js` (`nota`, `ossos`, `nomes`, `sobre`), atualize `CREDITOS.txt` e rode `npm run build`.
- Músculos do cão, do cavalo e do boi: não havia modelo realista com licença adequada.
- Encéfalo do cão e do boi, traqueia, esôfago e tireoide do cavalo e do boi: eram esquemáticos ou não encaixavam no esqueleto.
- Alguns órgãos restantes foram modelados pelo Vet Atlas, e não escaneados. Todos os ossos do carpo do boi vêm de um uapiti (*Cervus canadensis*), porque o esqueleto escaneado não tinha essa parte. Um médico veterinário deve revisar a anatomia e os textos antes da publicação.

## Licenças

- Modelos anatômicos: adaptados do Vet Atlas, sob CC BY-SA 4.0. Os autores estão em `../zoolab-site/anatomia/CREDITOS.txt`. Mantenha esse arquivo e o crédito do rodapé.
- Moléculas dos cards: Protein Data Bank (1BNA e 1IGT) e PubChem (CID 5819).
- Fotos dos animais: Unsplash, com os autores no rodapé.

## Letras (tipografia)

O site usa duas famílias, e a capa (`#laboratorio`) usa outras duas. Todas ficam em `../zoolab-site/fonts`:

- **Newsreader** (`--t` no `estilo.css`): títulos, a frase e os números de destaque. Um arquivo com todos os pesos.
- **Instrument Sans** (`--s`): menu, botões, textos e rótulos em 3D.
- **Cormorant Garamond** (500 e 600): só o título da capa.
- **Plus Jakarta Sans** (400 e 500): só os textos da capa. No `estilo.css`, `#laboratorio` troca `--t` e `--s` por estas duas.

Todas têm licença livre (`fonts/OFL.txt`). As fontes com nome `Reserva` são fontes do próprio computador com as medidas ajustadas, para a página não pular enquanto as definitivas carregam.

## Versões anteriores

Em `../versao-anterior`: a primeira está na raiz e as seguintes em `v2` a `v8`. A `v6` é o site antes da anatomia nova e dos cards. A `v7` é o site antes da troca de letras (guarda só os arquivos que mudaram). A `v8` é o site antes da retirada dos quatro ossos do cão (só os arquivos envolvidos).
