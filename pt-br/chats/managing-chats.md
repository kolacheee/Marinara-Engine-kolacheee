# Como gerenciar a lista de chats

Os seus chats ficam na barra lateral à direita, em **Chats**. Clique em **Biblioteca** no canto superior direito para mostrar a barra lateral e escolha **Chats** no seletor no topo dela (o outro lado é **Biblioteca**). Enquanto a barra lateral mostra a Biblioteca, o botão **Biblioteca** fica iluminado; clique nele de novo para ocultá-la. Enquanto ela mostra **Chats**, o botão muda para a Biblioteca. No celular ou tablet, toque no botão de pilha no canto superior direito; a barra lateral desliza sobre a página com o mesmo seletor. Use a lista de chats para começar, encontrar, ordenar, organizar e excluir chats.

## A lista de chats e as abas de modo

No topo ficam **Importar**, **Nova pasta**, **Selecionar chats**, **Chats arquivados**, **Excluídos recentemente** e **Novo**. No celular, todos menos **Novo** ficam no menu **⋯** ao lado dele. Abaixo ficam três abas de modo, cada uma com a quantidade de chats que contém. Cada aba lista apenas os chats daquele modo. Sem um chat aberto, a lista começa no modo do chat mais recente; um chat aberto mostra a aba do próprio modo. Em uma barra lateral muito estreita, as abas primeiro deixam de mostrar os ícones e as contagens, e só depois abreviam **Conversation** para **Convo**.

| Aba | Modo |
| --- | --- |
| **Conversation** | Conversation: um chat no estilo de aplicativo de mensagens. |
| **Roleplay** | Roleplay: uma cena com personagens e acompanhamento do mundo. |
| **Game** | Game: um RPG para um só jogador, conduzido pela IA. |

Cada linha mostra o nome do chat e os avatares dos personagens dele. Nos chats de Conversation, um ponto colorido em um avatar mostra o status daquele personagem. Um selo vermelho é a quantidade de mensagens não lidas. Uma linha com um pequeno ícone de ramificação e um número é um chat com várias ramificações, agrupadas em uma só linha. Veja [Ramificações de chat](branches.md). No fim, cada linha mostra quando o chat foi usado pela última vez e quantas mensagens ele tem. Desative qualquer uma dessas informações em **Configurações → Aparência → Layout**. No celular com tamanho de texto grande, essas informações são omitidas para dar espaço ao nome. Por último na linha fica **Mais ações** (⋯). Esse botão abre o mesmo menu que clicar com o botão direito na linha: **Renomear**, **Tags**, **Mover para pasta**, **Fixar**, **Exportar**, **Arquivar** e **Excluir**, na mesma ordem do menu de uma linha da Biblioteca. **Mover para pasta** só aparece quando a aba tem pelo menos uma pasta. Em uma tela sensível ao toque, ele abre esse menu em um painel, o mesmo que aparece ao manter a linha pressionada. Linhas de ramificações e de pastas também têm um menu ⋯. Em uma barra lateral estreita, o ⋯ aparece quando você aponta o mouse para a linha. No computador, apontar o mouse para uma linha também mostra uma prévia do chat.

Os chats fixados ficam no início da lista. Para fixar um, clique no ⋯ dele ou clique nele com o botão direito (ou deslize-o para a esquerda em uma tela sensível ao toque) e escolha **Fixar**.

## Arquivar um chat

Arquive um chat para guardá-lo sem excluir. Ele mantém todas as mensagens e configurações.

1. Clique no ⋯ da linha do chat, ou clique com o botão direito na linha, e escolha **Arquivar**. Em uma tela sensível ao toque, você também pode manter a linha pressionada e tocar em **Arquivar**.

O chat sai da lista de Chats e de **Chats recentes** no Início, junto com todas as ramificações dele. Uma mensagem **"…" arquivado** com **Desfazer** aparece por alguns segundos. Um chat arquivado não envia mensagens por conta própria. A busca (<kbd>Ctrl</kbd>+<kbd>K</kbd>) ainda o encontra, abaixo dos chats não arquivados, e o marca como **Arquivado**.

Para ver os chats arquivados, clique em **Chats arquivados** (a caixa) no topo da lista de Chats. No celular, fica no menu **⋯** ao lado de **Novo**. A lista passa a mostrar apenas chats arquivados, com **Mostrando chats arquivados** acima deles. Clique em **Voltar a todos os chats** para sair. Se todos os chats de uma aba estiverem arquivados, a aba vazia também oferece **Mostrar chats arquivados**.

Para trazer um chat de volta, abra **Chats arquivados**, clique no ⋯ da linha e escolha **Desarquivar**.

## Começar um chat

Antes de começar: adicione pelo menos uma conexão em **Connections** (Conexões). Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Clique na aba do modo que você quer.
2. Clique em **Novo** no topo da lista. A dica do botão é **Nova conversa**, **Novo roleplay** ou **Novo jogo**, conforme a aba. Você também pode começar um em **Conversation**, **Roleplay** ou **Game** na tela inicial.

Marinara cria o chat e abre sua página de configuração em uma nova aba: uma página com as escolhas principais e **Mais opções** para o restante. Veja [Conversation Mode: primeiros passos](../conversation/getting-started.md), [Roleplay Mode: primeiros passos](../roleplay/getting-started.md) e [Game Mode: primeiros passos](../game/getting-started.md). Até você terminar a configuração, o chat fica fora da lista. Se você sair da configuração e escolher mantê-la, ele aparece como **Configuração não concluída**, para você poder retomá-la. O chat começa com o nome **Nova conversa**, **Novo roleplay** ou **Novo jogo**. Assim que você escolhe os personagens, ele recebe os nomes deles, como **Luna** ou **Luna, Sam**, tanto se você o iniciou pela tela inicial quanto pela lista de Chats ou pela página de um personagem. Se outro chat já tem esse nome, o novo recebe um número: **Luna (2)**, **Luna (3)**. O modo não faz parte do nome, porque toda lista o mostra ao lado do nome. Se você fixou uma configuração de chat padrão para Conversation ou Roleplay, Marinara a aplica ao novo chat. Veja [Configurações de chat](settings-profiles.md).

Se não funcionou: sem nenhuma conexão salva, a janela **Nova conexão** abre no lugar de um chat. Escolha um serviço, clique em **Connect** (conectar) e depois escolha um modelo. O passo a passo completo está em [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

## Importar um chat

Você pode importar um registro de chat `.jsonl` do SillyTavern ou do Marinara.

1. Clique na aba do modo em que o chat deve entrar.
2. Clique no botão **Importar** (a seta de download) no topo da lista. O rótulo dele é **Importar JSONL de chat do SillyTavern ou do Marinara**.
3. Escolha o seu arquivo `.jsonl`.

Marinara cria o chat, abre-o e mostra **Imported N messages**. Para os formatos de exportação e a exportação em lote, veja [Exportar e importar chats](export-import.md).

Se não funcionou: uma mensagem pequena na parte de baixo da tela diz **Import failed**, com o motivo. Só arquivos `.jsonl` são aceitos.

## Renomear um chat

O nome do chat é só para você. Ele não é enviado ao modelo.

1. Abra o chat e depois abra **Configurações do chat**.
2. Em **Nome do chat**, clique no nome atual.
3. Digite o nome novo e pressione <kbd>Enter</kbd> ou clique na marca de seleção.

Veja [Configurações do chat](chat-settings.md) para saber como abrir o painel.

<a id="delete-a-chat"></a>

## Excluir um chat

1. Clique no ⋯ da linha do chat, ou clique com o botão direito na linha, e escolha **Excluir**. Em uma tela sensível ao toque, você também pode deslizar a linha para a esquerda, ou mantê-la pressionada, e tocar em **Excluir**.
2. O chat vai para Excluídos recentemente na hora. Se você ativou **Confirmar antes de excluir**, a caixa de diálogo **Excluir "nome do chat"?** pergunta antes: clique em **Excluir**.

O chat sai da lista na hora, e uma mensagem **… movido para Excluídos recentemente** com **Desfazer** aparece por alguns segundos. **Desfazer** restaura o chat como estava (e o abre de novo se ele estava aberto). Quando a mensagem fecha, você ainda pode recuperar o chat por 30 dias: veja [Excluídos recentemente](#recently-deleted). A exclusão também interrompe qualquer resposta que ainda esteja sendo escrita para aquele chat. Para excluir vários de uma vez, veja [Selecionar vários chats](#selecting-multiple-chats); a exclusão de vários chats tem um único **Desfazer** para todos eles.

Se o chat tiver várias ramificações, uma caixa de diálogo diz quantas são e oferece duas opções:

- **Delete This Branch Only** (excluir só esta ramificação) remove a ramificação em que você clicou.
- **Delete All N branches** (excluir todas as N ramificações) remove todas as ramificações do grupo.

Para gerenciar as ramificações sem excluir o chat, veja [Ramificações de chat](branches.md).

A configuração geral do aplicativo **Confirmar antes de excluir** decide se Marinara pergunta antes de um chat, personagem, persona, lorebook ou preset ir para Excluídos recentemente. Ela vem desativada por padrão, porque **Desfazer** e **Excluídos recentemente** trazem o item de volta. Encontre-a em **Configurações → Geral → Confirmações e ajuda**. A exclusão definitiva (**Excluir agora** ou **Esvaziar lixeira** em Excluídos recentemente) sempre pede confirmação.

<a id="recently-deleted"></a>

### Excluídos recentemente

Chats, personagens, personas, lorebooks e presets excluídos ficam em **Excluídos recentemente** por 30 dias e depois são removidos definitivamente. Para abrir a lista, clique em **Excluídos recentemente** (a lixeira com uma seta de restauração) no topo da lista de Chats. No celular, fica no menu **⋯** ao lado de **Novo**. A busca (<kbd>Ctrl</kbd>+<kbd>K</kbd>) também encontra essa lista. Você também pode abri-la em **Configurações → Dados → Excluídos recentemente → Abrir Excluídos recentemente**.

O menu **Mostrar** escolhe o conteúdo da lista: **Tudo**, **Chats**, **Personagens**, **Personas**, **Lorebooks** ou **Presets**. A coluna **Tipo** indica o que é cada linha.

- **Restaurar** em uma linha devolve aquele item ao lugar onde estava. Um personagem, persona, lorebook ou preset restaurado mantém todos os vínculos: os chats que o usavam, os lorebooks vinculados, o avatar, os sprites e a galeria.
- **Excluir agora** remove aquele item definitivamente, com suas imagens.
- **Esvaziar lixeira** remove definitivamente tudo o que a lista mostra. Isso não pode ser desfeito.

## Pastas de chats

As pastas agrupam chats dentro de uma aba de modo.

1. Abra uma aba que tenha pelo menos um chat.
2. Clique em **Nova pasta** (o botão de pasta no topo da lista). A nova pasta abre com o campo de nome preenchido com **sem nome** (depois **sem nome 2**, **sem nome 3**). Digite um nome e pressione <kbd>Enter</kbd>.

| Para fazer isto | Faça isto |
| --- | --- |
| Renomear uma pasta | Escolha **Renomear** no menu ⋯ da linha da pasta (ou clique com o botão direito na linha da pasta), dê um clique duplo ou toque duplo nela, ou coloque o foco nela e pressione <kbd>F2</kbd>. Um nome vazio é ignorado. |
| Excluir uma pasta | Escolha **Excluir pasta** no menu ⋯ da linha da pasta, ou clique com o botão direito na linha da pasta. Uma caixa de diálogo **Delete Folder** (excluir a pasta) aparece quando a pasta tem chats. Os chats vão para a pasta acima dela, ou para o nível principal, e não são excluídos. |
| Criar uma pasta dentro de outra | Escolha **Nova subpasta** no menu ⋯ da linha da pasta. As pastas podem ter até seis níveis: veja [Pastas dentro de pastas](../characters/library-organization.md#folders-inside-folders). |
| Mover uma pasta para outra | Escolha **Mover pasta** no menu ⋯ da linha da pasta e escolha o destino, ou arraste-a até o nome da outra pasta. |
| Reordenar as pastas | Arraste uma pasta para cima ou para baixo. O menu de ordenação passa para **Custom** (personalizado). |
| Mover um chat para uma pasta | Clique no ⋯ da linha do chat (ou clique com o botão direito na linha) e escolha **Mover para pasta**, depois a pasta. Ou arraste a linha até a pasta. Em uma tela sensível ao toque, mantenha o chat pressionado, toque em **Mover para pasta** e escolha a pasta. |
| Tirar um chat de uma pasta | **Mover para pasta → Sem pasta**, ou arraste-o até a área vazia abaixo das pastas. |

Com vários chats selecionados, arrastar um deles move a seleção inteira. Os chats que estão fora das pastas aparecem abaixo das pastas. Uma pasta aberta sem chats mostra **Vazia. Arraste chats para cá.**, para que os chats listados depois dela não sejam confundidos com os dela.

## Buscar, ordenar e filtrar

### Encontrar um chat pelo nome

Cada aba tem uma caixa de busca. O texto de exemplo dela é **Buscar conversas**, **Buscar roleplays** ou **Buscar jogos**. Digite uma palavra. A busca considera os nomes dos chats, as tags e os nomes dos personagens, não o texto das mensagens. Quando nada corresponde, a lista oferece **Buscar "…" em todos os chats**, que procura suas palavras nas mensagens de todos os chats.

### Filtrar por tag

Clique em **Tags** (o botão de tag ao lado da caixa de busca). Escolha uma ou mais tags, ou **Sem tags**. O botão mostra quantas você escolheu. Um chat e suas ramificações contam uma vez. Adicione tags a um chat com **Tags** no menu ⋯, no menu aberto com o botão direito ou com um swipe.

### Encontrar uma mensagem em todos os chats

Pressione <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> (<kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd> no Mac), ou procure esse recurso pelo botão **+** (Busca) na barra superior. Ele busca em todos os chats e pode filtrar por modo, personagem, remetente e data.

### Ordenar

O menu de ordenação (**Sort chats**) tem estas opções:

| Opção | Ordem |
| --- | --- |
| **Custom** | A ordem das suas pastas. |
| **Manual order** (ordem manual) | Os chats na ordem em que você os arrasta. Pelo teclado, coloque o foco em um chat e pressione <kbd>Alt</kbd>+<kbd>Up</kbd> ou <kbd>Alt</kbd>+<kbd>Down</kbd>. |
| **Recent** (recentes) | A atividade mais recente primeiro. Este é o padrão. |
| **Newest** (mais novos) | Os criados mais recentemente primeiro. |
| **Oldest** (mais antigos) | Os mais antigos primeiro. |
| **A a Z** e **Z a A** | Por nome. |
| **Mais mensagens** e **Menos mensagens** | Pela quantidade de mensagens no chat, incluindo as ramificações. |

Cada linha mostra a quantidade de mensagens depois do tempo desde o último uso. Um chat com ramificações conta uma única vez as mensagens que compartilha com elas, e uma linha recolhida mostra o total do chat e de todas as suas ramificações. A ordenação que você escolhe também é usada nos seus outros dispositivos.

A lista mostra 40 chats no início e acrescenta os próximos 40 conforme você rola para perto do fim.

<a id="when-the-list-updates"></a>

## Quando a lista é atualizada

Para manter o aplicativo rápido, a lista de chats não recarrega o tempo todo:

- Ela é atualizada na hora quando você cria, altera ou exclui um chat neste dispositivo.
- As mudanças feitas em outro dispositivo (um chat que você iniciou no celular, por exemplo) aparecem quando você volta ao aplicativo de outro aplicativo ou aba do navegador: a lista atualiza uma vez nesse momento, assim como o chat aberto (suas mensagens e configurações, como o plano de fundo), suas configurações e o tema.
- Mudar para a aba de um chat verifica novamente as configurações dele, para que um plano de fundo alterado em outro lugar apareça.
- Um chat aberto na tela verifica a cada 15 segundos, e sempre que você volta a ele, se outro dispositivo adicionou um turno, um swipe ou uma edição à mensagem mais recente. Se isso aconteceu, os novos turnos aparecem sozinhos, e a lista de Chats também atualiza. A verificação espera enquanto este dispositivo escreve uma resposta ou salva uma mudança.
- O servidor não consegue enviar outras mudanças ao seu dispositivo por iniciativa própria. Se dois dispositivos estão abertos lado a lado, saia do aplicativo e volte para ver as mudanças do outro nas configurações, nas mensagens antigas ou em outros chats.

<a id="selecting-multiple-chats"></a>

## Como selecionar vários chats

1. Clique no botão de marca de seleção, **Select chats** (selecionar chats), no topo da lista.
2. Clique em cada chat que você quer. As linhas mostram uma caixa de seleção em vez de abrir o chat.
3. Use a barra na parte de baixo, que mostra quantos chats estão selecionados.

**Exportar** baixa os chats selecionados como um arquivo `.zip` de arquivos `.jsonl`. **Excluir** remove os chats (se **Confirmar antes de excluir** estiver ativado, uma caixa de diálogo **Excluir N chats?** pede confirmação antes), e uma mensagem **N chats movidos para Excluídos recentemente** com **Desfazer** aparece por alguns segundos. **Desfazer** restaura todos eles; depois disso, restaure-os em [Excluídos recentemente](#recently-deleted) em até 30 dias. Clique de novo no botão de marca de seleção para sair do modo de seleção. Trocar de aba também limpa a seleção.

<a id="applying-a-chat-setup-to-several-chats"></a>

### Aplicar uma configuração de chat a vários chats

Nas abas Conversation e Roleplay, **Configuração de chat** aplica uma [configuração de chat](settings-profiles.md) a todos os chats selecionados. Escolha **Padrão** para restaurar as configurações padrão, o que desativa as mensagens autônomas. A consciência entre chats vem ativada por padrão, então aplicar **Default** a mantém ativada. Para desativar as duas opções em vários chats de uma vez, salve uma configuração de chat com ambas desativadas e aplique-a.

1. Selecione os chats e clique em **Configuração de chat**.
2. Escolha uma configuração de chat na lista.
3. Confirme na caixa de diálogo.

Os chats recebem as configurações dessa configuração de chat e passam a segui-la. Suas mensagens, personagens, Modelo, preset de prompt e persona ficam como estão. Para também trocar o Modelo, o preset de prompt e a persona pelos da configuração de chat, marque **Também trocar o Modelo, o preset de prompt e a persona pelos da configuração de chat** antes de confirmar. Os lorebooks da configuração de chat são adicionados a cada chat.

Se um chat não puder ser alterado, ele continua selecionado e uma mensagem informa quantos chats foram alterados, para você tentar de novo.

## Chats recentes na tela inicial

A tela inicial tem um widget **Chats recentes** com os seus chats mais recentes. Cada um mostra o nome, um selo do modo quando foi usado pela última vez e o começo da última mensagem. Os chats seguem a mesma ordem da opção **Recentes** na barra lateral: primeiro a mensagem mais nova. Uma resposta regenerada ou continuada conta como nova. Clique em um chat para abri-lo. Sem nenhum chat, o widget mostra **Os seus chats vão aparecer aqui**. Veja [Widgets da tela inicial](../home/welcome.md#home-widgets).
