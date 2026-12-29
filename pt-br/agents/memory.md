# Memory Recall e resumos do chat

Todo modelo de IA só consegue ler uma quantidade limitada de texto de cada vez, chamada de janela de contexto. Em um chat longo, as mensagens mais antigas saem dessa janela e a IA esquece o que aconteceu. Marinara Engine (chamado de Marinara daqui em diante) tem várias formas de trazer esse histórico de volta. Este guia mostra como ativar cada uma e o que fazer quando ela não funciona.

## Qual recurso de memória usar?

Comece pelo **Memory Recall**. Ele funciona sem nenhuma configuração extra, porque a **Busca própria do Marinara** roda no seu computador (exceto nas versões Lite e no Android). Acrescente os resumos quando os chats ficarem muito longos.

| Recurso | O que ele faz | Funciona em |
| --- | --- | --- |
| **Memory Recall** | Procura, nas mensagens antigas que não cabem mais no prompt, os trechos relacionados ao que você acabou de dizer e os acrescenta. | Todos os modos |
| **Summaries** (Roleplay) | Substitui as mensagens antigas por recapitulações curtas. | Roleplay |
| **Summaries** (Conversation) | Resume cada dia e depois cada semana. Sempre ativado. | Conversation |
| [**Advanced Memory Recall**](advanced-memory.md) | Gerencia em conjunto o histórico atual, os resumos de cena e os trechos recuperados. Opcional e usado no lugar do Memory Recall. | Roleplay e Game Mode |

O Memory Recall e os resumos fazem trabalhos diferentes e podem rodar juntos. O Memory Recall e o Advanced Memory Recall não podem, então são uma única escolha em **Configurações do chat → Recuperação de memórias**: **Memória** pode ser **Desativada**, **Simples** ou **Avançada**.

- **Simples** é o Memory Recall: recupera mensagens antigas relacionadas e as acrescenta ao prompt.
- **Avançada** é o Advanced Memory Recall: cria e atualiza memórias para roleplays longos. Só aparece em Roleplay e Game Mode. Os chats de Conversation oferecem **Desativada** e **Simples**.
- **Desativada** não recupera nada.

Trocar a opção mantém as memórias preparadas por qualquer uma delas. O Game Mode tem o Memory Recall e, se você quiser, o Advanced Memory Recall (veja [No Game Mode](advanced-memory.md#in-game-mode)). Ele não tem um recurso de resumo próprio.

Os agentes baixáveis [Long-Term Memory](built-in-agents.md#long-term-memory) e [Memory Nag](built-in-agents.md#memory-nag) são pacotes separados com seus próprios cofres de memória.

## Memory Recall

O Memory Recall usa embeddings. Um embedding é uma impressão digital numérica do significado de uma mensagem. Marinara guarda as mensagens antigas em pequenos grupos chamados de blocos. Ele compara a impressão digital da sua nova mensagem com as impressões digitais guardadas e acrescenta ao prompt os blocos mais parecidos.

### Ativar o Memory Recall

1. Abra um chat e clique em **Configurações do chat**.
2. Localize a seção **Memory Recall**.
3. Defina **Memória** como **Simples**.

A configuração vale para cada chat. Ela começa em **Simples** nos chats de Conversation e nos chats de Roleplay ou Game que têm uma cena ativa. Nos outros chats, ela começa em **Desativada**.

Enquanto **Memória** não estiver em **Simples**, Marinara não cria blocos novos para o chat, a menos que um dos agentes personalizados dele os leia. Os blocos que já existem são mantidos. Quando você escolhe **Simples**, Marinara recupera o atraso em segundo plano e cria blocos com as mensagens escritas nesse meio-tempo. Você pode continuar conversando. Em um chat longo, isso leva um momento. Se você usa uma conexão para embeddings, essas mensagens antigas são então enviadas a esse serviço.

Se não funcionou: o Memory Recall precisa de uma fonte de embeddings (próxima seção). Se você não definir nenhuma, Marinara usa a **Busca própria do Marinara**, então a maioria das pessoas pode pular essa seção. Confira se a seção **Memory Recall** aparece. Algumas versões em contêiner, conhecidas como Marinara Lite, desativam o recurso por completo.

<a id="set-the-embedding-source-optional"></a>

### Definir a fonte de embeddings (opcional)

O Memory Recall precisa de um modelo que crie as impressões digitais. Se você não definir nada, Marinara usa a **Busca própria do Marinara** (veja abaixo), que é a resposta simples para a maioria das pessoas. Para usar um serviço, defina-o em uma conta, não nas configurações do chat.

Antes de começar: você precisa de uma conexão que ofereça embeddings. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Abra **Conexões** e clique no modelo para abrir **Editar modelo**.
2. Clique em **Mais** e localize **Busca semântica (embeddings)**.
3. Digite o nome de um modelo de embeddings, por exemplo `text-embedding-3-small`.
4. Opcional: defina **Embedding endpoint URL** (URL do endpoint de embedding) para mudar o endereço.
5. Opcional: use **Embedding provider** (provedor de embeddings) para emprestar a chave e o endereço de outra conexão. **Same as this provider** (o mesmo deste provedor) mantém os desta conexão.

Alguns serviços não oferecem embeddings. Nesse caso, Marinara pede que você escolha uma conexão dedicada a embeddings, como uma compatível com OpenAI, a Google ou o modelo embutido.

Para usar uma só fonte em todo lugar, escolha-a para a tarefa **Embeddings** na aba **Tarefas** de **Conexões** (**Tarefas ›** abaixo de **Modelo principal**). As conexões sem um modelo de embeddings próprio passam a usá-la. A configuração própria de uma conexão continua tendo prioridade.

Sem uma conexão de embeddings e sem um padrão em **Embeddings**, Marinara recorre à **Busca própria do Marinara**: um modelo pequeno que ele baixa uma única vez, na primeira vez em que precisa dele, e executa no seu computador, sem chave de API. Ele não roda nas versões Lite nem no Android. Para obter resultados melhores, principalmente fora do inglês, baixe o modelo de embeddings embutido em **Biblioteca → Conexões → Neste dispositivo → Embeddings**. Ele roda no programa instalado pelo download do [Sidecar](../connections/local-model.md).

A mesma configuração alimenta a busca semântica dos lorebooks, então você a configura uma vez para os dois.

### Ver e gerenciar as memórias guardadas

1. Abra **Configurações do chat → Memory Recall**.
2. Clique em **Access memories for this chat** (acessar memórias deste chat). A janela **Memories for This Chat** (memórias deste chat) se abre. Com o Advanced Memory ativado, o visualizador fica dentro do painel lateral de Roleplay.

A janela mostra a quantidade de blocos guardados e uma contagem aproximada de tokens. Cada cartão de bloco mostra o período, a quantidade de mensagens, a hora de criação e um status.

| Status | Significado |
| --- | --- |
| **Vectorized** | A impressão digital foi criada e está pronta para a busca. |
| **Waiting for vector** | A impressão digital ainda está sendo criada. |
| **Embedding unavailable** | Nenhuma fonte de embeddings conseguiu criá-la. |

A barra de ferramentas tem ícones para exportar, importar, reconstruir e limpar as memórias.

- O ícone de lixeira de um bloco abre **Forget Memory** (esquecer memória). Confirme em **Forget**.
- O ícone de limpar tudo abre **Clear Memories** (limpar memórias). Confirme em **Clear**. Isso remove as memórias da recuperação, não as mensagens do chat.
- O ícone de atualizar reconstrói todos os blocos a partir das mensagens atuais. Use-o depois de trocar o modelo de embeddings.
- A exportação salva um arquivo `.marinara.json`. A importação aceita arquivos `.json` ou `.marinara` e os mescla com as memórias que já existem.

<a id="what-memory-recall-adds"></a>

### O que o Memory Recall acrescenta

Memory Recall recupera apenas mensagens que já não estão no prompt. Enquanto o chat inteiro cabe na janela de contexto, ele não acrescenta nada, porque a IA já lê todas as mensagens. Quando as mensagens antigas ficam de fora para que o prompt caiba, a recuperação passa a buscar nelas.

- Um bloco só é recuperado quando nenhuma das suas mensagens está no prompt.
- As lembranças recuperadas também ocupam espaço. Quando são acrescentadas, as mensagens mais antigas que ainda caberiam podem ficar de fora para abrir esse espaço. A recuperação também pode trazê-las de volta.
- As mensagens deixadas de fora pelo **Limite de mensagens de contexto** contam como fora do prompt.
- As lembranças importadas de outro chat podem ser recuperadas a qualquer momento.

Para permitir que a recuperação escolha qualquer mensagem anterior, ative **Recuperar mensagens do chat inteiro** que aparece abaixo de **Memória** enquanto ela está definida como **Simples**. As lembranças passam a repetir com frequência mensagens que já estão no prompt. As repetições custam tokens e, como as lembranças ficam antes do histórico do chat e mudam a cada turno, o cache de prompt do serviço não consegue reutilizar o histórico.

As lembranças recuperadas ficam logo antes do histórico do chat. Para posicioná-las você mesmo, adicione um marcador **Recuperação de memórias** ao preset do chat. Veja [Ordenar seções para o cache de prompts](../prompts/presets.md#order-sections-for-prompt-caching). Em um prompt de Conversation, a macro `{{memories}}` as posiciona.

A prévia ao vivo de [Espiar o prompt](../chats/peek-prompt.md) não executa o Memory Recall. Com a recuperação ativada, ela pode listar mais histórico do que uma resposta recebe.

### Como o Memory Recall se comporta

- Marinara cria blocos em segundo plano depois de cada resposta enquanto **Memória** estiver em **Simples**. Nos outros casos, só cria blocos quando o chat usa um [agente personalizado](custom-agents.md) que tem **Vectors/embeddings** e a fonte **Memórias recuperadas**.
- Um bloco só é criado depois de pelo menos 5 mensagens novas.
- Correspondências fracas são ignoradas, então a recuperação pode não trazer nada mesmo quando existem memórias. Só uma pequena parte do prompt é usada para as memórias recuperadas.
- Depois que você troca o modelo de embeddings, os blocos antigos deixam de corresponder. Reconstrua-os.
- Excluir as mensagens de um chat também exclui os blocos dele.

<a id="summaries-in-roleplay"></a>

## Resumos em Roleplay

Em Roleplay, a seção **Summaries** comprime as mensagens antigas em recapitulações curtas, chamadas de entradas de resumo. Cada entrada pode ser escrita pela IA ou por você, e cada uma pode ser ativada ou desativada.

Abra **Configurações do chat** e expanda **Summaries**, abaixo de **Lorebooks**. No computador, você pode abri-lo em uma janela própria. Veja [Abrir uma seção em uma janela própria](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window).

### Criar uma entrada de resumo

1. Em **Summary scope** (escopo do resumo), escolha **Last** para as mensagens mais recentes ou **Range** para um intervalo de mensagens.
2. Clique em **Generate** (gerar) para a IA escrever uma entrada, ou em **Write** (escrever) para digitar uma você mesmo.

Cada entrada mostra um título, o intervalo de origem ou a quantidade de mensagens, seu período na história, se houver, e uma estimativa de tokens. O período informa quando a entrada acontece na história, como "Dia 3, à noite". A IA o preenche quando o prompt de resumo pede um, e o prompt integrado pede. Você também pode defini-lo em **Editar**. Você pode ativá-la ou desativá-la, expandi-la, editá-la com **Edit** ou excluí-la com **Delete**. **Show Inactive** e **Hide Inactive** mudam o que a lista mostra. **Activate All** e **Deactivate All** ativam ou desativam todas as entradas de uma vez.

Para mudar várias entradas, marque-as (no computador, clique com Shift para selecionar um intervalo) e use **Enable selected** (ativar selecionadas) ou **Disable selected** (desativar selecionadas).

Se **Revisar as saídas dos agentes** estiver ativado, os resumos da IA esperam a sua aprovação. Veja [Aprovações de agentes e o Agent Suite](approvals-and-agent-suite.md).

### Automatic Summaries

O painel **Automatic Summaries** (resumos automáticos) mantém os resumos em dia enquanto você conversa.

1. Ative **Enabled** (ativado).
2. Defina em **Every** (a cada) quantas mensagens, suas e da IA, passam entre um resumo e outro. O padrão é 5. A faixa vai de 1 a 200.
3. Defina **Ler mensagens anteriores** como o número de respostas mais recentes da IA que um resumo espera. O padrão é 1: a resposta mais recente é resumida quando a próxima chega, então dar swipe nela nunca muda uma resposta que um resumo já cobre. 0 inclui a resposta mais recente. A faixa vai de 0 a 20.
4. Opcional: clique em **Resumir mensagens antigas** para resumir um chat antigo que nunca teve resumos. Aparece uma barra de progresso. Clique em **Stop** (parar) para encerrar antes do fim.

Cada resumo automático cobre apenas mensagens que nenhum resumo cobre ainda. A contagem começa depois da mensagem mais recente coberta por qualquer resumo, então, depois de **Resumir mensagens antigas** ou de um resumo que você mesmo fez, o próximo automático espera **A cada** novas mensagens. Em um chat sem resumos, o primeiro automático cobre só as mensagens mais recentes. Use **Resumir mensagens antigas** para o restante.

**Combinar resumos antigos automaticamente** fica desativado por padrão. Ative e defina **Quando houver mais de** (começa em 10, de 2 a 100). Quando um resumo automático novo ultrapassa esse número de resumos ativos fora de capítulos, todos menos o mais novo viram um **Capítulo**, usando seu **Prompt de combinação**. O capítulo guarda as mensagens que as entradas antigas cobriam, em ordem, e mostra a etiqueta **Capítulo** na lista. Os capítulos ficam como foram escritos: Combinações posteriores não alteram capítulos, evitando resumir eventos antigos repetidamente e perder detalhes. Só quando os próprios capítulos passam do mesmo número todos menos o mais novo são combinados, o que exige um chat longo. Isso ocorre logo após salvar o resumo, quando o bloco já muda, sem quebrar o cache outra vez. Se falhar, as entradas ficam intactas.

### Prompt, provedor e tamanho da saída do resumo

- **Summary Prompt** (prompt de resumo): clique em **Edit** para mudar as instruções que a IA usa. Clique em **Templates** (modelos) para gerenciar os prompts salvos com **New template** (novo modelo), **Duplicate**, **Edit** e **Delete**. Os modelos de prompt são globais: escolher um em um chat de Roleplay muda o prompt de todos os chats de Roleplay.
- **Summary Provider** (provedor de resumos): a conexão que escreve os resumos. Ele usa primeiro a sua conexão padrão dos agentes e, depois, a do próprio chat.
- **Maximum output size** (tamanho máximo da saída): o comprimento máximo de um resumo. O padrão é 4096 tokens. A faixa vai de 1 a 32768.

### Fontes de contexto

O que o modelo de resumo recebe além do prompt e das mensagens que resume, escolhido como as fontes de contexto de um agente. Toda requisição de resumo também lista pelo nome todos os personagens do chat, inclusive os que não estão na cena atual, para que o resumo use os nomes certos. Isso vale para **Gerar**, **Intervalo**, **Preencher** e Resumos automáticos; **Combinar** não recebe nada disso.

- **Characters** (personagens): os cards de todos os personagens do chat. **Public Face** (face pública) envia só o nome e o Public Face de cada um. Ativado por padrão, com **Face pública** selecionado.
- **Persona**: o card da sua persona, em **Public Face** ou **Full card** (card completo). Ativado por padrão, com **Face pública** selecionado.
- **Dados dos trackers**: o tracker no momento da última mensagem resumida, ou só as seções que você escolher, mais a data, a hora e o local sempre que mudaram nessas mensagens. Desativado por padrão.
- **Entradas de lorebook**: entradas sempre ativas e aquelas cujas palavras-chave aparecem em qualquer lugar das mensagens resumidas, seja qual for a profundidade de varredura do lorebook. Desativado por padrão.
- **Notas do autor**: as notas atuais do autor do chat. Desativado por padrão.

Como as opções de exibição abaixo, estas valem para todos os chats de Roleplay até você mudá-las em um chat. Então **Salvar como padrão** torna a escolha desse chat o padrão, e **Redefinir** volta a ele.

### Opções de exibição

- **Summary headers & present range**: identifica cada entrada no prompt da resposta com suas mensagens, período e título, por exemplo `Messages #40–#55 · Day 3 — The harbor`, e informa quais mensagens o prompt envia na íntegra. Essa linha fica no bloco `<context>` logo antes da mensagem mais recente, junto dos dados dos trackers, porque muda a cada mensagem. Desativado por padrão. Vale para todos os chats de Roleplay, a menos que você mude em um chat. Então **Salvar como padrão** torna a escolha desse chat o padrão, e **Redefinir** volta a ele.
- **Notas privadas**: permite que os resumos guardem fatos que só alguns personagens conhecem. Desativado por padrão, com **Salvar como padrão** e **Redefinir** como acima. Veja [Notas privadas](#private-notes).
- **Hide summarised messages**: esconde as mensagens originais assim que um resumo passa a cobri-las. Desativado por padrão.
- **Recent message tail**: mantém visível esta quantidade das mensagens mais recentes, mesmo com a ocultação ativada. O padrão é 10. Qualquer número inteiro a partir de 0 funciona. Com 0, todo o lote resumido fica oculto. Valores mais altos deixam os prompts maiores e mais caros.
- **Collapse hidden messages**: muda a aparência das mensagens ocultas na transcrição.

A cauda de mensagens recentes limita as mensagens resumidas. Uma mensagem resumida mais antiga que a cauda fica de fora do prompt na hora, antes mesmo que o próximo resumo a oculte. Uma mensagem mais antiga que ainda não é coberta por nenhum resumo continua sendo enviada, porque deixá-la de fora faria com que ela se perdesse. Quando há mensagens assim, Summaries mostra, abaixo de **Recent message tail**, quantas são. Clique em **Resumir mensagens antigas** para resumi-las.

Com **Drop old messages in steps** ativado (Configurações do chat → Parâmetros avançados), a cauda conta para trás a partir da mensagem mais recente coberta por um resumo, em vez da mensagem mais recente. As mensagens resumidas só saem do prompt no turno em que um novo resumo é salvo, então o início do histórico do chat permanece igual entre resumos e o cache de prompt continua reaproveitando-o. Veja [Descartar mensagens antigas em etapas](../prompts/generation-parameters.md#drop-old-messages-in-steps).

<a id="private-notes"></a>

### Notas privadas

Alguns fatos pertencem só a alguns personagens: um segredo, uma mentira que só quem mentiu conhece, uma cena que outro personagem perdeu. Com **Notas privadas** ativado, o modelo de resumo pode acrescentar esses fatos a uma entrada como notas privadas, cada uma indicando os personagens que os conhecem. Uma nota identifica os personagens pelo nome; um nome que não corresponde a nenhum personagem do chat é descartado, e uma nota sem nenhum nome conhecido também é descartada.

No prompt da resposta, cada personagem vê apenas as notas que o citam, depois do texto de resumo compartilhado, em um bloco por grupo de personagens, por exemplo `[Known only to Kaito: Kaito took the key from the desk.]`. Em um chat em grupo mesclado, os personagens que respondem juntos compartilham um só prompt: cada bloco aparece uma vez, marcado com os personagens que ele cita, e o modelo é informado de quem o conhece, em vez de o bloco ser mostrado só a esses personagens. As notas são associadas pelo nome do personagem, então dois personagens com o mesmo nome as compartilham. Os agentes que recebem o resumo do chat, o Advanced Memory e os embeddings do resumo nunca veem notas privadas. Um agente que edita o prompt da resposta lê esse prompt como está, notas incluídas.

Enquanto **Notas privadas** está ativado, o card **Prompt de resumo** ganha uma aba **Notas privadas**. Seu prompt informa ao modelo de resumo o que é privado e como escrever cada nota. O prompt embutido pede fatos na terceira pessoa, com uma fala curta que o personagem realmente disse quando ela mostra como ele fala, para que sua voz possa ser reproduzida depois. Selecione **Editar** para mudar o prompt no lugar, por exemplo para que cada personagem guarde uma lembrança em primeira pessoa; isso também funciona em um chat com um personagem. **Restaurar padrão** traz de volta o prompt embutido. O aplicativo acrescenta o formato da resposta depois do seu prompt, então editá-lo não pode prejudicar a leitura das notas. O prompt vale para todos os chats, e o prompt de importação de memória de longo prazo nunca o recebe.

Expanda uma entrada para ler as notas dela. Em **Edit**, altere o texto de uma nota, escolha quem a conhece, adicione uma nota com **Add private note** ou exclua uma. Uma entrada pode ter notas e nenhum texto de resumo.

Quando as entradas são combinadas, só o texto do resumo é encurtado. As notas passam sem alteração, cada uma identificada com a entrada de onde veio, como `Messages #12–#20 — The harbor`. Entradas com mais de 50 notas no total não podem ser combinadas. Exclua algumas notas primeiro.

Desativar **Private notes** interrompe as notas novas. As notas já salvas continuam nas entradas delas e continuam chegando aos personagens; exclua-as em **Edit** para removê-las. Com o Advanced Memory ativado, as respostas recebem os resumos pelo Advanced Memory, que usa só o texto compartilhado deles, então nenhum personagem recebe as notas privadas.

<a id="semantic-retrieval"></a>

### Recuperação semântica

Chats longos acumulam muitos resumos. Com **Recuperação semântica** ativada, uma resposta mantém os resumos mais recentes e recupera só os antigos que correspondem ao que acontece agora, em vez de enviar todos. Ela precisa de uma fonte de embeddings, a mesma que Memory Recall usa (veja [Definir a fonte de embeddings](#set-the-embedding-source-optional)). Com Advanced Memory ativado, ele cuida da recuperação de resumos e esta configuração não é usada.

- **Resumos recentes** são sempre mantidos.
- **Older summaries** define quantos resumos antigos uma resposta pode recuperar.
- **Limite de relevância** descarta resumos recuperados cuja correspondência é fraca demais.

Uma resposta recebe os dois tipos na seção **Resumo do chat** do preset, os recuperados primeiro. Para enviar os recuperados a outro lugar, por exemplo depois do histórico do chat, acrescente um marcador **Older Summaries** ao preset. Veja [Mover resumos recuperados com Older Summaries](../prompts/presets.md#move-recalled-summaries-with-older-summaries).

Para comparar resumos com a conversa, Marinara transforma cada um em um vetor (um embedding) e o salva com o chat. Enquanto Recuperação semântica está ativada, todo resumo recebe seu vetor logo depois de ser salvo ou editado, seja escrito por você, por Resumo automático, por um preenchimento ou por uma combinação. Abaixo dos controles deslizantes, Resumo do chat mostra quantos resumos têm um, por exemplo `12/15 summaries vectorized`, e qual modelo de embeddings os cria:

- **Vectorize N missing** cria os vetores que faltam agora. Use depois de ativar Recuperação semântica em um chat que já tem resumos.
- **Vetorizar tudo de novo** recria todos os vetores. Use depois que o modelo de embeddings mudar.

<a id="see-which-summaries-a-reply-used"></a>

### Ver quais resumos uma resposta usou

Em **Resumo do chat**, **Contexto ativo** nas **Configurações do chat** lista os resumos usados na última resposta, como faz com as entradas de lorebook. A linha de contagem informa quantos são e aproximadamente quantos tokens ocupam. **Resumo do chat** na lista do topo abre o painel Resumo do chat.

- **RECALLED**: um resumo antigo que a Recuperação semântica trouxe de volta, com sua pontuação de correspondência, por exemplo `Vector 0.312`.
- **RECENT**: um dos resumos mais novos, que a Recuperação semântica sempre mantém.
- **ALWAYS**: enviado porque a Recuperação semântica está desativada, ou está ativada mas não conseguiu escolher (por exemplo, sem fonte de embeddings).

Os resumos recuperados vêm primeiro, depois os recentes. Cada linha mostra as mensagens cobertas, como `#12–#40`, e uma linha `Known only to …` para cada grupo de personagens nomeado nas notas privadas. Selecione uma linha para ler seu texto e suas notas. **Abrir** leva até aquela entrada no painel Resumo do chat.

Uma resposta escrita por uma versão anterior do Marinara não tem esse registro. Até a próxima resposta, Contexto ativo mostra os resumos que toda resposta recebe e marca a lista como estimativa; os resumos recuperados aparecem depois dessa resposta. Com Advanced Memory ativado, Contexto ativo mostra uma linha em vez das entradas, porque Advanced Memory decide o que cada resposta recebe.

<a id="when-messages-change"></a>

### Quando as mensagens mudam

Cada entrada de resumo lembra o texto das mensagens que cobre. Quando você edita uma dessas mensagens, troca para outra versão dela com um swipe ou a exclui, a entrada mostra **Mensagens alteradas**. Ocultar ou mostrar uma mensagem não conta. As entradas escritas antes da adição desse recurso começam a ser acompanhadas na primeira vez que Resumo do chat as verifica, então edições anteriores não aparecem.

Uma entrada marcada oferece dois botões, e nada muda até você escolher um:

- **Resumir novamente** reescreve a entrada a partir das mensagens, incluindo as que ela ocultou, com o **Prompt de resumo** atual e as fontes de contexto. Uma mensagem que você mesmo ocultou da IA fica de fora, e a entrada deixa de cobri-la. A entrada mantém sua posição na lista, continua ativada ou desativada e mantém as mensagens que ocultou. Se você editou a entrada manualmente, Resumo do chat pergunta antes, porque suas edições serão substituídas. Ele também pergunta para entradas escritas antes do início do acompanhamento, pois não consegue saber se foram editadas. Com **Notas privadas** ativado, as novas notas substituem as antigas; com a opção desativada, a entrada mantém suas notas. Uma entrada que cobre mais de 500 mensagens não pode ser resumida novamente.
- **Manter como está** deixa o texto como está e limpa a marca até que as mensagens mudem de novo.

Combinar uma entrada marcada gera uma entrada combinada também marcada. Com Advanced Memory ativado, as entradas nunca são marcadas: ele mantém seus próprios resumos atualizados.

### Excluir mensagens

Excluir mensagens também atualiza as entradas de resumo, independentemente de as mensagens irem para a aba **Lixeira**:

- Uma entrada cujas mensagens são todas excluídas é excluída junto com elas.
- Excluir as últimas mensagens do chat também exclui cada entrada que cobre uma delas, assim como **Ramificar a partir daqui** deixa essas entradas de fora. Uma entrada que você digitou com **Escrever** em **Últimas** não cobre nenhuma mensagem, então ela fica.
- Uma entrada que perde algumas mensagens enquanto outras permanecem continua como está e mostra **Mensagens alteradas**. Veja [Quando as mensagens mudam](#when-messages-change).

As mensagens restantes que uma entrada excluída ocultava voltam a aparecer, assim como quando você exclui a entrada manualmente. Restaurar mensagens pela aba **Lixeira** não traz as entradas delas de volta.

### Chats em grupo mesclados

Em um chat em grupo mesclado, uma única resposta fala por todos os personagens. Uma parte de uma entrada escrita para determinados personagens, como `{{#if char == "Kaito"}}…{{/if}}`, é mantida para todos os personagens a quem ela se aplica e marcada com quem a conhece, por exemplo "known only to Kaito". Partes que só o **Narrator** (narrador) do Advanced Memory recebe ficam de fora. Em chats em grupo em que os personagens respondem um de cada vez e em chats com um só personagem, cada personagem lê as entradas como antes, e o Narrator lê todas as partes.

## Resumos em Conversation

Os chats de Conversation resumem cada dia do calendário e depois juntam as semanas concluídas em um resumo semanal. O prompt então inclui só os resumos semanais, os resumos diários da semana atual e as mensagens de hoje. Isso roda sozinho e não pode ser desativado.

### Editar os resumos

1. Abra um chat de Conversation e clique em **Configurações do chat**.
2. Localize **Summaries**.
3. Clique em **Editar os resumos**.

A janela lista primeiro as semanas e depois os dias que ainda não foram combinados em uma semana. Expanda uma entrada para editar o texto de **Summary** (resumo) e as linhas de **Key Details** (detalhes principais).

### Definir quando um dia termina

- **Hora da virada do dia**: a hora em que um novo dia começa para os resumos. O padrão é 4 AM. Você pode escolher qualquer hora entre 12 AM e 11 AM. As mensagens enviadas antes desse horário contam como parte do dia anterior. Escolha um horário em que você não está conversando. Se você mudar a opção depois que já existem resumos, Marinara avisa que os resumos antigos usaram o horário anterior.
- **Cauda de mensagens recentes**: quantas das mensagens mais recentes de hoje continuam palavra por palavra depois de resumidas. O padrão é 10. Valores mais altos deixam os prompts maiores e mais caros.

### Preencher os dias que faltam

Um dia pode ficar sem resumo, por exemplo depois que você importa um chat antigo. Na janela, o painel **Missing Summaries** (resumos que faltam) tem um botão **Backfill** (preencher). Ele tenta de novo até 14 dias recentes de cada vez. Trocar o modelo de resumo não reescreve as entradas de dia ou de semana que já existem.

## Advanced Memory Recall (Roleplay e Game Mode)

<a id="fixing-memory-problems"></a>
<a id="optional-decision-model"></a>
<a id="deciding-who-sees-new-messages"></a>
<a id="turn-it-on"></a>
<a id="settings"></a>
<a id="prepare-existing-history"></a>
<a id="re-scan-scenes"></a>
<a id="character-recollections"></a>
<a id="in-game-mode"></a>
<a id="advanced-memory-reference"></a>
<a id="how-scenes-are-detected-and-summarized"></a>
<a id="the-live-window-and-the-budget"></a>
<a id="what-recall-returns"></a>
<a id="access-memories-for-this-chat"></a>
<a id="who-can-read-a-scene"></a>
<a id="how-decision-recall-works"></a>
<a id="preset-placement"></a>
<a id="limits"></a>

O Advanced Memory Recall é um modo opcional que gerencia em conjunto a janela do histórico atual, os resumos de continuidade e os trechos antigos. Ele divide o chat em cenas, resume cada cena encerrada e recupera as cenas e as mensagens exatas que importam para cada resposta. Ele funciona sem o botão liga/desliga Agents e não precisa de nenhum agente baixado. A configuração, os ajustes e a referência têm um guia próprio: veja [Advanced Memory Recall](advanced-memory.md). Vá direto para [Corrigir problemas de memória](advanced-memory.md#fixing-memory-problems), [Modelo de decisão opcional](advanced-memory.md#optional-decision-model) ou [Decidir quem vê as novas mensagens](advanced-memory.md#deciding-who-sees-new-messages). Para entender como funciona, veja a [Referência de Advanced Memory](advanced-memory.md#advanced-memory-reference).

<a id="troubleshooting"></a>

## Solução de problemas

| Problema | Solução |
| --- | --- |
| O Memory Recall não recupera nada | Confira se há uma fonte de embeddings configurada. Se os blocos mostram **Embedding unavailable**, defina um modelo em **Semantic search (embeddings)** ou use o modelo embutido. Veja [Como configurar o Sidecar](../connections/local-model.md). |
| Os blocos mostram **Waiting for vector** | Dê tempo a eles. As impressões digitais são criadas depois das respostas enquanto **Memória** estiver em **Simples**. |
| Nada parece relacionado | A recuperação só acrescenta memórias bem relacionadas. Não acrescentar nada é normal. |
| Memory Recall não acrescenta nada enquanto o chat é curto | É esperado. A recuperação acrescenta apenas mensagens que não cabem mais na janela de contexto. Veja [O que o Memory Recall acrescenta](#what-memory-recall-adds). |
| A recuperação piorou depois de trocar de modelo de embeddings | Use o ícone de reconstruir em **Memories for This Chat**. |
| Os resumos não são gerados | O chat precisa de uma conexão de texto que funcione. Os **Summaries** de Roleplay usam o **Conexão do resumo**. Se nenhuma funcionar, a geração é pulada. |
| Os resumos da IA nunca aparecem | **Revisar as saídas dos agentes** pode estar esperando a sua aprovação. |
| Um resumo está travado | Resumos com falha são tentados de novo depois de um intervalo. Use **Resumir mensagens antigas** (Roleplay) ou **Backfill** (Conversation). |

Para outros problemas, veja [Solução de problemas do Marinara Engine](../TROUBLESHOOTING.md).

## Guias relacionados

- [Como configurar o Sidecar](../connections/local-model.md)
- [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md)
- [Conversation Mode: primeiros passos](../conversation/getting-started.md)
- [Roleplay Mode: primeiros passos](../roleplay/getting-started.md)
- [Solução de problemas do Marinara Engine](../TROUBLESHOOTING.md)
