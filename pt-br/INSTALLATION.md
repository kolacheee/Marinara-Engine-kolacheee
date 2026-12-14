# Instalação do Marinara Engine

Marinara roda no seu próprio dispositivo. Escolha abaixo o guia do seu dispositivo.

## Escolha a plataforma

| Seu dispositivo | Guia |
| --- | --- |
| Windows | [Instalação no Windows](installation/windows.md) |
| macOS ou Linux | [Guia de instalação no macOS / Linux](installation/macos-linux.md) |
| Docker ou Podman | [Rodar em contêiner (Docker / Podman)](installation/containers.md) |
| Celular ou tablet Android | [Guia de instalação no Android](installation/android-termux.md) |
| iPhone ou iPad | [Guia do PWA para iOS / iPadOS](installation/ios-pwa.md) |

## Qual devo escolher?

- **Windows:** use o instalador do Windows. Ele configura tudo e cria um atalho na área de trabalho.
- **Android:** [baixe o APK](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk). Abra o arquivo baixado e toque em **Install / Start Marinara** (instalar / iniciar Marinara) no aplicativo.
- **macOS, Linux ou um servidor doméstico:** escolha uma das duas opções. O guia nativo roda Marinara direto no computador com um script de inicialização. O Docker não precisa de Node.js e não compila nada, mas você precisa instalar o Docker antes.
- **iPhone ou iPad:** Marinara não consegue rodar o servidor nesses dispositivos. Rode o servidor em um computador, em um servidor doméstico ou em um dispositivo Android e depois abra Marinara no Safari. O guia de iOS explica como.
- **Você quer editar o código:** rode a partir do código-fonte. Isso significa baixar o código e compilar o aplicativo no seu dispositivo. Os guias de Windows, de macOS e Linux e de Android cobrem esse caminho.

No Android, Marinara roda dentro do **Termux**, um aplicativo Android gratuito que dá ao celular um pequeno sistema Linux. O APK configura o Termux para você.

## Do que você precisa

- Um serviço de IA para escrever as respostas, adicionado depois da instalação. Marinara é gratuito, mas a maioria dos serviços de IA cobra pelo uso. AI Horde e os modelos gratuitos do OpenRouter são opções para começar de graça. Veja [Conectar a um provedor de IA](connections/connecting-to-a-provider.md).
- Para rodar a partir do código-fonte: **Node.js** 24, 25 ou 26, e **Git**. O Node.js executa o aplicativo. O Git baixa o código e o atualiza. Os guias de cada plataforma trazem os links dos dois downloads.
- Para Docker ou Podman: sem Node.js. A configuração recomendada com Compose usa o Git uma vez, para baixar os arquivos do projeto.

## Abrir Marinara

Com Marinara rodando, abra este endereço em um navegador no mesmo dispositivo. Não use esse endereço a partir de outro dispositivo.

```text
http://127.0.0.1:7860
```

`127.0.0.1` significa este dispositivo. `7860` é a porta padrão, o número em que o aplicativo escuta. Os inicializadores (os scripts que iniciam Marinara) também deixam outros dispositivos da sua rede alcançá-lo, mas esses dispositivos ficam bloqueados até você definir um login. Uma instalação com Docker ou Podman só responde neste dispositivo até você mudar a linha da porta; veja [Contêineres](installation/containers.md#open-marinara-from-another-device).

## Abrir Marinara no celular (mesmo Wi-Fi)

Este é o caso comum: Marinara roda em um computador em casa, e você quer acessá-lo em um celular ou tablet no mesmo Wi-Fi.

1. Inicie Marinara no computador com o inicializador: `start.bat`, `start.sh`, `start-termux.sh` ou o instalador do Windows. Os inicializadores permitem que outros dispositivos se conectem. Se você usa `pnpm start`, adicione primeiro `HOST=0.0.0.0` ao arquivo `.env`. Para Docker ou Podman, siga antes [Abrir Marinara a partir de outro dispositivo](installation/containers.md#open-marinara-from-another-device).
2. Defina um login. No computador, abra `http://localhost:7860`, vá em **Configurações → Avançado → Acesso** e defina um nome de usuário e uma senha em **Login remoto**. (Ou abra Marinara no celular: a página que bloqueia o acesso aceita o código de configuração de uso único do log do servidor.)
3. Descubra o endereço IP local do computador. No Windows, execute `ipconfig` e leia **Endereço IPv4**. No macOS ou Linux, execute `hostname -I`. Ele se parece com `192.168.1.50`.
4. No celular, conectado ao mesmo Wi-Fi, abra `http://192.168.1.50:7860` em um navegador. Use o seu próprio endereço e o seu `PORT`, se você o alterou.
5. Entre com seu nome de usuário e senha. O navegador continua conectado.

Fora de casa ou em outra rede? Use Tailscale: veja [Conectar de qualquer lugar com Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale). Para iPhone, veja [Guia do PWA para iOS / iPadOS](installation/ios-pwa.md). Se a página não carregar, veja [Solução de problemas](TROUBLESHOOTING.md).

## Depois de instalar

Leia [Primeiros passos com Marinara Engine](home/welcome.md) para adicionar uma conexão, criar ou importar um personagem e começar um chat. Para atualizar mais tarde, veja [Atualizando Marinara Engine](UPGRADING.md).

## Guias relacionados

- [Instalação no Windows](installation/windows.md)
- [Guia de instalação no macOS / Linux](installation/macos-linux.md)
- [Rodar em contêiner (Docker / Podman)](installation/containers.md)
- [Instalação no Android (Termux)](installation/android-termux.md)
- [Guia do PWA para iOS / iPadOS](installation/ios-pwa.md)
- [Atualizando Marinara Engine](UPGRADING.md)
- [Primeiros passos com Marinara Engine](home/welcome.md)
