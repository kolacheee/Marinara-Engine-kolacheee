# 连接本地或自托管模型

本指南介绍如何通过 Ollama、LM Studio、KoboldCpp、llama.cpp、TabbyAPI、vLLM 或 text-generation-webui(oobabooga) 这类程序，把 Marinara Engine 连到跑在你自己电脑或服务器上的 AI 模型。Marinara 自己运行、不需要另外服务器的小型内置模型 Sidecar，见 [Sidecar 设置](local-model.md)。

## 建立 OpenAI 兼容连接

在应用里，这类连接叫 **OpenAI-compatible**(OpenAI 兼容)。意思是服务器接受与 OpenAI 聊天 API 相同的请求格式。Ollama、LM Studio、KoboldCpp、llama.cpp、TabbyAPI、vLLM 和 text-generation-webui 都是这样。

开始之前，先装好一个模型服务器，启动它，并在里面加载一个模型。比如从 `ollama.com` 下载 Ollama，按它的步骤拉取一个模型。Marinara 只负责连上服务器，不会替你启动它。服务器在你电脑上的某个网址响应请求，这个网址叫端点（endpoint）。

1. 打开 **资料库 → 连接**，点击 **新建连接**，再点击顶部的 **在此电脑上**。（如果通过手机或另一台电脑经网络访问 Marinara，这里指的是运行 Marinara 的电脑。）列表会在 **文本** 选项卡打开。
2. Marinara 在本机上找到的运行中服务器会列在最前面，并显示各自的模型数量。在 **自行托管** 下点击你的服务器：**Ollama**、**LM Studio**、**KoboldCpp**、**llama.cpp**、**TabbyAPI**、**vLLM** 或 **text-generation-webui**。也可以在 **搜索服务** 里输入名称：`tabby`、`vllm`、`ooba` 和 `oobabooga` 也能找到对应服务器。其他服务器点击顶部的 **代理**，再输入地址。
3. 检查 **服务器地址**。列表中具名的服务器会填入常用地址。其他服务器要自己输入地址。见下表。也可以用以 `/chat/completions` 结尾的完整聊天地址，Marinara 会使用它前面的部分。输入时 Marinara 就会检查地址，并在字段下方说明服务器是否响应。
4. 多数本地服务器不需要密钥，所以 **API 密钥（可选）** 留空。TabbyAPI 不同：首次启动时会生成一个密钥，没有密钥就会拒绝请求，因此它的 **API 密钥** 字段紧接在地址下方。粘贴 `api_key`，它位于 TabbyAPI 文件夹的 `api_tokens.yml` 中（也可以用 `disable_auth` 关闭密钥检查）。**更多选项** 里有 **每分钟请求数** 和 **并行请求数**（见[请求按任务顺序排队](#requests-go-in-task-order)）。
5. 点击 **连接**。如果检查失败，按钮会显示 **仍然继续**，点击后会在检查没通过的情况下保存连接。
6. 窗口会先显示“_你的连接_ 已连接”，然后显示“在 _你的连接_ 中找到 N 个模型，可用于：”（或“在 _你的连接_ 中找到，可用于：”）。勾选 **主模型**，让这个服务器回答聊天。如果服务器列出多个模型，在 **主模型** 下方的下拉列表中选择一个；否则，下方一行会写明将使用哪个模型。点击 **完成**。**暂时跳过**（或关闭面板）会添加连接，但不分配工作；之后可以在 **连接** 顶部的 **主模型** 框里分配。

现在 **连接** 里会显示这个连接及其模型。有名称的服务器（Ollama、LM Studio 等）保留原名；在 **代理** 下通过地址添加的连接则以地址命名，例如 `192.168.1.20:5001`。点击连接标题即可重命名。

如果没有成功：

- **Marinara could not reach** 这个地址。检查服务器是否在运行，地址和端口是否一致。
- 地址在另一台电脑上。见[连接另一台电脑上的服务器](#reach-a-server-on-another-computer)。

自行运行 Kokoro 或 AllTalk 等语音服务器的方法，见[自己的语音服务器](../media/tts-setup.md#your-own-speech-server)。

<a id="use-whatever-model-the-server-has-loaded"></a>

## 使用服务器当前加载的模型

本地或自托管服务器可以用当前加载的模型作答，因此它的连接可以包含一个 **Default**(默认) 模型。在 Connections 表格里，它显示为“服务器当前加载的模型”，没有星标。

- llama.cpp 和 KoboldCpp 只运行一个模型，无论请求指定什么名称都由它回答，因此 Default 不发送模型名称。
- Ollama 和 LM Studio 需要模型名称。对这两者，Default 会询问服务器正在运行哪个模型（Ollama 的 `/api/ps`、LM Studio 已加载的模型），然后发送这个名称。如果 Ollama 没有运行模型，回复会停止，并提示“Ollama has no model running”：用 `ollama run <model>` 启动一个模型，或者添加一个具名模型。如果常用地址（端口 11434）上的 Ollama 没有回答这个问题，回复会停止并提示“Ollama did not say which model is running”，不会省略模型名称继续发送。
- 为电脑或网络上的服务器新建连接时，是否自带一个 **Default** 模型取决于服务器。如果没有，或者想之后添加，点击连接上的 **⋯**，选择 **添加模型**。**Default** 是第一行。
- **Default** 的用法和其他模型一样：在 **主模型** 框里将它设为 **主模型**，或在 **此聊天的模型** 中选择它。
- 点击 **Default**，即可像具名模型一样为它单独设置参数、提示词预设等。

**Default** 会在服务器位于你的电脑或网络上时显示，也适用于自带默认模型的 Grok CLI（见[订阅服务 CLI](subscription-clis.md)）。托管 API 服务需要模型名称。

<a id="addresses-of-common-local-servers"></a>

## 常见本地服务器的地址

端口是服务器在你电脑上使用的带编号的通道。`localhost` 表示“同一台电脑”，所以只要 Marinara 和服务器在同一台电脑上，这些地址照抄就能用（Docker 除外，见 [Docker 中的 Marinara](#marinara-in-docker)）。

| 服务器 | 地址 | 说明 |
| --- | --- | --- |
| Ollama | `http://localhost:11434/v1` | |
| LM Studio | `http://localhost:1234/v1` | |
| KoboldCpp | `http://localhost:5001/v1` | |
| llama.cpp | `http://localhost:8080/v1` | |
| TabbyAPI | `http://localhost:5000/v1` | 需要 `api_tokens.yml` 中的密钥，除非关闭了密钥检查。 |
| vLLM | `http://localhost:8000/v1` | 只有用 `--api-key` 启动时才需要密钥。 |
| text-generation-webui | `http://localhost:5000/v1` | 也叫 oobabooga。用 `--api` 启动。 |

每个具名服务器在 **自行托管** 下都有自己的卡片，点击后会填入这个地址。TabbyAPI 和 text-generation-webui 都使用端口 5000，因此只能让其中一个使用这个端口，或者修改另一个的端口，并同步修改 **服务器地址**。

以 `.local` 结尾的名称（例如 `http://gpu-box.local:11434/v1`）和 `localhost` 一样，不用改任何设置就能用。

在 **Edit model**(编辑模型) 里，地址字段会显示一条警告：“Only use URLs from providers you trust. A malicious endpoint could intercept your messages and API keys.”只填自己搭建或完全信任的地址。

在 Windows 上，服务器明明在运行，也可能被拦住。如果 Marinara 检测不到它，可能是 Windows Defender Firewall 挡住了。打开 **Windows Security → Firewall & network protection → Allow an app through firewall**(Windows 安全中心 → 防火墙和网络保护 → 允许应用通过防火墙)，把 Node.js 或你的服务器程序加进去。

<a id="test-the-connection"></a>

## 测试连接

**Connect** 已经检查过这个地址。要检查模型是否能回答：

1. 在 **Connections** 面板里点击你的模型，打开模型编辑器。
2. 在 **服务商测试** 下点击 **发送测试消息**。它会发送一条简短的消息，显示回复、使用的 Token 数和结束原因。**达到输出上限（最大输出 Token 数），已截断** 表示 **最大输出 Token 数** 让它停止了。

通过后，打开一个聊天，在 **此聊天的模型** 里选这个模型。见[为单个聊天选择模型](connecting-to-a-provider.md#choosing-a-model-for-one-chat)。

测试失败时，确认服务器在运行并且已经加载了模型，地址和端口也完全一致。服务器在另一台电脑上时，核对下面的步骤。

<a id="reach-a-server-on-another-computer"></a>

## 连接另一台电脑上的服务器

`localhost`、`127.0.0.1` 这类地址和 `.local` 名称永远可用。如果模型服务器在你网络里的另一台电脑上，Marinara 默认会屏蔽这个私有地址，地址检查也会说明这一点。运行 Marinara 服务器的人可以用一个环境变量放行它。环境变量就是服务器启动时读取的一项设置。

1. 打开服务器的 `.env` 文件。普通安装时，它在 Marinara 项目文件夹里。Docker 和 Podman 见[服务器配置参考](../CONFIGURATION.md#edit-the-env-file)。
2. 加上这一行：

```
PROVIDER_LOCAL_URLS_ENABLED=true
```

3. 保存文件，并重启 Marinara 服务器。
4. 使用另一台电脑的地址，比如 `http://192.168.1.50:11434/v1`。

在 Android 上，不设置这一项时它默认是开启的。

## 用这个模型做判定

同一个模型也能回答判定问题，例如智能体激活检查，不需要再加载一份。打开 **Library → Connections**，点击 **新建连接**，打开 **Decision**(判定) 选项卡，选择 **Own decision server**(自己的判定服务器)，填入同样的地址。（在经典布局里，模型的 **⋯** 菜单有 **Use this model for decisions**(将此模型用于判定) 快捷操作，会替你填好地址。）见 [Decision 模型](decision-models.md#on-a-server-you-already-run)。

<a id="requests-go-in-task-order"></a>

## 请求按任务顺序排队

通过 OpenAI 兼容连接访问你自己的电脑或家庭网络上的服务器时，Marinara 会同时发送最多两个请求，并按任务顺序排队：先是回复前运行的智能体，然后是回复，再是与回复同时或在回复后运行的智能体，最后是其他所有任务。其中一个空位会留给回复，因此追踪器或记忆辅助智能体不会让回复排在它后面等待。

如果服务器设置的同时运行请求数不同（例如 Ollama 的 `OLLAMA_NUM_PARALLEL`，或 LM Studio、KoboldCpp 的并行设置），点击连接卡片上的 **密钥、地址、余额** 打开 **编辑连接**，展开 **更多选项**，把 **并行请求数** 设为相同的数值（留空时显示 2）。设为 2 或更大时，追踪器和后台任务会为回复留出一个空位。设为 1 时，Marinara 每次只发送一个请求，所以回复可能要等正在运行的追踪器完成。

## Treat as local/custom endpoint 开关

在 **编辑模型** 里，**本地 / 自定义端点** 下有一个名为 **视为本地或自定义端点** 的开关。它默认关闭。这个开关只对没有绑定连接的旧模型显示。现在添加的模型永远不会显示它。

代理或自托管服务器不是已知服务时，开启它。开启后，Marinara 会一律尝试工具调用，并让 Professor Mari 改用备用的工具方案（一套 JSON 工具协议），而不是只走原生工具调用。如果 Professor Mari 用完工具就停住不动，或者服务器声称兼容 OpenAI、却处理不好工具调用，就开启它。模型不开也正常的话，保持关闭即可。

## 本地模型进阶设置

### 仅支持聊天补全

Marinara 把每个请求作为消息列表发送到服务器的聊天补全端点（`/v1/chat/completions`）。它没有文本补全模式，也没有自己的指令模板：服务器用自己的聊天模板，把消息转换成模型的提示词格式。如果回复格式不对，要在服务器上修正模板，例如使用 llama.cpp 的 `--jinja` 或 `--chat-template <name>`，或者调整 LM Studio、KoboldCpp 或 TabbyAPI 的聊天模板设置。

<a id="which-samplers-reach-which-server"></a>

### 各服务器会收到哪些采样参数

| Marinara 中的设置 | 请求键 | 说明 |
| --- | --- | --- |
| **温度**、**Top P**、**最大输出 Token 数** | `temperature`, `top_p`, `max_tokens` | 所有服务器。 |
| **频率惩罚**、**存在惩罚** | `frequency_penalty`, `presence_penalty` | 不为 0 时发送。 |
| **Top K**、**Min P** | `top_k`, `min_p` | 不为 0 时发送到自定义端点。 |
| **详略程度** | `verbosity` | 仅当模型 ID 属于 GPT-5 或 GPT-6 模型时发送。其他模型不会收到此参数。 |
| **停止序列** | `stop` | 在 **高级参数** 中每行写一项；用 `\n` 表示换行。 |
| **自建服务器采样器** | 见下文 | 每项默认关闭，需要手动打开开关。 |
| **自定义参数** | 任意 | 用原始 JSON 填写其他参数。 |

使用自己的服务器时，无论是在电脑、本地网络还是互联网上（租用的 GPU 或隧道），**自建服务器采样器** 都位于 **高级参数** 中（聊天的高级参数，或模型的 **默认聊天参数**）。OpenRouter、DeepSeek、Chutes 等已知在线服务不会显示这一项。其中有 **重复惩罚**（`repetition_penalty`）、**重复惩罚范围**（`repetition_penalty_range`）、**DRY 倍率**、**DRY 底数**、**DRY 允许长度**（`dry_multiplier`, `dry_base`, `dry_allowed_length`）、**XTC 阈值** 和 **XTC 概率**（`xtc_threshold`, `xtc_probability`）、**Typical P**(`typical_p`)、**Mirostat 模式**、**Mirostat tau** 和 **Mirostat eta**（`mirostat`, `mirostat_tau`, `mirostat_eta`），以及 **平滑系数**（`smoothing_factor`）。服务器会忽略不认识的键，而且各服务器对某些采样器的命名不同：llama.cpp 接受 `repeat_penalty` 和 `repeat_last_n`，KoboldCpp 接受 `rep_pen` 和 `rep_pen_range`，TabbyAPI 和 text-generation-webui 接受 `mirostat_mode`。把这些名称填到 **自定义参数** 里：

```json
{ "repeat_penalty": 1.1, "repeat_last_n": 256 }
```

DRY 的序列分隔符是一份列表，所以也要放在 **自定义参数** 里：

```json
{ "dry_multiplier": 0.8, "dry_base": 1.75, "dry_allowed_length": 2, "dry_sequence_breakers": ["\n", ":", "\"", "*"] }
```

```json
{ "xtc_threshold": 0.1, "xtc_probability": 0.5 }
```

Ollama 的 OpenAI 端点只接受 OpenAI 的设置（temperature、top P、惩罚参数、stop、seed）。其他采样器和上下文大小要在 Modelfile 中设置（`PARAMETER num_ctx 16384`），或用 `OLLAMA_CONTEXT_LENGTH` 设置。

要查看实际发送的内容，打开某条回复的 **查看提示词**：顶部会按请求键列出请求中的每项设置，**复制请求 JSON** 则会原样复制发出的请求体。

### 提示词包含什么

查看提示词显示的是实际发出的消息。其中有两类内容来自聊天模式，而不是预设：

- 在 **Conversation**(对话模式) 聊天里，每条消息都以时间和发言者开头，例如 `[14:05] Mari: hi`，更早日期的消息还带有日期行。另有一个 `<context>` 块告诉模型当前时间、日期、谁在线及其日程。模型需要这些内容来感知时间，因此没有关闭它们的设置。Roleplay(角色扮演) 聊天不会添加这两类内容。
- 在 Roleplay 和 Game Mode(游戏模式) 中，如果预设用 XML 包装各段，智能体的追踪器数值会放在 `<context>` 块里。

### 上下文大小

Marinara 会根据模型的 **最大上下文窗口** 调整提示词大小，并丢弃最旧的消息以免超出限制。每次打开应用时，它都会询问电脑或网络上的服务器实际使用的上下文大小，并填入这个数值：

| 服务器 | Marinara 从哪里读取 |
| --- | --- |
| llama.cpp | `/props`（启动时的 `-c` 参数） |
| KoboldCpp | `/api/extra/true_max_context_length` |
| TabbyAPI | `/v1/model`（`max_seq_len`） |
| text-generation-webui | `/v1/internal/model/info`（`truncation_length`） |
| Ollama | 正在运行的模型用 `/api/ps`，否则用模型 Modelfile 中设置的 `num_ctx` |
| LM Studio | `/api/v0/models`，读取已加载的模型 |
| vLLM 或其他服务器 | `/v1/models`（`max_model_len` 或 `context_length`），在上述接口都没有响应时使用 |

在 **最大上下文窗口** 中手动输入的值由你决定，应用永远不会改动它，输入框下方会显示“由你设置。Marinara 不会更改。”服务器报告的值会显示“应用打开时由服务器返回。”，从模型列表获取的值也会注明来源。

服务器没有报告数值时，会假定模型上下文为 32K(32,768 Token)。Connections 页面会显示“32K 上下文（假定值）”，模型编辑器也会在 **最大上下文窗口** 下说明。此次改动前保存的模型会保留原来的 128K（也显示为假定值，因为 Marinara 无法区分它和你手动输入的值）。应将它设为服务器实际使用的大小。服务器上下文更小时，会自行裁掉提示词，通常从前面裁，因此角色卡和指令可能丢失，却不报任何错误。

Professor Mari 在你的问题之前会发送约 15,000 Token（她的指令和工具），所以她需要至少 16K 上下文的模型，32K 才能给她的回答留出空间。

<a id="thinking-models"></a>

### 推理模型

模型以 `reasoning_content`、`<think>`、`<thinking>` 或 `<thought>` 标签，或 Gemma 的通道标记返回推理内容时，Marinara 会把它收在 **查看模型思考过程** 里。其他包装标记可以在 **高级参数** 的 **思考标签** 下添加。**推理强度：关闭** 会发送 `reasoning_effort: "none"` 和 `chat_template_kwargs: {"enable_thinking": false}`，从而关闭 Qwen 3 及类似聊天模板的推理。其他级别不会发送到自有服务器上的模型，少数无论在哪运行都接受此设置的模型系列除外（例如 Kimi K3 和 OpenAI 的 GPT-5 及后续型号），因此 **高级参数** 会将推理强度显示为未发送。

<a id="marinara-in-docker"></a>

### Docker 中的 Marinara

在 Docker 容器里，`localhost` 指容器本身，不是你的电脑。要连接运行 Docker 的电脑上的模型服务器：

1. 使用 `http://host.docker.internal:11434/v1`（换成你的服务器端口）。在 Linux 上，先在 `docker-compose.yml` 中为该服务添加 `extra_hosts: ["host.docker.internal:host-gateway"]`。
2. `host.docker.internal` 是私有地址，因此要按[连接另一台电脑上的服务器](#reach-a-server-on-another-computer)设置 `PROVIDER_LOCAL_URLS_ENABLED=true`。
3. 让模型服务器监听环回以外的地址（例如 `OLLAMA_HOST=0.0.0.0`，或 llama.cpp 的 `--host 0.0.0.0`）。

## 相关指南

- [连接 AI 服务商](connecting-to-a-provider.md)
- [Sidecar 设置](local-model.md)
- [Decision 模型](decision-models.md)
- [服务器配置参考](../CONFIGURATION.md)
