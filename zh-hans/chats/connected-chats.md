# 把 Conversation 聊天连接到 Roleplay 或 Game

把一个 Conversation(对话模式) 聊天和一个 Roleplay(角色扮演) 或 Game(游戏模式) 聊天连起来，让两边共享上下文。连接 Roleplay 时，可以选择 Conversation 的用途：在戏外（OOC）讨论故事，或在故事里与角色互发文字消息。

**Chat settings**(聊天设置) 的 **关联聊天** 区域里有两个不同的功能。**关联聊天** 连接是一对一的，需要手动建立。**Cross-chat awareness**(跨聊天感知) 是一个开关，不用连接也会自行生效，能让角色记住自己所在的其他 Conversation 聊天。

## 连接的工作方式

一条连接把一个 Conversation 和一个 Roleplay 或 Game 聊天绑在一起。每个聊天同一时间只能有一条连接。

- Conversation 每一轮都会自动读取所连故事聊天的最近消息，以及 World State 追踪器中的当前场景（地点、时间、日期、天气）。连接 Roleplay 时，[故事详情](#story-details) 还会加入角色信息，也可以把两者都关闭。
- 角色通过命令向另一边传递信息，具体见下文。当连接属于 Roleplay 的故事时，新文字消息也会加入故事；否则故事聊天不会反过来读取 Conversation。

## 把 Conversation 连接到 Roleplay 或 Game 聊天

开始之前：先准备好这两个聊天。见[管理聊天列表](managing-chats.md)。

1. 打开 Conversation 聊天，再打开 **Chat settings**。见[聊天设置](chat-settings.md)。
2. 打开 **关联聊天** 区域。
3. 点击 **Link to Roleplay or Game**(关联到 Roleplay 或 Game)。
4. 在选择器里搜索这个聊天，然后点击它。

这时区域里会显示所连聊天的名称和模式，旁边有一个小的解除连接按钮。点击名称可打开该聊天。连接 Roleplay 时，还会询问 [Conversation 的用途](#out-of-character-or-part-of-the-story)。

如果没有成功：选择器里只会列出尚未连接的聊天。先解除另一个聊天的连接。

想从 Roleplay 或 Game 聊天发起，就打开它的 **聊天设置 → 关联聊天**，点击 **Link to Conversation**(关联到 Conversation)，再选择对应的 Conversation。

### 解除连接

打开 **聊天设置 → 关联聊天**，点击解除连接按钮（标签是 **Disconnect**）。这样还会清掉这条连接上待生效的影响和已保存的笔记。删除聊天同样会解除它的连接。

## 戏外交流还是故事的一部分

在所连聊天下方，**关联聊天** 会询问 **The Conversation is**(此对话是)。两边聊天设置中的选项相同，可以从任意一边修改：

- **Out of character**(戏外交流)：在故事之外讨论角色扮演。故事与 Conversation 相互独立：在那里写的内容不属于故事，与角色互发的文字消息会进入私聊。新连接默认使用此选项。
- **Part of the story**(故事的一部分)：在角色扮演中，通过 Conversation 与角色互发文字消息。见[连接何时属于故事](#when-the-link-is-part-of-the-story)。

可以随时切换。Conversation 处于戏外交流时说过的话，切换后仍不会加入故事。

有些连接的初始状态不同，或没有此选项：

- 把私聊连接到创建它的 Roleplay 时，它会继续属于故事，因为它原本就是故事的一部分。
- 此选项出现前的连接保持原有行为：曾开启 **Follow roleplay time** 或 **Allow character DMs** 时属于故事，否则属于戏外交流。如果这样的连接现在属于戏外交流，故事中的文字消息就不再发到这里。
- 连接 Game 时没有此选项，正在进行的场景也没有。

## 相处时间

**Time together**(相处时间) 是已连接 Roleplay 或 Game 的 Conversation 中 **关联聊天** 区域里的开关。Roleplay 创建的私聊也会显示它，并计入该 Roleplay 中的时间。默认关闭，旧名称是 **Follow roleplay time**。

开启后，在所连聊天中与角色相处的时间也算作在 Conversation 中与他们相处的时间：

- 在所连聊天中游玩时，自主消息会等待。那边的新一轮会像 Conversation 中的回复一样，结束正在进行的连续跟进消息。时间设置、冷却和每日上限不变。
- 自主消息不再告诉角色你一直没说话或离开了。
- 在线状态卡片上的 **Last contact** 会计入角色在所连聊天中的消息。

无论 Conversation 是戏外交流还是故事的一部分，这个功能的行为都一样。

## 连接何时属于故事

此时 Conversation 是你与故事角色互发文字消息，而不是在戏外讨论故事：

- Roleplay 会把 Conversation 传来的内容视为角色知晓的文字消息，而不是戏外笔记。
- Roleplay 不再向角色提供 `<ooc>` 标签。
- 来自 Roleplay 的私信，无论由旁白发送还是通过你自己的 `/dm` 发送，都会暂时把两个聊天连在一起。最多持续 8 轮，一轮指你的一条消息及对它的回复。聊天通过 `[influence]` 传递内容，或你再次在 Roleplay 中发言后，再过 2 轮就会结束。之后每次 `[influence]` 都重新给出 2 轮，但总计不会超过 8 轮。下一条私信会重新开始计数。
- 这段时间里，Conversation 中的角色按故事时间行动：使用 Roleplay 的 World State 追踪器上的日期和时间，或最近消息中体现的时间。提示词不包含现实时间和角色今天的日程。即使日程显示忙碌或离线，角色也会立即回复。你手动设置的状态仍然有效。结束后恢复现实时间和日程。聊天中的消息时间、在线状态和自主消息始终使用现实时间。
- Conversation 顶部角色名字旁的时钟表示下一条消息将使用故事时间。选择名字可查看故事中的时间，以及还剩多少轮。
- 这段时间互发的文字消息会在你下一次进入 Roleplay 回合时，以 **Texts with**(与其互发的消息) 卡片加入历史。之后的聊天内容留在 Conversation。见[文字消息加入故事](#texts-join-the-story)。
- Conversation 中的角色会被告知这些文字消息属于故事，并被鼓励用 `[influence]` 传递对故事有影响的内容。

Roleplay 创建的私聊（见[从故事中给角色发消息](#text-a-character-from-the-story)）始终属于故事。

## 另一个聊天知道什么

已连接的 Conversation 或从 Roleplay 打开的私聊，会在每次回复前读取 Roleplay 最近 20 条消息。它把这些内容当作事件来读：旁白文字及其中嵌入的文字消息，以及卡片对应的“Ylli 私下给 Raven 发了消息”等文字。故事叙述会传到每个这样的聊天。文字消息、回复或传递的内容，只会到达包含发送者或接收者的聊天，因此给 Raven 的私信不会出现在没有 Raven 的群聊中。**Peek Prompt**(查看提示词) 显示的文字与回复实际收到的一样。

### 故事详情

**Story details**(故事详情) 是两边所连聊天以及 Roleplay 创建的私聊中 **关联聊天** 区域里的开关。默认开启。开启时，Conversation 始终知道：

- **场景**：Roleplay 的 World State 追踪器中的地点、时间、日期和天气。
- **角色**：Roleplay 的[角色追踪器](../agents/built-in-agents.md#character-tracker) 最近保存的心情、服装、当前是否在场，以及所在场景的位置。不在场时，会说明故事最后一次呈现该角色的地点和时间。
- **想法和目标。** 单角色聊天以及每个角色单独回复的群聊（**Individual**(独立)）中，角色只获得自己的信息。**Merged**(合并) 群聊由一条回复为所有人发言，因此会获得所有人的信息，并标明名字。重新生成自己的消息时，提示词不包含任何人的想法和目标。

在戏外交流的 Conversation 中，这些内容都会标为故事内的信息：角色知道自己扮演的人在故事中穿什么、感觉如何、想些什么。

关闭后，Conversation 不再获得这些信息，之后连接到另一个 Roleplay 也一样。Roleplay 中发生的事件仍会传过来，回复私信时也仍会获得故事时间。

目标来自角色追踪器卡片上名为 **Goal** 或 **Goals** 的自定义字段。地点和时间需要 World State 追踪器。

Conversation 中不会运行追踪器，也不会增加请求。在追踪器卡片上隐藏的字段，或在 Character Tracker 设置中关闭的字段，都不会传入。如果 Roleplay 关闭了 Character Tracker，Conversation 就只会获得场景。连接 Game 时没有这个开关。

## Cross-chat awareness

**Cross-chat awareness** 是 Conversation 聊天 **关联聊天** 区域里的一个开关，说明文字是“Characters know what happens in their other chats”。当一个角色出现在多个 Conversation 聊天里时，它能记住并提起其他聊天里发生过的事。Marinara 判断这些聊天的依据是共用角色，而不是共用用户。这个开关默认开启，不需要连接。

每行都会标明发言者。Merged 群聊的回复会按角色拆成多行；来自 Roleplay 的 **From** 卡片会读作故事叙述；回复通过 `[influence]` 传递的内容会标为传来的信息。对某个角色隐藏的消息，在该角色的其他聊天中也保持隐藏。

## 跨连接传递信息

这些命令由角色写在自己的消息里，Marinara 会把它们从显示给你的文字中移除。你什么都不用做。两个聊天就是靠它们互相传话的。旧的 `<influence>` 和 `<note>` 标签仍然有效。

| 命令 | 作用 |
| --- | --- |
| `[influence]` | 从 Conversation 送进所连故事聊天，或从私聊送进创建它的 Roleplay 的一次性引导。故事的下一条回复会使用它。Roleplay 会把它保留在该回复的历史中，让后续回合仍然知晓；连接属于故事时，也会记住它来自私聊还是群聊；重新生成该回复时会再次使用，回复失败时则交给下一条回复。Game 只在下一条回复开始时使用一次。 |
| `[note]` | 把一条长期有效的事实从 Conversation 或私聊存进故事聊天。在你清除之前，它每一轮都留在故事聊天的提示词里。 |
| `<ooc>` | 让 Roleplay 角色跳出故事，回复所连的 Conversation。Marinara 会把这段文字发到那里。 |

### 文字消息加入故事

连接属于故事时，以及在所有由 Roleplay 创建的私聊中，私信之后互发的文字消息都发生在故事里，持续到[两个聊天不再暂时相连](#when-the-link-is-part-of-the-story) 为止。Roleplay 的下一轮会先把新消息加入历史：

- 每个聊天对应一张卡片，位于你的消息上方：**Texts with Raven**(与 Raven 互发的消息)，私聊显示 **Private texts with Raven**(与 Raven 私下互发的消息)，群聊则显示 **Texts in**(聊天中的消息) 加聊天名称。多个聊天中等待加入的消息会一起到达。旁白会逐字读取，摘要和记忆也会像处理故事其他部分一样包含这些消息。不需要额外模型请求。
- 卡片保留上一轮以来最新的 20 条消息，并说明省略了多少条更早的消息。长消息会缩短。
- 其他交谈留在原聊天中。角色用 `[influence]` 从中传递内容时，只会带上你的消息及对它的回复，不带其他内容。即使在你的消息和该回复之间进行过一个 Roleplay 回合，也同样有效。
- 第一次只加入比 Roleplay 最新回复更新的消息，避免旧聊天填满故事。
- 故事中已经显示的消息不会重复加入：旁白发送的私信、通过 `/dm` 发送的文字消息，以及它的 **Text from** 回复。对 AI 或任何一个 Roleplay 角色隐藏的消息都不会加入。
- 卡片保留消息当时的样子。之后在聊天中编辑或删除消息，不会改变卡片。可以删除卡片，其中的消息不会再次加入。
- 重新生成或续写回复不会加入消息；新消息会等到下一轮。场景和托管房间不会获得卡片。

戏外交流的连接不会向故事加入文字消息。

### 查看跨连接传递的内容

卡片显示从一个聊天传到另一个聊天的内容。每张都有前往另一个聊天的 **Open chat** 按钮，长文本还有 **Show all**。另一个聊天被删除后，卡片仍作为记录保留，但不再有按钮。

- Roleplay 回复中的 **Text from Raven**：旁白发出的私聊，带 Raven 的图片，显示在故事中写下它的位置。发往群聊时会标明聊天名称（**Text from Raven in GalChat**），发往私聊时显示 **Private text from Raven**。
- Conversation 私聊上方的 **From** 加 Roleplay 名称：这条私聊回应的 Roleplay 消息。
- Conversation 回复下方的 **Passed to** 加 Roleplay 名称：该回复通过 `[influence]` 传递的内容。
- 发送消息的 Roleplay 中的 **You texted Raven**：通过 **Text a character** 或 `/dm` 从故事中发送的文字消息。私聊会标上 **privately**，否则会显示发送目标聊天的名称。
- Roleplay 中你的文字消息之后的 **Text from Raven**：Raven 对它的第一条回复，标题规则相同。重新生成这条回复会更新卡片。
- Conversation 中该消息上方的 **Texted from** 加 Roleplay 名称：发送消息的位置，带有返回的 **Open chat** 按钮。
- Roleplay 中紧接旁白最新回复的 **From your texts with Raven**：Conversation 传来的内容。Merged 群聊会显示聊天名称，而不是回复的角色。发送后立即出现，下一条 Roleplay 回复会使用它。
- Roleplay 中你的消息上方的 **Texts with Raven**：该聊天中的新文字消息。见[文字消息加入故事](#texts-join-the-story)。

### 从故事中给角色发消息

想不离开 Roleplay 就给角色发消息，打开消息框旁的加号菜单，选择 **Text a character**，或输入 `/dm`。选择接收者并写下文字。连接了 Conversation 时，列表开头还会有 **Everyone in the linked chat**：文字会像普通消息一样发送，群聊照常回答。所连聊天有多个角色而你只选择一个时，文字会以 `@Name` 开头，让该角色回答。**Send to** 可选 **Linked chat** 或 **Private chat**；没有连接，或所选角色不在所连聊天中时，会发送到与该角色的私聊，Marinara 会在首次使用时创建它。

所连 Conversation 属于[戏外交流](#out-of-character-or-part-of-the-story) 时，给单个角色的文字消息始终进入私聊，也不会显示 **Send to**。给 **Everyone in the linked chat** 的消息此时是普通的戏外消息：群聊照常回答，Roleplay 不显示卡片，旁白也不会读取。

其他文字消息的行为如下：

- 文字会作为你的消息出现在该聊天中，上方有 **From** 卡片，显示 Roleplay 名称和故事进展。
- 角色会立即回答，即使日程显示忙碌或离线。故事使用自己的时间，因此回复不包含角色的现实日程及其设置的状态。即使用 `/status` 把角色设为 **Offline**(离线)，角色也会像看了一眼手机一样回复。在 Conversation 群聊中，所选角色会回答：`@Name` 会引导群聊由该角色发言。发给 **Everyone in the linked chat** 的消息则由通常的发言者回答。
- Roleplay 不会回复，只显示 **You texted** 卡片，旁白会在下一轮读取这条文字消息。
- 角色的第一条回复会以 **Text from** 卡片返回 Roleplay。在回复到达前，旁白接下来的两条回复都会被告知该角色尚未回答，避免它自行写出答案。
- 私聊会像已连接的 Conversation 一样读取 Roleplay 的最近消息和场景。角色可以通过 `[influence]` 和 `[note]` 向该 Roleplay 传回内容，而且只能传给它，卡片与已连接聊天相同。之后的文字消息会在下一轮加入故事。
- 删除 **You texted** 卡片会删除聊天中的文字消息，删除文字消息也会删除卡片。角色的回复和 **From** 卡片会保留，但回复对应的 **Text from** 卡片也会删除。删除回复会删除对应的 **Text from** 卡片；删除该卡片则会保留回复。

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

使用 `group` 时，文字会发给所连聊天中的所有人，不指定角色。该聊天属于戏外交流时，这只是其中的普通消息，不属于故事。

### 对话注释

保存下来的 `[note]` 事实会出现在故事聊天 **Chat settings** 里的 **对话注释** 区域。每条笔记都带一个删除按钮。**Clear all notes**(清除所有笔记) 会在你确认后删除全部笔记，而且无法撤销。没有笔记时，区域里会说明：用 `[note]` 保存的笔记会出现在这里。

## 在已连接的聊天之间切换

建立连接后，两个聊天上都会出现一个 **Connected chat**(所连聊天)（双向箭头图标）按钮。在电脑上，它一开始在右上角，可以拖动。在手机的经典布局里，打开三点 **Chat tools**(聊天工具) 菜单，打开 **Connected chat**，再选择 **Switch to** 加另一个聊天的名称。

想把这个控件留在 Chat settings 里，就选择 **Put back in Chat settings**(放回聊天设置)。它会变成单独的 **Connected chat** 区域。用该区域的弹出按钮可以再把它变回独立窗口。

## 这个区域里的其他控件

- **Discord webhook URL**：一个没有标签的输入框，只有一段以 `https://discord.com/api/webhooks/` 开头的占位文字。粘贴 webhook URL，就能把这个聊天的消息镜像到 Discord 频道。它另有专门的指南。
- **Allow Noodle references**(允许引用 Noodle)：让 Noodle 时间线拉取这个聊天的最近消息。它默认关闭，只有安装了 Noodle 才会显示。
- **Allow character DMs**(允许角色发私聊)（Roleplay）：让 Roleplay 角色在故事里主动给你开一条新的 Conversation 私聊。它默认关闭，即使没有连接也能用。如果 Roleplay 连接的 Conversation 属于故事，而且该角色也在其中，消息会发到那里。其他角色则通过私聊发消息。消息上方带 Roleplay 名称的 **From** 卡片显示它回应的 Roleplay 消息。角色会把该卡片作为故事上下文，而不是你在私聊中写的内容。Roleplay 回复会在发送私聊的位置显示 **Text from** 卡片，旁白在后续回合仍会记得。旁白也可以把私聊发到与该角色的私人聊天，而不是所连聊天。

回复角色的私聊时，Conversation 会被告知当前是在互发文字消息，与该角色当面见面则要回到 Roleplay 继续。启用 `[influence]` 命令时，它会通过这个命令传递文字交流的结果，而不是用 `[scene]` 开始场景。与同一聊天中其他角色的计划仍然可以开始场景。
