# Selfies

Uma selfie é uma imagem que um personagem gera de si mesmo e envia em um chat de Conversation, como uma foto compartilhada em um aplicativo de mensagens. Você também pode pedir uma à mão, de um personagem ou da sua persona. Este guia cobre como ativar as selfies, escolher a aparência delas, pedir uma à mão e as mensagens em vídeo.

As selfies vêm do pacote opcional **Illustrator** e usam a geração de imagens. Cada selfie é uma requisição de imagem ao serviço que você escolhe, então elas só gastam algo depois que você as ativa. Elas são diferentes das imagens de cena no Roleplay e no Game Mode.

## Ative as selfies

Antes de começar: instale o **Illustrator** em **Biblioteca → Agentes** e adicione uma conexão de imagens, que é uma chave ou um endereço salvo de um serviço que cria imagens (veja [Provedores de geração de imagens e configuração](../media/image-providers.md)).

1. Abra um chat de Conversation e depois abra **Configurações do chat**.
2. Encontre a seção **Agents** e abra **Configurações do Illustrator**.
3. Ative **Selfies geradas**. As configurações de selfie aparecem abaixo dela.
4. Em **Selfie model**, escolha uma conexão de imagens ou deixe vazio para usar o modelo padrão de Imagens (**Conexões → Tarefas**).

Ativar **Selfies geradas** também ativa a chave geral **Commands** do chat.

Os personagens só enviam selfies quando há um modelo de imagens: **Selfie model** ou o modelo padrão de Imagens. Sem nenhum dos dois, as configurações mostram "Choose a Selfie Provider to let characters generate selfie images."

Se não funcionou: **Configurações do Illustrator** só aparece quando o Illustrator está instalado. Uma selfie também precisa do comando **Selfies** ativado (veja [Escolha quais Commands um personagem pode usar](getting-started.md#choose-which-commands-a-character-can-use)).

## Configurações de selfie

Todas elas ficam em **Configurações do Illustrator** e valem só para o chat atual.

- **Selfie model**: a conexão de imagens que desenha a imagem. O padrão é **Padrão de Imagens**: o modelo padrão de Imagens de **Conexões → Tarefas**. Sem um modelo padrão de Imagens, aparece **Nenhum (sem modelo padrão de Imagens)**.
- **Modelo de prompt**: o modelo de texto que escreve a descrição da imagem. O padrão é **Agent default**: o modelo próprio do Illustrator; na falta dele, o modelo de Agentes; e, na falta deste, o modelo do chat.
- **Estilo de imagem**: um conjunto salvo de palavras de estilo artístico, como "anime". O padrão é o estilo padrão de Style Profiles nas configurações avançadas. Veja [Perfis de estilo de imagem](../media/style-profiles.md).
- **Imagens por geração**: quantas variantes fazer para cada ilustração ou selfie.
- **Resolution**: o tamanho da imagem. Aparece quando as selfies têm um modelo de imagens. O padrão é 896x1152.
- **Enviar referências de avatar**: envia o avatar ou o sprite de quem está na selfie, inclusive o da sua persona, como imagem de referência. Desativado por padrão. Funciona só se o serviço de imagens aceita imagens de referência. Uma [ficha de personagem](../characters/sprites.md#character-sheet) com **Usar como referência para ilustrações** ativado vai no lugar do avatar, também quando esta configuração está desativada.
- **Anexar a aparência do card**: adiciona ao prompt o texto de **Aparência** de cada personagem ou persona na selfie. Desativada por padrão.

Opções de **Resolution**: 512x512, 512x768, 768x768, 768x1024, 896x1152 e 1024x1024. 896x1152 é um retrato alto que serve para a maioria das selfies.

**Enviar referências de avatar** e **Anexar a aparência do card** oferecem cada uma **Off**, **Images only**, **Videos only** e **Images and videos**.

Se o card ou a persona tem **Tags de imagem** em uso (a aba **Tags de imagem** de **Appearance** no editor, com **Usar nos prompts de imagem** marcado), Marinara envia essas tags no lugar da prosa de **Appearance**. Uma alternativa de Appearance ativa no chat usa as próprias tags ou prosa. Use quando **Appearance** é escrito para a história, não para imagens. Com **Anexar a aparência do card** ativado e apenas um personagem ou persona na selfie, as **Tags a evitar** desse personagem ou persona entram no prompt negativo. Uma selfie em grupo não as inclui.

Uma selfie que um personagem envia em uma resposta também leva as imagens em **Reference images** (imagens de referência) das entradas de lorebook ativas naquela resposta, quando o serviço de imagens aceita imagens de referência. Nenhuma configuração precisa ser ativada para isso. Stability AI, Arli AI, SD Web UI e Draw Things não recebem nenhuma, porque usariam a imagem da entrada como imagem inicial da selfie. Uma selfie que você pede manualmente não envia nenhuma.

<a id="ask-for-a-selfie-by-hand"></a>

## Peça uma selfie à mão

Digite `/selfie` na caixa de mensagem ou clique em **Selfie** na **Galeria** do chat. Cada selfie usa **Selfie model** e custa uma requisição de imagem.

1. Digite `/selfie`, depois quem aparece nela e o que a imagem deve mostrar:
   - `/selfie at the beach`: o primeiro personagem do chat, na praia.
   - `/selfie Emma at the beach`: a personagem Emma. O primeiro nome funciona quando apenas um personagem tem esse nome. Caso contrário, digite o nome completo.
   - `/selfie me in the rain`: a sua persona. `myself` e o nome da persona também funcionam.
   - `/selfie Emma with="James, me" at the beach`: uma selfie em grupo. Emma tira a selfie. James e você aparecem nela. Coloque `with=` depois do nome de quem tira a selfie. Você pode incluir até 6 pessoas, usando o nome completo, o primeiro nome quando for único ou `me`.
2. Clique em **Enviar** ou pressione <kbd>Enter</kbd> se **Enviar com Enter** estiver ativado para o modo do chat.
3. Se **Revisar prompts antes de enviar** estiver ativado (**Configurações → Mídia → Padrões de geração**), revise ou edite o prompt e clique em **Gerar**. Se você cancelar, nenhuma requisição de imagem é enviada.

A selfie chega como uma nova mensagem de quem aparece nela e é salva na Gallery. Sua própria selfie é publicada como sua mensagem e não pede uma resposta. Envie uma mensagem quando quiser que os personagens respondam. As respostas posteriores recebem uma nota curta sobre a imagem, como nas selfies que um personagem envia.

O modelo que escreve o prompt da imagem também acrescenta uma frase simples sobre o que ela mostra. Clique na imagem para ler essa frase acima do prompt. As respostas posteriores leem essa frase em vez do prompt. Se **Descrição automática de imagens** estiver ativada, elas leem a descrição do modelo de descrição de imagens. Se o modelo não escrever a frase, a imagem fica sem ela, e as respostas posteriores leem o início do prompt.

O modelo que escreve a descrição da imagem lê tantas mensagens recentes quanto o Illustrator lê para gerar uma imagem (**Agent Budget**). O texto que você digita depois do nome vai por último e orienta a imagem. Para incluir todos os personagens, peça uma selfie em grupo, por exemplo `/selfie me group selfie with everyone`. Você também aparece na sua própria selfie.

A opção **Selfie** no menu do botão de mais abre um formulário para o mesmo comando. Em **Who's in the picture** (quem aparece na imagem), escolha quantos personagens quiser e **Me**. O primeiro que você escolher envia a selfie, e os outros aparecem nela. O formulário mostra o comando que executa como `/selfie "Emma" with="James, me"`. Um personagem com vírgula ou aspas no nome pode enviar a selfie se você o escolher primeiro, mas não pode ser um dos outros, porque a lista `with="..."` não pode incluir esse nome; o formulário avisa isso. Repetir em `with=` o nome de quem envia não tem efeito.

Uma selfie em grupo é publicada por quem a tirou. O modelo que escreve a imagem recebe os nomes dos outros participantes, e cada um é desenhado a partir da própria aparência e imagem de referência, conforme as configurações **Enviar referências de avatar** e **Anexar a aparência do card**. As **Tags a evitar** deles ficam de fora. As respostas posteriores veem uma nota como `[Emma sent a selfie with James and Fel: …]`.

Um nome nunca corresponde a parte de uma palavra. Em `/selfie a cozy morning`, o texto inteiro descreve a imagem. Para garantir que um nome seja lido como nome, coloque-o entre aspas: `/selfie "Emma Frost" waving`.

Para usar a Galeria:

1. Abra **Configurações do chat** e expanda a seção **Gallery**.
2. Clique em **Selfie**. Com mais de um personagem, escolha quem a tira na lista ao lado do botão.
3. Espere enquanto o botão mostra **Gerando...**.

Você vê "Selfie gerada." e a imagem aparece no chat.

Se não funcionou: se a imagem for criada, mas não puder ser publicada, ela fica na Galeria e você vê "The selfie was saved to the Gallery." `/selfie me` precisa de uma persona escolhida para o chat.

## Como os personagens enviam selfies

Um personagem decide por conta própria quando enviar uma selfie. Você não digita nada. O Marinara gera a imagem e a publica, e as respostas seguintes recebem uma nota curta que a descreve.

Se o chat tiver [agentes personalizados](../agents/custom-agents.md) que rodam antes da resposta e acrescentam texto a ela (**Pre-Generation** com **Context Injection**), o modelo que escreve a descrição da imagem lê o que eles escreveram para aquela resposta. Assim, um agente que acompanha onde o personagem está e o que ele veste ou segura também influencia a imagem. Se houver divergência, vale a descrição da própria selfie. Uma selfie que você pede à mão não lê essas anotações.

Em um chat em grupo com **Trocas entre personagens** ativado (**Configurações do chat → Mensagens autônomas**), um personagem também pode tirar uma selfie com outros personagens do chat. A tag indica os nomes e todos aparecem na imagem. Se **Character exchanges** estiver desativado ou um nome não corresponder a um personagem do chat, só quem enviou a selfie aparece. Com **Character Exchanges** desativado, o mesmo vale quando o próprio personagem pede "uma selfie em grupo com todo mundo" na resposta dele. Quando você pede à mão, essa expressão continua incluindo todo o chat.

Se não funcionou: quando você vê o texto literal `[selfie...]` em uma mensagem, confira se o chat está em Conversation Mode, se **Commands** e **Selfies** estão ativados e se **Selfies geradas** está ativada e **Selfie model** ou o modelo padrão de Imagens está definido. Se a geração começa mas falha, leia o erro sobre a conexão de imagens.

## Faça uma selfie de novo

1. Clique em uma selfie no chat para abri-la.
2. Clique em **Regenerate image** (a seta circular ao lado do botão de alfinete).
3. Edite os prompts, se quiser, incluindo os **Character prompts**. Escolha um **Image model**, ou mantenha o **Chat's image provider**.
4. Clique em **Generate image**.

A imagem nova substitui a antiga na mensagem. A antiga continua na Gallery. Se você deixar o prompt como está, a imagem nova mantém a frase sobre o que mostra. Depois que você edita o prompt ou os **Prompts de personagem**, ou usa **Aplicar inpainting à imagem**, ela fica sem a frase. Cada tentativa é uma requisição de imagem. As imagens feitas antes de esta opção existir usam a conexão de selfie do chat, e os prompts negativo e de personagem delas não foram salvos.

<a id="video-messages"></a>

## Mensagens em vídeo

Um personagem pode enviar um vídeo curto. Instale o Illustrator primeiro. As selfies podem ficar desativadas.

Para pedir um você mesmo, digite `/video`, ou `/video Aster` para escolher um personagem. Ou clique em **Video** na **Gallery** do chat, que usa o personagem escolhido ali. O clipe chega como uma mensagem nova e toca no chat. Ele mostra o último momento da conversa: o modelo que o escreve lê tantas mensagens recentes quanto o Illustrator lê para uma imagem (o seu **Agent Budget**). Você também pode animar uma imagem da Gallery. O clipe continua essa imagem e se junta à resposta mais recente.

Se um clipe não puder ser adicionado ao chat, ele ainda fica salvo na aba **Videos** da Gallery. A galeria própria de um personagem lista um vídeo só quando o clipe mostra esse personagem (veja [Galerias de personagens e personas](../characters/galleries.md)).

### Configurações de vídeo

Abra **Configurações do chat → Agentes → Configurações do Illustrator**, **Video messages**.

- **Vídeos gerados**: deixa os personagens enviarem mensagens em vídeo por conta própria. Desativada por padrão nos chats novos, porque cada clipe é uma requisição de vídeo. Ela também aparece como **Videos** na lista de **Commands**.
- **Video Run Interval**: aparece quando **Vídeos gerados** está ativada. Quantas mensagens precisam passar entre os clipes. Defina **0** para interromper os clipes automáticos.
- **Video model**: a conexão de vídeo. **Default video provider** usa o seu padrão.
- **First frame**: a imagem de que o clipe parte (veja abaixo).

`/video` e o botão **Video** da Gallery funcionam de qualquer forma e ignoram o intervalo. Dar swipe em uma resposta que enviou um clipe deixa o novo swipe enviar o próprio. Em um chat em grupo, cada personagem pode enviar um clipe por resposta, até **Videos per reply** (3 por padrão) em **Configurações → Mídia → Geração de vídeo**.

Opções de **First frame**:

- **New selfie, or the avatar if no selfie provider** (padrão): uma selfie nova quando as selfies estão ativadas e têm um modelo de imagens, e caso contrário o avatar.
- **New selfie, then animate it**: sempre uma selfie nova, também salva na Gallery. Precisa das selfies ativadas e de um modelo de imagens.
- **Avatar or sprite**: o avatar, ou um sprite de corpo inteiro se não houver avatar.
- **Prompt only (no picture)**: nenhuma imagem. Alguns fluxos do ComfyUI falham sem uma. Se **Enviar referências de avatar** inclui vídeos, a opção passa a mostrar **Só o prompt (avatar de Enviar referências de avatar)** e parte do avatar.

Com **Revisar prompts antes de enviar** ativada, você revisa o prompt da selfie junto com o prompt do clipe.

As imagens em outros formatos, como WebP, são convertidas para o serviço de vídeo. Uma mensagem em vídeo é uma requisição de vídeo, mais uma requisição de imagem quando ela começa de uma selfie nova. O seu **Modelo de prompt** escreve o prompt do vídeo, e **Configurações → Mídia → Substituições de prompt → Mensagem de vídeo do Conversation** guarda as instruções dele.

## Referência: a tag de selfie

Os personagens pedem uma selfie com uma tag na resposta deles. Você nunca a digita. Ela se parece com `[selfie]`, opcionalmente com contexto:

```text
[selfie: context="standing beside the river at sunset"]
```

`[selfie: "standing beside the river"]` e `[selfie: standing beside the river]` também funcionam, em qualquer combinação de maiúsculas e minúsculas. O Marinara remove a tag e publica a imagem.

Com **Trocas entre personagens** ativado, uma marcação pode nomear os outros participantes, com `context` antes ou depois:

```text
[selfie: with="Starfire, Raven" context="the three of us on the rooftop"]
```

## Guias relacionados

- [Conversation Mode: primeiros passos](getting-started.md)
- [Provedores de geração de imagens e configuração](../media/image-providers.md)
- [Perfis de estilo de imagem](../media/style-profiles.md)
