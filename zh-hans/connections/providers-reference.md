# 支持的 AI 服务商

本页是一份参考资料，列出 Marinara Engine 能连接的主要服务：每个服务去哪里拿 API 密钥、默认地址是什么，以及有哪些特殊之处。想一步步添加连接，请先读[连接 AI 服务商](connecting-to-a-provider.md)。

点击 **New connection**(新建连接) 后，在对应生成内容的选项卡里选择服务：**Text**(文本)、**Image**(图片)、**Video**(视频)、**Voice**(语音) 或 **Decision**(决策)。在搜索框输入文字会搜索所有选项卡。列表中的名称与下文一致。地址是 Marinara 发送请求的网址，属于连接设置：点击连接卡片上的 **Key, address, balance**(密钥、地址、余额)，打开 **Edit connection**(编辑连接)，其中的字段叫 **Address**(地址)。已知服务的地址由 Marinara 自动填好。只有使用代理或自己运行的服务器时才需要改。模型使用所属连接的地址；如果代理为每个服务商分配了不同路径，可以在模型编辑器里点击 **+ Own address**(+ 独立地址)，让某个模型使用同一服务器上的其他路径。

模型变动频繁，所以本页不列出它们。连接之后，模型列表会在选择器里载入。在选择器里点击 **Refresh model list**(刷新模型列表) 可以重新载入。

## 聊天服务

这些服务都用 API 密钥，只有三家订阅服务例外，它们用的是你电脑上的登录。

| 服务 | 密钥获取地址 |
| --- | --- |
| LinkAPI | `linkapi.ai` |
| OpenAI | `platform.openai.com/api-keys` |
| Anthropic | `console.anthropic.com/settings/keys` |
| Google Gemini | `aistudio.google.com/apikey` |
| Google Vertex AI | `cloud.google.com/vertex-ai/docs/authentication`(凭据指南) |
| Mistral | `console.mistral.ai/api-keys` |
| Cohere | `dashboard.cohere.com/api-keys` |
| OpenRouter | `openrouter.ai/keys` |
| NanoGPT | `nano-gpt.com/api` |
| xAI / Grok | `console.x.ai` |
| Arli AI | `www.arliai.com/connection` |
| Z.AI | `z.ai/manage-apikey/apikey-list` |
| DeepSeek | `platform.deepseek.com/api_keys` |
| AI Horde | `aihorde.net/register` (可选，见 [AI Horde](#ai-horde)) |
| BeaverNet | `net.beaverai.org/connection` |
| OpenAI-compatible、Claude (Subscription)、OpenAI (ChatGPT)、Grok CLI (Subscription) | 没有密钥页面。见下面的说明。 |

默认地址如下，Marinara 会自动替你填好：

- LinkAPI：`https://linkapi.ai/v1`(一个使用自有密钥的 OpenAI 兼容网关)
- OpenAI：`https://api.openai.com/v1`
- Anthropic：`https://api.anthropic.com/v1`
- Google Gemini：`https://generativelanguage.googleapis.com/v1beta`
- Google Vertex AI：`https://us-central1-aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/us-central1`
- Mistral：`https://api.mistral.ai/v1`
- Cohere：`https://api.cohere.ai/compatibility/v1`
- OpenRouter：`https://openrouter.ai/api/v1`
- NanoGPT：`https://nano-gpt.com/api/v1`
- xAI / Grok：`https://api.x.ai/v1`
- Arli AI：`https://api.arliai.com/v1`
- Z.AI：`https://api.z.ai/api/paas/v4`
- DeepSeek：`https://api.deepseek.com/v1`
- AI Horde: `https://oai.aihorde.net/v1`
- BeaverNet: `https://net.beaverai.org/v1`
- OpenAI-compatible 和订阅服务：没有。由你填写地址，或者不需要地址。

所有密钥页面的网址都以 `https://` 开头。

三家订阅服务会隐藏 **API key**(API 密钥) 和地址输入框。它们不提供嵌入。安装和登录步骤见 [Claude、ChatGPT 和 Grok 订阅连接](subscription-clis.md)，那里也介绍了套餐用量。

聚合服务是指一个密钥就能用上多家公司模型的服务。OpenRouter 和 NanoGPT 都是聚合服务。网关是同样的思路，只不过是你自己运行或租用的代理。

## 服务说明

### OpenAI

**OpenAI** 提供 GPT 系列模型。要生成 GPT Image 图像，添加 **OpenAI**，在同一个连接上选择 **图像** 模型。其他用同一个密钥生成图像的服务也是这样。

### Anthropic

**Anthropic** 提供 Claude 系列模型。提示词缓存让服务能复用提示词的开头部分，可以降低长聊天的花费。在模型编辑器里用 **Enable prompt caching**(启用提示词缓存) 开启它。**Anthropic** 不提供嵌入（见[嵌入](#embeddings)）。

### Google Gemini 和 Google Vertex AI

**Google Gemini** 通过 Google AI Studio 提供 Gemini 系列模型。它是两个 Google 选项里更简单的那个。在两个 Google 选项上，Marinara 都会关闭 Google 可调整的安全过滤器，你自己在 **自定义参数** 里设置的类别除外。Google 的核心保护措施，例如儿童安全，仍然有效。

**Google Vertex AI** 通过一个 Google Cloud 项目运行 Gemini，需要更多配置。编辑地址，把 `YOUR_PROJECT_ID` 换成你的项目 ID。如果地区不是 `us-central1`，也要改掉。**API key** 输入框接受下面任意一种，Marinara 会识别你粘贴的是哪一种：

1. 服务连接 JSON 密钥（Google Cloud 给你的、指明某个服务连接的文件）。
2. OAuth 访问 Token，例如 `gcloud auth print-access-token` 的输出。
3. Vertex API 密钥。Google 不会为这类密钥列出它的模型，所以模型选择器显示的是 Marinara 自己的列表。

根据 Marinara 代码里一条依照 Google 文档写的注释，**Gemini 4 Argon**、**Gemini 4 Carbon** 和 **Gemini 4 Neon** 只在 `global`、`us` 和 `eu` 这几个位置运行，不在 `us-central1` 这样的单个地区运行。要使用其中任何一个，把地址设为 `https://aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/global`。用其他位置时，Google 会返回错误，Marinara 会把它显示出来。

### Cohere

**Cohere** 使用它的 OpenAI 兼容端点。如果粘贴的是旧的 Cohere v2 地址，Marinara 会自动替你换成兼容端点。

### OpenRouter

**OpenRouter** 是聚合服务，在模型编辑器里多出两个选项：

- **Preferred provider**(优先服务商) 强制把请求路由到指定的一个后端。名称必须与 OpenRouter 模型页上的一致。留空则自动路由。
- **Enable prompt caching**(启用提示词缓存) 会标记提示词中模型可以在下一条消息时复用的部分，让长聊天更省钱。添加到 OpenRouter 连接的每个模型都默认开启它。具体标记哪些部分取决于模型：

| 模型 | 缓存内容 | 保留时间 |
| --- | --- | --- |
| Claude | 系统提示词（聊天有摘要时分两部分，新摘要仍保留 **Past Events** 前部分的缓存）、截至 **缓存深度** 的历史和最新消息 | 5 分钟，开启 **延长 token 缓存（1 小时）** 为 1 小时 |
| Qwen | 系统提示词和到 **Cache depth** 为止的聊天历史 | 5 分钟 |
| Gemini | 系统提示词 | 5 分钟 |
| GPT-5.6 及更新版本 | 系统提示词、聊天记录中每隔 10 条消息且至少距末尾 **缓存深度** 条消息的固定位置之前的内容，以及最新消息 | 30 分钟 |
| 较早的 GPT、DeepSeek、Grok、Kimi 等 | 无论开关是否开启，服务商都会自行缓存 | 由服务商决定 |

Marinara 还会要求 OpenRouter 让每个聊天始终使用同一个后端，这样上一条消息的缓存仍然可用。即使关闭开关，这也会生效。如果设置了 **Preferred provider**，则会固定到指定后端。

OpenAI 自己运行 GPT-5.6 及更新版本时，聊天历史会一直留在缓存中。由 Google Vertex 运行时，新消息只从缓存读取系统提示词，只有原样重发的提示词才会从缓存完整读取。OpenRouter 把 GPT 转给的其他服务商（例如 Azure 和 Amazon Bedrock）尚未测试。要让 OpenRouter 先尝试 OpenAI，请把模型的 **Preferred provider** 设为 `openai`。OpenAI 无法接收请求时，OpenRouter 仍可能把它转给其他服务商，这条消息就会不经缓存重新读取聊天历史。

消息之间提示词的开头保持不变时，缓存最省钱。见[提示词缓存](../prompts/conditional-prompts.md#prompt-caching)。

> **注意：** 写入缓存比普通输入更贵，例如 Claude 的 5 分钟缓存写入费用为 1.25 倍，1 小时缓存为 2 倍。读取缓存则便宜得多。见 OpenRouter 的[提示词缓存指南](https://openrouter.ai/docs/guides/best-practices/prompt-caching)。

### NanoGPT

**NanoGPT** 是没有内置模型清单的聚合服务。连接之后，选择器会载入你连接可用的模型。它会读取 NanoGPT 的详细模型目录，并标出哪些模型包含在你的订阅里：

| 标记 | 含义 |
| --- | --- |
| **套餐** | 包含在订阅里，按正常速率消耗。 |
| 更高的费率，例如 **套餐 ×2** | 包含在订阅里，但每个 Token 会消耗相应倍数的额度。 |
| **付费** 或价格 | 不包含在订阅里。用量从付费余额里扣除。 |
| 没有标记 | NanoGPT 没有它的订阅数据。 |

#### 订阅用量

有 NanoGPT 订阅时，连接可以显示你的实时额度。

1. 点击连接行上的 **⋯**，选择 **Edit connection**(编辑连接)，打开 **Usage and balance**(用量与余额)。
2. 如果外部读取是关闭的，点击 **Turn on**(开启)。要添加管理密钥，点击 **Add a usage-only key**(添加仅限用量的密钥)，粘贴进去，再点击 **Show usage**(显示用量)。
3. 开启 **Show the usage meter on the card**(在卡片上显示用量条) 并保存。

用量条显示每周和每日的输入 Token 额度，以及剩余多少、各自何时重置，例如 `42M remaining · resets in 4d`。NanoGPT 无法报告的额度会显示为未知，而不是未使用。未激活的订阅会明确标出，不会画成满额。刷新按钮会重新读取一次。

有两种凭据可以读取用量：

- **Management key**(管理密钥，推荐)。在 `https://nano-gpt.com/settings#management-api-tokens` 创建一个只用于读取用量的密钥。它能读取额度，但不能运行模型，也不能花你的余额。Marinara 会加密保存它，并且只把它发给 NanoGPT 的管理端点。
- **你的 API 密钥**，在没有保存管理密钥时使用。这样也能用，但读取额度时用的是一个能花你余额的密钥。

同一个用量条也会显示在聊天连接选择器的上下文条下方，以及聊天的 **Connection**(连接) 设置里。只有聊天的模型是开启了用量条的 NanoGPT 模型时才会显示；**Shuffle**(随机轮换) 不显示。

### xAI / Grok

**xAI / Grok** 提供 Grok 系列模型。Grok 4.6 和 4.7 有 500,000 Token 的上下文窗口，推理最高到 **Extra high**(超高)。它们支持聊天工具，包括 **Web Search**(网络搜索)，所以搜索结果能用于最终的回复。

### Arli AI

**Arli AI** 是一项托管聊天服务，没有内置模型清单。连接之后，选择器会载入它的模型。要用 Arli AI 生成图像，添加 **Arli AI**，在同一个连接上选择 **Image** 模型。

### Z.AI

**Z.AI** 通过自身 API 提供 GLM（GLM 5.4、GLM 5.3、GLM 5.3 Flash 及更早模型）。GLM 5.2、5.3、5.4 接受 **最高** 推理等级。默认地址按量计费。Coding Plan 使用另一端点，其密钥在这里可能无效。

要使用 GLM Coding Plan 密钥，把连接的 **地址** 设为 `https://api.z.ai/api/coding/paas/v4`。GLM 5.4 始终思考，因此 **推理强度** 提供 **低**、**高** 和 **最高**，没有 **关闭**。

### DeepSeek

**DeepSeek** 提供 `deepseek-flash` 和 `deepseek-v4-pro`。DeepSeek 默认会思考。它的 **推理强度** 使用 DeepSeek 自己的级别，**关闭** 会为该次请求关闭思考。DeepSeek 会把 **中** 请求按 **高** 处理。思考内容会以平常的思考显示方式出现在回复里。

有些参数不适用，所以面板不显示它们：**详略程度**、**Top K** 和各项惩罚都已弃用，发送了也会被忽略。只有关闭思考时才显示 **温度**。`deepseek-v4-pro` 在关闭思考时显示 **Top P**，`deepseek-flash` 则在开启思考时显示。

请用 DeepSeek 自己的按钮连接 DeepSeek，不要把 **OpenAI** 指向 DeepSeek 的地址。OpenAI 服务只认 OpenAI 自家的模型，所以配上 DeepSeek 模型时会隐藏生成参数控件，你的设置也几乎都不会发送出去。

DeepSeek 在非高峰时段按半价收费。要查看当前价格及下次变化时间，点击账号所在行的 **⋯**，选择 **编辑连接**，查看 **用量与余额**。Marinara 在 DeepSeek 模型旁显示的价格就是当前适用的价格。

### AI Horde

**AI Horde** 是志愿者在自己电脑运行模型的免费网络。其入口会用 AI Horde 地址创建 **OpenAI-compatible** 连接。

**API 密钥** 初始为匿名密钥 `0000000000`，无需账号。匿名请求排队最久。`aihorde.net/register` 的免费密钥等待更短；分享电脑资源可赚 kudos（提高请求排队优先级的 Horde 积分）。

没有 kudos 时，AI Horde 还会限制回复和提示词（Marinara 随你的消息一起发送的全部内容）的长度。网络繁忙时，上限会变得更小。这时 Marinara 会自动重新请求：要一条更短的回复；如果提示词太长，就去掉最早的消息。

模型列表显示当前志愿者运行的模型，变化频繁。排队可能几秒或几分钟。超时可换模型，或提高服务器时限（见[超时](#timeouts)）。

### BeaverNet

**BeaverNet** 是免费社区网络：有闲置显卡的人运行模型，其他人使用。其入口用 BeaverNet 地址创建 **OpenAI-compatible** 连接。在 `net.beaverai.org/connection` 创建免费密钥。

### OpenAI-compatible

**OpenAI-compatible**(OpenAI 兼容) 用来连接接受 OpenAI 请求格式的服务器或代理，例如 Ollama、LM Studio 或 KoboldCpp。在 **New connection** 列表里，它显示为 **OpenAI-compatible address**(OpenAI 兼容地址)。大多数本地服务器的密钥可以留空。地址由你自己填写：服务器的 `/v1` 地址，或以 `/chat/completions` 结尾的完整聊天地址。它只接受聊天补全，由服务器套用自己的聊天模板。见[连接本地或自托管模型](local-self-hosted.md)。Marinara 自己运行的那个小模型，见 [Sidecar 设置](local-model.md)。

## 图像与视频

NovelAI 目前只提供图像服务，没有聊天入口。

**图像与视频** 下的每个按钮都有自己的地址，以及自己那套是否需要密钥的规则。这些按钮包括 NovelAI、Venice.ai、Atlas Cloud、fal.ai、SpicyAPI、Pollinations、Stable Horde、Seedance 2.0、Kling，以及本地服务器：ComfyUI、SD Web UI (AUTOMATIC1111 / Forge)、SwarmUI、RunPod Serverless (ComfyUI)、Draw Things 和 Block Entropy。Draw Things、ComfyUI、SwarmUI、SD Web UI 和 RunPod 带有 **自行托管** 标签。

OpenAI、OpenRouter、xAI、NanoGPT、Arli AI、Z.AI 和 Google 的图像和视频模型，来自你在该服务上的聊天连接。先添加聊天连接，再在上面选择 **Image** 或 **Video**(视频) 模型。

**Kling** 需要从 [kling.ai/dev/api-key](https://kling.ai/dev/api-key) 获取 API 密钥，并预先购买额度。Kling 应用的订阅不包含这些额度。见 [Kling 模型](../media/scene-video.md#kling-models)。

见[图像生成服务商与设置](../media/image-providers.md)和[场景视频生成](../media/scene-video.md)。

## Decision

**Decision** 选项卡上的按钮有 **TypeSafe**(默认地址 `https://api.typesafe.ai`)、**Own decision server**(自有判定服务器) 和 **Built-in model (decisions)**(内置模型，判定)。这个选项卡还列出了 **NanoGPT**、**OpenRouter** 和 **Google Gemini**，它们也有各自的判定模型（见[通过 NanoGPT](decision-models.md#through-nanogpt)和[通过 OpenRouter 或 Google Gemini](decision-models.md#through-openrouter-or-google-gemini)）。其他使用 OpenAI 聊天格式的聊天服务也能做判定，但只限返回对数概率（每个可能答案的分数）的模型。Decision 模型回答关于你聊天的是或否问题。见 [Decision 模型](decision-models.md)。

<a id="audio"></a>

## 音频

**Voice** 下的音频服务负责说出角色的声音和旁白。选择一个 **Audio source**(音频来源)：

| 来源 | 说明 |
| --- | --- |
| ElevenLabs | 角色声音和旁白。 |
| OpenAI-compatible | 任何照搬 OpenAI 语音格式的服务器，以及 OpenRouter、Mistral 和 NanoGPT。地址可以是以 `/audio/speech` 结尾的完整语音 URL。 |
| PocketTTS | 一个在你自己电脑上运行的免费语音服务器。 |
| xAI Voice | xAI 的语音服务。 |

**添加** 中的 **语音** 类型按钮列出 **ElevenLabs**、**本地 PocketTTS**、**自己的语音服务器**、电脑支持运行时的 **内置模型（TTS）**，以及密钥也能用于语音服务的聊天服务商：OpenRouter、Mistral、xAI 和 NanoGPT。OpenAI 不在其中，因为它会在 2027 年 1 月 6 日[停用语音模型](../media/tts-setup.md#set-the-address-key-and-model)。**自己的语音服务器** 是自己运行的 OpenAI 兼容语音服务器，例如 Kokoro 或 AllTalk，需要填写 **服务器地址**，密钥可选。见[自己的语音服务器](../media/tts-setup.md#your-own-speech-server)。

每个来源都会填好默认的地址和模型。**Default voice**(默认声音) 是在没有设置更具体的声音（比如单个角色的声音）时使用的声音。**Request timeout (seconds)**(请求超时，单位为秒) 是 Marinara 等待一句语音的时长。语音服务器较慢时调高它。

要选择 Marinara 默认使用的语音连接，点击 Connections 页面主模型下方的 **任务**，再点击 **语音（语音合成）**。要用它朗读消息，在 **语音合成** 卡片里把它选为 **来源**。见 [Text to Speech (TTS) 设置](../media/tts-setup.md)和[使用音频连接](../media/tts-setup.md#use-a-voice-model-from-a-connection)。

<a id="music--sound-effects"></a>

## 音乐与音效

这类连接用于生成纯器乐音乐和音效，与语音分开。要添加一个，进入 **资料库 → 连接 → 新建连接**，点击 **音乐**，再点击 **ElevenLabs**、**SunoAPI** 或 **自己的音乐服务器**。见[添加音乐与音效连接](connecting-to-a-provider.md#adding-a-music--sound-effects-connection)。升级（见下文）或导入也可以创建这类连接。用 **编辑模型** 编辑它，在里面选择服务，并开启 **音乐生成**、**音效生成**，或同时开启两项。Game 设置会在 **音乐与音效连接** 里要求选一个，默认选项是 **使用默认音乐与音效连接**(使用默认的音乐与音效连接)。

可用的服务：

- **ElevenLabs**：默认地址 `https://api.elevenlabs.io`。需要 ElevenLabs 密钥。音乐和音效有各自的模型字段。ElevenLabs 会在 2027 年 1 月 31 日移除 `music_v1`，并在 2027 年 3 月 1 日移除 `eleven_text_to_sound_v2`。如果账号仍指定其中一个模型，Marinara 会改为请求 `music_v2_5` 或 `eleven_text_to_sound_v3`，已有的音轨会保留。
- **SunoAPI**：默认地址 `https://apibox.erweima.ai`。需要 [sunoapi.org](https://sunoapi.org/) 的密钥；开启音乐时，还需要一个公开的 HTTPS **SunoAPI music callback URL**(SunoAPI 音乐回调 URL)。这是 SunoAPI 自己的服务，不是用 Suno 订阅账号登录。
- **Custom compatible server**(自定义兼容服务器)（在 **新建连接** 中叫 **Own music server**）：你服务器的地址。需要明确的音乐或音效端点路径，以及受支持的请求格式。见[兼容音频协议](../media/tts-setup.md#game-music-and-sound-effects-on-a-compatible-audio-server)。

注意：

- 尽管 Marinara 会自己检查曲目是否完成，SunoAPI 仍然需要回调地址。这个地址由你提供，Marinara 不会创建。
- 音乐风格提示词最多 1,000 个字符，音效提示词最多 500 个字符。
- 每次请求都可能在服务商那里产生费用。见[音乐 API](https://docs.sunoapi.org/suno-api/generate-music) 和[音效 API](https://docs.sunoapi.org/suno-api/generate-sounds)。SunoAPI 音效尚未用付费账号验证过。

升级时，每个开启了生成的 Audio 连接都会多出一个单独的 Music & Sound Effects 连接。旧版独立的 ElevenLabs Game 设置也可能创建自己的连接，所以你可能会看到不止一个。语音连接和声音分配保持不变，已保存的 Game 账号 ID 也不会变。只有对应的迁移连接可用，并且开启了音乐或音效选项时，才能生成。否则，请选另一个合适的连接。删除迁移出来的连接后，重启时不会重新创建它。从档案恢复的端点，在你本地检查并保存之前都不可用。

按游戏单独开启生成音频，或者在 Roleplay 的命令设置里开启 **音效提示**，就能使用 `[sound: description="..."]`。Gacha Forge 有自己的生成音频设置。关闭生成时，Game 自带的音频仍然可用。

<a id="embeddings"></a>

## 嵌入

嵌入把文本转成一串串数字，让 Marinara 能找出相关的文本。世界书的语义搜索和 Memory Recall(记忆功能) 都靠它驱动。大多数聊天服务都允许你在模型的 **编辑模型** 窗口中，通过 **更多** → **语义搜索（嵌入）** 设置嵌入模型，以及可选的 **嵌入端点 URL**。

**Anthropic**、**Claude (Subscription)**、**OpenAI (ChatGPT)** 和 **Grok CLI (Subscription)** 无法生成嵌入。遇到这几家，就用 **Embedding provider**(嵌入服务商) 下拉菜单借用另一个连接，比如某个 OpenAI 兼容连接、**Google Gemini** 或 **Built-in model**(内置模型)。

想让所有没有自己嵌入设置的连接都使用同一个嵌入来源，点击 Connections 页面主模型下方的 **Jobs ›**，再点击 **Embeddings**(嵌入)。**Marinara's own search**(Marinara 自带的搜索) 会保留内置的嵌入模型。账号自己的嵌入模型或 **Embedding provider** 仍然优先。更改之后，请重新向量化你的世界书和记忆。见[世界书的语义搜索](../lorebooks/semantic-search.md)。

<a id="built-in-embedding-model"></a>

### 内置嵌入模型

Marinara 可以在你的电脑上运行嵌入模型，无需账号。打开 **资料库 → 连接**，再进入 **本设备上 → 嵌入**，在 **模型** 中选择模型并下载。点击 **用于嵌入**，就能将它设为 **嵌入** 任务使用的模型。

| 模型 | 下载大小 | 适合用途 |
| --- | --- | --- |
| Qwen3-Embedding-0.6B(**推荐**) | 0.64 GB | 文本效果最佳，适合长文本 |
| EmbeddingGemma-300M | 0.33 GB | 配置较低的电脑、较短的文本 |
| Nemotron-3.5-Embed-1B | 2.06 GB | 文本和图片 |

Nemotron-3.5-Embed-1B 也能读取图片。将它设为 **嵌入** 模型后，[知识检索](../agents/knowledge-sources.md#search-files-by-page) 会根据画面内容查找 PDF 页面，[按含义匹配资源](../game/game-assets.md#match-assets-by-meaning) 会查看背景图片，[背景复用](../media/scene-backgrounds.md) 会查看资料库里的图片，[背景智能体](../roleplay/backgrounds.md) 能选择名称难以辨认的资料库图片，资料库的[背景页面](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) 能按画面内容查找图片，[表情和贴纸](../conversation/emoji-stickers-gifs.md) 也能按图片内容提供候选项。它需要更多内存（运行时约 3.6 GB），使用处理器读取一张图片约需 10 到 15 秒，使用显卡则更快。如果电脑上还没有决策模型使用的新版 llama.cpp 程序，下载时也会一并下载。它不支持波兰语。

可以安全切换模型：Marinara 不会混用两个模型的向量。切换后要重新向量化世界书和记忆。文件页面、资源匹配和背景图片会自动重新处理。

### 内置嵌入模型

Marinara 可以在你的电脑上运行嵌入模型，无需账号。打开 **连接**，进入 **内置** 选项卡，打开 **内置模型**。向下滚动到 **内置模型（嵌入）**，在 **模型** 中选择模型并下载。点击 **用于嵌入**，就能将它设为 **嵌入** 任务使用的模型。

| 模型 | 下载大小 | 适合用途 |
| --- | --- | --- |
| Qwen3-Embedding-0.6B(**推荐**) | 0.64 GB | 文本效果最佳，适合长文本 |
| EmbeddingGemma-300M | 0.33 GB | 配置较低的电脑、较短的文本 |
| Nemotron-3.5-Embed-1B | 2.06 GB | 文本和图片 |

Nemotron-3.5-Embed-1B 也能读取图片。将它设为 **嵌入** 模型后，[知识检索](../agents/knowledge-sources.md#search-files-by-page) 会根据画面内容查找 PDF 页面，[按含义匹配资源](../game/game-assets.md#match-assets-by-meaning) 会查看背景图片，[背景复用](../media/illustrator-agent.md#check-pictures-with-a-decision-model) 会查看资料库里的图片，[背景智能体](../roleplay/backgrounds.md) 能选择名称难以辨认的资料库图片，资料库的[背景页面](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) 能按画面内容查找图片，[表情和贴纸](../conversation/emoji-stickers-gifs.md) 也能按图片内容提供候选项。它需要更多内存（运行时约 3.6 GB），使用处理器读取一张图片约需 10 到 15 秒，使用显卡则更快。如果电脑上还没有决策模型使用的新版 llama.cpp 程序，下载时也会一并下载。它不支持波兰语。

可以安全切换模型：Marinara 不会混用两个模型的向量。切换后要重新向量化世界书和记忆。文件页面、资源匹配和背景图片会自动重新处理。

<a id="timeouts"></a>

## 超时

较慢的模型可能会碰到服务器对聊天回复和智能体调用设定的时限。要延长时限，打开 **设置 → 高级 → 请求超时**。见[服务器配置](../CONFIGURATION.md#timeouts)。

## 相关指南

- [连接 AI 服务商](connecting-to-a-provider.md)
- [Claude、ChatGPT 和 Grok 订阅连接](subscription-clis.md)
- [连接本地或自托管模型](local-self-hosted.md)
- [图像生成服务商与设置](../media/image-providers.md)
- [场景视频生成](../media/scene-video.md)
- [Decision 模型](decision-models.md)
- [Text to Speech (TTS) 设置](../media/tts-setup.md)
