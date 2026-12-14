# Criando e editando personagens

O card de personagem é o arquivo que define um personagem de IA: quem ele é, como fala, qual é a aparência dele e como começa um chat com ele. Você escreve o card no Character Editor (editor de personagem). A IA lê os campos do card a cada resposta, então um texto claro e específico deixa o personagem mais coerente.

## Crie um personagem

1. Abra **Biblioteca** e depois **Personagens**.
2. Clique em **Novo personagem** no topo. Um personagem novo, ainda não salvo, abre como uma página, com **New · not saved yet** (novo · ainda não salvo) abaixo do nome. (O bloco **Novo personagem** na grade também oferece um modelo.)
3. Digite um **Nome**. O nome é obrigatório.
4. Clique em **Escolher avatar** para adicionar uma imagem. Essa etapa é opcional.
5. Escreva uma **Descrição** (quem o personagem é) e uma **Primeira mensagem** (como um chat de Roleplay começa). Ambas são opcionais aqui.
6. Clique em **Salvar** no topo. Nada é salvo antes disso.

O personagem é salvo, e o Character Editor completo abre no lugar dele para todo o resto: saudações, lorebook, imagens e mais. Clique em **Salvar** de novo depois de mudar qualquer coisa ali.

Se você sair do personagem novo antes de clicar em **Salvar**, o aplicativo pergunta se deseja salvá-lo. No layout clássico, **Novo personagem** abre a janela **Criar personagem**.

Se você já tem um arquivo de card, clique em **Importar** em vez disso. Veja [Importar e exportar cards de personagem](import-export.md). Para encontrar personagens feitos por outras pessoas, clique em **Navegar on-line**. Veja [Card Browser](bot-browser.md).

### Comece um chat com o seu personagem

Clique em **Chat** no topo do editor. Quando ainda não há chats, ele pergunta qual modo de chat iniciar: **Conversation**, **Roleplay** ou **Game**. Quando o personagem já tem chats, **Chat** lista os mais recentes, com um novo chat abaixo deles.

Se o topo mostrar **Alterações não salvas**, **Chat** salva o card primeiro, para que o chat use suas edições. Se o salvamento falhar, você continua no card com o erro, e nenhum chat abre.

Você também pode escolher o personagem quando começar um chat. Veja [Roleplay Mode: primeiros passos](../roleplay/getting-started.md) ou [Conversation Mode: primeiros passos](../conversation/getting-started.md).

## O Character Editor de relance

O Character Editor abre como uma página em sua própria aba. O caminho no topo mostra **Biblioteca › Personagens ›** e o nome do personagem; clique em **Personagens** para voltar à biblioteca.

O topo da página reúne as partes que você mais usa:

- **Chat**. Veja [Comece um chat com o seu personagem](#start-a-chat-with-your-character).
- **Salvar**. Mostra **Salvo** quando não há nada para salvar, e **Alterações não salvas** com um botão **Salvar** depois que você muda alguma coisa. Enquanto trabalha, mostra **Enviando…** (um avatar está sendo enviado), **Gerando embeddings…** (um lorebook está sendo adicionado ao card) ou **Salvando…**. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> no Mac) também salva. **Salvar** mantém o número de versão do card.
- **Salvar versão**. A seta ao lado de **Salvar** abre um menu curto com **Salvar** e **Salvar versão**. **Salvar versão** mostra o próximo número, como `Save version (v1.0 → v1.1)`. Salva suas edições e aumenta o número de versão um passo, mesmo quando nada mais mudou. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> no Mac) faz o mesmo. A seta aparece enquanto o botão liga/desliga **Histórico de versões** está ativado.
- O menu **⋯** (**Mais ações**), que contém:
  - **Adicionar aos favoritos** (ou **Remover dos favoritos**). Funciona como a estrela de um card da Biblioteca: a mudança é salva na hora, não conta como alteração não salva e não muda a versão do card.
  - **Perguntar à Professor Mari**, que pergunta à Professor Mari sobre este card.
  - **Exportar**. Veja [Importar e exportar cards de personagem](import-export.md).
  - **Atualizar a partir de arquivo de card…**. Veja [Atualizar um personagem que você já tem](import-export.md#update-a-character-you-already-have).
  - **Mover para Personas**, que coloca este mesmo card entre suas personas. Veja [Mover um card entre Personagens e Personas](personas.md#move-a-card-between-characters-and-personas).
  - **Importar o personagem como persona**, que copia este card para uma nova persona. Veja [Personas](personas.md).
  - **Duplicar**, que cria uma cópia com os sprites do personagem e a abre.
  - **Excluir o personagem**.

À esquerda ficam o avatar (**Adicionar imagem** e **Enviar**), um campo de título ou comentário para uma etiqueta curta, como `Modern AU version`, uma linha com o criador e a versão, tags e **Perguntar à Professor Mari**. Ao lado fica uma sugestão para o campo em que você está trabalhando, que muda conforme o campo: por exemplo, **Me ajude a preencher isto** quando está vazio ou **Enxugar isto** quando está longo.

Abaixo deles, **Neste card** lista as partes que o card usa: sempre **Card** (com **Descrição** e **Diálogo e saudações**), **Lorebook do personagem** e **Detalhes**, além de qualquer outra parte que tenha conteúdo, como **Imagens**. Clique em uma para ir até ela. As partes que o card deixa vazias têm um **+**, nesta ordem: **Configuração do jogador**, **Imagens**, **Cores**, **Voz**, **Perfil de conversa**, **Status de Roleplay**, **Game Mode** e **Avançado**. Clique em uma para adicioná-la à página.

Enquanto você digita uma tag em **+ tag**, as tags correspondentes que sua biblioteca já usa aparecem abaixo: clique em uma (ou pressione <kbd>↓</kbd> e <kbd>Enter</kbd>) para adicioná-la com a mesma grafia. Uma tag digitada com maiúsculas e minúsculas diferentes de uma existente assume a grafia existente.

No tablet ou em uma janela estreita, a imagem fica pequena, ao lado do comentário, da linha do criador e das tags, com **Recortar**, **Gerar** e **Substituir** abaixo dela. No celular, **Recortar**, **Gerar** e **Substituir** são pequenos botões de ícone abaixo da imagem (aponte para um deles ou mantenha-o pressionado para ver o nome); eles também ficam no menu **⋯** no canto superior direito como **Recortar imagem**, **Gerar imagem** e **Substituir imagem**. As partes do card ficam em uma fileira de botões que você pode rolar para os lados, e as partes com **+** em outra, para que o primeiro campo fique perto do topo da tela.

### O Inspetor em uma janela muito larga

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

## Imagens

**Imagens** reúne as opções de aparência do personagem nas imagens. Os botões no topo levam a cada parte:

- **Ficha de personagem**: uma imagem de referência do personagem. Clique em **Gerenciar** para criar, enviar ou escolher uma e ative **Usar como imagem de referência** para dar preferência a ela em vez do avatar ao gerar imagens. Veja [Ficha de personagem](sprites.md#character-sheet).
- **Instruções para selfies**: orientações opcionais para as selfies deste personagem no Conversation, como estilo de câmera ou expressões. Noodle e Slurp também podem usá-las quando você ativa essa opção nas configurações deles. Veja [Selfies](../conversation/selfies.md).
- **Sprites**: expressões, sprites de corpo inteiro e clipes de chamada. Veja [Sprites de personagem](sprites.md).
- **Galeria**: imagens e vídeos guardados com o personagem. Veja [Galerias de personagem e de persona](galleries.md).

**Imagens** de uma persona tem as mesmas partes, exceto **Instruções para selfies**.

## Detalhes

**Detalhes** guarda os dados de identidade e organização. Eles ajudam a ordenar, compartilhar e acompanhar um card. A maioria deles não é enviada para a IA.

- **Character ID**. Somente leitura. Aparece depois que o card é salvo. Clique em **Copy** para copiá-lo.
- **Name**. O nome exibido. Nos prompts, ele é `{{char}}`, um marcador que Marinara substitui pelo nome do personagem.
- **Other names** (outros nomes). Apelidos, nomes completos ou títulos pelos quais o personagem também é conhecido, como `Clark Kent, Kal-El, Mr. Kent`. Separe os nomes por vírgulas e pressione <kbd>Enter</kbd> ou clique em **Add** (adicionar). Nos chats de Roleplay, eles podem aparecer na cor do nome, e o Character Tracker vincula ao card um personagem que acompanha por um desses nomes. Veja [Cores do personagem](colors-and-stats.md#the-three-colors).
- **Creator**. Quem fez o card, para dar os créditos quando você compartilhar.
- **Versão**. O número de versão do card, como `1.0`, que acompanha os cards exportados (o Chub o mostra). Um card novo começa em `1.0`. Você pode digitar um número quando quiser. Com o botão liga/desliga **Histórico de versões** ativado, o número aumenta um passo (1.0 → 1.1) somente quando você usa **Salvar versão** no topo do editor. **Salvar** mantém o número. Nada mais o altera: nem criar o card ou definir sua primeira imagem, nem edições salvas pelo editor de card de um chat, nem agentes, Professor Mari, importações ou exportações. O histórico de versões guarda versões anteriores somente enquanto esse botão estiver ativado. Com o botão desligado, o número fica como está e **Salvar versão** fica oculto.
- **Talkativeness**. Um controle deslizante de 0 a 100 por cento. Ele define com que frequência este personagem fala nos chats em grupo. O padrão é 50 por cento.
- **Tags**. Digite as tags no campo de adicionar tag e pressione <kbd>Enter</kbd> ou clique em **Add**. Separe várias tags com vírgulas. O campo sugere as tags que a sua biblioteca já usa, das mais usadas para as menos usadas. Remova uma tag pelo X dela, ou todas com **Remover tudo**.
- **Notas do criador**. Anotações privadas que nunca são enviadas para a IA.

**Dividir a descrição em campos** é um botão abaixo de **Versão**. Ele tira de **Descrição** o texto marcado com rótulos (personalidade, aparência, história, cenário, regras, diálogo de exemplo) e o coloca nos campos próprios. Primeiro você vê um resumo curto, e aplicar a divisão salva o card, mantendo o card sem a divisão no histórico de versões. O botão fica desligado enquanto **Descrição** estiver vazio.

O painel **Histórico de versões** também fica aqui. Veja [Histórico de versões](#version-history).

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

**Aparência** tem duas abas, **Prosa** e **Tags de imagem**. **Prosa** é o próprio texto da aparência. **Tags de imagem** contém tags curtas para prompts de imagem, como a palavra-gatilho de uma LoRA (uma palavra-chave que ativa um estilo de imagem personalizado). Digitar tags marca **Usar nos prompts de imagem**, e um ponto na aba mostra que elas estão em uso. Enquanto essa opção estiver marcada e as tags estiverem preenchidas, os prompts de imagem usam essas tags exatamente como estão escritas, com a prosa mantida como contexto. Desmarque-a para manter as tags sem usá-las: os prompts de imagem voltam a usar **Prosa**. O prompt de avatar gerado por IA também parte das tags. O narrador sempre vê o texto de **Prosa**. **Imagens** leva até aqui com **Ir para Aparência**. A aba tem sua própria varinha. Veja [Tags de imagem com a varinha](#image-tags-from-the-wand).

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

### Escreva um campo do card com a varinha

**Resumo**, **Descrição**, **Personalidade**, **História do personagem**, **Aparência** (as duas abas), **Cenário**, **Resumo público**, **Exemplo de diálogo**, **Primeira mensagem** e cada **Saudação alternativa** têm um botão só com o ícone de varinha acima do campo. A dica do botão mostra o nome do campo que ele escreve.

Antes de começar: configure uma conexão de texto que funcione. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Escreva no campo as ideias que deseja manter, como `smart, scientist, handsome`, ou deixe-o vazio.
2. Preencha os outros campos do card que a IA deve usar como referência. Você não precisa salvar antes.
3. Clique na varinha do campo. Marinara pede de 100 a 300 palavras para esse campo (de 40 a 150 para **Personalidade**, que é um resumo conciso), usando o seu texto como ponto de partida. A dica da varinha mostra a faixa. Exemplo de diálogo pede trocas de exemplo. **Primeira mensagem** e cada **Saudação alternativa** pedem uma mensagem de abertura que deixa a sua resposta em aberto. **Resumo público** não tem faixa de palavras: a varinha reescreve o restante do card sem as partes privadas, então o tamanho acompanha o do card. Na aba **Tags de imagem** de **Aparência**, a varinha transforma a aparência do card em uma linha de tags de imagem. Veja [Tags de imagem com a varinha](#image-tags-from-the-wand).
4. Edite o resultado e clique em **Save**.

A varinha usa a sua conexão de texto padrão para agentes ou, se não houver uma, a sua conexão de texto padrão. Uma conexão de reserva de agentes configurada continua valendo.

A varinha substitui apenas o campo escolhido no seu rascunho não salvo. Se a geração falhar, o seu texto continua lá. Se você editar esse campo enquanto espera, ou mudar para outro card, um resultado atrasado não sobrescreve o seu trabalho. Você não precisa da Professor Mari para usar a varinha.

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

1. Passe o mouse sobre o quadro do avatar e clique no botão de varinha. A janela **Generate Character Avatar** abre.
2. Escolha uma **Image Generation Connection** (conexão de geração de imagens).
3. Confira ou edite o **Avatar Prompt**. Ele parte das **Tags de imagem** de **Appearance** quando **Usar nos prompts de imagem** está marcado e elas estão preenchidas. Caso contrário, usa **Appearance**, depois **Description** e depois **Personality**, o primeiro que tiver texto.
4. Se o card já tiver um avatar, você pode marcar **Use current avatar as a reference**.
5. Clique em **Generate**. Para tentar de novo, clique em **Regenerate**.
6. Clique em **Use Avatar** quando gostar do resultado.

O tamanho da imagem vem da tela **Retratos** em **Biblioteca → Configurações de chat → Configurações de imagem → Telas**. O padrão é 1024 por 1024. Se **Revisar prompts antes de enviar** estiver ativado, uma etapa de revisão do prompt aparece antes de cada pedido.

## Voz

**Voz** define como o personagem soa quando o Text to Speech lê as falas dele em voz alta.

- **Voice**. A voz deste personagem. Uma mudança é salva na hora, sem **Save**. É a mesma configuração da linha deste personagem nas configurações da tarefa **Voice** em **Connections** (Conexões). Deixe em branco para usar a voz padrão. Quando um card com nome correspondente tem uma voz, como o original de uma cópia AU, o campo vazio mostra o nome dessa voz, porque este card também a usa.
- **Preview** (ouvir). Toca uma frase curta com essa voz. A frase diz o nome do personagem, ou o **Phonetic name**, quando houver um definido.
- **Phonetic name**. Uma grafia opcional, usada apenas para corrigir a pronúncia. Ele faz parte do card, então clique em **Save** para mantê-lo.

Se o Text to Speech estiver desligado, ou se todos os personagens compartilharem uma única voz, uma observação curta substitui o campo **Voice**. Com uma única voz compartilhada, a observação oferece **Use a voice per character** (usar uma voz por personagem). **Open Text to Speech settings** (abrir as configurações de Text to Speech) abre as configurações da tarefa **Voice** em **Connections**. Veja [Configuração de Text to Speech (TTS)](../media/tts-setup.md).

## Avançado

**Avançado** reúne controles de prompt. Deixe-os vazios em um personagem comum. Eles valem nos modos Conversation, Roleplay e Game. No Conversation e no Game, o preset fornece só o prompt do modo (o prompt de Conversation ou de Game). Ele não desativa as Instruções pós-histórico nem o Prompt de profundidade do personagem.

- **Prompt de sistema**. Instruções específicas do personagem, acrescentadas pelo bloco de personagem do preset ativo, pelo contexto de personagem de Conversation ou pelo card de personagem de Game. Isso não substitui o prompt de sistema principal do chat, exceto como no SillyTavern: em um chat de Roleplay com um personagem, um Prompt do sistema que contém `{{original}}` substitui o **Prompt principal** do preset, com `{{original}}` representando o texto do Prompt principal.
- **Post-History Instructions**. Texto colocado depois do histórico do chat, logo antes de a IA escrever, como "Stay in character".
- **Prompt de profundidade**. Texto inserido no histórico do chat. **Profundidade** é quantas mensagens para trás: 0 fica logo depois da mensagem mais recente. O padrão é 4. **Papel** é **Sistema**, **Usuário** ou **Assistente**. O padrão é Sistema. Com **Pós-processamento de mensagens** em **Mesclar mensagens do mesmo papel** (o padrão), um prompt de profundidade de Sistema é enviado dentro da mensagem depois da qual ele fica, sua ou da IA; veja [Espiar o prompt](../chats/peek-prompt.md).

A seção **Scripts de regex** guarda scripts de busca e substituição só deste personagem. Veja [Scripts de regex](../extending/regex-scripts.md).

## Use um campo alternativo em chats selecionados

Um campo alternativo dá ao mesmo personagem outra descrição, aparência, história ou outro detalhe nos chats escolhidos, enquanto todos os outros mantêm o original. Cada um dos oito campos do card tem **Adicionar campo alternativo** abaixo dele. Um campo que você ainda não adicionou não tem esse botão: primeiro clique no botão **+** dele no fim da seção **Card** (por exemplo, **+ História do personagem**).

1. Clique em **Adicionar campo alternativo** abaixo do campo que deseja variar. Marinara copia o texto do campo para uma nova alternativa.
2. Opcional: clique no título dela, como **Alternativa 1 de História do personagem**, e digite um nome, como `Young`. Os nomes têm até 60 caracteres. Deixe o nome vazio para manter o título numerado.
3. Edite a alternativa. Ela tem a própria varinha, que usa o texto da alternativa como ponto de partida e não muda o campo original.
4. Abra **Active in 0 chats** (ativo em 0 chats) e marque os chats que devem usá-la. Só aparecem os chats que incluem este personagem.
5. Clique em **Save**.

Você também pode escolher de dentro de um chat. Abra **Configurações do chat** e expanda **Alternativas dos campos do card**. A seção lista a persona do chat e cada personagem do chat que tenha alternativas, com um menu por campo. Escolha **Original** ou uma alternativa pelo nome. O card é salvo na hora, e a escolha vale a partir da próxima resposta. A seção fica escondida quando nada no chat tem alternativas.

Regras:

- Um chat só pode usar uma alternativa por campo. Marcar um chat em outra alternativa, ou escolher outra em Configurações do chat, move o chat para lá.
- Sem chats marcados, a alternativa fica inativa para depois.
- Uma alternativa vazia limpa esse campo nos chats dela.
- Uma alternativa de **Aparência** tem as próprias abas **Prosa** e **Tags de imagem**, com suas próprias **Tags a evitar**. Nos chats dela, suas tags e tags a evitar substituem as do card. Com as tags vazias ou desmarcadas, os prompts de imagem usam a prosa da alternativa, nunca as tags do card. Uma alternativa nova também copia as tags do card. A aba **Tags de imagem** tem sua própria varinha, que lê a prosa e as tags da alternativa.
- As substituições de cenário e de aparência para imagens específicas do chat continuam tendo prioridade.
- Alternativas de **Summary** continuam sendo metadados e não são enviadas para a IA.
- Se o personagem sair de um chat, a atribuição naquele chat fica suspensa e volta a valer quando você adicionar o personagem de novo.
- Exportar, importar e duplicar cards e converter entre personagens e personas mantém o texto alternativo, mas limpa as marcações de chats. Backups do perfil completo mantêm as marcações.

Para remover uma alternativa, clique no botão de lixeira dela, confirme com **Delete** e depois clique em **Save**. Os chats dela voltam ao campo original. O campo original nunca é excluído junto com uma alternativa.

## Vista um personagem com o guarda-roupa

O **Guarda-roupa** fica logo abaixo de **Aparência**, na aba **Card**. Ele guarda visuais que um chat pode usar sem copiar toda a Aparência:

- Uma **roupa** complementa a Aparência. Nos chats em que ela é usada, a IA lê a Aparência seguida de `Outfit (name): …`.
- Uma **transformação** substitui a Aparência, como uma forma de lobisomem, uma forma mais poderosa ou um disfarce. A IA lê `Form (name): …` no lugar da Aparência, e a roupa padrão também é removida. Uma roupa escolhida no chat ainda pode ser usada por cima.

Um item sem prosa ainda conta. A IA lê a descrição dele, ou, sem descrição, suas tags de imagem marcadas, como `Outfit (Pyjamas): striped flannel pyjamas`, ou `Current outfit: name` quando ele não tem nada disso. Uma transformação sem prosa não substitui a Aparência: a Aparência e a roupa padrão do card continuam, com a linha da transformação depois delas. Um visual que só tem nome e pasta de sprites não se perde.

Nada muda até que um chat escolha um item, então o uso normal continua igual. A única exceção é uma **roupa padrão**, descrita abaixo.

1. Clique em **Adicionar roupa** ou **Adicionar transformação**.
2. Opcional: clique no título, como **Roupa 1**, e digite um nome, como `Pyjamas`. Os nomes têm até 60 caracteres.
3. Opcional: digite uma **Descrição** de uma linha, como `white terry bathrobe`, com até 120 caracteres. Ela aparece abaixo do menu do item em **Configurações do chat › Guarda-roupa**, e o Character Tracker a lê para escolher o item. A história a recebe no lembrete curto `<current_wardrobe>` enquanto o item está em uso, ou quando uma tag de palavra-chave o menciona (veja **Tags de palavra-chave** abaixo).
4. Escreva como ele é na aba **Prosa**, ou esboce algumas palavras e deixe a varinha terminar (veja **Complete um item com a varinha** abaixo). Alterne entre **Roupa** e **Transformação** quando quiser; o **?** ao lado do botão explica as duas opções.
5. Opcional: abra **Tags de imagem** e adicione tags e **Tags a evitar** para os prompts de imagem, como em Aparência.
6. Opcional: escolha uma pasta de sprites em **Sprites**, como uma pasta `Pyjamas`. O menu lista pastas de expressões e de corpo inteiro; uma pasta de rostos e uma de corpo inteiro com o mesmo nome aparecem como uma única opção, e uma pasta com apenas um tipo indica isso, como `Beach (full-body only)`. Crie pastas na aba **Imagens**, em **Sprites**.
7. Opcional: abra **Imagens** e clique em **Adicionar imagem** para adicionar até quatro imagens do visual, cada uma com uma legenda, ou em **Gerar com IA** para desenhar uma (veja **Gere uma imagem de um item** abaixo).
8. Opcional: em **Tags**, digite rótulos como `date, sportswear` e pressione Enter ou clique em **Adicionar**. A lista abaixo do campo sugere tags dos outros itens do card. Clique em uma tag para torná-la uma **palavra-chave**: ela fica iluminada e mostra uma chave. Veja **Tags de palavra-chave** abaixo.
9. Opcional, só para roupas: clique na estrela ao lado do botão de excluir para tornar o item a **roupa padrão** do card. Só uma roupa pode ser o padrão; marcar outra com a estrela transfere o padrão para ela.
10. Clique em **Salvar**.

Para copiar um guarda-roupa para outro card, abra o menu **⋯** ao lado do título **Guarda-roupa**. **Exportar JSON** salva as roupas e transformações deste card em um arquivo JSON (**Exportar JSON com N imagens** também inclui suas imagens). **Importar arquivo JSON…** lê um arquivo de guarda-roupa do Marinara ou do Slurp, e **Colar JSON…** aceita o JSON que você colar. Nos dois casos, uma lista abre na própria seção Guarda-roupa para você escolher quais itens adicionar. Clique em **Salvar** depois.

**Complete um item com a varinha**: a varinha no fim da linha **Prosa** e **Tags de imagem** de um item aberto reescreve esse item; ela nunca cria outro. Crie um item, esboce alguns detalhes, como o nome `outfit a for beach` e uma linha de prosa, e clique na varinha. Em **Prosa**, ela escreve o nome, a **Descrição** e a prosa a partir do que o item já tem, usando a **Descrição** e a **Aparência** do card como referência. Uma roupa recebe apenas o que é vestido e carregado; uma transformação recebe o visual alterado inteiro. Um nome que já parece definitivo, como `Beach bikini set`, é mantido; um nome provisório é substituído. Em **Tags de imagem**, ela escreve as tags do item: tags de vestuário para uma roupa, pois as tags do próprio card já cobrem o corpo, e o visual inteiro para uma transformação, cujas tags substituem as do card. Tags existentes que o texto do item não explica, como um gatilho de LoRA, ficam primeiro, e as **Tags a evitar** não mudam. Ela usa a mesma conexão da varinha do card (veja [Escreva um campo do card com a varinha](#write-a-card-field-with-the-wand)) e muda apenas o rascunho não salvo. Se você editar esses campos enquanto ela trabalha ou trocar de card, o resultado atrasado não sobrescreve seu trabalho.

**Gere uma imagem de um item**: em **Imagens** de um item, clique em **Gerar com IA**. O gerador do avatar abre, com enquadramento da cabeça aos pés para mostrar a roupa inteira. O prompt é preenchido como seria enviado por um chat que usasse apenas esse item: **Aparência** seguida da roupa, ou apenas a transformação, como tags de imagem quando o card as usa, com suas tags a evitar. O avatar do card é oferecido como referência de semelhança. Clique em **Add to Pictures** (adicionar às imagens) para adicionar o resultado às imagens do item, onde você pode dar uma legenda a ele ou marcar **Avatar enquanto estiver em uso**.

**A roupa padrão** é o que o personagem usa em um chat que não escolhe nenhuma roupa, como as roupas habituais dele. Ela funciona como uma roupa escolhida: a IA a lê depois da Aparência, e suas tags de imagem, pasta de sprites e imagens de referência são usadas. Mas ela é discreta: uma roupa escolhida também é repetida para a IA depois do histórico do chat para o narrador não esquecê-la; a padrão não, para que a história possa mudar as roupas livremente. Escolher outra roupa em um chat a substitui; escolher **Padrão (nome)** de novo a traz de volta. **Nenhuma** remove a roupa por completo, inclusive a padrão, então o chat lê a Aparência do card como está escrita. Uma transformação em uso com prosa também remove a padrão, pois traz seu próprio visual, com ou sem roupas. O menu também lista a roupa padrão pelo próprio nome: escolhê-la ali faz com que ela seja usada como uma roupa completa, com lembrete, e continue em uso sob qualquer transformação.

**Tags de palavra-chave** trazem à tona roupas e transformações que o personagem tem, mas não está usando, quando a história se aproxima delas. Quando uma das duas últimas mensagens menciona uma palavra-chave (como palavra inteira, sem diferenciar maiúsculas de minúsculas), a nota `<current_wardrobe>` lista esse item com sua descrição, como `Saved outfits Miyu owns that fit the scene, to use only if the story calls for a change` ou `Forms Miyu can take that fit the scene, to use only if the story calls for one`. Ela lista no máximo três itens por personagem a cada turno; quando mais itens correspondem, como várias roupas `casual`, eles se alternam. Itens já em uso nunca são listados, e as próprias tags nunca chegam à IA.

Para escolher o que um personagem usa em um chat, abra **Configurações do chat** e expanda **Guarda-roupa**. Cada personagem e a persona que tenham itens no guarda-roupa recebem um menu **Roupa**, e um menu **Forma** quando o card tem uma transformação. Escolha **Nenhuma** para tirar a roupa, ou **Original** para remover a transformação. Quando o card tem uma roupa padrão, o menu também tem **Padrão (nome)**, que é o que um chat usa até você escolher outra coisa, e lista a mesma roupa pelo nome como uma escolha completa. Enquanto uma transformação com prosa estiver escolhida, o menu começa em **Nenhuma**, pois a transformação remove a roupa padrão discreta. Cada menu limpa apenas sua própria escolha, então o card volta ao que está escrito quando ambas são limpas. A escolha fica salva no chat, não no card, e vale a partir da próxima resposta.

O Character Tracker pode mudar a roupa e a forma por você. Ative **Mudar roupas e formas conforme a história** nas configurações de **Guarda-roupa** dele. Quando uma resposta faz um personagem trocar de roupa ou se transformar, o tracker escolhe a roupa ou forma correspondente do guarda-roupa daquele personagem, e uma nota curta informa o que mudou. Ele também pode tirar uma roupa, para usar uma que nenhum item descreve (um roupão depois do banho): nesse caso, o personagem usa o que o tracker escreve no campo **Roupa** dele, sem usar também a roupa padrão. Mencionar a roupa padrão pelo nome a traz de volta discretamente ou, sobre uma transformação com prosa, a define como uma escolha. Encerrar uma transformação traz de volta a forma original. Ele nunca muda a persona: para isso, ative a mesma configuração em **Persona Stats**, que passa a mudar a roupa e a forma da persona da mesma maneira. Uma persona que também seja um dos personagens do chat fica a cargo do Character Tracker. Um nome que não corresponde a nenhum item mantém a escolha como está. Trave o campo **Roupa** de um personagem no tracker para manter a roupa dele, ou o campo **Aparência** para manter a forma. O narrador vê a nova roupa a partir da próxima resposta. Um swipe ou uma resposta regenerada não desfaz a mudança; escolha a roupa de novo em **Guarda-roupa** se quiser recuperá-la.

Como os prompts de imagem usam os itens:

- Quando o card usa **Tags de imagem**, as tags marcadas de uma roupa vêm depois delas. Sem tags marcadas, a prosa da roupa é adicionada no lugar delas. Suas **Tags a evitar** são acrescentadas às do card.
- As tags marcadas e as tags a evitar de uma transformação substituem as do card. Sem elas, os prompts de imagem usam a prosa da transformação, nunca as tags do card. Uma transformação sem prosa nem tags marcadas mantém as tags do card.
- O que a cena descreve, inclusive a linha de roupa do Character Tracker, continua tendo prioridade sobre o guarda-roupa.

Como os sprites usam os itens: enquanto um chat usa um item com pasta de sprites, o chat mostra os sprites dessa pasta e os da pasta do outro tipo (expressões ou corpo inteiro) com o mesmo nome, assim que o item entra em uso. O **Expression Engine** também escolhe entre eles. Para uma roupa, uma expressão que falta na pasta vem dos sprites sem pasta ou, se não houver, de outra pasta. Uma transformação mostra apenas os sprites da própria pasta; só quando ela não tem rostos, ou não tem sprites de corpo inteiro, eles vêm do restante. Com uma transformação e uma roupa em uso, a pasta da transformação tem prioridade. Uma pasta excluída conta como nenhuma. Um avatar 2D montado com sprites segue a mesma pasta, e uma configuração PNGTuber salva mostra a versão de cada rosto dessa pasta quando ela existe.

Como o narrador usa os itens: em um chat em que algum item está em uso, o prompt termina com uma nota curta `<current_wardrobe>` depois do histórico do chat. Ela apresenta cada transformação e roupa em uso em uma linha curta, com a descrição ou o começo da prosa (como `Raven has taken the "Possessed" form: white hair, red glowing eyes, horns, dark aura.`), para os personagens e a persona, e diz que uma forma muda a aparência do personagem e uma roupa substitui as roupas presentes nela. O visual completo continua em Aparência. Os itens mencionados por **Tags de palavra-chave** vêm depois. Chats sem itens em uso e sem correspondências de palavras-chave não recebem essa nota. Para colocar a nota em outro lugar no Roleplay, adicione um marcador **Guarda-roupa atual** ao seu [preset](../prompts/presets.md) e arraste-o até lá; oculte o marcador para deixar a nota de fora.

Enquanto um item não está em uso, sua pasta fica fora das escolhas simples do Expression Engine: um simples `neutral` mostra seu `neutral` sem pasta, não o `neutral_white` da roupa. O mecanismo ainda vê esses sprites e pode escolher um pelo nome completo, e uma expressão que só aquela pasta tem continua sendo usada. Pastas sem vínculo com nenhum item funcionam como antes. Em **Imagens › Sprites**, uma pasta vinculada mostra uma etiqueta como **Roupa · White Raven**; clique nela para abrir esse item no Guarda-roupa. De volta ao item, **Mostrar White Raven em Sprites**, abaixo do seletor de pasta, abre a pasta.

Como as imagens de referência usam os itens: com **Enviar referências de avatar** ativado, o Illustrator, as selfies e os clipes (exceto um clipe que começa pelo avatar) enviam as imagens de referência de uma roupa em uso depois do avatar ou da Ficha de personagem, e a primeira imagem de referência de uma transformação em uso no lugar deles. Uma imagem com **Referência para geração de imagens** desativado nunca é enviada (veja abaixo). Para o Illustrator, elas seguem **Enviar imagens de referência para**, então o escritor de prompts dele também pode vê-las (veja [Illustrator](../media/illustrator-agent.md)); as selfies sempre as enviam ao modelo de imagem, como o avatar. A própria imagem de cada personagem vem primeiro; as imagens de roupa preenchem os espaços restantes. Um serviço de imagem que começa a imagem a partir da primeira referência, como Stability AI, recebe apenas a primeira imagem de referência de uma transformação. Um clipe cujo primeiro quadro é o avatar não envia imagens do guarda-roupa: ele começa pelo avatar, ou por um sprite se não houver avatar. Regenerar uma imagem envia as mesmas imagens de novo, na medida em que a conexão usada para regenerar as aceita: uma que começa pela primeira referência recebe apenas as imagens da transformação. Cards exportados levam as imagens. No NovelAI V5, marque **Só a roupa** abaixo de uma imagem de roupa quando outra pessoa veste as roupas nela: o NovelAI usa as roupas, não o rosto daquela pessoa (veja [Provedores de imagem](../media/image-providers.md)).

**Uma imagem como avatar**: abra **Imagens** de uma roupa ou transformação. Você também pode clicar na imagem redonda na linha do item para abrir essa aba. Abaixo de uma imagem, marque **Avatar enquanto estiver em uso**. Para enquadrá-la como um avatar, clique em **Ajustar recorte**. Em um chat que usa o item, essa imagem substitui o avatar do personagem ou da persona. Ela aparece ao lado das mensagens (inclusive as antigas), no cabeçalho do chat e nos retratos do tracker. O card mantém o próprio avatar: a biblioteca mostra o normal, e cada outro chat segue suas próprias escolhas de guarda-roupa. Uma transformação em uso tem prioridade. Ela mostra a própria imagem marcada, ou o avatar normal se não tiver uma, mesmo quando a roupa sob ela tem uma. Algumas coisas ainda têm prioridade. É o caso dos sprites de expressão, onde eles substituem avatares (**Avatares de expressão**, **Usar sprites de expressão nos retratos dos trackers**). Também é o caso de um retrato de cena definido no tracker. A lista de chats e as notificações mantêm o avatar normal.

**Avatar ou referência, por imagem**: cada imagem também tem **Referência para geração de imagens**, ativado por padrão. Desmarque essa opção em uma imagem que deve servir apenas como avatar: assim ela nunca vai para a geração de imagens. As duas opções são independentes, então um retrato simples pode ser o avatar enquanto uma ficha de personagem com várias vistas é a referência. Para uma transformação, a primeira imagem dela marcada como referência é a que substitui o avatar ou a Ficha de personagem na geração de imagens.

Como as tags são usadas: elas identificam os itens para você e para os agentes (não mudam a ordem), e nunca são enviadas à IA nem aos prompts de imagem. Um item recolhido mostra as tags abaixo do nome. Um item aceita até 20 tags de até 40 caracteres; uma tag que só difere de uma existente pelas maiúsculas e minúsculas é descartada. Pacotes de agentes podem listar itens com suas tags e escolher um pela tag, como uma roupa com a tag `date`, e podem mudar as tags de um item sem tocar no restante do card. A **Professor Mari** também pode lê-las e escrevê-las.

Presets podem colocar a roupa separadamente com `{{outfit}}` e `{{personaOutfit}}`. Elas ficam vazias quando nada está em uso. Aparência já inclui a roupa, então a maioria dos presets não precisa de nenhuma das duas.

Para remover um item, clique no botão de lixeira dele, confirme com **Excluir** e depois clique em **Salvar**. Os chats que o escolheram deixam de usá-lo; a outra escolha deles continua.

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

Em um chat de Roleplay, um agente opcional pode sugerir pequenas edições nos campos do card com base na cena. A janela **Review Character Card Updates** abre para você decidir o que fica. Para cada edição proposta:

- **Aprovar** aplica a edição e acrescenta uma entrada ao histórico de versões. O número de versão continua como está.
- **Regenerate** pede ao agente que tente de novo.
- **Reject** descarta a edição.

Se o texto mudou depois que a proposta foi feita, o aplicativo avisa antes de deixar você forçar a edição. Para ativar ou desativar esses agentes, veja [Agentes: ajudantes de IA para os seus chats](../agents/agents-overview.md).

## Se não funcionou

- **A varinha não faz nada ou falha.** Confira se você tem uma conexão de texto que funcione. O seu rascunho nunca é sobrescrito quando há falha.
- **Não aparece o botão de avatar por IA.** Adicione primeiro uma conexão de geração de imagens.
- **A Professor Mari não pode ser excluída.** Ela é uma personagem embutida que Marinara restaura a cada inicialização. Veja [Professor Mari, a assistente dentro do aplicativo](../home/professor-mari.md).

## Guias relacionados

- [Personas](personas.md)
- [Importar e exportar cards de personagem](import-export.md)
- [Organizando a biblioteca de personagens](library-organization.md)
