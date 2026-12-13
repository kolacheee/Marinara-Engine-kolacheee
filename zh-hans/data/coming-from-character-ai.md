# 从 Character.AI 或 JanitorAI 转过来

Marinara Engine（下文简称 Marinara）和 Character.AI、JanitorAI 一样，都能让你和角色聊天。最大的区别在于由谁运行。Character.AI 和 JanitorAI 是网站，会替你运行一切；Marinara 则是自己运行的应用，由你选择生成回复的 AI 模型。

## 有什么不同

- **自己运行。** Marinara 运行在自己的电脑上（也可以是自己配置的手机、服务器或家用设备）。角色和聊天都保存在那里，而不是某家公司的网站上。见[数据存放在哪里](where-data-is-stored.md)。
- **自己接入模型。** 除了 Sidecar（见下文），Marinara 本身不提供 AI 模型。你需要把它连接到 AI 服务，通常使用 API 密钥（服务商提供的一串保密代码，让 Marinara 可以使用你的账号）。JanitorAI 用户可能更熟悉“使用代理”或“API 设置”这些说法。见[连接 AI 服务商](../connections/connecting-to-a-provider.md)。
- **可能花钱，也可以免费。** Marinara 本身免费。大多数 AI 服务按用量收费，价格取决于模型。可以通过以下方式免费开始：
  - **OpenRouter** 有免费模型。在 `openrouter.ai` 注册账号，再到 **Connections**(连接) 中添加密钥。
  - **AI Horde** 提供志愿者共享的免费聊天模型，因此回复可能较慢。见 [AI Horde](../connections/providers-reference.md#ai-horde)。
  - **Sidecar** 是内置模型，运行在 Marinara 所在的电脑上。它不需要账号，但规模小，速度也比大型服务慢。见 [Sidecar 设置](../connections/local-model.md)。
- **自己定内容规则。** 开始角色扮演时，可以选择 **Content**(内容尺度)：**NSFW** 或 **SFW**。模型愿意写什么，也取决于所选的 AI 服务和模型。
- **设置更多，也更自由。** 提示词、预设、世界书和智能体都可以自己编辑。刚开始可以先不管它们，默认设置就能用。

刚接触 AI 聊天？[AI 基础](../home/ai-basics.md)用通俗的话解释了模型、Token 和上下文。

## 角色从哪里来

- **在线浏览。** 打开 **Library**(资料库)，再打开 **Characters**(角色)，点击 **Browse online**(在线浏览)，就能在 Marinara 内搜索公开角色网站。第一个来源是 **ChubAI**。**JannyAI** 收录 JanitorAI 的角色，所以大多数 JanitorAI 角色都能在那里找到并导入。点击角色，再点 **Import**(导入)。也可以把 Chub 或 JannyAI 的角色链接粘贴到搜索框，直接打开对应卡片。还没有角色时，首页的 **Browse online characters**(浏览在线角色) 会打开同一个页面。见[角色卡浏览器](../characters/bot-browser.md)。
- **导入角色卡文件。** 如果有角色卡文件（`.png`、`.json` 或 `.charx`），点击 **Characters** 页面上的 **Import**。Chub、JannyAI、SillyTavern 等应用的角色卡都能用。见[导入和导出角色卡](../characters/import-export.md)。
- **自己制作。** 点击 **New character**(新建角色)，也可以请内置助手 Professor Mari 一起编写。Character.AI 不支持将角色下载为卡片文件，所以要迁移那里的角色，可以把开场白和描述复制到新角色中。见[创建和编辑角色](../characters/creating-and-editing-characters.md)。

## 你的用户角色

用户角色是代表你自己的卡片，包含名字和描述，就像 Character.AI 或 JanitorAI 中的 persona。在 **Library → Personas → New persona**(资料库 → 人设 → 新建用户角色) 中创建一张，再在开始聊天时选择它。见[用户角色](../characters/personas.md)。

## 两种聊天方式：Conversation 和 Roleplay

Marinara 有两种日常聊天模式（还有第三种 Game Mode(游戏模式)，由 AI 游戏主持人带你玩游戏）：

- **Conversation**(对话) 像发短信一样。消息简短，按 <kbd>Enter</kbd> 发送，角色甚至可以主动给你发消息。它不使用角色的开场白。见 [Conversation 模式：入门](../conversation/getting-started.md)。
- **Roleplay**(角色扮演) 最接近 Character.AI 或 JanitorAI 的聊天：回复更长，带有旁白，聊天会以角色的开场白开始。按 <kbd>Enter</kbd> 换行，按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd> 发送。见 [Roleplay 模式：入门](../roleplay/getting-started.md)。

这两种模式都可以从首页开始。

## 重试、备选回复和编辑

- **备选回复。** 每条 AI 回复都可以有多个版本，称为备选回复（swipe）。用最新回复下方的箭头切换；越过最后一个版本，就会生成新的版本。手机上可以横向滑动回复。这就是熟悉的重新生成。
- **Regenerate**(重新生成) 会生成新的回复版本，同时保留旧版本。
- **Edit**(编辑) 可以修改任何消息，包括自己的和 AI 的。Roleplay 的铅笔按钮在消息上，Conversation 的则在消息的 **⋯** 菜单里。手机上长按消息即可。按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd> 保存修改。
- 同一位置还有 **Delete**(删除) 和 **Branch from here**(从此处创建分支)（从那里开始一个新聊天）。

见[消息操作：编辑、删除、备选回复、重新生成](../chats/messages.md)。

## 记忆

每个模型一次能读取的文字量都有限。聊天变长后，最早的消息会超出范围，角色就会“忘记”它们。Marinara 提供了几种应对方式：

- **Memory Recall**(记忆召回) 会找出与刚说的话相关的旧消息，重新加入上下文。可以先从这里开始。
- **Summaries**(摘要)（Roleplay 聊天设置中）会用简短摘要替换旧消息。
- **Lorebooks**(世界书) 保存 AI 应该始终知道的世界设定，在关键词出现时加入上下文。
- **Author's Notes**(作者注释)（Roleplay 聊天设置中）是 AI 每次回复都会读取的备注。

上下文窗口更大的模型也能记住更多内容。见[记忆功能与聊天摘要](../agents/memory.md)和[世界书概览](../lorebooks/overview.md)。

## 相关指南

- [连接 AI 服务商](../connections/connecting-to-a-provider.md)
- [角色卡浏览器](../characters/bot-browser.md)
- [从 SillyTavern 转过来](coming-from-sillytavern.md)
- [AI 基础](../home/ai-basics.md)
