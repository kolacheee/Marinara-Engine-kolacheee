# Conectar uma Conversation a um Roleplay ou Game

Ligue um chat de Conversation a um chat de Roleplay ou Game para que os dois compartilhem contexto. Um uso comum: você conduz uma história em um chat e conversa sobre ela fora do personagem (OOC, out-of-character) em uma Conversation que continua a par da história.

A seção **Chats conectados** de **Configurações do chat** reúne dois recursos diferentes. Uma ligação de **Chats conectados** é um para um, e você a cria manualmente. **Consciência entre chats** é um botão liga/desliga que funciona por conta própria e deixa um personagem lembrar os outros chats de Conversation dele.

## Como uma ligação funciona

Uma ligação junta uma Conversation a um chat de Roleplay ou Game. Cada chat só pode ter uma ligação por vez.

- A Conversation lê automaticamente as mensagens recentes do chat de história ligado, a cada turno, junto com a cena atual dele no tracker World State (local, hora, data, clima).
- O chat de história não lê a Conversation de volta. Os personagens passam informação no sentido contrário com tags, descritas abaixo.

## Ligar uma Conversation a um chat de Roleplay ou Game

Antes de começar: deixe os dois chats prontos. Veja [Como gerenciar a lista de chats](managing-chats.md).

1. Abra o chat de Conversation e abra **Configurações do chat**. Veja [Visão geral do painel Configurações do chat](chat-settings.md).
2. Abra a seção **Chats conectados**.
3. Clique em **Link to Roleplay or Game** (ligar a um Roleplay ou Game).
4. Procure o chat no seletor e clique nele.

Agora a seção mostra o nome e o modo do chat ligado, com um pequeno botão para desfazer a ligação.

Se não funcionou: só aparecem no seletor os chats que ainda não estão ligados. Desfaça primeiro a ligação do outro chat.

Para começar por um chat de Game, abra **Configurações do chat → Chats conectados** desse chat, clique em **Vincular a um Conversation** e escolha a Conversation. O chat de Roleplay não tem botão de ligação. Ele mostra a ligação depois que ela existe, então crie-a pelo lado da Conversation.

### Desfazer uma ligação

Abra **Configurações do chat → Chats conectados** e clique no botão de desfazer a ligação (o rótulo dele é **Desconectar**). Isso também limpa as influências pendentes e as notas salvas vinculadas a essa ligação. Excluir um chat também o desconecta.

## Seguir o tempo do roleplay

**Follow roleplay time** é um botão liga/desliga na seção **Chats conectados** de uma Conversation ligada a um chat de Roleplay ou Game. Uma Conversation que um personagem de Roleplay abriu com uma mensagem direta também o mostra e, nesse caso, segue esse Roleplay. Vem desativado por padrão, então uma ligação usada para conversar fora do personagem continua funcionando como antes.

Quando está ativado, seu tempo com os personagens no chat ligado conta como tempo com eles na Conversation:

- Mensagens autônomas esperam enquanto você joga no chat ligado. Um novo turno lá encerra uma série de mensagens de acompanhamento em andamento, como uma resposta na Conversation faria. Os tempos, intervalos e o limite diário não mudam.
- Mensagens autônomas deixam de dizer aos personagens que você está em silêncio ou ausente.
- **Último contato** no cartão de presença conta as mensagens dos personagens no chat ligado.
- A ligação passa a fazer parte da história. Veja [Quando a ligação faz parte da história](#when-the-link-is-part-of-the-story).

## Quando a ligação faz parte da história

Uma ligação entre uma Conversation e um Roleplay conta como parte da história quando **Follow roleplay time** está ativado na Conversation ou **Permitir DMs de personagens** está ativado no Roleplay. A Conversation passa a representar mensagens de texto entre você e os personagens da história, não um chat sobre a história visto de fora:

- O Roleplay recebe o que a Conversation repassa como mensagens de texto que os personagens conhecem, não como notas fora do personagem.
- O Roleplay deixa de oferecer aos personagens a tag `<ooc>`.
- Os personagens da Conversation são informados de que seus textos fazem parte da história quando repassam algo com `<influence>`.

## Consciência entre chats

**Consciência entre chats** é um botão liga/desliga na seção **Chats conectados** de uma Conversation. A descrição dele diz "Characters know what happens in their other chats". Quando um personagem está em mais de um chat de Conversation, ele consegue lembrar e citar o que aconteceu nos outros. Marinara identifica esses chats pelo personagem em comum, não pelo usuário em comum. A opção vem ativada por padrão e não precisa de ligação.

## Passar informação pela ligação

Os personagens escrevem estas tags dentro das mensagens deles. Você não precisa fazer nada. É assim que os dois chats conversam entre si.

| Tag | O que faz |
| --- | --- |
| `<influence>` | Um direcionamento único da Conversation para o chat de história ligado. A próxima resposta da história o usa. Um Roleplay o mantém no histórico dessa resposta, então os turnos seguintes ainda o conhecem; regenerar essa resposta o usa de novo e, se a resposta falhar, a próxima o recebe. Um Game o usa uma vez, quando a próxima resposta começa. |
| `<note>` | Salva um fato duradouro da Conversation no chat de história. Ele fica no prompt do chat de história em todos os turnos, até você limpá-lo. |
| `<ooc>` | Deixa um personagem de Roleplay sair da história e responder à Conversation ligada. Marinara publica o texto lá. |

### Ver o que passou pela ligação

Cartões mostram o que foi de um chat para o outro. Cada um tem um botão **Abrir chat** para o outro chat, e textos longos têm **Mostrar tudo**. Quando o outro chat é excluído, o cartão permanece como registro, sem o botão.

- **Text from Raven**, em uma resposta de Roleplay: uma mensagem direta que o narrador enviou, com a imagem de Raven, mostrada onde foi escrita na história.
- **De** e o nome do Roleplay, acima de uma DM na Conversation: a mensagem de Roleplay à qual a DM responde.
- **Passed to** e o nome do Roleplay, abaixo de uma resposta da Conversation: o que essa resposta repassou com `<influence>`.
- **You texted Raven**, no Roleplay de onde você enviou: um texto enviado da história com **Text a character** ou `/dm`. Diz **privately** para um chat privado, ou informa o nome do chat de destino.
- **Texted from** e o nome do Roleplay, acima desse texto na Conversation: de onde você o enviou, com **Abrir chat** para voltar.
- **From your texts with Raven**, no Roleplay logo depois da última resposta do narrador: o que a Conversation repassou. Aparece assim que é enviado. Sua próxima resposta de Roleplay o usa e vê os últimos textos que levaram a ele, até a DM de Raven quando responde a uma.

### Enviar uma mensagem a um personagem de dentro da história

Para enviar uma mensagem a um personagem sem sair do Roleplay, abra o menu de mais ao lado da caixa de mensagem e escolha **Text a character**, ou digite `/dm`. Escolha para quem enviar e escreva o texto. Com uma Conversation ligada, a lista também começa com **Everyone in the linked chat**: o texto entra como uma mensagem normal e o grupo responde como sempre. Quando você escolhe um personagem e o chat ligado tem vários, o texto começa com `@Name`, para que esse personagem responda. Com uma Conversation ligada, **Enviar para** deixa você escolher **Chat vinculado** ou **Chat privado**; sem uma, ou quando esse personagem não está no chat ligado, o texto vai para um chat privado com ele, que Marinara cria na primeira vez.

- O texto chega como sua mensagem nesse chat, abaixo de um cartão **De** com o nome do Roleplay e a situação atual da história.
- O personagem responde na hora, mesmo que sua agenda diga que está ocupado. Em uma Conversation em grupo, o personagem escolhido responde: `@Name` direciona o grupo a ele. Um texto para **Everyone in the linked chat** recebe os falantes de sempre.
- O Roleplay não responde. Mostra um cartão **You texted**, e o narrador lê o texto no próximo turno.
- Um chat privado lê as mensagens recentes e a cena do Roleplay como uma Conversation ligada, mas nada dito ali é repassado para a história.
- Excluir o cartão **You texted** exclui o texto no chat, e excluir o texto exclui o cartão. A resposta do personagem e o cartão **De** permanecem.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Com `group`, o texto vai para todos no chat ligado, sem escolher um personagem.

### Notas da conversa

Os fatos salvos com `<note>` aparecem em uma seção **Notas da conversa**, no painel **Configurações do chat** do chat de história. Cada nota tem um botão para excluir. **Limpar todas as notas** remove todas elas depois que você confirma, e não há como desfazer. Sem notas, a seção diz que as notas envolvidas por uma tag `<note>` vão aparecer ali.

## Alternar entre chats conectados

Com uma ligação feita, aparece nos dois chats um botão **Connected chat** (chat conectado), que é um ícone de seta dupla. No computador, ele começa no canto superior direito, e você pode arrastá-lo. No layout clássico no celular, abra o menu de três pontos **Chat tools** (ferramentas do chat), abra **Connected chat** e escolha **Switch to** (alternar para) e o nome do outro chat.

Para manter o controle dentro de Configurações do chat, escolha **Devolver para Configurações do chat**. Ele passa a aparecer como uma seção própria, **Chat conectado**. Use o botão de destacar dessa seção para transformá-lo de novo em uma janela separada.

## Outros controles nesta seção

- **Discord webhook URL**: uma caixa sem rótulo, só com um texto de exemplo que começa com `https://discord.com/api/webhooks/`. Cole uma URL de webhook para espelhar as mensagens do chat em um canal do Discord. Esse recurso tem um guia próprio.
- **Allow Noodle references** (permitir referências ao Noodle): deixa a linha do tempo do Noodle puxar as mensagens recentes deste chat. Vem desativado por padrão e só aparece quando o Noodle está instalado.
- **Allow character DMs** (Roleplay): deixa um personagem de Roleplay abrir com você uma nova mensagem direta de Conversation de dentro da história. Vem desativado por padrão e funciona mesmo sem ligação. Se o Roleplay está ligado a uma Conversation, a mensagem chega lá. Acima da mensagem, um cartão **De** com o nome do Roleplay mostra a mensagem de Roleplay à qual ela responde. O personagem lê esse cartão como contexto da história, não como algo que você escreveu na DM. A resposta de Roleplay mostra um cartão **Text from** onde a DM foi enviada, e o narrador se lembra dela nos turnos seguintes. O narrador também pode enviar uma DM para um chat privado com esse personagem em vez do chat ligado.

Enquanto você responde à DM de um personagem, a Conversation é informada de que isso é uma troca de mensagens de texto e que encontrar esse personagem pessoalmente continua no Roleplay. Ela repassa isso com `<influence>` quando essa tag está ativada, em vez de iniciar uma cena com `[scene]`. Planos com outros personagens no mesmo chat ainda podem iniciar uma cena.
