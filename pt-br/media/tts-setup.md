# Configuração de Text to Speech (TTS)

O Text to Speech (TTS), a conversão de texto em voz, lê em voz alta as mensagens do chat e a narração do jogo. Este guia mostra como ativá-lo, escolher um serviço de voz e as vozes, configurar a leitura automática e usar os controles de cada mensagem.

## Início rápido

1. Abra **Biblioteca → Conexões** e clique em **Nova conexão**.
2. Clique na aba **Voz**, escolha um serviço e cole a chave em **Chave de API**. Clique em **Conectar**.
3. Em **Found in … — use it for:**, marque **Voz** e clique em **Concluído**. Escolher um modelo de voz ativa a conversão de texto em voz.
4. Clique em **Tarefas ›** abaixo de **Modelo principal**. Clique no ícone de controles deslizantes no fim da linha **Voz** para abrir **Configurações de voz** e depois em **Ouvir** para ouvir uma amostra. Em um chat, clique em **Falar** abaixo de uma mensagem. No celular ou tablet, mantenha a mensagem pressionada e toque em **Falar**.

## Ative o Text to Speech

Escolher um modelo para a tarefa **Voz** ativa a conversão de texto em voz. Isso não faz nada falar sozinho. O botão **Falar** aparece em cada mensagem, junto das opções de **Leitura automática**. Você continua escolhendo o que é lido e quando.

1. Abra **Biblioteca → Conexões** e clique em **Tarefas ›** abaixo de **Modelo principal**. Na página **Tarefas**, clique em **Voz**. A janela **Modelo para Voz** se abre.
2. Escolha um modelo de voz de uma das suas conexões ou um mecanismo de voz neste dispositivo, como **PocketTTS local**. A tarefa **Voz** mostra a sua escolha.
3. Ainda não tem uma conexão de voz? Clique em **Nova conexão** na parte inferior da janela ou em **Nova conexão** na página Conexões e abra a aba **Voz**.
4. Para desativar a conversão de texto em voz, clique em **Voz** de novo e escolha **Turn voice off**. Enquanto estiver desativada, nada é lido em voz alta.

Para abrir **Configurações de voz**, clique no ícone de controles deslizantes no fim da linha **Voz** na página **Tarefas**. Para um motor de voz neste dispositivo, como **PocketTTS local**, você também pode abrir **Biblioteca → Conexões**, clicar nele em **Neste dispositivo** e depois em **Abrir as configurações**.

Um serviço de voz é o serviço que produz o áudio. Marinara tem suporte a estes:

- **OpenAI-compatible**: a OpenAI, ou qualquer servidor que copie o formato de TTS da OpenAI. Esta é a opção padrão.
- **ElevenLabs**: o serviço de voz da ElevenLabs.
- **PocketTTS**: um servidor de voz gratuito que roda no seu próprio computador.
- **xAI Voice**: o serviço de voz da xAI.

Marinara guarda um perfil salvo separado para cada serviço de voz: a chave, o endereço, o modelo, as vozes e os parâmetros. Ao trocar de serviço, a configuração anterior daquele serviço volta. Um serviço que você ainda não configurou começa com os valores padrão.

As requisições passam pelo próprio servidor do Marinara. A sua chave de API é guardada criptografada no servidor. Depois que você a salva, o campo mostra pontinhos mascarados, e a chave real nunca volta para o seu navegador.

### Usar um modelo de voz de uma conexão

Se você já adicionou uma conexão **Audio** (veja [Provedores de IA compatíveis](../connections/providers-reference.md#audio)), não precisa digitar os dados dela de novo. Os modelos de voz dela aparecem no seletor **Voz**.

1. Clique em **Voz** na página **Tarefas** e escolha o modelo.
2. Clique no ícone de controles deslizantes no fim da linha **Voz** para abrir **Configurações de voz**. Escolha as vozes e as outras configurações.

Marinara passa a usar o endereço, a chave, o modelo e o **Request timeout (seconds)** (tempo limite da requisição, em segundos) dessa conexão, então as configurações de voz não mostram esses campos. A chave fica na conexão e nunca é copiada para as configurações de voz nem enviada ao seu navegador. As mudanças na conexão, como uma chave nova, valem na hora.

As vozes, a velocidade e as outras configurações de fala são salvas por conexão. Duas conexões do mesmo tipo nunca as compartilham. As suas configurações dos quatro serviços de voz normais continuam como estavam.

Se a conexão escolhida for excluída ou não puder ser usada, a linha mostra **A conexão de voz está ausente** e nada é falado até você escolher outro modelo de voz. Marinara nunca troca sozinho.

## Defina o endereço, a chave e o modelo

A janela **Nova conexão** pede apenas a chave ou o endereço. Para mudá-los depois, clique em **⋯** na conexão em **Conexões** e depois em **Editar conexão**. Pule esta parte se você escolheu uma conexão Audio. A conexão fornece esses dados.

1. Confira **Endereço**. Cada serviço preenche um valor padrão (tabela abaixo). Só mude esse valor para um proxy ou um servidor que você executa. Para **OpenAI-compatible**, o endereço pode ser o endereço `/v1` do servidor ou a URL completa de fala terminada em `/audio/speech`.
2. Cole a sua chave em **API key**. Para manter uma chave existente, deixe os pontinhos mascarados. Para removê-la, limpe o campo.
3. Escolha o modelo ou digite outro ID de modelo que o seu serviço aceite.

| Serviço de voz | Endereço padrão | Modelo padrão | Voz padrão |
| --- | --- | --- | --- |
| OpenAI-compatible | `https://api.openai.com/v1` | `tts-1` | `alloy` |
| ElevenLabs | `https://api.elevenlabs.io` | `eleven_multilingual_v2` | nenhuma, você precisa escolher uma |
| PocketTTS | `http://localhost:8000` | `pocket-tts` | `alba` |
| xAI Voice | `https://api.x.ai/v1` | `grok-tts` | `eve` |

No **ElevenLabs**, a lista de modelos carrega os modelos de fala que a sua conta pode usar. Escolha um modelo de fala comum. Os IDs de modelo que contêm `ttv` são modelos de desenho de voz, que não conseguem ler texto. Se você escolher um deles, a reprodução falha com um erro pedindo que você use um modelo de fala.

### PocketTTS

O PocketTTS não vem embutido no Marinara. Instale [o servidor oficial do PocketTTS](https://github.com/kyutai-labs/pocket-tts) separadamente e inicie-o com `uvx pocket-tts serve`. Marinara não baixa nem gerencia esse programa. O servidor oficial usa `http://localhost:8000`. Mantenha esse valor em **Endereço**, a menos que você tenha mudado o host ou a porta. Marinara detecta a API multipart oficial `/tts`. As URLs personalizadas do [adaptador PocketTTS compatível com a OpenAI](https://github.com/teddybear082/pocket-tts-openai_streaming_server) continuam funcionando.

### Seu próprio servidor de voz

Use **Servidor de voz próprio** para um servidor de voz próprio que aceite o formato de fala da OpenAI, como Kokoro ou AllTalk. Marinara não o instala nem inicia.

1. Abra **Biblioteca → Conexões** e clique em **Nova conexão**.
2. Clique em **Voz** nas opções de tipo, depois em **Servidor de voz próprio**. Ele tem a tag **Auto-hospedado**.
3. Digite o endereço em **Endereço do servidor**. Pode ser o endereço `/v1` do servidor, como `http://localhost:8880/v1`, ou a URL completa de fala terminada em `/audio/speech`.
4. Se o servidor precisar de uma chave, cole-a em **Chave de API (opcional)**. Clique em **Conectar**.
5. Em **Encontrado em … – usar para:**, marque **Voz** e clique em **Concluir**.

Um endereço que termina em `/audio/speech` é usado para fala como você o digitou. Qualquer outro endereço recebe `/audio/speech` no caminho. Uma string de consulta, como `?api-version=2`, é mantida em todas as requisições. A lista de vozes e a lista de modelos vêm do mesmo servidor.

Se não funcionar: um erro que diz "TTS provider unreachable" significa que Marinara não conseguiu acessar o servidor. Verifique se o servidor está rodando e se **Endereço do servidor** tem o host e a porta corretos.

### Tempo limite da requisição

Marinara espera até 60 segundos por cada fala. Um servidor de voz no seu computador, especialmente em um notebook, pode precisar de mais tempo para uma fala longa. Aumente **Tempo limite da requisição (segundos)** em **Mais**, dentro de **Configurações de voz** (na página **Tarefas**, clique no ícone de controles deslizantes no fim da linha **Voz**). O intervalo vai de 10 a 3.600 segundos.

Uma conexão Audio tem o próprio **Request timeout (seconds)**, abaixo de **Default voice** (voz padrão), na janela **Editar modelo** do modelo dela e nas **Configurações de voz**. Os chats que falam por uma conexão Audio, inclusive uma escolhida para a tarefa **Voz**, usam esse limite. O limite das **Configurações de voz** vale para a fala feita por essas configurações, inclusive pelo **Ouvir**. Se uma fala demorar demais, o erro diz quantos segundos Marinara esperou e qual configuração aumentar.

## Escolha as vozes

Todos os falantes usam **Voz compartilhada** até que você dê a um personagem ou persona uma voz própria. A seção **Who speaks** das **Configurações de voz** contém as duas opções.

### Uma voz para todos

Escolha a voz em **Shared voice** (voz compartilhada). Para carregar a lista real de vozes do seu serviço, clique em **Refresh voices from provider** (atualizar as vozes do provedor), o ícone de seta circular. Antes de você conectar, aparece uma lista curta embutida para o campo não ficar vazio. Se o serviço retornar um erro, o erro aparece, em vez de a lista de reserva ser apresentada como uma atualização bem-sucedida.

O servidor oficial do PocketTTS não tem um endpoint para listar vozes, então Marinara mostra as vozes embutidas dele e mantém um campo de texto ao lado da lista para outro nome embutido ou uma URL de voz compatível. Os servidores adaptadores compatíveis podem retornar a própria lista e aceitar IDs ou caminhos personalizados.

No **ElevenLabs**, você precisa escolher uma voz. Marinara carrega a biblioteca inteira da conexão: as vozes pessoais, as do espaço de trabalho, as salvas e as padrão. O seletor tem uma caixa de busca e um contador das vozes carregadas. Ele começa em "Select an ElevenLabs voice", e a reprodução fica bloqueada até você escolher uma voz de verdade.

### Selecionada por personagem ou persona

1. Em **Character and persona voices** (vozes de personagens e personas), clique em **Add voice** (adicionar voz).
2. Escolha um personagem ou uma persona na lista da esquerda e uma voz na lista da direita.
3. Repita para cada um.

Você também pode definir a voz de um personagem na aba **Voice** do **Character Editor** (editor de personagem). Ela altera a mesma linha. Enquanto os personagens compartilham uma voz, a aba diz **Todos os personagens compartilham uma só voz no momento.** Clique em **Usar uma voz por personagem** para mudar e escolha uma voz. Clique em **Abrir as configurações de Conversão de texto em voz** para acessar as **Configurações de voz**. **Atualizar** em **Vozes de personagens e personas** recarrega a lista de vozes. Crie os seus personagens antes. Se você não tiver nenhum, o aplicativo avisa para adicionar um personagem ou uma persona antes de distribuir as vozes.

Um personagem sem voz própria usa a voz de um card com nome correspondente, como o original de uma cópia AU. Caso contrário, ele usa a voz compartilhada. Veja [Criando e editando personagens](../characters/creating-and-editing-characters.md).

Uma fala que começa com o nome de um personagem do chat ou da sua persona e dois-pontos, como `Lilya: I was hoping you'd stop by!`, é lida na voz desse personagem, e o nome e os dois-pontos não são lidos. O **Nome de exibição** de um personagem funciona da mesma forma.

### Voz do narrador

A narração é o texto que nenhum personagem em particular fala, como a descrição de uma cena ou as falas do mestre do jogo.

1. Em **Narrator voice** (voz do narrador), ative **Use separate narrator voice** (usar uma voz de narrador separada).
2. Deixe **Origem do narrador** em **Mesma das vozes dos personagens** ou escolha outro modelo de voz para a narração.
3. Escolha uma voz.

Ela é usada quando o falante de uma linha é Narrator, GM, Game Master ou System, em mensagens de Roleplay e Conversation, na narração que **Identificação de falantes em Roleplay** separa dos diálogos e na narração do Game Mode sem falante identificado. Com ElevenLabs, escolha uma voz de narrador aqui. Se deixar vazio, a narração só usa uma alternativa quando há uma voz global definida.

**Origem do narrador** lista os modelos de voz das suas conexões de Áudio e os serviços de voz que o seletor **Voz** marca como **Este dispositivo**, como **PocketTTS local** e, depois de baixar um modelo de voz embutido, **Voz (no dispositivo)**. A narração passa a usar essa origem e a voz escolhida abaixo dela, enquanto personagens e personas mantêm o modelo de voz principal. Por exemplo, o modelo embutido pode ler a narração de graça enquanto a ElevenLabs lê o diálogo. Se você deixar a voz vazia, a narração usa a voz padrão dessa origem. A ElevenLabs não tem uma própria, então, para ela, escolha uma voz aqui ou defina **Voz padrão** no modelo. Sem uma, a narração volta ao modelo das vozes dos personagens.

Se essa conexão for excluída ou essa origem deixar de estar disponível, por exemplo após a remoção do modelo embutido, a narração volta ao modelo das vozes dos personagens e à voz de narrador. **Configurações de voz** mostra isso abaixo de **Origem do narrador** até você escolher outra origem.

### Vozes aleatórias para NPCs (só no Game Mode)

Este recurso dá vozes livres aos personagens secundários do jogo que o Game Mode acompanha. Ele não tem efeito no Roleplay nem no Conversation.

1. Em **Random NPC voices** (vozes aleatórias para NPCs), ative **Use default voices for random NPCs** (usar vozes padrão para NPCs aleatórios).
2. Marque vozes em **Male NPC defaults** e **Female NPC defaults**.

Um NPC (personagem não jogável) acompanhado que não tenha voz própria recebe uma escolha estável do conjunto correspondente e fica com ela durante a sessão. Um NPC com voz atribuída fica com essa voz. Os NPCs de gênero indefinido escolhem dos dois conjuntos. Se o aplicativo não encontrar vozes marcadas como masculinas ou femininas, cada conjunto usa a lista completa.

Para escolher a voz de um NPC por conta própria, use a linha dele no Diário de aventuras. Veja [Vozes de NPCs](../game/party-and-npcs.md#npc-voices).

## Formato do áudio e velocidade

**Audio format** (formato do áudio) é **MP3** (o padrão) ou **WAV**. Use WAV em servidores locais que não conseguem gerar MP3. O controle fica oculto no ElevenLabs, que sempre usa MP3. Ele aparece no xAI Voice, mas não tem efeito, porque a xAI sempre devolve MP3.

A faixa do controle deslizante **Speed** (velocidade) depende do serviço de voz:

| Serviço de voz | Faixa |
| --- | --- |
| OpenAI-compatible | 0,25 a 4,0 vezes |
| PocketTTS | 0,25 a 4,0 nos adaptadores compatíveis. O servidor oficial controla a velocidade por conta própria. |
| ElevenLabs | 0,7 a 1,2 vezes |
| xAI Voice | 0,7 a 1,5 vezes |

Uma velocidade salva fora da faixa é ajustada para o valor permitido mais próximo. No ElevenLabs há mais dois controles: **Language** (forçar um idioma ou deixar em **Auto detect**) e **Stability** (de mais expressiva a mais constante).

## Auto-play

Cada botão liga/desliga de **Auto-play** lê um tipo de mensagem nova assim que ela termina de ser gerada. Eles precisam de um modelo na tarefa **Voz**. Todos começam desligados.

- **Roleplay messages**: as novas respostas do Roleplay.
- **Conversation messages**: as novas respostas do Conversation.
- **Game narration**: a narração e as linhas de combate novas do Game Mode.
- **Progressive playback**: começa a tocar na hora a primeira linha de uma resposta com várias linhas, em vez de esperar a resposta inteira.
- **Only read dialogues**: lê apenas as falas entre aspas ou marcadas como fala e pula a narração comum.

A leitura automática acontece uma vez só, na resposta mais recente, quando ela termina. Ela não lê de novo as mensagens antigas quando você reabre ou rola um chat.

Em Roleplay, a preparação da voz começa assim que a resposta principal é salva. Se um agente ativo reescrever a resposta, como o Prose Guardian, Marinara espera pelo texto final.

### Efeitos sonoros do Roleplay

Quando a reprodução automática ou **Falar** lê uma resposta de Roleplay, cada som de **Deixas sonoras** toca onde o personagem o escreveu, entre duas falas. Uma fala com um som no meio é lida em duas partes, com o som entre elas. A próxima fala não espera o som terminar.

- Se um som ainda estiver sendo criado, a leitura espera por ele por até 20 segundos. Se falhar, a leitura continua sem ele.
- Com **Ler só os diálogos** ativado, um som em uma narração que não é lida toca antes da próxima fala.
- As respostas antigas não salvaram a posição dos sons, então **Falar** as lê sem sons.

Quando nada lê a resposta, cada som toca assim que fica pronto.

### Filtros de texto e orientações de emoção

Esses filtros se aplicam à reprodução manual e à leitura automática, incluindo a narração do Game e a identificação de falantes em Roleplay. Os blocos de código, emojis e stickers são ignorados por padrão. Os outros dois começam desligados.

- **Skip text inside HTML and custom tags** (ignorar texto dentro de tags HTML e personalizadas): remove o texto contido nelas, como um bloco oculto `<simulation>...</simulation>`. As tags de falante usadas para escolher vozes ficam.
- **Skip fenced code blocks** (ignorar blocos de código delimitados).
- **Skip text inside square brackets** (ignorar texto entre colchetes).
- **Ignorar emojis e stickers**: deixa de fora emojis, códigos de emoji como `:wave:` e stickers. Uma mensagem só com emojis ou stickers não é lida.

Ative **Roleplay speaker extractor** (identificação de falantes em Roleplay) para ver **Enable emotion indicators** (ativar indicadores de emoção). Isso acrescenta orientações de voz sem mudar as palavras do diálogo. Com os indicadores de emoção ativados, o texto entre colchetes vai para o serviço de voz mesmo quando **Skip text inside square brackets** está ativado. Isso pode incluir notas. Para que as notas entre colchetes fiquem fora da fala, desative os indicadores de emoção e mantenha a opção de ignorar ativada. Orientações como `[Low, steady voice, restrained urgency]` ficam inteiras quando uma linha longa é dividida. As marcações conhecidas de falante e de cena continuam sendo removidas. O modelo de voz decide como usar cada orientação. Com um modelo na tarefa **Voz**, **Game narration** e os indicadores de emoção ativados, os diálogos de cena, da equipe e de combate do Game também podem incluir orientações.

## Falar uma mensagem

Com um modelo na tarefa **Voz**, um botão **Falar** (um ícone de alto-falante) aparece na barra de ferramentas embaixo de cada mensagem de personagem ou de narrador. No celular ou tablet, mantenha a mensagem pressionada e toque em **Falar** nas ações que aparecem.

- Clique em **Speak** para ler a mensagem. O botão mostra um estado de carregamento enquanto busca o áudio.
- Com **Identificação de falantes em Roleplay** ativado, **Falar** em uma resposta de Roleplay primeiro pergunta ao extrator quem diz cada fala, a menos que a reprodução automática já tenha feito isso. É uma requisição extra, e o estado de carregamento cobre essa espera.
- Clique de novo durante a reprodução para parar. A dica mostra **Stop speaking**.
- Uma mensagem sem texto legível, como uma que tenha só uma imagem, ou só emojis e stickers com **Ignorar emojis e stickers** ativado, mostra **No dialogue to speak** e fica desativada. Com **Identificação de falantes em Roleplay** ativado, **Falar** continua habilitado em uma resposta de Roleplay só com emojis ou stickers, mas não lê nada.

Enquanto uma mensagem é falada, aparecem os botões **Pause speaking**, **Resume speaking** e **Restart speaking**. O botão com ícone de alto-falante abre o controle deslizante **Line volume** (volume da fala), de 0 a 100% (50 por padrão). Ele é separado do mixer do Game Mode e do volume da chamada no Conversation.

Se não funcionou, veja [Solução de problemas](#troubleshooting).

## Clipes em cache

Marinara salva o áudio gerado no seu navegador para não gerar a mesma fala duas vezes. A seção **Clipes em cache** das **Configurações de voz** mostra a quantidade e o tamanho total em tempo real. Clique em **Export cached TTS clips** (exportar os clipes de TTS em cache), o ícone de download, para salvar cada clipe do cache como um arquivo de áudio separado. O cache descarta os clipes mais antigos por conta própria. Não existe um botão de limpeza no aplicativo. Limpe os dados do navegador para esvaziá-lo.

## O TTS em cada modo de chat

- O **Roleplay** usa o botão liga/desliga **Roleplay messages** e os controles **Speak**. Veja [Roleplay Mode: primeiros passos](../roleplay/getting-started.md).
- O **Conversation** usa o botão **Conversation messages** e os mesmos controles. As chamadas de áudio são explicadas em [Chamadas de áudio e vídeo no Conversation](../conversation/calls.md).
- O **Game Mode** usa o botão **Game narration**. O mixer dele tem um canal **TTS** ao lado de **Master**, **Music**, **Sound Effects** e **Ambient**. Esse canal define o volume do áudio falado do jogo e começa em 100%. Veja [Os controles do jogo](../game/getting-started.md#the-games-controls).

### Nome fonético (pronúncia nas chamadas)

Se a voz pronunciar errado o nome de um personagem ou de uma persona, adicione um **Phonetic name** (nome fonético) e digite como ele deve soar. No **Character Editor**, ele fica na aba **Voice**. No **Persona Editor** (editor de persona), ele fica junto dos campos de informação básica. Ele só é usado nas chamadas de áudio e vídeo do Conversation. O **Speak**, a leitura automática e a narração do Game Mode o ignoram.

## Solução de problemas

- **Nada fala**: verifique se a tarefa **Voz** na página **Tarefas** não está em **Desativada**. Depois verifique o botão liga/desliga **Leitura automática** correspondente ou use **Falar** em uma mensagem.
- **A linha Voz mostra A conta de voz está ausente**: a conexão do modelo de voz foi excluída ou não pode ser usada. Escolha outro modelo de voz. Veja [Usar um modelo de voz de uma conexão](#use-a-voice-model-from-a-connection).
- **Nenhuma voz na lista**: confira se a linha **Voz** tem um modelo e uma chave válida e depois clique em **Refresh voices from provider**. O servidor oficial do PocketTTS usa a lista embutida do Marinara. Para um adaptador compatível do PocketTTS, verifique se `<Base URL>/v1/voices` responde.
- **O ElevenLabs não fala**: escolha uma voz de verdade, e não o marcador "Select an ElevenLabs voice". Confira se o modelo de voz é um modelo de fala, e não um modelo de desenho de voz com `ttv` no ID.
- **Uma fala para com "No audio after 60 s"**: o servidor de voz precisa de mais tempo. Aumente **Request timeout (seconds)** onde a mensagem indicar. Veja [Tempo limite da requisição](#request-timeout).
- **Um servidor próprio em um endereço local está bloqueado**: ative `TTS_LOCAL_URLS_ENABLED` no `.env`. Isso permite que Marinara acesse um endereço local ou privado de servidores no estilo ElevenLabs. PocketTTS e servidores compatíveis com OpenAI, como um **Servidor de voz próprio**, não precisam disso. Veja [Referência de configuração do servidor](../CONFIGURATION.md).
- **Teste rápido**: clique em **Ouvir** nas **Configurações de voz** para ouvir uma amostra curta com as configurações atuais.

## Referência: música, efeitos sonoros e Gacha Forge

Estas seções são para configurações avançadas.

### Música e efeitos sonoros de Game em um servidor de áudio compatível

1. Em **Biblioteca → Conexões → Nova conexão**, clique em **Música**, depois em **Servidor de música próprio**. Digite **Endereço do servidor** e a chave, depois clique em **Conectar**. O editor do modelo da conexão se abre. Para alterar uma conexão **Música e efeitos sonoros** existente, abra-a com **Editar modelo** e escolha **Servidor compatível personalizado**.
2. Confira o endereço e a chave e digite o modelo do seu servidor de músicas ou efeitos sonoros.
3. Defina **Generation API format** (formato da API de geração) e informe os caminhos dos endpoints que o seu servidor oferece. Um caminho vazio deixa essa função indisponível.
4. Ative **Music generation** (geração de música), **Sound-effect generation** (geração de efeitos sonoros) ou as duas opções.
5. Selecione essa conexão na configuração do Game ou nas configurações de áudio da partida. Mantenha a sua conexão de fala selecionada separadamente nas configurações de voz da tarefa **Voz**.

Os caminhos dos endpoints são acrescentados à URL base da conexão. Para `http://localhost:8002/v1`, use `chat/completions` para acessar `/v1/chat/completions`. Endpoints HTTP locais precisam de `TTS_LOCAL_URLS_ENABLED=true` no `.env`.

Há dois formatos de API com suporte:

- **Prompt JSON → MP3 audio** envia `{ "model": "your-model", "prompt": "the requested sound", "duration": 5, "response_format": "mp3" }` e espera bytes MP3. A música de Game usa a duração da faixa de contexto (120 segundos por padrão). Os efeitos sonoros pedem 5 segundos.
- **Chat Completions → inline audio (ACE-Step compatible)** envia `model`, uma entrada de usuário em `messages`, `stream: false` e `audio_config` com `duration`, `instrumental: true` e `format: "mp3"`. Ele aceita MP3 embutido em `choices[0].message.audio`: um array de URLs de áudio ACE-Step contendo uma URL de dados base64 ou um objeto com `data` em base64. Veja o [contrato de API compatível com ACE-Step](https://github.com/ace-step/ACE-Step-1.5/blob/main/docs/en/Openrouter_API_DOC.md). URLs remotas de resultado e APIs de tarefas assíncronas não têm suporte.

Ative apenas o que o seu servidor implementa. Um endpoint de fala compatível com OpenAI, sozinho, não significa suporte a música ou a efeitos sonoros. Um serviço como o Infermatic precisa oferecer um desses formatos ou fornecer um adaptador. O endpoint de música real dele não foi verificado aqui. Para geração nativa com ElevenLabs ou SunoAPI, use a fonte correspondente em **Music & Sound Effects**. Veja [a referência de conexões](../connections/providers-reference.md#music--sound-effects).

A música de contexto gerada é composta uma vez por área ou nível de encontro e reutilizada. Efeitos sonoros repetidos usam o cache de áudio. Um erro de geração mantém o cache disponível para uma nova tentativa.

### Diálogo e áudio do Gacha Forge

O Gacha Forge 1.11.0 ou posterior usa a conexão selecionada na tarefa **Voz** e as vozes atribuídas a cada personagem nela. - Ative **Read character dialogue** (ler diálogos dos personagens) para ler os diálogos de personagens importados que tenham uma voz atribuída. Essa opção fica na etapa **Lore** (conhecimento do mundo) da configuração de um mundo novo, ou nas configurações de mundo do próprio Gacha Forge, para um mundo existente. Narração, pensamentos, unidades geradas sem um ID de personagem do Engine e personagens sem voz ficam em silêncio. Só o nome nunca faz um personagem usar a voz de outro.

- Uma conexão Audio selecionada pode ser usada quando a tarefa **Voz** não está **Desativado**.
- A música e os efeitos sonoros incluídos de Game não precisam de uma conexão de geração. Para compor faixas novas, ative **Generate music and sound effects** (gerar música e efeitos sonoros) no Gacha Forge e escolha uma conexão Music & Sound Effects em **Audio connection** (conexão de áudio). Esse seletor aparece quando a geração está ativada. As faixas da tela inicial, de combate, de chefe, de cenas de história e de histórias de personagens são geradas no primeiro uso e depois reutilizadas. Essas requisições usam a sua conta no serviço.
- O botão de silenciar no canto superior direito silencia música, diálogo e efeitos sonoros juntos. As configurações visuais do Gacha Forge têm controles de volume separados para os três, inclusive volume zero, além da pausa da reprodução automática (padrão de **3 segundos**, depois da revelação do texto e de qualquer diálogo falado). As escolhas continuam esperando pelo jogador. O diálogo falado é cancelado quando você sai de uma cena. Sair do mundo interrompe o áudio dele.

Atualize o pacote instalado do Gacha Forge e também o Engine para ter esses controles.

## Guias relacionados

- [Chamadas de áudio e vídeo no Conversation](../conversation/calls.md)
- [Sincronia labial com a conversão de texto em voz](../agents/avatars.md#lip-sync-with-text-to-speech), para avatares 2D e 3D
- [Roleplay Mode: primeiros passos](../roleplay/getting-started.md)
- [Game Mode: primeiros passos](../game/getting-started.md)
- [Provedores de IA compatíveis](../connections/providers-reference.md)
- [Criando e editando personagens](../characters/creating-and-editing-characters.md)
- [Referência de configuração do servidor](../CONFIGURATION.md)
