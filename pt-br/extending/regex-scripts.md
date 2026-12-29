# Scripts de regex

Um script de regex é uma regra de localizar e substituir que reescreve o texto do chat automaticamente. Use um para limpar uma resposta da IA, reformular a sua própria mensagem ou mudar o texto que o modelo recebe. Você não precisa saber programar para usar um.

Regex é a abreviação de "regular expression" (expressão regular), um padrão de busca que encontra o texto que corresponde a uma regra. Você define o padrão uma vez, e ele roda em toda mensagem que corresponder.

Exemplo: alguns modelos colocam as ações entre asteriscos.

```text
*She smiles* Hello there.
```

Copie este padrão exatamente: `\*([^*]+)\*`. Use `$1` como substituição para remover os asteriscos e manter o texto de dentro:

```text
She smiles Hello there.
```

`$1` significa "o texto capturado pelo primeiro par de parênteses". Outros usos comuns são excluir observações fora do personagem entre parênteses, censurar uma palavra e corrigir as manias de formatação de um personagem.

## Criar um script de regex

Os seus scripts globais ficam na página **Scripts de regex**: abra **Biblioteca → Scripts de regex**. A página lista os scripts à esquerda, **na ordem de execução**, e permite editar o selecionado à direita. (No layout clássico, eles ficam na seção **Regexes** do painel **Presets**.)

<a id="creating-a-regex-script"></a>

1. Abra **Biblioteca → Scripts de regex**.
2. Clique em **Novo script**. O editor abre no novo script.
3. Digite um nome no topo. Um script novo se chama "New Regex Script".
4. Em **Find Pattern (Regex)** (padrão de busca), digite `\*([^*]+)\*` (veja [Campos do editor](#editor-fields)).
5. Em **Replace With** (substituir por), digite `$1`.
6. Em **Apply To** (aplicar a), deixe **AI Output** selecionado. O modo de aplicação padrão, **Only Display**, é a escolha segura (veja [Escolher onde um script roda](#choose-where-a-script-runs)).
7. Cole `*She smiles* Hello there.` em **Live Test** (teste ao vivo). **Result:** deve mostrar `She smiles Hello there.`
8. Clique em **Save** (salvar). Um aviso verde **Saved** aparece por um instante.
9. Confira em um chat: quando uma resposta da IA tiver texto entre asteriscos, os asteriscos não aparecem mais.

Se não funcionou: um erro em vermelho abaixo de **Find Pattern (Regex)** bloqueia o salvamento. O padrão é inválido ou inseguro; veja [Segurança e desempenho](#safety-and-performance).

<a id="manage-your-scripts"></a>

### Gerenciar os seus scripts

Na página **Scripts de regex**, cada script da lista mostra o número de execução, o nome, o padrão e um botão liga/desliga. **Importar**, no topo, carrega scripts de um arquivo, e **Exportar**, no menu **⋯** do editor, salva o script selecionado.

- Arraste um script para cima ou para baixo na lista para mudar a ordem de execução.
- **⋯** em um script (ou um clique com o botão direito nele) oferece **Duplicar**, **Exportar**, **Exportar para SillyTavern**, **Selecionar** e **Excluir**. Em uma tela sensível ao toque, mantenha o script pressionado. **Exportar para SillyTavern** salva o script no formato que a extensão Regex do SillyTavern importa. O menu **⋯** do editor de scripts também oferece essa opção. As restrições de personagem e preset de um script ficam no Marinara.
- **Selecionar**, acima da lista, coloca uma caixa de seleção em cada script. Escolha vários e use a barra abaixo da lista para deixá-los **Ativado ou desativado**, usar **Exportar** para salvá-los em um único arquivo ou **Excluir** para removê-los.

No layout clássico, cada linha da lista **Regexes** mostra o nome do script, uma etiqueta **IA** ou **Usuário**, o padrão no formato `/pattern/flags`, um botão liga/desliga (com efeito imediato), **Editar regex** (lápis) e **Excluir regex** (lixeira). Sem scripts, a lista mostra "No regexes yet". Arraste uma linha pela alça para mudar a ordem de execução.

Para encontrar um script, digite em **Search regexes** (buscar regexes). A busca procura nos nomes e padrões dos scripts e abre as pastas com resultados. Durante a busca, você não pode arrastar os scripts para mudar a ordem.

<a id="organize-scripts-in-folders"></a>

### Organizar scripts em pastas

1. Clique em **New folder** (nova pasta) e dê um nome à pasta.
2. Clique no ícone de pasta na linha de um script para abrir **Move to folder** (mover para a pasta).
3. Escolha a pasta. Para tirar um script de uma pasta, escolha **No folder (top level)** (sem pasta, nível superior).

Clique no nome de uma pasta para expandi-la ou recolhê-la. Desligue a pasta para pausar seus scripts em todos os chats. O cabeçalho mostra **Paused** (pausada). Cada script mantém a posição salva do próprio botão liga/desliga. Um script ativado em uma pasta pausada aparece com o botão cinza e a etiqueta **Paused by folder** (pausado pela pasta). Uma pasta dentro de uma pasta pausada também fica pausada. Excluir a pasta move seus scripts para a pasta onde ela estava, ou para o nível superior, onde cada um segue o próprio botão liga/desliga. Você pode colocar pastas dentro de outras pastas: veja [Pastas dentro de pastas](../characters/library-organization.md#folders-inside-folders).

As pastas agrupam scripts sem mudar a ordem de execução. Clique em **Ordem de execução** para ver a lista completa na ordem em que os scripts rodam. Arraste um script pela alça para mudar a ordem. Quando não há pastas, a lista já aparece nessa ordem.

### Alterar vários scripts de uma vez

1. Clique em **Selecionar scripts de regex**.
2. Marque os scripts que você quer alterar.
3. Clique em **Ativar selecionados**, **Desativar selecionados** ou **Mover para a pasta**. Você também pode exportar ou excluir a seleção.

**Ativar selecionados** altera os botões de cada script. Retome uma pasta pausada antes que seus scripts ativados possam rodar de novo.

<a id="editor-fields"></a>

## Campos do editor

### Find Pattern (Regex)

O padrão de busca. Escreva só o padrão, sem barra no começo nem no fim. O texto provisório do campo traz um exemplo: `\*([^*]+)\*`.

### Replace With

O texto que substitui cada correspondência. Deixe vazio para excluir a correspondência. Reaproveite o texto capturado com `$1`, `$2` e assim por diante. `$0`, `$&` e `{{match}}` reinserem a correspondência inteira, como no SillyTavern. Estas mudanças de caixa funcionam antes de uma captura:

| Escreva | Resultado |
| --- | --- |
| `\u$1` | Deixa a primeira letra da captura em maiúscula |
| `\U$1\E` | Deixa a captura inteira em maiúsculas |
| `\l$1` | Deixa a primeira letra da captura em minúscula |
| `\L$1\E` | Deixa a captura inteira em minúsculas |

Texto com barra invertida literal, como um caminho do Windows do tipo `C:\Users`, fica como foi escrito.

### Regex Flags

Botões liga/desliga que mudam a forma como o padrão encontra o texto. Um script novo começa com `g` e `i` ativados.

| Sinalizador | Significado |
| --- | --- |
| `g` | Global: substitui todas as correspondências, não só a primeira |
| `i` | Case-insensitive: não diferencia maiúsculas de minúsculas |
| `m` | Multiline: `^` e `$` valem nas quebras de linha |
| `s` | dotAll: `.` também corresponde aos caracteres de quebra de linha |
| `u`, `y`, `d` | Unicode, sticky e match indices, para casos especiais |

### Trim Strings

Uma lista opcional de textos simples a remover. Clique em **Add trim string** (adicionar texto a remover) para incluir uma linha e no botão **X** para tirar uma. Use para um trecho fixo de texto que é mais fácil de digitar do que de encontrar com um padrão.

Quando um script tem um texto a remover, **Remover de** define de onde os textos são removidos:

- **Resultado inteiro**: da mensagem inteira depois da substituição, mesmo onde o padrão não encontra correspondência. Os scripts novos começam com esta opção.
- **Texto encontrado (como no SillyTavern)**: apenas do texto encontrado que `$0`, `{{match}}` ou `$1` reinserem. O texto que você digitou em **Replace With** e o restante da mensagem ficam como estão, e nada muda onde o padrão não encontra correspondência.

Scripts importados do SillyTavern usam **Texto encontrado**. Se um script importado mais antigo remove texto demais, veja [Scripts e mensagens antigos](#older-scripts-and-messages).

### Live Test

Cole um texto de exemplo, e o resultado aparece em **Result:**. O Live Test confere só a lógica de localizar, substituir e remover. O local de aplicação, o estado ligado ou desligado, o escopo de personagem e a profundidade são avaliados em um chat de verdade. Você pode usar macros como `{{user}}` e `{{char}}` no padrão, na substituição e nos textos a remover. No Live Test, elas usam valores de exemplo. Veja [Macros](../prompts/macros.md).

<a id="choose-where-a-script-runs"></a>

## Escolher onde um script roda

### Apply To

**Apply To** define em qual lado do chat um script roda. Mantenha pelo menos uma opção marcada. Você pode escolher as duas.

- **Saída da IA**: roda nas respostas da IA.
- **Entrada do usuário**: roda nas suas próprias mensagens.

### Apply Mode

**Apply Mode** (modo de aplicação) fica dentro de **Advanced Options** (opções avançadas). Ele define o que a reescrita muda. Um script novo começa em **Only Display**.

- **Only Display**: muda o que você vê no chat. A mensagem salva e o contexto que o modelo recebe depois continuam iguais. É a opção mais segura para arrumar a aparência de uma resposta.
- **Only Prompt**: muda o que o modelo recebe, o que também aparece na prévia do prompt. A exibição e a mensagem salva continuam iguais. Use para tirar algo que o modelo fica copiando.
- **Both**: muda a exibição e o texto do prompt.

**Alterar a mensagem salva** (o botão liga/desliga **Mensagem salva**) faz o script reescrever a própria mensagem e salvar o novo texto: uma resposta da IA quando chega, uma mensagem sua quando você a envia e qualquer mensagem quando você a edita. O chat e o modelo veem o texto salvo, então o modo de aplicação deixa de importar. Use essa opção para uma correção que você quer manter, como um erro de digitação que o modelo sempre comete.

Os scripts de **Entrada do usuário** funcionam da mesma forma que nas respostas da IA, como no SillyTavern. Um script em **Somente exibição** muda a aparência da mensagem no chat, e a mensagem é salva como você a digitou. **Ambos** também muda o que o modelo recebe. Só **Alterar a mensagem salva** reescreve o texto que é salvo.

As mensagens que você enviou antes dessa mudança de funcionamento já têm os scripts em **Somente exibição** e **Ambos** aplicados ao texto salvo. Essas mensagens antigas aparecem como foram salvas, para que um script não seja aplicado duas vezes. As mensagens importadas do SillyTavern são salvas como foram digitadas, então os scripts se aplicam a elas.

### Execution Order e Depth Range

As duas configurações ficam em **Advanced Options**.

- **Execution Order** (ordem de execução) é um número. Números menores rodam primeiro, o que importa quando vários scripts podem corresponder ao mesmo texto. Um script novo começa em 0, e o aplicativo atribui o próximo número livre quando você salva. Para mudar a ordem pelo painel, veja [Organizar scripts em pastas](#organize-scripts-in-folders).
- **Depth Range** (faixa de profundidade) limita até onde no passado um script roda, com **Min** e **Max**. A mensagem mais nova é a profundidade 0, a anterior é a profundidade 1, e assim por diante. Deixe os dois vazios para rodar em qualquer profundidade. O salvamento é bloqueado se **Min** for maior que **Max**.

### Chats em grupo

Isto vale para **Only Prompt** e **Both** em um chat **Roleplay** com o modo de grupo **Individual**.

- O local de aplicação segue o personagem que recebe o prompt.
- As suas mensagens e as dos outros personagens contam como **User Input**.
- As respostas do próprio personagem que vai responder contam como **AI Output**, incluindo as respostas anteriores do mesmo turno do grupo.
- As restrições por personagem continuam definindo quem recebe o prompt reescrito. Um narrador deixado de fora de um script que oculta pensamentos mantém os pensamentos originais.

## Limitar um script a um personagem

Um script pode pertencer a personagens específicos em vez de rodar em todo lugar. Há duas maneiras.

- No editor, ative **Specific Characters** (personagens específicos) no cartão **Apply To** e escolha um ou mais personagens. Com o botão liga/desliga desativado, o script "Applies to all characters". Quando ele estiver ativado, escolha pelo menos um personagem.
- No personagem: abra o personagem, vá até a seção **Prompts & scripts** (prompts e scripts) e procure **Regex scripts**. Ele lista só os scripts daquele personagem e tem os seus próprios botões **Create regex**, de importação e de exportação. Salve o personagem antes, ou ela avisa que ainda não pode adicionar scripts.

Abrir o editor completo a partir desse cartão faz você sair do Character Editor. Se o personagem tiver alterações não salvas, o aplicativo avisa antes.

Excluir um personagem também exclui os scripts limitados só a ele. Um script limitado a vários personagens continua existindo, limitado aos outros.

<a id="the-per-chat-scoped-regex-scripts-setting"></a>

### A configuração Scripts de regex com escopo, por chat

Os scripts limitados a personagens não rodam sozinhos em todo chat. Uma configuração de cada chat os controla. Abra **Configurações do chat**. A seção **Scripts de regex com escopo** só aparece quando pelo menos um personagem daquele chat tem scripts limitados.

| Modo | O que acontece |
| --- | --- |
| **Disabled** (padrão) | Os scripts limitados ficam desativados. Só os scripts globais rodam. |
| **Exclusive** | Cada script limitado muda só as mensagens do próprio personagem. |
| **Chat** | Todo script limitado muda todas as mensagens do chat. |

A opção **Use preset default** (usar o padrão do preset) segue o **Scoped regex default** (padrão de regex com escopo) do preset de prompt. Escolher um modo substitui esse padrão neste chat. Um chat com um personagem importado do SillyTavern com seus scripts limitados a ele (veja abaixo) começa em **Exclusivo** quando o padrão do preset é **Desativado**. Para começar os novos chats com um modo, use uma destas formas:

- Defina-o como o padrão do preset.
- Salve-o no seu [configuração de chat padrão](../chats/settings-profiles.md#choosing-the-default-chat-setup).
- Escolha-o e depois clique na estrela do layout favorito ao lado de **Reset view** (veja [Escolher um layout para novos chats](../chats/windows-and-layouts.md#choose-a-layout-for-new-chats)).

Abaixo dos modos, o painel lista os scripts limitados de cada personagem, com um botão liga/desliga para cada um. Esse botão é do próprio script, então ele muda o script em todos os chats. O modo controla os scripts do lado da exibição. Os scripts de prompt sempre acompanham o personagem que está gerando a resposta.

<a id="limit-a-script-to-prompt-presets"></a>

## Limitar um script a presets de prompt

Um script também pode rodar só enquanto certos presets de prompt estiverem em uso. Há duas maneiras.

- No editor, ative **Specific Prompt Presets** (presets de prompt específicos) no cartão **Apply To** e escolha um ou mais presets com **Add prompt preset…** (adicionar preset de prompt…). O script passa a rodar só enquanto um desses presets estiver ativo. Com o botão liga/desliga desativado, o script "Applies to all prompt presets". Quando ele estiver ativado, escolha pelo menos um preset.
- No preset: abra o preset e vá até a seção **Regex**. O cartão **Regex scripts** lista os scripts vinculados àquele preset. Clique em **Create regex** para criar um script que já começa vinculado àquele preset, ou use **Add existing script** (adicionar script existente) para vincular um que você já tem.

Vincular um script global a um preset impede que ele rode com outros presets. A mesma seção contém o **Scoped regex default** do preset; veja [Presets](../prompts/presets.md).

<a id="import-and-replace-scripts"></a>

## Importar e substituir scripts

### Importar do SillyTavern

Marinara lê os scripts de regex que vêm dentro de um card de personagem do SillyTavern. Ao importar um card, a opção **Scripts de regex** oferece duas opções:

- **Este personagem** (**Cada personagem** na importação de pasta, o padrão): os scripts ficam limitados àquele personagem. Os chats com esse personagem começam com **Scripts de regex com escopo** definido como **Exclusivo**, para que os scripts alterem as mensagens desse personagem, como fazem os scripts de personagem do SillyTavern.
- **Global**: os scripts entram em **Biblioteca → Scripts de regex** (**Presets → Regexes** no layout clássico) e rodam em todos os chats.

Essa escolha aparece na janela de importação de um personagem e no fluxo **Importar de uma pasta do SillyTavern**. Scripts com o padrão vazio ou com um padrão que não passa na verificação de segurança são ignorados, assim como os scripts que atuam só em comandos de barra, World Info ou raciocínio. O relatório de importação os conta. Uma importação de pasta também traz os scripts globais do SillyTavern de `settings.json`.

Para importar um arquivo de regex `.json` exportado do SillyTavern, abra **Biblioteca → Scripts de regex** e clique em **Importar** no topo. Na aba **Avançado** de um personagem, **Importar regexes de JSON** no cartão **Scripts de regex** importa scripts para esse personagem. Veja [Importar do SillyTavern](../data/importing-from-sillytavern.md).

Toda instalação também tem um script global, **Clean HTML (Outgoing Prompt)**. Ele remove o HTML do que é enviado à IA e mantém as mensagens exibidas como estão. Desative-o se o HTML de um card precisar chegar à IA.

**Exportar regexes para JSON** salva todos os scripts globais em um único arquivo. Use **Exportar** enquanto seleciona scripts para salvar apenas esses scripts. Uma exportação de regex em JSON mantém as configurações individuais dos scripts. Use **Exportar perfil** com **Marinara Native** para manter também as pastas a que pertencem e as configurações de pausa. Veja [Exportar um perfil](../data/backup-and-restore.md#export-a-profile). Os scripts importados de JSON de regex aparecem no nível superior. Mova-os para uma pasta depois de importar.

### Substituir um pacote de regex

1. Em **Biblioteca → Scripts de regex** (**Presets → Regexes** no layout clássico), escolha **Select regex scripts** (selecionar scripts de regex).
2. Marque as entradas do pacote antigo ou escolha **Select all regex scripts** (selecionar todos os scripts de regex).
3. Use **Export** (exportar) ou **Delete** (excluir) na barra de ações. A exclusão pede uma única confirmação e não pode ser desfeita.
4. Importe o pacote atualizado.
5. Se você usa uma pasta para o pacote, mova os novos scripts para ela.

As exclusões que falharem continuam selecionadas para você tentar de novo. Os scripts não selecionados ficam onde estão. Para rodar os novos scripts só com certos presets de prompt, veja [Limitar um script a presets de prompt](#limit-a-script-to-prompt-presets).

<a id="safety-and-performance"></a>

## Segurança e desempenho

Todo padrão é verificado antes de poder ser salvo ou executado. Um padrão com chance de rodar devagar e travar o aplicativo é bloqueado com esta mensagem, e o salvamento fica impedido até você corrigi-lo:

```text
Regex pattern is unsafe: avoid nested quantifiers, ambiguous quantified alternatives, and oversized patterns.
```

Se você vir essa mensagem, deixe o padrão mais curto e mais simples. Evite estes formatos:

- Padrões com mais de 1.000 caracteres.
- Um grupo de repetição dentro de outro grupo de repetição, como `(a+)+`.
- Dois curingas amplos seguidos, como `.*.*` ou `\s*\w*`. Um curinga amplo é um token como `.*`, `\s*` ou `\w+`, capaz de corresponder a uma quantidade ilimitada de texto.
- Três ou mais curingas amplos em qualquer lugar do mesmo padrão, mesmo com outro texto entre eles.

Uma repetição simples como `a+` ou `(a+)`, ou um único curinga amplo, como um `.*` sozinho, não tem problema.

Mesmo um padrão seguro tem um tempo limite por substituição em uma mensagem longa. Se um script demorar demais em uma mensagem, o aplicativo pula esse script só naquela mensagem. O script continua ativado e tenta de novo na mensagem seguinte. Teste primeiro um padrão novo no **Live Test**, com um texto de exemplo curto.

<a id="older-scripts-and-messages"></a>

## Scripts e mensagens antigos

- **Remover de** nas importações antigas: scripts importados antes de **Remover de** existir usam **Resultado inteiro**. Se um deles remove texto demais, importe-o de novo ou mude para **Texto encontrado**.
- Mensagens antigas que você enviou: algumas das suas mensagens antigas já têm os scripts de **Only Display** e **Both** gravados no texto salvo. Essas mensagens aparecem como foram salvas, para que um script não seja aplicado duas vezes.

## Guias relacionados

- [Macros](../prompts/macros.md)
- [Criando e editando personagens](../characters/creating-and-editing-characters.md)
- [Importar do SillyTavern](../data/importing-from-sillytavern.md)
