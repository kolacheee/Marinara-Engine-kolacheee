# Enviar mensagens e streaming

Digite uma mensagem, envie e veja a resposta aparecer. Anexe arquivos, pare uma resposta, tente de novo ou leia um erro quando aparecer.

## Enviar uma mensagem

Antes de começar: o seu chat precisa de um modelo. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Digite na barra de entrada, na parte de baixo do chat.
2. Clique em **Send** (enviar). No Roleplay, pressione <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>⌘</kbd>+<kbd>Enter</kbd> no Mac). No Conversation e no Game, pressione <kbd>Enter</kbd>. O texto provisório da caixa de mensagem e uma dica exibida uma única vez também informam isso.

A sua mensagem aparece e, em seguida, a resposta aparece enquanto é escrita, no ritmo definido em **Velocidade do streaming**. Cada chat gera uma resposta por vez. Enquanto uma resposta está em streaming, **Send** vira um botão de parar.

Se não funcionou: sem um modelo definido para o chat, a resposta falha na hora, com um aviso de que nenhuma conexão está configurada. Escolha um em [Configurações do chat](chat-settings.md).

### Send on Enter

Ele fica em **Configurações → Conversando → Caixa de mensagem**. Há um botão liga/desliga para cada modo de chat, salvo no dispositivo em que você o define, então o celular e o computador podem ter configurações diferentes.

| Modo de chat | Padrão | Quando está desligado |
| --- | --- | --- |
| Roleplay | Desligado | <kbd>Enter</kbd> adiciona uma nova linha; <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> no Mac) envia, assim como **Send**. |
| Conversations | Ligado | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> no Mac) envia. |
| Game | Ligado | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> no Mac) envia. |

No Roleplay, ele vem desligado por padrão porque as mensagens de roleplay costumam ser longas e precisam de quebras de linha. Professor Mari tem um botão liga/desliga próprio, **Enter sends to Professor Mari** (Enter envia para a Professor Mari), em **Configurações → Geral → Professor Mari**.

## Anexar imagens e arquivos

1. Toque no botão de mais na barra de entrada. O menu abre acima do botão no computador e como um painel que sobe da parte de baixo da tela no celular. No celular, enquanto você digita, o botão de mais e o botão **Modelo e persona** se recolhem em um único botão de seta para dar espaço ao texto; toque na seta para exibi-los de novo.
2. Escolha **Anexar arquivos ou fotos** e selecione um arquivo. Ele aparece como uma pequena etiqueta acima da caixa de entrada.
3. Envie normalmente.

Você também pode colar uma imagem ou um arquivo na caixa de mensagem, ou soltar um sobre ela, sem abrir o menu.

Marinara aceita imagens, arquivos PDF e arquivos de texto simples (`.txt`, `.md`, `.markdown`, `.json`, `.jsonl`, `.csv`, `.log`, `.xml`, `.yaml`, `.yml`). Cada arquivo precisa ter no máximo 20 MB. Marinara recusa um arquivo maior ou de um tipo sem suporte e mostra uma mensagem.

Para gerar uma imagem e enviar, veja [Gere uma imagem](#generate-a-picture).

Um modelo só consegue ver uma imagem se tiver suporte a visão. Para um modelo só de texto, ative **Descrição automática de imagens** em **Configurações do chat → Parâmetros avançados**. A opção vem desativada por padrão. Marinara então descreve cada imagem em texto, com um modelo que você escolhe, e envia essa descrição no lugar da imagem.

<a id="generate-a-picture"></a>

## Gerar uma imagem

**Generate a picture** (gerar imagem), na seção **Attach** (anexar) do menu do botão de mais, gera uma imagem com sua conexão de imagem e a anexa à próxima mensagem. Digitar `/photo` também abre essa opção, com o texto depois do comando como descrição.

1. Em **What it shows** (o que a imagem mostra), descreva a imagem. Marinara envia a descrição para o modelo de imagem do jeito que você escreveu, junto com o perfil de estilo e o estilo artístico do chat.
2. Opcional: em **Quem aparece na imagem**, marque os personagens que devem aparecer e **Me** (eu) para incluir a persona. A aparência de cada um é acrescentada à descrição.
3. Opcional: ative **Escrever o prompt por mim** (escrever o prompt para mim). O Prompt Model do chat transforma a descrição e a aparência das pessoas escolhidas no prompt de imagem, no lugar de enviar o texto como foi escrito. Ele só lê esses dados, sem acesso ao chat. Marinara lembra essa opção em todos os chats. Se o chat não tiver Prompt Model ou o modelo falhar, o formulário mostra o motivo e não gera imagem.
4. Escolha um **Formato**: **Quadrado**, **Largo** ou **Alto**. Os três formatos usam os tamanhos de **Retratos**, **Planos de fundo** e **Ilustrações** em **Biblioteca → Configurações de chat → Configurações de imagem → Telas**, ajustados para manter o formato.
5. Escolha **Gerar**. Uma imagem pode levar um minuto. Com **Revisar prompts antes de enviar** ativado em Configurações, você primeiro vê o prompt e pode editá-lo.
6. Em **How it's sent** (como a imagem é enviada), escolha como o modelo vai interpretar a imagem. Em **Sent in the chat** (enviada no chat), o modelo lê que você a enviou. Em **Reference for the narrator** (referência para o narrador), ele lê que é uma referência sua, fora da história. Sempre que o formulário abre, Conversation começa em **Sent in the chat** e Roleplay em **Reference for the narrator**. O modelo usa o seu texto para saber o que a imagem mostra.
7. Escolha **Attach**. A imagem aparece como um marcador acima da caixa de entrada, como um arquivo anexado, e é enviada junto com a próxima mensagem.

Antes de anexar, **Edit** abre a imagem no visualizador completo. Você pode regenerá-la com outro prompt ou, se a conexão oferecer suporte, editá-la pintando sobre uma área. **Attach** usa a imagem exibida quando você fecha o visualizador. **Change description** (mudar descrição) volta à primeira etapa.

Toda imagem que você não anexar é excluída ao fechar o formulário, inclusive ao trocar de chat ou recarregar a página. Assim, as tentativas descartadas não enchem a galeria do chat. A imagem anexada fica na galeria.

Com um modelo de imagem da NovelAI, o prompt inclui uma descrição separada para cada pessoa escolhida que tiver tags de imagem. Com **Escrever o prompt por mim** ativado, o Prompt Model escreve essas descrições também. A revisão do prompt mostra essas descrições, e Marinara as envia junto com o prompt que você confirmar.

O envio dos avatares das pessoas ao modelo de imagem como referências segue a configuração do próprio chat: a de selfies no Conversation, a do Illustrator no Roleplay e a do próprio Game nesse modo. Uma [ficha de personagem](../characters/sprites.md#character-sheet) com **Usar como referência para ilustrações** ativado é enviada mesmo quando essa configuração está desativada. Se avatares ou fichas tiverem sido enviados como referências, aparece uma linha abaixo da imagem.

Uma imagem anexada mantém o vínculo com a galeria. Clique nela na mensagem enviada para abri-la no visualizador de imagens, que oferece **Regenerar** e mostra o prompt. Uma nova versão substitui a imagem na mensagem, e excluí-la da galeria também a remove da mensagem.

Conversation usa a conexão de imagem do chat, como nas selfies. Roleplay usa a conexão de imagem do agente Illustrator. Sem uma, Marinara usa a conexão de imagem padrão.

<a id="the-plus-menu"></a>

## O menu do botão de mais

Além de **Anexar arquivos ou fotos** e **Gerar imagem**, o menu do botão de mais oferece os [comandos de barra](slash-commands.md) mais usados como linhas, para você não precisar memorizá-los.

| Seção | Conversation | Roleplay |
| --- | --- | --- |
| **Anexar** | **Anexar arquivos ou fotos**, **Gerar imagem** | **Anexar arquivos ou fotos**, **Gerar imagem** |
| **Diversão** | **Selfie**, **Mensagem de vídeo**, **Jogos**, **Rolar dados** | **Ilustrar**, **Clipe de vídeo**, **Rolar dados**, **Evento aleatório**, **Painel HTML** |
| **Referência** | **Vincular com @** | nenhum |
| **Chat** | **Status**, **Lembrar-me**, **Nova cena**, **Mensagens**, **Ver prompt**, **Ajuda** | **Orientar a resposta**, **Personificar**, **Falar como**, **Text a character**, **Nova cena**, **Mensagens**, **Ver prompt**, **Ajuda** |

- **Games**, **Random event**, **Peek prompt** e **Help** rodam na hora, como se você tivesse digitado `/games`, `/random`, `/prompt` ou `/help`. O que você já digitou continua na caixa. **Peek prompt** abre a [prévia do prompt](peek-prompt.md).
- As outras opções com comandos abrem um formulário em uma janela no computador ou em um painel que sobe da parte de baixo da tela no celular. O formulário pede os detalhes e mostra, em **Same as typing** (equivale a digitar), o comando que vai rodar. O botão principal roda o comando como se você o tivesse digitado. O que você já digitou continua na caixa.
  - **Video message** (mensagem em vídeo) pergunta quem aparece. Em **Selfie**, escolha quantos personagens do chat quiser e **Me** para a sua persona. A primeira pessoa escolhida envia a selfie, e as outras aparecem nela. O formulário também pergunta o que a imagem deve mostrar.
  - **Guide the reply** (guiar a resposta) pergunta quem deve responder ou oferece **Anyone** (qualquer um). Também pergunta que rumo a história deve tomar.
  - **Status** pede o status e o personagem quando o chat tem mais de um.
  - **Rolar dados** começa em `1d20`, com botões de d4 a d100. Você pode digitar quaisquer dados, como `2d6+3`.
  - **Lembrar-me** pergunta quanto tempo esperar, em horas e minutos ou com um botão como **15 min**, e o que lembrar.
  - **Impersonate** em Roleplay abre um submenu. Veja [Submenus](#submenus-and-more). **Write it as a draft** (escrever como rascunho) coloca a resposta na caixa de mensagem para você editá-la primeiro. **Publicar** escreve e envia a resposta na hora. Você pode dar uma orientação nas duas opções. **Impersonate prompt** (prompt de Impersonate) mostra a instrução usada por Impersonate neste chat. Você pode editá-la ou restaurá-la com **Reset to default** (restaurar padrão). Veja [Geração guiada e Impersonate](guided-and-impersonate.md).
  - **Speak as** (falar como) em Roleplay pede quem fala e o texto da mensagem. Os arquivos anexados na caixa de mensagem vão com a mensagem desse personagem, como com `/as`. Deixe a mensagem em branco e sem nada anexado para o personagem escrever a própria resposta.
  - **Text a character** (enviar mensagem a um personagem) em Roleplay pede para quem você envia, o texto e, com uma Conversation ligada, se ele vai para o chat ligado ou para um chat privado. Veja [Enviar uma mensagem a um personagem pela história](connected-chats.md#text-a-character-from-the-story).
  - **New scene** (nova cena) pergunta o que acontece. Se você deixar em branco, a cena continua a conversa até aqui. A opção cria uma cena de Roleplay como ramificação do chat, assim como `/scene`.
  - **HTML panel** (painel HTML) em Roleplay pergunta o que o painel deve mostrar, com quatro pontos de partida: **Map** (mapa), **Letter** (carta), **Notice board** (quadro de avisos) e **Character sheet** (ficha de personagem). O painel é renderizado como uma imagem estática, sem scripts, então não é interativo.
  - **Messages** (mensagens) abre um submenu com **Hide messages** (ocultar mensagens), **Unhide messages** (reexibir mensagens) e **Go to message** (ir para a mensagem). As duas primeiras opções pedem o número de uma mensagem ou o primeiro e o último número de um intervalo. A contagem começa na primeira mensagem do chat. Em Roleplay, as duas podem valer para um único personagem. **Go to message** pede um número e rola o chat até essa mensagem.
  - Em **Illustrate** (ilustrar), indique o que a imagem deve mostrar. Você também pode informar um intervalo de mensagens, como de 4 a 9, e selecionar quantas pessoas quiser entre os personagens do chat e **Me**. Para a cena decidir quem aparece, deixe a seleção vazia. Deixe o intervalo vazio para usar as mensagens mais recentes.
  - Se algo estiver faltando, como o texto de um lembrete, o formulário avisa ao lado do campo e não executa o comando.
  - Fechar um formulário guarda o que você preencheu para aquele chat, até rodar o comando.
  - Enquanto uma resposta está sendo gerada, você não pode usar o botão do formulário até ela terminar.
  - Se dois personagens têm o mesmo nome, nenhum deles pode ser escolhido porque o comando não consegue distingui-los. O mesmo vale para um nome que o comando interpreta como outra pessoa, como Me em **Selfie**. Como **Illustrate** escreve os participantes em uma lista, ele também recusa nomes com vírgula ou aspas e a opção **Me** quando um personagem tem o nome da sua persona. Em **Selfie**, um personagem com vírgula ou aspas no nome pode enviar a selfie, mas não pode entrar na lista das outras pessoas. O formulário avisa e pede para selecionar esse personagem primeiro. **Illustrate** também recusa nomes com mais de 100 caracteres.
- **Vincular com @** digita `@` e abre a lista de personagens do chat, como ao digitar `@`.

<a id="submenus-and-more"></a>

### Submenus e Mais

Uma opção com seta, como **Impersonate** ou **Messages**, abre as escolhas no mesmo menu. O menu fica aberto, com uma opção de voltar no topo que indica o submenu atual. Pressione <kbd>Right arrow</kbd> para abrir um submenu e <kbd>Left arrow</kbd> ou <kbd>Escape</kbd> para voltar. No nível principal, <kbd>Escape</kbd> fecha o menu.

A última opção, **More** (mais), abre a lista de todos os comandos do menu. Cada linha tem um alfinete. Inicialmente todas estão fixadas no nível principal. Pressione o alfinete de uma linha (**Move … to More**) para retirá-la desse nível. Ela continua em **More** e **Keep … in the menu** a fixa de novo. Para reorganizar as linhas fixadas, arraste uma linha pela alça ou coloque o foco na alça e pressione <kbd>Alt</kbd> + <kbd>Up</kbd> ou <kbd>Down</kbd>.

Roleplay e Conversation mantêm suas próprias fixações. Elas são salvas com as configurações, então todos os dispositivos que você usa mostram o mesmo menu.

Uma linha só aparece quando o chat pode usar o comando dela: **Gerar imagem**, **Selfie**, **Mensagem de vídeo**, **Ilustrar** e **Clipe de vídeo** precisam do agente Illustrator.

Use as setas para percorrer o menu e <kbd>Enter</kbd> para escolher. <kbd>Escape</kbd> fecha o menu. No celular, puxe o painel para baixo ou toque fora dele para fechar.

## Mostrar uma imagem da galeria dentro de uma mensagem

Os anexos são para o modelo ver. Um link da galeria mostra uma imagem para você dentro do texto da mensagem. As mensagens aceitam a sintaxe de imagem do Markdown, e Marinara resolve links `card://` para arquivos da galeria:

```text
![a caption](card://characters/<character-id>/gallery/<filename>.png)
```

Em Conversation e Roleplay, a **Galeria** do chat pode inserir um link para você: digite na caixa de busca dela e clique em uma imagem nos resultados. Você também pode colar um em mensagens, saudações e diálogos de exemplo.

Para a própria galeria de um personagem, use a forma portátil `card://self/gallery/<filename>`. Ela continua funcionando depois que o personagem é exportado e importado. O botão **Copy image reference** (copiar a referência da imagem) da galeria gera essa forma. Veja [Galerias de personagem](../characters/galleries.md#reuse-a-gallery-image-in-messages-and-greetings).

## O streaming da resposta

O streaming mostra a resposta palavra por palavra, em vez de tudo de uma vez. Estas configurações ficam em **Configurações → Conversando → Respostas**.

| Configuração | Padrão | O que faz |
| --- | --- | --- |
| **Enable streaming** | Ligado | Mostra a resposta enquanto ela é escrita. Quando está desligado, a resposta inteira aparece quando o modelo termina. |
| **Streaming speed** | 50 | Controle deslizante de 1 a 100. Um valor menor dá um efeito de máquina de escrever mais lento. Ele não muda a velocidade com que o modelo escreve. |
| **Trim incomplete sentences from the response** | Desligado | Remove uma última frase inacabada antes de a resposta ser salva. Respostas completas e finais em formato de comando ficam como estão. |

## Indicadores de digitação e de progresso

Antes de a primeira palavra chegar, você vê o nome do personagem com três pontinhos animados. Em um chat em grupo, aparece o nome de cada personagem que está respondendo. Enquanto o servidor prepara o prompt, uma linha de progresso passa por estas etiquetas. Algumas etapas só rodam quando o chat usa aquele recurso, então talvez você não veja todas.

- **Preparando o contexto…**
- **Montando o prompt…**
- **Analisando os lorebooks…**
- **Recuperando memórias…**
- **Executando os agentes…**
- **Recuperando conhecimento…**
- **Gerando…**

Se o status de um personagem for ocupado ou ausente, um indicador de espera aparece no lugar dos pontinhos. A resposta começa quando o personagem fica disponível.

Um serviço pode recusar uma requisição porque você enviou muitas em pouco tempo. Nesse caso, Marinara espera e tenta de novo, até 6 vezes. Durante a espera, uma linha ao lado dos pontinhos faz a contagem regressiva dos segundos e indica a próxima tentativa, por exemplo **Rate limited. Retrying in 12s (3/6)…**. Se a sua conta tiver um limite de **Requests per minute** (requisições por minuto), a linha também pode mostrar **Pacing requests. Continuing in 4s…**. Você pode parar a resposta durante a espera.

## Ver o raciocínio do modelo

Alguns modelos devolvem um rastro de raciocínio oculto, chamado de "thinking". Quando uma resposta tem um, aparece na mensagem um ícone de cérebro, **View model thoughts** (ver o raciocínio do modelo). Clique nele para ler o raciocínio.

Para isso funcionar, o modelo precisa devolver o raciocínio. Alguns modelos o envolvem em marcações de texto simples. Para esses, defina **Tags de raciocínio** (marcações de raciocínio) nas configurações de geração, para que Marinara consiga separar o raciocínio da resposta. Veja [Parâmetros de geração](../prompts/generation-parameters.md).

## Parar uma resposta

Clique no botão de parar, que é o botão **Send** enquanto uma resposta está em streaming. O texto que já apareceu costuma ser mantido. Parar de propósito nunca mostra um erro.

<a id="retry-without-retyping"></a>

## Tentar de novo sem redigitar

Se a última mensagem for sua e a IA nunca tiver respondido, deixe a caixa de entrada vazia e clique em **Send** (ou pressione <kbd>Enter</kbd>). Marinara começa uma resposta nova e não acrescenta uma mensagem duplicada. No Conversation, o botão mostra uma seta circular nesse estado. Se a caixa tiver um rascunho, **Send** envia o rascunho.

No Roleplay, um **Send** com a caixa vazia também começa uma resposta totalmente nova depois que a IA já respondeu. Ele não acrescenta texto à resposta anterior. Para estender a resposta anterior, use **Continuar escrevendo** no menu **⋯** da resposta, ou `/continue`. Veja [Ações de mensagem](messages.md).

## Quando aparece um erro de geração

Uma resposta que falha mostra um toast (uma mensagem pop-up curta) no topo da tela por alguns segundos, e sua mensagem ganha uma linha **Falhou · Tentar novamente**. Clique em **Falhou** para ver o motivo de novo ou em **Tentar novamente** para pedir a resposta novamente. Você pode copiar o texto do toast.

Quando o problema é a conexão do chat (o servidor está inacessível, recusou a chave ou a conexão está sem créditos), o toast explica isso em uma frase e tem um botão **Abrir conexão** que abre a página daquela conexão.

Marinara reescreve alguns outros erros como um próximo passo:

| Causa | O que a notificação diz |
| --- | --- |
| O modelo recusa um parâmetro para o qual não tem suporte | Abra **Configurações do chat → Parâmetros avançados** e desative **Enviar** para aquele parâmetro. |
| O modelo exige um parâmetro que está desativado | Ative **Send** de novo no mesmo lugar. |
| A resposta voltou vazia | Envie a sua mensagem de novo. |
| Uma resposta já está sendo gerada | Espere, ou interrompa a resposta com o botão de parar. |
| Nenhuma conexão está configurada | Configure uma para o chat. |

Se um erro continuar acontecendo, veja [Solução de problemas](../TROUBLESHOOTING.md).

## Conexões lentas e abas no celular

Uma resposta longa pode demorar. Você pode pará-la a qualquer momento. No celular, o navegador pode pausar a aba de um chat quando você sai dela. Se uma resposta estava em streaming, Marinara mostra **Terminando em segundo plano…** e depois verifica se a resposta terminou no servidor. Se ela não tiver aparecido, atualize o chat daqui a pouco. Se a resposta falhou enquanto você estava fora, o erro diz o motivo.

## Guias relacionados

- [Ações de mensagem: editar, excluir, swipe e regenerar](messages.md): o que você pode fazer com uma mensagem depois de enviá-la.
- [Referência de comandos de barra](slash-commands.md): todos os comandos que o menu do botão de mais executa, e outros.
- [Galerias de personagens e personas](../characters/galleries.md): imagens que você pode mostrar dentro das mensagens.
- [Solução de problemas do Marinara Engine](../TROUBLESHOOTING.md): soluções para erros que continuam aparecendo.
