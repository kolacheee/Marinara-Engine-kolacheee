# Vincular lorebooks a personagens e personas

Quando você vincula um lorebook a um personagem ou a uma persona, ele se ativa automaticamente nos chats que os usam. Você também pode embutir um lorebook dentro de um card de personagem e controlar os lorebooks de um chat. Ainda não conhece os lorebooks? Comece pela [Visão geral dos lorebooks](overview.md).

## Vincular ou embutir

| Recurso | Vincular (atribuir) | Embutir |
| --- | --- | --- |
| O que acontece | O personagem ou a persona aponta para um lorebook da sua biblioteca. | O lorebook é escrito dentro do card de personagem. |
| Quando se ativa | Nos chats com aquele personagem ou aquela persona. | Igual, e ele faz parte do card. |
| É exportado com o card | Não | Sim |
| Disponível para | Personagens e personas | Só personagens |

Na maioria das vezes, vincule. Embuta só quando você pretende compartilhar o card com o lorebook dele.

<a id="the-lorebook-tab-in-the-editor"></a>

## A seção Lorebook no editor

O editor de personagem e o editor de persona têm uma seção **Lorebook**.

1. Abra um personagem ou uma persona para editar.
2. Abra a seção **Lorebook**. A parte **Lorebooks** tem dois botões, **New** (novo) e **Assign lorebook** (atribuir um lorebook).

**New** cria um lorebook já vinculado a este personagem ou a esta persona, com a categoria definida como **Character**. **Atribuir um lorebook** vincula um lorebook que você já tem.

## Atribuir um lorebook existente

Antes de começar: o seletor lista apenas lorebooks cuja **Categoria** é **Personagem**, inclusive para personas. Se um lorebook não aparecer, abra-o, defina **Categoria** como **Personagem** em **Configurações do lorebook** (a aba **Visão geral** no layout clássico), salve e tente de novo.

1. Na seção **Lorebook**, clique em **Assign lorebook**.
2. Digite parte do nome na caixa de busca.
3. Clique no lorebook. Aparece uma marca de seleção.
4. Deixe **Scope** (escopo) em **All chats with** e o nome, ou mude (veja abaixo).
5. Clique em **Atribuir um lorebook**.

O lorebook passa a aparecer na lista de atribuídos. Use o botão **Scope** na linha dele para mudar o escopo, e o ícone de lixeira para remover o vínculo. Clique no nome para abrir o lorebook.

Um lorebook global não pode ser vinculado também. Veja [Visão geral dos lorebooks](overview.md).

### Scope

O **Scope** decide quais chats podem usar o lorebook vinculado. O lorebook só pode ser ativado em chats que incluem este personagem ou usam esta persona.

| Scope | Resultado |
| --- | --- |
| **All chats with** (o nome) | O padrão. Ele se ativa em todos esses chats. |
| **Disabled for all chats** | O vínculo continua, mas o lorebook nunca se ativa. Use para pausar. |
| **Specific chats** | Só os chats que você marcar na lista. Marque pelo menos um para poder salvar. |

Para mudar o escopo depois, clique em **Escopo** na linha, ajuste e clique em **Atribuir um lorebook** de novo.

## Embutir um lorebook em um card de personagem

Antes de começar: atribua primeiro o lorebook ao personagem (veja acima).

1. Abra o personagem e a seção **Lorebook** dele.
2. Na linha do lorebook, clique em **Embed into card** (embutir no card).

Um selo **Embedded** aparece na linha, e as entradas passam a ser exportadas com o card.

Um card só pode ter um lorebook embutido. Se ele já tiver um, **Embed into card** fica desativado, e a dica do botão pede que você remova primeiro o lorebook embutido atual.

As alterações que você salva no lorebook vinculado chegam à cópia do card automaticamente. **Atualizar card a partir da biblioteca**, na linha dele, copia as entradas atuais para o card de novo, por exemplo, depois de uma alteração feita fora do editor.

### Gerenciar um lorebook embutido

Quando um card tem um lorebook embutido, estes controles aparecem abaixo da lista de atribuídos, com uma lista somente leitura das entradas dele.

- **Importar o lorebook embutido** transforma as entradas do card em um lorebook normal da biblioteca, vinculado ao personagem. Quando já existe uma cópia vinculada, o botão passa a mostrar **Sobrescrever a cópia da biblioteca com a do card**: ele substitui as entradas do lorebook da biblioteca pelas do card.
- **Editar lorebook** abre esse lorebook vinculado. Suas alterações são sincronizadas com a cópia do card.
- Uma linha abaixo dos botões informa em qual direção cada um copia.
- **Remove from card** (remover do card) exclui a cópia embutida. Um lorebook vinculado à parte continua intacto.

Muitos cards importados de outras ferramentas chegam com um lorebook embutido. Clique em **Importar o lorebook embutido** para ter uma versão editável.

## A seção Lorebooks em Configurações do chat

Cada chat tem os próprios controles de lorebook.

1. Abra um chat.
2. Abra **Configurações do chat**.
3. Encontre a seção **Lorebooks**. Um selo mostra quantos lorebooks estão ativos.

Cada lorebook ativo tem um selo que diz por que ele está ligado.

| Selo | Significado |
| --- | --- |
| **Chat** | Você o adicionou a este chat. |
| **Global** | É um lorebook global. |
| **Character** | Está vinculado a um personagem deste chat. |
| **Persona** | Está vinculado à persona deste chat. |

Você pode mudar o que fica ativo só neste chat.

- **Adicionar um lorebook** adiciona um lorebook a este chat. Ele mostra o selo **Chat**.
- O ícone de lixeira (**Remove from chat**) remove um lorebook que você adicionou.
- O ícone de olho cortado (**Disable in this chat**) esconde aqui um lorebook automático, sem desfazer o vínculo. Ele passa a mostrar o nome riscado e o selo **Disabled**.
- O ícone de olho (**Enable in this chat**) o liga de novo.

Para ativar ou desativar entradas individuais em um chat, clique no ícone de lápis (**Edit lorebook entries**, editar entradas do lorebook) ao lado de um lorebook. O botão liga/desliga de cada entrada ali muda só aquele chat. As outras edições ali mudam o próprio lorebook.

### Orçamento de tokens do lorebook

**Orçamento de tokens do lorebook** limita quantos tokens de texto de lorebook este chat pode acrescentar. O padrão é 8192, e 0 significa sem limite. Ele vale por cima do **Token budget** próprio de cada lorebook. Veja [Orçamento de tokens e recursão em lorebooks](token-budgets.md).

## Guias relacionados

- [Visão geral dos lorebooks](overview.md)
- [Orçamento de tokens e recursão em lorebooks](token-budgets.md)
- [Importar e exportar lorebooks](import-export.md)
- [Criando e editando personagens](../characters/creating-and-editing-characters.md)
- [Visão geral do painel Chat Settings](../chats/chat-settings.md)
