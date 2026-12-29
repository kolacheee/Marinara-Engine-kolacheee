# Conversation 模式：入门

Conversation(对话模式) 是即时通讯风格的聊天模式：一个或多个角色、一个输入栏，以及一段可以往上翻的历史记录，就像给朋友发消息一样。它没有游戏主持人（GM），也没有场景美术。角色还可以主动给你发消息、按每周日程作息、发送自拍和玩桌游。这些功能只存在于这个模式中。

## 开始一个 Conversation 聊天

**开始之前：** 在 **Connections**(连接) 中添加一个连接（参见[连接 AI 服务商](../connections/connecting-to-a-provider.md)），并至少有一个角色。用户角色是代表你自己的角色卡，可选（参见[用户角色](../characters/personas.md)）。

1. 点击首页的 **Conversation**(对话)。也可以打开聊天列表（右上角的 **Library**(资料库)，再点侧边栏顶部的 **Chats**(聊天)），选择 **Conversation** 选项卡，点击 **New**(新建)。
2. **New Conversation**(新建对话) 页面会在独立选项卡中打开。点击顶部标题即可为聊天命名（可选）。
3. 在 **Who**(登场角色) 下，通过 **Messaging**(聊天对象) 选择一个或多个角色，通过 **Your persona**(你的人设) 选择你的用户角色。**Add a random character**(添加随机角色) 会掷骰子，从尚未加入聊天的角色中随机选一个加入。带有问题的角色卡可能会在 **Your persona** 下提供 **Create your persona**(创建你的人设)，并在点击 **开始** 时提问。参见[玩家设置](../characters/interactive-onboarding.md)。
4. 在 **How they talk**(说话方式) 下，检查 **Model**(模型) 和 **预设**。默认值适用于大多数聊天。
5. 可选：点击 **More options**(更多选项)，查看 **Messages and commands**(消息与命令)、**Custom prompt**(自定义提示词) 和 **Parameters**(参数)（见下表）。
6. 点击底部的 **开始**。

一个角色是私聊。两个或更多角色就是群聊，不需要额外的模式。轮流发言的规则参见[群聊](../chats/group-chats.md)。

如果没有成功：底栏会说明还缺什么，显示 **Pick a model to start**(选择模型即可开始) 或 **Add someone to message to start**(添加聊天对象即可开始)。页面里的所有内容之后都能在 **Chat settings**(聊天设置) 中修改。**Save as default**(保存为默认) 会将这页设置保存为新建 Conversation 聊天的初始设置。

Conversation 聊天不会以角色的开场白（**First message**(首条消息)）开始。由你先发消息，按 <kbd>Enter</kbd> 发送。

## 选择自动化选项

这些选项位于 **More options → Messages and commands**(更多选项 → 消息与命令) 下。

| 选项 | 默认 | 作用 |
| --- | --- | --- |
| **Autonomous messages**(自主消息) | 开启 | 当你一段时间没有动静时，角色会先给你发消息。 |
| **日程** | 关闭 | 为每个角色生成每周作息，用于决定是否有空和回复延迟。 |
| **Commands**(命令) | 关闭 | 角色自主行动的总开关。 |

打开 **日程**，然后在出现的字段中选择你的时区。**Chat settings** 中也有同一个开关。日程以及自主消息的每日上限见[角色日程与自主消息](schedules.md)。

之后可以在 **Chat settings → Autonomous messaging**(自主消息设置) 中修改这些选项。如果角色发消息太频繁，请在那里关闭 **Autonomous messages**，或把你的在线状态设为 **Do Not Disturb**(勿扰)。

<a id="choose-which-commands-a-character-can-use"></a>

## 选择角色可以使用的命令

命令是角色自己决定执行的动作。你不需要输入它们。设置完成后，打开 **Chat settings → Agents → Commands**。总开关 **Commands** 管控所有命令组：它关闭时，任何命令组都不会生效。

每个命令组都有自己的开关。除 **Videos**(视频) 和 **Gallery Pictures**(图库图片) 需要你自己打开外，其他开关默认都是开启的。属于可选智能体的命令组，只有你在 **Library → Agents** 中安装该智能体后才会显示。

| 命令组 | 角色可以做什么 | 需要的智能体 |
| --- | --- | --- |
| **Schedule Updates**(更新日程) | 更改自己当前的状态。 | 无 |
| **Cross-Post**(跨聊天转发) | 把消息发送到另一个聊天。 | 无 |
| **Memories**(记忆) | 为其他角色创建记忆。 | 无 |
| **Scenes**(场景) | 开启一段沉浸式场景。 | 无 |
| **Influence**(影响) | 影响一个已连接的聊天。 | 无 |
| **Notes**(笔记) | 为已连接的聊天保存长期笔记。 | 无 |
| **Reactions**(表情回应) | 用 emoji 角标回应消息。 | 无 |
| **Gallery Pictures** | 从自己的 Gallery 发送图片。 | 不需要 |
| **Selfies**(自拍) | 请求生成一张自拍。 | Illustrator |
| **Videos**(视频) | 发送短视频消息。 | Illustrator |
| **Music**(音乐) | 通过当前的音乐播放器播放歌曲。 | Music DJ |
| **Haptics**(触感) | 控制已连接的触感设备。 | Haptic Feedback |
| **Calls**(通话) | 给你打来电话。 | Calls |
| **Last Card** | 开始或接受一局 Last Card。 | Last Card |
| **Chess**(国际象棋) | 接受国际象棋挑战。 | Chess |
| **Poker**(扑克) | 入座参加德州扑克。 | Poker |
| **8-Ball Pool** | 摆好球，开始一局台球。 | 8-Ball Pool |
| **Tic-Tac-Toe**(井字棋) | 接受井字棋挑战。 | Tic-Tac-Toe |
| **Rock-Paper-Scissors**(石头剪刀布) | 接受一场对局。 | Rock-Paper-Scissors |
| 其他游戏，以游戏名命名 | 开始或接受该游戏。 | 对应游戏，例如 Blackjack 或 Five Letters |

**Influence** 和 **Notes** 的说明见[把 Conversation 聊天连接到 Roleplay 或 Game](../chats/connected-chats.md)。表格最后一列写的是需要从 **Library → Agents** 安装的智能体。

**Gallery Pictures** 会通过图片描述向每个角色展示其 Gallery 中最新的最多 20 张图片，角色会在合适时挑选一张。没有描述的图片，以及标记为 emoji 或贴纸的图片，不会提供给角色。添加描述的方法见[描述图片](../characters/galleries.md#describe-pictures)。

<a id="your-presence-status"></a>

## 你的在线状态

你的在线状态是聊天列表底部的一枚彩色胶囊标记。它在所有聊天中都相同。点击它即可选择：

| 状态 | 含义 |
| --- | --- |
| **Active** | 你在线。 |
| **Idle** | 你暂时离开。 |
| **Do Not Disturb** | 停止自主消息。 |
| **Invisible** | 对模型隐藏你的状态。 |

如果你保持 **Active** 状态且 10 分钟没有操作，Marinara 会把状态设为 **Idle**，你回来后再改回 **Active**。如果你自己选了一个状态，这项自动切换会停止，直到你重新选择 **Active**。**Idle** 不会阻止角色的主动消息。

胶囊标记旁边是状态框。框为空时显示“Your status”。在那里输入你当前在做什么（最多 120 个字符），角色就能知道。最近的内容会显示在 **Recent status**(最近状态) 下，方便你重复使用。点击某条近期内容旁的 **×** 会将它从列表中移除；当前状态不变。

<a id="react-and-get-notified"></a>

## 回应与通知

在消息上使用 **Add reaction**(添加回应)，即可用 emoji 回应。之后的回复能看到你的回应。开启 **Reactions** 命令后，角色也能回应你的消息以及彼此的消息。

当角色在你没有查看的聊天中发言时，屏幕边缘会出现一个头像气泡。点击它即可打开该聊天，点击其中的 X 则可关闭它。在手机上，多个气泡会合并成一组，你可以点击展开。

## 需要知道的事

Conversation 聊天不使用角色卡的 **开场白**，也不使用 **对白高亮颜色** 和 **消息框颜色**。**名字显示颜色** 仍会为每条消息上方的名字着色。见[颜色显示在哪里](../characters/colors-and-stats.md#where-your-colors-show)。

## 故障排查

| 症状 | 解决方法 |
| --- | --- |
| 角色发消息太频繁 | 关闭 **Autonomous messages**，把在线状态设为 **Do Not Disturb**，或在[日程](schedules.md)里把更多时段标为离开。 |
| 群聊里某个角色什么都要接一句 | 在[群聊](../chats/group-chats.md)中设置谁来发言。 |
| 角色忘了前面的聊天内容 | 使用上下文窗口更大的模型（即一次能读取的文字量），或把关键事实添加到世界书条目中。 |
| 自拍不像那个角色 | 参见[自拍](selfies.md)。 |

更多帮助：[Marinara Engine 故障排查](../TROUBLESHOOTING.md)。

<a id="related-features"></a>

## 相关指南

- [自拍](selfies.md)：角色发送它们自己的生成照片。
- [Conversation 音频和视频通话](calls.md)
- [Conversation 桌游](table-games.md)：用 `/lastcard`、`/chess`、`/poker`、`/8ball`、`/tictactoe` 或 `/rps` 开始一局游戏。
- [角色日程与自主消息](schedules.md)
- [Conversation 模式个人资料](profiles.md)
- [自定义表情、贴纸和 GIF](emoji-stickers-gifs.md)
- [场景：分支出一段角色扮演](../roleplay/scenes.md)：从聊天开启一段短篇 Roleplay 场景。
- [把 Conversation 聊天连接到 Roleplay 或 Game](../chats/connected-chats.md)
