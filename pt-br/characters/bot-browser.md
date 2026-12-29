# Card Browser: encontrar e importar personagens

O **Card browser** (navegador de cards), a página **Navegar on-line** da Biblioteca, encontra cards de personagem em sites públicos e os importa para a sua biblioteca de dentro do Marinara, então você não precisa baixar e fazer upload de arquivos à mão. Versões antigas o chamavam de **Bot Browser** ou **Browser**.

O card de personagem é um arquivo que contém o nome, a personalidade, a saudação e outros detalhes de um personagem. Nas configurações padrão, você não precisa de conta nem de chave de API para navegar e importar.

Quando o aplicativo do celular roda Marinara no próprio celular, ele não tem o Card Browser. Os botões **Download** ficam cinza e, se você tocar em um deles, o aplicativo avisa. Você ainda pode [importar um arquivo de card](import-export.md#importing-a-character).

## Abra o Card Browser

1. Abra **Biblioteca** e depois **Personagens**.
2. Clique em **Navegar on-line** (o globo) no topo.

O Card Browser abre como uma página chamada **Navegar on-line**, com a fonte ao lado do título, como **Navegando em ChubAI**. O caminho no topo mostra **Biblioteca › Personagens › Navegar on-line**; clique em **Personagens** para voltar.

**Navegar on-line** na página **Lorebooks** abre o mesmo navegador, mas nos lorebooks disponíveis para download. Veja [Baixar um lorebook do Chub](../lorebooks/import-export.md#download-a-lorebook-from-chub).

Se você fechar e abrir de novo, a última busca, os filtros e o personagem selecionado continuam lá. Recarregar o aplicativo zera tudo isso.

## Escolha uma fonte

Clique no botão de fonte no canto superior direito (ele mostra a fonte atual, como **ChubAI**). O menu lista, nesta ordem: **ChubAI**, **JannyAI (cards do JanitorAI)**, **CharacterTavern**, **Pygmalion**, **Wyvern**, **DataCat**, **PlotLight** e **Personas do PlotLight**. **ChubAI** vem selecionado na primeira vez. Mudar de fonte limpa o texto da busca, as tags e os filtros. Cada fonte mantém sua própria configuração de conteúdo adulto e login.

| Fonte | Conteúdo adulto (NSFW) |
| --- | --- |
| **ChubAI** | O botão liga/desliga **NSFW** funciona. Desligado por padrão. |
| **JannyAI** | O botão liga/desliga **NSFW** funciona. Desligado por padrão. |
| **Pygmalion** | Fica esmaecida até você [fazer login](#log-in-to-pygmalion). Depois, segue as configurações da sua conta no Pygmalion. |
| **Wyvern** | Sempre esmaecida. Em vez disso, escolha a ordenação **🔞 Popular NSFW**. |
| **DataCat** | Todos os cards têm marcação de conteúdo adulto, então o botão liga/desliga fica travado em ligado. |
| **PlotLight** e **PlotLight Personas** | Sempre esmaecida. PlotLight aplica as próprias regras. Os resultados com marcação adulta recebem o selo **NSFW**. |

**JannyAI** lista personagens do JanitorAI, então é lá que você encontra cards do JanitorAI. Não sabe por onde começar? Use **ChubAI**, a primeira fonte. Cada fonte começa com sua própria ordem de classificação, e você pode mudá-la no menu suspenso de ordenação.

Os cards adultos exibem um pequeno selo vermelho **NSFW** na miniatura. O menu diz **ChubAI**, mas o link externo de um card diz **View on Chub**, que é o nome que o próprio site usa.

### DataCat

Na primeira vez que você escolhe **DataCat**, aparece uma janela chamada **DataCat is NSFW only**. Clique em **Continue to DataCat** para navegar, ou em **Don't continue to DataCat** para voltar. A ordenação **Fresh** dessa fonte só mostra resultados recentes quando não há filtro de tag nem texto de busca.

### CharacterTavern

CharacterTavern reformulou o site e não oferece mais a conexão que Marinara usava. Quando você escolhe essa fonte, um aviso aparece no lugar dos resultados. A navegação pode voltar se CharacterTavern passar a oferecer acesso à API. Até lá, importe os cards de lá à mão:

1. Clique em **Open CharacterTavern** (abrir CharacterTavern) no aviso. O site abre em uma nova aba.
2. Baixe o arquivo do card em character-tavern.com.
3. Clique em **Importar personagem** no aviso e escolha o arquivo. Veja [Importar e exportar cards de personagem](import-export.md).

Os personagens que você já importou de lá continuam na sua biblioteca.

### PlotLight

PlotLight compartilha personagens e personas públicos. **PlotLight** lista cards de personagem. **PlotLight Personas** lista personas, os personagens que representam você nos chats. Você não precisa de uma conta no PlotLight. A tela de detalhes tem um link **View on PlotLight** para a página original.

Marinara baixa o arquivo que PlotLight oferece. Um card de personagem normalmente vem como PNG, com o retrato e qualquer lorebook que o criador permita. Uma persona vem como arquivo de texto, e Marinara copia a imagem dela separadamente. Você pode importar qualquer um dos dois como personagem ou como persona.

PlotLight limita a frequência com que os aplicativos podem fazer pedidos a ele. Se você for rápido demais, Marinara mostra **PlotLight is busy** com um número de segundos e espera esse tempo. Busca e importação têm limites separados.

Alguns cards não podem ser baixados, por exemplo quando o criador não permite. Marinara então mostra **PlotLight doesn't offer this for download.** Você não consegue importar esse card nem ver os detalhes dele, mas a imagem, o criador e o link **View on PlotLight** continuam lá.

## Busca, ordenação e páginas

Digite na caixa de busca. Não é preciso pressionar <kbd>Enter</kbd>. Marinara pesquisa um instante depois que você para de digitar, e de novo quando você limpa a caixa ou muda um filtro. Cada fonte tem seu próprio menu suspenso de ordenação. Clique no botão **Atualizar** (seta circular) para repetir a busca.

Abaixo dos resultados ficam **Previous** (anterior) e **Next** (próxima), com uma etiqueta como **Page 2**. Quando a fonte não consegue informar um total, aparece só a página atual. **PlotLight** nunca informa um total, então o cabeçalho mostra **Browsing PlotLight**. Uma página do PlotLight pode mostrar só alguns cards, ou nenhum, e ainda ter mais páginas depois dela. **Next** continua ativado, para você poder continuar navegando.

<a id="open-a-card-from-a-link"></a>

### Abra um card por um link

Em **ChubAI** ou **JannyAI**, cole o link da página de um personagem na caixa de busca (**Busque ou cole um link do Chub ou JannyAI**), como `chub.ai/characters/…` ou `jannyai.com/characters/…`. O card abre na visualização de detalhes, onde **Importar** o adiciona. O campo **Link** na janela **Importar personagem** faz o mesmo. Se o link não for de uma página de personagem, aparece um aviso.

## Filtre por tags

1. Clique em **Tags** na barra de ferramentas.
2. Digite em **Search tags** para reduzir a lista.
3. Clique no visto verde ao lado de uma tag para incluí-la, ou no menos vermelho para excluí-la. Uma tag não pode ser as duas coisas.
4. Clique em uma etiqueta para remover aquela tag, ou em **Clear** (limpar) para remover todas.

Na maioria das fontes, a lista é montada a partir dos personagens das suas buscas recentes. Antes da primeira busca, o painel diz **Tags will appear after searching**. Se a tag que você quer não estiver na lista, digite o nome dela. Aparecem dois botões: um a adiciona como filtro, o outro a bloqueia. **DataCat** carrega as tags mais populares logo de cara, e você ainda pode digitar outras. Em **PlotLight**, Marinara procura uma tag digitada na própria lista de tags do PlotLight, e uma tag que PlotLight não tem não corresponde a nada.

## Mais filtros

A maioria das fontes acrescenta um botão **Filters** (filtros), com um selo que conta os filtros ativos. Ele não aparece em **DataCat** nem em **PlotLight**. O painel pode conter:

- Caixas de seleção de conteúdo, como **Lorebook** ou **Alt Greetings**, que mantêm só os personagens com esse recurso. O lorebook é um conjunto de informações de fundo que vem com o personagem.
- **Sort Direction** (direção da ordenação), **Descending** ou **Ascending**, em **ChubAI** e **Pygmalion**.
- As caixas **Min Tokens** e **Max Output Tokens**, que limitam os resultados por tamanho. Deixe-as em branco para usar o padrão da fonte.
- Um botão liga/desliga **Show Low Quality** em **JannyAI**. Ele vem desativado, o que esconde os cards que JannyAI marcou como de baixa qualidade.

Em **Wyvern**, as caixas de seleção **Lorebook** e **Alt Greetings** e as caixas de tokens aparecem, mas não mudam os resultados. Use o menu suspenso de ordenação e as tags.

## Confira um personagem

Clique em um resultado para abrir a tela de detalhes dele. **Back to results** (voltar aos resultados) retorna à lista.

A tela de detalhes mostra o avatar, o nome, o criador, uma frase curta de apresentação, até vinte etiquetas de tag e um link **View on** para a página original. Abaixo disso vêm os detalhes completos, quando a fonte os fornece, sob títulos como **Creator's Notes**, **Personality**, **Scenario**, **First Message** e **Saudações alternativas**. Um selo âmbar **Has embedded lorebook** aparece quando o card carrega um lorebook. Se uma fonte não devolver detalhes, a tela avisa que você ainda pode importar com as informações básicas.

## Importe um personagem

Antes de começar: para conversar com o personagem, você vai precisar de uma conexão de texto que funcione. Veja [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md).

1. Abra a tela de detalhes de um personagem.
2. Escolha uma opção em **Imported tags** (tags importadas), ao lado do avatar. O padrão é **All tags**. Veja [Opções de importação](import-export.md#import-options).
3. Clique em **Import** (importar). A janela **Import Card** abre e pergunta **Where should this card live?**
4. Se quiser, marque **Split description into fields** (dividir a descrição em campos). Veja [Opções de importação](import-export.md#import-options).
5. Clique em **Import as Character** para adicioná-lo a **Characters**, ou em **Import as Persona** para adicioná-lo a **Personas**.
6. Se o card tiver um lorebook embutido, um painel **Embedded lorebook found** mostra quantas entradas ele tem. Clique em **Import lorebook** para criar também um lorebook independente, ou em **Skip lorebook** (pular lorebook) para mantê-lo só dentro do card. Veja [Cards com um lorebook embutido](import-export.md#cards-with-a-built-in-lorebook). **Back** volta para o passo 5.
7. Espere enquanto o botão mostra **Importing...**. Uma mensagem diz `Imported "Name" successfully!`
8. Abra **Characters** (ou **Personas**) para encontrá-lo.

Se não funcionou: leia a mensagem de erro no aviso que aparece na tela. Em **JannyAI**, um bloqueio da Cloudflare é a causa mais comum (veja Solução de problemas, abaixo).

### Atualizar um personagem que você já tem

Se o card que você importa já está na sua biblioteca (baixado antes da mesma página, ou com o mesmo nome e criador), a importação pausa em **Already in your library** (já está na biblioteca). Escolha **Update "Name"** (atualizar "Nome") para atualizar a sua cópia no próprio lugar, **Add as a new character** (adicionar como novo personagem) para manter os dois, ou **Skip this card** (pular este card). Para vincular o card a um personagem que chegou por outro caminho, clique em **Update a character you already have…** (atualizar um personagem que você já tem…) na janela **Import Card** e escolha o personagem na lista. Veja [Atualizar um personagem que você já tem](import-export.md#update-a-character-you-already-have).

Para procurar uma versão mais nova de um card que você baixou aqui, abra o personagem, clique em **…** (**More actions**, mais ações) ao lado de **Save** (salvar) e escolha **Procurar atualização**. O Card Browser abre nesse card.

### Download as PNG

Clique em **Download as PNG** (baixar como PNG) na tela de detalhes para salvar o card como um card de personagem PNG comum no seu dispositivo, sem adicioná-lo à sua biblioteca. O botão mostra **Building PNG...** enquanto trabalha. Isso funciona em todas as fontes, e o arquivo leva o nome do personagem, como `Some_Character.png`. O card PNG é uma imagem com os dados do personagem guardados dentro dela. Você pode compartilhá-lo ou importá-lo em outro aplicativo.

## Solução de problemas

| Problema | Solução |
| --- | --- |
| A busca ou os detalhes de **JannyAI** falham com um erro que menciona a Cloudflare (uma verificação de segurança que bloqueia requisições automáticas), ou a definição completa do card é bloqueada. | Visite jannyai.com uma vez no mesmo navegador e passe pela verificação que aparecer. Depois, busque de novo. Se o card continuar bloqueado, abra-o no JannyAI, baixe o PNG dele e importe esse arquivo. |
| O meu login do Pygmalion parou de funcionar. | Reiniciar o servidor limpa o login. Faça login de novo com um token novo. |
| **CharacterTavern** só mostra um aviso. | Isso é esperado. Veja [CharacterTavern](#charactertavern). |
| **PlotLight is busy.** | Espere o número de segundos indicado na mensagem e tente de novo. |
| **PlotLight doesn't offer this for download.** | O criador pode não permitir downloads, ou o card não é mais público. Use **View on PlotLight** para conferir. |
| Uma busca falha ou uma fonte para de funcionar. | Os sites públicos podem mudar ou bloquear o acesso a qualquer momento. Tente mais tarde, ou baixe o card do site e use a importação normal. Veja [Importar e exportar cards de personagem](import-export.md). |

<a id="log-in-to-pygmalion"></a>

## Faça login no Pygmalion

Pygmalion esconde o conteúdo adulto atrás de um login. Os personagens públicos não precisam de login. Marinara nunca pede a sua senha. Você cola um valor copiado da sua própria conta.

1. Clique em **Log In** (entrar) na barra de ferramentas. A janela **Pygmalion Authentication** abre.
2. Acesse pygmalion.chat no navegador e entre na sua conta.
3. Abra as ferramentas de desenvolvedor do navegador, um painel embutido para usuários avançados. Na maioria dos navegadores de computador, pressione <kbd>F12</kbd>. Os navegadores de celular normalmente não têm essas ferramentas, então use um computador nesta etapa.
4. Abra a aba **Application** e depois **Local Storage**.
5. Encontre a entrada chamada `authn` e copie o valor dela.
6. Cole o valor em **Auth Token** no Marinara. A caixa esconde o que você colar.
7. Clique em **Save & Connect**. Uma mensagem avisa que o conteúdo NSFW foi ativado.

A janela tem uma seção de ajuda que repete esses passos e um link **Website** para pygmalion.chat.

Marinara verifica o token com Pygmalion primeiro. Se Pygmalion recusar o token, nada é salvo e uma mensagem explica o motivo. Se Pygmalion deixar de aceitá-lo mais tarde, Marinara tira você da conta e pede um novo login.

O login é mantido apenas na memória do servidor. Ele nunca é salvo em arquivo, então reiniciar o servidor do Marinara tira você da conta. Para sair por conta própria, abra a janela de novo e clique em **Log Out**. Para sair por completo, saia também da conta em pygmalion.chat.

## Guias relacionados

- [Importar e exportar cards de personagem](import-export.md)
- [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md)
- [Solução de problemas](../TROUBLESHOOTING.md)
