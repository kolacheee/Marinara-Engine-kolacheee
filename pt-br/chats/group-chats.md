# Chats em grupo e conversas em grupo

Um chat em grupo é qualquer chat de Conversation ou de Roleplay com dois ou mais personagens. Este guia mostra como criar um, gerenciar os membros e escolher quem fala. Game Mode tem um sistema de equipe próprio, que não entra neste guia.

Não existe um botão separado para criar um chat em grupo. Um chat vira um chat em grupo quando você adiciona um segundo personagem. Um chat em grupo não é uma **Folder** (pasta, uma lista salva de personagens que você pode reaproveitar) nem uma **Chat Branch** (ramificação, uma versão alternativa de um chat).

## Crie um chat em grupo

1. Inicie um novo chat no modo que você quer: **Conversation** ou **Roleplay** na tela inicial, ou **Novo** na lista de **Chats**.
2. A página de configuração abre. Em **Quem**, abra o campo de personagens (**Troca de mensagens** em Conversation, **Personagens** em Roleplay), faça uma busca e clique em um personagem para adicioná-lo.
3. Adicione um segundo personagem da mesma forma e clique em **Concluir**.
4. Clique em **Iniciar** para abrir o chat.

A etiqueta acima do seletor muda. Em Conversation, ela mostra **Group Chat** e o número de membros. Em Roleplay, mostra **Characters** e o número. Se você não renomear o chat, Marinara dá a ele o nome dos personagens, como "Alice, Bob, Carol".

Não existe limite fixo de personagens. Mais personagens significam um prompt mais longo e um custo maior por resposta, então adicione só os personagens de que a cena precisa.

Para adicionar uma pasta inteira de uma vez, abra **Adicionar a partir de uma pasta** na mesma etapa, escolha uma pasta e clique em **Adicionar**. Os personagens que já estão no chat são pulados. O controle só aparece se você tiver pelo menos uma pasta. Veja [Organizando a biblioteca de personagens](../characters/library-organization.md). A linha **Adicionar um personagem aleatório** adiciona um personagem aleatório que ainda não está no chat.

## Gerencie os membros

Abra **Configurações do chat** e procure a seção **Personagens** (personagens). Ela não existe no Game Mode. Cada linha de membro tem um avatar, um nome, uma alça de arraste, um ícone de olho e um ícone de lixeira.

| Para fazer isto | Faça assim |
|---|---|
| Adicionar um personagem | Clique em **Adicionar personagem** e faça a busca. |
| Adicionar uma pasta | Clique em **Adicionar personagem** e depois em **Adicionar todos** (adicionar todos) na linha da pasta. |
| Mudar vários de uma vez | Clique em **Adicionar personagem**. Os membros que já estão no chat aparecem marcados. Clique em um nome para adicionar ou remover o personagem. |
| Abrir o card completo de um membro | Clique no nome do membro (**Abrir o card de personagem**). **Configurações do chat** fecha e o card se abre. |
| Remover um personagem | Clique no ícone de lixeira (**Remove from chat**). |
| Reordenar | Arraste a alça (**Drag to reorder**). Na ordem **Sequential**, os personagens respondem nesta ordem. |
| Desativar por um tempo | Clique no olho (**Disable in chat**). Clique de novo para ativar (**Enable in chat**). |

Um personagem desativado continua na lista, mas fica fora de todas as respostas. O card de personagem dele não vai para o modelo, e ele não pode ser escolhido para falar. Se você desativar todos os personagens, Marinara trata todos como ativos, para que nenhuma resposta saia vazia. Isso é salvo por chat e não muda nada em outro lugar. Em um grupo de Roleplay no modo Merged, [Automate active characters](#automate-active-characters-merged-only) pode definir isso por você.

## Escolha quem fala

Abra **Configurações do chat → Chat em grupo**. A seção só aparece quando o chat tem dois ou mais personagens. Os dois modos usam o mesmo botão liga/desliga **Modo**.

- Uma resposta dá voz a todos os personagens. É **Merged (Narrator)** (mesclado: narrador) em Roleplay e **Grouped** (agrupado) em Conversation. Esse é o padrão. Em Roleplay, o narrador é uma voz que descreve a cena, e ele faz parte da mesma resposta.
- **Individual** dá a cada personagem a própria resposta.

Mudar o modo afeta apenas as respostas escritas depois da mudança. Uma resposta escrita como **Narrador** mantém esse rótulo e seus avatares, e uma resposta escrita por um personagem mantém o nome desse personagem. Adicionar um personagem a um chat individual funciona da mesma forma: as respostas anteriores mantêm o nome do personagem, e uma saudação adicionada com **Escolha uma saudação** aparece como sendo desse personagem.

Em Conversation, mudar para **Individual** mostra um aviso, **Individual replies can use many tokens**. Cada personagem que responde usa uma requisição separada ao modelo, e grupos grandes com Mensagens autônomas consomem tokens rápido.

### Automate active characters (Roleplay, só no modo Merged)

Esta configuração ativa e desativa personagens por você em um elenco grande. Veja [Automate active characters](#automate-active-characters-merged-only) no fim deste guia.

### Colorir os diálogos (Roleplay, só no modo Mesclado)

**Colorir os diálogos** vem desativada por padrão. Quando está ativada, as falas de cada personagem usam as cores próprias dele, da aba **Cores** (cores) do editor de personagem. Em um grupo de Conversation, as falas são coloridas automaticamente por quem fala, e não existe botão liga/desliga.

### Ordem das respostas (só no modo Individual)

Com **Modo** em **Individual**, aparece **Ordem das respostas**. **Sequencial** (sequencial) é o padrão.

| Ordem | O que acontece |
|---|---|
| **Sequential** | Os personagens respondem cada um na sua vez, na ordem da lista **Characters**. Em Conversation, os personagens offline são pulados. |
| **Smart** | Uma chamada curta e oculta ao modelo escolhe quem responde em seguida, em geral um personagem. Uma menção `@Alice` na sua mensagem prevalece sobre a escolha. Em Conversation, ela usa a conversa, o status da agenda e a loquacidade. |
| **Manual** | Ninguém responde por conta própria. Em Roleplay, use o seletor **Trigger Response** (acionar resposta). Em Conversation, mencione um ou mais personagens com `@mention` ou use o seletor. |

Na ordem **Smart**, o modelo pode enfileirar vários personagens. Só o primeiro responde na hora. Use o seletor **Trigger Response**, ou envie uma mensagem vazia, para gerar o próximo personagem da fila.

Se você escolheu um [modelo de decisão](../connections/decision-models.md), pode ativar abaixo dele **Also use it to pick who speaks in Smart response order** (usar também para escolher quem fala na ordem Smart). A ordem Smart passa a pedir uma pontuação de sim ou não para cada candidato.

- As perguntas compartilham as últimas cinco mensagens e uma lista com o nome, o status, a atividade, a loquacidade e um trecho curto da personalidade de cada candidato. Um serviço hospedado também recebe essa lista. Veja [O que o modelo vê](../connections/decision-models.md#what-the-model-sees).
- A velocidade e o custo dependem do modelo e do número de candidatos.
- Em Roleplay, Marinara escolhe quem tem maior probabilidade de falar. Em Conversation, todos que têm motivo respondem, começando pelos mais prováveis. O personagem que acabou de falar espera se outro tiver motivo para responder.
- Se o modelo de decisão não der resposta, a ordem Smart faz a chamada de costume ao modelo.

No modo **Individual** de Roleplay com a ordem **Smart** ou **Manual**, a primeira opção do seletor é **Smart**, marcada com um ícone de pessoas. Ela pede ao modelo que escolha quem fala a seguir só naquela resposta. A ordem salva continua a mesma.

### Acione uma resposta à mão

Use o seletor **Acionar resposta** para escolher quem fala. Ele é um botão ao lado de **Enviar**, com o rótulo **Acionar a resposta de um personagem**, tanto no computador quanto no celular. Para indicar quem fala no texto, digite `@` e o nome do personagem. Uma lista de preenchimento automático aparece.

### Mais configurações do modo Individual

- **Adicionar o turno ao prompt** vem ativado por padrão. Ele acrescenta uma instrução curta dizendo qual personagem deve responder.
- **Histórico com prefixo de nome** (só em Roleplay) vem desativado por padrão. Ele muda a forma como as mensagens antigas recebem o nome de quem falou. Deixe desativado, a não ser que algum personagem viva confundindo quem disse o quê.
- **Resumos públicos dos outros** (só em Roleplay) vem desativado por padrão. Cada personagem recebe só o próprio card, então conhece os outros apenas pelo chat. Ative para adicionar o texto de **Resumo público** dos outros personagens ativos ao turno de cada personagem: o que qualquer um na cena poderia saber sobre eles, sem os segredos. Personagens com Resumo público vazio e personagens inativos ficam de fora. Os resumos ficam logo depois da primeira mensagem de sistema, a menos que seu preset tenha um marcador **Resumos públicos dos outros**, que os coloca onde ele estiver. Para escrever um, veja [A aba Card](../characters/creating-and-editing-characters.md#card). Sobre o marcador, veja [Presets de prompt](../prompts/presets.md).

No modo Individual de Roleplay, o turno de cada personagem envia apenas o próprio card, com seu Diálogo de exemplo, Prompt de profundidade e Instruções pós-histórico. As entradas de lorebook que se aplicam a esse personagem, a Nota do autor e as seções do preset ficam inteiras, mesmo quando descrevem outro personagem, então use-as para o que todos os personagens devem saber. Para dar aos personagens o card de outro membro, coloque a macro de ID do card desse membro em uma seção do preset. Isso exige um chat com um preset de prompt. Veja [Referencie outro card pelo ID](../prompts/macros.md#reference-another-card-by-its-id).

No modo Individual de Conversation, cada turno também deixa de fora o texto marcado como sendo de outro personagem, como uma entrada de lorebook envolvida em tags `<Bob>`, e cópias do texto do card de outro personagem.

### Substituição do cenário (Roleplay)

**Substituição do cenário** dá a todo o grupo um cenário compartilhado. O texto da caixa substitui o cenário próprio de cada personagem no prompt. Uma caixa vazia deixa cada cenário como está. Não existe botão de ativar e desativar. Para editar em uma janela maior, clique no ícone de expandir (**Expandir o editor**, com o título **Substituição do cenário do grupo**). Esse texto fica com um único chat e fica de fora das configurações de chat.

### Trocas entre personagens (Conversation)

Ative **Trocas entre personagens** em **Configurações do chat → Mensagens autônomas** para os personagens conversarem entre si, não só com você. Ela vem desativada por padrão e só aparece em um chat em grupo. Funciona com ou sem as agendas de personagem.

- **Depois da sua mensagem.** Em um chat **Individual**, depois que os personagens respondem a você, outro personagem responde ao último após uma breve pausa. Quanto mais falante for um personagem, maior a chance de ele responder. Até mais duas respostas podem vir em seguida, cada uma dependendo de quanto o personagem que responde é falante. Enviar uma nova mensagem ou pressionar **Parar** encerra a troca. Isso funciona com **Mensagens autônomas** ativado ou desativado, roda só no chat que está aberto e não conta para o limite diário de mensagens. Em um chat **Agrupado**, os personagens já conversam entre si dentro da mesma resposta.
- **Por conta própria.** Só enquanto **Mensagens autônomas** também estiver ativado. Depois que o chat fica quieto pelo tempo de espera de contato de um personagem, ele pode começar uma conversa com os outros. Personagens mais falantes começam com mais frequência. Um personagem offline, ocupado, pausado no grupo ou em uma cena não participa. Os personagens só começam depois que você escreve no chat uma vez.
- **Como a conversa acontece.** Em um chat **Agrupado**, o personagem que começa e os outros conversam em uma única resposta. Em um chat **Individual**, os outros respondem um de cada vez, até três respostas por troca. Depois de um contato, os outros ainda podem responder da mesma forma.
- **Quando pausa.** Depois de duas trocas que você não viu, os personagens esperam até você abrir o chat. Depois de seis trocas desde a sua última mensagem, eles esperam até você escrever algo, quer você as tenha lido, quer não. Cada troca sem resposta sua também aumenta um pouco a espera pela próxima.
- **Limites.** As trocas que começam por conta própria e as respostas a um contato compartilham o limite diário de mensagens das mensagens autônomas. Em um grupo **Individual**, as trocas e as respostas a `@mention` nunca gastam o último contato do dia do grupo.
- **Onde roda.** As trocas que começam por conta própria rodam enquanto Marinara está aberto, neste chat ou em segundo plano, e no servidor enquanto nenhum navegador está com Marinara aberto.
- **Com um Roleplay vinculado.** Quando o chat segue o horário do Roleplay dele, os personagens não começam uma troca enquanto você está jogando esse Roleplay.

## Configurações e padrões

| Configuração | Onde | Padrão |
|---|---|---|
| **Mode** | seção Chat em grupo | **Merged (Narrator)** em Roleplay, **Grouped** em Conversation |
| **Colorir os diálogos** | Roleplay, Merged | Desligado |
| **Automate active characters** | Roleplay, Merged | Desligado |
| **Ordem das respostas** | Individual | Sequencial |
| **Adicionar o turno ao prompt** | Individual | Ligado |
| **Histórico com prefixo de nome** | Roleplay, Individual | Desligado |
| **Resumos públicos dos outros** | Roleplay, Individual | Desligado |
| **Substituição do cenário** | Roleplay | Vazio |
| **Trocas entre personagens** | Conversation, Mensagens autônomas | Desligado |

As configurações de chat salvam essas configurações, exceto **Substituição do cenário** e os alfinetes da automação. Veja [Configurações de chat](settings-profiles.md).

## Referência

### Automate active characters (só no modo Merged)

No modo Merged, o card de todo personagem ativo está no prompt a cada resposta. Em Roleplay, **Automate active characters** (automatizar personagens ativos) pode ativar e desativar os cards por você, para que um elenco grande não encha o contexto. Ela tem três opções e vem em **Off** por padrão.

| Opção | O que faz |
|---|---|
| **Off** | Você escolhe quem está ativo com os botões de olho. |
| **Decision model** | Antes de cada resposta, o seu [modelo de decisão](../connections/decision-models.md) responde a uma pergunta de sim ou não por personagem: esse personagem está na cena que a resposta continua, ou está entrando nela? Um personagem que só é mencionado ou lembrado continua desativado. |
| **Character Tracker** | Os personagens presentes na última resposta, segundo o [Character Tracker](../agents/built-in-agents.md#character-tracker), definem quem está ativo. Isso não exige nenhuma chamada extra ao modelo, mas fica um turno atrasado: um personagem que entra agora só é ativado na próxima resposta. |

Uma dica abaixo da configuração avisa quando algo está faltando: nenhum modelo de decisão escolhido, o Character Tracker desligado neste chat, ou um tracker que roda manualmente e só muda a lista depois que você o executa.

- **Alfinetes.** Com a automação ligada, cada linha de personagem mostra um alfinete à esquerda do olho. Clique nele para fixar o personagem como ele está agora, ativo ou desativado, e a automação passa a deixá-lo em paz. Alternar um olho à mão também fixa esse personagem. Clique em um alfinete de novo para soltá-lo. Passar a automação para **Off** limpa todos os alfinetes.
- **O narrador continua ativo.** O narrador designado nunca é desativado.
- **Sem resposta, a lista fica como está.** No modo **Decision model**, se o modelo não der resposta, usa-se a última cena do Character Tracker, quando houver. Isso também vale para um modelo que pensa primeiro, a menos que **Also gate agents that run before the reply** (avaliar também os agentes que rodam antes da resposta) esteja ativada, e para um elenco grande demais para a entrada do modelo de decisão. Se nenhum dos dois der resposta, a lista continua como está.
- **Um resultado sem ninguém ativo é ignorado.** Um resultado que desativaria todo mundo não é aplicado.
- **Um agente Character Activity prevalece.** Um chat com um agente personalizado que usa o tipo de resultado **Atividade dos personagens** mantém esse agente no comando.

O Character Tracker escreve o próprio nome para cada personagem. Marinara associa esse nome a um card pelo ID do card, depois pelo nome e depois por **Outros nomes** na seção **Detalhes** do card. Uma lista do tracker que não cita nenhum dos personagens do chat mantém a lista atual. A automação roda antes de toda resposta, swipe e regeneração, e pula **Continuar** e o Impersonate. A configuração é salva nas configurações de chat. Os alfinetes ficam com aquele chat.
