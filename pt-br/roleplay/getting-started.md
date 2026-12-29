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
6. Clique em **Iniciar** na parte de baixo.

A barra inferior mostra o que ainda falta: **Escolha um modelo para começar** ou **Falta 1 escolha da história** (clique para ir até a escolha). Tudo na página continua editável depois em **Configurações do chat**.

### As escolhas da história
   Os agentes não vêm em uma instalação nova. Instale primeiro os que quiser, como **Background**, **Expression Engine**, **World State** ou **Combat**, em **Biblioteca → Agentes**. Veja [Agentes: ajudantes de IA para os seus chats](../agents/agents-overview.md).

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
- **Sprites**: as imagens dos personagens no palco. Todo personagem com sprites ativados pode aparecer. O personagem precisa ter sprites enviados ao card. Sem eles, o espaço dele fica vazio. Veja [Sprites de personagem](../characters/sprites.md).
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

As ferramentas do chat (busca, ramificações, resumo, contexto ativo, Agent activity, Author's Notes, Gallery) são seções de **Configurações do chat**. Abra pelo botão **Configurações do chat** no canto superior direito (no celular, o ícone de controles deslizantes). Veja [Visão geral do painel Chat Settings](../chats/chat-settings.md) para saber o que cada uma faz, e [Destacar uma seção em uma janela própria](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window).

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

- O Roleplay tem uma camada leve de combate. Instale e adicione o agente Combat e clique em **Encounter** (encontro) acima da caixa do chat. Veja [Encontros de combate (Roleplay)](combat-encounters.md).
- Uma cena é uma ramificação paralela para um flashback ou um local secundário. Veja [Cenas: criando uma ramificação do roleplay](scenes.md).
- Para conduzir o enredo, veja [Narrative Director e Secret Plot](narrative-director.md).
- Para jogar com regras de mesa, com testes de dados e fichas de personagem, veja [Roleplay: jogar com um conjunto de regras](rulesets.md).

## Como escolher os modelos

A conexão do chat escreve a prosa dos personagens. Um modelo mais forte mantém a voz do personagem mais consistente em cenas longas. As conexões dos agentes rodam tarefas pequenas e estruturadas, como ler o estado ou escolher uma expressão, e modelos pequenos podem errar nelas. Muita gente roda o chat em um modelo forte e os agentes em um modelo rápido e barato. Se os valores do HUD ou os sprites estiverem errados com frequência, passe os agentes para um modelo mais forte. Para as configurações de amostragem, veja [Parâmetros de geração](../prompts/generation-parameters.md).

## Comandos

<a id="turn-on-a-command"></a>
<a id="illustrations"></a>
<a id="sound-cues"></a>
<a id="artifacts-on-demand"></a>
<a id="whispers-and-secrets"></a>
<a id="notes-in-a-merged-group"></a>
<a id="your-private-notes"></a>
<a id="video-clips"></a>
<a id="character-interruptions"></a>

Os comandos são ações opcionais que um personagem pode realizar por conta própria, escritas dentro da resposta como um texto curto entre colchetes, por exemplo `[illustrate: ...]`. Os personagens podem mostrar [ilustrações](commands.md#illustrations) e [clipes de vídeo](commands.md#video-clips), reproduzir [efeitos sonoros](commands.md#sound-cues), criar [artefatos do mundo da história](commands.md#artifacts-on-demand), [sussurrar segredos](commands.md#whispers-and-secrets), guardar [notas privadas](commands.md#your-private-notes), rolar dados, iniciar uma luta e [interromper você](commands.md#character-interruptions). [Ative-os](commands.md#turn-on-a-command) em **Chat settings → Agents → Commands** (configurações do chat → agentes → comandos). Veja [Comandos de Roleplay](commands.md) para conhecer cada comando e o que ele precisa.

## Echo Chamber

**Echo Chamber** é um agente opcional que acrescenta uma plateia ao vivo simulada que reage à sua cena. Ele funciona como o chat de uma transmissão ao vivo e publica uma reação nova de tempos em tempos. Ative em **Configurações do chat → Agents**, no cartão **Echo Chamber**.

- No computador, arraste a barra de título dele para movê-lo e uma borda para redimensioná-lo. Fixe-o para mantê-lo aberto. O **X** fecha a janela, que vira um botão que você pode mover.
- No celular, ele começa como uma janela compacta acima das mensagens. Arraste a barra de título para movê-lo, ou uma borda ou um canto para redimensioná-lo. **Fixar** mantém a janela aberta quando você toca em outro lugar, e **Travar** impede que você a mova sem querer.
- Ele segue o **Chat widget style** (estilo dos widgets do chat) escolhido em **Configurações → Aparência → Botões e janelas do chat**. Cada chat lembra a disposição dele.

## Escolhas CYOA

CYOA quer dizer Choose Your Own Adventure (escolha a sua própria aventura). O agente CYOA Choices vem desativado por padrão e funciona só no Roleplay. Quando ativado, ele acrescenta botões de escolha clicáveis depois de uma resposta, e clicar em um deles o envia como a sua próxima mensagem. Clique em **Sortear de novo** para obter um novo conjunto de escolhas, ou em **Com orientação** para digitar o que o novo conjunto deve fazer. Para combinar escolhas ou editar uma antes, ative **Add CYOA choices to the message box instead of sending them** (adicionar as escolhas CYOA à caixa de mensagem em vez de enviá-las) em **Configurações → Conversando → Caixa de mensagem**. A partir daí, clicar em uma escolha acrescenta o texto dela à sua caixa de mensagem.

## Solução de problemas

| Sintoma | Solução |
| --- | --- |
| Um valor do HUD está errado. | Edite o valor na mão e bloqueie-o para que a próxima execução não o altere. Veja [HUD e trackers do Roleplay](hud-and-trackers.md). Se os valores estiverem errados com frequência, use um modelo de agente mais forte. |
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
- [Sprites de personagem (expressões e corpo inteiro)](../characters/sprites.md)
- [Conectar uma Conversation a um Roleplay ou Game](../chats/connected-chats.md)
- [Macros](../prompts/macros.md)
