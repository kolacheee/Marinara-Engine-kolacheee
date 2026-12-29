# 从 SillyTavern 转过来

在 SillyTavern 用过的大多数功能，Marinara Engine（下文简称 Marinara）都有，只是有些名称不同。在表格中找到熟悉的词，再点击 **Show me**(带我看看) 打开应用里的对应位置，或点击名称阅读指南。

也可以把 SillyTavern 的用词输入搜索框（**Ctrl+K**，手机上点击标题）。“chat completion preset”、“world info”、“regex”和“author's note”都能找到 Marinara 中的对应功能。

要迁移角色、聊天、预设和 World Info，见[从 SillyTavern 导入](importing-from-sillytavern.md)。聊天会保留消息日期、作者备注、用户角色、聊天变量和推理内容，预设会保留采样设置，世界书也会保持与原来所属角色和用户角色的关联。

## 相同功能，Marinara 的名称

| SillyTavern 中的名称 | Marinara 中的名称 | 位置 | |
| --- | --- | --- | --- |
| Chat Completion presets、AI Response Configuration（采样器） | [预设](../prompts/presets.md) | Library → **Presets**(预设)。温度、Top P/K、Min P 和惩罚项都在预设的 **Parameters**(参数) 里 | [带我看看](#show-presets) |
| Prompt Manager | [预设分区](../prompts/presets.md) | Library → **Presets**，打开预设 → **Prompt order**(提示词顺序) | [带我看看](#show-presets) |
| 保存的聊天方案、chat defaults | [聊天方案](../chats/settings-profiles.md) | Library → **Chat setups**(聊天方案)，或 New Roleplay → **Use a chat setup**(使用聊天方案) | [带我看看](#show-settingsProfiles) |
| World Info、World Book | [世界书](../lorebooks/overview.md) | Library → **Lorebooks**(世界书) | [带我看看](#show-lorebooks) |
| Author's Note | [作者备注](../roleplay/getting-started.md#authors-notes) | 聊天设置 → **作者注释** | [带我看看](#show-authorsNotes) |
| Regex | [正则脚本](../extending/regex-scripts.md) | Library → **Regex scripts**(正则脚本) | [带我看看](#show-regexScripts) |
| 群聊 | [群聊](../chats/group-chats.md) | 向聊天添加两个或更多角色 | [带我看看](#show-groupChats) |
| 角色卡、备选开场白 | [角色卡](../characters/import-export.md) | Library → **Characters**(角色) → **Import**(导入)。备选开场白会成为首条消息的备选回复 | |
| Quick Replies | [快捷回复与斜杠命令](../chats/guided-and-impersonate.md) | Settings → **Chatting**(聊天) → **Message box**(消息输入框) → **Quick replies**(快捷回复)（默认开启），或输入 `/` | [带我看看](#show-quickReplies) |
| Extensions(Summarize、Image Generation…) | [智能体](../agents/agents-overview.md) | Library → **Agents**(智能体)，然后按聊天开启 | [带我看看](#show-agents) |
| Summarize、Vector Storage | [记忆功能与摘要](../agents/memory.md) | Chat settings → **Memory Recall**(记忆功能) | [带我看看](#show-memory) |
| Data Bank | [知识来源](../agents/knowledge-sources.md) | 资料库 → **智能体** → **知识检索**或**知识路由器**，然后按聊天开启（Roleplay） | [带我看看](#show-knowledgeSources) |
| API Connections、Connection Profiles | [连接](../connections/connecting-to-a-provider.md) | Library → **Connections**(连接) | [带我看看](#show-connections) |
| Prompt Itemization | [查看提示词](../chats/peek-prompt.md) | 最新的 AI 回复 → **⋯** → **Peek prompt**(查看提示词) | [带我看看](#show-peekPrompt) |
| AIO Prompt Viewer 扩展 | [AIO](../prompts/prompt-viewer.md) | 顶栏的 **AIO** 按钮（🥞），或搜索 `aio` | |
| Checkpoints、branches | [分支](../chats/branches.md) | 一条消息 → **Branch from here**(从此处创建分支) | [带我看看](#show-branches) |
| Swipes、reroll | [备选回复](../chats/messages.md) | 回复下方的箭头，或在触屏上滑动 | [带我看看](#show-swipes) |
| Persona Management | [用户角色](../characters/personas.md) | Library → **Personas**(用户角色) | [带我看看](#show-personas) |
| UI Themes、Custom CSS | [主题与 CSS 主题](../appearance/custom-css-themes.md) | Settings → **Appearance**(外观) | [带我看看](#show-themes) |

**Show me** 会在可以时打开页面或开始对应步骤。对于聊天内的功能（查看提示词、记忆功能），要先打开一个聊天；否则会打开指南。 对于作者备注，它会打开指南，其中说明了在聊天设置里的具体位置。

要在发送之前查看整个提示词，并直接编辑其中任一部分，打开 **AIO**（顶栏的 🥞 按钮）。见 [AIO：一体化提示词查看器](../prompts/prompt-viewer.md)。

## 用法不同的地方

- **预设。** 预设会以页面形式打开。左侧的 **Overview**(概览)、**Mode prompts**(模式提示词)、**Variables**(变量)、**Parameters**(参数) 和 **Regex**(正则) 包含预设的设置；下方的 **Prompt order** 列出各个分区，类似 SillyTavern 的 Prompt Manager。
- **没有指令模板或上下文模板。** Marinara 发送聊天消息，由模型服务器套用模型自己的模板，因此没有对应 SillyTavern **Advanced Formatting**(高级格式设置) 的选项。预设分区代替了故事字符串。
- **采样器。** 预设的设置是使用它的聊天的初始值。连接或聊天里设置的值优先。最大回复长度和上下文大小由连接设置。这里没有 Top A 和重复惩罚的对应设置。
- **作者备注。** 它会按 SillyTavern 的计数方式，每隔 N 条消息按指定深度放入聊天。角色设为**系统**、**后处理消息**设为**Merge same-role messages**(合并同角色消息)（默认值）时，它会加入落点前的那条消息里一起发送，无论那条消息来自你还是 AI。角色设为**用户**或**助手**时，则会加入该深度处的用户消息或角色消息，而不是另起一条消息。**查看提示词**会标出它的位置。
- **群聊。** Roleplay 默认由一个旁白为所有角色发声，这样消耗的 Token 更少。要像 SillyTavern 一样让每个角色轮流回复，打开 Chat settings → **群聊**，切换模式。从 SillyTavern 导入的群聊已经使用 **Individual**(单独) 模式。
- **按键。** Roleplay 中按 Enter 换行，按 **Ctrl+Enter** 发送。Conversation 和 Game 中按 Enter 发送。要按模式更改这一行为，使用 Settings → **Chatting** → **Message box** 中的 **Send on Enter**(按 Enter 发送)。只有在同一选项卡开启 **Left/Right Arrow move between swipes**(左右方向键切换候选回复)，方向键才会切换备选回复。 对应开关位于**编辑与备选回复**下。想一键使用 SillyTavern 的按键，开启 Settings → **Chatting** → **Message box** 中的**使用 SillyTavern 按键**即可（也可以在设置中或用 **Ctrl+K** 搜索“SillyTavern keys”）。它会同时开启这两项；关闭后，两项都恢复默认值。文件夹导入也提供相同选项（见[导入 SillyTavern 文件夹](importing-from-sillytavern.md#import-a-sillytavern-folder)）。
- **快捷回复。** 这里指 **Send**(发送) 旁边的一键操作：**Post only**(仅发送)、**Guide reply**(引导回复) 和 **Impersonate**(代写)，Roleplay 中还有第四项 **Impersonate as draft**(代写为草稿)（或 **Impersonate and post**(代写并发布)，取决于 **Impersonate** 没有执行哪一种操作）。它们默认开启，位于 **Send** 旁的三点按钮里。要隐藏它们或选择显示哪些操作，使用 Settings → **Chatting** → **Message box** 中的 **Quick replies**。在 **Custom quick replies**(自定义快捷回复) 下，点击 **Add**(添加) 可以创建自己的按钮，发送固定消息、宏或斜杠命令。SillyTavern 的 Quick Reply 集合不会导入。
- **World Info 设置。** SillyTavern 将扫描深度、递归和预算放在全局 World Info 设置里。这里每本世界书都有自己的设置。导入文件夹会把 SillyTavern 的设置复制到导入的世界书中。单个 World Info 文件的扫描深度会设为 2，递归扫描默认关闭，除非其中的条目使用了递归开关；导入结果会说明具体情况。
- **角色正则。** 卡片的正则脚本仍只对该角色生效。包含该角色的聊天默认将 **限定范围的正则脚本** 设为 **Exclusive**(独占)，除非预设或保存的聊天布局选择了其他模式。这样脚本只会修改该角色的消息，与 SillyTavern 一样。见[正则脚本](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting)。
- **默认正则。** 每次安装都带有全局脚本 **Clean HTML (Outgoing Prompt)**(清理 HTML（发送的提示词）)，会从发送给 AI 的内容中移除 HTML。消息显示时仍保留 HTML。对于用 HTML 排版的角色卡（Chub 上很常见），发给 AI 的只有去掉 HTML 后的文字。如果角色卡需要 AI 看到 HTML，就在 Library → **Regex scripts** 中关闭这个脚本。
- **三种聊天模式。** Marinara 将聊天分为 **Conversation**(对话模式)（像私信一样发消息）、**Roleplay**(角色扮演)（带旁白的长场景）和 **Game**(游戏模式)（游戏主持人按规则管理一个世界）。每次新建聊天都会询问要选哪种，设置界面只显示该模式用到的内容。
- **开始聊天。** 新聊天会打开简短的设置流程。把常用设置保存为聊天方案，下次就只需一步：**Use a chat setup**，然后 **Apply & Start**(应用并开始)。为聊天方案加星，就能把它设为该模式新聊天的默认方案。
- **搜索能找到所有内容。** **Ctrl+K** 可以查找聊天、角色、设置和指南，运行命令，还能借助 Professor Mari 回答问题。
- **Professor Mari。** Marinara 的内置助手会回答应用相关问题，也能帮你制作角色、世界书和智能体。从主页打开她。

<a id="not-available-or-different"></a>

## 尚不支持或有所不同的功能

| SillyTavern 中的功能 | Marinara 中的情况 |
| --- | --- |
| STscript（管道、变量、闭包、`/run`） | 提供一组固定的[斜杠命令](../chats/slash-commands.md)，不支持串联或运行脚本。重复使用的文本可以用自定义快捷回复或宏。 |
| Logit bias | 尚不支持。 |
| CFG（无分类器引导） | 尚不支持。 |
| 文本补全 API、指令模板和上下文模板 | 仅支持聊天补全。本地服务器通过聊天端点处理请求，由端点套用模型自己的模板。 |
| 作者备注的位置 | 备注始终按其深度放入聊天。导入的备注会保留深度、频率和角色；如果 SillyTavern 将某个聊天的备注放在故事字符串之前或之后，导入结果会列出该聊天。 |
| 宏 | 常用宏的用法相同，例如 `{{char}}`、`{{user}}`、`{{random:a,b,c}}`、`{{random::a::b}}`、`{{pick}}`、`{{roll}}`、`{{setvar}}` 和 `{{getvar}}`，聊天变量也会随聊天导入。Marinara 没有的功能（例如 STscript）所用的宏没有对应项。完整列表见[提示词宏](../prompts/macros.md)。 |

## 相关指南

- [从 SillyTavern 导入](importing-from-sillytavern.md)
- [聊天方案](../chats/settings-profiles.md)
- [聊天设置](../chats/chat-settings.md)
