# Conversation을 Roleplay나 Game에 연결하기

이 가이드에서는 Conversation(대화) 채팅을 Roleplay(롤플레이)나 Game 채팅에 연결해 두 채팅이 컨텍스트를 공유하게 하는 방법을 설명합니다. 흔히 이렇게 씁니다. 한 채팅에서 이야기를 진행하고, 그 이야기를 계속 알고 있는 Conversation에서 이야기에 대해 캐릭터 밖(OOC) 대화를 나눕니다.

**Chat settings**(채팅 설정)의 **Connected chats**(연결된 채팅) 섹션에는 서로 다른 기능 두 가지가 있습니다. **Connected chats** 연결은 일대일이며 직접 설정합니다. **Cross-chat awareness**(채팅방 인지)는 따로 동작하는 토글로, 캐릭터가 자신이 등장하는 다른 Conversation 채팅을 기억하게 합니다.

## 연결의 작동 방식

연결은 Conversation 하나를 Roleplay 또는 Game 채팅 하나와 이어 줍니다. 각 채팅은 한 번에 연결을 하나만 가질 수 있습니다.

- Conversation은 연결된 이야기 채팅의 최근 메시지와 World State 트래커의 현재 장면(위치, 시간, 날짜, 날씨)을 매 턴 자동으로 읽습니다.
- 이야기 채팅은 반대로 Conversation을 읽지 않습니다. 반대 방향으로는 캐릭터가 태그로 정보를 전달합니다. 태그는 아래에서 설명합니다.

## Conversation을 Roleplay나 Game 채팅에 연결하기

시작하기 전에: 두 채팅을 모두 준비해 두세요. [채팅 목록 관리](managing-chats.md)를 참고하세요.

1. Conversation 채팅을 열고 **Chat settings**를 여세요. [채팅 설정 개요](chat-settings.md)를 참고하세요.
2. **Connected chats** 섹션을 여세요.
3. **Link to Roleplay or Game**(롤플레이 또는 게임에 연결)을 클릭하세요.
4. 선택 창에서 채팅을 검색한 다음 클릭하세요.

이제 섹션에 연결된 채팅의 이름과 모드가 작은 연결 해제 버튼과 함께 표시됩니다.

작동하지 않는 경우: 선택 창에는 아직 연결되지 않은 채팅만 나타납니다. 먼저 다른 채팅의 연결을 해제하세요.

Game 채팅에서 시작하려면 그 채팅의 **Chat settings → Connected chats**를 열고 **Link to Conversation**(대화 연결)을 클릭한 다음 Conversation을 고르세요. Roleplay 채팅에는 연결 버튼이 없습니다. 연결이 생기면 보여 주기만 하므로, 연결은 Conversation 쪽에서 만드세요.

### 연결 해제하기

**Chat settings → Connected chats**를 열고 **Disconnect**(연결 해제)라는 라벨이 붙은 연결 해제 버튼을 클릭하세요. 그러면 그 연결에 딸린 대기 중인 영향 지시와 저장된 노트도 함께 지워집니다. 채팅을 삭제해도 연결이 해제됩니다.

## 롤플레이 시간 따르기

**Follow roleplay time**은 Roleplay나 Game 채팅에 연결된 Conversation의 **Connected chats** 섹션에 있는 토글입니다. Roleplay 캐릭터가 DM으로 연 Conversation에도 표시되며, 이때는 해당 Roleplay를 따릅니다. 기본값은 꺼짐이므로 이야기 밖 대화에 쓰는 연결은 이전처럼 작동합니다.

켜면 연결된 채팅에서 캐릭터와 보낸 시간이 Conversation에서 함께 보낸 시간으로 계산됩니다.

- 연결된 채팅을 진행하는 동안 자율 메시지는 기다립니다. 그곳의 새 턴은 Conversation에서 답한 것처럼 진행 중인 후속 메시지 연속 전송을 끝냅니다. 타이밍, 대기 시간, 일일 제한은 그대로입니다.
- 자율 메시지는 더 이상 캐릭터에게 사용자가 조용하거나 자리를 비웠다고 알리지 않습니다.
- 상태 카드의 **Last contact**(마지막 연락)는 연결된 채팅의 캐릭터 메시지도 계산합니다.
- 연결이 이야기의 일부가 됩니다. [연결이 이야기의 일부인 경우](#when-the-link-is-part-of-the-story)를 참고하세요.

## 연결이 이야기의 일부인 경우

Conversation에서 **Follow roleplay time**이 켜져 있거나 Roleplay에서 **Allow character DMs**가 켜져 있으면 두 채팅의 연결은 이야기의 일부로 취급됩니다. 이때 Conversation은 이야기 밖에서 이야기에 대해 나누는 대화가 아니라 이야기 속 캐릭터와 주고받는 문자 메시지입니다.

- Roleplay는 Conversation이 전달하는 내용을 이야기 밖 노트가 아니라 캐릭터가 알고 있는 문자 메시지로 받습니다.
- Roleplay는 더 이상 캐릭터에게 `<ooc>` 태그를 제공하지 않습니다.
- Conversation의 캐릭터는 `<influence>`로 내용을 전달할 때 자신의 문자가 이야기의 일부라는 안내를 받습니다.

## Cross-chat awareness

**Cross-chat awareness**는 Conversation의 **Connected chats** 섹션에 있는 토글입니다. 설명 문구는 "Characters know what happens in their other chats"입니다. 한 캐릭터가 Conversation 채팅 여러 개에 등장하면, 그 캐릭터는 다른 채팅에서 있었던 일을 기억하고 언급할 수 있습니다. Marinara는 이런 채팅을 공통 사용자가 아니라 공통 캐릭터를 기준으로 찾습니다. 기본값은 켜짐이며 연결이 필요 없습니다.

## 연결을 통해 정보 주고받기

캐릭터는 메시지 안에 이런 태그를 씁니다. 직접 할 일은 없습니다. 두 채팅은 이 태그로 서로 소통합니다.

| 태그 | 하는 일 |
| --- | --- |
| `<influence>` | Conversation에서 연결된 이야기 채팅으로 보내는 일회성 방향 지시입니다. 다음 이야기 답변이 사용합니다. Roleplay는 그 답변의 기록에 보관하므로 이후 턴도 내용을 알고, 답변을 재생성하면 다시 사용하며, 답변이 실패하면 다음 답변으로 넘깁니다. Game은 다음 답변이 시작할 때 한 번 사용합니다. |
| `<note>` | Conversation의 지속되는 사실 하나를 이야기 채팅에 저장합니다. 지울 때까지 이야기 채팅의 프롬프트에 매 턴 남아 있습니다. |
| `<ooc>` | Roleplay 캐릭터가 이야기 밖으로 나와 연결된 Conversation에 답하게 합니다. Marinara가 그 내용을 그곳에 올립니다. |

### 연결을 통해 전달된 내용 보기

한 채팅에서 다른 채팅으로 보낸 내용은 카드에 표시됩니다. 각 카드에는 상대 채팅으로 가는 **Open chat**(채팅 열기) 버튼이 있고, 긴 내용에는 **Show all**(모두 보기)이 있습니다. 상대 채팅이 삭제되어도 카드는 버튼 없이 기록으로 남습니다.

- Roleplay 답변의 **Text from Raven**: 내레이터가 보낸 DM이며, 이야기에서 작성한 위치에 Raven의 사진과 함께 표시됩니다.
- Conversation의 DM 위에 있는 **From**과 Roleplay 이름: 그 DM이 답하는 Roleplay 메시지입니다.
- Conversation 답변 아래의 **Passed to**와 Roleplay 이름: 그 답변이 `<influence>`로 전달한 내용입니다.
- 문자를 보낸 Roleplay의 **You texted Raven**: **Text a character**나 `/dm`으로 이야기에서 보낸 문자입니다. 개인 채팅이면 **privately**를 표시하고, 아니면 보낸 채팅의 이름을 표시합니다.
- Conversation에서 그 문자 위에 있는 **Texted from**과 Roleplay 이름: 문자를 보낸 곳이며 **Open chat**으로 돌아갈 수 있습니다.
- Roleplay에서 내레이터의 마지막 답변 바로 뒤에 있는 **From your texts with Raven**: Conversation이 전달한 내용입니다. 보내는 즉시 나타납니다. 다음 Roleplay 답변은 이를 사용하며, 그에 이르기까지의 최근 문자도 봅니다. Raven의 DM에 답한 경우에는 그 DM까지 거슬러 봅니다.

### 이야기에서 캐릭터에게 문자 보내기

Roleplay를 떠나지 않고 캐릭터에게 문자를 보내려면 메시지 상자 옆의 더하기 메뉴에서 **Text a character**를 고르거나 `/dm`을 입력하세요. 받을 캐릭터를 고르고 내용을 쓰세요. 연결된 Conversation이 있으면 목록 맨 위에 **Everyone in the linked chat**도 표시됩니다. 문자는 일반 메시지처럼 들어가고 그룹이 평소처럼 답합니다. 연결된 채팅에 캐릭터가 여러 명일 때 한 명을 고르면 문자 앞에 `@Name`이 붙어 그 캐릭터가 답합니다. 연결된 Conversation이 있으면 **Send to**에서 **Linked chat**이나 **Private chat**을 고를 수 있습니다. 연결이 없거나 해당 캐릭터가 연결된 채팅에 없으면 그 캐릭터와의 개인 채팅으로 보내며, 처음에는 Marinara가 채팅을 만듭니다.

- 문자는 해당 채팅에 내 메시지로 도착하며, Roleplay 이름과 이야기의 현재 상황이 담긴 **From** 카드 아래에 표시됩니다.
- 캐릭터는 스케줄상 바쁘더라도 즉시 답합니다. 그룹 Conversation에서는 `@Name`이 그룹에 대상을 알려 주므로 고른 캐릭터가 답합니다. **Everyone in the linked chat**으로 보낸 문자에는 평소의 발언자들이 답합니다.
- Roleplay는 답하지 않습니다. **You texted** 카드를 표시하고, 내레이터는 다음 턴에 문자를 읽습니다.
- 개인 채팅은 연결된 Conversation처럼 Roleplay의 최근 메시지와 장면을 읽지만, 그곳의 대화는 이야기로 다시 전달되지 않습니다.
- **You texted** 카드를 삭제하면 채팅의 문자도 삭제되고, 문자를 삭제하면 카드도 삭제됩니다. 캐릭터의 답변과 **From** 카드는 남습니다.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

`group`은 캐릭터를 고르지 않고 연결된 채팅의 모두에게 문자를 보냅니다.

### Conversation notes

저장된 `<note>` 사실은 이야기 채팅의 **Chat settings**에 있는 **Conversation notes**(대화 노트) 섹션에 나타납니다. 노트마다 삭제 버튼이 있습니다. **Clear all notes**(모든 노트 지우기)는 확인을 거친 뒤 노트를 모두 지우며, 지운 뒤에는 되돌릴 수 없습니다. 노트가 없으면 섹션에 `<note>` 태그로 감싼 노트가 이곳에 표시된다는 안내가 나옵니다.

<a id="switching-between-connected-chats"></a>

## 연결된 채팅 사이 전환하기

연결이 있으면 두 채팅 모두에 양방향 화살표 아이콘의 **Connected chat**(연결된 채팅) 버튼이 나타납니다. 컴퓨터에서는 처음에 오른쪽 위에 있으며, 끌어서 옮길 수 있습니다. 휴대폰의 클래식 레이아웃에서는 **Chat tools**(채팅 도구) 점 세 개 메뉴를 열고 **Connected chat**을 연 다음, **Switch to**와 상대 채팅 이름으로 된 항목을 고르세요.

이 컨트롤을 Chat settings 안에 두려면 **Put back in Chat settings**(채팅 설정에 되돌려 놓기)를 선택하세요. 그러면 별도의 **Connected chat** 섹션으로 표시됩니다. 다시 별도 창으로 꺼내려면 그 섹션의 별도 창 버튼을 사용하세요.

## 이 섹션의 다른 컨트롤

- **Discord webhook URL**: 라벨 없이 `https://discord.com/api/webhooks/`로 시작하는 플레이스홀더만 있는 입력란입니다. 웹훅 URL을 붙여 넣으면 채팅의 메시지가 Discord 채널로 미러링됩니다. 이 기능에는 별도의 가이드가 있습니다.
- **Allow Noodle references**(Noodle 참조 허용): Noodle 타임라인이 이 채팅의 최근 메시지를 가져올 수 있게 합니다. 기본값은 꺼짐이며 Noodle이 설치되어 있을 때만 나타납니다.
- Roleplay의 **Allow character DMs**(캐릭터 DM 허용): Roleplay 캐릭터가 이야기 안에서 나와의 새 Conversation DM을 열 수 있게 합니다. 기본값은 꺼짐이며 연결이 없어도 동작합니다. Roleplay가 Conversation에 연결되어 있으면 메시지는 그곳에 도착합니다. 메시지 위의 **From** 카드에는 Roleplay 이름과 DM이 답하는 Roleplay 메시지가 표시됩니다. 캐릭터는 이 카드를 사용자가 DM에 쓴 내용이 아니라 이야기의 컨텍스트로 읽습니다. Roleplay 답변에는 DM을 보낸 위치에 **Text from** 카드가 표시되고, 내레이터는 이후 턴에도 이를 기억합니다. 내레이터는 연결된 채팅 대신 해당 캐릭터와의 개인 채팅으로 DM을 보낼 수도 있습니다.

캐릭터의 DM에 답하는 동안 Conversation은 이것이 문자 대화이며 그 캐릭터를 직접 만나는 일은 Roleplay에서 이어진다는 안내를 받습니다. `<influence>` 태그가 켜져 있으면 `[scene]`으로 장면을 시작하는 대신 그 태그로 내용을 전달합니다. 같은 채팅의 다른 캐릭터와 세운 계획은 여전히 장면을 시작할 수 있습니다.
