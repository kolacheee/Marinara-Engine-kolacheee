# Roleplay 模式：入门

Roleplay(角色扮演) 是用来讲故事的聊天模式。它会在消息背后加上一块舞台（背景和角色立绘），还有一个显示故事细节的抬头显示（HUD）。智能体是跟着回复一起运行的帮手，比如追踪天气的智能体，或者挑选立绘的智能体。

想演一场故事，就选 Roleplay。想普通地发消息，选 [Conversation 模式](../conversation/getting-started.md)；想要带队伍、战斗和骰子的结构化游戏，选 [Game Mode](../game/getting-started.md)。不开图像生成时，Roleplay 就是纯文字聊天：立绘位留空，背景显示为纯色，HUD 照样追踪故事。

## 开始一段角色扮演

开始之前：在 **Connections**(连接) 里添加一个账号。见[连接 AI 服务商](../connections/connecting-to-a-provider.md)。

1. 点击主页上的 **Roleplay**。或者打开聊天列表（点击右上角的 **Library**(资料库)，再点击侧边栏顶部的 **Chats**(聊天)），选择 **Roleplay** 选项卡，点击**新建**。
2. **新建角色扮演**页面会在独立标签页打开。点击顶部标题，可以给这段角色扮演起个名字（可选）。
3. 在**登场角色**下选择**角色**和**你的人设**。**添加随机角色**会从尚未加入的角色中，随机掷骰选出一个加入。角色是可选的：不选角色时，页面会显示 `No characters: the AI narrates.`，仍然可以开始。
4. 在**叙事方式**下检查**模型**和**预设**。默认预设适合大多数聊天。
5. 回答**预设**下方的故事选择。第一次使用时，**内容尺度**没有默认值，必须先选 **NSFW** 或 **SFW** 才能开始。之后在这台设备上用同一预设新建角色扮演时，会沿用上次的尺度，仍然可以修改。
6. 点击底部的**开始**。

底栏会提示还缺什么：**选择模型即可开始**，或**还需做出 1 项故事选择**（点击可跳到对应选项）。页面上的所有内容之后都能在 **Chat settings**(聊天设置) 里修改。

### 故事选择

这些选项来自预设。默认预设 **Marinara's Universal Preset** 中的选项如下：

| 选项 | 设置内容 |
| --- | --- |
| **AI 扮演** | AI 在故事中扮演谁。见下文。 |
| **内容尺度** | **NSFW**：含露骨内容，仅限成人。**SFW**：可以有浪漫情节，性行为一笔带过，暴力不含血腥描写。必选。 |
| **叙述方式** | **第三人称**、**第二人称**或**第一人称**。 |
| **叙述视角** | **你的视角**：只限你看到和知道的内容。**Character's**(角色视角)：只限角色知道的内容。**全知**：可以描写任意角色的想法。 |
| **时态** | **Past**(过去)、**Present**(现在) 或 **Future**(将来)。 |
| **回复长度** | 从 **One Sentence**(一句话) 到 **Chapter**(章节)。**Flexible**(灵活) 让 AI 自行选择。 |
| **回复语言** | AI 写作所用的语言。 |

**AI 扮演**有三个选项：

新建角色扮演时，默认选中 **Roleplayer**(角色扮演者)；添加第二个角色后，会改为 **Game Master**(游戏主持人)，除非你已经把其他身份保存为此预设的默认值。

- **Game Master**：掌管世界和所有其他角色，适合涉及许多人和地点的冒险。
- **Roleplayer**：像共同作者一样扮演角色，适合与单个角色一对一的场景。
- **Writer**(作者)：像小说家一样，以作者身份写故事。适合更看重故事文字、而非来回互动的情况。

勾选**记住此预设的这些选择**，下次就会沿用相同答案。**保存为默认**会把整个页面的设置保存为新角色扮演的起点。**使用聊天方案**会打开选择页面，选一个已保存的聊天方案，再点击**应用并开始**（见[聊天方案](../chats/settings-profiles.md)）。

**背景**设置聊天的背景图。点击**更多选项**可以找到其余设置：**世界书**（一组世界设定，相关关键词出现时 AI 就会读到）、**智能体**、**参数**和**显示样式**（**经典**或**视觉小说**）。只有先从**资料库 → 智能体**下载智能体，它们才会出现在这里。

角色扮演开始后，聊天里的 **?** 帮助按钮会打开简短的帮助浮层，用数字标出聊天的各个部分；点击任意位置即可关闭。在消息框里输入第一条消息，然后按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>（Mac 上是 <kbd>Cmd</kbd>+<kbd>Enter</kbd>）或点击发送按钮。在 Roleplay 里，<kbd>Enter</kbd> 用来换行。

## 舞台：背景、立绘和 HUD

- **Background**(背景)：铺在消息后面的整屏图像，切换时会淡入淡出。**Background** 智能体可以每回合挑一张，你也可以给每个聊天固定一张。见 [随故事变化的背景](backgrounds.md)。
- **Sprites**(立绘)：舞台上的角色图片。每个开启了立绘的角色都可以出现。角色卡上需要有立绘库，否则这个角色的立绘位就是空的。见[角色立绘](../characters/sprites.md)。
- **HUD**：你的追踪器（日期、时间、天气、位置、在场角色、物品、任务、属性）。在 **Chat settings → Agents** 里开启。见 [Roleplay 的 HUD 与追踪器](hud-and-trackers.md)。

### 立绘显示控制

打开右上角的 **Chat settings**，进入 **Agents**，找到 **Expression Engine** 卡片。这个智能体负责挑选立绘表情。至少有一个角色开启立绘之后，这些控件才会出现。

| 控件 | 作用 |
| --- | --- |
| **Sprite source**(立绘来源) | 选择 **Expressions**、**Full-body**，或两者都选。至少要留一个开着。 |
| **Expression size**、**Full-body size** | 设置每种立绘的大小。 |
| **Expression opacity**、**Full-body opacity** | 设置每种立绘的透明程度。 |
| **Default side**(默认站位) | **Left** 或 **Right**：新立绘一开始站在哪一边。 |
| **Expression avatars**(表情头像) | 开启后，消息头像会使用角色当前的表情立绘。 |

这四个大小和透明度滑块只保存在当前浏览器里，不会同步到其他设备。

手动挪动立绘：

1. 点击舞台上的 **Arrange**(排列) 按钮，它会变成 **Done**(完成)。
2. 拖动立绘，再点它上方的小对勾确认。
3. 点 **Done** 结束。**Reset**(重置) 会清空所有自定义摆放。

想用输入的方式指定表情，发送 `/emote happy` 给整个场景设定表情，或发送 `/emote "Aria" angry` 只给一个角色设定。只发送 `/emote`，会列出每个角色可用的表情。

如果没有成功：角色需要上传过立绘库。没有立绘库，表情智能体照样在跑，只是没东西可显示。

## 聊天工具

聊天工具是 **Chat settings** 里的各个区域：搜索、分支、摘要、活动上下文、Agent activity、Author's Notes 和 Gallery(图库)。用右上角的 **Chat settings** 按钮打开它（手机上是滑块图标）。每个区域的作用见[聊天设置](../chats/chat-settings.md)，弹出方法见[把区域弹出为独立窗口](../chats/chat-settings.md#popping-a-section-out-into-its-own-window)。

### Author's Notes

**Author's Notes**(作者注释) 是 AI 每次回复或每隔几次回复会读到的一段笔记。它适合放长期有效的提醒，比如语气规则或者某个隐藏设定。

1. 打开 **Chat settings**，再打开 **Author's Notes**。在手机或竖向平板上，它在**全部设置**中的**写作**下；在电脑上，它位于**图库**之后。
2. 写下笔记，例如：“把语气写得阴郁又悬疑。”
3. 拿不准的话，**Injection depth**(注入深度) 保持原样就行。它决定笔记插在聊天里的哪个位置：0 表示放在最新一条消息之后，4 表示放在距末尾四条消息的位置。

**注入深度**旁边还有两个设置：

| 设置 | 作用 |
| --- | --- |
| **每 N 条消息** | 注释的发送频率。1（默认值）表示每次回复都发送，0 表示关闭。设为 3 时，聊天里你发送的消息数每达到 3 的倍数，就会发送注释，和 SillyTavern 一样。 |
| **角色** | 注释以谁的身份发言。**系统**（默认值）会在指定深度把注释作为指令发送。**用户**或**助手**则把注释附加到该深度的用户消息或角色消息末尾，不单独发送一条消息，因为大多数模型要求顶部只有一条系统消息，之后用户与 AI 轮流发言。如果该深度的消息属于另一种角色，就会附加到更早的、最近一条属于所选角色的消息上。 |

**查看提示词**会显示注释加入了哪条消息。见[查看提示词](../chats/peek-prompt.md)。

也可以在消息框里设置注释：输入 `/note`，后面跟上文字。见[斜杠命令](../chats/slash-commands.md)。

笔记较长时，在电脑上拖动输入框的底角把它拉大。Author's Notes 在 Game Mode 和 Conversation 模式里的用法完全一样。

## 智能体活动

**Agent activity**(智能体活动) 显示聊天里的智能体做了什么。聊天用上智能体或 Advanced Memory 后，它就会出现。它在 **Chat settings** 里是紧挨着 **Agents** 下方的独立区域，也出现在 Tracker Panel 底部，以及电脑上的 Trackers 窗口底部。

- **Activity**(动态) 选项卡：智能体保存下来的输出，也就是思维气泡。可以逐条关闭，或用 **Clear all**(全部清除) 一次清空。自定义智能体的输出也在这里。
- 智能体工作时，它的图标会变成转圈的加载动画。某个智能体失败时，图标上会出现一个圆点，直到你打开它为止。
- 失败的智能体会列出来，并附带重试按钮。这里还能停止正在运行的智能体、重跑追踪器，以及使用 **Clear Trackers**(清空追踪器)。
- **Injections**(注入) 选项卡：只有开启 **Debug mode**(调试模式) 时才显示（**Settings → Advanced → Troubleshooting**(设置 → 高级 → 故障排查)）。它列出上一条回复生成之前，写作类智能体保存下来的提示词片段。这类智能体包括按你的风格规则重写回复的 **Prose Guardian**，以及负责推动剧情的 **Narrative Director**。片段可以查看、编辑和重跑。编辑只影响重新生成同一条回复时用到的内容，这样重新生成才可复现。它不会改动屏幕上已有的回复。

全部智能体见[智能体：聊天里的 AI 帮手](../agents/agents-overview.md)。推动剧情的智能体见 [Narrative Director 与 Secret Plot](narrative-director.md)。

## 战斗与场景

- Roleplay 带一层轻量的战斗。添加 Combat 智能体，然后点输入框上方的 **Encounter**(遭遇战)。见[战斗遭遇战（Roleplay）](combat-encounters.md)。
- 场景是一条侧分支，用来插一段闪回或去一个支线地点。见[场景：分支出一段角色扮演](scenes.md)。
- 想引导剧情，见 [Narrative Director 与 Secret Plot](narrative-director.md)。
- 想按桌面规则游玩、带掷骰检定和人物卡，见[Roleplay：按规则集游玩](rulesets.md)。

## 挑选模型

聊天连接负责写角色的文字。更强的模型能在长场景里稳住角色的口吻。智能体连接跑的是读状态、挑表情这类结构化小任务，小模型容易做错。很多人把聊天放在强模型上，把智能体放在又快又便宜的模型上。如果 HUD 的数值或者立绘老是出错，就把智能体换到更强的模型上。采样参数见[生成参数](../prompts/generation-parameters.md)。

## 命令

这些都是可选功能。命令是角色可以自己执行的动作，以简短的方括号文字写在回复里，比如 `[illustrate: ...]`。Marinara 读到方括号后会执行动作，并把方括号从消息里隐藏掉。

### 开启命令

1. 打开 **Chat settings → Agents**，展开 **Commands**(命令)。
2. 打开顶部的 **Commands** 开关。里面的每个命令一开始都是关闭的。
3. 开启你想要的命令。灰掉的命令会显示它还缺什么。

- **Illustrations**(插图)、**Video clips**(视频短片)：在这个聊天里添加 Illustrator 智能体。
- **Combat**(战斗)：在这个聊天里添加 Combat 智能体。
- **Soundtrack**(配乐)：添加 Music DJ 智能体，并开启智能体。
- **Personal Notes**(个人笔记)、**Reminders**(提醒)、**Whisper**(耳语)：使用单人聊天，或使用 **Individual**(各自独立) 生成的群聊。
- **音效提示**：播放游戏资源中的音效无需额外设置。要生成新音效，选择一个开启了音效的 Music & Sound Effects 连接。
- **Documents**(文档)、**HTML Artifacts**(HTML 物件)、**Rolls**(掷骰)、**Direct Messages**(私信)、**Interruptions**(打断)：无需额外设置。

**Rolls**、**Combat**、**Documents** 和 **Whisper** 还会询问谁可以使用：**All**(所有) 角色，或者只有 **Narrator**(旁白)。旁白就是你在 **Narrator character**(旁白角色) 下选的那个角色。它可以使用仅限旁白的命令，并能读到所有人的笔记、提醒和耳语。

如果没有成功：灰掉的命令缺少所需的智能体或聊天类型。看看它开关下面的那行说明。

### 插图

开始之前：在聊天里添加 Illustrator 智能体，并开启 **Illustrations**。

这样角色就可以用 `[illustrate: subject="..." characters="..."]` 请求一张图片。图片使用这个聊天的 Illustrator 设置，显示在消息下方。

开启 **Render in-line**(内嵌显示)，每张图片就会显示在消息内部，也就是角色写下这条命令的位置。选中图片可以查看它的提示词，点 **X** 可以移除它。这项设置只对新图片生效。Illustrator 智能体自己生成的图片，以及 Visual Novel(视觉小说) 布局，都不受影响。

你也可以用 `/illustrate` 自己生成一张插图。在 Roleplay 里，这需要 Illustrator 智能体。

### 音效提示

开启**音效提示**，角色就能用 `[sound: description="..."]` 播放短音效。Marinara 会先在[游戏资源](../game/game-assets.md)中查找匹配的音效，包括初始音效、上传的音效和之前生成的音效。查找方式与 Game Mode 相同：根据文件夹名和文件名中的词匹配；开启[按含义匹配资源](../game/game-assets.md#match-assets-by-meaning)后，也会按含义匹配。

**音效来源**决定没有匹配项时怎么处理：

| 选项 | 没有匹配音效时 |
| --- | --- |
| **先查资源库，再生成**（默认） | Marinara 用**音效连接**生成新音效，并保存到游戏资源中，供以后的音效提示查找。 |
| **仅使用资源库** | 不播放音效。Marinara 不会生成任何音效，所以不需要连接。 |

如果没有成功：使用**仅使用资源库**时，上传一个文件名能说明内容的音效，或者开启**按含义匹配资源**。

### 按需生成物件

开启 **HTML Artifacts**，旁白就可以制作一件世界观内的物件，比如一页魔法书、一块招牌、信纸上的一幅草图或一段终端输出。命令是 `[html: prompt="..."]`，不需要智能体。你也可以用 `/html <what you want>` 自己要一件。

回复写完之后，物件会出现在旁白放置命令的位置。在 Visual Novel 布局里只能看到一个标记。一条回复最多生成 3 件物件，每件都是一次单独的模型请求。如果 **Immersive HTML** 智能体设置了连接，请求就用它的连接；否则用默认的智能体连接；再否则用这个聊天的连接。该连接的 **Parallel requests**(并行请求数) 设置（在账号编辑器里）决定同时运行几个。如果只要一张普通的带样式页面，内置的 **Documents** 类型免费，而且立即可用。

旁白看不到物件的 HTML。在之后的回合里，它看到的是一个简短的纯文本版本：物件里可读的文字，外加一行描述它的样子。打开消息下方的“used html command”标记，可以阅读或编辑这段文字，也可以删除物件，删除后旁白的记忆里也不会再有它。如果某次运行失败，标记会说明原因。

### 耳语与秘密

开启 **Whisper**，就能在回复里加入私下的话、秘密和幻象。命令是 `[whisper: character="name" text="the secret"]`。只能指定聊天里的一个角色，或者你的用户角色。只有这个角色、旁白和发送者会在提示词里收到这段文字。发送者是说出耳语的角色；使用 Impersonate 时，发送者就是你的用户角色。未知或有歧义的名字会被忽略，所以秘密不会泄露。

- **Reveal a secret**(揭示秘密) 会在你的屏幕上显示一条耳语。它只改变你看到的内容，不改变角色知道的信息。发给你的用户角色的耳语会立即可见。
- 用 **Edit whisper**(编辑耳语) 修改文字，然后点 **Save**(保存)。要移除一条耳语，清空它的文字再点 **Save**。**Cancel**(取消) 会保持原样。
- 你可以在自己的消息里写一条耳语，悄悄说给一个角色听。编辑角色或旁白的消息时，同样的方括号也有效。文字可以跨行，也可以保留引号，例如 `text=""I love you.""`。
- 只包含耳语的消息，对耳语没有送达的角色是隐藏的。
- 如果你对一条消息使用 **Hide from AI**(对 AI 隐藏)，只对部分角色隐藏，耳语的收件人仍会收到耳语，但收不到消息的其余部分。

智能体也能读取耳语：

- 会读取耳语的智能体有：Echo Chamber、追踪器、Lorebook Keeper 和 Long-Term Memory。在群聊里，**Smart**(智能挑选) 回复顺序也会读取耳语，所以一条耳语可能让那个角色接着回复。
- 每条耳语都标记为私密，并注明收件人。智能体根据它写出的内容，例如世界书条目或追踪器笔记，仍可能传到其他角色那里。
- 在房主主持的多人模式房间里，智能体和 **Smart** 回复顺序都收不到耳语。
- Relationship Tracker 和 Memory Nag 会自行读取聊天，目前还看不到耳语。

### 你的私人笔记

开启 **Personal Notes**，然后在自己的消息里写入 `[notes: content="your private note"]`。只有旁白会收到这些笔记，其他角色和共享智能体都收不到。通过消息的命令详情可以编辑或删除笔记。如果某个角色被禁用或移出群组，旁白就不再收到这个角色的笔记。重新启用这个角色后，笔记会恢复。

你也可以给单条消息记一条笔记：

1. 在消息下方选择 **Bookmark, pin or note**(添加书签、固定或记笔记)。
2. 填写 **Private note**(私人笔记)。默认情况下它保持私密，不会发送给模型。
3. 想分享给模型，就开启 **Show the note to the narrator character**(向旁白角色展示笔记)，并选一个角色。只有这个角色会收到这条笔记，附在那条消息旁边。分享需要单人聊天，或使用 **Individual** 生成的群聊。

**Remove note**(删除笔记) 也会停止分享。

### 视频短片

开始之前：在聊天里添加 Illustrator 智能体，并在 Illustrator 的 **Scene videos**(场景视频) 下选择一个视频连接。

开启 **Video clips**，角色就可以用 `[video: subject="the moment" motion="what moves and how the camera moves" characters="names"]` 为关键时刻请求一段短片。模型会收到指令：当这一刻重在动作时，优先用它，而不是 `[illustrate]`。短片从 Illustrator 的 **First frame**(首帧) 设定的图片开始（一张新的 Illustrator 图片、角色的头像或立绘，或者不用图片）。短片准备好后会在回复里播放。只有 **Video Run Interval**(视频运行间隔) 允许时才会提供短片，而且它计入 **Videos per reply**(每条回复的视频数)。

### 角色打断

开启 **Interruptions**，角色就可以在适合打断的时候截断最新一条消息。命令是 `[interrupt: part="a verbatim phrase of at least three words"]`。Marinara 会在回复紧前面的那条消息里找到这个片段，保留到片段为止的文字，并以破折号结尾。对白会保留右引号。如果找不到这个片段，或者匹配到两处，消息保持不变。

想找回原文，打开回复的命令信息，选择 **Restore original message**(恢复原始消息)。重新生成时会先恢复完整的原文，让新回复重新选择。选择已有的备选回复时，会应用那条备选回复的打断，除非你已经恢复过原文。你之后的手动编辑会保留。

## Echo Chamber

**Echo Chamber** 是一个可选智能体，会给你的场景加上一批实时观众来做出反应，效果像直播弹幕，按定时器不断刷出新反应。在 **Chat settings → Agents** 的 **Echo Chamber** 卡片上开启它。

- 电脑上，拖动标题栏可以移动它，拖动边缘可以调整大小。固定后它会保持打开。**X** 会把它收起为可以移动的按钮。
- 手机上，它最初以小窗口显示在消息上方。拖动标题栏可以移动它，拖动边缘或角落可以调整大小。固定后，点击别处它也会保持打开；锁定可以避免误移动。
- 它会使用 **Settings → Appearance → Chat buttons & windows**(设置 → 外观 → 聊天按钮与窗口) 中的 **Chat widget style**(聊天组件样式)。每个聊天都会记住自己的布局。

## CYOA 选项

CYOA 是 Choose Your Own Adventure(自选冒险) 的缩写。CYOA Choices 智能体默认关闭，而且只在 Roleplay 里有效。开启后，它会在回复之后加上可点击的选项按钮，点一个选项，它就作为你的下一条消息发出去。点击**重新随机**可生成一组新选项，或点击**引导**输入希望新选项如何发展。想合并几个选项，或者先改一改再发，就在 **Settings → Chatting → Message box**(设置 → 聊天中 → 消息输入框) 中开启 **Add CYOA choices to the message box instead of sending them**(把 CYOA 选项放进消息框，而不是直接发送)。之后点击选项只会把它的文字加进消息框。

## 故障排查

| 症状 | 解决办法 |
| --- | --- |
| HUD 里的某个值不对。 | 手动改掉它，再锁定，下一次运行就不会动它。见 [Roleplay 的 HUD 与追踪器](hud-and-trackers.md)。如果数值总是跑偏，换一个更强的智能体模型。 |
| 立绘不变。 | 检查这个角色有没有立绘库。也可以用 `/emote`。 |
| 背景一直不换。 | **Background** 智能体是从你的背景库里挑的，所以多加几张背景。见 [随故事变化的背景](backgrounds.md)。 |
| 重新生成的回复还是走错方向。 | 开启 **Debug mode**，打开 **Agent activity → Injections**，在重新生成之前编辑或重跑保存下来的片段。 |

更多帮助见 [Marinara Engine 故障排查](../TROUBLESHOOTING.md)。

## 相关指南

- [随故事变化的背景](backgrounds.md)
- [Roleplay 的 HUD 与追踪器](hud-and-trackers.md)
- [战斗遭遇战（Roleplay）](combat-encounters.md)
- [Narrative Director 与 Secret Plot](narrative-director.md)
- [Roleplay：按规则集游玩](rulesets.md)
- [场景：分支出一段角色扮演](scenes.md)
- [角色立绘](../characters/sprites.md)
- [把 Conversation 聊天连接到 Roleplay 或 Game](../chats/connected-chats.md)
- [宏](../prompts/macros.md)
