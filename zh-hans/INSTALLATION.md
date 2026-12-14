# Marinara Engine 安装

Marinara 运行在你自己的设备上。在下面选择对应设备的指南。

## 选择平台

| 你的设备 | 指南 |
| --- | --- |
| Windows | [Windows 安装指南](installation/windows.md) |
| macOS 或 Linux | [macOS / Linux 安装指南](installation/macos-linux.md) |
| Docker 或 Podman | [通过容器运行（Docker / Podman）](installation/containers.md) |
| Android 手机或平板 | [Android 安装指南](installation/android-termux.md) |
| iPhone 或 iPad | [iOS / iPadOS](installation/ios-pwa.md) |

## 该选哪一种？

- **Windows：** 用 Windows 安装程序。它会配置好全部内容，还会在桌面上建一个快捷方式。
- **Android：** [下载 APK](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk)。打开下载的文件，然后在应用里点击 **Install / Start Marinara**(安装 / 启动 Marinara)。
- **macOS、Linux 或家用服务器：** 两种任选其一。原生指南用启动脚本把 Marinara 直接跑在你的电脑上。Docker 不需要 Node.js，也不用构建任何东西，但要先安装 Docker。
- **iPhone 或 iPad：** Marinara 无法在这些设备上运行服务器。把它跑在电脑、家用服务器或 Android 设备上，再用 Safari 打开。iOS 指南会说明具体做法。
- **想修改代码：** 从源码运行。也就是下载代码，在自己的设备上构建应用。Windows、macOS 和 Linux、Android 这几篇指南都有介绍。

在 Android 上，Marinara 跑在 **Termux** 里。Termux 是一个免费的 Android 应用，能在手机上提供一套小型 Linux 系统。APK 会帮你把 Termux 配好。

## 需要准备什么

- 安装后需要添加一个 AI 服务来生成回复。Marinara 免费，但多数 AI 服务按用量收费。可以从免费的 AI Horde 或 OpenRouter 免费模型开始。见[连接 AI 服务商](connections/connecting-to-a-provider.md)。
- 从源码运行：需要 **Node.js** 24、25 或 26，以及 **Git**。Node.js 负责运行应用，Git 负责下载和更新代码。各平台指南里都给出了这两者的下载链接。
- 用 Docker 或 Podman：不需要 Node.js。推荐的 Compose 方案会用一次 Git 来下载项目文件。

## 打开 Marinara

Marinara 运行后，在同一台设备的浏览器里打开这个地址。不要在其他设备上使用这个地址。

```text
http://127.0.0.1:7860
```

`127.0.0.1` 指的就是这台设备。`7860` 是默认端口，也就是应用监听的那个数字。启动脚本（用来启动 Marinara 的脚本）也会让同一网络里的其他设备连到它，但在你设置登录之前，这些设备都会被挡在外面。在你修改端口那一行之前，Docker 或 Podman 安装只响应这台设备的访问；参见[容器指南](installation/containers.md#open-marinara-from-another-device)。

## 在手机上打开 Marinara（同一 Wi-Fi）

最常见的情况是：Marinara 跑在家里的电脑上，你想在同一 Wi-Fi 下的手机或平板上使用它。

1. 在电脑上用启动脚本启动 Marinara：`start.bat`、`start.sh`、`start-termux.sh` 或 Windows 安装程序。这些启动脚本允许其他设备连接。如果改用 `pnpm start`，先在 `.env` 文件中添加 `HOST=0.0.0.0`。用 Docker 或 Podman 时，先按照[从其他设备打开 Marinara](installation/containers.md#open-marinara-from-another-device)操作。
2. 设置登录。在电脑上打开 `http://localhost:7860`，进入 **设置 → 高级 → 访问**，在 **远程登录** 下设置用户名和密码。（也可以在手机上打开 Marinara：拦截访问的页面可以输入服务器日志中的一次性设置代码。）
3. 找到电脑的本地 IP 地址。Windows 上运行 `ipconfig`，查看 **IPv4 地址**。macOS 或 Linux 上运行 `hostname -I`。地址类似 `192.168.1.50`。
4. 在连接同一 Wi-Fi 的手机上，用浏览器打开 `http://192.168.1.50:7860`。换成你自己的地址；如果改过 `PORT`，也要换成自己的端口。
5. 用用户名和密码登录。浏览器会保持登录状态。

不在家，或使用其他网络？用 Tailscale：见[通过 Tailscale 随时随地连接](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale)。iPhone 的做法见 [iOS / iPadOS](installation/ios-pwa.md)。页面无法加载时，见[故障排查](TROUBLESHOOTING.md)。

## 装好之后

读一读 [Marinara Engine 入门](home/welcome.md)，添加连接，创建或导入角色，然后开始聊天。以后要更新，参见[升级 Marinara Engine](UPGRADING.md)。

## 相关指南

- [Windows 安装指南](installation/windows.md)
- [macOS / Linux 安装指南](installation/macos-linux.md)
- [通过容器运行（Docker / Podman）](installation/containers.md)
- [Android (Termux) 安装指南](installation/android-termux.md)
- [iOS / iPadOS](installation/ios-pwa.md)
- [升级 Marinara Engine](UPGRADING.md)
- [Marinara Engine 入门](home/welcome.md)
