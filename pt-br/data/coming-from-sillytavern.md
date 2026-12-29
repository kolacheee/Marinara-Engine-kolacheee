# Para quem vem do SillyTavern

A maior parte do que você usava no SillyTavern está no Marinara Engine (chamado de Marinara daqui em diante), às vezes com outro nome. Encontre o termo que você conhece na tabela e pressione **Show me** (mostre-me) para abrir esse lugar no aplicativo, ou o nome para ler o guia.

Você também pode digitar o termo do SillyTavern na busca (**Ctrl+K**, ou toque no título no celular). "chat completion preset", "world info", "regex" e "author's note" levam ao recurso correspondente do Marinara.

Para trazer os seus personagens, chats, presets e World Info, veja [Importar do SillyTavern](importing-from-sillytavern.md). Os chats mantêm as datas das mensagens, a nota do autor, a persona, as variáveis do chat e o raciocínio; os presets mantêm as configurações de amostragem; e os lorebooks continuam vinculados aos personagens e às personas a que pertenciam.

## A mesma coisa, com o nome do Marinara

| No SillyTavern | No Marinara | Onde | |
| --- | --- | --- | --- |
| Presets de Chat Completion, AI Response Configuration (amostragem) | [Presets](../prompts/presets.md) | Biblioteca → **Presets**. Temperature, Top P/K, Min P e as penalidades ficam em **Parâmetros** do preset | [Mostre-me](#show-presets) |
| Prompt Manager | [Seções do preset](../prompts/presets.md) | Biblioteca → **Presets**, abra um preset → **Ordem dos prompts** | [Mostre-me](#show-presets) |
| Configurações de chat salvas, padrões de chat | [Configurações de chat](../chats/settings-profiles.md) | Biblioteca → **Configurações de chat**, ou Novo Roleplay → **Usar uma configuração de chat** | [Mostre-me](#show-settingsProfiles) |
| World Info, World Book | [Lorebooks](../lorebooks/overview.md) | Biblioteca → **Lorebooks** | [Mostre-me](#show-lorebooks) |
| Author's Note | [Notas do autor](../roleplay/getting-started.md#authors-notes) | Configurações do chat → **Notas do autor** | [Mostre-me](#show-authorsNotes) |
| Regex | [Scripts de regex](../extending/regex-scripts.md) | Biblioteca → **Scripts de regex** | [Mostre-me](#show-regexScripts) |
| Chats em grupo | [Chats em grupo](../chats/group-chats.md) | Adicione dois ou mais personagens a um chat | [Mostre-me](#show-groupChats) |
| Cards de personagem, saudações alternativas | [Cards de personagem](../characters/import-export.md) | Biblioteca → **Personagens** → **Importar**. As saudações alternativas viram swipes da primeira mensagem | |
| Quick Replies | [Respostas rápidas e comandos de barra](../chats/guided-and-impersonate.md) | Configurações → **Conversando** → **Caixa de mensagem** → **Respostas rápidas** (ativadas inicialmente), ou digite `/` | [Mostre-me](#show-quickReplies) |
| Extensions (Summarize, Image Generation…) | [Agentes](../agents/agents-overview.md) | Biblioteca → **Agents** (agentes), depois ative por chat | [Mostre-me](#show-agents) |
| Summarize, Vector Storage | [Recuperação de memórias e resumos](../agents/memory.md) | Configurações do chat → **Memory Recall** (recuperação de memórias) | [Mostre-me](#show-memory) |
| Data Bank | [Fontes de conhecimento](../agents/knowledge-sources.md) | Biblioteca → **Agentes** → **Knowledge Retrieval** ou **Knowledge Router**, depois ative por chat (Roleplay) | [Mostre-me](#show-knowledgeSources) |
| API Connections, Connection Profiles | [Conexões](../connections/connecting-to-a-provider.md) | Biblioteca → **Connections** (conexões) | [Mostre-me](#show-connections) |
| Prompt Itemization | [Espiar o prompt](../chats/peek-prompt.md) | A resposta mais recente da IA → **⋯** → **Espiar o prompt** | [Mostre-me](#show-peekPrompt) |
| Extensão AIO Prompt Viewer | [AIO](../prompts/prompt-viewer.md) | O botão **AIO** (🥞) na barra superior, ou busque `aio` | |
| Checkpoints, ramificações | [Ramificações](../chats/branches.md) | Uma mensagem → **Branch from here** (ramificar a partir daqui) | [Mostre-me](#show-branches) |
| Swipes, rolar de novo | [Swipes](../chats/messages.md) | As setas abaixo de uma resposta, ou dê swipe em uma tela sensível ao toque | [Mostre-me](#show-swipes) |
| Persona Management | [Personas](../characters/personas.md) | Biblioteca → **Personas** | [Mostre-me](#show-personas) |
| UI Themes, Custom CSS | [Temas e temas CSS](../appearance/custom-css-themes.md) | Configurações → **Appearance** (aparência) | [Mostre-me](#show-themes) |

**Show me** abre a página ou inicia a etapa quando possível. Para coisas que ficam dentro de um chat (Peek prompt, Memory), abra um chat primeiro; caso contrário, o botão abre o guia. Para a nota do autor, ele abre o guia, que explica onde encontrá-la nas Configurações do chat.

Para ver o prompt inteiro antes de enviar qualquer coisa e editar qualquer parte dele no próprio lugar, abra **AIO** (o botão 🥞 na barra superior). Veja [AIO: visualizador de prompt completo](../prompts/prompt-viewer.md).

## O que funciona de outra forma

- **Presets.** Um preset se abre como uma página. À esquerda, **Visão geral**, **Prompts dos modos**, **Variáveis**, **Parâmetros** e **Regex** contêm as configurações dele, e **Ordem dos prompts**, abaixo delas, lista as seções, como o Prompt Manager do SillyTavern.
- **Sem modelos de instruct ou contexto.** Marinara envia mensagens de chat, e o servidor do modelo aplica o template do próprio modelo, então não há nada para escolher em **Advanced Formatting** do SillyTavern. As seções de um preset fazem o papel da string de história.
- **Amostragem.** As configurações de um preset são os valores iniciais dos chats que o usam. Os valores definidos na conexão ou em um chat prevalecem. O tamanho máximo da resposta e o tamanho do contexto pertencem à conexão. Top A e a penalidade de repetição não têm configuração aqui.
- **Nota do autor.** Ela entra no chat na profundidade definida, a cada N mensagens, contadas como no SillyTavern. Com o papel **Sistema** e **Pós-processamento de mensagens** definido como **Mesclar mensagens do mesmo papel** (o padrão), ela é enviada dentro da mensagem que vem antes dela, seja sua ou da IA. Com o papel **Usuário** ou **Assistente**, ela é acrescentada à sua mensagem ou à do personagem naquela profundidade, em vez de virar uma mensagem separada. **Espiar o prompt** indica onde ela entrou.
- **Chats em grupo.** Em Roleplay, um único narrador dá voz a todos os personagens por padrão, o que usa menos tokens. Para que cada personagem responda na sua vez, como no SillyTavern, abra Configurações do chat → **Chat em grupo** e troque o modo. Os grupos importados do SillyTavern já usam o modo **Individual**.
- **Teclas.** Em Roleplay, Enter acrescenta uma linha e **Ctrl+Enter** envia. Em Conversation e Game, Enter envia. Para mudar isso por modo, use **Enviar com Enter** em Configurações → **Conversando** → **Caixa de mensagem**. As teclas de seta só alternam entre swipes depois que você ativa **Setas para a esquerda/direita alternam entre swipes** na mesma aba, em **Edição e swipes**. Para usar as teclas do SillyTavern com um clique, ative **Usar as teclas do SillyTavern** em Configurações → **Conversando** → **Caixa de mensagem** (ou busque "teclas do SillyTavern" em Configurações ou com **Ctrl+K**). Isso ativa as duas opções; desativar restaura o padrão das duas. A importação de pastas oferece a mesma opção (veja [Importar uma pasta do SillyTavern](importing-from-sillytavern.md#import-a-sillytavern-folder)).
- **Respostas rápidas.** Aqui elas são ações de um clique ao lado de **Enviar**: **Só publicar**, **Guiar a resposta** e **Personificar**, e no Roleplay há uma quarta, **Personificar como rascunho** (ou **Personificar e publicar**, a ação que **Personificar** não faz). Elas começam ativadas, no botão de três pontos ao lado de **Enviar**. Para ocultá-las ou escolher quais aparecem, use **Respostas rápidas** em Configurações → **Conversando** → **Caixa de mensagem**. Em **Respostas rápidas personalizadas**, **Adicionar** cria botões próprios que enviam uma mensagem fixa, uma macro ou um comando de barra. Os conjuntos de Quick Replies do SillyTavern não são importados.
- **Configurações de World Info.** O SillyTavern mantém a profundidade de varredura, a recursão e o orçamento nas configurações globais de World Info. Aqui, cada lorebook tem as suas. A importação de uma pasta copia as configurações do SillyTavern para os lorebooks que ela traz. Um arquivo de World Info avulso recebe profundidade de varredura 2 com a varredura recursiva desativada, a menos que as entradas dele usem os botões liga/desliga de recursão, e a importação informa quais.
- **Regex de personagem.** Os scripts de regex de um card continuam restritos àquele personagem. Os chats com esse personagem começam com **Scripts de regex com escopo** definido como **Exclusivo**, a menos que o seu preset ou a configuração de chat salva escolha outro modo, para que os scripts alterem as mensagens daquele personagem, como no SillyTavern. Veja [Scripts de regex](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Regex padrão.** Toda instalação tem um script global, **Clean HTML (Outgoing Prompt)**, que remove o HTML do que é enviado à IA. As mensagens continuam mostrando o HTML. Um card cuja formatação usa HTML, comum no Chub, envia o texto sem ele. Desative o script em Biblioteca → **Scripts de regex** se um card precisar que a IA veja o HTML.
- **Três modos de chat.** Marinara divide os chats em **Conversation** (troca de mensagens, como mensagens privadas), **Roleplay** (cenas longas com narração) e **Game** (um mestre de jogo conduz um mundo com regras). Cada chat novo pergunta qual você quer, e a configuração mostra só o que aquele modo usa.
- **Começar um chat.** Um chat novo abre uma configuração curta. Salve uma configuração que você usa com frequência como configuração de chat, e o próximo chat leva uma única etapa: **Usar uma configuração de chat** e depois **Aplicar e iniciar**. Marque uma configuração de chat com estrela para torná-la o padrão dos chats novos daquele modo.
- **A busca encontra tudo.** **Ctrl+K** encontra chats, personagens, configurações e guias, executa comandos e responde a perguntas com a ajuda da Professor Mari.
- **Professor Mari.** A assistente integrada do Marinara responde a perguntas sobre o aplicativo e pode criar personagens, lorebooks e agentes para você. Abra-a pela tela inicial.

<a id="not-available-or-different"></a>

## O que não está disponível ou funciona de outro jeito

| No SillyTavern | No Marinara |
| --- | --- |
| STscript (pipes, variáveis, closures, `/run`) | Um conjunto fixo de [comandos de barra](../chats/slash-commands.md). Eles não se encadeiam nem executam scripts. Para textos repetidos, use uma resposta rápida personalizada ou uma macro. |
| Viés de logits | Não está disponível. |
| CFG (orientação sem classificador) | Não está disponível. |
| APIs de conclusão de texto, modelos de formatação de instruções e contexto | Apenas conclusão de chat. Os servidores locais funcionam pelo endpoint de chat, que aplica o modelo de formatação próprio do modelo. |
| Posição da nota do autor | A nota sempre entra no chat na profundidade definida. As notas importadas mantêm a profundidade, a frequência e o papel, e a importação informa os chats cuja nota o SillyTavern posicionava antes ou depois da string de história. |
| Macros | As mais comuns funcionam da mesma forma, como `{{char}}`, `{{user}}`, `{{random:a,b,c}}`, `{{random::a::b}}`, `{{pick}}`, `{{roll}}`, `{{setvar}}` e `{{getvar}}`, e as variáveis do chat vêm junto com os chats importados. As macros de recursos que Marinara não tem, como STscript, não têm equivalente. Veja [Macros de prompt](../prompts/macros.md) para a lista completa. |

## Guias relacionados

- [Importar do SillyTavern](importing-from-sillytavern.md)
- [Configurações de chat](../chats/settings-profiles.md)
- [Configurações do chat](../chats/chat-settings.md)
