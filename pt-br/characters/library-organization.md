# Organizando a biblioteca de personagens

A página **Personagens** da Biblioteca (à direita) lista todos os personagens que você criou ou importou. Use-a para buscar, ordenar, agrupar personagens em pastas, marcar favoritos, filtrar por tags e exportar ou excluir vários de uma vez.

<a id="the-characters-page"></a>

## A página Personagens

Abra **Biblioteca → Personagens**. A página mostra os personagens como cartões com retratos. No topo:

- **Navegar on-line** abre o [Navegador de cards](bot-browser.md) para encontrar personagens em sites públicos.
- **Importar** importa um arquivo de personagem. Veja [Importar e exportar cards de personagem](import-export.md).
- **Novo personagem** abre um personagem novo, ainda não salvo, como uma página; ele é salvo quando você clica em **Salvar** (veja [Criar um personagem](creating-and-editing-characters.md#create-a-character)). O cartão **Novo personagem** na grade faz o mesmo, em branco ou a partir de um modelo.
- **Buscar personagens ou tag:name** filtra os cartões (veja [Busca](#search)).
- **Tags**, ao lado da caixa de busca, filtra os cartões pelas tags que você escolher (veja [Tags](#tags)).
- **Favoritos** e **Editados recentemente** filtram os cartões. No celular, eles ficam em uma única lista **Filtrar**.
- O menu de ordenação oferece **A a Z**, **Z a A**, **Mais novos**, **Mais antigos** e **Minha ordem**.
- Os três botões de tamanho deixam os cartões pequenos, médios ou grandes.
- **Nova pasta** (o ícone de pasta) e **Selecionar** (o ícone de marca de seleção) ficam ao lado do título da página. Os personagens excluídos ficam em [Excluídos recentemente](../chats/managing-chats.md#recently-deleted) por 30 dias. Abra essa lista pelo botão **Excluídos recentemente** (uma lixeira com uma seta de restauração) no topo da lista de Chats, ou por **Configurações → Dados → Excluídos recentemente**.

Em toda página de lista da Biblioteca, **Novo** abre um item novo, ainda não salvo, como uma página. Nada é salvo até você clicar em **Salvar**.

Em uma janela larga, a página Personagens, assim como a Tela inicial e as outras listas da Biblioteca (Personas, Lorebooks, Presets, Conexões, Agentes, Recursos e as demais), fica em uma coluna centralizada com largura próxima à da Tela inicial. Um personagem, lorebook ou preset que você abre para editar continua usando toda a largura.

Clique em um cartão para abrir o personagem. O botão **Chat** dele inicia um chat com esse personagem. Com muitos personagens, clique em **Carregar mais** na parte de baixo. No teclado, as teclas de seta movem o foco entre os nomes dos cartões (<kbd>Home</kbd> e <kbd>End</kbd> vão para o primeiro e o último), e <kbd>Enter</kbd> abre o card.

<a id="very-wide-windows-the-side-panel"></a>

### Janelas muito largas: o painel lateral

Quando a própria página é muito larga (cerca de 2560 pixels ou mais com a barra lateral aberta, como em um monitor ultrawide), Personagens, Personas, Lorebooks e Presets mostram um **painel lateral** ao lado da lista. A lista mantém a largura habitual de cerca de 1300 pixels, o painel fica logo ao lado, e os dois ficam centralizados juntos na página. Documentação, Configurações, Início e um chat com janelas acopladas ao lado seguem a mesma regra. Janelas mais estreitas, incluindo as de 1920 e 1440 pixels, não mudam. As páginas sem painel lateral (os editores, Conexões, Configurações de chat, Scripts de regex e os chats de Conversation) ficam centralizadas nessa mesma largura, em vez de se estenderem pela tela. Na página da Professor Mari, as respostas dela e a caixa onde você escreve mantêm uma largura de leitura de cerca de 800 pixels, centralizada, em todas as telas.

- Um **clique** abre um cartão ou linha como página inteira, como em qualquer outra tela. O painel mostra o cartão ou linha sobre o qual o ponteiro do mouse está, ou aquele ao qual você chega com <kbd>Tab</kbd> ou as teclas de seta; <kbd>Enter</kbd> abre o item.
- Para um personagem, o painel mostra a imagem, a descrição, a primeira mensagem, seus chats com ele, os lorebooks dele e o orçamento de tokens por campo, com **Chat**, **Editar** e **Abrir ao lado**. Uma persona mostra o mesmo tipo de informação e os chats em que você a interpreta.
- Para um lorebook, ele mostra as entradas em uma tabela (palavras-chave, tokens e quando cada uma é ativada); clique em uma entrada para lê-la. Para um preset, ele mostra os detalhes e os chats que o usam. Os dois têm **Abrir editor** e **Abrir ao lado**.
- **Abrir ao lado** abre o item no segundo lado da visualização dividida, e a lista fica no primeiro. Na visualização dividida, cada lado é mais estreito, então o painel deixa de aparecer ali.
- **Ocultar painel**, na linha do título do painel, o esconde nesse tipo de página (Personagens, Lorebooks…), em todos os dispositivos. **Mostrar painel**, ao lado do título da página, o traz de volta.

<a id="a-cards-actions"></a>

### Ações de um cartão

Passe o mouse sobre um cartão e clique em **⋯** no canto superior esquerdo, ou clique com o botão direito no cartão. Em uma tela sensível ao toque, toque em **⋯** no canto superior direito do cartão ou mantenha o cartão pressionado. O menu tem:

- **Duplicar** faz uma cópia do personagem.
- **Mover para uma pasta** coloca o personagem em uma pasta ou o tira dela com **Sem pasta**.
- **Tags** edita as tags deste personagem: cada tag da biblioteca fica marcada quando o personagem a tem, e escolher uma a adiciona ou remove. **Nova tag…** pede um nome e a adiciona. Para filtrar a página por uma tag, use o botão **Tags** ao lado da caixa de busca.
- **Adicionar aos favoritos** (ou **Remover dos favoritos**) marca o personagem sem abri-lo.
- **Exportar** baixa o personagem no formato nativo do Marinara.
- **Selecionar** inicia a seleção, com esse cartão já selecionado.
- **Excluir** move o personagem para **Recently deleted** depois que você confirma. Uma mensagem **Moved … to Recently deleted** com **Desfazer** aparece por alguns segundos. Depois disso, você pode restaurá-lo em [Excluídos recentemente](../chats/managing-chats.md#recently-deleted) por 30 dias, com seus chats, vínculos de lorebooks, sprites e galeria.

### A sua própria ordem

Arraste um cartão e solte antes ou depois de outro cartão. O menu de ordenação muda para **Minha ordem** e mantém essa ordem até você escolher outra ordenação. Escolha **Minha ordem** de novo para voltar a ela. A **Ordem manual** do painel clássico é a mesma ordem.

### Pastas

1. Clique em **Nova pasta** ao lado do título da página. Uma pequena janela pede o nome da pasta (**Cancelar** não cria nenhuma pasta). A pasta aparece acima dos cartões.
2. Para renomeá-la depois, clique em **⋯** na pasta e escolha **Renomear**.
3. Arraste um cartão para cima da pasta ou use **Mover para uma pasta** no menu do cartão.

Uma pasta aberta sem nada dentro informa que está vazia e como preenchê-la. Clique no nome de uma pasta para recolhê-la ou expandi-la. O número ao lado do nome é a quantidade de personagens que ela contém. **Excluir pasta**, no menu **⋯** da pasta, remove apenas a pasta: os personagens dela voltam para a página.

<a id="export-or-delete-many-characters"></a>

### Exportar ou excluir vários personagens

1. Clique em **Selecionar** ao lado do título da página. Uma caixa de seleção aparece em cada cartão.
2. Clique nos cartões que você quer. Uma barra na parte de baixo mostra quantos estão selecionados, com **Selecionar tudo**. <kbd>Shift</kbd>+clique seleciona todos os cartões desde o último em que você clicou até este, e <kbd>Ctrl</kbd>+<kbd>A</kbd> (<kbd>⌘</kbd>+<kbd>A</kbd> no Mac) seleciona todos os cartões mostrados.
3. Escolha **Mover para pasta**, **Tags**, **Exportar** ou **Excluir** na barra.

**Tags** na barra lista todas as tags da biblioteca: escolher uma a adiciona a todos os personagens selecionados, ou a remove quando todos já a têm. **Nova tag…**, no topo, adiciona a todos eles uma tag que você digitar. Um nome que corresponde a uma tag existente, mas com maiúsculas e minúsculas diferentes, usa a tag existente.

**Exportar** baixa um único zip chamado `marinara-characters.zip`. **Excluir** pede confirmação antes e depois move os personagens para **Recently deleted**; um único **Desfazer** traz todos de volta. Clique em **X** na barra ou pressione <kbd>Esc</kbd> para encerrar a seleção.

A ordenação **Favoritos primeiro** e a exclusão de uma tag de todos os personagens ficam no painel Personagens do layout clássico, descrito abaixo. Mude para ele com **Novo layout** em **Configurações → Aparência → Tema**, e volte pelo mesmo caminho.

## No layout clássico: o painel Personagens

No topo do painel, você pode:

- Clicar em **Download** (baixar) para abrir o [Card Browser](bot-browser.md) e encontrar personagens em sites públicos.
- Clicar em **Open Library** (abrir a biblioteca) para abrir uma grade maior, em página inteira, com os mesmos personagens.
- Clicar em **New** (o ícone de mais) para abrir a janela **Criar personagem**.
- Clicar em **Import** (o ícone de download) para importar um arquivo de personagem. Veja [Importar e exportar cards de personagem](import-export.md).
- Clicar em **Select** (o ícone de check) para ligar o modo de seleção e agir em lote.

A biblioteca completa preserva o card selecionado, a ordenação e a posição da rolagem quando você abre um personagem para editar e volta.

Cada linha mostra o avatar, o nome, uma linha de título opcional, o criador e a versão, até 3 tags e uma estimativa aproximada de tokens. Um pequeno selo de estrela marca um favorito. Passe o mouse sobre uma linha para ver **Duplicate** (duplicar) e **Delete** (excluir). Se você tiver muitos personagens, clique em **Load more** (carregar mais), no rodapé, para carregar a próxima página.

<a id="search"></a>

## Busca

Digite na caixa de busca no topo. O texto de exemplo é **Buscar personagens ou tag:name** (**Buscar personagens/tags** no layout clássico). O texto comum busca no nome, nos outros nomes, no título, na descrição, no resumo, nas Notas do criador e nas tags de um personagem, sem diferenciar maiúsculas de minúsculas. Digitar `knight` mostra todos os personagens com "knight" em qualquer um desses campos. `tag:` seguido de parte de uma tag busca apenas nas tags. Os seletores de personagem (ao adicionar um personagem a um chat, por exemplo) buscam da mesma forma.

| Busca | O que encontra |
| --- | --- |
| `male genshin` ou `male,genshin` | Cards que têm as duas tags exatas. |
| `male "Modern AU"` | Coloque entre aspas uma tag que tenha espaços ou vírgulas. |
| `-tag:"slow burn"` | Esconde todo card com essa tag, mesmo que o resto da busca corresponda. |
| `-vampire` | O mesmo, para uma tag de uma palavra só. As aspas podem ficar de fora. |
| `mage -tag:"villain"` | Cards que correspondem a "mage", sem os que têm a tag "villain". |

A busca comum por frases continua funcionando. A mesma busca funciona na Character Library em página inteira e para personas.

## Ordenação (layout clássico)

O menu suspenso de ordenação do painel clássico tem:

| Opção | O que faz |
| --- | --- |
| **Manual order** (ordem manual) | A ordem que você mesmo definiu. |
| **A-Z** | Nomes de A a Z. |
| **Z-A** | Nomes de Z a A. |
| **Newest** | Os criados mais recentemente primeiro. |
| **Oldest** | Os criados há mais tempo primeiro. |
| **Favorites** | Favoritos primeiro, depois o resto. |
| **Most tokens** (mais tokens) | Cards maiores primeiro, pelo tamanho estimado mostrado em cada linha. As pastas são ordenadas pelo total dos cards delas. |
| **Fewest tokens** (menos tokens) | Cards menores primeiro. |

A ordenação por tamanho ajuda a encontrar cartões para encurtar ou ampliar. A contagem estima o tamanho do texto do próprio cartão, sem usar o tokenizador do modelo. Personas, lorebooks e presets de prompt oferecem as mesmas duas opções.

Para definir uma ordem manual, arraste uma linha para cima ou para baixo, ou pressione <kbd>Alt</kbd>+<kbd>Up</kbd> ou <kbd>Alt</kbd>+<kbd>Down</kbd> em uma linha com foco. Qualquer um dos dois muda a ordenação para **Manual order**.

## Pastas (layout clássico)

As pastas agrupam personagens relacionados, por exemplo por história ou série, para facilitar a consulta de uma lista longa. Elas são opcionais, e o novo layout mostra as mesmas pastas.

1. Clique em **New Folder** (nova pasta). Aparece uma pasta chamada **unnamed**.
2. Renomeie a pasta: dê um duplo clique ou um toque duplo nela, ou selecione-a e pressione <kbd>F2</kbd>. Digite o novo nome e pressione <kbd>Enter</kbd>.
3. Arraste a linha de um personagem para cima da pasta para colocá-lo dentro dela. Assim que existir uma pasta, uma linha de ajuda mostra **Drag and drop characters to folders, double-click or double-tap to rename**.

Para tirar um personagem, passe o mouse sobre a linha dele dentro da pasta e clique no botão de remover da pasta, ou arraste-o para fora. Clique em uma pasta para expandir ou recolher. O número ao lado do nome indica quantos personagens ela tem.

Em uma tela sensível ao toque, mantenha uma linha pressionada para pegá-la e depois arraste. Um swipe normal continua rolando a lista.

Para mover vários de uma vez, segure uma linha e toque em outras linhas com um segundo dedo para adicioná-las a uma pilha. Depois, arraste a pilha para uma pasta.

Para excluir uma pasta, passe o mouse sobre ela e clique no botão de lixeira dela. Uma pasta com personagens pede confirmação: **Delete "name"? Its N characters will stay in the library and move out of the folder.** Uma pasta vazia é removida na hora. Excluir uma pasta nunca exclui os personagens que estão dentro dela.

<a id="folders-inside-folders"></a>

## Pastas dentro de pastas

Uma pasta pode conter outras pastas, até seis níveis de profundidade. Por exemplo, uma pasta **Fantasia** pode ter uma pasta para cada série. As pastas se aninham da mesma forma nas páginas Personagens, Personas, Lorebooks, Presets, Scripts de regex e Configurações de chat, em **Conexões**, na lista de chats e nos painéis clássicos.

- Para criar uma pasta dentro de outra, abra o menu **⋯** da pasta (ou clique nela com o botão direito) e escolha **Nova subpasta**, depois digite um nome. Nos painéis clássicos, passe o ponteiro sobre a pasta e clique em **Nova subpasta**.
- Para colocar uma pasta dentro de outra, arraste-a para essa pasta (o nome dela, ou o centro da imagem nas páginas Personagens e Personas). Em uma tela sensível ao toque, mantenha a pasta pressionada primeiro. Ou escolha **Mover pasta** no menu **⋯** dela e escolha o destino. **Nível superior** a tira de todas as pastas.
- Para tirar uma pasta de dentro de outra, arraste-a para a linha de voltar da pasta em que ela está, o que a move um nível acima, ou para algo que não esteja em uma pasta, o que a move para o nível superior. Nos painéis clássicos, solte-a acima ou abaixo de uma pasta para colocá-la ao lado dessa pasta, no mesmo nível.

Nas páginas Personagens e Personas, abrir uma pasta mostra as pastas dentro dela acima dos cards, e a linha de voltar sobe uma pasta por vez. Nas páginas de lista, uma pasta dentro de outra fica abaixo dela, com recuo, e fechar uma pasta oculta as pastas dentro dela. O número ao lado de uma pasta conta o que ela e suas subpastas contêm. Uma busca mostra cada pasta com uma correspondência, no nível dela. Os seletores, como os de presets e lorebooks em **Configurações do chat**, também mostram as subpastas abaixo da pasta que as contém.

Excluir uma pasta que fica dentro de outra move o que ela continha, inclusive as subpastas, para essa outra pasta. Excluir uma pasta do nível superior move as subpastas dela para o nível superior.

Uma pasta não pode ficar dentro de si mesma ou de uma de suas próprias subpastas, nem passar de seis níveis de profundidade. Marinara explica o motivo quando você tenta.

## Usar uma pasta como equipe de chat em grupo

Cada pasta também é uma equipe salva para chats em grupo. Quando você monta um chat com mais de um personagem, **Add from Folder** (adicionar a partir de uma pasta) adiciona todos os personagens de uma pasta em uma única etapa. Veja [Chats em grupo e conversas em grupo](../chats/group-chats.md).

## Favoritos e tags

### Favoritos

Abra um personagem e clique na estrela **Favorito** dele (ou em **⋯ › Adicionar aos favoritos**) para ativá-la ou desativá-la. A mudança é salva imediatamente, como a estrela em um cartão da Biblioteca, e não altera a versão do card. Na página Personagens, um favorito mostra uma pequena estrela depois do nome, nos cartões e na lista, e o filtro **Favoritos** mostra apenas os favoritos. No painel clássico, os favoritos mostram um pequeno selo de estrela, e três botões abaixo da caixa de busca filtram a lista:

- **All** mostra todos os personagens.
- **Favs** mostra só os favoritos.
- **Non-favs** mostra só os personagens que não são favoritos.

Você também pode escolher **Favorites** no menu suspenso de ordenação para levar os favoritos para o topo.

### Tags

Tags são rótulos como `fantasy` ou `slow burn`. Você as adiciona no editor de personagem. Veja [Criando e editando personagens](creating-and-editing-characters.md#details). As importações adicionam **Importado** e uma tag da origem do card, como **ST** ou **CharX**. Veja [Opções de importação](import-export.md#import-options).

Para filtrar por tag na página Personagens:

1. Clique em **Tags** ao lado da caixa de busca. Abre uma lista de todas as tags, com o número de personagens que têm cada uma.
2. Digite em **Buscar tags** para encontrar uma e clique nas tags que você quer. Com várias selecionadas, só aparecem os personagens que têm **todas** elas. **Sem tags** mostra os personagens sem tags.

Quando uma busca não encontra nada enquanto há tags ou **Favoritos** selecionados, a página informa quais filtros estão ativos, com **Limpar filtros** para removê-los.
3. O botão **Tags** mostra quantas você selecionou. Clique em **Limpar** na lista para removê-las.

As páginas **Personas** e **Lorebooks** têm o mesmo botão **Tags**, e **Presets** também tem um. Digitar `tag:name` na caixa de busca continua funcionando em todas elas.

No painel clássico, quando os seus personagens têm tags, aparece um botão **Tags** com uma contagem, como **Tags (12)**. Clique nele para expandir a lista completa:

- Clique em uma tag para incluí-la como filtro. Com várias tags selecionadas, um personagem corresponde se tiver qualquer uma delas.
- Clique no X de uma tag para excluí-la de todos os personagens que a têm. Marinara pede confirmação: **Remove tag "name" from all characters?**
- **Clear** (limpar) aparece assim que um filtro de tag está ativo. Clique nele para limpar os filtros de tag.

Para esconder uma tag em vez disso, use `-tag:` na caixa de busca, como mostrado em [Busca](#search).

## Exportar ou excluir vários personagens (layout clássico)

1. Clique em **Select** no topo do painel. Uma caixa de seleção aparece em cada linha.
2. Clique nos personagens que você quer. O cabeçalho do painel mostra quantos estão selecionados.
3. Use a barra de ações no rodapé.

A barra de ações tem dois botões:

- **Export** (exportar) baixa os personagens selecionados em um único zip chamado `marinara-characters.zip`, no formato nativo do Marinara.
- **Delete** remove os personagens selecionados. Marinara pede confirmação antes: **Delete N characters?**

No modo de seleção, você também pode arrastar juntos os personagens selecionados para dentro de uma pasta. Para os formatos de arquivo, veja [Importar e exportar cards de personagem](import-export.md).

## Guias relacionados

- [Importar e exportar cards de personagem](import-export.md)
- [Criando e editando personagens](creating-and-editing-characters.md)
- [Chats em grupo e conversas em grupo](../chats/group-chats.md)
