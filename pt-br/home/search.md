# Busca: encontrar e mudar qualquer coisa

A busca encontra chats, personagens, mensagens, configurações e guias em um só lugar. Ela também faz pequenas tarefas para você, como adicionar um lorebook ao chat aberto, ativar uma configuração ou trocar o modelo do chat, sem sair da página em que você está.

## Abrir a busca

- **Computador ou tablet na horizontal:** clique no botão **+** à direita da barra superior, ou pressione <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> no Mac).
- **Celular ou tablet na vertical:** toque no título da barra superior ou puxe a barra superior para baixo.

Antes de você digitar, a busca lista o que combina com a página em que você está: coisas que precisam de você (como **Nenhum modelo conectado ainda**), páginas que você usa com frequência e itens recentes. Pressione <kbd>Esc</kbd> para fechá-la.

## Encontrar algo

1. Digite parte de um nome, uma configuração, uma palavra de uma mensagem ou uma pergunta.
2. Navegue com <kbd>↑</kbd> e <kbd>↓</kbd> e pressione <kbd>Enter</kbd>, ou clique em uma linha.

A busca procura em:

- chats, personagens, personas, lorebooks e suas entradas, presets, conexões e agentes
- scripts de regex e fundos, pelo nome
- mensagens de todos os seus chats. **Ver todos os resultados** abre **Buscar em todos os chats**, com filtros
- configurações, inclusive as do chat aberto, em **Configurações deste chat**
- estes guias e as perguntas frequentes de Professor Mari
- recursos por palavras do dia a dia, como `jailbreak` ou `temperature`

No computador, <kbd>→</kbd> abre uma prévia da linha marcada e <kbd>←</kbd> a fecha. <kbd>Tab</kbd> aceita a sugestão que a busca mostra na caixa.

### Buscar só um tipo de coisa

Clique em uma categoria abaixo da caixa, ou digite primeiro o nome curto dela e dois-pontos. Os dois-pontos fazem diferença: `chat` sem eles procura a palavra em tudo.

| Tipo | Encontra só |
| --- | --- |
| `chat:` | Chats |
| `msg:` | Mensagens |
| `char:` | Personagens |
| `persona:` | Personas |
| `lore:` | Lorebooks |
| `preset:` | Presets |
| `conn:` | Conexões |
| `agent:` | Agentes |
| `set:` | Configurações |
| `docs:` | Guias |
| `faq:` | Perguntas frequentes de Professor Mari |

Por exemplo, `msg: dragon` encontra mensagens com a palavra "dragon".

## Fazer algo pela busca

Digite o que você quer. A linha diz o que <kbd>Enter</kbd> faz, como **Adicionar**, **Iniciar** ou **Criar**.

| Você digita | O que faz |
| --- | --- |
| O nome de uma configuração | Uma configuração com chave pode ser ativada ou desativada direto na lista. As outras abrem as configurações naquele ponto. |
| `dark mode` ou `light mode` | Muda o esquema de cores. |
| `add` e um nome | Adiciona esse personagem, lorebook ou outro item ao chat aberto. |
| `remove` e um nome | Tira o item do chat aberto. |
| O nome de um personagem | Abre o personagem ou começa um chat com ele. |
| `create character` e um nome | Começa um personagem novo com o nome já preenchido. Também funciona com personas, lorebooks e presets. |
| `new roleplay`, `new conversation` ou `new game` | Começa um chat nesse modo. |
| `/` com um chat aberto | Lista os [comandos de barra](../chats/slash-commands.md) da caixa de mensagem. |

Com um chat aberto, a busca também pode mudar esse chat:

- Digite o nome de um modelo, uma persona ou um preset e escolha a linha **Usar neste chat**. A mudança vale só para este chat.
- Digite `agents` para ativar ou desativar **Agentes neste chat**.
- Digite `peek`, `summary` ou `regenerate` para abrir ou executar essa ferramenta do chat.

## Perguntar a Professor Mari

Digite uma pergunta e escolha **Perguntar à Professor Mari**, ou pressione <kbd>Ctrl</kbd>+<kbd>Enter</kbd>. A janela dela abre com a sua pergunta. Se você só digitou o nome da linha marcada, ela abre com um rascunho que você pode terminar antes.

Ela também pode responder a perguntas curtas na própria busca. Isso fica desativado até você ativar: veja [Respostas rápidas na busca](professor-mari.md#quick-answers-in-search).

## Mudar como a busca funciona

Abra a engrenagem na busca, ou **Configurações → Geral → Professor Mari**. Lá você pode definir a altura e a largura da janela e limpar o histórico de busca. A busca lista primeiro os resultados que você mais escolhe, e esse histórico fica neste aparelho.

## Guias relacionados

- [Primeiros passos com Marinara Engine](welcome.md)
- [Atalhos de teclado e gestos de toque](shortcuts-and-gestures.md)
- [Professor Mari, a assistente dentro do aplicativo](professor-mari.md)
- [Como gerenciar a lista de chats](../chats/managing-chats.md): buscar na lista de chats e em todos os chats.
