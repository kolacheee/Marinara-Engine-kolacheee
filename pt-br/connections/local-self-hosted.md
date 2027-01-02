# Conectar um modelo local ou auto-hospedado

Este guia conecta Marinara Engine a um modelo de IA que roda no seu próprio computador ou servidor, por meio de um programa como Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM ou text-generation-webui (oobabooga). Para o Sidecar, o modelo embutido pequeno que Marinara roda sozinho, sem servidor separado, veja [Como configurar o Sidecar](local-model.md).

## Criar uma conexão compatível com OpenAI

No aplicativo, esse tipo de conexão se chama **Compatível com OpenAI**. Isso quer dizer que o servidor aceita o mesmo formato de requisição da API de chat da OpenAI. Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM e text-generation-webui aceitam.

Antes de começar, instale um servidor de modelo, inicie esse servidor e carregue um modelo nele. Por exemplo, baixe o Ollama em `ollama.com` e siga as etapas dele para baixar um modelo. Marinara se conecta ao servidor e não o inicia por você. O servidor responde às requisições em um endereço web no seu computador, chamado endpoint.

1. Abra **Biblioteca → Conexões**, clique em **Nova conexão** e depois em **Neste computador**, no topo. (Em um celular ou outro computador que acessa Marinara pela rede, isso significa o computador em que Marinara roda.) A lista abre na aba **Texto**.
2. Os servidores que Marinara encontrou rodando no computador dele aparecem primeiro, com a quantidade de modelos de cada um. Em **Auto-hospedado**, clique no seu servidor: **Ollama**, **LM Studio**, **KoboldCpp**, **llama.cpp**, **TabbyAPI**, **vLLM** ou **text-generation-webui**. Você também pode digitar o nome dele em **Buscar serviços**: `tabby`, `vllm`, `ooba` e `oobabooga` também os encontram. Para qualquer outro servidor, clique em **Proxy**, no topo, e digite o endereço dele.
3. Confira **Endereço do servidor**. Nos servidores citados, ele já vem preenchido com o endereço usual. Para outro servidor, digite o endereço dele. Veja a tabela abaixo. Um endereço de chat completo que termina em `/chat/completions` também funciona. Marinara usa a parte anterior a esse trecho. Marinara verifica o endereço enquanto você digita e informa abaixo do campo se o servidor responde.
4. A maioria dos servidores locais não precisa de chave, então deixe **Chave de API (opcional)** vazio. O TabbyAPI é diferente: ele cria uma chave na primeira vez que inicia e recusa requisições sem ela, por isso o campo **Chave de API** fica logo abaixo do endereço. Cole a `api_key` de `api_tokens.yml`, na pasta do TabbyAPI (ou desative a verificação de chave com `disable_auth`). **Mais opções** contém **Requisições por minuto** e **Requisições paralelas** (veja [As requisições seguem a ordem das tarefas](#requests-go-in-task-order)).
5. Clique em **Conectar**. Se a verificação falhou, o botão mostra **Continuar mesmo assim** e salva a conexão sem uma verificação aprovada.
6. A janela agora mostra "_Sua conexão_ está conectado" e depois "N modelos encontrados em _sua conexão_. Use para:" (ou "Encontrado em _sua conexão_ – usar para:"). Marque **Principal** para responder aos seus chats com esse servidor. Quando o servidor lista mais de um modelo, escolha o modelo no menu suspenso abaixo de **Principal**; caso contrário, a linha abaixo mostra o nome do modelo que ele vai usar. Clique em **Concluir**. **Pular por enquanto** (ou fechar o painel) adiciona a conexão sem atribuir uma tarefa; atribua uma depois na caixa **Modelo principal**, no topo de **Conexões**.

A conexão agora aparece em **Conexões** com os modelos dela. Um servidor com nome (Ollama, LM Studio...) mantém o nome; um que você adicionou pelo endereço em **Proxy** recebe esse endereço como nome, por exemplo `192.168.1.20:5001`. Para renomeá-la, clique no título.

Se não funcionou:

- **Marinara não conseguiu acessar** o endereço. Confira se o servidor está rodando e se o endereço e a porta batem.
- O endereço está em outro computador. Veja [Alcançar um servidor em outro computador](#reach-a-server-on-another-computer).

Para um servidor de fala que você roda, como Kokoro ou AllTalk, veja [Seu próprio servidor de fala](../media/tts-setup.md#your-own-speech-server).

<a id="use-whatever-model-the-server-has-loaded"></a>

## Usar o modelo que estiver carregado no servidor

Um servidor local ou auto-hospedado pode responder com o modelo que está carregado nele, então a conexão dele pode ter um modelo **Padrão**. Na tabela Conexões, ele mostra "O modelo que estiver carregado no servidor" e não tem estrela.

- llama.cpp e KoboldCpp rodam um modelo e respondem com ele independentemente do nome na requisição, então Padrão não envia um nome de modelo.
- Ollama e LM Studio precisam de um nome. Para eles, Padrão pergunta ao servidor qual modelo está rodando (`/api/ps` do Ollama, o modelo carregado do LM Studio) e envia esse nome. Se o Ollama não estiver rodando nenhum modelo, a resposta para com "Ollama has no model running": inicie um com `ollama run <model>` ou adicione um modelo com nome. Se o Ollama no endereço usual dele (porta 11434) não responder a essa pergunta, a resposta para com "Ollama did not say which model is running" em vez de enviar sem nome.
- Uma conexão nova para um servidor no seu computador ou na sua rede pode começar com um modelo **Padrão**, dependendo do servidor. Se a sua não tiver um, ou para adicionar um depois, clique em **⋯** na conexão e escolha **Adicionar modelo**. **Padrão** é a primeira linha.
- Use **Padrão** como qualquer outro modelo: torne-o **Principal** na caixa **Modelo principal**, ou escolha-o em **Modelo deste chat**.
- Clique em **Padrão** para definir configurações próprias para ele, como os parâmetros e o preset de prompt, do mesmo modo que faria com um modelo com nome.

**Padrão** está disponível para um servidor no seu computador ou na sua rede e para o Grok CLI, que tem um padrão próprio (veja [CLIs de assinatura](subscription-clis.md)). Um serviço de API hospedado precisa de um nome de modelo.

<a id="addresses-of-common-local-servers"></a>

## Endereços dos servidores locais mais comuns

A porta é o canal numerado que o servidor usa no seu computador. `localhost` quer dizer este mesmo computador, então esses endereços funcionam do jeito que estão quando Marinara e o servidor rodam no mesmo computador (não no Docker, veja [Marinara no Docker](#marinara-in-docker)).

| Servidor | Endereço | Observações |
| --- | --- | --- |
| Ollama | `http://localhost:11434/v1` | |
| LM Studio | `http://localhost:1234/v1` | |
| KoboldCpp | `http://localhost:5001/v1` | |
| llama.cpp | `http://localhost:8080/v1` | |
| TabbyAPI | `http://localhost:5000/v1` | Precisa da chave de `api_tokens.yml`, a menos que você tenha desativado a verificação. |
| vLLM | `http://localhost:8000/v1` | Só precisa de chave se você o iniciou com `--api-key`. |
| text-generation-webui | `http://localhost:5000/v1` | Também chamado de oobabooga. Inicie com `--api`. |

Cada servidor citado tem seu próprio cartão em **Auto-hospedado**, que preenche esse endereço. TabbyAPI e text-generation-webui compartilham a porta 5000, então rode apenas um deles nela, ou mude a porta em um deles e em **Endereço do servidor**.

Nomes que terminam em `.local` (como `http://gpu-box.local:11434/v1`) funcionam sem nenhuma configuração, como `localhost`.

Informe apenas um endereço que você mesmo configurou ou em que confia plenamente. Um servidor mal-intencionado pode interceptar suas mensagens e chaves de API.

No Windows, um servidor em execução ainda pode ficar bloqueado. Se Marinara não o detecta, o Firewall do Windows Defender pode estar bloqueando o servidor. Abra **Windows Security → Firewall & network protection → Allow an app through firewall** (Segurança do Windows → Firewall e proteção de rede → Permitir um aplicativo pelo firewall) e adicione o Node.js ou o programa do seu servidor.

<a id="test-the-connection"></a>

## Teste a conexão

O **Conectar** já verificou o endereço. Para conferir se o modelo responde:

1. No painel **Conexões**, clique em **⋯** na conta e escolha **Testar**. O teste verifica se o endereço está acessível e mostra quanto tempo levou.
2. Em **Testes de conexão**, clique em **Enviar mensagem de teste**. Ele envia uma mensagem curta e mostra a resposta, com quantos tokens ela usou e por que terminou. **Cortada no limite de saída** quer dizer que **Máximo de tokens de saída** a interrompeu.

Se passar, abra um chat e escolha o modelo em **Modelo deste chat**. Veja [Como escolher um modelo para um chat](connecting-to-a-provider.md#choosing-a-model-for-one-chat).

Se o teste falhar, confira se o servidor está rodando com um modelo carregado e se o endereço e a porta batem exatamente. Para um servidor em outro computador, confira os passos abaixo.

<a id="reach-a-server-on-another-computer"></a>

## Alcançar um servidor em outro computador

Endereços como `localhost`, `127.0.0.1` e nomes `.local` sempre funcionam. Se o seu servidor de modelo está em outro computador da sua rede, Marinara bloqueia esse endereço privado por padrão, e a verificação do endereço informa isso. Quem administra o servidor do Marinara pode liberar esse endereço com uma variável de ambiente, uma configuração que o servidor lê ao iniciar.

1. Abra o arquivo `.env` do servidor. Numa instalação normal, ele fica na pasta do projeto Marinara. Para Docker e Podman, veja [Referência de configuração do servidor](../CONFIGURATION.md#edit-the-env-file).
2. Acrescente esta linha:

```
PROVIDER_LOCAL_URLS_ENABLED=true
```

3. Salve o arquivo e reinicie o servidor do Marinara.
4. Use o endereço do outro computador, como `http://192.168.1.50:11434/v1`.

No Android, essa configuração já vem ativada quando você não a define.

## Usar o modelo para decisões

O mesmo modelo pode responder às perguntas de decisão, como as verificações de ativação de agentes, sem carregar uma segunda cópia. Abra **Biblioteca → Conexões**, clique em **Nova conexão**, abra a aba **Decisão**, escolha **Servidor de decisão próprio** e digite o mesmo endereço. (No layout clássico, **⋯** no modelo tem um atalho **Usar este modelo para decisões** que preenche esse campo por você.) Veja [Modelos de decisão](decision-models.md#on-a-server-you-already-run).

<a id="requests-go-in-task-order"></a>

## As requisições seguem a ordem das tarefas

Uma conexão compatível com OpenAI com um servidor no seu próprio computador ou na sua rede doméstica recebe duas requisições por vez do Marinara, na ordem das tarefas: primeiro os agentes que rodam antes da resposta, depois a resposta, depois os agentes que rodam junto com ela ou depois dela e, por fim, todo o resto. Uma das duas vagas fica reservada para a resposta, para que um tracker ou um auxiliar de memória nunca faça a resposta esperar atrás dele.

Se o seu servidor executa um número diferente de requisições ao mesmo tempo (por exemplo, `OLLAMA_NUM_PARALLEL` no Ollama ou a configuração de paralelismo no LM Studio ou no KoboldCpp), clique em **Chave, endereço, saldo** no card da conexão para abrir **Editar conexão**, abra **Mais opções** e defina **Requisições paralelas** com o mesmo número (o campo mostra 2 quando está vazio). Com duas ou mais, os trackers e as tarefas em segundo plano deixam uma vaga livre para a resposta. Com 1, Marinara envia uma requisição por vez, então uma resposta pode esperar até que um tracker em execução termine. Uma conta de um serviço com nome próprio, como OpenAI, que passa por um proxy no seu computador não tem limite até você definir um aqui.

## O botão Treat as local/custom endpoint

Em **Edit model**, um botão liga/desliga chamado **Treat as local/custom endpoint** (tratar como endpoint local ou personalizado) fica em **Local / custom endpoint**. Vem desativado por padrão. A chave só aparece para modelos antigos que não estão vinculados a uma conexão. Os modelos que você adiciona agora nunca o mostram.

Ative para um proxy ou um servidor auto-hospedado que não é um serviço conhecido. Ele faz Marinara sempre tentar as chamadas de ferramenta e permite que a Professor Mari use um método de ferramenta reserva (um protocolo de ferramentas em JSON) em vez de depender só das chamadas de ferramenta nativas. Ative se a Professor Mari parar depois de usar uma ferramenta, ou se o seu servidor diz ser compatível com a OpenAI mas não lida bem com chamadas de ferramenta. Se o seu modelo funciona sem ele, deixe desativado.

## Para usuários avançados de modelos locais

### Apenas chat completion

Marinara envia todas as requisições ao endpoint de chat completions do servidor (`/v1/chat/completions`) como uma lista de mensagens. Ele não tem um modo de text completion nem templates de instrução próprios: o servidor transforma as mensagens no formato de prompt do modelo com o template de chat dele. Se as respostas saírem no formato errado, corrija o template no servidor, por exemplo com `--jinja` ou `--chat-template <name>` do llama.cpp, ou com a configuração de template de chat do LM Studio, KoboldCpp ou TabbyAPI.

<a id="which-samplers-reach-which-server"></a>

### Quais samplers chegam a cada servidor

| Configuração no Marinara | Chave da requisição | Observações |
| --- | --- | --- |
| **Temperatura**, **Top P**, **Máximo de tokens de saída** | `temperature`, `top_p`, `max_tokens` | Todos os servidores. |
| **Penalidade de frequência**, **Penalidade de presença** | `frequency_penalty`, `presence_penalty` | Enviadas quando diferentes de 0. |
| **Top K**, **Min P** | `top_k`, `min_p` | Enviadas a endpoints personalizados quando diferentes de 0. |
| **Verbosidade** | `verbosity` | Só quando o ID do modelo é de um modelo GPT-5 ou GPT-6. Os outros modelos nunca recebem esse parâmetro. |
| **Sequências de parada** | `stop` | Uma por linha em **Parâmetros avançados**; escreva `\n` para uma quebra de linha. |
| **Samplers para seu próprio servidor** | veja abaixo | Cada um fica desativado até você ativar o botão liga/desliga dele. |
| **Parâmetros personalizados** | qualquer uma | JSON bruto, para qualquer outra configuração. |

**Samplers para seu próprio servidor** fica em **Parâmetros avançados** (do chat ou dos **Parâmetros padrão de chat** do modelo) para um servidor próprio, no seu computador, na sua rede ou na internet (uma GPU alugada ou um túnel). Serviços online conhecidos, como OpenRouter, DeepSeek ou Chutes, não mostram essa seção. A seção contém **Penalidade de repetição** (`repetition_penalty`), **Alcance da penalidade de repetição** (`repetition_penalty_range`), **Multiplicador do DRY**, **Base do DRY**, **Comprimento permitido do DRY** (`dry_multiplier`, `dry_base`, `dry_allowed_length`), **Limiar do XTC** e **Probabilidade do XTC** (`xtc_threshold`, `xtc_probability`), **Typical P** (`typical_p`), **Modo Mirostat**, **Tau do Mirostat** e **Eta do Mirostat** (`mirostat`, `mirostat_tau`, `mirostat_eta`) e **Fator de suavização** (`smoothing_factor`). O servidor ignora as chaves que não conhece, e os servidores usam nomes diferentes para alguns samplers: llama.cpp aceita `repeat_penalty` e `repeat_last_n`, KoboldCpp aceita `rep_pen` e `rep_pen_range`, TabbyAPI e text-generation-webui aceitam `mirostat_mode`. Coloque esses nomes em **Parâmetros personalizados**:

```json
{ "repeat_penalty": 1.1, "repeat_last_n": 256 }
```

Os delimitadores de sequência do DRY são uma lista, então também vão em **Parâmetros personalizados**:

```json
{ "dry_multiplier": 0.8, "dry_base": 1.75, "dry_allowed_length": 2, "dry_sequence_breakers": ["\n", ":", "\"", "*"] }
```

```json
{ "xtc_threshold": 0.1, "xtc_probability": 0.5 }
```

O endpoint OpenAI do Ollama aceita apenas as configurações da OpenAI (temperatura, top P, as penalidades, stop, seed). Defina os outros samplers e o tamanho do contexto em um Modelfile (`PARAMETER num_ctx 16384`) ou com `OLLAMA_CONTEXT_LENGTH`.

Para ver o que foi enviado, abra **Espiar o prompt** em uma resposta: o cabeçalho lista cada configuração da requisição com a chave correspondente, e **Copiar o JSON da requisição** copia o corpo da requisição exatamente como foi enviado.

### O que o prompt contém

Espiar o prompt mostra as mensagens como foram enviadas. Duas coisas nelas vêm do modo de chat, não do seu preset:

- Em um chat **Conversation**, cada mensagem começa com o horário e quem fala, como `[14:05] Mari: hi`, com uma linha de data para dias anteriores, e um bloco `<context>` informa ao modelo o horário atual, a data, quem está online e suas agendas. O modelo precisa disso para ter noção do tempo, então não há configuração para desativar esses elementos. Um chat de Roleplay não adiciona nenhum dos dois.
- Em Roleplay e Game, os valores dos trackers dos agentes vão em um bloco `<context>` quando o preset envolve as seções em XML.

### Tamanho do contexto

Marinara ajusta o tamanho do prompt à **Janela de contexto máxima** do modelo e descarta as mensagens mais antigas para caber. Sempre que o aplicativo abre, ele pergunta ao servidor no seu computador ou na sua rede com que contexto ele roda e preenche esse valor:

| Servidor | Onde Marinara lê o valor |
| --- | --- |
| llama.cpp | `/props` (o `-c` com que foi iniciado) |
| KoboldCpp | `/api/extra/true_max_context_length` |
| TabbyAPI | `/v1/model` (`max_seq_len`) |
| text-generation-webui | `/v1/internal/model/info` (`truncation_length`) |
| Ollama | `/api/ps` para um modelo em execução; caso contrário, um `num_ctx` definido no Modelfile do modelo |
| LM Studio | `/api/v0/models`, para um modelo carregado |
| vLLM ou outro servidor | `/v1/models` (`max_model_len` ou `context_length`), quando nenhum dos anteriores respondeu |

Um valor que você digita em **Janela de contexto máxima** é seu: o aplicativo nunca o altera, e a linha abaixo da caixa diz "Definido por você". Um valor informado pelo servidor mostra "Informado pelo servidor quando o aplicativo foi aberto.", e um valor obtido da lista de modelos também indica essa origem.

Quando o servidor não informa nada, o modelo recebe um valor presumido de 32K (32.768 tokens). A página Conexões mostra "Contexto de 32K (presumido)", e o editor de modelo informa isso abaixo de **Janela de contexto máxima**. Os modelos salvos antes dessa mudança mantêm os 128K que tinham (também mostrados como presumidos, pois Marinara não consegue distinguir esse valor de um que você digitou). Defina o contexto com que o servidor realmente roda. Um servidor com contexto menor corta o prompt por conta própria, muitas vezes a partir do início, então o card de personagem e as instruções podem se perder sem nenhum erro.

A Professor Mari envia cerca de 15.000 tokens (as instruções e ferramentas dela) antes da sua pergunta, então ela precisa de um modelo com pelo menos 16K de contexto, e 32K deixa espaço para as respostas dela.

<a id="thinking-models"></a>

### Modelos com raciocínio

Marinara esconde o raciocínio do modelo em **Ver o raciocínio do modelo** quando ele vem como `reasoning_content`, dentro de tags `<think>`, `<thinking>` ou `<thought>`, ou nos marcadores de canal do Gemma. Adicione outros envelopamentos em **Tags de raciocínio**, em **Parâmetros avançados**. **Esforço de raciocínio: Desativado** envia `reasoning_effort: "none"` e `chat_template_kwargs: {"enable_thinking": false}`, o que desativa o raciocínio no Qwen 3 e em templates de chat semelhantes. Os outros níveis não são enviados a um modelo no seu próprio servidor, exceto em algumas famílias que aceitam um nível onde quer que rodem (como Kimi K3 e GPT-5 e posteriores da OpenAI), então **Parâmetros avançados** mostra Esforço de raciocínio como não enviado.

<a id="marinara-in-docker"></a>

### Marinara no Docker

Dentro de um contêiner Docker, `localhost` é o próprio contêiner, não o seu computador. Para acessar um servidor de modelo no computador que roda o Docker:

1. Use `http://host.docker.internal:11434/v1` (com a porta do seu servidor). No Linux, adicione primeiro `extra_hosts: ["host.docker.internal:host-gateway"]` ao serviço em `docker-compose.yml`.
2. `host.docker.internal` é um endereço privado, então defina `PROVIDER_LOCAL_URLS_ENABLED=true` como em [Alcançar um servidor em outro computador](#reach-a-server-on-another-computer).
3. Faça o servidor de modelo escutar além do loopback (por exemplo, `OLLAMA_HOST=0.0.0.0`, `--host 0.0.0.0` do llama.cpp).

## Guias relacionados

- [Conectando a um provedor de IA](connecting-to-a-provider.md)
- [Como configurar o Sidecar](local-model.md)
- [Modelos de decisão](decision-models.md)
- [Referência de configuração do servidor](../CONFIGURATION.md)
