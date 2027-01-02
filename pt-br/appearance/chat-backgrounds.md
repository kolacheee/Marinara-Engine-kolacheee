# Biblioteca de planos de fundo

A Biblioteca de planos de fundo guarda todas as imagens que podem ficar atrás de um chat: as que você envia, as que o Illustrator pinta para você e as artes que já vêm com Marinara. Este guia explica como escolher uma imagem para um chat, importar, usar tags e pastas, definir o plano de fundo padrão do Roleplay e usar o **Desfoque do plano de fundo**.

Para planos de fundo que mudam com a história (o agente Background, lugares fixados e imagens que acompanham um personagem), veja [Planos de fundo que acompanham a história](../roleplay/backgrounds.md). Para imagens que o Illustrator pinta, incluindo versões com chuva e neve, veja [Planos de fundo criados pelo Illustrator](../media/scene-backgrounds.md).

O plano de fundo do chat aparece em todos os modos de chat. Nos chats de Conversation, o gradiente do **Plano de fundo do Conversation** fica por cima da imagem, e **Opacidade da imagem de fundo do Conversation** define com que intensidade ela aparece. Veja [Configurações de aparência](appearance-settings.md).

## Onde encontrar

Em um chat de Roleplay ou Game, abra **Configurações do chat → Plano de fundo**. O seletor define o plano de fundo daquele chat, inclusive no celular.

Você também pode abrir **Configurações → Aparência** e localizar a seção **Planos de fundo**. Ela começa com **Plano de fundo do chat aberto** e termina com esse seletor. Entre eles ficam **Desfoque do plano de fundo**, **Sobreposições do tema**, **Opacidade da imagem de fundo do Conversation**, **Fundo do chat atrás dos painéis laterais** e **Planos de fundo na lista de chats**.

O seletor mostra uma prévia do plano de fundo do chat aberto, ou **Plano de fundo padrão** quando nenhum foi escolhido. Abaixo dele, até três planos de fundo **Recentes** ficam a um toque de distância. **Navegar pela biblioteca** abre a janela **Biblioteca de planos de fundo**. O botão mostra quantos planos de fundo você tem. No celular, não há botão separado: toque na imagem, que mostra **Navegar pela biblioteca** e a contagem, para abrir a biblioteca.

## Escolher um plano de fundo para um chat

Antes de começar: abra o chat que você quer mudar. A imagem escolhida vale só para esse chat.

1. Abra **Configurações do chat → Plano de fundo**, ou clique em **Navegar pela biblioteca** em **Configurações → Aparência → Planos de fundo**.
2. Clique em uma imagem. Aparece um sinal de confirmação, ela vira o plano de fundo deste chat e a janela se fecha.
3. Para voltar ao padrão, clique de novo na imagem escolhida ou clique no X (**Limpar a seleção**) da prévia.

Para usar uma imagem sua, importe-a primeiro (veja [Importar um plano de fundo](#import-a-background)).

## A biblioteca de planos de fundo

A biblioteca mistura as imagens que você enviou ou que o Illustrator pintou com as artes que já vêm com Marinara. Cada imagem tem uma etiqueta.

| Etiqueta | Significado |
| --- | --- |
| **Meu envio** | Uma imagem que você enviou ou que o Illustrator pintou. Você pode renomear, marcar com tags e excluir. |
| **Integrado** | Uma das imagens que Marinara coloca na biblioteca na primeira inicialização (Black, ancient_library, city_night e as outras). Você pode renomear, marcar com tags e excluir, como as suas próprias. |
| **Recurso do jogo** | Arte dos pacotes de recursos do jogo. É somente leitura: não dá para renomear, marcar com tags nem excluir. |

As opções de **Filtrar por origem**, **Todas as origens**, **Meus envios**, **Imagens integradas** e **Recursos do jogo**, mostram quantas imagens cada uma reúne.

No seletor do chat, tocar ou clicar em uma imagem a usa neste chat; não há um botão separado para isso.

<a id="import-a-background"></a>

### Importar um plano de fundo

1. Na janela **Biblioteca de planos de fundo**, localize **Importar planos de fundo** ao lado da caixa de busca.
2. Toque ou clique nele e escolha os arquivos de imagem. Você pode escolher vários de uma vez. No computador, também dá para soltar os arquivos sobre ele.
3. Espere. Ele mostra **Importing…** enquanto trabalha.

As imagens novas aparecem na grade com a etiqueta **My upload**.

Cada arquivo precisa ser JPG, PNG, GIF, WebP ou AVIF, com até 20 MB. Marinara verifica o que há dentro do arquivo, não o nome dele. Um arquivo que não é imagem renomeado para `.png` é recusado.

### Buscar e filtrar

- **Search backgrounds** (buscar planos de fundo) filtra por nome, tag ou origem. Uma linha de contagem mostra quantas imagens correspondem, por exemplo "3 of 20 backgrounds". Clique no X dentro da caixa para limpá-la.
- **Sort backgrounds** (ordenar planos de fundo) oferece **Manual order**, **A-Z**, **Z-A**, **Newest** e **Oldest**. Com **Manual order** (ordem manual), arraste para reordenar, ou pressione <kbd>Alt</kbd>+<kbd>Up</kbd> ou <kbd>Alt</kbd>+<kbd>Down</kbd> com uma imagem em foco.
- Os chips de pasta **All folders**, **Favorites** e **Unfiled** (sem pasta), mais um chip para cada pasta, filtram por pasta.
- Em tags, **Todas** limpa os filtros de tag. Abra **Tags** e escolha uma ou mais tags. Com **Todas (AND)**, o padrão, a imagem precisa ter todas as tags escolhidas. Com **Qualquer uma (OR)**, basta uma.

- **Versões** (o botão de camadas) aparece quando a biblioteca tem versões de uma imagem por clima ou hora do dia. Desativado, essas versões ficam sob a imagem original. Ativado, cada uma é uma imagem própria na grade, com o próprio menu **⋯**. Veja [Planos de fundo criados pelo Illustrator](../media/scene-backgrounds.md).

Clique na estrela de uma imagem para adicioná-la aos favoritos. Isso não muda o plano de fundo padrão.

<a id="find-pictures-by-what-they-show"></a>

### Encontre imagens pelo que mostram

Quando o modelo de **Embeddings** lê imagens, como o Nemotron-3.5-Embed-1B embutido (veja [Modelo de embeddings embutido](../connections/providers-reference.md#built-in-embedding-model)), **Biblioteca → Recursos → Planos de fundo** encontra imagens pelo que mostram, não apenas pelo nome e pelas tags.

- Digite algumas palavras, como `rainy rooftop`. Depois das imagens cujo nome ou tags correspondem, a linha **Pictures that look like "rainy rooftop"** (imagens parecidas com "rainy rooftop") lista as que mostram isso, mesmo quando se chamam `IMG_2041.png`. Os filtros de origem, pasta, tag e favoritos continuam valendo.
- Para encontrar cópias e imagens parecidas com uma imagem, abra o menu **⋯** dela e escolha **Find similar** (encontrar semelhantes). A imagem vem primeiro, seguida das mais parecidas. Uma imagem que provavelmente é a mesma recebe a marca **Same picture?** (mesma imagem?). Clique em **Planos de fundo** no topo para voltar.

Marinara lê cada imagem uma vez, em segundo plano, a partir do momento em que você abre a página. Isso leva cerca de 10 a 15 segundos por imagem em um processador, então uma biblioteca grande demora na primeira vez. Com um modelo de Embeddings que não leia imagens, nada disso aparece.

A linha **Find by picture** (buscar por imagem) abaixo da barra de ferramentas mostra quantas imagens foram lidas e permite escolher quando a leitura acontece:

- **Read new pictures automatically** (ler imagens novas automaticamente) (o padrão) lê todas as imagens ainda não lidas assim que algum recurso precisa delas. **Read pictures only when I ask** (ler imagens só quando eu pedir) não lê nada por conta própria.
- **Read all now** (ler todas agora) lê todas as imagens ainda não lidas. Para ler algumas delas, abra o menu **⋯** de uma pasta e escolha **Read pictures in this folder** (ler imagens desta pasta), ou o menu **⋯** de uma imagem e escolha **Read this picture now** (ler esta imagem agora).
- **Pausar** para depois da imagem em leitura: a linha mostra "pausando após esta imagem" até a leitura terminar, depois "pausado". **Retomar** continua a leitura das demais. Ler uma pasta ou uma imagem pelo menu **⋯** dela também retoma a leitura.

Durante a leitura das imagens, a barra superior mostra **Trabalhando**. Clique para ver o que está em execução e com qual modelo. A mesma lista mostra outros trabalhos que o Engine faz por conta própria; veja [Como se orientar](../home/welcome.md#finding-your-way-around). Ela desaparece quando nada está em execução.

### Organizar os planos de fundo em pastas

As pastas organizam a biblioteca sem mover nem esconder os arquivos de imagem.

1. Clique em **Nova pasta**, digite um nome e clique em **Adicionar**.
2. Toque no botão **Move to folder** (mover para a pasta) de uma imagem e escolha a pasta. Ou arraste a imagem para o chip de uma pasta. No celular ou tablet, mantenha a imagem pressionada e depois arraste.
3. Para trazer uma imagem de volta, arraste-a para **Unfiled**.
4. Selecione o chip de uma pasta para mostrar os botões de lápis (**Rename folder**) e de lixeira (**Delete folder**).

Excluir uma pasta devolve as imagens dela para **Unfiled** e não as exclui. As pastas ficam salvas no servidor e entram nos backups. O agente **Background** continua vendo todos os planos de fundo, inclusive os que estão em pastas.

### Renomear um plano de fundo

Só as imagens **My upload** podem ser renomeadas.

1. Clique no lápis (**Rename background**) da imagem.
2. Digite o nome novo. Não precisa da extensão do arquivo.
3. Clique em **Save** (salvar).

<a id="tag-a-background"></a>

### Marcar um plano de fundo com tags

Só as imagens **My upload** podem receber tags.

1. Clique no ícone de tag (**Edit tags**) da imagem.
2. Digite uma tag em **Add tag…**. Marinara sugere as tags que você já usou.
3. Pressione <kbd>Enter</kbd> ou clique em **Add**.

Para tirar uma tag, clique nela durante a edição de tags.

As tags são escritas em minúsculas e podem conter letras, números, espaços, hífens e sublinhados, com até 40 caracteres cada.

Marque as imagens com tags dos lugares que elas mostram, como `guest bedroom` ou `harbor tavern`. O agente **Background** lê as tags ao escolher, e o Illustrator reutiliza uma imagem cuja tag de duas ou mais palavras nomeia o lugar da história, em vez de pintar uma nova (tags de uma palavra só não contam para isso). Veja [Reutilizar imagens que você já tem](../media/scene-backgrounds.md#reusing-pictures-you-already-have).

### Baixar um plano de fundo

Clique no ícone de download (**Download background**) de qualquer imagem, inclusive as embutidas. Em **Biblioteca → Recursos**, a opção é **Exportar** no menu **⋯** da imagem. No iPhone ou iPad, a folha de compartilhamento se abre. Se ela não abrir, toque em **Save file** (salvar arquivo) na mensagem que aparece.

### Excluir um plano de fundo

Só as imagens **My upload** podem ser excluídas.

1. Clique no ícone de lixeira (**Delete background**) da imagem.
2. Confirme.

Se ela era o plano de fundo do chat atual ou o plano de fundo padrão do Roleplay, Marinara volta para o padrão embutido.

## Definir um plano de fundo padrão para o Roleplay

O plano de fundo padrão do Roleplay é a imagem com que todo chat novo de Roleplay começa.

1. Na janela **Biblioteca de planos de fundo**, localize a imagem.
2. Clique no ícone de alfinete dela (**Set as default for new Roleplay chats**).

A miniatura mostra a etiqueta **Default** (padrão). Para desfazer, clique de novo no alfinete dessa imagem, ou clique em **Reset Roleplay default** acima da grade. Esse botão só aparece quando o seu padrão é diferente do embutido.

## Background Blur

O **Desfoque do plano de fundo** suaviza o plano de fundo atrás do chat, o que facilita a leitura do texto. Vale para os planos de fundo em todos os modos de chat.

1. Na seção **Backgrounds**, localize o controle deslizante **Desfoque do plano de fundo**.
2. Arraste-o entre 0 e 24. Quanto maior o número, maior o desfoque.

Em 0, o valor aparece como **Off**, e os planos de fundo ficam nítidos. O padrão é 0.

## Onde suas escolhas de plano de fundo ficam salvas

| Configuração | Onde fica salva |
| --- | --- |
| O plano de fundo de um chat | Com aquele chat, no servidor. Você a vê em qualquer dispositivo em que abrir o chat. |
| As pastas e as atribuições delas | No servidor, junto com a biblioteca. |
| O plano de fundo padrão do Roleplay e o **Desfoque do plano de fundo** | Por dispositivo. Eles não sincronizam entre navegadores nem entre dispositivos. |

Para o modelo completo de sincronização, veja [Configurações de aparência](appearance-settings.md).

## Guias relacionados

- [Planos de fundo que acompanham a história](../roleplay/backgrounds.md): o agente Background, lugares fixados e planos de fundo da galeria.
- [Planos de fundo criados pelo Illustrator](../media/scene-backgrounds.md): planos de fundo pintados e versões com diferentes climas. Eles também vão parar nesta biblioteca.
- [Configurações de aparência](appearance-settings.md): a aba Appearance inteira.
