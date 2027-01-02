# Ferramentas personalizadas e chamada de funções

Uma ferramenta personalizada (também chamada de função) permite que a IA execute uma pequena ação durante um chat. A ação pode devolver um texto fixo, chamar um endereço web ou rodar um script curto no servidor. Use uma quando quiser que a IA consulte ou calcule algo em vez de chutar.

A chamada de funções significa que a IA pede ao aplicativo que execute uma ação e depois usa o resultado na resposta. Marinara já vem com ferramentas integradas, como rolagens de dados, busca em lorebook e atualizações do estado do jogo. As suas ferramentas personalizadas funcionam ao lado delas. Uma ferramenta personalizada não fica presa a um card de personagem. Você a ativa em um chat ou a anexa a um agente (um ajudante que roda junto com o seu chat).

> **Observação:** as ferramentas precisam de uma conexão que tenha suporte a elas. As conexões de assinatura do Claude e do Grok ignoram definições de ferramentas, então **Configurações do chat** mostra um aviso e desativa os controles de ferramentas para elas. Os comandos de texto e as tags de dados continuam funcionando.

## Criar uma ferramenta

Antes de começar: suas ferramentas ficam na página **Ferramentas personalizadas**. Abra **Biblioteca → Ferramentas personalizadas**. Ela lista as ferramentas à esquerda e permite editar a selecionada à direita. Você também pode começar uma ferramenta a partir de um chat em **Configurações do chat → Chamada de funções → Adicionar funções → Nova função personalizada**. No layout clássico, as ferramentas ficam na seção **Funções** do painel **Presets** (ícone de chave inglesa). Se você abrir Marinara de outro dispositivo, primeiro salve o segredo de administrador em **Configurações → Avançado → Segurança**. Ele precisa coincidir com o `ADMIN_SECRET` do servidor; veja a [Referência de configuração do servidor](../CONFIGURATION.md).

<a id="creating-a-tool"></a>

Para uma primeira tentativa, escolha **Resultado estático**: ele não precisa de mais nada.

1. Abra **Biblioteca → Ferramentas personalizadas** e clique em **Nova ferramenta**. Um editor de ferramenta em branco se abre.
2. Digite um nome em snake_case minúsculo, como `check_weather`. Esse é exatamente o nome que a IA chama. Ele começa com uma letra minúscula e depois usa letras minúsculas, números e sublinhados.
3. Preencha **Description** (descrição). Escreva o texto como uma instrução para a IA, porque a IA o lê para decidir quando chamar a ferramenta. Exemplo: `Get the current weather for a city the user names.`
4. Adicione os parâmetros de que a ferramenta precisa (veja [Adicionar parâmetros](#add-parameters)).
5. Escolha um tipo no menu suspenso **Tipo de execução**: **Resultado estático**, **Webhook** ou **Script**. A descrição do tipo aparece abaixo do menu suspenso.
6. Preencha o campo desse tipo (veja [Escolher um tipo de execução](#choose-an-execution-type)).
7. Clique em **Save** (salvar). Um aviso verde **Saved** pisca perto do botão.

Regras para nomes e descrições:

- O nome tem de 1 a 100 caracteres. A descrição tem de 1 a 500 caracteres.
- Duas ferramentas não podem ter o mesmo nome, e uma ferramenta não pode usar um nome integrado, como `roll_dice`, `update_game_state`, `set_expression`, `trigger_event`, `search_lorebook`, `web_search`, `web_fetch` ou `update_about_me`. Um conflito mostra uma mensagem como `"your_name" is a reserved built-in tool name.`
- Se você sair do editor com alterações não salvas, uma faixa oferece **Keep editing** (continuar editando), **Discard** (descartar) ou **Save & close** (salvar e fechar).

## Gerenciar suas ferramentas

Na página **Ferramentas personalizadas**, cada ferramenta da lista mostra o nome, o tipo e a quantidade de parâmetros, com um botão liga/desliga. Clique em uma ferramenta para editá-la.

- **Importar**, acima da lista, carrega ferramentas de um arquivo `.zip` ou `.json`. As ferramentas Webhook e Script são importadas desligadas, para que você possa verificá-las antes de ativá-las.
- **Exportar tudo** salva todas as ferramentas em `marinara-functions.zip`. Se um endereço de webhook for incluído, Marinara avisa antes, porque o endereço pode conter uma chave.
- **⋯** em uma ferramenta (ou um clique com o botão direito nela) oferece **Exportar**, **Selecionar** e **Excluir**.
- **Selecionar**, acima da lista, permite escolher várias ferramentas e depois usar **Exportar** ou **Excluir** na barra abaixo da lista.

No layout clássico, o cabeçalho **Funções** tem **Criar função**, **Importar funções de ZIP ou JSON** e **Exportar funções para ZIP**, e cada linha tem **Editar função** e **Excluir função**.

<a id="add-parameters"></a>

## Adicionar parâmetros

Os parâmetros são os valores de entrada que a IA envia quando chama a sua ferramenta. Cada um tem um nome, um tipo, uma marcação de obrigatório e uma descrição.

1. No grupo **Parâmetros**, clique em **Adicionar parâmetro**.
2. Digite um nome, como `city`.
3. Escolha um tipo: `string`, `number`, `boolean`, `array` ou `object`.
4. Ative **Required** (obrigatório) se a IA sempre precisar enviar esse valor.
5. Escreva uma descrição que diga à IA o que o valor significa, como `The city name to look up, such as Tokyo.`
6. Opcional: para um parâmetro `string` ou `number`, liste os valores que a IA pode enviar em **Valores permitidos**. Digite-os separados por vírgulas, como `celsius, fahrenheit`, e pressione Enter. Deixe vazio para aceitar qualquer valor.

A IA vê a lista quando chama a ferramenta. Se enviar outro valor, Marinara recusa a chamada e informa à IA quais valores são permitidos, para que ela possa tentar novamente. Letras maiúsculas fazem diferença: `Celsius` não é `celsius`. Para remover um valor, clique no **×** ao lado dele. Mudar o tipo limpa a lista.

> **Observação:** modelos Gemini não conseguem ler uma lista de números. Escreva os números na descrição também, para que a IA os conheça antes da primeira chamada.

Adicione mais linhas com **Adicionar parâmetro** ou remova uma linha com o botão de menos dela. Uma linha com o nome vazio é descartada ao salvar.

Se a IA parece nunca chamar uma ferramenta importada, os parâmetros dela podem ser inválidos, e então o aplicativo ignora a ferramenta sem avisar você. Exclua os parâmetros e adicione-os de novo à mão.

<a id="choose-an-execution-type"></a>

## Escolher um tipo de execução

### Resultado estático

Uma ferramenta **Resultado estático** devolve o mesmo texto toda vez. Ela não precisa de nenhum serviço externo. A descrição dela diz **Retorna um texto fixo quando é chamada.**

O único campo é **Resultado estático**, uma caixa de várias linhas. Se você deixá-la vazia, a ferramenta devolve `OK`.

Exemplo: uma ferramenta chamada `store_hours`, sem parâmetros, com este **Resultado estático**:

```text
We are open Monday to Friday, 9am to 5pm. We are closed on weekends.
```

Quando a IA chama `store_hours`, ela recebe esse texto junto com o nome da ferramenta e os argumentos que enviou, e pode informar o seu horário ao usuário.

### Webhook

Uma ferramenta **Webhook** envia a chamada para um endereço web e devolve a resposta desse serviço à IA. Um webhook é um endereço que recebe dados e devolve dados. A descrição dela diz **Sends a POST request to an external URL.**

O único campo é **Webhook URL**. O aplicativo envia uma requisição POST, que é uma forma de mandar dados para um serviço web. O corpo é JSON, um formato de texto simples para dados estruturados, com este formato:

```json
{ "tool": "your_tool_name", "arguments": { ... } }
```

Se você ativar **Include hidden chat context** (incluir o contexto oculto do chat), o corpo também traz um valor `context`. O serviço responde com JSON ou texto simples, e essa resposta volta para a IA.

Um endereço de webhook costuma conter um token secreto, então, depois que você salva, **Webhook URL** mostra pontos no lugar do endereço. Deixe os pontos para manter o endereço salvo ou troque-os por um novo endereço.

Exemplo: uma ferramenta chamada `check_weather` com um parâmetro obrigatório do tipo string, `city`, e este **Webhook URL**:

```text
https://api.example.com/weather
```

Quando a IA a chama com `city` valendo Tokyo, o seu serviço consulta a previsão do tempo e responde, e a IA usa a resposta na mensagem dela.

Limites:

- A resposta tem limite de 512 KB.
- Cada chamada tem um tempo limite. O padrão é 60 segundos (`CUSTOM_TOOL_TIMEOUT_MS`).
- Por padrão, só endereços `https://` são aceitos. Endereços privados e locais, como `localhost` ou um endereço da rede doméstica, ficam bloqueados até que um administrador do servidor os libere. Veja a [Referência de configuração do servidor](../CONFIGURATION.md).
- Se a chamada falhar ou estourar o tempo limite, a IA recebe um resultado de erro e o chat continua.

Se não funcionou: confira se o endereço começa com `https://` e se está acessível. Um endereço local continua bloqueado, a menos que o administrador o libere. Um serviço lento pode bater no limite de 60 segundos.

### Script

Uma ferramenta **Script** roda um trecho curto de JavaScript no servidor e devolve o resultado. JavaScript é uma linguagem de programação comum. A descrição dela diz **Runs a JavaScript expression server-side.**

As ferramentas de script vêm desativadas por padrão. Se o seu servidor não as ativou, **Script** fica esmaecido no menu suspenso **Tipo de execução**, e uma faixa âmbar diz **As ferramentas de script estão desativadas neste servidor.** Para ativá-las, o administrador do servidor adiciona esta linha ao arquivo `.env` do servidor. Marinara detecta a mudança por conta própria, então não é preciso reiniciar (veja [Chaves de recursos](../settings/features.md#server-switches-in-env)); recarregue a página depois.

```text
CUSTOM_TOOL_SCRIPT_ENABLED=true
```

Quando o aplicativo do celular roda Marinara no próprio celular, em vez disso ative **Run custom script tools** (executar ferramentas de script personalizadas) em **Settings → Advanced → Custom script tools** (Configurações → Avançado → Ferramentas de script personalizadas). A mudança vale na hora.

O único campo é **Corpo do script**. O script lê `args` (os valores que a IA enviou) e precisa devolver um resultado com `return`. `JSON`, `Math` e `Date` estão disponíveis.

Exemplo: uma ferramenta chamada `add_numbers` com dois parâmetros obrigatórios do tipo number, `x` e `y`, e este **Corpo do script**:

```js
const result = args.x + args.y;
return { sum: result };
```

Quando a IA a chama com `x` valendo 2 e `y` valendo 3, a ferramenta devolve a soma 5. Se o script lançar um erro, a IA recebe um resultado de erro.

Para acompanhar o que um script faz, escreva no console dele com `console.log`, `console.info`, `console.debug`, `console.warn` ou `console.error`:

```js
console.log("Adding", args);
```

A IA nunca vê essa saída. Você a encontra em dois lugares:

- No log do servidor, com o nome da ferramenta. `console.warn` e `console.error` geram um aviso, que o log mostra por padrão. Os outros três aparecem só no nível `debug`. Veja [Níveis de log](../CONFIGURATION.md#logging-levels).
- Junto com o erro em **Falhas recentes** da ferramenta, se a chamada falhou. Veja [Veja como uma ferramenta funciona nos seus chats](#see-how-a-tool-does-in-your-chats).

Marinara mantém as primeiras 20 entradas de cada chamada e até 512 caracteres de cada entrada, mesmo quando o script lança um erro ou atinge o tempo limite. `args` e `context` podem conter texto do seu chat, então confira o log antes de compartilhá-lo.

Um script roda código de verdade no seu servidor, dentro de uma sandbox (uma área isolada que limita o que o código pode fazer):

- Sem acesso à rede e sem acesso a arquivos.
- Sem acesso a variáveis de ambiente nem a segredos do servidor.
- Um tempo limite. O padrão é 60 segundos.

A sandbox não é um isolamento completo do sistema operacional. Quem consegue criar ferramentas ainda pode escrever um script que desperdiça CPU ou memória. Ative as ferramentas de script apenas em servidores de confiança e tenha cuidado com scripts escritos por outras pessoas.

Se não funcionou: quando **Script** estiver esmaecido, peça ao administrador para definir `CUSTOM_TOOL_SCRIPT_ENABLED=true` e depois recarregue a página. Quando Marinara roda no celular, em vez disso ative **Run custom script tools**.

### Incluir o contexto oculto do chat

As ferramentas **Webhook** e **Script** podem receber dados extras do chat que a IA não vê como entradas da ferramenta. Ative **Include hidden chat context** no editor da ferramenta (desativado por padrão). A sua ferramenta então recebe um valor `context` que pode incluir:

- o modo do chat
- o nome da persona ativa e os nomes dos personagens
- as variáveis salvas do chat
- no Game Mode, o estado do jogo

Assim, uma ferramenta personaliza o resultado sem que a IA precise passar todos esses dados.

## Ativar ferramentas em um chat

Criar uma ferramenta não faz a IA usá-la. Você também precisa ativar o uso de ferramentas no chat.

1. Abra um chat e depois abra **Configurações do chat**.
2. Abra a seção **Chamada de funções**, que tem o ícone de chave inglesa.
3. Ative **Permitir que o modelo use ferramentas**. A descrição dela diz **Allow AI to call functions (dice rolls, game state, etc.)**. Em um chat novo, ela vem desativada.
4. Confira se funciona: pergunte à IA algo que a sua ferramenta responde, como "What are your store hours?" no exemplo de `store_hours`. A resposta deve usar o texto da ferramenta.

Com **Permitir que o modelo use ferramentas** ativado e nada adicionado abaixo dele, o chat pode usar todas as ferramentas ativadas globalmente que sejam compatíveis com ele: as ferramentas integradas e cada ferramenta personalizada cujo botão liga/desliga está ativado em **Biblioteca → Ferramentas personalizadas**. Os chats de Game também precisam de **Let the GM search lore** (permitir que o GM busque lore) para `search_lorebook`.

> **Observação:** Algumas ferramentas integradas ficam desativadas até você marcá-las, mesmo com **Permitir que o modelo use ferramentas** ativado. `web_fetch` é uma delas, porque permite que a IA escolha qual endereço web ler. As ferramentas do Spotify funcionam da mesma forma.

Para limitar um chat a um conjunto escolhido:

1. Clique em **Adicionar funções**. Abre-se um seletor com um campo de busca que procura só pelo nome das ferramentas.
2. Marque as ferramentas que quiser. A lista mistura ferramentas integradas e personalizadas.
3. Clique em **Adicionar selecionadas**.

Depois que você adiciona qualquer ferramenta, só essas ferramentas funcionam naquele chat. **Nova função personalizada**, o botão abaixo de **Adicionar funções**, abre o editor de ferramentas para uma ferramenta nova.

Os chats de Game podem usar uma conexão separada para o planejamento de ferramentas. Veja [Planejamento opcional de ferramentas e buscas de lore](../game/getting-started.md#optional-tool-planning-and-lore-searches) para saber o custo e o funcionamento.

Se não funcionou: confirme que **Permitir que o modelo use ferramentas** está ativado, que a ferramenta está na lista do chat, se você adicionou ferramentas específicas, e que o botão liga/desliga da ferramenta em **Biblioteca → Ferramentas personalizadas** está ativado. Uma **Description** mais clara e descrições de parâmetros mais claras ajudam a IA a decidir quando chamá-la.

## Anexar ferramentas a um agente

Você também pode dar uma ferramenta a um agente, em vez de a um chat.

1. Abra **Biblioteca → Agentes** e abra um agente.
2. Abra o grupo **Ferramentas / Chamadas de função** dele.
3. Ative as ferramentas que esse agente pode usar.

Você ainda precisa ativar **Permitir que o modelo use ferramentas** na seção **Chamada de funções** do chat. O rodapé do editor de agentes lembra você disso. Para agentes em geral, veja [Como criar agentes personalizados](../agents/custom-agents.md).

<a id="see-how-a-tool-does-in-your-chats"></a>

## Veja como uma ferramenta funciona nos seus chats

Marinara pode contar quantas vezes a IA chama cada ferramenta personalizada e quantas chamadas falham. Use isso para descobrir se a IA envia valores errados ou se a própria ferramenta falha.

1. Vá até **Configurações → Avançado → Lorebooks** e ative **Estatísticas de lorebooks e ferramentas**. A opção vem desativada, e só as chamadas feitas enquanto ela está ativada são contadas.
2. Use a ferramenta em um chat ou por meio de um agente.
3. Abra **Biblioteca → Ferramentas personalizadas** e clique na ferramenta. O grupo **Uso** no fim do editor mostra **Chamadas**, **Chamadas com falha** e **Última chamada**.

**Falhas recentes** lista os últimos cinco erros, do mais novo para o mais antigo. Cada um mostra o horário e os argumentos, que são os valores enviados pela IA. Argumentos longos são cortados. Se um script escreveu no console antes de falhar, clique em **Saída do console** para ler. Na lista de ferramentas, toda ferramenta com chamadas que falharam mostra isso em vermelho, como **Chamadas com falha: 2 de 9**.

Um erro que começa com `Invalid arguments` significa que a IA enviou os valores errados, então a ferramenta não rodou. Descreva os parâmetros com mais clareza ou desative **Obrigatório** para um valor que a ferramenta pode dispensar. Depois, clique em **Limpar estatísticas** para reiniciar as contagens.

Excluir uma ferramenta exclui suas estatísticas. Uma ferramenta exportada não as inclui.

O log do servidor também recebe um aviso para cada chamada que falha, mesmo com a opção desativada. O aviso mostra o nome da ferramenta, seu tipo e o erro, mas nunca o endereço de um webhook. Os argumentos só aparecem no log no nível `debug`. Veja [Níveis de log](../CONFIGURATION.md#logging-levels).

## Exportar e importar ferramentas

- Para exportar uma ferramenta, abra-a e escolha **Exportar** no menu **⋯** no topo do editor, ou escolha **Exportar** no menu **⋯** da ferramenta na lista. Isso salva um arquivo `.json`.
- Para exportar todas as ferramentas, clique em **Exportar tudo** acima da lista.
- Para importar, clique em **Importar** acima da lista e escolha um arquivo `.json` ou `.zip`. Uma mensagem informa quantas ferramentas foram importadas.

No layout clássico, essas opções são **Exportar a função**, **Exportar funções para ZIP** e **Importar funções de ZIP ou JSON**.

Uma exportação deixa de fora cada **URL do webhook** salva. Depois de importar uma ferramenta de webhook, informe o endereço dela de novo.

As ferramentas de webhook e de script importadas são sempre salvas desativadas, com **Include hidden chat context** desligado, mesmo que o arquivo peça um dos dois. Marinara então mostra o tipo, o endereço do webhook e as permissões que o arquivo pediu. Abra cada ferramenta importada, inspecione-a e ative-a só se confiar nela. As ferramentas estáticas mantêm o estado de ativação importado.

Uma importação ignora qualquer ferramenta cujo nome conflite com uma ferramenta existente ou integrada. Os pacotes de agente não incluem ferramentas personalizadas: exporte-as e revise-as separadamente e anexe-as depois de importar o agente.

## Guias relacionados

- [Como criar agentes personalizados](../agents/custom-agents.md)
- [Integração com o Home Assistant](../integrations/home-assistant.md)
- [Referência de configuração do servidor](../CONFIGURATION.md)
