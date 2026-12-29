# Conversation Mode: primeiros passos

O Conversation Mode é o modo de chat no estilo de mensageiro: um ou mais personagens, uma barra de entrada e um histórico que rola, como trocar mensagens com um amigo. Ele não tem mestre de jogo nem arte de cena. Os personagens também podem enviar mensagens primeiro, seguir agendas semanais, enviar selfies e jogar jogos de mesa, e esses recursos existem só neste modo.

## Inicie um chat de Conversation

Antes de começar: adicione uma conexão em **Connections** (veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md)) e tenha pelo menos um personagem. Uma persona, o cartão de personagem que representa você, é opcional (veja [Personas de usuário](../characters/personas.md)).

1. Clique em **Conversation** na tela inicial. Ou abra os seus chats (**Biblioteca** no canto superior direito e depois **Chats** no topo da barra lateral), escolha a aba **Conversation** e clique em **Novo**.
2. A página **Nova conversa** se abre em uma aba própria. Clique no título no topo para dar um nome ao chat (opcional).
3. Em **Quem**, escolha um ou mais personagens em **Troca de mensagens** e a sua persona em **Sua persona**. **Adicionar um personagem aleatório** adiciona um personagem sorteado entre os que ainda não estão no chat. Um card com perguntas para você pode oferecer **Criar a sua persona** em **Sua persona** e faz as perguntas quando você clica em **Iniciar**. Veja [Configuração do jogador](../characters/interactive-onboarding.md).
4. Em **Como os personagens falam**, confira o **Modelo** e o **Preset**. Os padrões funcionam para a maioria dos chats.
5. Opcional: clique em **Mais opções** para acessar **Mensagens e comandos**, **Prompt personalizado** e **Parâmetros** (veja a tabela abaixo).
6. Clique em **Iniciar** na parte de baixo.

Um personagem forma um chat privado. Dois ou mais formam um chat em grupo, sem precisar de outro modo. Veja [Chats em grupo](../chats/group-chats.md) para a ordem dos turnos.

Se não funcionou: a barra inferior informa o que falta, **Escolha um modelo para começar** ou **Adicione alguém com quem conversar para começar**. Tudo na página pode ser editado depois em **Configurações do chat**. **Salvar como padrão** mantém a página como ponto de partida para novas conversas.

Um chat de Conversation não começa com a saudação do personagem (a **Primeira mensagem** dele). Você escreve primeiro, e <kbd>Enter</kbd> envia.

## Escolha as opções de Automation

Estas opções ficam em **Mais opções → Mensagens e comandos**.

| Opção | Padrão | O que ela faz |
| --- | --- | --- |
| **Mensagens autônomas** | Ativada | Os personagens enviam mensagem primeiro quando você fica um tempo em silêncio. |
| **Agendas** | Desativada | Cria uma rotina semanal para cada personagem, para definir a disponibilidade e os atrasos nas respostas. |
| **Commands** | Desativada | Chave geral das ações que um personagem faz por conta própria. |

Ative **Agendas** e escolha o seu fuso horário no campo que aparece. **Configurações do chat** tem o mesmo botão liga/desliga. As agendas e os limites de check-in estão em [Agendas de personagens e mensagens autônomas](schedules.md).

Mude essas opções depois em **Configurações do chat → Mensagens autônomas**. Se os personagens escrevem com frequência demais, desative **Mensagens autônomas** ali, ou defina a sua presença como **Do Not Disturb**.

<a id="choose-which-commands-a-character-can-use"></a>

## Escolha quais Commands um personagem pode usar

Commands são ações que o personagem decide fazer sozinho. Você não os digita. Depois da configuração, abra **Configurações do chat → Agentes → Comandos**. A chave geral **Commands** controla todas as famílias de comandos: quando ela está desativada, nenhuma família funciona.

Cada família tem a sua própria chave. Todas começam ativadas, exceto **Videos** e **Gallery Pictures** (imagens da galeria), que você mesmo precisa ativar. As famílias que pertencem a um agente opcional só aparecem quando você instala esse agente em **Biblioteca → Agentes**.

| Família | O que um personagem pode fazer | Precisa de um agente |
| --- | --- | --- |
| **Schedule Updates** | Mudar o seu status atual. | Não |
| **Cross-Post** | Enviar uma mensagem para outro chat. | Não |
| **Memories** | Criar memórias para outros personagens. | Não |
| **Scenes** | Iniciar uma cena imersiva. | Não |
| **Influence** | Influenciar um chat conectado. | Não |
| **Notes** | Salvar notas duradouras para um chat conectado. | Não |
| **Reactions** | Reagir a mensagens com selos de emoji. | Não |
| **Gallery Pictures** (imagens da galeria) | Enviar uma imagem da própria Galeria. | Não |
| **Selfies** | Pedir uma selfie gerada. | Illustrator |
| **Videos** | Enviar mensagens curtas em vídeo. | Illustrator |
| **Music** | Tocar músicas pelo Music Player ativo. | Music DJ |
| **Haptics** | Controlar dispositivos hápticos conectados. | Haptic Feedback |
| **Calls** | Ligar para você em uma chamada. | Calls |
| **Last Card** | Iniciar ou aceitar uma partida de Last Card. | Last Card |
| **Chess** | Aceitar um desafio de xadrez. | Chess |
| **Poker** | Sentar para jogar Texas Hold'em. | Poker |
| **8-Ball Pool** | Montar uma partida de sinuca. | 8-Ball Pool |
| **Tic-Tac-Toe** | Aceitar um desafio de jogo da velha. | Tic-Tac-Toe |
| **Rock-Paper-Scissors** | Aceitar uma partida. | Rock-Paper-Scissors |
| Outros jogos, com o nome do jogo | Iniciar ou aceitar esse jogo. | O próprio jogo, como Blackjack ou Five Letters |

Para **Influence** e **Notes**, veja [Chats conectados](../chats/connected-chats.md). A última coluna indica o agente a instalar em **Biblioteca → Agentes**.

**Gallery Pictures** mostra a cada personagem até 20 das imagens mais recentes da própria Galeria, pelas descrições, e o personagem escolhe uma quando combina com o momento. Imagens sem descrição e imagens marcadas como emojis ou figurinhas não são oferecidas. Para adicionar descrições, veja [Descrever imagens](../characters/galleries.md#describe-pictures).

<a id="your-presence-status"></a>

## O seu status de presença

A sua presença é uma pílula colorida na parte de baixo da lista de chats. Ela é a mesma em todos os chats. Clique nela para escolher:

| Status | Significado |
| --- | --- |
| **Active** | Você está online. |
| **Idle** | Você está ausente. |
| **Do Not Disturb** | Interrompe as mensagens autônomas. |
| **Invisible** | Esconde o seu status dos modelos. |

Se você fica em **Active** e não faz nada por 10 minutos, o Marinara define **Idle** e volta a definir **Active** quando você retorna. Se você mesmo escolhe um status, essa mudança automática para até você escolher **Active** de novo. **Idle** não interrompe os check-ins.

Ao lado da pílula fica a caixa de status, que mostra "Status para os personagens" quando está vazia. Digite ali a sua atividade atual (até 120 caracteres) para os personagens saberem. As entradas recentes aparecem em **Recent status**, para você reutilizá-las. O **×** ao lado de uma entrada recente a remove da lista; o seu status atual permanece.

<a id="react-and-get-notified"></a>

## Reaja e receba notificações

Use **Add reaction** em uma mensagem para reagir com um emoji. As respostas seguintes podem ver a sua reação. Com o comando **Reactions** ativado, os personagens podem reagir às suas mensagens e às mensagens uns dos outros.

Quando um personagem escreve em um chat que você não está vendo, uma bolha de avatar aparece na borda da tela. Clique nela para abrir esse chat, ou clique no X dela para dispensá-la. No celular, várias bolhas se juntam em um grupo em que você pode tocar.

## Bom saber

Um chat de Conversation não usa a **First Message** do cartão de personagem, nem a **Dialogue highlight color** e a **Message box color** dele. A **Name display color** ainda colore o nome acima de cada mensagem. Veja [Onde as suas cores aparecem](../characters/colors-and-stats.md#where-your-colors-show).

## Solução de problemas

| Sintoma | Solução |
| --- | --- |
| Os personagens escrevem com frequência demais | Desative **Mensagens autônomas**, defina **Do Not Disturb**, ou marque mais horas como ausente nas [agendas](schedules.md). |
| Um personagem responde a tudo em um grupo | Defina quem fala em [Chats em grupo](../chats/group-chats.md). |
| Um personagem esquece o que veio antes no chat | Use um modelo com uma janela de contexto maior (quanto texto ele lê de uma vez), ou adicione fatos importantes a uma entrada de lorebook. |
| Uma selfie não se parece com o personagem | Veja [Selfies](selfies.md). |

Mais ajuda: [Solução de problemas do Marinara Engine](../TROUBLESHOOTING.md).

<a id="related-features"></a>

## Guias relacionados

- [Selfies](selfies.md): os personagens enviam fotos geradas deles mesmos.
- [Chamadas de áudio e vídeo no Conversation](calls.md)
- [Jogos de mesa](table-games.md): inicie um jogo com `/lastcard`, `/chess`, `/poker`, `/8ball`, `/tictactoe` ou `/rps`.
- [Agendas de personagens e mensagens autônomas](schedules.md)
- [Perfis do Conversation Mode](profiles.md)
- [Emojis, stickers e GIFs personalizados](emoji-stickers-gifs.md)
- [Cenas: ramificar um Roleplay](../roleplay/scenes.md): iniciar uma cena curta de Roleplay a partir de um chat.
- [Chats conectados](../chats/connected-chats.md)
