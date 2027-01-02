# HUD e trackers do Roleplay

O HUD (heads-up display) mostra detalhes atuais da história em um chat de Roleplay: a hora, o clima, quem está presente, os seus atributos, os seus itens e as suas missões. Você pode corrigir qualquer valor na mão, bloquear um valor para que a IA pare de mudá-lo e executar um tracker de novo quando quiser.

Os valores vêm dos agentes de tracker. Um agente é um ajudante que roda junto com as respostas. Um agente de tracker acompanha a história e atualiza uma parte do HUD depois de cada mensagem. Um widget só aparece quando está ativado no chat o agente dele, ou um [agente personalizado](../agents/custom-agents.md) que atualiza o mesmo tracker.

## Ativar o HUD

Os agentes de tracker são baixáveis, então uma instalação nova ainda não tem nenhum.

O jeito mais rápido é **Adicionar um HUD básico**. A opção fica no Painel de trackers vazio e em **Configurações do chat → Agentes**, abaixo de **Ativar agentes**. Ela ativa **World State** e **Character Tracker** para o chat: o local, a hora, o clima e quem está presente. Se eles ainda não estiverem instalados, Marinara pergunta antes de baixá-los. O HUD é preenchido depois da próxima resposta.

Para escolher os agentes por conta própria:

1. Baixe os agentes uma vez: abra **Biblioteca → Agentes**, encontre **World State** (e qualquer um entre **Persona Stats**, **Character Tracker** ou **Quest Tracker** que você queira) e instale-o. Em Configurações do chat, o botão **Explorar agentes** em **Agentes** abre o mesmo lugar.
2. Abra **Configurações do chat** (no canto superior direito).
3. Vá até **Agentes** e ative **Ativar agentes**. Na visualização **Acesso rápido**, o botão liga/desliga **Agentes** faz o mesmo.
4. Adicione os agentes pelas listas abaixo do botão liga/desliga. Para um HUD básico, adicione primeiro **World State**.
5. Envie uma mensagem.

Depois da resposta, o tracker aparece: no **Painel de trackers** ou na janela **Trackers** (veja abaixo). A tabela de widgets mostra qual agente alimenta cada widget.

Para encontrar os botões liga/desliga depois, digite "tracker" em **Buscar uma configuração** no topo de Configurações do chat, ou pressione **Ctrl+K** (**⌘K** no Mac) em qualquer lugar.

Se não funcionou: sem nenhum agente de tracker ativado, o Painel de trackers diz "Nenhum tracker neste chat ainda.". O botão **Configurar trackers** abre **Configurações do chat** em **Agentes**. Confira se **Ativar agentes** está ativado e se pelo menos um agente de tracker foi adicionado.

## Onde o HUD aparece

O botão liga/desliga **Painel de trackers** decide onde os trackers aparecem. Ele fica em três lugares de **Configurações do chat**, e os três são o mesmo botão liga/desliga:

- o botão do dado na barra de título de Configurações do chat (encaixada ou flutuante),
- o botão liga/desliga **Painel de trackers** na visualização **Acesso rápido**, ao lado de **Agentes** e **Traduzir**,
- a linha **Painel de trackers** no topo de **Agentes → Controle dos trackers**.

No celular ou no tablet na vertical, uma faixa fina de cena abaixo da barra superior mostra onde e quando a cena acontece e quem está presente, com o Painel de trackers ativado ou desativado. Toque nela para abrir o painel sobreposto de trackers. Ele cobre o chat como uma caixa de diálogo: arraste a alça para cima para ocupar a tela inteira e toque fora dele, pressione **Esc** ou toque em **X** para fechá-lo.

No computador (e no iPad na horizontal):

- Com o Painel de trackers ativado, ele é um painel lateral ao lado das suas mensagens. Veja [O Painel de trackers](#the-tracker-panel).
- Com o Painel de trackers desativado, os trackers ficam na janela móvel **Trackers**. Veja [A janela Trackers](#the-trackers-window).

No layout clássico no celular, os trackers são os botões móveis **World State** e **Jogador e tracker**. Toque em um deles para abrir o painel e em **X** para fechá-lo. Assim que World State tem detalhes, o botão dele mostra um pequeno banner com o local, o dia, a hora, o clima e a temperatura. Arraste os botões para qualquer lugar. O seu chat lembra onde você os deixou. Eles seguem o **Estilo dos widgets do chat** escolhido em **Configurações → Aparência → Botões e janelas do chat**.

Um valor que nenhum tracker preencheu ainda aparece como **Ainda não definido**. Clique nele para digitar um valor por conta própria.

<a id="the-hud-widgets"></a>

## Os widgets do HUD

| Widget | Precisa deste agente | Mostra |
| --- | --- | --- |
| **World State** | World State | Local, data, hora, clima, temperatura e os seus campos de mundo personalizados |
| **Persona Stats** | Persona Stats | As barras de status da sua persona e uma linha de status, além de reservas de RPG, uma roupa e campos personalizados quando ativados |
| **Personagens presentes** | Character Tracker | Quem está na cena, com humor, aparência e campos personalizados |
| **Inventory** | Persona Stats | Os itens que você carrega, com as quantidades |
| **Inventory Tracker** | Inventory Tracker | Listas separadas para moedas, equipamento em uso e itens carregados |
| **Missões ativas** | Quest Tracker | O seu objetivo atual |
| **Custom Tracker** | Custom Tracker | Os seus próprios campos com nome, como contadores ou moeda |

O widget **Inventário** organiza as entradas em três grupos, **Moedas**, **Equipado** e **Inventário**, e nunca lista o equipamento em uso duas vezes.

Cada entrada aparece como uma pequena etiqueta arredondada. Uma quantidade, como `×4`, só aparece quando é maior que um. Para mudar a quantidade de uma entrada que tem só um, ative o modo de adição ou o modo de bloqueio: os dois mostram o controle de quantidade em todas as entradas. O modo de adição é **Adicionar**, em **Editar trackers**, atrás do ícone de controles deslizantes no cabeçalho do painel de trackers, ou **Editar trackers** (o lápis) no Inventário da janela Trackers. O [modo de bloqueio](#lock-mode) é explicado abaixo.

Um [agente personalizado](../agents/custom-agents.md#what-a-tracker-agent-may-return) pode mostrar um widget sem o agente da tabela. O **Tipo de resultado** dele decide qual. **Estado do jogo** mostra **World State**. **Persona Stats**, **Character Tracker**, **Inventory Tracker** e **Custom Tracker** mostram o widget do agente com o mesmo nome.

Uma seção recolhida na janela Trackers mostra uma pequena prévia: **Inventário** mostra o número de entradas, e **Personalizado** mostra seus campos um por vez.

## Editar o valor de um tracker

Todos os campos são editáveis, então você pode corrigir um valor que a IA errou. A sua edição é salva na hora. A próxima resposta parte do valor que você corrigiu, inclusive quando você regenera ou dá swipe na resposta corrigida.

1. Abra o tracker: toque no botão dele no celular, ou abra a seção dele no Painel de trackers ou na janela Trackers no computador.
2. Clique no valor e digite o novo. No celular, toque duas vezes no valor em **Jogador e tracker**.
3. Para um texto longo, clique em **Expand editor** (expandir o editor, as duas setas acima do campo) e escreva em um editor grande. No celular, ele ocupa a tela inteira. Feche-o para salvar.

**Expand editor** aparece enquanto você edita um texto como **Look**, **Outfit**, **Thinks**, um valor do mundo, um campo personalizado ou uma missão. Quando o campo tem só uma linha, um texto com quebras de linha abre direto no editor grande. Se uma resposta mudar o campo enquanto o editor estiver aberto, ao fechá-lo fica o texto que você digitou, ou o texto da resposta, se você não digitou nada. Quando uma resposta reescreve ou remove o objetivo de missão que você está editando, o editor fecha sem salvar. Um tracker destacado em uma janela própria do navegador não tem **Expand editor**.

- **World State**: **Local**, **Data**, **Hora**, **Clima**, **Temperatura** e os campos de mundo personalizados. Para escolher a data em um calendário, clique no ícone de calendário ao lado dela, escolha um dia e clique em **Definir a data**. Marinara salva a data em inglês com o dia da semana, como "Wednesday, October 14, 2026".
- **Persona Stats**: uma linha **Status** e barras com nome, com valor atual e valor máximo. Adicione ou remova barras. Uma barra com [faixas no card da persona](../characters/colors-and-stats.md#say-what-a-status-bar-means) também mostra o nome da faixa atual. Uma barra com mínimo próprio mostra as duas pontas, e o valor dela fica entre as duas. Com as opções correspondentes de **Persona fields** (campos da persona) ligadas no agente, aparecem abaixo das barras uma linha **Outfit** (roupa), os campos personalizados e os recursos de RPG, como HP e MP. Edite e trave esses valores como os das barras. Os recursos vêm da persona, e os nomes dos campos, das configurações do agente.
- **Personagens presentes**: adicione ou remova personagens. Edite o emoji, o nome, **Humor**, **Aparência**, **Roupa**, **Pensamentos** (pensamentos particulares) e os campos personalizados de cada um. Você pode enviar um avatar para cada um. No painel de trackers e na janela Trackers, o botão de brilhos ativa ou desativa os avatares automáticos.
- **Inventário**: adicione ou remova entradas em **Moedas**, **Equipado** e **Inventário**. Edite nomes e quantidades. Para mover um item para outro grupo, remova-o e adicione-o lá.
- **Missões ativas**: adicione ou remova missões. Cada missão tem objetivos com caixas de seleção.
- **Personalizado**: adicione, remova ou edite os campos de nome e valor.

Para corrigir muitos valores de uma vez, use o [State Editor](#the-state-editor).

<a id="lock-mode"></a>

## Modo de bloqueio

Os agentes de tracker sobrescrevem os valores do HUD depois de cada turno. O modo de bloqueio permite proteger um valor. A próxima execução automática não altera um campo bloqueado. Use o modo de bloqueio quando a IA insiste em mudar um valor para algo errado.

1. Abra o tracker.
2. Clique no botão liga/desliga de bloqueio perto do topo do tracker (dica **Entrar no modo de travamento**). No painel de trackers, ele fica atrás do ícone de controles deslizantes no cabeçalho. Um pequeno botão de cadeado aparece ao lado de cada valor editável.
3. Clique no cadeado ao lado do valor (dica **Lock field**). Os campos bloqueados ficam marcados.

Para desbloquear, clique no mesmo botão de novo (**Unlock field**). Para sair do modo de bloqueio, clique de novo no botão liga/desliga do topo (**Exit lock mode**). O modo de bloqueio vale para o HUD inteiro, então ativá-lo em um tracker mostra os cadeados em todos.

No celular ou no tablet na vertical, o tracker não tem botão liga/desliga de bloqueio. Toque na faixa da cena para abrir o painel sobreposto de trackers, toque em **Editar trackers** (o lápis) e depois em **Travar** na barra de ferramentas (**Ocultar**, **Travar**, **Adicionar**, **Excluir**). Toque no cadeado de um valor para travá-lo e em **Concluir** quando terminar. O Painel de trackers no computador tem o mesmo caminho **Editar trackers** → **Travar**.

Os bloqueios também se aplicam aos [agentes personalizados](../agents/custom-agents.md#what-a-tracker-agent-may-return) que editam trackers.

O tracker pode já listar alguém como personagem secundário. Se depois você adicionar ao chat um card de personagem para essa pessoa, a próxima execução do tracker vincula a entrada dela a esse card e mantém os bloqueios e os campos ocultos da entrada. O card mantém o próprio retrato. Um nome mais curto é vinculado ao card se estiver listado em **Other names**, e o tracker continua exibindo o nome usado na história.

## Executar um tracker de novo

Para atualizar um tracker agora em vez de esperar a próxima mensagem, clique no botão de seta circular dentro dele. Ele executa de novo só aquele tracker no turno mais recente. A dica traz o nome do tracker, por exemplo **Re-run world state tracker only**. Um tracker que só um agente personalizado atualiza não tem esse botão.

Para que um tracker rode só quando você pedir, abra **Configurações do chat → Agents → Controle dos trackers** e ative o tracker em **Individual tracker schedule** (programação individual dos trackers). Um tracker manual não roda depois de cada resposta.

Enquanto pelo menos um tracker for manual, aparece um botão de atualizar: no topo do chat no celular e ao lado do título da janela Trackers no computador. Clique nele para executar os trackers manuais no turno atual.

**Atividade dos agentes** é onde você executa todos os trackers de novo, tenta novamente os agentes que falharam e usa **Limpar os trackers**. Veja [Agent activity](getting-started.md#agent-activity).

> **Aviso:** **Limpar os trackers** apaga todo o estado do mundo registrado no chat e não pode ser desfeito.

## Preencher os trackers com mensagens anteriores

Os trackers leem só as mensagens mais recentes. Depois de ativar um em um chat longo, ou de adicionar uma barra ou um campo personalizado, use **Preencher trackers** para que ele leia as mensagens que perdeu.

Antes de começar: ative os trackers neste chat. O preenchimento envia muitas requisições ao modelo, então confira primeiro o número que a janela mostra.

1. Abra [Agent activity](getting-started.md#agent-activity) e clique em **Preencher trackers**, abaixo de **Executar os trackers de novo**.
2. Em **Trackers**, desmarque a caixa de cada tracker que não deve ser executado.
3. Em **Messages** (mensagens), escolha **Whole chat** (o chat inteiro), ou **Last messages** (últimas mensagens) e um número. O chat inteiro começa na mensagem que você marcou com **Mark as new start** (marcar como novo início), se houver uma. As mensagens ocultas da IA ficam de fora.
4. Defina **Messages per step** (mensagens por etapa). Os trackers leem essa quantidade de mensagens por vez, da mais antiga para a mais recente.
5. Confira a linha de baixo, por exemplo "12 steps, about 12 requests." (12 etapas, cerca de 12 requisições), e clique em **Iniciar preenchimento**.

A janela mostra quais mensagens os trackers estão lendo. Você pode fechá-la e continuar lendo o chat, mas não pode enviar uma mensagem até o preenchimento terminar. Para vê-la de novo, clique em **Mostrar o progresso** em Agent activity. No fim, um aviso aparece e os trackers mostram os novos valores, salvos na resposta mais recente.

- **Keep values that are already filled in** (manter os valores já preenchidos; ativado por padrão): preenche só o que está vazio ou ainda está no valor inicial. Desative para substituir os valores que você tem agora. Os [campos bloqueados](#lock-mode) mantêm o valor nos dois casos.
- **Messages per step**: de 5 a 100, 20 por padrão. Menos mensagens por etapa captam mais detalhes e cabem em modelos com uma janela de contexto pequena (a quantidade de texto que um modelo consegue ler de uma vez). Mais mensagens por etapa fazem menos requisições.

Nada é salvo antes do fim. Se você clicar em **Stop** (parar), fechar o Marinara ou uma etapa falhar duas vezes, os trackers ficam como estavam.

Se não funcionou: o erro informa as mensagens que os trackers não conseguiram ler. Comece de novo com menos **Messages per step**, ou use um modelo com uma janela de contexto maior para os agentes de tracker.

<a id="the-trackers-window"></a>

## A janela Trackers

No computador, os trackers usam a janela **Trackers** quando o Painel de trackers está desligado. Quando ainda restam pelo menos 560 pixels para as mensagens ao lado dela, ela abre acoplada em uma coluna à esquerda das mensagens, sem cobrir nada (também no iPad na horizontal). Veja [Acoplar janelas ao lado do chat](../chats/chat-settings.md#docking-windows-beside-the-chat). Com menos espaço, como em uma tela pequena com a barra lateral e Configurações do chat abertos, ela flutua: à esquerda, se couber ao lado das mensagens; caso contrário, como um pequeno botão **Trackers** no canto superior esquerdo do chat. Clique no botão para abri-la. Depois que você a transforma em janela de novo (**Transformar em janela novamente**, ou arrastando a aba para fora), ela passa a abrir flutuante até você acoplá-la novamente. Um chat com layout salvo mantém a sua disposição.

Mova a janela pela barra de título e redimensione-a pelas bordas. A barra de título tem **⋯** e **Fechar**. **⋯** abre um menu com:

- **Fixar a janela**: mantém a janela aberta quando você clica fora. Ela começa fixada.
- **Travar a janela**: impede que ela seja movida ou redimensionada e prende o botão dela no lugar. O botão continua abrindo a janela.
- **Encaixar à esquerda** e **Encaixar à direita**: veja [Encaixar janelas ao lado do chat](../chats/chat-settings.md#docking-windows-beside-the-chat).

**Fechar** reduz a janela ao botão móvel **Trackers**.

**Reset view** (redefinir a visualização), em Chat Settings, limpa a disposição salva. Marinara então mostra a janela ou o botão, dependendo do espaço disponível.

Cada tracker tem uma seção recolhível. Clique no cabeçalho dela para recolhê-la até uma pequena prévia, e clique de novo para abri-la. Marinara lembra quais você recolheu. O cabeçalho da seção traz o nome do tracker e os botões próprios dele: executar de novo, travar e, para **Personagens presentes** e **Inventory Tracker**, **Editar trackers** (o lápis). Na janela própria de um tracker no computador ou no iPad na horizontal, eles são linhas no menu **⋯**, cada uma com seu nome. **Editar trackers** mostra os botões de adicionar e remover e, no Inventário, os campos **Descrição** e **Local** de cada entrada; clique em **Concluir** para ocultá-los de novo.

Para dar a um tracker uma janela própria, clique no botão de destacar ao lado da seta dele, ou arraste o título dele para fora da janela Trackers. A nova janela começa sem fixação. Fixe a janela para mantê-la aberta. O menu **⋯** contém os botões do tracker (inclusive o [modo de bloqueio](#lock-mode)), **Abrir no Editor de estado**, **Colocar de volta em Trackers**, as opções de encaixe, **Fixar a janela** e **Travar a janela**. O **X** a reduz a um pequeno botão com o ícone do tracker. Já **World State** vira um banner, com o mesmo local, data, hora, clima e temperatura do celular, para que você possa arrastá-lo para qualquer lugar, como o centro do topo do chat. Passe o mouse sobre um ícone do banner para ver seu valor. Para devolvê-lo, clique em **⋯** e depois em **Colocar de volta em Trackers**, ou arraste-o sobre a janela Trackers. A janela própria de um tracker tem a altura dele e cresce ou encolhe com ele, até você redimensionar a janela manualmente. Quanto mais larga a janela do tracker ou a coluna encaixada, maiores o texto e os ícones. Cada chat lembra quais trackers você destacou e onde os colocou. Quando todos os trackers estão fora, a janela Trackers informa isso.

<a id="the-tracker-panel"></a>

## O Painel de trackers

O **Painel de trackers** é um painel lateral maior, com os mesmos dados. Ele também mostra os retratos e os pensamentos dos personagens.

1. Abra **Configurações do chat**.
2. Clique no botão **Painel de trackers** (o dado) na barra de título, ou ative o botão liga/desliga **Painel de trackers** na visualização **Acesso rápido**. O dado fica destacado enquanto o painel está ativado.
3. Clique nele de novo para ocultar o painel. No computador, os trackers passam a aparecer na janela Trackers.

No computador, o painel fica encaixado à esquerda ou à direita do chat e cabe ao lado das suas mensagens, até a largura definida em **Desktop size** (tamanho no computador). O cabeçalho tem **Editar trackers** (o lápis), **Opções de exibição** (os controles deslizantes) e **Fechar o painel de trackers** (**X**). Ao fechar, o painel se recolhe em uma aba **Painel de trackers** na mesma borda; clique na aba para abri-lo de novo. Quando a janela é estreita demais para os dois, por exemplo com a barra lateral aberta, as suas mensagens e a caixa de mensagem ficam um pouco mais estreitas. Em uma janela muito larga (cerca de 2.400 pixels ou mais, como em um monitor ultrawide), o painel é uma coluna de altura total logo ao lado das mensagens em vez de ficar na borda distante da tela, e as mensagens se deslocam para dar espaço, deixando os dois juntos no centro. No iPad na horizontal, não há espaço ao lado das mensagens, então o painel abre sobre a borda do chat com uma largura legível. Ali, a faixa da cena abaixo da barra superior abre e fecha o painel no lugar da aba na borda, como em um tablet na vertical, e **X** também o fecha. Em um chat que mostra a janela Trackers, o primeiro toque na faixa muda esse chat para o painel. No computador, se o painel ficar muito estreito, ele vira uma coluna fina de cartões: o local, a hora e o clima da cena, um retrato de cada personagem com seu humor e a atividade dos agentes. Clique em um cartão para ampliar o painel sobre o chat na posição daquele tracker; clique fora dele ou pressione **Esc** para deixá-lo estreito de novo. **Editar trackers** também o amplia até você clicar em **Concluir**. Durante a edição, uma alça aparece na borda móvel do painel: arraste-a para aumentar ou diminuir a largura, e ela se ajusta a **Compacto**, **Padrão** ou **Expandido** (o mesmo **Tamanho no computador** de Opções de exibição) quando você solta. Com o foco na alça, as setas para a esquerda e para a direita alternam entre os tamanhos. Fora do modo de edição, a borda não tem alça, para evitar mudanças acidentais de tamanho. No celular ou no tablet na vertical, todo chat de Roleplay com trackers os mostra da mesma forma, seja qual for a visualização no computador: uma faixa de cena abaixo da barra superior com o local, a hora, o clima e os rostos de quem está presente. Toque nela para abrir o painel sobreposto de trackers e toque de novo para fechá-lo. A configuração Painel de trackers e a escolha entre painel ou janela do chat só mudam a visualização no computador. Enquanto o painel ou outra tela cobre o chat, os botões móveis do chat ficam ocultos e voltam aos mesmos lugares.

### Opções de exibição

**Opções de exibição** (os controles deslizantes no cabeçalho do painel) tem:

- **Encaixar**: **à esquerda** ou **à direita** do chat.
- **Tamanho**: **Compacto**, **Padrão** ou **Expandido**.
- **Mostrar status como**: **Barras** ou **Medidores**.
- **Abrir em uma janela própria** move o painel para uma janela do navegador que você pode colocar em qualquer lugar. Nessa janela, a mesma linha passa a mostrar **Encaixar de volta no Marinara**.
- **Editar dados brutos dos trackers** abre os trackers do chat no State Editor.
- **Configurações do painel de trackers** abre as configurações do painel em **Configurações**.
- **Como funciona o painel de trackers** mostra uma explicação breve.

### Personalizar os campos dos trackers

Clique em **Editar trackers** (o lápis) no cabeçalho do painel. O cabeçalho vira uma barra de edição com quatro ferramentas e uma linha que explica a ferramenta escolhida. Clique em **Concluir** quando terminar.

- **Adicionar**: a seção World ganha **Add world field** (adicionar campo de mundo), e cada cartão de personagem presente ganha **Add custom field** (adicionar campo personalizado). Os nomes dos campos continuam visíveis no modo normal.
- **Excluir**: remova campos personalizados de mundo ou de personagem. Remover um campo também remove os bloqueios dele.
- **Travar**: os campos personalizados seguem o mesmo comportamento de bloqueio dos campos nativos.
- **Ocultar**: escolha **Humor**, **Aparência**, **Roupa** ou **Pensamentos** em um cartão de personagem. Um campo oculto desaparece do Painel de trackers e do HUD, é limpo e continua bloqueado, para que os agentes não o preencham de novo. Escolha **Ocultar** de novo para mostrá-lo como um campo vazio. Para impedir que o tracker escreva um campo para todos os personagens em todos os chats, desative-o em **Campos do personagem** nas configurações do [Character Tracker](../agents/built-in-agents.md#character-tracker).

Os agentes atualizam os valores dos seus campos personalizados. Um agente também pode excluir um campo de mundo ou um campo do **Custom Tracker** ao citar o nome dele em `removed` na resposta. Para manter um campo, [bloqueie-o](#lock-mode).

<a id="bring-card-changes-into-a-chat"></a>

### Levar as mudanças de um card para um chat

Um chat guarda as próprias barras e os próprios campos personalizados. Quando você adiciona um a um card, ou muda o máximo ou a cor de uma barra, um chat já iniciado fica como estava. **Sync from card** (sincronizar com o card) atualiza o chat e não envia nada a nenhum modelo.

1. Abra **Opções de exibição** (os controles deslizantes) no cabeçalho do painel de trackers ou, no celular, na folha de trackers.
2. Clique em **Sincronizar com o card**. Uma mensagem informa o que foi adicionado ou atualizado.

O [State Editor](#the-state-editor) tem o mesmo botão. Ele só aparece quando o chat tem o agente **Persona Stats** ou **Character Tracker** ativado.

- **Barras da persona**: adiciona as barras que o chat não tem e pega do card o máximo e a cor das outras. Um valor acima do novo máximo desce até ele, e um valor abaixo do novo mínimo sobe até ele. Um valor ou máximo bloqueado fica como está.
- **Campos personalizados da persona**: adiciona os que faltam, do card e das configurações do agente **Persona Stats**.
- **Personagens na cena**: adiciona os campos personalizados que o card deles tem e eles não.

Os valores atuais ficam, assim como as barras e os campos que só o chat tem.

### Criar um retrato novo

O card grande de um personagem pode criar um retrato quando o Character Tracker tem uma conexão de imagens. No card compacto, clique em **Destacar o card do personagem** para abrir o grande. A janela Trackers sempre mostra cards grandes. Todos os botões de imagem ficam no menu **⋯** no canto superior direito do retrato (passe o cursor sobre o retrato para vê-lo; em telas sensíveis ao toque, ele sempre aparece). Escolha **Criar um novo retrato a partir da aparência**, ou **Criar um novo retrato a partir da aparência e da roupa** para usar **Aparência** e **Roupa**; esta opção só aparece quando o personagem tem uma roupa. **Change tracker art** permite escolher uma imagem (veja [Escolher uma imagem por conta própria](#choose-a-picture-yourself)). Nos cards de personagem, isso salva um retrato só para a cena atual e não substitui o avatar do próprio card, e **Restaurar retrato da ficha**, no mesmo menu, volta ao retrato do card. O mesmo menu aumenta ou diminui o zoom do retrato e redefine a visualização; arraste a própria imagem para mover o foco. O retrato antigo fica até o novo estar pronto (o ⋯ gira enquanto isso); se a criação falhar, você mantém o antigo. Personagens exibidos com um sprite de expressão ocultam essas opções até que **Usar sprites de expressão nos retratos dos trackers** seja desativado ou não exista um sprite correspondente.

Ative **Reescrever prompts de retratos com IA** no Character Tracker para o modelo do Illustrator combinar **Aparência**, **Humor** e **Roupa** da parte superior do corpo num prompt de retrato, com campo editável para ajustar instruções.

<a id="choose-a-picture-yourself"></a>

### Escolher uma imagem por conta própria

Use esta opção quando você já tiver uma imagem do personagem, como uma na entrada dele no lorebook.

1. Clique na imagem redonda do personagem em um card compacto, ou abra o **⋯** no retrato de um card grande e escolha **Change tracker art**.
2. Escolha de onde vem a imagem:
   - **Lorebook** mostra as imagens das entradas nos lorebooks usados por este chat. Entradas com o nome do personagem aparecem primeiro.
   - **Galeria** mostra as imagens do próprio chat e as galerias e sprites dos personagens e da persona dele.
   - **Upload from this device** abre seus arquivos.
3. Clique em uma imagem. Ela substitui a imagem do personagem no tracker.

O Marinara salva uma cópia, então você pode excluir o original depois. Nos cards de personagem, a imagem vale só para a cena atual, e **Revert to card portrait** restaura o retrato do próprio card.

Enquanto um personagem é exibido com um sprite de expressão, o card grande não tem **Change tracker art** e não mostra a imagem escolhida. Desative **Usar sprites de expressão nos retratos dos trackers** para vê-la ali.

### Configurações do Painel de trackers

Abra **Configurações → Roleplay** e encontre a seção **Painel de trackers**.

| Configuração | O que faz |
| --- | --- |
| **Painel de trackers** | Liga ou desliga o painel, como o botão do dado. Vem ativado por padrão. Quando ativado, o rótulo diz "Shown in the Roleplay HUD". |
| **Encaixar o Painel de trackers na borda** | Encosta o painel na borda da tela e mantém os controles do chat próximos fora do caminho dele. |
| **Usar sprites de expressão nos retratos dos trackers** | Usa o sprite de expressão atual do personagem em vez do avatar simples, quando existe um. Veja [Sprites de personagem](../characters/sprites.md). |
| **Panel background** | Uma cor ou um gradiente para o painel. |
| **Desktop size** | A largura do painel: **Compact**, **Standard** ou **Expanded**. |
| **Thought display mode** | **Docked** abre os pensamentos dentro do cartão do personagem. **Floating** os abre como um balão ao lado do retrato. |
| **Sempre mostrar os pensamentos acoplados** | Com **Acoplado**, mantém visível o pensamento de cada personagem em destaque, em vez de deixá-lo atrás de um botão. |
| **Stat display mode** | Mostra os atributos como barras ou como medidores circulares. |
| **Temperature unit** | **°C** (padrão) ou **°F**. Isso muda só a exibição, não o valor salvo. |

<a id="the-state-editor"></a>

## O State Editor

O **Editor de estado** mostra todos os valores dos trackers do turno atual em uma só janela, para você achar um valor e corrigi-lo sem abrir cada tracker. Ele também funciona no celular.

Abra o editor por qualquer um destes caminhos:

- **Opções de exibição** (os controles deslizantes) no cabeçalho do Painel de trackers e depois **Editar dados brutos dos trackers**.
- O botão **{ }** na barra de título da janela **Trackers**, ou de um tracker que você destacou.
- No celular, **Opções de exibição** no painel sobreposto de trackers ou, no layout clássico, o botão **{ }** nos painéis **World State** e **Jogador e tracker**.
- O link **Abrir no Editor de estado** em **Dados dos trackers**, no **Agent Suite**.

Ele abre na seção do tracker de onde você veio. World State abre em **Scene**, por exemplo.

- **Linha do turno**: a linha abaixo da caixa de busca. Ela indica a mensagem e o swipe que você está editando, por exemplo "Editing message #12 · swipe 2 of 3". **Latest** (mais recente) marca o turno mais novo. Cada swipe tem o próprio estado, então dê swipe primeiro para editar outro.
- **Seções**: **Cena**, **Personagens presentes**, **Status da persona**, **Inventory Tracker**, **Campos do tracker personalizado** e **Missões ativas**. No celular, elas são chips acima do editor. Um ponto marca a seção alterada. **Status da persona** também mostra os campos que estão desligados nas configurações do agente.
- **Sync from card**: traz para este turno as novas barras e os novos campos personalizados dos cards. Veja [Levar as mudanças de um card para um chat](#bring-card-changes-into-a-chat).
- **Busca**: digite uma chave ou um valor, como `mood`. Clique em um resultado para ir até ele.
- **Fields** (campos): cada seção abre como **Fields**, com caixas para texto, números e valores de liga/desliga.
- **No value** (sem valor): um campo vazio mostra uma escolha entre **Text**, **Number** ou **On/off**.
- **Add item** (adicionar item): adiciona uma entrada, copiando a de cima.
- **Add** (adicionar): adiciona um campo com nome a uma seção, a um cartão vazio ou aos campos personalizados de um personagem.
- **×**: remove uma entrada ou limpa um valor.
- **JSON**: edite os dados brutos. **Format** (formatar) organiza o JSON. Uma seção com JSON quebrado não pode ser salva até você corrigi-lo.
- **Revert** (reverter): desfaz as suas alterações em uma seção.

Você não pode adicionar novos cartões de personagem ou de missão aqui, porque é a história que os cria. Você pode editar as listas dentro deles, como os atributos de um personagem.

Para salvar:

1. Clique em **Review changes** (revisar alterações) para ver cada mudança, linha por linha.
2. Clique em **Save changes** (salvar alterações). Isso grava todas as seções de uma vez no turno que você estava editando.

Até você salvar, as suas mudanças ficam na janela. Se você fechar a janela, Marinara pede confirmação antes de descartá-las.

Se não funcionou: se a história avançou enquanto você editava, o editor não sobrescreve os novos valores. Depois de uma resposta ou um swipe novo, ou de uma atualização de tracker em uma seção que você alterou, o salvamento é recusado, e aparece um botão **Reload** (recarregar). **Reload** mostra o estado mais recente e descarta os seus rascunhos.

## Guias relacionados

- [Referência dos agentes para download](../agents/built-in-agents.md)
- [Agentes: ajudantes de IA para os seus chats](../agents/agents-overview.md)
- [Cores do personagem e Status de Roleplay](../characters/colors-and-stats.md): a aba **Stats** define as barras e os atributos com que uma persona ou um personagem começa.
- [Roleplay Mode: primeiros passos](getting-started.md)
- [Game Mode: widgets do HUD](../game/hud-widgets.md)
