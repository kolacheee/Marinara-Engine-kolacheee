# Importar e exportar cards de personagem

Um card de personagem é um arquivo que contém um personagem: nome, descrição, personalidade, saudações iniciais e, muitas vezes, uma imagem de avatar. Importe cards para adicionar personagens de outros aplicativos e sites. Exporte os seus próprios personagens para fazer backup deles ou compartilhá-los.

<a id="importing-a-character"></a>

## Como importar um personagem

Antes de começar: tenha um arquivo de card de personagem no seu dispositivo. Se preferir encontrar cards na internet, veja [Card Browser](bot-browser.md).

1. Abra **Biblioteca** e depois **Personagens**.
2. Clique em **Importar** no topo. A faixa **Importar personagem** aparece no topo da página, acima dos cards, com as opções de importação.
3. Se quiser, defina as opções de importação na faixa, depois clique em **Procurar…** e escolha os arquivos. Você pode escolher vários, inclusive de tipos diferentes. As opções valem para todos os arquivos deste lote. Você também pode soltar arquivos na faixa. Para importar de uma página do Chub ou JannyAI, cole o link em **Link** e clique em **Abrir**: o card abre em [Navegar on-line](bot-browser.md#open-a-card-from-a-link), onde **Importar** faz o download dele.
4. Espere a lista de resultados na faixa. Cada arquivo aparece com um visto verde ou com uma marca vermelha e um erro. O texto é `Imported "Name"`, `Imported "Name" with its embedded lorebook` ou `Imported "Name" without creating the embedded lorebook`.
5. Cada personagem importado tem **Abrir** (o editor dele) e **Iniciar um chat** abaixo da linha, e uma mensagem com **Abrir** também aparece quando um único card foi importado. Ou encontre o novo personagem em **Personagens**. Clique em **Fechar** ou **×** para fechar a faixa.

A janela continua aberta com uma lista de resultados quando algo precisa da sua atenção: um arquivo falhou (uma marca vermelha com um erro), você pulou um card, não foi possível criar um lorebook embutido ou **Split description into fields** moveu texto.

Marinara aceita quatro tipos de arquivo:

| Tipo de arquivo | O que é |
| --- | --- |
| **.json** | Um card salvo como texto. As exportações do Marinara (`.marinara.json`) também são arquivos .json. |
| **.png** | Uma imagem de card com os dados do card escondidos dentro da figura. |
| **.charx** | Um pacote de card salvo como arquivo zip. |
| **.marinara** | Um arquivo de exportação do Marinara. |

Uma exportação do Marinara preserva o máximo de detalhes. Os outros tipos vêm de SillyTavern, Chub, Risu e ferramentas parecidas.

Se não funcionou: leia a mensagem vermelha ao lado do arquivo. Os outros arquivos do lote são importados mesmo assim.

<a id="import-options"></a>

### Opções de importação

| Opção | Escolhas |
| --- | --- |
| **Tags do card** | **Todas** (padrão): mantém todas as tags. |
| | **Nenhuma**: ignora as tags. |
| | **Existing only**: mantém as tags que já existem na sua biblioteca. |
| **Scripts de regex** | **Este personagem** (padrão): as regras são executadas para este personagem. |
| | **Global**: as regras vão para **Biblioteca → Scripts de regex** (**Presets → Regexes** no layout clássico) e valem em todos os chats. |
| **Lorebooks** | **Perguntar** (padrão): pergunta quando um card tem um lorebook embutido. Veja abaixo. |
| | **Todos**: importa o lorebook de cada card também para seus Lorebooks. |
| | **Ocultos**: importa o lorebook de cada card, mas o mantém fora da lista de Lorebooks. Ele continua funcionando para seu personagem. |
| | **Nenhum**: mantém os lorebooks apenas dentro dos cards. |
| **Descrição** | **Dividir a descrição em campos**, desativado por padrão. Marque para tirar de **Descrição** o texto identificado como personalidade, aparência e semelhantes e movê-lo para os campos próprios. |
| **Tags de importação** | **Tag de importado** (ativada por padrão): adiciona a tag **Imported**. |
| | **Tag de origem** (ativada por padrão): adiciona a origem do arquivo: **ST** para um card do SillyTavern, **CharX** para um arquivo `.charx`, **Marinara** para uma exportação do Marinara. |

Um card exportado pelo próprio Marinara (qualquer arquivo **Compatible** ou **Marinara Native**) não recebe nenhuma das duas tags quando você o importa de volta, pois é seu próprio card voltando para casa. A dica abaixo das caixas explica isso. Os cards do [Bot Browser](bot-browser.md) continuam recebendo a tag do site.

Os itens importados mantêm o próprio nome e a própria descrição. Para encontrar tudo o que você importou, escolha **Imported** no filtro **Tags** ao lado da busca. Todas as faixas de importação da Biblioteca (Personagens, Personas, Lorebooks, Presets) e a importação de chats têm as mesmas duas caixas de **Tags de importação**. O [Bot Browser](bot-browser.md) usa o nome do site como origem, por exemplo **Chub**.

A data **Created** (criação) de um personagem importado é a data em que o card foi criado: a data salva no card, se houver, ou a data do arquivo no seu computador. **Updated** (atualização) é quando você o importou. Atualizar um personagem a partir de um card mais novo mantém a data **Created**. A ordenação por **Mais novos** ou **Mais antigos** usa **Created**.

Os scripts de regex são pequenas regras de substituição de texto. Mantenha **Character only**, a não ser que você queira as regras em todo lugar. A divisão deixa como estão os cards de narrador, de mundo e de vários personagens.

<a id="cards-with-a-built-in-lorebook"></a>

### Cards com lorebook embutido

Um lorebook é um conjunto de informações de contexto que a IA consulta durante um chat. Se um card tiver um lorebook embutido e **Lorebooks** estiver em **Perguntar**, a importação pausa e mostra **Lorebook embutido encontrado**. A janela lista cada arquivo e quantas entradas ele tem. Escolha uma opção para o lote inteiro:

- **Importar lorebook** também cria um lorebook independente no Marinara, vinculado ao personagem.
- **Importar oculto** também o cria, mas o mantém fora da lista de Lorebooks. Ele continua funcionando para seu personagem. Escolha essa opção quando o lorebook só importa para esse personagem e você não o quer entre seus próprios lorebooks.
- **Não importar** mantém o lorebook apenas dentro do card.

Enquanto a importação espera uma resposta aqui ou em **Já está na biblioteca**, os arquivos que você solta ou escolhe não se perdem: a faixa informa quantos estão esperando, e eles são importados logo depois da sua resposta. O resumo conta todos os arquivos, com os cards que você ignorou (ou cancelou) listados como **ignorados**, separados dos importados.

### Importar uma pasta inteira do SillyTavern

Para mover uma instalação inteira do SillyTavern, use o importador em lote em **Configurações**, na aba **Importações**. Ele traz personagens, chats, presets e lorebooks juntos. Veja [Importar do SillyTavern](../data/importing-from-sillytavern.md).

<a id="update-a-character-you-already-have"></a>

## Atualizar um personagem que você já tem

Quando o autor de um card lança uma versão mais nova, você pode atualizar a sua cópia no próprio lugar em vez de adicionar outra. O personagem mantém o **Title / comment** (título / comentário), os chats, as memórias, a galeria, os sprites, a pasta, a estrela de favorito, as cores e as suas próprias tags. O card atual é salvo primeiro no **Histórico de versões** (mesmo com o versionamento automático desligado), para você poder voltar atrás.

### Pela faixa de importação

1. Importe o arquivo do card mais novo como de costume (passos acima).
2. Se ele parecer um personagem que você já tem, a importação pausa em **Já está na biblioteca**, e a janela rola para cima até essa parte. Marinara identifica um card baixado da mesma página do Card Browser, ou um com o mesmo nome e criador. O motivo aparece abaixo de cada escolha.
3. Para cada card, escolha uma opção:
   - **Atualizar "Nome"**: atualiza aquele personagem no lugar. Essa é a opção padrão apenas para um card da mesma página do Card Browser.
   - **Atualizar outro personagem…**: escolha qualquer personagem em uma lista. Use essa opção para um card que chegou por outro caminho, por exemplo de um site para o SillyTavern e depois para o Marinara, e por isso o nome ou o criador já não corresponde.
   - **Adicionar como novo personagem**: mantém os dois. Essa é a opção padrão quando só o nome e o criador correspondem, por exemplo, um card que você exportou, para que nada seja sobrescrito sem você escolher.
   - **Pular este card**: deixa o card de fora.
4. Escolha se quer **Usar a imagem do novo card** e o que acontece com as **Notas do criador** (veja abaixo).
5. Clique no botão abaixo das escolhas. Para um card, ele diz o que vai fazer (**Atualizar "Nome"**, **Adicionar como novo personagem** ou **Pular este card**); para vários, diz **Continuar**. **Cancelar** deixa os cards de fora, e o resultado diz quantos foram pulados. Se o card tiver um lorebook embutido, a próxima etapa pergunta sobre ele como de costume. O lorebook vinculado a um personagem atualizado recebe as novas entradas, em vez de ser copiado de novo.
6. A janela fecha e uma mensagem diz `Updated "Name". Its old card is in Version history.` Se você pulou um card, a janela continua aberta e mostra os resultados.

### Pelo editor de personagem

1. Abra o personagem e salve antes qualquer mudança.
2. Clique em **⋯** no topo e escolha **Atualizar a partir de arquivo de card…**.
3. Escolha o card mais novo (.png, .json ou .charx), confira as opções e clique em **Atualizar**.

Para um personagem baixado do [Card Browser](bot-browser.md), o mesmo menu tem **Procurar atualização**. A opção abre a página desse card no Card Browser, onde você pode comparar e importar a versão mais nova.

### Notas do criador

As Notas do criador são o texto curto abaixo de cada card em **Characters**, e algumas pessoas guardam CSS personalizado ali. Escolha uma opção:

| Opção | O que acontece |
| --- | --- |
| **Merge mine and theirs** (padrão) | O seu texto e CSS ficam. As linhas que o autor adicionou entram antes do seu primeiro bloco de estilo, e as linhas que ele removeu são retiradas se você não as tiver alterado. Se você nunca editou as notas, elas simplesmente passam a ser as do card novo. |
| **Usar as notas do card** | As suas notas são substituídas pelas do card. |
| **Manter as minhas** | As suas notas ficam exatamente como estão. |

Cards importados antes deste recurso não guardam as notas originais, então a primeira mesclagem só adiciona linhas que você ainda não tem.

### Desfazer uma atualização

Abra o personagem, localize **Histórico de versões** em **Detalhes** e restaure a versão anterior à atualização. Veja [Histórico de versões](creating-and-editing-characters.md#version-history).

## Exportar um personagem

1. Abra o personagem no editor.
2. Clique em **⋯** no topo e depois em **Exportar personagem**. A janela **Exportar personagem** abre.
3. Escolha um formato. Marinara baixa o arquivo.

| Formato | O que você recebe | Melhor para |
| --- | --- | --- |
| **Marinara Native** | Um arquivo `.marinara.json` com os metadados do Marinara, os sprites, as imagens da galeria e os lorebooks anexados. | Levar um personagem de uma instalação do Marinara para outra com todos os detalhes. |
| **Compatible JSON** | Um arquivo de card simples que outros aplicativos conseguem ler. Ele descarta os extras exclusivos do Marinara, como sprites e imagens da galeria. | Outros aplicativos que leem cards em JSON. |
| **Compatible PNG Card** | Uma imagem de card com os dados dentro da figura. Ela deixa de fora os sprites e as imagens da galeria, a menos que você marque **Include sprites** (veja abaixo). | Aplicativos e sites que esperam um card em PNG, como SillyTavern, Chub e Risu. |

Quando o personagem tem sprites, a janela mostra uma caixa de seleção **Include sprites** abaixo dos formatos, com o quanto eles acrescentam ao arquivo (por exemplo, "about 7.5 MB more"). Ela começa desmarcada: outros aplicativos ignoram os sprites do Marinara, e eles podem deixar um card em PNG muitas vezes maior. Marque quando o PNG for para outro usuário do Marinara, que receberá os sprites ao importar. **Marinara Native** sempre os mantém.

**Compatible PNG Card** usa o avatar como você o recortou no editor, para que o enquadramento seja o mesmo em outros aplicativos. Sem recorte, a imagem inteira é usada.

Todos os formatos são gerados a partir do card salvo. Se o editor tiver alterações não salvas, como um recorte que você acabou de definir, a janela **Exportar personagem** avisa e oferece **Salvar alterações**; salve antes de escolher um formato para incluí-las.

Os dois formatos **Compatible** deixam de fora o que só importa para sua própria biblioteca: como e de onde o card foi importado e o botão liga/desliga do histórico de versões. O **Resumo** curto do Marinara vai para a extensão Marinara do card e volta quando você importa o arquivo no Marinara.

Se o personagem tiver um lorebook vinculado de **Lorebooks** que não esteja embutido no card, o arquivo não o incluirá. A janela **Exportar personagem** avisa antes de você escolher um formato:

- Um lorebook de **personagem** pode ir dentro do card: use **Embutir no card** na seção **Lorebook** do personagem primeiro.
- Um lorebook de **mundo** (ou qualquer lorebook que não seja de personagem) só é vinculado, nunca embutido, então nenhum formato o leva. A janela oferece um botão **Exportar** para cada um, que o baixa como um arquivo JSON compatível separado para enviar junto com o card.

Os dois formatos **Compatible** acrescentam os campos **Backstory** (história do personagem) e **Appearance** (aparência) que não estejam vazios à **Description** padrão, para que outros aplicativos mantenham essas informações. O card salvo não muda.

Os três formatos mantêm o **Title / comment** do personagem, a nota curta abaixo do nome dele. Quando você ou alguém com quem você compartilhar o card importa o arquivo no Marinara como um personagem novo, esse personagem fica com a mesma nota. Outros aplicativos a ignoram.

A [Configuração do jogador](interactive-onboarding.md) de um card é preservada por **Marinara Native** e **Compatible PNG Card**, então o card continua fazendo suas perguntas quando alguém o importa no Marinara. **Compatible JSON** não a inclui.

## Exportar vários personagens de uma vez

1. Abra **Biblioteca → Personagens**.
2. Clique em **Selecionar** ao lado do título da página (o ícone de marca de seleção) e clique nos personagens que você quer.
3. Clique em **Export** (exportar) na barra de baixo. Marinara baixa `marinara-characters.zip`.

O zip contém um arquivo **Marinara Native** por personagem. A exportação em lote não tem opção de PNG nem de JSON. Para esses formatos, use a exportação de um personagem por vez. Para conhecer outras formas de selecionar personagens, veja [Organizando a biblioteca de personagens](library-organization.md#export-or-delete-many-characters).

## Guias relacionados

- [Criando e editando personagens](creating-and-editing-characters.md)
- [Card Browser: encontrar e importar personagens](bot-browser.md)
- [Importar do SillyTavern](../data/importing-from-sillytavern.md)
