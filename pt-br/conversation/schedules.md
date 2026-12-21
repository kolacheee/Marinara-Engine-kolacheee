# Agendas de personagens e mensagens autônomas

Mensagens autônomas são mensagens que um personagem envia primeiro, depois que você fica um tempo em silêncio. Uma agenda é o plano semanal de um personagem, que o faz parecer acordado, ocupado ou dormindo em horários diferentes. Os dois funcionam só no Conversation Mode.

As agendas são opcionais. Com as agendas desativadas, os personagens ainda entram em contato conforme a sua loquacidade (a frequência com que um personagem começa uma conversa) e a sua presença.

Quanto tempo é "um tempo":

- **Com agenda:** o tempo de espera definido na agenda do próprio personagem, 2 horas se a agenda não disser outra coisa (três vezes mais enquanto o personagem estiver ocupado).
- **Sem agenda:** de cerca de 30 minutos para um personagem muito falante até 6 horas para um quieto (loquacidade 50 espera cerca de 3 horas). Enquanto a sua presença estiver **Inativo**, a espera é menor: de 10 minutos a 3 horas.

Ir direto a: [Ative as agendas](#turn-on-schedules), se você só quer uma agenda.

## Ative as mensagens autônomas

Antes de começar: abra um chat de Conversation. Os chats novos começam com isso ativado (veja [Conversation Mode: primeiros passos](getting-started.md)).

1. Abra **Configurações do chat** no chat.
2. Encontre a seção **Mensagens autônomas**.
3. Ative **Mensagens autônomas**.

Se não funcionou: os personagens ficam em silêncio enquanto a sua presença é **Do Not Disturb** (veja [O seu status de presença](getting-started.md#your-presence-status)).

### Defina o limite de check-ins

Em **Configurações do chat → Mensagens autônomas**, **Limite de contatos do chat** limita quantos check-ins os personagens podem enviar por dia neste chat.

- **Default chat ceiling (talkativeness-based)** tira o limite da loquacidade de cada personagem (tabela abaixo).
- **Numeric value** mostra um campo numérico. Digite qualquer número inteiro igual ou maior que 1. Números altos podem significar muitas requisições ao modelo e muitas notificações.

Um personagem também pode ter o seu próprio **Daily safety limit** (definido na agenda dele). O limite de um personagem funciona assim:

- Limite do chat em **Numeric value** e um **Daily safety limit** definido: vale o número menor.
- Só um dos dois definido: vale esse número, mesmo que seja maior que o número da loquacidade abaixo.
- Nenhum dos dois definido: o número vem da loquacidade do personagem.

| Loquacidade do personagem | Check-ins por dia |
| --- | --- |
| 80 ou mais | 8 |
| 60 a 79 | 6 |
| 40 a 59 | 5 |
| 20 a 39 | 3 |
| abaixo de 20 | 2 |

## Ative as agendas

Antes de começar: ative **Mensagens autônomas**.

1. Em **Configurações do chat → Mensagens autônomas**, ative **Schedules**. As agendas que já existem aparecem na hora.
2. Escolha o seu fuso horário no campo abaixo dela.
3. Clique em **Generate** para criar agendas para os personagens que não têm nenhuma. O botão passa a mostrar **Regenerate** quando já existem agendas.
4. Espere terminar. Uma lista **Edit schedules** aparece então, com uma linha por personagem. Uma linha diz quantos dias estão preenchidos (por exemplo **3 days scheduled**) ou **Create schedule**. A lista só aparece quando já existem agendas.
5. Clique na linha de um personagem para abrir o editor de agenda dele (próxima seção).

Uma agenda pertence ao personagem e é reutilizada em todo chat de Conversation. Desativar **Schedules** em um chat mantém a opção desativada ali e mantém a agenda.

Toda requisição de agenda usa o modelo da tarefa **Agendas** em **Conexões → Tarefas**. Enquanto essa tarefa não tem modelo, usa o modelo do chat, ou o Principal quando nenhum chat está aberto. O modelo **Se falhar** da tarefa responde uma vez quando o primeiro retorna um erro. O **Character Schedule Manager** e o editor de agenda têm, cada um, uma lista **Modelo de geração** que substitui a tarefa só nessa janela; ela não é salva. Renovações e os outros lugares que geram agendas usam a tarefa.

A renovação semanal automática fica desativada, a menos que você ative **Renew weekly** para esse personagem no **Character Schedule Manager**. Abra-o com o botão de calendário na parte de baixo da lista de chats, ao lado da caixa de status.

O Marinara tenta uma renovação uma vez por chat a cada vez que a página do aplicativo carrega. Se ela falhar, ele não tenta de novo até você recarregar a página. Clique em **Generate** para tentar de novo.

**Schedule generation preferences**, abaixo do fuso horário em **Configurações do chat → Mensagens autônomas**, guarda uma orientação em texto livre sobre como as agendas são escritas. Ela vale para todo chat de Conversation na próxima vez que as agendas forem geradas. Exemplo:

```text
Make everyone go to sleep before midnight. I work 9-5 on weekdays.
```

## O editor de Schedules

O título do editor mostra **Edit**, o nome do personagem e **Schedule**.

No topo, **Routine profile** mostra um resumo da semana em linguagem simples. Clique em **Generate summary** para criá-lo, ou em **Refresh summary** para atualizá-lo. Depois que você muda a agenda, aparece **Summary may be stale**. **Generation model** escolhe o modelo que escreve as agendas. Começa em **Schedules job (→ model)**, o modelo da tarefa **Agendas** em **Conexões → Tarefas**; escolha outro modelo ali para usá-lo só neste editor.

### Tuning

Abra **Tuning** para os controles principais.

- **Chat talkativeness**: um controle deslizante com **Rare**, **Quiet**, **Balanced**, **Social** e **Very frequent**. O padrão é **Balanced**. Ele define a frequência com que o personagem começa mensagens e entra na conversa de grupo, e o limite diário padrão dele.
- **Wait before checking in**: minutos de silêncio antes de o personagem poder fazer um check-in. O padrão é 120. Você pode usar de 15 a 360.
- **Check-in moments**: chips para **Morning**, **Goodnight**, **Meal breaks**, **After busy** e **Long absence**. Todos ficam ativados. Clique em um para desativá-lo.

Abra **Advanced timing** dentro de **Tuning** para mais três controles.

- **Daily safety limit**: o máximo de check-ins por dia para este personagem. Deixe em **Default**, ou digite um número inteiro igual ou maior que 1. Se o chat também tem um limite numérico, vale o número menor. Caso contrário, este número substitui o número da loquacidade.
- **Delay while you're away**: minutos extras antes de o personagem responder enquanto o status dele é **Away**. Deixe em branco para um tempo aleatório de 1 a 3 minutos. Você pode usar de 0 a 120.
- **Delay while you're busy**: o mesmo enquanto o status dele é **Busy**. Deixe em branco para um tempo aleatório de 2 a 5 minutos. Você pode usar de 0 a 120.

Uma resposta a uma `@mention` também espera esses atrasos, então 0 faz o personagem responder na hora. Com um campo vazio, uma resposta a uma `@mention` chega antes: de 5 a 15 segundos em **Ausente**, de 30 a 90 segundos em **Ocupado**.

### Tempo compartilhado: vincule as agendas dos personagens

Vincule personagens que compartilham o dia a dia, como colegas de quarto, um esquadrão ou um casal. **Schedule AI** passa a planejar a semana deste personagem em torno das agendas deles. Um vínculo nunca muda a agenda do outro personagem.

1. Abra **Shared time** (tempo compartilhado) no editor de agendas.
2. Clique em **Link characters** (vincular personagens) e escolha um ou mais personagens. Cada um recebe uma linha. Os personagens do chat aberto aparecem primeiro, em **Neste chat**.
3. Escolha um **Link type** (tipo de vínculo) para cada linha (tabela abaixo).
4. Opcional: descreva o que eles compartilham em **What they share** (o que compartilham), por exemplo `roommates; breakfast together at 7`.
5. Clique em **Salvar a agenda**. Os vínculos são salvos com a agenda.

| Tipo de vínculo | Resultado |
| --- | --- |
| **Together** (juntos) | Os dois personagens planejam em função um do outro. |
| **Follows** (segue) | Este personagem se ajusta à agenda do outro. |
| **Leads** (lidera) | O outro personagem se ajusta à agenda deste. |

Cada par de personagens tem um vínculo. Os editores dos dois personagens o mostram, cada um do seu lado (**Follows** de um lado é **Leads** do outro), e você pode mudá-lo ou removê-lo de qualquer um dos lados. Se os vínculos **Follows** formarem um círculo com três ou mais personagens (A segue B, B segue C e C segue A), cada par diretamente vinculado planeja em função um do outro, como em **Together**.

Quando você gera agendas para vários personagens de uma vez, com **Gerar** em **Configurações do chat** ou no **Gerenciador de agendas**, os personagens vinculados são planejados em grupo:

1. **Schedule AI** primeiro define o que cada grupo vinculado faz junto, como treino em equipe ou jantar, com um horário único para todos. Enquanto isso, o **Gerenciador de agendas** mostra **Planning shared time** (planejando tempo compartilhado) nas linhas.
2. A semana de cada personagem é então elaborada em torno desses planos. Os personagens que os outros seguem vêm primeiro, e os seguidores planejam em função das novas agendas.

Os planos dos quais uma agenda participa aparecem no editor dela em **Shared time**, depois de **Planned with the group** (planejado com o grupo). Eles são somente leitura; gere o grupo novamente para mudá-los.

O cartão **Agenda semanal** no **Character Editor** (seção **Conversation**) mostra os personagens vinculados abaixo do resumo, depois de **Shared time with** (tempo compartilhado com). As linhas em **Editar as agendas** nas **Configurações do chat** e no **Gerenciador de agendas** também os mostram.

#### Agendas desatualizadas

Uma agenda lembra as agendas vinculadas usadas no planejamento. Quando uma delas muda depois, a agenda recebe a marca **Out of date** (desatualizada), com o nome do personagem cuja agenda mudou:

- um selo na linha dela no **Gerenciador de agendas**, que também oferece **Select out of date** (selecionar desatualizadas) para gerá-las novamente juntas,
- uma linha na entrada desse personagem em **Shared time** no editor,
- uma linha no cartão **Agenda semanal** no **Character Editor**.

Um vínculo adicionado depois da elaboração da agenda, ou um personagem vinculado sem agenda, não marca nada como desatualizado.

#### Refaça agendas vinculadas

Quando você salva uma agenda alterada que outros personagens usam para planejar, o editor oferece **Redraft N linked schedules** (refazer N agendas vinculadas) antes de fechar. Ele refaz as semanas desses personagens em torno da agenda salva e as salva diretamente, como **Gerar**, mostrando o progresso de cada personagem. Clique em **Concluir** para pular. Um personagem vinculado cuja agenda ficou desatualizada por causa desta também pode ter a agenda refeita sozinho, com **Redraft** (refazer) na linha dele em **Shared time**.

> **Observação:** cada vínculo **Together** ou **Follows** adiciona a agenda do outro personagem à requisição do Schedule AI, então mais vínculos usam mais tokens. Um vínculo **Leads** não adiciona nada à requisição deste personagem, a menos que os vínculos formem um círculo: um círculo conta como **Together**. Um personagem vinculado que ainda não tem agenda é descrito por **What they share** e pelo resumo do card dele (ou pelo começo da descrição). Gerar vários personagens vinculados de uma vez acrescenta uma requisição do Schedule AI por grupo, para os planos compartilhados.

### Schedule AI: refaça a semana

Abra **Schedule AI** para fazer o modelo reescrever a agenda. Escolha uma **Week action**:

| Ação | Resultado |
| --- | --- |
| **Rewrite** | Um rascunho novo da semana inteira. |
| **Adjust** | Mantém a maior parte da agenda e aplica a sua orientação. |
| **Vary** | Uma semana claramente diferente, mas ainda verossímil. |
| **Repair** | Corrige lacunas e problemas óbvios com mudanças pequenas. |

1. Escolha uma **Week action**.
2. Em **Weekly generation**, escolha **Entire week in one request** ou **One request per day**. Uma requisição por dia faz sete requisições menores e pode usar mais tokens (os pedaços pequenos de texto que os modelos contam).
3. Digite dicas opcionais em **Week guidance**, por exemplo `make weekdays more nocturnal, keep weekends social`.
4. Clique no botão que tem o nome da sua ação, como **Rewrite week**.
5. Clique em **Save schedule** para manter o resultado. Até lá, ele é só um rascunho (**Unsaved draft**).

Se não funcionou: o seu rascunho é mantido. Quando a chamada ainda falha depois do modelo **Se falhar**, clique no botão de novo. Uma resposta que o modelo escreveu no formato errado não é enviada ao modelo **Se falhar**. Clique em **Stop** ou feche o editor para cancelar uma requisição em andamento. Se o editor mostrar **Edit generated schedule JSON**, o modelo devolveu um texto que não pôde ser lido. Corrija o texto ali e clique em **Apply to draft**.

### Atividades diárias

Cada dia, de segunda a domingo, tem a sua própria linha. Um dia vazio mostra **Nenhuma atividade planejada para este dia.** Cada atividade tem um status, um intervalo de tempo como `09:00-11:30` e uma atividade curta como `at work`.

1. Escolha o dia (no celular, toque no botão dele acima da visualização do dia) e clique em **Adicionar atividade** no topo das atividades daquele dia. A página de agendas abre no dia de hoje, então as atividades de hoje já ficam prontas para editar sem precisar escolher um dia antes. A nova atividade é adicionada ao fim da lista do dia e fica destacada. Ela começa como `09:00-10:00`, **Online**, `free`. No celular, **Adicionar atividade** também fica ao lado do nome do dia acima da visualização, e você pode tocar em uma hora vazia na visualização do dia: uma atividade `free` de uma hora, começando naquele horário, é adicionada da mesma forma. A linha com **Salvar a agenda** fica no topo da tela enquanto você rola.
2. Escolha um status: **Online**, **Away**, **Busy** ou **Offline**.
3. Digite o intervalo de tempo e a atividade.
4. Clique em **Save schedule**. **Cancel** fecha o editor sem salvar.

Use o ícone de lixeira para remover uma atividade. Para refazer um dia, digite uma dica em **Guide Monday** (ou no dia que você quer) e clique em **Regenerate Monday**.

Durante uma atividade **Offline**, o personagem nunca envia mensagem primeiro e deixa suas mensagens sem resposta. Durante uma atividade **Busy**, ele espera três vezes mais que o normal.

Quando nenhuma atividade cobre o horário atual, o personagem fica **Online** com a atividade `free`, e o **Gerenciador de agendas** mostra **Livre**.

### Mova uma agenda entre personagens

Clique em **Export schedule** para baixar o rascunho como um arquivo JSON (atividades semanais, resumo, loquacidade, momentos de check-in e tempos). No editor de outro personagem, clique em **Import schedule** para carregá-lo. O Marinara confere o arquivo e move a agenda para a semana atual. Nada é salvo até você clicar em **Save schedule**.

## Receber uma resposta quando um personagem está offline

Quando um personagem está **Offline**, sua mensagem fica sem resposta. Um cartão abaixo dela informa quem está offline, o que está fazendo e quando a agenda prevê a volta, por exemplo "Mira está offline" com "dormindo · volta por volta das 7:00" abaixo. Ele fica até chegar uma resposta, mesmo depois de recarregar o chat.

Clique em **Obter resposta agora** para que o personagem responda mesmo assim. Ele responde como se tivesse conferido o celular.

Com as mensagens autônomas ativadas, o cartão acrescenta "vai responder quando voltar": o personagem responde sozinho quando a agenda prevê a volta. Com as mensagens autônomas desativadas, ninguém responde até você clicar em **Obter resposta agora** ou enviar outra mensagem depois da volta.

Quando um personagem está **Busy** ou **Away**, o mesmo cartão diz que ele vai responder quando voltar, e **Obter resposta agora** encerra a espera. Escolher um personagem no seletor **Trigger Response** funciona da mesma forma: ele responde na hora, mesmo **Offline**.

Um personagem dentro de uma cena em andamento não pode responder, nem com **Obter resposta agora**.

## Defina um status com /status

`/status` define ou limpa um status temporário de um personagem sem mudar a agenda salva dele. Funciona só no Conversation Mode. O status pertence ao personagem, então vale em todo chat em que esse personagem está.

Digite um destes na caixa de mensagem:

```text
/status dnd Mira
/status clear Mira
```

O primeiro deixa a Mira ocupada. O segundo a devolve à agenda dela. Com um só personagem no chat, você pode deixar o nome de fora. `/status` sozinho lista os personagens e o modo de uso.

A forma completa está abaixo. `idle` significa **Away** e `dnd` significa **Busy**. Os colchetes indicam que o nome é opcional.

```text
/status online|idle|dnd|offline|clear [character name]
```

Um status que você define fica até você limpá-lo, e um personagem não pode substituí-lo.

## Deixe os personagens mudarem o próprio status

Com **Schedule Updates** ativado em **Configurações do chat → Agentes → Comandos**, um personagem pode definir o próprio status temporário e a própria atividade. Por exemplo, se você pede que ele se concentre por uma hora, ele pode mudar para **Busy** com a atividade "Studying".

- A mudança dura o tempo que o personagem disser, ou uma hora se ele não disser. O máximo é sete dias.
- Quando o tempo acaba, o personagem volta à agenda dele, ou a **Online** se ele não tem agenda.
- Ele nunca edita a agenda salva.

## Como os check-ins são espaçados

| Regra | Detalhe |
| --- | --- |
| Primeiro check-in | O personagem espera até você ficar em silêncio pelo tempo de **Wait before checking in** dele (120 minutos por padrão). |
| Reação | Uma reação sua, sem mensagem nova, abre uma espera mais curta. |
| Status **Offline** | Nenhum check-in. |
| Status **Busy** | A espera é três vezes mais longa. |
| Acompanhamentos | Até dois a mais enquanto você fica em silêncio, três no total. O primeiro acompanhamento vem depois de duas vezes a espera, o segundo depois de quatro vezes a espera. |
| A sua resposta | A contagem reinicia. |
| Vários personagens prontos | Vai primeiro o que tem a maior loquacidade e o melhor momento. Um personagem que está **Online** tem prioridade maior. |

Em um chat em grupo em que cada personagem responde na própria resposta (veja [Chats em grupo](../chats/group-chats.md)), os personagens compartilham um limite diário e um ritmo. Depois que qualquer personagem faz um check-in, o próximo check-in de qualquer um espera como um acompanhamento. Qualquer personagem cuja própria espera já passou pode enviá-lo, e vai primeiro o que tem menos check-ins no dia. Depois de uma longa ausência, só um personagem faz check-in.

## Guias relacionados

- [Conversation Mode: primeiros passos](getting-started.md)
- [Perfis do Conversation Mode](profiles.md)
- [Visão geral das configurações do chat](../chats/chat-settings.md)
