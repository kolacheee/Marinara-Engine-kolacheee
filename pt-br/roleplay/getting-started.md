# Roleplay Mode: primeiros passos

O Roleplay é o modo de chat para histórias. Ele acrescenta um palco atrás das suas mensagens (um plano de fundo e sprites de personagem) e um HUD (heads-up display) com os detalhes da história. Um agente é um ajudante que roda junto com as respostas, por exemplo um que acompanha o clima ou escolhe um sprite.

Escolha o Roleplay para uma cena de história. Escolha o [Conversation](../conversation/getting-started.md) para mensagens simples, ou o [Game Mode](../game/getting-started.md) para um jogo estruturado, com equipe, combate e dados. Sem geração de imagens, o Roleplay funciona como chat só de texto: os espaços de sprite ficam vazios, o plano de fundo é uma cor sólida e o HUD continua acompanhando a história.

## Começar um roleplay

Antes de começar: adicione uma conexão em **Conexões**. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Clique em **Roleplay** na tela inicial. Ou abra os seus chats (**Biblioteca** no canto superior direito, depois **Chats** no topo da barra lateral), escolha a aba **Roleplay** e clique em **Novo**.
2. A página **Novo roleplay** abre em uma aba própria. Clique no título no topo para dar um nome ao roleplay (opcional).
3. Em **Quem**, escolha os **Personagens** e **Sua persona**. **Adicionar um personagem aleatório** adiciona um escolhido por uma rolagem de dados entre os personagens que ainda não estão no roleplay. Os personagens são opcionais: sem nenhum escolhido, a página mostra `No characters: the AI narrates.` e você ainda pode começar.
4. Em **Como a história é contada**, confira o **Modelo** e o **Preset**. O preset padrão funciona na maioria dos chats.
5. Responda às escolhas da história do preset abaixo de **Preset**. Na primeira vez, **Classificação do conteúdo** não tem um padrão, então você precisa escolher **NSFW** ou **SFW** antes de começar. Depois disso, um novo roleplay neste dispositivo começa com a classificação que você escolheu na última vez com esse preset; você ainda pode mudá-la.
6. Clique em **Iniciar** na parte inferior.

A barra inferior mostra o que ainda falta: **Escolha um modelo para começar** ou **Falta 1 escolha da história** (clique para ir até a escolha). Tudo na página continua editável depois em **Configurações do chat**.

### As escolhas da história

Elas vêm do preset. Com o preset padrão, **Marinara's Universal Preset**, são estas:

| Escolha | O que ela define |
| --- | --- |
| **A IA atua como** | Quem a IA é na história. Veja abaixo. |
| **Classificação do conteúdo** | **NSFW**: conteúdo explícito, apenas para adultos. **SFW**: romance é permitido, cenas de sexo ficam implícitas e a violência não é gráfica. Obrigatória. |
| **Narração** | **Terceira pessoa**, **Segunda pessoa** ou **Primeira pessoa**. |
| **Ponto de vista** | **O seu**: só o que você vê e sabe. **Character's**: só o que o personagem sabe. **Onisciente**: os pensamentos de qualquer personagem. |
| **Tempo verbal** | **Passado**, **Presente** ou **Future**. |
| **Tamanho das respostas** | De **One Sentence** a **Capítulo**. **Flexible** deixa a IA escolher. |
| **Idioma das respostas** | O idioma em que a IA escreve. |

**A IA atua como** tem três opções:

Um novo roleplay começa com **Roleplayer**, ou com **Mestre do jogo** quando você adiciona um segundo personagem, a menos que você tenha salvo outro papel como padrão do preset.

- **Mestre do jogo**: conduz o mundo e todos os outros personagens. Bom para aventuras com muitas pessoas e lugares.
- **Roleplayer**: interpreta o personagem, como um coautor. Bom para uma cena a dois com um personagem.
- **Writer**: escreve a história como autor, como um romancista. Bom quando você prefere prosa a uma troca de falas.

Marque **Lembrar estas escolhas para este preset** para começar com as mesmas respostas na próxima vez. **Salvar como padrão** guarda a página inteira como ponto de partida para novos roleplays. **Usar uma configuração de chat** abre uma página em que você escolhe uma configuração de chat salva e clica em **Aplicar e iniciar** (veja [Configurações de chat](../chats/settings-profiles.md)).

**Plano de fundo** define a imagem de fundo do chat. Clique em **Mais opções** para ver o restante: **Lorebooks** (conjuntos de fatos do mundo que a IA lê quando as palavras-chave deles aparecem), **Agentes**, **Parâmetros** e **Estilo de exibição** (**Clássico** ou **Visual Novel**). Os agentes só aparecem aqui depois que você os baixa de **Biblioteca → Agentes**.

Quando o roleplay começa, **Configurações do chat → ⋯ → What's on this screen?** abre uma breve sobreposição de ajuda que numera as partes do chat (no celular ou tablet, fica no final de **Configurações do chat → Todas as configurações**); clique em qualquer lugar para fechá-la. Digite a primeira mensagem na caixa de mensagem e pressione <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> no Mac) ou o botão de enviar. No Roleplay, <kbd>Enter</kbd> começa uma nova linha.

## O palco: plano de fundo, sprites e HUD

- **Background** (plano de fundo): uma imagem de cena inteira atrás das suas mensagens, que faz uma transição suave quando muda. O agente **Background** pode escolher um a cada turno, ou você pode fixar um por chat. Veja [Planos de fundo que acompanham a história](backgrounds.md).
- **Sprites**: as imagens dos personagens no palco. Todo personagem com sprites ativados pode aparecer. O personagem precisa de uma biblioteca de sprites no card, senão o espaço dele fica vazio. Veja [Sprites de personagem](../characters/sprites.md).
- **HUD**: os seus trackers (data, hora, clima, local, quem está presente, inventário, missões, atributos). Ative-os em **Configurações do chat → Agents**. Veja [HUD e trackers do Roleplay](hud-and-trackers.md).

### Controles de exibição dos sprites

Abra **Configurações do chat** (no canto superior direito), vá até **Agents** e encontre o cartão **Expression Engine**. Esse é o agente que escolhe as expressões dos sprites. Estes controles aparecem assim que pelo menos um personagem tem sprites ativados.

| Controle | O que faz |
| --- | --- |
| **Origem do sprite** | Escolha **Expressions** (expressões), **Full-body** ou os dois. Um deles precisa continuar ativado. |
| **Tamanho da expressão**, **Tamanho do corpo inteiro** | Definem o tamanho de cada tipo de sprite. |
| **Opacidade da expressão**, **Opacidade do corpo inteiro** | Definem o quanto cada tipo é transparente. |
| **Lado padrão** | **Left** (esquerda) ou **Right**: o lado em que os novos sprites começam. |
| **Avatares de expressão** | Quando ativado, os avatares das mensagens usam o sprite de expressão atual do personagem. |

Os quatro controles deslizantes de tamanho e opacidade ficam salvos só neste navegador. Eles não são sincronizados com outros dispositivos.

Para mover os sprites na mão:

1. Clique em **Arrange** (organizar), o botão na cena. Ele vira **Done** (concluir).
2. Arraste um sprite e depois clique no pequeno visto acima dele para confirmar.
3. Clique em **Done** para terminar. **Reset** (redefinir) limpa todas as posições personalizadas.

Para definir uma expressão digitando, envie `/emote happy` para a cena, ou `/emote "Aria" angry` para um personagem. Envie só `/emote` para listar as expressões de cada personagem.

Se não funcionou: os sprites precisam de uma biblioteca de sprites enviada no personagem. Sem ela, o agente de expressão roda, mas não tem nada para mostrar.

## As ferramentas do chat

As ferramentas do chat (busca, ramificações, resumo, contexto ativo, Agent activity, Author's Notes, Gallery) são seções de **Configurações do chat**. Abra pelo botão **Configurações do chat** no canto superior direito (no celular, o ícone de controles deslizantes). Veja [Visão geral do painel Configurações do chat](../chats/chat-settings.md) para saber o que cada uma faz, e [Destacar uma seção em uma janela própria](../chats/chat-settings.md#popping-a-section-out-into-its-own-window).

### Author's Notes

**Author's Notes** (notas do autor) é uma nota que a IA lê em toda resposta, ou a cada poucas respostas. Use para um lembrete permanente, como uma regra de tom ou um fato escondido.

1. Abra **Configurações do chat** e abra **Notas do autor**. No celular ou em um tablet na vertical, fica em **Escrita**, dentro de **Todas as configurações**. No computador, vem depois de **Galeria**.
2. Digite a nota, por exemplo: "Keep the tone dark and suspenseful."
3. Se estiver em dúvida, deixe **Profundidade de inserção** como está. Ele define onde a nota fica no chat: 0 é depois da mensagem mais recente, e 4 é quatro mensagens antes do fim.

Mais duas configurações ficam ao lado de **Profundidade de inserção**:

| Configuração | O que faz |
| --- | --- |
| **A cada N mensagens** | A frequência de envio da nota. 1 (o padrão) envia a nota com toda resposta, e 0 desativa o envio. Com 3, ela é enviada quando o número de mensagens suas no chat é múltiplo de 3, como no SillyTavern. |
| **Papel** | O papel de quem fala na nota. **Sistema** (o padrão) envia a nota como uma instrução na profundidade definida. Com **Pós-processamento de mensagens** definido como **Mesclar mensagens do mesmo papel** (o padrão nas configurações de geração do Modelo e do preset), essa instrução entra na mensagem depois da qual ela fica, sua ou do personagem, então Espiar o prompt a mostra dentro de uma mensagem de **Você** ou do personagem. Esse comportamento é intencional; **Manter mensagens separadas** a envia como uma mensagem separada. **Usuário** ou **Assistente** acrescenta a nota ao fim da sua mensagem ou da mensagem do personagem nessa profundidade, em vez de enviar uma mensagem separada, porque a maioria dos modelos espera uma mensagem de sistema no topo e uma alternância entre os seus turnos e os da IA. Se a mensagem nessa profundidade tiver o outro papel, a nota vai para a mensagem anterior mais próxima com o papel escolhido. |

**Espiar o prompt** mostra em qual mensagem a nota entrou. Veja [Espiar o prompt](../chats/peek-prompt.md).

Você também pode definir a nota pela caixa de mensagem: digite `/note` e o texto. Veja [Comandos de barra](../chats/slash-commands.md).

Para uma nota mais longa, arraste o canto inferior da caixa no computador. As Author's Notes funcionam do mesmo jeito no Game Mode e no Conversation Mode.

## Agent activity

**Agent activity** (atividade dos agentes) mostra o que os agentes do chat fizeram. Ela aparece assim que o chat usa agentes ou Advanced Memory. Você a encontra como seção própria logo abaixo de **Agents** em **Configurações do chat**, no fim do Painel de trackers e, no computador, no fim da janela Trackers.

- Aba **Activity** (atividade): as saídas que os agentes salvaram, chamadas de balões de pensamento. Dispense uma ou use **Clear all** (limpar tudo). As saídas de agentes personalizados também aparecem aqui.
- Enquanto os agentes trabalham, o ícone dela vira um indicador giratório. Se um agente falha, um pontinho aparece no ícone até você abri-la.
- Os agentes que falharam aparecem em uma lista com um botão para tentar novamente. Você também pode parar os agentes em execução, executar os trackers de novo e usar **Clear Trackers** (limpar os trackers).
- Aba **Injections**: só aparece quando o **Debug mode** (modo de depuração) está ativado em **Configurações → Avançado → Solução de problemas**. Ela lista os trechos de prompt que os agentes do tipo escritor salvaram antes da última resposta. Entre esses agentes estão o **Prose Guardian**, que reescreve as respostas para seguir as suas regras de estilo, e o **Narrative Director**, que conduz o enredo. Você pode ver, editar e rodar de novo um trecho. A edição muda só o que é usado quando você regenera aquela mesma resposta, então a regeneração continua repetível. Ela não altera a resposta que está na tela.

Para conhecer todos os agentes, veja [Agentes: ajudantes de IA para os seus chats](../agents/agents-overview.md). Para o agente que conduz a história, veja [Narrative Director e Secret Plot](narrative-director.md).

## Combate e cenas

- O Roleplay tem uma camada leve de combate. Adicione o agente Combat e clique em **Encounter** (encontro) acima da caixa do chat. Veja [Encontros de combate (Roleplay)](combat-encounters.md).
- Uma cena é uma ramificação paralela para um flashback ou um local secundário. Veja [Cenas: criando uma ramificação do roleplay](scenes.md).
- Para conduzir o enredo, veja [Narrative Director e Secret Plot](narrative-director.md).
- Para jogar com regras de mesa, com testes de dados e fichas de personagem, veja [Roleplay: jogar com um conjunto de regras](rulesets.md).

## Como escolher os modelos

A conexão do chat escreve a prosa dos personagens. Um modelo mais forte mantém a voz do personagem estável em cenas longas. As conexões dos agentes rodam tarefas pequenas e estruturadas, como ler o estado ou escolher uma expressão, e modelos pequenos podem errar nelas. Muita gente roda o chat em um modelo forte e os agentes em um modelo rápido e barato. Se os valores do HUD ou os sprites continuarem saindo errados, passe os agentes para um modelo mais forte. Para as configurações de amostragem, veja [Parâmetros de geração](../prompts/generation-parameters.md).

## Comandos

Estes recursos são opcionais. Os comandos são ações que um personagem pode realizar por conta própria, escritas dentro da resposta como um texto curto entre colchetes, por exemplo `[illustrate: ...]`. Marinara lê os colchetes, realiza a ação e esconde os colchetes da mensagem.

### Ativar um comando

1. Abra **Configurações do chat → Agents** e expanda **Commands** (comandos).
2. Ative o botão liga/desliga **Commands** no topo. Todos os comandos dentro dele começam desativados.
3. Ative os comandos que você quer. Um comando acinzentado mostra o que ainda falta para ele.

- **Illustrations** (ilustrações), **Video clips** (clipes de vídeo): adicione o agente Illustrator a este chat.
- **Combat** (combate): adicione o agente Combat a este chat.
- **Soundtrack** (trilha sonora): adicione o agente Music DJ e ative os agentes.
- **Whisper**: use um chat solo ou um chat em grupo com geração **Individual**.
- **Deixas sonoras**: não é preciso mais nada para tocar sons de Recursos do jogo. Para gerar sons novos, escolha uma conexão de Música e efeitos sonoros com os efeitos sonoros ativados.
- **Gallery Pictures** (imagens da galeria): imagens com uma descrição na Gallery de cada personagem. São oferecidas até 20 das mais recentes, excluindo emojis e adesivos. Veja [Descrever imagens](../characters/galleries.md#describe-pictures).
- **Documents** (documentos), **HTML Artifacts**, **Personal Notes** (notas pessoais), **Reminders** (lembretes), **Rolls** (rolagens), **Direct Messages**, **Interruptions**: não precisam de mais nada.

**Rolls**, **Combat**, **Documents** e **Whisper** também perguntam quem pode usá-los: **All** (todos) os personagens ou só o **Narrator** (narrador). O narrador é o personagem que você escolhe em **Narrator character** (personagem narrador). Ele pode usar os comandos exclusivos do narrador e ler as notas, os lembretes e os sussurros de todos.

Se não funcionou: falta o agente ou o tipo de chat de um comando acinzentado. Leia a linha abaixo do botão liga/desliga dele.

### Ilustrações

Antes de começar: adicione o agente Illustrator ao chat e ative **Illustrations**.

Agora um personagem pode pedir uma imagem com `[illustrate: subject="..." characters="..."]`. A imagem usa as configurações do Illustrator do chat e aparece abaixo da mensagem.

Ative **Render in-line** (exibir no meio do texto) para mostrar cada imagem dentro da mensagem, no ponto em que o personagem escreveu o comando. Selecione uma imagem para ver o prompt dela, ou use o **X** para removê-la. A configuração vale só para imagens novas. As imagens que o agente Illustrator cria por conta própria e o layout Visual Novel não mudam.

Você também pode criar uma ilustração por conta própria com `/illustrate`. No Roleplay, isso precisa do agente Illustrator.

### Deixas sonoras

Ative **Deixas sonoras** para deixar um personagem tocar um som curto com `[sound: description="..."]`. Marinara primeiro procura um efeito sonoro correspondente em [Recursos do jogo](../game/game-assets.md): os sons iniciais, os que você enviou e os gerados antes. Ele encontra um como no Game Mode, pelas palavras nos nomes de pastas e arquivos e pelo significado quando [Encontrar recursos pelo significado](../game/game-assets.md#match-assets-by-meaning) está ativado.

**Origem do som** define o que acontece quando nada corresponde:

| Opção | Quando nenhum efeito sonoro corresponde |
| --- | --- |
| **Biblioteca, depois gerar** (padrão) | Marinara gera um som novo com a **Conexão de efeitos sonoros** e o salva em Recursos do jogo, onde as próximas deixas podem encontrá-lo. |
| **Somente biblioteca** | Nenhum som toca. Marinara não gera nada, então você não precisa de conexão. |

Se não funcionou: com **Somente biblioteca**, envie um som cujo nome de arquivo diga o que ele é, ou ative **Encontrar recursos pelo significado**.

### Artefatos sob demanda

Ative **HTML Artifacts** (artefatos HTML) para deixar o narrador criar um objeto do mundo da história, como uma página de grimório, uma placa, um esboço em uma carta ou a leitura de um terminal. O comando é `[html: prompt="..."]`. Ele não precisa de agente. Você também pode pedir um por conta própria com `/html <what you want>`.

O artefato aparece no ponto em que o narrador colocou o comando, depois que a resposta termina. No layout Visual Novel, você vê só um marcador. Uma resposta pode criar no máximo 3 artefatos, e cada um é uma requisição separada ao modelo. A requisição usa a conexão do agente **Immersive HTML**, se ele tiver uma; senão, a sua conexão padrão de agentes; senão, a conexão do chat. A configuração **Parallel requests** (requisições em paralelo) dessa conexão, no editor da conexão, define quantas rodam ao mesmo tempo. Para uma página estilizada simples, os tipos prontos de **Documents** são gratuitos e instantâneos.

O narrador não vê o HTML do artefato. Nos turnos seguintes, ele vê uma versão curta em texto simples: o texto legível do artefato e uma linha sobre a aparência dele. Abra o marcador "used html command" abaixo da mensagem para ler ou editar esse texto, ou para excluir o artefato, o que também o remove da memória do narrador. Se uma execução falhar, o marcador diz por quê.

### Sussurros e segredos

Ative **Whisper** (sussurro) para comentários privados, segredos e visões dentro de uma resposta. O comando é `[whisper: character="name" text="the secret"]`. Nomeie exatamente um personagem do chat, ou a sua persona. Só esse personagem, o narrador e quem enviou recebem o texto nos prompts. Quem enviou é o personagem que sussurrou, ou a sua persona quando você usa Impersonate. Um nome desconhecido ou ambíguo é ignorado, então o segredo não vaza.

- **Reveal a secret** (revelar um segredo) mostra um sussurro na sua tela. Isso muda só o que você vê, não o que os personagens sabem. Os sussurros para a sua persona ficam visíveis imediatamente.
- **Edit whisper** (editar sussurro) permite mudar o texto; depois, use **Save** (salvar). Para remover um sussurro, apague o texto e use **Save**. **Cancel** (cancelar) deixa tudo como estava.
- Você pode escrever um sussurro na sua própria mensagem para sussurrar a um personagem. Os mesmos colchetes funcionam quando você edita a mensagem de um personagem ou do narrador. O texto pode ocupar várias linhas, por exemplo `text="I love you."`.
- Uma mensagem que contém só um sussurro fica oculta para os personagens que ele não alcança.
- Se você usar **Hide from AI** (ocultar da IA) em uma mensagem para alguns personagens, o destinatário do sussurro ainda recebe o sussurro, mas nada do restante da mensagem.

Os agentes também podem ler sussurros:

- Estes agentes os leem: Echo Chamber, os trackers, Lorebook Keeper e Long-Term Memory. Nos chats em grupo, a ordem de resposta **Smart** também os lê, então um sussurro pode fazer esse personagem responder em seguida.
- Cada sussurro é marcado como privado e indica o destinatário. O que um agente escreve a partir dele, como uma entrada de lorebook ou uma nota de tracker, ainda pode chegar a outros personagens.
- Em uma sala multijogador hospedada, os agentes e a ordem de resposta **Smart** não recebem sussurros.
- O Relationship Tracker e o Memory Nag leem o chat por conta própria e ainda não veem sussurros.

### Notas em um grupo Merged

Com geração **Merged (Narrator)**, uma resposta dá voz a todos os personagens, então o narrador guarda todas as notas e lembretes:

- Uma nota que não indica um personagem pertence ao próprio narrador, para fios da história que ele quer lembrar. Se você escolheu um **Narrator character**, a nota pertence a esse personagem.
- O narrador também pode guardar uma nota para um personagem, como seus segredos ou planos. O modelo a vê marcada como conhecida apenas por esse personagem.
- Mude o grupo para geração **Individual** e cada nota continua com seu dono. Cada personagem volta a receber apenas suas próprias notas, e o personagem narrador ainda lê todas elas.

### Suas notas privadas

Ative **Personal Notes** e escreva `[notes: content="your private note"]` na sua própria mensagem. Só o narrador recebe essas notas, não os outros personagens nem os agentes compartilhados. Use os detalhes de comandos da mensagem para editar ou excluir uma nota. Se um personagem é desativado ou removido do grupo, o narrador deixa de receber as notas desse personagem. Reativar o personagem as traz de volta.

Você também pode guardar uma nota em uma única mensagem:

1. Clique em **⋯** (**Mais ações**) na mensagem e escolha **Marcar, fixar ou adicionar nota**. No celular ou tablet, mantenha a mensagem pressionada.
2. Escreva uma **Private note** (nota privada). Por padrão, ela continua privada e não é enviada ao modelo.
3. Para compartilhá-la com o modelo, ative **O narrador vê a nota**. Em um grupo, escolha o personagem na lista abaixo. Só esse personagem recebe a nota, junto àquela mensagem. Compartilhar exige um chat solo ou a geração em grupo **Individual**.

**Remove note** (remover nota) também interrompe o compartilhamento.

### Clipes de vídeo

Antes de começar: adicione o agente Illustrator ao chat e escolha uma conexão de vídeo em **Vídeos de cena**, no Illustrator.

Ative **Video clips** para deixar os personagens pedirem um clipe curto de um momento importante com `[video: subject="the moment" motion="what moves and how the camera moves" characters="names"]`. O modelo recebe a instrução de preferir esse comando a `[illustrate]` quando o momento envolve movimento. O clipe começa pela imagem definida em **First frame** (primeiro quadro), no Illustrator: uma nova imagem do Illustrator, o avatar ou o sprite do personagem, ou nenhuma. Ele toca na resposta quando fica pronto. Um clipe só é oferecido enquanto o **Video Run Interval** permite, e ele entra na contagem de **Videos per reply**.

### Interrupções dos personagens

Ative **Interruptions** (interrupções) para deixar um personagem cortar a última mensagem quando uma interrupção fizer sentido. O comando é `[interrupt: part="a verbatim phrase of at least three words"]`. Marinara procura essa frase na mensagem imediatamente anterior à resposta, mantém o texto até ela e termina com um travessão. O diálogo mantém as aspas de fechamento. Se a frase não aparecer ou corresponder duas vezes, a mensagem continua como está.

Para recuperar o original, abra as informações de comandos da resposta e escolha **Restore original message** (restaurar mensagem original). Gerar de novo primeiro restaura o original completo, para que a nova resposta possa decidir outra vez. Escolher um swipe existente aplica a interrupção desse swipe, a menos que você a tenha restaurado. As suas edições manuais posteriores são mantidas.

## Echo Chamber

**Echo Chamber** é um agente opcional que acrescenta uma plateia ao vivo reagindo à sua cena, como o chat de uma transmissão ao vivo que publica uma reação nova de tempos em tempos. Ative em **Configurações do chat → Agents**, no cartão **Echo Chamber**.

- No computador, arraste a barra de título dele para movê-lo e uma borda para redimensioná-lo. Fixe-o para mantê-lo aberto. O **X** o fecha em um botão que você pode mover.
- No celular, ele começa como uma janela compacta acima das mensagens. Arraste a barra de título para movê-lo, ou uma borda ou um canto para redimensioná-lo. Fixar o mantém aberto quando você toca em outro lugar, e travar impede movimentos acidentais.
- Ele segue o **Chat widget style** (estilo dos widgets do chat) escolhido em **Configurações → Aparência → Botões e janelas do chat**. Cada chat lembra a disposição dele.

## Escolhas CYOA

CYOA quer dizer Choose Your Own Adventure (escolha a sua própria aventura). O agente CYOA Choices vem desativado por padrão e funciona só no Roleplay. Quando ativado, ele acrescenta botões de escolha clicáveis depois de uma resposta, e clicar em um deles o envia como a sua próxima mensagem. Clique em **Sortear de novo** para obter um novo conjunto de escolhas, ou em **Com orientação** para digitar o que o novo conjunto deve fazer. Para combinar escolhas ou editar uma antes, ative **Add CYOA choices to the message box instead of sending them** (adicionar as escolhas CYOA à caixa de mensagem em vez de enviá-las) em **Configurações → Conversando → Caixa de mensagem**. A partir daí, clicar em uma escolha acrescenta o texto dela à sua caixa de mensagem.

## Solução de problemas

| Sintoma | Solução |
| --- | --- |
| Um valor do HUD está errado. | Edite o valor na mão e bloqueie-o para que a próxima execução não mexa nele. Veja [HUD e trackers do Roleplay](hud-and-trackers.md). Se os valores continuarem se desviando, use um modelo de agente mais forte. |
| Os sprites não mudam. | Verifique se o personagem tem uma biblioteca de sprites. Você também pode usar `/emote`. |
| O plano de fundo nunca muda. | O agente **Background** escolhe dentro da sua biblioteca, então acrescente mais planos de fundo. Veja [Planos de fundo que acompanham a história](backgrounds.md). |
| Uma resposta regenerada continua indo na direção errada. | Ative o **Debug mode**, abra **Agent activity → Injections** e edite ou rode de novo o trecho salvo antes de regenerar. |

Para mais ajuda, veja [Solução de problemas do Marinara Engine](../TROUBLESHOOTING.md).

## Guias relacionados

- [Planos de fundo que acompanham a história](backgrounds.md)
- [HUD e trackers do Roleplay](hud-and-trackers.md)
- [Encontros de combate (Roleplay)](combat-encounters.md)
- [Narrative Director e Secret Plot](narrative-director.md)
- [Roleplay: jogar com um conjunto de regras](rulesets.md)
- [Cenas: criando uma ramificação do roleplay](scenes.md)
- [Sprites de personagem](../characters/sprites.md)
- [Conectar uma Conversation a um Roleplay ou Game](../chats/connected-chats.md)
- [Macros](../prompts/macros.md)
