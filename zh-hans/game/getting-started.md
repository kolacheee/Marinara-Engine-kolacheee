# Game Mode：入门

Game Mode(游戏模式) 把 Marinara Engine 变成一款由 AI 游戏主持人主持的单人角色扮演游戏。用本指南开一局游戏、玩第一个回合，并找到各项控件。

Game Mode 是三种聊天模式之一（Conversation(对话模式)、Roleplay(角色扮演) 和 Game Mode）。游戏主持人（GM）就是负责讲述世界、扮演你遇到的每一个角色、决定接下来发生什么的那个 AI，作用和桌面跑团里的 DM 一样。Marinara 会替你追踪地图、队伍、非玩家角色（NPC，即玩家之外的角色）、物品、任务、世界内的时间和天气。一场长游戏可以拆成若干个**会话**，就像一条战役分到好几个游戏之夜来跑。

所有机制都不是必须用的。你可以跳过战斗和骰子，只玩故事。

## 各个专题在哪

- [Game Mode：战斗](combat.md)：遭遇战、行动菜单、伤害计算和快速反应事件。
- [Game Mode：MRPG 职业](mrpg-classes.md)：选择职业、属性、等级与晋升、职业人物卡、共享游戏，以及把 Legacy 游戏迁移过去的方法。
- [Game Mode：故事设置](story-settings.md)：内容分级、故事风格、暴力程度和内容边界。
- [Game Mode：队伍与 NPC](party-and-npcs.md)：Character Profiles、人物卡和冒险日志。
- [Game Mode：会话与存档](sessions-and-saves.md)：结束和开始会话、会话历史和检查点。
- [Game Mode：地图、时间与天气](map-time-weather.md)：地图视图、时钟、天气和士气。
- [Game Mode：骰子与技能检定](dice-and-skill-checks.md)：骰子菜单和技能检定规则。
- [使用规则集游玩](rulesets.md)：获取、选择和构建规则集，以及规则集的检定和人物卡。
- [Game Mode：规则集战斗](fighting-on-a-ruleset.md)：按规则集自身规则结算的战斗。
- [Game Mode：HUD 小组件](hud-widgets.md)：屏幕上的状态小组件。
- [游戏素材](game-assets.md)：音乐、音效、立绘和背景素材库。
- [Storyboard 智能体指南](storyboard.md)：Game Mode 和 Roleplay 的分镜。
- [Roleplay 模式：入门](../roleplay/getting-started.md)：作者注释在这里的用法也一样。

## 开始之前

只需要一样东西：一个给 GM 用的 AI 连接。还没添加的话，见[连接 AI 服务商](../connections/connecting-to-a-provider.md)。

其余全是可选项，默认关闭，以后再加也行：

- **图像。** **Illustrator**(插画师) 智能体会绘制 NPC 肖像、地点背景和场景图像。从 **Library → Agents**(资料库 → 智能体) 下载它。它需要一个图像连接。没有它也能照常玩，故事、状态追踪和战斗都在，只是视觉区域是空的。
- **Sidecar 提供的场景效果。** Sidecar 是内置模型，在运行 Marinara 的电脑上免费挑选背景和音乐。下载之后，它就成为默认的 **场景效果连接**。在那之前，默认是 **跳过，使用 GM 的行内标签**。见 [Sidecar 设置](../connections/local-model.md)。
- **分镜。** 下载 Storyboard 智能体，然后为这局游戏开启它。见 [Storyboard 智能体指南](storyboard.md)。
- **视频。** 只有场景视频或动态分镜才需要视频连接。
- **音乐。** **Music DJ** 智能体会播放来自 Spotify 或本地音乐文件夹的音乐。

## 开始一局游戏

1. 在主屏幕上点击 **游戏**。也可以打开聊天列表（右上角的 **资料库**，再点侧边栏顶部的 **聊天**），选择 **游戏** 选项卡并点击 **新建**。**新建游戏** 页会在独立标签页中打开。**新建游戏** 页面会在自己的标签页里打开。见[管理聊天](../chats/managing-chats.md)。
2. 在 **参与者** 下选择 **队伍成员**，确认 **你的人设**（和新建 Conversation 或 Roleplay 一样，默认使用上次的用户角色），填写 **你的目标**。
3. 在同一区域末尾确认运行游戏主持人的 **模型**。选一个之前添加过的连接。列表为空的话，先添加一个。世界生成建议选一个能力强的付费模型（见[怎么选模型](#choosing-a-model)）。
4. 其余设置都在 **更多选项** 下，且都有默认值，可以保持原样。点击顶部标题，为冒险命名。
5. 点击底部的 **开始**（经典布局中是 **创建世界**）。Marinara 构建世界时，按钮会显示 **正在生成世界…**。这是发给模型的一次大请求，所以要等它完成。
6. 世界准备好后，游戏会自动使用选定的模型开始：世界概览逐字显示，同时 GM 写出第一条消息。点击 **继续** 开始游玩。

如果世界已准备好但游戏尚未开始（例如重新加载后，或在另一台设备上完成了设置），则会显示 **Start Game**(开始游戏)。点击即可开始。只有游戏尚未选择模型时，才会要求选择 **游戏主持人模型**。如果开着自定义 HUD 小组件（默认开启），**Start Game** 下方会有一个 **Review Starting Widgets**(检查初始小组件) 按钮。可以跳过它，也可以先用它修改初始小组件。见 [Game Mode：HUD 小组件](hud-widgets.md)。

如果还没点击 **开始** 就关掉页面，这个游戏会以 **设置未完成** 的状态留在聊天列表里。打开它就能继续设置。

> **提示：** 第一次玩 Game Mode 的话，**游戏主持人** 就留在 **独立 GM**。Marinara 会替你造一个毒舌的旁白。

如果没有成功，见[世界生成报 JSON 错误或 422 错误](#world-generation-fails-with-a-json-or-422-error)。

### 设置页

页面一开始只显示简短的 **参与者** 区域。其他设置都折叠在同一页的 **更多选项** 下。如果其中有字段必须修正才能开始，更多选项会自动展开。

| 区域 | 设置内容 |
| --- | --- |
| **参与者** | **队伍成员**、**你的人设**（你扮演的角色）、冒险中 **你的目标**，以及 运行游戏主持人的 **模型**。每位成员的 MRPG 起始树来自其卡片的 **Game Mode** 区块（见[选择角色的树](mrpg-classes.md#choose-a-characters-trees)）。 |
| **更多选项：游戏** | 可选的 **场景效果连接**、**自定义参数** 和 **游戏模式**（目前只有 **视觉小说**，显示为文字，不能选择）。**游戏体验** 通过下载的游戏体验来运行游戏。 |
| **更多选项：世界** | **题材**、**背景设定**、**基调**、**难度**、**战斗**（**回合制**、**战术** 或 **叙事**，见[战斗](combat.md)）、Boss 和同伴选项、**内容分级**、**故事风格**、**暴力程度**、**内容边界** 和 **语言**。所有新游戏都采用 **MRPG**(Marinara RPG) 职业（见 [MRPG 职业](mrpg-classes.md)）。安装了规则集时，会出现 **规则** 选项（见[选择规则](#choose-rules)）。 |
| **更多选项：游戏主持人** | **游戏主持人**（**独立 GM** 或一张角色卡）、**GM 开场消息**（见 [GM 开场消息](#the-gm-intro-message)），以及可选的 **偏好**。 |
| **更多选项：其余部分** | GM 会当作正典的 **世界书**（世界书就是一组世界背景设定，见[世界书](../lorebooks/overview.md)）。**功能**：**快速反应事件**、**启用智能体** 及各个已下载智能体的卡片（**插画师**、**Music DJ**、**世界书管理员**）、**游戏音频**、**自定义 HUD 小组件**、**启动时静音** 和 **调整本游戏使用的游戏资源**。**GM 指令**：**游戏呈现** 和 **GM 提示词**。 |

如果还没下载智能体，**功能** 会显示 **还没有下载智能体。**，代替 **启用智能体**，旁边有 **Browse agents**(浏览智能体) 按钮可以打开 **智能体** 页面，在那里下载智能体。

底部操作栏的用法与 Conversation 和 Roleplay 设置页面相同：

| 按钮 | 作用 |
| --- | --- |
| **导入设置** | 载入保存的设置文件。窄屏上只显示图标。 |
| **Export setup**(导出设置) | 把这份设置保存为文件。窄屏上只显示图标。 |
| **保存为默认值** | 此浏览器中每个新游戏都会以这些选项开始。游戏名称不会保存。保存后，按钮变成 **Reset defaults**(重置默认值)：点击即可清除默认设置，让页面恢复为内置选项。 |
| **开始** | 构建世界并开始游戏。 |

**设置** 和 **你的目标** 旁边的 **灵感** 按钮会提供建议，每次打开页面都会变化。在 Tactical 游戏中，GM 会为每场战斗写一段简述，Marinara 据此生成棋盘。见[战斗](combat.md#tactical-battles-and-terrain)。

**World** 区域里还有针对首领的战斗选项。**GM directs bosses**(GM 控制首领) 默认开启。它让 GM 用你的 GM 连接来决定首领的回合，这可能要花一点时间。普通敌人自己做决定，除非 **GM directs bosses** 开启、且游戏的规则集把对手交给 Game Master 操控（见 [Game Master 文本](../extending/ruleset-sheets.md#game-master-text)）。**GM directs bosses** 开启时，**Game Master also plays named and brilliant opponents**(Game Master 也扮演有名有姓、才智超群的对手)（默认开启）让 GM 也扮演有名字的角色和非常聪明的敌人。另有两个选项始终显示：**Companions fight on their own**(同伴自主战斗)（默认开启；关掉它就由你自己操控整个队伍）和 **Let cruel opponents strike the fallen**(允许残忍的对手攻击倒下的角色)（默认关闭）。新游戏还提供 **Permadeath**(永久死亡)（默认关闭）：队伍成员若在战斗中倒下，且战斗结束前没有获救，就会永远离队。见[战斗](combat.md)。

下载了 **Hierarchical Maps** 智能体（现在叫 World Maps，见 [World Maps](../agents/hierarchical-maps.md)）并开启 **启用智能体** 后，**Features**还可以起草一份 **Hierarchical world map**(分层世界地图)、使用已保存的地图模板，或者关联一个共享世界。

### 值得先了解的默认值

| 设置项 | 默认值 | 说明 |
| --- | --- | --- |
| Genre | Fantasy | 可多选，也能自己加。 |
| Tone | Heroic | 可多选。 |
| Difficulty | Normal | **Casual**、**Normal**、**Hard** 或 **Brutal**。设置越高，战斗越难：MRPG 游戏会出现更多、更强的敌人（见 [MRPG 游戏中的战斗](combat.md#battles-in-an-mrpg-game)），Legacy 游戏中的敌人则会打得更重（见[难度缩放](combat.md#difficulty-scaling)）。 |
| 内容分级（仅限性内容） | SFW | **SFW** 或 **NSFW**。只涉及性内容。NSFW 只是允许性内容，不会强制出现。 |
| Story style(故事风格) | Standard(标准) | **Gentle**(温和) 会让 GM 带来的压力更小。见 [Game Mode：故事设置](story-settings.md)。 |
| Violence(暴力程度) | Serious(严重)（SFW）或 Graphic(血腥)（NSFW） | **Mild**(轻微)、**Serious** 或 **Graphic**。与内容分级分开设置。 |
| 内容边界 | 无 | GM 会从故事中排除的主题。 |
| Language | English | 游戏内所有文字都用这个语言书写。 |
| 游戏主持人 | Standalone GM | **Character GM** 用你的某张角色卡当 GM。 |
| Scene effects model | Built-in model | 下载之后才是。在那之前，默认是 **Skip - use inline tags from GM**。 |
| 启用智能体 | Off | 下载智能体后才显示。开启后才能看到智能体卡片。 |
| Illustrator | Off | 需要 Illustrator 智能体和一个图像连接。 |
| Music DJ | Off | 需要 Spotify 或本地音乐文件夹。 |
| Custom HUD Widgets | On | 模型会为新世界设计状态小组件。 |
| Quick Time Events | On | 使用屏幕阅读器或不想限时游玩时关闭。 |
| Start Muted | Off | 开局时所有音频静音。 |
| Game presentation | Standard | 见下文。 |

<a id="the-gentle-story-style"></a><a id="change-them-during-a-game"></a>
<a id="content-boundaries"></a>
<a id="edit-the-rating-guidelines"></a>

### 故事风格、暴力程度与内容边界

**世界** 步骤有四项设置，决定故事可以包含什么内容，以及可以有多严酷：**内容分级（性内容）**、**故事风格**（**标准** 或压力较小的 **温和**）、**暴力程度** 和 **内容边界**（GM 不会写进故事的主题）。游戏开始后，除了内容分级，其余都可以在 **Chat settings → Prompt preset**(聊天设置 → 提示词预设) 中修改。见 [Game Mode：故事设置](story-settings.md)，其中包括[内容边界](story-settings.md#content-boundaries)和[编辑分级指南](story-settings.md#edit-the-rating-guidelines)。

<a id="choose-rules"></a>

### 选择规则

**Rules** 只在新游戏中、且至少安装了一个规则集时出现。默认选项是 **Marinara's own rules**(Marinara 自身规则)：内置的 d20 检定和六属性人物卡。规则集（例如 **5e (SRD 5.1)**）会用桌面系统自身的检定和人物卡替换它们，也可能按自身规则结算战斗。设置页会显示每个规则集涵盖的内容。游戏创建后，这个选择就固定了。见[使用规则集游玩](rulesets.md)。

<a id="the-gm-intro-message"></a>

### GM 开场消息

**GM 开场消息**（在 **队伍** 下）决定游戏如何开场：

- **None**(无)（默认）：GM 按自己的判断开场。
- **Defined**(固定)：把第一条消息原样输入。游戏会以这段文字开场，重新生成也会得到相同的文字。
- **Guided**(引导)：描述开场应该怎样进行，比如从哪里开始、有谁在场。GM 会据此写出开场。

文字最多 8,000 个字符。其中不能包含双花括号，**Guided** 的文字也不能包含方括号。文字无法使用时，输入框会告诉你。有些游戏的创作者已经设置好了开场。这时输入框会显示为锁定，你无法更改。

### Storyboard Optimized 呈现方式

在 **更多选项 → GM 指令** 下，**游戏呈现** 可以是 **Standard**(标准) 或 **Storyboard Optimized**(分镜优化)。**Storyboard Optimized** 使用 Storyboard Game Prompt，把 GM 的回合塑造成可拍摄的视觉段落。它不会下载或开启 Storyboard 智能体，不会打开图像或视频生成，也不会改动你的账号。游戏创建后，到 **Chat settings → Agents → Storyboards**(聊天设置 → 智能体 → 分镜) 里设置这些。

**GM Prompt** 编辑器会预览所选呈现方式的提示词。不改动这段文字，内置预设就保持选中。一旦编辑，你的文字就会覆盖预设。

设置完成后，另一套单镜动画组合仍然可用：Animation Planner 选 **Anime Episode Director**，分镜视频提示词选 **Anime Game Video**。

## 玩第一个回合

输入你的角色做什么或说什么，然后发送。GM 会回复、更新世界，也可能要求掷骰或开始一场战斗。

附件按钮旁边的对话气泡按钮（提示文字是 **Choose who to address**(选择发言对象)）决定消息发给谁：

| 模式 | 效果 |
| --- | --- |
| 默认 | 消息作为一次行动或一句台词进入场景。GM 和队伍会在故事里回应。 |
| **Talk to Party**(对队伍说) | 加上 `[To the party]` 标记，对同伴说话。只有队伍非空时才显示。 |
| **Talk to GM**(对 GM 说) | 加上 `[To the GM]` 标记，以戏外身份向 GM 提问，例如“我的角色知道那座神庙吗？” |

当前生效的模式会在菜单里显示 **On**。再点一次同一个菜单项就能关掉它。

<a id="interrupt-the-gm"></a>

### 打断 GM

GM 正在写作时，可以用 **Interrupt**(打断) 按钮插话。输入的内容只有发送后才会提交。

1. 点击 **Interrupt**。会打开一个标题为 **Attempt to Interrupt?** 的窗口。
2. 选择一项：
   - **No**(否) 会取消，让 GM 继续写。
   - **Force interrupt**(强制打断) 立即停止叙述，不会告诉 GM 你打断了它。输入框会出现绿色边框。
   - **Yes**(是) 会尝试在剧情内打断，GM 可能会抵抗。输入框变红，应用会提示“using dice recommended”，同时骰子按钮开始闪动。掷骰会有帮助。
3. 写好消息并发送。

改变主意时，按 **Resume**(继续)。这会取消尚未提交的打断，让叙述继续。

## 叙述下方的工具

叙述框下方有 **记录**（GM 叙述过的全部内容）、**物品栏**（显示携带的物品数量）、**战斗**（与当前在场的角色开战），以及一个收起叙述框、让你看清场景的按钮。在电脑或横屏平板上，它们是一排带文字的按钮。

在手机或竖屏平板上，它们合并为一个 **操作** 按钮。点击后，屏幕底部会弹出面板，列出 **记录**、**物品栏**、**战斗**、**地图**、**队伍**、**日志**、**掷骰子** 和 **收起叙述**，每项都有一句用途说明。**地图**、**队伍** 和 **日志** 会打开游戏面板中相应的选项卡，**掷骰子** 打开的骰子选择器与消息输入框里的骰子按钮相同（轮到你输入时即可使用）。GM 展示便条或书籍时，不提供 **物品栏** 和 **战斗**。点击面板外部、点击 **关闭** 或使用返回手势即可关闭。

在电脑上，用来修改单条内容的按钮（**编辑**、**复制**、**翻译** 和 **在此决定之前创建分支**）位于叙述框的一角。在手机上，改为长按叙述框：会弹出包含 **编辑**、**复制**、**分支** 和 **翻译** 的面板，就像长按聊天消息时一样。

<a id="the-games-controls"></a>

## 游戏控件

游戏控件分布在两个地方。

**游戏面板** 位于游戏右侧，有 **队伍**、**物品栏**、**日志**、**地图** 和 **会话** 选项卡。顶栏的游戏手柄按钮可以显示或隐藏它（**显示游戏面板**、**隐藏游戏面板**）。窗口太窄、无法在场景旁容纳面板时，它会覆盖在场景上。**队伍** 显示每位成员的卡片，点击 **打开人物卡 ›** 可查看完整人物卡。**会话** 保存会话历史和当前会话的按钮（见 [Game Mode：会话与存档](sessions-and-saves.md)）。

**聊天设置** 顶部的三个区域收纳了不常用的工具。在手机或竖屏平板上，打开聊天设置，再打开 **所有设置**。

| 区域 | 内容 |
| --- | --- |
| **游戏进程** | 会话的编号和状态。**检查点** 可以回到更早的时刻（见[游戏如何保存](sessions-and-saves.md#how-your-game-saves)）。**结束会话**；会话结束后则是 **新会话**。对于分镜背景，还有重播、播放/暂停和静音。打开地图时，**显示地图** 或 **显示大地图** 可以切换视图。 |
| **音量** | **主音量**、**音乐**、**音效**、**TTS** 和 **环境音** 的音量。 |
| **游戏工具** | **游戏素材**（场景媒体和 Asset Browser，见[游戏素材](game-assets.md)）、**编辑游戏数据**（见[手动编辑游戏数据](sessions-and-saves.md#editing-game-data-by-hand)），以及打开 **设置 → 游戏** 的 **叙述与播放设置**。之后是 **重试本回合**、**重试场景分析**、**重试 Music DJ**（Music DJ 负责播放音乐时）和 **重试资源图片生成**。 |

游戏关联到 Conversation 时，可以用 **所连聊天** 控件在两者间切换。见[所连聊天](../chats/connected-chats.md#switching-between-connected-chats)。

### 在经典布局中

在电脑上，控件从聊天右上角附近的按钮打开。在手机上，它们在可移动的 **Chat tools**(聊天工具) 三点菜单里。平板会跟随摆放方向：横向时使用电脑布局和按钮，竖向时使用手机布局和 **Chat tools** 菜单。

| 控件 | 内容 |
| --- | --- |
| **Game controls**(游戏控制)（游戏手柄） | **Retry turn**、**Retry scene analysis**、Music DJ 负责播放音乐时的 **Retry Music DJ**，以及 **重试资源图片生成**。分镜作为背景时，还有重播、播放/暂停和静音。**Edit game data**(编辑游戏数据) 可以手动修正保存的数据（见[手动编辑游戏数据](sessions-and-saves.md#editing-game-data-by-hand)）。**Checkpoints**(检查点) 可以回到更早的某个时刻（见[游戏如何保存](sessions-and-saves.md#how-your-game-saves)）。 |
| **Session**(会话)（羽毛） | 会话历史、日志和会话控制。见 [Game Mode：会话与存档](sessions-and-saves.md)。 |
| **Volume**(音量)（扬声器） | **Master**、**Music**、**Sound Effects**、**TTS** 和 **Ambient** 的音量。 |
| **Game Assets**(游戏素材)（文件夹） | 场景媒体和 Asset Browser。见[游戏素材](game-assets.md)。 |
| **Connected chat**(所连聊天) | 游戏关联到 Conversation 时显示。见[所连聊天](../chats/connected-chats.md#switching-between-connected-chats)。 |

选择一个工具，电脑上会在可移动窗口中打开它，手机上则打开全宽面板。在电脑上，拖动工具的按钮即可移动它。在手机上，可以移动三点菜单，或者解锁后重新排列里面的工具。见[控制窗口及其按钮](../chats/windows-and-layouts.md#control-windows-and-their-buttons)。

也可以把某个控件留在 **Chat settings** 里。打开控件的窗口，选择 **Put back in Chat settings**(放回聊天设置)。它会作为可展开区域出现在那里，用它的弹出按钮可以再变回窗口。每局游戏都会保存你的选择。**Reset view**(重置视图) 会恢复初始布局。

**Character Profiles**(角色资料) 在电脑和手机上都留在 Chat tools 之外。把它的头像按钮拖到你想要的位置，然后打开它，选择一位队伍成员，查看或编辑其人物卡。在手机上，**Map**(地图) 也有自己的可移动按钮。两者都跟随你的聊天小组件样式，为这局游戏保存位置，并且可以在打开的窗口里锁定。

<a id="choosing-a-model"></a>

## 怎么选模型

世界生成是 Game Mode 里最难的一环。它要求模型输出一份又长又严格、一个字段都不能缺的 JSON 文档（JSON 是一种必须一字不差的文本格式，否则游戏读不了）。日常聊天表现不错的模型，在这一步照样可能失败。

- 世界生成建议用付费账号上当下能力最强的一线模型。截至 2026 年，玩家反馈几家主流服务商的旗舰档位效果都不错，比如 Anthropic Claude、OpenAI GPT 和 Google Gemini。型号名变动频繁，这里只是举例，不是固定名单。
- 我们推荐的最便宜的模型是 DeepSeek V4 Flash 和 Claude Haiku 5.5，截至 2026 年 10 月 31 日，两款都经过实际游玩测试。
- 后续回合有时可以用便宜一些的模型，因为回合要的是叙述，不是严格的 JSON。如果 GM 忘记 NPC 或者和前面的细节自相矛盾，就换回更强的模型。
- 世界生成不要用免费模型或自动路由模型。它们可能把请求路由到一个产不出合法 JSON 的小模型。小型开放权重模型通常也会失败。

完整的参数说明见[生成参数](../prompts/generation-parameters.md)。

## 一个回合的花费

Game Mode 会发起三种 AI 请求：

1. **世界生成。** 点击 **开始** 时只跑一次。这是一次大请求，返回世界总览、初始地图、NPC、队伍人物卡和小组件。
2. **游戏回合。** 每条消息都会带上当前状态重新组一份提示词。GM 负责叙述并更新世界。战斗回合的数值由引擎而不是模型计算，所以结果保持公平。
3. **会话摘要。** 结束一个会话时，GM 会写一份回顾和连贯性备注。开始下一个会话时，它会写一小段承接消息。更早的会话会被压缩成摘要，这样长战役也能装进模型。

<a id="optional-tool-planning-and-lore-searches"></a>

## 可选的工具规划与世界设定搜索

游戏中打开 **聊天设置 → 函数调用**。

- **Let the GM search lore**(允许 GM 搜索世界设定) 让 GM 按含义查找世界书里的信息。请先为这些世界书开启向量化，并将其条目向量化。搜索会遵循已启用的世界书、文件夹和当前聊天的条目开关。它们使用你的嵌入连接，也可能增加一次模型请求。即使开启了 **允许模型使用工具**，Game 聊天也需要这个开关才能查询世界书。它关闭时，工具选择器中的 `search_lorebook` 不可用。
- **Game tool provider**(游戏工具服务商) 默认为 **Same as narrator**(与旁白相同)，保留通常的工具循环（每回合最多四轮工具调用）。选择另一个连接后，会在叙述前单独执行一次规划请求。由该模型选择工具，旁白以文本形式收到工具的结果。这会让该连接每回合多一次请求。更便宜的模型可以降低费用，但可能选择不同的工具。一次规划无法连着发起第二次查询。
- **Finish rolled turns in one request**(用一次请求完成掷骰回合) 默认开启，可以在掷骰的回合省下一次请求。见 [Game Mode：骰子与技能检定](dice-and-skill-checks.md#finishing-a-rolled-turn-in-one-request)。

Claude 和 Grok 订阅连接不支持原生工具调用。相关控件会说明这一点，并保持禁用，除非选中了受支持的 **Game tool provider**。文本命令和骰子标签仍可使用。如果独立连接不存在或其请求失败，该回合会报告失败，而不是跳过工具工作继续叙述。

如果本地模型共享的 GPU 显存有限，打开 **Chat settings → Agents** 并开启 **Run Game tasks one at a time**(逐个执行 Game 任务)。这样在该 Game 聊天内，旁白、智能体和场景媒体会互相等待。此选项默认关闭，也不会针对其他聊天或应用预留 GPU。

## 开启智能体

智能体是可选的 AI 帮手，和 GM 并行运行。它们会额外发起请求，所以会增加费用。要使用它们，游戏中打开 **Chat settings → Agents** 并开启 **Enable agents**。Game Mode 里有两个比较有用：

- **Game Session Keeper** 帮忙维持各个会话之间的连贯性。
- **Music DJ** 负责挑选背景音乐。

**Review agent outputs**(审核智能体输出) 让你检查智能体产出了什么。见[智能体：聊天里的 AI 帮手](../agents/agents-overview.md)。

## 故障排查

<a id="world-generation-fails-with-a-json-or-422-error"></a>

### 世界生成报 JSON 错误或 422 错误

最可能的原因是模型没能产出完整的 JSON。按顺序试试下面几步。

1. 看看 GM 用的是哪个模型。如果是免费模型或自动路由模型，换成能力过关的付费模型。
2. 再试一次。有些失败只是偶发。
3. 把过长的背景设定或偏好内容缩短。输入太长，留给 JSON 的余地就少了。

如果一次调用几乎成功，Marinara 会提供 **Repair JSON** 窗口。设置世界和结束会话时，窗口会先提供 **重试**；点击 **手动修复回复** 才会在带行号的编辑器中打开模型的原始输出。状态栏会说明 JSON 是否有效，或者显示解析错误。设置世界时，还会在应用前列出游戏仍缺少的字段（比如 `storyArc` 或 `worldOverview`）。点击 **格式化** 整理能解析的 JSON，再点击 **应用修复后的 JSON** 使用修正结果，不必付费重试。**Repair JSON** 也会出现在会话摘要和其他结构化调用中。更多修复办法见 [Marinara Engine 故障排查](../TROUBLESHOOTING.md)。

### 明明选了黑暗基调，GM 却讲得很欢快

检查游戏的 **故事风格** 是否为 **标准**：**温和** 会有意让挫折保持轻微（见[温和的故事风格](story-settings.md#the-gentle-story-style)）。有些模型总是保持乐观。在设置页的 **偏好** 字段里写一条明确的指令，比如“叙述保持阴郁，失败不要美化”。或者换一个默认口吻贴合这个基调的模型。

<a id="the-model-declines-a-turn"></a>

### 模型拒绝一个回合

模型拒绝编写这一回合时，会弹出 **The model declined this request** 提示。有些模型会因游戏分级指南、预设或角色卡中的某些措辞而拒绝生成。按顺序试试：

1. 重试这个回合。有些拒绝只发生一次。
2. 如果编辑过分级准则，打开 **聊天设置 → 提示词预设**，将 **Rating guidelines** 重置为内置文本。
3. 为这局游戏换一个模型。
