# 把 Conversation 聊天连接到 Roleplay 或 Game

把一个 Conversation(对话模式) 聊天和一个 Roleplay(角色扮演) 或 Game(游戏模式) 聊天连起来，让两边共享上下文。一种常见玩法：在一个聊天里跑故事，同时在一个始终了解故事进展的 Conversation 里，以戏外（OOC）的身份聊这个故事。

**Chat settings**(聊天设置) 的 **关联聊天** 区域里有两个不同的功能。**关联聊天** 连接是一对一的，需要手动建立。**Cross-chat awareness**(跨聊天感知) 是一个开关，不用连接也会自行生效，能让角色记住自己所在的其他 Conversation 聊天。

## 连接的工作方式

一条连接把一个 Conversation 和一个 Roleplay 或 Game 聊天绑在一起。每个聊天同一时间只能有一条连接。

- Conversation 每一轮都会自动读取所连故事聊天的最近消息，以及 World State 追踪器中的当前场景（地点、时间、日期、天气）。
- 故事聊天不会反过来读取 Conversation。往反方向传信息，靠角色使用标签，具体见下文。

## 把 Conversation 连接到 Roleplay 或 Game 聊天

开始之前：先准备好这两个聊天。见[管理聊天列表](managing-chats.md)。

1. 打开 Conversation 聊天，再打开 **Chat settings**。见[聊天设置](chat-settings.md)。
2. 打开 **关联聊天** 区域。
3. 点击 **Link to Roleplay or Game**(关联到 Roleplay 或 Game)。
4. 在选择器里搜索这个聊天，然后点击它。

这时区域里会显示所连聊天的名称和模式，旁边有一个小的解除连接按钮。

如果没有成功：选择器里只会列出尚未连接的聊天。先解除另一个聊天的连接。

想从 Game 聊天发起，就打开它的 **聊天设置 → 关联聊天**，点击 **Link to Conversation**(关联到 Conversation)，再选择对应的 Conversation。Roleplay 聊天没有连接按钮。连接建立后它会显示出来，所以要从 Conversation 那边创建。

### 解除连接

打开 **聊天设置 → 关联聊天**，点击解除连接按钮（标签是 **Disconnect**）。这样还会清掉这条连接上待生效的影响和已保存的笔记。删除聊天同样会解除它的连接。

## 跟随角色扮演时间

**Follow roleplay time** 是已连接 Roleplay 或 Game 聊天的 Conversation 中 **关联聊天** 区域里的开关。由 Roleplay 角色通过私聊打开的 Conversation 也会显示它，并跟随该 Roleplay。默认关闭，因此用于戏外交流的连接仍照常工作。

开启后，在所连聊天中与角色相处的时间也算作在 Conversation 中与他们相处的时间：

- 在所连聊天中游玩时，自主消息会等待。那边的新一轮会像 Conversation 中的回复一样，结束正在进行的连续跟进消息。时间设置、冷却和每日上限不变。
- 自主消息不再告诉角色你一直没说话或离开了。
- 在线状态卡片上的 **Last contact** 会计入角色在所连聊天中的消息。
- 连接成为故事的一部分。见[连接何时属于故事](#when-the-link-is-part-of-the-story)。

## 连接何时属于故事

Conversation 开启 **Follow roleplay time**，或 Roleplay 开启 **Allow character DMs** 时，两者之间的连接就属于故事。此时 Conversation 是你与故事角色互发文字消息，而不是在戏外讨论故事：

- Roleplay 会把 Conversation 传来的内容视为角色知晓的文字消息，而不是戏外笔记。
- Roleplay 不再向角色提供 `<ooc>` 标签。
- Conversation 的角色用 `<influence>` 传递内容时，会被告知自己的文字消息属于故事。

## Cross-chat awareness

**Cross-chat awareness** 是 Conversation 聊天 **关联聊天** 区域里的一个开关，说明文字是“Characters know what happens in their other chats”。当一个角色出现在多个 Conversation 聊天里时，它能记住并提起其他聊天里发生过的事。Marinara 判断这些聊天的依据是共用角色，而不是共用用户。这个开关默认开启，不需要连接。

## 跨连接传递信息

这些标签由角色写在自己的消息里，你什么都不用做。两个聊天就是靠它们互相传话的。

| 标签 | 作用 |
| --- | --- |
| `<influence>` | 从 Conversation 送进所连故事聊天的一次性引导。故事的下一条回复会使用它。Roleplay 会把它保留在该回复的历史中，让后续回合仍然知晓；重新生成该回复时会再次使用，回复失败时则交给下一条回复。Game 只在下一条回复开始时使用一次。 |
| `<note>` | 把一条长期有效的事实从 Conversation 存进故事聊天。在你清除之前，它每一轮都留在故事聊天的提示词里。 |
| `<ooc>` | 让 Roleplay 角色跳出故事，回复所连的 Conversation。Marinara 会把这段文字发到那里。 |

### 查看跨连接传递的内容

卡片显示从一个聊天传到另一个聊天的内容。每张都有前往另一个聊天的 **Open chat** 按钮，长文本还有 **Show all**。另一个聊天被删除后，卡片仍作为记录保留，但不再有按钮。

- Roleplay 回复中的 **Text from Raven**：旁白发出的私聊，带 Raven 的图片，显示在故事中写下它的位置。
- Conversation 私聊上方的 **From** 加 Roleplay 名称：这条私聊回应的 Roleplay 消息。
- Conversation 回复下方的 **Passed to** 加 Roleplay 名称：该回复通过 `<influence>` 传递的内容。
- 发送消息的 Roleplay 中的 **You texted Raven**：通过 **Text a character** 或 `/dm` 从故事中发送的文字消息。私聊会标上 **privately**，否则会显示发送目标聊天的名称。
- Conversation 中该消息上方的 **Texted from** 加 Roleplay 名称：发送消息的位置，带有返回的 **Open chat** 按钮。
- Roleplay 中紧接旁白最新回复的 **From your texts with Raven**：Conversation 传来的内容，发送后立即出现。下一条 Roleplay 回复会使用它，也会看到引出它的最近几条文字消息；若是在回复 Raven 的私聊，会追溯到那条私聊。

### 从故事中给角色发消息

想不离开 Roleplay 就给角色发消息，打开消息框旁的加号菜单，选择 **Text a character**，或输入 `/dm`。选择接收者并写下文字。连接了 Conversation 时，列表开头还会有 **Everyone in the linked chat**：文字会像普通消息一样发送，群聊照常回答。所连聊天有多个角色而你只选择一个时，文字会以 `@Name` 开头，让该角色回答。连接了 Conversation 时，**Send to** 可选 **Linked chat** 或 **Private chat**；没有连接，或所选角色不在所连聊天中时，会发送到与该角色的私聊，Marinara 会在首次使用时创建它。

- 文字会作为你的消息出现在该聊天中，上方有 **From** 卡片，显示 Roleplay 名称和故事进展。
- 角色会立即回答，即使日程显示正忙。在 Conversation 群聊中，所选角色会回答：`@Name` 会引导群聊由该角色发言。发给 **Everyone in the linked chat** 的消息则由通常的发言者回答。
- Roleplay 不会回复，只显示 **You texted** 卡片，旁白会在下一轮读取这条文字消息。
- 私聊会像已连接的 Conversation 一样读取 Roleplay 的最近消息和场景，但其中的内容不会传回故事。
- 删除 **You texted** 卡片会删除聊天中的文字消息，删除文字消息也会删除卡片。角色的回复和 **From** 卡片会保留。

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

使用 `group` 时，文字会发给所连聊天中的所有人，不指定角色。

### 对话注释

保存下来的 `<note>` 事实会出现在故事聊天 **Chat settings** 里的 **对话注释** 区域。每条笔记都带一个删除按钮。**Clear all notes**(清除所有笔记) 会在你确认后删除全部笔记，而且无法撤销。没有笔记时，区域里会说明：用 `<note>` 标签包起来的笔记会出现在这里。

## 在已连接的聊天之间切换

建立连接后，两个聊天上都会出现一个 **Connected chat**(所连聊天)（双向箭头图标）按钮。在电脑上，它一开始在右上角，可以拖动。在手机的经典布局里，打开三点 **Chat tools**(聊天工具) 菜单，打开 **Connected chat**，再选择 **Switch to** 加另一个聊天的名称。

想把这个控件留在 Chat settings 里，就选择 **Put back in Chat settings**(放回聊天设置)。它会变成单独的 **Connected chat** 区域。用该区域的弹出按钮可以再把它变回独立窗口。

## 这个区域里的其他控件

- **Discord webhook URL**：一个没有标签的输入框，只有一段以 `https://discord.com/api/webhooks/` 开头的占位文字。粘贴 webhook URL，就能把这个聊天的消息镜像到 Discord 频道。它另有专门的指南。
- **Allow Noodle references**(允许引用 Noodle)：让 Noodle 时间线拉取这个聊天的最近消息。它默认关闭，只有安装了 Noodle 才会显示。
- **Allow character DMs**(允许角色发私聊)（Roleplay）：让 Roleplay 角色在故事里主动给你开一条新的 Conversation 私聊。它默认关闭，即使没有连接也能用。如果 Roleplay 连接了 Conversation，消息会发到那里。消息上方带 Roleplay 名称的 **From** 卡片显示它回应的 Roleplay 消息。角色会把该卡片作为故事上下文，而不是你在私聊中写的内容。Roleplay 回复会在发送私聊的位置显示 **Text from** 卡片，旁白在后续回合仍会记得。旁白也可以把私聊发到与该角色的私人聊天，而不是所连聊天。

回复角色的私聊时，Conversation 会被告知当前是在互发文字消息，与该角色当面见面则要回到 Roleplay 继续。启用 `<influence>` 标签时，它会通过这个标签传递此事，而不是用 `[scene]` 开始场景。与同一聊天中其他角色的计划仍然可以开始场景。
