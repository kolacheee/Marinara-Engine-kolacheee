# Prompt Overrides para imagem e vídeo

Os Prompt Overrides (substituições de prompt) são editores dos modelos de prompt que Marinara usa para escrever os prompts dos modelos de imagem e de vídeo. Use um deles para mudar como retratos, selfies, sprites, arte de cena, storyboards ou clipes de vídeo são descritos para o modelo.

Eles não mudam o prompt enviado ao seu modelo de chat. Para isso, use um preset. Veja [Editor de presets e gerenciador de prompts](presets.md) e [Parâmetros de geração](generation-parameters.md).

Um sprite é uma arte do personagem, como uma expressão ou uma pose. Um storyboard é um conjunto de quadros ilustrados de um turno do Game Mode ou de um episódio de Roleplay concluído.

Antes de começar: os Prompt Overrides só importam para os recursos que geram imagens ou vídeos, e esses recursos precisam antes de uma conexão de geração de imagens ou de vídeos. Sem ela, o modelo de prompt nunca é usado. Veja [Provedores de geração de imagens e configuração](../media/image-providers.md) e [Geração de vídeo de cena](../media/scene-video.md).

## Encontrar os editores

Os modelos de imagem e vídeo ficam em dois lugares:

| Onde | Modelos que ele cobre |
| --- | --- |
| **Biblioteca → Configurações de chat → Configurações de imagem → Prompts** | Selfies do Conversation, retratos de NPC do Game, arte de cena, prompts de storyboard, arte de locais do Maps, o modelo **Noodle Post Image**, as imagens de **Gerar com IA** dos editores e outros construtores de imagem. |
| **Configurações → Mídia → Substituições de prompt** (**Substituições de prompt de geração de vídeos**) | Vídeos de cena do Game e da galeria, mensagens de vídeo do Conversation, clipes de personagem das chamadas do Conversation, retratos animados de expressão. Até que o agente Illustrator seja instalado, a aba **Mídia** só oferece a opção de baixá-lo. |

## Editar um modelo

1. Abra um editor.
2. Escolha um modelo em **Registered prompt** (prompt registrado). A lista depende do editor.
3. Confira a etiqueta de status ao lado e leia a descrição curta abaixo do menu suspenso.
4. Em **Available variables** (variáveis disponíveis), clique em uma etiqueta de variável para inseri-la. As variáveis têm a forma `${charName}`.
5. Edite o texto na caixa **Template** (modelo).
6. Confira **Rendered preview** (prévia renderizada). A prévia preenche o seu modelo com valores de exemplo.
7. Corrija qualquer aviso **Unknown variables** (variáveis desconhecidas). Um nome que não esteja na lista **Available variables** não é preenchido.
8. Clique em **Save** (salvar).

Aparece "Prompt override saved", e a etiqueta muda para **Custom active**.

| Etiqueta de status | Significado |
| --- | --- |
| **Default** | Nenhum modelo próprio está salvo. |
| **Custom active** | O modelo que você salvou está em uso. |
| **Custom paused** | O modelo está salvo, mas desativado. |

## Manter um modelo sem usá-lo

Desative a opção **Apply this override** (aplicar esta substituição), abaixo da prévia. O texto de ajuda dela diz "Turn this off to keep the template saved without using it." Marinara continua usando o modelo embutido, e a etiqueta mostra **Custom paused**.

## Voltar ao modelo embutido

Clique em **Reset to Default** (restaurar o padrão). Se houver uma substituição salva, Marinara pede que você confirme. A etiqueta volta para **Default**.

## Modelos para os botões Gerar com IA dos editores

Os botões **Gerar com IA** dos editores de personagem, Persona, guarda-roupa, sprites e lorebooks usam cada um um modelo em **Modelos de prompt de imagem**:

| Botão | Modelo |
| --- | --- |
| Avatar → **Gerar com IA** | **Retrato de avatar de personagem** |
| **Guarda-roupa** → **Imagens** de um item → **Gerar com IA** | **Imagem de roupa do guarda-roupa** |
| **Ficha de personagem** → **Gerar com IA**, ou **Galeria** → **Gerar com IA** → **Ficha de personagem** | **Ficha de referência de personagem** |
| **Galeria** → **Gerar com IA** → **Plano de fundo** | **Plano de fundo da galeria de personagem** |
| **Galeria** → **Gerar com IA** → **Folha de stickers** | **Folha de stickers de personagem** |
| **Galeria** → **Gerar com IA** → **Folha de emojis** | **Folha de emojis de personagem** |
| Editor de lorebook → capa → **Gerar com IA** | **Capa de lorebook** |
| **Sprites** → **Corpo inteiro** → **Gerar sprites** | **Enquadramento de sprite de corpo inteiro**, acrescentado depois do modelo de sprite de corpo inteiro |

**Retrato de avatar de personagem** e **Imagem de roupa do guarda-roupa** são o prompt de imagem ao qual as tags do seu perfil de estilo são acrescentadas. `${appearance}` é a aparência na janela **Gerar com IA**. Para um item do guarda-roupa, é o personagem usando o item. Ela só é enviada onde o modelo tem `${appearance}`. O texto integrado depende da **Gramática do prompt** do perfil de estilo de imagem. Com **Linguagem natural** ou **Híbrida**, e com o perfil de estilo **Desativado**, é uma frase. Com **Tags** ou **Tags Danbooru**, são tags. Quando o perfil já tem tags próprias de avatar, o texto integrado do avatar ali é só `${appearance}`. Um modelo salvo é enviado como você o escreveu, qualquer que seja a gramática. Tags que o perfil de estilo já acrescenta, como `upper body`, não são enviadas duas vezes. Veja [Perfis de estilo de imagem](../media/style-profiles.md).

**Enquadramento de sprite de corpo inteiro** pode ser salvo em branco. Um enquadramento em branco não acrescenta nada depois do prompt do sprite. As tags negativas de corpo inteiro, como `cropped legs`, permanecem.

## Guias relacionados

- [Provedores de geração de imagens e configuração](../media/image-providers.md)
- [Geração de vídeo de cena](../media/scene-video.md)
- [Perfis de estilo de imagem](../media/style-profiles.md)
- [Configurações do Noodle e transferência para os chats](../agents/noodle-settings.md)
- [Editor de presets e gerenciador de prompts](presets.md)
- [Parâmetros de geração](generation-parameters.md)
