# Sprites de personagem (expressões e corpo inteiro)

O sprite é uma imagem do seu personagem para um humor, como feliz ou triste. Marinara mostra o sprite sobre a cena do chat. Faça upload dos seus próprios sprites, gere sprites com IA, limpe o plano de fundo deles e controle como eles aparecem.

Antes de começar: dê a cada arquivo o nome do humor, como `happy.png`, para que Marinara consiga escolhê-lo. Em um chat de Roleplay, os sprites também precisam do agente **Expression Engine** (um ajudante que escolhe o sprite) ativado. Veja [Como os sprites aparecem no chat](#how-sprites-show-up-in-your-chat).

Existem dois tipos de sprite:

- **Facial Expressions** (expressões faciais) são retratos para humores como feliz, triste ou bravo.
- **Full-body** (corpo inteiro) são imagens do corpo todo para poses como parado, andando ou em posição de combate.

Os sprites aparecem na tela no Roleplay Mode e no Game Mode, não nos chats de Conversation. Você pode fazer upload deles em qualquer modo, porque os sprites de um personagem estão disponíveis em todos os chats. Uma persona tem a mesma seção **Sprites**.

## Encontre os sprites

1. Abra um personagem (ou uma persona) no editor dele.
2. Clique na aba **Imagens** e depois em **Sprites**, no topo dela.
3. No topo, escolha uma categoria: **Facial Expressions**, **Full-body** ou **Clips**.

As seções abaixo explicam **Facial Expressions** e **Full-body**. **Clips** faz parte do recurso de chamadas. Veja [Chamadas de áudio e vídeo no Conversation](../conversation/calls.md).

<a id="upload-your-own-sprites"></a>

## Faça upload dos seus próprios sprites

Você pode fazer upload de imagens PNG, JPEG, GIF, WebP, AVIF e SVG. Arquivos PNG com transparência ficam melhores, porque a área vazia em volta do personagem continua transparente. Uma imagem de substituição inválida é recusada, e o sprite salvo continua.

### Faça upload de um ou mais sprites

1. Abra **Imagens → Sprites** e escolha **Expressões faciais** ou **Corpo inteiro**.
2. Clique em **Add sprites** (adicionar sprites).
3. Clique em **Upload images** (fazer upload de imagens), entre na sua pasta e selecione as imagens dela. Você pode selecionar várias juntas.
4. Na janela **Import images** (importar imagens), clique em **Import** (importar). **Cancel** (cancelar) não adiciona nada.

Cada nome de arquivo vira o nome do sprite (o rótulo dele). O nome do personagem no início é removido, então `wren-happy.png` ou `Wren_happy.png` na Wren vira `happy`, como os pacotes de sprites costumam ser nomeados. **Importar imagens** lista cada arquivo com o nome que vai receber, para você poder cancelar antes de importar um nome errado. Abra um sprite para renomeá-lo depois. Os novos sprites aparecem na grade, fora de qualquer pasta. As subpastas não são examinadas. Use **Nova pasta** para organizar os sprites importados.

No editor de persona, use o campo de nome e o botão **Upload** de **Adicionar sprite** para um único sprite.

### Faça upload de uma pasta inteira

O upload de uma pasta inteira está disponível no editor de persona. Para personagens, use **Upload images**, como acima, e selecione as imagens dentro da sua pasta.

1. Abra a aba **Imagens** da persona e clique em **Sprites**.
2. Na caixa **Adicionar sprite**, clique em **Enviar pasta**.
3. Escolha a pasta que contém as imagens.

Cada nome de arquivo, sem a extensão e sem o nome da persona no início, vira o nome do sprite. Uma linha de progresso mostra "Enviando X/Y sprites". As subpastas viram pastas opcionais de sprites. Um `catalog.json` de uma exportação também restaura pastas e rótulos editados. Uma entrada de pasta inválida é informada, mas as imagens utilizáveis continuam sendo importadas.

Se não funcionou: uma importação com falha ou parcial informa a falha, em vez de mostrar sucesso com zero imagens. Confira os tipos de arquivo acima.

<a id="name-variants"></a>

### Variantes de nome

| Nome do arquivo | O que significa |
| --- | --- |
| `happy_01.png`, `happy_blush.png` | Duas imagens felizes. Comece os dois nomes com `happy_`. |
| `happy_pajamas.png` | Feliz, de pijama. Coloque o humor primeiro e depois a roupa. |
| `angry_formalwear_soaked_01.png` | Bravo, com roupa formal, encharcado. Um número no final só marca outra versão da mesma imagem. |

O Expression Engine vê tanto a expressão (`happy`) quanto o nome completo (`happy_pajamas`). Se nenhum sprite corresponder a todas as palavras, a última palavra é descartada primeiro. Assim, se não houver `happy_pajamas_wounded`, é usado `happy_pajamas` e, depois, qualquer sprite happy.

<a id="how-sprites-show-up-in-your-chat"></a>

## Como os sprites aparecem no chat

Você escolhe quando e como os sprites aparecem nas configurações do chat. A página **Sprites** do editor de personagem tem um atalho: quando um personagem tem sprites, a caixa **Mostrar nos chats** lista os chats de Roleplay recentes dele. Um chat que já mostra os sprites indica **Exibindo**. **Mostrar neste chat** abre esse chat com a configuração **Adicionar Expression Engine**, na qual todos os personagens do chat que têm sprites já estão marcados como donos de sprites. Nada muda até você pressionar Adicionar ali. Se o Expression Engine ainda não estiver instalado, a caixa oferece **Obter Expression Engine**.

### Roleplay Mode

O agente Expression Engine controla os sprites no Roleplay. Um agente é um ajudante que funciona junto com as respostas. Veja [Agentes: ajudantes de IA para os seus chats](../agents/agents-overview.md). Ele lê o humor de cada mensagem e escolhe um sprite de expressão correspondente. Adicione-o ao chat e instale-o em **Biblioteca → Agentes** se ainda não o tiver. Veja [Referência de agentes para download](../agents/built-in-agents.md#expression-engine).

Para os sprites aparecerem, tudo isto precisa ser verdade:

- O agente Expression Engine está ativado para o chat.
- Pelo menos um personagem, ou a persona, está escolhido como dono dos sprites.
- Pelo menos uma origem de sprite está ativada.

Na primeira vez que você adiciona o Expression Engine a um chat no estilo de exibição Classic, o cartão pergunta **Mostrar os sprites em um palco?** Clique em **Usar o palco** para mudar o chat para Visual Novel, em que os sprites ficam acima de uma caixa de texto que mostra a resposta um parágrafo por vez. **Manter atrás das mensagens** não muda nada. Você pode trocar depois com o estilo de exibição no mesmo cartão.

Buscar uma configuração de sprites, como Avatares de expressão, nas Configurações do chat em um chat sem o Engine informa essa ausência e oferece **Adicionar Expression Engine** (ou **Baixar Expression Engine** quando ele não está instalado).

Abra **Configurações do chat → Agentes** e localize o cartão **Expression Engine**:

- **Origem do sprite** é **Expressions**, **Full-body** ou as duas. As duas vêm ativadas por padrão, e pelo menos uma precisa continuar ativada.
- **Avatares de expressão** substitui o pequeno avatar da mensagem pelo sprite de expressão correspondente. Vem desativado por padrão e só funciona no Roleplay.
- **Only show active sprites** (mostrar só os sprites ativos) mostra só os personagens do último resultado concluído e mantém os sprites atuais visíveis enquanto o próximo resultado é gerado.

### Game Mode

No Game Mode, um sprite de corpo inteiro aparece automaticamente para quem estiver falando ou lutando. Você não precisa do Expression Engine, só de sprites de corpo inteiro para aquele personagem. Veja [Game Mode: primeiros passos](../game/getting-started.md).

### Onde os sprites ficam

Em um chat de Roleplay (fora do Visual Novel), os sprites ficam em uma coluna própria no lado deles do chat, entre a barra superior e a caixa em que você digita. As mensagens deixam essa coluna livre, então um sprite nunca aparece sobre ou atrás do texto das mensagens. No computador, a coluna é larga; no tablet ou celular, ela é mais estreita e os sprites são menores. Quando os personagens estão configurados em lados diferentes, cada lado ganha uma coluna. No Visual Novel, os sprites ficam na cena inteira, como antes.
Um NPC com exatamente o mesmo nome de um dos seus cards de personagem também mostra os sprites desse card, sem entrar na sua equipe. Isso só funciona quando um único card tem esse nome. Um NPC na sua equipe como personagem próprio do jogo não mostra nenhum. Veja [Recrutar e remover membros da equipe](../game/party-and-npcs.md#recruit-and-remove-party-members).

### Mova e redimensione os sprites

Assim que um dono de sprites está ativado, o cartão **Expression Engine** mostra **Disposição dos sprites**.

1. Clique em **Organizar** e arraste cada sprite para onde quiser. Fora do Visual Novel, o sprite se move dentro da coluna dele.
2. Clique em **Done**.

**Redefinir** limpa as suas posições e volta à disposição automática. **Lado padrão** é **Esquerda** ou **Direita** e começa em Esquerda. Mudar essa opção inverte a disposição atual. **Aplicar a** permite definir a disposição para todos os personagens ou para um só.

Quatro controles deslizantes definem o tamanho e o nível de transparência. **Tamanho da expressão** e **Tamanho do corpo inteiro** vão de 5% a 200%. **Opacidade da expressão** e **Opacidade do corpo inteiro** vão de 0% a 100%. Os tamanhos e as opacidades começam em 100%.

<a id="generate-sprites-with-ai"></a>

## Gere sprites com IA

Antes de começar: adicione uma conexão de geração de imagens. Para sprites animados, você também precisa de uma conexão de vídeo. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Abra **Add sprites** e clique em **Gerar sprite**. No editor de persona, o botão fica em **Adicionar sprite**. A janela **Generate Sprites** abre.
2. Escolha uma origem no topo: **Expressions (Portrait)** ou **Full-body**.
3. Escolha uma **Image Generation Connection** (conexão de geração de imagens).
4. Se quiser, adicione **Imagens de referência** ou marque uma caixa para usar o avatar atual ou a [ficha de personagem](#character-sheet) como referência. Até quatro imagens são enviadas, e cada caixa marcada conta como uma. Quando o personagem já tem sprites, **Use a saved sprite as a reference image** (usar um sprite salvo como imagem de referência) fica ativado: o rosto em repouso (neutro, quando houver) é enviado com a requisição, para que os novos sprites se pareçam com os que você já tem.
5. Confira a **Descrição da aparência**. Ela começa com a mesma aparência usada pelo gerador de avatares: a aparência para imagens quando está ativada; caso contrário, a aparência ou a descrição do card. Ela é obrigatória, a menos que **Use the character sheet as a reference** (usar a ficha de personagem como referência) esteja marcada.
6. Se quiser, ative **Transparent sprite background** (fundo transparente do sprite). Marinara deixa o plano de fundo transparente. Um modelo que desenha imagens transparentes recebe esse pedido, e as bordas são mantidas exatamente como foram desenhadas. Qualquer outro modelo desenha um fundo liso verde, magenta ou ciano, diferente das cores da **Descrição da aparência**, e Marinara o remove. A linha abaixo da caixa informa qual caso se aplica. A conexão define quais modelos desenham imagens transparentes: veja [Fundos transparentes](../media/image-providers.md#transparent-backgrounds).
7. Defina **Número de expressões** (ou **Número de poses**, para corpo inteiro) e escolha quais expressões ou poses criar.
8. Opcional, para expressões: marque **Flag faces that don't match their expression** (sinalizar rostos que não correspondem à expressão). Um [modelo de decisão que lê imagens](../connections/decision-models.md#features-that-look-at-pictures) analisa cada rosto depois de desenhado e marca com **Check** (verificar) os que talvez não mostrem a expressão esperada, para você desmarcar ou redesenhar. Cada rosto leva um instante. Sem um modelo assim, a caixa fica desativada.
9. Clique em **Generate**.

Quando as imagens chegarem, ative ou desative cada uma, renomeie e corte. Depois, salve as imagens selecionadas nos sprites do personagem. Se exatamente um sprite salvo naquela categoria tiver o rótulo gerado, salvar substitui a imagem dele e mantém a pasta e o identificador. Um sprite que você renomeou para outro rótulo não é substituído. Com rótulos duplicados em pastas diferentes, substitua à mão o sprite que você quer.

Na origem **Full-body**, se o personagem já tiver expressões em retrato, marque **Match existing expression sprites** para criar poses de corpo inteiro correspondentes a cada nome de expressão.

A geração pode levar alguns minutos, mais em serviços lentos. Espere em vez de começar de novo. Em alguns dispositivos, como certas instalações Android, a geração de sprites com IA e a limpeza do plano de fundo não estão disponíveis. O botão fica desativado e Marinara mostra o motivo.

### Retratos animados

Na origem **Expressions (Portrait)**, **Generate animated portraits** cria clipes curtos em movimento e transforma cada um em um sprite GIF em loop. O GIF é um arquivo de imagem que reproduz uma animação curta. Essa opção usa uma conexão de vídeo, não uma conexão de imagem. Veja [Expressões animadas](../media/animated-expressions.md).

## Limpe o plano de fundo dos sprites

O sprite fica melhor quando só o personagem aparece. Os sprites gerados usam transparência nativa quando o modelo tem suporte a ela. Caso contrário, Marinara remove uma cor de fundo uniforme e adaptativa, com borda suave, e limpa essa cor do cabelo, do tecido e de outros pixels parcialmente transparentes. Sprites antigos com fundo branco continuam funcionando.

Uma imagem que já tem fundo transparente nunca passa pela limpeza de novo: remover o fundo de novo só borraria bordas que já estão limpas. Quando um modelo que desenha imagens transparentes ainda assim retorna uma com fundo sólido, Marinara a mantém como foi desenhada e informa isso na etapa de revisão. Clique em **Aplicar a limpeza** para remover esse fundo, ou mantenha as imagens como estão.

### Limpe um sprite à mão

Abra a prévia do sprite de personagem e use a ação de limpeza com a varinha, ou clique na imagem de um sprite de persona. O editor de limpeza permite apagar o plano de fundo, pintar áreas de volta e conferir o resultado sobre fundos escuro, claro e xadrez. Você pode desfazer, voltar ao original e aplicar quando terminar.

### Limpe vários sprites de uma vez

1. No editor de personagem, clique em **Select** (selecionar) e escolha os sprites. No editor de persona, o botão de limpeza vale para os sprites selecionados ou, se nenhum estiver selecionado, para a categoria visível.
2. Clique em **Limpar os fundos**.
3. Ajuste o controle deslizante **Cleanup strength** (intensidade da limpeza), de **Soft** a **Aggressive**, de 0 a 100. Ele começa em 35. Um valor maior remove mais plano de fundo, mas pode cortar parte do personagem.
4. Confirme.

Marinara guarda uma cópia de proteção. Uma linha mostra "Last cleanup has a restore point" com **Desfazer a limpeza**. Clique nele para devolver cada sprite afetado ao estado anterior.

A limpeza funciona em PNG, JPG, JPEG, WEBP e AVIF. Não funciona em GIF nem em SVG.

A limpeza automática analisa a imagem primeiro. A limpeza integrada e rápida cuida de cores uniformes e dos fundos brancos antigos. Se a borda não for uniforme, Marinara pode recorrer ao removedor de fundo por IA opcional, quando ele está instalado. Para uma cena cheia de elementos, ou para um personagem com cores iguais às do plano de fundo, o editor manual é a escolha mais segura.

## Gerencie os sprites

Abra um sprite de personagem para ver a prévia e as ações dele. Sprites de persona mantêm as ações no próprio bloco.

- **Frame** (enquadrar) corta a imagem para deixar o personagem onde você quiser.
- **Download** salva o arquivo do sprite.
- **Replace** (substituir) faz upload de uma nova imagem com o mesmo nome.
- **Rename** (renomear; na prévia do personagem) muda o rótulo, com até 160 caracteres, e mantém o identificador do arquivo e a URL, então as referências à imagem que já existem continuam funcionando.
- **Folder** (pasta; na prévia do personagem) ou **Move sprite** (mover sprite; no bloco da persona) escolhe uma pasta, ou **No folder** (sem pasta), sem arrastar.
- **Delete** (excluir) remove esse sprite depois que você confirma. No editor de persona, **Excluir tudo** com o nome da categoria remove a categoria inteira, mesmo com uma busca ativa.

<a id="folders-and-selection"></a>

### Pastas e seleção

Clique em **New folder** para criar uma pasta recolhida chamada **unnamed**. Dê dois cliques ou dois toques no nome para renomeá-la e use a seta para expandi-la. Expressões e sprites de corpo inteiro têm pastas separadas. As pastas ficam acima dos sprites soltos e podem ser arrastadas para mudar a ordem.

Arraste sprites para uma pasta, ou arraste um sprite que está numa pasta para a área solta para tirá-lo da pasta. No celular, mantenha um bloco pressionado para começar a arrastar. Deslizar o dedo normalmente continua rolando a tela. As pastas servem apenas para organizar. Elas não escolhem quais sprites ficam ativos nem ocultam imagens dos chats ou agentes. Se você excluir uma pasta, os sprites dela são mantidos fora de qualquer pasta.

Clique em **Select** para mostrar as caixas de seleção e **Select all sprites** (selecionar todos os sprites). Depois, arraste juntos os sprites selecionados ou use a limpeza e a exclusão. **Cancel** sai do modo de seleção. A busca filtra os sprites visíveis. Uma busca sem resultados não significa que a biblioteca está vazia.

### Character Sheet

A **Ficha de personagem** fica no topo da aba **Imagens**, acima dos sprites. É uma imagem que mostra aos modelos de imagem como o personagem é, muitas vezes de vários lados. Clique em **Manage** para criar, enviar ou escolher uma.

**Usar como referência para ilustrações**, um botão que aparece depois que você clica em **Gerenciar**, envia a ficha no lugar do avatar nas imagens do [Illustrator](../media/illustrator-agent.md), nas [selfies](../conversation/selfies.md) e nos clipes. O Illustrator e as selfies a enviam mesmo com **Enviar referências de avatar** desativado. Os clipes seguem essa configuração. O serviço de imagens precisa aceitar imagens de referência, e alguns cobram por cada uma: a NovelAI cobra Anlas.

Ao gerar um avatar, uma imagem de roupa, figurinhas, emojis ou sprites, você pode desenhá-los a partir da ficha: clique nela em **Imagens de referência** ou marque **Usar a ficha de personagem como referência** no gerador de sprites. Aí você pode deixar a descrição vazia. Com **Usar como referência para ilustrações** ativado, a ficha já vem escolhida desde o início, no lugar do avatar. Os dois podem ser usados juntos.

Se a conexão não aceitar imagens de referência, escolha outra conexão ou escreva uma descrição.


## Exporte os sprites

1. Abra **Imagens → Sprites**.
2. Clique em **Export** acima da grade do personagem, ou na caixa **Adicionar sprite** da persona.
3. Escolha **Expressions only** ou **Full-body only** para exportar a categoria atual, ou **All sprites** para exportar tudo.

Você recebe um zip com os arquivos dos sprites e um `catalog.json` com os rótulos e as pastas. As exportações nativas de personagens e personas e os backups de perfil também mantêm esses dados.

## Guias relacionados

- [Criando e editando personagens](creating-and-editing-characters.md)
- [Personas](personas.md)
- [Roleplay Mode: primeiros passos](../roleplay/getting-started.md)
- [Game Mode: primeiros passos](../game/getting-started.md)
- [Chamadas de áudio e vídeo no Conversation](../conversation/calls.md)
- [Expressões animadas](../media/animated-expressions.md)
- [Referência dos agentes para download](../agents/built-in-agents.md)

## Referência para desenvolvedores: API de sprites e links

`GET /api/sprites/:ownerId` retorna todos os sprites, em pastas ou soltos. `GET /api/sprites/:ownerId/catalog` acrescenta as pastas e quais sprites estão em cada uma, para ferramentas que importam uma pasta por vez. Cada sprite tem um identificador estável `expression`, um `label` editável, um `folderId` e uma URL. Use os IDs de pasta para saber em qual pasta está cada sprite. O array `folders` é a ordem salva, que o editor mostra invertida para que as pastas novas apareçam primeiro. A ordem das pastas não define a prioridade nem a disponibilidade para os agentes.

O navegador de recursos do chat mostra os rótulos editados, mas insere links concretos `card://sprites/<ownerId>/<filename>`, que continuam funcionando depois de uma renomeação. Links do escopo do chat, como `card://sprites/facial/joy.png`, também podem resolver o rótulo editado. Um nome de arquivo correspondente que já existe tem prioridade.

Metadados opcionais ausentes ou ilegíveis não escondem imagens utilizáveis. As edições recusam metadados danificados em vez de substituí-los. Listagens somente leitura pulam bibliotecas inacessíveis, e os caminhos de exportação e gravação recusam diretórios de dono vinculados.
