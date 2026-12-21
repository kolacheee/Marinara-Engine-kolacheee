# Conectar uma Conversation a um Roleplay ou Game

Ligue um chat de Conversation a um chat de Roleplay ou Game para que os dois compartilhem contexto. Com um Roleplay, você escolhe o que a Conversation é: um lugar para conversar sobre a história fora do personagem (OOC), ou suas mensagens de texto com os personagens dentro dela.

A seção **Chats conectados** de **Configurações do chat** reúne dois recursos diferentes. Uma ligação de **Chats conectados** é um para um, e você a cria manualmente. **Consciência entre chats** é um botão liga/desliga que funciona por conta própria e deixa um personagem lembrar os outros chats de Conversation dele.

## Como uma ligação funciona

Uma ligação junta uma Conversation a um chat de Roleplay ou Game. Cada chat só pode ter uma ligação por vez.

- A Conversation lê automaticamente as mensagens recentes do chat de história ligado, a cada turno, junto com a cena atual dele no tracker World State (local, hora, data, clima). Para um Roleplay, [Detalhes da história](#story-details) adiciona os personagens e pode desativar ambos.
- Os personagens passam informação no sentido contrário com comandos, descritos abaixo. Quando a ligação faz parte da história de um Roleplay, seus novos textos também entram nessa história. Caso contrário, o chat de história não lê a Conversation de volta.

## Ligar uma Conversation a um chat de Roleplay ou Game

Antes de começar: deixe os dois chats prontos. Veja [Como gerenciar a lista de chats](managing-chats.md).

1. Abra o chat de Conversation e abra **Configurações do chat**. Veja [Visão geral do painel Configurações do chat](chat-settings.md).
2. Abra a seção **Chats conectados**.
3. Clique em **Link to Roleplay or Game** (ligar a um Roleplay ou Game).
4. Procure o chat no seletor e clique nele.

Agora a seção mostra o nome e o modo do chat ligado, com um pequeno botão para desfazer a ligação. Clique no nome para abrir esse chat. Para um Roleplay, ela também pergunta [o que a Conversation é](#out-of-character-or-part-of-the-story).

Se não funcionou: só aparecem no seletor os chats que ainda não estão ligados. Desfaça primeiro a ligação do outro chat.

Para começar pelo chat de Roleplay ou Game, abra **Configurações do chat → Chats conectados** desse chat, clique em **Vincular a um Conversation** e escolha a Conversation.

### Desfazer uma ligação

Abra **Configurações do chat → Chats conectados** e clique no botão de desfazer a ligação (o rótulo dele é **Desconectar**). Isso também limpa as influências pendentes e as notas salvas vinculadas a essa ligação. Excluir um chat também o desconecta.

## Fora do personagem ou parte da história

Abaixo do chat ligado, **Chats conectados** pergunta o que **The Conversation is**. A escolha é a mesma nas configurações dos dois chats, então você pode alterá-la em qualquer um:

- **Out of character**: você conversa sobre o roleplay de fora dele. A história e a Conversation ficam separadas: o que você escreve ali não faz parte da história, e textos entre você e um personagem vão para chats privados. Uma nova ligação começa assim.
- **Part of the story**: você e os personagens trocam mensagens na Conversation, dentro do roleplay. Veja [Quando a ligação faz parte da história](#when-the-link-is-part-of-the-story).

Você pode trocar a qualquer momento. O que foi dito enquanto a Conversation estava fora do personagem continua fora da história depois da troca.

Algumas ligações começam de outro jeito ou não têm escolha:

- Ligar um chat privado ao Roleplay que o abriu mantém esse chat como parte da história, porque ele já era.
- Ligações anteriores a essa escolha continuam funcionando como antes: parte da história se **Acompanhar o tempo no Roleplay** ou **Permitir DMs de personagens** estava ativado, fora do personagem caso contrário. Se uma dessas ligações agora está fora do personagem, textos da história não chegam mais nela.
- Uma ligação com um Game não tem escolha, assim como uma cena em andamento.

## Tempo juntos

**Time together** é um botão liga/desliga na seção **Chats conectados** de uma Conversation ligada a um Roleplay ou Game. Um chat privado que um Roleplay abriu também o mostra e, nesse caso, conta esse Roleplay. Vem desativado por padrão e antes se chamava **Acompanhar o tempo no Roleplay**.

Quando está ativado, seu tempo com os personagens no chat ligado conta como tempo com eles na Conversation:

- Mensagens autônomas esperam enquanto você joga no chat ligado. Um novo turno lá encerra uma série de mensagens de acompanhamento em andamento, como uma resposta na Conversation faria. Os tempos, intervalos e o limite diário não mudam.
- Mensagens autônomas deixam de dizer aos personagens que você está em silêncio ou ausente.
- **Último contato** no cartão de presença conta as mensagens dos personagens no chat ligado.

Funciona da mesma forma com a Conversation fora do personagem ou como parte da história.

## Quando a ligação faz parte da história

A Conversation passa a representar mensagens de texto entre você e os personagens da história, não um chat sobre a história visto de fora:

- O Roleplay recebe o que a Conversation repassa como mensagens de texto que os personagens conhecem, não como notas fora do personagem.
- O Roleplay deixa de oferecer aos personagens a tag `<ooc>`.
- Uma mensagem direta do Roleplay, do narrador ou do seu próprio `/dm`, mantém os dois chats ligados por um tempo. Isso dura até 8 rodadas, em que uma rodada é sua mensagem e as respostas a ela. Depois que o chat repassa algo com `[influence]`, ou você escreve no Roleplay de novo, termina após mais 2 rodadas. Cada novo `[influence]` dá mais 2 rodadas, mas nunca além das 8. A próxima mensagem direta reinicia esse período.
- Durante esse período, os personagens na Conversation seguem o tempo da história: a hora e a data no tracker World State do Roleplay, ou o que suas mensagens recentes mostram. O relógio real e as agendas dos personagens para hoje ficam fora do prompt. Um personagem cuja agenda indica ocupado ou offline responde à sua mensagem sem espera. Um status que você definiu ainda vale. Depois, o relógio e as agendas voltam. Horários das mensagens no chat, presença e mensagens autônomas sempre seguem o tempo real.
- Um relógio ao lado do nome do personagem no topo da Conversation mostra que sua próxima mensagem segue o tempo da história. Selecione o nome para ver que horas são lá e por quantas rodadas mais.
- Os textos que você troca nesse período entram no histórico do Roleplay no seu próximo turno lá, como um cartão **Texts with**. O que você conversa depois fica na Conversation. Veja [Os textos entram na história](#texts-join-the-story).
- Os personagens da Conversation são informados de que seus textos fazem parte da história e são incentivados a repassar o que importa ali com `[influence]`.

Um chat privado que um Roleplay abriu (veja [Enviar uma mensagem a um personagem de dentro da história](#text-a-character-from-the-story)) sempre conta como parte da história.

## O que o outro chat sabe

Uma Conversation ligada, ou um chat privado aberto por um Roleplay, lê as últimas 20 mensagens do Roleplay antes de cada resposta. Lê como eventos: o texto do narrador, com os textos que ele enviou embutidos nele, e linhas como "Ylli enviou uma mensagem privada para Raven" para os cartões. A narração da história chega a todos esses chats. Um texto, uma resposta ou algo repassado chega apenas a um chat em que um dos personagens enviou ou recebeu isso, então um texto privado para Raven nunca aparece em um chat em grupo do qual Raven não participa. **Espiar o prompt** mostra o mesmo texto que a resposta recebe.

### Detalhes da história

**Story details** é um botão liga/desliga na seção **Chats conectados** dos dois chats ligados e de um chat privado que um Roleplay abriu. Vem ativado por padrão. Enquanto está ativado, a Conversation sempre sabe:

- **A cena**: o lugar, a hora, a data e o clima no tracker World State do Roleplay.
- **Seus personagens**, como o [Character Tracker](../agents/built-in-agents.md#character-tracker) do Roleplay os salvou por último: humor, roupa, se estão na cena agora e onde ela acontece. Para quem não está, informa onde e quando a história o mostrou pela última vez.
- **Seus pensamentos e objetivos.** Em um chat com um personagem, e em um grupo em que cada personagem responde sozinho (**Individual**), um personagem recebe apenas os próprios. Em um grupo **Merged**, uma resposta é escrita para todos, então recebe os de todos, com os nomes. Quando você regenera uma das suas próprias mensagens, o prompt não contém os de ninguém.

Em uma Conversation fora do personagem, tudo isso é marcado como parte da história: os personagens sabem o que a pessoa que interpretam veste, sente e pensa lá.

Desative e a Conversation não recebe nada disso, mesmo quando você a ligar a outro Roleplay depois. O que aconteceu no Roleplay ainda chega a ela, assim como o tempo da história enquanto responde a uma mensagem direta.

O objetivo vem de um campo personalizado chamado **Goal** ou **Goals** no cartão do tracker do personagem. Lugar e hora precisam do tracker World State.

Nenhum tracker roda na Conversation, e isso não custa uma requisição extra. Um campo que você ocultou em um cartão de tracker, ou desativou nas configurações do Character Tracker, fica de fora. Se o Character Tracker estiver desativado no Roleplay, a Conversation recebe apenas a cena. Uma ligação com um Game não tem esse botão.

## Consciência entre chats

**Consciência entre chats** é um botão liga/desliga na seção **Chats conectados** de uma Conversation. A descrição dele diz "Characters know what happens in their other chats". Quando um personagem está em mais de um chat de Conversation, ele consegue lembrar e citar o que aconteceu nos outros. Marinara identifica esses chats pelo personagem em comum, não pelo usuário em comum. A opção vem ativada por padrão e não precisa de ligação.

Cada linha indica quem falou. Uma resposta em um chat em grupo Merged é dividida em uma linha por personagem, um cartão **De** de um Roleplay é lido como o que a história disse, e o que uma resposta repassou com `[influence]` é lido como repassado. Mensagens ocultas de um personagem continuam ocultas dele nos outros chats também.

## Passar informação pela ligação

Os personagens escrevem estes comandos dentro das mensagens deles, e Marinara os remove do texto que você vê. Você não precisa fazer nada. É assim que os dois chats conversam entre si. As tags antigas `<influence>` e `<note>` ainda funcionam.

| Comando | O que faz |
| --- | --- |
| `[influence]` | Um direcionamento único da Conversation para o chat de história ligado, ou de um chat privado para o Roleplay que o abriu. A próxima resposta da história o usa. Um Roleplay o mantém no histórico dessa resposta, então os turnos seguintes ainda o conhecem e, quando a ligação faz parte da história, sabem se veio de textos privados ou de um chat em grupo. Regenerar essa resposta o usa de novo e, se a resposta falhar, a próxima o recebe. Um Game o usa uma vez, quando a próxima resposta começa. |
| `[note]` | Salva um fato duradouro da Conversation, ou de um chat privado, no chat de história. Ele fica no prompt do chat de história em todos os turnos, até você limpá-lo. |
| `<ooc>` | Deixa um personagem de Roleplay sair da história e responder à Conversation ligada. Marinara publica o texto lá. |

### Os textos entram na história

Quando a ligação faz parte da história, e em todo chat privado que um Roleplay abriu, os textos que seguem uma mensagem direta aconteceram nessa história, [enquanto os dois chats estiverem ligados](#when-the-link-is-part-of-the-story). Seu próximo turno no Roleplay adiciona primeiro os novos textos ao histórico:

- Cada chat recebe um cartão, acima da sua mensagem: **Texts with Raven**, **Private texts with Raven** para um chat privado, ou **Texts in** e o nome do chat para um grupo. Textos à espera em vários chats chegam todos de uma vez. O narrador lê os textos palavra por palavra, e resumos e memórias os incluem como o resto da história. Isso não precisa de uma requisição extra ao modelo.
- Um cartão contém as 20 mensagens mais recentes desde o último turno e informa quantas anteriores deixou de fora. Mensagens longas são abreviadas.
- Outras conversas ficam no chat delas. Quando um personagem repassa algo delas com `[influence]`, sua mensagem e as respostas a ela acompanham, e nada mais. Isso também funciona quando você jogou um turno no Roleplay entre sua mensagem e essa resposta.
- Na primeira vez, só textos mais recentes que a última resposta do Roleplay são adicionados, então um chat antigo não preenche a história.
- Textos que a história já mostra não são adicionados de novo: uma mensagem direta que o narrador enviou, um texto que você enviou com `/dm` e sua resposta **Text from**. Mensagens ocultas da IA, ou de um dos personagens do Roleplay, ficam de fora.
- O cartão mantém os textos como estavam. Editar ou excluir uma mensagem no chat depois não o altera. Você pode excluir o cartão, e esses textos não voltam.
- Regenerar ou continuar uma resposta não adiciona nada; novos textos esperam seu próximo turno. Cenas e salas hospedadas não recebem cartão.

Uma ligação fora do personagem não adiciona textos à história.

### Ver o que passou pela ligação

Cartões mostram o que foi de um chat para o outro. Cada um tem um botão **Abrir chat** para o outro chat, e textos longos têm **Mostrar tudo**. Quando o outro chat é excluído, o cartão permanece como registro, sem o botão.

- **Text from Raven**, em uma resposta de Roleplay: uma mensagem direta que o narrador enviou, com a imagem de Raven, mostrada onde foi escrita na história. Indica o nome do chat quando é um grupo (**Text from Raven in GalChat**) e diz **Private text from Raven** quando foi para um chat privado.
- **De** e o nome do Roleplay, acima de uma DM na Conversation: a mensagem de Roleplay à qual a DM responde.
- **Passed to** e o nome do Roleplay, abaixo de uma resposta da Conversation: o que essa resposta repassou com `[influence]`.
- **You texted Raven**, no Roleplay de onde você enviou: um texto enviado da história com **Text a character** ou `/dm`. Diz **privately** para um chat privado, ou informa o nome do chat de destino.
- **Text from Raven**, no Roleplay depois do seu texto: a primeira resposta de Raven a ele, com o título no mesmo formato. Regenerar essa resposta atualiza o cartão.
- **Texted from** e o nome do Roleplay, acima desse texto na Conversation: de onde você o enviou, com **Abrir chat** para voltar.
- **From your texts with Raven**, no Roleplay logo depois da última resposta do narrador: o que a Conversation repassou. Um chat em grupo Merged é nomeado no lugar do personagem que respondeu. Aparece assim que é enviado. Sua próxima resposta de Roleplay o usa.
- **Texts with Raven**, no Roleplay acima da sua mensagem: os novos textos desse chat. Veja [Os textos entram na história](#texts-join-the-story).

### Enviar uma mensagem a um personagem de dentro da história

Para enviar uma mensagem a um personagem sem sair do Roleplay, abra o menu de mais ao lado da caixa de mensagem e escolha **Text a character**, ou digite `/dm`. Escolha para quem enviar e escreva o texto. Com uma Conversation ligada, a lista também começa com **Everyone in the linked chat**: o texto entra como uma mensagem normal e o grupo responde como sempre. Quando você escolhe um personagem e o chat ligado tem vários, o texto começa com `@Name`, para que esse personagem responda. **Enviar para** deixa você escolher **Chat vinculado** ou **Chat privado**. Sem uma Conversation ligada, ou quando esse personagem não está nela, o texto vai para um chat privado com ele, que Marinara cria na primeira vez.

Quando a Conversation ligada está [fora do personagem](#out-of-character-or-part-of-the-story), textos para um personagem sempre vão para o chat privado, e não há **Enviar para**. Um texto para **Everyone in the linked chat** é então uma mensagem comum fora do personagem: o grupo responde lá como sempre, o Roleplay não mostra cartão e o narrador não a lê.

Para todos os outros textos:

- O texto chega como sua mensagem nesse chat, abaixo de um cartão **De** com o nome do Roleplay e a situação atual da história.
- O personagem responde na hora, mesmo que sua agenda diga que está ocupado ou offline. A história mantém seu próprio tempo, então a resposta deixa de fora a agenda em tempo real do personagem e o status que ela define. Se você o definiu como **Offline** com `/status`, ele também responde, como se tivesse olhado o celular. Em uma Conversation em grupo, o personagem escolhido responde: `@Name` direciona o grupo a ele. Um texto para **Everyone in the linked chat** recebe os falantes de sempre.
- O Roleplay não responde. Mostra um cartão **You texted**, e o narrador lê o texto no próximo turno.
- A primeira resposta do personagem volta ao Roleplay como um cartão **Text from**. Até isso acontecer, o narrador é informado nas próximas duas respostas de que o personagem ainda não respondeu, para não escrever a resposta por conta própria.
- Um chat privado lê as mensagens recentes e a cena do Roleplay como uma Conversation ligada. Os personagens dele podem repassar coisas a esse Roleplay com `[influence]` e `[note]`, e só a ele, com os mesmos cartões de um chat ligado. Textos posteriores ali entram na história no seu próximo turno.
- Excluir o cartão **You texted** exclui o texto no chat, e excluir o texto exclui o cartão. A resposta do personagem e o cartão **De** permanecem, mas o cartão **Text from** da resposta também é removido. Excluir a resposta exclui seu cartão **Text from**; excluir esse cartão mantém a resposta.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Com `group`, o texto vai para todos no chat ligado, sem escolher um personagem. Quando esse chat está fora do personagem, é uma mensagem comum lá e não faz parte da história.

### Notas da conversa

Os fatos salvos com `[note]` aparecem em uma seção **Notas da conversa**, no painel **Configurações do chat** do chat de história. Cada nota tem um botão para excluir. **Limpar todas as notas** remove todas elas depois que você confirma, e não há como desfazer. Sem notas, a seção diz que as notas salvas com `[note]` vão aparecer ali.

## Alternar entre chats conectados

Com uma ligação feita, aparece nos dois chats um botão **Connected chat** (chat conectado), que é um ícone de seta dupla. No computador, ele começa no canto superior direito, e você pode arrastá-lo. No layout clássico no celular, abra o menu de três pontos **Chat tools** (ferramentas do chat), abra **Connected chat** e escolha **Switch to** (alternar para) e o nome do outro chat.

Para manter o controle dentro de Configurações do chat, escolha **Devolver para Configurações do chat**. Ele passa a aparecer como uma seção própria, **Chat conectado**. Use o botão de destacar dessa seção para transformá-lo de novo em uma janela separada.

## Outros controles nesta seção

- **Discord webhook URL**: uma caixa sem rótulo, só com um texto de exemplo que começa com `https://discord.com/api/webhooks/`. Cole uma URL de webhook para espelhar as mensagens do chat em um canal do Discord. Esse recurso tem um guia próprio.
- **Allow Noodle references** (permitir referências ao Noodle): deixa a linha do tempo do Noodle puxar as mensagens recentes deste chat. Vem desativado por padrão e só aparece quando o Noodle está instalado.
- **Allow character DMs** (Roleplay): deixa um personagem de Roleplay abrir com você uma nova mensagem direta de Conversation de dentro da história. Vem desativado por padrão e funciona mesmo sem ligação. Se o Roleplay está ligado a uma Conversation que faz parte da história e o personagem está nela, a mensagem chega lá. Todos os outros enviam textos para você em um chat privado. Acima da mensagem, um cartão **De** com o nome do Roleplay mostra a mensagem de Roleplay à qual ela responde. O personagem lê esse cartão como contexto da história, não como algo que você escreveu na DM. A resposta de Roleplay mostra um cartão **Text from** onde a DM foi enviada, e o narrador se lembra dela nos turnos seguintes. O narrador também pode enviar uma DM para um chat privado com esse personagem em vez do chat ligado.

Enquanto você responde à DM de um personagem, a Conversation é informada de que isso é uma troca de mensagens de texto e que encontrar esse personagem pessoalmente continua no Roleplay. Ela repassa o que resulta dos textos com `[influence]` quando esse comando está ativado, em vez de iniciar uma cena com `[scene]`. Planos com outros personagens no mesmo chat ainda podem iniciar uma cena.
