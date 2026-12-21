# 发送消息与流式输出

输入一条消息，发出去，然后看着回复出现。本指南介绍发送消息、附件、流式输出、中断回复、重试，以及怎么读懂错误提示。

## 发送消息

开始之前：你的聊天需要一个模型。见[连接 AI 服务商](../connections/connecting-to-a-provider.md)。

1. 在聊天底部的输入栏里打字。
2. 点击 **Send**(发送)。在 Roleplay 中，按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>(Mac 上是 <kbd>⌘</kbd>+<kbd>Enter</kbd>)。在 Conversation 和 Game 中，按 <kbd>Enter</kbd>。消息框的占位文字和一次性提示也会说明这些按键。

你的消息会先出现，接着回复会边写边显示，速度由 **Streaming speed**(流式输出速度) 设置。同一个聊天同时只能生成一条回复。回复流式输出期间，**Send** 会变成停止按钮。

如果没有成功：聊天没有设置模型时，回复会立刻失败，并提示没有配置连接。在[聊天设置](chat-settings.md)里选一个。

### Send on Enter

它在 **设置 → 聊天中 → 消息输入框** 里。每种聊天模式各有一个开关，保存在设置它的设备上，所以手机和电脑可以不同。

| 聊天模式 | 默认 | 关闭时 |
| --- | --- | --- |
| Roleplay | 关闭 | 按 <kbd>Enter</kbd> 会换行；按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>(Mac 上是 <kbd>Cmd</kbd>+<kbd>Enter</kbd>) 或点击 **Send** 发送。 |
| Conversations | 开启 | 按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>(Mac 上是 <kbd>Cmd</kbd>+<kbd>Enter</kbd>) 发送。 |
| Game | 开启 | 按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>(Mac 上是 <kbd>Cmd</kbd>+<kbd>Enter</kbd>) 发送。 |

Roleplay(角色扮演) 默认关闭，因为角色扮演的消息往往很长，需要换行。Professor Mari 有她自己的开关 **Enter sends to Professor Mari**(按 Enter 发送给 Professor Mari)，在 **Settings → General → Professor Mari**(设置 → 常规 → Professor Mari) 里。

## 添加图片和文件附件

1. 点击输入栏里的加号按钮。菜单会打开：电脑上显示在按钮上方，手机上则从屏幕底部弹出。在手机上输入时，加号按钮和 **模型与人设** 按钮会合并成一个箭头按钮，为文字腾出空间；点击箭头即可重新显示它们。
2. 选择 **Attach files or photos**(附加文件或照片)，再选一个文件。它会以小标签的形式显示在输入框上方。
3. 照常发送。

也可以直接把图片或文件粘贴或拖到消息框里，不必打开菜单。

Marinara 接受图片、PDF 文件和纯文本文件（`.txt`、`.md`、`.markdown`、`.json`、`.jsonl`、`.csv`、`.log`、`.xml`、`.yaml`、`.yml`）。每个文件不能超过 20 MB。文件过大或类型不受支持时，Marinara 会拒绝它并给出提示。

想生成一张图片再发送，见[生成图片](#generate-a-picture)。

只有支持视觉能力的模型才能看到图片。如果模型只能处理文本，就在 **聊天设置 → 高级参数** 里开启 **Image captioning**(图像描述)。它默认关闭。开启后，Marinara 会用你选的模型把每张图片描述成文字，再用这段描述代替图片发出去。

## 生成图片

加号菜单 **Attach**(附加) 区域里的**生成图片**，会用图像连接生成图片，并附加到下一条消息中。输入 `/photo` 也能打开它，命令后面的文字会作为图片描述。

1. 在 **What it shows**(画面内容) 下描述图片。这段文字会连同聊天的风格方案和画风一起，原样发送给图像模型。
2. 可选：在 **Who's in it**(画面里有谁) 下勾选出镜角色，勾选 **Me**(我) 则加入你的用户角色。他们的外貌会加到描述里。
3. 可选：开启 **Write the prompt for me**(帮我写提示词)。聊天的 Prompt Model 会把描述和所选人物的外貌改写成图像提示词，而不再原样发送你的文字。它只读取这些内容，不会读取聊天。这个开关的设置会用于所有聊天。聊天没有 Prompt Model 或模型失败时，表单会说明原因，不会绘图。
4. 选择 **Shape**(形状)：**Square**(方形)、**Wide**(横向) 或 **Tall**(纵向)。它们分别使用 **Library → Chat setups → Image settings → Canvases**(资料库 → 聊天配置 → 图片设置 → 画布) 里的 **Portraits**(肖像)、**Backgrounds**(背景) 和 **Illustrations**(插画) 尺寸，并保持所选形状。
5. 选择 **Generate**(生成)。生成图片可能需要一分钟。如果 Settings 中开启了 **Review prompts before sending**(发送前检查提示词)，会先显示提示词，供你修改。
6. 在 **How it's sent**(发送方式) 下选择模型如何理解这张图：**Sent in the chat**(在聊天中发送) 表示模型会认为你在聊天里发送了它；**Reference for the narrator**(供旁白参考) 则表示这是你提供的参考图，不属于故事内容。每次打开表单时，Conversation 都默认选中 **Sent in the chat**，Roleplay 则默认选中 **Reference for the narrator**。模型读到的图片说明就是你填写的描述。
7. 选择 **Attach**。图片会像文件附件一样，以小标签显示在输入框上方，随下一条消息一起发送。

附加之前，**Edit**(编辑) 会在完整图片查看器中打开图片，可以修改提示词重新生成；如果连接支持，也可以涂抹某个区域来编辑。**Attach** 使用的是查看器最后显示的那张图。**Change description**(修改描述) 会返回第一步。

关闭表单时，所有未附加的图片都会删除；切换聊天或重新加载页面时也一样，这样尝试生成的图片就不会塞满聊天图库。已附加的图片会留在图库中。

使用 NovelAI 图像模型时，每个选中且有图片标签的人物都会有独立的角色描述。开启 **Write the prompt for me** 时，这些角色描述也由 Prompt Model 撰写。审查界面会显示它们，并随确认后的提示词一起发回。

是否把人物头像作为参考图发送给图像模型，遵循聊天自身的设置：Conversation 使用自拍设置，Roleplay 使用 Illustrator 的设置，Game 则使用自己的设置。发送了参考图时，图片下方会有一行说明。

附加的图片会保持与图库的关联。点击已发送消息中的图片，可以在图片查看器里打开，查看提示词，并使用 **Regenerate**(重新生成)。新版本会替换消息中的图片；从图库删除图片，也会把它从消息中移除。

Conversation 和自拍一样，使用聊天的图像连接。Roleplay 使用 Illustrator 智能体的图像连接。没有设置时，Marinara 会使用默认图像连接。

## 加号菜单

除了 **Attach files or photos** 和**生成图片**，加号菜单还把常用的[斜杠命令](slash-commands.md) 列成菜单项，不必记住命令。

| 区域 | Conversation | Roleplay |
| --- | --- | --- |
| **Attach** | **Attach files or photos**、**生成图片** | **Attach files or photos**、**生成图片** |
| **Fun**(娱乐) | **Selfie**(自拍)、**Video message**(视频消息)、**Games**(游戏)、**Roll dice**(掷骰) | **Illustrate**(插画)、**Video clip**(视频短片)、**Roll dice**、**Random event**(随机事件)、**HTML panel**(HTML 面板) |
| **Reference**(引用) | **Link with @**(用 @ 引用) | 无 |
| **Chat**(聊天) | **Status**(状态)、**Remind me**(提醒我)、**New scene**(新场景)、**Messages**(消息)、**Peek prompt**(查看提示词)、**Help**(帮助) | **Guide the reply**(引导回复)、**Impersonate**(代写)、**Speak as**(以角色身份发言)、**New scene**、**Messages**、**Peek prompt**、**Help** |

- **Games**、**Random event**、**Peek prompt** 和 **Help** 会立即执行，就像输入 `/games`、`/random`、`/prompt` 或 `/help` 一样。已输入的文字会留在消息框里。**Peek prompt** 会打开[提示词预览](peek-prompt.md)。
- 其他命令会打开表单：电脑上是窗口，手机上是从屏幕底部弹出的面板。表单会询问具体内容，并在 **Same as typing**(等同于输入) 下显示将要执行的命令。主按钮会像你手动输入一样执行命令，已输入的文字仍会留在消息框里。
  - **Video message** 会询问由谁发送。**Selfie** 会询问谁出镜：可以选择任意数量的聊天角色，以及代表用户角色的 **Me**。第一个选中的角色负责发送自拍，其他角色一起出镜。表单还会询问画面要展示什么。
  - **Guide the reply** 会询问由谁回复，也可以选 **Anyone**(任何人)，以及希望故事如何发展。
  - **Status** 会询问状态；聊天里有多个角色时，还会询问是哪个角色。
  - **Roll dice** 默认是 `1d20`，并提供 d4 到 d100 的按钮。也可以自行输入骰子表达式，例如 `2d6+3`。
  - **Remind me** 会询问等待多久，以及提醒内容。可以输入小时和分钟，也可以用 **15 min**(15 分钟) 之类的按钮。
  - **Impersonate**(Roleplay) 是子菜单，见[子菜单](#submenus-and-more)。**Write it as a draft**(写成草稿) 会把回复放进消息框，供你先编辑。**Post it**(直接发布) 则写好后立即发送。两者都可以填写引导方向。**Impersonate prompt**(代写提示词) 显示这个聊天用于代写的指令，可以修改，或用 **Reset to default**(重置为默认值) 恢复。见[引导生成与代写](guided-and-impersonate.md)。
  - **Speak as**(Roleplay) 会询问由谁发言，以及消息内容。消息框里附加的文件会随该角色的消息一起发送，与 `/as` 相同。消息留空且不附加任何内容时，该角色会自己撰写回复。
  - **Text a character**（Roleplay）会询问接收者、文字内容；连接了 Conversation 时，还会询问发到所连聊天还是私聊。见[从故事中给角色发消息](connected-chats.md#text-a-character-from-the-story)。
  - **New scene** 会询问接下来发生什么；也可以留空，沿着当前聊天继续。它会从聊天分出一个 Roleplay 场景，与 `/scene` 相同。
  - **HTML panel**(Roleplay) 会询问面板展示什么，并提供四个起点：**Map**(地图)、**Letter**(信件)、**Notice board**(公告栏) 和 **Character sheet**(人物卡)。面板不使用脚本，因此是静态画面，不能在上面移动棋子。
  - **Messages** 是子菜单，包含 **Hide messages**(隐藏消息)、**Unhide messages**(取消隐藏消息) 和 **Go to message**(跳转到消息)。前两项会询问消息编号，或范围的起止编号，从聊天的第一条消息开始计数。在 Roleplay 中，**Hide messages** 可以只对某个角色隐藏消息。**Go to message** 会询问一个编号，并滚动到那条消息。
  - **Illustrate** 可以指定要绘制的消息范围（例如第 4 到第 9 条）、出镜人物（聊天角色和 **Me**，数量不限，也可以不选，让场景决定），以及画面内容。范围留空时使用最近的消息。
  - 执行之前，表单会在字段旁指出缺少的内容，例如提醒未填写消息。
  - 关闭表单后，已填写的内容会为该聊天保留，直到执行命令。
  - 回复仍在生成时，表单按钮会等回复结束后才能执行。
  - 无法选择两个同名角色，因为命令无法区分它们。如果角色名称会被命令理解成其他人，也一样不能选，例如 **Selfie** 中名为 Me 的角色。**Illustrate** 会把人物写成列表，因此名称里带逗号或引号的角色也不能选；有角色与用户角色同名时，**Me** 也不能选。**Selfie** 可以让名字含逗号或引号的角色发送自拍，但不能把它加入其他出镜人物列表；表单会说明这一点，并让你先选它。**Illustrate** 也会拒绝超过 100 个字符的名称。
- **Link with @** 会输入 `@` 并打开聊天中的角色列表，与手动输入 `@` 相同。

### 子菜单与 More

带箭头的行（如 **Impersonate** 或 **Messages**）会在原位置展开选项。菜单保持打开，顶部会显示一行返回项，标明当前位置。按 <kbd>Right arrow</kbd> 打开子菜单，按 <kbd>Left arrow</kbd> 或 <kbd>Escape</kbd> 返回。在顶层按 <kbd>Escape</kbd> 会关闭菜单。

最后一行 **More**(更多) 会列出所有命令，每项旁边都有图钉。所有项目最初都已固定，也就是显示在顶层。点击某项的图钉（**Move … to More**(将……移到更多)）可将它移出顶层。它仍会留在 **More** 里，**Keep … in the menu**(将……保留在菜单中) 可以再次固定。要调整已固定项目的顺序，拖动该行的手柄，或聚焦手柄后按 <kbd>Alt</kbd> + <kbd>Up</kbd> 或 <kbd>Down</kbd>。

Roleplay 和 Conversation 各自保留固定项目。这些选择会随设置保存，因此你使用的每台设备都显示相同菜单。

只有聊天能使用某项命令时，对应的行才会显示：**生成图片**、**Selfie**、**Video message**、**Illustrate** 和 **Video clip** 需要 Illustrator 智能体。

用方向键在菜单中移动，按 <kbd>Enter</kbd> 选择，按 <kbd>Escape</kbd> 关闭。在手机上，下拉面板或点击面板外部即可关闭。

## 在消息中显示图库图片

附件是给模型看的，图库链接则是在消息文字里把图片显示给你看。消息支持 Markdown 图片语法，Marinara 会把 `card://` 链接解析到图库文件：

```text
![a caption](card://characters/<character-id>/gallery/<filename>.png)
```

在 Roleplay 中，聊天的资源浏览器可以帮你插入链接。你也可以把链接粘贴到消息、开场白和示例对话里。

引用角色自己图库里的图片时，使用可移植的 `card://self/gallery/<filename>` 形式。角色经过导出和导入后，它仍能正常工作。图库的 **Copy image reference**(复制图片引用) 按钮会生成这种链接。见[角色图库](../characters/galleries.md#reuse-a-gallery-image-in-messages-and-greetings)。

## 回复的流式输出

流式输出会把回复逐词显示出来，而不是一次性全部出现。这些设置在 **Settings → Chatting → Responses**(设置 → 聊天中 → 回复) 里。

| 设置 | 默认 | 作用 |
| --- | --- | --- |
| **Enable streaming**(启用流式输出) | 开启 | 回复一边写一边显示。关闭后，模型写完时整段回复才会出现。 |
| **Streaming speed**(流式速度) | 50 | 1 到 100 的滑块。数值越低，打字机效果越慢。它不会改变模型写作的速度。 |
| **Trim incomplete sentences from the response**(裁掉回复中不完整的句子) | 关闭 | 保存回复前删掉结尾没写完的那句话。完整的回复和命令式结尾保持原样。 |

## 输入中和进度提示

在第一个字出现之前，你会看到角色名字后面跟着三个跳动的点。在群聊里，每个正在回复的角色名字都会显示。服务器准备提示词期间，会有一行进度提示轮换显示下面这些文案。有些步骤只在聊天用到对应功能时才执行，所以不一定每条都能看到。

- **Preparing context...**(准备上下文)
- **Building prompt...**(拼装提示词)
- **Scanning lorebooks...**(扫描世界书)
- **Recalling memories...**(唤起记忆)
- **Running agents...**(运行智能体)
- **Retrieving knowledge...**(检索知识)
- **Generating...**(生成中)

如果某个角色的状态是忙碌或离开，显示的就不是那三个点，而是等待提示。角色恢复可用后，回复才会开始。

## 查看模型的思考过程

有些模型会返回一段隐藏的推理过程，叫作“thinking”。回复带有这段内容时，消息上会出现一个大脑图标（**View model thoughts**(查看模型思考过程)）。点击它就能读到推理内容。

要让它生效，模型必须返回推理内容。有些模型会用纯文本标签把推理包起来。遇到这类模型，就在生成设置里设置 **Thinking tags**(思考标签)，让 Marinara 能把推理和回复分开。见[生成参数](../prompts/generation-parameters.md)。

## 中断回复

点击停止按钮，也就是回复流式输出期间的 **Send** 按钮。已经输出的文字通常会保留。主动中断永远不会显示错误。

## 不用重打就能重试

如果最后一条消息是你发的，而 AI 一直没有回复，就让输入框保持为空，点击 **Send**(或按 <kbd>Enter</kbd>)。Marinara 会开始生成一条新回复，不会多出一条重复的消息。在 Conversation(对话模式) 中，按钮在这种状态下会显示一个环形箭头。如果输入框里有草稿，**Send** 就会把草稿发出去。

在 Roleplay 中，即使 AI 已经回答过，空输入时点 **Send** 也会开始一条全新的回复。它不会接着上一条回复往下写。要延长上一条回复，用其 **⋯** 菜单里的**续写**，或 `/continue`。见[消息操作](messages.md)。

## 生成出错时

回复失败时，屏幕底部会出现一条提示（短暂弹出的消息），显示几秒钟，消息下还会出现 **失败 · 重试**。点击 **失败** 可以再次查看原因，点击 **重试** 则重新请求回复。提示中的文字可以复制。

如果问题出在聊天的连接上（无法访问服务器、密钥被拒绝，或连接余额不足），提示会用一句话说明原因，并提供 **打开连接** 按钮，点击即可打开该连接的页面。

Marinara 会把其他一些错误改写成下一步操作：

| 原因 | 通知告诉你的内容 |
| --- | --- |
| 模型拒绝了一个它不支持的参数 | 打开 **聊天设置 → 高级参数**，把该参数的 **Send** 关掉。 |
| 模型要求一个已关闭的参数 | 在同一个位置把 **Send** 重新打开。 |
| 回复返回的内容为空 | 再发一次你的消息。 |
| 已经有一条回复在生成 | 等它结束，或者用停止按钮中断。 |
| 没有配置连接 | 为这个聊天设置一个。 |

如果错误反复出现，见[故障排查](../TROUBLESHOOTING.md)。

## 网络慢和手机上的选项卡

长回复可能要花一些时间，你随时都可以中断它。在手机上，切到别处后浏览器可能会暂停聊天选项卡。如果当时回复正在流式输出，Marinara 会显示 **Finishing in background...**(正在后台完成)，然后检查服务器上的回复是否已经写完。如果回复还没出现，稍等片刻再刷新聊天。
