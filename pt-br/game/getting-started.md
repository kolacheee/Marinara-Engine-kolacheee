# Game Mode: primeiros passos

Game Mode transforma o Marinara Engine em um RPG para um jogador só, conduzido por um Game Master de IA. Use este guia para começar um jogo, jogar o primeiro turno e encontrar os controles.

Game Mode é um dos três modos de chat (Conversation, Roleplay e Game Mode). O Game Master (GM) é a IA que narra o mundo, interpreta cada personagem que você encontra e decide o que acontece em seguida, como o Dungeon Master de um RPG de mesa. Marinara acompanha o mapa, a equipe, os personagens não jogáveis (NPCs), os itens, as missões, o tempo dentro do mundo e o clima. Um jogo longo pode ser dividido em várias **sessões**, como as noites de jogo de uma campanha.

Não é preciso usar todas as mecânicas. Você pode deixar de lado o combate e os dados e jogar pela história.

## Antes de começar

Você precisa de uma coisa só: uma conexão de IA para o Game Master. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md) se ainda não adicionou nenhuma.

Todo o resto é opcional e vem desativado por padrão. Você pode adicionar depois:

- **Imagens.** O agente **Illustrator** desenha retratos de NPCs, planos de fundo de locais e imagens de cena. Baixe-o em **Biblioteca → Agentes**. Ele precisa de uma conexão de imagens. Sem ele, você ainda tem a história, o acompanhamento do estado e o combate, mas as áreas visuais ficam vazias.
- **Efeitos de cena pelo Sidecar.** Sidecar, o modelo integrado, roda no computador em que Marinara está rodando para escolher planos de fundo e músicas sem custo. Ele passa a ser a opção padrão de **Conexão dos efeitos de cena** assim que você o baixa. Até lá, o padrão é **Pular – usar as tags embutidas do GM**. Veja [Configuração do Sidecar](../connections/local-model.md).
- **Storyboards.** Baixe o agente Storyboard e depois ative-o para o jogo. Veja [Guia do agente Storyboard](storyboard.md).
- **Vídeo.** Uma conexão de vídeo só é necessária para vídeos de cena ou Storyboards animados.
- **Música.** O agente **Music DJ** toca música do Spotify ou de uma pasta de música local.

## Comece um jogo

1. Clique em **Game** na tela inicial. Ou abra seus chats (**Biblioteca** no canto superior direito e depois **Chats** no alto da barra lateral), escolha a aba **Game** e clique em **Novo**. A página **Novo jogo** abre em uma aba própria. Veja [Como gerenciar a lista de chats](../chats/managing-chats.md).
2. Em **Quem vai jogar**, escolha os **Membros do grupo**, confira **Sua persona** (começa com a persona que você usou por último, como em um novo Conversation ou Roleplay) e preencha **Seus objetivos**.
3. Confira o **Modelo**, o modelo que roda o Mestre do jogo, no fim dessa mesma parte. Escolha uma conexão que você já adicionou. Se a lista estiver vazia, adicione uma primeiro. Para a geração do mundo, escolha um modelo pago e forte (veja [Escolher um modelo](#choosing-a-model)).
4. Todo o resto fica em **Mais opções** e tem um valor padrão, então você pode deixar como está. Clique no título no alto para dar um nome à aventura.
5. Clique em **Iniciar** na parte inferior (**Criar mundo** no layout clássico). O botão mostra **Gerando o mundo…** enquanto Marinara monta o seu mundo. É uma única solicitação grande ao seu modelo, então espere até ela terminar.
6. Quando o mundo estiver pronto, o jogo começa sozinho com o modelo que você escolheu: a visão geral do mundo aparece aos poucos enquanto o GM escreve a primeira mensagem. Clique em **Continuar** para jogar.

Um jogo cujo mundo está pronto, mas que ainda não começou (por exemplo, depois de recarregar a página ou quando foi configurado em outro dispositivo), mostra **Iniciar o jogo**. Clique para começar. Ele só pede o **Modelo do Mestre do jogo** quando o jogo ainda não tem um modelo. Se os widgets personalizados do HUD estiverem ativados (o padrão), um botão **Review Starting Widgets** (revisar os widgets iniciais) fica abaixo de **Iniciar o jogo**. Você pode ignorá-lo ou usá-lo para mudar os widgets iniciais antes. Veja [Game Mode: widgets do HUD](hud-widgets.md).

Se você fechar a página antes de clicar em **Iniciar**, o jogo fica nos seus chats como **Configuração não concluída**. Abra-o para terminar a configuração.

> **Dica:** Se é a sua primeira vez no Game Mode, deixe **Mestre do jogo** em **GM independente**. Marinara monta um narrador sarcástico para você.

Se não funcionou, veja [A geração do mundo falha com erro de JSON ou 422](#world-generation-fails-with-a-json-or-422-error).

### A página de configuração

A página começa com uma parte curta, **Quem vai jogar**. Todo o resto fica recolhido em **Mais opções**, na mesma página. Mais opções abre por conta própria quando um campo ali precisa ser corrigido antes de você começar.

| Parte | O que você define |
| --- | --- |
| **Quem vai jogar** | **Membros do grupo**, **Sua persona** (o personagem que você interpreta), **Seus objetivos** para a aventura e o **Modelo** que roda o Mestre do jogo. A árvore MRPG inicial de cada integrante vem da seção **Game Mode** do card dele (veja [Escolher as árvores de um personagem](mrpg-classes.md#choose-a-characters-trees)). |
| **Mais opções: Jogo** | Uma **Conexão dos efeitos de cena** opcional, **Parâmetros personalizados** e o **Game Mode** (por enquanto só **Visual novel**, mostrado como texto simples em vez de uma opção). **Experiências** executa o jogo por meio de uma experiência baixada. |
| **Mais opções: Mundo** | **Gênero**, **Cenário**, **Tom**, **Dificuldade**, **Combate** (**Por turnos** ou **Tático**), as opções de chefes e companheiros, **Classificação de conteúdo**, **Estilo da história**, **Violência**, **Limites de conteúdo** e **Idioma**. Toda partida nova usa classes **MRPG** (Marinara RPG; veja [Classes MRPG](mrpg-classes.md)). Quando há um conjunto de regras instalado, aparece a opção **Regras** (veja [Escolha as regras](#choose-rules)). |
| **Mais opções: Mestre do jogo** | **Mestre do jogo** (**GM independente** ou um card de personagem), **Mensagem de introdução do GM** (veja [A mensagem de introdução do GM](#the-gm-intro-message)) e **Preferências** opcionais. |
| **Mais opções: o restante** | **Lorebooks** que o GM trata como cânone (um lorebook é um conjunto de fatos de fundo sobre o mundo, veja [Visão geral dos lorebooks](../lorebooks/overview.md)). **Recursos**: **Eventos de reação rápida**, **Ativar agentes** com um cartão para cada agente baixado (**Illustrator**, **Music DJ**, **Lorebook Keeper**), **Áudio do jogo**, **Widgets personalizados do HUD**, **Começar sem som** e **Ajustar os Recursos do jogo para este jogo**. **Instruções do mestre**: **Apresentação do Game** e o **Prompt do GM**. |

Sem agentes baixados, **Recursos** mostra **Nenhum agente baixado ainda.** no lugar de **Ativar agentes**, com um botão **Browse agents** que abre a página **Agentes**, onde você baixa os agentes.

A barra na parte inferior funciona como a das páginas de configuração de Conversation e Roleplay:

| Botão | O que faz |
| --- | --- |
| **Importar configuração** | Carrega um arquivo de configuração salvo. Em uma tela estreita, mostra apenas o ícone. |
| **Exportar configuração** | Salva esta configuração em um arquivo. Em uma tela estreita, mostra apenas o ícone. |
| **Salvar como padrão** | Todo jogo novo neste navegador começa com essas escolhas. O nome do jogo não é salvo. Depois de salvar, o botão passa a mostrar **Reset defaults**: clique para esquecer os padrões e recomeçar esta página com as escolhas embutidas. |
| **Iniciar** | Cria o mundo e começa o jogo. |

Os botões **Ideias** ao lado de **Cenário** e **Seus objetivos** oferecem sugestões que mudam a cada vez que a página abre. Em um jogo Tactical, o GM escreve uma descrição breve para cada luta, e Marinara monta um tabuleiro a partir dela. Veja [Game Mode: combate](combat.md#tactical-battles-and-terrain).

A parte **Mundo** também tem opções de combate para chefes. **GM directs bosses** (o GM dirige os chefes) vem ativada por padrão. Ela deixa o GM decidir os turnos dos chefes usando a sua conexão do GM, o que pode levar um momento. Os inimigos comuns decidem por conta própria, a menos que **GM directs bosses** esteja ativada e o conjunto de regras do jogo entregue a oposição ao Game Master (veja [Texto do Game Master](../extending/ruleset-sheets.md#game-master-text)). Enquanto **GM directs bosses** estiver ativada, **Game Master also plays named and brilliant opponents** (ativada por padrão) deixa o GM controlar também personagens com nome próprio e inimigos muito espertos. Outras duas opções sempre aparecem: **Companions fight on their own** (companheiros lutam por conta própria; ativada por padrão, desative para você mesmo controlar a equipe inteira) e **Let cruel opponents strike the fallen** (permitir que oponentes cruéis golpeiem os caídos; desativada por padrão). Uma partida nova também oferece **Permadeath** (morte permanente; desativada por padrão): um integrante da equipe que cair numa luta e não for salvo antes do fim desaparece para sempre. Veja [Game Mode: combate](combat.md).

Com o agente **Hierarchical Maps** baixado (agora chamado World Maps, veja [World Maps](../agents/hierarchical-maps.md)) e **Ativar agentes** ativado, **Recursos** também pode esboçar um **Mapa hierárquico do mundo**, usar um modelo de mapa salvo ou ligar um mundo compartilhado.

### Padrões que vale conhecer

| Configuração | Padrão | Observações |
|---|---|---|
| Genre | Fantasy | Várias opções permitidas, mais as suas próprias. |
| Tone | Heroic | Várias opções permitidas. |
| Difficulty | Normal | **Casual**, **Normal**, **Hard** ou **Brutal**. Níveis mais altos tornam as lutas mais difíceis: mais inimigos, e mais fortes, numa partida MRPG (veja [Batalhas numa partida MRPG](combat.md#battles-in-an-mrpg-game)); inimigos que batem mais forte numa partida Legacy (veja [Ajuste pela dificuldade](combat.md#difficulty-scaling)). |
| Classificação de conteúdo (apenas conteúdo sexual) | SFW | **SFW** ou **NSFW**. Abrange apenas o conteúdo sexual. NSFW permite esse conteúdo, mas não o obriga. |
| Estilo da história | Padrão | **Suave** é um GM menos tenso. Veja [Estilo da história, violência e limites de conteúdo](#story-style-violence-and-content-boundaries). |
| Violência | Grave (SFW) ou Gráfica (NSFW) | **Leve**, **Grave** ou **Gráfica**. Definida separadamente da classificação de conteúdo. |
| Limites de conteúdo | Nenhum | Assuntos que o GM mantém fora da história. |
| Language | English | Todo o texto dentro do jogo é escrito nesse idioma. |
| Mestre do jogo | Standalone GM | **Character GM** usa um dos seus cards de personagem como GM. |
| Scene effects model | Built-in model | Só depois que você o baixa. Até lá, o padrão é **Skip - use inline tags from GM**. |
| Ativar agentes | Off | Aparece depois que você baixa um agente. Ative para ver os cartões dos agentes. |
| Illustrator | Off | Precisa do agente Illustrator e de uma conexão de imagens. |
| Music DJ | Off | Precisa do Spotify ou de uma pasta de música local. |
| Custom HUD Widgets | On | O modelo cria widgets de status para o mundo novo. |
| Quick Time Events | On | Desative para jogar com leitor de tela ou sem limite de tempo. |
| Start Muted | Off | Começa o jogo com todo o áudio no mudo. |
| Apresentação do Game | Standard | Veja abaixo. |

### Estilo da história, violência e limites de conteúdo

A parte **Mundo** tem quatro configurações que decidem o que a história pode conter e o peso das consequências. Elas ficam juntas em **Classificação de conteúdo**. Você pode mudar todas, exceto a classificação de conteúdo, depois que o jogo começa. Veja [Alterar durante um jogo](#change-them-during-a-game).

| Configuração | O que decide |
| --- | --- |
| **Classificação de conteúdo** | **SFW**: uma história para o público geral. Romance e afeto se limitam a mãos dadas, abraços e beijos, e as cenas de sexo ficam implícitas. **NSFW**: cenas de sexo podem ser escritas explicitamente. Não decide mais nada. |
| **Estilo da história** | **Padrão**: erros e azar trazem consequências reais. **Suave**: desafios reais, mas os contratempos não chegam a punições ou traumas. |
| **Violência** | **Leve**, **Grave** ou **Gráfica**: como a violência é mostrada. Começa em **Grave** para SFW e **Gráfica** para NSFW, que é o que cada classificação sempre significou. |
| **Limites de conteúdo** | Assuntos que você nunca quer na história, um por linha, como `harm to animals`. |

#### O estilo de história Suave

Escolha **Suave** se quiser aproveitar a história e os personagens sem o GM punir cada deslize. Com **Suave**:

- Os contratempos custam tempo, reputação, recursos ou um desvio. O GM não responde a eles com ferimentos, humilhação, a perda de alguém importante para você ou um trauma para o qual você não conduziu a história.
- O GM só pede um teste de perícia quando a própria perícia ou escolha do personagem importa. Ele nunca rola contra algo que o personagem não pode controlar, como uma deficiência, uma condição, o corpo ou a origem dele. Veja [Testes de perícia em um jogo Suave](dice-and-skill-checks.md#skill-checks-in-a-gentle-game).
- O mundo é planejado com acolhimento: os arcos nascem tanto de esperanças e relações quanto de feridas, e as reviravoltas surpreendem você em vez de traí-lo.

**Suave** substitui apenas as instruções integradas do GM. Se você escreveu o seu próprio **GM Prompt**, o GM mantém o seu texto. Combate, dano e a configuração de dificuldade funcionam da mesma forma nos dois estilos.

#### Limites de conteúdo

Escreva um assunto por linha, até 40 assuntos e 2.000 caracteres no total. Tudo que ultrapassar qualquer um desses limites fica de fora. O GM trata cada assunto como um limite absoluto, acima da classificação, do tom, da personalidade de qualquer personagem e do enredo. Ele não menciona esses assuntos, não os usa como ameaça, reviravolta ou história de origem, nem faz alusão a eles. Se você mesmo mencionar um, o GM é breve e segue em frente. Os limites funcionam nos dois estilos de história e nas duas classificações, e as suas próprias diretrizes de classificação não podem removê-los.

> **Nota:** A história é escrita por um modelo de IA, então Marinara não pode garantir que um assunto listado nunca apareça. Se algum aparecer, dê swipe ou edite a resposta.

#### Edite as diretrizes de classificação

Abaixo dos botões de classificação, expanda **Editar diretrizes de classificação** para ver o texto que o GM recebe para a classificação, a violência e o estilo de história escolhidos. Edite-o para definir as suas próprias regras de conteúdo para este jogo ou clique em **Redefinir para o padrão** para voltar ao texto integrado. Enquanto você não o altera, ele acompanha a classificação, a violência e o estilo escolhidos.

#### Alterar durante um jogo

Abra **Configurações do chat → Preset de prompt**. Em um jogo, essa seção também tem **Estilo da história**, **Violência**, **Limites de conteúdo** e **Diretrizes de classificação**. As mudanças valem a partir do próximo turno. A classificação de conteúdo em si fica fixa depois que o jogo é criado.

Um preset de prompt também pode incluir um estilo de história, um nível de violência e limites, para você reutilizá-los em todos os jogos. Veja [Configurações da história do jogo](../prompts/presets.md#game-story-settings).

### Escolha as regras

**Rules** (regras) só aparece para um jogo novo e só quando há pelo menos um conjunto de regras instalado. **Marinara's own rules** (regras do próprio Marinara) é o padrão: os testes d20 embutidos e a ficha de seis atributos. Um conjunto de regras como **5e (SRD 5.1)** substitui isso pelos testes e pela ficha de personagem próprios de um sistema de mesa, e também pode resolver as batalhas com as próprias regras. A página de configuração mostra o que cada conjunto de regras abrange. A escolha fica fixa depois que o jogo é criado. Veja [Game Mode: jogar com um conjunto de regras](rulesets.md).

### A mensagem de introdução do GM

**Mensagem de introdução do GM**, em **Grupo**, decide como o jogo começa:

- **None** (nenhuma, o padrão): o GM abre o jogo como achar melhor.
- **Defined** (definida): digite a primeira mensagem exatamente como ela deve ficar. O jogo começa com esse texto, e gerar de novo dá o mesmo texto.
- **Guided** (guiada): descreva como a abertura deve ser, como onde ela começa e quem está lá. O GM escreve a abertura a partir disso.

O texto pode ter até 8.000 caracteres. Ele não pode conter chaves duplas, e o texto de **Guided** também não pode conter colchetes. O campo avisa quando o texto não pode ser usado. A história de um mundo pode definir a própria introdução. Nesse caso, o campo a mostra como travada e você não pode mudá-la.

### Storyboard Optimized

Em **Mais opções → Instruções do mestre**, **Apresentação do Game** pode ser **Standard** ou **Storyboard Optimized** (otimizado para storyboard). **Storyboard Optimized** usa o Storyboard Game Prompt, que molda os turnos do GM em momentos visuais prontos para filmar. Ele não baixa nem ativa o agente Storyboard, não ativa a geração de imagens nem a de vídeos e não muda as suas contas. Depois de criar o jogo, configure essas coisas em **Configurações do chat → Agentes → Storyboards**.

O editor **GM Prompt** mostra uma prévia do prompt da apresentação selecionada. Se você deixar o texto como está, o preset interno continua selecionado. Se editar, o seu texto passa por cima do preset.

A combinação alternativa de plano único em estilo anime continua disponível depois da configuração: escolha **Anime Episode Director** no Animation Planner e **Anime Game Video** no Prompt de vídeo do storyboard.

## Jogue o primeiro turno

Digite o que o seu personagem faz ou diz e envie. O GM responde, atualiza o mundo e pode pedir uma rolagem de dados ou começar uma luta.

O botão de balão de fala ao lado do botão de anexar arquivos define quem recebe a sua mensagem. A dica dele é **Choose who to address** (escolha com quem falar).

| Modo | O que faz |
|---|---|
| Padrão | A sua mensagem entra na cena como uma ação ou uma fala. O GM e a equipe respondem dentro da história. |
| **Talk to Party** | Acrescenta a marca `[To the party]` e fala com os seus companheiros. Só aparece quando a equipe não está vazia. |
| **Talk to GM** | Acrescenta a marca `[To the GM]` e pergunta ao GM fora do personagem, por exemplo "Meu personagem sabe alguma coisa sobre o templo?". |

O modo ativo mostra **On** no menu. Clique de novo na mesma entrada para desativá-lo.

## As ferramentas abaixo da narração

Abaixo da caixa de narração ficam **Registros** (tudo que o GM narrou), **Inventário** (com a quantidade de itens que você carrega), **Combate** (iniciar uma luta com quem está aqui) e um botão que recolhe a caixa de narração para você ver a cena. No computador ou em um tablet na horizontal, ficam em uma fileira de botões com rótulos.

No celular ou em um tablet na vertical, ficam em um único botão **Ações**. Ele abre um painel na parte inferior da tela com **Registros**, **Inventário**, **Combate**, **Mapa**, **Grupo**, **Diário**, **Rolar dados** e **Recolher a narração**, cada um com uma linha explicando o que faz. **Mapa**, **Grupo** e **Diário** abrem o painel do jogo na aba correspondente, e **Rolar dados** abre o mesmo seletor de dados do botão de dados na caixa de mensagem (ele fica pronto quando é a sua vez de escrever). Em uma nota ou livro que o GM mostra, **Inventário** e **Combate** não aparecem. Toque fora do painel, toque em **Fechar** ou deslize para voltar e fechá-lo.

Os botões para corrigir uma fala (**Editar**, **Copiar**, **Traduzir** e **Ramificar antes desta decisão**) ficam no canto da caixa de narração no computador. No celular, mantenha a caixa de narração pressionada: um painel abre com **Editar**, **Copiar**, **Ramificar** e **Traduzir**, como ao manter uma mensagem do chat pressionada.

## Os controles do jogo

Um jogo mantém seus controles em dois lugares.

**O painel do jogo** fica à direita do jogo. As abas são **Grupo**, **Inventário**, **Diário**, **Mapa** e **Sessões**. O botão de controle de videogame na barra superior mostra ou oculta o painel (**Mostrar painel do jogo**, **Ocultar painel do jogo**). Quando a janela é estreita demais para o painel ficar ao lado da cena, ele abre sobre a cena. **Grupo** mostra o card de cada integrante, com **Abrir ficha ›** para ver a ficha completa. **Sessões** contém o histórico de sessões e os botões da sessão atual (veja [Game Mode: sessões e salvamentos](sessions-and-saves.md)).

**Configurações do chat** reúne as ferramentas de que você precisa com menos frequência, em três seções no topo. No celular, ou em um tablet na vertical, abra Configurações do chat e depois **Todas as configurações**.

| Seção | O que contém |
| --- | --- |
| **Sessão** | O número e o status da sessão. **Pontos de controle** retorna a um momento anterior (veja [Como o jogo salva](sessions-and-saves.md#how-your-game-saves)). **Encerrar a sessão**, ou **Nova sessão** quando a sessão termina. Para um plano de fundo de storyboard, também repetir, reproduzir/pausar e silenciar. Com um mapa aberto, **Mostrar o mapa** ou **Mostrar o mapa do mundo** alterna a visualização. |
| **Volume** | Volume **Geral**, de **Música**, **Efeitos sonoros**, **Síntese de voz** e **Ambiente**. |
| **Ferramentas do jogo** | **Game Assets** (mídia de cena e o navegador de recursos, veja [Game Assets](game-assets.md)), **Editar dados do jogo** (veja [Editar os dados do jogo à mão](sessions-and-saves.md#editing-game-data-by-hand)) e **Configurações de narração e reprodução**, que abre **Configurações → Game**. Depois, **Repetir o turno**, **Tentar novamente a análise da cena**, **Tentar novamente o Music DJ** (quando Music DJ toca a música) e **Tentar novamente as imagens dos recursos**. |

Quando o jogo está vinculado a um Conversation, o controle **Chat conectado** alterna entre os dois. Veja [Chats conectados](../chats/connected-chats.md#switching-between-connected-chats).

### No layout clássico

No computador, os controles abrem pelos botões perto do canto superior direito do chat. No celular, eles ficam no menu móvel de três pontos **Chat tools** (ferramentas do chat). No tablet, depende de como você o segura: na horizontal, ele usa o layout do computador e seus botões; na vertical, usa o layout do celular e o menu **Ferramentas do chat**.

| Controle | O que ele contém |
|---|---|
| **Game controls** (controle de videogame) | **Retry turn**, **Retry scene analysis**, **Retry Music DJ** (quando o Music DJ toca a música) e **Tentar novamente as imagens dos recursos**. Para um plano de fundo de storyboard, também repetir, reproduzir/pausar e silenciar. **Edit game data** corrige à mão os dados salvos (veja [Editar os dados do jogo à mão](sessions-and-saves.md#editing-game-data-by-hand)). **Checkpoints** volta para um momento anterior (veja [Como o jogo salva](sessions-and-saves.md#how-your-game-saves)). |
| **Session** (pena) | O histórico de sessões, o diário e os controles de sessão. Veja [Game Mode: sessões e saves](sessions-and-saves.md). |
| **Volume** (alto-falante) | Volume de **Master**, **Music**, **Sound Effects**, **TTS** e **Ambient**. |
| **Game Assets** (pasta) | As mídias de cena e o Asset Browser. Veja [Recursos do jogo](game-assets.md). |
| **Connected chat** | Aparece quando o jogo está ligado a uma Conversation. Veja [Chats conectados](../chats/connected-chats.md#switching-between-connected-chats). |

Escolha uma ferramenta para abri-la em uma janela móvel no computador ou em um painel de largura total no celular. No computador, arraste o botão de uma ferramenta para movê-lo. No celular, mova o menu de três pontos ou destrave-o para reordenar as ferramentas lá dentro. Veja [Janelas de controles e seus botões](../chats/chat-settings.md#control-windows-and-their-buttons).

Você também pode manter um controle dentro de **Configurações do chat**. Abra a janela do controle e escolha **Devolver para Configurações do chat**. Ele passa a aparecer ali como uma seção expansível, e o botão de destacar dele o transforma de novo em uma janela. Cada jogo salva a sua escolha. **Redefinir visualização** restaura a disposição inicial.

**Character Profiles** (perfis dos personagens) fica fora de Chat tools no computador e no celular. Arraste o botão de retrato dele para onde quiser e depois abra-o para escolher um integrante da equipe e ver ou editar a ficha dele. No celular, **Map** (mapa) também tem o próprio botão móvel. Os dois seguem o estilo de widget do seu chat, salvam as posições para este jogo e podem ser travados pela janela aberta.

## Escolher um modelo

A geração do mundo é a parte mais difícil do Game Mode. Ela pede ao modelo um documento JSON longo e rígido (um formato de texto que precisa estar exato, senão o jogo não consegue ler) sem nenhum campo faltando. Um modelo que conversa bem ainda pode falhar nessa etapa.

- Para a geração do mundo, use um modelo de ponta, atual e capaz, em uma conta paga. Em 2026, os jogadores relatam bons resultados com os modelos de topo dos principais provedores, como Anthropic Claude, OpenAI GPT e Google Gemini. Os nomes dos modelos mudam com frequência, então trate esses nomes como exemplos, não como uma lista fixa.
- Os modelos mais baratos que recomendamos, ambos testados em jogo até 31 de outubro de 2026, são DeepSeek V4 Flash e Claude Haiku 5.5.
- Nos turnos seguintes, às vezes dá para usar um modelo mais barato, porque os turnos pedem narração, e não JSON rígido. Se o GM esquecer NPCs ou contradisser detalhes anteriores, volte para um modelo mais forte.
- Evite modelos gratuitos ou de roteamento automático para a geração do mundo. Eles podem cair em um modelo pequeno, incapaz de produzir um JSON válido. Modelos pequenos de pesos abertos também costumam falhar.

Para a referência completa dos parâmetros, veja [Parâmetros de geração](../prompts/generation-parameters.md).

## Quanto custa um turno

Game Mode faz três tipos de solicitação de IA:

1. **Geração do mundo.** Uma vez, quando você clica em **Iniciar**. Uma única solicitação grande que devolve a visão geral do mundo, o mapa inicial, os NPCs, as fichas da equipe e os widgets.
2. **Turnos de jogo.** Cada mensagem monta um prompt novo com o estado atual. O GM narra e atualiza o mundo. O motor, e não o modelo, calcula a matemática das rodadas de combate, então os resultados saem justos.
3. **Resumos de sessão.** Quando você encerra uma sessão, o GM escreve uma recapitulação e notas de continuidade. Quando você começa a seguinte, ele escreve uma mensagem curta de ligação. As sessões mais antigas são compactadas em resumos, para que campanhas longas caibam no modelo.

## Planejamento opcional de ferramentas e buscas de lore

Abra **Configurações do chat → Chamada de funções** durante o jogo.

- **Let the GM search lore** (permitir que o GM busque lore) deixa o GM consultar fatos dos lorebooks pelo significado. Primeiro ative a vetorização dos lorebooks e vetorize as entradas deles. As buscas respeitam os livros e as pastas ativados e os botões liga/desliga de entradas específicos do chat. Elas usam a sua conexão de embeddings e podem acrescentar uma solicitação ao modelo. Os chats de Game precisam dessa opção para consultar lorebooks, mesmo com **Permitir que o modelo use ferramentas** ativado. Enquanto ela estiver desativada, `search_lorebook` fica indisponível no seletor de ferramentas.
- **Game tool provider** (provedor de ferramentas do jogo) usa **Same as narrator** (o mesmo do narrador) por padrão, o que mantém o ciclo normal de ferramentas (até quatro rodadas de ferramentas por turno). Escolher outra conexão faz uma solicitação de planejamento separada antes da narração. Esse modelo escolhe as ferramentas, e o narrador recebe os resultados delas como texto. Isso custa uma solicitação a mais por turno nessa conexão. Um modelo mais barato pode reduzir o custo, mas pode escolher ferramentas diferentes. Uma única etapa de planejamento não consegue encadear uma segunda consulta.
- **Finish rolled turns in one request** (terminar turnos com dados em uma solicitação) vem ativada por padrão e economiza uma solicitação nos turnos que rolam dados. Veja [Game Mode: dados e testes de perícia](dice-and-skill-checks.md#finishing-a-rolled-turn-in-one-request).

As conexões de assinatura Claude e Grok não têm suporte a chamadas nativas de ferramentas. Os controles explicam isso e ficam desativados, a menos que um **Game tool provider** compatível esteja selecionado. Comandos de texto e tags de dados continuam funcionando. Se uma conexão separada estiver ausente ou a solicitação dela falhar, o turno informa a falha em vez de narrar sem o trabalho das ferramentas.

Se os modelos locais compartilham pouca memória de GPU, abra **Configurações do chat → Agentes** e ative **Run Game tasks one at a time** (executar as tarefas do Game uma por vez). Narração, agentes e mídia de cena passam a esperar uns pelos outros dentro desse chat de Game. A opção vem desativada por padrão e não reserva a GPU contra outros chats ou aplicativos.

## Ativar os agentes

Os agentes são ajudantes de IA opcionais que rodam junto com o GM. Eles fazem solicitações extras, então aumentam o custo. Para usá-los, abra **Configurações do chat → Agentes** durante o jogo e ative **Ativar agentes**. Dois são úteis no Game Mode:

- **Game Session Keeper** ajuda a manter a continuidade entre as sessões.
- **Music DJ** escolhe a música de fundo.

**Revisar as saídas dos agentes** deixa você conferir o que um agente produziu. Veja [Agentes: ajudantes de IA para os seus chats](../agents/agents-overview.md).

## Solução de problemas

### A geração do mundo falha com erro de JSON ou 422

O mais provável é que o modelo não tenha conseguido produzir o JSON inteiro. Tente o seguinte, nesta ordem.

1. Confira qual modelo o GM usa. Se for um modelo gratuito ou de roteamento automático, troque por um modelo pago e capaz.
2. Tente de novo. Algumas falhas acontecem uma vez só.
3. Encurte um campo de cenário ou de preferências muito longo. Entradas longas deixam menos espaço para o JSON.

Se a chamada quase deu certo, Marinara oferece a janela **Repair JSON**. Para a configuração do mundo e o encerramento de uma sessão, primeiro oferece **Tentar de novo**; **Corrigir a resposta manualmente** abre a saída bruta do modelo em um editor com números de linha. Uma linha de status diz se o JSON é válido ou mostra o erro de leitura. Para a configuração do mundo, também lista os campos de que o jogo ainda precisa (como `storyArc` ou `worldOverview`) antes de você aplicar. Clique em **Format** para organizar um JSON que pode ser lido e depois em **Apply Repaired JSON** para usar a sua correção sem pagar por uma nova tentativa. **Repair JSON** também aparece nos resumos de sessão e em outras chamadas estruturadas. Para mais soluções, veja [Solução de problemas do Marinara Engine](../TROUBLESHOOTING.md).

### O GM narra de forma alegre mesmo com o tom sombrio que você escolheu

Confira se o **Estilo da história** do jogo está em **Padrão**: **Suave** mantém os contratempos leves de propósito (veja [O estilo de história Suave](#the-gentle-story-style)). Alguns modelos continuam animados. Acrescente uma instrução clara no campo **Preferências** da configuração, como "mantenha a narração sombria, não suavize os fracassos". Ou troque por um modelo cuja voz padrão combine com o tom.

### O modelo recusa um turno

Um aviso diz **O modelo recusou esta solicitação** quando o modelo se recusou a escrever o turno. Alguns modelos recusam por causa de certas formulações nas diretrizes de classificação de um jogo, em um preset ou em um card de personagem. Tente nesta ordem:

1. Tente o turno de novo. Algumas recusas acontecem uma vez só.
2. Se você editou as diretrizes de classificação, abra **Configurações do chat → Preset de prompt** e restaure **Diretrizes de classificação** para o texto integrado.
3. Experimente outro modelo para este jogo.

## Onde fica cada assunto

- [Game Mode: combate](combat.md): os encontros, o menu de ações, a matemática do dano e os Quick-Time Events.
- [Game Mode: classes MRPG](mrpg-classes.md): a escolha de classes, os status, os níveis e as promoções, a ficha de classe, as partidas compartilhadas e a migração de uma partida Legacy.
- [Game Mode: equipe e NPCs](party-and-npcs.md): os Character Profiles, as fichas e o Adventure Journal.
- [Game Mode: sessões e saves](sessions-and-saves.md): encerrar e começar sessões, o histórico e os checkpoints.
- [Game Mode: mapa, tempo e clima](map-time-weather.md): as visualizações do mapa, o relógio, o clima e o moral.
- [Game Mode: dados e testes de perícia](dice-and-skill-checks.md): o menu de dados e as regras dos testes de perícia.
- [Game Mode: widgets do HUD](hud-widgets.md): os widgets de status na tela.
- [Recursos do jogo](game-assets.md): a biblioteca de músicas, sons, sprites e planos de fundo.
- [Guia do agente Storyboard](storyboard.md): os Storyboards para Game Mode e Roleplay.
- [Roleplay Mode: primeiros passos](../roleplay/getting-started.md): as Author's Notes funcionam aqui do mesmo jeito.
