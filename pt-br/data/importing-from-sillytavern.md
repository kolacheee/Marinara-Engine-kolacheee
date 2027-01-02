# Importar do SillyTavern

Traga os seus dados do SillyTavern para o Marinara Engine. Importe um arquivo por vez ou escaneie uma pasta inteira do SillyTavern e importe tudo de uma vez.

Está vindo do Character.AI ou do JanitorAI? Veja [Vindo do Character.AI ou do JanitorAI](coming-from-character-ai.md).

## O que você pode trazer

| Dados do SillyTavern | No Marinara |
| --- | --- |
| Characters | Personagens |
| Chats e chats em grupo | Chats |
| Presets | Presets (as seções do prompt e as configurações de amostragem do preset) |
| World Info | Lorebooks (notas que a IA lê quando certas palavras aparecem) |
| Backgrounds | Planos de fundo de chat |
| Personas | Personas (o perfil que representa você) |
| Scripts de regex | Scripts regex (regras de localizar e substituir texto): os de cada card, os de cada preset e os globais de `settings.json` (importação de pasta) |
| Vínculos de lorebook | O livro de World Info de um card, o lorebook de uma persona, os livros extras de um personagem e os livros ativados para todos os chats (importação de pasta) |
| Variáveis do chat, raciocínio | As variáveis do chat e o raciocínio de cada resposta |

## Importações rápidas de um arquivo

1. Abra **Configurações → Dados → Importação do SillyTavern**.
2. Clique no botão do seu tipo de arquivo.
3. Escolha o arquivo. **Importar personagem (JSON/PNG)**, **Importar preset (JSON)** e **Importar lorebook (JSON)** abrem a mesma janela de **Importar** na Biblioteca, com as mesmas opções e o mesmo relatório do que foi trazido e do que ficou de fora.

| Botão | Arquivo |
| --- | --- |
| **Importar personagem (JSON/PNG)** | Um cartão de personagem `.json` ou `.png`. |
| **Importar chat (JSONL)** | Um registro de chat `.jsonl` (um registro JSON por linha, o formato em que o SillyTavern salva os chats). |
| **Importar preset (JSON)** | Um preset `.json`. |
| **Importar lorebook (JSON)** | Um arquivo de World Info `.json`. |

Acima dos botões, **Tag de importado** e **Tag de origem** (ambas ativadas por padrão) adicionam as tags **Imported** e **ST** ao que você importa. Desmarque uma delas para não adicionar essa tag. A janela que se abre começa com a mesma escolha. As importações mantêm o nome e a descrição originais. Um script de regex é uma regra de localizar e substituir em um texto. Veja [Importando e exportando cartões de personagem](../characters/import-export.md).

Se um card de personagem tem um lorebook dentro dele, a faixa Importar personagem pergunta o que fazer com ele: **Importar lorebook** o mantém como um lorebook que você pode reutilizar, **Importar oculto** o mantém vinculado ao personagem, mas fora da lista de lorebooks, e **Skip lorebook** importa só o personagem.

Depois que um card é importado, sua linha informa o que veio com ele: os scripts de regex, a nota do personagem (mantida como **Prompt de profundidade**), as entradas de lorebook movidas para o lugar mais próximo e o lorebook de World Info. Um card indica o nome do seu livro de World Info, que é vinculado quando há um lorebook com esse nome aqui. Caso contrário, a linha informa o nome do livro. Importe-o com **Importar lorebook (JSON)** e ele será vinculado ao card.

Um arquivo de World Info isolado não tem configurações próprias de profundidade de varredura ou recursão, pois o SillyTavern as mantém nas configurações globais. Ele recebe profundidade de varredura 2 com a varredura recursiva desativada, a menos que suas entradas usem as opções de recursão (nesse caso, a recursão fica ativada), e a importação informa qual caso se aplica. Altere essas opções nas configurações do lorebook.

**Importar chat (JSONL)** cria um chat de Roleplay, a menos que o arquivo registre outro modo, e o abre. Um relatório informa o que foi trazido: a nota do autor, a persona, as variáveis do chat e as mensagens que continuam ocultas para a IA. Ele fica aberto até você clicar em **Fechar**. Quando nenhuma persona tem o nome do usuário do chat, ele oferece **Criar persona "nome"**, que cria essa persona e a define para o chat.

### Importar scripts de regex de um arquivo JSON

O SillyTavern exporta scripts de regex como arquivos `.json`. Abra Biblioteca → **Scripts de regex** e clique em **Importar** no topo. Os scripts próprios de um card vêm com ele, e os globais de `settings.json` vêm na importação de pasta.

### Importar um chat em um modo que você escolhe

Para escolher o modo, importe o arquivo do chat pela lista **Chats**: clique na aba do modo que quiser e depois no botão **Importar** (a seta de download) ao lado de **Novo**. Um chat do SillyTavern abre no modo dessa aba. Veja [Importar um chat como um novo chat](../chats/export-import.md#import-a-chat-as-a-new-chat).

<a id="import-a-sillytavern-folder"></a>

## Importar uma pasta do SillyTavern

Antes de começar: quando o aplicativo do celular roda Marinara no próprio celular, não há importação de pastas; importe arquivos individuais. O assistente lê arquivos no computador do servidor. Se o SillyTavern está em outro computador, copie primeiro a pasta dele (a pasta em que você instalou o SillyTavern) para o computador do Marinara. No computador do Marinara, o assistente funciona sem configuração extra. Em outro dispositivo, defina o segredo de administrador e digite-o em **Configurações → Avançado → Segurança**. Veja [Fazer backup e restaurar o Marinara](backup-and-restore.md) e a seção "Privileged APIs (ADMIN_SECRET)" da [Referência de configuração do servidor](../CONFIGURATION.md).

1. Abra **Configurações → Dados → Importação do SillyTavern**.
2. Clique em **Importar de uma pasta do SillyTavern**.
3. Escolha a sua pasta do SillyTavern. Escolha a pasta principal, normalmente a que contém uma pasta `data/` ou `public/`. Use uma destas formas:
   - Clique em **Browse** e escolha a pasta.
   - Se não houver um seletor de pastas (um servidor remoto), um navegador de pastas do aplicativo se abre. Ele lista só as pastas dentro da pasta pessoal do usuário que executa o servidor. Clique em **Selecionar esta pasta**.
   - Digite o caminho em **Pasta**, por exemplo `/home/you/SillyTavern`. Um caminho digitado funciona se estiver dentro da pasta pessoal do usuário que executa o servidor. Se a configuração `IMPORT_ALLOWED_ROOTS` do servidor estiver definida, ele precisa estar dentro de uma dessas pastas.
4. Clique em **Analisar a pasta**. O Marinara mostra quantos itens encontrou em cada categoria.
5. Em **Escolha exatamente o que importar**, marque os itens que você quer. Cada categoria tem os botões **Todos** e **Nenhum** e uma seta que mostra ou oculta os itens individuais.
6. Clique em **Importar selecionados**. Uma barra de progresso mostra o item atual e uma contagem por categoria.
7. Quando tudo foi importado, a janela fecha e uma mensagem **Import complete!** mostra a contagem de cada categoria. Se algo falhou, foi pulado ou precisa ser conferido, a janela continua aberta: leia os resultados e clique em **Done**. Cada linha informa quantos itens foram importados e quantos foram ignorados porque você já os tinha. Abaixo das contagens, **Não importados** lista o que a pasta contém sem recurso equivalente aqui, e uma lista curta informa quantos chats mantiveram a nota do autor, a persona e as variáveis do chat, quais nomes de usuário do SillyTavern não tinham persona aqui, como os presets posicionam World Info, quais configurações de preset ficaram de fora e quais lorebooks foram vinculados ou tornados globais. O lorebook próprio de um chat (o chat lore do SillyTavern) é ativado nesse chat quando a pasta contém esse lorebook. A importação de um chat isolado o ativa quando já há um lorebook com esse nome aqui; caso contrário, o resultado informa o nome dele, e você pode adicioná-lo em **Configurações do chat > Lorebooks** depois de importá-lo.

**Ignorar o que já está aqui** (ativado por padrão) deixa de fora personagens, chats, personas, presets e lorebooks que você já tem, tanto de uma importação anterior de pasta quanto de arquivos importados um por vez. Um preset ou lorebook conta como já existente quando um com o mesmo nome tem a data do arquivo, então um arquivo que você alterou no SillyTavern é importado de novo como uma nova cópia. Uma persona do SillyTavern com o mesmo nome de uma das suas não é copiada: os chats dela são vinculados à sua. Um chat que uma versão antiga importou como arquivo individual não é reconhecido e é importado novamente.

Em **Teclado**, **Usar atalhos do SillyTavern (Enter envia em Roleplay, ←/→ troca de swipe, → no swipe mais recente cria um novo)** vem desativado por padrão. Marque a opção e, quando a importação terminar, Marinara ativa **Enviar com Enter** para Roleplay e **Setas para a esquerda/direita alternam entre swipes**, para que as teclas funcionem como no SillyTavern. As duas são configurações comuns. Para usar as mesmas teclas sem importar, ou para desativá-las de novo, use **Usar as teclas do SillyTavern** em **Configurações → Conversando → Caixa de mensagem**: um único botão liga/desliga para as duas opções (desativar restaura o padrão das duas). Você também pode mudar cada uma separadamente ali, em **Caixa de mensagem** e **Edição e swipes**.

A maioria dos itens começa selecionada. O Marinara deixa desmarcados os presets de fábrica do SillyTavern, como `deterministic`, `neutral` e os presets `universal-*`, e um aviso informa isso. Deixe-os desmarcados, a menos que você queira cópias.

Se o escaneamento encontrar personagens, mais três opções aparecem:

**Tags do card** (padrão **Todas**):

- **Todas** mantém as tags de origem.
- **Nenhuma** as ignora.
- **Existing only** mantém só as tags que você já tem.

**Scripts de regex** (padrão **Cada personagem**):

- **Cada personagem** mantém os scripts de cada card limitados àquele personagem. Os chats com esse personagem começam com **Scripts de regex com escopo** definido como **Exclusivo**, para que os scripts alterem as mensagens desse personagem, como no SillyTavern. Veja [Scripts de regex](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Global** os adiciona a **Biblioteca → Scripts de regex**, onde são executados em todos os chats. Veja [Scripts de regex](../extending/regex-scripts.md#manage-your-scripts).

**Lorebooks** (padrão **Todos**), para lorebooks dentro de cards de personagem:

- **Todos** importa o lorebook de cada card para a biblioteca de lorebooks.
- **Ocultos** o importa oculto da biblioteca de lorebooks. Ele continua funcionando para seu personagem.
- **Nenhum** mantém os lorebooks só dentro dos cards.

Se não funcionou:

- "Could not find SillyTavern data directory." significa que o Marinara não consegue ler essa pasta. Escolha a pasta principal do SillyTavern.
- "Marinara só pode ler pastas dentro da sua pasta pessoal" significa que a pasta está fora da pasta pessoal do usuário que executa o servidor. Mova a pasta do SillyTavern para dentro dela ou peça a quem executa o servidor para permitir esse local com a configuração `IMPORT_ALLOWED_ROOTS`. Se ela estiver definida, até uma pasta escolhida precisa estar dentro de uma dessas pastas. Veja a [Referência de configuração do servidor](../CONFIGURATION.md).
- Se **Browse** receber um caminho digitado fora da pasta pessoal, o navegador de pastas abre na pasta pessoal.
- Se um item falhar, o Marinara o pula, continua e o lista em avisos na última etapa, por exemplo `Character "Foo": error message`.

## O que acontece com os seus dados

- Arquivos de chat que pertencem a um personagem são importados como ramificações de um só chat. Uma ramificação é uma cópia de um chat que você continua separadamente. Cada chat recebe o nome do arquivo dele no SillyTavern, como na importação de um arquivo por vez. Um arquivo que ainda se chama "New Chat" recebe o nome do personagem.
- Chats em grupo são importados como chats de Roleplay no modo **Individual**, para que cada personagem responda na sua vez, na ordem de fala do SillyTavern. Um arquivo de chat em grupo isolado vincula cada resposta ao personagem de mesmo nome que já está na sua Biblioteca, então importe os personagens primeiro; as falas de quem não tem correspondência ficam sem personagem.
- As mensagens ocultas para a IA no SillyTavern continuam ocultas.
- Os itens importados mantêm a data da última alteração do arquivo de origem, não a data da importação. Cada mensagem de chat mantém a data com que o SillyTavern a salvou.
- A **nota do autor** de um chat é importada com profundidade, frequência e função. Se o SillyTavern a posicionava antes ou depois da string de história, Marinara a acrescenta no chat na profundidade definida, e a importação informa isso. Uma nota que estava desativada no SillyTavern (frequência 0) continua desativada. Uma exportação JSONL grava a nota de volta nas chaves do próprio SillyTavern.
- Um arquivo de chat recebe seu preset de prompt padrão, como um chat que você inicia aqui, e a importação de um arquivo isolado informa o nome dele. Sem um preset padrão, o chat fica sem preset, e a importação informa isso. Escolha outro em **Configurações do chat > Preset de prompt**. Um chat importado como ramificação mantém o preset do chat aberto.
- O **Prompt de sistema** de um card que contém `{{original}}` substitui o **Prompt principal** do preset em chats de Roleplay com um personagem, como no SillyTavern: `{{original}}` vira o texto do prompt principal, que é enviado uma vez, e o card deixa seu prompt de sistema de fora. Um prompt principal que tinha **Forbid Overrides** ativado no SillyTavern é mantido, assim como o prompt principal do preset nos chats em grupo. Um prompt de sistema de card sem `{{original}}` é enviado dentro do card, como antes.
- Um chat é vinculado à persona que o SillyTavern usava: a persona fixada nele ou, na falta dela, a persona com o mesmo nome do usuário do chat. Importe as personas na mesma execução ou crie uma com esse nome antes. Quando não há correspondência, o chat fica sem persona e a importação informa o nome da persona que falta.
- Um preset mantém os dois lugares de World Info do SillyTavern. **World Info (antes)** e **World Info (depois)** viram seções próprias, para que as entradas configuradas para depois do personagem continuem depois dele. Um preset que desativa uma delas deixa essas entradas de fora, como no SillyTavern. Um preset com apenas um lugar para World Info recebe uma seção **World Info** que envia as duas. Um preset importado por uma versão antiga pode ter uma seção **World Info**. Para dividi-lo, importe-o de novo ou, em **Ordem dos prompts**, adicione **Marcador de lorebook (antes)** e **Marcador de lorebook (depois)** onde quiser e remova a seção **World Info** antiga.
- As entradas de World Info posicionadas em torno da nota do autor do SillyTavern entram na profundidade 4 como sistema, onde fica a nota do autor (as entradas depois da nota vêm logo após as que ficam antes dela). As entradas posicionadas em torno das mensagens de exemplo ficam depois das definições dos personagens. A importação informa quantas mudaram de lugar.
- Um preset traz as configurações de amostragem: temperatura, Top P, Top K, Min P, penalidade de frequência e de presença, esforço de raciocínio, o preenchimento inicial do assistente e **Combinar mensagens de sistema**. São os valores iniciais dos chats que usam o preset; os valores próprios de uma conexão ou de um chat ainda prevalecem. O tamanho máximo da resposta e o tamanho do contexto ficam na conexão, e a importação informa os números do arquivo para você defini-los lá. A penalidade de repetição não é mantida nos presets: a importação informa seu valor, e você pode defini-lo em **Parâmetros avançados**, em **Amostradores para o seu próprio servidor**, na conexão ou no chat. Top A não tem configuração aqui e fica de fora.
- O SillyTavern preenche seus prompts marcadores (Histórico do chat, Descrição do personagem, World Info e semelhantes) por conta própria, então alguns arquivos só os indicam na ordem dos prompts. Eles ainda recebem suas seções, e a importação os lista. As entradas da ordem dos prompts sem um prompt no arquivo são listadas como deixadas de fora. Um preset sem a seção **Histórico do chat** não envia nenhuma mensagem do chat: a importação avisa sobre isso, assim como **Configurações do chat > Preset de prompt** enquanto um chat usa esse preset.
- Os lorebooks são vinculados como eram no SillyTavern. O livro de World Info de um card é vinculado ao personagem, assim como os livros extras que `settings.json` atribui a ele. O lorebook de uma persona é vinculado à persona. Os livros que o SillyTavern mantinha ativados para todos os chats se tornam globais. Um livro indicado pelo nome, mas que não está na pasta nem já existe aqui, é listado para que você possa importá-lo e vinculá-lo nas configurações do lorebook. Quando o lorebook próprio de um card tem o mesmo nome que seu livro de World Info, só a cópia do card é vinculada.
- Os lorebooks da pasta usam as configurações de World Info do SillyTavern de `settings.json`: profundidade de varredura, varredura recursiva, limite de passos de recursão (sem limite vira 10, o máximo aqui) e teto do orçamento de tokens. O orçamento principal do SillyTavern é uma parcela do contexto, que não tem equivalente aqui, então os livros mantêm 2.048 tokens, a menos que um teto tenha sido definido.
- As variáveis de um chat (`{{setvar}}` e `{{getvar}}`) viram suas variáveis de chat, e o raciocínio de cada resposta vira seu pensamento.
- Um checkpoint vira uma ramificação do chat de origem, criada depois da última mensagem que eles compartilham, quando ambos são importados na mesma execução.
- A nota do personagem de um card vira seu **Prompt de profundidade** (aba Avançado), enviado na mesma profundidade e no mesmo papel.
- Personagens, personas, lorebooks, presets e chats recebem as tags **Imported** e **ST**, a menos que você desmarque **Tag de importado** ou **Tag de origem** acima de **Importar selecionados**. Os nomes e as descrições ficam como estavam.

## O que não é transferido

O assistente lê só as categorias da primeira tabela. Outros dados do SillyTavern, como as configurações globais do aplicativo e os perfis de conexão, não são importados. A lista **Não importados** no resultado da importação da pasta conta o que foi encontrado sem recurso equivalente aqui: conjuntos de Quick Reply, templates de instruct, templates de contexto e prompts de sistema.

Também ficam de fora:

- Scripts de regex que atuam só em comandos de barra, World Info ou raciocínio, que os scripts de regex daqui não abrangem. A importação os conta.
- A posição da nota do autor. A nota sempre entra no chat na sua profundidade.
- STscript, logit bias e CFG, que não têm equivalente aqui. Veja [Vindo do SillyTavern](coming-from-sillytavern.md#not-available-or-different).

Chats importados antes de as datas das mensagens serem lidas receberam o horário da importação como data das mensagens. Para corrigir um, exclua-o e importe o arquivo de novo (em uma importação de pasta, desmarque **Ignorar o que já está aqui**).

## Guias relacionados

- [Importando e exportando cartões de personagem](../characters/import-export.md)
- [Importando e exportando lorebooks](../lorebooks/import-export.md)
- [Exportando e importando chats](../chats/export-import.md)
- [Scripts de regex](../extending/regex-scripts.md)
