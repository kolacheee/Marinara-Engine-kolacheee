# Configurações de chat

Uma configuração de chat é um pacote com nome de configurações de chat reutilizáveis: a conexão, o preset de prompt, os agentes, as ferramentas, a tradução, a Memory Recall, os parâmetros avançados e mais. Aplique-a em outro chat em vez de configurar essas opções de novo.

As configurações de chat ficam no topo de **Configurações do chat**: clique em **Editar** no topo de Configurações do chat para mostrar a linha **Configuração de chat**. Elas funcionam em Conversation e em Roleplay. Os chats de Game não mostram os controles de configuração de chat.

O **preset de prompt** é outra coisa. Ele controla a estrutura do prompt de sistema e os valores de geração, e você o edita na página **Biblioteca → Presets**. Veja [Editor de presets e gerenciador de prompts](../prompts/presets.md). A configuração de chat é o pacote mais amplo, e pode incluir um preset de prompt como um dos itens.

## Aplique uma configuração de chat

1. Abra o chat que você quer alterar e depois abra **Configurações do chat**. Veja [Configurações do chat](chat-settings.md).
2. Clique em **Editar** no topo de Configurações do chat (no celular ou tablet, o lápis).
3. Abra o menu suspenso **Configuração de chat** no topo (com o rótulo **Aplicar uma configuração de chat a este chat**) e escolha uma configuração pelo nome. Digitar `chat setup` em **Buscar uma configuração** também leva você até lá.
4. Clique em **Concluir**.

O chat muda na hora. Se a configuração de chat liga ou desliga **Ocultar mensagens resumidas**, as mensagens resumidas do chat ficam ocultas para o modelo, ou voltam a aparecer para ele, no mesmo momento.

Para aplicar uma configuração de chat a vários chats de uma vez, ou restaurá-los com **Padrão**, selecione-os na lista de chats. Veja [Aplicar uma configuração de chat a vários chats](managing-chats.md#applying-a-chat-setup-to-several-chats).

Se não funcionou: quando os valores do chat não correspondem a nenhuma configuração de chat salva, o menu suspenso mostra **Configuração de chat personalizada**. Se a configuração de chat aplicada foi excluída, ele mostra **Configuração de chat ausente – escolha uma configuração de chat**. Escolha outra configuração de chat.

## Crie ou edite uma configuração de chat

1. Ao lado do menu suspenso, toque em **Novo** ("Nova configuração de chat a partir das configurações deste chat"). O criador de configurações de chat abre com as configurações deste chat nos espaços. Para alterar uma configuração de chat salva, selecione-a e clique em **Editar**. A configuração de chat Padrão não pode ser editada.
2. Digite um **Nome da configuração de chat**.
3. Preencha os espaços (veja a tabela abaixo).
4. Toque em **Save and choose chats…** (salvar e escolher os chats).
5. Para usar a configuração de chat nos chats novos, marque **Tornar este o padrão**. A lista começa com **Novos chats de Conversation** ou **Novos chats de Roleplay**.
6. Marque os chats existentes que devem receber a configuração de chat agora.
7. Toque em **Apply to N chats** (aplicar a N chats) ou em **Save** (salvar) se nenhum estiver marcado.

O assistente agrupa os campos assim:

| Grupo | Campos |
| --- | --- |
| **Chat** | **Connection**, **Prompt preset**, **Agents**, **Tools** |
| **Story** (história) | **Persona**, **Background**, **Lorebooks** |
| **Pictures** (imagens) | **Image style** |
| **Behind the scenes** (nos bastidores) | **Parameters**, **Memory & summary**, **Translation** |

Como preencher os espaços:

- Toque no campo de um espaço para abrir uma janela de seleção com busca e as pastas da biblioteca, como nos seletores de presets e lorebooks. Em um espaço de item único, escolha **Nenhum** para limpá-lo.
- **Agentes** e **Lorebooks** aceitam várias escolhas: marque os itens na janela ou use **Adicionar todos** em uma pasta. Cada escolha aparece abaixo do campo com um botão de remoção, e **Limpar a seleção** esvazia o espaço. **Ferramentas** é uma lista de caixas de seleção: marque cada ferramenta para ativá-la.
- No computador, você pode abrir uma barra lateral de biblioteca com o editor ainda aberto e arrastar um item até o campo correspondente.
- **Parâmetros**, **Memória e resumo** e **Tradução** só mostram se a configuração de chat inclui essas configurações. Altere-as em Configurações do chat e depois salve na configuração de chat.

Na página de configuração de **Começar um novo roleplay**, **Usar uma configuração de chat** na parte inferior abre uma página para escolher uma configuração de chat, com **Novo** ao lado do campo de configuração de chat e **Editar** ao lado de uma configuração de chat salva. Depois que você salva, a página seleciona essa configuração de chat. **Aplicar e iniciar** a aplica e inicia o roleplay, e **Voltar** retorna à página de configuração.

<a id="the-chat-setups-tab"></a>

## A aba Configurações de chat

Para gerenciar configurações de chat fora de um chat, abra o painel **Presets** e escolha a aba **Configurações de chat**. Ela lista todas as configurações de chat de Conversation e Roleplay, com a **Padrão** de cada modo primeiro. Os botões acima da lista (**Todos**, **Conversation**, **Roleplay**) filtram por modo, e **Buscar configurações de chat** filtra pelo nome. Um alfinete marca a configuração de chat padrão de cada modo para novos chats.

- Clique em uma configuração de chat para abri-la no editor de configurações de chat no meio da tela. **Voltar** salva as mudanças; **Cancelar** descarta as mudanças. As configurações de chat **Padrão** não podem ser editadas, por isso não abrem.
- **Criar configuração de chat** abre uma configuração de chat vazia. Escolha o modo com os botões **Conversation** e **Roleplay**; uma configuração de chat salva mantém o modo.
- Passe o mouse sobre uma linha para fixá-la como padrão, duplicá-la, exportá-la ou excluí-la. No celular, esses botões aparecem sempre na borda direita da linha.
- **Selecionar configurações de chat** exporta ou exclui várias de uma vez. **Selecionar todas as configurações de chat** ignora as configurações de chat Padrão, que não podem ser excluídas. Cada configuração de chat é exportada em um arquivo próprio.
- **Importar configuração de chat (.json)** carrega um arquivo `.marinara-settings-profile.json`.

**Editar** nas Configurações do chat continua abrindo o criador em uma janela sobre o chat.

## Salve as configurações do chat em uma configuração de chat

Para atualizar uma configuração de chat a partir de um chat, aplique-a, mude o chat e depois use a linha de ícones abaixo do menu suspenso.

| Botão | Rótulo | Resultado |
| --- | --- | --- |
| Salvar | **Salvar as configurações atuais do chat nesta configuração de chat** | Substitui os valores salvos na configuração de chat. |
| Renomear | **Renomear configuração de chat** | Muda o nome. |
| Importar | **Importar configuração de chat (.json)** | Carrega um arquivo de configuração de chat. |
| Exportar | **Exportar configuração de chat (.json)** | Baixa a configuração de chat. |
| Excluir | **Excluir configuração de chat** | Exclui a configuração de chat de vez. |

### Atualize outros chats que usam a configuração de chat

Cada chat guarda a própria cópia das configurações de uma configuração de chat, então salvar uma configuração de chat não muda os outros chats por si só. Quando outros chats do mesmo modo usam a configuração de chat, a janela **Outros chats usam esta configuração de chat** pergunta:

- **Salvar só nesta configuração de chat** salva a configuração de chat e deixa os outros chats como estão.
- **Salvar e atualizar N outros chats** também copia para esses chats as Configurações do chat da configuração de chat. Isso substitui as mudanças próprias deles nessas configurações, e uma configuração que você deixou no padrão no chat de onde salva também volta ao padrão neles.

Quando nenhum outro chat usa a configuração de chat, **Salvar** funciona sem perguntar. As salas multijogador nunca são atualizadas dessa forma.

<a id="choosing-the-default-chat-setup"></a>

## Como escolher a configuração de chat padrão

O alfinete ao lado do menu suspenso marca a configuração de chat usada automaticamente nos chats novos daquele modo. Só uma configuração de chat por modo pode ser o padrão. Os rótulos são **Marcar esta configuração de chat como padrão para novos chats neste modo**, **Esta configuração de chat é o padrão para novos chats neste modo** e **Selecione uma configuração de chat para marcá-la como padrão**. Você também pode marcar **Tornar este o padrão** no criador.

## Importe e exporte uma configuração de chat

**Exportar configuração de chat (.json)** baixa um arquivo `.marinara-settings-profile.json` que você pode guardar como backup ou compartilhar. **Importar configuração de chat (.json)** cria uma configuração de chat nova a partir de um arquivo compatível e nunca sobrescreve uma configuração de chat existente. As exportações antigas ainda podem ser importadas. Uma importação que falha mostra **A importação falhou**.

As configurações de chat guardam configurações, não os segredos do provedor. Uma configuração de chat exportada ou importada também deixa de fora o webhook do espelhamento no Discord, o endereço do DeepLX, a chave do DeepL, o endereço do Intiface e a pasta do Music DJ. As configurações de chat que você salva nesta instalação mantêm esses dados. Os arquivos exportados deixam de fora a persona, os lorebooks e as escolhas de variáveis do preset, porque pertencem a esta instalação.

## A configuração de chat padrão

Conversation e Roleplay têm, cada um, uma configuração de chat **Padrão** embutida. Aplicá-la devolve as configurações controladas por ela aos padrões do Marinara para aquele modo. Ela não pode ser renomeada, sobrescrita nem excluída. Os controles desativados dizem **Não é possível salvar na configuração de chat Padrão**, **Não é possível renomear a configuração de chat Padrão** e **Não é possível excluir a configuração de chat Padrão**.

## Layouts de janelas favoritos

O alfinete ao lado de **Redefinir visualização** na barra de título de Configurações do chat salva um layout de janelas favorito para novos chats. Já o alfinete ao lado do menu suspenso **Configuração de chat** escolhe a configuração de chat padrão. Veja os passos em [Escolher um layout para novos chats](chat-settings.md#choosing-a-layout-for-new-chats).

Quando um novo chat usa uma configuração de chat padrão que tem um layout salvo, esse layout tem prioridade sobre o layout favorito. Uma configuração de chat sem layout salvo mantém a disposição do chat, inclusive a que vem de um favorito. Uma configuração de chat ainda aplica a própria configuração de dicas de layout (configurações de chat antigas sem essa configuração mostram as dicas) e o próprio modo de Scripts de regex com escopo, ou o padrão do preset de prompt quando não tem um.

## O que a configuração de chat inclui

A configuração de chat salva a forma como o chat conversa com o modelo:

- A conexão.
- O preset de prompt (chamado de fonte do prompt em Conversation), com as escolhas que você fez para as [variáveis do preset](../prompts/preset-variables.md). Aplicar a configuração de chat dá essas escolhas ao chat. Se uma configuração de chat foi salva antes de os perfis guardarem essas escolhas, o chat mantém as escolhas atuais.
- Os agentes e as ferramentas.
- A tradução, a Memory Recall e os Parâmetros avançados.
- O layout de janelas e botões: posições, tamanhos, fixações, travas, quais ferramentas estão dentro de Configurações do chat ou destacadas, janelas de controles abertas e posições dos botões no computador e no celular. Configurações de chat sem layout salvo, como **Padrão**, deixam o layout do chat como está.
- Se as dicas de layout estão ocultas. Aplicar **Padrão**, ou uma configuração de chat antiga sem essa escolha, mostra as dicas de novo.
- Outras opções reutilizáveis do chat.

Uma configuração de chat também pode guardar **escolhas iniciais**: uma persona, lorebooks para ativar e um plano de fundo.

- Aplicar a configuração de chat copia as escolhas para o chat. Se a configuração de chat não tiver uma escolha para uma delas, o chat mantém o que já tem.
- As outras configurações da configuração de chat ainda substituem as do chat.
- As escolhas não ficam vinculadas ao perfil. Mudanças posteriores no chat não alteram o perfil.
- **Salvar as configurações atuais do chat nesta configuração de chat** substitui os lorebooks da configuração de chat pelos adicionados ao chat com **Adicionar um lorebook** ou ao aplicar uma configuração de chat. Um lorebook que o Lorebook Keeper criou para o chat não é salvo. Se nenhum lorebook foi adicionado, a configuração de chat fica sem lorebooks depois de salvar. A configuração de chat mantém a própria persona e o plano de fundo. Uma configuração de chat sem plano de fundo recebe o plano de fundo do chat quando você salva nela.
- Atualizar outros chats nunca muda a persona, os lorebooks nem o plano de fundo deles.

Uma configuração de chat não substitui o conteúdo que pertence ao chat: personagens, sprites, resumo, tags, prompt da cena e **Notas do autor**. Ele também não guarda o histórico da conversa nem estado de execução, como as variáveis de macro, os personagens que você desativou ou uma sala multijogador. Uma configuração de chat salva em uma versão anterior ainda pode conter **Notas do autor**, mas aplicá-la mantém as notas do próprio chat.

### O que Save and update copia

**Save and update** copia isto para os outros chats:

- As opções de geração e de contexto.
- As opções de chat em grupo.
- Os botões liga/desliga de recursos e de comandos.
- Os agentes e as opções deles.
- As configurações de memória e de resumo.
- A tradução.
- O layout das janelas.
- As escolhas de variáveis do preset, só nos chats que usam o mesmo preset de prompt da configuração de chat.

Cada chat mantém:

- A conexão, o preset de prompt e o prompt personalizado.
- A história e os personagens.
- Os lorebooks e o plano de fundo.
- As **Notas do autor** e o progresso.
- A escolha de quais comandos de Roleplay só o narrador do chat pode usar.
- A escolha de permitir ou não que o Noodle use as mensagens do chat.

Parâmetros avançados e a descrição de imagens (ligada ou desligada, e qual conexão descreve as imagens) só mudam nos chats que usam a conexão da configuração de chat, porque são definidos para essa conexão. As agendas de personagem só mudam se foram ligadas ou desligadas no chat de onde você salva. Knowledge Retrieval, Knowledge Router, Lorebook Keeper e Expression Engine continuam ligados ou desligados em cada chat como antes, com os mesmos modelos de prompt. Cada chat mantém a própria escolha de fontes, lorebook ou sprites para eles.

## Guias relacionados

- [Visão geral das configurações do chat](chat-settings.md): as configurações que um perfil salva.
- [Editor de presets e gerenciador de prompts](../prompts/presets.md): presets de prompt, que um perfil pode incluir.
- [Janelas, painéis e layouts](windows-and-layouts.md): o layout de janelas que um perfil pode salvar.
- [Gerenciar sua lista de chats](managing-chats.md#applying-a-chat-setup-to-several-chats): aplicar um perfil a vários chats.
