# Armazenamento nativo em arquivos

Este guia explica a arquitetura de persistência local do Marinara Engine. Para ver a organização das pastas do ponto de vista do usuário, veja [Onde Marinara salva os seus dados](../data/where-data-is-stored.md).

## Fonte da verdade

Marinara salva as linhas do aplicativo como snapshots JSON dentro da pasta `DATA_DIR/storage`:

```text
storage/
├── manifest.json
└── tables/
    ├── chats/
    │   ├── <encoded-chat-id>.json
    │   └── ...
    ├── characters/
    │   ├── <encoded-character-id>.json
    │   └── ...
    ├── messages/
    │   ├── <encoded-chat-id>.json
    │   └── ...
    ├── message_swipes/
    │   └── <encoded-chat-id>.json
    └── ...
```

A variável `FILE_STORAGE_DIR` permite trocar a pasta `storage` por outra. Cada arquivo de tabela contém um array JSON. O arquivo `manifest.json` registra a versão do formato de armazenamento, a hora em que os dados foram salvos, o identificador do backend e a contagem de linhas de cada tabela registrada.

### Tabelas fragmentadas

Desde o formato de armazenamento 5, o Engine salva **todas as tabelas baseadas em arquivos como fragmentos identificados pela chave de propriedade**, em vez de regravar um arquivo JSON monolítico de toda a tabela. As linhas filhas são agrupadas sob a entidade proprietária do seu ciclo de vida e padrão de acesso: mensagens, memória, execuções de Agents e estado do jogo por chat; histórico de cards e galerias por personagem ou persona; entradas, pastas e vínculos de lorebook por lorebook; filhos de prompt por preset; e linhas sociais por conta ou publicação. Registros independentes usam um arquivo por chave primária. `message_swipes` é o único caso indireto e resolve a propriedade pela mensagem pai. `FILE_BACKED_TABLES` e `getFileTableShardStrategy()` em `file-table-rows.ts` são a referência; para downgrades seguros, o comando offline `unshard` em `scripts/protect-launcher-data.mjs` espelha a lista completa de tabelas, e um teste de regressão mantém as duas listas em sintonia.

O rastreamento de alterações funciona por fragmento, então uma descarga só toca nos proprietários modificados. Um fragmento cuja contagem de linhas chega a zero é apagado, em vez de ser gravado como uma matriz vazia. Os nomes de arquivo são codificados em porcentagem a partir da chave de propriedade, com alternativas por hash para nomes longos demais ou reservados. Essa codificação é um limite de segurança, pois perfis importados podem conter ids arbitrários. Os arquivos são apenas contêineres; as linhas mantêm suas próprias chaves.

Na primeira inicialização de uma compilação com tabelas recém-fragmentadas, os arquivos monolíticos existentes migram automaticamente: as linhas são agrupadas por proprietário e gravadas em fragmentos; depois, o arquivo monolítico **e seu `.bak`** são renomeados para `.pre-shard`. Esses arquivos são o backup automático anterior à migração e o Engine nunca os apaga. Um marcador `.migrating` torna a recuperação após falha determinística: o arquivo monolítico continua sendo a referência até o marcador ser removido. Se uma compilação antiga recriar depois um arquivo monolítico ao lado dos fragmentos, os fragmentos prevalecem e o arquivo conflitante é isolado com um sufixo `.post-downgrade-` com data e hora, sem jamais ser mesclado. Linhas filhas órfãs vão para o fragmento `orphaned-rows` em vez de serem descartadas. Um manifesto escrito por um formato de armazenamento mais novo se recusa a carregar.

### Bibliotecas de cards (formato 12)

Personagens e personas compartilham um conjunto de tabelas: `characters`, `character_card_versions`, `character_images` e `character_groups`. A coluna `library` (`"character"` ou `"persona"`) informa em qual biblioteca um card ou grupo está registrado. Listas, buscas e consultas por nome filtram por ela; leituras por id não filtram, então um card continua sendo encontrado em qualquer biblioteca. A API de personas (`/api/characters/personas/...`) é uma visão da biblioteca de personas: responde apenas por cards de persona, lista as versões salvas como o snapshot plano da persona e os grupos com `personaIds`, e informa `isActive: "false"` (a persona ativa fica nas configurações).

As rotas de listagem de cards (`GET /api/characters`, `/catalog`, `/catalog/tags`, `/groups/list`) aceitam `?library=character|persona` e usam `character` por padrão. `POST /api/characters/:id/move` registra um card na outra biblioteca com o mesmo id, então suas versões, galeria e chats continuam vinculados. Duas pastas são mantidas por biblioteca e acompanham o card: `avatar-models/<library>/<id>` e `gallery/<library>-videos/<id>` (`services/storage/card-library-folders.ts`). A movimentação renomeia as pastas antes de escrever `library`, e cada inicialização devolve uma pasta registrada na biblioteca errada à biblioteca do card (`reconcileCardLibraryFolders`). Restaurar uma versão salva de persona restaura o card inteiro, a menos que a versão seja exatamente o card reconstruído a partir dos campos planos, como acontece com todas as versões migradas do formato 11; essas mantêm os campos exclusivos do card atual.

As rotas de card por id (`/api/characters/:id/...`) atendem a cards de qualquer uma das bibliotecas. As rotas de persona (`/api/characters/personas/:id/...`) permanecem até que os pacotes de Agents deixem de usá-las: as rotas de galeria, clipes e versões usam os mesmos handlers registrados para o acesso por persona (`registerCardMediaRoutes` em `characters.routes.ts`), e os salvamentos de campos planos passam pelo codec de persona, com a mesma fila e as mesmas verificações. Os salvamentos de um card esperam em uma única fila (`withCardUpdateQueue` em `characters.storage.ts`), independentemente da rota de origem; a ordem dos bloqueios é a fila, depois o bloqueio do card ou do arquivo de avatar e, por fim, a transação do armazenamento. Uma escrita em `data` do card substitui configurações inteiras em vez de mesclá-las (`WHOLE_VALUE_CARD_EXTENSIONS`, `null` limpa uma configuração) e verifica novas cores, a pintura dos trackers e o recorte do avatar nas duas bibliotecas; os valores que a escrita não muda não são verificados de novo, então um card com um valor antigo armazenado ainda pode ser salvo por inteiro. Uma versão salva cujo JSON armazenado não pode ser lido aparece na lista como um card vazio e recusa a restauração. O que pertence a um card nos chats segue o papel dele ali, não sua biblioteca: a exclusão limpa seus vínculos de lorebook e contas do Noodle dos dois tipos, e seus clipes de cena e Alternativas dos campos do card consideram os chats em que ele faz parte do elenco ou é o jogador. A criação (`POST /api/characters` com `library`), a duplicação e a exportação passam pela biblioteca do próprio card, então uma persona exportada pela rota de card volta a ser importada como persona.

O formato 11 e os anteriores mantinham personas em `personas`, `persona_card_versions`, `persona_images` e `persona_groups`. Essas tabelas continuam registradas como `RETIRED_FILE_BACKED_TABLES` para que a recuperação normal por arquivo possa carregá-las, e `mergeLegacyPersonaTables()` as incorpora uma vez na inicialização, sem mudar os ids (`db/persona-library-migration.ts`). Um id já usado por um personagem bloqueia a inicialização com a página de armazenamento bloqueado antes de qualquer escrita; caso contrário, o manifesto passa para 12, as linhas são gravadas nas tabelas de personagens, `storage/persona-library-merge.done` registra as chaves incorporadas, e cada pasta antiga é mantida como `tables/<name>.pre-v12`. Os backups de perfil ainda levam as personas nas quatro tabelas de personas, no formato 11, para que uma instalação antiga possa importá-las; a importação faz o mapeamento de volta (`services/backup/profile-card-tables.ts`).

## Modelo de execução

`createFileNativeDB()` em `packages/server/src/db/file-backed-store.ts` carrega os snapshots das tabelas na memória durante a inicialização. `db/file-table-store.ts` mantém as linhas na memória e executa as consultas e transações sem importar um módulo Node, e `platform/file-table-disk.ts` lê e escreve os arquivos. O servidor lê e altera essas linhas pelas operações nativas de arquivo que o arquivo `db/file-query.ts` expõe. O arquivo `db/file-schema.ts` fornece metadados de tabela e de coluna à prova de colisão para as definições da pasta `db/schema/`.

A API fluente de `select`, `insert`, `update` e `delete` mantém os serviços de armazenamento enxutos, sem depender de um banco de dados externo nem de um ORM. Os filtros e as ordenações com suporte são objetos de expressão explícitos. Assim, a camada de armazenamento nunca faz parsing de strings de consulta.

As tabelas declaram chaves naturais com `fileTable(..., { uniqueBy: [...] })`. As inserções e as atualizações validam as chaves primárias e as chaves naturais declaradas contra a mudança candidata completa antes de alterar as linhas em memória. Se alguma restrição falhar, a tabela fica intacta. Uma regra pode incluir um predicado `when` quando a unicidade vale só para parte das linhas.

Os capability packages baixados podem trazer as próprias instâncias de tabela de arquivo. A camada de armazenamento resolve essas instâncias pelo nome de tabela registrado, depois de verificar a identidade dos objetos. Com isso, o código de armazenamento de um pacote usa as tabelas do Engine com segurança.

## Persistência e recuperação

As escritas marcam como sujas as tabelas afetadas. Um debounce curto agrupa as mudanças próximas, e um timer de segurança salva periodicamente o que ficou pendente. No desligamento controlado, Marinara espera as escritas ativas terminarem e depois persiste as linhas que mudaram durante essa escrita.

Marinara escreve cada snapshot em um arquivo temporário, força a gravação em disco e renomeia o arquivo de forma atômica. Antes da substituição, o snapshot íntegro anterior é atualizado como um arquivo `.bak`. Na inicialização, se o arquivo principal estiver ilegível, Marinara o recupera a partir do backup sempre que possível. Se nenhuma das duas cópias servir, Marinara põe os arquivos corrompidos em quarentena com um sufixo de data e hora e inicia vazia apenas aquela tabela, para que a interface continue acessível e a recuperação seja possível.

## Concessão de gravação

Só um processo do servidor grava em uma pasta de armazenamento por vez. Na inicialização, o store cria nela a pasta `.writer-lease`, com um `owner.json` que registra o PID do gravador, o ID do host, o ID de boot, o namespace de PID, o nome do host e um token aleatório, e a remove no desligamento. Um segundo processo que encontra uma concessão se recusa a iniciar com um `StorageWriterLeaseError`, a não ser que consiga provar que o gravador anterior não existe mais.

A prova exige primeiro a mesma máquina: um ID de host igual, a home privada do aplicativo Termux ou, quando um dos lados não tem ID de host, um armazenamento que só esta máquina alcança. No Linux e no Android, isso é um sistema de arquivos local. No Windows, é uma unidade `Fixed` (não um caminho de rede, removível ou UNC), e a concessão precisa vir de um gravador nativo do Windows com o nome deste computador. Uma concessão na mesma máquina é recuperada quando pertence a um boot anterior (no Windows, horários de boot com até 5 minutos de diferença contam como o mesmo boot), quando o socket de atividade dela não responde mais (Docker e Termux) ou quando o PID dela terminou ou (exceto na prova da unidade do Windows) agora pertence a um processo mais novo. O armazenamento compartilhado ou em rede continua travado, e o erro indica a concessão a remover manualmente depois que todos os processos forem parados.

`scripts/regressions/server/storage-writer-lock.regression.ts` cobre essas provas.

## Transações

As transações usam snapshots copy-on-write delimitados por `AsyncLocalStorage`. A tabela só é clonada quando a transação a altera pela primeira vez. Se o callback lançar um erro, apenas as tabelas alteradas por aquela transação são restauradas; as escritas concorrentes de outras partes continuam valendo.

## Como adicionar uma tabela

Ao adicionar dados persistentes:

1. Defina a tabela em `packages/server/src/db/schema/` com `fileTable` e os construtores de coluna nativos de arquivo.
2. Exporte a tabela no arquivo `db/schema/index.ts`.
3. Declare as chaves naturais com a opção de tabela `uniqueBy`.
4. Registre o nome da tabela em `FILE_BACKED_TABLES`; adicione a coluna pai estável a `SHARD_KEY_COLUMNS` quando as linhas precisarem ser agrupadas com um proprietário em vez de usar a chave primária.
5. Defina as relações em cascata ou de set-null no arquivo `file-table-rows.ts` quando for necessário. Uma tabela que mantém linhas por swipe de uma mensagem (uma coluna `swipeIndex`) entra em `SWIPE_KEYED_TABLES` em `services/storage/swipe-state.ts`, para que excluir um swipe remova suas linhas e renumere as seguintes, ou em `SWIPE_INDEX_EXEMPT_TABLES` com o motivo. O teste de regressão de estado de swipe falha até que ela esteja em uma dessas listas. Um estado que altera outras linhas enquanto seu swipe é exibido entra na lista de handlers de swipe exibido em `chats.storage.ts`; esses handlers rodam dentro da transação da mensagem. Dois efeitos são escritos depois que ela é confirmada, porque usam a fila de metadados do chat: as mudanças de variáveis do chat e de temporização de lorebook coletadas pelos handlers (reaplicadas depois que as filas de mensagens são liberadas), e o inventário do Game Mode, que `setActiveSwipe` e `removeSwipe` trocam por conta própria.
6. Inclua os metadados de coluna JSON no arquivo `services/mari-db/mari-db.service.ts` quando um campo de texto contiver JSON estruturado.
7. Confirme o comportamento de backup e de restauração do perfil.
8. Execute `pnpm check` e as regressões de armazenamento relevantes.

Mantenha as definições de tabela, os metadados de relação, a portabilidade do perfil e a validação do Mari DB alinhados na mesma alteração.
