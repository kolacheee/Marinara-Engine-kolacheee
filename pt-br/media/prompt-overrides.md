# Prompt Overrides para imagem e vídeo

Quando Marinara cria uma imagem ou um clipe de vídeo, escreve um prompt para o modelo de imagem ou vídeo a partir de um modelo de texto. As substituições de prompt permitem editar esses modelos de texto para mudar como retratos, selfies, sprites, arte de cena, storyboards ou clipes de vídeo são descritos ao modelo.

Esses modelos de texto afetam só imagens e vídeo. Para mudar o que é enviado ao modelo de chat, edite um preset: veja [Editor de presets e gerenciador de prompts](../prompts/presets.md).

Um sprite é uma arte do personagem, como uma expressão ou uma pose. Um storyboard é um conjunto de quadros ilustrados de um turno do Game Mode ou de um episódio de Roleplay concluído.

Antes de começar: os Prompt Overrides só importam para os recursos que geram imagens ou vídeos, e esses recursos precisam antes de uma conexão de geração de imagens ou de vídeos. Sem ela, o modelo de prompt nunca é usado. Veja [Provedores de geração de imagens e configuração](image-providers.md) e [Geração de vídeo de cena](scene-video.md).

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

Clique em **Reset to default** (restaurar o padrão). Se houver uma substituição salva, Marinara pede que você confirme. A etiqueta volta para **Default**.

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

**Character Avatar Portrait** e **Wardrobe Outfit Picture** são o prompt de imagem ao qual as tags do seu perfil de estilo são adicionadas. `${appearance}` é a aparência informada na janela **Generate with AI**. Para um item do guarda-roupa, é o personagem usando o item. Marinara só envia a aparência se o seu modelo contiver `${appearance}`. O texto embutido depende da **Prompt grammar** (gramática do prompt) do seu perfil de estilo de imagem. Com **Natural language** ou **Hybrid**, e com o perfil de estilo **Off** (desativado), é uma frase. Com **Tags** ou **Danbooru tags**, são tags. Quando o perfil já tem as próprias tags de avatar, o modelo de avatar embutido para uma gramática de tags contém só `${appearance}`. Um modelo que você salva é enviado como você o escreveu, seja qual for a gramática. As tags que o seu perfil de estilo já adiciona, como `upper body`, não são enviadas duas vezes. Veja [Perfis de estilo de imagem](style-profiles.md).

O modelo **Full-Body Sprite Framing** pode ser salvo em branco. Se o enquadramento estiver em branco, Marinara não acrescenta texto de enquadramento depois do prompt do sprite. As tags negativas de corpo inteiro, como `cropped legs`, continuam.

## Guias relacionados

- [Provedores de geração de imagens e configuração](image-providers.md)
- [Geração de vídeo de cena](scene-video.md)
- [Perfis de estilo de imagem](style-profiles.md)
- [Configurações do Noodle e transferência para os chats](../agents/noodle-settings.md)
- [Editor de presets e gerenciador de prompts](../prompts/presets.md)
- [Parâmetros de geração](../prompts/generation-parameters.md)
