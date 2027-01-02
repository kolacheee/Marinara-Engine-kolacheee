# Parâmetros de geração

Os parâmetros de geração são as configurações que controlam como o modelo escreve cada resposta, como **Temperatura** e **Máximo de tokens de saída** (máximo de tokens na resposta). Os presets e as conexões fornecem os valores padrão, e a seção **Parâmetros avançados** de **Configurações do chat** os substitui em um chat. Os valores padrão funcionam bem para chat comum e para roleplay, então só mude essas configurações para resolver um problema específico.

## Onde encontrar

| O quê | Onde |
| --- | --- |
| Valores iniciais de um preset | **Presets**, abra um preset, aba **Parameters** (parâmetros) |
| Valores salvos em um modelo | **Biblioteca → Conexões**, abra o modelo, **Parâmetros padrão de chat** em **Parâmetros**, depois ative **Usar padrões personalizados nesta conexão** |
| Substituições para um chat | **Configurações do chat**, seção **Parâmetros avançados** |

Os presets não definem limites de tokens de contexto nem de saída. Defina a janela de contexto em **Connections** e os limites de saída em **Connections** ou em **Parâmetros avançados**. Arquivos de preset antigos continuam carregando, mas os limites de tokens salvos neles são ignorados. O **Marinara's Universal Preset** integrado não fornece nenhum parâmetro de geração.

Para substituir os parâmetros em um chat:

1. Abra o chat.
2. Abra **Configurações do chat**.
3. Encontre **Parâmetros avançados** e clique para expandir. No celular ou tablet, toque em **Todas as configurações** e depois em **Parâmetros avançados**, que abre como uma página própria.
4. Encontre o parâmetro, por exemplo **Temperature**, e digite um novo valor.
5. Confira o pequeno botão liga/desliga ao lado do nome. Se estiver desativado, ative-o. Um parâmetro com o botão desativado não é enviado, então a sua mudança não tem efeito (veja [O botão de envio](#the-send-switch)).

O **?** ao lado do título da seção explica: as mudanças valem só para este chat, a linha **Em uso** abaixo de cada parâmetro mostra o valor que prevalece (veja [Como os padrões se combinam e são substituídos](#how-defaults-layer-and-override)), e parâmetros numéricos extras como Top A são adicionados em **Configurações**, depois **Avançado**, depois **Parâmetros de requisição personalizados** (veja [Parâmetros de requisição personalizados](#custom-request-parameters)). Configurações que o modelo do chat não usa ficam ocultas (veja [Alguns modelos ignoram alguns parâmetros](#some-models-ignore-some-parameters)). **Parâmetros avançados** está disponível em chats de Conversation, Roleplay e Game.

## Cada parâmetro em linguagem simples

Cada parâmetro numérico tem uma caixa de valor e, exceto **Min P**, um botão de envio (veja abaixo).

| Parâmetro | O que faz | Faixa |
| --- | --- | --- |
| **Temperature** | Aleatoriedade. Mais baixo é mais focado e previsível. Mais alto é mais criativo. Perto de 1 é um meio-termo comum. | 0 a 2 |
| **Máximo de tokens de saída** | O maior tamanho de resposta a pedir ao modelo em um turno. Tokens são pequenos pedaços de texto. Aumente se as respostas forem cortadas. O próprio **Máximo de tokens de saída (teto)** do modelo, na seção Modelo da página dele, limita esse valor. | Sem limite superior fixo |
| **Top P** | O modelo escolhe só entre as palavras mais prováveis cuja chance somada alcança esse valor. 1 considera tudo. | 0 a 1 |
| **Top K** | Limita o modelo às poucas palavras mais prováveis em cada etapa. 0 desliga esse limite. Muitos serviços ignoram essa configuração. | 0 a 500 |
| **Min P** | Deixa de fora palavras com probabilidade menor que esta fração da probabilidade da palavra mais provável. 0 desativa. Enviado só ao modelo embutido e a endpoints personalizados, como llama.cpp ou KoboldCpp. | 0 a 1 |
| **Penalidade de frequência** | Penaliza mais as palavras quanto mais vezes elas já apareceram. Valores positivos reduzem palavras repetidas. | -2 a 2 |
| **Penalidade de presença** | Penaliza as palavras que já apareceram, não importa quantas vezes. Valores positivos empurram para assuntos novos. | -2 a 2 |

**Penalidade de frequência** e **Penalidade de presença** são as penalidades de repetição.

**Esforço de raciocínio** informa a um modelo com raciocínio, que primeiro resolve o problema em etapas ocultas, quanto ele deve raciocinar antes de responder. As opções são **Desativado**, **Baixo**, **Médio**, **Alto**, **Extra alto** e **Máximo**. O Gemini Helium também tem **Mínimo**. Se o modelo não aceitar o seu nível, Marinara envia o nível aceito mais próximo. Depois que você escolhe um modelo, os botões recebem o nome do nível que aquele modelo recebe, então **Máximo** pode aparecer como **Máx.**, **Extra alto** ou **Alto**. OpenRouter, NanoGPT e Mistral informam os níveis de cada modelo na lista de modelos, e os botões seguem essa lista.

- Com o botão de envio ligado, **Off** pede ao serviço que desligue o raciocínio, quando se sabe que o modelo aceita isso. Alguns modelos não conseguem desligar o raciocínio e ainda podem devolver raciocínio. Escolha um modelo sem raciocínio quando o raciocínio não puder aparecer.
- Com o botão de envio desligado, nenhuma preferência de raciocínio é enviada, e o serviço usa o próprio padrão.

Alguns modelos sempre raciocinam, como Mistral 5, Kimi K3 e MiniMax M4. Eles não têm o botão **Desativado**, e Marinara envia **Baixo** para um **Desativado** que você salvou antes. A **Temperatura** e o **Top P** deles são fixos, então o painel não mostra nenhum dos dois. O MiniMax M4 raciocina em **Máx.** quando não recebe um nível.

**Verbosity** (verbosidade) define o tamanho e o nível de detalhe das respostas: **None**, **Low**, **Medium** ou **High**. Só alguns modelos usam essa configuração.

## Dicas de ajuste

Mude uma configuração de cada vez, para saber o que ajudou. São regras práticas, e os modelos variam.

| Problema | Tente |
| --- | --- |
| Respostas duras ou repetitivas | Aumente um pouco **Temperature**, para um valor entre 1,1 e 1,3. |
| Respostas caóticas ou fora do assunto | Reduza **Temperature**, para um valor entre 0,7 e 0,9. |
| Respostas cortadas | Aumente **Máximo de tokens de saída**. |
| Um personagem repete sempre as mesmas construções | Aumente um pouco **Penalidade de frequência** ou **Penalidade de presença**, para um valor entre 0,3 e 0,6. |

Para ver quais parâmetros foram enviados para uma mensagem, use **Peek prompt**. Para uma resposta de um serviço de chat completions (servidores compatíveis com OpenAI, OpenAI, OpenRouter e similares), o cabeçalho lista cada configuração enviada com a respectiva chave de requisição, e **Copiar o JSON da requisição** copia o corpo inteiro da requisição como foi enviado. Para outros serviços, mostra modelo, temperatura, máximo de tokens, esforço de raciocínio e mais.

<a id="the-send-switch"></a>

## O botão de envio

Todo parâmetro numérico, exceto **Min P**, além de **Reasoning effort** e **Verbosity**, tem um pequeno botão liga/desliga ao lado do nome. Ele não tem rótulo de texto. Passe o mouse sobre ele para ver "This parameter is sent to the model" ou "This parameter is not sent to the model."

- Ligado: Marinara inclui o parâmetro na requisição.
- Desligado: Marinara deixa o parâmetro de fora, e o serviço usa o próprio padrão. Isso é diferente de um valor como 0 ou 1, que ainda diz ao serviço o que usar. **Min P** não tem botão: 0 não envia nada, e qualquer valor maior é enviado aos serviços que o aceitam (veja a tabela acima).

Use o botão quando um serviço disser que duas configurações não podem ser usadas juntas (desligue uma delas), ou quando um erro disser que um parâmetro não é aceito (desligue-o) ou é obrigatório (ligue-o).

Até que um botão liga/desliga seja alterado, o chat segue os botões da conexão e do preset. Um número que você define nos **Parâmetros avançados** do próprio chat (Temperatura, Máximo de tokens de saída, Top P, Top K, Min P, Penalidade de frequência, Penalidade de presença) é enviado mesmo quando o botão correspondente do modelo está desativado, e continua sendo enviado quando você troca o modelo do chat. Para parar de enviá-lo, desative o botão no chat. Uma conta sem padrões salvos envia todas as configurações que o modelo aceita: **Temperatura**, **Top P**, **Máximo de tokens de saída** e **Esforço de raciocínio**, além de **Top K**, **Min P**, **Frequência** e **Presença** quando não são 0. Ativar **Usar padrões personalizados nesta conexão** em um modelo sem padrões salvos inicia cada configuração como ela é enviada agora: com o botão de envio ativado e o valor em uso, ou desativado. Assim, ativar essa opção não muda nada do que é enviado até você alterar uma configuração.

A linha **Em uso** ("Em uso: 0.95 · do preset") acompanha o que realmente é enviado e informa de onde vem o valor: do preset, da conexão, deste chat ou do padrão embutido. Ela aparece em todos os dispositivos, inclusive nas páginas de Configurações do chat em celulares e tablets. Por exemplo, um endpoint personalizado no seu próprio servidor só recebe um nível de Esforço de raciocínio para algumas famílias de modelos, então, para os demais, a linha mostra **não enviado** (**Desativado** ainda é enviado; veja [Conectar um modelo local ou em servidor próprio](../connections/local-self-hosted.md#thinking-models)).

## Valores padrão

Estes são os valores que o editor mostra, nem sempre o que é enviado. Sem um preset, a geração começa com 4096 tokens de saída antes das substituições do modelo e do chat. A linha **Em uso** mostra o valor resolvido. "Enviado" abaixo se refere a uma conta sem padrões salvos (veja [O botão de envio](#the-send-switch)).

| Parâmetro | Valor inicial | Enviado |
| --- | --- | --- |
| Temperatura | 1 | Sim |
| Max Output Tokens | 4096, também na página de configuração de Roleplay e nos **Parâmetros padrão de chat** de um modelo | Sim: 4096, a menos que um modelo ou chat salve outro valor |
| Top P | 1 | Sim |
| Top K | 0 (desativado) | Só quando não é 0 |
| Min P | 0 (desativado) | Só quando não é 0, e só para o modelo embutido e endpoints personalizados |
| Min P | 0 (desligado) | Não; um valor acima de 0 é enviado onde há suporte a Min P |
| Frequência | 0 | Só quando não é 0 |
| Presença | 0 | Só quando não é 0 |
| Esforço de raciocínio | Máximo, mostrado como o nível mais alto que o modelo aceita (geralmente **Alto**) | Quando o modelo aceita |
| Verbosidade | Alta | Quando o modelo aceita. Um endpoint personalizado ou em servidor próprio só recebe esse parâmetro para um ID de modelo GPT-5 ou GPT-6 |

Um valor continua aparecendo na caixa quando o botão de envio dele está desligado. Ele só é enviado depois que você liga o botão.

## Prefills e marcações de raciocínio

**Assistant prefill** (preenchimento inicial do assistente) é um texto opcional acrescentado no começo da resposta da IA. Deixe vazio, a menos que o modelo aceite esse recurso.

- Ele é a última coisa enviada, depois da sua mensagem e de todas as instruções que vêm depois dela.
- Se o chat terminar em uma resposta da IA e **Pós-processamento de mensagens** estiver em **Merge same-role messages**, o prefill é acrescentado ao fim dessa resposta.
- Alguns modelos recusam um prompt que termina nas palavras da própria IA, incluindo **Claude (Subscription)** com qualquer modelo. Para eles, Marinara acrescenta o prefill ao começo da última resposta da IA, então a nova resposta não começa com ele.
- Em um chat que ainda não tem resposta da IA, o prefill é enviado como a sua mensagem, no fim.

**Preenchimento inicial do raciocínio do assistente** é um texto oculto opcional acrescentado no começo do raciocínio da IA, antes da resposta visível. Use só com modelos que aceitam um prefill de raciocínio separado, como o Kimi K3. Ele pode ser usado junto com **Preenchimento inicial do assistente**.

**Tags de raciocínio** informam a Marinara como um modelo marca o raciocínio oculto em texto comum, para que ele possa esconder esse raciocínio atrás de **View model thoughts** (ver o raciocínio do modelo). Escreva um invólucro por linha, com um espaço no meio para o texto oculto. Invólucros comuns, como think, thinking, thought, barra vertical, channel e pares de colchetes, já são reconhecidos. Você só precisa disso para um invólucro fora do comum.

## Custom Parameters

**Custom parameters** (parâmetros personalizados) permite acrescentar configurações brutas para as quais Marinara não tem campo. Digite um objeto JSON, e Marinara o mescla na requisição.

- Quando salvos como padrões da conexão, eles são enviados em toda geração de texto que usa a conexão: Conversation, Roleplay, Game, Noodle, resumos, agentes e pacotes de agentes instalados. Isso inclui endpoints personalizados na sua própria máquina.
- Os Custom Parameters por chat são acrescentados àquele chat e substituem as chaves iguais da conexão.
- Uma chave errada pode fazer o serviço rejeitar a requisição. Use `true`, `false` e `null` em minúsculas. Deixe vazio, a não ser que o guia de um serviço peça para acrescentar uma chave.

<a id="custom-request-parameters"></a>

## Parâmetros de requisição personalizados

**Configurações → Avançado → Parâmetros de requisição personalizados** adiciona configurações numéricas para as quais Marinara não tem um campo, como Top A ou uma seed. Cada uma tem **Nome**, **Chave da requisição** (a chave exata que o serviço espera, como `top_a`), **Valor mínimo** e **Valor máximo**, além de uma dica opcional. Depois de adicionada, ela aparece nos **Parâmetros avançados** de todos os chats e nos **Parâmetros padrão de chat** de cada modelo, com um botão de envio que começa desativado. Chaves que o próprio Marinara já envia, como `temperature` ou `stop`, não podem ser adicionadas.

Um endpoint personalizado e um servidor no seu computador ou na sua rede também mostram **Samplers para seu próprio servidor**: penalidade e intervalo de repetição, DRY, XTC, Typical P, Mirostat e fator de suavização, cada um desativado até você ativá-lo. Veja [Quais samplers chegam a cada servidor](../connections/local-self-hosted.md#which-samplers-reach-which-server) para conferir as chaves de requisição.

## Sequências de parada

**Sequências de parada** em **Parâmetros avançados** encerra a resposta assim que o modelo escreve uma delas. Escreva uma por linha e `\n` para uma quebra de linha: `\nUser:` interrompe antes de uma nova linha que começa com "User:". As sequências de parada de um preset valem até um chat ou uma conexão definir as próprias. Os agentes não as usam.

## Service Tier

**Nível de serviço** só aparece quando a conexão do chat usa OpenRouter ou NanoGPT. Ele escolhe como o serviço encaminha a sua requisição. **Default** (padrão) não envia nível nenhum. **Flex** pode sair mais barato e mais lento. **Priority** pode ser mais rápido e custar mais.

## Salvar como padrão da conexão

No fim de **Parâmetros avançados**, **Salvar como padrão da conexão** salva os seus valores atuais na conexão. Os chats novos que usam aquela conexão passam a partir deles. O botão só aparece quando o chat tem um modelo próprio em uma conexão normal e salva. Ele fica escondido quando o chat usa **Igual ao Main** (defina o padrão no modelo Principal em **Conexões**), para o conjunto aleatório e para o modelo embutido.

**Redefinir para os padrões** desfaz toda mudança feita neste chat e devolve o chat às configurações herdadas. Os botões de envio herdados seguem a conexão selecionada. Um botão de envio que você mesmo mudou continua como substituição do chat até você redefini-lo.

<a id="how-defaults-layer-and-override"></a>

## Como os padrões se sobrepõem e se substituem

Marinara resolve cada parâmetro por esta lista. Os itens posteriores substituem os anteriores.

1. Os **Parameters** do preset, ou os padrões integrados quando nenhum preset é usado. A saída começa em 4096 tokens, porque os presets não podem definir limites de saída. Em Roleplay, o preset definido como substituição na conexão tem prioridade sobre o preset selecionado no chat.
2. Os **Parâmetros padrão de chat** do modelo.
3. Os **Parâmetros avançados** deste chat.
4. Limites de saída. O Game aplica o limite de saída conhecido do modelo, e **Máximo de tokens de saída (teto)** da conexão limita as requisições em todos os modos. O contexto disponível pode reduzir ainda mais o orçamento.

A linha **Em uso** ao lado de um parâmetro mostra o valor usado e de qual camada ele veio, por exemplo **Em uso: 16384 · este chat**, ou **Em uso: 4096 · limite de tokens de saída** quando um limite do modelo se aplica. Um botão de envio desligado mostra **não enviado**. Quando a conexão define um limite de tokens de saída menor que o campo, a linha mostra **Limitado pela conexão (400)**, com o valor da conexão. Top K, Min P e as duas penalidades em 0 ficam fora da requisição, então a linha mostra **Enviado: desativado (0)**. Os serviços ainda podem exigir parâmetros ou ajustar valores não aceitos. Custom Parameters e o ajuste ao contexto podem mudar a requisição final. Redefinir os parâmetros do chat remove só a substituição deste chat (item 3). O valor passa então a vir dos **Parâmetros padrão de chat** do modelo, se estiverem definidos, ou do preset. Os limites de saída (item 4) continuam valendo depois disso.

Nenhum modo acrescenta valores próprios por cima. Uma [cena](../roleplay/scenes.md) segue essas camadas como qualquer chat de Roleplay. Game usa os parâmetros salvos da conexão e do chat sem impor amostragem, raciocínio nem tamanho mínimo de saída.

<a id="some-models-ignore-some-parameters"></a>

## Alguns modelos ignoram alguns parâmetros

Nem todo modelo aceita todo parâmetro. Quando Marinara sabe que um modelo ignora ou rejeita uma configuração, ele a deixa fora da requisição e oculta seu controle. Assim, **Parâmetros avançados** e a seção **Parâmetros padrão de chat** de um modelo só mostram o que o modelo realmente recebe. Isso é comum em modelos de raciocínio, que recusam configurações de amostragem como a temperatura. Por exemplo, os modelos Gemini 3 e Gemini 4 não aceitam **Temperatura**, **Top P**, **Top K**, **Frequência** nem **Presença**. Um modelo que Marinara não conhece, em um provedor com lista de modelos integrada, só recebe **Máximo de tokens de saída** e Custom Parameters.

Alguns serviços também bloqueiam uma configuração mesmo que o próprio modelo a aceite. O OpenRouter informa o que cada modelo aceita, e Marinara oculta o restante. Outros serviços só avisam ao recusar uma requisição. Quando a recusa menciona uma dessas configurações, Marinara envia a mensagem de novo sem ela para que a resposta chegue mesmo assim, e passa a omitir essa configuração para aquele serviço e modelo. Seu controle fica oculto como os demais. Marinara se lembra disso por 30 dias. Uma configuração que você adiciona em Custom Parameters é sempre enviada exatamente como foi escrita.

Clique em **Mostrar parâmetros não compatíveis** para ver os controles ocultos mesmo assim. Cada um indica **Não enviado a este modelo**, e mudar seu valor não tem efeito enquanto esse modelo responder.

A lista depende do modelo que vai responder no chat:

- Um chat com modelo próprio usa esse modelo, inclusive um escolhido na lista de modelos da conexão só para esse chat.
- Um chat sem modelo próprio responde com o seu modelo Main, então mostra as configurações do Main, e Parâmetros avançados avisa isso ("Este chat não tem um modelo próprio, então usa o seu modelo Main…").
- Um chat configurado como **Shuffle** mostra todas as configurações, porque cada resposta pode vir de um modelo diferente. Cada modelo ignora as configurações que não usa.

Com um modelo de roteamento automático, que muda qual modelo responde a cada vez, os parâmetros podem se comportar de forma diferente de um turno para outro. Fixe um modelo para manter o comportamento estável.

<a id="parameters-for-agents"></a>

## Parâmetros para agentes

As chamadas dos agentes usam os **Parâmetros padrão de chat** salvos no modelo em que eles rodam: o modelo do próprio agente, depois o modelo com a tarefa **Agentes**, depois o modelo do chat. Os botões de envio e os limites dos modelos valem como em uma resposta do chat. As regras abaixo explicam quando os agentes usam os **Parâmetros avançados** de um chat.

Em Roleplay, o **Reasoning effort** de um chat e o botão de envio dele também valem para o **Modelo de prompt** do Illustrator. Ilustrações automáticas, comandos do narrador e ilustrações manuais usam essa configuração do chat quando você a define. O modelo de reserva usa o próprio esforço salvo quando tem um.

- **Enviados aos agentes:** Temperature, Top P, Top K, Frequency, Presence, Reasoning Effort, Verbosity, Service Tier, Custom Parameters, cabeçalhos personalizados e os parâmetros extras que você acrescenta em **Configurações**, depois **Avançado**, depois **Parâmetros de requisição personalizados** (como Top A ou uma seed). Um parâmetro com o botão de envio desligado não é enviado.
- **Não enviados aos agentes:** Max Output Tokens, sequências de parada, prefills, Thinking Tags e outras configurações de formato do prompt. Cada agente mantém o próprio **Máximo de tokens de saída**.
- **Temperature:** um agente usa a temperatura da conexão, ou 0,7 quando nenhuma está salva. Beholder sempre usa 0, e o escritor de prompts do Illustrator usa o próprio valor. Durante uma resposta do chat, os agentes na conexão do chat recebem a temperatura e os botões de envio que o chat resolveu. As novas tentativas usam os valores salvos da conexão.
- **Esforço de raciocínio:** um nível que você escolhe, ou **Desativado**, vale para todos os agentes nessa conexão cujo modelo o aceita, depois que o botão de envio correspondente é ativado. **Usar padrões personalizados nesta conexão** inicia esse botão como ele é enviado agora. Um nível alto deixa os agentes mais lentos e caros, então escolha um nível menor ou deixe o botão desativado para que pensem menos. Sem um nível salvo, agentes que respondem em JSON pedem o raciocínio desativado, e os demais mantêm o padrão do modelo. Gemini 4 Argon e Carbon não podem desativar o raciocínio, então, no Google AI Studio e no Vertex, os agentes deles enviam **Médio**, e os de Gemini 4 Hydrogen, Gemini 4 Neon e Gemini Helium enviam **Alto**.
- **Espaço extra para raciocínio:** quando a conexão salva um Reasoning Effort, ou o modelo é Gemini 4 Argon, Carbon, Hydrogen ou Neon, ou Gemini Helium, Marinara acrescenta espaço para raciocínio além do **Máximo de tokens de saída** do agente, dentro do limite de saída da conexão, do limite do modelo e do contexto livre. Um endpoint personalizado recebe esse espaço mesmo quando não envia o nível.

Os pacotes de agentes instalados seguem os mesmos valores da conexão. Um valor que a conexão salva e envia substitui o que o pacote pede, e o que fica sem definição mantém a configuração do próprio pacote. **Esforço de raciocínio** ou **Máximo de tokens de saída** desligados na conexão não são enviados, mesmo que o pacote peça. Temperature e Verbosity começam desligados, então o valor do próprio pacote se mantém.

O planejamento de uma cena e o resumo que **Encerrar a cena** escreve seguem os valores salvos do modelo da mesma forma. O planejamento mantém seu próprio limite de 16384 tokens de saída, a menos que o modelo salve um maior, para que um **Máximo de tokens de saída** salvo baixo não corte o plano.

## Limites do histórico do chat

Estas configurações de **Advanced parameters** decidem quanto do histórico do chat cada prompt leva. Elas não são enviadas ao modelo como parâmetros.

### Limite de mensagens de contexto

**Limitar as mensagens de contexto** (também chamado de **Limite de mensagens de contexto**) envia só as últimas N mensagens em vez do chat inteiro. Vem desligado por padrão. Ao ligar, a contagem começa em 50, e você pode definir de 1 a 9999. Um número menor reduz o custo e acelera as coisas, e a IA lembra menos. Ativar também liga **Descartar mensagens antigas em blocos** em 10, salvo se já definiu um passo: remover uma mensagem por resposta impede reutilizar o histórico no cache.

Em um chat de Roleplay com **Advanced Memory Recall** (recuperação avançada de memória) ativado, esse limite não é usado. Advanced Memory Recall define quanto histórico é enviado com **Contexto máximo permitido antes da compressão (tokens)** (contexto máximo permitido antes da compressão, em tokens). Para enviar menos, diminua essa configuração em **Configurações do chat → Recuperação de memórias**. Veja [Advanced Memory Recall](../agents/advanced-memory.md).

<a id="drop-old-messages-in-steps"></a>

### Remover mensagens antigas em blocos

**Descartar mensagens antigas em blocos** fica desativado por padrão. Quando está ligado, Marinara remove mensagens antigas do prompt em grupos desse tamanho, em vez de uma por resposta. Começa em 10, de 2 a 100.

Sem essa opção, um chat longo remove a mensagem mais antiga a cada resposta depois de atingir um limite. O início do histórico muda a cada turno, então o cache de prompt não consegue reutilizá-lo. Com um bloco de 10, o histórico mantém o mesmo início por cerca de dez mensagens novas e depois remove dez de uma vez. A maioria das respostas reutiliza o histórico em cache, e cerca de uma em cada dez respostas grava um novo cache. Para o restante do prompt, veja [Ordenar seções para o cache de prompt](presets.md#order-sections-for-prompt-caching).

Vale em todo corte de mensagens antigas:

- **Limitar as mensagens de contexto**.
- Tamanho de contexto da conexão quando o prompt não cabe.
- **Máximo de mensagens** de Chat History no preset.
- Mensagens resumidas, quando **Ocultar as mensagens resumidas** está ativado. Aqui, o bloco é o próprio resumo: as mensagens resumidas são removidas do Chat History apenas no turno em que um novo resumo é salvo, quando Past Events já muda de qualquer forma. Entre os resumos, o histórico mantém o mesmo ponto de início.

Custo: logo após o passo, a IA vê até essa quantidade a menos de mensagens antigas do que caberia. Um passo maior que metade de **Limitar as mensagens de contexto** conta como metade do limite, para nunca deixar só algumas mensagens. Advanced Memory Recall dimensiona por cenas e oculta a opção.

Com resumos automáticos ocultando mensagens resumidas, mantenha **Limitar as mensagens de contexto** igual ou acima desta soma: a **Cauda de mensagens recentes**, a contagem de **A cada** do resumo, duas mensagens para cada resposta em **Ler mensagens anteriores**, uma para a mensagem sendo respondida e o passo. Com uma cauda de 10, A cada 5, Ler mensagens anteriores 1 e um passo de 10, são 28. Um limite menor remove mensagens entre resumos, e cada remoção regrava o cache. Parâmetros avançados mostra o número quando o limite fica abaixo dele.

Com **Recuperação de memórias** ativada, as mensagens são armazenadas para recuperação quando saem do limite. Com passos ativados, isso começa um passo antes, para que uma mensagem removida antecipadamente por um passo ainda possa ser recuperada.

### Excluir o raciocínio anterior

**Excluir o raciocínio anterior** vem ligado por padrão. Ele mantém o raciocínio salvo de turnos anteriores fora dos novos prompts. Deixe ligado, a não ser que você tenha um motivo claro para devolver o raciocínio antigo ao modelo.

Desligar essa opção mostra **Past reasoning blocks** (blocos de raciocínio anteriores). O padrão é 1, que mantém o bloco de raciocínio disponível mais recente. Um valor de 0 inclui todos os blocos disponíveis. Isso não exclui os pensamentos armazenados, e só o raciocínio que a conexão atual aceita pode ser reenviado.

## Image captioning

**Image captioning** (descrição automática de imagens) faz Marinara descrever em palavras cada imagem anexada, usando outro modelo, em vez de enviar a imagem. Use com modelos que não enxergam imagens. Vem desligado por padrão.

1. Em **Parâmetros avançados**, ligue **Image captioning**.
2. Escolha um modelo no menu suspenso **Captioning model** (modelo de descrição).
3. Se quiser, edite o **Prompt de descrição**, as instruções enviadas com cada imagem. O botão de redefinir, ou esvaziar a caixa, restaura o prompt de Leitura de imagens usado em todo o motor. O prompt fica salvo só neste chat, e **Salvar como padrão da conexão** não o copia.

A caixa também aparece quando o botão liga/desliga está desativado, mas há um modelo de **Leitura de imagens** definido em **Biblioteca › Conexões**: esse modelo descreve as imagens deste chat sempre que o modelo do próprio chat não consegue vê-las.

### O que é perguntado ao modelo de leitura

Em **Biblioteca › Conexões**, abra **Leitura de imagens** em **Padrões** e escolha **Configurações de leitura de imagens** abaixo da lista de modelos. Estas opções valem para todos os chats:

- **Instruções**: o prompt de sistema enviado com cada imagem. O **Prompt de descrição** do próprio chat o substitui.
- **Requisição**: a mensagem enviada com cada imagem. `{{filename}}` vira o nome do arquivo da imagem.
- **Tamanho da resposta (tokens)**: 700 por padrão. Um modelo de raciocínio gasta parte disso pensando, então dê mais espaço a ele (ou desative o raciocínio) se as descrições voltarem vazias ou cortadas. Um limite de **Máximo de tokens de saída** no modelo continua valendo.
- **Temperatura**: 0,2 por padrão.

**Instruções** e **Requisição** têm um botão de redefinir que restaura o texto integrado. Esvazie **Tamanho da resposta** ou **Temperatura** para voltar a usar o valor integrado. Se um modelo local descreve bem uma imagem quando você pergunta diretamente, mas não pelo Marinara, copie o prompt de sistema e a pergunta que você usa diretamente para **Instruções** e **Requisição**. O raciocínio do modelo dentro do texto (`<think>…</think>`) é removido da descrição.

Se não funcionou: quando a descrição falha, porque a conexão usada nas descrições está com defeito, foi excluída ou não devolve nada, a resposta é interrompida com o erro **Image captioning failed** (falha na descrição da imagem). Marinara não envia a imagem no lugar. Corrija ou troque o modelo de descrição, ou desligue **Image captioning**.

## Guias relacionados

- [Editor de presets e gerenciador de prompts](presets.md)
- [Peek Prompt: veja o que a IA recebeu](../chats/peek-prompt.md)
- [Conectando a um provedor de IA](../connections/connecting-to-a-provider.md)
