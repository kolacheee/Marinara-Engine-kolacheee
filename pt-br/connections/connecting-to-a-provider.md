# Conectando a um provedor de IA

Para conversar, Marinara Engine precisa de um modelo de IA. Você pode adicionar uma conexão de um serviço de IA, colar a chave de API dela e escolher um modelo. A chave de API é um código secreto do serviço que deixa Marinara usar a sua conta naquele serviço. Trate a chave como uma senha. Marinara também oferece o **Sidecar**, o modelo embutido que roda no computador em que Marinara roda. Ele não precisa de chave, mas foi feito para tarefas auxiliares, não para os seus chats. Veja [Como configurar o Sidecar](local-model.md).

> **É gratuito?** Marinara é gratuito. O serviço de IA geralmente não é: a maioria dos serviços cobra pelo uso ou pede que você adicione crédito antes de a chave funcionar. Para começar de graça:
>
> - **AI Horde** não exige cadastro. Marinara preenche a chave anônima para você. Voluntários rodam os modelos, então as respostas podem esperar em uma fila. Uma conta gratuita do AI Horde espera menos.
> - **OpenRouter** tem modelos gratuitos (marcados como **Modelos gratuitos** na lista). Você precisa de uma conta e uma chave gratuitas, e o OpenRouter limita quantas requisições os modelos gratuitos recebem por minuto e por dia. Veja [Os limites do OpenRouter](https://openrouter.ai/docs/api-reference/limits).
> - **Sidecar** não custa nada, mas é pequeno demais para bons chats ou roleplay. Ele serve para tarefas auxiliares, como trackers e efeitos de cena.

## Como adicionar uma conexão

Antes de começar, consiga uma chave de API de um serviço que você quer usar. Depois de escolher um serviço, a etapa da chave tem um link **Onde encontro a minha chave?**. Estas são as páginas que ele abre para os serviços mais comuns.

- AI Horde (gratuito, funciona sem conta): [aihorde.net/register](https://aihorde.net/register)
- OpenRouter (tem modelos gratuitos): [openrouter.ai/keys](https://openrouter.ai/keys)
- LinkAPI: [linkapi.ai](https://linkapi.ai/)
- NanoGPT: [nano-gpt.com/api](https://nano-gpt.com/api)
- OpenAI: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Anthropic: [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
- Google Gemini: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

A maioria dos serviços pede que você se cadastre, e alguns pedem que você adicione crédito, antes de a chave funcionar. Para outros serviços, veja [Provedores de IA compatíveis](providers-reference.md). Para usar um modelo no seu próprio computador, veja [Conectar um modelo local ou auto-hospedado](local-self-hosted.md).

1. Abra **Biblioteca → Conexões**. (Clique em **Biblioteca** no canto superior direito e depois em **Conexões**. Ou pressione <kbd>Ctrl</kbd>+<kbd>K</kbd> e digite `connections`. No celular ou tablet, toque no título da barra superior para buscar.)
2. Clique em **Nova conexão**. No topo, escolha onde o modelo é executado:
   - **Serviço online**: um serviço hospedado, como OpenAI, Anthropic, Google ou OpenRouter, com sua chave. Este guia segue essa opção.
   - **Proxy**: qualquer endereço compatível com OpenAI (uma URL personalizada), como um proxy que alguém compartilhou com você ou um serviço que não está na lista. Seu próprio endereço compatível com OpenAI entra aqui mesmo que não seja de fato um proxy. Veja [Adicionar um proxy](#adding-a-proxy).
   - **Neste computador**: um servidor que você executa, como Ollama ou LM Studio. Veja [Conectar um modelo local ou auto-hospedado](local-self-hosted.md).

   Marinara lembra sua escolha neste dispositivo. Na primeira vez, abre em **Proxy**, ou em **Serviço online** se você ainda não tem uma conexão de chat.
3. Em **Serviço online**, a lista mostra **Recomendado**, depois **Assinaturas** e **Serviços A–Z**. As abas abaixo do campo de busca (**Texto**, **Imagem**, **Vídeo**, **Voz**, **Decisão** e **Música**) restringem a lista. **Texto** reúne os serviços de chat. Clique no serviço que você quer ou digite em **Buscar serviços ou colar uma chave**. Você também pode colar sua chave nesse campo: uma chave que começa com `sk-ant-` (Anthropic), `sk-or-` (OpenRouter), `sk-proj-` (OpenAI), `AIza` (Google) ou `pst-` (NovelAI) abre o serviço correspondente com a chave preenchida. Marinara lê apenas o começo da chave e não a envia a lugar nenhum para identificar o serviço. Outras chaves, incluindo as que começam apenas com `sk-`, usadas por muitos serviços, exigem que você escolha o serviço. Até você ter uma conexão de chat, a aba **Texto** lista apenas os serviços **Recomendado**. Clique em **Mostrar todos os serviços** para ver os demais.
4. Cole a sua chave em **Chave de API**, a menos que ela já esteja lá. Clique no botão de olho para conferir se você colou a chave inteira. No **AI Horde**, a chave anônima já vem preenchida.
5. Clique em **Conectar**. Marinara testa a chave e lê os modelos do serviço.
6. Um cartão diz **… está conectado**. Em **Encontrado em … – usar para:**, cada linha é uma tarefa, como **Principal** ou **Imagens**. Principal é a tarefa de escrever as respostas dos seus chats. Marque as tarefas que devem usar o modelo que Marinara encontrou. Se o serviço não tiver uma lista de modelos, digite o ID do modelo na linha.
7. Clique em **Concluir**. Uma mensagem diz quais tarefas a conexão agora executa, com a opção **Desfazer**. Ou clique em **Pular por enquanto** para manter a conexão sem atribuir uma tarefa.

O que você vê: a página Conexões mostra o card da conexão, e **Modelo principal**, no topo, mostra o modelo que escreve as suas respostas. Comece um chat e envie uma mensagem: uma resposta quer dizer que tudo funciona.

Dois outros lugares abrem a mesma janela e terminam de formas diferentes:

- **Em um chat novo**, a janela mostra os modelos do serviço depois de **Conectar**. Os modelos **Recomendado** ficam no topo. Clique em um deles ou digite um nome em **Pesquise ou digite o ID do modelo…** e clique em **Começar a conversar**. O chat usa esse modelo. **Tornar … o meu modelo Principal** (ou **Definir … como Principal**) também o torna o seu modelo Principal.
- **Na lista de modelos de uma tarefa**, a janela leva você de volta àquela tarefa, com o modelo novo na lista.

Se não funcionou:

- **The key was not accepted. Check that you copied all of it.** Cole a chave de novo e clique em **Try again** (tentar de novo). A chave precisa vir do serviço que você escolheu.
- **The service is busy, or your credit is used up.** Adicione crédito no site do serviço, ou espere e tente de novo.
- **Marinara could not reach** o serviço. Confira a sua conexão com a internet e clique em **Try again**.

<a id="adding-a-proxy"></a>

### Adicionar um proxy

Um proxy é um servidor que encaminha suas requisições a um modelo, como um proxy reverso mantido por uma comunidade. A maioria dos proxies aceita o formato de requisição da OpenAI. Use a aba **Proxy** também para qualquer endereço compatível com OpenAI: um gateway, um serviço hospedado que não está na lista ou uma URL personalizada que alguém forneceu.

1. Em **Biblioteca → Conexões**, clique em **Nova conexão** e depois em **Proxy**.
2. Digite o endereço do proxy em **Endereço do servidor**, como `https://proxy.example.com/v1`.
3. Se o proxy forneceu uma senha ou chave, cole-a em **Chave de API (opcional)**.
4. Clique em **Conectar**. Marinara lê a lista de modelos do proxy. Depois escolha as tarefas que ele deve fazer, como no passo 6 acima.

Um proxy que só usa o formato do Claude ou do Gemini é configurado em **Serviço online**: escolha **Anthropic** ou **Google Gemini** e digite o endereço do proxy em **Mais opções → Endereço**.

**Editar conexão** indica onde o modelo da conexão é executado (**Serviço online**, **Proxy** ou **Neste computador**) antes do nome do serviço. Isso depende do endereço, não da aba usada: um endereço neste computador, como `http://127.0.0.1:5001/v1`, mostra **Neste computador** mesmo que você o tenha adicionado em **Proxy**.

<a id="optional-connection-fields"></a>

### Campos opcionais da conexão

Deixe estes campos vazios, a não ser que você precise deles. O nome é o título da janela na etapa da chave: clique nele para mudá-lo. Os demais ficam em **Mais opções** na etapa da chave.

- **Name (optional)** (nome, opcional): o nome mostrado na página Conexões. É o título no topo da janela; digite por cima dele. Vazio, fica o nome do serviço ou, para um endereço compatível com OpenAI em **Proxy**, o próprio endereço (como `127.0.0.1:5001`). Uma segunda conexão do mesmo serviço recebe os 4 últimos caracteres da chave, como `OpenAI · …a1b2`.
- **Endereço**: para onde Marinara envia as requisições. Só um serviço escolhido em **Serviço online** tem esse campo em **Mais opções**; em **Proxy** e **Neste computador**, é o campo **Endereço do servidor** no topo. Quando ele está vazio, Marinara usa o endereço do próprio serviço. Preencha só para um proxy, um gateway ou um servidor que você roda. Os serviços que fazem login no seu computador não mostram esse campo. Para um serviço que usa o formato de chat da OpenAI, um endereço completo que termina em `/chat/completions` também funciona. Marinara usa a parte anterior a esse trecho em todas as requisições.
- **Requests per minute** (requisições por minuto): reduz o ritmo do Marinara nesta conexão. Vazio quer dizer sem limite. Os valores permitidos vão de 1 a 600.
- **Requisições paralelas**: quantas requisições rodam ao mesmo tempo. Vazio quer dizer sem limite, exceto para uma conexão compatível com OpenAI no seu próprio computador ou na sua rede doméstica (ou marcada como auto-hospedada), em que vazio quer dizer duas por vez. Os valores permitidos vão de 1 a 16. Quando as requisições esperam por uma vaga, elas seguem a ordem das tarefas: primeiro os agentes que rodam antes da resposta, depois a resposta, depois os agentes que rodam junto com ela ou depois dela e, por fim, todo o resto. Com duas ou mais requisições por vez, a resposta sempre encontra uma vaga livre.

Alguns serviços usam um login no seu computador no lugar da chave. Eles mostram a etiqueta **Sign in** (entrar) e não têm campo de chave. Veja [Conexões por assinatura do Claude, do ChatGPT e do Grok](subscription-clis.md). Para um servidor no seu próprio computador, veja [Conectar um modelo local ou auto-hospedado](local-self-hosted.md). Depois de um teste que falhou, aparece **Continue anyway** (continuar mesmo assim). Ele salva a conexão sem um teste aprovado.

<a id="adding-a-music--sound-effects-connection"></a>

### Como adicionar uma conexão de Música e efeitos sonoros

Uma conexão de **Música e efeitos sonoros** compõe música e efeitos sonoros para o Game Mode, os **Deixas sonoras** do Roleplay e agentes como o Gacha Forge. Ela é separada das conexões de fala que leem mensagens em voz alta.

1. Em **Biblioteca → Conexões**, clique em **Nova conexão** e depois na aba **Música**. A lista mostra **ElevenLabs**, **SunoAPI** e **Servidor de música próprio**.
2. Clique no seu serviço.
3. Cole a chave de API dele. Para **Servidor de música próprio**, digite primeiro o **Endereço do servidor**. A chave é opcional.
4. Clique em **Conectar**. Marinara salva a conexão sem testar a chave. Os efeitos sonoros ficam ativados. A música fica ativada para **ElevenLabs** e **Servidor de música próprio**. A música do SunoAPI fica desativada até você adicionar a URL de callback no próximo passo. Com **ElevenLabs**, a janela fecha e a conexão fica pronta.
5. Com **SunoAPI** ou **Servidor de música próprio**, abre o editor de modelo da conexão. Para SunoAPI, informe a **URL de callback de música do SunoAPI** e ative **Geração de música**. Para o seu próprio servidor, escolha o **Formato da API de geração** e informe os caminhos dos endpoints. Depois salve.

A sua primeira conexão de Música e efeitos sonoros se torna o padrão, usado por **Usar a conexão padrão de música e efeitos sonoros** na configuração do Game. Para conferir a chave, abra o modelo da conexão com **Editar modelo** e clique em **Gerar música de teste**. Cada faixa de teste pode gerar uma cobrança no serviço. Para os detalhes de cada serviço, veja [Música e efeitos sonoros](providers-reference.md#music--sound-effects).

### Como começar um chat sem conexão

Se você começar um chat antes de ter um modelo, Marinara abre primeiro a janela **Nova conexão**. Depois do **Connect**, clique em um modelo e depois em **Start chatting**.

## A página Conexões

Você gerencia as conexões na página **Conexões** (**Biblioteca → Conexões**). A entrada **Conexões** na lista da Biblioteca mostra quantas conexões você tem. De cima para baixo, ela mostra:

- **Importar** (carregar um arquivo de conexão), o botão de exportação e **Nova conexão**.
- **Modelo principal**: o modelo que escreve as suas respostas. Clique nele para escolher outro. Abaixo dele, uma frase diz quais tarefas usam o Principal e quais têm um modelo próprio, com **Tarefas ›**. **Tarefas ›** abre a página **Tarefas** (veja [Como escolher o modelo de cada tarefa](#choosing-the-model-for-each-job)). Se uma tarefa precisa de modelo, a linha diz quantas **precisam de atenção**.
- Um card por conexão. O card lista os modelos que você marcou com estrela, com as tarefas que cada um executa (como **Principal** ou **Agentes**). **Explorar todos os … modelos**, na parte de baixo do card, abre a lista completa da conexão. **Chave, endereço, saldo ›** (ou **Corrigir chave**, quando a chave está faltando) abre a página da conexão. Um card só mostra **Precisa de chave** ou **Desativada** quando algo está errado.
- **Neste dispositivo**: [Sidecar](local-model.md) e as outras partes que Marinara pode executar no próprio computador, como um modelo de voz. As partes que você ainda não configurou ficam em **Mais … neste dispositivo**.

Mais ferramentas aparecem conforme a lista cresce. **Buscar conexões e modelos** aparece quando você tem cerca de oito modelos ou três conexões. **Todos os tipos** (**Chat**, **Imagens**, **Vídeo** ou **Voz**) aparece quando você tem mais de um tipo de conexão. **Por conexão** / **Por pasta** aparece quando você cria uma pasta.

Cada conexão tem um botão **⋯** com **Editar conexão**, **Substituir chave** e **Adicionar modelo**. **Editar conexão** também contém **Usar esta conexão** (desativar sem excluir), os [campos opcionais](#optional-connection-fields) e, no menu **⋯**, **Excluir conexão**. Para agrupar modelos em pastas, veja [Organizando as conexões](organizing-connections.md).

Uma **conexão** é uma chave, um login ou um endereço salvo para um serviço. Se você usa duas chaves do mesmo serviço, tem duas conexões. Um **modelo** é um modelo de IA que você salvou a partir de uma conexão. Cada modelo salvo guarda as próprias configurações.

<a id="choosing-the-model-for-each-job"></a>

## Como escolher o modelo de cada tarefa

Uma tarefa é algo que um modelo faz por você. Para ver todas, clique em **Tarefas ›**, abaixo de **Modelo principal** na página Conexões. A página **Tarefas** lista todas as tarefas com o que cada uma faz:

| Tarefa | O que faz |
| --- | --- |
| **Principal** | Escreve as respostas dos seus chats |
| **Agentes** | Executa o trabalho dos agentes em segundo plano |
| **Personificar** | Escreve uma mensagem como você quando você pede |
| **Professor Mari** | Responde a você no chat da Professor Mari |
| **Respostas rápidas** | Responde a perguntas curtas na busca |
| **Imagens**, **Vídeo**, **Voz** | Desenha imagens, faz clipes de vídeo e lê respostas em voz alta |
| **Ditado** | Transforma o que você diz em texto |
| **Decisão** | Pequenas verificações de sim ou não para os agentes e o Illustrator |
| **Embeddings** | Encontra mensagens antigas e lore pelo significado |
| **Leitura de imagens** | Descreve as imagens que você envia |

A página organiza as tarefas em **Modelo principal**, **Modelo próprio** (tarefas com um modelo próprio), **Segue outra tarefa** (a maioria das tarefas usa o Principal) e **Desativado ou não configurado**. Uma tarefa só precisa de um modelo próprio quando deve usar algo diferente do Principal.

Além de Principal, Agentes e das tarefas de mídia, a página tem **Leitura de imagens** e **Agendas**. **Agendas** é o modelo que escreve as agendas dos personagens (veja [Agendas](../conversation/schedules.md)); enquanto não tem um modelo, usa o modelo do chat e, depois, Principal.

Para trocar o modelo de uma tarefa, clique nela na página **Tarefas**. Abre **Modelo para** aquela tarefa. Para **Decisão** e **Embeddings**, veja também [Modelos de decisão](decision-models.md) e [Provedores de IA compatíveis](providers-reference.md#embeddings). **Ditado** abre a configuração de fala.

Em **Model for**:

1. Olhe a lista.
2. Clique em um modelo. A lista mostra esse modelo em **Now** (agora), depois os seus modelos em **Starred** (com estrela) e depois os seus modelos salvos por conexão. **All models** (todos os modelos), abaixo de uma conexão, abre a lista completa dela. Digite em **Search all models or paste a model ID** (buscar em todos os modelos ou colar o ID de um modelo) para buscar em todas as contas ao mesmo tempo. Não é preciso salvar um modelo antes.

**Se falhar**, no topo da janela, escolhe um segundo modelo, que responde quando o primeiro falha. **Nova conexão**, embaixo, abre a janela **Nova conexão**.

### Quando um recurso precisa de um modelo

Um recurso que não funciona sem um certo tipo de modelo mostra o rótulo **Precisa de um modelo de imagem** (ou o equivalente para vídeo, áudio, decisão ou chat). Você vê o rótulo no card do agente na página **Agentes**, em **Configurações do chat**, no editor de agente e nas janelas de imagem e de vídeo. Clique em **Configurar** ao lado dele e escolha um modelo ou clique em **Nova conexão**. O rótulo some quando a tarefa ganha um modelo.

## Como testar uma conexão

O **Conectar** já testa a chave. Para testar de novo depois, clique em **⋯** na conexão e escolha **Editar conexão**. A chave e o endereço são verificados de novo enquanto você digita, antes de salvar. As conexões que não podem ser verificadas assim, como serviços com login e de mídia, têm um botão **Testar conexão** ali.

<a id="choosing-a-model-for-one-chat"></a>

## Como escolher um modelo para um chat

Um chat novo usa o seu modelo **Principal**. Para dar a um chat um modelo diferente, clique no botão de modelo na caixa de mensagem (o ícone de chip; aponte para ele para ver o modelo atual), ou use o campo **Modelo** em **Configurações do chat → Conexão**. Os dois abrem **Modelo deste chat**:

- **Agora** mostra o modelo que o chat usa. **Agora · somente este chat** quer dizer que o chat tem uma escolha própria. **Agora · igual ao Main** quer dizer que ele usa o Principal.
- **Recent** (recentes) e **Starred** listam os seus modelos por conexão.
- **Buscar em todas as conexões ou colar um ID de modelo…** busca em todas as conexões. **Navegar** abre a lista completa de uma conexão.
- **Igual ao Main** desfaz a escolha própria do chat. **Shuffle** escolhe um modelo diferente a cada vez.

Uma escolha muda só aquele chat. Um modelo escolhido na lista completa de uma conexão (**Todos os modelos**) não é adicionado aos seus modelos: o chat apenas o experimenta. Um aviso acima da caixa de mensagem, no dispositivo em que você o escolheu, mostra **Testando** e o modelo, com **Dar estrela** (adiciona aos seus modelos), **Ajustar** (adiciona e abre as configurações dele) e **Desfazer**. O aviso desaparece depois da próxima resposta do chat ou quando você o fecha. Depois de escolher um dos seus próprios modelos, uma mensagem oferece **Make it my Main model** (tornar este o meu modelo principal) e **Undo** (desfazer). Para desativar esse aviso, desative **Configurações → Conversando → Informações da mensagem → Mostrar aviso de troca de modelo**. No Game Mode, o campo aparece como **Game Master model**.

## Erros comuns

Se um teste ou uma mensagem falhar, comece verificando estes pontos:

- Uma chave errada ou vencida. Clique em **⋯** na conexão, escolha **Substituir chave** e cole a chave de novo. Uma conexão sem chave mostra **Precisa de chave**.
- Uma conexão desligada. Ela mostra **Desativada**. Clique em **⋯**, escolha **Editar conexão** e ative **Usar esta conexão**.
- Uma chave de outro serviço. Cada serviço precisa da própria chave.
- Um **Address** bloqueado. Deixe o campo vazio para usar o endereço do próprio serviço.

Para mais soluções, veja [Solução de problemas do Marinara Engine](../TROUBLESHOOTING.md).

## Guias relacionados

- [Organizando as conexões](organizing-connections.md)
- [Provedores de IA compatíveis](providers-reference.md)
- [Conexões por assinatura do Claude, do ChatGPT e do Grok](subscription-clis.md)
- [Conectar um modelo local ou auto-hospedado](local-self-hosted.md)
