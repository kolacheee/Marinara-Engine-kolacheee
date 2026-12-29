# Repositórios de agentes e External Extensions

Marinara instala seus agentes oficiais de um catálogo confiável. Este guia trata das outras fontes: arquivos de agentes de outras pessoas, repositórios do GitHub de agentes e conjuntos de regras de Game Mode, e extensões de terceiros. Todas ficam desativadas até você permiti-las, porque executam prompts ou código que ninguém verificou.

<a id="how-installed-agent-packages-are-kept"></a>

## Como os pacotes de agentes instalados são mantidos

Instale os agentes oficiais opcionais dentro do aplicativo: **Biblioteca → Agentes**. Marinara escolhe o catálogo [Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents) que corresponde à sua versão principal.

- **Atualizações:** Marinara pergunta antes de baixar uma versão nova de um pacote instalado. **Not now** (agora não) mantém a versão atual e deixa o botão **Update** (atualizar) na página Agentes. Uma instalação nova não tem pacotes.
- **Onde os pacotes ficam:** `DATA_DIR/capability-packages`. Volumes do Docker, pastas de dados personalizadas, backups e atualizações normais os preservam. Isso vale para o aplicativo para computador, Docker e Termux. Um navegador em outro dispositivo, como o Safari em um iPhone, usa os pacotes do Marinara que ele abre. Quando o [aplicativo para iPhone e iPad](../installation/iphone-app.md) roda Marinara por conta própria, ele só executa pacotes do catálogo oficial que foram baixados nesse dispositivo.
- **Uso de disco:** Marinara mantém a versão atual e a anterior de cada pacote e exclui as versões mais antigas e as cópias temporárias em `DATA_DIR/capability-runtime-snapshots`. Os dados dos pacotes nunca são excluídos.
- **Offline:** os pacotes instalados continuam funcionando na versão em que estão quando o GitHub está inacessível, quando uma atualização é recusada ou quando a verificação falha.

<a id="allow-custom-agent-imports"></a>

## Permitir importações de agentes personalizados

Arquivos, pastas e repositórios externos de agentes vêm bloqueados. Para liberá-los, ative **Allow custom Agent imports** (permitir importações de agentes personalizados) em **Configurações → Avançado → Segurança**. Isso não exige variável de ambiente. Os controles de importação ficam cinza até você ativar a opção.

Cada importação mostra primeiro os recursos solicitados pelo agente, e cada permissão precisa da sua aprovação. Desligar o botão liga/desliga interrompe os agentes importados. Os agentes criados no Marinara e os pacotes oficiais não são afetados. Para ver as etapas de importação e o que Marinara remove de um agente importado, veja [Importar e exportar agentes](custom-agents.md#import-and-export-agents).

<a id="add-a-custom-agent-repository"></a>

## Adicionar um repositório de agentes personalizados

Os repositórios ficam desativados por padrão porque seus prompts e ferramentas não foram verificados.

1. No computador que executa Marinara, defina `ENABLE_CUSTOM_AGENT_REPOS=true` no `.env`. Veja [Editar o arquivo .env](../CONFIGURATION.md#edit-the-env-file).
2. Ative **Permitir importações de agentes personalizados** em **Configurações → Avançado → Segurança**.
3. Abra **Biblioteca → Agentes**, escolha **Fontes personalizadas** no menu **⋯** ao lado do título e digite o endereço de um repositório público do GitHub. Apenas URLs da raiz de repositórios do GitHub são aceitas.
4. Confira a prévia e confirme para adicionar a fonte.

A sincronização é manual. Marinara nunca clona nem consulta repositórios em segundo plano. Aplicar alterações posteriores de uma fonte também exige a sua confirmação.

### O que um repositório pode conter

Um repositório pode conter agentes, conjuntos de regras de Game Mode ou ambos. Na raiz:

- `agents.json` é um array no formato de agentes para download:

  ```json
  [
    {
      "id": "continuity-helper",
      "name": "Continuity Helper",
      "description": "Checks recent turns for contradictions.",
      "phase": "post_processing",
      "enabledByDefault": false,
      "category": "writer",
      "defaultPromptTemplate": "Check {{messages}} for continuity errors."
    }
  ]
  ```

- `rulesets` contém um conjunto de regras por arquivo `.json`, até 32 arquivos de 512 KB. Só os arquivos que ficam diretamente dentro dessa pasta são lidos. A prévia lista o nome, a versão e a cobertura de cada conjunto. O texto de Game Master de um conjunto vai para o modelo em toda partida que o usa, então instale apenas conjuntos de pessoas em quem você confia.

Os conjuntos de regras importados recebem o nome do proprietário do repositório, como `alice/my-5e`, para nunca usarem um nome oficial. Todas as versões são mantidas, e uma partida continua usando a versão exata com que começou. Se a mesma versão chegar com conteúdo diferente, Marinara mantém a instalada e orienta você a pedir ao autor que aumente o número da versão. Um arquivo que Marinara não consegue ler é listado com o motivo e ignorado.

### O que uma sincronização muda

Na sincronização, os valores remotos de prompt, configurações e ferramentas substituem os valores gerenciados pelo repositório mostrados na prévia. Suas escolhas de conta e imagens continuam locais. Se um agente for removido do repositório, sua cópia continua como um agente local normal e perde apenas o vínculo com o repositório. Remover uma fonte faz o mesmo com os agentes dela, e seus conjuntos de regras continuam instalados.

## Permitir que um agente leia sua própria saída anterior

Agentes personalizados podem ativar **Previous output** (saída anterior) em **Context Sources** (fontes de contexto) para ler sua própria última saída bem-sucedida, incluindo um campo privado de contexto JSON. Veja [Outras configurações](custom-agents.md#other-settings).

<a id="allow-external-extensions"></a>

## Permitir External Extensions

Importações de extensões de terceiros precisam de duas autorizações: `ENABLE_EXTERNAL_EXTENSIONS=true` no `.env` (a permissão de quem opera o host) e **Permitir a importação de extensões de terceiros** em **Configurações → Avançado → Segurança** (a sua aceitação). Então a seção **External Extensions** (extensões externas) aparece em **Biblioteca → Extensões**. Para ver as etapas, os formatos de arquivo e os riscos de **Full page access** (acesso total à página), veja [Permitir importações de terceiros](../extending/personal-extensions.md#allow-third-party-imports).

## Guias relacionados

- [Agentes: ajudantes de IA para os seus chats](agents-overview.md)
- [Como criar agentes personalizados](custom-agents.md)
- [Personal Extensions](../extending/personal-extensions.md)
- [Referência de configuração do servidor](../CONFIGURATION.md#privileged-apis-admin_secret)
