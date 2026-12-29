# 用户角色

用户角色就是在聊天里代表你的那张角色卡，包括你的名字、你的描述和其他可选的细节。Marinara 会把这些内容写进每一次提示词，让 AI 知道自己在跟谁说话。你可以保存很多个用户角色，每个聊天选一个来用。要使用用户角色，见[在聊天里选择用户角色](choosing-your-persona.md)。

## 创建用户角色

1. 打开 **资料库**，再打开 **用户角色**。
2. 点击顶部的 **新建用户角色**，以页面形式打开一个尚未保存的新用户角色。（网格里的 **新建用户角色** 卡片也提供模板。）
3. 也可以点击 **选择头像** 添加图片，和创建角色时一样。
4. 输入 **名称**。这是唯一必填的字段。
5. 写好你的 **描述**：你的名字、长相和行为方式。
6. 点击顶部的 **保存**。在此之前不会保存任何内容。

用户角色保存后会在 Persona Editor(用户角色编辑器) 中打开，可以继续填写其他内容。在经典布局中，**新建用户角色** 会打开 **创建人设** 窗口。

然后在想使用它的聊天里选择它，见[在聊天里选择用户角色](choosing-your-persona.md)。

## 用户角色的作用

Marinara 会在每一次提示词里把你的用户角色发给 AI。在聊天里选择 **None**(无) 就不发送用户角色。不发送时，AI 会称呼你为“User”。

`{{user}}` 宏是一个占位符。Marinara 在发送提示词之前，会把它换成用户角色的名字。如果你的用户角色叫 Alex，`{{user}}` 就会变成 Alex。见[宏](../prompts/macros.md)。

## Personas 页面

打开 **资料库 → 用户角色**。它和 [Characters 页面](library-organization.md#the-characters-page)一样：有竖版卡片、**导入**、**新建用户角色**（从空白卡片或模板开始）、搜索框、排序菜单（**A 到 Z**、**Z 到 A**、**最近**、**最新**、**最早**、**Token 最多**、**Token 最少**、**我的顺序**）以及卡片尺寸。与角色页面不同，这里没有 **标签** 按钮。点击卡片，在 Persona Editor 里打开用户角色。

这里也能使用 Characters 页面的工具：卡片上的 **⋯**（**Duplicate**(复制)、**Move to folder**(移至文件夹)、**Export**(导出)、**Select**(选择)、**Delete**(删除)）、拖动卡片设定 **My order**、**New folder**(新建文件夹)（文件夹里还可以放文件夹，见[文件夹嵌套](library-organization.md#folders-inside-folders)），以及用 **Select** 一次删除多个用户角色，或把它们导出为 `marinara-personas.zip`。见[卡片操作](library-organization.md#a-cards-actions)。

## 经典布局：Personas 面板

经典 **Personas** 面板会以列表显示同样的文件夹和顺序。点击某一行，就能在 Persona Editor 里打开这个用户角色。

| 控件 | 作用 |
| --- | --- |
| **Download**(下载) | 打开 [Card Browser](bot-browser.md)，在那里也能找到 PlotLight 上的用户角色。 |
| **Open Library**(打开资料库) | 打开整页的 Persona Library(用户角色库)，它和 Character Library 用的是同一套网格和预览。 |
| **New** | 创建用户角色。 |
| **Import**(导入) | 打开 **Import persona**(导入人设) 窗口。 |
| **Select**(选择) | 开启选择模式，用于批量删除和导出。 |
| 搜索框 | 占位文字是 **Search personas/tags**(搜索用户角色/标签)。它会匹配名称、描述、备注和标签。按标签搜索的方法见[搜索](library-organization.md#search)。 |
| 排序下拉菜单 | **Manual order**(手动排序)、**A-Z**、**Z-A**、**Newest**、**Oldest**、**Most tokens**(Token 最多) 或 **Fewest tokens**(Token 最少)（估算大小，每行也会显示）。 |
| **New Folder**(新建文件夹) | 新建一个文件夹。 |
| **Tags**(标签) | 展开用于筛选的标签列表。 |

在 **Manual order** 下，拖动某一行，或者在获得焦点的行上按 <kbd>Alt</kbd>+<kbd>Up</kbd> 或 <kbd>Alt</kbd>+<kbd>Down</kbd>。在触屏上，长按某一行即可把它拿起来。鼠标悬停在某一行上会出现 **Duplicate**(复制) 和 **Delete**(删除)。用户角色多到一页放不下时，会出现 **Load more**(加载更多) 按钮。一个用户角色都没有时，面板会显示 **No personas yet**。

## Persona Editor

Persona Editor 会在自己的标签页里打开为一个页面。顶部路径显示 **资料库 › 用户角色 ›** 和用户角色的名字；点击 **用户角色** 返回列表。页面顶部有：

- **保存**。没有内容需要保存时显示 **已保存**；做出改动后显示 **未保存的改动** 和 **保存** 按钮。<kbd>Ctrl</kbd>+<kbd>S</kbd>（Mac 上为 <kbd>Cmd</kbd>+<kbd>S</kbd>）也能保存。**保存**会保留用户角色的版本号。
- **保存版本**。点击**保存**旁的箭头，会出现**保存**和**保存版本**；后者会把版本号提高一级（1.0 → 1.1），和[角色编辑器](creating-and-editing-characters.md) 一样。<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>（Mac 上为 <kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd>）也能保存新版本。
- **⋯**（**更多操作**）菜单，里面有 **问问 Professor Mari**、**导出**、**移至角色**、**将人设添加为角色**、**创建副本** 和 **删除人设**。

左边是头像（**添加图片** 和 **上传**；如果已经配好图像生成用的连接，还会有一个魔杖按钮，也能生成头像）、用来写 `Modern AU version` 这类简短标签的标题或备注输入框、标签、**问问 Professor Mari** 和 **帮我填写这里**。

编辑器不会自动保存。带着未保存的改动离开时，Marinara 会先询问：**保存**、**不保存** 或 **继续编辑**。

**此用户角色上** 列出用户角色的各个部分：**卡片**（包含 **描述**）、**人设世界书** 和 **详情**。点击即可跳到对应部分。其他部分带有 **+**：**图片**、**颜色**、**对话资料**、**角色扮演属性** 和 **Game Mode**。点击就能把它加到页面上。

窗口很宽时，用户角色编辑器会像角色编辑器一样，在字段旁显示 **检查器**（见[超宽窗口中的检查器](creating-and-editing-characters.md#the-inspector-on-a-very-wide-window)）。其中的 **预览** 显示用户角色的 **描述**、**性格**、**外观** 和 **背景故事**，`{{user}}` 会替换成用户角色的名字，还会显示 **使用此人设的聊天**。

用户角色编辑器的用法和[角色编辑器](creating-and-editing-characters.md)一样。下面只说明不同之处。

| 部分 | 用户角色的特别说明 |
| --- | --- |
| **详情** | 身份信息和库信息，见表格下方的列表。 |
| **卡片** | 见下文的[卡片](#card)。 |
| **对话资料** | 只在 Conversation(对话模式) 下使用的字段，见 [Conversation Mode 个人资料](../conversation/profiles.md)。 |
| **Lorebook** | 挂上世界书条目，这个用户角色在聊天里时，这些条目就会触发。见[世界书总览](../lorebooks/overview.md)。 |
| **Images** | **Character Sheet**(角色设定图)、**Sprites**(立绘)（Game 和 Roleplay 中使用的立绘，包含 **Facial Expressions**(面部表情)、**Full-body**(全身)、**Clips**(片段) 和 **Upload folder**(上传文件夹)）以及 **Gallery**(图库)（参考图和视频，提供 **上传人设图像** 和 **上传人设视频**）。见[角色立绘](sprites.md)和[角色与用户角色图库](galleries.md)。 |
| **Colors** | 名字、对话和消息框的颜色。见[角色颜色与角色扮演属性](colors-and-stats.md)。 |
| **角色扮演属性** 和 **Game Mode** | 状态条、角色扮演属性和 Game Mode 区块。见下文的[角色扮演属性与 Game Mode](#roleplay-stats-and-game-mode)。 |

**详情** 显示：

- **Persona ID**，带 **Copy**(复制)。
- 头像裁剪。
- **Name** 和 **Creator**(作者)。
- **Other names**(其他名字)。用户角色还会用到的昵称、全名或头衔。在 Roleplay 聊天中，这些名字也可以显示为名字颜色。见[为消息中的用户角色名字着色](choosing-your-persona.md#color-your-name-in-messages)。
- **Phonetic name**(读音名)，只在语音合成朗读你的名字时使用。
- **Title / comment**(标题 / 备注)，一段简短的标签。
- **Version**(版本)，默认是 `1.0`，带一个 **版本历史** 开关。
- **Tags**。
- **Creator notes**(创建者注释)，永远不会发给 AI。

<a id="card"></a>

### 卡片

**卡片** 放的是向 AI 描述你的那些字段。**描述** 始终显示；其他字段最初以它下方的 **+** 按钮显示。每个字段都会显示估算的 Token 数。

| 字段 | 写什么 | 是否发给 AI |
| --- | --- | --- |
| **Summary**(摘要) | 用于用户角色库和预览的概述。 | 否 |
| **Description** | 你的总体身份和定位。 | 每一次提示词 |
| **Personality**(性格) | 性情、行为方式、说话习惯。 | 是 |
| **Backstory**(背景故事) | 经历、出身、人际关系。 | 是 |
| **Appearance**(外观) | 长相、穿着、视觉细节。 | 是 |
| **Scenario**(场景设定) | 你在角色扮演中的默认处境。 | 是 |
| **公开摘要** | 去掉私密内容的角色卡。 | 仅通过 `{{personaPublicFace}}`，或将智能体的 **人设** 来源设为 **公开简介** |
| **Example dialogue**(对话示例) | 示例对话。用 `<START>` 分隔各段，用 `{{user}}` 表示你的用户角色，用 `{{char}}` 表示对方角色。 | 是 |

**外观** 的 **图片标签** 标签页（包含 **负面标签**）和 **公开摘要** 都与角色上的用法一样，见[卡片](creating-and-editing-characters.md#card)。Roleplay 聊天也可以用 **公开摘要** 替代用户角色卡的其余内容。见[只发送公开摘要](choosing-your-persona.md#send-only-your-public-summary)。这些文本框支持宏。

下面这些功能和角色上的一样，只是对象换成了用户角色：

- 每个字段上方的魔杖按钮可以替你写这个字段，见[用魔杖生成角色卡字段](creating-and-editing-characters.md#write-a-card-field-with-the-wand)。
- **外观** 下的 **衣橱** 保存服装和变身形态，可以在聊天的 **聊天设置 → 衣橱** 里选择。见[用衣橱为角色换装](creating-and-editing-characters.md#dress-a-character-with-the-wardrobe)。
- 每个字段下方的 **Add alternate field**(添加替代字段) 可以让选定的聊天使用另一个版本。**Active in**(在……中启用) 列表只显示使用这个用户角色的聊天；聊天改选其他用户角色后，分配会暂停。每个替代版本都可以命名，也可以在 **Chat settings → Card field alternates**(聊天设置 → 卡片字段替代版本) 里切换。见[在选定聊天中使用替代字段](creating-and-editing-characters.md#use-an-alternate-field-in-selected-chats)。
- **Version history**(版本历史) 在 **详情** 下。第一次编辑之前，它显示的是 `Previous persona states will appear here after the next edit.`。**Reset**(重置) 会删除所有快照，并把版本设为 1.0。见[版本历史](creating-and-editing-characters.md#version-history)。

<a id="roleplay-stats-and-game-mode"></a>

### 角色扮演属性与 Game Mode

**角色扮演属性** 分成两个独立的区块。两者都会送到 HUD，也就是聊天时显示在屏幕上的属性面板。

- **Enable Persona stats**(启用人设状态) 会开启状态条，也就是饥饿、心情这类需求的量表。新开启时会有 Satiety、Energy、Hygiene 和 Mood 四条，数值都是 100，满值 100。**Persona Stats** 智能体会随着剧情推进调整它们。
- **Enable Roleplay stats**(启用角色扮演属性) 会开启 Pools(HP、MP 这类条) 和 Attributes(力量这类数值)。两者的说明见[角色颜色与角色扮演属性](colors-and-stats.md)。新开启时，HP 和 MP 都是 100，满值 100，STR、DEX、CON、INT、WIS 和 CHA 都是 10。这些数值会随用户角色一起发送，用于战斗和 Game Mode，以及可选的掷骰。智能体不会更新它们。

**追踪器自定义字段** 是由追踪器保持更新的文本字段，例如伤势。参见[追踪器自定义字段](colors-and-stats.md#tracker-custom-fields)。

在 **Game Mode** 下，**Game Mode icon**(游戏模式图标) 区块设置你在 Game Mode 战斗中的棋子图片，见 [Game Mode 图标](colors-and-stats.md#game-mode-icon)。安装了 Game Mode 规则集（桌游式玩法的一套规则）后，**Ruleset sheets**(规则集人物卡) 区块会保存你在该规则集下的初始配置，见[规则集人物卡](colors-and-stats.md#ruleset-sheets)。这里设置的数值是新聊天的起始默认值。

## 导入和导出用户角色

要导入，在 **用户角色** 页面里点击 **Import**。**Import persona** 窗口接受 `.marinara` 和 `.json` 文件，也可以一次导入多个。Marinara 文件会完整恢复细节、立绘和图库结构。其他工具导出的普通 JSON 文件会逐字段映射成一个新的用户角色，其中名称是必需的。每个文件都会显示成功或失败的标记。

要导出，在编辑器里点击 **⋯**，再点击 **Export Persona**，或者在选择模式下用 **Export**(导出)。**Export Persona**(导出用户角色) 窗口提供两种格式：

| 格式 | 得到的内容 |
| --- | --- |
| **Marinara Native** | 全部 Marinara 用户角色细节、立绘和挂载的世界书。在两个 Marinara 安装之间搬用户角色时用它。 |
| **Compatible JSON** | 只有普通的用户角色字段，给其他工具用。 |

批量导出会下载一个 zip 文件，每个用户角色各占一个文件。

## 复制或删除用户角色

要复制，点击某一行上的 **Duplicate**，或者编辑器 **⋯** 菜单里的 **Duplicate persona**。副本名为“{original name} (Copy)”，保留全部卡片字段、颜色、属性和 Convo 字段。任何聊天所用的用户角色都不会改变。

要删除，点击某一行上或编辑器 **⋯** 菜单里的 **删除**，然后确认。用户角色会移到 **Recently deleted**(最近删除)，确认提示中提供 **撤销**。可以在 30 天内从[最近删除](../chats/managing-chats.md#recently-deleted)恢复。要打开该页面，点击聊天列表顶部的 **Recently deleted**（带恢复箭头的垃圾桶图标），或进入 **设置 → 数据 → 最近删除**，再在 **显示** 菜单里选择 **用户角色**。要一次删除多个，点击 **Select**，勾选要删的用户角色，然后用选择栏里的 **Delete**。如果有删除失败的，这些用户角色会保持勾选，方便你重试。

<a id="move-a-card-between-characters-and-personas"></a>

## 在角色和用户角色库之间移动卡片

Persona Editor 的 **…** 菜单里的 **Move to Characters**，以及 Character Editor 的菜单里的 **Move to Personas**(移至人设)，会把同一张卡移到另一个库。不复制任何内容：卡片保留聊天、图库、版本、世界书和声音，编辑器也会继续开着这张卡。

- 会先保存未保存的改动。如果保存失败，卡片留在原处。
- 文件夹属于各自的库，所以卡片会离开原来的文件夹。
- 提示消息会提供 **Undo**(撤销)，持续几秒。它会把卡片移回去，放回原来的文件夹。
- Professor Mari 始终保留为角色。
- 如果在某个聊天里扮演这张卡，移动后仍会继续扮演它。它在该聊天里的世界书、服装和消息历史都仍然保留。
- 已有游戏在移动后保留原来的玩家。新游戏只能从用户角色库选择玩家。

如果想保留原卡片，并在另一个库里创建独立的副本，则使用 **将人设添加为角色** 或 **将角色导入为人设**。

## 把用户角色添加为角色

编辑器 **⋯** 菜单中的 **Add persona as character** 会在你的角色里新建一张角色卡。它会复制名称、描述、性格、场景设定、背景故事、外观、标签、作者、版本和头像。用户角色本身保持不变。要编辑新卡片，见[创建和编辑角色](creating-and-editing-characters.md)。

## 相关指南

- [在聊天里选择用户角色](choosing-your-persona.md)
- [角色颜色与角色扮演属性](colors-and-stats.md)
- [创建和编辑角色](creating-and-editing-characters.md)
- [Conversation Mode 个人资料](../conversation/profiles.md)
- [宏](../prompts/macros.md)
