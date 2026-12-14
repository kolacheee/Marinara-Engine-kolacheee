# AIO: visualizador de prompt completo

O AIO coloca preset, lorebooks, personagens e persona lado a lado e mostra o prompt que formam na ordem de envio. Clique em uma parte para editá-la ali mesmo. As edições salvam no preset, lorebook, card ou persona real e aparecem imediatamente nos outros editores.

Ele começou como a extensão AIO Prompt Viewer and Editor de kolache e agora faz parte do novo layout. Antes, ele se chamava Prompt viewer.

<a id="opening-it"></a>
## Como abrir

- **Computador:** botão do AIO (🥞) na barra superior, logo após Search.
- **Celular ou tablet:** toque no contador de abas para abrir All Tabs e depois no botão do AIO (🥞) ao lado de **+**.
- **Em qualquer lugar:** abra Search e digite `aio` (`prompt viewer` e `inspect` também o encontram).

Abre em uma aba própria. Se você abrir o AIO com um chat aberto, ele começa com os dados desse chat: o preset, os lorebooks que ele lê (os adicionados nas configurações, os dos personagens e da persona e os globais), os personagens e a persona, com as entradas constantes de lorebook marcadas. A barra de título mostra o nome do chat. As suas escolhas permanecem até você abrir o AIO a partir de outro chat. Para ver outro chat sem abri-lo, escolha-o em **Sources › Chat**: as fontes dele são preenchidas e **Inspecionar** mostra o que ele envia. **No chat** oferece uma pré-visualização livre (vários personagens formam um grupo nela), e **Abrir chat** volta a acompanhar o chat aberto no aplicativo. Trocar de aba mantém escolhas e edições não salvas; ao fechar com uma edição pendente, pede confirmação.

<a id="the-three-columns"></a>
## As três colunas

| Coluna | Finalidade |
| --- | --- |
| **Sources** | Escolha o chat a acompanhar e depois preset, um ou mais lorebooks, personagem (vários para um grupo) e persona. Marque entradas ou pastas para incluí-las no prompt. **+** cria um item; o lápis abre as configurações. |
| **Prompt** | Sua seleção na ordem de montagem: seções do preset, entradas nas posições e profundidades, personagem e persona nos marcadores. **Validate** procura tags XML não fechadas e `{{macros}}` quebradas. Arraste seções para reordenar o preset. |
| **Editor** | Os campos da parte escolhida. **Salvar** salva; **Reverter** descarta a edição. |

No celular ou tablet na vertical, use **Sources / Prompt / Editor** para trocar de coluna. Clicar num bloco abre Editor.

<a id="inspect-summaries-and-settings"></a>
## Inspect, Summaries e Settings

Os botões superiores abrem essas telas na página; **Voltar** retorna às colunas.

- **Inspecionar** mostra o prompt como seria enviado. Com chat aberto, **Include history** pede o prompt exato (macros resolvidas e histórico ajustado); **Omit history** mostra a estrutura com um espaço reservado para o chat. Copie como texto ou lista JSON de mensagens. Cada mensagem indica seu papel, e uma linha acima delas divide a estimativa de tokens por papel. É a mesma estimativa usada pela coluna Prompt e por **Espiar o prompt**; os "tokens enviados" de uma resposta são a contagem do próprio provedor, então podem ser diferentes. Com **Include history**, uma linha **Settings sent** lista as configurações de geração que a requisição levaria (temperatura, top P, máximo de tokens de saída, raciocínio e assim por diante); uma configuração cujo botão Enviar esteja desativado em **Parâmetros avançados** fica de fora, assim como na requisição real. Para ver a divisão por parte (personagem, entradas de lorebook, histórico), abra o menu ⋯ de uma resposta > **Espiar o prompt**.
- **Summaries** exporta todos os resumos de chats da biblioteca em Markdown ou JSON, inclusive entradas desativadas. Nenhum chat precisa estar aberto.
- **Configurações** define o tratamento do histórico em Inspect, quantos turnos um chat sem conexão mostra, os selos da coluna Prompt e as cores de Inspect.

<a id="what-it-does-not-show"></a>
## O que não aparece

- A coluna Prompt exclui agentes; Inspect inclui porque consulta a Engine.
- Histórico, resumos, exemplos de diálogo e dados de agentes são espaços reservados em Prompt: o conteúdo só existe ao executar um chat.
- O comportamento do grupo por turno (quem responde, “Respond only as…”) é descrito, não montado, até abrir um chat.
