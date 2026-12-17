# Entradas de lorebook: chaves, posição e momento de acionar

Uma entrada é um fato de um lorebook, mais as regras que decidem quando Marinara a acrescenta ao prompt. Este guia mostra como adicionar entradas, escolher as chaves e o tipo de entrada, decidir onde uma entrada entra no prompt e controlar o momento de acionar.

Antes de começar: crie um lorebook e abra-o. Veja a [Visão geral dos lorebooks](overview.md).

## A lista de entradas

Abra um lorebook em **Biblioteca → Lorebooks**. O lorebook abre como uma página: as entradas ficam à esquerda, em **Entradas**, e a entrada escolhida abre à direita (no celular ou tablet na vertical, em uma página própria). Não há abas.

Acima da lista:

- **Search entries…** (buscar entradas) filtra por nome, chaves ou conteúdo.
- **Ordem dos prompts** abre o menu de ordenação: **Ordem dos prompts**, **Entries**, **Name A→Z**, **Name Z→A**, **Tokens ↓**, **Keys ↓**, **Fired ↓**, **Newest** e **Oldest**. As opções com ↓ ordenam do maior para o menor.
- **Nova pasta** (o ícone de pasta) cria uma pasta (veja [Pastas de entradas](#entry-folders)).
- **Selecionar** (o ícone de marca de seleção) liga a seleção múltipla, para você copiar, mover ou excluir várias entradas.
- **Nova entrada** adiciona uma entrada em branco e a abre. Se você abrir outra entrada ou sair do lorebook sem digitar nada nela, a entrada em branco será removida.

O topo da página mostra o número de entradas e o total estimado de tokens do conteúdo de todas as entradas.

## Adicionar e editar uma entrada

1. Clique em **Nova entrada**. Uma entrada chamada **Nova entrada** abre no editor de entradas.
2. Digite um nome em **Nome**. Toda entrada precisa de um. O nome serve para você e para a busca, não para a IA.
3. Digite uma palavra-chave em **Palavras-chave primárias**, logo abaixo de **Nome**, e pressione <kbd>Enter</kbd>. Depois, escreva o texto para a IA em **Conteúdo**, abaixo das palavras-chave. Veja [Conteúdo e palavras-chave](#content-and-keys).
4. Clique em **Salvar** no topo. Até você salvar, o topo mostra **Alterações não salvas**. Se sair com alterações não salvas, Marinara pergunta antes: **Salvar**, **Não salvar** ou **Continuar editando**.

Para copiar uma entrada, clique em **Duplicar a entrada** na parte inferior do editor de entradas. Para removê-la, clique em **Excluir** ali e confirme.

No layout clássico, as entradas são linhas na aba **Entradas**. Clique em **Adicionar entrada**, digite um nome na linha e clique nela para abrir os campos. Essas alterações são salvas automaticamente: a linha mostra **Salvando automaticamente…**, depois **Salvando…** e, por fim, **Salvo automaticamente**. Se o salvamento falhar, seu texto permanece e Marinara tenta de novo na próxima edição.

### Conteúdo e chaves

| Campo | O que é |
| --- | --- |
| **Palavras-chave primárias** | As palavras que acionam a entrada. Digite uma chave e pressione <kbd>Enter</kbd> para adicioná-la. Qualquer correspondência ativa uma entrada **Normal**. |
| **Content** | O texto enviado para a IA. Escreva um fato simples. Ele aceita [macros](../prompts/macros.md), e uma estimativa de tokens aparece abaixo da caixa. |
| **Secondary Keys** (chaves secundárias) | Chaves extras, usadas só por entradas **Selective**. |
| **Description** (descrição) | Um resumo curto que só o agente **Knowledge Router** (roteador de conhecimento) lê. Ele nunca é enviado ao modelo principal. Veja [Fontes de conhecimento](../agents/knowledge-sources.md). |

Uma lista com mais de 10 chaves mostra as 10 primeiras. Clique em **Show N more** (mostrar mais N) para ver o resto e em **Collapse** (recolher) para escondê-las. As chaves escondidas continuam correspondendo.

Por exemplo, uma entrada chamada `Silverhaven`, com as chaves `Silverhaven` e `the capital` e o conteúdo `Silverhaven is the mountain capital. Its people mine blue crystal and distrust outsiders.`, chega à IA sempre que qualquer uma das chaves aparece no chat recente.

### Regras de correspondência

Por padrão, uma chave corresponde quando aparece em qualquer lugar do chat recente, sem diferenciar maiúsculas de minúsculas. Três botões liga/desliga abaixo das palavras-chave, no painel da entrada, mudam isso. Os três vêm desativados por padrão. No celular, ou em um tablet na vertical, eles ficam recolhidos: toque em **Opções de correspondência**, em **Correspondência**, para vê-los.

- **Chaves de regex**: trata cada chave como uma expressão regular, um padrão de busca em texto.
- **Palavras inteiras**: a chave precisa ser uma palavra completa. `Ash` corresponde a "Ash", mas não a "cash".
- **Diferenciar maiúsculas e minúsculas**: as maiúsculas e minúsculas precisam bater. `IT` corresponde a "IT", mas não a "it".

No layout clássico, **Palavras inteiras** e **Diferenciar maiúsculas e minúsculas** ficam na entrada expandida, e regex é um ícone na linha (dica **Ativar a correspondência de palavras-chave por regex**) que fica laranja quando está ativado.

Use **Chaves de regex** só se você conhece expressões regulares. Cada padrão roda com um tempo limite curto, e um padrão que demora demais não corresponde, então mantenha os padrões simples. Por exemplo, `\bVlad(?:'s)?\b` corresponde a "Vlad" e a "Vlad's".

## Escolher o tipo de entrada

Abra a entrada e escolha **Normal**, **Constante** ou **Seletiva** em **Tipo de entrada**, ao lado de **Nome**. Na lista de entradas, o ponto antes de cada nome mostra o tipo dela. No layout clássico, clique nesse ponto na linha para abrir o menu de tipos.

- **Normal** (ponto verde, o padrão): é ativada quando uma chave primária corresponde. Use para a maioria das entradas: pessoas, lugares, itens. Dê a cada uma de três a oito chaves específicas.
- **Constant** (ponto amarelo): é ativada toda vez que o lorebook está ativo, sem chave. Use para os poucos fatos que precisam estar sempre presentes, como o ano ou o tom. O momento de acionar, a probabilidade e os filtros continuam valendo.
- **Selective** (ponto vermelho): é ativada quando uma chave primária corresponde e a lógica das chaves secundárias passa. Use quando uma chave comum acionaria a entrada na cena errada.

Cada entrada **Constant** gasta tokens em todas as mensagens, então use poucas.

Em uma entrada **Seletiva**, acrescente **Palavras-chave secundárias** e escolha a **Lógica secundária** abaixo das palavras-chave (no celular, em **Opções de correspondência**; no layout clássico, um botão de **Lógica**).

| Lógica | A entrada é acionada quando |
| --- | --- |
| **AND Any** | Pelo menos uma chave secundária também aparece. |
| **AND All** | Todas as chaves secundárias também aparecem. |
| **NOT Any** | Nenhuma chave secundária aparece. |
| **NOT All** | Nem todas as chaves secundárias aparecem juntas. |

Por exemplo, a chave primária `king` com a chave secundária `Silverhaven` e **AND Any** só é acionada quando o chat menciona as duas.

Se não funcionou: uma entrada **Normal** sem chaves não tem nada para corresponder. Acrescente chaves ou torne-a **Constant**. Uma entrada sem chaves ainda pode ser encontrada pelo sentido, mas só quando a [busca semântica](semantic-search.md) está toda configurada.

## Position, Depth e Order

Esses controles decidem onde uma entrada ativada entra no prompt. Eles ficam perto do topo do painel da entrada, na coluna lateral quando a janela é larga o suficiente (no celular, ou em um tablet na vertical, em **Posição**). Na lista de entradas, cada linha mostra onde a entrada fica, como **Antes**, **Depois** ou **Profundidade 4**, seguido da **Ordem**. Quando ordenada por **Ordem dos prompts**, uma lista que mistura posições coloca um título sobre cada uma, como **Antes das definições dos personagens** ou **No chat, as mais profundas primeiro**. No layout clássico, os controles ficam na linha compacta (em uma tela estreita, dentro de **Controles rápidos da entrada**), com os rótulos **↑Pers.**, **↓Pers.** e **@Prof.**.

| Controle | O que faz |
| --- | --- |
| **Position** (posição) | Onde a entrada vai. O padrão é **Before character definitions** (antes das definições do personagem). |
| **Before character definitions** | Antes do card de personagem no prompt. Etiqueta na linha: **Antes**. |
| **After character definitions** (depois das definições do personagem) | Depois do card de personagem. Etiqueta na linha: **Depois**. |
| **@ Depth** | Dentro do histórico do chat. Etiqueta na linha: **Profundidade** e a profundidade, como **Profundidade 4**. |
| **Outlet** | Em nenhum lugar automaticamente (veja abaixo). |
| **Depth** (profundidade) | Aparece só com **@ Depth**. Quantas mensagens antes da mais recente a entrada fica. Padrão 4. |
| **Order** (ordem) | A sequência quando várias entradas são ativadas. Um número menor vem primeiro e sobrevive ao corte quando o orçamento está apertado. Padrão 100. |

**Antes das definições dos personagens** e **Depois das definições dos personagens** ficam onde o preset coloca seus marcadores de lorebook. Um **Lorebook Marker (All)** insere o que um marcador anterior ainda não inseriu; sozinho, portanto, coloca ambos juntos. O **Marinara's Universal Preset** integrado tem um antes do histórico do chat. Veja [Seções e marcadores](../prompts/presets.md#sections-and-markers).

**Papel** fica abaixo de **Posição**. Ele marca o texto inserido como **System**, **User** ou **Assistant**, só importa com **@ Depth** e tem **System** como padrão.

Deixe esses controles nos valores padrão, a menos que uma entrada precise de mais. Use **@ Depth** com moderação. O texto cai entre as mensagens recentes como uma interrupção, então reserve essa opção para uma regra que o modelo vive esquecendo ou um fato que acabou de mudar. Por exemplo, "A taverna agora está pegando fogo." em **@ Depth** 1.

### Outlet

Uma entrada **Outlet** só aparece onde você coloca uma macro.

1. Defina **Position** como **Outlet**. Aparece o campo **Outlet name** (nome do outlet).
2. Digite um nome exato, que diferencia maiúsculas de minúsculas, como `character_rules`.
3. Coloque `{{outlet::character_rules}}` em uma seção de prompt do seu [preset](../prompts/presets.md), ou no prompt de um [chat de Conversation](../prompts/presets.md#conversation-and-game-chats).

As entradas que compartilham um nome são unidas na ordem de **Order**, separadas por quebras de linha. As macros de Outlet funcionam nas seções de prompt dos chats de Conversation, Roleplay e Game, e no prompt de Conversation. Em um chat de Conversation, uma entrada Outlet cujo nome o prompt nunca usa entra no bloco de lore com as outras entradas, para ainda chegar ao modelo. Só aparecem as entradas que foram ativadas para esta resposta. Elas continuam seguindo as chaves, a probabilidade, os filtros, o momento de acionar, **Limite de entradas** e **Token Budget** (orçamento de tokens). Sem entradas ativas, a macro não acrescenta nada. Uma entrada Outlet não pode chamar outra macro de Outlet. Veja [macros](../prompts/macros.md) para saber mais sobre a macro.

## Probabilidade e momento de acionar

**Probability** (probabilidade) é a chance de uma entrada ser acionada quando as chaves dela correspondem. O padrão é 100%. Defina 25% para uma chance em quatro a cada vez. Quando uma entrada correspondeu na última resposta, mas perdeu no sorteio, **Contexto ativo** em **Configurações do chat** a lista em "não passaram no sorteio de chance na última resposta", com a chance e as chaves que corresponderam. O **Teste de palavras-chave** e a varredura não fazem sorteios, então mostram a entrada como acionada.

Os campos de **Timing** (momento de acionar) controlam o comportamento ao longo de várias mensagens. Os quatro começam não definidos, ou seja, desligados.

| Campo | O que faz | Exemplo |
| --- | --- | --- |
| **Sticky** (fixar) | Depois que a entrada é acionada, ela continua ativa por mais esta quantidade de mensagens, mesmo sem correspondência de chave. | Um segredo revelado em 3 continua no prompt por três mensagens. |
| **Cooldown** (espera) | Depois de acionada, ela espera esta quantidade de mensagens antes de poder ser acionada de novo. | Um presságio em 5 é acionado no máximo uma vez a cada cinco mensagens. |
| **Delay** (atraso) | Ela não pode ser acionada até o chat chegar a esta quantidade de mensagens. | Uma reviravolta em 20 fica escondida no começo. |
| **Ephemeral** (efêmera) | Ela se desliga depois desta quantidade de ativações. 0 significa sem limite. | Uma nota de introdução em 1 é acionada uma vez. |

**Sticky**, **Cooldown** e **Delay** contam mensagens. **Ephemeral** conta ativações. Regenerar uma resposta (um novo swipe) não conta para nenhum deles. Ao regenerar a resposta mais recente, o novo swipe começa com os valores de tempo anteriores àquela resposta, desde que ela tenha registrado esses valores, e o chat mantém os valores do swipe que você está vendo. Qualquer outra regeneração mantém os valores de tempo atuais do chat: uma resposta anterior ou uma que não registrou esses valores (salva antes de eles começarem a ser registrados, ou uma resposta depois da primeira em um turno que salvou várias, como as respostas seguintes de um chat em grupo). Excluir uma resposta reverte os valores de tempo dela.

## Ativação por Decision

O campo **Decision** (decisão) permite que o seu modelo de decisão, um modelo pequeno que responde perguntas de sim ou não, decida se uma entrada se aplica. Escreva uma declaração sobre o chat recente, como `In the latest message, a dragon is physically present`, e escolha um modo.

| Modo | Efeito |
| --- | --- |
| **Off** (desativado) | A entrada é ativada normalmente. Este é o padrão. |
| **Require** (exigir) | A entrada é ativada normalmente, e só quando a declaração também é verdadeira. Isso filtra menções passageiras. |
| **Trigger** (acionar) | A declaração é outra forma de ativar a entrada, mesmo sem nenhuma chave presente. Ela capta paráfrases e situações. |

Você pode usar macros como `{{user}}` e `{{char}}` na declaração.

Antes de começar: escolha um modelo de decisão em **Decision model**, no painel **Connections** (Conexões). Sem um modelo de decisão, ou sem resposta, a declaração conta como não. O editor avisa quando nenhum está definido.

- **Require** nunca admite uma entrada nova nesse caso, embora uma retenção **Sticky** já existente possa manter uma entrada ativa.
- **Trigger** não acrescenta nenhuma via, e a entrada ainda pode ser ativada pelas chaves.

Dê também uma via comum às entradas importantes, e use **Require** só para filtrar lore opcional.

**Require** verifica apenas uma entrada que já se qualifica por chaves, correspondência semântica, **Constant** ou um local de mapa e, mesmo assim, só se a declaração também for verdadeira. Em uma entrada **Constant**, ele torna a entrada situacional, por exemplo regras de combate com `A fight is happening in the latest message`. Ele não analisa toda entrada não usada.

As declarações de decisão acrescentam requisições ao modelo e dividem o limite de **Decision statements per turn** (declarações de decisão por turno). Para dicas de redação, limites, custo e reutilização de respostas, veja [Escrever declarações](../prompts/conditional-prompts.md#writing-statements), [Limites e custo](../prompts/conditional-prompts.md#limits-and-cost) e [Reutilização de respostas](../prompts/conditional-prompts.md#answer-reuse). Para configurar o modelo, veja [Modelos de decisão](../connections/decision-models.md).

Mais detalhes:

- Uma entrada **sticky** não é perguntada de novo enquanto a retenção dura, e uma entrada em cooldown não é perguntada de forma alguma.
- A lista de lorebooks ativos mostra **decision** para uma entrada que uma declaração **Trigger** ativou.
- **Peek Prompt** nunca pergunta. Ele mostra as respostas que o turno já tem.
- A ativação por decisão vale só para turnos de chat. A configuração de Game e as varreduras que os agentes fazem para si mesmos leem as entradas de decisão como não.
- Um `{{#if decision:"..."}}` dentro do conteúdo da entrada é diferente. Ele corta o texto de uma entrada que já foi ativada.

### Deixar o modelo de decisão ver imagens

Com um modelo de decisão embutido que lê imagens (Liquid d1, Valen ou Winnow), a declaração pode ser sobre as imagens do chat, como `The newest picture shows a dragon`. Abaixo do campo **Decisão**, **Mostrar ao modelo de decisão** tem duas listas:

- **Imagens**: **Nenhuma imagem** (o padrão), ou as 1 a 3 imagens mais recentes do chat. Cada imagem torna a declaração mais lenta.
- **Perguntar só quando houver uma imagem em**: **Qualquer mensagem (perguntar sempre)**, ou nas 1 a 20 mensagens mais recentes. Sem uma imagem ali, a declaração conta como não e não é perguntada.

Sem um modelo que leia imagens, essas opções ficam em cinza, com um ⓘ que explica o motivo, e a declaração recebe só o texto. Quando várias entradas compartilham uma declaração, ela é perguntada uma vez com o maior número de imagens pedido por qualquer uma delas. Veja [O que um modelo de decisão pode responder](../connections/decision-models.md#pictures-and-clips).

## Grupos, filtros e outras opções

O painel da entrada tem mais campos. **Grupo**, **Peso** e **Tag** ficam em **Grupo e tag**. Os botões liga/desliga ficam em **Comportamento**.

| Campo | O que faz |
| --- | --- |
| **Group** (grupo) | As entradas do mesmo grupo são mutuamente exclusivas. Só uma é ativada por resposta. Use para alternativas, como três entradas de "o tempo hoje". Combine com uma **Probability** baixa para os boatos aparecerem só de vez em quando. Por padrão, o vencedor é sorteado novamente a cada resposta; para manter o mesmo vencedor em um chat enquanto as mesmas entradas correspondem, ative **Seleções estáveis de lorebook** em **Configurações → Avançado → Lorebooks** (veja [Seleções estáveis de lorebook](../configuration/features.md#stable-lorebook-picks)). |
| **Peso** | Com que frequência esta entrada vence no grupo em comparação com as outras. Vazio significa 100. Uma entrada com peso 200 vence cerca de duas vezes mais que uma com 100. |
| **Tag** | Uma etiqueta de texto livre, para você organizar do seu jeito. Não afeta a ativação. |
| **Locked** (bloqueada) | Impede que o agente **Lorebook Keeper** altere esta entrada. Veja a [Referência dos agentes para download](../agents/built-in-agents.md). |
| **Impedir recursão** | O conteúdo desta entrada não pode acionar outras entradas. Ativado em uma entrada nova. |
| **Excluir da recursão** | O conteúdo de outras entradas não pode ativar esta entrada; só o chat pode. Desativado por padrão. |
| **Adiar até a recursão** | Esta entrada só é ativada pelo conteúdo de outras entradas, nunca apenas pelo chat. Desativado por padrão. |
| **Sem vetor** | Deixa a entrada fora da busca semântica. Veja [Busca semântica para lorebooks](semantic-search.md). |

Os três botões liga/desliga de recursão só importam quando a configuração **Varredura recursiva** do lorebook está ativada. Veja [Varredura recursiva](token-budgets.md#recursive-scanning). No layout clássico, há um único botão liga/desliga **Recursão**, desativado por padrão, que é o oposto de **Impedir recursão**.

A seção **Context filters & matching sources** (filtros de contexto e fontes de correspondência) limita uma entrada a determinados personagens, tags de personagem ou tipos de geração. Ela também permite varrer campos extras do card, como a descrição do personagem, atrás das chaves da entrada. Em um chat em grupo no modo **Individual** (respostas individuais), cada resposta conta só o personagem que a escreve, então um filtro de personagem mantém a entrada fora das respostas dos outros personagens. Em uma resposta **Merged (Narrator)** (mesclado: narrador), todos os personagens do chat contam, então a entrada continua se qualquer personagem filtrado estiver no chat. Use isso para segredos que só um personagem conhece.

## Escolher as configurações de um fato

Pergunte-se quando a IA deve ver o fato e use esta tabela.

| O fato | Configuração |
| --- | --- |
| Sempre verdadeiro | **Constant**. Use poucas assim. |
| Só importa quando é citado | **Normal** com chaves específicas, como `Castle Dracul`, `the castle`, `the fortress`. |
| A chave é uma palavra comum, como `king` ou `home` | **Palavras inteiras**, ou **Selective** com chaves secundárias. |
| Importante, mas raramente citado | **Normal** com [busca semântica](semantic-search.md), ou chaves mais amplas. |
| Várias versões que não podem aparecer juntas | O mesmo **Group**. |
| Uma regra que o modelo esquece no meio de uma cena | **@ Depth** perto de 1 a 4. |

Hábitos que mantêm um lorebook enxuto:

- Use chaves específicas. Uma chave como `he` ou `the city` corresponde a quase toda mensagem e desperdiça orçamento.
- Preencha **Description** em toda entrada que você espera que o **Knowledge Router** encaminhe. Ele lê a descrição, não o conteúdo.
- Monte as ambientações grandes como uma árvore. Acrescente uma entrada central para um grupo, como uma para The Empire que lista os membros, ao lado de uma entrada para cada membro.
- Mantenha **Impedir recursão** ativado nas entradas centrais. Caso contrário, citar o grupo puxa de uma vez a entrada completa de todos os membros para o prompt.

Por exemplo, pense na regra de como um vilão pode ser morto, que a IA costuma esquecer. Torne a entrada **Selective** com **AND Any**, **Palavras inteiras** ativado e **Order** 10. Use as chaves primárias `weakness`, `kill`, `destroy`, `stake` e as chaves secundárias `Vlad`, `the count`. As chaves secundárias a mantêm quieta quando a equipe mata um lobo. **Palavras inteiras** impede que `stake` corresponda a "mistake". A ordem baixa evita que ela seja cortada em uma cena cheia.

O lugar onde um lorebook fica decide quais chats o enxergam. Veja a [Visão geral dos lorebooks](overview.md) e [Vincular lorebooks a personagens e personas](linking-to-characters.md) para saber mais sobre lorebooks globais, vinculados e embutidos.

## Macros no conteúdo da entrada

**Content** é expandido como qualquer outro texto de prompt antes de ser enviado. Macros úteis:

- `{{char}}` e `{{user}}` dão os nomes, para uma entrada compartilhada soar bem em qualquer chat.
- `{{roll:1d6}}` rola um dado. `{{setvar::mood::angry}}` guarda um valor para este chat, e `{{getvar::mood}}` o lê de volta.
- `{{random::a::b::c}}` escolhe uma opção. Acrescente pesos, como em `{{random::common@3::rare@1}}`. Combine com uma **Probability** baixa para resumir uma tabela inteira de encontros em uma única entrada.
- `{{include::Entry name}}` insere o texto de outra entrada do mesmo lorebook, mesmo de uma entrada desativada. Veja [Macro de inclusão de lorebook](../prompts/macros.md#lorebook-include-macro).
- `{{// note}}` é um comentário. Ele é removido antes de a IA vê-lo, e antes das varreduras de recursão, então nunca aciona nada.

Para a lista completa, veja [Macros de prompt](../prompts/macros.md).

Com **Varredura recursiva** ativada em **Configurações do lorebook**, Marinara varre de novo o conteúdo expandido das entradas ativadas que estão com **Impedir recursão** desativado. O texto que uma macro produz pode acionar outras entradas.

## A ferramenta Keyword test

O painel **Teste de palavras-chave** verifica suas palavras-chave sem um chat. No computador, clique em **Teste de palavras-chave** abaixo de **Lorebook**, no topo da coluna esquerda; o painel abre à direita. No celular, ou em um tablet na vertical, abra **⋯** no topo do lorebook e escolha **Teste de palavras-chave**; ele abre como uma página própria. No layout clássico, fica no topo da aba **Entradas**.

1. Expanda **Keyword test**.
2. Cole na caixa um parágrafo de exemplo ou algumas mensagens.
3. Para testar como uma resposta real faria, escolha **Texto colado** ou **Chat atual** e clique em **Executar a varredura**. Ele lista as entradas que seriam ativadas e o motivo, além das que corresponderam mas foram retidas.

As entradas que corresponderiam ganham um destaque verde e uma etiqueta **Would activate** (seria ativada). As entradas **Constant** ganham a etiqueta **Always active** (sempre ativa). Uma linha de contagem mostra quantas entradas ligadas seriam ativadas. O botão liga/desliga **Include other lorebooks** (incluir outros lorebooks) também confere as entradas ligadas dos seus outros lorebooks.

O teste ignora o momento de acionar, a probabilidade, os filtros de personagem e de persona e a correspondência pelo sentido, então um chat ao vivo ainda pode se comportar de outro jeito.

## Pastas de entradas

As pastas agrupam entradas dentro de um mesmo lorebook. Elas são independentes das pastas da biblioteca no painel **Lorebooks**.

- Clique em **Nova pasta** (o ícone de pasta) acima da lista de entradas e renomeie a pasta ali mesmo.
- Arraste uma entrada para cima de uma pasta, ou use o seletor **Folder** (pasta) da entrada (funciona com toque).
- Arraste uma pasta para cima de outra para aninhá-la, ou para a faixa do topo para tirá-la do aninhamento.
- Cada pasta tem um botão liga/desliga de ativação (dica "Folder enabled"). Quando ele está desligado, todas as entradas dentro dela param de ser ativadas.
- **Clone folder** (clonar pasta) copia a pasta com todas as entradas e subpastas.
- **Delete folder** (excluir pasta) remove só a pasta. O conteúdo dela sobe para o nível superior.

As pastas só aparecem como grupos quando a lista está ordenada por **Ordem dos prompts** (o padrão) sem busca. Caso contrário, você vê uma lista simples e o aviso **Visualização por pastas pausada (limpe a busca e ordene por Ordem)**.

## Solução de problemas

| Sintoma | Solução |
| --- | --- |
| Uma entrada nunca é acionada. | Dê chaves a ela ou torne-a **Constant**. Confira se o lorebook está ativado e ativo no chat. |
| Uma chave funcionava e parou. | Marinara varre só as últimas mensagens (**Scan Depth**, padrão 2). Aumente o **Scan Depth** (profundidade de varredura), acrescente **Sticky** ou torne a entrada **Constant**. |
| Uma entrada é acionada nas cenas erradas. | Use **Palavras inteiras**, chaves secundárias de **Selective** ou um filtro de personagem. |
| A lore importante fica de fora. | Dê a ela um **Order** menor ou aumente o **Token Budget**. **Contexto ativo**, em **Configurações do chat**, mostra o que foi pulado e por quê. Veja [Orçamento de tokens e recursão em lorebooks](token-budgets.md). |
| A IA ignora uma entrada. | Confira **Contexto ativo** para confirmar que ela foi ativada. Um fato longe da última mensagem pesa menos que um fato colocado perto da última mensagem com **@ Depth**. |

## Guias relacionados

- [Visão geral dos lorebooks](overview.md)
- [Modelos de decisão](../connections/decision-models.md)
- [Orçamento de tokens e recursão em lorebooks](token-budgets.md)
- [Busca semântica para lorebooks](semantic-search.md)
- [Fontes de conhecimento: agentes Retrieval e Router](../agents/knowledge-sources.md)
