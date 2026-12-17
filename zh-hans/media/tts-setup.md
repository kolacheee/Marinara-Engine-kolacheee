# Text to Speech (TTS) 设置

语音合成（Text to speech，TTS）会把聊天消息和游戏旁白朗读出来。本指南介绍如何开启它、选择语音服务和声音、设置自动朗读，以及使用每条消息上的控件。

## 快速上手

1. 打开 **资料库 → 连接**，点击 **新建连接**。
2. 点击 **声音** 选项卡，选择一个服务，把密钥粘贴到 **API 密钥**。点击 **连接**。
3. 在 **Found in … — use it for:**(在……中找到，用于：) 下勾选 **Voice**，再点击 **Done**(完成)。选中 Voice 模型就会开启语音合成。
4. 点击 **主模型** 下的 **任务 ›**。点击 **声音** 一行末尾的滑块图标，打开 **语音设置**，再点击 **试听** 听一段示例。在聊天里，点击消息下方的 **朗读**。手机或平板上，长按消息，再点击 **朗读**。

## 开启语音合成

为 **Voice** 这项工作选择模型，就会开启语音合成。它并不会让任何内容自己开口。它会让每条消息上的 **Speak** 按钮和 **Auto-play**(自动朗读) 选项显示出来。读什么、什么时候读，仍然由你决定。

1. 打开 **资料库 → 连接**，点击 **主模型** 下的 **任务 ›**。在 **任务** 页面点击 **声音**，**用于声音的模型** 窗口随即打开。
2. 从已有连接中选择语音模型，或选择本设备上的语音引擎，比如 **本地 PocketTTS**。**声音** 任务会显示你的选择。
3. 还没有语音连接？点击窗口底部的 **新建连接**，或点击 Connections 页面的 **New connection**(新建连接)，再打开 **Voice** 选项卡。
4. 要关闭语音合成，再次点击 **Voice**，选择 **Turn voice off**(关闭语音)。关闭期间，什么都不会朗读。

要打开 **Voice settings**(语音设置)，点击 **Jobs**(任务) 页面上 **Voice** 一行末尾的滑块图标。对于本设备上的语音引擎，比如 **Local PocketTTS**(本地 PocketTTS)，也可以打开 **Library → Connections**(资料库 → 连接)，在 **On this device**(在此设备上) 下点击它，再点击 **Open its settings**(打开设置)。

语音服务就是负责生成音频的服务。Marinara 支持以下服务：

- **OpenAI-compatible**：OpenAI，或任何沿用 OpenAI TTS 格式的服务器。这是默认选项。
- **ElevenLabs**：ElevenLabs 语音服务。
- **PocketTTS**：在你自己电脑上运行的免费语音服务器。
- **xAI Voice**：xAI 的语音服务。

Marinara 会为每个语音服务单独保存一套配置：密钥、地址、模型、声音和参数。切换服务时会恢复该服务之前的设置。还没设置过的服务从默认值开始。

请求经由 Marinara 自己的服务器发出。你的 API 密钥加密保存在服务器上。保存之后，输入框只显示一串圆点，真正的密钥不会回传到你的浏览器。

### 使用连接中的 Voice 模型

如果你已经添加了 **Audio**(音频) 连接（见[支持的 AI 服务商](../connections/providers-reference.md#audio)），就不用再填一遍它的信息。它的语音模型会出现在 **Voice** 选择器里。

1. 在 **任务** 页面点击 **声音**，选择模型。
2. 点击 **声音** 一行末尾的滑块图标，打开 **语音设置**。选择声音和其他设置。

之后 Marinara 会使用该连接的地址、密钥、模型和 **Request timeout (seconds)**(请求超时，单位为秒)，所以语音设置会隐藏这些字段。密钥留在连接里，不会复制到语音设置中，也不会发送到你的浏览器。对连接的改动，比如换了新密钥，会立即生效。

声音、语速和其他语音设置按连接分别保存。两个同类型的连接绝不会共用这些设置。四个常规语音服务的设置保持原样。

如果所选连接被删除或无法使用，该行会显示 **The voice connection is missing**，在你另选一个语音模型之前不会朗读任何内容。Marinara 绝不会自行切换。

## 设置地址、密钥和模型

**新建连接** 窗口只要求填写密钥或地址。之后要修改，在 **Connections** 中点击连接上的 **⋯**，再点击 **编辑**。如果选的是 Audio 连接，跳过这一步，这些信息由连接提供。

1. 检查 **Address**(地址)。每个服务都会填入一个默认值（见下表）。只有使用代理或自己运行的服务器时才需要改。对于 **OpenAI 兼容** 服务，地址可以是服务器的 `/v1` 地址，也可以是以 `/audio/speech` 结尾的完整语音 URL。
2. 把密钥粘贴到 **API key**。想保留已有密钥，就让那串圆点原样留着。想删除它，清空这个输入框。
3. 选择模型，或输入你的服务支持的其他模型 ID。

| 语音服务 | 默认地址 | 默认模型 | 默认声音 |
| --- | --- | --- | --- |
| OpenAI-compatible | `https://api.openai.com/v1` | `tts-1` | `alloy` |
| ElevenLabs | `https://api.elevenlabs.io` | `eleven_multilingual_v2` | 无，必须自己选一个 |
| PocketTTS | `http://localhost:8000` | `pocket-tts` | `alba` |
| xAI Voice | `https://api.x.ai/v1` | `grok-tts` | `eve` |

选择 **ElevenLabs** 时，模型列表会加载你的账号可用的语音合成模型。选一个普通的语音合成模型。ID 里带 `ttv` 的是声音设计模型，无法朗读文字。选了这种模型，播放会失败，并报错提示改用语音合成模型。

### PocketTTS

PocketTTS 并非 Marinara 内置。单独安装[官方 PocketTTS 服务器](https://github.com/kyutai-labs/pocket-tts)，再用 `uvx pocket-tts serve` 启动。Marinara 不会代为下载或管理它。官方服务器使用 `http://localhost:8000`。除非你改了主机或端口，否则 **Address** 保持这个值。Marinara 会检测官方的 multipart `/tts` API。[OpenAI 兼容 PocketTTS 包装服务器](https://github.com/teddybear082/pocket-tts-openai_streaming_server)的自定义 URL 仍然可用。

### 自己的语音服务器

自己运行的语音服务器如果接受 OpenAI 语音格式，例如 Kokoro 或 AllTalk，就选择 **自己的语音服务器**。Marinara 不会代为安装或启动它。

1. 打开 **资料库 → 连接**，点击 **新建连接**。
2. 点击类型标签中的 **声音**，再点击 **自己的语音服务器**。它带有 **自行托管** 标签。
3. 在 **服务器地址** 中填写地址。可以是服务器的 `/v1` 地址，例如 `http://localhost:8880/v1`，也可以是以 `/audio/speech` 结尾的完整语音 URL。
4. 如果服务器需要密钥，将它粘贴到 **API 密钥（可选）**。点击 **连接**。
5. 在 **在 … 中找到，可用于：** 下勾选 **声音**，再点击 **完成**。

以 `/audio/speech` 结尾的地址会按填写的原样用于语音请求。其他地址的路径会加上 `/audio/speech`。每次请求都会保留查询字符串，例如 `?api-version=2`。声音列表和模型列表来自同一个服务器。

如果没有成功：“TTS provider unreachable”错误表示 Marinara 无法连接到服务器。检查服务器是否正在运行，以及 **服务器地址** 中的主机和端口是否正确。

### 请求超时

Marinara 为每一句语音最多等待 60 秒。你自己电脑上的语音服务器，尤其是笔记本上的，读一句长句可能需要更久。在 **语音设置** 的 **更多** 下调高 **请求超时（秒）**（在 **任务** 页面点击 **声音** 一行末尾的滑块图标）。范围是 10 到 3,600 秒。

音频连接有自己的 **Request timeout (seconds)**，在模型的 **Edit model**(编辑模型) 窗口和 **Voice settings** 中，位于 **Default voice**(默认声音) 下方。通过音频连接朗读的聊天（包括被选作 **Voice** 这项工作的连接）使用该连接的时限。**Voice settings** 中的时限适用于这些设置产生的语音，包括 **Preview**。如果某一句耗时太久，报错会写明 Marinara 等了多少秒，以及应该调高哪项设置。

## 选择声音

在给角色或用户角色单独配声之前，所有说话人都使用 **Shared voice**(共用声音)。这两种选项都在 **Voice settings** 的 **Who speaks**(谁来朗读) 区域里。

### 所有角色共用一个声音

在 **Shared voice** 里选择声音。想加载你的服务提供的真实声音列表，点击 **Refresh voices from provider**(从服务商刷新声音列表)（圆形箭头图标）。连接之前，会显示一份简短的内置列表，让输入框不至于是空的。服务返回错误时会直接显示错误，不会把备用列表伪装成刷新成功。

官方 PocketTTS 服务器没有声音列表端点，因此 Marinara 显示它的内置声音，并在列表旁保留一个文本框，可以填写其他内置名称或受支持的声音 URL。兼容的包装服务器可以返回自己的列表，并接受自定义 ID 或路径。

选择 **ElevenLabs** 时必须选一个声音。Marinara 会加载连接的整个声音库：个人声音、工作区声音、收藏声音和默认声音。选择器带搜索框，并显示已加载的声音数量。它初始显示“Select an ElevenLabs voice”，在你选中一个真正的声音之前无法播放。

### 按角色或用户角色单独选择

1. 在 **Character and persona voices**(角色与用户角色声音) 里点击 **Add voice**(添加声音)。
2. 在左边的列表里选一个角色或用户角色，在右边的列表里选一个声音。
3. 每个角色或用户角色重复一次。

也可以在 **Character Editor**(角色编辑器) 的 **Voice** 选项卡里设置角色的声音。那里改的是同一行。角色共用一个声音时，选项卡会显示 **All characters share one voice right now.** 点击 **Use a voice per character**(为每个角色单独配声) 切换，再选择声音。点击 **Open Text to Speech settings**(打开语音合成设置) 可以打开 **Voice settings**。**Character and persona voices** 里的 **Refresh**(刷新) 会重新加载声音列表。先把角色建好。一个都没有时，应用会提示先添加角色或用户角色，再分配声音。

没有单独配声的角色会使用名字匹配的角色卡的声音，比如 AU 副本对应的原版卡。否则就使用共用声音。参见[创建和编辑角色](../characters/creating-and-editing-characters.md)。

如果一行以聊天中某个角色或用户角色的名字加冒号开头，比如 `Lilya: I was hoping you'd stop by!`，就会用该角色的声音朗读，名字和冒号不会读出来。角色的 **显示名称** 也同样有效。

### 旁白声音

旁白是不属于任何单个角色的文字，比如场景描写或游戏主持人的台词。

1. 在 **Narrator voice**(旁白声音) 里开启 **Use separate narrator voice**(使用单独的旁白声音)。
2. 让 **旁白来源** 保持 **与角色声音相同**，或为旁白选择另一个语音模型。
3. 选一个声音。

在 Roleplay(角色扮演) 和 Conversation(对话模式) 消息中，某一行的说话人是 Narrator、GM、Game Master 或 System 时，就会使用这个声音；**角色扮演说话人提取器** 从对白中分离出的旁白也会使用它；Game Mode(游戏模式) 里没有指明说话人的旁白也会使用它。使用 ElevenLabs 时，请在这里选一个旁白声音。留空的话，只有设置了全局声音，旁白才会退回使用全局声音。

**旁白来源** 会列出 Audio 连接的语音模型，以及 **声音** 选择器中标为 **此设备** 的语音服务，例如 **本地 PocketTTS**；下载内置语音模型后，还会列出 **内置模型（TTS）**。旁白会使用这个来源和下方选定的声音朗读，角色和用户角色则继续使用主要语音模型。例如，内置模型可以免费朗读旁白，ElevenLabs 则朗读对白。声音留空时，旁白使用该来源的默认声音。ElevenLabs 本身没有默认声音，所以需要在这里选一个，或在模型上设置 **默认语音**。没有可用声音时，旁白会退回使用角色声音的模型。

如果连接被删除或该来源不再可用，例如内置模型已被移除，旁白会退回使用角色声音的模型和旁白声音。**语音设置** 会在 **旁白来源** 下说明这一点，直到选定其他来源。

### 随机 NPC 声音（仅限 Game Mode）

这个功能会给 Game Mode 追踪的次要游戏角色分配备用声音。在 Roleplay 和 Conversation 里没有效果。

1. 在 **Random NPC voices**(随机 NPC 声音) 里开启 **Use default voices for random NPCs**(为随机 NPC 使用默认声音)。
2. 在 **Male NPC defaults**(男性 NPC 默认声音) 和 **Female NPC defaults**(女性 NPC 默认声音) 里勾选声音。

被追踪的 NPC(玩家之外的角色) 如果没有单独配声，会从对应的声音池里得到一个固定的选择，并在整个会话中保持不变。已指定声音的 NPC 保留那个声音。性别不明确的 NPC 从两个池子里挑选。如果应用找不到标注为男声或女声的声音，每个池子都使用完整的声音列表。

要自己为某个 NPC 选择声音，使用冒险日志中该 NPC 所在的行。见 [NPC 声音](../game/party-and-npcs.md#npc-voices)。

## 音频格式和语速

**Audio format**(音频格式) 可以选 **MP3**(默认) 或 **WAV**。本地服务器生成不了 MP3 时，就用 WAV。选择 ElevenLabs 时这个控件会隐藏，它始终使用 MP3。选择 xAI Voice 时控件会显示，但不起作用，因为 xAI 始终返回 MP3。

**Speed**(语速) 滑块的范围随语音服务而定：

| 语音服务 | 范围 |
| --- | --- |
| OpenAI-compatible | 0.25 到 4.0 倍 |
| PocketTTS | 兼容包装服务器上为 0.25 到 4.0。官方服务器自行控制语速。 |
| ElevenLabs | 0.7 到 1.2 倍 |
| xAI Voice | 0.7 到 1.5 倍 |

已保存的语速超出范围时，会被收到最接近的允许值。ElevenLabs 还多出两个控件：**Language**(语言)（强制指定一种语言，或保持 **Auto detect**(自动检测)）和 **Stability**(稳定性)（从更有表现力到更稳定一致）。

## 自动朗读

每个 **Auto-play** 开关都会在某一类新消息生成完毕后立刻朗读它。这些开关需要先为 **Voice** 这项工作选择模型。它们默认全部关闭。

- **Roleplay messages**(Roleplay 消息)：新的 Roleplay 回复。
- **Conversation messages**(Conversation 消息)：新的 Conversation 回复。
- **Game narration**(Game 旁白)：新的 Game Mode 旁白和战斗台词。
- **Progressive playback**(渐进播放)：一条回复有多行时，第一行出来就开始播放，不必等整条回复。
- **Only read dialogues**(只朗读对白)：只朗读带引号或带标记的对白，跳过纯叙述。

自动朗读只在最新一条回复生成完毕时触发一次。重新打开聊天或滚动聊天时，不会重读旧消息。

在 Roleplay 中，主回复一保存就开始准备语音。如果开启的智能体会改写回复，例如 Prose Guardian，Marinara 会等待最终文本。

### Roleplay 音效提示

自动播放或 **朗读** 播放 Roleplay 回复时，**音效提示** 的每个音效都会在角色写下它的位置播放，夹在两句语音之间。如果一句话中间有音效，就分成两段朗读，中间播放音效。下一句不会等待音效结束。

- 如果音效还在生成，朗读会等它，最多等 20 秒。生成失败时，朗读会跳过音效继续。
- 开启 **仅朗读对话** 时，未被朗读的旁白中的音效会在下一句语音之前播放。
- 较早的回复没有保存音效位置，因此 **朗读** 播放它们时不会播放音效。

没有朗读回复时，每个音效会在就绪后立即播放。

### 文本过滤和情绪提示

这些过滤选项同时适用于手动朗读和自动朗读，包括 Game 旁白和 Roleplay 说话人提取。默认跳过代码块、表情和贴纸，另外两项默认关闭。

- **Skip text inside HTML and custom tags**(跳过 HTML 及自定义标签内的文字)：移除被标签包围的文字，例如隐藏的 `<simulation>...</simulation>` 块。用于选择声音的说话人标签会保留。
- **Skip fenced code blocks**(跳过围栏代码块)。
- **Skip text inside square brackets**(跳过方括号内的文字)。
- **跳过表情和贴纸**：略过表情、`:wave:` 这样的表情代码以及贴纸。只有表情或贴纸的消息不会朗读。

开启 **Roleplay speaker extractor**(Roleplay 说话人提取器) 后，会显示 **Enable emotion indicators**(启用情绪提示)。它会添加朗读提示，不改动对白的字词。启用情绪提示后，即使开启了 **Skip text inside square brackets**，方括号里的文字也会发送给语音服务，其中可能包含备注。要让方括号里的备注不被朗读，就关闭情绪提示，并保持跳过选项开启。较长的一行被拆开时，`[Low, steady voice, restrained urgency]` 这样的朗读提示会保持完整。已知的说话人和场景标签仍会移除。每条提示怎么用，由语音模型决定。为 **Voice** 这项工作选好模型，且 **Game narration** 和情绪提示都开启时，Game 的场景、队伍和战斗对白也可以带有朗读提示。

## 朗读单条消息

为 **Voice** 这项工作选好模型后，每条角色消息或旁白消息下方的工具栏里会出现 **Speak** 按钮（扬声器图标）。手机或平板上，长按消息，再在打开的操作中点击 **Speak**。

- 点击 **Speak** 朗读这条消息。获取音频期间，按钮会显示加载状态。
- 开启 **角色扮演说话人提取器** 时，点击 Roleplay 回复的 **朗读** 会先让提取器判断每一句是谁说的，除非自动播放已经做过。这会多出一次请求，等待期间按钮保持加载状态。
- 播放时再点一次即可停止。提示文字是 **Stop speaking**。
- 没有可朗读文字的消息，比如只有一张图片，或开启 **跳过表情和贴纸** 时只有表情和贴纸，会显示 **No dialogue to speak**，并保持禁用。开启 **角色扮演说话人提取器** 时，只有表情或贴纸的 Roleplay 回复仍可点击 **朗读**，但不会读出任何内容。

消息朗读时，会出现 **Pause speaking**(暂停朗读)、**Resume speaking**(继续朗读) 和 **Restart speaking**(重新朗读) 按钮。喇叭图标按钮会打开 **Line volume**(单条音量) 滑块，范围是 0% 到 100%，默认 50。它与 Game Mode 的混音器和 Conversation 的通话音量相互独立。

如果没有成功，见[故障排查](#troubleshooting)。

## 缓存的音频片段

Marinara 会把生成的音频保存在你的浏览器里，同一句话不会生成两次。**Voice settings** 的 **Cached clips**(缓存片段) 区域实时显示数量和总大小。点击 **Export cached TTS clips**(导出缓存的 TTS 片段)（下载图标），可以把每个缓存片段保存为独立的音频文件。缓存会自动清理最旧的片段。应用里没有清空按钮。要清空缓存，就清除浏览器数据。

## TTS 在各个聊天模式里

- **Roleplay** 使用 **Roleplay messages** 开关和 **Speak** 控件。参见 [Roleplay 模式：入门](../roleplay/getting-started.md)。
- **Conversation** 使用 **Conversation messages** 开关和同样的控件。音频通话见 [Conversation 音频和视频通话](../conversation/calls.md)。
- **Game Mode** 使用 **Game narration** 开关。它的混音器在 **Master**、**Music**、**Sound Effects** 和 **Ambient** 旁边有一个 **TTS** 通道。这个通道设置游戏语音的音量，初始值是 100%。参见[游戏的控件](../game/getting-started.md#the-games-controls)。

### Phonetic name(通话中的读音)

如果声音念错了角色或用户角色的名字，就添加一个 **Phonetic name**(读音名)，填上它应该怎么念。在 **Character Editor** 里，它在 **Voice** 选项卡上。在 **Persona Editor**(用户角色编辑器) 里，它和基本信息字段放在一起。它只在 Conversation 的音频和视频通话中使用。**Speak**、自动朗读和 Game Mode 旁白都会忽略它。

## 故障排查

- **没有任何声音**：检查 **任务** 页面的 **声音** 任务是否为 **关闭**。再检查对应的 **自动播放** 开关，或点击消息上的 **朗读**。
- **Voice 行显示 The voice connection is missing**：语音模型对应的连接已被删除或无法使用。另选一个语音模型。见[使用连接中的 Voice 模型](#use-a-voice-model-from-a-connection)。
- **列表里没有声音**：确认 **Voice** 行已选好模型且密钥有效，然后点击 **Refresh voices from provider**。官方 PocketTTS 服务器使用 Marinara 的内置列表。如果使用兼容的 PocketTTS 包装服务器，确认 `<Base URL>/v1/voices` 有响应。
- **ElevenLabs 不出声**：选一个真正的声音，而不是“Select an ElevenLabs voice”占位项。确认语音模型是语音合成模型，而不是 ID 里带 `ttv` 的声音设计模型。
- **某一句中断并提示“No audio after 60 s”**：语音服务器需要更多时间。按提示里说的位置调高 **Request timeout (seconds)**。见[请求超时](#request-timeout)。
- **本地地址上的自托管服务器被拦截**：开启 `TTS_LOCAL_URLS_ENABLED`（在 `.env` 中）。它允许 Marinara 访问 ElevenLabs 格式服务器的本地或私有地址。PocketTTS 和 OpenAI 兼容服务器（例如 **自己的语音服务器**）不需要它。见[服务器配置参考](../CONFIGURATION.md)。
- **快速测试**：点击 **Voice settings** 里的 **Preview**，用当前设置听一小段示例。

## 参考：音乐、音效和 Gacha Forge

下面几节适用于进阶设置。

### 通过兼容音频服务器生成 Game 音乐和音效

1. 在 **资料库 → 连接 → 新建连接** 中点击 **音乐**，再点击 **自己的音乐服务器**。填写 **服务器地址** 和密钥，点击 **连接**。连接的模型编辑器随即打开。要修改已有的 **音乐与音效** 连接，则用 **编辑模型** 打开它，再选择 **自定义兼容服务器**。
2. 检查地址和密钥，填写音乐或音效服务器使用的模型。
3. 设置 **Generation API format**(生成 API 格式)，并填入服务器提供的端点路径。路径留空，对应的功能就不可用。
4. 开启 **Music generation**(音乐生成)、**Sound-effect generation**(音效生成)，或同时开启两项。
5. 在 Game 设置或游戏的音频设置中选择这个连接。语音连接仍在 **Voice** 这项工作的语音设置里单独选择。

端点路径会加到连接的 Base URL 后面。对于 `http://localhost:8002/v1`，使用 `chat/completions` 就会访问 `/v1/chat/completions`。本地 HTTP 端点需要设置 `TTS_LOCAL_URLS_ENABLED=true`（在 `.env` 中）。

支持两种 API 格式：

- **Prompt JSON → MP3 audio** 发送 `{ "model": "your-model", "prompt": "the requested sound", "duration": 5, "response_format": "mp3" }`，并期望收到 MP3 字节。Game 音乐使用情境曲目的时长（默认 120 秒）。音效请求 5 秒。
- **Chat Completions → inline audio (ACE-Step compatible)** 发送 `model`、一条用户 `messages`、`stream: false`，以及带有 `duration`、`instrumental: true` 和 `format: "mp3"` 的 `audio_config`。它接受来自 `choices[0].message.audio` 的内嵌 MP3，可以是包含 base64 数据 URL 的 ACE-Step 音频 URL 数组，也可以是带有 base64 `data` 的对象。参见 [ACE-Step 兼容 API 协议](https://github.com/ace-step/ACE-Step-1.5/blob/main/docs/en/Openrouter_API_DOC.md)。不支持远程结果 URL 和异步任务 API。

只开启服务器实际实现的功能。仅有 OpenAI 兼容的语音端点，并不代表支持音乐或音效。Infermatic 这类服务必须提供上述格式之一，或提供适配器。这里没有验证过它实际的音乐端点。要使用 ElevenLabs 或 SunoAPI 的原生生成，在 **Music & Sound Effects** 下选择对应的来源。见[连接参考](../connections/providers-reference.md#music--sound-effects)。

生成的情境音乐按区域或遭遇等级创作一次，之后重复使用。重复的音效使用音频缓存。生成出错后，缓存仍可用于重试。

### Gacha Forge 对白与音频

Gacha Forge 1.11.0 及更新版本使用 **Voice** 这项工作选中的连接及其按角色分配的声音。 - 开启 **Read character dialogue**(朗读角色对白)，就会朗读已分配声音的导入角色的对白。这个开关在新世界设置的 **Lore**(世界设定) 步骤里；已有世界则在 Gacha Forge 自己的世界设置里。旁白、想法、没有 Engine 角色 ID 的生成单位，以及没有声音的角色都保持静音。只凭名字，绝不会借用另一个角色的声音。

- **Voice** 这项工作不是 **Off** 时，可以使用选中的 Audio 连接。
- Game 自带的音乐和音效不需要生成连接。要创作新曲目，在 Gacha Forge 里开启 **Generate music and sound effects**(生成音乐和音效)，并在 **Audio connection**(音频连接) 下选择一个 Music & Sound Effects 连接。它在生成开启后才会出现。主页、战斗、首领战、故事场景和角色故事的曲目在首次需要时生成，之后重复使用。这些请求使用你的服务账号。
- 右上角的静音按钮会同时静音音乐、对白和音效。Gacha Forge 的视觉设置里有这三者各自的音量控制（可以调到零），以及自动播放的暂停时长（默认 **3 秒**，在文字显示完毕且语音对白结束之后开始）。选项仍然等待玩家选择。离开场景时，语音对白会被取消。离开世界会停止它的音频。

要获得这些控件，除了 Engine，也要更新已安装的 Gacha Forge 包。

## 相关指南

- [Conversation 音频和视频通话](../conversation/calls.md)
- 适用于 2D 和 3D 虚拟形象的[配合语音合成的口型同步](../agents/avatars.md#lip-sync-with-text-to-speech)
- [Roleplay 模式：入门](../roleplay/getting-started.md)
- [Game Mode：入门](../game/getting-started.md)
- [支持的 AI 服务商](../connections/providers-reference.md)
- [创建和编辑角色](../characters/creating-and-editing-characters.md)
- [服务器配置参考](../CONFIGURATION.md)
