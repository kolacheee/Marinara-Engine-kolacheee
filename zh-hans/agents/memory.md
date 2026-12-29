# 记忆功能与聊天摘要

每个 AI 模型一次能读的文字量都有上限，这个上限叫上下文窗口。聊天一长，最早的消息就会掉出窗口，AI 也就忘了它们。Marinara Engine(下文简称 Marinara) 有好几种办法把这段历史找回来。本指南介绍如何开启每一种功能，以及它不起作用时怎么处理。

## 我该用哪种记忆功能？

先从 **Memory Recall**(记忆功能) 开始。它不需要额外设置，因为 **Marinara 自带的搜索**在你的电脑上运行（Lite 构建和 Android 除外）。聊天变得很长时，再加上摘要。

| 功能 | 作用 | 适用模式 |
| --- | --- | --- |
| **Memory Recall** | 从提示词里已放不下的较早消息中，搜索与你刚说的话相关的部分，并加回提示词。 | 所有模式 |
| **Summaries**(摘要)（Roleplay） | 用简短的回顾取代旧消息。 | Roleplay(角色扮演) |
| **Summaries**（Conversation） | 每天做一份摘要，再按周汇总。始终开启。 | Conversation(对话模式) |
| [**Advanced Memory Recall**](advanced-memory.md)(高级记忆功能) | 统一管理当前历史、场景摘要和召回的片段。可选，用来替代 Memory Recall。 | Roleplay 和 Game Mode(游戏模式) |

Memory Recall 和摘要各管各的，可以同时运行。Memory Recall 和 Advanced Memory Recall 则不能同时运行，所以在 **聊天设置 → 记忆召回** 中合为一个选项：**记忆**可以设为**关闭**、**简单**或**高级**。

- **简单**就是 Memory Recall：找回相关的旧消息并加入提示词。
- **高级**就是 Advanced Memory Recall：为长篇角色扮演建立和更新记忆。它只出现在 Roleplay 和 Game Mode 中。Conversation 聊天只提供**关闭**和**简单**。
- **关闭**则不召回任何内容。

切换模式会保留两种模式各自准备的记忆。Game Mode 有 Memory Recall，也可以选择开启 Advanced Memory Recall，见[在 Game Mode 中](advanced-memory.md#in-game-mode)。它没有自己的摘要功能。

可下载的 [Long-Term Memory](built-in-agents.md#long-term-memory) 和 [Memory Nag](built-in-agents.md#memory-nag) 智能体是独立的包，各有自己的记忆库。

## Memory Recall

Memory Recall 依靠嵌入。嵌入就是把一条消息的含义变成一串数字指纹。Marinara 把过去的消息分成一小组一小组存起来，每组叫一个记忆块。它拿你新消息的指纹去和已存的指纹比对，再把最接近的几个记忆块补进提示词。

### 开启 Memory Recall

1. 打开一个聊天，点击 **Chat settings**(聊天设置)。
2. 找到 **Memory Recall** 一节。
3. 把**记忆**设为**简单**。

这个设置按聊天分别保存。在 Conversation 聊天里，以及有活动场景的 Roleplay 或 Game 聊天里，它一开始是 **简单**。在其他聊天里，它一开始是 **关闭**。

当 **记忆** 不是 **简单** 时，Marinara 不会为聊天生成新的片段，除非聊天里有自定义智能体要读取它们。已有的记忆块会保留。选择 **简单** 后，Marinara 会在后台补上进度，把这段时间里写下的消息做成片段。你可以继续聊天。聊天很长时，这需要一点时间。如果你用某个连接来做嵌入，补进度时会把这些旧消息发送给对应的服务。

如果没有成功：Memory Recall 需要一个嵌入来源（见下一节）。如果你什么都没设，Marinara 会使用 **Marinara 自带的搜索**，所以多数人可以跳过那一节。另外确认 **Memory Recall** 一节确实出现了。有些容器构建版本叫 Marinara Lite，它们把这个功能完全关闭了。

<a id="set-the-embedding-source-optional"></a>

### 设置嵌入来源（可选）

Memory Recall 需要一个生成指纹的模型。如果你什么都不设，Marinara 会使用 **Marinara 自带的搜索**（见下文），对多数人来说这是最简单的办法。想改用某个服务，就在账号上设置，而不是在聊天设置里。

开始之前：你需要一个提供嵌入的连接。见[连接 AI 服务商](../connections/connecting-to-a-provider.md)。

1. 打开 **连接**，点击模型，打开 **编辑模型**。
2. 点击 **更多**，找到 **Semantic search (embeddings)**(语义搜索与嵌入)。
3. 填入嵌入模型名称，例如 `text-embedding-3-small`。
4. 可选：设置 **Embedding endpoint URL**(嵌入端点 URL)，更改地址。
5. 可选：用 **Embedding provider**(嵌入服务商) 借用另一个连接的密钥和地址。**Same as this provider**(与此服务商相同) 则使用这个连接自己的密钥和地址。

有些服务不提供嵌入。这时 Marinara 会请你另选一个专门的嵌入连接，比如 OpenAI 兼容连接、Google 或内置模型。

要在所有地方使用同一个来源，请在 **连接** 的 **任务** 选项卡里为 **嵌入** 任务选择它（**主模型** 下方的 **任务 ›**）。没有自己的嵌入模型的连接会使用它。连接自己的设置仍然优先。

既没有嵌入连接、也没有 **Embeddings** 默认值时，Marinara 会退回 **Marinara 自带的搜索**：首次需要时下载一次小模型，然后在你的电脑上运行，不需要 API 密钥。它不能在 Lite 构建或 Android 上运行。想获得更好的结果，尤其是使用英语以外的语言时，可以在**资料库 → 连接 → 本设备上 → 嵌入**下下载内置嵌入模型。它依靠下载 [Sidecar](../connections/local-model.md) 时安装的程序运行。

同一处设置也驱动世界书的语义搜索，所以设置一次就两边都能用。

### 查看和管理已存的记忆

1. 打开 **Chat settings → Memory Recall**。
2. 点击 **Access memories for this chat**。**Memories for This Chat** 窗口会打开。开启 Advanced Memory 时，查看器会留在 Roleplay 抽屉里。

窗口里显示已存记忆块的数量和大致的 Token(模型切分文本的最小单位) 数。每张记忆块卡片显示它的日期范围、消息条数、创建时间和状态。

| 状态 | 含义 |
| --- | --- |
| **Vectorized** | 指纹已经生成，可以参与搜索。 |
| **Waiting for vector** | 指纹还在生成中。 |
| **Embedding unavailable** | 没有可用的嵌入来源，指纹生成不了。 |

工具栏上有导出、导入、重建和清空记忆的图标。

- 记忆块的垃圾桶图标会打开 **Forget Memory**，点击 **Forget** 确认。
- 清空全部的图标会打开 **Clear Memories**，点击 **Clear** 确认。这只会清掉回忆用的记忆，不会删除聊天消息。
- 刷新图标会用当前的消息重建全部记忆块。换过嵌入模型之后就用它。
- 导出会保存一个 `.marinara.json` 文件。导入接受 `.json` 或 `.marinara` 文件，并把内容合并进来。

<a id="what-memory-recall-adds"></a>

### Memory Recall 会添加什么

Memory Recall 只会找回提示词里已放不下的消息。整个聊天都能装进上下文窗口时，它不会添加任何内容，因为 AI 已经能读到每条消息。等到为了让提示词装得下而省略了较早的消息，记忆功能才会搜索这些消息。

- 只有一个记忆块里的所有消息都不在提示词中时，才会回忆这个块。
- 召回的记忆也占空间。加入记忆时，原本还能装下的最早几条消息可能会被省略，以腾出空间。记忆功能也能找回这些消息。
- 被 **Context message limit**(上下文消息上限) 排除的消息也算作不在提示词中。
- 从其他聊天导入的记忆随时都可以被回忆。

要让记忆功能选择任意较早消息，开启 **Recall from the whole chat**(从整个聊天中回忆)；**记忆**设为**简单**时，它会显示在下方。这样，记忆往往会重复提示词里已有的消息。这些重复内容会消耗 Token；而且记忆放在聊天历史前面，每回合都会变化，所以服务商的提示词缓存无法复用聊天历史。

召回的记忆会紧挨着聊天历史之前插入。要自行安排位置，在聊天的预设里添加一个 **Memory Recall** 标记。见[为提示词缓存安排小节顺序](../prompts/presets.md#order-sections-for-prompt-caching)。在 Conversation 提示词里，用 `{{memories}}` 宏放置这些记忆。

[查看提示词](../chats/peek-prompt.md)里的实时预览不会运行 Memory Recall。开启记忆功能时，预览列出的历史消息可能比实际回复收到的更多。

### Memory Recall 的行为细节

- 当 **记忆** 为 **简单** 时，Marinara 会在每次回复后于后台生成片段。其他情况下，只有聊天用到了同时具备 **Vectors/embeddings** 和 **召回的记忆** 来源的[自定义智能体](custom-agents.md)，才会生成。
- 至少要有 5 条新消息，才会生成一个记忆块。
- 关系不够近的匹配会被跳过，所以哪怕已经存了记忆，回忆也可能什么都找不到。提示词里只有一小部分留给回忆到的记忆。
- 换过嵌入模型之后，旧记忆块就对不上了，重建它们。
- 删掉一个聊天的消息，它的记忆块也会一起删除。

<a id="summaries-in-roleplay"></a>

## Roleplay 中的摘要

在 Roleplay 中，**Summaries** 区域把较早的消息压缩成简短的回顾，也就是摘要条目。每个条目既可以让 AI 写，也可以自己写，还能单独开关。

打开 **聊天设置**，展开 **世界书** 下方的 **摘要**。在电脑上可以把它弹出为独立窗口。见[把分区弹出为独立窗口](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window)。

### 新建摘要条目

1. 在 **Summary scope** 下选 **Last** 摘要最近的消息，或者选 **Range** 指定一段消息范围。
2. 点击 **Generate** 让 AI 写一条条目，或者点击 **Write** 自己写。

每个条目显示标题、来源范围或消息条数、时间段（如有），以及预估的 Token 数。时间段说明条目发生在故事中的何时，例如“第 3 天，晚上”。摘要提示词要求时间段时，AI 会填写；内置提示词就有这个要求。也可以在 **Edit** 中设置。条目可以启用或禁用、展开，也可以点 **Edit** 修改或点 **Delete** 删除。**Show Inactive** 和 **Hide Inactive** 决定列表显示哪些条目。**Activate All** 和 **Deactivate All** 一次切换所有条目。

要一次更改多个条目，就勾选它们（在电脑上，按住 Shift 点击可以选中一段范围），然后用 **Enable selected**(启用所选) 或 **Disable selected**(禁用所选)。

如果开启了 **Review agent outputs**(审核智能体输出)，AI 写的摘要要等你批准。见[智能体审批与 Agent Suite](approvals-and-agent-suite.md)。

### Automatic Summaries

**Automatic Summaries** 面板会在你聊天时让摘要保持最新。

1. 开启 **Enabled**。
2. 用 **Every** 设置两次摘要之间间隔多少条消息（包括你的消息和 AI 的消息）。默认 5，范围 1 到 200。
3. 用 **Read behind**(回读消息) 设置摘要要等待多少条最新 AI 回复。默认 1：最新回复会等下一条回复到来后才被摘要，因此切换其备选回复不会改变摘要已覆盖的回复。0 表示包含最新回复。范围是 0 到 20。
4. 可选：点击 **Summarize older messages**(为较早的消息生成摘要)，给从来没做过摘要的旧聊天补上摘要。运行时会显示进度条。想提前停下就点 **Stop**。

每份自动摘要只覆盖尚未被任何摘要覆盖的消息。计数从所有摘要覆盖的最新消息之后开始，因此执行 **Summarize older messages** 或自行创建摘要后，下一份自动摘要会等待 **Every** 条新消息。没有摘要的聊天中，第一份自动摘要只覆盖最新消息。其余消息用 **Summarize older messages** 处理。

**自动合并旧摘要** 默认关闭。开启后设置 **数量超过**（初始 10，范围 2–100）。当新的自动摘要使章节之外已开启的摘要超过这个数量时，除最新一条以外的所有摘要会用你的 **合并提示词** 合并成一个 **章节**。章节会按顺序保留旧条目所涵盖的消息，并在列表里显示 **章节** 标签。章节会按写成时的样子保留：之后的合并不会再动它们，所以早期事件不会被反复摘要而丢失细节。只有章节数量本身也超过同一阈值时，才合并最新章节以外的所有章节，因此要很长的聊天才会发生。操作在新摘要保存后立即运行，此时摘要区块本来就在改变，不会额外打断提示词缓存。合并失败时，条目保持原样。

### 摘要提示词、服务商与输出长度

- **Summary Prompt**：点击 **Edit** 修改 AI 使用的指示。点击 **Templates** 管理已保存的提示词，里面有 **New template**、**Duplicate**、**Edit** 和 **Delete**。模板是全局的：在某个 Roleplay 聊天里选用一个模板，所有 Roleplay 聊天的提示词都会跟着变。
- **Summary Provider**(摘要服务商)：写摘要的连接。它优先使用你的默认智能体连接，其次是聊天自己的连接。
- **Maximum output size**：一条摘要最长多少。默认 4096 个 Token，范围 1 到 32768。

### 上下文来源

选择摘要模型除了提示词和待摘要消息之外还会收到什么，选法与智能体的上下文来源相同。每次摘要请求也会列出聊天中所有角色的名称，包括当前场景中不在场的角色，让摘要使用正确的名字。这适用于 **Generate**、**Range**、**Backfill** 和 Automatic Summaries；**Combine** 不会收到这些内容。

- **Characters**(角色)：聊天中每个角色的角色卡。**Public Face**(公开形象) 只发送每个角色的名字和 Public Face。默认开启，设为 **Public Face**。
- **Persona**(用户角色)：你的用户角色的角色卡，可选 **Public Face** 或 **Full card**(完整角色卡)。默认开启，设为 **Public Face**。
- **Tracker data**(追踪器数据)：待摘要的最后一条消息时的追踪器，或仅选定的部分，加上这些消息中发生过变化的日期、时间和地点。默认关闭。
- **Lorebook entries**(世界书条目)：常驻条目，以及关键词出现在待摘要消息任意位置的条目，不受世界书扫描深度限制。默认关闭。
- **Author notes**(作者注释)：聊天当前的作者注释。默认关闭。

与下方显示选项一样，这些设置适用于所有 Roleplay 聊天，直到你在某个聊天里修改。之后，**Save as default**(保存为默认值) 会将该聊天的选择设为默认值，**Reset**(重置) 则恢复默认值。

### 显示选项

- **Summary headers & present range**：在回复提示词中为每个条目标上消息范围、时间段和标题，例如 `Messages #40–#55 · Day 3 — The harbor`，并说明提示词完整发送了哪些消息。这一行放在最新消息之前的 `<context>` 块中，与追踪器数据放在一起，因为它随每条消息变化。默认关闭。它适用于所有 Roleplay 聊天，除非在某个聊天中修改。之后，**Save as default** 会将该聊天的选择设为默认值，**Reset** 则恢复默认值。
- **Private notes**(私人备注)：让摘要保留只有部分角色知道的事实。默认关闭，**Save as default** 和 **Reset** 的用法同上。见[私人备注](#private-notes)。
- **Hide summarised messages**：一旦有摘要覆盖了原始消息，就把它们隐藏。默认关闭。
- **Recent message tail**：即使开启了隐藏，也保留这么多条最新消息可见。默认 10。从 0 起的任何整数都可以。设成 0 会隐藏整批被摘要的消息。数值越大，提示词越长，费用也越高。
- **Collapse hidden messages**：改变被隐藏的消息在聊天记录里的样子。

最新消息尾部会限制已被摘要的消息。已被摘要、且比尾部更早的消息会立刻从提示词中去掉，哪怕下一次摘要还没有把它隐藏。还没有任何摘要覆盖的较早消息仍会发送，因为去掉它就会丢失这部分内容。出现这类消息时，Summaries 会在 **Recent message tail** 下显示有多少条。点击 **Summarize older messages**，为它们生成摘要。

开启 **Drop old messages in steps** 后（Chat settings → Advanced parameters），尾部会从摘要覆盖的最新消息往前计数，而不是从最新消息开始。这样，被摘要的消息只在保存新摘要的回合才离开提示词，两次摘要之间聊天历史的开头保持不变，提示词缓存可以继续复用。见[分批移除旧消息](../prompts/generation-parameters.md#drop-old-messages-in-steps)。

<a id="private-notes"></a>

### 私人备注

有些事实只有部分角色知道：秘密、只有说谎者知道的谎言，或其他角色错过的场景。开启 **Private notes** 后，摘要模型可以把这些事实作为私人备注加入条目，每条备注都指明知情角色。备注使用角色名字；与聊天中任何角色都不匹配的名字会被丢弃，没有任何已知名字的备注也会一并丢弃。

在回复提示词中，每个角色只能看到指明了自己的备注。备注排在共享摘要文本之后，每组角色一个区块，例如 `[Known only to Kaito: Kaito took the key from the desk.]`。在合并回复的群聊里，一起回复的角色共用一个提示词：每个区块只出现一次，并标明它涉及的角色，同时告诉模型谁知道这件事，而不是只展示给这些角色看。备注按角色名字生效，所以同名的两个角色共享备注。收到聊天摘要的智能体、Advanced Memory 和摘要的嵌入都看不到私密备注。会修改回复提示词的智能体，读到的就是该提示词的原样，备注也包含在内。

开启 **Private notes** 时，**Summary Prompt** 卡片会出现 **Private notes** 选项卡。其中的提示词告诉摘要模型哪些内容属于私人信息，以及如何撰写备注。内置提示词要求用第三人称记录事实，并在能体现说话方式时附上一句角色实际说过的短句，以便以后模仿其语气。选择 **Edit** 可直接修改提示词，例如让每个角色保留第一人称回忆；只有一个角色的聊天也能这样用。**Reset to default** 会恢复内置提示词。应用会在提示词后添加回复格式，因此编辑不会破坏备注的读取方式。这个提示词适用于所有聊天，但不会加入 Long-term memory 的导入提示词。

展开条目就能读到它的备注。在 **Edit** 中可以修改备注文本、选择谁知道它、用 **Add private note** 添加备注，或者删除备注。条目可以只有备注、没有摘要文本。

合并条目时，只有摘要文本会被压缩。备注会原样保留，每条都标上来源条目，例如 `Messages #12–#20 — The harbor`。合计超过 50 条备注的条目不能合并；请先删掉一些备注。

关闭 **Private notes** 只会停止生成新备注。已保存的备注仍留在条目里，并继续送到对应角色那里；要移除它们，请在 **Edit** 中删除。开启 Advanced Memory 后，回复通过 Advanced Memory 获得摘要，而它只使用摘要的共享文本，所以任何角色都不会收到私密备注。

<a id="semantic-retrieval"></a>

### 语义检索

长聊天会积累许多摘要。开启 **Semantic retrieval**(语义检索) 后，回复会保留最新摘要，只召回与当前情况匹配的旧摘要，而不会全部发送。它需要嵌入来源，与 Memory Recall 使用同一个来源（见[设置嵌入来源](#set-the-embedding-source-optional)）。开启 Advanced Memory 时，由 Advanced Memory 负责摘要召回，不使用这个设置。

- **Recent summaries** 始终保留。
- **Older summaries** 设置一次回复最多可召回多少份旧摘要。
- **Relevance threshold** 会排除匹配度太低的召回摘要。

回复会在预设的 **Chat Summary** 区域收到两类摘要，召回的摘要在前。要把召回摘要放到其他位置，例如聊天历史之后，在预设中添加 **Older Summaries** 标记。见[用 Older Summaries 移动召回摘要](../prompts/presets.md#move-recalled-summaries-with-older-summaries)。

为了将摘要与聊天内容比较，Marinara 会把每份摘要转换为向量（嵌入），并随聊天保存。开启 Semantic retrieval 期间，每份摘要保存或编辑后不久都会生成向量，无论是手写、Automatic Summary 生成，还是补处理或合并生成。滑块下方的 Chat Summary 会显示已有向量的摘要数量，例如 `12/15 summaries vectorized`，以及生成向量的嵌入模型：

- **Vectorize N missing** 立即生成缺失的向量。在已有摘要的聊天中开启 Semantic retrieval 后可以使用。
- **Re-vectorize all**(全部重新向量化) 重新生成所有向量。更换嵌入模型后使用。

<a id="see-which-summaries-a-reply-used"></a>

### 查看回复使用了哪些摘要

**Chat settings** 中的 **Active context** 会在 **Chat Summary** 下列出最新回复使用的摘要，就像列出世界书条目一样。计数行显示摘要数量及其大致 Token 数。顶部列表中的 **Chat Summary** 可以打开 Chat Summary 面板。

- **RECALLED**：Semantic retrieval 召回的旧摘要，附有匹配分数，例如 `Vector 0.312`。
- **RECENT**：最新摘要之一，Semantic retrieval 始终保留它们。
- **ALWAYS**：因为 Semantic retrieval 关闭，或虽已开启但无法选择（例如没有嵌入来源）而发送的摘要。

召回摘要在前，近期摘要在后。每行显示覆盖的消息，例如 `#12–#40`，并为私人备注对应的每组角色显示一行 `Known only to …`。选择一行即可阅读文本和备注。**Open** 会在 Chat Summary 面板中打开该条目。

旧版 Marinara 写出的回复没有这种记录。在下一条回复之前，Active Context 会显示每次回复都会收到的摘要，并将列表标为估算；召回摘要会在那次回复后出现。开启 Advanced Memory 时，Active Context 只显示一行说明，而不列出条目，因为每次回复收到什么由 Advanced Memory 决定。

<a id="when-messages-change"></a>

### 消息发生变化时

每个摘要条目都会记录其覆盖消息的文本。编辑这些消息之一、切换到另一个备选回复或删除消息时，条目会显示 **Messages changed**(消息已更改)。隐藏或显示消息不算变化。在加入这项功能之前写出的条目，会在 Chat Summary 首次检查时开始跟踪，因此此前的编辑不会显示。

有标记的条目提供两个按钮，选择之前不会发生任何变化：

- **Re-summarize**(重新生成摘要)：使用当前 **Summary Prompt** 和上下文来源，根据条目覆盖的消息（包括它隐藏的消息）重新撰写条目。你手动对 AI 隐藏的消息仍会排除，条目也不再覆盖它。条目在列表中的位置、开关状态以及它隐藏的消息都会保留。如果手动编辑过条目，Chat Summary 会先询问，因为这些编辑会被替换。对于开始跟踪前写出的条目也会询问，因为无法判断是否编辑过。开启 **Private notes** 时，新备注会替换旧备注；关闭时，条目保留原备注。覆盖超过 500 条消息的条目无法重新生成摘要。
- **Keep as is**(保持原样)：保留文本并清除标记，直到消息再次变化。

合并有标记的条目后，合并条目也会带有标记。开启 Advanced Memory 时，条目不会被标记：Advanced Memory 会自行更新摘要。

### 删除消息

删除消息也会更新摘要条目，无论消息是否移入 **回收站** 选项卡：

- 一个条目覆盖的消息全部被删除时，该条目也会一起删除。
- 删除聊天末尾的消息时，凡是覆盖其中任一消息的条目也会删除，就像 **从此处创建分支** 会排除这些条目一样。在 **最近** 下用 **编写** 手写的条目不覆盖任何消息，因此会保留。
- 一个条目覆盖的消息只有部分被删除、其余仍保留时，条目保持原样，并显示 **Messages changed**。见[消息发生变化时](#when-messages-change)。

被删除条目隐藏的剩余消息会重新显示，就像手动删除该条目时一样。从 **回收站** 选项卡恢复消息不会恢复它们的条目。

### 合并回复的群聊

在合并回复的群聊里，一条回复替所有角色发言。条目中为特定角色撰写的部分，例如 `{{#if char == "Kaito"}}…{{/if}}`，会为它适用的每个角色保留，并标明哪些角色知道，例如“known only to Kaito”。只有 Advanced Memory 的 **Narrator**(旁白) 才能看到的部分仍会排除在外。在角色逐个回复的群聊和单角色聊天里，每个角色照常读取这些条目，旁白则读取每个部分。

## Conversation 中的摘要

Conversation 聊天会给每个自然日做一份摘要，再把已经结束的整周合并成一份周摘要。之后提示词里只有各周的周摘要、本周的日摘要和今天的消息。这个功能自动运行，无法关闭。

### 编辑摘要

1. 打开一个 Conversation 聊天，点击 **Chat settings**。
2. 找到 **Summaries**。
3. 点击 **Edit summaries**。

窗口里先列出各周，再列出还没并入某一周的日期。展开一个条目，就能编辑它的 **Summary** 文本和 **Key Details** 各行。

### 设置一天何时结束

- **Day rollover hour**：对摘要来说新的一天从几点开始。默认 4 AM，可以选 12 AM 到 11 AM 之间的任意整点。在这个时刻之前的消息算作前一天。挑一个你不在聊天的时间。如果已经有摘要之后再改它，Marinara 会提醒你较早的摘要用的是之前的时刻。
- **Recent message tail**：今天最新的多少条消息在被摘要后仍逐字保留。默认 10。数值越大，提示词越长，费用也越高。

### 补上缺失的日期

有时某一天会缺少摘要，比如导入一个旧聊天之后。窗口里的 **Missing Summaries** 面板有一个 **Backfill** 按钮，一次最多重试最近 14 天。换掉摘要模型不会重写已有的日条目或周条目。

## Advanced Memory Recall(Roleplay 和 Game Mode)

<a id="fixing-memory-problems"></a>
<a id="optional-decision-model"></a>
<a id="deciding-who-sees-new-messages"></a>
<a id="turn-it-on"></a>
<a id="settings"></a>
<a id="prepare-existing-history"></a>
<a id="re-scan-scenes"></a>
<a id="character-recollections"></a>
<a id="in-game-mode"></a>
<a id="advanced-memory-reference"></a>
<a id="how-scenes-are-detected-and-summarized"></a>
<a id="the-live-window-and-the-budget"></a>
<a id="what-recall-returns"></a>
<a id="access-memories-for-this-chat"></a>
<a id="who-can-read-a-scene"></a>
<a id="how-decision-recall-works"></a>
<a id="preset-placement"></a>
<a id="limits"></a>

Advanced Memory Recall 是一个可选模式，会一起管理当前历史窗口、连续性摘要和旧片段。它把聊天分成一个个场景，为每个结束的场景写摘要，并在每次回复时召回相关的场景和原文消息。它不依赖 Agents 总开关，也不需要下载任何智能体。设置步骤、各项设置和参考说明已移到独立指南，见 [Advanced Memory Recall](advanced-memory.md)。也可以直接跳到[修复记忆问题](advanced-memory.md#fixing-memory-problems)、[可选的 Decision 模型](advanced-memory.md#optional-decision-model)或[决定谁能看到新消息](advanced-memory.md#deciding-who-sees-new-messages)。工作原理见 [Advanced Memory 参考](advanced-memory.md#advanced-memory-reference)。

<a id="troubleshooting"></a>

## 故障排查

| 问题 | 解决办法 |
| --- | --- |
| Memory Recall 什么都回忆不出来 | 确认嵌入来源已经配好。如果记忆块显示 **Embedding unavailable**，就设置一个 **Semantic search (embeddings)** 模型，或者使用内置模型。见[Sidecar 设置](../connections/local-model.md)。 |
| 记忆块显示 **Waiting for vector** | 稍等一会儿。当 **记忆** 为 **简单** 时，指纹会在回复之后生成。 |
| 好像没有相关内容 | 回忆只会补进密切相关的记忆。什么都不加是正常的。 |
| 聊天较短时 Memory Recall 不添加任何内容 | 这是正常的。记忆功能只会添加上下文窗口里已放不下的消息。见 [Memory Recall 会添加什么](#what-memory-recall-adds)。 |
| 换了嵌入模型后回忆变差了 | 在 **Memories for This Chat** 中使用重建图标。 |
| 摘要生成不出来 | 聊天需要一个可用的文本连接。Roleplay 的 **Summaries** 使用 **Summary Provider**。一个都不可用时，生成会被跳过。 |
| AI 摘要一直不出现 | **Review agent outputs** 可能在等你批准。 |
| 某条摘要卡住了 | 失败的摘要会在延迟后重试。运行 **Summarize older messages**(Roleplay) 或 **Backfill**(Conversation)。 |

其他问题见 [Marinara Engine 故障排查](../TROUBLESHOOTING.md)。

## 相关指南

- [Sidecar 设置](../connections/local-model.md)
- [连接 AI 服务商](../connections/connecting-to-a-provider.md)
- [Conversation 模式：入门](../conversation/getting-started.md)
- [Roleplay 模式：入门](../roleplay/getting-started.md)
- [Marinara Engine 故障排查](../TROUBLESHOOTING.md)
