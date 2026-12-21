# Enviar mensagens e streaming

Digite uma mensagem, envie e veja a resposta aparecer. Este guia trata do envio, dos anexos, do streaming e de como parar uma resposta, tentar de novo e ler um erro.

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

Marinara aceita imagens, arquivos PDF e arquivos de texto simples (`.txt`, `.md`, `.markdown`, `.json`, `.jsonl`, `.csv`, `.log`, `.xml`, `.yaml`, `.yml`). Cada arquivo precisa ter no máximo 20 MB. Marinara recusa um arquivo maior ou de um tipo sem suporte, com um aviso.

Para criar uma imagem para enviar, veja [Gerar uma imagem](#generate-a-picture).

Um modelo só consegue ver uma imagem se tiver suporte a visão. Para um modelo só de texto, ative **Descrição automática de imagens** em **Configurações do chat → Parâmetros avançados**. A opção vem desativada por padrão. Marinara então descreve cada imagem em texto, com um modelo que você escolhe, e envia essa descrição no lugar da imagem.

## Gerar uma imagem

**Gerar imagem**, na seção **Anexar** do menu do botão de mais, cria uma imagem com a conexão de imagem e a anexa à próxima mensagem. Digitar `/photo` também abre essa opção, usando tudo o que vem depois do comando como descrição.

1. Em **O que mostra**, descreva a imagem. O texto vai para o modelo de imagem como foi escrito, com o perfil de estilo e o estilo de arte do chat.
2. Opcional: em **Quem aparece**, marque os personagens da imagem e **Eu** para a sua persona. A aparência deles é adicionada à descrição.
3. Opcional: ative **Escrever o prompt para mim**. O Modelo de prompt do chat transforma a descrição e a aparência das pessoas escolhidas no prompt da imagem, em vez de enviar suas palavras como foram escritas. Ele lê apenas esses dados, não o chat. A opção é lembrada para todos os chats. Se o chat não tiver um Modelo de prompt, ou o modelo falhar, o formulário mostra o motivo e nada é desenhado.
4. Escolha um **Formato**: **Quadrado**, **Largo** ou **Alto**. Eles usam os tamanhos de **Retratos**, **Planos de fundo** e **Ilustrações** em **Biblioteca → Configurações de chat → Configurações de imagem → Telas**, mantendo esse formato.
5. Escolha **Gerar**. Uma imagem pode levar um minuto. Com **Revisar prompts antes de enviar** ativado em Configurações, você primeiro vê o prompt e pode editá-lo.
6. Em **Como é enviada**, escolha como o modelo lê a imagem: **Enviada no chat** (o modelo lê que você a enviou) ou **Referência para o narrador** (o modelo a lê como uma imagem de referência sua, fora da história). Sempre que o formulário abre, Conversation começa em **Enviada no chat** e Roleplay em **Referência para o narrador**. A descrição é o que o modelo lê sobre a imagem.
7. Escolha **Anexar**. A imagem aparece como uma etiqueta acima da caixa de entrada, como um arquivo anexado, e vai com a próxima mensagem.

Antes de anexar, **Editar** abre a imagem no visualizador completo, onde você pode regenerá-la com um prompt alterado ou, se a conexão permitir, editá-la pintando sobre uma área. A imagem em que o visualizador terminar é a que **Anexar** usa. **Alterar descrição** volta ao primeiro passo.

Toda imagem que você não anexar é excluída quando o formulário fecha, inclusive ao trocar de chat ou recarregar a página, para que as tentativas não encham a galeria do chat. A imagem anexada fica na galeria.

Com um modelo de imagem NovelAI, cada pessoa escolhida que tem tags de imagem recebe uma legenda própria na imagem. Com **Escrever o prompt para mim** ativado, o Modelo de prompt também escreve essas legendas. A revisão as mostra, e elas são enviadas junto com o prompt que você confirma.

O envio dos avatares das pessoas ao modelo de imagem como referências segue a configuração do próprio chat: a de selfies no Conversation, a do Illustrator no Roleplay e a do próprio Game no Game. Quando os avatares foram enviados, uma linha abaixo da imagem informa isso.

Uma imagem anexada mantém o vínculo com a galeria. Clique nela na mensagem enviada para abri-la no visualizador de imagens, que oferece **Regenerar** e mostra o prompt. Uma nova versão substitui a imagem na mensagem, e excluí-la da galeria também a remove da mensagem.

Conversation usa a conexão de imagem do chat, como nas selfies. Roleplay usa a conexão de imagem do agente Illustrator. Sem uma, Marinara usa a conexão de imagem padrão.

## O menu do botão de mais

Além de **Anexar arquivos ou fotos** e **Gerar imagem**, o menu do botão de mais oferece os [comandos de barra](slash-commands.md) mais usados como linhas, para você não precisar memorizá-los.

| Seção | Conversation | Roleplay |
| --- | --- | --- |
| **Anexar** | **Anexar arquivos ou fotos**, **Gerar imagem** | **Anexar arquivos ou fotos**, **Gerar imagem** |
| **Diversão** | **Selfie**, **Mensagem de vídeo**, **Jogos**, **Rolar dados** | **Ilustrar**, **Clipe de vídeo**, **Rolar dados**, **Evento aleatório**, **Painel HTML** |
| **Referência** | **Vincular com @** | nenhum |
| **Chat** | **Status**, **Lembrar-me**, **Nova cena**, **Mensagens**, **Ver prompt**, **Ajuda** | **Orientar a resposta**, **Personificar**, **Falar como**, **Text a character**, **Nova cena**, **Mensagens**, **Ver prompt**, **Ajuda** |

- **Jogos**, **Evento aleatório**, **Ver prompt** e **Ajuda** são executados imediatamente, como se você tivesse digitado `/games`, `/random`, `/prompt` ou `/help`. O texto digitado continua na caixa. **Ver prompt** abre a [prévia do prompt](peek-prompt.md).
- As outras linhas de comandos abrem um formulário: uma janela no computador, um painel que sobe da parte de baixo da tela no celular. O formulário pede os detalhes e mostra, em **Igual a digitar**, o comando que vai executar. O botão principal executa esse comando como se você o tivesse digitado, e o texto digitado continua na caixa.
  - **Mensagem de vídeo** pergunta quem. **Selfie** pergunta quem aparece: escolha qualquer quantidade de personagens do chat e **Eu**, sua persona. O primeiro escolhido envia a selfie, e os demais aparecem nela. Também pergunta o que a imagem deve mostrar.
  - **Orientar a resposta** pergunta quem responde, ou **Qualquer um**, e que rumo a história deve tomar.
  - **Status** pede o status e o personagem quando o chat tem mais de um.
  - **Rolar dados** começa em `1d20`, com botões de d4 a d100. Você pode digitar quaisquer dados, como `2d6+3`.
  - **Lembrar-me** pergunta quanto tempo esperar, em horas e minutos ou com um botão como **15 min**, e o que lembrar.
  - **Personificar** (Roleplay) é um submenu; veja [Submenus](#submenus-and-more). **Escrever como rascunho** coloca a resposta na caixa de mensagem para você editar antes. **Publicar** escreve e envia imediatamente. Ambos aceitam uma orientação opcional. **Prompt do Impersonate** mostra a instrução usada para interpretar você neste chat, para alterá-la ou restaurá-la com **Redefinir para o padrão**. Veja [Geração guiada e Impersonate](guided-and-impersonate.md).
  - **Falar como** (Roleplay) pede quem fala e uma mensagem. Os arquivos anexados na caixa vão com a mensagem desse personagem, como em `/as`. Deixe a mensagem vazia, sem anexos, para o personagem escrever a própria resposta.
  - **Text a character** (Roleplay) pede para quem você envia, o texto e, com uma Conversation ligada, se ele vai para o chat ligado ou um chat privado. Veja [Enviar uma mensagem a um personagem de dentro da história](connected-chats.md#text-a-character-from-the-story).
  - **Nova cena** pergunta o que acontece, ou aceita o campo vazio para continuar a conversa até aqui. Ela ramifica uma cena de Roleplay a partir do chat, como `/scene`.
  - **Painel HTML** (Roleplay) pergunta o que o painel deve mostrar, com quatro pontos de partida: **Mapa**, **Carta**, **Quadro de avisos** e **Ficha de personagem**. O painel é desenhado sem scripts, então é uma imagem, não um tabuleiro em que você move peças.
  - **Mensagens** é um submenu com **Ocultar mensagens**, **Mostrar mensagens ocultas** e **Ir para mensagem**. As duas primeiras opções pedem uma mensagem ou a primeira e a última, contadas a partir da primeira mensagem do chat. No Roleplay, **Ocultar mensagens** pode ocultá-las de apenas um personagem. **Ir para mensagem** pede um número e rola até ele.
  - **Ilustrar** aceita um intervalo de mensagens para usar no desenho, como de 4 a 9, quem aparece (qualquer quantidade de personagens do chat e **Eu**, ou ninguém para deixar a cena decidir) e o que mostrar. Deixe o intervalo vazio para usar as mensagens mais recentes.
  - O formulário informa junto ao campo o que falta, como um lembrete sem mensagem, antes de executar qualquer coisa.
  - Fechar um formulário mantém o que você preencheu nele para aquele chat, até executá-lo.
  - Enquanto uma resposta ainda chega, o botão do formulário espera até ela terminar.
  - Não é possível escolher dois personagens com o mesmo nome, porque o comando não consegue diferenciá-los. O mesmo vale para um personagem cujo nome o comando leria como outra pessoa, como alguém chamado Me em **Selfie**. **Ilustrar** escreve as pessoas como uma lista, então isso também vale para nomes com vírgula ou aspas e para **Eu** quando um personagem tem o nome da sua persona. **Selfie** pode enviar uma selfie como um personagem cujo nome tem vírgula ou aspas, mas não consegue adicioná-lo à lista dos demais: o formulário informa isso e pede que você o escolha primeiro. **Ilustrar** também recusa nomes com mais de 100 caracteres.
- **Vincular com @** digita `@` e abre a lista de personagens do chat, como ao digitar `@`.

### Submenus e Mais

Uma linha com uma seta, como **Personificar** ou **Mensagens**, abre suas opções no mesmo lugar. O menu continua aberto, com uma linha para voltar no topo que indica onde você está. Pressione <kbd>Seta para a direita</kbd> para abrir um submenu e <kbd>Seta para a esquerda</kbd> ou <kbd>Escape</kbd> para voltar. No nível principal, <kbd>Escape</kbd> fecha o menu.

A última linha, **Mais**, abre uma lista de todas as linhas de comandos, cada uma com um alfinete. Todas começam fixadas, o que significa que ficam no nível principal. Pressione o alfinete de uma linha (**Mover … para Mais**) para retirá-la do nível principal. Ela continua em **Mais**, e **Manter … no menu** a fixa de novo. Para ordenar as linhas fixadas, arraste uma linha pela alça ou dê foco à alça e pressione <kbd>Alt</kbd> + <kbd>Para cima</kbd> ou <kbd>Para baixo</kbd>.

Roleplay e Conversation mantêm suas próprias fixações. Elas são salvas com as configurações, então todos os dispositivos que você usa mostram o mesmo menu.

Uma linha só aparece quando o chat pode usar o comando dela: **Gerar imagem**, **Selfie**, **Mensagem de vídeo**, **Ilustrar** e **Clipe de vídeo** precisam do agente Illustrator.

Use as setas para percorrer o menu e <kbd>Enter</kbd> para escolher. <kbd>Escape</kbd> fecha o menu. No celular, puxe o painel para baixo ou toque fora dele para fechar.

## Mostrar uma imagem da galeria dentro de uma mensagem

Os anexos são para o modelo ver. Um link da galeria mostra uma imagem para você dentro do texto da mensagem. As mensagens aceitam a sintaxe de imagem do Markdown, e Marinara resolve links `card://` para arquivos da galeria:

```text
![a caption](card://characters/<character-id>/gallery/<filename>.png)
```

No Roleplay, o navegador de recursos do chat pode inserir um link para você. Você também pode colar um em mensagens, saudações e diálogos de exemplo.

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

- **Preparing context...**
- **Building prompt...**
- **Scanning lorebooks...**
- **Recalling memories...**
- **Running agents...**
- **Retrieving knowledge...**
- **Generating...**

Se o status de um personagem for ocupado ou ausente, um indicador de espera aparece no lugar dos pontinhos. A resposta começa quando o personagem fica disponível.

## Ver o raciocínio do modelo

Alguns modelos devolvem um rastro de raciocínio oculto, chamado de "thinking". Quando uma resposta tem um, aparece na mensagem um ícone de cérebro, **View model thoughts** (ver o raciocínio do modelo). Clique nele para ler o raciocínio.

Para isso funcionar, o modelo precisa devolver o raciocínio. Alguns modelos o envolvem em marcações de texto simples. Para esses, defina **Tags de raciocínio** (marcações de raciocínio) nas configurações de geração, para que Marinara consiga separar o raciocínio da resposta. Veja [Parâmetros de geração](../prompts/generation-parameters.md).

## Parar uma resposta

Clique no botão de parar, que é o botão **Send** enquanto uma resposta está em streaming. O texto que já chegou costuma ser mantido. Parar de propósito nunca mostra um erro.

<a id="retry-without-retyping"></a>

## Tentar de novo sem redigitar

Se a última mensagem for sua e a IA nunca tiver respondido, deixe a caixa de entrada vazia e clique em **Send** (ou pressione <kbd>Enter</kbd>). Marinara começa uma resposta nova e não acrescenta uma mensagem duplicada. No Conversation, o botão mostra uma seta circular nesse estado. Se a caixa tiver um rascunho, **Send** envia o rascunho.

No Roleplay, um **Send** com a caixa vazia também começa uma resposta totalmente nova depois que a IA já respondeu. Ele não acrescenta texto à resposta anterior. Para estender a resposta anterior, use **Continuar escrevendo** no menu **⋯** da resposta, ou `/continue`. Veja [Ações de mensagem](messages.md).

## Quando aparece um erro de geração

Uma resposta que falha mostra um toast (uma mensagem pop-up curta) na parte inferior da tela por alguns segundos, e sua mensagem ganha uma linha **Falhou · Tentar novamente**. Clique em **Falhou** para ver o motivo de novo ou em **Tentar novamente** para pedir a resposta novamente. Você pode copiar o texto do toast.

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

Uma resposta longa pode demorar. Você pode pará-la a qualquer momento. No celular, o navegador pode pausar a aba de um chat quando você sai dela. Se uma resposta estava em streaming, Marinara mostra **Finishing in background...** e depois verifica se a resposta terminou no servidor. Se ela não tiver aparecido, atualize o chat daqui a pouco.
