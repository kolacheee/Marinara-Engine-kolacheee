# Onde o Marinara guarda os seus dados

Encontre a pasta em que o Marinara Engine mantém os seus dados e saiba quais partes manter quando você mover ou copiar essa pasta.

O Marinara roda no seu próprio computador e salva ali os seus personagens, chats e configurações. Quando você gera uma resposta, o Marinara ainda envia o conteúdo do seu chat ao serviço de IA que você conectou.

## Encontre a pasta de dados

Tudo o que você cria fica em uma pasta no computador que executa o servidor. Essa é a pasta de dados. A configuração dela é `DATA_DIR`, um valor que você dá ao servidor antes de ele iniciar (uma variável de ambiente). Você não pode alterá-la nas **Configurações**, mas pode vê-la ali.

- Por padrão, é uma pasta chamada `data`, ao lado dos arquivos do servidor.
- No contêiner oficial do Docker, é `/app/data`.
- Para ver o caminho exato, abra **Configurações → Dados → Backup e restauração**: a linha **Pasta de dados:** abaixo das configurações de backup automático mostra o caminho. Você também pode buscar `data folder` nas Configurações. Ou olhe a janela em que você iniciou o Marinara (o terminal ou console). Ao iniciar, ele imprime uma linha que começa com `[storage] DATA_DIR=` seguida do caminho. Se você não encontra essa janela, procure uma pasta chamada `data` dentro da pasta do Marinara.

Para mover a pasta, defina `DATA_DIR` e reinicie o Marinara. Veja a [Referência de configuração do servidor](../CONFIGURATION.md).

## O que há dentro

Os seus dados de texto ficam na pasta `storage`: personagens, chats, mensagens, lorebooks, presets e conexões. O Marinara os salva como muitos arquivos pequenos. Depois de uma atualização a partir do layout antigo, você pode ver cópias antigas em `storage/tables/` com nomes que terminam em `.pre-shard`. O Marinara nunca as exclui. Você mesmo pode excluí-las para liberar espaço quando tudo estiver funcionando.

As suas imagens, áudios e outros arquivos ficam em pastas próprias, ao lado de `storage`. Os nomes das pastas são:

| Pasta | O que ela guarda |
| --- | --- |
| `avatars` | Avatares de personagens e personas |
| `sprites` | Arte de sprites de personagens |
| `avatar-models` | Arquivos dos agentes **2D Avatars** e **3D Avatars**, como imagens de PNGTuber e modelos 3D |
| `backgrounds` | Planos de fundo de chat que você enviou |
| `gallery` | Imagens da galeria |
| `fonts` | Fontes personalizadas que você adicionou |
| `knowledge-sources` | Arquivos que você enviou para os agentes de conhecimento |
| `game-assets` | Recursos do Game Mode |
| `game-scene-videos` | Vídeos de cena do Game Mode |
| `conversation-call-character-videos` | Vídeos de personagens para as chamadas de Conversation |
| `custom-emojis` | Imagens de emojis personalizados |
| `custom-stickers` | Imagens de stickers personalizados |
| `notification-sounds` | O seu som de notificação personalizado |
| `long-term-memory` | Dados do agente de memória de longo prazo |
| `lorebooks/images`, `prompts/images`, `agents/images`, `connections/images` | Imagens anexadas a lorebooks, presets, agentes e conexões |

A pasta de dados também guarda `backups/` (os seus [backups automáticos](backup-and-restore.md#automatic-backups)) e o arquivo da chave de criptografia. **Baixar o backup** inclui todas as pastas da tabela, `storage` e o arquivo da chave.

### Modelos baixados

Os modelos que rodam neste computador ficam em mais duas pastas dentro da pasta de dados:

| Pasta | O que ela guarda |
| --- | --- |
| `models` | Modelos baixados: o modelo Sidecar, o modelo de embeddings embutido, o modelo pequeno por trás de **Nenhuma (modelo local embutido)**, o modelo de ditado Whisper, os modelos de voz e o modelo de humor dos avatares |
| `sidecar-runtime` | Os programas que os executam (llama.cpp e MLX no Apple Silicon) |

Eles podem ocupar vários gigabytes. **Baixar o backup** e os backups automáticos deixam as duas pastas de fora, então, depois de uma restauração em outro computador, Marinara baixa os modelos de novo quando você precisa deles. Para liberar espaço, remova um modelo pela página dele em **Biblioteca → Conexões → Neste dispositivo**, por exemplo, com **Remover arquivos** em **Embeddings** ou com o botão de lixeira em **Ditado**. Desenvolvedores podem ler [File-Native Storage](../development/file-storage.md).

## Mantenha o arquivo da chave de criptografia

O Marinara criptografa as suas chaves de API salvas. A chave usada para isso é o arquivo `.encryption-key`, na pasta de dados.

Se você copiar os seus dados para um computador novo sem esse arquivo, o Marinara não consegue ler as suas chaves de API salvas. Você precisa informá-las de novo. Copie-o junto com o resto da pasta de dados.

Algumas configurações dão a chave pela variável de ambiente `ENCRYPTION_KEY`. Nesse caso, não há arquivo para copiar. Guarde esse valor em segurança, à parte. Veja a [Referência de configuração do servidor](../CONFIGURATION.md).

## Copie os seus dados do Android

No Android, a pasta de dados fica no armazenamento do aplicativo, que você não alcança sem acesso root, então você não consegue copiá-la. Use **Configurações → Dados → Backup e restauração → Baixar o backup**. O `.zip` inclui o arquivo `.encryption-key` quando ele existe. Veja [Fazer backup e restaurar o Marinara](backup-and-restore.md).

Os backups automáticos são salvos no mesmo armazenamento do aplicativo. Desinstalar ou redefinir o aplicativo pode removê-los junto com os dados ativos, então guarde uma cópia em outro lugar.

## Guias relacionados

- [Fazer backup e restaurar o Marinara](backup-and-restore.md)
- [Limpar ou redefinir os seus dados](clearing-data.md)
- [Referência de configuração do servidor](../CONFIGURATION.md)
- [File-Native Storage](../development/file-storage.md)
