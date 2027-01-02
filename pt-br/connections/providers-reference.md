# Provedores de IA compatíveis

Esta página é uma referência dos principais serviços aos quais Marinara Engine consegue se conectar: onde conseguir a chave de API de cada um, o endereço padrão e as particularidades. Para adicionar uma conexão passo a passo, leia antes [Conectando a um provedor de IA](connecting-to-a-provider.md).

Você escolhe um serviço depois de clicar em **Nova conexão**, na aba do que ele gera: **Texto**, **Imagem**, **Vídeo**, **Voz** ou **Decisão**. Digitar na caixa de busca pesquisa em todas as abas. A lista usa o nome mostrado abaixo. O endereço é o endereço web para onde Marinara envia as requisições. Ele pertence à conexão: clique em **Chave, endereço, saldo** no card da conexão para abrir **Editar conexão**, onde ele se chama **Endereço**. Marinara o preenche nos serviços conhecidos. Só mude esse campo para um proxy ou um servidor que você executa. Um modelo usa o endereço da conexão dele; para um proxy com um caminho por provedor, clique em **+ Endereço próprio** no editor do modelo para dar a um modelo outro caminho no mesmo servidor.

Os modelos mudam com frequência, por isso esta página não os lista. Depois que você conecta, a lista de modelos carrega no seletor. Clique em **Refresh model list** (atualizar a lista de modelos) no seletor para recarregá-la.

## Serviços de chat

Estes serviços usam uma chave de API, exceto os três serviços por assinatura, que usam um login no seu computador.

| Serviço | Onde conseguir a chave |
| --- | --- |
| LinkAPI | `linkapi.ai` |
| OpenAI | `platform.openai.com/api-keys` |
| Anthropic | `console.anthropic.com/settings/keys` |
| Google Gemini | `aistudio.google.com/apikey` |
| Google Vertex AI | `cloud.google.com/vertex-ai/docs/authentication` (guia de credenciais) |
| Mistral | `console.mistral.ai/api-keys` |
| Cohere | `dashboard.cohere.com/api-keys` |
| OpenRouter | `openrouter.ai/keys` |
| NanoGPT | `nano-gpt.com/api` |
| xAI / Grok | `console.x.ai` |
| Arli AI | `www.arliai.com/connection` |
| Z.AI | `z.ai/manage-apikey/apikey-list` |
| DeepSeek | `platform.deepseek.com/api_keys` |
| AI Horde | `aihorde.net/register` (opcional, veja [AI Horde](#ai-horde)) |
| BeaverNet | `net.beaverai.org/connection` |
| OpenAI-compatible, Claude (Subscription), OpenAI (ChatGPT), Grok CLI (Subscription) | Sem página de chave. Veja as notas abaixo. |

Endereços padrão, que Marinara preenche para você:

- LinkAPI: `https://linkapi.ai/v1` (um gateway compatível com OpenAI, com chave própria)
- OpenAI: `https://api.openai.com/v1`
- Anthropic: `https://api.anthropic.com/v1`
- Google Gemini: `https://generativelanguage.googleapis.com/v1beta`
- Google Vertex AI:
  `https://us-central1-aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/us-central1`
- Mistral: `https://api.mistral.ai/v1`
- Cohere: `https://api.cohere.ai/compatibility/v1`
- OpenRouter: `https://openrouter.ai/api/v1`
- NanoGPT: `https://nano-gpt.com/api/v1`
- xAI / Grok: `https://api.x.ai/v1`
- Arli AI: `https://api.arliai.com/v1`
- Z.AI: `https://api.z.ai/api/paas/v4`
- DeepSeek: `https://api.deepseek.com/v1`
- AI Horde: `https://oai.aihorde.net/v1`
- BeaverNet: `https://net.beaverai.org/v1`
- OpenAI-compatible e os serviços por assinatura: nenhum. Você informa um endereço, ou nenhum é necessário.

Todas as páginas de chave começam com `https://`.

Os três serviços por assinatura escondem os campos **API key** (chave de API) e de endereço. Eles não oferecem embeddings. Os passos de instalação e login estão em [Conexões por assinatura do Claude, do ChatGPT e do Grok](subscription-clis.md), que também trata do uso do plano.

Um agregador é um serviço em que uma única chave dá acesso a modelos de muitas empresas. OpenRouter e NanoGPT são agregadores. Um gateway é um proxy que você executa ou aluga e que funciona da mesma forma.

## Notas sobre os serviços

### OpenAI

**OpenAI** roda os modelos GPT. Para imagens do GPT Image, adicione **OpenAI** e escolha modelos **Imagem** na mesma conexão. O mesmo vale para os outros serviços que fazem imagens com a mesma chave.

### Anthropic

**Anthropic** roda os modelos Claude. O cache de prompt permite que o serviço reaproveite o início do seu prompt, o que pode baratear os chats longos. Ative esse recurso com **Enable prompt caching** (ativar o cache de prompt), no editor do modelo. **Anthropic** não oferece embeddings (veja [Embeddings](#embeddings)).

### Google Gemini e Google Vertex AI

**Google Gemini** roda os modelos Gemini pelo Google AI Studio. É a opção mais simples do Google. Nas duas opções do Google, Marinara desliga os filtros de segurança ajustáveis do Google, exceto nas categorias que você mesmo definir em **Parâmetros personalizados**. As proteções essenciais do Google, como a segurança infantil, continuam valendo.

**Google Vertex AI** roda o Gemini por um projeto do Google Cloud e dá mais trabalho para configurar. Edite o endereço e troque `YOUR_PROJECT_ID` pelo ID do seu projeto. Mude a região se ela não for `us-central1`. O campo **API key** aceita qualquer um destes, e Marinara identifica sozinho qual você colou:

1. Uma chave JSON de conta de serviço (um arquivo que o Google Cloud fornece e que identifica uma conta de serviço).
2. Um token de acesso OAuth, por exemplo o gerado por `gcloud auth print-access-token`.
3. Uma chave de API da Vertex. O Google não lista os modelos dele para essas chaves, então o seletor de modelos mostra a lista própria do Marinara.

**Gemini 4 Argon**, **Gemini 4 Carbon** e **Gemini 4 Neon** só rodam nas localizações `global`, `us` e `eu`, e não em uma única região como `us-central1`, segundo uma nota no código do Marinara que segue a documentação do Google. Para usar qualquer um deles, defina o endereço como `https://aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/global`. Com outra localização, o Google devolve um erro e Marinara mostra esse erro.

### Cohere

**Cohere** usa o endpoint compatível com OpenAI da Cohere. Se você colar um endereço antigo da v2 da Cohere, Marinara troca sozinho pelo endpoint de compatibilidade.

### OpenRouter

**OpenRouter** é um agregador com duas opções extras no editor do modelo:

- **Preferred provider** (provedor preferido) força o roteamento para um backend específico. O nome tem que ser igual ao da página de modelos do OpenRouter. Deixe vazio para o roteamento automático.
- **Enable prompt caching** marca as partes do prompt que o modelo pode reutilizar na próxima mensagem, para que chats longos custem menos. A opção vem ativada para cada modelo que você adiciona a uma conexão do OpenRouter. O que ela marca depende do modelo:

| Modelo | O que fica em cache | Por quanto tempo |
| --- | --- | --- |
| Claude | Prompt de sistema (em duas partes se houver resumo, para o novo manter em cache o trecho antes de **Past Events**), histórico até **Profundidade do cache** e última mensagem | 5 minutos ou 1 hora com **Cache de tokens estendido (1 hora)** |
| Qwen | O prompt de sistema e o histórico do chat até a **Profundidade do cache** | 5 minutos |
| Gemini | O prompt de sistema | 5 minutos |
| GPT-5.6 e posteriores | O prompt de sistema, o histórico do chat até pontos fixos a cada 10 mensagens, recuando pelo menos a **Profundidade do cache**, e a mensagem mais recente | 30 minutos |
| GPT mais antigos, DeepSeek, Grok, Kimi e outros | O serviço faz cache por conta própria, com ou sem o botão liga/desliga ativado | Definido pelo serviço |

Marinara também pede ao OpenRouter que mantenha cada chat em um único backend, para que o cache da última mensagem continue disponível. Isso também funciona com o botão liga/desliga desativado. Definir um **Preferred provider** fixa o backend no provedor escolhido.

Quando a própria OpenAI executa o GPT-5.6 ou posteriores, o histórico do chat continua em cache. Quando o Google Vertex o executa, uma mensagem nova lê do cache apenas o prompt de sistema, e só um prompt reenviado sem mudanças é lido inteiro do cache. Outros serviços para os quais o OpenRouter envia o GPT, como o Azure e o Amazon Bedrock, não foram testados. Para o OpenRouter tentar a OpenAI primeiro, defina o **Preferred provider** do modelo como `openai`. Quando a OpenAI não consegue atender uma solicitação, o OpenRouter ainda pode enviá-la para outro serviço, e essa mensagem relê o histórico do chat sem o cache.

O cache economiza mais quando o início do prompt permanece igual entre as mensagens. Veja [Cache de prompt](../prompts/conditional-prompts.md#prompt-caching).

> **Nota:** Gravar no cache custa mais do que a entrada normal, por exemplo, 1,25 vez para o cache de 5 minutos do Claude e 2 vezes para o cache de 1 hora. Ler dele custa muito menos. Veja o [guia de cache de prompt](https://openrouter.ai/docs/guides/best-practices/prompt-caching) do OpenRouter.

### NanoGPT

**NanoGPT** é um agregador sem lista de modelos embutida. Depois que você conecta, o seletor carrega os modelos que a sua conta pode usar. Ele lê o catálogo detalhado do NanoGPT e marca quais modelos a sua assinatura cobre:

| Indicador | Significado |
| --- | --- |
| **Plano** | Incluído na sua assinatura, com consumo normal. |
| Um valor maior, como **Plano ×2** | Incluído, mas cada token consome essa quantidade de vezes a cota. |
| **Pago**, ou um preço | Não incluído. O uso é cobrado do seu saldo pago. |
| Sem indicador | O NanoGPT não tinha dados de assinatura para ele. |

#### Uso da assinatura

Com uma assinatura do NanoGPT, a conexão pode mostrar a sua cota atual.

1. Clique em **⋯** na linha da conexão, escolha **Editar conexão** e abra **Usage and balance** (uso e saldo).
2. Se as leituras externas estiverem desligadas, clique em **Turn on** (ativar). Para adicionar uma chave de gerenciamento, clique em **Add a usage-only key** (adicionar uma chave só de uso), cole a chave e clique em **Show usage** (mostrar o uso).
3. Ative **Show the usage meter on the card** (mostrar o medidor de uso no card) e salve.

O medidor mostra as suas cotas semanais e diárias de tokens de entrada, com o que resta e quando cada uma é reiniciada, por exemplo `42M remaining · resets in 4d`. Uma cota que o NanoGPT não consegue informar aparece como desconhecida, e não como não utilizada. Uma assinatura inativa é indicada explicitamente, em vez de aparecer como cheia. O botão de atualizar faz a leitura de novo.

Duas credenciais podem ler o uso:

- **Management key** (chave de gerenciamento), a recomendada. Crie uma em `https://nano-gpt.com/settings#management-api-tokens` só para leituras de uso. Ela lê as cotas, mas não pode executar modelos nem gastar o seu saldo. Marinara a armazena criptografada e a envia só ao endpoint de gerenciamento do NanoGPT.
- **Sua chave de API**, usada quando não há chave de gerenciamento salva. Funciona, mas a leitura da cota passa a usar uma chave que pode gastar o seu saldo.

O mesmo medidor aparece abaixo da barra de contexto no seletor de conexão de um chat e nas configurações de **Connection** (conexão) do chat. Ele só aparece quando o modelo do chat é do NanoGPT e está com o medidor ativado, e não aparece em **Shuffle** (sortear).

### xAI / Grok

**xAI / Grok** roda os modelos Grok. Grok 4.6 e 4.7 têm uma janela de contexto de 500.000 tokens e raciocínio até **Extra high** (extra alto). Eles têm suporte às ferramentas do chat, incluindo **Web Search** (pesquisa na web), para que os resultados de pesquisa alimentem a resposta final.

### Arli AI

**Arli AI** é um serviço de chat hospedado sem lista de modelos embutida. Depois que você conecta, o seletor carrega os modelos dele. Para imagens da Arli AI, adicione **Arli AI** e escolha modelos **Image** na mesma conexão.

### Z.AI

**Z.AI** oferece GLM (GLM 5.4, GLM 5.3, GLM 5.3 Flash e anteriores) na própria API. GLM 5.2, 5.3 e 5.4 aceitam **Máx.**. O endereço padrão cobra por uso. Coding Plan usa outro endpoint; sua chave pode não funcionar aqui.

Para usar uma chave do GLM Coding Plan, defina **Endereço** como `https://api.z.ai/api/coding/paas/v4`. O GLM 5.4 sempre pensa; **Esforço de raciocínio** oferece **Baixo**, **Alto**, **Máx.**, sem **Desativado**.

### DeepSeek

**DeepSeek** oferece `deepseek-flash` e `deepseek-v4-pro`. A DeepSeek raciocina por padrão. O **Esforço de raciocínio** dela usa os níveis próprios da DeepSeek, e **Desativado** desliga o raciocínio naquela requisição. A DeepSeek trata uma requisição no nível **Médio** como **Alto**. O raciocínio aparece na resposta, na exibição habitual do raciocínio.

Alguns parâmetros não se aplicam, por isso o painel os deixa de fora: **Verbosidade**, **Top K** e as penalidades foram descontinuados e são ignorados. Você vê **Temperatura** apenas quando o raciocínio está desativado. Você vê **Top P** para `deepseek-v4-pro` quando o raciocínio está desativado e para `deepseek-flash` quando está ativado.

Conecte a DeepSeek pelo botão próprio dela, e não apontando **OpenAI** para o endereço da DeepSeek. O serviço OpenAI espera os modelos da OpenAI; por isso, com um modelo da DeepSeek, ele esconde os controles de geração e não envia quase nenhum dos seus ajustes.

A DeepSeek cobra metade do preço fora dos horários de pico. Para ver qual preço vale agora e quando ele muda, clique em **⋯** na linha da conta, escolha **Editar conexão** e veja **Uso e saldo**. Quando Marinara mostra um preço ao lado de um modelo da DeepSeek, é o que vale agora.

### AI Horde

**AI Horde** é uma rede grátis de voluntários que rodam modelos nos próprios computadores. O bloco configura uma conexão **OpenAI-compatible** com seu endereço.

**Chave de API** começa com a chave anônima `0000000000`, sem conta. Solicitações anônimas esperam mais. Uma chave grátis de `aihorde.net/register` espera menos; compartilhar seu computador rende kudos (pontos Horde que adiantam solicitações).

Sem kudos, o AI Horde também limita o tamanho de uma resposta e de um prompt (tudo o que Marinara envia com a sua mensagem). Os limites diminuem quando a rede está congestionada. Nesse caso, Marinara pede de novo sozinho: uma resposta mais curta e, se o prompt for longo demais, sem as mensagens mais antigas.

A lista mostra modelos ativos e muda muito. A fila leva segundos ou minutos. Se expirar, tente outro modelo ou aumente limites do servidor (veja [Tempos limite](#timeouts)).

### BeaverNet

**BeaverNet** é uma rede comunitária grátis: pessoas com placas gráficas livres rodam modelos para todos. O bloco cria uma conexão **OpenAI-compatible** com seu endereço. Crie uma chave grátis em `net.beaverai.org/connection`.

### OpenAI-compatible

**OpenAI-compatible** (compatível com OpenAI) conecta um servidor ou proxy que aceita o formato de requisição da OpenAI, como Ollama, LM Studio ou KoboldCpp. Na lista **Nova conexão**, ele aparece como **Endereço compatível com OpenAI**. Na maioria dos servidores locais, a chave pode ficar vazia. Você informa o endereço: o endereço `/v1` do servidor ou o endereço completo de chat, terminado em `/chat/completions`. Ele aceita apenas conclusões de chat; o servidor aplica o próprio modelo de formatação de chat. Veja [Conectar um modelo local ou auto-hospedado](local-self-hosted.md). Para o modelo pequeno que Marinara roda sozinho, veja [Como configurar o Sidecar](local-model.md).

## Imagens e vídeo

Por enquanto, NovelAI é um serviço só de imagens: não tem um botão de chat.

Em **Imagens e vídeo**, cada botão tem o próprio endereço e a própria regra sobre exigir ou não uma chave. Os botões são NovelAI, Venice.ai, Atlas Cloud, fal.ai, SpicyAPI, Pollinations, Stable Horde, Seedance 2.0, Kling e servidores locais: ComfyUI, SD Web UI (AUTOMATIC1111 / Forge), SwarmUI, RunPod Serverless (ComfyUI), Draw Things e Block Entropy. Draw Things, ComfyUI, SwarmUI, SD Web UI e RunPod têm a etiqueta **Auto-hospedado**.

Os modelos de imagem e vídeo da OpenAI, do OpenRouter, da xAI, do NanoGPT, da Arli AI, da Z.AI e do Google vêm da sua conexão de chat desse serviço. Adicione a conexão de chat e escolha nela modelos **Image** ou **Video** (vídeo).

**Kling** precisa de uma chave de API de [kling.ai/dev/api-key](https://kling.ai/dev/api-key) e de unidades pré-pagas. Uma assinatura do aplicativo Kling não as inclui. Veja [Modelos do Kling](../media/scene-video.md#kling-models).

Veja [Provedores de geração de imagens e configuração](../media/image-providers.md) e [Geração de vídeo de cena](../media/scene-video.md).

## Decisão

Na aba **Decisão**, os botões são **TypeSafe** (endereço padrão `https://api.typesafe.ai`), **Own decision server** e **Built-in model (decisions)**. A aba também lista **NanoGPT**, **OpenRouter** e **Google Gemini**, que têm modelos de decisão próprios (veja [Pelo NanoGPT](decision-models.md#through-nanogpt) e [Pelo OpenRouter ou Google Gemini](decision-models.md#through-openrouter-or-google-gemini)). Outros serviços de chat que usam o formato de chat da OpenAI também podem fazer decisões, mas só com um modelo que retorne log-probabilidades (pontuações para cada resposta possível). Um modelo de decisão responde a perguntas de sim ou não sobre o seu chat. Veja [Modelos de decisão](decision-models.md).

<a id="audio"></a>

## Áudio

Em **Voice** (voz), um serviço de áudio fala as vozes dos personagens e a narração. Escolha uma **Audio source** (fonte de áudio):

| Fonte | O que é |
| --- | --- |
| ElevenLabs | Vozes de personagens e narração. |
| OpenAI-compatible | Qualquer servidor que copie o formato de fala da OpenAI, além de OpenRouter, Mistral e NanoGPT. O endereço pode ser a URL completa de fala, terminada em `/audio/speech`. |
| PocketTTS | Um servidor de voz gratuito que você roda no seu próprio computador. |
| xAI Voice | O serviço de voz da xAI. |

O filtro de tipo **Voz** em **Adicionar** lista **ElevenLabs**, **PocketTTS local**, **Servidor de voz próprio**, **Modelo embutido (TTS)** quando o computador consegue executá-lo, e os serviços de chat cuja chave também dá acesso à fala: OpenRouter, Mistral, xAI e NanoGPT. A OpenAI não está entre eles, porque [desativa os modelos de voz](../media/tts-setup.md#set-the-address-key-and-model) em 6 de janeiro de 2027. **Servidor de voz próprio** é um servidor de fala compatível com OpenAI que você executa, como Kokoro ou AllTalk, com um **Endereço do servidor** e uma chave opcional. Veja [Seu próprio servidor de voz](../media/tts-setup.md#your-own-speech-server).

Cada fonte preenche um endereço e um modelo padrão. **Default voice** (voz padrão) é a voz usada quando nada mais específico, como uma voz por personagem, está definido. **Request timeout (seconds)** (tempo limite da requisição, em segundos) é quanto tempo Marinara espera por uma fala. Aumente esse valor para um servidor de voz lento.

Para escolher a conexão de fala que Marinara usa por padrão, clique em **Tarefas ›** abaixo do Modelo principal na página Conexões e depois em **Voz (conversão de texto em voz)**. Para ler mensagens em voz alta com uma delas, escolha-a como **Origem** no card **Conversão de texto em voz**. Veja [Configuração de Text to Speech (TTS)](../media/tts-setup.md) e [Usar uma conexão de áudio](../media/tts-setup.md#use-a-voice-model-from-a-connection).

<a id="music--sound-effects"></a>

## Música e efeitos sonoros

Este tipo de conexão gera música instrumental e efeitos sonoros, separadamente da fala. Para adicionar uma, clique em **Música** em **Biblioteca → Conexões → Nova conexão** e depois em **ElevenLabs**, **SunoAPI** ou **Servidor de música próprio**. Veja [Adicionar uma conexão de música e efeitos sonoros](connecting-to-a-provider.md#adding-a-music--sound-effects-connection). Uma atualização (veja abaixo) ou uma importação também pode criar uma. Você edita uma delas com **Editar modelo**. Ali, escolha o serviço dela e ative **Geração de música**, **Geração de efeitos sonoros** ou as duas opções. A configuração de Game pede uma em **Conexão de música e efeitos sonoros**, e a opção padrão é **Usar a conexão padrão de música e efeitos sonoros**.

Os serviços:

- **ElevenLabs**: endereço padrão `https://api.elevenlabs.io`. Precisa de uma chave da ElevenLabs. Música e efeitos sonoros têm campos de modelo separados. A ElevenLabs remove `music_v1` em 31 de janeiro de 2027 e `eleven_text_to_sound_v2` em 1º de março de 2027. Se a sua conta ainda indicar um deles, Marinara pede `music_v2_5` ou `eleven_text_to_sound_v3` no lugar e mantém as trilhas que você já tem.
- **SunoAPI**: endereço padrão `https://apibox.erweima.ai`. Precisa de uma chave de [sunoapi.org](https://sunoapi.org/) e, quando a música está ativada, de uma **SunoAPI music callback URL** (URL de callback de música da SunoAPI) pública em HTTPS. Este é o serviço próprio da SunoAPI, não um login de assinatura do Suno.
- **Servidor compatível personalizado** (**Servidor de música próprio** em **Nova conexão**): o endereço do seu servidor. Precisa de um caminho explícito de endpoint de música ou de efeitos sonoros e de um formato de requisição compatível. Veja [contratos de áudio compatível](../media/tts-setup.md#game-music-and-sound-effects-on-a-compatible-audio-server).

Observações:

- A SunoAPI precisa do endereço de callback, embora Marinara verifique por conta própria quando a faixa fica pronta. Você fornece o endereço. Marinara não cria um.
- Os prompts de estilo musical aceitam até 1.000 caracteres. Os prompts de efeitos sonoros aceitam até 500.
- Cada requisição pode ter um custo no seu provedor. Veja a [API de música](https://docs.sunoapi.org/suno-api/generate-music) e a [API de efeitos sonoros](https://docs.sunoapi.org/suno-api/generate-sounds). Os efeitos sonoros da SunoAPI ainda não foram verificados com uma conta paga.

Na atualização, cada conexão de Audio com geração ativada ganha uma conexão separada de música e efeitos sonoros. As configurações antigas e independentes da ElevenLabs para Game podem criar uma conexão própria, então pode aparecer mais de uma. As conexões de fala e as vozes atribuídas não mudam, e os IDs de conta salvos de Game também não. A geração só funciona quando a conexão migrada correspondente está disponível e tem a opção de música ou de efeitos sonoros ativada. Caso contrário, escolha outra conexão adequada. Remover uma conexão migrada não a recria na próxima inicialização. Endpoints restaurados de um perfil ficam indisponíveis até que você os revise e salve localmente.

Ative o áudio gerado em cada Game, ou ative **Deixas sonoras** nas configurações de comandos de Roleplay para usar `[sound: description="..."]`. O Gacha Forge tem uma configuração própria de áudio generativo. O áudio padrão de Game continua disponível quando a geração está desligada.

## Embeddings

Os embeddings transformam texto em listas de números para que Marinara encontre textos relacionados. Eles são a base da busca semântica dos lorebooks e do Memory Recall. A maioria dos serviços de chat permite definir um modelo de embedding e, se quiser, uma **URL do endpoint de embedding** em **Mais** → **Busca semântica (embeddings)** (busca semântica por embeddings), na janela **Editar modelo** do modelo.

**Anthropic**, **Claude (Subscription)**, **OpenAI (ChatGPT)** e **Grok CLI (Subscription)** não geram embeddings. Nesses casos, use o menu suspenso **Embedding provider** (provedor de embeddings) para emprestar outra conexão, como uma compatível com OpenAI, **Google Gemini** ou o **Built-in model** (modelo embutido).

Para usar uma mesma fonte de embedding em todas as conexões que não têm configurações de embedding próprias, clique em **Tarefas ›** abaixo do Modelo principal na página Conexões e depois em **Embeddings**. **Marinara's own search** (a busca do próprio Marinara) mantém o modelo de embedding embutido. O modelo de embedding próprio de uma conta, ou o **Embedding provider** dela, continua tendo prioridade. Vetorize de novo os seus lorebooks e memórias depois de mudar essa opção. Veja [Busca semântica para lorebooks](../lorebooks/semantic-search.md).

<a id="built-in-embedding-model"></a>

### Modelo de embeddings embutido

Marinara pode executar um modelo de embeddings no seu computador, sem uma conta. Abra **Biblioteca → Conexões** e depois **Neste dispositivo → Embeddings**, escolha um modelo em **Modelo** e baixe-o. **Usar para embeddings** o define para a tarefa **Embeddings**.

| Modelo | Download | Bom para |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Recomendado**) | 0,64 GB | Melhores resultados com texto, textos longos |
| EmbeddingGemma-300M | 0,33 GB | Computadores menores, textos mais curtos |
| Nemotron-3.5-Embed-1B | 2,06 GB | Texto e imagens |

O Nemotron-3.5-Embed-1B também lê imagens. Com ele como modelo de **Embeddings**, o [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) encontra páginas de PDF pelo que mostram, a opção [Encontrar recursos pelo significado](../game/game-assets.md#match-assets-by-meaning) analisa as imagens dos planos de fundo, a [reutilização de planos de fundo](../media/scene-backgrounds.md) analisa as imagens da biblioteca, o [agente Background](../roleplay/backgrounds.md) pode escolher imagens da biblioteca com nomes ilegíveis, a [página Planos de fundo](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) da Biblioteca encontra imagens pelo que mostram, e [emojis e stickers](../conversation/emoji-stickers-gifs.md) são oferecidos pelas imagens. Ele precisa de mais memória (cerca de 3,6 GB durante o uso) e lê uma imagem em cerca de 10 a 15 segundos em um processador, mais rápido em uma placa de vídeo. O download também inclui a versão mais recente do programa llama.cpp usada pelos modelos de decisão, quando o computador ainda não a tem. Ele não tem suporte a polonês.

Trocar de modelo é seguro: Marinara nunca mistura vetores de dois modelos. Vetorize os lorebooks e as memórias novamente depois de trocar. As páginas de arquivos, a correspondência de recursos e as imagens de planos de fundo são refeitas por conta própria.

### Modelo de embeddings embutido

Marinara pode executar um modelo de embeddings no seu computador, sem uma conta. Abra **Conexões**, vá à aba **Embutido** e abra **Modelo embutido**. Role até **Modelo embutido (embeddings)**, escolha um modelo em **Modelo** e baixe-o. **Usar para embeddings** o define para a tarefa **Embeddings**.

| Modelo | Download | Bom para |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Recomendado**) | 0,64 GB | Melhores resultados com texto, textos longos |
| EmbeddingGemma-300M | 0,33 GB | Computadores menores, textos mais curtos |
| Nemotron-3.5-Embed-1B | 2,06 GB | Texto e imagens |

O Nemotron-3.5-Embed-1B também lê imagens. Com ele como modelo de **Embeddings**, o [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) encontra páginas de PDF pelo que mostram, a opção [Encontrar recursos pelo significado](../game/game-assets.md#match-assets-by-meaning) analisa as imagens dos planos de fundo, a [reutilização de planos de fundo](../media/illustrator-agent.md#check-pictures-with-a-decision-model) analisa as imagens da biblioteca, o [agente Background](../roleplay/backgrounds.md) pode escolher imagens da biblioteca com nomes ilegíveis, a [página Planos de fundo](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) da Biblioteca encontra imagens pelo que mostram, e [emojis e stickers](../conversation/emoji-stickers-gifs.md) são oferecidos pelas imagens. Ele precisa de mais memória (cerca de 3,6 GB durante o uso) e lê uma imagem em cerca de 10 a 15 segundos em um processador, mais rápido em uma placa de vídeo. O download também inclui a versão mais recente do programa llama.cpp usada pelos modelos de decisão, quando o computador ainda não a tem. Ele não tem suporte a polonês.

Trocar de modelo é seguro: Marinara nunca mistura vetores de dois modelos. Vetorize os lorebooks e as memórias novamente depois de trocar. As páginas de arquivos, a correspondência de recursos e as imagens de planos de fundo são refeitas por conta própria.

<a id="timeouts"></a>

## Tempos limite

Modelos lentos podem atingir os tempos limite do servidor para respostas do chat e chamadas de agentes. Para aumentá-los, abra **Configurações → Avançado → Tempos limite das requisições**. Veja [Referência de configuração do servidor](../CONFIGURATION.md#timeouts).

## Guias relacionados

- [Conectando a um provedor de IA](connecting-to-a-provider.md)
- [Conexões por assinatura do Claude, do ChatGPT e do Grok](subscription-clis.md)
- [Conectar um modelo local ou auto-hospedado](local-self-hosted.md)
- [Provedores de geração de imagens e configuração](../media/image-providers.md)
- [Geração de vídeo de cena](../media/scene-video.md)
- [Modelos de decisão](decision-models.md)
- [Configuração de Text to Speech (TTS)](../media/tts-setup.md)
