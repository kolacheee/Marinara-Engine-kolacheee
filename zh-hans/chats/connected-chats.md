# 把 Conversation 聊天连接到 Roleplay 或 Game

把一个 Conversation(对话模式) 聊天和一个 Roleplay(角色扮演) 或 Game(游戏模式) 聊天连起来，让两边共享上下文。连接 Roleplay 时，可以选择 Conversation 的用途：在戏外（OOC）讨论故事，或在故事里与角色互发文字消息。

**聊天设置** 的 **关联聊天** 分区里有两项不同的功能。**关联聊天** 里的关联是一对一的，需要你手动设置。**跨聊天感知** 不需要关联：它让角色记得自己的其他 Conversation 聊天。见[跨聊天感知](#cross-chat-awareness)。

## 连接的工作方式

一条连接把一个 Conversation 和一个 Roleplay 或 Game 聊天绑在一起。每个聊天同一时间只能有一条连接。

- Conversation 每一轮都会自动读取所连故事聊天的最近消息，还有它在 World State 追踪器里的当前场景（地点、时间、日期、天气）。如果连接的是 Roleplay，[故事详情](#story-details) 还会让 Conversation 了解故事里的角色。关闭这个开关就能同时停止分享场景和角色信息。
- 往反方向传信息，靠角色使用命令。见[跨连接传递信息](#passing-information-across-the-link)。当这条连接是 Roleplay 故事的一部分时，新的文字消息也会进入那个故事，否则故事聊天不会反过来读取 Conversation。

## 把 Conversation 连接到 Roleplay 或 Game 聊天

开始之前：先准备好这两个聊天。见[管理聊天列表](managing-chats.md)。

1. 打开 Conversation 聊天，再打开 **Chat settings**。见[聊天设置](chat-settings.md)。
2. 打开 **关联聊天** 区域。
3. 点击 **Link to Roleplay or Game**(关联到 Roleplay 或 Game)。
4. 在选择器里搜索这个聊天，然后点击它。

随后区域里会显示所连聊天的名称和模式，旁边有一个小的解除连接按钮。点击名称即可打开那个聊天。对于 Roleplay，这里还会问你 [Conversation 是什么](#out-of-character-or-part-of-the-story)。

如果没有成功：选择器里只会列出尚未连接的聊天。先解除另一个聊天的连接。

想从 Roleplay 或 Game 聊天发起，就打开它的 **聊天设置 → 关联聊天**，点击 **Link to Conversation**(关联到 Conversation)，再选择对应的 Conversation。

### 解除连接

打开 **聊天设置 → 关联聊天**，点击解除连接按钮（标签是 **Disconnect**）。这样还会清掉这条连接上待生效的影响和已保存的笔记。删除聊天同样会解除它的连接。

<a id="out-of-character-or-part-of-the-story"></a>

## 戏外交流还是故事的一部分

在所连聊天下方，**关联聊天** 会询问 **The Conversation is**(此对话是)。两边聊天设置中的选项相同，可以从任意一边修改：

- **Out of character**(戏外)：你在故事之外谈论这个 Roleplay。故事和 Conversation 互相分开：你在那里写的内容不属于故事，你和角色之间的文字消息会发到私聊里。新建的连接默认是这种状态。
- **Part of the story**(故事的一部分)：在角色扮演中，通过 Conversation 与角色互发文字消息。见[连接何时属于故事](#when-the-link-is-part-of-the-story)。

可以随时切换。Conversation 处于戏外交流时说过的话，切换后仍不会加入故事。

有些连接的初始状态不同，或没有此选项：

- 把私聊连接到开启它的那个 Roleplay 时，它仍然是故事的一部分，和之前一样。
- 与 Game 的连接没有这个选择，正在进行的场景也没有。

## 相处时间

**Time together**(相处时间) 是已连接 Roleplay 或 Game 的 Conversation 中 **关联聊天** 区域里的开关。Roleplay 创建的私聊也会显示它，并计入该 Roleplay 中的时间。它默认关闭。

开启后，在所连聊天中与角色相处的时间也算作在 Conversation 中与他们相处的时间：

- 在所连聊天中游玩时，自主消息会等待。那边的新一轮会像 Conversation 中的回复一样，结束正在进行的连续跟进消息。时间设置、冷却和每日上限不变。
- 自主消息不会告诉角色你一直没出声或不在。
- 在线状态卡片上的 **Last contact** 会计入角色在所连聊天中的消息。

无论 Conversation 是戏外交流还是故事的一部分，这个功能的行为都一样。

<a id="when-the-link-is-part-of-the-story"></a>

## 连接何时属于故事

此时 Conversation 是你与故事角色互发文字消息，而不是在戏外讨论故事：

- Roleplay 会把 Conversation 传来的内容视为角色知晓的文字消息，而不是戏外笔记。
- Roleplay 不向它的角色提供 `<ooc>` 标签。
- 来自 Roleplay 的私聊消息（旁白发的，或你自己用 `/dm` 发的）会让两个聊天在一段时间内联动。联动最多持续 8 个来回，一个来回就是你的一条消息加上对它的回复。聊天用 `[influence]` 传递了内容，或你又在 Roleplay 里写了内容，之后再过 2 个来回就结束。此后每再用一次 `[influence]`，就重新给 2 个来回，但总数不会超过 8 个。下一条私聊消息会让联动重新开始。
- 在这段时间里，Conversation 里的角色按故事里的时间行事：Roleplay 的 World State 追踪器上的时间和日期，或它最近的消息所显示的时间。真实时钟和角色今天的日程不会出现在提示词里。按日程正忙或不在线的角色，也会直接回复你的消息，不用等待。你自己设置的状态仍然有效。联动结束后，提示词会重新使用真实时间和日程。聊天里的消息时间、在线状态和自主消息始终按真实时间。
- Conversation 顶部角色名字旁的时钟表示下一条消息将使用故事时间。选择名字可查看故事中的时间，以及还剩多少轮。
- 这段时间互发的文字消息会在你下一次进入 Roleplay 回合时，以 **Texts with**(与其互发的消息) 卡片加入历史。之后的聊天内容留在 Conversation。见[文字消息加入故事](#texts-join-the-story)。
- Conversation 里的角色会被告知他们的文字消息是故事的一部分，并被鼓励用 `[influence]` 把对故事重要的内容传过去。

Roleplay 创建的私聊（见[从故事中给角色发消息](#text-a-character-from-the-story)）始终属于故事。

## 另一个聊天知道什么

已连接的 Conversation 或从 Roleplay 打开的私聊，会在每次回复前读取 Roleplay 最近 20 条消息。Marinara 会把它们作为事件呈现：旁白文字及其中嵌入的文字消息，以及卡片对应的“Ylli 私下给 Raven 发了消息”等文字。故事旁白会送达每一个这样的聊天。只有聊天里的某个角色发送或收到了短信、回复或转告的信息，聊天才会收到它，所以发给 Raven 的私人短信绝不会出现在 Raven 不在的群聊里。**查看提示词** 显示的文本与回复收到的相同。

<a id="story-details"></a>

### 故事详情

**Story details**(故事详情) 是两边所连聊天以及 Roleplay 创建的私聊中 **关联聊天** 区域里的开关。默认开启。开启时，Conversation 始终知道：

- **场景**：Roleplay 的 World State 追踪器中的地点、时间、日期和天气。
- **角色**：Roleplay 的[角色追踪器](../agents/built-in-agents.md#character-tracker) 最近保存的心情、服装、当前是否在场，以及所在场景的位置。不在场时，会说明故事最后一次呈现该角色的地点和时间。
- **想法和目标**：在一对一聊天和每个角色单独回复的群聊（**Individual**）里，每个角色只能读到自己的想法和目标。在 **Merged** 群聊里，模型会把所有角色的回应写在同一条回复里，所以提示词里会列出每个角色的名字、想法和目标。重新生成你自己的消息时，提示词里不包含任何角色的想法和目标。

在戏外的 Conversation 里，这些信息都会标明来自故事。角色知道自己扮演的人物在故事里穿着什么、感受如何、在想什么。

关闭这个开关后，Conversation 就收不到这些信息了，即使以后改连另一个 Roleplay 也是如此。Roleplay 里发生的事仍会传过来，回复私聊消息时也仍会用到故事里的时间。

目标来自角色追踪器卡片上名为 **Goal** 或 **Goals** 的自定义字段。地点和时间需要 World State 追踪器。

Conversation 里不会运行追踪器，也不会多发请求。你在追踪卡上隐藏的字段，以及在 Character Tracker 设置里关闭的字段，都不会分享。如果 Roleplay 里的 Character Tracker 已关闭，Conversation 就只会收到场景信息。连接 Game 时没有这个开关。

### Cross-chat awareness

**跨聊天感知** 是 Conversation 的 **关联聊天** 分区里的一个开关。它的说明是“角色知道自己在其他聊天里发生了什么”。当一个角色出现在多个 Conversation 聊天里时，它能记住并提起其他聊天里发生过的事。Marinara 判断这些聊天的依据是共用角色，而不是共用用户。默认开启。

在提示词里，来自其他聊天的每一行都会写明是谁说的。Merged 群聊里的一条回复会按角色拆成一行一行，来自 Roleplay 的 **From** 卡片会被当作故事说的话，而一条回复用 `[influence]` 传递的内容会被标明是传递过来的。对某个角色隐藏的消息，在它的其他聊天里也同样保持隐藏。

<a id="passing-information-across-the-link"></a>

## 跨连接传递信息

这些命令由角色写在自己的消息里，Marinara 会把它们从你看到的文字里去掉。你什么都不用做。`<influence>` 和 `<note>` 标签也可用。

| 命令 | 作用 |
| --- | --- |
| `[influence]` | 从 Conversation 送进所连故事聊天，或从私聊送进开启它的 Roleplay 的一次性引导。故事的下一条回复会用到它。Roleplay 会把它留在那条回复的历史里，所以之后的轮次仍然知道它；当这条连接是故事的一部分时，还知道它来自私聊的文字消息还是群聊。重新生成那条回复时会再次用到它，回复失败的话，则由下一条回复拿到。Game 只在下一条回复开始时用一次。 |
| `[note]` | 把一条长期有效的事实从 Conversation 或私聊存进故事聊天。在你清除之前，它每一轮都留在故事聊天的提示词里。 |
| `<ooc>` | 让 Roleplay 角色跳出故事，回复所连的 Conversation。Marinara 会把这段文字发到那里。 |

### 对话注释

保存下来的 `[note]` 事实会出现在故事聊天 **Chat settings** 里的 **对话注释** 区域。每条笔记都带一个删除按钮。**Clear all notes**(清除所有笔记) 会在你确认后删除全部笔记，而且无法撤销。没有笔记时，区域里会说明：用 `[note]` 保存的笔记会出现在这里。

<a id="texts-join-the-story"></a>

### 文字消息加入故事

当这条连接是故事的一部分时，以及在 Roleplay 开启的每个私聊里，私聊消息之后的文字消息都算发生在那个故事里，[只要两个聊天还在联动](#when-the-link-is-part-of-the-story)。你下次在 Roleplay 里的那一轮，会先把新的文字消息加进它的历史：

- 每个聊天一张卡片，位于你的消息上方：**Texts with Raven**，私聊是 **Private texts with Raven**，群聊是 **Texts in** 加聊天名称。多个聊天里等着的文字消息会一起送到。旁白逐字读这些文字消息，摘要和记忆也会像故事的其余部分一样包含它们。这不需要额外的模型请求。
- 一张卡片装上一轮以来最新的 20 条消息，并说明更早的有多少条没放进来。过长的消息会被缩短。
- 其他消息不会加入故事。角色从中用 `[influence]` 传递内容时，只会把你的消息和对它的回复一并加入，不带别的。即使你在自己的消息和那条回复之间，先在 Roleplay 里进行了一轮，也是如此。
- 第一次只加入比 Roleplay 最后一条回复更新的文字消息，所以旧聊天不会塞满故事。
- 故事里已经显示的文字消息不会再加入：旁白发出的私聊、你用 `/dm` 发的文字消息，以及它的 **Text from** 回复。对 AI 隐藏的消息，或对 Roleplay 里某个角色隐藏的消息，不会加入。
- 卡片按原样保存这些文字消息。之后在聊天里编辑或删除某条消息，卡片不会变。你可以删除卡片，这些文字消息不会再次加入。
- 重新生成或继续一条回复不会加入任何内容；新的文字消息会在你的下一轮加入。场景和房主主持的多人模式房间没有卡片。

戏外交流的连接不会向故事加入文字消息。

### 查看跨连接传递的内容

卡片会显示从一个聊天传到另一个聊天的内容。每张卡片都有通向另一个聊天的 **Open chat** 按钮，长文本还有 **Show all**。另一个聊天被删除后，卡片会作为记录保留，但没有按钮。

- Roleplay 回复中的 **Text from Raven**：旁白发出的私聊，带 Raven 的图片，显示在故事中写下它的位置。发往群聊时会标明聊天名称（**Text from Raven in GalChat**），发往私聊时显示 **Private text from Raven**。
- Conversation 私聊上方的 **From** 加 Roleplay 名称：这条私聊回应的 Roleplay 消息。
- Conversation 回复下方的 **Passed to** 加 Roleplay 名称：该回复通过 `[influence]` 传递的内容。
- 发送消息的 Roleplay 中的 **You texted Raven**：通过 **Text a character** 或 `/dm` 从故事中发送的文字消息。私聊会标上 **privately**，否则会显示发送目标聊天的名称。
- Roleplay 中你的文字消息之后的 **Text from Raven**：Raven 对它的第一条回复，标题规则相同。重新生成这条回复会更新卡片。
- Conversation 中该消息上方的 **Texted from** 加 Roleplay 名称：发送消息的位置，带有返回的 **Open chat** 按钮。
- 旁白最后一条回复之后，Roleplay 里紧接着出现的 **From your texts with Raven**：Conversation 传来的内容。Merged 群聊会显示群聊的名称，而不是回复的那个角色。Conversation 一传递内容，卡片就会出现。你的下一条 Roleplay 回复会用到它。
- Roleplay 中你的消息上方的 **Texts with Raven**：该聊天中的新文字消息。见[文字消息加入故事](#texts-join-the-story)。

<a id="text-a-character-from-the-story"></a>

## 在故事里给角色发文字消息

想不离开 Roleplay 就给角色发文字消息，打开消息框旁边的加号菜单，选择 **Text a character**，或输入 `/dm`。选好要发给谁，再写文字。如果连接了 Conversation，列表开头还会有 **Everyone in the linked chat**：文字会像普通消息一样发出，群聊照常回复。如果你选了一个角色，而所连聊天里有好几个角色，文字会以 `@Name` 开头，让那个角色来回复。你可以在 **Send to** 里选 **Linked chat** 或 **Private chat**。没有连接 Conversation，或者那个角色不在其中，文字就会发到和该角色的私聊里，第一次由 Marinara 创建。

所连 Conversation 属于[戏外交流](#out-of-character-or-part-of-the-story) 时，给单个角色的文字消息始终进入私聊，也不会显示 **Send to**。给 **Everyone in the linked chat** 的消息此时是普通的戏外消息：群聊照常回答，Roleplay 不显示卡片，旁白也不会读取。

其他文字消息的行为如下：

- 文字会作为你的消息出现在该聊天中，上方有 **From** 卡片，显示 Roleplay 名称和故事进展。
- 角色会立刻回复，即使按日程正忙或不在线。故事有自己的时间，所以回复里不会带上角色的真实时间日程以及由它得出的状态。你用 `/status` 把该角色设为 **Offline**，它也会回复，就像看了一眼手机。在群聊 Conversation 里，由你选的角色回复：`@Name` 会指定该角色来回复。发给 **Everyone in the linked chat** 的文字，则由通常的发言者回复。
- Roleplay 不会回复，只显示 **You texted** 卡片，旁白会在下一轮读取这条文字消息。
- 角色的第一条回复会作为 **Text from** 卡片回到 Roleplay。在那之前，旁白会在接下来的两条回复里被告知这个角色还没有回复，以免它自己替角色写回复。
- 私聊读取 Roleplay 最近的消息和场景的方式，和所连的 Conversation 一样。它的角色可以用 `[influence]` 和 `[note]` 把内容传回那个 Roleplay，而且只传给它，卡片和所连聊天里的一样。那里之后的文字消息会在你下一轮加入故事。
- 删除 **You texted** 卡片会删除聊天中的文字消息，删除文字消息也会删除卡片。角色的回复和 **From** 卡片会保留，但回复对应的 **Text from** 卡片也会删除。删除回复会删除对应的 **Text from** 卡片；删除该卡片则会保留回复。

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

使用 `group` 时，文字会发给所连聊天中的所有人，不指定角色。该聊天属于戏外交流时，这只是其中的普通消息，不属于故事。

<a id="switching-between-connected-chats"></a>

## 在已连接的聊天之间切换

建立连接后，两个聊天上都会出现一个 **Connected chat**(所连聊天)（双向箭头图标）按钮。在电脑上，它一开始在右上角，可以拖动。在手机的经典布局里，打开三点 **Chat tools**(聊天工具) 菜单，打开 **Connected chat**，再选择 **Switch to** 加另一个聊天的名称。

想把这个控件留在 Chat settings 里，就选择 **Put back in Chat settings**(放回聊天设置)。它会变成单独的 **Connected chat** 区域。用该区域的弹出按钮可以再把它变回独立窗口。

## 这个区域里的其他控件

- **Discord mirror**(Discord 镜像)：一个输入框，占位文字以 `https://discord.com/api/webhooks/` 开头的占位文字。粘贴 webhook URL，就能把这个聊天的消息镜像到 Discord 频道。见 [Discord 消息镜像](../integrations/discord-mirror.md)。
- **Allow Noodle references**(允许引用 Noodle)：让 Noodle 时间线拉取这个聊天的最近消息。它默认关闭，只有安装了 Noodle 才会显示。
- **Allow character DMs**(允许角色发私聊)（Roleplay）：让 Roleplay 角色在故事里主动给你开一条新的 Conversation 私聊。它默认关闭，即使没有连接也能用。如果 Roleplay 连接的 Conversation 属于故事，而且该角色也在其中，消息会发到那里。其他角色则通过私聊发消息。消息上方带 Roleplay 名称的 **From** 卡片显示它回应的 Roleplay 消息。角色会把该卡片作为故事上下文，而不是你在私聊中写的内容。Roleplay 回复会在发送私聊的位置显示 **Text from** 卡片，旁白在后续回合仍会记得。旁白也可以把私聊发到与该角色的私人聊天，而不是所连聊天。

你回复角色的私聊时，Conversation 会被告知这是在发文字消息，而与那个角色当面见面的情节会在 Roleplay 里继续。`[influence]` 命令开启时，角色会用它传递这些文字消息带来的结果，而不是用 `[scene]` 开始一个场景。和同一聊天里其他角色的约定，仍然可以开始场景。

## 相关指南

- [Conversation 模式：入门](../conversation/getting-started.md)：自主消息和日程。
- [Roleplay 模式：入门](../roleplay/getting-started.md)：连接中的故事一侧。
- [Peek Prompt：查看 AI 收到了什么](peek-prompt.md)：查看一个聊天从另一个聊天读取了什么。
- [斜杠命令参考](slash-commands.md)：`/dm` 和其他命令。
