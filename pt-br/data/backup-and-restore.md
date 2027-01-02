# Fazer backup e restaurar o Marinara

Salve uma cópia dos dados do seu Marinara Engine e restaure-a depois. Faça isso antes de atualizar, de mudar para outro dispositivo ou de [apagar os seus dados](clearing-data.md).

## Qual opção usar

| Opção | O que ela gera | Use para |
| --- | --- | --- |
| **Baixar o backup** | Um `.zip` com todos os seus dados e arquivos. | Uma cópia completa de tudo. |
| **Exportar perfil** | Um arquivo menor com os dados da sua conta (personagens, chats, lorebooks e mais). | Uma cópia sem segredos, ou arquivos para outras ferramentas. |

Um `.zip` é um único arquivo que guarda vários arquivos. As duas opções e a restauração ficam em **Configurações → Dados → Backup e restauração**.

**Antes de começar:** no computador que executa o Marinara, essas ferramentas funcionam sem configuração extra. Em um celular, um tablet ou qualquer outro dispositivo, defina o segredo de administrador no servidor e digite o mesmo valor em **Configurações → Avançado → Segurança**. O segredo de administrador é uma senha no arquivo `.env` do servidor, com o nome `ADMIN_SECRET`. Veja a seção "Privileged APIs (ADMIN_SECRET)" da [Referência de configuração do servidor](../CONFIGURATION.md) e o guia de [Acesso remoto](../REMOTE_ACCESS.md).

<a id="download-backup"></a>

## Baixar o backup

1. Abra **Configurações → Dados**.
2. Em **Backup e restauração**, clique em **Baixar o backup**. O botão mostra **Criando o backup…**.
3. Salve o arquivo quando o navegador pedir, ou encontre-o na sua pasta de downloads.

O `.zip` contém:

- os seus dados de texto salvos (personagens, chats, lorebooks, presets, conexões, configurações);
- os seus arquivos enviados e gerados, como avatares, sprites, planos de fundo, imagens da galeria, fontes, emojis e stickers personalizados e o seu som de notificação personalizado;
- o arquivo `.encryption-key`, quando ele existe. O aplicativo para iPhone e iPad não tem esse arquivo (veja [Mantenha o arquivo da chave de criptografia](where-data-is-stored.md#keep-the-encryption-key-file));
- uma nota `RESTORE.txt` sobre como restaurar os arquivos à mão (veja [Restaurar à mão](#restore-by-hand)).

Para saber os nomes das pastas, veja [Onde o Marinara guarda os seus dados](where-data-is-stored.md).

> **Aviso:** um backup contém as suas chaves de API salvas e o arquivo `.encryption-key` que as desbloqueia. Nunca o compartilhe. Guarde-o em um lugar privado.

No Android, no iPhone e no iPad, você não tem acesso à pasta de dados do app, então **Baixar o backup** é o jeito de tirar uma cópia do aparelho.

Se ele não funcionar: caso você veja "Backup preparation timed out after one hour.", tente de novo. Se outro dispositivo não conseguir baixar, confira o segredo de administrador (veja acima).

<a id="automatic-backups"></a>

## Backups automáticos

O Marinara pode fazer um backup completo em uma agenda, no computador que o executa.

1. Abra **Configurações → Dados → Backup e restauração**.
2. Ative **Automatic backups**.
3. Escolha **Daily**, **Weekly** ou **Monthly**.
4. Defina **Automatic backups kept** de 1 a 9999.

O Marinara faz o primeiro backup logo depois que você ativa a opção. Depois de cada execução, ele mantém os backups mais novos, até o seu número, e exclui os backups automáticos mais antigos. Ele nunca exclui os backups que você fez com **Baixar o backup**.

Os backups automáticos ficam na pasta `backups/`, dentro da pasta de dados. O mais novo é `marinara-automatic-backup.zip`. Os mais antigos têm uma data e uma hora no nome. Eles usam o mesmo formato do **Baixar o backup**.

Cada execução precisa de espaço livre para mais um arquivo completo, porque o backup antigo fica até o novo terminar. Se não houver espaço suficiente, o Marinara pula a execução e mostra o motivo ao lado da configuração. Ele tenta de novo quando houver espaço livre.

> **Dica:** guarde uma segunda cópia fora da pasta de dados. Um disco perdido ou um aplicativo apagado também remove os backups automáticos.

<a id="export-a-profile"></a>

## Exportar um perfil

1. Abra **Configurações → Dados → Backup e restauração**.
2. Clique em **Exportar perfil**. Uma janela com o mesmo título se abre.
3. Escolha um formato.
4. O seu navegador baixa o arquivo.

- **Nativo do Marinara** mantém os seus personagens, personas, chats, lorebooks, presets, agentes, temas, o código de Personal Extension e a mídia. Ele não restaura chaves de API, links de webhook nem algumas configurações de chat (veja [Informe as suas chaves de novo](#enter-your-keys-again)). Você pode restaurá-lo no Marinara.
- **Compatible JSON** gera um `.zip` de arquivos simples de personagens, personas e lorebooks, para outras ferramentas. Você não pode restaurá-lo no Marinara.

Um perfil nativo é baixado como `marinara-profile.json`. Se ele for grande demais, o Marinara oferece um arquivo ZIP no lugar. Clique em **Export ZIP** para baixar `marinara-profile.zip`.

Um perfil nativo mantém os scripts de regex, as pastas deles e a configuração de pausa de cada pasta. Para compartilhar scripts individuais como JSON, veja [Scripts de regex](../extending/regex-scripts.md#import-and-replace-scripts).

Um perfil nativo mantém o código de Personal Extension, mas não mantém o estado ligado ou aprovado. Toda extensão restaurada chega desativada. Revise-a de novo em **Biblioteca → Extensões**.

## Restaurar com Import Profile

**Importar perfil** carrega um arquivo de perfil ou um `.zip` de **Baixar o backup**.

1. Abra **Configurações → Dados → Backup e restauração**.
2. Abaixo do botão, deixe **Tag de importado** e **Tag de origem** marcadas para adicionar as tags **Imported** e **Backup** aos personagens, personas, lorebooks, presets e chats que ele traz. Desmarque-as para restaurar tudo exatamente como estava.
3. Clique em **Importar perfil (JSON/ZIP)**.
4. Escolha `marinara-profile.json`, `marinara-profile.zip` ou um `.zip` de backup. O botão mostra **Analisando o perfil...**.
5. Leia a janela **Importar perfil**. Ela lista o que o Marinara encontrou. Os itens que já estão no Marinara são substituídos pelas versões do arquivo, a menos que você [adicione só o que falta](#only-add-whats-missing).
6. Clique em **Importar**, ou em **Cancelar** para parar. O botão mostra **Importando o perfil...**. Marinara primeiro salva uma cópia de segurança dos seus dados, depois uma barra de progresso aparece. Quando a importação termina, uma mensagem diz que o perfil foi importado.

Se não funcionou:

- A menos que você abra o Marinara em `localhost`, `127.0.0.1` ou `[::1]`, a importação de perfil precisa de HTTPS. O erro é "Profile import requires HTTPS outside local development." Abra o Marinara por um endereço HTTPS.
- Se faltarem alguns arquivos de mídia no `.zip`, a importação termina mesmo assim. Um aviso lista o que falta, e o Marinara importa o resto.
- Se o disco estiver cheio demais para a cópia de segurança, nada é importado. O erro começa com "Nothing was imported, because a safety copy could not be saved first." Libere aproximadamente o espaço que um backup completo ocupa e importe de novo.
- Se a cópia de proteção não conseguiu incluir um arquivo que a importação substituiria, nada é importado. O erro informa o nome do arquivo. Feche qualquer aplicativo que esteja com ele aberto e importe de novo.

Se você importar o mesmo perfil duas vezes, o Marinara atualiza os seus itens e não os copia. Perfis de versões muito antigas podem gerar duplicatas.

<a id="only-add-whats-missing"></a>

### Adicionar só o que falta

Para recuperar algo que você excluiu sem perder as mudanças feitas desde então, ative **Keep my current versions, only add what's missing** (manter minhas versões atuais e adicionar só o que falta) abaixo de **Importar perfil (JSON/ZIP)** e importe como descrito acima. Todo item e arquivo que já está no Marinara fica como está, e só o que falta é adicionado. Isso inclui tudo o que você excluiu desde que o arquivo foi salvo, como mensagens individuais ou entradas de lorebook, não apenas o item que queria recuperar. A memória de longo prazo conta como um único item. Se o Marinara já tem memória de longo prazo, a memória do arquivo não é adicionada.

Nada é substituído, então Marinara não salva uma cópia de segurança, e **Desfazer última importação** ainda desfaz a importação anterior a esta.

Perfis de versões muito antigas não podem fazer isso: eles sempre adicionam os itens ao lado dos seus, e a janela **Importar perfil** avisa isso.

### Desfazer uma importação

Antes de cada importação que substitui itens, Marinara salva uma cópia completa dos seus dados na pasta `backups/` da pasta de dados, em um arquivo cujo nome começa com `marinara-before-import-` seguido da data e da hora. Quando a importação termina, a cópia da importação anterior é excluída, para manter só a mais recente.

1. Abra **Configurações → Dados → Backup e restauração**.
2. Clique em **Desfazer última importação**. A linha abaixo mostra quando a cópia de segurança foi salva.
3. Clique em **Desfazer última importação** na janela para confirmar.

Desfazer restaura as suas versões dos itens e arquivos que a última importação substituiu. Se você mudou um desses itens depois da importação, essa mudança é perdida. Todo o resto fica como está, inclusive os itens que a importação adicionou. Você pode desfazer uma importação uma vez; depois disso, a cópia de segurança é excluída.

A importação desativa alguns itens por segurança, e Desfazer não os reativa. Reative estes itens à mão:

- o seu tema ativo;
- Personal Extensions (revise-as de novo em **Biblioteca → Extensões**);
- ferramentas personalizadas que executam um script ou webhook;
- memórias da Professor Mari.

Se a importação limpou a chave de API de uma conexão, informe a chave de novo (veja [Informe as suas chaves de novo](#enter-your-keys-again)). Defina-a de novo como conexão padrão ou de reserva, se ela era uma delas.

Os chats ramificados que a importação substituiu continuam desvinculados do chat de origem. A importação já removeu esse vínculo, e desfazer não consegue restaurá-lo.

Perfis de versões muito antigas só adicionam itens, então Marinara não salva uma cópia de segurança para eles e não há nada para desfazer.

Se o Marinara parar no meio de uma importação ou ao desfazê-la, por exemplo por falta de energia, alguns dos seus itens podem ter sido substituídos e outros não. Na próxima vez que você abrir o Marinara, uma mensagem diz "The last profile import or undo did not finish". Clique em **Open Backup & restore** (abrir o backup e a restauração) nessa mensagem e depois use **Undo last import** como explicado acima para recuperar as suas versões.

A cópia de segurança ocupa o mesmo espaço que um backup completo. Para liberar esse espaço sem desfazer a importação, clique em **Excluir backup** em **Configurações → Dados → Backup e restauração** e confirme. Os seus dados ficam como estão, mas você não pode mais desfazer essa importação. Se uma versão mais antiga do Marinara parou no meio de uma importação, **Delete safety copy** pode aparecer sozinho; nesse caso, a cópia não pode ser usada para desfazer, mas você ainda pode excluí-la.

<a id="enter-your-keys-again"></a>

## Informe as suas chaves de novo

**Importar perfil** nunca traz de volta chaves de API nem links de webhook, nem mesmo de um `.zip` de **Baixar o backup**. Uma chave de API é o código secreto que um serviço dá a você. O perfil e o perfil dentro de um backup têm esses valores em branco. Por isso, depois de importar em um computador novo, você precisa informá-los de novo:

1. Abra **Biblioteca → Conexões**.
2. Abra cada conexão que você usa, informe a chave de API e salve. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).
3. Informe o link de webhook em cada ferramenta personalizada que usa um.

Algumas configurações de chat com endereços ou chaves (Discord, DeepL, Intiface) também voltam em branco. Informe-as de novo em **Configurações do chat**, em cada chat.

Algumas configurações pertencem à instalação em que você as definiu. Um perfil deixa essas configurações de fora, e uma importação mantém as que a instalação já tem. Defina-as de novo em um computador novo:

- notificações push: **Enviar notificações push**, o **Servidor ntfy** e o **Tópico** (veja [Notificações](../settings/settings-overview.md#notifications));
- **Modo de permissões**, **Como ela trabalha** e **Ler o manual antes da primeira gravação** da Professor Mari;
- **Permitir importações de agentes personalizados** e **Permitir a importação de extensões de terceiros**;
- o endereço e a chave de API do serviço de texto para fala e do servidor de fala para texto. As vozes e as outras configurações de fala continuam vindo com o perfil.

Importar nunca apaga chaves que você já tem na mesma instalação.

<a id="move-to-a-new-computer"></a>

## Mudar para um novo computador

1. Instale o Marinara no novo computador e inicie-o. Veja [Instalação](../INSTALLATION.md).
2. Abra **Configurações → Dados → Backup e restauração** e clique em **Importar perfil (JSON/ZIP)**.
3. Escolha o seu **Baixar o backup** `.zip` ou o seu arquivo de perfil e clique em **Import**.
4. Informe as suas chaves de API de novo, como descrito acima.

O arquivo de chave de um backup só ajuda se você copiar a pasta de dados inteira à mão, como abaixo.

<a id="restore-by-hand"></a>

## Restaurar à mão

Use isto só se **Importar perfil** não puder ser usado. O `.zip` tem uma pasta dentro, por exemplo `marinara-backup-...`, com uma nota `RESTORE.txt`.

1. Pare o Marinara.
2. Descompacte o backup.
3. Copie as pastas e o arquivo `.encryption-key` da pasta descompactada para a sua pasta de dados. Veja [Onde o Marinara guarda os seus dados](where-data-is-stored.md).
4. Inicie o Marinara.

Mantenha o arquivo `.encryption-key` na pasta `storage`, ou as chaves de API salvas não podem ser lidas. Um backup do aplicativo para iPhone ou iPad não tem esse arquivo, então informe as suas chaves de API de novo.

A lista **Backups existentes** em **Backup e restauração** mostra as pastas de backup que **Salvar um backup primeiro** criou quando você [limpou os dados](clearing-data.md). Marinara mantém essas pastas até você excluí-las ali.

## Guias relacionados

- [Onde o Marinara guarda os seus dados](where-data-is-stored.md)
- [Limpar ou redefinir os seus dados](clearing-data.md)
- [Atualizando o Marinara Engine](../UPGRADING.md)
- [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md)
- [Acesso remoto: login e lista de IPs permitidos](../REMOTE_ACCESS.md)
