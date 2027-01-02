# Game Mode: mapa, tempo e clima

Use o painel de mapa para ver onde a sua equipe está e para movê-la. Este guia também trata dos sistemas que acompanham o mundo ao redor da equipe: o dia e a hora, o clima e o moral da equipe.

## O painel de mapa

Game Mode mostra um painel de mapa na tela do jogo. Ele traz o nome do mapa atual, o dia de jogo e um ícone de céu que indica a hora do dia.

No novo layout, o mapa fica na aba **Mapa** do painel do jogo em todos os dispositivos. As duas linhas abaixo descrevem o layout clássico.

- **No computador**, o mapa é um painel embutido, fácil de consultar num relance. Você pode arrastá-lo e travá-lo no lugar. Para entender como funcionam os painéis arrastáveis, veja [Game Mode: widgets do HUD](hud-widgets.md).
- **No celular**, toque em **Map** (mapa) para abrir o painel. O botão dele começa perto do canto superior esquerdo e pode ser arrastado pelo chat. Use **Lock window** (travar janela) para manter o botão no lugar e **Close** (fechar) para voltar a ele. A posição fica salva com o chat. O mapa do celular usa o estilo de widget do chat definido em **Configurações → Aparência → Botões e janelas do chat**, e o botão dele fica separado do menu de três pontos **Chat tools** (ferramentas do chat).

### Visualização em grade e visualização em nós

Marinara escolhe a visualização de acordo com o tipo de lugar que o mapa mostra. Você não troca de visualização manualmente.

- A visualização **grid** (grade) serve para áreas abertas, como uma região ou uma cidade. Ela mostra quadrados coloridos conforme o terreno: grama, floresta, água, montanha, deserto, neve, vila, estrada e caverna.
- A visualização **node** (nós) serve para áreas fechadas, como masmorras e interiores. Ela mostra os lugares como círculos ligados por linhas, com o nome de cada lugar descoberto abaixo do seu círculo. Um lugar não descoberto aparece com um ponto de interrogação. O mapa inteiro cabe na caixa dele quando abre. Uma linha tracejada é um caminho por onde você ainda não passou, e uma linha contínua é um caminho que você já percorreu.

## Como mover a equipe

Só alguns lugares podem ser escolhidos. No mapa em grade, o quadrado precisa estar ao lado da equipe e já ter sido descoberto. No mapa em nós, o nó precisa estar ligado ao lugar atual ou já ter sido descoberto. Os demais quadrados e nós não fazem nada quando você clica neles.

1. Clique em um quadrado da grade ou em um nó do mapa em nós.
2. Uma etiqueta **Map position:** (posição no mapa) com o nome do lugar aparece acima da caixa de mensagem.
3. Escreva a mensagem e envie. Marinara acrescenta uma linha curta como `*moves to <place>*` no começo da mensagem.

Para cancelar, clique no botão de limpar (X) na etiqueta **Map position:**. A dica do botão diz **Clear destination** (limpar destino).

No celular, toque uma vez em um nó para selecioná-lo e depois toque em **Set destination** (definir destino) no rodapé. O nó marcado com **You are here** (você está aqui) é o lugar onde você está.

Se não funcionou, confira se o quadrado está ao lado da equipe e já foi descoberto, ou se o nó está ligado ao lugar onde você está.

### Zoom, troca e geração de mapas

- **Zoom.** Use **Zoom in** (o sinal de mais) e **Zoom out** (o sinal de menos) no canto superior direito. O zoom vai de 50% a 180%, em intervalos de 25%.
- **Trocar de mapa.** Quando um jogo tem mais de um mapa ou região, um menu suspenso no topo do painel permite ver outro. O mapa em que você está fica marcado com **(atual)**.
- **Gerar um mapa.** Clique no botão de varinha **Generate another map** (gerar outro mapa), no canto superior esquerdo, para substituir o mapa atual por um novo. Um jogo sem mapa mostra **No map yet** e um botão **Generate** (gerar), que faz a mesma coisa.

## Como definir o dia e a hora manualmente

O controle de dia e hora fica no topo do painel de mapa. Ele mostra **Day** (dia) e um número, além de um ícone de céu.

1. Clique no controle **Day**.
2. Digite um número de dia de 1 a 9999.
3. Escolha uma hora do dia: **Dawn**, **Morning**, **Afternoon**, **Evening**, **Night** ou **Midnight**.
4. Clique fora do controle ou pressione <kbd>Enter</kbd> para salvar.

Esse é um ajuste manual, à parte do relógio automático. O relógio também pode mostrar **Noon** sozinho, mas Noon não é uma opção manual.

<a id="how-time-passes"></a>

## Como o tempo passa

Todo jogo novo começa no Dia 1, às 08:00. Depois de cada turno, a análise de cena verifica a narração e avança o relógio quando a história chega a outra hora do dia, como o anoitecer ou a manhã depois de uma noite de sono. Só conversar ou explorar não o avança. Quando ele passa para uma hora anterior do dia, como da noite para a manhã, o número do dia aumenta em um.

A análise de cena exige **Ativar agentes** no jogo e um **Conexão dos efeitos de cena** (veja [Padrões que vale conhecer](getting-started.md#defaults-worth-knowing)). Um jogo criado a partir de uma experiência não precisa de **Ativar agentes**. Sem análise de cena, defina o dia e a hora manualmente.

## Clima

Marinara sorteia o clima com contas fixas, e não com a IA. Com a análise de cena ativada (veja [Como o tempo passa](#how-time-passes)), o clima descrito na narração o substitui. Alguns exemplos são céu limpo, nublado, chuva, tempestade, neve, nevasca, neblina, onda de calor e tempestade de areia. O clima dá cor à maneira como o GM descreve cada cena.

Quando a história ou o GM pede um clima que o lugar não pode ter naquele momento, como neve em um deserto quente no verão, o jogo usa o clima mais próximo que se encaixa (nesse caso, um vento frio e forte). O GM é informado das condições climáticas e do que não pode acontecer ali.

Um jogo sem um mundo gerado estima o clima pelo nome do local, como "deserto", "porto" ou "montanha".

### Lugares fora das leis da natureza

Uma maldição, um deus ou outro grande poder pode prender um lugar a uma condição: uma cidade mergulhada em uma noite sem fim, uma floresta mantida no outono, um vale sob neve que nunca derrete. O GM estabelece essa condição fixa na história, e ela prevalece sobre o clima e o relógio até que o GM a remova:

- **Clima.** O lugar mantém o clima fixado, mesmo um que suas condições climáticas nunca permitiriam, como neve em um deserto.
- **Estação.** O lugar permanece em uma estação enquanto o resto do mundo avança.
- **Luz.** No lugar é sempre noite, crepúsculo ou dia. A iluminação e os efeitos climáticos da cena acompanham essa condição.

Uma condição fixa cobre o lugar e tudo dentro dele, então fixar uma região também fixa suas cidades. Quando as condições se sobrepõem, o lugar mais próximo prevalece, então uma cidade dentro de uma região amaldiçoada pode manter seu próprio clima. Uma condição fixa também pode cobrir o mundo inteiro. A cena não pode removê-la pedindo outro clima; só o GM pode fazer isso.

Para ver o clima na tela, ative **Settings → Appearance → Weather effects** (Configurações → Aparência → Efeitos de clima dinâmicos: chuva, neve, neblina etc.). Ela vem ativada por padrão. Partículas de chuva, neve e neblina aparecem então sobre o jogo e combinam com o clima e a hora do dia. Veja [Configurações de aparência](../appearance/appearance-settings.md).

## Moral da equipe

O jogo mantém uma pontuação oculta de moral da equipe, de 0 a 100. Ela tem cinco níveis, do mais baixo ao mais alto: Broken, Low, Steady, High e Inspired.

Ele começa em 50, Estável. Quando você encerra uma sessão, a IA que escreve o resumo o define de novo com base no que aconteceu. O número aparece nos dados do jogo, em **Hora, clima e moral** (veja [Editar os dados do jogo manualmente](sessions-and-saves.md#editing-game-data-by-hand)). O moral afeta a maneira como o GM descreve o humor da equipe. Ele não muda as suas rolagens de dados.

## Guias relacionados

- [Game Mode: primeiros passos](getting-started.md)
- [Game Mode: widgets do HUD](hud-widgets.md)
- [Configurações de aparência](../appearance/appearance-settings.md)
