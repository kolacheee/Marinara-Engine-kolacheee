# Marinara Engine 설치

Marinara는 내 기기에서 실행됩니다. 아래에서 내 기기에 맞는 가이드를 고르세요.

## 플랫폼 고르기

| 내 기기 | 가이드 |
| --- | --- |
| Windows | [Windows 설치](installation/windows.md) |
| macOS 또는 Linux | [macOS / Linux 설치](installation/macos-linux.md) |
| Docker 또는 Podman | [컨테이너로 실행하기](installation/containers.md) |
| Android 휴대폰 또는 태블릿 | [Android 설치 가이드](installation/android-termux.md) |
| iPhone 또는 iPad | [iOS / iPadOS](installation/ios-pwa.md) |

## 어떤 방법을 골라야 하나요?

- **Windows:** Windows 설치 프로그램을 쓰세요. 필요한 것을 모두 설정하고 바탕 화면 바로 가기를 추가합니다.
- **Android:** [APK를 다운로드](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk)하세요. 다운로드한 파일을 연 다음 앱에서 **Install / Start Marinara**(Marinara 설치/시작)를 누르세요.
- **macOS, Linux 또는 홈 서버:** 다음 중 하나를 고르세요. 네이티브 가이드는 런처 스크립트로 Marinara를 컴퓨터에서 바로 실행합니다. Docker는 Node.js가 필요 없고 아무것도 빌드하지 않지만, Docker를 먼저 설치해야 합니다.
- **iPhone 또는 iPad:** 이 기기에서는 Marinara 서버를 실행할 수 없습니다. 컴퓨터, 홈 서버 또는 Android 기기에서 실행한 다음 Safari로 여세요. 방법은 iOS 가이드에서 설명합니다.
- **코드를 직접 고치고 싶다면:** 소스에서 실행하세요. 코드를 다운로드해서 내 기기에서 앱을 빌드한다는 뜻입니다. Windows, macOS 및 Linux, Android 가이드에 모두 이 방법이 나와 있습니다.

Android에서 Marinara는 휴대폰에 작은 Linux 시스템을 만들어 주는 무료 Android 앱인 **Termux** 안에서 실행됩니다. APK가 Termux를 대신 설정해 줍니다.

## 필요한 것

- 설치 후 답변을 작성할 AI 서비스를 추가해야 합니다. Marinara는 무료지만 대부분의 AI 서비스는 사용량에 따라 요금을 청구합니다. AI Horde와 OpenRouter의 무료 모델로 무료로 시작할 수 있습니다. [AI 제공자에 연결하기](connections/connecting-to-a-provider.md)를 참고하세요.
- 소스에서 실행하려면 **Node.js** 24, 25 또는 26과 **Git**이 필요합니다. Node.js는 앱을 실행합니다. Git은 코드를 다운로드하고 업데이트합니다. 두 프로그램의 다운로드 링크는 각 플랫폼 가이드에 있습니다.
- Docker나 Podman에는 Node.js가 필요 없습니다. 권장하는 Compose 설정은 프로젝트 파일을 다운로드할 때 Git을 한 번 사용합니다.

## Marinara 열기

Marinara가 실행 중이면 같은 기기의 브라우저에서 다음 주소를 여세요. 다른 기기에서는 이 주소를 쓰지 마세요.

```text
http://127.0.0.1:7860
```

`127.0.0.1`은 이 기기를 뜻합니다. `7860`은 앱이 요청을 받는 번호인 기본 포트입니다. 런처(Marinara를 시작하는 스크립트)는 같은 네트워크의 다른 기기도 Marinara에 접속할 수 있게 하지만, 로그인을 설정하기 전까지 그 기기들은 차단됩니다. Docker나 Podman 설치는 포트 줄을 바꾸기 전까지 이 기기에서만 응답합니다. [컨테이너로 실행하기](installation/containers.md#open-marinara-from-another-device)를 참고하세요.

## 휴대폰에서 Marinara 열기(같은 Wi-Fi)

집의 컴퓨터에서 Marinara를 실행하고 같은 Wi-Fi에 연결된 휴대폰이나 태블릿으로 여는 일반적인 경우입니다.

1. 컴퓨터에서 런처인 `start.bat`, `start.sh`, `start-termux.sh` 또는 Windows 설치 프로그램으로 Marinara를 시작하세요. 런처는 다른 기기의 연결을 허용합니다. 대신 `pnpm start`를 쓴다면 먼저 `.env` 파일에 `HOST=0.0.0.0`을 추가하세요. Docker나 Podman이라면 먼저 [다른 기기에서 Marinara 열기](installation/containers.md#open-marinara-from-another-device)를 따라 하세요.
2. 로그인을 설정하세요. 컴퓨터에서 `http://localhost:7860`을 열고 **Settings → Advanced → Access**(설정 → 고급 → 접근)로 이동해 **Remote login**(원격 로그인)에서 사용자 이름과 비밀번호를 설정하세요. (또는 휴대폰에서 Marinara를 여세요. 접근을 차단하는 페이지에 서버 로그의 일회용 설정 코드를 입력할 수 있습니다.)
3. 컴퓨터의 로컬 IP 주소를 찾으세요. Windows에서는 `ipconfig`를 실행하고 **IPv4 Address**를 확인하세요. macOS나 Linux에서는 `hostname -I`를 실행하세요. 주소는 `192.168.1.50`과 같은 형태입니다.
4. 같은 Wi-Fi에 연결된 휴대폰의 브라우저에서 `http://192.168.1.50:7860`을 여세요. 실제 주소를 사용하고, `PORT`를 바꿨다면 해당 포트를 쓰세요.
5. 사용자 이름과 비밀번호로 로그인하세요. 브라우저는 로그인 상태를 유지합니다.

집 밖이나 다른 네트워크에서는 Tailscale을 쓰세요. [Tailscale로 어디서나 연결하기](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale)를 참고하세요. iPhone이라면 [iOS / iPadOS](installation/ios-pwa.md)를 참고하세요. 페이지가 열리지 않으면 [문제 해결](TROUBLESHOOTING.md)을 참고하세요.

## 설치 후

연결을 추가하고, 캐릭터를 만들거나 가져오고, 채팅을 시작하려면 [Marinara Engine 시작하기](home/welcome.md)를 읽으세요. 나중에 업데이트하려면 [Marinara Engine 업데이트](UPGRADING.md)를 참고하세요.

## 관련 가이드

- [Windows 설치](installation/windows.md)
- [macOS / Linux 설치](installation/macos-linux.md)
- [컨테이너로 실행하기](installation/containers.md)
- [Android (Termux) 설치](installation/android-termux.md)
- [iOS / iPadOS](installation/ios-pwa.md)
- [Marinara Engine 업데이트](UPGRADING.md)
- [Marinara Engine 시작하기](home/welcome.md)
