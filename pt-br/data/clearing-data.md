# Limpar ou redefinir os seus dados

Exclua de forma permanente alguns dos seus dados ou todos eles com **Excluir dados**, em **Configurações → Dados → Excluir dados**. Não há como desfazer.

Para excluir um chat ou um personagem, use o botão de excluir próprio dele. Veja [Gerenciando chats](../chats/managing-chats.md) e [Criando e editando personagens](../characters/creating-and-editing-characters.md).

**Antes de começar:** mantenha um backup. **Excluir dados** não usa [Excluídos recentemente](../chats/managing-chats.md#recently-deleted): o que remove é excluído para sempre. Excluídos recentemente só mantém por 30 dias os itens que você exclui um de cada vez. A etapa de aviso tem uma caixa **Salvar um backup primeiro** que copia tudo para a pasta `backups` antes de excluir. A etapa de confirmação pode salvar um para você, ou você pode baixar um antes. Veja [Fazer backup e restaurar o Marinara](backup-and-restore.md). Se você usa o Marinara a partir de outro dispositivo, você também precisa do segredo de administrador. Veja [Acesso remoto](../REMOTE_ACCESS.md).

## Limpar algumas categorias

1. Abra **Configurações → Dados** e vá até **Excluir dados**.
2. Marque cada categoria que você quer excluir. **Selecionar tudo** marca todas as caixas. Quando todas estão marcadas, o mesmo botão mostra **Limpar a seleção** e desmarca todas.
3. Clique em **Apagar os dados selecionados**. Ele fica desativado até você marcar uma categoria.
4. Leia o aviso. Ele mostra quantas categorias você escolheu.
5. Opcional: marque **Salvar um backup primeiro**. Isso demora mais e precisa de espaço livre equivalente ao tamanho dos seus dados. Se o backup falhar, nada é excluído.
6. Clique em **Confirmar a exclusão**, ou em **Cancelar** para parar. Nada é excluído até você confirmar.

A limpeza continua se você fechar Settings. Bibliotecas grandes podem levar alguns minutos. Quando funciona, uma mensagem diz que os dados selecionados foram limpos. Se a requisição falhar, aparece uma mensagem de erro ("Failed to clear selected data."). Alguns dados já podem ter sido limpos, então confira o que sobrou. Confira se você tem acesso de administrador.

## Limpar tudo

1. Em **Excluir dados**, clique em **Apagar todos os dados**. Você não precisa marcar nenhuma caixa.
2. O aviso pergunta: "Delete all supported data except Professor Mari? This cannot be undone."
3. Opcional: marque **Salvar um backup primeiro**.
4. Clique em **Confirmar a exclusão**, ou em **Cancelar** para parar.

Isso faz o mesmo que marcar todas as oito categorias.

## Se a limpeza parou no meio

Tudo o que já foi excluído continua excluído. **Excluir dados** informa que uma limpeza não terminou e indica as categorias. Clique em **Finish clearing** (concluir a limpeza) e depois em **Confirm delete** para excluir o restante. A mensagem "Clearing stopped partway" significa o mesmo: execute de novo para terminar.

## As oito categorias de dados

Cada categoria exclui só o que a sua linha lista, exceto a pasta da galeria, indicada abaixo da tabela.

| Categoria | O que ela exclui |
| --- | --- |
| **Chats & messages** | Todos os chats e o conteúdo deles, a pasta `gallery` inteira e os vídeos de cena de jogo. |
| **Characters** | Todos os personagens e grupos, exceto a Professor Mari, com os seus avatares. |
| **Personas** | Todas as personas e grupos, com os seus avatares. |
| **Lorebooks** | Todos os lorebooks, entradas e pastas. |
| **Presets** | Todos os presets de prompt e pastas de presets, exceto o **Marinara's Universal Preset**, que volta à versão embutida. |
| **Connections** | Todas as conexões salvas e as escolhas de modelo e de voz ligadas a elas. |
| **Automação e complementos** | Todas as configurações de agentes, ferramentas personalizadas, scripts de regex e suas pastas, e temas sincronizados. Não inclui Personal Extensions nem External Extensions. |
| **Media & assets** | Planos de fundo, avatares, sprites, galeria, vídeos de cena, fontes e arquivos de fontes de conhecimento. |

Mais detalhes:

- **Chats & messages** também exclui swipes (várias respostas guardadas em uma mensagem), memórias, resultados de agentes, estado de jogo e imagens de chat.
- **Characters** e **Personas** também excluem os modelos de avatar 2D e 3D.
- **Presets** também exclui os seus grupos, seções e variáveis. O **Marinara's Universal Preset** permanece e se torna o padrão se outro preset era o padrão. As suas edições nele são substituídas pela versão embutida.
- **Conexões** também limpa as configurações de texto para fala e de fala para texto e os modelos que você escolheu para recursos.
- **Automation & add-ons** também exclui resultados de agentes, memória de agentes, pastas de agentes e widgets de agentes na tela inicial.
- **Media & assets** também exclui a lista de recursos e as imagens de chat.
- Arquivos de fontes de conhecimento são arquivos que você enviou para agentes de conhecimento. Temas sincronizados são os seus temas personalizados salvos no Marinara, incluindo os temas iniciais que você baixou. Você pode baixar os temas iniciais de novo na galeria de temas.

Algumas categorias excluem arquivos que seus nomes não sugerem. **Chats & messages** exclui a pasta `gallery` inteira, incluindo as imagens de galeria de personagens e personas, mesmo que você não tenha marcado **Characters** nem **Personas**.

Limpar não toca nas suas outras configurações, na pasta `backups/` nem no arquivo `.encryption-key`. Também deixa intactos as Personal Extensions, os recursos do Game Mode, os emojis e stickers personalizados, o seu som de notificação, as imagens de lorebooks, presets, agentes e conexões e os arquivos mantidos pelos agentes instalados, como memórias de longo prazo e clipes de chamadas. Veja [Onde o Marinara guarda os seus dados](where-data-is-stored.md).

## A Professor Mari permanece

A Professor Mari é a assistente embutida na tela inicial. **Excluir dados** nunca a exclui, nem mesmo com **Apagar todos os dados**.

## Guias relacionados

- [Fazer backup e restaurar o Marinara](backup-and-restore.md)
- [Onde o Marinara guarda os seus dados](where-data-is-stored.md)
- [Acesso remoto: login e lista de IPs permitidos](../REMOTE_ACCESS.md)
