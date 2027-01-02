# Planos de fundo que acompanham a história

Um chat de Roleplay mostra uma imagem da cena inteira atrás das mensagens. Ela pode continuar a mesma ou mudar conforme a história avança: o agente **Background** escolhe entre as suas imagens, os locais que você fixa sempre mostram a própria imagem, e as imagens na galeria de um personagem acompanham esse personagem em todos os chats. Quando a imagem muda, Marinara faz uma transição suave da antiga para a nova.

Nada disso exige geração de imagens. Sem um modelo de imagens, você escolhe entre as imagens que envia e, sem nenhuma imagem, o plano de fundo é uma cor sólida.

## Visão geral dos planos de fundo

| Você quer | Use | Guia |
| --- | --- | --- |
| Uma imagem atrás deste chat | **Configurações do chat → Plano de fundo** | [Definir um plano de fundo para um chat só](#set-a-background-for-one-chat) |
| Que a imagem mude com a cena | O agente **Background** | [Deixar o agente Background escolher](#let-the-background-agent-pick) |
| Que um local tenha sempre a mesma aparência | Um local fixado | [Fixar um plano de fundo para um local](#pin-a-background-to-a-place) |
| O quarto de um personagem em todos os chats em que ele está | Um plano de fundo da galeria | [Planos de fundo que acompanham um personagem](#backgrounds-that-follow-a-character) |
| Imagens novas para novos lugares, climas e horas do dia | O agente **Illustrator** | [Fundos criados pelo Illustrator](../media/scene-backgrounds.md) |
| Enviar, marcar com tags e organizar as imagens, ou desfocá-las | A Biblioteca de planos de fundo | [Biblioteca de planos de fundo](../appearance/chat-backgrounds.md) |

Quando a história chega a um lugar, Marinara decide nesta ordem: um fundo fixado para aquele lugar neste chat, um fundo de galeria que nomeie o lugar e a escolha do agente Background. Lugares fixados e da galeria só trocam a imagem sozinhos quando Marinara sabe onde a história está, pela localização de **World State** ou por **World Maps**. Sem os dois, o agente Background ainda vê os fundos de galeria pelos lugares. Illustrator só pinta uma imagem nova quando nenhuma serve. Seja qual for a escolhida, sua versão de clima ou hora do dia aparece se a biblioteca tiver uma para o clima e a hora da história.

<a id="set-a-background-for-one-chat"></a>

## Definir um plano de fundo para um chat só

1. Abra o chat. Depois abra **Configurações do chat → Plano de fundo**.
2. Clique em uma imagem de **Recentes**, ou clique em **Navegar pela biblioteca** e escolha uma imagem.

A mudança vale só para esse chat. Para voltar ao padrão, clique no X (**Limpar a seleção**) da prévia. O seletor no fim de **Configurações → Aparência → Planos de fundo** faz o mesmo para o chat aberto. Ainda não tem imagens? Veja [Importar um plano de fundo](../appearance/chat-backgrounds.md#import-a-background).

## Como o clima e a hora mudam a imagem

O clima e a hora do dia da história podem mudar a cena de três formas. Elas funcionam juntas, e você pode usar qualquer uma sozinha.

| O que muda | O que você vê | Como ativar |
| --- | --- | --- |
| Clima em movimento | Chuva, neve, neblina, pétalas, estrelas ou uma lua desenhados sobre o fundo | **Efeitos de clima dinâmicos** em **Configurações → Aparência → Efeitos** (ativado por padrão) |
| A própria imagem | O mesmo lugar repintado na chuva, na neve, ao amanhecer ou à noite | **Versões climáticas dos planos de fundo** e **Versões de fundos por hora do dia** no cartão do Illustrator, ou [crie uma por conta própria](#make-a-weather-or-time-of-day-version-yourself) |
| O tema | As cores do próprio tema para o cenário e o clima | Um tema que estiliza o clima. Veja [O clima no seu tema](../appearance/theme-weather.md) |

O clima e a hora vêm do agente **World State**, ou do **World Maps** em um chat que o usa para o lugar. Uma versão que já está na sua biblioteca é mostrada sem custo. Ela não precisa de uma execução própria do agente nem de uma imagem nova.

<a id="set-the-weather-yourself"></a>

### Definir o clima por conta própria

Você não precisa de um agente para fazer chover:

1. Abra **Configurações do chat → Plano de fundo** em um chat de Roleplay.
2. Escolha um tipo em **Efeito de clima**, como **Chuva**, **Trovoada**, **Neve**, **Neblina**, **Flores caindo** ou **Aurora**. O clima começa imediatamente.
3. Para parar, escolha **Nenhum**.

Se o agente **World State** estiver ativado, ele substitui a sua escolha quando o clima da história muda. Para manter a sua, trave o valor **Clima**: veja [Modo de trava](hud-and-trackers.md#lock-mode).

<a id="make-a-weather-or-time-of-day-version-yourself"></a>

## Criar você mesmo uma versão de clima ou hora do dia

Sua imagem mostra o quarto de dia, mas a história começa ali à noite e na chuva. Não precisa esperar pelo Illustrator:

1. Abra o chat. Depois abra **Configurações do chat → Plano de fundo**.
2. Em **Criar uma versão deste fundo**, escolha **Clima** e **Hora do dia**. **Como foi pintado** mantém essa parte como está na imagem.
3. Clique em **Criar versão**.

A conexão de imagens do Illustrator repinta a imagem a partir da original, inclusive imagens de galeria, e o chat mostra a nova versão. Ela é salva na biblioteca de fundos para ser reutilizada sem gerar de novo. Se já existir, aparece imediatamente. A conexão precisa ser capaz de partir de uma imagem.

### Usar uma imagem sua como versão

Sem conexão de imagens, ou você já tem a imagem noturna? Escolha **Clima** e **Hora do dia** como acima, depois clique em **Enviar uma versão** e escolha o arquivo. Marinara salva a imagem com o nome da versão ao lado da original, exibe a imagem e a história passa a usá-la sempre que esse clima ou horário aparece, exatamente como uma versão pintada. Enviar outra imagem para o mesmo clima e horário substitui a anterior.

**Criar versão** fica esmaecido quando nenhuma conexão de imagens pode repintar imagens; **Enviar uma versão** fica esmaecido até você escolher um clima ou uma hora do dia.

<a id="let-the-background-agent-pick"></a>

## Deixar o agente Background escolher

O agente **Background** roda depois de cada resposta. Ele lê a cena e escolhe, entre todos os seus planos de fundo, a imagem mais adequada. Ele só escolhe imagens que você já tem; para criar novas, use o Illustrator.

1. Abra o chat de Roleplay e abra **Configurações do chat** (no canto superior direito).
2. Abra **Agents** e ative a opção **Ativar agentes**.
3. Adicione o agente **Background**.

O fundo agora muda sozinho conforme a história passa de um lugar para outro. O agente lê texto, não imagens, então escolhe pela identificação de cada uma:

- **Imagens da biblioteca**, pelo nome de arquivo e tags, inclusive em pastas.
- **Fundos de galeria** dos personagens e da persona do chat, pelos lugares marcados (como `dorm kitchen`) e pela descrição.
- **Lugares fixados** neste chat, pelos nomes das imagens que fixam.

Uma imagem da biblioteca cujo nome só contém letras e números aleatórios (como `70c60b32-6b8c-….jpg`) e que não tem tags fica de fora, pois nada diz qual lugar mostra. Dê a ela uma tag de lugar ou um nome claro para permitir a escolha. Quando o modelo de **Embeddings** lê imagens, como o Nemotron-3.5-Embed-1B embutido, até 40 dessas imagens passam a ser listadas, cada uma com os dois tipos de lugar com que mais se parece (por exemplo, "um castelo, uma torre"). Uma imagem passa a contar a partir do turno seguinte à leitura pelo Marinara, que leva cerca de 10 a 15 segundos por imagem em um processador. Se nada na lista mostrar o lugar da cena, o agente mantém a imagem atual em vez de adivinhar.

**Configurações do chat → Plano de fundo** mostra o motivo da escolha abaixo da prévia da imagem atual. A linha desaparece quando você escolhe uma imagem.

Se não funcionou: com apenas um ou dois fundos, o agente continua escolhendo esses. Adicione mais à biblioteca. Se estiver lento, confira a conexão: quando ela processa uma solicitação por vez, ele espera outros agentes, como Lorebook Keeper.

<a id="pin-a-background-to-a-place"></a>

## Fixar um plano de fundo para um local

Use isto quando um local deve ter sempre a mesma aparência: o quarto de John sempre mostra `john-bedroom`, e o seu próprio quarto sempre mostra `my-bedroom`. Quando a história chega a um lugar fixado, Marinara mostra a imagem desse lugar, mesmo que o agente Background tivesse escolhido outra.

1. Abra **Configurações do chat** (no canto superior direito) e abra **Plano de fundo**.
2. Em **Pinned places** (locais fixados), clique em **Add place** (adicionar local).
3. Clique na imagem vazia e escolha o plano de fundo. Digite o local do jeito que a história o escreve, como `John's bedroom`.
4. Opcional: abaixo dele, adicione outros nomes que a história pode usar, separados por vírgulas, como `John's room, the master bedroom`.

Mais rápido: enquanto a história está em um local e a imagem certa está aparecendo, clique em **Fixar esta imagem em "John's bedroom"**.

As fixações precisam saber onde a história está, então usam o local do agente **World State** (ou do World Maps). No fim da lista, **Story is at** (a história está em) mostra o local, e **Here** (aqui) marca a fixação em uso.

### Como os locais são identificados

- O nome mais específico tem prioridade. `John's bedroom` e `{{user}}'s bedroom` nunca se misturam, e uma fixação simples de `bedroom` só vale para quartos que ninguém fixou.
- Um nome ainda corresponde com uma ou duas palavras entre os termos: "John's guest bedroom" corresponde a `John's bedroom`, a menos que outra fixação nomeie esse local exatamente. A correspondência nunca atravessa uma vírgula nem outro dono, então "John's house, Mara's bedroom" não é de John.
- `{{user}}` é o nome da sua persona e `{{char}}` é qualquer personagem no chat, então `{{user}}'s bedroom` corresponde a "Alyssa's bedroom".
- "My" e "our" se referem a quem escreveu a mensagem. Quando a resposta de John diz que a história está em "my bedroom", esse é o quarto de John; "your bedroom" na resposta dele é o seu. Na sua própria mensagem, "your bedroom" é o quarto do personagem quando o chat tem só um personagem.
- Maiúsculas, minúsculas, acentos e apóstrofos não importam. Os nomes correspondem a palavras inteiras: `John` nunca corresponde a "Johnson".
- Com **World Maps**, escolha o local na lista **World Maps place** (local do World Maps). Um prédio fixado também abrange os cômodos dele que não têm uma fixação própria.

### O que uma fixação muda

- A imagem aparece uma vez na chegada. Se você escolher outro plano de fundo na mão enquanto estiver lá, a sua escolha permanece até a história seguir para outro lugar.
- Em um lugar fixado, o agente Background não pode trocar a imagem e Illustrator não pinta um fundo novo. Com **Versões climáticas dos planos de fundo** ou **Versões de fundos por hora do dia** ativado, a imagem fixada ainda recebe sua versão de chuva, neve, neblina ou noite.

Se não funcionou: confira se **Story is at** abaixo da lista mostra o local e se um dos nomes da fixação aparece nele palavra por palavra.

<a id="backgrounds-that-follow-a-character"></a>

## Planos de fundo que acompanham um personagem

Uma imagem na **Galeria** de um personagem ou de uma persona pode ser marcada como plano de fundo. Ela passa a aparecer em todos os chats em que esse personagem está, sem precisar configurar fixações em cada chat.

1. Abra **Imagens → Galeria** do personagem. Clique no botão de tag de uma imagem e escolha **Usar como plano de fundo**.
2. Digite os locais que ela mostra, separados por vírgulas, como `{{char}}'s bedroom, {{char}}'s room`. Na galeria de um personagem, `{{char}}` é esse personagem; na de uma persona, `{{user}}` é essa persona. Deixe o campo vazio se a imagem não representar um local específico.

O botão de tag da imagem passa a mostrar **Plano de fundo:** e os locais dela. Clique nele para **Edit places** (editar locais) ou **Remove background tag** (remover tag de plano de fundo).

Em um chat com esse personagem, **Configurações do chat → Plano de fundo** lista essas imagens em **From character and persona galleries** (das galerias de personagens e personas). Clique em uma para usá-la. As que nomeiam locais também funcionam como locais fixados e aparecem em **Pinned places** com "In John's gallery, follows them into every chat". Uma fixação definida no próprio chat tem prioridade sobre uma imagem da galeria com o mesmo local.

### Mover uma imagem do chat para a galeria de um personagem

Um plano de fundo que o Illustrator criou em um chat pode passar a pertencer a um personagem de vez:

1. Abra **Configurações do chat → Galeria** no chat.
2. Na imagem, clique no botão de pessoa (**Add to a character's or persona's gallery**) e escolha a quem ela pertence.

A marcação de plano de fundo e os locais vão junto. A imagem não é copiada e permanece na galeria quando o chat é excluído. Exportar um personagem como **Nativo do Marinara** mantém essas marcações.

Os planos de fundo de galerias também recebem versões por clima. A versão de chuva ou neve é salva na Biblioteca de planos de fundo como `gallery-…--wx-rain.png`.

## Guias relacionados

- [Fundos criados pelo Illustrator](../media/scene-backgrounds.md): novos lugares, versões de clima e hora do dia e máscaras de janelas.
- [Biblioteca de planos de fundo](../appearance/chat-backgrounds.md): envio de imagens, tags, pastas e desfoque.
- [Galerias de personagens e personas](../characters/galleries.md)
- [Roleplay Mode: primeiros passos](getting-started.md)
