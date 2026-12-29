# 随故事变化的背景

Roleplay(角色扮演) 聊天会在消息后面铺一整张场景图。背景可以保持不变，也可以随着故事变化：**Background**(背景) 智能体从已有图片里挑选，固定了背景的地点始终显示对应图片，角色图库里的背景则会跟着角色出现在每个聊天里。图片切换时，Marinara 会把旧图淡出、新图淡入。

这些功能都不要求图像生成。没有图像模型时，可以从上传的图片里挑选；完全没有图片时，背景就显示为纯色。

## 背景功能一览

| 想做什么 | 使用什么 | 指南 |
| --- | --- | --- |
| 给这个聊天放一张背景图 | **Chat settings → Background**(聊天设置 → 背景) | [给单个聊天指定背景](#set-a-background-for-one-chat) |
| 让背景随场景变化 | **Background** 智能体 | [让 Background 智能体挑选背景](#let-the-background-agent-pick) |
| 让一个地点始终保持同样的样子 | 为地点固定背景 | [为地点固定背景](#pin-a-background-to-a-place) |
| 让角色的房间出现在角色参与的每个聊天里 | 图库背景 | [跟随角色的背景](#backgrounds-that-follow-a-character) |
| 为新地点、天气和时段绘制新图 | **插画师** 智能体 | [Illustrator 绘制的背景](../media/scene-backgrounds.md) |
| 上传图片、添加标签、整理图片或设置模糊 | 背景库 | [背景库](../appearance/chat-backgrounds.md) |

故事抵达某个地点时，Marinara 按以下顺序决定背景：先看这个聊天为该地点固定的图片，再看指定了该地点的图库背景，最后由 Background 智能体挑选。固定地点和图库地点要自动切换图片，Marinara 必须从 **World State** 的地点信息或 **World Maps** 知道故事在哪里。两者都没有时，Background 智能体仍能按地点查看图库背景。都不合适时，Illustrator 才会绘制新图。无论最终选择哪张，背景库中有符合故事天气和时间的天气或时段版本时，就显示该版本。

<a id="set-a-background-for-one-chat"></a>

## 给单个聊天指定背景

1. 打开这个聊天，再打开 **Chat settings → Background**。
2. 点击一张 **Recent**(最近使用) 图片，或点击 **Browse library**(浏览背景库)，选一张图片。

它只改变这一个聊天。想换回默认背景，点击预览上的 X（**Clear selection**(清除选择)）。**Settings → Appearance → Backgrounds**(设置 → 外观 → 背景) 末尾的选择器也会对当前打开的聊天执行同样的操作。还没有图片？见[导入背景](../appearance/chat-backgrounds.md#import-a-background)。

## 天气和时间如何改变画面

故事里的天气和时段可以通过三种方式改变场景。它们可以一起使用，也可以只用其中一种。

| 改变的内容 | 你看到的效果 | 开启它 |
| --- | --- | --- |
| 动态天气 | 在背景上绘制的雨、雪、雾、花瓣、星星或月亮 | **设置 → 外观 → 效果** 里的 **动态天气效果（雨、雪、雾等）**（默认开启） |
| 图片本身 | 把同一个地点重画成雨中、雪中、黎明或夜晚的样子 | Illustrator 卡片上的 **背景的天气变体** 和 **背景时段版本**，或者[自己制作](#make-a-weather-or-time-of-day-version-yourself) |
| 主题 | 主题为背景装饰和天气设定的颜色 | 为天气设定了样式的主题。见[主题里的天气](../appearance/theme-weather.md) |

天气和时间来自 **World State** 智能体；如果聊天用 **World Maps** 管理地点，则来自 World Maps。资料库里已有的版本会免费显示。它不需要单独运行智能体，也不需要新图片。

<a id="set-the-weather-yourself"></a>

### 自己设置天气

让天下雨并不需要智能体：

1. 在 Roleplay 聊天里打开 **聊天设置 → 背景**。
2. 在 **天气效果** 下选择一种，例如 **雨**、**雷暴**、**雪**、**雾**、**落花** 或 **极光**。天气会立刻出现。
3. 要停止，请选择 **无**。

如果 **World State** 智能体已开启，故事里的天气变化时，它会替换你的选择。想保留自己的选择，请锁定 **天气** 的值：见[锁定模式](hud-and-trackers.md#lock-mode)。

<a id="make-a-weather-or-time-of-day-version-yourself"></a>

## 自己制作天气或时段版本

图片是白天的卧室，故事却从雨夜的卧室开始。不必等 Illustrator 自动处理：

1. 打开这个聊天，再打开 **Chat settings → Background**。
2. 在 **生成此背景的版本** 下选择 **天气** 和 **时段**。**原画** 会让对应部分保持原图的样子。
3. 点击 **生成版本**。

Illustrator 的图像连接会以原图为基础重绘，图库图片也支持，聊天随后显示新版本。它会保存到背景库，之后可以直接复用，不必再次生成。若该版本已经存在，就立即显示。图像连接必须支持以图片为起点。

### 用自己的图片作为变体

没有图像连接，或者已经有夜景图？按上面的方法选择**天气**和**时段**，然后点击**上传版本**并选择文件。Marinara 会以变体名称将它保存在原图旁边，并显示出来。之后故事里每逢这种天气或时段，就会切换到它，和重绘的变体一样。再次为相同天气和时段上传，会替换原来的变体。

没有能重绘图片的图像连接时，**生成版本**会保持灰色；未选择天气或时段时，**上传版本**会保持灰色。

<a id="let-the-background-agent-pick"></a>

## 让 Background 智能体挑选背景

**Background** 智能体会在每次回复之后运行。它读取场景，从你所有的背景里挑出最贴合的一张。它只挑已有的图片；想绘制新图，用 Illustrator。

1. 打开 Roleplay 聊天，再打开右上角的 **Chat settings**(聊天设置)。
2. 打开 **Agents**(智能体)，开启 **Enable agents**(启用智能体)。
3. 添加 **Background** 智能体。

之后，背景会随故事地点自动切换。智能体读取的是文字，而非图片，因此会根据以下信息选择：

- **背景库图片**：文件名和标签，包括文件夹中的图片。
- 聊天角色和用户角色的**图库背景**：标注的地点（例如 `dorm kitchen`）和描述。
- 此聊天的**固定地点**：所固定图片的名称。

若背景库图片的文件名只有随机字母和数字（例如 `70c60b32-6b8c-….jpg`），又没有标签，就会被排除，因为没有信息说明它画的是哪里。添加地点标签或清楚的名称后，就能参与选择。当 **嵌入** 模型能读取图片时，例如内置的 Nemotron-3.5-Embed-1B，仍会列出最多 40 张这样的图片，每张附上画面最像的两类地点（例如“城堡、塔楼”）。Marinara 读取图片后的下一回合起，该图片才会参与选择；使用处理器读取时，每张约需 10 到 15 秒。如果列表中没有图片显示场景所在的地点，智能体会保留当前图片，不会猜测。

**聊天设置 → 背景** 会在预览下方说明当前图片被选中的原因。手动选择图片后，这行文字会消失。

如果没有成功：只有一两张背景时，智能体会反复选择它们。往背景库里多加一些。如果很慢，检查智能体的连接：连接一次只能处理一个请求时，它需要等待 Lorebook Keeper 等其他智能体。

<a id="pin-a-background-to-a-place"></a>

## 为地点固定背景

想让一个地点始终保持同样的样子，就用这个功能：John 的卧室始终显示 `john-bedroom`，你自己的卧室始终显示 `my-bedroom`。故事来到已固定背景的地点时，无论 Background 智能体原本会选什么，都会显示为这里固定的图片。

1. 打开右上角的 **Chat settings**，再打开 **Background**。
2. 在 **Pinned places**(固定背景的地点) 下点击 **Add place**(添加地点)。
3. 点击空白图片，选择背景。按故事里的写法输入地点，例如 `John's bedroom`。
4. 可选：在下面添加故事可能用到的其他名称，用逗号分隔，例如 `John's room, the master bedroom`。

更快的办法：故事正好在某个地点、显示的图片也合适时，点击 **Pin this picture to "John's bedroom"**(将这张图片固定到“John 的卧室”)。

固定背景需要知道故事发生在哪里，所以会使用 **World State**(世界状态) 智能体的地点（或 World Maps）。列表底部会显示 **Story is at**(故事所在地点) 和地点名称，正在使用的固定背景会标上 **Here**(此处)。

### 地点如何匹配

- 最具体的名称优先。`John's bedroom` 和 `{{user}}'s bedroom` 不会混淆；普通的 `bedroom` 固定项只用于没有单独固定背景的卧室。
- 中间多一两个单词也能匹配：“John's guest bedroom”会匹配 `John's bedroom`，除非另一项固定背景的名称与这个地点完全一致。匹配不会跨过逗号，也不会跨到另一个所有者，所以“John's house, Mara's bedroom”不会算作 John 的卧室。
- `{{user}}` 是你的用户角色名，`{{char}}` 是聊天里的任意角色名，所以 `{{user}}'s bedroom` 会匹配“Alyssa's bedroom”。
- “My”和“our”指的是消息的作者。John 的回复说故事发生在“my bedroom”时，指的是 John 的卧室；他回复中的“your bedroom”指你的卧室。在你自己的消息里，聊天只有一个角色时，“your bedroom”指那个角色的卧室。
- 大小写、重音符号和撇号不影响匹配。名称按完整单词匹配：`John` 不会匹配“Johnson”。
- 使用 **World Maps**(世界地图) 时，改为从 **World Maps place**(世界地图地点) 列表里选择地点。为建筑固定的背景也适用于其中没有单独固定背景的房间。

### 固定背景会改变什么

- 到达地点时会显示一次对应图片。停留期间如果手动选择了别的背景，就会一直保留你选的图片，直到故事离开这个地点。
- 在固定背景的地点，Background 智能体不能切换图片，Illustrator 也不会绘制新背景。开启 **背景的天气变体** 或 **背景时段版本** 后，固定图片仍会使用雨、雪、雾或夜晚版本。

如果没有成功：检查列表下方的 **Story is at** 是否显示了地点，以及其中是否逐字包含某个固定背景的地点名称。

<a id="backgrounds-that-follow-a-character"></a>

## 跟随角色的背景

角色或用户角色的 **Gallery**(图库) 中的图片可以标记为背景。之后，这张图会出现在该角色参与的每个聊天里，不用逐个聊天设置固定背景。

1. 打开角色的 **Images → Gallery**(图片 → 图库)。点击图片上的标签按钮，选择 **Use as background**(用作背景)。
2. 输入图片展示的地点，用逗号分隔，例如 `{{char}}'s bedroom, {{char}}'s room`。在角色图库里，`{{char}}` 指这个角色；在用户角色图库里，`{{user}}` 指这个用户角色。如果图片不对应某个地点，就留空。

之后，图片的标签按钮会显示 **Background:**(背景：) 和对应地点。点击它可以 **Edit places**(编辑地点) 或 **Remove background tag**(移除背景标签)。

在有这个角色的聊天里，**Chat settings → Background** 会在 **From character and persona galleries**(来自角色和用户角色图库) 下列出这些图片。点击一张即可使用。标有地点的图片也会像固定背景一样生效，列在 **Pinned places** 下，并标注“In John's gallery, follows them into every chat”。同一地点既有聊天里设置的固定背景，又有图库图片时，聊天里的固定背景优先。

### 把聊天图片移入角色图库

Illustrator 在某个聊天里绘制的背景，可以永久归到角色名下：

1. 在聊天里打开 **Chat settings → Gallery**(聊天设置 → 图库)。
2. 点击图片上的人形按钮（**Add to a character's or persona's gallery**(添加到角色或用户角色的图库)），选择它属于谁。

背景标签和地点会一起保留。图片不会复制一份，删除聊天后也会留在角色的图库里。以 **Marinara Native** 格式导出角色时，这些标签也会保留。

图库背景也有天气版本。雨天或雪天版本会以 `gallery-…--wx-rain.png` 这样的名称保存在背景库里。

## 相关指南

- [Illustrator 绘制的背景](../media/scene-backgrounds.md)：绘制新地点、天气和时段版本，以及窗户蒙版。
- [背景库](../appearance/chat-backgrounds.md)：上传、标签、文件夹和模糊。
- [角色与用户角色图库](../characters/galleries.md)
- [Roleplay 模式：入门](getting-started.md)
