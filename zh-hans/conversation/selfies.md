# 自拍

自拍是角色为自己生成的一张图片，并在 Conversation(对话模式) 聊天中发出，就像在聊天软件里分享照片一样。也可以手动请求角色或用户角色的自拍。本指南介绍如何开启自拍、选择它的外观、手动请求一张，以及视频消息。

自拍来自可选的 **Illustrator** 包，并使用图像生成。每张自拍都是一次发送给你所选服务的图像请求，因此在你完成设置之前，自拍功能一直关闭。它们不同于 Roleplay(角色扮演) 和 Game Mode(游戏模式) 中的场景图片。

## 开启自拍

**开始之前：** 从 **Library → Agents**(资料库 → 智能体) 安装 **Illustrator**，并添加一个图像连接，即为生成图片的服务保存的密钥或地址（参见[图像生成服务商与设置](../media/image-providers.md)）。

1. 打开一个 Conversation 聊天，然后打开 **Chat settings**(聊天设置)。
2. 找到 **Agents**(智能体) 部分，然后打开 **插画师设置**。
3. 开启 **生成的自拍**。自拍设置会出现在它下方。
4. 在 **Selfie model**(自拍模型) 中选择图像连接，或留空以使用默认图片模型（**连接 → 任务**）。

开启 **生成的自拍** 也会打开本聊天的总开关 **Commands**(命令)。

只有存在图像模型时，角色才会发送自拍：可以是 **Selfie model**，也可以是默认图片模型。两者都没有时，设置中会显示 “Choose a Selfie Provider to let characters generate selfie images.”

如果没有成功：只有安装了 Illustrator，**插画师设置** 才会显示。自拍还需要开启 **Selfies**(自拍) 命令（参见[选择角色可以使用的命令](getting-started.md#choose-which-commands-a-character-can-use)）。

## 自拍设置

以下设置都位于 **插画师设置** 中，且只对当前聊天生效。

- **Selfie model**：负责绘制图片的图像连接。默认值为 **图片默认值**：即 **连接 → 任务** 中的默认图片模型。没有默认图片模型时，显示 **无（没有默认图片模型）**。
- **提示词模型**：撰写图片描述的文本模型。默认值为 **Agent default**：先使用 Illustrator 自己的模型，否则使用智能体模型，再否则使用聊天的模型。
- **Image style**：一组保存好的画风词，例如 “anime”。默认值为高级设置中风格方案的默认风格。参见[图像风格方案](../media/style-profiles.md)。
- **Images per generation**：每次生成时，为每张插图或自拍制作多少个变体。
- **Resolution**：图片尺寸。自拍有图像模型时就会显示。默认值为 896x1152。
- **发送头像参考图**：把自拍中角色或用户角色的头像或立绘作为参考图发送。默认关闭。只有图像服务接受参考图时才有效。已打开 **用作插图参考** 的[角色设定图](../characters/sprites.md#character-sheet)会代替头像发送，即使此设置关闭也一样。
- **附加卡片外观**：把自拍中每个角色或用户角色的 **Appearance**(外观) 文字加入提示词。默认关闭。

**Resolution** 可选：512x512、512x768、768x768、768x1024、896x1152 和 1024x1024。896x1152 是一种高的竖构图，适合大多数自拍。

**发送头像参考图** 和 **附加卡片外观** 都提供 **Off**(关闭)、**Images only**(仅图片)、**Videos only**(仅视频) 和 **Images and videos**(图片和视频) 选项。

如果角色卡或用户角色正在使用 **Image tags**(图片标签)（编辑器里 **Appearance** 的 **Image tags** 标签页，勾选 **Use for image prompts**(用于图片提示词)），Marinara 会发送这些标签，而不是 **Appearance** 的文字描述。聊天里生效的 Appearance 替代版本会使用自己的标签或文字描述。如果 **Appearance** 是为故事写的，不适合生成图片，就可以用它。开启 **附加卡片外观** 且自拍中只有一个角色或用户角色时，其 **Negative tags**(负面标签) 会加入负面提示词。群体自拍则不会加入。

角色在回复里发送的自拍，也会带上这次回复中激活的世界书条目 **Reference images**(参考图) 里的图片，前提是图像服务接受参考图。这不需要开启任何设置。Stability AI、Arli AI、SD Web UI 和 Draw Things 收不到这些图片，因为它们会把条目的图片作为生成自拍的初始图像。手动请求自拍时，不会发送这些图片。

<a id="ask-for-a-selfie-by-hand"></a>

## 手动请求自拍

在消息框里输入 `/selfie`，或点击聊天 **图库** 中的 **自拍**。每张自拍都使用 **Selfie model**，并消耗一次图像请求。

1. 输入 `/selfie`，然后写谁在画面中，再写图片要呈现什么：
   - `/selfie at the beach`：聊天中的第一个角色，在海滩上。
   - `/selfie Emma at the beach`：角色 Emma。如果只有一个角色用这个名字，输入名字即可。否则输入全名。
   - `/selfie me in the rain`：你的用户角色。也可以用 `myself` 或用户角色的名字。
   - `/selfie Emma with="James, me" at the beach`：集体自拍。Emma 拍照，James 和你一起入镜。`with=` 放在拍照人的名字后面，最多可添加 6 人。可以写全名、仅一位角色使用的名，或 `me`。
2. 点击 **发送**；如果当前聊天模式开启了 **按 Enter 发送**，也可以按 <kbd>Enter</kbd>。
3. 如果开启了 **Review prompts before sending**（**设置 → 媒体 → 生成默认设置**），检查或编辑提示词，然后点击 **生成**。取消则不会发送图像请求。

自拍会以入镜人物的一条新消息发出，同时存入图库。你自己的自拍会作为你的消息发出，不会请求回复。如果希望角色回答，请再发送一条消息。之后的回复会像处理角色发来的自拍一样，读到简短的照片内容备注。

撰写图片提示词的模型还会用一句直白的话描述画面内容。点击图片，就能在提示词上方看到这句话。后续回复会读取这句话，而不是提示词。如果开启了 **图像描述**，则会读取描述模型提供的说明。如果模型没有写这句话，图片就不会附带它，后续回复会读取提示词开头的内容。

写照片描述的模型会读取最近的聊天消息，条数与 Illustrator 绘图时相同，由它的 **Agent Budget** 决定。名字后输入的文字最后交给模型，用来引导它绘图。输入 `/selfie me group selfie with everyone` 之类的请求，可以让所有角色入镜。你拍的自拍也会包括你自己。

加号菜单中的 **Selfie**(自拍) 一项会打开执行同一功能的表单。在 **Who's in the picture**(画面中的角色) 下，可以选择任意数量的角色，也可以选择 **Me**。第一个选中的人物发送自拍，其余人物一起入镜。表单会显示要执行的命令，例如 `/selfie "Emma" with="James, me"`。名字含逗号或引号的角色可以作为第一个选中的人物发送自拍，但不能作为其他人物入镜，因为 `with="..."` 列表无法表示这种名字。表单会提示这一点。在 `with=` 中再次写发送者的名字不会有任何效果。

群体自拍由拍照的人发布。撰写图片提示词的模型会收到其他入镜者的信息，并根据 **发送头像参考图** 和 **附加卡片外观** 设置，使用每个人自己的外观和参考图来绘制。不会加入他们的 **Negative tags**。后续回复会看到类似 `[Emma sent a selfie with James and Fel: …]` 的说明。

名字不会只匹配单词的一部分。在 `/selfie a cozy morning` 中，整段文字都用来描述图片。要确保名字被当作名字读取，可以加上引号：`/selfie "Emma Frost" waving`。

要改用 Gallery：

1. 打开 **Chat settings**，并展开 **Gallery**(图库) 部分。
2. 点击 **Selfie**(自拍)。如果有多个角色，请在按钮旁边的列表中选择由谁拍摄。
3. 等待，直到按钮显示 **Generating...**。

你会看到 “Selfie generated.”，图片随即出现在聊天中。

如果没有成功：图片生成后若无法发布，会保留在 Gallery 中，并显示“The selfie was saved to the Gallery.” `/selfie me` 需要先为聊天选择用户角色。

## 角色如何发送自拍

角色会自行决定何时发送自拍。你无需输入任何内容。Marinara 生成图片并发布，之后的回复会看到一段简短的备注，说明图片展示了什么。

如果聊天中有在回复之前运行并添加文本的[自定义智能体](../agents/custom-agents.md)（即采用 **Pre-Generation**(生成前) 和 **Context Injection**(上下文注入) 的智能体），撰写图片描述的模型也会读取它们为这次回复写下的内容。因此，负责记录角色身在何处、穿着什么或拿着什么的智能体，也会影响图片。两者不一致时，以自拍自身的描述为准。你手动请求自拍时，不会读取这些备注。

在开启 **角色互动轮次** 的群聊中（**聊天设置 → 自主消息**），角色也可以与聊天中的其他角色一起自拍。在标记里写上这些人的名字，他们都会出现在照片里。如果关闭了 **Character exchanges**，或者写的名字不属于当前聊天中的角色，照片只会展示发送自拍的角色。关闭 **Character Exchanges** 时，即使角色在自己的回复里请求“group selfie with everyone”，也只有发送角色入镜。你自己输入同样的请求时，它仍表示让整个聊天中的人物一起入镜。

如果没有成功：如果消息中直接显示 `[selfie...]` 文字，请检查聊天是否处于 Conversation 模式，**Commands** 和 **Selfies** 是否已开启，**生成的自拍** 是否已开启，以及 **Selfie model** 或默认图片模型是否已设置。如果生成已开始但失败，请阅读有关图像连接的错误信息。

## 重新生成自拍

1. 点击聊天中的自拍，将其打开。
2. 点击 **Regenerate image**(重新生成图片)（固定按钮旁边的圆形箭头）。
3. 如需要，可编辑提示词，包括 **Character prompts**(角色提示词)。选择一个 **Image model**(图像模型)，或保留 **Chat's image provider**(聊天的图像服务商)。
4. 点击 **Generate image**(生成图片)。

新图片会替换消息中的旧图片，旧图片仍保留在 Gallery 中。如果没有修改提示词，新图片会保留描述画面内容的那句话。编辑提示词或 **Character prompts** 后，或使用 **局部重绘图片** 后，就不再保留。每次尝试都会消耗一次图像请求。在此选项出现之前制作的图片，使用的是聊天的自拍连接，而且当时没有保存它们的负面提示词和角色提示词。

<a id="video-messages"></a>

## 视频消息

角色也可以发送一段短视频。请先安装 Illustrator。自拍功能可以保持关闭。

如果想自己请求一段视频，请输入 `/video`，或输入 `/video Aster` 来选择角色。也可以点击聊天 **Gallery** 中的 **Video**(视频)，它会使用在那里选中的角色。短片会作为一条新消息到达，并在聊天中播放。它展示的是对话的最新时刻：撰写短片的模型读取的最近消息数，与 Illustrator 为图片读取的一样（即它的 **Agent Budget**(智能体预算)）。你也可以让 Gallery 中的图片动起来。短片会接续该图片，并归入最新的一条回复。

如果短片无法添加到聊天中，它仍会保存在 Gallery 的 **Videos**(视频) 选项卡下。只有当短片展示了某个角色时，该角色自己的图库才会列出这段视频（参见[角色与用户角色图库](../characters/galleries.md)）。

### 视频设置

打开 **聊天设置 → 智能体 → 插画师设置**，找到 **Video messages**(视频消息)。

- **生成的视频**：让角色自行发送视频消息。新聊天默认关闭，因为每段短片都是一次视频请求。它也会以 **Videos** 的名称显示在 **Commands** 列表中。
- **Video Run Interval**：在 **生成的视频** 开启后显示。两段短片之间必须经过的消息数。设为 **0** 会停止自动生成短片。
- **Video model**：视频连接。选择 **Default video provider**(默认视频服务商) 即使用你的默认设置。
- **First frame**：短片开始所用的图片（见下文）。

无论上述设置如何，`/video` 和 Gallery 中的 **Video** 按钮都能使用，并且会忽略间隔。对发送过短片的回复进行滑动切换时，新的备选回复也可以发送它自己的短片。在群聊中，每个角色每条回复可以发送一段短片，直至 **设置 → 媒体 → 视频生成** 下的 **Videos per reply**(默认为 3)。

**First frame** 的选项：

- **New selfie, or the avatar if no selfie provider**(默认)：自拍已开启且有图像模型时拍一张新自拍，否则使用头像。
- **New selfie, then animate it**：总是先拍一张新自拍，并同时保存到 Gallery。需要开启自拍并有图像模型。
- **Avatar or sprite**：使用头像；没有头像时使用全身立绘。
- **Prompt only (no picture)**：不使用图片。有些 ComfyUI 工作流没有图片就会失败。如果 **发送头像参考图** 包含视频，此选项会显示为 **仅提示词（头像来自“发送头像参考图”）**，并从头像开始。

开启 **Review prompts before sending** 后，你可以同时检查自拍提示词和短片提示词。

WebP 等其他格式的图片，会先为视频服务转换格式。一条视频消息是一次视频请求；如果从新自拍开始，还会再加一次图像请求。视频提示词由你的 **提示词模型** 撰写，其指令保存在 **设置 → 媒体 → 提示词覆盖 → Conversation Video Message** 中。

## 参考：自拍标记

角色在回复中用一个标记来请求自拍。你从不需要输入它。它的形式是 `[selfie]`，可以附带上下文：

```text
[selfie: context="standing beside the river at sunset"]
```

`[selfie: "standing beside the river"]` 和 `[selfie: standing beside the river]` 也可以使用，字母大小写不限。Marinara 会移除该标记，并发布图片。

开启 **角色互动轮次** 后，标签可以写出其他入镜者，`context` 可以放在前面或后面：

```text
[selfie: with="Starfire, Raven" context="the three of us on the rooftop"]
```

## 相关指南

- [Conversation 模式：入门](getting-started.md)
- [图像生成服务商与设置](../media/image-providers.md)
- [图像风格方案](../media/style-profiles.md)
