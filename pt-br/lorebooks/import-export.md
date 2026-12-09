# Importar e exportar lorebooks

Importe lorebooks para trazer fatos do mundo a partir de arquivos, e exporte-os para compartilhar ou fazer backup. Este guia trata de um arquivo, de vários arquivos de uma vez e dos quatro formatos de exportação. Um lorebook é um conjunto de anotações acionadas por palavras-chave, que Marinara acrescenta ao prompt quando uma palavra correspondente aparece. Outras ferramentas chamam esse recurso de World Info.

## O que você pode importar

Marinara reconhece o tipo de arquivo sozinho. Os dois tipos são arquivos `.json`, e você não precisa de conta nem de chave de API.

- Um lorebook exportado do Marinara. Esse formato preserva todos os campos e todas as pastas.
- Um arquivo World Info de outra ferramenta, como o World Info do SillyTavern ou o formato "character-book" do card de personagem V2. Marinara converte os campos para os seus próprios.

## Importar um lorebook

1. Abra **Biblioteca → Lorebooks**.
2. Clique em **Importar** no topo, entre **Navegar on-line** e **Novo lorebook**.
3. O seletor de arquivos abre; escolha os arquivos `.json`. A faixa **Importar lorebook** no topo da página mostra as opções e os resultados da importação; para mudar as opções primeiro, cancele o seletor, ajuste-as e clique em **Procurar…**. No computador, você também pode soltar arquivos na caixa **Solte os arquivos aqui**. (No layout clássico, a caixa diz **Solte um ou mais arquivos de lorebook aqui ou clique para procurar**.) Você pode escolher vários de uma vez e misturar arquivos do Marinara e do World Info.
4. Espere os resultados. Cada arquivo mostra um visto verde com **Imported lorebook** ou uma marca vermelha com um erro. Com vários arquivos, uma linha de resumo mostra quantos deram certo e quantos falharam.
5. Clique em **Fechar**. Os novos lorebooks estão na página **Lorebooks**.

Marinara mantém a data do próprio arquivo como data de criação.

Se não funcionou: leia o erro ao lado do arquivo. Um arquivo que não é um lorebook, ou que está danificado, falha sozinho enquanto os outros arquivos são importados.

## Baixar um lorebook do Chub

Lorebooks compartilhados no [Chub](https://chub.ai/lorebooks) podem ser importados sem salvar um arquivo antes.

1. Abra **Library → Lorebooks** (Biblioteca → Lorebooks) e clique em **Browse online** (navegar on-line) no topo. (No layout clássico, abra o painel **Lorebooks** e clique em **Download**.) O Card Browser abre com o título **Browse lorebooks online** (explorar lorebooks online).
2. Busque, ordene ou filtre por tags e clique em um lorebook. A página dele mostra a descrição e as primeiras 30 entradas. Clique em uma entrada para lê-la.
3. Em **Imported tags** (tags importadas), escolha **All tags**, **No tags** ou **Existing only** (só as tags que os seus lorebooks já usam).
4. Clique em **Import**. O lorebook, todas as entradas dele, a imagem e as tags que você escolheu aparecem na página **Lorebooks**.

O Chub não consegue filtrar lorebooks adultos, então eles nunca ficam ocultos. Um lorebook cujas tags mencionam NSFW mostra um selo **NSFW**, e a imagem dele fica desfocada enquanto a caixa de seleção **NSFW** está desmarcada. Marque-a para ver essas imagens. Lorebooks sem essa tag não ficam desfocados, qualquer que seja o conteúdo.

## Depois da importação

Um lorebook importado funciona com palavras-chave de imediato. Se você usa a busca semântica, gere os vetores dele de novo. Veja [Busca semântica para lorebooks](semantic-search.md).

## Exportar um lorebook

1. Em **Biblioteca → Lorebooks**, clique em um lorebook para abri-lo.
2. Clique em **Exportar** no topo da página do lorebook.
3. Na janela **Export Lorebook**, escolha um formato. O navegador baixa o arquivo.

| Formato | O que você recebe | Para que usar |
| --- | --- | --- |
| **Marinara Native** | Todos os campos das entradas e todas as pastas. O arquivo termina em `.marinara.json`. | Levar um lorebook para outra instalação do Marinara. |
| **Compatible JSON** | Um arquivo World Info sem pastas, terminado em `.json`. Alguns detalhes exclusivos do Marinara são descartados. | Outras ferramentas de roleplay. |
| **Markdown** | Um título `## Name` por entrada, com uma linha `Keys:`. | Ler e editar em um editor de texto. |
| **CSV** | Uma planilha com as colunas name, keys, content, folder, enabled, constant e probability. | Editar muitas entradas em uma planilha. |

## Exportar vários lorebooks de uma vez

1. Na página **Lorebooks**, clique em **Selecionar** (o ícone de marca de seleção ao lado do título). No painel **Lorebooks** clássico, clique no ícone de marca de seleção.
2. Marque cada lorebook que você quer.
3. Clique em **Export** (exportar) na barra da parte de baixo.

O navegador baixa `marinara-lorebooks.zip`. A exportação em lote sempre usa **Marinara Native**, então tudo volta quando você importa o arquivo.

## Importar entradas de Markdown ou CSV

Você pode acrescentar entradas a um lorebook a partir de um arquivo de texto Markdown ou CSV, por exemplo um que você editou depois de exportar.

1. Abra o lorebook e clique em **Import entries from Markdown or CSV** (importar entradas de Markdown ou CSV) no cabeçalho do editor.
2. Na janela **Import entries**, clique em **Choose file** (escolher arquivo) ou cole o texto na caixa.
3. Confira **Format** (formato). Marinara o deduz a partir do texto.
4. Leia a prévia. No Markdown, use um título `## Name` por entrada, uma linha `Keys: a, b` opcional e depois o texto. No CSV, use uma linha de cabeçalho com name, keys e content, e as colunas opcionais folder, enabled, constant e probability. A prévia mostra quantas entradas estão prontas e lista os erros e avisos por linha.
5. Em **Import into** (importar para), escolha **This lorebook** ou **New lorebook**. Para um novo, digite um nome em **New lorebook name**.
6. Em **When an entry name already exists** (quando já existe uma entrada com esse nome), escolha **Skip the imported entry**, **Import as a renamed copy** ou **Overwrite the existing entry**.
7. Clique no botão **Import**, que mostra a quantidade de entradas.

Uma notificação mostra quantas entradas foram acrescentadas, substituídas e puladas.

Se não funcionou: o botão continua desativado quando o arquivo tem um erro que afeta o arquivo inteiro, como colunas obrigatórias ausentes, ou quando nenhuma entrada é válida. Corrija as linhas que a prévia lista.

## Importar uma pasta inteira do SillyTavern

Para importar de uma pasta completa do SillyTavern, com personagens, chats e presets, veja [Importar do SillyTavern](../data/importing-from-sillytavern.md).

## Guias relacionados

- [Visão geral dos lorebooks](overview.md)
- [Vincular lorebooks a personagens e personas](linking-to-characters.md)
- [Busca semântica para lorebooks](semantic-search.md)
- [Importar do SillyTavern](../data/importing-from-sillytavern.md)
