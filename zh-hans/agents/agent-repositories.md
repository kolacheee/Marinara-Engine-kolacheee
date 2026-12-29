# 智能体仓库与外部扩展

Marinara 从受信任的目录安装官方智能体。本指南介绍其他来源：他人提供的智能体文件、存放智能体和 Game Mode(游戏模式) 规则集的 GitHub 仓库，以及第三方扩展。这些来源运行的提示词或代码未经检查，因此默认关闭，只有在你允许后才会开启。

<a id="how-installed-agent-packages-are-kept"></a>

## 已安装的智能体包如何保存

可选的官方智能体在应用里安装：**Library → Agents**(资料库 → 智能体)。Marinara 会挑选 [Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents) 中与其大版本对应的目录。

- **更新：** Marinara 下载已安装包的新版本之前会先询问。**Not now**(暂不更新) 会保留当前版本，Agents 页面上的 **Update**(更新) 也会一直留着。全新安装没有任何包。
- **包的位置：**`DATA_DIR/capability-packages`。Docker 卷、自定义数据文件夹、备份和正常升级都会保留这些包。桌面、Docker 和 Termux 都是如此。其他设备上的浏览器（例如 iPhone 上的 Safari）使用它所打开的 Marinara 的包。[iPhone 和 iPad 应用](../installation/iphone-app.md)自己运行 Marinara 时，只运行在该设备上从官方目录下载的包。
- **磁盘占用：** Marinara 为每个包保留当前版本和上一个版本，并删除更旧的版本以及 `DATA_DIR/capability-runtime-snapshots` 里的临时副本。包数据永远不会被删除。
- **离线：** 连不上 GitHub、拒绝了某次更新或校验失败时，已安装的包会继续以当前版本工作。

<a id="allow-custom-agent-imports"></a>

## 允许导入自定义智能体

外部智能体文件、文件夹和仓库是锁住的。要放开，在 **Settings → Advanced → Security**(设置 → 高级 → 安全) 里打开 **Allow custom Agent imports**(允许导入自定义智能体)。这不需要环境变量。打开之前，导入控件一直是灰的。

每次导入都会先显示智能体申请的能力，每项权限都需要你批准。关闭这个开关会停止导入的智能体。在 Marinara 中创建的智能体和官方包不受影响。导入步骤，以及 Marinara 会从导入智能体中移除哪些内容，见[导入和导出智能体](custom-agents.md#import-and-export-agents)。

<a id="add-a-custom-agent-repository"></a>

## 添加自定义智能体仓库

仓库默认关闭，因为其中的提示词和工具未经审核。

1. 在运行 Marinara 的电脑上，在 `.env` 中设置 `ENABLE_CUSTOM_AGENT_REPOS=true`。见[编辑 .env 文件](../CONFIGURATION.md#edit-the-env-file)。
2. 在 **设置 → 高级 → 安全** 里开启 **允许导入自定义智能体**。
3. 打开 **资料库 → 智能体**，在标题旁的 **⋯** 菜单里选择 **自定义来源**，然后输入一个公开 GitHub 仓库的地址。只接受 GitHub 仓库根地址。
4. 检查预览，确认添加来源。

同步需要手动执行。Marinara 绝不会在后台克隆或轮询仓库。之后应用来源中的改动也需要你确认。

### 仓库可以包含什么

仓库可以包含智能体、Game Mode 规则集，或同时包含两者。在根目录中：

- `agents.json` 是一个数组，格式与可下载智能体相同：

  ```json
  [
    {
      "id": "continuity-helper",
      "name": "Continuity Helper",
      "description": "Checks recent turns for contradictions.",
      "phase": "post_processing",
      "enabledByDefault": false,
      "category": "writer",
      "defaultPromptTemplate": "Check {{messages}} for continuity errors."
    }
  ]
  ```

- `rulesets` 文件夹里每个 `.json` 文件放一个规则集，最多 32 个文件，每个不超过 512 KB。只读取直接放在里面的文件。预览会列出每个规则集的名称、版本和覆盖范围。规则集的 Game Master 文本会在每个使用它的游戏中发送给模型，所以只安装你信任的人发布的规则集。

导入的规则集以仓库所有者命名，例如 `alice/my-5e`，因此不会占用官方名称。所有版本都会保留，游戏始终使用开始时的确切版本。如果相同版本号的内容变了，Marinara 会保留已安装的版本，并提示你让作者提高版本号。无法读取的文件会列出原因并跳过。

### 同步会改变什么

同步时，远程的提示词、设置和工具值会替换预览中由仓库管理的值。你的账号和配图选择保留在本地。智能体从仓库中移除后，本地副本会作为普通本地智能体保留，只移除与仓库的关联。移除来源时，它的智能体也按同样方式处理，规则集则保持安装。

## 让智能体读取自己的上一次输出

自定义智能体可以在 **Context Sources**(上下文来源) 下开启 **Previous output**(上一次输出)，读取自己上一次成功的输出，包括私有的 JSON 上下文字段。见[其他设置](custom-agents.md#other-settings)。

<a id="allow-external-extensions"></a>

## 允许外部扩展

导入第三方扩展需要两处许可：`.env` 里的 `ENABLE_EXTERNAL_EXTENSIONS=true`（主机运营者的许可），以及 **设置 → 高级 → 安全** 下的 **允许导入第三方扩展**（你的同意）。之后，**External Extensions**(外部扩展) 一节会出现在 **Library → Extensions**(资料库 → 扩展) 下。操作步骤、文件格式和 **Full page access**(整页访问) 的风险，见[允许第三方导入](../extending/personal-extensions.md#allow-third-party-imports)。

## 相关指南

- [智能体：聊天里的 AI 帮手](agents-overview.md)
- [创建自定义智能体](custom-agents.md)
- [个人扩展](../extending/personal-extensions.md)
- [服务器配置参考](../CONFIGURATION.md#privileged-apis-admin_secret)
