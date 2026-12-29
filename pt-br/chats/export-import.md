# Exportar e importar chats

Salve um chat em um arquivo, compartilhe-o como uma história legível ou carregue de volta um arquivo de chat do Marinara ou do SillyTavern (outro aplicativo de chat para roleplay). Você pode exportar um chat, parte de um chat ou vários chats de uma vez.

## Formatos de arquivo que você vai encontrar

| Formato | O que é | Dá para importar de volta? |
| --- | --- | --- |
| **JSONL** | JSON Lines, um arquivo de texto simples com uma mensagem por linha. O formato padrão. | Sim |
| **Text** | Uma transcrição `.txt` legível. | Não |
| **Markdown** | Um arquivo `.md` legível. Ele começa com o nome do chat e as datas que ele abrange, e depois traz cada mensagem abaixo do nome de quem a enviou. | Não |
| **Story** | Uma página web `.html` estilizada, com o nome e o avatar de quem envia cada mensagem. Abra o arquivo em um navegador para ler, compartilhar ou imprimir. | Não |

Os arquivos **Markdown** e **Story** deixam de fora as mensagens de sistema e as mensagens ocultas para você. A importação de chat aceita apenas `.jsonl`, então exporte em **JSONL** se você quiser importar o chat depois.

Um arquivo **JSONL** deixa de fora alguns endereços salvos com o chat: o webhook do espelhamento no Discord, o endereço do DeepLX, a chave do DeepL e o endereço do Intiface. A importação também ignora esses endereços. Se você usa esses dados, digite-os de novo no painel **Configurações do chat** do chat importado.

Um arquivo **JSONL** do chat inteiro também mantém a memória do chat: as memórias do Memory Recall de qualquer chat e, em um chat de Roleplay, os resumos das cenas, as recordações e as configurações do Advanced Memory. O chat importado mantém essa memória, seja nesta instalação ou em outra. Os personagens dele são associados primeiro pelo id e depois pelo nome. O arquivo não traz vetores de busca, então a sua fonte de embeddings os recria em segundo plano depois da importação. O Advanced Memory lembra as cenas desde a primeira resposta, e as memórias do Memory Recall são recuperadas assim que os vetores delas ficam prontos. Uma exportação de intervalo deixa a memória de fora.

## Exportar um único chat

1. Abra o chat.
2. Abra **Configurações do chat** e expanda **Ramificações do chat**, abaixo de **Nome do chat**. Os botões de exportação ficam nesta seção mesmo que o chat tenha só uma ramificação.
3. Selecione **Exportar** e escolha **JSONL**, **Texto simples**, **Markdown** ou **História**.

Você também pode abrir o menu **⋯** de um chat na lista de chats e escolher **Exportar** e depois um formato.

O navegador baixa o arquivo. Ele contém a ramificação que você está vendo, com as mensagens dela.

<a id="export-part-of-a-chat"></a>

## Exportar parte de um chat

Use **Export a range** (exportar um intervalo) para salvar só algumas mensagens. Essa opção não está disponível em chats de Game.

1. Em **Ramificações do chat**, clique em **Export a range**.
2. Clique na primeira mensagem e depois na última. Uma dica diz "Select the first and last message to export."
3. Clique em **Export selected** (exportar selecionadas).
4. Na janela **Export messages** (exportar mensagens), confira a contagem de mensagens e a primeira e a última mensagem, e depois escolha **Text**, **Markdown**, **JSONL** ou **Story**.

Marinara exporta todas as mensagens, da primeira à última que você escolheu. Clique em **Cancel** (cancelar) para parar sem exportar.

## Exportar vários chats de uma vez

1. Na barra lateral **Chats**, clique na aba do modo que você quer: **Conversation**, **Roleplay** ou **Game**. Cada aba exporta só os próprios chats.
2. Clique em **Selecionar chats** (a marca de seleção) no topo da barra lateral.
3. Clique em cada chat que você quer. Uma barra na parte de baixo mostra a contagem, por exemplo "3 selected".
4. Clique em **Export** (exportar) na barra.

O navegador baixa um arquivo `.zip` com uma transcrição em JSONL por chat. A exportação em massa sempre usa **JSONL**. Veja [Como gerenciar a lista de chats](managing-chats.md#selecting-multiple-chats).

<a id="import-a-chat-as-a-new-chat"></a>

## Importar um chat como um chat novo

Isso cria um chat novo a partir de um arquivo `.jsonl` salvo pelo Marinara ou exportado do SillyTavern.

1. Na barra lateral **Chats**, clique na aba do modo que você quer. O chat importado usa o modo da aba aberta, não o modo do arquivo.
2. Clique no botão **Importar** (a seta de download) ao lado de **Novo**. O rótulo é **Importar JSONL de chat do SillyTavern ou do Marinara**. A faixa **Importar chat** aparece no topo da lista de chats com as opções de importação. Ela rola junto com os chats, então a busca, as tags e a ordenação ficam no topo. Clique no **X** da faixa para fechá-la.
3. Deixe **Tag de importado** e **Tag de origem** marcadas para adicionar ao chat as tags **Imported** e **ST** (ou **Marinara** para um chat exportado pelo Marinara), ou desmarque-as.
4. Solte o arquivo `.jsonl` na faixa ou clique em **Procurar…** e escolha o arquivo.

Aparece a mensagem "Imported N messages", e Marinara abre o chat novo. Para mais detalhes sobre arquivos do SillyTavern, veja [Importar do SillyTavern](../data/importing-from-sillytavern.md).

Se não funcionou: uma pequena mensagem na parte de baixo da tela diz **A importação falhou**, com o motivo. Confira se o arquivo termina em `.jsonl`. Um arquivo que não é um chat (um card de personagem ou um preset, por exemplo) é recusado com `That file isn't a chat.` e nada é importado.

## Importar um chat como uma nova ramificação

Isso carrega um arquivo `.jsonl` em um chat que você já tem, como uma nova ramificação. Veja [Ramificações de chat](branches.md).

1. Abra o chat que vai receber a ramificação.
2. Abra **Configurações do chat**, expanda **Ramificações do chat** e clique em **Importar**.
3. Escolha o seu arquivo `.jsonl`.

Aparece a mensagem "Imported N messages as a new branch". A ramificação reaproveita os personagens, a persona, a conexão e o preset de prompt do chat aberto.

## Incluir o raciocínio e as notas privadas nas exportações

Duas configurações decidem se o texto oculto entra nos arquivos de exportação. As duas são botões liga/desliga em **Configurações → Dados → Exportações de chats**, e ambas vêm desativadas por padrão. Elas afetam as exportações de um único chat e em `.zip`.

| Configuração | Quando está ativada |
| --- | --- |
| **Include reasoning in exports** (incluir o raciocínio nas exportações) | Acrescenta o pensamento salvo do modelo a todos os formatos. Nos arquivos **Markdown** e **Story**, ele fica em uma seção recolhível **Thinking** (pensamento), abaixo da mensagem. |
| **Include private notes in exports** (incluir as notas privadas nas exportações) | Acrescenta as suas notas privadas de mensagem às exportações em **JSONL** e **Text**. |

> **Aviso:** deixe as duas desativadas antes de compartilhar uma transcrição. O raciocínio oculto e as notas privadas podem conter coisas que você não pretendia compartilhar.
