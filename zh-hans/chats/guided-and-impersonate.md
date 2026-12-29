# 引导生成与 Impersonate

左右聊天走向有两种办法。引导生成给下一条回复指个方向，同时不会发出一条可见的消息。Impersonate(替你发言) 则让模型替你写出你自己的那条回复。Quick replies(快捷回复) 菜单把这两种操作都放在 **Send**(发送) 旁边。

## 用 /guided 引导一条回复

你给出的方向属于戏外内容。它会影响回复，但不会作为聊天消息显示出来。

1. 在消息框里输入 `/guided` 和你的方向说明。
2. 点击 **Send**，或按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>（Mac 上是 <kbd>Cmd</kbd>+<kbd>Enter</kbd>）。在 Roleplay 中，单按 <kbd>Enter</kbd> 会换行，除非开启了 **按 Enter 发送**；见[按 Enter 发送](sending-and-streaming.md#send-on-enter)。

模型写下一条回复时会朝你给的方向走。例如：

```text
/guided make him admit he is lying
```

也可以用 `/narrator`、`/narrate` 或 `/nar` 代替 `/guided`。在群聊里，用 `respond as`、`reply as` 或 `respond for` 让方向只针对某一个角色：

```text
/guided respond as Alice make her admit she is lying
```

## 引导式重新生成

重新生成时，Marinara 可以用消息框里的文字引导新回复。

1. 打开 **设置 → 聊天中 → 编辑与备选回复**，开启 **Guide swipes/regens with chat input**(用聊天输入引导备选回复和重新生成)。它默认关闭。
2. 在聊天里，往消息框里写下方向说明，但不要发送。
3. 点击 AI 消息上的 **Regenerate**(重新生成)。输入框里有文字时，按钮的标签是 **Regenerate (guided)**(带引导的重新生成)。

之后方向说明仍会留在输入框里，所以可以调整一下再重新生成一次。如果想让它自动清空，就在 **设置 → 聊天中 → 消息输入框** 里关闭 **Keep guidance after regenerating**(重新生成后保留引导)。

如果没有成功：按钮的标签必须是 **Regenerate (guided)**。如果只显示 **Regenerate**，说明设置是关闭的，或者输入框是空的。

消息会记住这个方向。之后在消息框为空时点击 **重新生成**，仍会沿用它，所以每条新的备选回复都会遵循同一方向。要恢复不带引导的备选回复，按[移除已保存的引导](#remove-stored-guidance)中的说明将它移除。清空消息框不会移除它。

<a id="read-stored-guidance"></a>

## 查看 Stored guidance

Marinara 会把影响过一条回复的方向说明保存下来。

1. 点击 AI 消息上的 **Stored guidance**(已保存的引导) 图标（一卷卷轴）。
2. 一个标题为 **Stored guidance** 的窗口会显示这条方向说明。

窗口会标注方向说明的来源：**/guided**、**Guided regenerate**(引导式重新生成) 或 **Game start**(游戏开始，即 Game Mode 的初始设置)。对于 `/guided` 和引导式重新生成产生的方向说明，**Copy /guided**(复制为 /guided) 会复制一条可以直接用的 `/guided` 命令，你可以把它粘贴到另一个聊天里。

<a id="remove-stored-guidance"></a>

## 移除已保存的引导

1. 点击 AI 消息上的 **Stored guidance**(已保存的引导) 图标（一卷卷轴）。
2. 点击 **移除引导**。

窗口会关闭。如果这条回复来自引导式重新生成或 `/guided`，卷轴图标也会消失。当前看到的回复文字不变。下次点击 **重新生成** 时，会生成一条不带该方向说明的新备选回复。这条消息的其他备选回复仍保留各自的引导。**游戏开始** 的方向说明无法移除，因为它来自 Game Mode 的初始设置。

<a id="write-your-reply-with-impersonate"></a>

## 用 Impersonate 写你的回复

Impersonate 让模型用你的用户角色的口吻写出你的下一条消息。用户角色就是你扮演的那个角色，写作 `{{user}}`。见[用户角色](../characters/personas.md)。

开始之前：Impersonate 只能在 Roleplay(角色扮演) 聊天里用。在 Conversation(对话模式) 里你会看到“Impersonate is not available in Conversation mode.”在 Game 里也不能用。

1. 在消息框里输入 `/impersonate`。如果需要，可以在后面接一段方向说明。
2. 点击 **Send**，或按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>（Mac 上是 <kbd>Cmd</kbd>+<kbd>Enter</kbd>）。在 Roleplay 中，单按 <kbd>Enter</kbd> 会换行，除非开启了 **按 Enter 发送**；见[按 Enter 发送](sending-and-streaming.md#send-on-enter)。

模型会以你的用户角色的身份发出一条用户消息。例如，下面这条会写出一条询问天气的消息：

```text
/impersonate ask about the weather
```

简写是 `/imp`。**Regenerate** 对 Impersonate 写出的消息同样有效，所以可以换一个版本。

发布的消息算作你的回合，因此智能体和追踪器会像处理手动输入的消息一样运行，除非开启了 **本次回复跳过智能体**。开启 **将剧情选项用作生成方向** 后，选择 CYOA 选项还会紧接着请求角色回复。想在这些操作之前阅读和修改消息，可以让 Impersonate 先写草稿。

<a id="write-a-draft-first"></a>

### 先写草稿

草稿写入消息框，不会进入聊天。它不会被保存，发送前也不会触发任何操作：没有角色回复，不运行智能体和追踪器，也不改变世界状态。

1. 在 Roleplay 聊天中打开 **聊天设置**，找到 **代写** 部分。
2. 将 **结果去向** 设为 **消息草稿**。默认为 **发布**。
3. 输入 `/impersonate`，按需附上方向说明，然后点击 **Send** 或按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>。

草稿会逐步写入消息框。撰写时，上方会显示 **正在撰写你的下一条消息…**；点击那里的 **停止** 或消息框中的停止按钮，可以保留已经写出的内容。完成后修改文字，再点击 **发送**。发送前，上方提供以下操作：

| 按钮 | 作用 |
| --- | --- |
| **重做** | 按同一方向说明重写草稿，替换消息框中的草稿。 |
| **撤销** | 丢弃草稿，恢复消息框原来的内容。 |

切换到其他聊天或标签页后，Marinara 仍会继续撰写草稿。回来时，它就在原聊天的消息框中。每个聊天都有自己的草稿。

要只选择这一次的行为，而不修改设置：

| 命令 | 作用 |
| --- | --- |
| `/impersonate_draft` | 撰写草稿。也可用 `/impd` 和 `/imp_draft`。 |
| `/impersonate_post` | 发布消息。也可用 `/impp` 和 `/imp_post`。 |

**发送** 旁的 **快捷回复** 菜单也提供这两种操作：**代写** 遵循设置，另一个操作执行相反的行为。和 `/impersonate` 一样，这两种操作都能在消息框为空时使用，此时由模型选择你要说什么。消息框里已有的文字会作为方向。

开启 **将剧情选项用作生成方向**，并将 **结果去向** 设为 **消息草稿** 后，点击 CYOA 选项会以该选项为方向说明撰写草稿。选项会一直显示到发送为止。

<a id="the-impersonate-settings"></a>

### Impersonate 相关设置

这些设置适用于所有聊天中的每次 `/impersonate`，并在所有窗口和设备上生效。在 Roleplay 聊天中打开 **聊天设置**，找到 **代写** 部分。打开面板的方法见[聊天设置总览](chat-settings.md)。

| 控件 | 作用 |
| --- | --- |
| **结果去向** | **发布** 立即将消息加入聊天。**消息草稿** 将消息写入消息框，供你修改后自行发送。见[先写草稿](#write-a-draft-first)。默认：**发布**。 |
| **提示词模板** | 一段可选的指示，每次执行 impersonate 时都会发出去。留空则使用聊天自己的提示词，或者内置的默认值。它支持 `{{user}}`、`{{persona_description}}` 和 `{{impersonate_direction}}`，这些占位符会被 Marinara 替换成真实文字。选择 **Built-in default**(内置默认值) 可以查看默认文本，**复制默认值以编辑** 会以它为起点新建一份副本，**Save as**(另存为) 会保存一个命名模板，**Delete template**(删除模板) 会删掉一个模板。 |
| **Preset**(预设) | 只用于 impersonate 回复的提示词预设。默认：**Use chat default**(使用聊天默认值)。见[预设](../prompts/presets.md)。 |
| **Connection**(连接) | 用于 impersonate 回复的模型，比如更便宜或更快的模型。默认：**Use chat default**。也可以选 **Random**(随机)。见[连接 AI 服务商](../connections/connecting-to-a-provider.md)。 |
| **本次回复跳过智能体** | 代写时跳过智能体（追踪器、世界书路由等辅助程序），让生成更快，也避免改变世界状态。默认关闭。草稿始终跳过它们。见[智能体](../agents/agents-overview.md)。 |
| **仅发送公开摘要** | 在 Roleplay 聊天中，填写了 **公开摘要** 的角色会只以名字和公开摘要出现在代写提示词里，让代写的回复只知道你可能知道的事。这会替代角色卡发送的其他所有内容：Description、Personality、Backstory、Appearance、Scenario、System Prompt、对话示例、RPG 属性、Post-History Instructions 和 Depth Prompt。公开摘要为空的角色仍会发送完整角色卡。代写预设或提示词模板中放入的宏，例如 `{{description}}`，仍会发送各自指定的内容。**Regenerate**(重新生成) 会保留撰写该消息时的设置。默认关闭。见 [Card 选项卡](../characters/creating-and-editing-characters.md#card)。 |
| **将剧情选项用作生成方向** | 点击一个 CYOA(自选冒险) 选项时，把它当作 impersonate 的方向说明，而不是直接发出去。默认关闭。如果在 **设置 → 聊天中 → 消息输入框** 里开启了 **Add CYOA choices to the message box instead of sending them**(把 CYOA 选项加入消息框而不是直接发送)，点击只会把文字加进你的消息框，这个设置也就不起作用。 |

### 为单个聊天设置提示词

1. 输入 `/impersonate_prompt`，后面用引号括上你的提示词。
2. 点击 **Send** 或按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>。

```text
/impersonate_prompt "You will now play as my OC:"
```

要恢复默认，输入 `/impersonate_prompt reset`。简写是 `/imp_prompt`。

## 在 Send 旁边添加 Quick replies

Quick replies 会加上几个一键使用的 **Send** 替代操作，让你不用输入斜杠命令。

快捷回复默认开启，包含 Settings 中可选的全部三个操作。在 Roleplay 聊天里，菜单显示四个操作，因为 **Impersonate** 会带上配套操作（**Impersonate as draft** 或 **Impersonate and post**）。要修改它们：

1. 打开 **设置 → 聊天中 → 消息输入框**。
2. 关闭 **快捷回复** 可以隐藏按钮，也可以展开它，挑选要显示哪些操作。

| 操作 | 作用 |
| --- | --- |
| **Post only**(仅发布) | 把你打好的消息加进聊天，但不触发回复。命令 `/send <message>` 效果相同。 |
| **Guide reply**(引导回复) | 把你打好的文字当作 `/guided` 方向说明发出去。 |
| **代写** | 以输入的文字为方向说明，生成用户角色一方的回复。遵循 **结果去向**；Roleplay 中旁边的另一个操作执行相反行为（**代写为草稿** 或 **代写并发布**）。在 Conversation 聊天中隐藏。 |

只开启一个操作时，它的按钮就在 **Send** 旁边。开启多个时，它们会收进一个三点按钮（**Quick replies**），点它会打开一个菜单。

### 自定义快捷回复

自定义快捷回复是自己添加的按钮，用来发送固定文本：一条消息、`{{random}}` 这样的宏，或 `/continue` 这样的斜杠命令。

1. 打开 **Settings → General → Input & editing**，开启 **Quick replies**。
2. 在 **Custom quick replies**(自定义快捷回复) 下点击 **Add**(添加)。
3. 在 **Button label**(按钮标签) 里输入按钮名称。
4. 在下面的文本框（**Message, macro, or /slash command to send**(要发送的消息、宏或 /斜杠命令)）里输入它要发送的内容。
5. 可选：点击图标按钮（**Choose quick reply icon**(选择快捷回复图标)），挑选一个 Emoji。

按钮会出现在 Conversation 和 Roleplay 聊天中 **Send** 旁边的快捷回复菜单里。点击后，会用它的文本替换消息框中已输入的内容并发送。文本框为空的条目不会显示在菜单中。没有标签时，按钮会使用文本开头的部分。要移除一个按钮，点击 **Remove quick reply**(移除快捷回复)（垃圾桶按钮）。

## 相关指南

- [斜杠命令](slash-commands.md)：所有命令，包括 `/guided`、`/impersonate` 和 `/send`。
- [发送消息与流式输出](sending-and-streaming.md)：消息框、加号菜单和回复的接收方式。
- [消息操作](messages.md)：重新生成、备选回复与继续生成。
- [用户角色](../characters/personas.md)：Impersonate 代写时使用的用户角色。
