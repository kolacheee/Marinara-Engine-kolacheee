# Ações de mensagem: editar, excluir, swipe e regenerar

Toda mensagem, sua ou da IA, tem uma barra de ferramentas. Use-a para editar, excluir, regenerar ou ocultar uma mensagem, ou para criar uma ramificação a partir dela.

No computador, passe o ponteiro sobre uma mensagem para a barra de ferramentas aparecer. Em Roleplay, ela mostra **Editar**, **Copiar**, **Ramificar a partir daqui** e **⋯** (**Mais ações**), com **Gerar novamente** e as setas de swipe abaixo da resposta. Em Conversation, ela mostra reações rápidas, **Responder** e **⋯**, e **Editar** fica dentro de **⋯**. Na resposta mais recente, **Gerar novamente** e as setas de swipe ficam visíveis sem passar o ponteiro sobre ela. No celular ou tablet, mantenha uma mensagem pressionada: as mesmas ações abrem em um painel. A resposta mais recente também mostra **Gerar novamente**, as setas de swipe e **⋯** abaixo dela, e **⋯** abre esse painel com um toque (útil com VoiceOver ou TalkBack, em que um toque duplo equivale a um toque).

Enquanto você lê a mensagem mais recente, o chat permanece nela quando a janela muda de tamanho, um tablet gira ou uma resposta cresce depois de uma edição. Role para cima e uma seta redonda **Ir para a mensagem mais recente** aparece acima da caixa de mensagem; ela leva você de volta para baixo.

## A barra de ferramentas da mensagem

Os mais usados:

- **Edit** (editar) muda o texto da mensagem.
- **Regenerate** (regenerar) pede ao modelo uma nova versão de uma resposta da IA. Cada versão se chama swipe.
- **Delete** (excluir) remove a mensagem.

Os botões são ícones. Os nomes deles estão abaixo. Alguns só aparecem em certas situações.

| Botão | O que faz |
| --- | --- |
| **Copy** (copiar) | Copia o texto da mensagem. |
| **Edit** | Abre a mensagem para edição. |
| **Regenerate** | Cria um novo swipe (outra versão da resposta). Só em mensagens da IA. Também nas suas mensagens no Roleplay e nas suas mensagens do Impersonate no Conversation. |
| **Delete** | Exclui a mensagem. |
| **Translate** / **Hide translation** (traduzir / ocultar a tradução) | Traduz a mensagem para o seu idioma e depois esconde a tradução. |
| **Add reaction** (adicionar reação) | Abre um seletor de emoji. Só no Conversation. |
| **Mudar quem fala** | Só em chats em grupo. Atribui uma mensagem da IA a outro personagem ou, em Roleplay, ao narrador. Veja [Mudar quem disse uma mensagem](#change-who-said-a-message). |
| **Hide from AI** / **Unhide from AI** (ocultar da IA / mostrar para a IA) | Interrompe ou retoma o envio desta mensagem para o modelo. Em um chat em grupo de Roleplay, a opção se chama **Escolha de quem ocultar isto** e abre um seletor de personagens. |
| **Bookmark, pin or note** (marcar, fixar ou adicionar nota) | Marca a mensagem como favorita, fixa a mensagem para que ela continue no prompt além do limite do histórico (até 10 por chat) ou adiciona uma **Private note** (nota privada). O modelo nunca vê uma nota, a menos que você ative **O narrador vê a nota**, que funciona em chats com um só personagem e em chats em grupo com respostas individuais. |
| **Máscaras** | Só em Roleplay, enquanto o comando **Máscaras** está ativado. Mostra a verdade por trás das expressões mascaradas da mensagem, para você ler, alterar ou remover. Veja [Ocultar uma verdade por trás de uma expressão](../roleplay/commands.md#hide-a-truth-behind-a-phrase). |
| **Branch from here** (ramificar a partir daqui) | Copia o chat até esta mensagem para uma nova ramificação. Não aparece em chats de cena. |
| **Clone from here** (clonar a partir daqui) | Copia um chat de cena até esta mensagem para um novo Roleplay. Só em chats de cena. |
| **Peek prompt** (espiar o prompt) | Mostra o prompt exato desta resposta. Só na mensagem mais recente da IA. |
| **Stored guidance** (orientação salva) | Mostra a direção que guiou esta resposta. Só em respostas feitas com orientação ou com o Impersonate. |
| **View model thoughts** (ver o raciocínio do modelo) | Abre o raciocínio oculto do modelo. Só se o modelo devolveu o raciocínio. |
| **Show original before rewrite** / **Show rewritten version** (mostrar o original antes da reescrita / mostrar a versão reescrita) | Alterna entre o texto original e o reescrito quando um agente (um ajudante que roda junto com as respostas) reescreveu a mensagem. |
| **Marcar como novo início** | Só no Roleplay. Faz a memória do modelo sobre o chat começar nesta mensagem, quando o Advanced Memory (o recurso de memória de longo prazo do Marinara) está ativado. Veja [Advanced Memory](../agents/memory.md). |
| **Pausar a fala** / **Retomar a fala** / **Reiniciar a fala** | Controla o áudio falado quando o Text to Speech (uma voz lê as mensagens em voz alta) está ativado e falando. |

Saiba mais: [Peek Prompt](peek-prompt.md), [Ramificações de chat](branches.md), [Cenas](../roleplay/scenes.md) (um chat de cena é um Roleplay curto ramificado a partir de um chat), [Tradução de mensagens](../integrations/message-translation.md), [Configuração de Text to Speech (TTS)](../media/tts-setup.md), [Geração guiada e Impersonate](guided-and-impersonate.md), [notas privadas](../roleplay/commands.md#your-private-notes).

## Editar uma mensagem

1. Abra a mensagem para edição:
   - Em Roleplay, clique em **Editar** (o lápis) na mensagem.
   - Em Conversation, clique em **⋯** (**Mais ações**) na mensagem, depois em **Editar**.
   - No celular ou tablet, mantenha a mensagem pressionada e toque em **Editar**.
2. Altere o texto.
3. Clique em **Salvar** (**salvar** em Conversation) ou pressione <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> no Mac). <kbd>Enter</kbd> sozinho inicia uma nova linha. No computador, os botões mostram as teclas: **Esc cancelar** e **Ctrl+Enter salvar**.
4. Para parar sem salvar, clique em **Cancelar** (**cancelar** em Conversation) ou pressione <kbd>Esc</kbd>.

Duas configurações em **Configurações → Conversando → Edição e swipes** abrem a edição mais rápido. As duas vêm ativadas por padrão.

- **Seta para cima edita a última mensagem**: pressione <kbd>Up</kbd> com a caixa de entrada vazia para editar a mensagem mais recente, sua ou da IA. <kbd>Ctrl</kbd>+<kbd>Up</kbd> edita a sua própria mensagem mais recente. O cursor começa no fim do texto, e salvar ou cancelar devolve o foco à caixa de entrada.
- **Double-click edits messages in Roleplay** (clique duplo edita as mensagens): dê um clique duplo ou um toque duplo em uma mensagem de Roleplay.

<a id="delete-a-message"></a>

## Excluir uma mensagem

1. Clique em **Delete** na mensagem. A caixa de diálogo **Delete message?** (excluir mensagem) abre.
2. Escolha uma opção.

| Opção | O que faz |
| --- | --- |
| **Delete only this swipe (1/3)** | Remove o swipe que você está vendo. Só aparece quando há mais de um swipe. |
| **Delete all other swipes** | Mantém o swipe que você está vendo e remove os outros. Só aparece quando há mais de um swipe. |
| **Delete this message** | Remove a mensagem e todos os swipes dela. |
| **Delete more** | Seleciona esta mensagem e todas as que estão abaixo dela e abre a barra de seleção. |
| **Cancel** | Fecha a caixa de diálogo. |

Na barra de seleção, clique nas mensagens para adicioná-las. **Selecionar todas as mensagens acima** e **Selecionar todas as mensagens abaixo** ampliam a seleção. **Desmarcar todas** limpa a seleção, e **Excluir selecionadas** remove as que restam selecionadas. A barra mostra quantas estão selecionadas.

As mensagens excluídas vão para a Lixeira do chat. Para recuperar uma delas, clique em **Desfazer** no aviso ou use **Restaurar** na aba **Lixeira** da busca de mensagens do chat em até 30 dias.

## Swipes: respostas alternativas

Um swipe é uma versão de uma resposta da IA. Uma mensagem pode guardar vários, então você compara as respostas e fica com a que preferir. Em Conversation e Roleplay, as respostas da IA têm um controle de swipe que mostra o swipe ativo e o total, por exemplo "2/4". Para mostrá-lo só quando uma mensagem tiver dois ou mais swipes, desative **Sempre mostrar o menu de swipe** em **Configurações → Aparência**.

- **Previous swipe** (swipe anterior) e **Next swipe** (próximo swipe) passam de um swipe para outro.
- A caixa numérica vai direto até um swipe. Digite um número e pressione <kbd>Enter</kbd>. O rótulo dela é **Jump to swipe 1-N**.
- No swipe mais novo, o botão de avançar vira **Generate next swipe** (gerar o próximo swipe) e cria um novo swipe.

Não é possível excluir o último swipe. O aplicativo avisa "Cannot delete the last remaining swipe". Use **Delete message** no lugar.

<a id="touch-gestures"></a>

## Gestos de toque

No novo layout no celular ou tablet, swipes e toques longos substituem os botões que aparecem ao passar o mouse no computador.

- **Deslize a resposta mais recente** para a esquerda ou para a direita para trocar entre os swipes dela. Deslizar para a esquerda além do último mostra a pergunta "Gerar uma nova resposta?" antes de gerar uma, porque uma nova resposta custa uma requisição.
- **Deslize o título** na barra superior para a esquerda ou para a direita para trocar entre as abas abertas. A tela inicial conta como a aba anterior à primeira. Isso funciona no layout de celular, que um tablet usa na vertical; na horizontal, o tablet mostra a barra de abas.
- **Deslize um chat** na lista de chats para a esquerda para mostrar **Fixar**, **Renomear**, **Tags** e **Excluir**.
- **Pressione e segure uma mensagem** para ver as ações dela: Regenerar, Editar, Copiar, Ramificar e as demais. Segurar uma mensagem não seleciona o texto dela. Para copiar parte de uma mensagem, abra **Editar** e selecione as palavras ali. Na resposta mais recente, **⋯** abaixo dela abre as mesmas ações com um toque.
- **Pressione e segure um chat** na lista de chats para ver as mesmas ações.

Desative os swipes com **Gestos de swipe em telas sensíveis ao toque** em **Configurações › Gestos de toque** no celular, ou no final de **Configurações › Geral** no tablet. Manter pressionado continua funcionando de qualquer forma. Veja [Atalhos e gestos](../home/shortcuts-and-gestures.md#turning-swipes-off).

Na primeira vez que Marinara abre em um celular, tablet ou computador, um breve tour mostra onde ficam as coisas naquele tipo de dispositivo, incluindo esses gestos em telas sensíveis ao toque. Depois da primeira resposta de um chat, uma pequena dica pode aparecer; cada chat mostra no máximo uma por visita. A ajuda de cada modo de chat abre por **What's on this screen?** nas Configurações do chat (veja [Ajuda para cada modo de chat](../home/tutorial.md#help-for-each-chat-mode)). Repita o tour ou redefina as dicas em **Configurações › Geral › Confirmações e ajuda › Tutoriais**.

## Ler mensagens antigas

O chat abre nas mensagens mais recentes. Em Conversation e Roleplay, role até o topo e as próximas mensagens mais antigas carregam sozinhas, duas vezes. Depois disso, continue rolando para cima além do topo ou puxe para baixo com o dedo. Um anel se preenche ao lado de **Continuar puxando**; quando aparecer **Solte para carregar**, solte. Você também pode clicar em **Carregar mais** no topo. Sua posição continua onde estava.

Em um chat longo, Marinara exibe só uma parte por vez. Quando você tiver voltado bastante, **Mostrar mais recentes** e **Mais recente** na parte inferior levam você adiante de novo. Altere quantas mensagens carregam de uma vez com **Mensagens por página** em **Configurações → Conversando**.

<a id="regenerate-continue-and-retry"></a>

## Regenerar, continuar e tentar de novo

Estas três ações parecem iguais, mas fazem coisas diferentes.

| Ação | Resultado |
| --- | --- |
| **Regenerate** | Um novo swipe. O original é mantido. Em uma tela sensível ao toque, o aplicativo pergunta "Gerar uma nova resposta?" só na primeira vez, já que no computador ele nunca pergunta; depois que você escolhe **Gerar**, ele não pergunta de novo (reative a pergunta com **Perguntar antes de um swipe gerar uma nova resposta em telas sensíveis ao toque** em **Configurações › Conversando › Edição e swipes**). Quando **Use drafts to guide replies** (guiar swipes e novas gerações com a caixa de mensagem) está ativado e a caixa de mensagem contém texto, o botão passa a dizer **Regenerate (guided)**. |
| **Continuar escrevendo** (ou `/continue`) | Mais texto na mesma mensagem, sem um novo swipe. |
| **Send** (enviar) com a caixa vazia | Uma resposta nova. |

### Continuar uma resposta

Abra **⋯** na última resposta da IA e escolha **Continuar escrevendo** (no celular ou tablet, mantenha a mensagem pressionada). O modelo retoma de onde a última resposta parou, e o texto novo aparece aos poucos na mesma mensagem, no swipe que você está vendo. Continuar escrevendo só aparece na última mensagem do chat, quando ela é uma resposta da IA.

Para manter Continuar escrevendo na mensagem, selecione essa ação em **Configurações → Conversando → Botões de mensagem**. O botão fica abaixo da mensagem, ao lado de **Regenerar**.

Você também pode digitar `/continue` (ou `/cont`) na caixa de entrada e enviar:

```text
/continue
```

Marinara insere uma linha em branco antes do texto novo. Para que ele fique grudado no último caractere, desative **Configurações → Conversando → Respostas → Adicionar uma nova linha antes do texto de Continuar escrevendo**.

### Tentar de novo com um Send vazio

Se a última mensagem for sua e a caixa de entrada estiver vazia, **Send** tenta de novo em vez de enviar. No Roleplay, um **Send** com a caixa vazia também começa um novo turno depois que a IA já respondeu. Ele nunca acrescenta texto à resposta anterior. Veja [Enviar mensagens e streaming](sending-and-streaming.md#retry-without-retyping).

## Ocultar uma mensagem da IA

Clique em **Hide from AI** para deixar uma mensagem fora do prompt nos turnos seguintes. A mensagem continua visível para você, com a etiqueta **Hidden from AI** (oculto da IA). Clique em **Unhide from AI** para voltar a enviá-la.

Em um chat em grupo de Roleplay, a opção se chama **Escolha de quem ocultar isto** (ou **Mudar de quem isto fica oculto**, quando já está oculta) e abre um seletor de avatares. Escolha o avatar do grupo para ocultar a mensagem de todo mundo, ou escolha um ou mais personagens para ocultá-la só deles. Um marcador de olho riscado na mensagem mostra quem não consegue vê-la. Em um chat com um só personagem, o botão oculta ou mostra a mensagem diretamente.

Se você ocultar uma mensagem de um personagem e ela contiver um sussurro para ele, ele ainda recebe o sussurro, mas não o restante da mensagem. Ocultar de todo mundo também remove os sussurros. Veja [Sussurros e segredos](../roleplay/commands.md#whispers-and-secrets).

Para ocultar um intervalo de mensagens, use `/hide` e `/unhide`. Veja [Referência de comandos de barra](slash-commands.md). A numeração das mensagens começa em 1, na primeira mensagem.

Quando a opção **Decidir quem vê as novas mensagens** do Advanced Memory está ativada, as novas mensagens de um chat em grupo em que os personagens respondem um de cada vez ficam ocultas automaticamente dos personagens ausentes. A sua própria escolha sempre prevalece. Veja [Decidir quem vê as novas mensagens](../agents/advanced-memory.md#deciding-who-sees-new-messages).

<a id="change-who-said-a-message"></a>

## Mudar quem disse uma mensagem

Em um chat em grupo, você pode atribuir uma mensagem da IA a outro falante sem excluí-la.

1. Abra **⋯** (**Mais ações**) na mensagem e clique em **Mudar quem fala**. No computador, você também pode clicar com o botão direito na mensagem.
2. Escolha um personagem. Em Roleplay, você também pode escolher **Narrator** (narrador).

A mensagem mostra o novo falante, e os turnos seguintes a leem como dele. O texto, os swipes, o raciocínio e o horário continuam os mesmos.

- Todos os swipes que a mensagem tem agora mudam junto com ela, mesmo que falantes diferentes os tenham escrito. Um swipe que você gerar depois pertence a quem o escrever.
- Se a mensagem estava oculta do personagem escolhido, ele pode voltar a lê-la.
- Uma mensagem **Grouped** (agrupado) do Conversation que traz os nomes dos falantes no texto não tem o botão **Change speaker**. Nesse caso, edite os nomes no texto.

## Abra o card de um personagem a partir de uma mensagem

Clique ou toque na imagem de um personagem ao lado da mensagem dele para vê-la em tamanho completo. O botão **Abrir o card de personagem de {name}** (o ícone de pessoa) do visualizador o fecha e abre o card daquele personagem, para você poder editá-lo sem passar pelas Configurações do chat. Em uma resposta de grupo com imagens que se alternam, ele abre o personagem que aparecia quando você tocou.

<a id="message-display-toggles"></a>

## Botões de exibição das mensagens

Eles ficam em **Configurações → Conversando → Informações da mensagem**.

| Botão liga/desliga | Padrão | O que mostra |
| --- | --- | --- |
| **Show message numbers** | Desligado | Um número em cada mensagem, os mesmos números que `/goto`, `/hide` e `/unhide` usam. |
| **Show token usage on messages** | Desligado | Os tokens do prompt e os da resposta, em cada resposta da IA (tokens são pedacinhos de texto que o modelo conta), além dos acertos de cache e do tempo da resposta quando disponíveis. |
| **Show model name on messages** | Desligado | O modelo que escreveu cada resposta. |
| **Show when older messages were left out** | Ligado | Um aviso abaixo da resposta, por exemplo "1109 older messages not sent", quando as mensagens mais antigas não couberam no prompt. Os avisos sobre uma resposta cortada ou vazia sempre aparecem. |

## Guias relacionados

- [Enviar mensagens e streaming](sending-and-streaming.md): enviar, parar e tentar respostas de novo.
- [Ramificações de chat](branches.md): **Branch from here** e a lista de ramificações.
- [Geração guiada e Impersonate](guided-and-impersonate.md): regenerações guiadas e orientação salva.
- [Referência de comandos de barra](slash-commands.md): `/continue`, `/hide`, `/unhide` e `/goto`.
