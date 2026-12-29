# 多人模式

与朋友共享一个新的 Conversation、Roleplay 或 Game Mode 会话。每个人都运行自己的 Marinara。只有房主需要用于回复的 AI 连接。可以沿用现有聊天的设置，但其中的消息、备注和记忆会保持私密。

> **警告：** 只和信任的人一起玩。房主能看到你的网络地址、保留共享内容，并将其发送给自己的 AI 服务。绝不要分享登录信息、API 密钥或个人信息，也不要安装房主提供的文件、扩展或客户端。

## 开启多人模式

1. 设置 `MULTIPLAYER_ENABLED=true`，写入每位玩家的 Marinara `.env` 文件。只有精确写为 `true` 才有效。查找文件的方法见[编辑 .env 文件](../CONFIGURATION.md#edit-the-env-file)。
2. 重启每个 Marinara。
3. 打开 **Settings → Advanced → Multiplayer**(设置 → 高级 → 多人模式)。阅读警告并选择 **Enable multiplayer**(启用多人模式)。

多人模式默认关闭。这些步骤会让控件可用。在主持或加入之前，不会连接任何人。

<a id="prepare-the-hosts-https-address"></a>

## 准备主持人的 HTTPS 地址

选择访客的 Engine 能访问的名称，以及独立的房间端口，例如 `7861`。在防火墙中允许玩家访问该端口。普通 Marinara 端口应保持私密。Marinara 不会替你转发端口。

主持人需要该主机名的证书，签发机构必须受访客的 Engine 信任。如果现有的 `SSL_CERT` 和 `SSL_KEY` 已满足这两项要求，且 `MULTIPLAYER_SSL_CERT` 和 `MULTIPLAYER_SSL_KEY` 为空，可跳到[主持房间](#host-a-room)。

例如，使用 Tailscale 时，将所有运行 Marinara 的电脑连接到同一个私有 Tailscale 网络。在 [Tailscale 的 DNS 设置](https://tailscale.com/docs/how-to/set-up-https-certificates)中启用 MagicDNS 和 HTTPS。签发证书会将房主的完整设备名称写入公开日志。

1. 在房主电脑的私有文件夹中打开终端。将 `host.example.ts.net` 替换为房主的完整 Tailscale 名称，然后运行[证书命令](https://tailscale.com/docs/reference/tailscale-cli#cert)。

   ```bash
   tailscale cert --cert-file=room.crt --key-file=room.key host.example.ts.net
   ```

2. 在房主的 `.env` 文件中设置两个路径。将示例替换为文件的完整路径。私钥应留在房主电脑上。

   ```text
   MULTIPLAYER_SSL_CERT=/path/to/room.crt
   MULTIPLAYER_SSL_KEY=/path/to/room.key
   ```

3. 重启房主的 Marinara。房间地址使用同一个完整名称，例如 `https://host.example.ts.net:7861`。

这两项设置只用于房间。两项都为空时，房间会使用 `SSL_CERT` 和 `SSL_KEY`。只设置其中一项会阻止主持房间。证书到期前要续期。证书变更后，重启 Marinara 并发送新邀请。

<a id="host-a-room"></a>

## 主持房间

1. 选择 **Create shared session**(创建共享会话) 或 **Play together**(一起玩)。检查设置、显示名称和要分享的用户角色文本。
2. 输入 **Your multiplayer HTTPS address**(你的多人模式 HTTPS 地址) 和单独的房间密码。至少使用 12 个字符。开头和结尾的空格不计入。
3. 选择 **Start hosting**(开始主持)。这会打开房间端口。
4. 打开 **Players**(玩家)，选择 **Copy invite code**(复制邀请码)。将邀请码发给访客，密码另行发送。
5. 在 **Players** 中检查每个申请。检查玩家角色，选择 **Approve**(批准) 后才会共享房间历史。

邀请在 30 分钟后过期。**Replace invitation**(替换邀请) 和 **Revoke invitation**(撤销邀请) 会阻止新访客使用旧码。要断开已获准访客的连接，选择 **Remove player**(移除玩家)。访客会话最多持续 12 小时。

## 加入房间

1. 在自己的 Marinara 中打开 **Join session**(加入会话)。将邀请码粘贴到 **Invite code**(邀请码)，然后选择 **Review invitation**(查看邀请)。
2. 检查房间名称。通过可信渠道与房主核对 **Host fingerprint**(主持人指纹)。Marinara 会在发送密码前检查证书链、主机名和指纹。
3. 输入房间密码，检查要分享的显示名称和用户角色文本。
4. 选择 **Request to join**(请求加入)。房主批准后，房间就会打开。

如果邀请失败，检查[房间地址和证书](../TROUBLESHOOTING.md#multiplayer-connection-or-turn-problems)。原生 Android 应用不能作为访客加入。

<a id="play-game-mode-as-a-party"></a>

## 组队玩 Game Mode

1. 房主在 **Players** 中检查队伍，然后选择 **Start game**(开始游戏)。AI 同伴是可选的。
2. 访客可以打开 **Game status**(游戏状态)，查看自己的角色、背包、队伍任务和已发现的地点。选择物品、能力、目的地或建议行动，将其加入草稿。**Roll dice**(掷骰) 会在空草稿中开始一次可编辑的掷骰。
3. 提交前，打开 **Character**(角色)，编辑 **Character sheet**(人物卡) 或管理 **Your bag**(你的背包)。见[管理角色](#manage-your-character)。
4. 选择 **Submit action**(提交行动) 或 **Pass**(跳过)。房主也能从 **Game screen**(游戏界面) 游玩。队伍仍在决定行动时，可以用 **Edit action**(编辑行动) 修改行动。

所有人就绪后，游戏主持人会结算本轮。新玩家和用户角色变更从下一轮生效。有人断线时，房主可以等待、为该玩家选择 **Record pass**(记录跳过)，或选择 **Remove player**。

房主控制自动回复、**Pause session**(暂停会话) 和 **Resume session**(恢复会话)。默认每次主持会话限制为 100 个生成回合。一个群组回合或游戏设置可能多次调用模型。

回合中途停止时，游戏会等待主持人处理。如果 GM 还没有回复，**Try the round again**(重试此回合) 会复用已提交的行动。否则，**Resume session** 会开始下一回合。

访客选择 **Leave**(离开) 可断开连接，房主选择 **Stop hosting**(停止主持) 则会为所有人关闭房间。关闭多人模式或重启 Engine 会结束其当前连接。Marinara 绝不会在重启后自动重新连接。

<a id="manage-your-character"></a>

### 管理角色

访客可以在回合之间、队伍决定行动时修改角色。提交或跳过后，需要等到下一轮。战斗期间使用战斗控件。

- 在 **Character sheet** 中修改描述、职业、能力、优势或弱点。选择 **Save sheet**(保存人物卡)。这会修改本局游戏中的角色。
- 在 **Character progression**(角色成长) 中选择字段和值，再选择 **Apply change**(应用更改)。可用选项取决于规则集和角色等级。
- 在 **Your bag** 中选择物品。可以重命名或拆分堆叠。要分享普通物品，设置 **Quantity**(数量)，选择玩家，再选择 **Give**(给予)。赠送装备前，先卸下并解绑。选择玩家，再选择 **Offer**(赠送)。
- 有人向你赠送装备时，选择 **Accept gear**(接受装备) 或 **Decline**(拒绝)。物品看起来无害，接收时也可能造成伤害。双方任意一人提交行动或跳过后，赠送就会过期。
- 游戏规则决定哪些物品可以装备、绑定或启用。这些更改不会结束你的回合。
- **Use and submit turn**(使用并提交回合) 会立即消耗物品或一次充能，并告诉游戏主持人发生了什么。之后无法编辑这次行动。要先描述行动，改为在 **Game status** 中选择物品。

### 一起移动和战斗

- 在 **Game status** 中打开 **Party map**(队伍地图)，选择已发现的地点。这会在草稿中加入旅行提议。回合结束时，由游戏主持人决定队伍前往何处。
- 战斗中，等待轮到你的角色。选择行动，按提示选择目标或格子。如果断线，房主可以接管。重新加入后，先检查轮到谁，再行动。
- 打开 **Party minigames**(队伍小游戏)，游玩 **Match the runes**(匹配符文) 或 **Pick the lock**(开锁)。所有人本轮都会获得相同挑战。对于 **Quick-time event**(快速反应事件)，准备好后再启动计时器。选择 **Submit result as my action**(将结果作为我的行动提交)，把结果发送给游戏主持人。这会消耗你的回合。

<a id="share-a-scene"></a>

## 分享场景

1. 在房间中打开 **Shared scene**(共享场景)。要允许玩家分享预览，房主需选择 **Allow guests to replace the shared scene**(允许访客替换共享场景)。
2. 选择不超过 24 MB 的图像或音频文件。房主也可以选择视频。分享前先检查预览。音频最长 5 秒，无声视频循环播放前 3 秒。
3. 选择 **Share with everyone**(与所有人分享)。房间内任何人，包括后来加入的玩家，都能打开预览。选择 **Play**(播放) 可以播放音频或开始循环。
4. 要移除预览，发送者或房主选择 **Clear for everyone**(为所有人清除)。

原文件留在你的设备上。房主的 Engine 会保留一份预览，直到有人替换、清除或停止主持。Marinara 不会把预览放入聊天历史或 AI 请求。

<a id="what-works-in-a-shared-room"></a>

## 共享房间中可以使用什么

所有内容都在主持人的 Engine 上运行。访客不会为房间在自己的 Engine 上运行命令或代码。如果房间不允许某条命令，就不会执行该命令，消息框里会说明原因。

| 功能 | 在共享房间中 |
| --- | --- |
| 消息和 `/send` | 每位玩家都可以发消息。`/send` 发送消息但不自动回复。在 Game Mode 中，消息会纳入当前回合。 |
| `/roll`、`/r`、`/dice` | 每位玩家都可以掷骰，结果会显示在玩家名字旁。在 Game Mode 中，掷骰算作该玩家本回合的行动。 |
| 生成和 `/trigger` | 在 Conversation 和 Roleplay 中，每位玩家都可以请求回复。Game Mode 没有单独的触发操作：所有人准备好后结算回合。 |
| 其他斜杠命令 | 不可用。 |
| 群聊 | 主持人选择 AI 角色。`{{user}}` 指主持人的用户角色，不是最后发言的访客。 |
| Conversation 定时任务 | 只有主持人运行。45 秒内未检测到任何玩家时会暂停，Game Mode 中从不运行。 |
| 记忆、定时任务更改、表情回应 | 留在该房间的聊天里，不会改变角色在其他聊天里的记忆。 |
| Roleplay 备注、悄悄话和面具 | 私人备注保持私密。悄悄话只显示给接收它的玩家，但主持人仍会保存悄悄话。访客只能看到面具的说法，看不到真相。智能体从不读取悄悄话，也不读取面具背后的真相。 |
| 跨聊天场景和浏览器提醒 | 不可用。改为在聊天里描述场景，或使用 Conversation 定时任务。 |
| 世界书 | 只使用主持人附加到房间的世界书，不包含全局世界书和其他聊天的记忆。 |
| 追踪器、摘要和游戏状态 | 玩家只能看到公开部分。隐藏的推理、调试提示词和 GM 私人备注都留在主持人这边。 |
| 游戏行动、人物卡和背包 | 每位访客可以看到自己的属性和背包，以及公开任务和已发现的地点。见[组队玩 Game Mode](#play-game-mode-as-a-party)。 |
| 战斗 | 主持人运行战斗。每位访客指挥自己的角色，只能在自己的回合行动。 |
| 建议回复和骰子 | 选择建议回复（Conversation 和 Roleplay）或使用骰子选择器（所有模式），会填入草稿，供你在发送前检查。 |
| 自定义工具、扩展和设备 | 访客不能运行另一位玩家的代码、使用触觉反馈等设备功能，也不能通过邀请安装包。 |

每条文本消息最多 8,000 个字符。参与的人数和 AI 角色数量没有固定上限，但大型房间取决于主持人的电脑、网络和模型的上下文窗口。

## 相关指南

- [设置总览](settings-overview.md#the-advanced-tab)
- [服务器配置参考](../CONFIGURATION.md#optional-multiplayer)
- [通过 HTTPS 提供服务](../REMOTE_ACCESS.md#serving-over-https)
- [故障排查：多人模式的连接或回合问题](../TROUBLESHOOTING.md#multiplayer-connection-or-turn-problems)
