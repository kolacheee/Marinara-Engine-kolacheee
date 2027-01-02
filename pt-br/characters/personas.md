# Personas

A persona é o card de personagem que representa você em um chat: o seu nome, a sua descrição e outros detalhes opcionais. Marinara envia esses dados em todo prompt para que a IA saiba com quem está falando. Você pode manter muitas personas e escolher uma por chat. Para usar uma, veja [Escolhendo a persona de um chat](choosing-your-persona.md).

## Criar uma persona

1. Abra **Biblioteca** e depois **Personas**.
2. Clique em **Nova persona** no topo. Uma persona nova, ainda não salva, abre como uma página. (O cartão **Nova persona** na grade também oferece um modelo.)
3. Se quiser, clique em **Escolher avatar** para adicionar uma imagem, como ao criar um personagem.
4. Digite um **Nome**. É o único campo obrigatório.
5. Escreva a sua **Descrição**: seu nome, aparência e como você age.
6. Clique em **Salvar** no topo. Nada é salvo antes disso.

A persona é salva e abre no editor de persona, onde você pode preencher o restante. No layout clássico, **Nova persona** abre a janela **Criar persona**.

Depois, escolha a persona no chat em que quiser usá-la. Veja [Escolhendo a persona de um chat](choosing-your-persona.md).

## O que uma persona faz

Marinara envia a sua persona para a IA em todo prompt. Escolha **None** (nenhuma) em um chat para não enviar nenhuma persona. Sem persona, a IA chama você de "User".

A macro `{{user}}` é um marcador. Marinara troca esse marcador pelo nome da persona antes de enviar o prompt. Se a sua persona se chama Alex, `{{user}}` vira Alex. Veja [Macros](../prompts/macros.md).

## A página Personas

Abra **Biblioteca → Personas**. Funciona como a [página Personagens](library-organization.md#the-characters-page): cartões com retratos, **Importar**, **Nova persona** (em branco ou a partir de um modelo), uma caixa de busca, o menu de ordenação (**A a Z**, **Z a A**, **Recentes**, **Mais novos**, **Mais antigos**, **Mais tokens**, **Menos tokens**, **Minha ordem**) e os tamanhos dos cartões. Ao contrário da página Personagens, não tem botão **Tags**. Na **Visualização em lista**, clique em um cartão para abrir a persona no editor de persona. Na **Visualização em grade**, clique em uma imagem para ver a persona maior e depois em **Editar persona** para abrir o editor.

As mesmas ferramentas da página Personagens funcionam aqui: **⋯** em um cartão (**Duplicar**, **Mover para uma pasta**, **Exportar**, **Selecionar**, **Excluir**), arrastar cartões para definir **Minha ordem**, **Nova pasta** (pastas podem conter pastas: veja [Pastas dentro de pastas](library-organization.md#folders-inside-folders)) e **Selecionar** para exportar ou excluir várias personas de uma vez como `marinara-personas.zip`. Veja [Ações de um cartão](library-organization.md#a-cards-actions).

## No layout clássico: o painel Personas

O painel clássico **Personas** mostra as mesmas pastas e a mesma ordem em uma lista. Clique em uma linha para abrir a persona no editor de persona.

| Controle | O que faz |
| --- | --- |
| **Baixar** | Abre o [Card Browser](bot-browser.md), onde você também encontra personas no PlotLight. |
| **Abrir Biblioteca** | Abre a biblioteca de personas em página inteira, com a mesma grade e a mesma prévia da Character Library. |
| **New** | Cria uma persona. |
| **Import** (importar) | Abre a janela **Importar persona**. |
| **Select** (selecionar) | Liga o modo de seleção para excluir e exportar em massa. |
| Caixa de busca | Texto de exemplo **Search personas/tags** (buscar personas/tags). Procura no nome, na descrição, no comentário e nas tags. Para buscas por tag, veja [Busca](library-organization.md#search). |
| Menu suspenso de ordenação | **Manual order** (ordem manual), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Most tokens** (mais tokens) ou **Fewest tokens** (menos tokens), com o tamanho estimado também mostrado em cada linha. |
| **Nova pasta** | Cria uma pasta. |
| **Tags** | Expande a lista de tags para filtrar. |

Em **Ordem manual**, arraste uma linha ou pressione <kbd>Alt</kbd>+<kbd>Up</kbd> ou <kbd>Alt</kbd>+<kbd>Down</kbd> em uma linha com foco. Em uma tela sensível ao toque, mantenha uma linha pressionada para pegá-la. Passe o mouse sobre uma linha para ver **Duplicar** e **Excluir**. Com muitas personas, o painel carrega mais delas conforme você rola. Sem nenhuma persona, o painel mostra **Ainda não há personas**.

## O editor de persona

O editor de persona abre como uma página em sua própria aba. O caminho no topo mostra **Biblioteca › Personas ›** e o nome da persona; clique em **Personas** para voltar à lista. O topo da página tem:

- **Salvar**. Mostra **Salvo** quando não há nada para salvar, e **Alterações não salvas** com um botão **Salvar** depois que você muda algo. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> no Mac) também salva. **Salvar** mantém o número da versão da persona.
- **Salvar versão**. A seta ao lado de **Salvar** abre **Salvar** e **Salvar versão**, que aumenta o número da versão em um passo (1.0 → 1.1), como no [Character Editor](creating-and-editing-characters.md). <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> no Mac) faz o mesmo.
- O menu **⋯** (**Mais ações**), com **Perguntar à Professor Mari**, **Exportar**, **Mover para Personagens**, **Adicionar a persona como personagem**, **Duplicar** e **Excluir**.

À esquerda ficam o avatar (**Adicionar imagem** e **Enviar**; com uma conexão de geração de imagens configurada, um botão de varinha também gera um), um campo de título ou comentário para um rótulo curto como `Modern AU version`, tags, **Perguntar à Professor Mari** e **Me ajude a preencher isto**.

Nada é salvo automaticamente. Se você sair do editor com alterações não salvas, Marinara pergunta antes: **Salvar**, **Não salvar** ou **Continuar editando**.

**Nesta persona** lista as partes da persona: **Card** (com **Descrição**), **Lorebook da persona** e **Detalhes**. Clique em uma para ir até ela. As outras partes têm um **+**: **Imagens**, **Cores**, **Perfil de conversa**, **Status de Roleplay** e **Modo Game**. Clique em uma para adicioná-la à página.

Em uma janela muito larga, o editor de persona tem o mesmo **Inspetor** ao lado dos campos que o editor de personagem (veja [O Inspetor em uma janela muito larga](creating-and-editing-characters.md#the-inspector-on-a-very-wide-window)). A **Prévia** dele mostra **Descrição**, **Personalidade**, **Aparência** e **História do personagem** da persona, com `{{user}}` como o nome da persona, e **Chats com esta persona**.

O editor de persona funciona como o [Character Editor](creating-and-editing-characters.md). As observações abaixo tratam do que é diferente.

| Parte | Notas específicas de persona |
| --- | --- |
| **Detalhes** | Identidade e detalhes da biblioteca. Veja a lista abaixo desta tabela. |
| **Card** | Veja [Card](#card) abaixo. |
| **Perfil de conversa** | Campos usados apenas no modo Conversation. Veja [Perfis do Conversation Mode](../conversation/profiles.md). |
| **Lorebook** | Anexe entradas de lorebook que são ativadas quando esta persona está no chat. Veja [Visão geral dos lorebooks](../lorebooks/overview.md). |
| **Imagens** | **Ficha de personagem**, **Sprites** (arte do personagem em pé para Game e Roleplay, com **Expressões faciais**, **Corpo inteiro**, **Clipes** e **Enviar pasta**) e **Galeria** (imagens e vídeos de referência, com **Enviar imagens da persona** e **Enviar vídeos da persona**). Veja [Sprites de personagem](sprites.md) e [Galerias de personagem e de persona](galleries.md). |
| **Colors** | Cores do nome, do diálogo e da caixa de mensagem. Veja [Cores do personagem e Status de Roleplay](colors-and-stats.md). |
| **Status de Roleplay** e **Modo Game** | Barras de status, atributos de RPG e blocos do Game Mode. Veja [Status de Roleplay e Game Mode](#roleplay-stats-and-game-mode) abaixo. |

**Detalhes** mostra:

- **Persona ID**, com **Copy** (copiar).
- O recorte do avatar.
- **Name** e **Creator**.
- **Other names** (outros nomes), como apelidos, nomes completos ou títulos pelos quais a persona também é conhecida. Nos chats de Roleplay, eles podem aparecer na cor do nome. Veja [Dê cor ao nome nas mensagens](choosing-your-persona.md#color-your-name-in-messages).
- **Phonetic name**, usado só quando o Text to Speech (TTS) lê o seu nome em voz alta.
- **Título / comentário**, um rótulo curto.
- **Version**, com padrão `1.0`, e um botão liga/desliga **Histórico de versões**.
- **Tags**.
- **Notas do criador**, que nunca são enviadas à IA.

### Card

**Card** contém os campos que descrevem você para a IA. **Descrição** aparece sempre; os outros campos começam como botões **+** abaixo dela. Cada campo mostra uma estimativa de tokens.

| Campo | O que escrever | Enviado à IA |
| --- | --- | --- |
| **Summary** (resumo) | Uma visão geral para a biblioteca e as prévias. | Não |
| **Description** | A sua identidade e o seu papel em termos gerais. | Em todo prompt |
| **Personality** | Temperamento, comportamento, jeitos de falar. | Sim |
| **Backstory** | História, origem, relações. | Sim |
| **Appearance** | Aparência, roupas, detalhes visuais. | Sim |
| **Scenario** | A sua situação padrão nos roleplays. | Sim |
| **Resumo público** | O card sem as partes privadas. | Apenas por `{{personaPublicFace}}`, ou pela fonte **Persona** de um agente configurada como **Resumo público** |
| **Diálogo de exemplo** | Exemplos de conversa. Separe-os com `<START>`. Use `{{user}}` para a sua persona e `{{char}}` para o outro personagem. | Sim |

A aba **Tags de imagem** de **Aparência**, com suas **Tags a evitar**, e **Resumo público** funcionam como nos personagens. Veja [Card](creating-and-editing-characters.md#card). Um chat de Roleplay também pode enviar seu **Resumo público** no lugar do restante do card. Veja [Enviar apenas seu Resumo público](choosing-your-persona.md#send-only-your-public-summary). As caixas de texto têm suporte a macros.

Estes recursos funcionam como nos personagens, com a persona como assunto:

- O botão de varinha acima de cada campo escreve o campo para você. Veja [Escreva um campo do card com a varinha](creating-and-editing-characters.md#write-a-card-field-with-the-wand).
- O **Guarda-roupa**, em **Aparência**, contém roupas e transformações que um chat pode escolher em **Configurações do chat → Guarda-roupa**. Veja [Vista um personagem com o guarda-roupa](creating-and-editing-characters.md#dress-a-character-with-the-wardrobe).
- **Adicionar campo alternativo**, abaixo de cada campo, dá uma versão diferente a chats selecionados. A lista **Ativo em** mostra apenas chats que usam esta persona, e as atribuições pausam quando um chat seleciona outra persona. Você pode dar um nome a cada alternativa e trocar entre elas em **Configurações do chat → Alternativas dos campos do card**. Veja [Usar um campo alternativo em chats selecionados](creating-and-editing-characters.md#use-an-alternate-field-in-selected-chats).
- **Histórico de versões** fica em **Detalhes**. Antes da primeira edição, mostra `Previous persona states will appear here after the next edit.` **Redefinir** exclui todos os snapshots e define a versão como 1.0. Veja [Histórico de versões](creating-and-editing-characters.md#version-history).

<a id="roleplay-stats-and-game-mode"></a>

### Status de Roleplay e Game Mode

**Status de Roleplay** tem dois blocos separados. Os dois alimentam o HUD, o painel de estatísticas mostrado na tela durante um chat.

- **Ativar o Persona Stats** liga as barras de status, medidores de necessidades como fome e humor. Ao ativar do zero, você recebe Satiety, Energy, Hygiene e Mood, cada uma em 100 de 100. O agente **Persona Stats** ajusta esses valores conforme a história avança.
- **Ativar atributos de Roleplay** liga os Pools (barras como HP e MP) e os Attributes (números como força). Os dois são explicados em [Cores do personagem e Status de Roleplay](colors-and-stats.md). Ao ativar do zero, você recebe HP e MP em 100 de 100 e STR, DEX, CON, INT, WIS e CHA em 10. Esses valores são enviados com a persona para o combate e o Game Mode, e para as rolagens opcionais. Os agentes não os atualizam.

Os **Campos personalizados do tracker** são campos de texto que os trackers mantêm atualizados, como ferimentos. Veja [Campos personalizados do tracker](colors-and-stats.md#tracker-custom-fields).

Em **Modo Game**, um bloco **Ícone de Game Mode** define a imagem do seu marcador em um combate do Game Mode. Veja [Ícone de Game Mode](colors-and-stats.md#game-mode-icon). Quando um conjunto de regras do Game Mode (regras para jogos no estilo RPG de mesa) está instalado, um bloco **Fichas de conjuntos de regras** contém a sua configuração inicial para ele. Veja [Fichas de conjuntos de regras](colors-and-stats.md#ruleset-sheets). Os valores que você define são os padrões iniciais para novos chats.

## Importar e exportar personas

Para importar, clique em **Importar** na página **Personas**. A janela **Importar persona** aceita arquivos `.marinara` e `.json`, inclusive vários de uma vez. Um arquivo do Marinara restaura todos os detalhes, os sprites e a estrutura da galeria. Um arquivo JSON genérico de outra ferramenta é mapeado campo por campo para uma nova persona. O nome é obrigatório. Cada arquivo mostra uma marca de sucesso ou falha.

Para exportar, clique em **⋯** e depois em **Exportar** no editor, ou use **Exportar** no modo de seleção. A janela **Exportar persona** oferece dois formatos:

| Formato | O que você recebe |
| --- | --- |
| **Nativo do Marinara** | Todos os detalhes da persona no Marinara, os sprites e os lorebooks anexados. Use este formato para levar uma persona de uma instalação do Marinara para outra. |
| **Compatible JSON** | Só os campos simples da persona, para outras ferramentas. |

A exportação em massa baixa um único zip, com um arquivo por persona.

## Duplicar ou excluir uma persona

Para duplicar, clique em **Duplicar** em uma linha ou em **Duplicar** no menu **⋯** do editor. A cópia recebe o nome "{nome original} (Cópia)" e mantém todos os campos do card, cores, estatísticas e campos de conversa. Nenhum chat muda de persona.

Para excluir, clique em **Excluir** em uma linha ou no menu **⋯** do editor e confirme. A persona vai para **Excluídos recentemente**, e a mensagem de confirmação tem **Desfazer**. Você pode restaurá-la em [Excluídos recentemente](../chats/managing-chats.md#recently-deleted) por 30 dias. Para abrir essa área, clique em **Excluídos recentemente** (a lixeira com uma seta de restauração) no topo da lista de Chats, ou vá em **Configurações → Dados → Excluídos recentemente** e escolha **Personas** no menu **Mostrar**. Para excluir várias, clique em **Mais ações** (**⋯**) e depois em **Selecionar personas**, marque as personas e use **Excluir** na barra de seleção. Se uma exclusão falhar, essas personas continuam selecionadas para você tentar de novo.

<a id="move-a-card-between-characters-and-personas"></a>

## Mover um card entre Personagens e Personas

**Mover para Personagens** no menu **…** do editor de persona, e **Mover para Personas** no do editor de personagem, movem o mesmo card para a outra biblioteca. Nada é copiado. O card mantém os chats, a galeria, as versões, os lorebooks e a voz, e o editor continua aberto nele.

- As alterações não salvas são salvas primeiro. Se o salvamento falhar, o card fica onde está.
- Cada biblioteca tem as próprias pastas, então o card é removido das pastas dele.
- Uma mensagem oferece **Undo** (desfazer) por alguns segundos. Ele move o card de volta para as pastas de onde saiu.
- A Professor Mari continua como personagem.
- Se você interpreta o card em um chat, continua interpretando-o depois da movimentação. Os lorebooks, a roupa e o histórico de mensagens dele nesse chat são mantidos.
- Uma partida existente mantém o jogador depois de uma movimentação. Para uma nova partida, você só pode escolher um jogador entre as suas personas.

Para manter o card e criar uma cópia independente na outra biblioteca, use **Adicionar a persona como personagem** ou **Importar o personagem como persona**.

## Adicionar a persona como personagem

**Adicionar a persona como personagem**, no menu **⋯** do editor, cria um novo card nos seus personagens. Copia os campos do card e o avatar, mas não a galeria nem a ficha de personagem. Defina três coisas de novo no novo card: o recorte do avatar, um **Ícone de Game Mode** tirado da galeria e os chats que usam um campo alternativo. A persona fica como estava. Para editar o novo card, veja [Criando e editando personagens](creating-and-editing-characters.md).

## Guias relacionados

- [Escolhendo a persona de um chat](choosing-your-persona.md)
- [Cores do personagem e Status de Roleplay](colors-and-stats.md)
- [Criando e editando personagens](creating-and-editing-characters.md)
- [Perfis do Conversation Mode](../conversation/profiles.md)
- [Macros](../prompts/macros.md)
