# Multiplayer

Compartilhe uma nova sessão de Conversation, Roleplay ou Game Mode com amigos. Todos executam seu próprio Marinara. Só o anfitrião precisa de uma conexão de IA para as respostas. Você pode usar um chat existente para a configuração, mas as mensagens, notas e memórias dele continuam privadas.

> **Aviso:** jogue só com pessoas em quem você confia. O anfitrião pode ver seu endereço de rede, guardar o que você compartilha e enviar esse conteúdo aos serviços de IA dele. Nunca compartilhe dados de login, chaves de API ou informações pessoais, nem instale arquivos, extensões ou clientes de um anfitrião.

## Ative o multiplayer

1. Defina `MULTIPLAYER_ENABLED=true` no arquivo `.env` do Marinara de cada jogador. Só o valor exato `true` funciona. Para encontrar o arquivo, veja [Editar o arquivo .env](../CONFIGURATION.md#edit-the-env-file).
2. Reinicie cada Marinara.
3. Abra **Configurações → Avançado → Multiplayer**. Leia o aviso e selecione **Ativar o multiplayer**.

O multijogador vem desativado por padrão. Esses passos disponibilizam os controles. Ninguém se conecta até você hospedar ou entrar.

<a id="prepare-the-hosts-https-address"></a>

## Prepare o endereço HTTPS do anfitrião

Escolha um nome acessível pelos Engines dos convidados e uma porta separada para a sala, como `7861`. Permita que os jogadores acessem essa porta pelo firewall. Mantenha a porta normal do Marinara privada. Marinara não encaminha portas por você.

O anfitrião precisa de um certificado para esse nome emitido por uma autoridade em que os Engines dos convidados confiem. Se os seus `SSL_CERT` e `SSL_KEY` atuais já atendem aos dois requisitos e `MULTIPLAYER_SSL_CERT` e `MULTIPLAYER_SSL_KEY` estão vazios, pule para [Hospede uma sala](#host-a-room).

Por exemplo, se você usa Tailscale, conecte todos os computadores que executam Marinara à mesma rede privada do Tailscale. Ative MagicDNS e HTTPS nas [configurações de DNS do Tailscale](https://tailscale.com/docs/how-to/set-up-https-certificates). Emitir um certificado coloca o nome completo do dispositivo do anfitrião em um registro público.

1. Abra um terminal em uma pasta privada no anfitrião. Substitua `host.example.ts.net` pelo nome completo do anfitrião no Tailscale e execute o [comando de certificado](https://tailscale.com/docs/reference/tailscale-cli#cert).

   ```bash
   tailscale cert --cert-file=room.crt --key-file=room.key host.example.ts.net
   ```

2. Defina os dois caminhos no arquivo `.env` do anfitrião. Substitua os exemplos pelos caminhos completos dos seus arquivos. Mantenha a chave privada no anfitrião.

   ```text
   MULTIPLAYER_SSL_CERT=/path/to/room.crt
   MULTIPLAYER_SSL_KEY=/path/to/room.key
   ```

3. Reinicie o Marinara do anfitrião. Use o mesmo nome completo no endereço da sala, por exemplo `https://host.example.ts.net:7861`.

Essas duas configurações valem só para a sala. Quando ambas estão vazias, a sala usa `SSL_CERT` e `SSL_KEY`. Definir apenas uma impede a hospedagem. Renove o certificado antes de ele vencer. Reinicie Marinara e envie um novo convite quando o certificado mudar.

<a id="host-a-room"></a>

## Hospede uma sala

1. Selecione **Criar sessão compartilhada** ou **Jogar juntos**. Revise a configuração, seu nome de exibição e o texto da persona que você compartilha.
2. Insira **O seu endereço HTTPS do multiplayer** e uma senha separada para a sala. Use pelo menos 12 caracteres. Espaços no início e no fim não contam.
3. Selecione **Começar a hospedar**. Isso abre a porta da sala.
4. Abra **Jogadores** e selecione **Copiar o código de convite**. Envie o código aos convidados. Envie a senha separadamente.
5. Confira cada pedido em **Jogadores**. Revise o personagem do jogador e selecione **Aprovar** para compartilhar o histórico da sala.

Os convites expiram em 30 minutos. **Substituir o convite** e **Revogar o convite** impedem novos convidados de usar o código antigo. Para desconectar um convidado admitido, selecione **Remover jogador**. Uma sessão de convidado dura até 12 horas.

## Entre em uma sala

1. Abra **Entrar na sessão** no seu próprio Marinara. Cole o código em **Código de convite** e selecione **Revisar o convite**.
2. Confira o nome da sala. Compare a **Impressão digital do anfitrião** com o anfitrião por um canal confiável. Marinara verifica a cadeia do certificado, o hostname e a impressão digital antes de enviar sua senha.
3. Insira a senha da sala e revise o nome de exibição e o texto da persona que você compartilha.
4. Selecione **Pedir para entrar**. A sala abre quando o anfitrião aprova você.

Se o convite falhar, confira o [endereço e o certificado da sala](../TROUBLESHOOTING.md#multiplayer-connection-or-turn-problems). O aplicativo Android nativo não pode entrar como convidado.

<a id="play-game-mode-as-a-party"></a>

## Jogue Game Mode em equipe

1. Como anfitrião, revise o grupo em **Jogadores** e selecione **Iniciar o jogo**. Companheiros de IA são opcionais.
2. Como convidado, abra **Status do jogo** para conferir seu personagem, bolsa, missões do grupo e lugares descobertos. Selecione um item, habilidade, destino ou ação sugerida para acrescentá-lo ao rascunho. **Rolar dados** inicia uma rolagem editável em um rascunho vazio.
3. Antes de enviar, abra **Personagem** para editar sua **Ficha de personagem** ou gerenciar **Sua bolsa**. Veja [Gerenciar seu personagem](#manage-your-character).
4. Escolha **Enviar a ação** ou **Passar**. O anfitrião também pode jogar pela **Tela do Game**. Use **Editar a ação** para mudar sua jogada enquanto o grupo ainda está decidindo.

O Game Master resolve a rodada quando todos estão prontos. Novos jogadores e mudanças de persona valem na próxima rodada. Se alguém desconectar, o anfitrião pode esperar, escolher **Registrar passe** para esse jogador ou escolher **Remover jogador**.

O anfitrião controla as respostas automáticas, **Pausar a sessão** e **Retomar a sessão**. O limite padrão é de 100 turnos de geração por sessão hospedada. Um turno de grupo ou a configuração do jogo pode fazer várias chamadas ao modelo.

Se uma rodada parar no meio, o jogo espera pelo anfitrião. **Try the round again** (tentar a rodada de novo) reutiliza as ações enviadas quando o Game Master ainda não respondeu. Caso contrário, **Resume session** inicia a próxima rodada.

Escolha **Sair** para desconectar como convidado ou **Parar de hospedar** para encerrar a sala para todos. Desativar o multijogador ou reiniciar seu Engine encerra a conexão ativa. Marinara nunca reconecta automaticamente depois de um reinício.

<a id="manage-your-character"></a>

### Gerencie o seu personagem

Como convidado, você pode fazer mudanças entre turnos enquanto o grupo decide o que fazer. Depois de enviar ou passar, espere a próxima rodada. Durante uma luta, use os controles de combate.

- Em **Ficha de personagem**, mude sua descrição, classe, habilidades, pontos fortes ou fraquezas. Selecione **Salvar ficha**. Isso muda o personagem neste jogo.
- Em **Progressão do personagem**, selecione um campo e um valor, depois selecione **Aplicar alteração**. As opções dependem do conjunto de regras e do nível do personagem.
- Em **Sua bolsa**, escolha um item. Você pode renomeá-lo ou dividir uma pilha. Para compartilhar um item comum, defina **Quantidade**, escolha um jogador e selecione **Dar**. Para dar equipamento, tire-o e desfaça o vínculo primeiro. Escolha um jogador e selecione **Oferecer**.
- Quando alguém oferecer equipamento a você, selecione **Accept gear** (aceitar equipamento) ou **Decline** (recusar). Um item que parece inofensivo ainda pode causar dano quando você o aceita. A oferta expira quando um dos dois envia uma ação ou passa.
- As regras do jogo decidem quais itens você pode equipar, vincular ou ativar. Essas mudanças deixam seu turno aberto.
- **Usar e enviar turno** gasta o item ou uma carga imediatamente e informa ao Game Master o que aconteceu. Você não pode editar essa jogada depois. Para descrever uma jogada primeiro, escolha o item em **Status do jogo**.

### Mova-se e lute em equipe

- Em **Status do jogo**, abra o **Mapa do grupo** e escolha um lugar descoberto. Isso acrescenta uma proposta de viagem ao rascunho. O Game Master decide para onde o grupo vai quando a rodada termina.
- Em uma luta, espere o turno do seu personagem. Selecione uma ação e siga as instruções para escolher um alvo ou quadrado. Se perder a conexão, o anfitrião pode assumir. Quando voltar, confira de quem é o turno antes de agir.
- Abra **Minijogos do grupo** para jogar **Combinar as runas** ou **Abrir a fechadura**. Todos recebem o mesmo desafio naquela rodada. Em um **Evento de tempo rápido**, inicie o cronômetro quando estiver pronto. Selecione **Enviar resultado como minha ação** para enviar o resultado ao Game Master. Isso usa seu turno.

<a id="share-a-scene"></a>

## Compartilhe uma cena

1. Abra **Cena compartilhada** na sala. Para permitir que jogadores compartilhem prévias, o anfitrião seleciona **Permitir que convidados substituam a cena compartilhada**.
2. Escolha uma imagem ou um arquivo de áudio de até 24 MB. O anfitrião também pode escolher um vídeo. Confira a prévia antes de compartilhar. O áudio dura até 5 segundos e um loop de vídeo sem som cobre os primeiros 3 segundos.
3. Selecione **Compartilhar com todos**. Qualquer pessoa na sala, incluindo jogadores que entrarem depois, pode abrir a prévia. Selecione **Reproduzir** para ouvir o áudio ou iniciar um loop.
4. Para remover a prévia, o remetente ou anfitrião seleciona **Limpar para todos**.

O arquivo original fica no seu dispositivo. O Engine do anfitrião mantém uma prévia até alguém substituí-la, limpá-la ou parar de hospedar. Marinara deixa as prévias de fora do histórico do chat e das requisições de IA.

<a id="what-works-in-a-shared-room"></a>

## O que funciona em uma sala compartilhada

Tudo roda no Engine do anfitrião. Um convidado nunca executa um comando ou código no próprio Engine para a sala, e, se a sala não permitir um comando, ele não é executado e a caixa de mensagem explica o motivo.

| Recurso | Em uma sala compartilhada |
| --- | --- |
| Mensagens e `/send` | Todo jogador pode publicar. `/send` publica sem uma resposta automática. No Game Mode, as publicações entram na rodada. |
| `/roll`, `/r`, `/dice` | Todo jogador pode rolar dados. O resultado aparece com o nome dele. No Game Mode, uma rolagem conta como a ação daquele jogador na rodada. |
| Gerar e `/trigger` | Todo jogador pode pedir uma resposta em Conversation e Roleplay. O Game Mode não tem um acionamento separado: a rodada é resolvida quando todos estão prontos. |
| Outros comandos de barra | Não disponíveis. |
| Chats em grupo | O anfitrião escolhe os personagens de IA. `{{user}}` significa a persona do anfitrião, não o último convidado que falou. |
| Agendamentos de Conversation | Só o anfitrião os executa. Eles pausam quando nenhum jogador é visto por 45 segundos e nunca rodam no Game Mode. |
| Memórias, mudanças de agendamento, reações | Ficam no chat desta sala. Nunca mudam as memórias de um personagem em outros chats. |
| Notas, sussurros e máscaras de Roleplay | Notas privadas continuam privadas. Um sussurro aparece só para o jogador a quem se destina, mas o anfitrião ainda armazena o sussurro. Os convidados veem só a expressão de uma máscara, nunca a verdade. Os agentes nunca leem sussurros nem a verdade por trás de uma máscara. |
| Cenas entre chats e lembretes do navegador | Não disponíveis. Descreva uma cena no chat ou use os agendamentos de Conversation. |
| Lorebooks | Só os livros que o anfitrião anexou à sala. Lorebooks globais e memórias de outros chats ficam de fora. |
| Trackers, resumos e estado do Game | Os jogadores veem apenas as partes públicas. Raciocínio oculto, prompts de depuração e notas privadas do Game Master ficam com o anfitrião. |
| Ações, fichas e bolsas do Game | Cada convidado vê os próprios atributos e a própria bolsa, as missões públicas e os lugares descobertos. Veja [Jogue Game Mode em equipe](#play-game-mode-as-a-party). |
| Combate | O anfitrião executa a luta. Cada convidado comanda o próprio personagem e só pode agir no próprio turno. |
| Respostas sugeridas e dados | Selecionar uma resposta sugerida (Conversation e Roleplay) ou usar o seletor de dados (todos os modos) preenche o rascunho para você conferir antes de enviar. |
| Ferramentas personalizadas, extensões e dispositivos | Um convidado não pode executar o código de outro jogador, usar recursos do dispositivo como feedback tátil nem instalar pacotes por um convite. |

Cada mensagem de texto pode ter até 8.000 caracteres. Não há um limite fixo para quantas pessoas ou personagens de IA entram, mas uma sala grande depende do computador e da rede do anfitrião e da janela de contexto do modelo.

## Guias relacionados

- [Visão geral das configurações](settings-overview.md#the-advanced-tab)
- [Referência de configuração do servidor](../CONFIGURATION.md#optional-multiplayer)
- [Servir por HTTPS](../REMOTE_ACCESS.md#serving-over-https)
- [Solução de problemas: conexão ou turnos do multiplayer](../TROUBLESHOOTING.md#multiplayer-connection-or-turn-problems)
