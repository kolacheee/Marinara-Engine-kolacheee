# Perguntas frequentes

Respostas curtas para as dúvidas mais comuns sobre Marinara Engine. Cada uma traz o link do guia com o passo a passo completo.

## Como acesso Marinara Engine pelo celular ou por outro dispositivo?

Marinara roda como um servidor em um computador, e você o abre em um navegador no outro dispositivo. Outros dispositivos ficam bloqueados até que o servidor possa ser acessado e um login (um nome de usuário e uma senha) seja definido. Até lá, um dispositivo remoto vê uma página **Access blocked** (acesso bloqueado) com um formulário para o código de configuração de uso único do log do servidor. Um dispositivo que se conecta diretamente pelo Tailscale usando o endereço IP não precisa de login: veja [Conectar de qualquer lugar com o Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale).

Depois disso, abra **Settings → Advanced → Access** (Configurações → Avançado → Acesso) no computador do servidor. Em **Open on a phone or tablet** (abrir no celular ou no tablet), escaneie o QR code com o outro dispositivo ou digite o endereço mostrado. O aplicativo para computador e o Docker precisam de um passo extra antes. Para todos os passos, veja [Acesso pelo celular ou tablet](REMOTE_ACCESS.md#access-from-a-phone-or-tablet). Para dispositivos em redes diferentes, use o [Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale). Se você não conseguir se conectar, veja [O aplicativo não carrega no celular / em outro dispositivo](TROUBLESHOOTING.md#app-not-loading-on-mobile--another-device).

## Existe um aplicativo de celular para Marinara?

Sim. O [aplicativo Android](installation/android-app.md) e o [aplicativo para iPhone e iPad](installation/iphone-app.md) rodam Marinara no celular ou tablet por conta própria e também podem abrir um Marinara em outro dispositivo. O aplicativo para iPhone e iPad está em testes e chegará à App Store quando a Apple o aprovar.

Em qualquer celular ou tablet, você também pode abrir em um navegador o Marinara de outro dispositivo. A maioria dos navegadores oferece **Add to Home Screen** ou **Install App** (adicionar à tela inicial ou instalar o aplicativo), o que salva o aplicativo como um PWA (um site que abre como um aplicativo, sem a barra do navegador). No iPhone e no iPad, veja o [Guia do PWA para iOS](installation/ios-pwa.md).

## Existe um aplicativo do Marinara para computador?

Sim, para Windows, macOS e Linux. Ele roda Marinara em uma janela própria e não precisa de navegador, de Node.js nem de Git. Veja o [Guia de instalação do aplicativo para computador](installation/desktop-app.md).

## De qual arquivo para Android eu preciso?

Uma versão pode ter dois arquivos para Android, e eles são aplicativos separados.

- `marinara-engine-android-app.apk` é o aplicativo Android. Ele roda Marinara no celular por conta própria. Use este.
- `marinara-engine-android.apk` é o APK para Termux, o jeito antigo. Ele abre um Marinara que roda no Termux e pode configurar o Termux para você. Veja [Instalação no Android com o Termux](installation/android-termux.md).

No APK para Termux, o inicializador oferece **Open in browser** (abrir no navegador), **Retry connection** (tentar conectar novamente) e **Install / Start Marinara**. Para mudar a sua escolha depois, use **Configurações → Aparência → Layout → Abrir o inicializador do Android (aplicativo ou navegador)**. APKs antigos fazem login manualmente em `/android-login`.

## Posso continuar usando o instalador do Windows, os scripts de inicialização ou o Termux?

Sim, por enquanto. Uma versão futura vai removê-los. O aplicativo para computador substitui o instalador do Windows e os scripts de inicialização, e o aplicativo Android substitui o Termux. Para levar os seus chats e personagens com você, veja [Passar uma instalação existente para um aplicativo](UPGRADING.md#move-an-existing-install-into-an-app). O Docker, o Podman e rodar a partir do código-fonte com `pnpm start` continuam.

## Posso jogar com outras pessoas?

Sim. O multijogador opcional permite que várias pessoas compartilhem um mesmo chat de Conversation, Roleplay ou Game. Cada pessoa ativa a configuração e depois hospeda ou entra. Convidados não precisam de chave de IA. Uma senha não torna seguro um anfitrião desconhecido. Leia [Multijogador](settings/multiplayer.md) para conhecer a configuração, os avisos e os limites antes de ativá-lo.

## Quais são os três modos de chat?

- **Conversation**: um chat no estilo de aplicativo de mensagens com um personagem.
- **Roleplay**: uma cena de história imersiva, com narração e avatares dos personagens.
- **Game**: uma aventura de texto conduzida por um game master de IA.

Veja [Primeiros passos com Marinara Engine](home/welcome.md#choose-a-chat-mode) para escolher um.

## Como mudo o fuso horário usado pelas agendas do Conversation Mode?

Abra um chat Conversation e escolha **Fuso horário da agenda** em Configurações do chat. **Usar o fuso horário do dispositivo**, no fim da nota, volta para o fuso horário do seu dispositivo. É uma configuração global para todos os chats Conversation, e ela sincroniza com os outros dispositivos do mesmo servidor. Veja [Conversation Mode: primeiros passos](conversation/getting-started.md).

## Cada chat Conversation tem a própria agenda?

Não. A agenda pertence ao personagem, então todo chat Conversation com esse personagem a usa. Edite-a no editor do personagem, em **Perfil de conversa → Agenda semanal**.

Para receber respostas instantâneas em um chat, desligue **Agendas** em **Configurações do chat → Mensagens autônomas** desse chat. Uma substituição manual de status, como `/status dnd` (**Ocupado**), continua valendo, e ela pertence ao personagem em todos os chats. Use `/status clear` para removê-la.

## Preciso de uma chave de API para usar Marinara?

Sim, para a maioria dos serviços de IA online. Uma **chave de API** é um código secreto de um serviço de IA que deixa Marinara usar a sua conta nesse serviço. Você precisa de pelo menos uma conexão antes de iniciar um chat. Abra **Biblioteca → Conexões**, clique em **Nova conexão**, escolha um serviço, cole a sua chave e clique em **Conectar**. Veja [Conectando a um provedor de IA](connections/connecting-to-a-provider.md).

Algumas opções não precisam de uma chave sua. **AI Horde** é gratuito e funciona sem uma conta lá. **AI Horde** funciona sem conta: Marinara preenche a chave anônima. As opções por assinatura (Claude, ChatGPT e Grok) fazem login por uma ferramenta de linha de comando. **Sidecar**, o modelo embutido, roda no computador em que Marinara está em execução, mas foi feito para tarefas auxiliares, não para os seus chats. Veja [Como configurar o Sidecar](connections/local-model.md).

## Quais provedores de IA são compatíveis?

Marinara tem suporte a OpenAI, Anthropic, Google Gemini, OpenRouter e muitos outros serviços de geração de texto, de imagens e de vídeos, além de servidores **OpenAI-compatible** (compatíveis com OpenAI), como Ollama, LM Studio e KoboldCpp. A lista completa está em [Provedores de IA compatíveis](connections/providers-reference.md). Para adicionar um, veja [Conectando a um provedor de IA](connections/connecting-to-a-provider.md).

## Preciso pagar para usar Marinara?

Marinara é grátis. O serviço de IA geralmente não é: você paga o que ele cobra, e muitos serviços pedem que você adicione créditos antes que uma chave funcione. Para começar de graça:

- **AI Horde** oferece modelos de chat gratuitos e não exige cadastro. Voluntários executam os modelos, então as respostas podem esperar em uma fila. **BeaverNet** é outra rede gratuita de voluntários. Veja [AI Horde](connections/providers-reference.md#ai-horde).
- **OpenRouter** tem modelos gratuitos. Você precisa de uma conta gratuita, e os modelos gratuitos têm limites de requisições por minuto e por dia.
- Para imagens, **Pollinations** não precisa de chave e **Stable Horde** é grátis.

**Sidecar**, o modelo embutido, não custa nada, mas serve para tarefas auxiliares, como trackers, não para os seus chats. As opções de assinatura usam um plano pago que você talvez já tenha. Veja [Conectando a um provedor de IA](connections/connecting-to-a-provider.md).

## Minhas chaves de API estão seguras?

Sim. Toda chave de API é criptografada com AES-256 antes de ser salva. As exportações de conexão e de perfil deixam os valores secretos de fora, então digite as suas chaves de novo depois de usar **Importar perfil**, inclusive em um ZIP de backup completo. Um ZIP de backup completo contém os registros criptografados e o arquivo de chave que os abre, então mantenha-o em sigilo. Veja [Fazer backup e restaurar](data/backup-and-restore.md).

## O que é um card de personagem?

Um card de personagem é o perfil salvo de um personagem de IA: nome, avatar, personalidade, história de fundo e saudação inicial. Você cria cards no **Editor de personagem** ou os importa de outros aplicativos. Veja [Criando e editando personagens](characters/creating-and-editing-characters.md).

## O que é um lorebook e como uso um deles com vários personagens?

Um lorebook é um conjunto de fatos do mundo. Cada entrada é adicionada ao prompt só quando as palavras de acionamento dela aparecem no chat. Você pode:

1. Preencher **Personagens vinculados** ou **Personas vinculadas** no editor de lorebooks. Assim, o lorebook funciona em qualquer chat com eles.
2. Abrir **Configurações do chat → Lorebooks → Adicionar um lorebook** para anexá-lo a um chat.
3. Limitar entradas individuais a certos personagens.

Veja [Lorebooks](lorebooks/overview.md).

## O que é um agente?

Um agente é um ajudante de IA opcional que roda durante um chat para fazer uma tarefa bem definida, como acompanhar a cena ou acrescentar mapas. Instalações novas não vêm com nenhum. Abra **Biblioteca → Agentes**, escolha um e instale. Depois, ative-o em cada chat, em **Configurações do chat**. Veja [Agentes](agents/agents-overview.md).

## Como configuro Noodle?

Noodle é uma rede social fictícia e local para os seus personagens. Instale o **Noodle** em **Biblioteca → Agentes**, reinicie Marinara quando o aplicativo pedir e depois abra **Home → Noodle**. Veja [Noodle: a linha do tempo social dentro do aplicativo](agents/noodle.md).

## Por que o meu personagem não responde?

Normalmente, o chat não tem conexão nem modelo, a chave de API está errada ou a conexão está sem crédito. Veja [Meu personagem não responde](TROUBLESHOOTING.md#my-character-does-not-reply).

## Por que meu personagem não lembra das mensagens antigas?

Os modelos só leem uma quantidade limitada de texto de uma vez, então as mensagens antigas saem de vista nos chats longos. Duas ferramentas ajudam. A **Recuperação de memórias** traz de volta as mensagens antigas relevantes, e os resumos comprimem as mensagens antigas em recapitulações. Os dois ficam em **Configurações do chat**. Para chats longos de Roleplay, defina **Memória** como **Avançada** em **Configurações do chat → Recuperação de memórias**. Veja [Memória e resumos](agents/memory.md).

## Como faço backup dos meus dados?

Abra **Configurações → Dados → Backup e restauração** e clique em **Baixar o backup**. Isso salva um `.zip` com os seus dados e os arquivos que você enviou. Para restaurar, use **Importar perfil (JSON/ZIP)** na mesma seção. A mesma seção pode fazer um backup diário, semanal ou mensal. Veja [Fazer backup e restaurar](data/backup-and-restore.md).

## Como funcionam as extensões e posso importar código de terceiros?

Por padrão, só a Professor Mari cria rascunhos de Personal Extension. Um rascunho começa desativado, e você aprova o código exato dele antes que ele rode. As importações de terceiros ficam ocultas até o anfitrião definir `ENABLE_EXTERNAL_EXTENSIONS=true` no `.env` e você aceitar o aviso em **Configurações → Avançado → Segurança**. Quando Marinara roda no celular ou tablet pelo aplicativo Android ou pelo aplicativo para iPhone e iPad, as extensões de outras pessoas não rodam. Para usá-las, conecte o aplicativo a um Marinara em um computador. Veja [Extensões pessoais](extending/personal-extensions.md).

## Onde meus dados ficam guardados?

No dispositivo que executa Marinara. O aplicativo para computador e os aplicativos para celular têm cada um a própria pasta de dados. As outras instalações usam a pasta `data` da instalação. Marinara não guarda nada na nuvem. Um backup que o iPhone ou iPad faz por conta própria, inclusive no iCloud, contém os dados do aplicativo. Veja [Onde os seus dados ficam guardados](data/where-data-is-stored.md).

## Vou perder meus dados ao atualizar?

Não. A atualização mantém os seus personagens, chats e configurações. Mesmo assim, faça um backup antes. Voltar para uma versão anterior pode fazer você perder dados que só a versão mais nova armazena. Veja [Atualizando](UPGRADING.md) e [Como voltar para uma versão anterior](UPGRADING.md#downgrading-to-an-older-version).

## O que a Professor Mari pode fazer?

Professor Mari é a assistente integrada da tela inicial. Ela explica o aplicativo e cria ou edita personagens, personas, lorebooks e presets quando você pede. Cada mudança mostra um card com **Undo** (desfazer). Veja [Professor Mari](home/professor-mari.md).

## O que é o agente Storyboard e como usá-lo no Game Mode?

Ele transforma o texto já concluído da história em imagens. Instale o **Storyboard** em **Biblioteca → Agentes** e depois ative-o no chat. Veja o [Guia do agente Storyboard](game/storyboard.md).

## Os personagens podem falar em voz alta em uma chamada?

Sim, no modo Conversation. Instale **Chamadas** em **Agentes → Agent Organizer**. Você também precisa de um modelo na tarefa **Voz** em **Conexões**. Veja [Chamadas](conversation/calls.md) para o passo a passo, inclusive o reconhecimento de fala do seu microfone.

## Marinara consegue gerar imagens?

Sim. Adicione uma conexão de geração de imagens, como o **Pollinations** (dispensa chave) ou um serviço pago. Veja [Conectando a um provedor de IA](connections/connecting-to-a-provider.md).

## Como leio a documentação dentro do aplicativo?

Clique em **Documentação** na barra superior. No celular, a Documentação fica no fim da página da Biblioteca (o botão de pilha no canto superior direito). No layout clássico, clique em **Documentação** nos favoritos da tela inicial. No FAQ da tela inicial, você também pode clicar em **Abrir a documentação**.

- **Buscar em todos os guias**, no topo da página de documentação, busca em todos os guias e mostra a linha correspondente de cada um. No guia que você abre, cada resultado fica destacado: pressione <kbd>Enter</kbd> ou as setas para passar de um a outro.
- **Nesta página** lista as seções do guia aberto. Clique em uma para ir até ela.
- Em uma tela muito larga (cerca de 2560 pixels ou mais), um guia aberto mostra a lista de guias, com **Buscar em todos os guias**, à esquerda e **Nesta página** à direita, ambas abertas ao lado do guia; **Nesta página** marca a seção que você está lendo. **Ocultar painel**, abaixo de qualquer uma das listas, oculta as duas; **Mostrar painel**, ao lado da caixa de busca, as traz de volta.
- **Todos os guias** lista todos os guias por assunto. **Anterior** e **Avançar**, no fim de um guia, levam aos guias vizinhos.
- Para ler os guias em outro idioma, escolha-o em **Configurações → Geral → Idioma → Idioma da documentação**.

## Posso voltar ao layout antigo?

Sim. Desative **Novo layout** em **Configurações → Aparência → Tema**. A opção é salva por navegador, então cada dispositivo pode usar o layout que combina melhor com ele. Seus chats, personagens e configurações continuam os mesmos.

## Por que minha lista de chats não mostra um chat que comecei em outro dispositivo?

A lista de chats mostra na hora as mudanças feitas neste dispositivo. Mudanças de outro dispositivo aparecem quando você volta ao aplicativo vindo de outro aplicativo ou aba do navegador. Veja [Quando a lista é atualizada](chats/managing-chats.md#when-the-list-updates).

## Como copio parte de uma mensagem no celular ou tablet?

Segurar uma mensagem abre o menu dela, então nenhum texto é selecionado. Use **Copiar** nesse menu para a mensagem inteira, ou **Editar** para selecionar e copiar uma parte, depois **Cancelar**.

## Onde consigo ajuda ou relato um problema?

Comece por [Solução de problemas](TROUBLESHOOTING.md). Na tela inicial, **Discord** abre o chat da comunidade e **Suporte** abre a página de suporte do projeto. Relate bugs e peça recursos novos na página do projeto no GitHub. Você também pode [relatar um problema no aplicativo](TROUBLESHOOTING.md#report-a-problem-in-the-app) sem uma conta no GitHub, mas ninguém pode responder a esse relato.

## Guias relacionados

- [Solução de problemas](TROUBLESHOOTING.md)
- [Instalação](INSTALLATION.md)
- [Acesso remoto](REMOTE_ACCESS.md)
- [Conectando a um provedor de IA](connections/connecting-to-a-provider.md)
