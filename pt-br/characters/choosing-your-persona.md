# Escolhendo a persona de um chat

Cada chat tem a sua própria persona, o card de personagem que representa você. Você pode escolhê-la em Configurações do chat, ao criar o chat ou com um seletor rápido perto da caixa de mensagem.

Antes de começar: crie uma persona. Veja [Personas](personas.md).

A escolha vale apenas para aquele chat, então chats diferentes podem usar personas diferentes. Escolha **None** (nenhuma) para não usar persona. A IA então chama você de "User" e não recebe nenhum detalhe de persona. Isso vale para Conversation, Roleplay e Game Mode.

## Trocar rápido em um chat aberto

Este é o jeito mais rápido. No computador, o botão de persona é o pequeno botão redondo de avatar perto da caixa de mensagem. A dica do botão mostra o nome da persona, ou **Escolher persona** quando nenhuma está definida (nesse caso, o botão mostra um ícone de pessoa). No menu aberto, a linha **Nenhuma** mostra **Nenhuma persona selecionada**.

1. Clique no botão de avatar. Abre um menu chamado **Personas**.
2. Clique em uma persona para trocar na hora, ou clique em **None** para não usar nenhuma persona.

As personas ficam agrupadas por pasta. As que não têm pasta aparecem em **Sem grupo**. **Nova persona**, no fim da lista, cria uma sem sair do chat: digite um nome e selecione **Criar persona**. A nova persona passa a ser a persona deste chat, e você continua nele. Selecione **Editar detalhes** na mensagem que aparece para abrir a página dela e preenchê-la.

No celular, a troca de persona divide o mesmo menu com a troca de modelo. Toque no botão **Modelo e persona** perto da caixa de mensagem (ele mostra a inicial da sua persona, ou um ícone de pessoa quando nenhuma está definida) e abra a aba **Personas**. A aba **Modelos** fica nesse mesmo menu.

Trocar de persona no meio de um chat não reescreve as mensagens anteriores. Cada mensagem já enviada mantém a persona usada no envio.

## Pelas Configurações do chat

1. Abra **Configurações do chat** pelo botão no canto superior direito do chat, a menos que você o tenha movido.
2. Localize a seção **Persona**. O texto de ajuda começa com "Your persona defines who you are in this chat."
3. Clique em **Escolher persona**. O botão passa a mostrar **Mudar persona** depois que uma persona é definida. Antes disso, a seção diz "No persona selected."
4. Pesquise no seletor (texto de exemplo **Search personas**) e clique em uma persona.

Para remover a persona, clique no X ao lado dela ou escolha **None** no seletor.

Se não funcionou: você só pode escolher personas que já criou. Crie uma primeiro ou use **Criar a sua persona** no seletor (veja [Configuração do jogador](interactive-onboarding.md)).

No Game Mode, essa seção descreve a sua equipe dentro do jogo, mas continua com o rótulo **Persona**.

<a id="color-your-name-in-messages"></a>

### Dê cor ao nome nas mensagens

Em um chat de Roleplay, a seção **Persona** tem a opção **Colorir nome da persona no texto**. Ela aplica a cor do nome da persona ao nome, ao nome de exibição em Conversation e aos **Other names** (outros nomes) nas mensagens. Até você mudar a opção, ela segue **Colorir os nomes dos personagens no texto** na seção **Personagens**. Um personagem com o mesmo nome mantém a própria cor. Para ver o efeito, defina a cor do nome da persona na seção **Colors** (cores) do Persona Editor.

<a id="send-only-your-public-summary"></a>

### Enviar apenas seu Resumo público

Em um chat de Roleplay, a seção **Persona** também tem a opção **Enviar Resumo público**. Ative-a para manter os segredos da sua persona longe dos personagens: cada resposta passa a receber o nome e o **Resumo público** da persona no lugar de **Descrição**, **Personalidade**, **História do personagem**, **Aparência**, **Cenário** e **Exemplo de diálogo**. Seus atributos de RPG continuam sendo enviados. A opção vem desativada por padrão e é definida por chat.

- Uma persona com **Resumo público** vazio é enviada por completo.
- Personificar ainda lê sua persona completa, pois ali o modelo escreve como você.
- Os agentes seguem sua própria fonte de **Persona**. Veja [Outras configurações](../agents/custom-agents.md#other-settings).
- Macros como `{{persona}}` ou `{{personaBackstory}}` em um preset continuam enviando o que indicam. O botão liga/desliga muda o marcador **Persona** do preset. Veja [Presets](../prompts/presets.md).

Veja [Card](personas.md#card) para saber o que escrever em **Resumo público**.

## Na criação de um chat

A página de configuração de um novo chat tem o campo **Sua persona**. Ele usa o mesmo seletor com busca e a opção **Nenhuma**. Na página **Novo jogo**, o campo fica em **Grupo**, e o chat mantém essa escolha.

Em um chat de Roleplay ou Conversation, o seletor também pode oferecer **Criar a sua persona**, que faz as perguntas do card de personagem e monta uma persona. Veja [Configuração do jogador](interactive-onboarding.md).

## Jogar como um personagem

Para usar um card de personagem como a sua identidade, ative **Mostrar os personagens nos seletores de persona** em **Configurações → Conversando → Caixa de mensagem**. Os seletores passam a mostrar um grupo **Jogar como um personagem** que lista os seus personagens.

## Guias relacionados

- [Personas](personas.md)
- [Configuração do jogador](interactive-onboarding.md)
- [Visão geral do painel Chat Settings](../chats/chat-settings.md)
