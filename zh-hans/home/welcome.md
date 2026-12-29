# Marinara Engine 入门

Marinara Engine 是一个用来和 AI 角色聊天、玩角色扮演的应用。它跑在你自己的电脑上。本指南介绍主页，以及开始第一次聊天的步骤。

## 开始第一次聊天

开始之前：需要一个 AI 服务来生成回复。多数服务会提供 API 密钥（一串秘密字符，作用类似密码），把它粘贴到 Marinara 即可。

> **免费吗？** Marinara 免费，但 AI 服务通常不免费：多数按用量收费。想免费开始，可以选 **AI Horde**（无需注册，但回复可能需要排队）或 **OpenRouter** 上的免费模型（需要免费账户，每天的请求次数有限）。见[连接 AI 服务商](../connections/connecting-to-a-provider.md)。

1. 安装 Marinara Engine，然后在浏览器里打开它。到 [Marinara Engine 安装](../INSTALLATION.md)里选择你的平台。
2. 添加一个连接：某个 AI 服务的一个 API 密钥。见[连接 AI 服务商](../connections/connecting-to-a-provider.md)。
3. 挑选这个连接要用的模型。同一篇指南里有操作方法。
4. 创建或导入一个角色。打开 **Library → Characters**(资料库 → 角色)（点击右上角的 **Library**(资料库)），然后点击 **New character**(新建角色)，或者点击 **Import**(导入) 从文件导入一张角色卡。见[创建和编辑角色](../characters/creating-and-editing-characters.md)。
5. 点击主页上的 **Conversation**(对话模式)、**Roleplay**(角色扮演) 或 **Game**(游戏模式)。也可以打开聊天列表：点击右上角的 **Library**，在侧边栏顶部选择 **Chats**(聊天)，选中 **Conversation**、**Roleplay** 或 **Game** 选项卡，再点击 **New**(新建)。
6. 设置页面会在新标签页中打开。选择角色，再点击 **开始**。在 Roleplay 中还可以选择 **内容分级**；这是可选项。

你会看到：新聊天打开，你可以写第一条消息了。

如果还没有连接，Marinara 会先打开添加连接的窗口。

Marinara 不自带在线 AI。多数人会连到在线服务。你也可以下载 **Sidecar**，这是一个在运行 Marinara 的电脑上运行、不需要 API 密钥的内置模型。它适合追踪器之类的小型辅助任务，不适合用来聊天。见[Sidecar 设置](../connections/local-model.md)。

第一次打开 Marinara 时，它会先问你的年龄和要用的语言。之后会开始一段简短的引导介绍。见[首次使用的引导教程](tutorial.md)。它的最后一张卡片提供 [AI 角色扮演入门](tutorial.md#play-the-introduction-to-ai-roleplay)，帮你创建第一个角色和聊天。之后也可以在主页的 **了解引擎** 里开始。哪一步卡住了？问问内置助手 Professor Mari：[Professor Mari，你的应用内助手](professor-mari.md)。

<a id="confirm-your-age-and-accept-the-terms"></a>

### 确认年龄并接受条款

Marinara Engine 仅供成年人使用。它会最先问你是否已满 18 岁，并显示使用条款。在这个界面推出之前安装的版本，会在更新之后询问。

1. 在 **Are you 18 or older?**(你已满 18 岁吗？) 下面点击 **Yes**(是)。Marinara 只问这一次，在这个安装里不会再问。
2. 阅读要点。链接会打开完整的使用条款 (**Terms of use**) 和隐私政策 (**Privacy policy**)。
3. 点击 **Accept**(接受)。如果条款以后有改动，Marinara 可能会再显示一次。

两个回答都保存在服务器上，所以无论在哪台设备上，你的其他浏览器都不会再问。每部手机上的应用会自己问一次。如果一台服务器有多人使用，一个人的回答对所有人都有效。

**No**(否) 会关闭桌面应用和 Android 应用。浏览器和 iPhone 则会显示 **Marinara Engine is for adults only**(Marinara Engine 仅供成年人使用)，由你自己关闭页面或应用。如果不小心点了 **No**，关掉浏览器标签页或应用，再打开 Marinara 就行。

<a id="choose-your-language"></a>

### 选择你的语言

接着，新安装的 Marinara 会列出各种语言，每种语言都用它自己的名称显示。如果列表里有你设备的语言，它已经选好了。

1. 选一种语言。
2. 点击 **Continue**(继续)。除英语外，每种语言都要下载一次，所以这一步需要联网。

如果下载失败，点击 **Try again**(重试)，或者点击 **Continue in English**(用英语继续)。之后可以在 **设置 → 常规 → 语言** 里更改语言。

<a id="finding-your-way-around"></a>

## 熟悉界面

Marinara 有两个固定区域，无论使用什么主题，它们的位置都不变：

- **顶栏。** 左侧是点击后返回主页的 Marinara 标志（鼠标指向它时会亮起），以及每个已打开的聊天、角色或页面的标签页。右侧的 **+** 按钮（搜索，或 <kbd>Ctrl</kbd>+<kbd>K</kbd>，Mac 上是 <kbd>⌘</kbd>+<kbd>K</kbd>）可以查找或打开各种内容：聊天、角色、正则脚本、背景、设置、指南，或者向 Professor Mari 提的问题（见[搜索](search.md)）。随后是松饼按钮 🥞（**AIO**，All-in-one 的缩写），用于显示聊天发送的提示词（见 [AIO](../prompts/prompt-viewer.md)）。再后面是用于查看这些指南的 **Docs**(文档)、打开聊天时显示的 **Chat settings**(聊天设置)，以及打开侧边栏资料库视图的 **Library**。侧边栏显示时，按钮会亮起（在聊天视图中也一样），再按一次即可隐藏侧边栏。想把侧边栏停靠在左侧，可以使用[外观设置](../appearance/appearance-settings.md)里的**资料库位置**；**资料库**按钮随后会移到顶栏左边的标志旁。
- 右侧的**侧边栏**，顶部有 **Chats | Library**(聊天 | 资料库) 切换按钮。**Chats** 在 **Conversation**、**Roleplay** 和 **Game** 选项卡下列出聊天（见[管理聊天列表](../chats/managing-chats.md)）。**Library** 列出 **Characters**(角色)、**Personas**(用户角色)、**Lorebooks**(世界书)、**Presets**(预设)、**聊天方案**、**Regex scripts**(正则脚本)、**Connections**(连接)、**Agents**(智能体)、**Custom tools**(自定义工具) 和**资源**，后面是 **Settings**(设置) 和 **Extensions**(扩展)。选择一项，就会在中间打开对应页面。

Engine 在处理当前没有显示的任务时，顶栏 **+** 左边会出现 **Working**(处理中) 标记（手机上是带数字的圆形按钮）。点击可查看正在运行的任务及其模型：

- 正在生成的图片和视频，包括整套立绘（一行显示多少个正在运行、多少个正在排队）
- Noodle 等插件用模型生成内容，例如定时刷新时间线
- 内置模型在回复之外忙于其他任务；回复正在等待这些任务完成时，会显示 **Your reply is waiting for it**(你的回复正在等待它)
- 角色主动发消息，以及为聊天过去几天的内容生成摘要
- 为搜索读取图片、让文件能按页搜索、向量化世界书，以及回复后的记忆更新
- 模型下载、自动备份、插件安装和 Marinara Engine 更新

图片和视频任务有 **停止**，图片读取有 **暂停**。聊天相关的行有 **打开**。两秒内完成的任务不会显示。没有任务运行时，这个标记就会消失。

在电脑上，还能并排显示两个页面。见[分屏视图](tabs-and-drafts.md#split-view-two-pages-at-once)。

在手机或平板上，左上角的标志可以返回主页，**Library**（堆叠按钮）在右上角。Library 会让侧边栏滑入并覆盖页面，显示资料库视图；再次点击会关闭它，在 **聊天** 视图中也一样（把**资料库位置**设为**左侧**时，按钮会显示在标志旁，侧边栏会从左侧滑入），顶部同样带有 **Chats | Library** 切换按钮；资料库视图底部有 **Settings**、**Docs** 和**所有标签页**。点击顶栏里的标题可以搜索，点击数字按钮可以查看已打开的标签页。见[标签页、分屏视图和未保存的改动](tabs-and-drafts.md)和[触屏手势](../chats/messages.md#touch-gestures)。

## 主页一览

没有打开任何聊天时，显示的就是主页。顶部有问候语、版本号，以及 **Conversation**、**Roleplay** 和 **Game**，分别以对应模式新建一个聊天。还没设置模型时，**新建连接** 会打开 **新建连接** 窗口。**Professor**(教授) 会在自己的标签页里打开 Professor Mari，已安装的应用（比如 Story Writer）也会在这里添加按钮，**Widgets**(小组件) 则用来选择下方显示哪些卡片。

**继续面板（超宽屏幕）。** 屏幕宽度达到约 2560 像素时（按页面本身计算，分屏视图的两侧分别计算），小组件保持主页平时的宽度，高度随内容调整，**继续**面板紧挨着它们，两者一起在页面上居中。面板包含最近一次 Conversation 或 Roleplay 聊天的最新几个回合、向该聊天发送消息的回复框（点击**发送**或按 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>）、**打开聊天**、**在旁边打开**（在[分屏视图](tabs-and-drafts.md#split-view-two-pages-at-once)的另一侧打开聊天），以及列出其他最近聊天的**也在等你**。**隐藏面板**可以收起它，**Widgets** 旁的**显示面板**可以重新打开。低于这个宽度时，主页保持原样。

在经典布局中（在 **Settings → Appearance → Theme → New layout**(设置 → 外观 → 主题 → 新布局) 下关闭新布局），主页看起来像网页浏览器，有标签页、搜索栏，以及 **Discord**、**Support**(支持)、**Credits**(致谢)、**Documentation**(文档)、**Tutorial**(教程)、**FAQ**(常见问题)、**Achievements**(成就) 和 **Widgets** 书签。

<a id="choose-a-chat-mode"></a>

## 选择聊天模式

新建聊天时选择一种模式。

- **Conversation**：普通的 AI 聊天，界面像即时通讯软件。见 [Conversation 模式：入门](../conversation/getting-started.md)。
- **Roleplay**：和一个或多个角色一起展开的故事。应用会追踪场景，比如地点和时间。见 [Roleplay 模式：入门](../roleplay/getting-started.md)。
- **Game**：单人游戏。AI 担任叙述故事的游戏主持人（Game Master）。你会有一队同伴（队伍）、掷骰、地图和任务。见 [Game Mode：入门](../game/getting-started.md)。

<a id="home-widgets"></a>

## 主页小组件

小组件是可以显示、隐藏和移动的小卡片。

1. 点击主页上的 **Widgets**，会打开**设置 → 常规 → 主页**，其中按**内置**、**智能体**和**个人**分类列出小组件。
2. 打开或关闭小组件的开关即可显示或隐藏它。重新显示的小组件会放到主页上第一个空位。
3. 要移动小组件，在主页上拖动它右上角的手柄。在电脑上，指针移到小组件上时手柄才会出现。

你的布局保存在这个浏览器里。个人小组件还有编辑和删除按钮。在经典布局中，小组件窗口底部的 **Browser chrome**(浏览器外框) 有一个开关：**Show URL bar**(显示地址栏) 用来在电脑上显示或隐藏主页的搜索栏。

你可以请 Professor Mari 为你做一个个人小组件。已安装的智能体也能添加小组件。

## 参考：内置小组件

每个小组件只有一个名称：主页上的卡片标题，也就是 **设置 → 常规 → 主页** 中对应开关的名称。卡片标题上方的小字只是烘托气氛。

| 小组件 | 作用 | 初始是否显示 |
| --- | --- | --- |
| **Professor Mari** | **Ask Professor Mari**(问问 Professor Mari) 会打开她的聊天。 | 是 |
| **最近聊天** | 你最近的聊天。点击某个聊天即可重新打开。为空时显示 **Your chats will show here**(你的聊天会显示在这里)。 | 是 |
| **接下来试试** | 接下来可以尝试的三个小任务，每个介绍一项功能。全部试过或关闭提示后，改为显示 **Documentation**、**Replay the welcome tour**(重看欢迎导览) 和 **Read FAQ**(查看常见问题)。见[试试这些](#things-to-try)。 | 是 |
| **新变化** | 当前运行的版本、**See what's new**(查看新功能) 和 **Read release notes**(查看发行说明)。 | 是 |
| **Community**(社区) | 链接到 **Discord**、**Support** 和 **Credits**。 | 是 |
| **角色库** | 每天从你的角色里挑选一批新的展示。 | 否 |
| **Agents to try**(试试这些智能体) | 你还没安装的智能体。**Browse agents**(浏览智能体) 会打开目录。 | 否 |
| **今日角色** | 从你的角色库里选出的一个角色，带有 **Start a chat**(开始聊天) 和 **View character**(查看角色)。 | 否 |
| **Clock & calendar**(时钟与日历) | 今天的日期和时间。 | 否 |
| **成就** | 你最近获得的成就和最接近完成的成就。需要开启成就设置。 | 否 |

<a id="things-to-try"></a>

## 试试这些

**Things to try** 小组件会推荐接下来可以尝试的三项功能。任务前后衔接：先把图库图片变成贴纸，再把贴纸发到聊天里。

最先是**基础功能：从这里开始**路线，介绍新用户首先需要的操作：用 **新建连接** 添加 AI 模型、寻找角色（在线浏览或导入角色卡文件）、创建用户角色、开始 Conversation 和 Roleplay 聊天、切换备选回复、编辑消息，以及使用搜索。如果从 SillyTavern 或 Character.AI 转来，一开始就能看到**从 SillyTavern 或 Character.AI 转来？带上你的数据**；这是可选任务，不需要就可以跳过。自己创建过角色后，就不再推荐**在线浏览角色**；开始聊天后，也不再推荐 SillyTavern 导入。这两项仍会保留在**查看全部**里。开始 Game 会打开**游戏模式**路线，添加主页小组件和保存聊天设置布局则在**你的工作区**里。

- 点击任务，打开应用中对应的位置。搜索任务会打开搜索，开始聊天的任务会打开对应聊天的设置流程，小组件任务会高亮圈出 **小组件** 按钮。没有对应位置的任务会打开指南中说明它的章节；在手机或平板上，切换备选回复和编辑消息的任务会打开触屏手势指南。
- 点击勾号标记完成，或点击叉号跳过。跳过的任务不会再出现。
- 大多数任务会在 Marinara 检测到你已完成时自动勾选，比如在对应模式里开始聊天、切换备选回复、编辑消息或给贴纸加标签。其余任务需要手动勾选。
- 卡片底部的 **See all**(查看全部) 按路线列出全部任务，并提供 **Show me**(带我看看)。完成基础功能路线之前，按钮只统计这条路线，例如**查看全部（入门进度 3/10）**。一条路线的前置任务完成后，才会显示后续任务。**Only in this layout**(仅限此布局) 下的路线介绍新布局特有的功能。只适用于手机的任务（例如滑动顶栏）只在手机或平板上显示。“试试这些”涵盖主要功能，其余功能见文档。
- 完成一条路线会解锁对应的 **Explorer**(探索者) 成就，不需要完成可选任务。

小组件遵循 **设置 > 常规 > 确认提示与帮助** 中的 **Feature tips**(功能提示) 设置。关闭提示时，显示指南链接。进度保存在这个浏览器里。

### AI 入门与深入探索

**See all**(查看全部) 里还有两个选项卡：

- **AI 入门**：给刚接触 AI 的人的简短导览，介绍什么是模型、Marinara 用到哪些模型、Token 和上下文、角色、用户角色和世界书，也可以帮你设置模型（这一步可以跳过）。最后会介绍 Professor Mari。欢迎教程的最后一张卡片会推荐这段导览。如果跳过教程，在设置好第一个 Main 模型后，会有一个小窗口再询问一次。见 [AI 基础知识](ai-basics.md)。
- **Deep dives**(深入探索)：介绍不容易选对的设置，以及很少有人发现的功能，比如角色卡 **作者备注** 里的 CSS。最常用的分组会排在前面。只有点击深入探索卡片上的 **知道了** 才会标记完成；列表行本身没有勾选按钮。

每一项都会打开指南中相关的段落并高亮显示，下方的卡片会用通俗的话解释。点击 **Got it**(知道了) 即可勾选完成；在 AI 入门中，还会打开下一站。完成 Core(核心入门) 路线后，小组件的最后一行会推荐一项深入探索。完成 AI 入门或一组深入探索，会解锁一项 **Explorer**(探索者) 成就；完成全部深入探索，还会再解锁一项。邀请窗口也受 **Feature tips**(功能提示) 开关控制。

## 到哪里求助

- 在主页上问 Professor Mari。
- 打开 **Things to try** 小组件里的 **See all**，再打开 **Read FAQ**，查看速查答案。
- 点击顶栏里的 **Docs**，阅读应用内指南。
- 点击 **Community**(社区) 小组件里的 **Discord** 进入社区，或者点击 **Support** 支持这个项目。

如果哪里坏了，见 [Marinara Engine 故障排查](../TROUBLESHOOTING.md)。

## 相关指南

- [Marinara Engine 安装](../INSTALLATION.md)
- [连接 AI 服务商](../connections/connecting-to-a-provider.md)
- [创建和编辑角色](../characters/creating-and-editing-characters.md)
- [首次使用的引导教程](tutorial.md)
- [标签页、分屏视图和未保存的改动](tabs-and-drafts.md)
- [Professor Mari，你的应用内助手](professor-mari.md)
