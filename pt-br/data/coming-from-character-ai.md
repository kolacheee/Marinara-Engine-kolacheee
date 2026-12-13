# Vindo do Character.AI ou JanitorAI

Marinara Engine (chamado de Marinara daqui em diante) faz o mesmo que Character.AI e JanitorAI: você conversa com personagens. A grande diferença é quem o executa. Character.AI e JanitorAI são sites que executam tudo para você. Marinara é um aplicativo que você mesmo executa, e você escolhe o modelo de IA que escreve as respostas.

## O que muda

- **Você hospeda.** Marinara roda no seu próprio computador (ou em um celular, servidor ou computador doméstico que você configura). Os seus personagens e chats ficam armazenados ali, não no site de uma empresa. Veja [Onde Marinara salva os seus dados](where-data-is-stored.md).
- **Você traz o modelo.** Fora o Sidecar (veja abaixo), Marinara não tem um modelo de IA próprio. Você o conecta a um serviço de IA, geralmente com uma chave de API (um código secreto do serviço que permite ao Marinara usar a sua conta). Quem usa JanitorAI pode conhecer isso como "usar um proxy" ou "configurações de API". Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).
- **Pode custar dinheiro, mas não precisa.** Marinara é gratuito. A maioria dos serviços de IA cobra pelo uso, e o preço depende do modelo. Formas gratuitas de começar:
  - **OpenRouter** tem modelos gratuitos. Crie uma conta em `openrouter.ai` e adicione a chave em **Conexões**.
  - **AI Horde** executa modelos de chat gratuitamente, compartilhados por voluntários, então as respostas podem demorar. Veja [AI Horde](../connections/providers-reference.md#ai-horde).
  - **Sidecar**, o modelo embutido que roda no mesmo computador que Marinara. Não precisa de conta, mas é pequeno e mais lento que os grandes serviços. Veja [Como configurar o Sidecar](../connections/local-model.md).
- **Você define as regras de conteúdo.** Ao iniciar um roleplay, você escolhe **Conteúdo**: **NSFW** ou **SFW**. O que um modelo aceita escrever também depende do serviço de IA e do modelo que você escolhe.
- **Mais para configurar, mais para mudar.** Você pode editar prompts, presets, lorebooks e agentes. Pode ignorá-los no começo: os padrões funcionam.

É a sua primeira vez em um chat com IA? [Noções básicas de IA](../home/ai-basics.md) explica modelos, tokens e contexto em palavras simples.

## De onde vêm os personagens

- **Navegue online.** Abra **Biblioteca**, depois **Personagens**, e clique em **Navegar online**. A busca pesquisa sites públicos de personagens de dentro do Marinara. **ChubAI** é a primeira fonte. **JannyAI** lista personagens do JanitorAI, então a maioria dos bots do JanitorAI pode ser encontrada e importada por ali. Clique em um personagem e depois em **Importar**. Você também pode colar um link de personagem do Chub ou JannyAI na caixa de busca para abrir aquele card. Quando ainda não há personagens, **Browse online characters** (explorar personagens online) na tela inicial abre a mesma página. Veja [Navegador de cards](../characters/bot-browser.md).
- **Importe um arquivo de card.** Se você tem um arquivo de card de personagem (`.png`, `.json` ou `.charx`), clique em **Importar** na página **Personagens**. Cards do Chub, JannyAI, SillyTavern e aplicativos semelhantes funcionam. Veja [Importar e exportar cards de personagem](../characters/import-export.md).
- **Crie o seu.** Clique em **Novo personagem** ou peça à Professor Mari, a assistente embutida, para escrever um com você. O Character.AI não permite baixar os personagens como arquivos de card, então, para trazer um, copie a saudação e a descrição dele para um personagem novo. Veja [Criando e editando personagens](../characters/creating-and-editing-characters.md).

## Sua persona

Uma persona é o card que representa você: seu nome e uma descrição, como a persona no Character.AI ou JanitorAI. Crie uma em **Biblioteca → Personas → Nova persona** e escolha-a ao iniciar um chat. Veja [Personas](../characters/personas.md).

## Duas formas de conversar: Conversation e Roleplay

Marinara tem dois modos de chat para o dia a dia (e um terceiro, Game, para jogos conduzidos por um mestre de jogo de IA):

- **Conversation** é como trocar mensagens de texto. Mensagens curtas, <kbd>Enter</kbd> envia, e os personagens podem até mandar mensagem primeiro. Não usa a saudação do personagem. Veja [Conversation Mode: primeiros passos](../conversation/getting-started.md).
- **Roleplay** é o mais parecido com um chat do Character.AI ou JanitorAI: respostas mais longas com narração, e o chat começa com a saudação do personagem. <kbd>Enter</kbd> começa uma nova linha, e <kbd>Ctrl</kbd>+<kbd>Enter</kbd> envia. Veja [Roleplay Mode: primeiros passos](../roleplay/getting-started.md).

Inicie qualquer um deles pela tela inicial.

## Novas versões, swipes e edição

- **Swipes.** Cada resposta da IA pode ter várias versões, chamadas swipes. Use as setas abaixo da resposta mais recente para alternar entre elas; passar da última cria uma nova. No celular, deslize a resposta para o lado. É a função de gerar outra resposta que você já conhece.
- **Regenerar** cria uma nova versão de uma resposta e mantém as antigas.
- **Editar** permite editar qualquer mensagem, sua ou da IA. Em Roleplay, o lápis fica na mensagem. Em Conversation, fica no menu **⋯** da mensagem. No celular, toque e segure a mensagem. <kbd>Ctrl</kbd>+<kbd>Enter</kbd> salva a edição.
- **Excluir** e **Ramificar a partir daqui** (iniciar um chat novo a partir daquele ponto) também estão ali.

Veja [Ações de mensagem: editar, excluir, swipe e regenerar](../chats/messages.md).

## Memória

Cada modelo só consegue ler uma quantidade limitada de texto de uma vez. Em um chat longo, as mensagens mais antigas ficam de fora, e o personagem "esquece" delas. Marinara tem algumas formas de ajudar:

- **Recuperação de memórias** encontra mensagens antigas relacionadas ao que você acabou de dizer e as inclui de novo. Comece por aqui.
- **Resumos** (nas Configurações do chat de Roleplay) substitui mensagens antigas por resumos curtos.
- **Lorebooks** guardam fatos que a IA deve sempre saber sobre o seu mundo, incluídos quando as palavras-chave deles aparecem.
- **Notas do autor** (Roleplay) é uma nota que a IA lê a cada resposta.

Um modelo com uma janela de contexto maior também lembra mais. Veja [Recuperação de memórias e resumos de chat](../agents/memory.md) e [Visão geral dos lorebooks](../lorebooks/overview.md).

## Guias relacionados

- [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md)
- [Navegador de cards](../characters/bot-browser.md)
- [Vindo do SillyTavern](coming-from-sillytavern.md)
- [Noções básicas de IA](../home/ai-basics.md)
