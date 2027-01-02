# Criando e editando personagens

O card de personagem é o arquivo que define um personagem de IA: quem ele é, como fala, qual é a aparência dele e como começa um chat com ele. Você escreve o card no editor de personagem. A IA lê os campos do card a cada resposta, então um texto claro e específico deixa o personagem mais coerente.

<a id="create-a-character"></a>

## Crie um personagem

1. Abra **Biblioteca** e depois **Personagens**.
2. Clique em **Novo personagem** no topo. Um personagem novo, ainda não salvo, abre como uma página, com **New · not saved yet** (novo · ainda não salvo) abaixo do nome. (O bloco **Novo personagem** na grade também oferece um modelo.)
3. Digite um **Nome**. O nome é obrigatório.
4. Clique em **Escolher avatar** para adicionar uma imagem. Essa etapa é opcional.
5. Escreva uma **Descrição** (quem o personagem é) e uma **Primeira mensagem** (como um chat de Roleplay começa). Ambas são opcionais aqui.
6. Clique em **Salvar** no topo. Nada é salvo antes disso.

O personagem é salvo, e o editor de personagem completo abre no lugar dele para todo o resto: saudações, lorebook, imagens e mais. Clique em **Salvar** de novo depois de mudar qualquer coisa ali.

Se você sair do personagem novo antes de clicar em **Salvar**, o aplicativo pergunta se deseja salvá-lo. No layout clássico, **Novo personagem** abre a janela **Criar personagem**.

Se você já tem um arquivo de card, clique em **Importar / Exportar** em vez disso. Veja [Importar e exportar cards de personagem](import-export.md). Para encontrar personagens feitos por outras pessoas, clique em **Navegar on-line**. Veja [Card Browser](bot-browser.md).

<a id="start-a-chat-with-your-character"></a>

### Comece um chat com o seu personagem

Clique em **Chat** no topo do editor. Quando ainda não há chats, ele pergunta qual modo de chat iniciar: **Conversation**, **Roleplay** ou **Game**. Quando o personagem já tem chats, **Chat** lista os mais recentes, com um novo chat abaixo deles.

Se o topo mostrar **Alterações não salvas**, **Chat** salva o card primeiro, para que o chat use suas edições. Se o salvamento falhar, você continua no card com o erro, e nenhum chat abre.

Você também pode escolher o personagem quando começar um chat. Veja [Roleplay Mode: primeiros passos](../roleplay/getting-started.md) ou [Conversation Mode: primeiros passos](../conversation/getting-started.md).

## O editor de personagem de relance

O editor de personagem abre como uma página em sua própria aba. O caminho no topo mostra **Biblioteca › Personagens ›** e o nome do personagem; clique em **Personagens** para voltar à biblioteca.

O topo da página contém os controles que você mais usa:

- **Chat**. Veja [Comece um chat com o seu personagem](#start-a-chat-with-your-character).
- **Salvar**. Mostra **Salvo** quando não há nada para salvar, e **Alterações não salvas** com um botão **Salvar** depois que você muda alguma coisa. Enquanto trabalha, mostra **Enviando…** (um avatar está sendo enviado), **Gerando embeddings…** (um lorebook está sendo adicionado ao card) ou **Salvando…**. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> no Mac) também salva. **Salvar** mantém o número de versão do card.
- **Salvar versão**. A seta ao lado de **Salvar** abre um menu curto com **Salvar** e **Salvar versão**. **Salvar versão** mostra o próximo número, como `Save version (v1.0 → v1.1)`. Salva suas edições e aumenta o número de versão um passo, mesmo quando nada mais mudou. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> no Mac) faz o mesmo. A seta aparece enquanto o botão liga/desliga **Histórico de versões** está ativado.
- O menu **⋯** (**Mais ações**), que contém:
  - **Adicionar aos favoritos** (ou **Remover dos favoritos**). Funciona como a estrela de um card da Biblioteca: a mudança é salva na hora, não conta como alteração não salva e não muda a versão do card.
  - **Perguntar à Professor Mari**, que pergunta à Professor Mari sobre este card.
  - **Exportar**. Veja [Importar e exportar cards de personagem](import-export.md).
  - **Atualizar a partir de arquivo de card…**. Veja [Atualizar um personagem que você já tem](import-export.md#update-a-character-you-already-have).
  - **Move to Personas** (mover para Personas), que move este card para as suas personas. Veja [Mover um card entre Characters e Personas](personas.md#move-a-card-between-characters-and-personas).
  - **Importar o personagem como persona**, que copia este card para uma nova persona. Veja [Personas](personas.md).
  - **Duplicar**, que cria uma cópia com os sprites do personagem e a abre.
  - **Excluir o personagem**.

À esquerda ficam o avatar (**Adicionar imagem** e **Enviar**), um campo de título ou comentário para uma etiqueta curta, como `Modern AU version`, uma linha com o criador e a versão, tags e **Perguntar à Professor Mari**. Ao lado fica uma sugestão para o campo em que você está trabalhando, que muda conforme o campo: por exemplo, **Me ajude a preencher isto** quando está vazio ou **Enxugar isto** quando está longo.

Abaixo deles, **Neste card** lista as partes que o card usa: sempre **Card** (com **Descrição** e **Diálogo e saudações**), **Lorebook do personagem** e **Detalhes**, além de qualquer outra parte que tenha conteúdo, como **Imagens**. Clique em uma para ir até ela. As partes que o card deixa vazias têm um **+**, nesta ordem: **Configuração do jogador**, **Imagens**, **Cores**, **Voz**, **Perfil de conversa**, **Status de Roleplay**, **Game Mode** e **Avançado**. Clique em uma para adicioná-la à página.

Enquanto você digita uma tag em **+ tag**, as tags correspondentes que sua biblioteca já usa aparecem abaixo: clique em uma (ou pressione <kbd>↓</kbd> e <kbd>Enter</kbd>) para adicioná-la com a mesma grafia. Uma tag digitada com maiúsculas e minúsculas diferentes de uma existente assume a grafia existente.

No tablet ou em uma janela estreita, a imagem fica pequena, ao lado do comentário, da linha do criador e das tags, com **Recortar**, **Gerar** e **Substituir** abaixo dela. No celular, **Recortar**, **Gerar** e **Substituir** são pequenos botões de ícone abaixo da imagem (aponte para um deles ou mantenha-o pressionado para ver o nome); eles também ficam no menu **⋯** no canto superior direito como **Recortar imagem**, **Gerar imagem** e **Substituir imagem**. As partes do card ficam em uma fileira de botões que você pode rolar para os lados, e as partes com **+** em outra, para que o primeiro campo fique perto do topo da tela.

<a id="the-inspector-on-a-very-wide-window"></a>

### O inspetor em uma janela muito larga

Em uma janela muito larga (cerca de 2.560 pixels ou mais, com a barra lateral direita aberta), os campos do card mantêm uma largura confortável para leitura, e um **Inspetor** aparece ao lado deles. Ele tem quatro abas:

- **Pré-visualização** mostra como fica o conteúdo do card: a primeira mensagem como uma mensagem de chat, com `{{char}}` e `{{user}}` preenchidos para sua persona ativa (as setas percorrem as saudações alternativas), e depois **Descrição**, **Personalidade**, **Cenário** e **Aparência**. **Chats com este personagem** lista seus chats mais recentes com ele; **Abrir ao lado** abre um deles em [exibição dividida](../home/tabs-and-drafts.md#split-view-two-pages-at-once) ao lado do editor.
- **Tokens** lista cada campo de prompt com sua estimativa de tokens, a mesma exibida abaixo de cada campo, e um total. Um chat começa com uma saudação, então o total conta apenas a mais longa.
- **Versões** é o histórico de versões do card, a mesma lista de **Detalhes**.
- **Lorebooks** lista os lorebooks vinculados ao card, com **Abrir** e **Abrir ao lado**, e quantas entradas o lorebook embutido tem. **Gerenciar lorebooks** leva à parte **Lorebook** do card.

O Inspetor mostra o que você digitou, salvo ou não. **Ocultar painel** o fecha, e o editor fica centralizado na mesma largura dos outros editores; **Mostrar painel** o traz de volta. Marinara lembra a escolha tanto para o editor de personagem quanto para o de persona. Em janelas menores e em cada lado de uma exibição dividida, não há Inspetor, e o editor mantém a aparência de antes.

Nada é salvo automaticamente. Se você sair do editor com alterações não salvas, Marinara pergunta antes: **Salvar**, **Não salvar** ou **Continuar editando**. Se a página recarregar antes de você salvar, o editor oferece recuperar suas alterações não salvas com **Restaurar** ou **Descartar**.

Partes que têm guia próprio:

| Parte | Guia |
| --- | --- |
| **Configuração do jogador** | [Configuração do jogador](interactive-onboarding.md) |
| **Perfil de conversa** | [Perfis do Conversation Mode](../conversation/profiles.md) |
| **Lorebook do personagem** | [Vincular lorebooks a personagens](../lorebooks/linking-to-characters.md) |
| **Imagens** | [Sprites de personagem](sprites.md) e [Galerias de personagem e de persona](galleries.md). Veja [Imagens](#images) abaixo. |
| **Cores** e **Status de Roleplay** | [Cores do personagem e Status de Roleplay](colors-and-stats.md) |

As seções abaixo explicam **Detalhes**, **Card**, **Imagens**, **Voz** e **Avançado**, além dos avatares e do histórico de versões.

<a id="images"></a>

## Imagens

**Imagens** reúne as opções de aparência do personagem nas imagens. Os botões no topo levam a cada parte:

- **Ficha de personagem**: uma imagem de referência do personagem. Clique em **Gerenciar** para criar, enviar ou escolher uma e ative **Usar como referência para ilustrações** para dar preferência a ela em vez do avatar ao gerar imagens. Veja [Ficha de personagem](sprites.md#character-sheet).
- **Instruções para selfies**: orientações opcionais para as selfies deste personagem no Conversation, como estilo de câmera ou expressões. Noodle e Slurp também podem usá-las quando você ativa essa opção nas configurações deles. Veja [Selfies](../conversation/selfies.md).
- **Sprites**: expressões, sprites de corpo inteiro e clipes de chamada. Veja [Sprites de personagem](sprites.md).
- **Galeria**: imagens e vídeos guardados com o personagem. Veja [Galerias de personagem e de persona](galleries.md).

**Imagens** de uma persona tem as mesmas partes, exceto **Instruções para selfies**.

<a id="metadata-tab"></a>
<a id="basics"></a>

<a id="details"></a>

## Detalhes

**Detalhes** guarda os dados de identidade e organização. Eles ajudam a ordenar, compartilhar e acompanhar um card. A maioria deles não é enviada para a IA.

- **Character ID**. Somente leitura. Aparece depois que o card é salvo. Clique em **Copy** para copiá-lo.
- **Name**. O nome exibido. Nos prompts, ele é `{{char}}`, um marcador que Marinara substitui pelo nome do personagem.
- **Other names** (outros nomes). Apelidos, nomes completos ou títulos pelos quais o personagem também é conhecido, como `Clark Kent, Kal-El, Mr. Kent`. Separe os nomes por vírgulas e pressione <kbd>Enter</kbd> ou clique em **Add** (adicionar). Nos chats de Roleplay, eles podem aparecer na cor do nome. O Character Tracker também vincula ao card um personagem que acompanha por um desses nomes. Veja [Cores do personagem](colors-and-stats.md#the-three-colors).
- **Creator**. Quem fez o card, para dar os créditos quando você compartilhar.
- **Versão**. O número de versão do card, como `1.0`, que acompanha os cards exportados (o Chub o mostra). Um card novo começa em `1.0`. Você pode digitar um número quando quiser. Com o botão liga/desliga **Histórico de versões** ativado, o número aumenta um passo (1.0 → 1.1) somente quando você usa **Salvar versão** no topo do editor. **Salvar** mantém o número. Nada mais o altera: nem criar o card ou definir sua primeira imagem, nem edições salvas pelo editor de card de um chat, nem agentes, Professor Mari, importações ou exportações. O histórico de versões guarda versões anteriores somente enquanto esse botão estiver ativado. Com o botão desligado, o número fica como está e **Salvar versão** fica oculto.
- **Talkativeness**. Um controle deslizante de 0 a 100 por cento. Ele define com que frequência este personagem fala nos chats em grupo. O padrão é 50 por cento.
- **Tags**. Digite as tags no campo de adicionar tag e pressione <kbd>Enter</kbd> ou clique em **Add**. Separe várias tags com vírgulas. O campo sugere as tags que a sua biblioteca já usa, das mais usadas para as menos usadas. Remova uma tag pelo X dela, ou todas com **Remover tudo**.
- **Notas do criador**. Anotações privadas que nunca são enviadas para a IA.

**Dividir a descrição em campos** é um botão abaixo de **Versão**. Ele tira de **Descrição** o texto marcado com rótulos (personalidade, aparência, história, cenário, regras, diálogo de exemplo) e o coloca nos campos próprios. Primeiro você vê um resumo curto, e aplicar a divisão salva o card, mantendo o card sem a divisão no histórico de versões. O botão fica desligado enquanto **Descrição** estiver vazio.

O painel **Histórico de versões** também fica aqui. Veja [Histórico de versões](#version-history).

<a id="card-tab"></a>
<a id="personality--story"></a>
<a id="appearance"></a>

## Card

**Card** é o espaço principal de escrita. **Descrição** e **Diálogo e saudações** aparecem sempre. Os outros campos começam como botões **+** em uma fileira no fim da seção **Card**, abaixo do último campo: **+ Resumo**, **+ Personalidade**, **+ História do personagem**, **+ Aparência**, **+ Guarda-roupa**, **+ Cenário**, **+ Resumo público** e **+ Diálogo de exemplo**. Um campo que já contém texto aparece como campo. Clique em um para adicionar o campo. Cada campo mostra uma estimativa de tokens.

| Campo | O que escrever | Enviado para a IA |
| --- | --- | --- |
| **Summary** | Uma visão geral curta para a sua biblioteca e para a prévia do card. | Não |
| **Description** | A identidade geral e o papel do personagem. | Em todo prompt |
| **Personality** | Temperamento, hábitos de fala, padrões de comportamento. | Sim |
| **Backstory** | História, origem, relações importantes. | Sim |
| **Appearance** | Aparência física, roupas, detalhes visuais. Também serve de base para o prompt de avatar gerado por IA. | Sim |
| **Scenario** | O cenário padrão dos chats novos com este personagem. | Sim |
| **Resumo público** | O card sem as partes privadas. | Só onde uma macro ou configuração pede esse campo |

**Resumo público** é o que o restante do elenco poderia ver ou saber sobre o personagem: aparência, jeito, papel, reputação e relações que não são segredo. Deixe de fora segredos, pensamentos íntimos, história privada e instruções de como interpretar o personagem. Esse campo nunca é enviado como parte do card deste personagem. Um prompt só o lê onde você coloca a macro `{{publicFace}}`, ou `{{personaPublicFace}}` para a sua persona. Veja [Macros de prompt](../prompts/macros.md#identity-character-and-persona-macros). Em um chat em grupo de Roleplay no modo Individual, **Resumos públicos dos outros** envia esse campo nos turnos dos outros personagens. Veja [Mais configurações do modo Individual](../chats/group-chats.md#more-individual-settings). Um agente cuja fonte **Personagens** ou **Persona** esteja definida como **Resumo público** lê esse campo no lugar do card. Veja [Outras configurações](../agents/custom-agents.md#other-settings). Com **Enviar Resumos públicos** ativado, o Impersonate no Roleplay lê esse campo no lugar do card. Veja [As configurações do Impersonate](../chats/guided-and-impersonate.md#the-impersonate-settings).

**Aparência** tem duas abas, **Prosa** e **Tags de imagem**. **Prosa** é o próprio texto da aparência. **Tags de imagem** guarda tags curtas para prompts de imagem, como uma palavra de ativação de LoRA (uma palavra-chave que ativa um estilo de imagem personalizado). Digitar tags marca **Usar nos prompts de imagem**, e um ponto na aba mostra que elas estão em uso. Enquanto a opção está marcada e as tags estão preenchidas, os prompts de imagem usam essas tags exatamente como foram escritas, e a prosa é incluída apenas como informação de contexto. Desmarque-a para manter as tags sem usá-las: os prompts de imagem voltam a usar **Prosa**. O prompt de avatar por IA também é preenchido a partir das tags. O narrador sempre vê o texto de **Prosa**. **Imagens** leva até aqui com **Ir para Aparência**. A aba tem sua própria varinha. Veja [Tags de imagem com a varinha](#image-tags-from-the-wand).

Abaixo das tags, **Tags a evitar** lista o que nunca deve aparecer no desenho do personagem, como `bangs` para um personagem de cabelo comprido que sempre acaba desenhado com franja. Elas compartilham **Usar nos prompts de imagem**: digitá-las também marca a opção. Com as tags acima vazias, os prompts de imagem ainda usam **Prosa**, junto com as tags a evitar. O destino delas depende da imagem:

- **NovelAI com seus prompts por personagem**: no prompt negativo do próprio personagem, para que os outros personagens mantenham suas franjas.
- **Só este personagem na imagem** (uma ilustração, uma selfie, um avatar, um retrato de tracker): no prompt negativo da imagem.
- **Vários personagens em outro modelo de imagem**: ficam fora do prompt negativo compartilhado, que afetaria todos. O Illustrator ainda mantém essas características fora da imagem.

Para o Illustrator, elas seguem **Anexar a aparência do card**. Veja [Illustrator](../media/illustrator-agent.md).

A seção **Diálogo e saudações** define como um chat começa e como o personagem soa:

- **Primeira mensagem**. A mensagem de abertura de um chat novo de Roleplay. Os chats de Conversation e de Game não começam com uma saudação.
- **Saudações alternativas**. Mensagens de abertura extras. Em um novo chat de Roleplay, elas viram outras versões (swipes) da primeira mensagem, para você dar swipe até a que quiser. Use os controles de subir e descer para reordená-las e o X para remover uma. A primeira mensagem é a saudação #1, então a primeira alternativa é a saudação #2. Uma saudação alternativa vazia é descartada ao salvar.
- **Saudações só para grupos**. Aparecem apenas quando o card as tem (cards V3 podem ter). O autor do card as escreveu para chats em grupo. Você pode editá-las ou removê-las, e elas ficam no card e nas exportações dele, mas os novos chats no Marinara abrem com a primeira mensagem ou uma saudação alternativa.
- **Diálogo de exemplo**. Trocas de exemplo que ensinam a voz do personagem. Use `<START>` para separar as trocas, e `{{user}}` e `{{char}}` como marcadores.

```text
<START>
{{user}}: Hello!
{{char}}: *waves excitedly* Hey there!
```

As saudações e as mensagens de exemplo podem mostrar imagens da Gallery do personagem. Veja [Reutilizar uma imagem da galeria em mensagens e saudações](galleries.md#reuse-a-gallery-image-in-messages-and-greetings). Quando as saudações mostram imagens de outros sites, **Save images locally** (salvar imagens localmente) guarda uma cópia delas na Gallery. Veja [Salvar imagens da web das saudações](galleries.md#save-web-images-from-greetings).

<a id="write-a-card-field-with-the-wand"></a>

### Escreva um campo do card com a varinha

**Resumo**, **Descrição**, **Personalidade**, **História do personagem**, **Aparência** (as duas abas), **Cenário**, **Resumo público**, **Exemplo de diálogo**, **Primeira mensagem** e cada **Saudação alternativa** têm um botão só com o ícone de varinha acima do campo. A dica do botão mostra o nome do campo que ele escreve.

Antes de começar: configure uma conexão de texto que funcione. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Escreva no campo as ideias que deseja manter, como `smart, scientist, handsome`, ou deixe-o vazio.
2. Preencha os outros campos do card que a IA deve usar como referência. Você não precisa salvar antes.
3. Clique na varinha do campo. Marinara escreve esse campo usando o seu texto como ponto de partida. O tamanho acompanha a quantidade de informações do seu texto e do card. Se o campo tem um formato, como uma lista ou linhas com rótulos, ou se o texto pede um formato, a varinha o segue.
4. Edite o resultado e clique em **Salvar**. Para recuperar o texto anterior, clique em **Desfazer** na mensagem que aparece quando a varinha termina.

Algumas varinhas escrevem outra coisa:

| Campo | O que a varinha escreve |
| --- | --- |
| **Resumo** | Uma ou duas frases a partir do nome, da **Descrição**, da **Personalidade**, da **História do personagem** e do **Cenário** do card. Elas substituem o texto do campo. |
| **Exemplo de diálogo** | Duas ou três trocas curtas de exemplo. |
| **Primeira mensagem** e **Saudação alternativa** | Uma mensagem de abertura de um a três parágrafos que deixa a sua resposta em aberto. Em uma **Saudação alternativa** vazia, ela começa em uma situação diferente das outras saudações. |
| **Resumo público** | O restante do card sem as partes privadas. |
| **Tags de imagem** em **Aparência** | Uma linha de tags de imagem. Veja [Tags de imagem com a varinha](#image-tags-from-the-wand). |

A varinha usa o modelo com a tarefa **Agentes** em **Conexões** ou o modelo **Principal** se não houver um. Se esse modelo falhar, o que você definiu em **Se falhar** assume.

A varinha substitui apenas o campo escolhido no seu rascunho não salvo. Se a geração falhar, o seu texto continua lá. Se você editar esse campo enquanto espera, ou mudar para outro card, um resultado atrasado não sobrescreve o seu trabalho. **Desfazer** também não altera um campo que você mudou depois da varinha. Você não precisa da Professor Mari para usar a varinha.

<a id="image-tags-from-the-wand"></a>

#### Tags de imagem com a varinha

A varinha de **Tags de imagem** em **Aparência** escreve tags a partir da aparência do card, principalmente **Aparência**, e marca **Usar nos prompts de imagem**.

- Tags existentes não explicadas pela aparência, como um gatilho LoRA, ficam intactas no início.
- Depois vêm as novas: `1girl`, `1boy` ou `1other`, seguidas de características permanentes do corpo, cabelo, olhos, pele, rosto e marcas. Sem tags preservadas, a linha começa com `1girl`, `1boy` ou `1other`.
- As novas são em inglês, minúsculas e separadas por vírgulas, no estilo Danbooru (site de imagens anime cujas tags muitos modelos aprenderam).
- Só usam traços declarados no card. Roupas, expressões, poses e lugares ficam de fora porque mudam entre cenas.

O modelo cria as tags, não uma lista real de tags Danbooru, então alguma pode ser desconhecida pelo modelo de imagens. Confira e edite antes de salvar.

## Adicione um avatar

O avatar é a imagem exibida para o personagem no chat e na sua biblioteca.

### Faça upload de uma imagem

1. Clique em **Enviar** no quadro da imagem, no canto superior esquerdo do editor.
2. Escolha um arquivo de imagem. A nova imagem aparece na hora.

Assim que o personagem tem um avatar, uma ferramenta de recorte do avatar aparece em **Detalhes**. Use-a para mover ou ampliar a imagem dentro do círculo, ou para remover o avatar.

### Gere um avatar com IA

Antes de começar: adicione uma conexão de geração de imagens. O botão de avatar por IA só aparece quando você tem uma. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Passe o mouse sobre o quadro do avatar e clique no botão de varinha. A janela **Gerar o avatar do personagem** abre.
2. Escolha uma **Conexão de geração de imagens**.
3. Confira ou edite o **Prompt do avatar**. Ele parte das **Tags de imagem** de **Aparência** quando **Usar nos prompts de imagem** está marcado e elas estão preenchidas. Caso contrário, usa **Aparência**, depois **Descrição** e depois **Personalidade**, o primeiro que tiver texto.
4. Se o card já tiver um avatar, você pode marcar **Usar o avatar atual como referência**. Se ele tiver uma [ficha de personagem](sprites.md#character-sheet), você pode marcar **Usar a ficha de personagem como referência** e deixar o prompt vazio.
5. Clique em **Generate**. Para tentar de novo, clique em **Regenerate**.
6. Clique em **Usar o avatar** quando gostar do resultado.

O tamanho da imagem vem da tela **Retratos** em **Biblioteca → Configurações de chat → Configurações de imagem → Telas**. O padrão é 1024 por 1024. Se **Revisar prompts antes de enviar** estiver ativado, uma etapa de revisão do prompt aparece antes de cada pedido.

## Voz

**Voz** define como o personagem soa quando a conversão de texto em fala lê as mensagens dele em voz alta.

- **Voice**. A voz deste personagem. Uma mudança é salva na hora, sem **Save**. É a mesma configuração da linha deste personagem nas configurações da tarefa **Voice** em **Connections**. Deixe em branco para usar a voz padrão. Se outro card com nome correspondente tem uma voz (por exemplo, se este card é uma cópia dele em um universo alternativo, ou AU), o campo vazio mostra o nome dessa voz, porque este card também a usa.
- **Preview** (ouvir). Toca uma frase curta com essa voz. A frase diz o nome do personagem, ou o **Phonetic name**, quando houver um definido.
- **Phonetic name**. Uma grafia opcional, usada apenas para corrigir a pronúncia. Ele faz parte do card, então clique em **Save** para mantê-lo.

Se a conversão de texto em fala estiver desligada, ou se todos os personagens compartilharem uma única voz, uma observação curta substitui o campo **Voz**. Com uma única voz compartilhada, a observação oferece **Usar uma voz por personagem**. **Abrir as configurações de Conversão de texto em voz** abre as configurações da tarefa **Voz** em **Conexões**. Veja [Configuração de Text to Speech (TTS)](../media/tts-setup.md).

## Avançado

**Avançado** reúne controles de prompt. Deixe-os vazios em um personagem comum. Eles valem nos modos Conversation, Roleplay e Game. No Conversation e no Game, o preset fornece só o prompt do modo (o prompt de Conversation ou de Game). Ele não desativa as Instruções pós-histórico nem o Prompt de profundidade do personagem.

- **Prompt de sistema**. Instruções específicas do personagem, acrescentadas pelo bloco de personagem do preset ativo, pelo contexto de personagem de Conversation ou pelo card de personagem de Game. Isso não substitui o prompt de sistema principal do chat, exceto como no SillyTavern: em um chat de Roleplay com um personagem, um Prompt do sistema que contém `{{original}}` substitui o **Prompt principal** do preset, com `{{original}}` representando o texto do Prompt principal.
- **Instruções pós-histórico**. Texto colocado depois do histórico do chat, logo antes de a IA escrever, como "Stay in character".
- **Prompt de profundidade**. Texto inserido no histórico do chat. **Profundidade** é quantas mensagens para trás: 0 fica logo depois da mensagem mais recente. O padrão é 4. **Papel** é **Sistema**, **Usuário** ou **Assistente**. O padrão é Sistema. Com **Pós-processamento de mensagens** em **Mesclar mensagens do mesmo papel** (o padrão), um prompt de profundidade de Sistema é enviado dentro da mensagem depois da qual ele fica, sua ou da IA; veja [Espiar o prompt](../chats/peek-prompt.md).

A seção **Regex scripts** guarda scripts de busca e substituição só deste personagem. Veja [Scripts de regex](../extending/regex-scripts.md).

<a id="use-an-alternate-field-in-selected-chats"></a>

## Use um campo alternativo em chats selecionados

Um campo alternativo dá ao mesmo personagem outra descrição, aparência, história ou outro detalhe nos chats escolhidos, enquanto todos os outros mantêm o original. **Descrição**, **Personalidade**, **História do personagem**, **Cenário**, **Resumo público**, **Aparência** e **Exemplo de diálogo** têm **Adicionar campo alternativo** abaixo dele. Um campo que você ainda não adicionou não tem esse botão: primeiro clique no botão **+** dele no fim da seção **Card** (por exemplo, **+ História do personagem**).

1. Clique em **Adicionar campo alternativo** abaixo do campo que deseja variar. Marinara copia o texto do campo para uma nova alternativa.
2. Opcional: clique no título dela, como **Alternativa 1 de História do personagem**, e digite um nome, como `Young`. Os nomes têm até 60 caracteres. Deixe o nome vazio para manter o título numerado.
3. Edite a alternativa. Ela tem a própria varinha, que usa o texto e o nome da alternativa como ponto de partida e não muda o campo original. Sem texto nem nome, ela escreve uma versão diferente do original e das outras alternativas.
4. Abra **Active in 0 chats** (ativo em 0 chats) e marque os chats que devem usá-la. Só aparecem os chats que incluem este personagem.
5. Clique em **Save**.

Você também pode escolher de dentro de um chat. Abra **Configurações do chat** e expanda **Alternativas dos campos do card**. A seção lista a persona do chat e cada personagem do chat que tenha alternativas, com um menu por campo. Escolha **Original** ou uma alternativa pelo nome. O card é salvo na hora, e a escolha vale a partir da próxima resposta. A seção fica escondida quando nada no chat tem alternativas.

Regras:

- Um chat só pode usar uma alternativa por campo. Marcar um chat em outra alternativa, ou escolher outra em Configurações do chat, move o chat para lá.
- Sem chats marcados, a alternativa fica inativa para depois.
- Uma alternativa vazia limpa esse campo nos chats dela.
- Uma alternativa de **Aparência** tem as próprias abas **Prosa** e **Tags de imagem**, com suas próprias **Tags a evitar**. Nos chats dela, suas tags e tags a evitar substituem as do card. Com as tags vazias ou desmarcadas, os prompts de imagem usam a prosa da alternativa, nunca as tags do card. Uma alternativa nova também copia as tags do card. A aba **Tags de imagem** tem sua própria varinha, que lê a prosa e as tags da alternativa.
- As substituições de cenário e de aparência para imagens específicas do chat continuam tendo prioridade.
- **Resumo** não tem alternativas. As que você criou em uma versão anterior continuam no card e nas exportações dele, mas nada as usa.
- Se o personagem sair de um chat, a atribuição naquele chat fica suspensa e volta a valer quando você adicionar o personagem de novo.
- Exportar, importar e duplicar cards e converter entre personagens e personas mantém o texto alternativo, mas limpa as marcações de chats. Backups do perfil completo mantêm as marcações.

Para remover uma alternativa, clique no botão de lixeira dela, confirme com **Delete** e depois clique em **Save**. Os chats dela voltam ao campo original. O campo original nunca é excluído junto com uma alternativa.

<a id="dress-a-character-with-the-wardrobe"></a>

## Vista um personagem com o guarda-roupa

O **Guarda-roupa** fica logo abaixo de **Aparência**, na parte **Card**. Ele guarda roupas, que acrescentam à aparência, e transformações, que a substituem, para que um chat possa mudar o visual de um personagem sem copiar o card inteiro. Escolha o que um personagem veste em **Chat settings → Wardrobe**. Veja [Guarda-roupa: roupas e transformações](wardrobe.md).

<a id="version-history"></a>

## Histórico de versões

Enquanto o botão liga/desliga **Histórico de versões** estiver ativado, cada salvamento que muda o card acrescenta um instantâneo ao painel **Histórico de versões** em **Detalhes**, tanto com **Salvar** quanto com **Salvar versão**. Até lá, o painel mostra `Previous card states will appear here after the next edit.` Um contador mostra quantos instantâneos estão salvos. Atualizar o personagem a partir de um card mais novo sempre salva um instantâneo antes, mesmo com o botão desligado. Veja [Atualizar um personagem que você já tem](import-export.md#update-a-character-you-already-have).

Para comparar uma versão salva com o card atual:

1. Abra **Detalhes**.
2. Em **Version history**, clique em uma versão salva. Uma janela de comparação lista os campos do card lado a lado e marca cada um que mudou.

Para voltar a uma versão mais antiga:

1. Abra a janela de comparação dessa versão ou clique no ícone de restauração dela na lista.
2. Clique em **Restore this version** e confirme.

Marinara salva primeiro o seu card atual no histórico de versões (a não ser que ele já seja igual àquela versão), para você poder voltar a ele depois.

Outros controles do painel:

- O ícone de lápis muda o número de versão do card em um instantâneo, sem restaurá-lo.
- O ícone de lixeira exclui um instantâneo. O seu card atual não muda.
- **Reset** exclui todos os instantâneos salvos e define a versão do card como 1.0. Marinara pede confirmação, e não é possível desfazer. **Reset** fica desligado enquanto houver edições não salvas.

## Revise as atualizações de card propostas por um agente

Em um chat de Roleplay, um agente opcional pode sugerir pequenas edições nos campos do card com base na cena. A janela **Revisar as atualizações do card de personagem** abre para você decidir o que fica. Para cada edição proposta:

- **Aprovar** aplica a edição e acrescenta uma entrada ao histórico de versões. O número de versão continua como está.
- **Regenerate** pede ao agente que tente de novo.
- **Reject** descarta a edição.

Se o texto mudou depois que a proposta foi feita, o aplicativo avisa antes de deixar você forçar a edição. Para ativar ou desativar esses agentes, veja [Agentes: ajudantes de IA para os seus chats](../agents/agents-overview.md).

## Se não funcionou

- **A varinha não faz nada ou falha.** Confira se você tem uma conexão de texto que funcione. O seu rascunho nunca é sobrescrito quando há falha.
- **Não aparece o botão de avatar por IA.** Adicione primeiro uma conexão de geração de imagens.
- **A Professor Mari não pode ser excluída.** Ela é uma personagem embutida que Marinara restaura a cada inicialização. Veja [Professor Mari, a assistente dentro do aplicativo](../home/professor-mari.md).

## Guias relacionados

- [Guarda-roupa: roupas e transformações](wardrobe.md)
- [Personas](personas.md)
- [Importar e exportar cards de personagem](import-export.md)
- [Organizando a biblioteca de personagens](library-organization.md)
