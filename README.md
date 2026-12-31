# ZOO-LAB em 3D

Proposta de site para um laboratório veterinário de Três Lagoas (MS). A pessoa rola a página e acompanha uma amostra, do tubo de coleta ao pedido de exame.

**Da amostra à resposta.**

![Capa do site, com a logo do laboratório e um tubo de hematologia em 3D](docs/imagens/capa.jpg)

> **Situação:** desenvolvimento concluído em 31/12/2026. O site está no ar com acesso restrito e ainda não foi divulgado. Veja [o que confirmar antes de divulgar](#antes-de-divulgar).

## O que o site tem

- **Uma história contada pela rolagem:** o tubo sai da capa, passa pela centrífuga e a página entra no microscópio.
- **Sete áreas de exame:** Bioquímica, Hematologia, Hemostasia, Sorologia, Hormônios e imunologia, Biologia molecular e Citologia. As cores mudam com a área escolhida.
- **Citologia com animação própria:** no lugar do tubo, uma lâmina vai ao microscópio.
- **Anatomia em 3D** de gato, cão, cavalo e boi. Dá para girar, aproximar e tocar em cada parte.
- **Pedido de exame:** monta a mensagem com o animal e a área e abre o WhatsApp. Nada é enviado sem a pessoa confirmar lá.
- **Horário e endereço:** um relógio com a hora de Três Lagoas mostra se o laboratório está aberto.
- **Versões alternativas:** sem 3D, com menos movimento e com uso pelo teclado. Em aparelho lento, a qualidade diminui sozinha.

| | |
|---|---|
| ![Sete tubos, um para cada área de exame](docs/imagens/tubos.jpg) | ![Tubo na centrífuga, com as camadas do sangue separadas](docs/imagens/centrifuga.jpg) |
| ![Células do sangue vistas de perto](docs/imagens/microscopio.jpg) | ![Fotos de gato, cão, cavalo e boi](docs/imagens/animais.jpg) |
| ![Anatomia do gato em 3D](docs/imagens/anatomia.jpg) | ![Cards com as áreas de exame](docs/imagens/exames.jpg) |

## Como abrir

Abra `zoolab-site/index.html` no navegador. Não precisa instalar nada.

## Como mudar

Você precisa do [Node.js](https://nodejs.org). Dentro da pasta `codigo-fonte`:

```bash
npm install      # só na primeira vez
npm run build    # gera de novo o zoolab-site/site.js
npm test         # roda os testes automáticos
```

| Para mudar | Arquivo |
|---|---|
| Exames, textos das áreas, cores, equipe e WhatsApp | `codigo-fonte/src/dados.js` |
| Textos fixos, endereço e créditos | `zoolab-site/index.html` |
| Visual e adaptação às telas | `zoolab-site/estilo.css` |
| O que acontece em cada ponto da rolagem | `codigo-fonte/src/roteiro.js` |
| Animais e peças da anatomia | `codigo-fonte/src/anatomia-dados.js` |

Mudanças em `codigo-fonte/src` só aparecem depois do `npm run build`. **Não edite o `site.js` à mão**, porque ele é gerado.

O guia completo está em [codigo-fonte/LEIA-ME.md](codigo-fonte/LEIA-ME.md).

## Pastas

| Pasta | O que tem |
|---|---|
| `zoolab-site` | O site pronto. **É a única que pode ser publicada.** |
| `codigo-fonte` | O código das cenas 3D, das animações e da interface |
| `versao-anterior` | Cópias das etapas do projeto, da primeira versão à `v8` |
| `docs` | As imagens deste arquivo |

A pasta `versao-anterior` não pode ir para o ar, porque pode conter peças de anatomia com licença que não permite uso comercial.

## Publicação

O site fica na Vercel, em `zoolab-3d.vercel.app`, com acesso restrito. Cada envio à `main` publica uma nova versão, então confira o site antes de enviar.

A Vercel bloqueou os envios feitos por colaborador. Eles só foram ao ar depois de um envio do dono do repositório.

## Tecnologia

HTML, CSS e JavaScript, sem framework.

| Ferramenta | Versão | Uso |
|---|---|---|
| [Three.js](https://threejs.org) | 0.170.0 | Cenas 3D |
| [GSAP](https://gsap.com) com ScrollTrigger | 3.12.5 | Animações ligadas à rolagem |
| [Lenis](https://github.com/darkroomengineering/lenis) | 1.1.20 | Rolagem suave |
| [esbuild](https://esbuild.github.io) | 0.28 | Geração do `site.js` |

**Letras:** Cormorant Garamond e Plus Jakarta Sans na capa; Newsreader e Instrument Sans no resto do site.

**Testes:** seis testes automáticos cobrem os gestos no 3D, o carregamento das células e o convite animado. O visual foi conferido no Edge, em vários tamanhos de tela simulados. O Safari não foi testado, e a capa atual ainda não foi vista em um celular de verdade.

## Antes de divulgar

- [ ] Guardar por escrito a autorização do laboratório.
- [ ] Registrar a revisão da anatomia e dos textos por um médico veterinário.
- [ ] Trocar os exames de exemplo pela lista real, com o tubo e a amostra de cada um.
- [ ] Preencher nomes e funções da equipe. Os crachás são provisórios.
- [ ] Usar o arquivo original da logo. A atual foi redesenhada a partir de uma imagem.
- [ ] Confirmar se o laboratório atende cavalos e bois.
- [ ] Confirmar por escrito com a Universidade Massey a licença das costelas do cão.

**Defeitos conhecidos**

- O botão "Pedir" do topo marca Hematologia mesmo quando a pessoa não escolheu uma área.
- Na citologia, em celular de 320 pixels de largura, o balão "Lente" encosta nos pontos de navegação.

## Limites da anatomia

- Só o gato tem músculos. Faltou modelo realista com licença adequada para os outros animais.
- O esqueleto do cão está incompleto, porque alguns ossos têm licença que não permite uso comercial. O site avisa isso.
- As cenas de microscópio são ilustrações didáticas, fora de escala.

## Créditos e licenças

- **Anatomia:** adaptada do [Vet Atlas](https://github.com/Ketbome/vet-atlas), sob CC BY-SA 4.0. Os autores de cada modelo estão em [CREDITOS.txt](zoolab-site/anatomia/CREDITOS.txt).
- **Fotos dos animais:** Nicolás Pinilla, Daniel Shapiro, Petra Marita Leifsdóttir e Fotis Fotopoulos, no Unsplash.
- **Moléculas:** Protein Data Bank (1BNA e 1IGT) e PubChem.
- **Letras:** licença livre SIL OFL 1.1, em [OFL.txt](zoolab-site/fonts/OFL.txt).

Mantenha esses créditos no site. A marca ZOO-LAB pertence ao laboratório.

## Quem fez

Sthevan, com o Claude Code, e Miguel.
