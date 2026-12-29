# Primeiros passos com Marinara Engine

Marinara Engine é um aplicativo para conversar e fazer roleplay com personagens de IA. Ele roda no seu próprio computador. Este guia mostra a tela inicial e os passos até o seu primeiro chat.

## Comece o seu primeiro chat

Antes de começar: você precisa de um serviço de IA para escrever as respostas. A maioria dos serviços fornece uma chave de API (um código secreto, como uma senha) para colar no Marinara.

> **É gratuito?** Marinara é gratuito. O serviço de IA geralmente não: a maioria cobra pelo uso. Para começar de graça, escolha **AI Horde** (sem cadastro, mas as respostas podem esperar em uma fila) ou um modelo gratuito no **OpenRouter** (conta gratuita, com limite diário de requisições). Veja [Conectar a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Instale Marinara Engine e abra o aplicativo no navegador. Escolha a sua plataforma em [Instalação do Marinara Engine](../INSTALLATION.md).
2. Adicione uma conexão: uma chave de API para um serviço de IA. Veja [Conectar a um provedor de IA](../connections/connecting-to-a-provider.md).
3. Escolha os modelos que a conexão deve usar. O mesmo guia mostra como.
4. Crie ou importe um personagem. Abra **Library → Characters** (Biblioteca → Personagens; clique em **Library** no canto superior direito) e clique em **New character** (novo personagem), ou clique em **Import** para trazer um card de um arquivo. Veja [Criando e editando personagens](../characters/creating-and-editing-characters.md).
5. Clique em **Conversation**, **Roleplay** ou **Game** na tela inicial. Ou abra seus chats: clique em **Biblioteca** no canto superior direito, escolha **Chats** no topo da barra lateral, selecione a aba **Conversation**, **Roleplay** ou **Game** e clique em **Novo**.
6. A página de configuração abre na nova aba. Escolha um personagem e clique em **Iniciar**. No Roleplay, você também pode escolher uma **Classificação de conteúdo**; é opcional.

O que você vê: o chat novo se abre, e você pode escrever a sua primeira mensagem.

Se você ainda não tiver nenhuma conexão, Marinara abre primeiro a janela de adicionar conexão.

Marinara não inclui uma IA on-line. A maioria das pessoas se conecta a um serviço on-line. Você também pode baixar o **Sidecar**, o modelo embutido que roda no computador em que Marinara está rodando, sem chave de API. Serve para pequenas tarefas auxiliares, como trackers, não para os seus chats. Veja [Como configurar o Sidecar](../connections/local-model.md).

Na primeira vez que você abre Marinara, o aplicativo pergunta a sua idade e o seu idioma. Depois começa um tour guiado curto. Veja [O tutorial da primeira vez](tutorial.md). O último cartão oferece a [introdução ao roleplay com IA](tutorial.md#play-the-introduction-to-ai-roleplay), que ajuda você a criar o primeiro personagem e o primeiro chat. Você também pode começá-la depois em **Conhecer o Engine**, no início. Travou em algum passo? Pergunte à Professor Mari, a assistente integrada: [Professor Mari, a assistente dentro do aplicativo](professor-mari.md).

<a id="confirm-your-age-and-accept-the-terms"></a>

### Confirme a sua idade e aceite os termos

Marinara Engine é só para adultos. Antes de qualquer outra coisa, ele pergunta se você tem 18 anos ou mais e mostra os termos de uso. Uma instalação anterior a esta tela pergunta depois de ser atualizada.

1. Abaixo de **Are you 18 or older?** (você tem 18 anos ou mais?), clique em **Yes** (sim). Marinara pergunta isso uma vez e nunca mais nessa instalação.
2. Leia os pontos principais. Os links abrem os termos de uso completos (**Terms of use**) e a política de privacidade (**Privacy policy**).
3. Clique em **Accept** (aceitar). Se os termos mudarem depois, Marinara pode mostrá-los mais uma vez.

O servidor guarda as duas respostas, então os seus outros navegadores não perguntam de novo em nenhum dispositivo. O aplicativo de cada celular pergunta uma vez por conta própria. Em um servidor usado por várias pessoas, uma resposta vale para todas.

**No** (não) fecha o aplicativo para computador e o aplicativo Android. Um navegador e um iPhone mostram no lugar **Marinara Engine is for adults only** (Marinara Engine é só para adultos), e você mesmo fecha a página ou o aplicativo. Se você clicou em **No** por engano, feche a aba do navegador ou o aplicativo e abra Marinara de novo.

<a id="choose-your-language"></a>

### Escolha o seu idioma

Depois, uma instalação nova mostra os idiomas, cada um com o próprio nome. Se o idioma do seu dispositivo estiver na lista, ele já vem selecionado.

1. Escolha um idioma.
2. Clique em **Continue** (continuar). Todos os idiomas, menos o inglês, são baixados uma vez, então este passo precisa de conexão com a internet.

Se o download falhar, clique em **Try again** (tentar de novo) ou em **Continue in English** (continuar em inglês). Você pode mudar o idioma depois em **Configurações → Geral → Idioma**.

<a id="finding-your-way-around"></a>

## Como se orientar

Marinara tem dois lugares fixos, que ficam na mesma posição seja qual for o tema que você use:

- **A barra superior.** À esquerda, o logo do Marinara, que leva você ao Início (ele acende quando você aponta para ele), e uma aba para cada chat, personagem ou página que você abre. À direita, o botão **+** (Busca, ou <kbd>Ctrl</kbd>+<kbd>K</kbd>, <kbd>⌘</kbd>+<kbd>K</kbd> no Mac) encontra ou abre qualquer coisa: um chat, um personagem, um script de regex, um fundo, uma configuração, um guia ou uma pergunta para Professor Mari (veja [Busca](search.md)). Depois dele, o botão de panqueca 🥞 (**AIO**, abreviação de All-in-one) mostra o prompt que um chat envia (veja [AIO](../prompts/prompt-viewer.md)). Em seguida ficam **Documentação** para estes guias, **Configurações do chat** enquanto um chat está aberto e **Biblioteca**, que abre a barra lateral na visualização Biblioteca. Enquanto a barra lateral está visível, o botão fica aceso (também em Chats) e a esconde quando você o pressiona de novo. Para encaixar a barra lateral à esquerda, veja **Lado da Biblioteca** em [Configurações de aparência](../appearance/appearance-settings.md); **Biblioteca** então passa para a esquerda da barra superior, ao lado do logo.
- **A barra lateral** à direita, com um seletor **Chats | Biblioteca** no topo. **Chats** lista seus chats nas abas **Conversation**, **Roleplay** e **Game** (veja [Como gerenciar a lista de chats](../chats/managing-chats.md)). **Biblioteca** lista **Personagens**, **Personas**, **Lorebooks**, **Presets**, **Configurações de chat**, **Scripts de regex**, **Conexões**, **Agentes**, **Ferramentas personalizadas** e **Recursos**, seguidos de **Configurações** e **Extensões**. Escolha um item para abrir a página no meio.

Enquanto o Engine trabalha em algo que você não está vendo, um selo **Trabalhando** aparece na barra superior, à esquerda de **+** (no celular, um botão redondo com um número). Clique para ver o que está em execução e com qual modelo:

- imagens e vídeos sendo criados, inclusive um conjunto inteiro de sprites (uma linha com quantos estão em execução e quantos esperam a vez)
- complementos como Noodle escrevendo com um modelo, por exemplo uma atualização programada da linha do tempo
- o modelo embutido ocupado com trabalho além da sua resposta, com **Your reply is waiting for it** (sua resposta está esperando por ele) quando uma resposta espera esse trabalho terminar
- um personagem escrevendo para você por conta própria e dias anteriores de um chat sendo resumidos
- leitura de imagens para busca, arquivos preparados para busca por página, vetorização de lorebooks e atualizações de memória depois de uma resposta
- downloads de modelos, backups automáticos, instalações de complementos e atualizações do Marinara Engine

Imagens e vídeos têm **Parar**, e a leitura de imagens tem **Pausar**. Linhas sobre um chat têm **Abrir**. Trabalhos que terminam em até dois segundos nunca aparecem. O selo desaparece quando nada está em execução.

No computador, você também pode mostrar duas páginas lado a lado. Veja [Visualização dividida](tabs-and-drafts.md#split-view-two-pages-at-once).

No celular ou tablet, o logo no canto superior esquerdo leva você ao Início, e **Biblioteca** (o botão de pilha) fica no canto superior direito. Biblioteca desliza a barra lateral sobre a página na visualização Biblioteca e a fecha quando você toca de novo, também a partir de **Chats** (com **Lado da Biblioteca** definido como **Esquerda**, o botão fica ao lado do logo e a barra lateral desliza da esquerda para dentro da tela), com o mesmo seletor **Chats | Biblioteca** no topo; a visualização Biblioteca tem **Configurações**, **Documentação** e **Todas as abas** na parte inferior. Toque no título da barra superior para buscar e no botão com um número para ver as abas abertas. Veja [Abas, exibição dividida e alterações não salvas](tabs-and-drafts.md) e [Gestos de toque](../chats/messages.md#touch-gestures).

## A tela inicial em resumo

A tela inicial aparece quando nenhum chat está aberto. No topo ficam uma saudação, o número da versão e **Conversation**, **Roleplay** e **Game**, cada um iniciando um novo chat naquele modo. Sem um modelo configurado, **Nova conexão** abre a janela **Nova conexão**. **Professor** abre a Professor Mari em uma aba própria, um aplicativo instalado (como Story Writer) também acrescenta um botão aqui, e **Widgets** escolhe quais cartões aparecem abaixo.

**Painel Continuar (telas muito largas).** Em uma tela de cerca de 2560 pixels ou mais (medidos na própria página, então cada lado de uma exibição dividida conta separadamente), os widgets mantêm a largura habitual da tela inicial, cada um com a altura do próprio conteúdo, e um painel **Continuar** fica logo ao lado, com os dois centralizados juntos na página. O painel contém os últimos turnos do seu último chat de Conversation ou Roleplay, uma caixa de resposta que envia para esse chat (clique em **Enviar** ou pressione <kbd>Ctrl</kbd>+<kbd>Enter</kbd>), **Abrir chat**, **Abrir ao lado** (abre o chat no outro lado de uma [exibição dividida](tabs-and-drafts.md#split-view-two-pages-at-once)) e **Também esperando por você**, seus outros chats recentes. **Ocultar painel** o esconde; **Mostrar painel**, ao lado de **Widgets**, o traz de volta. Abaixo dessa largura, a tela inicial não muda.

No layout clássico (com **Settings → Appearance → Theme → New layout** (Configurações → Aparência → Tema → Novo layout) desativado), a tela inicial lembra um navegador da web, com abas, uma barra de busca e favoritos para **Discord**, **Support**, **Credits**, **Documentation**, **Tutorial**, **FAQ**, **Achievements** e **Widgets**.

<a id="choose-a-chat-mode"></a>

## Escolha um modo de chat

Você escolhe um modo ao começar um chat.

- **Conversation**: um chat simples com a IA, com visual de aplicativo de mensagens. Veja [Conversation Mode: primeiros passos](../conversation/getting-started.md).
- **Roleplay**: uma história com um ou mais personagens. O aplicativo acompanha a cena, como o lugar e a hora. Veja [Roleplay Mode: primeiros passos](../roleplay/getting-started.md).
- **Game**: um jogo para um jogador. A IA faz o papel do Game Master, que narra a história. Você tem um grupo de companheiros (a equipe), rolagens de dados, mapas e missões. Veja [Game Mode: primeiros passos](../game/getting-started.md).

<a id="home-widgets"></a>

## Widgets da tela inicial

Widgets são pequenos cartões que você pode mostrar, esconder e mover.

1. Clique em **Widgets** na tela inicial. **Configurações → Geral → Início** abre. Os widgets aparecem nas categorias **Integrados**, **Agentes** e **Pessoais**.
2. Ligue ou desligue o botão de um widget para mostrá-lo ou escondê-lo. Um widget que você volta a mostrar vai para o primeiro espaço livre na tela inicial.
3. Para mover um widget, arraste a alça no canto superior direito dele na tela inicial. No computador, a alça aparece quando você aponta para o widget.

O layout é salvo neste navegador. Widgets pessoais também têm botões para editar ou excluir. No layout clássico, **Moldura do navegador**, na parte inferior da janela de Widgets, tem um botão liga/desliga: **Mostrar a barra de endereço** mostra ou esconde a barra de busca da tela inicial no computador.

A Professor Mari pode criar um widget pessoal para você, se você pedir. Os agentes instalados também podem acrescentar widgets.

## Referência: widgets integrados

Cada widget tem um nome: o título do cartão na tela inicial, que também é o nome do botão liga/desliga em **Configurações → Geral → Início**. A linha pequena acima do título de um cartão só dá o tom.

| Widget | O que faz | Visível no início |
| --- | --- | --- |
| **Professor Mari** | **Falar com a Professor Mari** abre o chat dela. | Sim |
| **Chats recentes** | Seus chats mais recentes. Clique em um para reabri-lo. Vazio: **Os seus chats vão aparecer aqui**. | Sim |
| **Coisas para experimentar** | As próximas três pequenas tarefas para experimentar, um recurso por tarefa. Depois que você experimenta todas ou desliga as dicas, mostra **Documentação**, **Repetir o tour de boas-vindas** e **Ler o FAQ**. Veja [Coisas para experimentar](#things-to-try). | Sim |
| **Novidades** | A versão que você está usando, **Ver as novidades** e **Ler as notas de versão**. | Sim |
| **Comunidade** | Links para **Discord**, **Apoiar** e **Créditos**. | Sim |
| **Biblioteca de personagens** | Uma nova seleção dos seus personagens a cada dia. | Não |
| **Agents to try** (agentes para experimentar) | Agentes que você não instalou. **Explorar agentes** abre o catálogo. | Não |
| **Personagem do dia** | Um personagem da biblioteca, com **Começar um chat** e **Ver o personagem**. | Não |
| **Relógio e calendário** | A data e a hora de hoje. | Não |
| **Conquistas** | Suas conquistas mais recentes e as mais próximas de completar. Precisa da configuração Conquistas ativada. | Não |

<a id="things-to-try"></a>

## Coisas para experimentar

O widget **Things to try** sugere os próximos três recursos para experimentar. Cada tarefa parte da anterior: uma imagem da galeria vira um adesivo, e o adesivo é enviado em um chat.

Ele começa pela trilha **Essencial: comece aqui**, as primeiras coisas de que um novo usuário precisa: adicionar um modelo de IA com **Nova conexão**, encontrar um personagem (navegar on-line ou importar um arquivo de card), criar uma persona, iniciar um chat de Conversation e um de Roleplay, dar swipe para outra resposta, editar uma mensagem e encontrar coisas com a busca. Se você está vindo do SillyTavern ou Character.AI, **Veio do SillyTavern ou Character.AI? Traga seus dados** aparece desde o começo; é opcional, então pule se não for o seu caso. Depois que você cria um personagem próprio, **Encontre um personagem** deixa de ser sugerido e, quando você já está conversando, a importação do SillyTavern também; ambos continuam em **Ver tudo**. Iniciar um Game abre a trilha **Game Mode**, e adicionar widgets à tela inicial e salvar um layout de Configurações do chat ficam em **Seu espaço de trabalho**.

- Clique em uma tarefa para abrir o lugar correspondente no aplicativo. Uma tarefa de busca abre a busca, uma de iniciar abre a configuração daquele chat, e a tarefa de widgets destaca o botão **Widgets** com um contorno. Se a tarefa não tiver um lugar, o guia dela abre na seção que a explica; no celular ou tablet, dar swipe e editar abrem os gestos de toque.
- Clique na marca de seleção para concluí-la ou no X para pulá-la. Uma tarefa pulada nunca aparece de novo.
- A maioria das tarefas é marcada automaticamente quando Marinara vê que você as concluiu, como um chat naquele modo, um swipe, uma edição ou um rótulo de sticker. Marque as outras por conta própria.
- **Ver tudo**, no rodapé do cartão, lista todas as tarefas por trilha, com **Mostre-me**. Até a trilha Essencial estar concluída, o botão conta só as tarefas dela, por exemplo, **Ver tudo (3/10 para começar)**. As tarefas de uma trilha aparecem depois que as tarefas das quais dependem são concluídas. As trilhas em **Somente neste layout** cobrem recursos do novo layout. Uma tarefa exclusiva de celular, como dar swipe na barra superior, só aparece no celular ou tablet. Coisas para experimentar cobre os recursos principais; a Documentação cobre o restante.
- Concluir uma trilha libera a conquista **Explorador** correspondente. As tarefas opcionais não são necessárias para isso.

O widget segue **Feature tips** (Dicas de recursos) em **Configurações > Geral > Confirmações e ajuda**. Com as dicas desativadas, ele mostra os links dos guias. O progresso fica salvo neste navegador.

### Noções básicas de IA e Aprofundamentos

**Ver todos** tem mais duas abas:

- **Noções básicas de IA**: um tour curto para quem está começando com IA. Ele explica o que é um modelo, os tipos que Marinara usa, tokens e contexto, personagens, personas e lorebooks e ajuda você a configurar um modelo, se quiser (você pode pular essa etapa). Ele termina com a Professor Mari. É oferecido no último cartão do tutorial de boas-vindas. Se você pular o tutorial, uma pequena janela pergunta uma vez mais tarde, depois que você configurar o primeiro modelo Principal. Veja [Noções básicas de IA](ai-basics.md).
- **Aprofundamentos**: configurações em que a escolha não é óbvia e recursos que pouca gente encontra, como CSS nas **Notas do criador** de um card. Os grupos que você mais usa aparecem primeiro. Só **Entendi** no cartão de um aprofundamento o marca como concluído; a linha não tem uma marca própria.

Cada item abre o guia no trecho relevante, em destaque, com um cartão abaixo que o explica em palavras simples. Clique em **Entendi** para marcar o item como concluído; em Noções básicas de IA, isso abre a próxima parada. Depois que você termina a trilha Essencial, a última linha do widget sugere um aprofundamento. Concluir Noções básicas de IA ou um grupo de aprofundamentos desbloqueia uma conquista da categoria **Explorador**, e concluir todos os aprofundamentos desbloqueia mais uma. A janela que oferece o tour também segue a configuração **Dicas de recursos**.

## Onde buscar ajuda

- Pergunte à Professor Mari na tela inicial.
- Abra **See all** no widget **Things to try** e depois **Read FAQ** para respostas rápidas.
- Clique em **Docs** na barra superior para ler os guias dentro do aplicativo.
- Clique em **Discord** no widget **Community** para falar com a comunidade, ou em **Support** para apoiar o projeto.

Se algo estiver quebrado, veja [Solução de problemas do Marinara Engine](../TROUBLESHOOTING.md).

## Guias relacionados

- [Instalação do Marinara Engine](../INSTALLATION.md)
- [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md)
- [Criando e editando personagens](../characters/creating-and-editing-characters.md)
- [O tutorial da primeira vez](tutorial.md)
- [Abas, visualização dividida e alterações não salvas](tabs-and-drafts.md)
- [Professor Mari, a assistente dentro do aplicativo](professor-mari.md)
