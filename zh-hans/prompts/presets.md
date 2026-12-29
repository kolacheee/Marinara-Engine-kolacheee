# 预设编辑器与提示词管理器

预设是一份保存下来的提示词蓝图。提示词就是 Marinara 每次回复时发给模型的那段文字。预设决定里面放哪些内容、按什么顺序放：你的指令、角色卡、用户角色、聊天记录、世界书条目等等。用 **Preset Editor**(预设编辑器) 做一个预设，然后把它指派给聊天。

预设在 **Roleplay**(角色扮演) 聊天中从 Sections 组装完整提示词。**Conversation**(对话模式) 和 **Game**(游戏模式) 聊天也使用预设，但只用其中一段提示词文字：Conversation 提示词或 Game 提示词（编辑器中的 **Conversation Mode**(对话模式) 和 **Game Mode**(游戏模式) 输入框），以及 **Parameters**(参数)。开始 Conversation 时选择的 **Preset**(预设) 就是它。见 [Conversation 和 Game 聊天](#conversation-and-game-chats)。预设本身不需要 API 密钥，但要把提示词发出去，仍然需要一个能用的连接。见[连接 AI 服务商](../connections/connecting-to-a-provider.md)。

## 把预设指派给聊天

预设只有被聊天使用才会起作用。在 **Roleplay** 聊天里，可以在下面两个位置之一指定预设。要自己做一个，见[新建预设](#create-a-preset)。

从 **Presets**(预设) 面板：

1. 打开聊天。
2. 在 **Presets** 面板里找到一行预设。在电脑上，鼠标指向这一行才会显示它的按钮。
3. 点击对勾形状的 **Assign to chat**(指派给聊天) 按钮。对勾表示这个预设正在使用。再点一次就取消指派。

从 **聊天设置**：

1. 打开聊天，再打开 **聊天设置**。
2. 找到 **提示词预设**，从下拉菜单里选一个预设。

如果预设带变量，会弹出 **Configure preset variables**(配置预设变量) 窗口。见[预设变量](preset-variables.md)。换成另一个预设，之前的变量选择会被清空。

<a id="create-a-preset"></a>

## 新建预设

1. 打开 **Library → Presets**(资料库 → 预设)。资料库在右侧。
2. 点击 **新建预设**。一个尚未保存的新预设会以页面形式打开。
3. 填写 **Name**(名称)。这一项必填。想的话再填一个 **Description**(描述)。
4. 点击顶部的 **保存**。在此之前不会保存任何内容。预设会在 **Preset Editor** 里打开，并使用默认提示词顺序。
5. 在左侧的 **提示词顺序** 下搭建提示词。
6. 点击右上角的 **Save**(保存)。

编辑器不会自动保存。每次改动后都要点 **Save**。如果带着未保存的改动离开，会弹出一条警告，上面有 **Keep editing**(继续编辑)、**Discard**(放弃) 和 **Save & close**(保存并关闭)。

要导出预设，打开顶部的 **⋯** 菜单，选择 **导出**。如果有未保存的改动，Marinara 会先让你保存。要生成 SillyTavern 能导入的文件，在同一菜单中选择 **导出为 SillyTavern 格式**。见[导出为 SillyTavern 格式](#export-for-sillytavern)。要删除预设，打开顶部的 **⋯** 菜单，选择 **删除预设**。经典布局中，导出是向上箭头图标（提示文字是 **导出预设**），删除是垃圾桶图标。

<a id="export-for-sillytavern"></a>

### 导出为 SillyTavern 格式

**导出为 SillyTavern 格式** 会把预设保存为 SillyTavern 的聊天补全预设。在 SillyTavern 的 **AI Response Configuration**(AI 回复配置) 面板中导入即可。文件会保留：

- 提示词顺序、每条提示词的角色、启用状态和深度注入；
- XML 或 Markdown 包装，直接写入提示词文本。分组会变成包在组内提示词前后的一对起始和结束提示词；
- 角色、用户角色、世界信息、聊天示例和聊天历史标记，转换为 SillyTavern 自己的标记；
- `{{POV}}` 等预设变量，填入预设的默认选项；
- 温度、Top P、Top K、Min P、各项惩罚和助手预填内容；
- 关联到预设的正则脚本。

SillyTavern 没有对应位置的标记会被省略，比如聊天摘要、记忆功能和智能体数据。**导出**（Marinara 自己的文件格式）会保留所有内容。

## Presets 页面

**Library → Presets** 以表格列出预设，列名包括 **Description**、**Sections**、**Author**(作者)、**Default**(默认) 和 **Updated**(更新时间)。顶部有 **Import**(导入，用来加载 `.json` 文件) 和 **New preset**。**All**(全部) / **Defaults**(默认值) 用来缩小列表范围，搜索框旁的 **Tags**(标签) 只显示带有所选标签的预设（导入的预设带有 **Imported**(已导入) 和来源标签，比如 **ST**），**List**(列表) / **Gallery**(图库) 用来切换视图，排序菜单提供 **Recently edited**(最近编辑)、**A to Z**(A 到 Z)、**Z to A**(Z 到 A) 和 **My order**(我的顺序)。点击预设即可打开。

整理预设的方法：

- 每行末尾的 **⋯** 菜单（也可以右键点击该行）提供 **Duplicate**(创建副本)、**Move to folder**(移动到文件夹)、**Export**(导出)、**导出为 SillyTavern 格式**、**Select**(选择) 和 **Delete**(删除)。**Duplicate** 会创建一份可编辑的副本并打开它，自定义内置预设就用这个方法。默认预设不能删除。
- 把一行拖到另一行上方或下方，可以设置自己的顺序。排序菜单会切换到 **My order**。
- **New folder**(新建文件夹，标题旁的文件夹图标) 用来给预设分组。把预设拖到文件夹上，或用 **Move to folder**。
- **删除** 会把你创建的预设移到 **Recently deleted**(最近删除)，确认提示中提供 **撤销**。可以在 30 天内到那里恢复。删除内置预设则会恢复其默认值。见[最近删除](../chats/managing-chats.md#recently-deleted)。
- **Select**（标题旁的对勾图标）可以选择多个预设，再用底部操作栏里的 **Move to folder**、**Export**（导出为一个 `marinara-presets.zip`）或 **Delete** 批量处理。

正则脚本有自己的页面：[Library → Regex scripts](../extending/regex-scripts.md)（资料库 → 正则脚本）；自定义工具也有：[Library → Custom tools](../extending/custom-tools.md)（资料库 → 自定义工具）。

## 经典布局中的 Presets 面板

面板有四个选项卡：**Prompts**(提示词)、**Regexes**(正则)、**Tools**(工具) 和 **聊天方案**。各选项卡顶部都有同样的一排按钮和搜索框。在 **Prompts** 选项卡中，用 **Create preset** 新建预设，用 **Import preset** 加载 `.json` 文件，或用 **Select presets** 一次导出或删除多个预设；**Select all presets**(选择全部预设) 会勾选搜索结果中的所有预设。**Regexes** 选项卡存放正则脚本，见[正则脚本](../extending/regex-scripts.md#manage-your-scripts)。**Tools** 选项卡存放自定义工具，见[自定义工具](../extending/custom-tools.md)。**聊天方案** 选项卡存放聊天方案，见[聊天方案](../chats/settings-profiles.md#the-chat-setups-tab)。

- **Search presets**(搜索预设) 用来筛选列表。
- 排序菜单的选项有 **Manual order**(手动排序)、**A-Z**、**Z-A**、**Newest** 和 **Oldest**、**Most tokens**(Token 数从多到少) 和 **Fewest tokens**(Token 数从少到多)。大小按启用的小节本身的文本估算，也就是预设每次都会发送的指令。角色、世界书、聊天历史等标记小节按聊天填充，因此不计入大小。每行都会显示估算值。选 **Manual order** 时，可以拖动一行，或者在获得焦点的行上按 <kbd>Alt</kbd>+<kbd>Up</kbd> 或 <kbd>Alt</kbd>+<kbd>Down</kbd>。在触屏上，长按一行就能把它拿起来。
- **New folder**(新建文件夹) 用来给预设分组。把预设拖到文件夹上就能移进去，双击文件夹或在触屏上连点两下可以给它改名。文件夹也能包含文件夹：见[文件夹内的文件夹](../characters/library-organization.md#folders-inside-folders)。

每一行显示名称、包装格式、小节数量和作者。默认预设会带一个 **DEFAULT** 标记。点击一行就能打开它。

## Preset Editor 的页面

编辑器左栏的 **预设** 下列出预设的各个页面，下方的 **提示词顺序** 列出它的小节。点击页面或小节，就会在右侧打开。手机上，编辑器打开后会列出同样的页面，其中 **概览** 叫作 **详情**。经典布局中，这些页面是顶部的选项卡，**提示词顺序** 对应 **分区** 选项卡。

| 页面 | 内容 |
| --- | --- |
| **Overview**(总览) | 名称、描述、包装格式和作者。 |
| **模式提示词** | Conversation 和 Game 聊天用的模式提示词，以及 **游戏故事设置**。对应经典布局中的 **提示词** 选项卡。 |
| **变量** | 预设的变量。见[预设变量](preset-variables.md)。 |
| **Prompts** | Conversation 和 Game 聊天用的模式提示词。 |
| **Regex**(正则) | 关联到这个预设的正则脚本，以及 **Scoped regex default**(限定正则默认模式)。见[正则脚本](../extending/regex-scripts.md)。 |
| **提示词顺序** | 提示词的结构，由块和标记搭成。见[小节与标记](#sections-and-markers)。 |

### 概览

- **Name** 是显示在 **Presets** 面板里的标题。
- **Description** 是简短的说明。
- **Wrap format**(包裹格式) 决定各个小节怎么格式化（见[包装格式](#wrap-formats)）。
- **Author**(作者) 是可选的创作者名字，分享预设时很有用。
- **Tags** 用来给预设分类，供 Presets 页面的 **Tags** 筛选器使用。输入标签后按 Enter 添加，点击标签上的 **×** 可以移除。

两张只读卡片显示 **Sections** 和 **Groups**(分组) 的数量。

### 模式提示词

- **Conversation Mode**(对话模式) 是一个文本框，用来写这个预设的 Conversation 提示词。留空就用内置提示词。
- **Roleplay Mode**(角色扮演模式) 在这里不能编辑。Roleplay 用的是你的 **Sections** 组装出来的提示词。
- **Game Mode**(游戏模式) 是一个文本框，用来写这个预设的 Game 提示词。留空就用内置提示词。
- **Game story settings**(游戏故事设置) 为 Game Mode 带入故事风格、暴力程度和内容边界。见[游戏故事设置](#game-story-settings)。

<a id="game-story-settings"></a>

#### 游戏故事设置

预设可以把故事风格、暴力程度和内容边界带入 Game Mode，不必每局游戏都重新设置。见[故事风格、暴力程度和内容边界](../game/story-settings.md#story-style-violence-and-content-boundaries)。

1. 在 **模式提示词** 的 **Game story settings** 下，开启 **Bring story settings to games that use this preset**(将故事设置带入使用此预设的游戏)。
2. 选择 **Story style**(故事风格) 和 **Violence**(暴力程度)。**Follow rating**(遵循分级) 让每局游戏的暴力程度保持为其分级的默认值。
3. 可选：填写 **Content boundaries**(内容边界)，每行一项。
4. 点击 **Save**(保存)。

在设置向导或 **聊天设置 → 提示词预设** 里为游戏选择这个预设时，游戏会采用预设的故事风格和暴力程度。预设的边界会加入游戏已有的边界，所以游戏自身的边界不会被移除。之后编辑预设，不会改变已经选用它的游戏。复制、导出或导入预设时，这项设置都会保留。

## 编辑 Marinara's Universal Preset

**Marinara's Universal Preset**(Marinara 通用预设) 是内置预设，在 **预设** 面板中标为 **内置**。像其他预设一样打开并编辑即可。更新 Marinara 时会保留你的修改。

要撤销修改，恢复内置版本：

1. 打开预设。一旦内容与内置版本不同，顶栏就会出现圆形箭头图标，提示文字是 **恢复默认设置**。
2. 点击它，再点击 **恢复默认设置** 确认。这个预设中已保存和未保存的修改都会被替换。

在 **预设** 面板中删除这个预设，也会恢复其默认值，而不会将它移除，因此正在使用它的聊天仍会保留它。

如果某次更新带来了这个预设的新版本，只有在你没有编辑过这个预设时，Marinara 才会应用新版本。如果编辑过，你的改动会保留，用 **Restore defaults** 就能换上新版本。

这个预设只提供提示词文字，不提供生成参数，因此 **参数** 页面没有设置。它旧版保存的采样、推理、格式和 Token 设置会被忽略，改用你的连接设置、聊天覆盖值和应用默认值。

<a id="sections-and-markers"></a>

## 小节与标记

**提示词顺序**就是搭建提示词的地方。小节自上而下依次拼接。

1. 点击 **添加分区**。
2. 选择 **提示词块**、标记或智能体区段。列表按区段插入的内容分组，搜索框可以按名称或说明查找。**已在预设中** 显示预设里已有的内容。

**Prompt block** 是你自己写的文字：系统指令、语气规则，或者任何希望每次提示词里都带上的内容。标记本身没有文字。Marinara 发送提示词时会用聊天里的实时内容把它填上。

| 标记 | 插入的内容 |
| --- | --- |
| **Character Info** | 当前角色卡的详细信息。 |
| **Persona** | 你当前用户角色的详细信息。 |
| **Chat History** | 聊天消息。 |
| **近期历史** | 从 **聊天历史** 取出的最新消息。参见[用 Recent History 拆分历史](#split-the-history-with-recent-history)。 |
| **Chat Summary** | 编好的聊天摘要。 |
| **Older Summaries**(较早的摘要) | **语义检索** 为回复召回的旧摘要，取自 **Chat Summary**。见[用 Older Summaries 移动召回的摘要](#move-recalled-summaries-with-older-summaries)。 |
| **Dialogue Examples** | 角色的对话示例。 |
| **Lorebook Marker (All)** | 全部生效的世界书条目。 |
| **Lorebook Marker (Before)** | 设为放在前面的世界书条目。 |
| **Lorebook Marker (After)** | 设为放在后面的世界书条目。 |
| **Memory Recall**(记忆功能) | [Memory Recall](../agents/memory.md) 为每次回复找到的记忆。没有这个标记时，它们会紧挨着聊天历史之前插入。 |

标记所在的行会显示 **MARKER** 标记。大部分标记都不能输入内容。除非想把世界书条目拆成前后两部分，否则用 **Lorebook Marker (All)** 就行。

五个较少用到的标记：

- **Current scene summary**(当前场景摘要) 和 **Recalled scenes**(召回的场景) 用来放置 Advanced Memory Recall(高级记忆功能) 生成的摘要。没有 **Recalled scenes** 标记时，它们会出现在聊天记录之前。见[Advanced Memory Recall](../agents/advanced-memory.md#preset-placement)。
- **其他角色的公开摘要** 用来放置其他角色的公开摘要，仅在 Individual 模式的 Roleplay 群聊开启 **其他角色的公开摘要** 时生效。把它放在 **Character Info** 或 **Persona** 旁边，可以让角色信息集中在一起。没有此标记或标记被隐藏时，摘要会放在第一条系统消息之后。见[群聊](../chats/group-chats.md)。
- **Current Wardrobe**(当前衣橱) 用来放置说明此聊天中每个角色穿着什么的备注。没有这个标记时，它会紧跟在聊天历史之后。隐藏标记即可省略备注。见[创建和编辑角色](../characters/creating-and-editing-characters.md)。
- **ID macro cards**(ID 宏卡片) 用来放置你在双大括号里写上角色卡 ID、引入提示词的那些角色卡。没有这个标记时，它们会放在默认位置。见[提示词宏](macros.md)。

如果没有启用的 **Dialogue Examples** 标记，非空的对话示例会以预设的包装格式，接在 **Character Info** 里场景设定的后面。想自己决定放在哪里，就加上这个标记。Marinara 永远不会把它放两遍。

如果聊天里有生效的世界书，预设却没有世界书标记，就会出现一条警告：“Add a lorebook marker when this preset should receive active lorebook entries.”加一个世界书标记，条目才能送到模型那里。见[世界书总览](../lorebooks/overview.md)。

如果有自定义智能体开启了“inject as section”，添加菜单里会出现 **Agent sections**(智能体分区)。每个智能体小节都会插入该智能体最近一次的输出，你还可以在它周围加上自己的指令。

### 编辑小节

1. 点击小节的名字或箭头，展开它。
2. 修改它的 **Name** 或角色（**System**、**User** 或 **Assistant**）。
3. 如果是 **Prompt block**，编辑 **Content**(内容)。它支持[宏](macros.md)。
4. 点击右上角的 **Save**。

行上的控件：

- **Duplicate**(创建副本) 复制这个小节。
- 眼睛图标用来启用或禁用它。
- **Delete**(删除) 把它移除。
- 要调整顺序，可以拖动抓手、点上下箭头，或者在触屏上长按。

### 分组

分组把若干小节装进同一个容器。

1. 在 **提示词顺序** 下点击 **组**，再点 **新建组**。
2. 点击分组名字可以改名。
3. 展开某个小节，在它的 **Group**(分组) 下拉菜单里选中这个分组。

用 **XML** 时，一个分组会变成一层父标签。用 **Markdown** 时，它会变成一个标题。删除分组不会删除里面的小节，它们只是不再属于这个分组。删除分组不会删除其中的区段。区段会保留，但不再属于任何分组。

### 位置与深度

每个小节的编辑区里都有一项 **Position**(位置)。

- **Ordered (in sequence)**(按顺序) 让小节待在列表里它所处的位置。一般都选这个。
- **Depth (from end of chat)**(从聊天末尾算起的深度) 按 **Depth**(深度) 数值，把小节放在从聊天末尾往前数指定条消息的位置。深度为 0 表示放在最后一条消息之后。希望模型在最新消息附近看到的提醒，就用它。当 **后处理消息** 设为 **Merge same-role messages**(合并同角色消息)（默认值）时，以这种方式放置或放在 **聊天历史** 之后的 System 小节，会并入它前面的消息一起发送，无论那条消息来自你还是 AI。

<a id="wrap-formats"></a>

## 包装格式

**Overview** 页面上的 **Wrap format** 决定每个小节怎么包装。

| 格式 | 结果 |
| --- | --- |
| **XML** | 每个小节都用标签包住。分组会变成父标签。这是默认选项。 |
| **Markdown** | 每个小节加一个标题。分组会变成层级更高的标题。 |
| **NONE** | 不加任何包装，内容按原样发出。 |

XML 适合大多数模型。只有某个模型在没有标签时回答得更好，才去试另外两种。

想让某个 **Prompt block** 不带标签或标题发出，就展开它，开启 **Send without wrapper**(不加包装发送)。分组的标签仍可能包在它外面，所以想让它完全不带包装，就把它移出分组。标记始终保留自己的包装，格式为 **NONE** 时这个开关也会隐藏。

<a id="conversation-and-game-chats"></a>

## Conversation 和 Game 聊天

这些聊天不从 Sections 组装提示词，而是用一条模式提示词，取自预设的 **Conversation Mode** 或 **Game Mode** 输入框；输入框为空时使用内置提示词。新建 Conversation 页面上的 **Preset** 选择器决定使用哪个预设，之后可以在聊天设置中更改。在 **聊天设置** 里，**提示词预设** 一节有一个 **Prompt source**(提示词来源) 下拉菜单，列出你的预设。它初始显示 **Default conversation prompt**(默认对话提示词) 或 **Default game prompt**(默认游戏提示词)；一个预设都没有时，显示 **No presets available**。在 **Presets** 面板里，指派按钮会显示“Prompt presets are not available in conversation mode.”

下拉菜单下方有一个标记，显示提示词来自哪里。

| 角标 | 含义 |
| --- | --- |
| **Default**(默认) | 内置提示词。 |
| **Preset**(预设) | 所选预设的提示词。 |
| **Style**(风格) | 所选游戏主持人（GM）提示词风格的提示词。仅限 Game 聊天。 |
| **Custom**(自定义) | 只属于这个聊天的本地修改。它优先于其他所有来源。 |

文本框里显示正在使用的提示词。编辑它，就会生成一份只属于这个聊天的副本。如果你写的内容和预设或默认值完全一样，Marinara 就当作没有自定义。存在自定义修改时，会出现一个重置图标（提示文字是 **Reset to default prompt**(重置为默认提示词)）。

Game 聊天还提供更多控件。**Story style**、**Violence**、**Content boundaries** 和 **Rating guidelines**(分级指南) 决定游戏故事可以包含什么内容。见[在游戏中修改这些设置](../game/story-settings.md#change-them-during-a-game)。另外两个控件用于调整提示词。**GM prompt style**(GM 提示词风格) 只替换 Game 提示词，而聊天本地的修改仍然优先。**Extra instructions**(额外指令) 会把文字追加到 Game 提示词里，上限 2000 个字符，比如“Write in the style of Terry Pratchett.”

<a id="order-sections-for-prompt-caching"></a>

## 为提示词缓存安排小节顺序

提示词缓存让服务商复用已经读过的提示词开头，从而降低长聊天的费用并加快回复。服务商只能复用到相较于上一条消息首次出现变化的文字之前。因此，把不变的文字放在靠前的位置，经常变化的文字放在提示词靠后的位置。计费方式和最短缓存长度取决于服务商和模型。

以下文字经常随消息变化：

- **召回的记忆。** 默认放在聊天历史之前，因此当记忆变化时，服务就无法复用缓存的历史。要自行安排记忆的位置，在预设中添加 **Memory Recall** 标记。把它拖到 **Chat History** 下方，或把 **Position** 设为 **Depth (from end of chat)**，将它放进历史中。模型先读记忆再读故事时，回复会更贴近记忆，这就是默认把记忆放在历史之前的原因。
- **回忆出的摘要。** **Semantic retrieval** 回忆出的摘要也会这样变化。**Older Summaries** 标记可以把它们移到历史下方。见[用 Older Summaries 移动回忆出的摘要](#move-recalled-summaries-with-older-summaries)。
- **故事过程中会变化的细节**，比如世界书条目或智能体小节。把它们放在 **Chat History** 和 **Recent History** 之间。见[用 Recent History 拆分历史](#split-the-history-with-recent-history)。
- **判定块和预设变量。** 判定分支发生变化，或判定改变了变量值，都会让服务商无法复用从该位置开始的提示词。前面没有变化的部分仍然可以复用。见[判定块与提示词缓存](#decision-blocks-and-prompt-caching)。
- **裁剪后的聊天历史。** 如果 **Limit context messages**(限制上下文消息数) 每轮都丢掉最早的一条消息，历史的开头就会每轮变化。见[分批丢弃旧消息](generation-parameters.md#drop-old-messages-in-steps)。

直连 Anthropic 的账号开启 **启用提示词缓存**(启用提示词缓存) 时，Marinara 会标记系统提示词的末尾，以及从最新消息往前数第 **缓存深度**(缓存深度) 条的那条聊天消息（默认 5）。历史之前的改动可能让系统提示词缓存点和后面的历史失效。标记的历史边界之后的改动，可以保留已缓存的部分。聊天有摘要时，还会在 **Past Events** 前加上第三个标记：保存新摘要的那一回合会重新发送 Past Events 和历史，而前面的系统提示词仍从缓存读取。OpenRouter 的 Claude 模型也使用相同标记。见服务商最新的 [Anthropic 提示词缓存指南](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)或 [OpenAI 提示词缓存指南](https://developers.openai.com/api/docs/guides/prompt-caching)。

<a id="decision-blocks-and-prompt-caching"></a>

### 判定块与提示词缓存

小节里可以放判定块 `{{#if decision:"..."}}`，这样那部分只在关于聊天的某条陈述为真时才发送。见[询问 Decision 模型](conditional-prompts.md#asking-the-decision-model)。

经常变化的判定块要放在提示词靠后的位置，比如聊天记录之后的指令或深度较浅的作者注释里。只有答案很少变化时，才把判定放在靠前的位置。预设变量选项也是如此，因为它们的文字会出现在 `{{name}}` 所在的位置。Marinara 自己的答案缓存会在重新生成时复用判定答案，它与服务商的提示词缓存是两回事。见[复用答案](conditional-prompts.md#answer-reuse)。

禁用的小节和分组里的陈述永远不会询问，也不计入 **Decision statements per turn**(每回合判定陈述数)。

## 确认 AI 实际收到了什么

**Peek prompt**(查看提示词) 会显示某条消息完整组装后的提示词。排查奇怪的回复时，这是最快的办法。见 [Peek Prompt：查看 AI 收到的内容](../chats/peek-prompt.md)。

<a id="split-the-history-with-recent-history"></a>

## 用 Recent History 拆分历史

**Recent History** 在列表中它所在的位置插入最新的聊天消息，**Chat History** 则插入较早的消息。放在两个标记之间的小节会出现在较早和较新的消息之间。故事过程中会变化的细节，比如场景发生在哪里、谁在场，都可以放在这里。始终不变的细节仍放在 **Chat History** 上方。

1. 在 **提示词顺序** 下点击 **添加分区**，选择 **近期历史**，它会放在 **聊天历史** 后。
2. 展开并设置 **近期消息**，默认 4。
3. 把 **Lorebook Marker** 或智能体区段等变化内容拖到两者之间。
4. 点击 **Save**(保存)。

变化信息靠近最新消息，模型更容易记住；旧消息保持不变，服务可复用提示词缓存。Claude 开启缓存时，历史缓存点位于旧消息末尾。

- **聊天历史** 的 **最大消息数** 计算两部分总和，留空发送全部。
- 消息少于 **近期消息** 时，全部放入 **近期历史**。
- 设为 **Depth (from end of chat)** 的小节只按聊天消息计数。深度大于 **Recent messages** 时，小节会落在较早的消息之间，使缓存无法复用这些消息。
- 没有 **聊天历史** 时发送全部历史。位于它上方或第二个 **近期历史** 不发送内容。每种情况都有行内警告。
- **XML** 把旧消息放入 `<chat_history>`，新消息放入 `<recent_history>`，最新消息放入 `<last_message>`。
- 旧版 Marinara 不认识 **近期历史**，导入时可能拒绝此类预设。

<a id="move-recalled-summaries-with-older-summaries"></a>

## 用 Older Summaries 移动召回的摘要

在开启 **Semantic retrieval** 的长 Roleplay 聊天里，一条回复会拿到最新的摘要，加上与当前情况相符的较早摘要。没有这个标记时，**Chat Summary** 同时包含两者。有了它，**Chat Summary** 保留近期摘要，**Older Summaries** 则在它所在的位置插入回忆出的摘要。见 [Semantic retrieval](../agents/memory.md#semantic-retrieval)。

可以采用下面的顺序：

1. **Chat Summary**：近期摘要，放在这些摘要之后发生的消息前面。
2. **Chat History**：较早的消息。
3. **Older Summaries**：与当前情况相符的较早摘要。
4. 世界书标记和其他会变化的小节。
5. **Recent History**：最新消息。

召回的摘要可能随每条消息变化。放在 **Chat History** 之后，它们就不会再阻碍历史使用提示词缓存。

要添加这个标记，点击 **添加分区**，再选 **Older Summaries**。它会紧挨着 **Recent History** 之前放置。没有 **Recent History** 时，则紧接在 **Chat Summary** 之后，可以将它拖到更下方。

- 近期摘要和召回摘要的数量由聊天的 **Chat Summary** 面板中 **语义检索** 下的滑块决定。
- **语义检索** 关闭或没有嵌入来源时，所有摘要都留在 **Chat Summary**，这个标记不发送任何内容。
- 隐藏这个标记后，召回的摘要会回到 **Chat Summary**。
- 开启 Advanced Memory 时，这个标记不发送任何内容，因为 Advanced Memory 会自行放置摘要。
- 一个预设中只有第一个 **Older Summaries** 生效。
- **Peek prompt** 在 **Exact Text Model Request**(实际文本模型请求) 标记下显示每条摘要的位置。它的 **Live preview**(实时预览) 不召回摘要，因此其中所有摘要都在 **Chat Summary** 里。
- 旧版 Marinara 不认识 **Older Summaries**，导入时可能拒绝包含它的预设。

## 相关指南

- [预设变量](preset-variables.md)
- [提示词宏](macros.md)
- [生成参数](generation-parameters.md)
- [聊天方案](../chats/settings-profiles.md)
- [聊天设置总览](../chats/chat-settings.md)
- [Peek Prompt：查看 AI 收到的内容](../chats/peek-prompt.md)
