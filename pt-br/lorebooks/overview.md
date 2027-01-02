# Visão geral dos lorebooks

O lorebook é um conjunto de fatos do mundo que a IA lê quando as palavras-chave deles aparecem no chat. Use um para lugares, facções, histórias de fundo e regras, para não precisar repeti-los em toda mensagem.

Cada lorebook guarda entradas. A entrada tem palavras-chave de gatilho e um bloco de texto. Quando uma palavra-chave aparece nas mensagens recentes, Marinara acrescenta o texto da entrada ao prompt, o texto enviado ao modelo para uma resposta. Em outras ferramentas, os lorebooks também se chamam World Info.

Por exemplo, uma entrada com a palavra-chave `Eldoria` e o texto abaixo faz a IA conhecer a cidade sempre que alguém a menciona.

```text
Eldoria is a rainy port city ruled by a council of nine merchants.
```

A correspondência por palavra-chave funciona com qualquer modelo e não exige configuração. Para fazer a correspondência pelo sentido, em vez das palavras exatas, veja [Busca semântica para lorebooks](semantic-search.md).

## Como criar um lorebook e adicionar uma entrada

1. Abra **Biblioteca** e depois **Lorebooks**. No computador, a Biblioteca é a barra lateral à direita; no celular ou tablet na vertical, é uma página inteira que abre pelo botão **Biblioteca** no canto superior direito.
2. Clique em **Novo lorebook** no topo. Um lorebook novo, ainda não salvo, abre como uma página.
3. Digite um **Name** (nome). Esse campo é obrigatório.
4. Acrescente uma **Description** (descrição), se quiser.
5. Escolha uma **Category** (categoria). O padrão é **Other**. Se você vai vincular este lorebook a um personagem, escolha **Character**, porque o seletor do personagem lista só essa categoria.
6. Clique em **Salvar** no topo. Nada é salvo antes disso. O lorebook é salvo e abre como uma página, com as entradas à esquerda. Não há abas: **Configurações do lorebook**, no topo, reúne as configurações do lorebook inteiro.
8. Clique em **Nova entrada** acima da lista de entradas. A nova entrada, chamada **Nova entrada**, abre no editor de entradas. No computador, ela ocupa o lado direito da página; no celular ou tablet na vertical, abre como uma página inteira.
9. Digite um nome em **Nome**, como `Eldoria`.
10. Em **Palavras-chave primárias**, digite `Eldoria` e pressione <kbd>Enter</kbd>.
11. Em **Conteúdo**, escreva o texto para a IA.
12. Clique em **Salvar** no topo. O topo mostra **Alterações não salvas** até você salvar e **Salvo** depois.

A entrada agora entra no prompt sempre que a palavra-chave corresponde. Para saber mais sobre palavras-chave, posição e momento de acionar, veja [Entradas de lorebook: chaves, posição e momento de acionar](entries.md).

Se não funcionou: confira se o lorebook está ativo no chat (veja abaixo), se o botão liga/desliga **Enabled** (ativado) dele está ligado e se a palavra-chave aparece nas últimas mensagens. Marinara varre só a quantidade de mensagens definida em **Profundidade de análise**.

## Como deixar um lorebook ativo em um chat

A IA recebe as entradas de um lorebook só quando o lorebook está ativo no chat aberto. Há três formas.

| Forma | Onde definir | Ativo em |
| --- | --- | --- |
| Global | O botão liga/desliga **Ativo em todos os chats (global)** em **Configurações do lorebook**, ativado | Todos os chats |
| Vinculado | **Personagens vinculados** e **Personas vinculadas** em **Configurações do lorebook**, ou o editor de personagem ou persona | Chats com esse personagem ou persona |
| Adicionado a um chat | **Configurações do chat → Lorebooks**, ou o botão de chat em uma linha do painel **Lorebooks** | Só esse chat |

Um lorebook não pode ser global e vinculado ao mesmo tempo. Com o botão liga/desliga desativado (**Desativado: só onde estiver vinculado abaixo**), o texto ao lado dele informa onde fica ativo, por exemplo, **Ainda não está ativo em nenhum lugar**. Ativá-lo remove os vínculos com personagens e personas quando você salva.

Para dar a outro lorebook os mesmos vínculos, clique em **Copy links** (copiar vínculos) na aba **Overview**, abra o outro lorebook, clique em **Paste links** (colar vínculos) e salve. Colar acrescenta vínculos aos que o lorebook já tem.

Um lorebook ativo ainda precisa do botão **Enabled** ligado. Para os vínculos, veja [Vincular lorebooks a personagens e personas](linking-to-characters.md).

## As configurações do lorebook

Abra um lorebook e clique em **Configurações do lorebook** no topo para definir como o lorebook inteiro se comporta. Clique em **Salvar** depois de alterá-las.

| Configuração | O que faz | Padrão |
| --- | --- | --- |
| **Profundidade de análise** | Quantas mensagens recentes Marinara verifica em busca de palavras-chave. 0 varre o chat inteiro. | 2 |
| **Orçamento de tokens** | O máximo de tokens que este lorebook pode acrescentar a uma resposta. 0 significa sem limite. | 2048 |
| **Limite de entradas** | O máximo de entradas que este lorebook pode acrescentar a uma resposta. Faixa de 1 a 1000. | 100 |
| **Profundidade máxima** | Passagens extras de recursão. Só aparece com **Recursive** ativado. Faixa de 1 a 10. | 3 |

Os tokens são pedacinhos de texto que os modelos contam; em inglês, cerca de três quartos de uma palavra. Para saber o que cada limite faz e o que significa recursão, veja [Orçamento de tokens e recursão em lorebooks](token-budgets.md).

**Configurações do lorebook** também tem estes botões liga/desliga. **Ativado** e **Ativo em todos os chats (global)** são linhas de largura total abaixo de **Tags**, com o botão liga/desliga à direita, como nas Configurações.

- **Ativado** (**As entradas podem ser ativadas**) liga ou desliga o lorebook inteiro. Vem ligado por padrão.
- **Ativo em todos os chats (global)** deixa o lorebook ativo em todos os chats.
- **Recursive** permite que o texto de uma entrada ativada acione outras entradas. Vem desligado por padrão.
- **Vectors** permite que as entradas também correspondam por significado. Um lorebook novo começa com o valor de **Vectors on for new lorebooks** em **Settings → Advanced → Features** (desativado por padrão), ou com a escolha que você fez na janela **Create lorebook**. As palavras-chave continuam funcionando nos dois casos.

O painel **Semantic search (embeddings)**, abaixo dos botões liga/desliga, é tratado em [Busca semântica para lorebooks](semantic-search.md).

## Dar uma imagem a um lorebook

A imagem aparece na página **Lorebooks** (na tabela e nos cartões da galeria) e nos seletores de lorebook.

1. Abra o lorebook e clique em **Configurações do lorebook**. **Imagem** fica ao lado de **Nome** e **Categoria** (abaixo deles em uma janela estreita).
2. Clique em **Upload** (enviar) ou **Replace** (substituir) e escolha um arquivo, ou clique em **Generate with AI** (gerar com IA) para criar uma capa com a sua conexão de geração de imagens. **Generate with AI** aparece depois que você configura uma.
3. Clique em **Adjust crop** (ajustar o recorte) ou na imagem pequena. Arraste o quadrado sobre a imagem para escolher a parte que aparece e arraste os cantos para mudar o tamanho dele.
4. Clique em **Save** (salvar).

Uma imagem nova começa sem recorte. Para remover a imagem, abra **Ajustar recorte** e clique em **Remover**.

No layout clássico, a imagem fica na seção **Image** (imagem) no topo da aba **Overview** do lorebook, com os mesmos botões.

## A página Lorebooks

Abra **Library → Lorebooks**. No topo ficam **Browse online** (navegar on-line: lorebooks que você pode baixar do Chub, veja [Importar e exportar lorebooks](import-export.md#download-a-lorebook-from-chub)), **Import** (importar, veja [Importar e exportar lorebooks](import-export.md)) e **New lorebook** (novo lorebook). Abaixo deles:

- **All kinds** (todos os tipos) limita a lista aos lorebooks **Global**, **World**, **Character**, **NPC** ou **Spellbook**.
- **List** (lista) e **Gallery** (galeria) alternam entre uma tabela e cartões com imagens.
- O menu de ordenação oferece **Recently edited** (editados recentemente), **A to Z** (A a Z), **Z to A** (Z a A) e **My order** (minha ordem).

Clique em um lorebook para abri-lo.

Em uma janela muito larga (cerca de 2560 pixels ou mais), um painel lateral ao lado da lista mostra o lorebook sobre o qual o ponteiro do mouse está parado (ou aquele para o qual você navega com o teclado): as entradas em uma tabela com as palavras-chave, os tokens e quando cada uma é acionada, e o texto da entrada em que você clicar. Um clique em um lorebook, ou <kbd>Enter</kbd>, o abre, como em qualquer outra tela. O editor fica então centralizado, com a mesma largura das outras páginas da Biblioteca. O painel tem **Abrir editor**, **Abrir ao lado** (exibição dividida) e **Ocultar painel**. Veja [o painel lateral](../characters/library-organization.md#very-wide-windows-the-side-panel).

### Organize os seus lorebooks

- **⋯** no fim de uma linha (ou um clique com o botão direito na linha) oferece **Tags**, **Duplicate** (duplicar), **Move to folder** (mover para uma pasta), **Export**, **Select** e **Delete**. Em uma tela sensível ao toque, pressione e segure a linha. **Duplicate** copia o lorebook com todas as entradas e abre a cópia. **Tags** adiciona uma das tags da página ao lorebook ou a remove, e **Nova tag…** cria uma nova.
- Arraste uma linha para cima ou para baixo de outra para definir a sua própria ordem. O menu de ordenação muda para **My order**.
- **New folder** (nova pasta, o ícone de pasta ao lado do título) adiciona uma pasta de biblioteca. Arraste um lorebook para cima dela ou use **Move to folder**. Essas pastas são diferentes das pastas de entradas dentro de um lorebook. Clique em uma pasta para recolhê-la e use o **⋯** dela para renomeá-la ou excluí-la. Excluir uma pasta mantém os lorebooks dela.
- **Excluir** move o lorebook para **Excluídos recentemente**, com **Desfazer** na mensagem de confirmação. Restaure-o ali em até 30 dias para recuperar as entradas e os vínculos com personagens e chats. Veja [Excluídos recentemente](../chats/managing-chats.md#recently-deleted).
- **Select** (o ícone de marca de seleção ao lado do título) coloca uma caixa de seleção em cada linha. Escolha os lorebooks e use a barra na parte de baixo: **Move to folder**, **On or off** (ativado ou desativado), **Export** (um `marinara-lorebooks.zip`) ou **Delete**.

## No layout clássico: o painel Lorebooks

O painel clássico mostra as mesmas pastas e a mesma ordem em uma lista. No topo do painel, **Baixar** abre o Card Browser nos lorebooks disponíveis para download, e **Abrir Biblioteca** abre a biblioteca de lorebooks, uma página inteira com os seus lorebooks, suas imagens, descrições e contagens de entradas. Clique em um lorebook ali para vê-lo maior; **Editar lorebook** abre o editor, e **Ativo** liga ou desliga o lorebook para todos os chats.

Abaixo deles ficam dois botões.

- **Adicionar** abre a janela **Criar lorebook**.
- **Importar** abre a faixa **Importar lorebook** no topo da página, com as opções de importação e um botão **Procurar…**. Veja [Importar e exportar lorebooks](import-export.md).

Abaixo dos botões:

- **Search lorebooks** (buscar lorebooks) filtra por nome, descrição, nomes de personagem ou persona vinculados e tags. `tag:name` também funciona aqui.
- **Tags**, ao lado da caixa de busca, mostra só os lorebooks com todas as tags que você escolher, ou **Untagged** (sem tags). Veja [Tags](../characters/library-organization.md#tags).
- **Sort order** (ordem de exibição) oferece **Manual order**, **A-Z**, **Z-A**, **Newest**, **Oldest**, **Most tokens** (mais tokens) e **Fewest tokens** (menos tokens). As ordenações por tamanho usam o tamanho estimado de todas as entradas de um lorebook, inclusive as desativadas, que também aparece em cada linha. Com **Manual order** (ordem manual), arraste os lorebooks para o lugar, ou use <kbd>Alt</kbd>+<kbd>Up</kbd> e <kbd>Alt</kbd>+<kbd>Down</kbd>.
- **Mais ações** (os três pontos) tem **Selecionar lorebooks**, que ativa a seleção múltipla para **Ativar**, **Desativar**, **Mover**, **Exportar** ou **Excluir** vários lorebooks de uma vez.
- **New folder** (nova pasta) cria uma pasta de biblioteca. Arraste um lorebook para cima dela. No celular, segure o lorebook e depois arraste. Essas pastas são diferentes das pastas de entradas dentro de um lorebook. Pastas podem conter outras pastas: veja [Pastas dentro de pastas](../characters/library-organization.md#folders-inside-folders).

Cada linha tem um botão que adiciona o lorebook ao chat aberto, **Copiar** (duplica o lorebook) e **Excluir**. Eles aparecem quando você passa o mouse sobre a linha e ficam sempre visíveis no celular. Um lorebook desativado mostra o selo **DESATIVADO**. Clique na imagem para enviar uma ou substituí-la.

### Categorias

Uma categoria é um rótulo para a biblioteca. Ela não muda quando o lorebook é ativado. As abas são **Todos**, **Ativo** (lorebooks relevantes para o chat aberto), **Mundo**, **Personagem**, **NPC**, **Grimório** e **Outros**. Você pode mudar a categoria de um lorebook em **Configurações do lorebook**, onde **Outros** se chama **Sem categoria**.

## Salve um conjunto de lorebooks

Um conjunto de lorebooks é um grupo nomeado de lorebooks que você usa juntos, como os lorebooks de um cenário. Você escolhe o grupo inteiro de uma vez, em vez de cada lorebook. Um conjunto faz referência aos seus lorebooks e não os copia.

1. Na página **Lorebooks**, clique em **Conjuntos** (ao lado de **Livros**) e depois em **Novo conjunto**. No painel **Lorebooks** clássico, clique em **Novo conjunto**; o novo conjunto abre em **Conjuntos de lorebooks**.
2. Digite um nome em **Nome do conjunto**.
3. Clique em **Choose lorebooks** (escolher lorebooks) e marque os lorebooks do conjunto. Cada mudança é salva automaticamente.

Para editar depois, clique no conjunto em **Conjuntos de lorebooks**. **Excluir conjunto** remove o conjunto e mantém os lorebooks na biblioteca. Um lorebook excluído sai de todos os conjuntos.

Escolha em **Usar conjunto salvo**, acima de **Escolher lorebooks**. O campo aparece após criar um conjunto, nestes locais:

- **Mais opções → Lorebooks** na página de configuração de um novo roleplay.
- Os lorebooks de fontes fixas de um agente, como Knowledge Router. Veja [Fontes de conhecimento: agentes de recuperação e roteamento](../agents/knowledge-sources.md#choose-the-sources).

Escolher substitui os lorebooks selecionados. Depois você pode adicionar ou remover lorebooks para o chat ou agente sem mudar o conjunto salvo.

## Guias relacionados

- [Entradas de lorebook: chaves, posição e momento de acionar](entries.md)
- [Orçamento de tokens e recursão em lorebooks](token-budgets.md)
- [Busca semântica para lorebooks](semantic-search.md)
- [Vincular lorebooks a personagens e personas](linking-to-characters.md)
- [Importar e exportar lorebooks](import-export.md)
- [Fontes de conhecimento: agentes Retrieval e Router](../agents/knowledge-sources.md)
