# 背景库

背景库包含所有可用作聊天背景的图片：自己上传的、Illustrator 绘制的，以及 Marinara 自带的美术素材。本指南介绍如何为聊天选图、导入图片、打标签、使用文件夹、设置默认 Roleplay 背景，以及 **背景模糊**。

想让背景随故事变化（Background 智能体、固定地点和跟随角色的图片），见[随故事变化的背景](../roleplay/backgrounds.md)。想了解 Illustrator 绘制的图片，包括雨雪版本，见 [Illustrator 绘制的背景](../media/scene-backgrounds.md)。

聊天背景在所有聊天模式里都会显示。在 Conversation(对话模式) 聊天里，**对话背景** 的渐变会叠在图片上方，**Conversation background image opacity**(对话背景图片不透明度) 决定图片显示得有多明显。见[外观设置](appearance-settings.md)。

## 在哪里打开

在 Roleplay 或 Game 聊天里，打开 **Chat settings → Background**(聊天设置 → 背景)。其中的选择器用于设置该聊天的背景，手机上也一样。

也可以打开 **Settings → Appearance**(设置 → 外观)，找到 **Backgrounds**(背景) 板块。它以 **Open chat's background**(当前聊天的背景) 开头，以这个选择器结尾。中间是 **Background blur**(背景模糊)、**Theme overlays**(主题叠加效果)、**Conversation background image opacity**、**Chat background behind side panels**(侧面板后的聊天背景) 和 **Chat list backgrounds**(聊天列表背景)。

选择器会显示当前打开聊天的背景预览，还没选背景时显示 **Default background**(默认背景)。它下方有最多三张 **Recent**(最近使用) 背景，点一下就能选。**Browse library**(浏览背景库) 会打开 **Background Library**(背景库) 窗口，按钮上显示背景数量。手机上没有单独的按钮：点击标有 **Browse library** 和数量的图片即可打开背景库。

## 为聊天挑一张背景

开始之前：先打开想更换背景的聊天。挑选的图片只会应用到这个聊天。

1. 打开 **Chat settings → Background**，或点击 **Settings → Appearance → Backgrounds**(设置 → 外观 → 背景) 中的 **Browse library**。
2. 点击一张图片。上面会出现一个对勾，这张图成为这个聊天的背景，窗口随即关闭。
3. 想恢复默认，就再点一次选中的图片，或者点击预览上的 X(**Clear selection**(清除选择))。

想用自己的图片，先导入它（见[导入背景](#import-a-background)）。

## 背景库

背景库里既有自己上传或 Illustrator 绘制的图片，也有 Marinara 自带的美术素材。每张图都带一个标签。

| 标签 | 含义 |
| --- | --- |
| **My upload**(我的上传) | 你上传或由 Illustrator 绘制的图片。可以改名、打标签和删除。 |
| **Built-in**(内置) | Marinara 首次启动时放进资料库的图片（Black、ancient_library、city_night 等）。和自己的图片一样，可以改名、打标签和删除。 |
| **Game asset**(游戏素材) | 游戏素材包里的美术素材。它是只读的：不能改名、打标签或删除。 |

**Filter by source**(按来源筛选) 的选项，也就是 **All sources**(所有来源)、**My uploads**(我的上传)、**Built-in pictures**(内置图片) 和 **Game assets**(游戏素材)，会显示各自包含多少张图片。

在聊天的选择器里，点击或轻触图片就会把它用于当前聊天，没有另外的应用按钮。

<a id="import-a-background"></a>

### 导入背景

1. 在 **Background Library** 窗口里，找到搜索框旁边的 **Import Backgrounds**(导入背景)。
2. 点按或点击它，然后选择图片文件。可以一次选多个。在电脑上也可以把文件拖放到它上面。
3. 等待完成。处理期间它会显示 **Importing…**。

新图片会带着 **My upload** 标签出现在网格里。

每个文件都必须是 JPG、PNG、GIF、WebP 或 AVIF 格式，最大 20 MB。Marinara 检查的是文件里的实际内容，而不是文件名。把非图片文件改名成 `.png`，照样会被拒绝。

### 搜索和筛选

- **Search backgrounds**(搜索背景) 按名称、标签或来源筛选。计数那一行会显示有多少张匹配，例如“3 of 20 backgrounds”。点击输入框里的 X 即可清空。
- **Sort backgrounds**(背景排序) 提供 **Manual order**(手动排序)、**A-Z**、**Z-A**、**Newest** 和 **Oldest**。选 **Manual order** 时，可以拖动来调整顺序，也可以在获得焦点的图片上按 <kbd>Alt</kbd>+<kbd>Up</kbd> 或 <kbd>Alt</kbd>+<kbd>Down</kbd>。
- 文件夹小标签 **All folders**(所有文件夹)、**Favorites**(收藏) 和 **Unfiled**(未归类)，加上每个文件夹各自的小标签，用来按文件夹筛选。
- 在标签下，**All**(全部) 会清除标签筛选。展开 **Tags**(标签)，选一个或多个标签。图片只要带有任意一个选中的标签，就算匹配。

- 资料库里有图片的天气版本或时段版本后，就会显示 **版本**（图层按钮）。关闭时，这些版本归在各自的原图下面。开启时，每个版本都在网格里单独显示为一张图片，并有自己的 **⋯** 菜单。见 [Illustrator 生成的背景](../media/scene-backgrounds.md)。

点击图片上的星形，就能把它加入收藏。这不会改变默认背景。

<a id="find-pictures-by-what-they-show"></a>

### 按画面内容查找图片

当 **嵌入** 模型能读取图片时，例如内置的 Nemotron-3.5-Embed-1B（见[内置嵌入模型](../connections/providers-reference.md#built-in-embedding-model)），**资料库 → 资源 → 背景** 就能按画面内容查找图片，不再只看名称和标签。

- 输入几个词，例如 `rainy rooftop`。名称或标签匹配的图片之后，**Pictures that look like "rainy rooftop"**(看起来像“rainy rooftop”的图片) 一行会列出画面符合描述的图片，即使文件名是 `IMG_2041.png` 也能找到。来源、文件夹、标签和收藏筛选仍然有效。
- 要查找某张图片的副本或相似图片，打开它的 **⋯** 菜单，选择 **Find similar**(查找相似图片)。原图排在最前面，随后是最相似的图片。很可能是同一张图的图片会标记为 **Same picture?**(同一张图片？)。点击顶部的 **背景** 返回。

打开页面后，Marinara 会在后台读取每张图片一次。使用处理器时，每张约需 10 到 15 秒，所以大型资料库第一次处理需要一段时间。嵌入模型不能读取图片时，这些功能都不会显示。

工具栏下的 **Find by picture**(按图片查找) 一行会显示已读取多少张图片，并让你选择何时读取：

- **Read new pictures automatically**(自动读取新图片)（默认）会在有功能需要时读取所有尚未读取的图片。**Read pictures only when I ask**(仅在我要求时读取图片) 不会自行读取。
- **Read all now**(立即读取全部) 会读取所有尚未读取的图片。要只读取部分图片，打开文件夹的 **⋯** 菜单，选择 **Read pictures in this folder**(读取此文件夹中的图片)，或打开图片的 **⋯** 菜单，选择 **Read this picture now**(立即读取此图片)。
- **暂停** 会在当前图片读取完后停止：读取完成前，这一行显示“读取完这张图片后暂停”，完成后显示“已暂停”。**继续** 会接着读取剩余图片。从文件夹或图片的 **⋯** 菜单启动读取，也会继续。

读取图片时，顶栏会显示 **Working**(处理中)。点击可查看正在运行的任务及其模型。同一列表也会显示 Engine 自行执行的其他任务；见[熟悉界面](../home/welcome.md#finding-your-way-around)。没有任务运行时，它就会消失。

### 用文件夹整理背景

文件夹只改变背景库的组织方式，不会移动或隐藏图片文件。

1. 点击 **New Folder**(新建文件夹)，输入名称，再点击 **Add**(添加)。
2. 点按图片上的 **Move to folder**(移至文件夹) 按钮，选择文件夹。也可以把图片拖到某个文件夹小标签上。在手机或平板上，长按图片，然后拖动。
3. 想把图片移回来，就把它拖到 **Unfiled** 上。
4. 选中某个文件夹小标签，就会显示铅笔（**Rename folder**(重命名文件夹)）和垃圾桶（**Delete folder**(删除文件夹)）按钮。

删除文件夹会把里面的图片放回 **Unfiled**，不会删掉它们。文件夹保存在服务器上，也包含在备份里。**Background** 智能体依然能看到全部背景，包括放进文件夹的那些。

### 给背景改名

只有 **My upload** 图片才能改名。

1. 点击图片上的铅笔图标（**Rename background**(重命名背景)）。
2. 输入新名称，不需要输入文件后缀名。
3. 点击 **Save**(保存)。

<a id="tag-a-background"></a>

### 给背景打标签

只有 **My upload** 图片才能打标签。

1. 点击图片上的标签图标（**Edit tags**(编辑标签)）。
2. 在 **Add tag…** 里输入标签。Marinara 会提示你之前用过的标签。
3. 按 <kbd>Enter</kbd> 或点击 **Add**。

想删掉某个标签，在编辑标签时点击它即可。

标签使用小写，可以包含字母、数字、空格、连字符和下划线，每个最多 40 个字符。

按图片里的地点打标签，比如 `guest bedroom` 或 `harbor tavern`。**Background**(背景) 智能体挑选背景时会读取标签；如果某张图片的标签由两个或更多单词组成，且指的是故事里的地点，Illustrator 就会复用它，不再绘制新图（只有一个单词的标签不算）。见[复用已有图片](../media/scene-backgrounds.md#reusing-pictures-you-already-have)。

### 下载背景

点击任意图片上的下载图标（**Download background**(下载背景)），内置图片也一样。在 **资料库 → 资源** 中，这个操作是图片 **⋯** 菜单里的 **导出**。在 iPhone 或 iPad 上会打开分享面板。如果没有打开，就在随后出现的提示里点按 **Save file**(保存文件)。

### 删除背景

只有 **My upload** 图片才能删除。

1. 点击图片上的垃圾桶图标（**Delete background**(删除背景)）。
2. 确认。

如果这张图正是当前的聊天背景或默认 Roleplay 背景，Marinara 会切回内置的默认图。

## 设置默认 Roleplay 背景

默认 Roleplay 背景是每个新建 Roleplay 聊天一开始使用的图片。

1. 在 **Background Library** 窗口里找到这张图片。
2. 点击它的图钉图标（**Set as default for new Roleplay chats**(设为新建 Roleplay 聊天的默认背景)）。

缩略图上会显示 **Default**(默认) 标签。想撤销，就再点一次这张图上的图钉，或者点击网格上方的 **Reset Roleplay default**(重置 Roleplay 默认背景)。只有当你的默认背景不是内置那张时，这个按钮才会出现。

## Background Blur

**背景模糊** 会把聊天后面的背景模糊化，让文字更容易读。它对所有聊天模式的背景都生效。

1. 在 **Backgrounds** 区块找到 **背景模糊** 滑块。
2. 在 0 到 24 之间拖动，数值越大越模糊。

设为 0 时显示 **Off**，背景保持清晰。默认值是 0。

## 背景选择保存在哪里

| 设置 | 保存方式 |
| --- | --- |
| 某个聊天背景 | 随该聊天保存在服务器上。在任何设备上打开这个聊天，都能看到它。 |
| 文件夹和归属关系 | 保存在服务器上，与背景库放在一起。 |
| 默认 Roleplay 背景和 **背景模糊** | 按设备保存，不会在不同浏览器或设备之间同步。 |

完整的同步规则见[外观设置](appearance-settings.md)。

## 相关指南

- [随故事变化的背景](../roleplay/backgrounds.md)：Background 智能体、固定地点和图库背景。
- [Illustrator 绘制的背景](../media/scene-backgrounds.md)：绘制的背景及其天气版本。它们也会进入这个背景库。
- [外观设置](appearance-settings.md)：完整的 Appearance 选项卡。
