# 整理连接

本指南介绍如何在 **Connections**(连接) 页面（**Library → Connections**(资料库 → 连接)）里把账号和模型整理干净：加星标、排序、编辑、移除、Shuffle(随机轮换)、文件夹和导出。添加账号见[连接 AI 服务商](connecting-to-a-provider.md)。

## 账号列表

页面在 **Main model**(主模型) 下方为每个账号显示一张卡片。卡片列出加了星标的模型，底部有 **Browse all … models**(浏览全部 … 个模型) 和 **Key, address, balance ›**(密钥、地址、余额 ›)。**On this device**(本设备上) 下是内置模型 [Sidecar](local-model.md)，以及 Marinara 在本机运行的其他组件。模型行显示名称和徽章，比如它负责的工作（**Main**(主模型)、**Agents**(智能体)、**Images**(图片)）、有专属设置的模型会显示 **tuned**(已调校)、价格，或者订阅里包含的模型会显示 **Plan**(套餐)。本地或自托管账号还可能列出 **Default**(默认)，说明为“Whatever model the server has loaded”，且没有星标。见[使用服务器当前加载的模型](local-self-hosted.md#use-whatever-model-the-server-has-loaded)。

随着列表变长，卡片上方会出现更多工具：

- **Search accounts and models**(搜索账号和模型) 会随输入筛选列表。有大约八个模型或三个账号时就会显示。
- **All kinds**(所有类型) 可以将列表限定为 **Chat**(聊天)、**Images**、**Video**(视频) 或 **Voice**(语音) 账号。有不止一种类型时就会显示。
- 创建文件夹后，会显示 **By account**(按账号) / **By folder**(按文件夹)（见[文件夹](#folders)）。

有些账号能用到多家开发商的模型，比如 NanoGPT 或代理。它们的模型会分在 **via NanoGPT** 这样的标题下面。

### 账号操作

点击账号行上的 **⋯**：

| 操作 | 作用 |
| --- | --- |
| **Edit account**(编辑账号) | 打开它的设置：**Name**(名称)、**Address**(地址)、**API key**(API 密钥)、**Use this account**(使用此账号)（关闭后停用账号，但不删除）、**Test account**(测试账号)、**Usage and balance**(用量与余额)，以及含有 **Requests per minute**(每分钟请求数) 和 **Parallel requests**(并行请求数) 的 **More options**(更多选项)。**Delete**(删除) 也在这里。 |
| **Replace key**(更换密钥) | 粘贴新密钥。如果其他账号上也有旧密钥，Marinara 会问要不要一并更新。 |
| **Add model**(添加模型) | 打开这个账号的模型列表。服务也能生成图像时，还会显示 **Add image model**(添加图像模型)。 |

要删除账号，打开 **Edit account**，点击 **Delete**。Marinara 会请你确认，并在 **Used by**(使用者) 下面列出用到它的模型的东西：聊天、智能体、模型和工作。点击 **Delete with its N models**(连同它的 N 个模型一起删除)，就会删除这个账号和它的模型。之后那些聊天和工作需要另选模型。如果某个模型删不掉，编辑器会把它列在 **This account still has models. Remove these first:** 下面。逐个打开它们并移除。

### 服务商图标

每个账号显示它所属服务的图标。这些图标随 Marinara 一起提供，从不从网上加载。自定义地址如果在地址或名称里包含某个已知服务器或网关，比如 Ollama、LM Studio、KoboldCpp、Bifrost 或 LiteLLM，就显示它的图标；否则显示名称的首字母。在经典布局里可以自己选：点击账号的图片，然后选一个服务的标志、上传一张图片，或者用文字。

## 星标模型

星标用来标记想快速找到的模型。加了星标的模型会列在每个模型选择器靠上的 **Starred**(星标) 下：**Jobs**(任务) 页面的 **Model for**(用于……的模型) 窗口、**Model for this chat**(此聊天的模型)，以及 **Chat settings**(聊天设置) 和智能体编辑器里的模型字段。

要给模型加星标，点击模型行上的星标，或在账号的 **Add model** 列表里点它的星标。把某项工作交给模型，也会把它保存下来。

要取消星标，再点一次它的星标。Marinara 会移除这个模型，并显示 **Undo**(撤销)，持续几秒。如果有聊天在用这个模型、它在 **Jobs** 页面里承担工作、有自己的设置，或者是所属账号的最后一个模型，它会留下来，只是去掉星标。提示消息会说明原因。

## 编辑和移除模型

点击模型行可打开 **Edit model**(编辑模型)，里面有该模型的所有设置。**Export model**(导出模型) 会将它保存为文件（见[导出与导入](#export-and-import)）。要把某项工作交给模型，点击 **Jobs** 页面（**Main model** 下方的 **Jobs ›**(任务 ›)）里的那项工作，再在那里选择模型。

在电脑上，可以把模型行拖到某个聊天上，让这个聊天使用该模型。

### 模型操作

点击模型行末尾的 **⋯**，或右键点击该行：

| 操作 | 作用 |
| --- | --- |
| **Edit model** | 打开模型的设置。 |
| **Make default for…**(设为……的默认模型) | 把某项工作交给这个模型，效果和在 **Jobs** 页面里选它一样。勾号表示它已承担的工作。 |
| **Move to account…**(移到账号…) | 把模型移到另一个账号。之后它使用那个账号的密钥。它的名称、图片、工作和聊天都会跟着一起移过去，服务相关的选项会重置。 |
| **Move to folder**(移至文件夹) | 把模型放进文件夹（见[文件夹](#folders)）。 |
| **Duplicate**(复制) | 完整复制一份，设置相同，并打开副本。 |
| **Add to Shuffle**(加入随机轮换) / **Remove from Shuffle**(移出随机轮换) | 见 [Shuffle](#shuffle)。池子里的模型会在行上显示 **Shuffle** 标签。 |
| **Export**(导出) | 将模型保存为文件。 |
| **Remove**(移除) | 在你确认后删除这个模型。确认窗口会列出用到它的东西。 |

## 文件夹

文件夹用来给模型分组，比如 **RP** 和 **Work**。一个模型只放在一个文件夹里。

1. 点击模型上的 **⋯**，选择 **Move to folder**。
2. 选一个文件夹，或者点击 **New folder…**(新建文件夹…)，输入名称，再点击 **Create**(创建)。
3. 要查看文件夹，在排序菜单旁的菜单里把 **By account**(按账号) 改为 **By folder**(按文件夹)。

在 **By folder** 中，每个文件夹列出其中的模型及其账号名称，未放进文件夹的模型位于 **Not in a folder**(未放入文件夹) 下。点击文件夹上的 **⋯**，或右键点击文件夹，即可重命名或删除它。同一菜单里还有 **新建子文件夹** 和 **移动文件夹**：文件夹内可以包含文件夹，见[文件夹内的文件夹](../characters/library-organization.md#folders-inside-folders)。嵌套的文件夹会显示在其上级文件夹内。删除文件夹会保留其中的模型：模型和子文件夹会移到上一级文件夹，或归到 **Not in a folder** 下面。经典面板显示相同的文件夹，还可以给文件夹设置图标和颜色。

## Shuffle

Shuffle 让聊天每写一条回复就换一个模型。用它可以把请求分摊到多个服务或多个模型上。

1. 点击每个想放进池子的模型上的 **⋯**，选择 **Add to Shuffle**。
2. 在聊天里，从聊天输入框打开 **Model for this chat**，或者打开 **Chat settings → Connection → Model**(聊天设置 → 连接 → 模型)，然后选 **Shuffle**。

之后每条回复都会从你的 Shuffle 池里随机挑一个模型。

### 让某些模型更常被选中

池中的每个模型默认都有相同的选中概率，也可以为模型设置权重。想让一个模型负责大多数回复，其他模型偶尔换换口味时，就可以使用权重。

1. 打开 **Settings → Advanced → Features**(设置 → 高级 → 功能)，开启 **Weighted Shuffle**(加权 Shuffle)。
2. 在聊天里打开 **Model for this chat**，选择 **Shuffle**。
3. 在池中每个模型旁的输入框里填写权重，然后按 <kbd>Enter</kbd> 或点击输入框外部。

模型被选中的概率等于它的权重除以所有权重之和。权重为 1、4 和 2 时，三个模型平均每 7 条回复分别负责 1、4 和 2 条。输入框旁的百分比显示这一比例。模型正在等待审核，或其账号已关闭或需要密钥时，会显示 **Skipped**(已跳过)，而不是百分比，因为 Shuffle 不会选中它。把鼠标指向 **Skipped** 就能查看原因。

新加入的模型权重为 1。权重可以是 0.001 到 1000 之间的任意数字。超出范围的值会变成最接近的有效值，例如 0 会变成 0.001。低于 0.1% 的比例显示为 `<0.1%`。要从池中移除模型，取消勾选即可。关闭 **Weighted Shuffle** 后，权重会保留，但不再使用，每个模型又会有相同的选中概率。

如果某条回复挑中的模型失败了，而 **Main** 设置了 **If it fails**(失败时) 模型，就会改由那个模型写这条回复。一条通知会说明失败的是哪个模型以及简短原因，例如“key rejected”、“rate limited”或“not found”；如果服务返回了错误码，也会一并显示。这条回复会保留一个小小的 **Fallback**(后备) 标签。点按它或把鼠标指向它，就能再次看到同一行说明。

在 **Model for this chat** 里选的模型只改变这个聊天。要更改新聊天用的模型，点击 Connections 页面顶部的 **Main model**。

## 经典布局

经典的 Connections 面板还有一些工具。在 **Settings → Appearance → Theme**(设置 → 外观 → 主题) 里通过 **New layout**(新布局) 切换到经典布局，也用同样的方式切回来。两种布局使用相同的账号。

- 模型上的 **⋯** 还有 **Change picture**(更换图片)。
- 账号上的 **⋯** 还有 **Test**(测试)、**Select models**(选择模型)（一次移动或删除多个）、**Duplicate** 和 **Turn off**(关闭) / **Turn on**(开启)。
- 面板顶部的 **More actions**(更多操作，三个点) 里有 **Fold all accounts**(折叠全部账号)、**Open all accounts**(展开全部账号)、**Show only Off or Needs key**(只显示 Off 或 Needs key 的账号) 和 **Show cost badges**(显示费用徽章)。

## 导出与导入

账号可以导出成文件，用来备份，或者搬到另一个安装环境，之后再导入回来。

> **警告：** 导出文件里绝不包含 API 密钥。导入之后，要逐个打开账号，重新填写密钥。永远不要把密钥分享给任何人。

- **导出单个模型：** 用 **Edit model** 打开它，点击 **Export model**(导出模型)。
- **导出全部：** 点击 Connections 页面顶部的 **Export all accounts**(导出全部账号)（**Import**(导入) 旁边的上传图标）。Marinara 会提醒你文件里不含密钥。点击 **Export**。
- **导入：** 点击 Connections 页面顶部的 **Import**。把一个或多个文件（`.json`、`.jsonl` 或 `.zip`）拖进窗口，或者点击窗口浏览选择。你导出的 `marinara-connections.zip` 也可以导入。每个导入的账号在你补上密钥之前，密钥都是空的。

单个模型下载下来是一个 `.connection.json` 文件。多个则一起打包成 `marinara-connections.zip`。星标会一并导出。服务的模型目录不会，所以第一次打开该账号的模型时会重新加载。

## 相关指南

- [连接 AI 服务商](connecting-to-a-provider.md)
- [聊天设置总览](../chats/chat-settings.md)
