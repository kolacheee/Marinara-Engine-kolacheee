# Editor de presets e gerenciador de prompts

Um preset é uma planta salva do prompt, o texto que Marinara envia ao modelo a cada resposta. Ele decide o que entra e em que ordem: as suas instruções, o card de personagem, a sua persona, o histórico do chat, as entradas de lorebook e mais. Use o **Preset Editor** (editor de presets) para montar um e depois atribua-o a um chat.

Os presets montam o prompt inteiro a partir das Sections nos chats de **Roleplay**. Os chats de **Conversation** e **Game** também usam um preset, mas só para um texto de prompt: o prompt de Conversation ou de Game (os campos **Conversation Mode** e **Game Mode** no editor), mais os **Parâmetros**. Esse é o **Preset** que você escolhe ao iniciar um Conversation. Veja [Chats de Conversation e Game](#conversation-and-game-chats). Os presets não precisam de chave de API, mas você ainda precisa de uma conexão funcionando para enviar o prompt. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

## Atribuir um preset a um chat

Um preset não faz nada até um chat usá-lo. Em um chat de **Roleplay**, você pode atribuir um preset em um de dois lugares. Para criar seu próprio preset, veja [Criar um preset](#create-a-preset).

Pelo painel **Presets**:

1. Abra o chat.
2. No painel **Presets**, encontre a linha de um preset. No computador, aponte o mouse para a linha para mostrar os botões dela.
3. Clique no botão de marca de seleção **Assign to chat** (atribuir ao chat). Uma marca de seleção mostra que o preset está em uso. Clique de novo para desfazer a atribuição.

Por **Configurações do chat**:

1. Abra o chat e depois **Configurações do chat**.
2. Encontre **Preset de prompt** e escolha um preset no menu suspenso.

Se o preset tiver variáveis, a janela **Configurar as variáveis do preset** abre. Veja [Variáveis de preset](preset-variables.md). Trocar de preset limpa as escolhas de variáveis feitas antes.

<a id="create-a-preset"></a>

## Criar um preset

1. Abra **Biblioteca → Presets**. A Biblioteca fica à direita.
2. Clique em **Novo preset**. Um preset novo, ainda não salvo, abre como uma página.
3. Digite um **Name** (nome). Ele é obrigatório. Acrescente uma **Description** (descrição), se quiser.
4. Clique em **Salvar** no topo. Nada é salvo antes disso. O preset abre no **Editor de presets** com a ordem padrão de prompts.
5. Monte o prompt em **Ordem dos prompts**, à esquerda.
6. Clique em **Save** (salvar), no canto superior direito.

O editor não salva sozinho. Clique em **Save** depois de cada mudança. Se você sair com edições não salvas, um aviso oferece **Keep editing** (continuar editando), **Discard** (descartar) e **Save & close** (salvar e fechar).

Para exportar um preset, abra o menu **⋯** no topo e escolha **Exportar**. Marinara pede para você salvar antes, se houver edições não salvas. Para gerar um arquivo que o SillyTavern possa importar, escolha **Exportar para SillyTavern** no mesmo menu. Veja [Exportar para SillyTavern](#export-for-sillytavern). Para excluí-lo, abra o menu **⋯** no topo e escolha **Excluir preset**. No layout clássico, a exportação é o ícone de seta para cima (dica **Exportar o preset**) e a exclusão é o ícone de lixeira.

<a id="export-for-sillytavern"></a>

### Exportar para SillyTavern

**Exportar para SillyTavern** salva o preset como um preset de chat-completion do SillyTavern. Importe-o no painel **AI Response Configuration** do SillyTavern. O arquivo mantém:

- a ordem dos prompts, o papel de cada prompt, seu estado ativado ou desativado e as injeções por profundidade,
- o envelopamento XML ou Markdown, escrito no texto do prompt. Um grupo vira um prompt de abertura e outro de fechamento em volta dos seus prompts,
- os marcadores de Personagem, Persona, World Info, Exemplos de chat e Histórico do chat, como marcadores próprios do SillyTavern,
- as variáveis do preset, como `{{POV}}`, preenchidas com a escolha padrão do preset,
- a temperatura, Top P, Top K, Min P, as penalidades e o preenchimento prévio do assistente,
- os scripts de regex vinculados ao preset.

Os marcadores para os quais o SillyTavern não tem lugar, como Resumo do chat, Recuperação de memórias e dados de agentes, ficam de fora. **Exportar** (o arquivo próprio do Marinara) mantém tudo.

## A página Presets

**Biblioteca → Presets** lista os seus presets em uma tabela com as colunas **Descrição**, **Seções**, **Autor**, **Padrão** e **Atualizado**. No topo ficam **Importar** (carregar um arquivo `.json`) e **Novo preset**. **Todos** / **Padrões** filtra a lista, **Tags** ao lado da busca mostra apenas os presets com as tags que você escolher (os presets importados recebem **Importados** e a origem deles, como **ST**), **Lista** / **Galeria** muda a visualização, e o menu de ordenação oferece **Editados recentemente**, **A a Z**, **Z a A** e **Minha ordem**. Clique em um preset para abri-lo.

Para organizar presets:

- **⋯** no fim de uma linha (ou um clique com o botão direito na linha) oferece **Duplicar**, **Mover para uma pasta**, **Exportar**, **Exportar para SillyTavern**, **Selecionar** e **Excluir**. **Duplicar** cria uma cópia editável e a abre; é assim que você personaliza um preset embutido. O preset padrão não pode ser excluído.
- Arraste uma linha para cima ou para baixo de outra para definir a sua própria ordem. O menu de ordenação muda para **My order**.
- **Nova pasta** (o ícone de pasta ao lado do título) agrupa presets. Arraste um preset para uma pasta, ou use **Mover para uma pasta**.
- **Excluir** move um preset que você criou para **Recently deleted**, com **Desfazer** na mensagem de confirmação. Restaure-o ali em até 30 dias. Excluir um preset embutido restaura os padrões dele. Veja [Excluídos recentemente](../chats/managing-chats.md#recently-deleted).
- **Selecionar** (o ícone de marca de seleção ao lado do título) permite escolher vários presets e depois usar **Mover para uma pasta**, **Exportar** (um único `marinara-presets.zip`) ou **Excluir** na barra inferior.

Os scripts de regex têm uma página própria, [Biblioteca → Scripts de regex](../extending/regex-scripts.md), assim como as ferramentas personalizadas, [Biblioteca → Ferramentas personalizadas](../extending/custom-tools.md).

## No layout clássico: o painel Presets

O painel tem quatro abas: **Prompts**, **Regexes**, **Ferramentas** e **Configurações de chat**. Cada aba tem a mesma fileira de botões no topo e um campo de busca. Na aba **Prompts**, use **Criar preset** para criar um preset, **Importar preset** para carregar um arquivo `.json` ou **Selecionar presets** para exportar ou excluir vários de uma vez; **Selecionar todos os presets** marca todos os presets que a busca mostra. A aba **Regexes** guarda os scripts de regex; veja [Scripts de regex](../extending/regex-scripts.md#manage-your-scripts). A aba **Ferramentas** guarda as ferramentas personalizadas; veja [Ferramentas personalizadas](../extending/custom-tools.md). A aba **Configurações de chat** guarda as configurações de chat; veja [Configurações de chat](../chats/settings-profiles.md#the-chat-setups-tab).

- **Search presets** (buscar presets) filtra a lista.
- O menu de ordenação oferece **Manual order** (ordem manual), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Most tokens** (mais tokens) e **Fewest tokens** (menos tokens). A contagem inclui apenas o texto das seções ativadas, ou seja, as instruções que o preset sempre envia. Seções marcadoras, como personagem, lorebook e histórico do chat, são preenchidas para cada chat e ficam fora da contagem. Cada linha mostra a estimativa. Com **Manual order**, arraste uma linha, ou pressione <kbd>Alt</kbd>+<kbd>Up</kbd> ou <kbd>Alt</kbd>+<kbd>Down</kbd> em uma linha selecionada. Em uma tela sensível ao toque, mantenha uma linha pressionada para pegá-la.
- **New folder** (nova pasta) agrupa os presets. Arraste um preset para uma pasta, e dê um duplo clique ou um toque duplo em uma pasta para renomeá-la. Pastas podem conter outras pastas: veja [Pastas dentro de pastas](../characters/library-organization.md#folders-inside-folders).

Cada linha mostra o nome, o formato de envelopamento, a quantidade de seções e o autor. O selo **DEFAULT** marca o preset padrão. Clique em uma linha para abri-la.

## As páginas do Preset Editor

A coluna esquerda do editor lista as páginas do preset em **Preset** e, abaixo delas, **Ordem dos prompts**, a lista das suas seções. Clique em uma página ou seção para abri-la à direita. No celular, o editor abre uma lista das mesmas páginas; **Visão geral** se chama **Detalhes** ali. No layout clássico, as páginas são abas no topo, e **Ordem dos prompts** é a aba **Seções**.

| Página | Conteúdo |
| --- | --- |
| **Overview** (visão geral) | Nome, descrição, formato de envelopamento e autor. |
| **Prompts dos modos** | Os prompts de modo dos chats de Conversation e Game e as **Configurações da história do jogo**. A aba **Prompts** do layout clássico. |
| **Variáveis** | As variáveis do preset. Veja [Variáveis de preset](preset-variables.md). |
| **Prompts** | Os prompts de modo dos chats de Conversation e Game. |
| **Regex** | Os scripts de regex vinculados a este preset e o **Scoped regex default** (padrão de regex com escopo). Veja [Scripts de regex](../extending/regex-scripts.md). |
| **Ordem dos prompts** | A estrutura do prompt, montada com blocos e marcadores. Veja [Seções e marcadores](#sections-and-markers). |

### Visão geral

- **Name** é o título no painel **Presets**.
- **Description** é um resumo curto.
- **Formato de envelopamento** controla como as seções são formatadas (veja [Formatos de envelopamento](#wrap-formats)).
- **Author** (autor) é um nome opcional de quem criou o preset, útil quando você compartilha um preset.
- **Tags** organiza os presets para o filtro **Tags** na página Presets. Digite uma tag e pressione Enter, ou clique no **×** de uma tag para removê-la.

Dois cartões somente leitura mostram as contagens de **Sections** e **Groups**.

### Prompts dos modos

- **Conversation Mode** é uma caixa de texto para o prompt de Conversation deste preset. Deixe vazia para usar o prompt integrado.
- **Roleplay Mode** não é editável aqui. O Roleplay usa o prompt montado a partir das suas **Sections**.
- **Game Mode** é uma caixa de texto para o prompt de Game deste preset. Deixe vazia para usar o prompt integrado.
- **Configurações da história do jogo** leva um estilo de história, violência e limites de conteúdo ao Game Mode. Veja [Configurações da história do jogo](#game-story-settings).

<a id="game-story-settings"></a>

#### Configurações da história do jogo

Um preset pode incluir um estilo de história, um nível de violência e limites de conteúdo para o Game Mode, para que você não precise defini-los em cada jogo. Veja [Estilo da história, violência e limites de conteúdo](../game/story-settings.md#story-style-violence-and-content-boundaries).

1. Em **Prompts dos modos**, em **Configurações da história do jogo**, ative **Levar as configurações da história para jogos que usam este preset**.
2. Escolha um **Estilo da história** e um nível de **Violência**. **Seguir a classificação** mantém a violência de cada jogo no padrão da classificação dele.
3. Opcional: escreva **Limites de conteúdo**, um por linha.
4. Clique em **Save** (salvar).

Quando você escolhe o preset para um jogo, na página de configuração ou em **Configurações do chat → Preset de prompt**, o jogo recebe o estilo da história e a violência do preset. Os limites do preset são acrescentados aos que o jogo já tem, então nenhum limite do próprio jogo é removido. Edições posteriores no preset não mudam os jogos que já o escolheram. A configuração é mantida quando você duplica, exporta ou importa o preset.

## Editar Marinara's Universal Preset

**Marinara's Universal Preset** é o preset embutido, marcado como **Embutido** no painel **Presets**. Abra-o e edite-o como qualquer outro preset. Suas edições são mantidas quando você atualiza Marinara.

Para desfazer suas edições, restaure a versão embutida:

1. Abra o preset. Quando ele estiver diferente da versão embutida, um ícone de seta circular (dica **Restaurar padrões**) aparece na barra superior.
2. Clique nele e depois em **Restaurar padrões** para confirmar. Suas edições salvas e não salvas no preset são substituídas.

Excluir o preset pelo painel **Presets** também restaura os padrões em vez de removê-lo, então os chats que o usam continuam com ele.

Quando uma atualização traz uma nova versão do preset, Marinara só a aplica se você não tiver editado o preset. Se tiver, as suas edições são mantidas, e **Restore defaults** substitui o seu preset pela nova versão.

O preset fornece texto de prompt, mas nenhum parâmetro de geração, então a página **Parâmetros** não tem configurações. As configurações antigas de amostragem, raciocínio, formatação e tokens salvas nele são ignoradas, e no lugar delas valem as configurações da sua conexão, as substituições do chat e os padrões do aplicativo.

<a id="sections-and-markers"></a>

## Seções e marcadores

**Ordem dos prompts** é onde você monta o prompt. As seções são montadas de cima para baixo.

1. Clique em **Adicionar seção**.
2. Escolha **Prompt block**, um marcador ou uma seção de agente. A lista é agrupada pelo que cada seção insere, e o campo de busca encontra uma seção pelo nome ou pela descrição. **In preset** (no preset) mostra o que o preset já contém.

Um **Prompt block** é um texto que você escreve: instruções de sistema, regras de tom, qualquer coisa que você queira em todo prompt. Um marcador não tem texto próprio. Marinara o preenche com o conteúdo atual do chat quando envia o prompt.

| Marcador | O que insere |
| --- | --- |
| **Character Info** | Os detalhes do card de personagem ativo. |
| **Persona** | Os detalhes da sua persona ativa. |
| **Chat History** | As mensagens do chat. |
| **Histórico recente** | Mensagens recentes de **Histórico do chat**. Veja [Dividir o histórico com Recent History](#split-the-history-with-recent-history). |
| **Chat Summary** | O resumo compilado do chat. |
| **Older Summaries** (resumos antigos) | Os resumos antigos que **Semantic retrieval** recupera para uma resposta, retirados de **Chat Summary**. Veja [Mover resumos recuperados com Older Summaries](#move-recalled-summaries-with-older-summaries). |
| **Dialogue Examples** | Os diálogos de exemplo do personagem. |
| **Lorebook Marker (All)** | Todas as entradas de lorebook ativas. |
| **Lorebook Marker (Before)** | As entradas de lorebook configuradas para ir antes. |
| **Lorebook Marker (After)** | As entradas de lorebook configuradas para ir depois. |
| **Recuperação de memórias** | As lembranças que a [Recuperação de memórias](../agents/memory.md) encontra para cada resposta. Sem este marcador, elas ficam logo antes do histórico do chat. |

A linha de um marcador mostra o selo **MARKER**. Não é possível digitar na maioria dos marcadores. Use **Lorebook Marker (All)**, a menos que você queira dividir as entradas de lorebook entre antes e depois.

Cinco marcadores mais raros:

- **Current scene summary** e **Recalled scenes** posicionam os resumos que o Advanced Memory Recall cria. Sem um marcador **Recalled scenes**, eles aparecem antes do histórico do chat. Veja [Advanced Memory Recall](../agents/advanced-memory.md#preset-placement).
- **Resumos públicos dos outros** posiciona os Resumos públicos dos outros personagens em um chat de Roleplay em grupo no modo Individual com **Resumos públicos dos outros** ativado. Coloque-o ao lado de **Character Info** ou **Persona** para manter as descrições dos personagens juntas. Sem esse marcador, ou com ele oculto, os resumos ficam logo depois da primeira mensagem de sistema. Veja [Chats em grupo](../chats/group-chats.md).
- **Current Wardrobe** posiciona a nota que diz o que cada personagem está vestindo neste chat. Sem esse marcador, ela vai logo depois do histórico do chat. Oculte o marcador para deixar a nota de fora. Veja [Criando e editando personagens](../characters/creating-and-editing-characters.md).
- **Cards por macro de ID** posiciona os cards de personagem que você puxa para um prompt digitando o ID do card de um personagem entre chaves duplas. Sem esse marcador, eles vão para a posição padrão. Veja [Macros de prompt](macros.md).

Sem um marcador **Dialogue Examples** ativado, os diálogos de exemplo preenchidos são acrescentados ao **Character Info** depois do cenário, no formato de envelopamento do preset. Acrescente o marcador para escolher a posição. Marinara nunca os inclui duas vezes.

Se o seu chat tiver lorebooks ativos, mas o preset não tiver marcador de lorebook, um aviso diz: "Add a lorebook marker when this preset should receive active lorebook entries." Acrescente um marcador para que as entradas cheguem ao modelo. Veja [Visão geral dos lorebooks](../lorebooks/overview.md).

Se você tem agentes personalizados com "inject as section" ativado, o menu de adição mostra **Seções de agentes**. Cada uma insere a saída mais recente daquele agente, e você pode acrescentar as suas próprias instruções em volta dela.

### Editar uma seção

1. Clique no nome ou na seta de uma seção para expandi-la.
2. Mude o **Name** ou o papel dela (**System**, **User** ou **Assistant**).
3. Em um **Prompt block**, edite **Content** (conteúdo). Ele aceita [macros](macros.md).
4. Clique em **Save**, no canto superior direito.

Os controles da linha:

- **Duplicate** (duplicar) copia a seção.
- O ícone de olho liga ou desliga a seção.
- **Delete** (excluir) remove a seção.
- Para reordenar, arraste pela alça, use as setas para cima e para baixo, ou pressione e segure em uma tela sensível ao toque.

### Grupos

Um grupo envolve várias seções em um só contêiner.

1. Em **Ordem dos prompts**, clique em **Grupos** e depois em **Novo grupo**.
2. Clique no nome do grupo para renomeá-lo.
3. Expanda uma seção e escolha o grupo no menu suspenso **Group** dela.

Com **XML**, um grupo vira uma marcação pai. Com **Markdown**, ele vira um título. Excluir um grupo não exclui as seções dele. Elas só deixam de ter grupo. As seções permanecem, mas deixam de pertencer a um grupo.

### Posição e profundidade

Cada seção tem uma **Position** (posição) no editor dela.

- **Ordered (in sequence)** (em sequência) coloca a seção onde ela está na lista. Essa é a escolha normal.
- **Depth (from end of chat)** (a partir do fim do chat) coloca a seção um número definido de mensagens acima do fim do chat, usando o número **Depth** (profundidade). Uma profundidade de 0 coloca a seção depois da última mensagem. Use para lembretes que o modelo deve ver perto das mensagens mais recentes. Com **Pós-processamento de mensagens** em **Merge same-role messages** (o padrão), uma seção de Sistema posicionada dessa forma, ou depois de **Chat History**, é enviada dentro da mensagem que a antecede, seja ela sua ou da IA.

<a id="wrap-formats"></a>

## Formatos de envelopamento

**Formato de envelopamento**, na página **Overview**, define como cada seção é envelopada.

| Formato | Resultado |
| --- | --- |
| **XML** | Cada seção fica entre marcações. Os grupos viram marcações pai. Este é o padrão. |
| **Markdown** | Cada seção ganha um título. Os grupos viram títulos de nível mais alto. |
| **NONE** | Nenhum envelopamento. O conteúdo é enviado como foi escrito. |

XML serve para a maioria dos modelos. Teste os outros só se um modelo responder melhor sem marcações.

Para enviar um único **Prompt block** sem a marcação ou o título dele, expanda o bloco e ligue **Send without wrapper** (enviar sem envelopamento). A marcação de um grupo ainda pode ficar em volta dele, então, para enviar o bloco sem nenhuma marcação ou título, tire-o também do grupo. Os marcadores sempre mantêm o envelopamento, e o botão liga/desliga fica oculto quando o formato é **NONE**.

<a id="conversation-and-game-chats"></a>

## Chats de Conversation e Game

Esses chats não montam o prompt a partir das Sections. Eles usam um único prompt de modo, tirado do campo **Conversation Mode** ou **Game Mode** do preset, ou o prompt embutido quando esse campo está vazio. O seletor **Preset** na tela Novo Conversation faz essa escolha, e você pode mudá-la depois nas Configurações do chat. Em **Configurações do chat**, a seção **Preset de prompt** tem um menu suspenso **Prompt source** (origem do prompt) com os seus presets. Ele começa em **Default conversation prompt** ou **Default game prompt**, ou mostra **No presets available** quando você não tem nenhum. No painel **Presets**, o botão de atribuir mostra "Prompt presets are not available in conversation mode."

Abaixo do menu suspenso, um selo mostra de onde vem o prompt.

| Selo | Significado |
| --- | --- |
| **Default** | O prompt integrado. |
| **Preset** | O prompt do preset escolhido. |
| **Style** | O prompt do estilo de prompt do GM selecionado. Só em chats de Game. |
| **Custom** | Uma edição local, só para este chat. Ela prevalece sobre todas as outras. |

A caixa de texto mostra o prompt em uso. Edite-a para criar uma cópia local deste chat. Se o seu texto for idêntico ao do preset ou ao padrão, Marinara o considera não personalizado. Enquanto existe uma edição personalizada, aparece um ícone de redefinir (dica **Reset to default prompt**).

Os chats de Game acrescentam mais controles. **Story style**, **Violence**, **Content boundaries** e **Rating guidelines** (Diretrizes da classificação) definem o que a história do jogo pode conter. Veja [Mudar durante um jogo](../game/story-settings.md#change-them-during-a-game). Outros dois moldam o prompt. **GM prompt style** (estilo de prompt do GM) substitui só o prompt de Game, e uma edição local do chat ainda prevalece. **Extra instructions** (instruções extras) acrescenta texto ao prompt de Game, até 2000 caracteres, como "Write in the style of Terry Pratchett."

<a id="order-sections-for-prompt-caching"></a>

## Ordenar seções para o cache de prompts

O cache de prompts permite que um serviço reutilize o começo de um prompt que já leu, para que chats longos custem menos e respondam mais rápido. O serviço só reutiliza o prompt até o primeiro texto que mudou desde a última mensagem. Por isso, mantenha o texto que não muda perto do início e coloque o texto que muda com frequência no fim do prompt. A cobrança e os tamanhos mínimos de cache dependem do provedor e do modelo.

Textos que costumam mudar de uma mensagem para a outra:

- **Memórias recuperadas.** Por padrão, elas vêm antes do histórico do chat, então, quando mudam, o serviço não consegue reutilizar o histórico em cache. Para posicioná-las, adicione um marcador **Recuperação de memórias** ao preset. Arraste-o para baixo de **Histórico do chat**, ou defina sua **Posição** como **Profundidade (a partir do fim do chat)** para colocá-lo dentro do histórico. As respostas seguem as memórias mais de perto quando o modelo as lê antes da história, e é por isso que elas vêm antes do histórico por padrão.
- **Resumos recuperados.** Os resumos que **Semantic retrieval** recupera mudam do mesmo jeito. Um marcador **Older Summaries** os move para baixo do histórico. Veja [Mover os resumos recuperados com Older Summaries](#move-recalled-summaries-with-older-summaries).
- **Detalhes que mudam durante a história**, como entradas de lorebook ou seções de agentes. Coloque-os entre **Chat History** e **Recent History**. Veja [Dividir o histórico com Recent History](#split-the-history-with-recent-history).
- **Blocos de decisão e variáveis de preset.** Uma ramificação de decisão alterada, ou um valor de variável que uma decisão muda, impede a reutilização a partir daquele ponto. Uma parte anterior que não mudou ainda pode ser reutilizada. Veja [Blocos de decisão e cache de prompts](#decision-blocks-and-prompt-caching).
- **Histórico do chat cortado.** Quando **Limit context messages** (limitar as mensagens de contexto) descarta a mensagem mais antiga a cada turno, o começo do histórico muda a cada turno. Veja [Descartar mensagens antigas em etapas](generation-parameters.md#drop-old-messages-in-steps).

Em uma conta direta da Anthropic com **Enable prompt caching** (ativar o cache de prompt) ligado, Marinara marca o fim do prompt de sistema e uma mensagem do chat que fica **Cache depth** (profundidade do cache) mensagens antes da mais recente (5 por padrão). Uma mudança antes do histórico pode invalidar o limite do sistema e o histórico posterior. Uma mudança depois do limite marcado no histórico pode preservar a parte em cache. Quando o chat tem um resumo, uma terceira marca fica logo antes de **Past Events**: o turno que salva um novo resumo reenvia Past Events e o histórico, enquanto o prompt de sistema anterior continua sendo lido do cache. Os modelos Claude do OpenRouter recebem a mesma marca. Veja o [guia de cache de prompts da Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) ou o [guia de cache de prompts da OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching) atual do provedor.

<a id="decision-blocks-and-prompt-caching"></a>

### Blocos de decisão e cache de prompts

Uma seção pode conter um bloco de decisão, `{{#if decision:"..."}}`, para que essa parte só seja enviada quando uma declaração sobre o chat for verdadeira. Veja [Consultar o modelo de decisão](conditional-prompts.md#asking-the-decision-model).

Coloque os blocos de decisão que mudam com frequência no fim do prompt, como nas instruções pós-histórico ou em uma nota do autor perto do fim. Mantenha uma decisão perto do início só quando a resposta dela raramente muda. As opções de variáveis de preset funcionam do mesmo jeito, porque seu texto é inserido onde `{{name}}` aparece. O cache de respostas do próprio Marinara, que reutiliza respostas de decisão em uma regeneração, é separado do cache de prompts do provedor. Veja [Reutilização de respostas](conditional-prompts.md#answer-reuse).

As declarações em seções e grupos desativados nunca são perguntadas e não contam para **Decision statements per turn** (declarações de decisão por turno).

## Conferir o que a IA recebeu

**Peek prompt** mostra o prompt montado por inteiro para uma mensagem. É o jeito mais rápido de investigar uma resposta estranha. Veja [Peek Prompt: veja o que a IA recebeu](../chats/peek-prompt.md).

<a id="split-the-history-with-recent-history"></a>

## Dividir o histórico com Recent History

**Recent History** insere as mensagens mais recentes do chat na sua posição na lista, e **Chat History** insere as mais antigas. As seções que você coloca entre os dois marcadores ficam entre as mensagens mais antigas e as mais recentes. Use para detalhes que mudam durante a história, como o local da cena ou quem está presente. Detalhes que nunca mudam ficam acima de **Chat History**.

1. Em **Ordem dos prompts**, clique **Adicionar seção**, depois **Histórico recente**. Fica logo após **Histórico do chat**.
2. Expanda e ajuste **Mensagens recentes** (padrão 4).
3. Arraste as seções que mudam, como um **Lorebook Marker** ou uma seção de agente, para entre **Histórico do chat** e **Histórico recente**.
4. Clique em **Save** (salvar).

O modelo lê detalhes perto das mensagens novas e os lembra melhor. As antigas ficam iguais e o cache reutiliza. Com Claude e cache, o ponto fica no fim das antigas.

- **Máximo de mensagens** de **Histórico do chat** conta as duas partes. Vazio envia tudo.
- Com menos que **Mensagens recentes**, todas vão a **Histórico recente**.
- Uma seção com **Depth (from end of chat)** conta apenas mensagens do chat. Uma profundidade maior que **Recent messages** coloca a seção entre as mensagens mais antigas e impede que o cache as reutilize.
- Sem **Histórico do chat**, envia tudo. **Histórico recente** acima dele ou uma segunda cópia não envia nada. A linha avisa em cada caso.
- Com **XML**, antigas em `<chat_history>`, novas em `<recent_history>`, última em `<last_message>`.
- Versões antigas não conhecem **Histórico recente** e podem recusar o preset na importação.

<a id="move-recalled-summaries-with-older-summaries"></a>

## Mover resumos recuperados com Older Summaries

Em um chat de Roleplay longo com **Semantic retrieval** ativado, uma resposta recebe os resumos mais recentes e, além deles, os mais antigos que combinam com o que está acontecendo agora. Sem este marcador, **Chat Summary** contém os dois tipos. Com ele, **Chat Summary** mantém os resumos recentes, e **Older Summaries** insere os recuperados na sua posição. Veja [Semantic retrieval](../agents/memory.md#semantic-retrieval).

Esta ordem funciona bem:

1. **Chat Summary**: os resumos recentes, logo antes das mensagens que vêm depois deles.
2. **Chat History**: as mensagens antigas.
3. **Older Summaries**: resumos antigos que combinam com o que está acontecendo agora.
4. Marcadores de lorebook e outras seções que mudam.
5. **Recent History**: as mensagens mais novas.

Os resumos recuperados podem mudar a cada mensagem. Depois de **Chat History**, eles deixam de manter o histórico fora do cache de prompts.

Para adicionar o marcador, clique em **Add section** e depois em **Older Summaries**. Ele fica logo antes de **Recent History**. Sem **Recent History**, fica logo depois de **Chat Summary**, e você pode arrastá-lo para baixo.

- A quantidade de resumos recentes e recuperados vem dos controles deslizantes em **Semantic retrieval** no painel **Chat Summary** do chat.
- Com **Semantic retrieval** desativado ou sem uma fonte de embeddings, todos os resumos ficam em **Chat Summary** e o marcador não envia nada.
- Com o marcador oculto, os resumos recuperados voltam para **Chat Summary**.
- Com Advanced Memory ativado, o marcador não envia nada, porque Advanced Memory posiciona os resumos por conta própria.
- Só o primeiro **Older Summaries** de um preset é usado.
- **Peek prompt** mostra onde cada resumo ficou sob o selo **Exact Text Model Request**. Sua **Live preview** não recupera nada, então todos os resumos ficam em **Chat Summary** nela.
- Versões antigas do Marinara não conhecem **Older Summaries** e podem recusar um preset que o contenha ao importar.

## Guias relacionados

- [Variáveis de preset](preset-variables.md)
- [Macros de prompt](macros.md)
- [Parâmetros de geração](generation-parameters.md)
- [Configurações de chat](../chats/settings-profiles.md)
- [Visão geral do painel Chat Settings](../chats/chat-settings.md)
- [Peek Prompt: veja o que a IA recebeu](../chats/peek-prompt.md)
