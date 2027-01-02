# Chaves de recursos

Alguns comportamentos do servidor são opcionais. Todas as chaves começam desligadas, exceto **Recuperar mensagens de chat excluídas**, que começa ligada para que uma mensagem excluída possa ser recuperada com **Desfazer**. Elas ficam em lugares diferentes nas **Configurações**:

- **Seleções estáveis de lorebook**, **Estatísticas de lorebooks e ferramentas** e **Vetores ativados para novos lorebooks**: **Configurações → Avançado → Lorebooks**.
- **Repetir chamadas de provedor que falharam** e **Shuffle com pesos**: **Configurações → Avançado → Tempos limite e novas tentativas**.
- **Recuperar mensagens de chat excluídas**: **Configurações → Dados → Excluídos recentemente**.

Ou busque o nome da chave nas Configurações: cada chave tem seu próprio resultado.

As alterações valem imediatamente, sem reiniciar o servidor nem recarregar a página.

<a id="overview"></a>
<a id="switches-at-a-glance"></a>

## Visão geral dos botões liga/desliga

Esta é a lista única de chaves. Os outros guias apontam para ela.

| Chave | Padrão | Onde fica nas Configurações | Variável de ambiente | Precisa reiniciar |
| --- | --- | --- | --- | --- |
| **Seleções estáveis de lorebook** | Desligada | **Configurações → Avançado → Lorebooks** | `LOREBOOK_STABLE_GROUP_WINNERS` | Não |
| **Repetir chamadas de provedor que falharam** | Desligada | **Configurações → Avançado → Tempos limite e novas tentativas** | `PROVIDER_RETRY_TRANSIENT_ERRORS` | Não |
| **Estatísticas de lorebooks e ferramentas** | Desligada | **Configurações → Avançado → Lorebooks** | nenhuma | Não |
| **Recuperar mensagens de chat excluídas** | Ligada | **Configurações → Dados → Excluídos recentemente** | nenhuma | Não |
| **Vetores ativados para novos lorebooks** | Desligada | **Configurações → Avançado → Lorebooks** | `LOREBOOK_NEW_BOOK_VECTORS` | Não |
| **Shuffle com pesos** | Desligada | **Configurações → Avançado → Tempos limite e novas tentativas** | nenhuma | Não |

"Precisa reiniciar" vale tanto para a chave quanto para a variável: uma mudança nas Configurações vale imediatamente, e uma mudança na variável no `.env` vale assim que Marinara lê o arquivo (veja [Reiniciar ou recarregar sem reinício](../CONFIGURATION.md#restart-or-hot-reload)). Os identificadores das configurações estão listados em [Chaves](#switches).

<a id="server-switches-in-env"></a>

## Chaves do servidor no .env

Estas não são chaves de recursos, mas ativam código de outras pessoas ou um recurso do servidor, por isso costumam gerar dúvidas junto com elas. Cada uma vem desligada por padrão e só pode ser definida no `.env`.

| Variável | O que libera | Precisa reiniciar |
| --- | --- | --- |
| `CUSTOM_TOOL_SCRIPT_ENABLED` | O tipo **Script** no editor de Ferramentas personalizadas. Veja [Ferramentas personalizadas](../extending/custom-tools.md#script). | Não |
| `ENABLE_EXTERNAL_EXTENSIONS` | O botão liga/desliga **Permitir a importação de extensões de terceiros** em **Configurações → Avançado → Segurança**. Veja [Extensões pessoais](../extending/personal-extensions.md#allow-third-party-imports). | Não |
| `ENABLE_CUSTOM_AGENT_REPOS` | Repositórios de agentes do GitHub em **Biblioteca → Agentes → Fontes personalizadas**, com **Permitir importações de agentes personalizados** ativado. | Não |
| `MULTIPLAYER_ENABLED` | Salas multijogador. Veja [Multijogador opcional](../CONFIGURATION.md#optional-multiplayer). | Sim |

"Não" significa que Marinara detecta a mudança no `.env` sozinho. Recarregue a página depois para que o aplicativo a reconheça. Se o monitoramento do `.env` estiver desligado (`MARINARA_ENV_WATCH=0`), reinicie.

<a id="switches"></a>

## Chaves

<a id="stable-lorebook-picks"></a>

### Reutilizar seleções de grupos de lorebook

Identificador: `stableLorebookGroupPicks`. Variável de ambiente: `LOREBOOK_STABLE_GROUP_WINNERS`.

Ligada: um grupo de inclusão de lorebook mantém o mesmo vencedor no chat enquanto os candidatos correspondentes não mudarem. Outros chats e conjuntos de candidatos podem escolher de outra forma.

Desligada: o vencedor é sorteado novamente a cada geração.

<a id="retry-failed-provider-calls"></a>

### Repetir erros de conexão com o provedor

Identificador: `providerRetry`. Variável de ambiente: `PROVIDER_RETRY_TRANSIENT_ERRORS`.

Ligada: conexão recusada ou inacessível, ou erro de gateway 502/503, é repetido até duas vezes após uma breve espera aleatória, somente antes de qualquer texto chegar. Um 504 ou conexão interrompida nunca é repetido. Se a conexão tem fallback, Marinara não tenta de novo e usa o fallback imediatamente.

Desligada: apenas limites de taxa são repetidos.

### Estatísticas de lorebooks e ferramentas

Identificador: `usageAndActivationStats`. Sem variável de ambiente.

Ligada: depois que uma resposta é salva com sucesso, Marinara registra quais entradas de lorebook foram ativadas, para você poder ordenar e filtrar as entradas pelo uso no editor de lorebooks. O texto adicionado com **Continuar** não acrescenta registros de ativação.

Marinara também conta quantas vezes cada ferramenta personalizada é chamada e quantas chamadas falham. O editor de ferramentas mostra as contagens e os últimos cinco erros. Veja [Ver o desempenho de uma ferramenta nos seus chats](../extending/custom-tools.md#see-how-a-tool-does-in-your-chats).

Desligada: nada é registrado, e os editores de lorebooks e de ferramentas escondem as estatísticas.

<a id="keep-deleted-conversation-messages"></a>

### Recuperar mensagens de chat excluídas

Identificador: `messageTrash`. Sem variável de ambiente.

Ligada (o padrão): as mensagens de chat excluídas vão para a aba **Lixeira** da busca do chat, e o aviso **Mensagem movida para a lixeira** oferece **Desfazer**. Use **Restaurar** na aba Lixeira em até 30 dias; depois disso, elas são removidas de vez. As mensagens de Game e as exclusões por rollback continuam permanentes.

Desligada: as mensagens excluídas são removidas na hora.

### Vetores ativados para novos lorebooks

Chave de configuração: `newLorebookVectors`. Variável de ambiente: `LOREBOOK_NEW_BOOK_VECTORS`.

Ligado: um novo lorebook começa com **Vetores** ativados, para que as entradas possam ser vetorizadas e encontradas pelo significado desde o início.

Desligado: um novo lorebook começa com **Vetores** desativados. As palavras-chave continuam funcionando, e você pode ativar **Vetores** no lorebook depois.

Esse botão liga/desliga define apenas o valor inicial dos lorebooks criados sem um valor próprio de **Vetores**: **Criar lorebook** (que mostra o botão liga/desliga para você poder alterá-lo para aquele lorebook), importações cujo arquivo não tem configuração própria e lorebooks feitos pelo Game Mode ou pelo Lorebook Keeper. Os lorebooks existentes mantêm a própria configuração. Os lorebooks que a Professor Mari cria já começam com **Vetores** ativados.

### Shuffle com pesos

Identificador: `weightedShuffle`. Sem variável de ambiente.

Ligada: cada modelo no grupo de Shuffle tem um peso, e um modelo com peso maior é escolhido com mais frequência. Os campos de peso aparecem ao lado dos modelos na lista de Shuffle do seletor de modelos de um chat. Veja [Escolha alguns modelos com mais frequência](../connections/organizing-connections.md#pick-some-models-more-often).

Desligada: todos os modelos do conjunto têm a mesma chance. Os pesos salvos são mantidos.

## Precedência

1. **Variável de ambiente.** Quando definida, prevalece sobre a chave salva, tanto para ligar quanto desligar. Settings mostra a chave bloqueada com o nome da variável. Um valor vazio conta como não definido.
2. **Chave salva.** O valor salvo nas Configurações, no lugar indicado na tabela de [Visão geral](#overview).
3. **Padrão.** Desligada, exceto **Recuperar mensagens de chat excluídas**, que fica ligada.

| Variável | Controla | Valores |
| --- | --- | --- |
| `LOREBOOK_STABLE_GROUP_WINNERS` | Reutilizar seleções de grupos de lorebook | `true`, `1`, `yes` ou `on` ativam. Qualquer outro valor desativa. |
| `PROVIDER_RETRY_TRANSIENT_ERRORS` | Repetir erros de conexão com o provedor | `true`, `1`, `yes` ou `on` ativam. Qualquer outro valor desativa. |
| `LOREBOOK_NEW_BOOK_VECTORS` | Vetores ativados para novos lorebooks | `true`, `1`, `yes` ou `on` ligam. Qualquer outro valor desliga. |

As variáveis são lidas em cada verificação, portanto mudanças no `.env` não exigem reinício.

## Para desenvolvedores

<a id="where-the-settings-are-stored"></a>

As chaves são salvas juntas na configuração de aplicativo `features`, um objeto JSON de booleanos. Só valores diferentes do padrão são armazenados. Uma chave ausente, um objeto vazio ou um valor ilegível significam o padrão: tudo desligado, exceto **Recuperar mensagens de chat excluídas**. O servidor mantém uma cópia em memória, e qualquer gravação na linha `features` atualiza essa cópia na hora. A API é `GET` e `PUT /api/app-settings/features`. `PUT` substitui o objeto inteiro e recusa chaves desconhecidas ou valores que não sejam booleanos.

O registro é `packages/shared/src/schemas/feature-settings.schema.ts`: nomes e padrões. Adicione a chave em `FEATURE_SWITCH_NAMES`, `FEATURE_SWITCH_DEFAULTS` e `featureSettingsSchema`, forneça rótulo e ajuda em `settings.features.<key>` no catálogo inglês (ou em outro nome listado em `TEXT_KEYS` de `FeatureSwitchesSettings.tsx`) e inclua em `SERVER_SWITCHES` de `packages/client/src/components/panels/settings/FeatureSwitchesSettings.tsx` para aparecer em Settings. No servidor, verifique com `isFeatureEnabled("<key>")` de `packages/server/src/services/features/feature-settings.ts`. No cliente, use `useFeatureEnabled("<key>")` de `packages/client/src/hooks/use-feature-settings.ts`.

## Guias relacionados

- [Visão geral das configurações](settings-overview.md)
- [Referência de configuração do servidor](../CONFIGURATION.md#feature-switches)
- [Ações de mensagem](../chats/messages.md)
