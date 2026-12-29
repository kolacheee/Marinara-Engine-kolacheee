# Galerias de personagem e de persona

A **Galeria**, parte da aba **Imagens** dos editores de personagem e de persona, armazena imagens e vídeos junto de um personagem ou de uma persona, para que não sejam excluídos quando você excluir chats. Use a aba para fichas de referência, variações de roupa e pacotes de imagens importados. Você também pode criar novas imagens com IA e marcar uma imagem da galeria como emoji personalizado, sticker (figurinha) ou plano de fundo que acompanha o personagem em todos os chats.

## Encontre a Galeria

Todo personagem e toda persona tem a própria galeria. Abra o personagem no Character Editor (editor de personagem) ou a persona no Persona Editor (editor de persona), clique na aba **Imagens** e depois em **Galeria**, no topo dela. A galeria de um personagem tem o título **Galeria do personagem**, e a de uma persona, **Galeria da persona**. As duas funcionam do mesmo jeito.

A galeria tem duas sub-abas:

- **Images** guarda as imagens que você envia.
- **Videos** guarda os vídeos que você envia, mais os vídeos de cena e os trechos de chamada de vídeo ligados a este personagem.

A galeria do próprio chat é outra coisa. Ela guarda as ilustrações de cena e os anexos gerados daquele chat. Deixe lá a arte temporária de cena e aqui a arte que você quer manter por mais tempo.

### Adicionar imagens

1. Abra **Imagens → Galeria** e selecione **Imagens**.
2. Arraste os arquivos de imagem para **Enviar imagens do personagem** ou clique nessa caixa para escolher os arquivos. Em uma persona, a caixa mostra **Enviar imagens da persona**.
3. Espere o upload terminar. As novas imagens aparecem na grade.

Clique em uma imagem para vê-la maior. Cada miniatura tem um controle de download e um de exclusão.

### Adicionar vídeos

1. Abra **Imagens → Galeria** e selecione **Vídeos**.
2. Arraste os arquivos de vídeo para **Enviar vídeos do personagem** ou clique nessa caixa para escolher os arquivos. Em uma persona, a caixa mostra **Enviar vídeos da persona**.
3. Espere o upload terminar.

Os tipos compatíveis são MP4, WebM e MOV. Os vídeos mais recentes aparecem primeiro. Para ver quais vídeos de cena e trechos aparecem para cada personagem, veja [Quais vídeos aparecem na lista](#which-videos-are-listed).

## Criar imagens com IA

**Gerar com IA** na Galeria cria novas imagens para este personagem ou esta persona com a sua conexão de geração de imagens. Escolha o que criar em **Tipo**:

| Tipo | O que você recebe |
| --- | --- |
| **Ficha de personagem** | Uma ficha de referência, salva do mesmo jeito que na seção **Ficha de personagem**. |
| **Plano de fundo** | Uma imagem larga de um lugar, a partir do cenário do card. Ela é salva na Galeria e marcada como plano de fundo do chat. |
| **Folha de figurinhas** | Uma imagem com vários stickers, recortada em uma imagem por sticker. |
| **Folha de emojis** | O mesmo, como pequenos emojis de rosto. |

Antes de começar: adicione uma conexão de geração de imagens.

1. Abra **Imagens → Galeria** e clique em **Gerar com IA**.
2. Escolha um **Tipo** e edite o prompt se quiser outro visual ou lugar. A linha **Estilo** abaixo do modelo de imagem mostra o estilo de arte que a imagem terá. Selecione **Alterar** para usar outro estilo só nesta imagem. Veja [Estilo para uma imagem](../media/style-profiles.md#style-for-one-picture). Quando o modelo consegue trabalhar a partir de imagens, **Referências** guarda as imagens enviadas a ele. Veja [Escolher imagens de referência](#choose-reference-pictures).
3. Para uma folha de stickers ou emojis, liste os nomes em **Figurinhas a desenhar** ou **Emojis a desenhar**, separados por vírgulas. Cabem até 16 em uma folha.
4. Figurinhas e emojis podem ser desenhados a partir do avatar ou da [ficha de personagem](sprites.md#character-sheet): marque a caixa da imagem que você quer.
5. Clique em **Gerar**.
6. Clique em **Save as Background** (salvar como plano de fundo), **Save Stickers** (salvar stickers) ou **Save Emoji** (salvar emojis), ou em **Salvar como ficha de personagem**.

<a id="choose-reference-pictures"></a>

### Escolher imagens de referência

A linha **Referências** fica nesta janela e no gerador de sprites. Ela começa com o avatar ou a ficha visual do personagem quando o tipo de imagem os usa.

1. Clique em **Add** (adicionar). Escolha imagens em **Galeria** ou arquivos em **Dispositivo**. Você também pode soltar imagens em qualquer lugar da janela.
2. Diga para que serve cada imagem: **Semelhança**, **Roupa**, **Pose**, **Local**, **Estilo** ou **Outro**. Marinara acrescenta isso ao prompt, como em "Picture 2: outfit to wear".
3. Arraste as imagens para mudar a ordem.

Um modelo só aceita uma certa quantidade de imagens. As que passam do limite ficam marcadas com **Não enviada**. Arraste uma para o começo para enviá-la, ou clique em **Remover excedentes**. Um modelo que desenha só a partir do prompt avisa isso e mantém as suas escolhas, caso você troque de modelo.

### Corrigir o recorte de uma folha

Depois que uma folha de stickers ou emojis é gerada, cada sticker é encontrado pelo contorno, o fundo verde é removido e ele aparece em uma miniatura própria com o nome. Em um modelo que desenha imagens transparentes (veja [Fundos transparentes](../media/image-providers.md#transparent-backgrounds)), a folha é solicitada com fundo transparente, usando o verde apenas como alternativa, e uma folha que chega transparente mantém as bordas como foram desenhadas. Os stickers salvos têm no máximo 512 por 512 pixels e os emojis, no máximo 256 por 256, e cada um recebe uma tag com o nome.

- Clique em uma miniatura para mantê-la ou pulá-la. As miniaturas puladas não são salvas.
- Edite o nome abaixo de uma miniatura para renomeá-la.
- Clique em **Recortar de novo com uma caixa** em uma miniatura para colocar uma caixa na folha inteira. Arraste a caixa, puxe os cantos ou desenhe uma nova caixa ao redor do sticker, e clique em **Usar esta caixa**.
- Clique em **Adicionar figurinha** ou **Adicionar emoji** para recortar um que não foi encontrado.
- Clique em **Recortar de novo** para recomeçar o recorte e desfazer as suas caixas.

### Escrever o prompt inteiro por conta própria

O prompt enviado ao modelo de imagem é montado a partir dos campos da caixa de diálogo. Para mudar tudo, por exemplo para pedir stickers de coisas de que o personagem gosta e não só do personagem, clique em **Editar prompt completo**. Ele é enviado exatamente como você escreve. Mudanças nos outros campos só entram quando você clica em **Recriar**, que também substitui as suas edições. Clique no botão de fechar ao lado de **Recriar** para voltar ao prompt montado.

## Marcar uma imagem da galeria como emoji ou sticker personalizado

O emoji personalizado é uma imagem pequena no meio do texto, escrita como `:name:`. O sticker é uma imagem maior, em bloco, escrita como `sticker:name:`. Os dois só funcionam em chats do Conversation Mode, o modo parecido com um aplicativo de mensagens.

1. Abra **Imagens → Galeria** e selecione **Imagens**.
2. Clique no pequeno botão de tag no canto superior esquerdo da imagem (dica **Tag as emoji or sticker**).
3. Clique em **Make emoji** ou em **Make sticker**.
4. Na caixa de diálogo **Custom Emoji** ou **Custom Sticker**, digite um nome e confirme.

O nome usa de 1 a 32 letras minúsculas, números e sublinhados. Os outros caracteres são convertidos para você, então "Big Grin" vira `big_grin`.

Se não funcionou: a imagem de um emoji não pode passar de 256 por 256 pixels, e a de um sticker não pode passar de 512 por 512. Se a imagem for grande demais, aparece um erro e nada é marcado.

### Gerenciar uma imagem marcada

Depois que a imagem é marcada, o botão sobreposto mostra o nome. Clique nele para ver mais opções:

- **Rename** muda o nome.
- **Switch to sticker** ou **Switch to emoji** muda o tipo. O limite de tamanho do novo tipo é conferido, então um sticker maior que 256 por 256 pixels não pode virar emoji. Aparece um erro e o tipo continua o mesmo.
- **Remove emoji** ou **Remove sticker** tira a marcação da imagem. A imagem continua na galeria.

Um emoji ou sticker marcado na galeria vale só para aquele personagem ou aquela persona, nos chats do Conversation Mode que o incluem. Isso é separado dos conjuntos globais de emojis e stickers do campo de escrita da mensagem. Se um nome da galeria for igual a um nome global, a versão da galeria prevalece naquele chat. Marinara não verifica se os nomes são únicos, então escolha um nome distinto para cada imagem.

## Usar uma imagem da galeria como plano de fundo

Uma imagem marcada como plano de fundo aparece em todos os chats dos quais o personagem (ou a persona) participa, pronta para ser escolhida, e pode representar um lugar como o quarto dele.

1. Abra **Imagens → Galeria** e selecione **Imagens**.
2. Clique no botão de tag no canto superior esquerdo da imagem e escolha **Usar como plano de fundo**.
3. Digite os lugares que ela mostra, separados por vírgulas, como `{{char}}'s bedroom, {{char}}'s room`, ou deixe o campo vazio. Na galeria de uma persona, use `{{user}}`.

O botão passa a mostrar **Plano de fundo:** com os lugares. Clique nele para **Editar lugares** ou **Remover tag de plano de fundo**. Veja como essas imagens aparecem nos chats em [Planos de fundo que acompanham um personagem](../roleplay/backgrounds.md#backgrounds-that-follow-a-character).

As imagens criadas em um chat podem ser movidas para cá a partir da Galeria do chat com o botão de pessoa. Veja [A galeria do chat](../chats/chat-gallery.md#per-image-actions).

Exportar como **Marinara Native** mantém todas as marcações (emoji, sticker e plano de fundo) junto com a galeria.

<a id="describe-pictures"></a>

## Descrever imagens

Qualquer imagem da galeria pode ter uma descrição curta do que mostra. Os chats de Conversation usam as descrições dos emojis e stickers marcados para escolher quais oferecer (veja [Descreva emojis e stickers](../conversation/emoji-stickers-gifs.md#describe-emojis-and-stickers)). A descrição é salva com a imagem e incluída em uma exportação **Marinara Native**.

- Para escrever uma, clique no botão de tag no canto superior esquerdo da imagem e escolha **Adicionar descrição**, ou **Editar descrição** para alterá-la.
- Para a IA escrever as descrições, clique em **Selecionar imagens**, escolha as imagens e clique em **Descrever com IA**. O modelo de **Leitura de imagens** examina cada uma e escreve uma descrição curta. Se algumas já tiverem descrição, escolha descrever só as que estão sem descrição ou todas de novo.

Antes de começar: as descrições por IA precisam de um modelo que leia imagens. Marinara usa o modelo de **Leitura de imagens** se você definir um em **Nos bastidores** nas configurações da conexão; caso contrário, usa o modelo dos agentes. São enviadas até 8 imagens por vez, então uma seleção grande demora um pouco.

A galeria do próprio chat tem o mesmo **Descrever com IA** no modo de seleção.

<a id="reuse-a-gallery-image-in-messages-and-greetings"></a>

## Reutilizar uma imagem da galeria em mensagens e saudações

Qualquer imagem da galeria de um personagem pode aparecer dentro do texto do chat: em uma saudação, em uma mensagem de exemplo ou em uma mensagem que o personagem envia. Passe o mouse sobre uma imagem da galeria e clique em **Copy image reference** (o ícone de link). Isso copia um trecho de Markdown para colar onde o personagem fala:

```text
![sunset selfie](card://self/gallery/k3m2xq7.png)
```

`self` significa o personagem que está falando aquela mensagem. Quando a mensagem aparece, Marinara troca `self` por esse personagem e carrega a imagem da galeria dele.

Funciona em:

- **First Message**, **Saudações alternativas** e **Example Dialogue** no card de personagem. A pré-visualização de Markdown do campo mostra a imagem enquanto você edita.
- Qualquer mensagem que um personagem envia, no Roleplay e no modo Conversation.
- Chats em grupo. Em uma resposta com vários falantes, `self` é resolvido para cada falante. Se a galeria do falante não tiver o arquivo, Marinara procura nos outros personagens do chat, na ordem do chat. Se dois personagens tiverem o mesmo nome de arquivo, a imagem do próprio falante prevalece.

Não funciona em:

- **As suas próprias mensagens**. Elas não têm personagem falante, então uma referência `self` aparece como imagem quebrada. Para publicar você mesmo a imagem de um personagem, use a inserção do navegador de recursos do chat, que escreve a forma completa `card://characters/<id>/...`.
- **Mensagens do sistema**. Elas não mostram imagens de Markdown, então a referência aparece como texto.
- **Galerias de persona**. As suas mensagens não têm falante, então use a forma de persona `card://personas/<id>/gallery/<file>`.

Um link completo contém o id interno do personagem, e os ids são gerados de novo quando um personagem é importado, então os links completos quebram para qualquer pessoa com quem você compartilhe o personagem. A forma `self` não contém id. Ela sobrevive a uma exportação e importação **Marinara Native**, porque as imagens da galeria viajam dentro da exportação com os nomes dos arquivos. As exportações **Compatible PNG Card** e **Compatible JSON** não incluem a galeria, então nenhuma referência de galeria funciona depois de um compartilhamento desse jeito. Use **Marinara Native** quando um personagem usar imagens da galeria.

<a id="save-web-images-from-greetings"></a>

### Salvar imagens da web das saudações

Muitos cards mostram imagens de outros sites nas saudações, e esses links podem quebrar. Quando **First Message** ou **Saudações alternativas** mostram imagens da web, **Diálogo e saudações** tem um botão **Save images locally** (salvar imagens localmente).

1. Abra a aba **Card** e encontre **Diálogo e saudações**.
2. Clique em **Save images locally**. Marinara baixa as imagens para a galeria e troca cada link por uma referência `card://self/gallery/...`.
3. Clique em **Save** (salvar) para manter os novos links.

Nada é baixado até você clicar no botão. Só são salvas imagens PNG, JPEG, GIF e WebP de até 10 MB e 40 megapixels. Links para o seu próprio computador ou para a sua rede doméstica são recusados. Uma imagem que não pode ser salva mantém o link da web, e um aviso explica o motivo.

**Restore web links** (restaurar links da web) devolve os links originais às saudações. As cópias salvas ficam na galeria até você excluí-las. Imagens de lorebooks não estão incluídas.

<a id="which-videos-are-listed"></a>

## Quais vídeos aparecem na lista

A sub-aba **Videos** lista os vídeos de cena gerados em chats com este personagem e os trechos de chamada de vídeo. As galerias que listam um vídeo dependem da origem do vídeo:

- Uma mensagem de vídeo do Conversation aparece na lista dos personagens que ela mostra: o que a enviou e qualquer um que ela cite pelo nome. Basta o primeiro nome quando ninguém mais no chat tem o mesmo, desde que ele esteja escrito com letra maiúscula. Todos do chat entram quando o texto pede uma foto ou selfie em grupo. Nomes entre aspas não contam.
- A galeria da sua persona só lista um trecho quando ele cita a sua persona.
- Os vídeos mais antigos, e os vídeos de chats de Roleplay e Game Mode, aparecem para todos os personagens e para a persona do chat deles.

## Guias relacionados

- [Criando e editando personagens](creating-and-editing-characters.md)
- [Personas](personas.md)
- [Emojis, stickers e GIFs personalizados](../conversation/emoji-stickers-gifs.md)
- [Planos de fundo que acompanham a história](../roleplay/backgrounds.md)
- [A galeria do chat](../chats/chat-gallery.md)
