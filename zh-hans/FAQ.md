# 常见问题

关于 Marinara Engine 常见问题的简短回答。每个回答都链接到写有完整步骤的指南。

## 手机或者别的设备怎么访问 Marinara Engine？

Marinara 以服务器的形式跑在一台电脑上，在另一台设备上用浏览器打开。只有服务器能被访问，并且设置了登录（一个用户名和密码）后，其他设备才能进入。在那之前，远程设备会看到一个 **Access blocked** 页面，里面有表单，用来输入服务器日志中的一次性设置码。通过 Tailscale 直接用 IP 地址连接的设备不需要登录：见[用 Tailscale 从任何地方连接](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale)。

完成后，在服务器电脑上打开 **Settings → Advanced → Access**(设置 → 高级 → 访问)。在 **Open on a phone or tablet**(在手机或平板上打开) 下面，用另一台设备扫描二维码，或者输入显示的地址。桌面应用和 Docker 需要先多做一步。完整步骤见[从手机或平板访问](REMOTE_ACCESS.md#access-from-a-phone-or-tablet)。设备不在同一网络时，用 [Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale)。连不上的话，见[应用在手机或其他设备上无法加载](TROUBLESHOOTING.md#app-not-loading-on-mobile--another-device)。

## Marinara 有手机应用吗？

有。[Android 应用](installation/android-app.md)和 [iPhone 和 iPad 应用](installation/iphone-app.md)可以独立在手机或平板上运行 Marinara，也可以打开另一台设备上的 Marinara。iPhone 和 iPad 应用正在测试中，Apple 批准后就会在 App Store 上架。

在任何手机或平板上，你也可以用浏览器打开另一台设备上的 Marinara。大多数浏览器都有 **Add to Home Screen**(添加到主屏幕) 或 **Install App**(安装应用)，可以把它保存为 PWA(像应用一样打开、没有浏览器地址栏的网站)。iPhone 和 iPad 见 [iOS PWA 指南](installation/ios-pwa.md)。

## Marinara 有桌面应用吗？

有，适用于 Windows、macOS 和 Linux。它在自己的窗口里运行 Marinara，不需要浏览器、Node.js 或 Git。见[桌面应用安装指南](installation/desktop-app.md)。

## 我需要哪个 Android 文件？

一个版本里可能有两个 Android 文件，它们是两个独立的应用。

- `marinara-engine-android-app.apk` 是 Android 应用。它可以独立在手机上运行 Marinara。请用这个。
- `marinara-engine-android.apk` 是 Termux APK，也就是以前的方式。它打开在 Termux 里运行的 Marinara，也可以帮你配置 Termux。见[用 Termux 在 Android 上安装](installation/android-termux.md)。

在 Termux APK 里，启动界面提供 **Open in browser**(在浏览器中打开)、**Retry connection**(重试连接) 和 **Install / Start Marinara**。以后想改选择，用 **Settings → Appearance → Layout → Open Android launcher (app or browser)**(设置 → 外观 → 布局 → 打开 Android 启动界面（应用或浏览器）)。旧版 APK 在 `/android-login` 手动登录。

## Windows 安装程序、启动脚本和 Termux 还能继续用吗？

能，目前还可以。以后的某个版本会移除它们。桌面应用取代 Windows 安装程序和启动脚本，Android 应用取代 Termux。要把聊天和角色一起带走，见[把现有安装迁移到应用](UPGRADING.md#move-an-existing-install-into-an-app)。Docker、Podman 和用 `pnpm start` 从源码运行的方式会保留。

## 可以和别人一起玩吗？

可以。可选的多人模式让几个人共享一个 Conversation、Roleplay 或 Game。每个人都先打开这项设置，然后主持或加入。访客不需要 AI 密钥。有密码不代表陌生房主就安全。开启之前，阅读[多人模式](settings/multiplayer.md)，了解设置方法、警告和限制。

## 三种聊天模式分别是什么？

- **Conversation**(对话模式)：聊天软件风格的角色聊天。
- **Roleplay**(角色扮演)：带旁白和角色头像的沉浸式剧情场景。
- **Game**(游戏模式)：由 AI 游戏主持人（GM）主持的文字冒险。

想挑一个，见 [Marinara Engine 入门](home/welcome.md#choose-a-chat-mode)。

## Conversation 的日程用的时区怎么改？

打开一个 Conversation，在 Chat Settings(聊天设置) 里选择 **Schedule timezone**(日程时区)。说明末尾的 **使用设备时区** 会把它重置为设备的时区。这是一个全局设置，对所有 Conversation 聊天生效，并会同步到连着同一个服务器的其他设备。见 [Conversation 模式：入门](conversation/getting-started.md)。

## 每个 Conversation 聊天都有自己的日程吗？

没有。日程属于角色，所以和这个角色的每个 Conversation 聊天都用同一份日程。在角色编辑器的 **Conversation profile → Weekly schedule**(对话资料 → 每周日程) 下编辑。

想在某个聊天里立刻得到回复，就在那个聊天的 **Chat settings → Autonomous messaging**(聊天设置 → 自主消息发送) 里关掉 **Schedules**(日程)。`/status dnd`（**Busy**(忙碌)）这样的手动状态覆盖仍然生效，而且它属于角色，在每个聊天里都适用。用 `/status clear` 移除它。

## 用 Marinara 一定要有 API 密钥吗？

用在线 AI 服务就需要。**API key**(API 密钥) 是 AI 服务发的一串秘密字符，Marinara 凭它使用你在那里的账号。开始聊天前至少要有一个连接。打开 **资料库 → 连接**，点击 **新建连接**，选一个服务，粘贴密钥，再点击 **Connect**(连接)。见[连接 AI 服务商](connections/connecting-to-a-provider.md)。

有些选项不需要密钥。**AI Horde** 不需要账号：Marinara 会填入匿名密钥。订阅类选项（Claude、ChatGPT 和 Grok）通过命令行工具登录。内置模型 **Sidecar** 在运行 Marinara 的电脑上运行，但它用于辅助任务，不用于聊天。见 [Sidecar 设置](connections/local-model.md)。

## 支持哪些 AI 服务商？

Marinara 支持 OpenAI、Anthropic、Google Gemini、OpenRouter 等众多文本、图像和视频生成服务，还支持 Ollama、LM Studio 和 KoboldCpp 这类 **OpenAI-compatible**(兼容 OpenAI) 服务器。完整列表见[支持的 AI 服务商](connections/providers-reference.md)。添加方法见[连接 AI 服务商](connections/connecting-to-a-provider.md)。

## 用 Marinara 要花钱吗？

Marinara 免费。AI 服务通常收费：费用由所用服务收取，许多服务需要先充值，密钥才能使用。想免费开始：

- **AI Horde** 免费运行聊天模型，也不需要注册。模型由志愿者运行，所以回复可能需要排队。**BeaverNet** 是另一个免费的志愿者网络。见 [AI Horde](connections/providers-reference.md#ai-horde)。
- **OpenRouter** 有免费模型。需要注册免费账号，免费模型有每分钟和每天的请求次数限制。
- 生成图片时，**Pollinations** 无需密钥，**Stable Horde** 免费。

内置模型 **Sidecar** 不收费，但用于追踪器等辅助任务，不用于聊天。订阅选项可以使用你已有的付费套餐。见[连接 AI 服务商](connections/connecting-to-a-provider.md)。

## API 密钥安全吗？

安全。每个 API 密钥在保存之前都会用 AES-256 加密。导出连接和档案时，秘密字段会被剔除，所以用 **导入资料** 之后要重新填写密钥，对完整备份 ZIP 也一样。完整备份 ZIP 里既有加密后的记录，也有解锁它们的密钥文件，所以要自己保管好，别外传。见[备份与恢复](data/backup-and-restore.md)。

## 角色卡是什么？

角色卡就是一个 AI 角色保存下来的资料：名字、头像、性格、背景故事和开场白。角色卡在 **Character Editor**(角色编辑器) 里制作，也可以从其他应用导入。见[创建和编辑角色](characters/creating-and-editing-characters.md)。

## 世界书是什么？一本世界书怎么给多个角色用？

世界书是一组世界设定。每个条目只在它的关键词出现在聊天里时，才会加入提示词。你可以：

1. 在世界书编辑器里填写 **Linked Characters**(关联角色) 或 **Linked Personas**(关联用户角色)。之后，在任何有它们的聊天里，这本世界书都会生效。
2. 打开 **聊天设置 → 世界书 → 添加世界书**，把它挂到某一个聊天上。
3. 把单个条目限定给特定角色。

见[世界书](lorebooks/overview.md)。

## 智能体是什么？

智能体是聊天过程中运行的可选 AI 帮手，各自负责一件具体的事，比如追踪场景或添加地图。全新安装不带任何智能体。打开 **Library → Agents**(资料库 → 智能体)，选一个安装。然后在 **Chat Settings** 里按聊天启用它。见[智能体](agents/agents-overview.md)。

## Noodle 怎么配置？

Noodle 是专给你的角色用的本地虚构社交网络。从 **Library → Agents** 安装 **Noodle**，按提示重启 Marinara，然后打开 **Home → Noodle**(主页 → Noodle)。见 [Noodle：应用内的社交时间线](agents/noodle.md)。

## 角色为什么不回复？

通常是聊天没有连接或模型、API 密钥不对，或者连接余额用完了。见[角色不回复](TROUBLESHOOTING.md#my-character-does-not-reply)。

## 角色为什么不记得前面说过的话？

模型一次能读取的文字有限，所以聊天较长时，早先的消息就会超出模型能读取的范围。有两个工具能帮上忙。**记忆召回** 会找回相关的旧消息，摘要则把旧消息压缩成梗概。两者都在 **聊天设置** 里。对于较长的 Roleplay 聊天，请在 **聊天设置 → 记忆召回** 里把 **记忆** 设为 **高级**。见[记忆功能与聊天摘要](agents/memory.md)。

## 数据怎么备份？

打开 **设置 → 数据 → 备份与恢复**，点击 **下载备份**。这会保存一个 `.zip`，里面是你的数据和上传过的文件。要恢复，用同一节里的 **导入资料（JSON/ZIP）**。同一节里还能设置按日、按周或按月自动备份。见[备份与恢复](data/backup-and-restore.md)。

## 扩展是怎么运作的？能导入第三方代码吗？

默认情况下，只有 Professor Mari 能创建 Personal Extension(个人扩展) 草稿。草稿一开始是关闭的，你要先批准它的确切代码，它才会运行。第三方导入默认隐藏，直到主机管理者在 `.env` 里设置 `ENABLE_EXTERNAL_EXTENSIONS=true`，并且你在 **Settings → Advanced → Security**(设置 → 高级 → 安全) 下接受警告。如果 Marinara 是在手机或平板上的 Android 应用或 iPhone 和 iPad 应用里运行的，别人写的扩展无法运行。要使用它们，请把应用连接到电脑上的 Marinara。见[个人扩展](extending/personal-extensions.md)。

## 数据存在哪里？

存在运行 Marinara 的那台设备上。桌面应用和手机应用有各自的数据文件夹。其他安装方式使用安装目录里的 `data` 文件夹。Marinara 不在云端存任何东西。iPhone 或 iPad 自己制作的备份（包括 iCloud 备份）会包含应用的数据。见[你的数据保存在哪里](data/where-data-is-stored.md)。

## 更新会不会把数据弄丢？

不会。更新会保留你的角色、聊天和设置。不过还是先备份一次。退回旧版本可能会丢失只有新版本才保存的数据。见[升级](UPGRADING.md)和[降级到旧版本](UPGRADING.md#downgrading-to-an-older-version)。

## Professor Mari 能做什么？

Professor Mari 是主页上的内置助手。她能讲解这个应用，也能按你的要求创建或编辑角色、用户角色、世界书和预设。每次改动都会显示一张带 **Undo**(撤销) 的卡片。见 [Professor Mari](home/professor-mari.md)。

## Storyboard 智能体是什么？在 Game Mode 里怎么用？

它把写完的剧情文字变成图像。从 **Library → Agents** 安装 **Storyboard**(分镜)，然后在聊天里开启它。见 [Storyboard 智能体指南](game/storyboard.md)。

## 角色能在通话里出声说话吗？

能，在 Conversation 模式里。你需要先在 **Connections** 里配好 **Text to Speech**(语音合成)。具体步骤见[通话](conversation/calls.md)，包括麦克风的语音识别。

## Marinara 能生成图像吗？

能。添加一个图像生成连接，比如 **Pollinations**(不需要密钥) 或者某个付费服务。见[连接 AI 服务商](connections/connecting-to-a-provider.md)。

## 在应用里怎么看文档？

点击顶栏的 **Docs**(文档)。手机上的文档在 Library(资料库) 页面的最下方（右上角的叠层按钮）。经典布局中，点击主页书签里的 **Documentation**(文档)。在主页的常见问题里，也可以点击 **Open Documentation**(打开文档)。

- 文档页面顶部的 **Search all guides**(搜索所有指南) 会搜索所有指南，并显示每篇里匹配的那一行。在打开的指南里，每处匹配都会高亮：按 <kbd>Enter</kbd> 或方向键在它们之间跳转。
- **On this page**(本页内容) 列出所打开指南的各个章节。点击一项即可跳到那里。
- 在很宽的屏幕上（约 2560 像素及以上），打开的指南左侧会显示指南列表和 **Search all guides**，右侧会显示 **On this page**，两者同时展开在指南旁；**On this page** 会标出正在阅读的小节。任一列表下的 **Hide panel**(隐藏面板) 都会收起两侧面板；搜索框旁的 **Show panel**(显示面板) 可以再次展开。
- **All guides**(所有指南) 按主题列出全部指南。指南末尾的 **Previous**(上一页) 和 **Next**(下一页) 会跳到相邻的指南。
- 要用其他语言阅读指南，在 **Settings → General → Language → Documentation language**(设置 → 常规 → 语言 → 文档语言) 里选择。

## 能换回旧布局吗？

可以。在 **Settings → Appearance → Theme**(设置 → 外观 → 主题) 里关闭 **新布局**。这个设置按浏览器分别保存，所以每台设备都能用最合适的布局。两种布局下，你的聊天、角色和设置都不变。

## 为什么聊天列表里没有我在另一台设备上开始的聊天？

在这台设备上做的更改会立刻出现在聊天列表里。另一台设备上的更改，会在你从其他应用或浏览器标签页回到应用时出现。参见[列表何时更新](chats/managing-chats.md#when-the-list-updates)。

## 在手机或平板上怎么复制消息的一部分？

按住消息会打开它的菜单，所以不会选中文字。复制整条消息用菜单里的 **Copy**(复制)；要选中并复制其中一部分，打开 **Edit**(编辑)，复制后点 **Cancel**(取消)。

## 去哪里求助或者报 Bug？

先看[故障排查](TROUBLESHOOTING.md)。在主页上，**Discord** 通向社区聊天，**Support**(支持) 打开项目的支持页面。Bug 和功能需求请到项目的 GitHub 页面提交。在 [Android 应用](installation/android-app.md#report-a-problem)和 [iPhone 和 iPad 应用](installation/iphone-app.md#report-a-problem)里，没有 GitHub 账号也可以报告问题。

## 相关指南

- [故障排查](TROUBLESHOOTING.md)
- [安装](INSTALLATION.md)
- [远程访问](REMOTE_ACCESS.md)
- [连接 AI 服务商](connections/connecting-to-a-provider.md)
