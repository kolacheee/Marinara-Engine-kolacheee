# Conversation을 Roleplay나 Game에 연결하기

이 가이드에서는 Conversation(대화) 채팅을 Roleplay(롤플레이)나 Game 채팅에 연결해 두 채팅이 컨텍스트를 공유하게 하는 방법을 설명합니다. Roleplay에서는 Conversation을 이야기 밖(OOC)에서 이야기에 대해 대화하는 곳으로 쓸지, 이야기 속 캐릭터와 문자를 주고받는 곳으로 쓸지 고릅니다.

**Chat settings**(채팅 설정)의 **Connected chats**(연결된 채팅) 섹션에는 서로 다른 기능 두 가지가 있습니다. **Connected chats** 연결은 일대일이며 직접 설정합니다. **Cross-chat awareness**(채팅방 인지)는 따로 동작하는 토글로, 캐릭터가 자신이 등장하는 다른 Conversation 채팅을 기억하게 합니다.

## 연결의 작동 방식

연결은 Conversation 하나를 Roleplay 또는 Game 채팅 하나와 이어 줍니다. 각 채팅은 한 번에 연결을 하나만 가질 수 있습니다.

- Conversation은 연결된 이야기 채팅의 최근 메시지와 World State 트래커의 현재 장면(위치, 시간, 날짜, 날씨)을 매 턴 자동으로 읽습니다. Roleplay에서는 [이야기 세부 정보](#story-details)가 캐릭터 정보도 더하며 두 정보 모두 끌 수 있습니다.
- 반대 방향으로는 캐릭터가 아래에서 설명하는 명령으로 정보를 전달합니다. 연결이 Roleplay 이야기의 일부이면 새 문자도 이야기에 합류합니다. 그 외에는 이야기 채팅이 Conversation을 읽지 않습니다.

## Conversation을 Roleplay나 Game 채팅에 연결하기

시작하기 전에: 두 채팅을 모두 준비해 두세요. [채팅 목록 관리](managing-chats.md)를 참고하세요.

1. Conversation 채팅을 열고 **Chat settings**를 여세요. [채팅 설정 개요](chat-settings.md)를 참고하세요.
2. **Connected chats** 섹션을 여세요.
3. **Link to Roleplay or Game**(롤플레이 또는 게임에 연결)을 클릭하세요.
4. 선택 창에서 채팅을 검색한 다음 클릭하세요.

이제 섹션에 연결된 채팅의 이름과 모드가 작은 연결 해제 버튼과 함께 표시됩니다. 이름을 클릭하면 그 채팅이 열립니다. Roleplay에서는 [Conversation의 용도](#out-of-character-or-part-of-the-story)도 묻습니다.

작동하지 않는 경우: 선택 창에는 아직 연결되지 않은 채팅만 나타납니다. 먼저 다른 채팅의 연결을 해제하세요.

Roleplay나 Game 채팅에서 시작하려면 그 채팅의 **Chat settings → Connected chats**를 열고 **Link to Conversation**(대화 연결)을 클릭한 다음 Conversation을 고르세요.

### 연결 해제하기

**Chat settings → Connected chats**를 열고 **Disconnect**(연결 해제)라는 라벨이 붙은 연결 해제 버튼을 클릭하세요. 그러면 그 연결에 딸린 대기 중인 영향 지시와 저장된 노트도 함께 지워집니다. 채팅을 삭제해도 연결이 해제됩니다.

## 이야기 밖 대화 또는 이야기의 일부

연결된 채팅 아래에서 **Connected chats**는 **The Conversation is**를 묻습니다. 두 채팅의 설정에 같은 선택이 표시되므로 어느 쪽에서든 바꿀 수 있습니다.

- **Out of character**: 롤플레이 밖에서 롤플레이에 대해 대화합니다. 이야기와 Conversation은 분리됩니다. 그곳에 쓴 내용은 이야기의 일부가 아니며 캐릭터와 주고받는 문자는 개인 채팅으로 갑니다. 새 연결은 이 방식으로 시작합니다.
- **Part of the story**: 롤플레이 안에서 캐릭터와 Conversation으로 문자를 주고받습니다. [연결이 이야기의 일부인 경우](#when-the-link-is-part-of-the-story)를 참고하세요.

언제든 전환할 수 있습니다. Conversation이 이야기 밖 대화였을 때 나눈 내용은 전환 후에도 이야기 밖에 남습니다.

다르게 시작하거나 선택할 수 없는 연결도 있습니다.

- 개인 채팅을 그 채팅을 연 Roleplay에 연결하면 이미 이야기의 일부였으므로 그대로 유지됩니다.
- 이 선택이 생기기 전의 연결은 이전 방식으로 작동합니다. **Follow roleplay time**이나 **Allow character DMs**가 켜져 있었다면 이야기의 일부이고, 아니면 이야기 밖 대화입니다. 그런 연결이 현재 이야기 밖 대화라면 이야기에서 보낸 문자는 더 이상 그곳에 도착하지 않습니다.
- Game 연결이나 진행 중인 장면에는 이 선택이 없습니다.

## 함께 보낸 시간

**Time together**는 Roleplay나 Game에 연결된 Conversation의 **Connected chats** 섹션에 있는 토글입니다. Roleplay가 연 개인 채팅에도 표시되며, 이때는 해당 Roleplay의 시간을 계산합니다. 기본값은 꺼짐이며 이전 이름은 **Follow roleplay time**이었습니다.

켜면 연결된 채팅에서 캐릭터와 보낸 시간이 Conversation에서 함께 보낸 시간으로 계산됩니다.

- 연결된 채팅을 진행하는 동안 자율 메시지는 기다립니다. 그곳의 새 턴은 Conversation에서 답한 것처럼 진행 중인 후속 메시지 연속 전송을 끝냅니다. 타이밍, 대기 시간, 일일 제한은 그대로입니다.
- 자율 메시지는 더 이상 캐릭터에게 사용자가 조용하거나 자리를 비웠다고 알리지 않습니다.
- 상태 카드의 **Last contact**(마지막 연락)는 연결된 채팅의 캐릭터 메시지도 계산합니다.

Conversation이 이야기 밖 대화든 이야기의 일부든 똑같이 작동합니다.

## 연결이 이야기의 일부인 경우

이때 Conversation은 이야기 밖에서 이야기에 대해 나누는 대화가 아니라 이야기 속 캐릭터와 주고받는 문자 메시지입니다.

- Roleplay는 Conversation이 전달하는 내용을 이야기 밖 노트가 아니라 캐릭터가 알고 있는 문자 메시지로 받습니다.
- Roleplay는 더 이상 캐릭터에게 `<ooc>` 태그를 제공하지 않습니다.
- Roleplay에서 보낸 DM, 즉 내레이터의 DM이나 직접 보낸 `/dm`은 두 채팅을 한동안 묶어 줍니다. 최대 8라운드 동안 지속되며, 한 라운드는 내 메시지와 그에 대한 답변들입니다. 채팅이 `[influence]`로 내용을 전달하거나 Roleplay에 다시 글을 쓰면 2라운드 뒤에 끝납니다. 이후 `[influence]`를 보낼 때마다 다시 2라운드가 주어지지만 총 8라운드를 넘지 않습니다. 다음 DM을 보내면 새로 시작합니다.
- 그동안 Conversation의 캐릭터는 이야기의 시간을 따릅니다. Roleplay의 World State 트래커에 있는 시간과 날짜 또는 최근 메시지에 나온 시간을 사용합니다. 실제 시계와 캐릭터의 오늘 스케줄은 프롬프트에서 제외됩니다. 스케줄상 바쁘거나 오프라인인 캐릭터도 기다리지 않고 답합니다. 직접 설정한 상태는 여전히 적용됩니다. 이후에는 시계와 스케줄이 돌아옵니다. 채팅의 메시지 시간, 접속 상태, 자율 메시지는 항상 실제 시간을 따릅니다.
- Conversation 상단의 캐릭터 이름 옆 시계는 다음 메시지가 이야기 시간을 따른다는 뜻입니다. 이름을 선택하면 그곳의 시간과 남은 라운드 수를 볼 수 있습니다.
- 그동안 주고받은 문자는 다음 Roleplay 턴에 **Texts with** 카드로 기록에 합류합니다. 이후에 나눈 대화는 Conversation에 남습니다. [문자가 이야기에 합류하는 방식](#texts-join-the-story)을 참고하세요.
- Conversation의 캐릭터는 자신의 문자가 이야기의 일부라는 안내를 받고, 중요한 내용을 `[influence]`로 전달하도록 권장받습니다.

Roleplay가 연 개인 채팅([이야기에서 캐릭터에게 문자 보내기](#text-a-character-from-the-story) 참고)은 항상 이야기의 일부로 취급됩니다.

## 상대 채팅이 아는 내용

연결된 Conversation이나 Roleplay에서 연 개인 채팅은 답변 전에 Roleplay의 마지막 20개 메시지를 읽습니다. 내레이터가 보낸 문자가 포함된 서술과 카드에 해당하는 "Ylli가 Raven에게 개인 문자를 보냈습니다" 같은 문장을 사건으로 읽습니다. 이야기 서술은 이런 모든 채팅에 전달됩니다. 문자, 답변, 전달된 내용은 그 채팅의 캐릭터 중 누군가가 보내거나 받은 경우에만 전달되므로 Raven에게 보낸 개인 문자는 Raven이 없는 그룹 채팅에 나타나지 않습니다. **Peek Prompt**는 답변이 받는 것과 같은 텍스트를 표시합니다.

### 이야기 세부 정보

**Story details**는 연결된 두 채팅과 Roleplay가 연 개인 채팅의 **Connected Chats** 섹션에 있는 토글입니다. 기본값은 켜짐입니다. 켜져 있으면 Conversation은 항상 다음을 압니다.

- **장면**: Roleplay의 World State 트래커에 있는 장소, 시간, 날짜, 날씨입니다.
- **캐릭터**: Roleplay의 [Character Tracker](../agents/built-in-agents.md#character-tracker)가 마지막으로 저장한 기분, 복장, 현재 장면에 있는지 여부와 위치입니다. 장면에 없는 캐릭터는 이야기에서 마지막으로 등장한 장소와 시간을 알려 줍니다.
- **생각과 목표.** 캐릭터 한 명과의 채팅이나 각자 따로 답하는 그룹(**Individual**)에서는 캐릭터가 자신의 것만 받습니다. **Merged** 그룹에서는 모두를 위한 답변 하나를 쓰므로 이름과 함께 모두의 정보를 받습니다. 내 메시지를 재생성할 때는 누구의 정보도 프롬프트에 들어가지 않습니다.

이야기 밖 Conversation에서는 이 정보 모두가 이야기 속 정보로 표시됩니다. 캐릭터는 자신이 연기하는 인물이 그곳에서 무엇을 입고 느끼고 생각하는지 압니다.

끄면 Conversation은 이 정보를 전혀 받지 않으며, 나중에 다른 Roleplay에 연결해도 마찬가지입니다. Roleplay에서 일어난 사건과 DM에 답하는 동안의 이야기 시간은 계속 전달됩니다.

목표는 캐릭터 트래커 카드의 **Goal** 또는 **Goals**라는 사용자 지정 필드에서 가져옵니다. 장소와 시간에는 World State 트래커가 필요합니다.

Conversation에서 트래커를 실행하지 않으며 추가 요청 비용도 없습니다. 트래커 카드에서 숨기거나 Character Tracker 설정에서 끈 필드는 제외됩니다. Roleplay에서 Character Tracker가 꺼져 있으면 Conversation은 장면만 받습니다. Game 연결에는 이 토글이 없습니다.

## Cross-chat awareness

**Cross-chat awareness**는 Conversation의 **Connected chats** 섹션에 있는 토글입니다. 설명 문구는 "Characters know what happens in their other chats"입니다. 한 캐릭터가 Conversation 채팅 여러 개에 등장하면, 그 캐릭터는 다른 채팅에서 있었던 일을 기억하고 언급할 수 있습니다. Marinara는 이런 채팅을 공통 사용자가 아니라 공통 캐릭터를 기준으로 찾습니다. 기본값은 켜짐이며 연결이 필요 없습니다.

각 줄에는 발언자가 표시됩니다. Merged 그룹 채팅의 답변은 캐릭터별 한 줄로 나뉘고, Roleplay의 **From** 카드는 이야기에서 말한 내용으로, 답변이 `[influence]`로 전달한 것은 전달된 내용으로 읽힙니다. 캐릭터에게 숨긴 메시지는 다른 채팅에서도 그 캐릭터에게 숨겨집니다.

## 연결을 통해 정보 주고받기

캐릭터는 메시지 안에 이런 명령을 쓰고, Marinara는 표시되는 텍스트에서 이를 제거합니다. 직접 할 일은 없습니다. 두 채팅은 이 명령으로 서로 소통합니다. 이전 `<influence>`와 `<note>` 태그도 계속 작동합니다.

| 명령 | 하는 일 |
| --- | --- |
| `[influence]` | Conversation에서 연결된 이야기 채팅으로, 또는 개인 채팅에서 그 채팅을 연 Roleplay로 보내는 일회성 방향 지시입니다. 다음 이야기 답변이 사용합니다. Roleplay는 그 답변의 기록에 보관하므로 이후 턴도 내용을 알며, 연결이 이야기의 일부라면 개인 문자에서 왔는지 그룹 채팅에서 왔는지도 압니다. 답변을 재생성하면 다시 사용하며, 답변이 실패하면 다음 답변으로 넘깁니다. Game은 다음 답변이 시작할 때 한 번 사용합니다. |
| `[note]` | Conversation이나 개인 채팅의 지속되는 사실 하나를 이야기 채팅에 저장합니다. 지울 때까지 이야기 채팅의 프롬프트에 매 턴 남아 있습니다. |
| `<ooc>` | Roleplay 캐릭터가 이야기 밖으로 나와 연결된 Conversation에 답하게 합니다. Marinara가 그 내용을 그곳에 올립니다. |

### 문자가 이야기에 합류하는 방식

연결이 이야기의 일부일 때와 Roleplay가 연 모든 개인 채팅에서는 DM 뒤에 이어지는 문자가 [두 채팅이 묶여 있는 동안](#when-the-link-is-part-of-the-story) 그 이야기에서 일어난 일로 취급됩니다. 다음 Roleplay 턴은 먼저 새 문자를 기록에 추가합니다.

- 채팅마다 내 메시지 위에 카드 하나가 생깁니다. **Texts with Raven**, 개인 채팅이면 **Private texts with Raven**, 그룹이면 **Texts in**과 채팅 이름입니다. 여러 채팅에서 기다리는 문자가 한꺼번에 도착합니다. 내레이터는 문자를 그대로 읽으며 요약과 기억도 다른 이야기처럼 포함합니다. 추가 모델 요청은 필요 없습니다.
- 카드는 마지막 턴 이후의 최신 메시지 20개를 담으며 생략한 이전 메시지 수를 표시합니다. 긴 메시지는 줄입니다.
- 다른 대화는 원래 채팅에 남습니다. 캐릭터가 그 내용에서 `[influence]`로 무언가를 전달하면 내 메시지와 그에 대한 답변만 함께 전달됩니다. 내 메시지와 그 답변 사이에 Roleplay 턴을 진행했어도 작동합니다.
- 처음에는 Roleplay의 마지막 답변보다 새 문자의 내용만 추가하므로 오래된 채팅이 이야기를 채우지 않습니다.
- 이미 이야기에 표시된 문자, 즉 내레이터가 보낸 DM, `/dm`으로 보낸 문자, 그에 대한 **Text from** 답변은 다시 추가되지 않습니다. AI나 Roleplay 캐릭터 중 한 명에게 숨긴 메시지는 제외됩니다.
- 카드는 당시의 문자를 보관합니다. 나중에 채팅에서 메시지를 편집하거나 삭제해도 바뀌지 않습니다. 카드를 삭제할 수 있으며, 그 문자는 다시 돌아오지 않습니다.
- 답변을 재생성하거나 이어 쓰면 아무것도 추가하지 않습니다. 새 문자는 다음 턴을 기다립니다. 장면과 호스팅된 방에는 카드가 생기지 않습니다.

이야기 밖 연결은 이야기에 문자를 추가하지 않습니다.

### 연결을 통해 전달된 내용 보기

한 채팅에서 다른 채팅으로 보낸 내용은 카드에 표시됩니다. 각 카드에는 상대 채팅으로 가는 **Open chat**(채팅 열기) 버튼이 있고, 긴 내용에는 **Show all**(모두 보기)이 있습니다. 상대 채팅이 삭제되어도 카드는 버튼 없이 기록으로 남습니다.

- Roleplay 답변의 **Text from Raven**: 내레이터가 보낸 DM이며, 이야기에서 작성한 위치에 Raven의 사진과 함께 표시됩니다. 그룹이면 채팅 이름을 표시하고(**Text from Raven in GalChat**), 개인 채팅으로 보냈으면 **Private text from Raven**으로 표시합니다.
- Conversation의 DM 위에 있는 **From**과 Roleplay 이름: 그 DM이 답하는 Roleplay 메시지입니다.
- Conversation 답변 아래의 **Passed to**와 Roleplay 이름: 그 답변이 `[influence]`로 전달한 내용입니다.
- 문자를 보낸 Roleplay의 **You texted Raven**: **Text a character**나 `/dm`으로 이야기에서 보낸 문자입니다. 개인 채팅이면 **privately**를 표시하고, 아니면 보낸 채팅의 이름을 표시합니다.
- Roleplay에서 내 문자 뒤에 있는 **Text from Raven**: 같은 방식의 제목을 가진 Raven의 첫 답변입니다. 그 답변을 재생성하면 카드가 갱신됩니다.
- Conversation에서 그 문자 위에 있는 **Texted from**과 Roleplay 이름: 문자를 보낸 곳이며 **Open chat**으로 돌아갈 수 있습니다.
- Roleplay에서 내레이터의 마지막 답변 바로 뒤에 있는 **From your texts with Raven**: Conversation이 전달한 내용입니다. Merged 그룹 채팅에서는 답한 캐릭터 대신 채팅 이름을 표시합니다. 보내는 즉시 나타납니다. 다음 Roleplay 답변은 이를 사용합니다.
- Roleplay에서 내 메시지 위에 있는 **Texts with Raven**: 해당 채팅의 새 문자입니다. [문자가 이야기에 합류하는 방식](#texts-join-the-story)을 참고하세요.

### 이야기에서 캐릭터에게 문자 보내기

Roleplay를 떠나지 않고 캐릭터에게 문자를 보내려면 메시지 상자 옆의 더하기 메뉴에서 **Text a character**를 고르거나 `/dm`을 입력하세요. 받을 캐릭터를 고르고 내용을 쓰세요. 연결된 Conversation이 있으면 목록 맨 위에 **Everyone in the linked chat**도 표시됩니다. 문자는 일반 메시지처럼 들어가고 그룹이 평소처럼 답합니다. 연결된 채팅에 캐릭터가 여러 명일 때 한 명을 고르면 문자 앞에 `@Name`이 붙어 그 캐릭터가 답합니다. **Send to**에서 **Linked chat**이나 **Private chat**을 고를 수 있습니다. 연결된 Conversation이 없거나 해당 캐릭터가 그곳에 없으면 그 캐릭터와의 개인 채팅으로 보내며, 처음에는 Marinara가 채팅을 만듭니다.

연결된 Conversation이 [이야기 밖 대화](#out-of-character-or-part-of-the-story)라면 한 캐릭터에게 보내는 문자는 항상 개인 채팅으로 가며 **Send to**가 없습니다. 이때 **Everyone in the linked chat**에 보내는 문자는 일반적인 이야기 밖 메시지입니다. 그룹은 그곳에서 평소처럼 답하고 Roleplay에는 카드가 표시되지 않으며 내레이터도 읽지 않습니다.

그 외의 모든 문자는 다음과 같이 처리됩니다.

- 문자는 해당 채팅에 내 메시지로 도착하며, Roleplay 이름과 이야기의 현재 상황이 담긴 **From** 카드 아래에 표시됩니다.
- 캐릭터는 스케줄상 바쁘거나 오프라인이어도 즉시 답합니다. 이야기는 자체 시간을 따르므로 답변에서는 캐릭터의 실제 시간 스케줄과 그에 따른 상태를 제외합니다. `/status`로 직접 **Offline**(오프라인)으로 설정해도 휴대폰을 확인한 것처럼 답합니다. 그룹 Conversation에서는 `@Name`이 그룹에 대상을 알려 주므로 고른 캐릭터가 답합니다. **Everyone in the linked chat**으로 보낸 문자에는 평소의 발언자들이 답합니다.
- Roleplay는 답하지 않습니다. **You texted** 카드를 표시하고, 내레이터는 다음 턴에 문자를 읽습니다.
- 캐릭터의 첫 답변은 **Text from** 카드로 Roleplay에 돌아옵니다. 그때까지 내레이터는 다음 두 답변에서 캐릭터가 아직 답하지 않았다는 안내를 받아 직접 답변을 쓰지 않습니다.
- 개인 채팅은 연결된 Conversation처럼 Roleplay의 최근 메시지와 장면을 읽습니다. 캐릭터는 `[influence]`와 `[note]`로 그 Roleplay에만 내용을 되돌려 보낼 수 있으며 연결된 채팅과 같은 카드를 사용합니다. 이후의 문자는 다음 턴에 이야기에 합류합니다.
- **You texted** 카드를 삭제하면 채팅의 문자도 삭제되고, 문자를 삭제하면 카드도 삭제됩니다. 캐릭터의 답변과 **From** 카드는 남지만 답변의 **Text from** 카드도 삭제됩니다. 답변을 삭제하면 그 **Text from** 카드도 삭제되지만, 그 카드를 삭제해도 답변은 남습니다.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

`group`은 캐릭터를 고르지 않고 연결된 채팅의 모두에게 문자를 보냅니다. 해당 채팅이 이야기 밖 대화라면 그곳의 일반 메시지이며 이야기의 일부가 아닙니다.

### Conversation notes

저장된 `[note]` 사실은 이야기 채팅의 **Chat settings**에 있는 **Conversation notes**(대화 노트) 섹션에 나타납니다. 노트마다 삭제 버튼이 있습니다. **Clear all notes**(모든 노트 지우기)는 확인을 거친 뒤 노트를 모두 지우며, 지운 뒤에는 되돌릴 수 없습니다. 노트가 없으면 섹션에 `[note]`로 저장한 노트가 이곳에 표시된다는 안내가 나옵니다.

<a id="switching-between-connected-chats"></a>

## 연결된 채팅 사이 전환하기

연결이 있으면 두 채팅 모두에 양방향 화살표 아이콘의 **Connected chat**(연결된 채팅) 버튼이 나타납니다. 컴퓨터에서는 처음에 오른쪽 위에 있으며, 끌어서 옮길 수 있습니다. 휴대폰의 클래식 레이아웃에서는 **Chat tools**(채팅 도구) 점 세 개 메뉴를 열고 **Connected chat**을 연 다음, **Switch to**와 상대 채팅 이름으로 된 항목을 고르세요.

이 컨트롤을 Chat settings 안에 두려면 **Put back in Chat settings**(채팅 설정에 되돌려 놓기)를 선택하세요. 그러면 별도의 **Connected chat** 섹션으로 표시됩니다. 다시 별도 창으로 꺼내려면 그 섹션의 별도 창 버튼을 사용하세요.

## 이 섹션의 다른 컨트롤

- **Discord webhook URL**: 라벨 없이 `https://discord.com/api/webhooks/`로 시작하는 플레이스홀더만 있는 입력란입니다. 웹훅 URL을 붙여 넣으면 채팅의 메시지가 Discord 채널로 미러링됩니다. 이 기능에는 별도의 가이드가 있습니다.
- **Allow Noodle references**(Noodle 참조 허용): Noodle 타임라인이 이 채팅의 최근 메시지를 가져올 수 있게 합니다. 기본값은 꺼짐이며 Noodle이 설치되어 있을 때만 나타납니다.
- Roleplay의 **Allow character DMs**(캐릭터 DM 허용): Roleplay 캐릭터가 이야기 안에서 나와의 새 Conversation DM을 열 수 있게 합니다. 기본값은 꺼짐이며 연결이 없어도 동작합니다. Roleplay가 이야기의 일부인 Conversation에 연결되어 있고 해당 캐릭터가 그곳에 있으면 메시지는 그곳에 도착합니다. 다른 캐릭터들은 개인 채팅으로 문자를 보냅니다. 메시지 위의 **From** 카드에는 Roleplay 이름과 DM이 답하는 Roleplay 메시지가 표시됩니다. 캐릭터는 이 카드를 사용자가 DM에 쓴 내용이 아니라 이야기의 컨텍스트로 읽습니다. Roleplay 답변에는 DM을 보낸 위치에 **Text from** 카드가 표시되고, 내레이터는 이후 턴에도 이를 기억합니다. 내레이터는 연결된 채팅 대신 해당 캐릭터와의 개인 채팅으로 DM을 보낼 수도 있습니다.

캐릭터의 DM에 답하는 동안 Conversation은 이것이 문자 대화이며 그 캐릭터를 직접 만나는 일은 Roleplay에서 이어진다는 안내를 받습니다. `[influence]` 명령이 켜져 있으면 `[scene]`으로 장면을 시작하는 대신 문자에서 나온 내용을 그 명령으로 전달합니다. 같은 채팅의 다른 캐릭터와 세운 계획은 여전히 장면을 시작할 수 있습니다.
