# 功能开关

部分服务器行为是可选的。除了 **恢复已删除的聊天消息** 默认开启、让删除的消息可以通过 **撤销** 找回以外，所有开关初始都关闭。它们位于 **Settings**(设置) 的不同位置：

- **稳定的世界书抽选**、**世界书与工具统计** 和 **新世界书默认开启向量**(新世界书默认开启向量)：**设置 → 高级 → 世界书**。
- **重试失败的服务商调用** 和 **加权 Shuffle**：**设置 → 高级 → 超时与重试**。
- **Recover deleted chat messages**(恢复已删除的聊天消息)：**设置 → 数据 → 最近删除**。

也可以在设置里搜索开关名称：每个开关都有独立的搜索结果。

更改立即生效，无需重启服务器或刷新页面。

<a id="overview"></a>

<a id="switches-at-a-glance"></a>

## 开关一览

所有功能开关都列在这里，其他指南会链接到本节。

| 开关 | 默认值 | 设置中的位置 | 环境变量 | 是否需要重启 |
| --- | --- | --- | --- | --- |
| **Stable lorebook picks**(稳定的世界书抽选) | 关闭 | **设置 → 高级 → 世界书** | `LOREBOOK_STABLE_GROUP_WINNERS` | 否 |
| **Retry failed provider calls**(重试失败的服务商调用) | 关闭 | **设置 → 高级 → 超时与重试** | `PROVIDER_RETRY_TRANSIENT_ERRORS` | 否 |
| **世界书与工具统计** | 关闭 | **设置 → 高级 → 世界书** | 无 | 否 |
| **Recover deleted chat messages**(恢复已删除的聊天消息) | 开启 | **设置 → 数据 → 最近删除** | 无 | 否 |
| **Vectors on for new lorebooks** | 关闭 | **设置 → 高级 → 世界书** | `LOREBOOK_NEW_BOOK_VECTORS` | 否 |
| **加权 Shuffle** | 关闭 | **设置 → 高级 → 超时与重试** | 无 | 否 |

“是否需要重启”同时指开关和对应的环境变量：设置中的更改立即生效，`.env` 中变量的更改则在 Marinara 读取文件后生效（见[重启或热重载](../CONFIGURATION.md#restart-or-hot-reload)）。设置键列在[开关](#switches)一节。

<a id="server-switches-in-env"></a>

## .env 中的服务器开关

这些不是功能开关，但它们会启用其他人写的代码或服务器功能，因此经常与功能开关一起被问到。它们默认都关闭，只能在 `.env` 中设置。

| 变量 | 解锁的功能 | 是否需要重启 |
| --- | --- | --- |
| `CUSTOM_TOOL_SCRIPT_ENABLED` | 自定义工具编辑器中的 **Script**(脚本) 类型。见[自定义工具](../extending/custom-tools.md#script)。 | 否 |
| `ENABLE_EXTERNAL_EXTENSIONS` | **设置 → 高级 → 安全** 中的 **允许导入第三方扩展** 开关。见[个人扩展](../extending/personal-extensions.md#allow-third-party-imports)。 | 否 |
| `ENABLE_CUSTOM_AGENT_REPOS` | 开启 **允许导入自定义智能体** 后，**资料库 → 智能体 → 自定义来源** 下的 GitHub 智能体仓库。 | 否 |
| `MULTIPLAYER_ENABLED` | 多人房间。见[可选的多人功能](../CONFIGURATION.md#optional-multiplayer)。 | 是 |

“否”表示 Marinara 会自行读取 `.env` 的更改。之后刷新页面，让应用识别更改。如果关闭了 `.env` 监听（`MARINARA_ENV_WATCH=0`），则需要重启。

<a id="switches"></a>

## 开关

<a id="stable-lorebook-picks"></a>

### 复用世界书组的抽选结果

设置键：`stableLorebookGroupPicks`。环境变量：`LOREBOOK_STABLE_GROUP_WINNERS`。

开启：只要匹配候选不变，世界书包含组在该聊天中就保留同一个胜出条目。其他聊天和候选集合仍可选择不同条目。

关闭：每次生成都重新抽选胜出条目。

<a id="retry-failed-provider-calls"></a>

### 重试服务商连接错误

设置键：`providerRetry`。环境变量：`PROVIDER_RETRY_TRANSIENT_ERRORS`。

开启：连接被拒绝或不可达、网关 502/503 时，经过短暂的随机延迟后最多重试两次，且只在任何文本到达前进行。504 或已中断连接绝不重试。如果连接有 fallback，Marinara 就不会重试，而是立即使用 fallback。

关闭：只重试限流错误。

### 世界书与工具统计

设置键：`usageAndActivationStats`。没有环境变量。

开启：每条回复成功保存后，Marinara 会记录哪些世界书条目被激活了，这样你就能在世界书编辑器里按使用情况排序和筛选条目。通过 **Continue**(继续) 添加的文字不会增加激活记录。

Marinara 还会统计每个自定义工具被调用和调用失败的次数。工具编辑器会显示这些次数，以及最近五次错误。见[查看工具在聊天中的表现](../extending/custom-tools.md#see-how-a-tool-does-in-your-chats)。

关闭：不记录任何内容，世界书编辑器和工具编辑器都会隐藏统计。

<a id="keep-deleted-conversation-messages"></a>

### 恢复已删除的聊天消息

设置键：`messageTrash`。没有环境变量。

开启（默认）：删除的聊天消息会进入聊天搜索里的 **Trash**(回收站) 选项卡，**已移至回收站** 提示中会提供 **撤销**。30 天内可以在回收站选项卡里用 **Restore**(恢复) 找回；超过 30 天就会被永久删除。Game 消息和回滚造成的删除仍然是永久的。

关闭：删除的消息会立即移除。

### 新世界书默认开启向量

设置键：`newLorebookVectors`。环境变量：`LOREBOOK_NEW_BOOK_VECTORS`。

开启：新世界书默认开启 **Vectors**(向量)，让条目可以立即向量化并按含义查找。

关闭：新世界书默认关闭 **Vectors**。关键词仍然有效，以后也可以在世界书里开启 **Vectors**。

这个开关只决定创建时没有自带 **向量** 值的世界书的初始值：通过 **创建世界书** 创建的世界书（这里会显示开关，可以为这本书单独修改）、导入文件没有自带设置的世界书，以及 Game Mode 或 Lorebook Keeper 创建的世界书。已有世界书保留各自的设置。Professor Mari 创建的世界书本来就默认开启 **向量**。

### 加权 Shuffle

设置键：`weightedShuffle`。没有对应的环境变量。

开启：Shuffle 池中的每个模型都有权重，权重越高，被选中的频率就越高。权重输入框显示在聊天模型选择器的 Shuffle 列表中，位于各模型旁。见[让某些模型更常被选中](../connections/organizing-connections.md#pick-some-models-more-often)。

关闭：池里每个模型的机会都相同。已保存的权重会保留。

## 优先级

1. **环境变量。** 只要设置了开关对应变量，无论开启还是关闭都优先于已保存开关。Settings 显示锁定状态及变量名。空值视为未设置。
2. **已保存开关。** 设置中保存的值，具体位置见[概览](#overview)表。
3. **默认值。** 关闭，只有 **恢复已删除的聊天消息** 默认开启。

| 变量 | 控制项 | 值 |
| --- | --- | --- |
| `LOREBOOK_STABLE_GROUP_WINNERS` | 复用世界书组的抽选结果 | `true`、`1`、`yes` 或 `on` 开启，其他值关闭。 |
| `PROVIDER_RETRY_TRANSIENT_ERRORS` | 重试服务商连接错误 | `true`、`1`、`yes` 或 `on` 开启，其他值关闭。 |
| `LOREBOOK_NEW_BOOK_VECTORS` | 新世界书默认开启向量 | `true`、`1`、`yes` 或 `on` 开启，其他值关闭。 |

每次检查都会读取环境变量，因此 `.env` 更改无需重启即可生效。

## 开发者说明

<a id="where-the-settings-are-stored"></a>

所有开关一起保存在应用设置 `features` 中，内容是布尔值组成的 JSON 对象。只保存不同于默认值的项。缺失键、空对象或无法读取的值都表示默认状态：除了 **恢复已删除的聊天消息** 以外，全部关闭。服务器在内存中保留副本，任何写入 `features` 行的操作都会立即刷新副本。API 是 `GET` 和 `PUT /api/app-settings/features`。`PUT` 替换整个对象，拒绝未知键和非布尔值。

注册表是 `packages/shared/src/schemas/feature-settings.schema.ts`，包含开关名称及默认值。将新开关加入 `FEATURE_SWITCH_NAMES`、`FEATURE_SWITCH_DEFAULTS` 和 `featureSettingsSchema`，在英文语言目录的 `settings.features.<key>` 下提供标签和帮助文本（也可以使用 `FeatureSwitchesSettings.tsx` 中 `TEXT_KEYS` 列出的其他名称），并加入 `packages/client/src/components/panels/settings/FeatureSwitchesSettings.tsx` 的 `SERVER_SWITCHES`，使其显示在 Settings。服务器使用 `packages/server/src/services/features/feature-settings.ts` 中的 `isFeatureEnabled("<key>")` 检查；客户端使用 `packages/client/src/hooks/use-feature-settings.ts` 中的 `useFeatureEnabled("<key>")`。

## 相关指南

- [设置总览](settings-overview.md)
- [服务器配置参考](../CONFIGURATION.md#feature-switches)
- [消息操作](../chats/messages.md)
