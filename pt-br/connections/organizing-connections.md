# Organizando as conexões

Neste guia você aprende a manter as conexões e os modelos em ordem na página **Conexões** (**Biblioteca → Conexões**): dar estrela, ordenar, editar, remover, Shuffle, pastas e exportação. Para adicionar uma conta, veja [Conectando a um provedor de IA](connecting-to-a-provider.md).

## A lista de conexões

Abaixo de **Modelo principal**, a página mostra um card por conexão. Cada card lista os modelos que você marcou com estrela, com **Explorar todos os … modelos** e **Chave, endereço, saldo ›** na parte de baixo. **Neste dispositivo** contém o [Sidecar](local-model.md), o modelo embutido, e as outras partes que Marinara executa no próprio computador. Uma linha de modelo mostra o nome e selos como a tarefa que ele faz (**Principal**, **Agentes**, **Imagens**), **ajustado** para um modelo com configurações próprias, o preço ou **Plano**, para os modelos incluídos em uma assinatura. Uma conexão local ou auto-hospedada também pode listar **Padrão**, com o texto "Whatever model the server has loaded" e sem estrela. Veja [Usar qualquer modelo que o servidor tenha carregado](local-self-hosted.md#use-whatever-model-the-server-has-loaded).

Acima dos cards, mais ferramentas aparecem conforme a lista cresce:

- **Buscar conexões e modelos** filtra a lista conforme você digita. Aparece quando você tem cerca de oito modelos ou três conexões.
- **Todos os tipos** limita a lista a conexões de **Chat**, **Imagens**, **Vídeo** ou **Voz**. Aparece quando você tem mais de um tipo.
- **Por conexão** / **Por pasta** aparece quando você cria uma pasta (veja [Pastas](#folders)).

Algumas conexões alcançam modelos de vários criadores, como o NanoGPT ou um proxy. Os modelos delas ficam agrupados em títulos como **via NanoGPT**.

### Ações da conexão

Clique em **⋯** na linha de uma conexão:

| Ação | O que faz |
| --- | --- |
| **Editar conexão** | Abre as configurações dela: **Nome**, **Endereço**, **Chave de API**, **Usar esta conexão** (desative sem excluir a conexão), **Uso e saldo** e **Mais opções**, com **Requisições por minuto** e **Requisições paralelas**. A chave e o endereço são verificados enquanto você digita. Conexões que não podem ser verificadas assim, como serviços de login e de mídia, têm um botão **Testar conexão**. **Excluir conexão** fica no menu **⋯** do editor. |
| **Replace key** (substituir a chave) | Cola uma chave nova. Se a chave antiga está em outras conexões, Marinara pergunta se deve atualizar essas conexões também. |
| **Add model** (adicionar modelo) | Abre a lista de modelos da conexão. |

Para excluir uma conexão, abra **Editar conexão**, clique em **⋯** no topo e escolha **Excluir conexão**. No layout clássico, **Excluir conexão** fica na parte inferior da janela. Marinara pede confirmação e lista o que usa os modelos dela, em **Used by** (usado por): chats, agentes, modelos e tarefas. Clique em **Delete with its N models** (excluir com os N modelos dela) para remover a conexão e os modelos dela. Esses chats e essas tarefas passam a precisar de outro modelo. Se um modelo não puder ser removido, o editor lista esse modelo em **This connection still has models. Remove these first:**. Abra cada um e remova-o.

### Ícones dos provedores

Cada conexão mostra o ícone do serviço dela. Os ícones vêm com Marinara e nunca são carregados da internet. Um endereço personalizado mostra o ícone de um servidor ou gateway conhecido quando o endereço ou o nome contém um deles, como Ollama, LM Studio, KoboldCpp, Bifrost ou LiteLLM. Caso contrário, mostra a primeira letra do nome. No layout clássico, você pode escolher uma imagem sua: clique na imagem de uma conta e escolha o logotipo de um serviço, envie uma imagem ou use letras.

## Modelos com estrela

A estrela marca os modelos que você quer encontrar rápido. Os modelos com estrela aparecem em **Com estrela**, perto do topo de todo seletor de modelos: as janelas **Modelo para** da página **Tarefas**, **Modelo deste chat** e os campos de modelo em **Configurações do chat** e no editor de agente.

Para dar estrela a um modelo, clique na estrela da linha dele ou na lista **Adicionar modelo** da conexão. Dar uma tarefa a um modelo também o salva.

Para tirar a estrela de um modelo, clique na estrela de novo. Marinara remove o modelo e mostra **Undo** (desfazer) por alguns segundos. O modelo fica, sem a estrela, quando um chat o usa, quando ele tem uma tarefa na página **Tarefas**, quando tem configurações próprias ou quando é o último modelo da conexão. A mensagem informa o motivo.

## Editar e remover um modelo

Clique na linha de um modelo para abrir **Editar modelo**, com todas as configurações dele. **Exportar modelo** salva o modelo em um arquivo (veja [Exportar e importar](#export-and-import)). Para dar uma tarefa a um modelo, clique nessa tarefa na página **Tarefas** (**Tarefas ›** abaixo de **Modelo principal**) e escolha o modelo ali.

No computador, você pode arrastar a linha de um modelo para cima de um chat para usar aquele modelo no chat.

### Ações do modelo

Clique em **⋯** no fim da linha de um modelo ou clique com o botão direito na linha:

| Ação | O que faz |
| --- | --- |
| **Abrir** | Abre as configurações do modelo. |
| **Duplicar** | Faz uma cópia completa com as mesmas configurações. Você continua na lista; a mensagem de confirmação tem **Abrir**. |
| **Mover para pasta** | Coloca o modelo em uma pasta (veja [Pastas](#folders)). Quando ele está em uma, o nome da pasta aparece em seguida entre parênteses. |
| **Mover para conexão…** | Move o modelo para outra conexão. Ele passa a usar a chave dessa conexão. O nome, a imagem, as tarefas e os chats vão com ele, e as opções do serviço são redefinidas. |
| **Tornar padrão para…** | Dá uma tarefa ao modelo, o mesmo que escolhê-lo na página **Tarefas**. Uma marca de seleção mostra as tarefas que ele já tem. |
| **Mover para a conexão…** | Move o modelo para outra conta. Ele passa a usar a chave daquela conta. O nome, a imagem, as tarefas e os chats dele vão junto, e as opções do serviço voltam ao padrão. |
| **Mover para uma pasta** | Coloca o modelo em uma pasta (veja [Pastas](#folders)). |
| **Duplicar** | Faz uma cópia completa, com as mesmas configurações, e a abre. |
| **Adicionar ao Shuffle** / **Remover do Shuffle** | Veja [Shuffle](#shuffle). Um modelo no conjunto mostra a tag **Shuffle** na linha dele. |
| **Exportar** | Salva o modelo em um arquivo. |
| **Remove** (remover) | Exclui o modelo depois que você confirma. A confirmação lista o que usa o modelo. |

<a id="folders"></a>

## Pastas

As pastas agrupam os seus modelos, por exemplo **RP** e **Work**. Um modelo fica em uma pasta só.

1. Clique em **⋯** em um modelo e escolha **Mover para uma pasta**.
2. Escolha uma pasta, ou clique em **New folder…** (nova pasta), digite um nome e clique em **Create** (criar).
3. Para ver as suas pastas, troque **Por conexão** por **Por pasta** no menu ao lado do menu de ordenação.

Em **Por pasta**, cada pasta lista os modelos com o nome da conexão deles, e os modelos sem pasta ficam em **Sem pasta**. Clique em **⋯** em uma pasta ou clique com o botão direito nela para renomeá-la ou excluí-la. O mesmo menu tem **Nova subpasta** e **Mover pasta**: pastas podem conter outras pastas; veja [Pastas dentro de pastas](../characters/library-organization.md#folders-inside-folders). Uma pasta dentro de outra aparece dentro dela. Excluir uma pasta mantém os modelos dela: eles e as subpastas são movidos para a pasta acima dela ou para **Sem pasta**. O painel clássico mostra as mesmas pastas e também permite dar um ícone e uma cor a uma pasta.

## Shuffle

O Shuffle faz o chat escolher um modelo diferente a cada resposta que escreve. Use-o para dividir as requisições entre vários serviços ou modelos.

1. Clique em **⋯** em cada modelo que você quer no conjunto e escolha **Add to Shuffle**.
2. Em um chat, abra **Model for this chat** pela caixa de mensagem, ou **Configurações do chat → Conexão → Modelo**, e escolha **Shuffle** (sortear).

A partir daí, cada resposta sorteia um modelo do seu conjunto do Shuffle.

<a id="pick-some-models-more-often"></a>

### Escolha alguns modelos com mais frequência

Todos os modelos do conjunto têm a mesma chance, a menos que você atribua pesos a eles. Use pesos quando um modelo deve escrever a maioria das respostas e os outros devem trazer variedade.

1. Abra **Configurações → Avançado → Tempos limite e novas tentativas** e ative **Shuffle com pesos**. Você também pode buscar `weighted` nas Configurações.
2. Em um chat, abra **Modelo deste chat** e escolha **Shuffle**.
3. Digite um peso na caixa ao lado de cada modelo do conjunto e pressione <kbd>Enter</kbd> ou clique fora da caixa.

A chance de um modelo é o peso dele dividido pela soma de todos os pesos. Com pesos 1, 4 e 2, os três modelos escrevem, em média, 1, 4 e 2 de cada 7 respostas. A porcentagem ao lado de cada caixa mostra essa proporção. Um modelo que aguarda revisão, ou cuja conexão está desativada ou precisa de uma chave, mostra **Ignorado** no lugar da porcentagem, porque o Shuffle não o escolhe. Aponte para **Ignorado** para ver o motivo.

Um modelo novo começa com peso 1. O peso pode ser qualquer número de 0,001 a 1.000. Um número fora desse intervalo muda para o valor permitido mais próximo, então 0 vira 0,001. Uma proporção abaixo de 0,1% aparece como `<0.1%`. Para tirar um modelo do conjunto, desmarque-o. Quando você desativa **Shuffle com pesos**, os pesos são mantidos, mas não são usados, e todos os modelos voltam a ter a mesma chance.

Se o modelo sorteado para uma resposta falhar e o **Main** (principal) tiver um modelo em **If it fails** (se falhar), esse modelo escreve a resposta no lugar dele. Um aviso mostra o modelo que falhou e um motivo curto, como "key rejected", "rate limited" ou "not found", com o código do erro quando o serviço enviar um. A resposta fica com um pequeno rótulo **Fallback** (reserva). Toque nele, ou aponte para ele, para ver a mesma linha de novo.

Uma escolha em **Model for this chat** muda só aquele chat. Para mudar o modelo dos chats novos, clique em **Modelo principal** no topo da página Conexões.

## No layout clássico

O painel clássico de Conexões tem mais algumas ferramentas. Mude para ele com **Novo layout** em **Configurações → Aparência → Tema** e volte do mesmo jeito. Os dois layouts usam as mesmas conexões.

- **⋯** em um modelo também tem **Alterar imagem**.
- **⋯** em uma conexão também tem **Testar**, **Selecionar modelos** (mover ou excluir vários de uma vez), **Duplicar** e **Desligar** / **Ligar**.
- **Mais ações** (três pontos), no topo do painel, tem **Recolher todas as conexões**, **Abrir todas as conexões**, **Mostrar apenas Desativada ou Precisa de chave** e **Mostrar selos de custo**.

<a id="export-and-import"></a>

## Exportar e importar

Você pode exportar as conexões para um arquivo, para fazer backup ou levá-las a outra instalação, e importá-las depois.

> **Aviso:** a exportação nunca inclui as chaves de API. Depois de importar, abra cada conexão e digite a chave de novo. Nunca compartilhe uma chave com ninguém.

- **Exportar um modelo:** abra o modelo com **Edit model** e clique em **Export model** (exportar modelo).
- **Exportar tudo:** clique em **Exportar todas as conexões** (o ícone de envio ao lado de **Importar**) no topo da página Conexões. Marinara lembra que o arquivo não tem chaves. Clique em **Export** (exportar).
- **Importar:** clique em **Importar** no topo da página Conexões. Solte um ou mais arquivos (`.json`, `.jsonl` ou `.zip`) na janela, ou clique para procurar os arquivos. Isso inclui o `marinara-connections.zip` que você exportou. Cada conexão importada fica com a chave vazia até você preenchê-la.

Um modelo sozinho é baixado como um arquivo `.connection.json`. Vários vêm juntos como `marinara-connections.zip`. As estrelas vão junto. O catálogo de modelos do serviço não é incluído, então ele é carregado de novo na primeira vez que você abrir os modelos da conexão.

## Guias relacionados

- [Conectando a um provedor de IA](connecting-to-a-provider.md)
- [Visão geral do painel Chat Settings](../chats/chat-settings.md)
