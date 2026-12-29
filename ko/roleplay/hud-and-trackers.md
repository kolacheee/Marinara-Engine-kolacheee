# Roleplay HUD와 트래커

HUD(heads-up display)는 Roleplay(롤플레이) 채팅에서 이야기의 실시간 세부 정보를 보여 줍니다. 시간, 날씨, 등장 캐릭터, 내 능력치, 소지품, 퀘스트입니다. 어떤 값이든 직접 고칠 수 있고, 값을 잠가 AI가 더 이상 바꾸지 못하게 하거나, 필요할 때 트래커를 다시 실행할 수 있습니다.

값은 트래커 에이전트가 만들어 냅니다. 에이전트는 답변과 나란히 실행되는 보조 기능입니다. 트래커 에이전트는 이야기를 지켜보다가 메시지마다 HUD의 한 부분을 갱신합니다. 위젯은 해당 에이전트나 같은 트래커를 갱신하는 [사용자 지정 에이전트](../agents/custom-agents.md)가 그 채팅에서 켜져 있을 때만 나타납니다.

## HUD 켜기

트래커 에이전트는 다운로드해서 쓰므로 새로 설치한 앱에는 아직 없습니다.

가장 빠른 방법은 **Add a basic HUD**(기본 HUD 추가)입니다. 비어 있는 Tracker panel과 **Chat settings → Agents**(채팅 설정 → 에이전트)의 **Enable agents**(에이전트 활성화) 아래에 있습니다. 채팅에서 **World State**와 **Character Tracker**를 켜서 장소, 시간, 날씨, 등장인물을 표시합니다. 아직 설치되지 않았다면 다운로드 전에 Marinara가 확인을 묻습니다. 다음 답변이 끝나면 HUD에 내용이 표시됩니다.

에이전트를 직접 고르려면 다음과 같이 하세요.

1. 에이전트를 한 번 받으세요. **Library → Agents**(라이브러리 → 에이전트)를 열고 **World State**와 원하는 **Persona Stats**, **Character Tracker**, **Quest Tracker**를 찾아 설치하세요. Chat settings의 **Agents**(에이전트) 아래에 있는 **Browse agents**(에이전트 둘러보기) 버튼으로도 같은 곳을 열 수 있습니다.
2. 오른쪽 위의 **Chat settings**(채팅 설정)를 여세요.
3. **Agents**로 이동해 **Enable agents**를 켜세요. **Quick**(빠른 설정) 보기의 **Agents** 스위치도 같은 역할을 합니다.
4. 스위치 아래 목록에서 에이전트를 추가하세요. 기본 HUD라면 먼저 **World State**를 추가하세요.
5. 메시지를 보내세요.

답변이 끝나면 **Tracker panel**(트래커 패널)이나 **Trackers**(트래커) 창에 트래커가 나타납니다(아래 참고). 어떤 에이전트가 어떤 위젯을 채우는지는 위젯 표에 정리되어 있습니다.

나중에 스위치를 찾으려면 Chat settings 위쪽의 **Find a setting**(설정 찾기)에 "tracker"를 입력하거나, 어디서든 **Ctrl+K**(Mac에서는 **⌘K**)를 누르세요.

작동하지 않는 경우: 켜진 트래커 에이전트가 없으면 Tracker panel에 "No trackers in this chat yet."(아직 이 채팅에 트래커가 없습니다.)가 표시됩니다. **Set up trackers**(트래커 설정) 버튼을 누르면 **Chat settings**의 **Agents**가 열립니다. **Enable agents**가 켜져 있고 트래커 에이전트가 하나 이상 추가되어 있는지 확인하세요.

## HUD가 나타나는 곳

**Tracker panel** 스위치는 트래커가 표시될 위치를 정합니다. **Chat settings**의 세 곳에 있으며 모두 같은 스위치입니다.

- Chat settings 제목 표시줄의 주사위 버튼(고정된 창이나 떠 있는 창 모두),
- **Quick** 보기에서 **Agents**와 **Translate**(번역) 옆에 있는 **Tracker panel** 스위치,
- **Agents → Trackers control**(에이전트 → 트래커 제어) 위쪽의 **Tracker panel** 행입니다.

휴대폰이나 세로로 든 태블릿에서는 Tracker panel을 켜든 끄든 상단 바 아래의 얇은 장면 막대에 장면의 장소, 시간, 등장인물이 표시됩니다. 탭하면 Tracker 시트가 열립니다. 시트는 대화 상자처럼 채팅을 덮습니다. 손잡이를 위로 끌면 전체 화면으로 펼쳐지고, 바깥을 탭하거나 **Esc**를 누르거나 **X**를 탭하면 닫힙니다.

컴퓨터와 가로로 든 iPad에서는 다음과 같이 표시됩니다.

- Tracker panel을 켜면 메시지 옆의 측면 패널로 표시됩니다. [Tracker panel](#the-tracker-panel)을 참고하세요.
- Tracker panel을 끄면 트래커가 이동 가능한 **Trackers** 창에 표시됩니다. [Trackers 창](#the-trackers-window)을 참고하세요.

휴대폰의 클래식 레이아웃에서는 대신 이동 가능한 **World State**와 **Player & Tracker**(플레이어 및 트래커) 버튼이 트래커입니다. 버튼을 탭하면 패널이 열리고, **X**를 탭하면 닫힙니다. World State에 정보가 생기면 그 버튼에 위치, 날짜, 시간, 날씨, 온도를 담은 작은 배너가 표시됩니다. 버튼은 원하는 곳으로 끌어 옮기세요. 채팅이 버튼 위치를 기억합니다. 버튼은 **Settings → Appearance → Chat buttons & windows**(설정 → 모양 → 채팅 버튼 및 창)의 **Chat widget style**(채팅 위젯 스타일)을 따릅니다.

트래커가 아직 채우지 않은 값은 **Not set yet**(아직 설정되지 않음)으로 표시됩니다. 클릭하면 직접 입력할 수 있습니다.

<a id="the-hud-widgets"></a>

## HUD 위젯

| 위젯 | 필요한 에이전트 | 표시 내용 |
| --- | --- | --- |
| **World State**(세계 상태) | World State | 장소, 날짜, 시간, 날씨, 온도, 그리고 직접 만든 세계 필드 |
| **Persona Stats**(페르소나 스탯) | Persona Stats | 내 페르소나의 상태 막대와 상태 문구. 켜 두면 RPG 자원, 복장과 사용자 지정 필드도 표시됩니다. |
| **Present Characters**(등장 캐릭터) | Character Tracker | 장면에 있는 캐릭터와 그 기분, 겉모습, 사용자 지정 필드 |
| **Inventory**(인벤토리) | Persona Stats | 지니고 있는 물품과 수량 |
| **Inventory Tracker**(인벤토리 트래커) | Inventory Tracker | 화폐, 착용 중인 장비, 지니고 다니는 물품을 나눈 목록 |
| **Active Quests**(진행 중인 퀘스트) | Quest Tracker | 현재 목표 |
| **Custom Tracker**(커스텀 트래커) | Custom Tracker | 카운터나 화폐처럼 직접 이름을 붙인 필드 |

**Inventory** 위젯은 **Persona Stats** 에이전트가 채우므로, 그 에이전트를 켜면 두 위젯이 함께 나옵니다. **Inventory Tracker**는 별개입니다. 항목을 **Currencies**(화폐), **Equipped**(장착됨), **Inventory** 세 그룹으로 정리하며, 착용 중인 장비를 두 번 나열하지 않습니다.

항목은 저마다 작고 둥근 태그 모양으로 표시됩니다. 수량은 2 이상일 때만 `×4`처럼 표시됩니다. 수량이 1인 항목을 바꾸려면 추가 모드나 잠금 모드를 켜세요. 둘 다 모든 항목에 수량 조절 칸을 표시합니다. 추가 모드는 Tracker panel 머리글의 **Edit trackers**(트래커 편집) 아래에 있는 **Add**(추가), 또는 Trackers 창의 Inventory에 있는 **Edit trackers**(연필)입니다. [잠금 모드](#lock-mode)는 아래에서 설명합니다.

[사용자 지정 에이전트](../agents/custom-agents.md#what-a-tracker-agent-may-return)는 표에 있는 에이전트 없이도 위젯을 표시할 수 있습니다. 어떤 위젯인지는 **Result Type**(결과 유형)이 정합니다. **Game State**는 **World State**를 표시합니다. **Persona Stats**, **Character Tracker**, **Inventory Tracker**, **Custom Tracker**는 같은 이름의 에이전트가 쓰는 위젯을 표시합니다.

**Present Characters**는 캐릭터 이모지를 최대 3개까지 보여 주고 나머지는 "+N"으로 셉니다. **Inventory**와 **Custom Tracker**는 항목을 하나씩 번갈아 보여 줍니다.

## 트래커 값 수정하기

모든 필드를 수정할 수 있으므로 AI가 잘못 적은 값을 바로잡을 수 있습니다. 수정한 내용은 곧바로 저장됩니다. 다음 답변은 수정한 값에서 시작하며, 값을 수정한 답변을 재생성하거나 스와이프할 때도 마찬가지입니다.

1. 트래커를 여세요. 휴대폰에서는 버튼을 탭하고, 컴퓨터에서는 Tracker panel이나 Trackers 창에서 해당 섹션을 여세요.
2. 값을 클릭하고 새 값을 입력하세요.

- **World State**: **Location**(장소), **Date**(날짜), **Time**(시간), **Weather**(날씨), **Temperature**(온도), 그리고 사용자 지정 세계 필드.
- **Persona Stats**: **Status**(상태) 문구, 그리고 현재 값과 최대 값을 가진 이름 붙은 막대. 막대를 추가하거나 삭제할 수 있습니다. 에이전트에서 해당 **Persona fields**를 켜면 막대 아래에 **Outfit**(복장) 문구, 사용자 지정 필드, HP와 MP 같은 RPG 자원도 표시됩니다. 막대처럼 수정하고 잠그세요. 자원과 사용자 지정 필드 이름은 페르소나와 에이전트 설정에서 가져옵니다.
- **Present Characters**: 캐릭터를 추가하거나 삭제하세요. 캐릭터마다 이모지, 이름, **Mood**(기분), **Look**(외형), **Outfit**(복장), **Thinks**(생각, 속마음), 사용자 지정 필드를 수정합니다. 캐릭터마다 아바타를 업로드할 수 있습니다. **Auto**(자동) 버튼은 "Auto-generate avatars"(아바타 자동 생성)를 켜거나 끕니다.
- **Inventory**: 물품을 추가하거나 삭제하세요. 이름과 수량을 수정합니다.
- **Inventory Tracker**: **Currencies**, **Equipped**, **Inventory** 아래에서 항목을 추가하거나 삭제하세요. 물품을 다른 그룹으로 옮기려면 삭제한 뒤 그 그룹에 추가하세요.
- **Active Quests**: 퀘스트를 추가하거나 삭제하세요. 퀘스트마다 체크박스가 달린 목표가 있습니다.
- **Custom Tracker**: 이름과 값 필드를 추가, 삭제, 수정하세요.

여러 값을 한꺼번에 고치려면 [State Editor](#the-state-editor)를 사용하세요.

<a id="lock-mode"></a>

## 잠금 모드

트래커 에이전트는 턴이 끝날 때마다 HUD 값을 덮어씁니다. 잠금 모드를 쓰면 값을 보호할 수 있습니다. 다음 자동 실행은 잠긴 필드를 바꾸지 않습니다. AI가 값을 계속 잘못 바꿀 때 잠금 모드를 쓰세요.

1. 트래커를 여세요.
2. 트래커 위쪽의 잠금 토글을 클릭하세요(툴팁 **Enter lock mode**(잠금 모드 시작)). 수정 가능한 값마다 옆에 작은 잠금 버튼이 나타납니다.
3. 값 옆의 잠금 버튼을 클릭하세요(툴팁 **Lock field**(필드 잠금)). 잠긴 필드에는 표시가 붙습니다.

잠금을 풀려면 같은 버튼을 다시 클릭하세요(**Unlock field**(필드 잠금 해제)). 잠금 모드에서 나가려면 위쪽 토글을 다시 클릭하세요(**Exit lock mode**(잠금 모드 종료)). 잠금 모드는 HUD 전체에 함께 적용되므로, 트래커 한 곳에서 켜면 모든 곳에 잠금 버튼이 나타납니다.

휴대폰이나 세로로 든 태블릿에서는 트래커에 잠금 토글이 없습니다. 장면 표시줄을 탭해 Tracker 시트를 열고 **Edit trackers**(연필)를 탭한 다음 도구 모음(**Hide**, **Lock**, **Add**, **Delete**)에서 **Lock**을 탭하세요. 값의 자물쇠를 탭하면 잠기며, 마치면 **Done**을 탭하세요. 컴퓨터의 Tracker panel에서도 **Edit trackers** → **Lock** 경로가 같습니다.

잠금은 트래커를 수정하는 [사용자 지정 에이전트](../agents/custom-agents.md#what-a-tracker-agent-may-return)에도 적용됩니다.

트래커가 이미 어떤 인물을 조연으로 올려 두었을 수 있습니다. 그 인물의 캐릭터 카드를 채팅에 추가하면, 다음 트래커 실행 때 해당 항목이 그 카드에 연결되며 항목의 잠금 상태와 숨긴 필드는 유지됩니다. 카드에는 자체 초상화가 유지됩니다. 카드의 **Other names**(다른 이름)에 짧은 이름을 넣어 두면 그 이름으로 카드와 연결되며, 트래커에는 이야기에서 쓰는 이름이 계속 표시됩니다.

## 트래커 다시 실행하기

다음 메시지를 기다리지 않고 트래커를 바로 갱신하려면 트래커 안의 원형 화살표 버튼을 클릭하세요. 가장 최근 턴에 대해 그 트래커만 다시 실행합니다. 툴팁에는 **Re-run world state tracker only**(월드 트래커만 재실행)처럼 트래커 이름이 들어갑니다. 사용자 지정 에이전트만 갱신하는 트래커에는 이 버튼이 없습니다.

요청할 때만 트래커가 실행되게 하려면 **Chat settings → Agents → Trackers control**(채팅 설정 → 에이전트 → 트래커 제어)을 열고 **Individual tracker schedule**(개별 트래커 스케줄)에서 그 트래커를 켜세요. 수동 트래커는 답변마다 실행되지 않습니다.

수동 트래커가 하나라도 있으면 새로고침 버튼이 나타납니다. 휴대폰에서는 HUD 줄에, 컴퓨터에서는 Trackers 창 제목 옆에 있습니다. 이 버튼을 클릭하면 현재 턴에 대해 수동 트래커를 실행합니다.

모든 트래커를 다시 실행하고, 실패한 에이전트를 재시도하고, **Clear Trackers**(트래커 비우기)를 쓰는 곳은 **Agent activity**(에이전트 활동)입니다. [에이전트 활동](getting-started.md#agent-activity)을 참고하세요.

> **경고:** **Clear Trackers**는 그 채팅에서 기록한 세계 상태를 모두 지우며 되돌릴 수 없습니다.

<a id="the-trackers-window"></a>

## Trackers 창

컴퓨터에서는 Tracker panel이 꺼져 있으면 트래커가 **Trackers** 창을 씁니다. 창 옆에 메시지 너비가 560픽셀 이상 남으면 메시지 왼쪽의 열에 고정되어 아무것도 가리지 않습니다(가로로 든 iPad도 같습니다). [채팅 옆에 창 고정하기](../chats/chat-settings.md#docking-windows-beside-the-chat)를 참고하세요. 작은 화면에서 사이드바와 Chat settings를 모두 연 경우처럼 공간이 부족하면 떠 있는 창으로 표시됩니다. 메시지 옆에 들어가면 왼쪽에, 그렇지 않으면 채팅 왼쪽 위의 작은 **Trackers** 버튼으로 표시됩니다. 버튼을 클릭해 창을 여세요. 별도 창으로 바꾸면(**Make it a window again**을 누르거나 탭을 밖으로 끌기) 다시 고정할 때까지 계속 떠 있는 창으로 열립니다. 저장된 배치가 있는 채팅은 그 배치를 유지합니다.

제목 표시줄을 끌어 창을 옮기고 가장자리를 끌어 크기를 바꾸세요. 제목 표시줄에는 **⋯** 과 **Close**(닫기)가 있습니다. **⋯** 을 누르면 다음 메뉴가 열립니다.

- **Pin window**(창 고정): 다른 곳을 클릭해도 창을 열어 둡니다. 처음에는 고정되어 있습니다.
- **Lock window**(창 잠그기): 창 이동과 크기 변경을 막고 버튼 위치도 고정합니다. 버튼으로 창을 여는 것은 그대로 됩니다.
- **Dock on the left**(왼쪽에 고정)와 **Dock on the right**(오른쪽에 고정): [채팅 옆에 창 고정하기](../chats/chat-settings.md#docking-windows-beside-the-chat)를 참고하세요.

**Close**는 창을 이동 가능한 **Trackers** 버튼으로 줄입니다.

Chat Settings의 **Reset view**(보기 초기화)는 저장된 배치를 지웁니다. 그런 다음 Marinara는 사용할 수 있는 공간에 따라 창이나 버튼을 표시합니다.

트래커마다 접을 수 있는 섹션이 있습니다. 헤더를 클릭하면 작은 미리보기로 접히고, 다시 클릭하면 열립니다. Marinara는 어떤 섹션을 접었는지 기억합니다. 섹션 머리글에는 트래커 이름과 해당 트래커의 버튼이 있습니다. 다시 실행, 잠금, 그리고 **Present Characters**와 **Inventory Tracker**의 **Edit trackers**(연필)입니다. 컴퓨터나 가로로 든 iPad에서 트래커의 별도 창을 쓰면 각 버튼은 **⋯** 메뉴에 이름이 붙은 행으로 표시됩니다. **Edit trackers**는 추가 및 삭제 버튼을 표시하며, Inventory에서는 각 항목의 **Description**(설명)과 **Location** 필드도 표시합니다. **Done**(완료)을 클릭하면 다시 숨겨집니다.

트래커 하나를 별도 창으로 띄우려면 화살표 옆의 별도 창 버튼을 클릭하거나 제목을 Trackers 창 밖으로 끌어내세요. 새 창은 고정되지 않은 상태로 시작합니다. 계속 열어 두려면 고정하세요. **⋯** 메뉴에는 트래커 버튼([잠금 모드](#lock-mode) 포함), **Open in State Editor**(상태 편집기에서 열기), **Put back in Trackers**(트래커에 되돌려 놓기), 고정 위치 선택지, **Pin window**, **Lock window**가 있습니다. **X**를 누르면 트래커 아이콘이 있는 작은 버튼으로 줄어듭니다. **World State**는 대신 배너로 줄어들며, 휴대폰과 같은 위치, 날짜, 시간, 날씨, 기온을 보여 주므로 채팅 위쪽 가운데처럼 원하는 곳으로 끌어다 놓을 수 있습니다. 배너의 아이콘에 포인터를 올리면 값을 볼 수 있습니다. 되돌리려면 **⋯** 을 누른 뒤 **Put back in Trackers**를 클릭하거나 Trackers 창 위로 끌어다 놓으세요. 트래커의 별도 창은 트래커 높이에 맞춰 표시되며, 직접 창 크기를 바꾸기 전까지 트래커와 함께 늘어나거나 줄어듭니다. 트래커 창이나 고정된 열이 넓을수록 글자와 아이콘도 커집니다. 채팅마다 어떤 트래커를 꺼냈고 어디에 두었는지 기억합니다. 트래커를 모두 꺼내면 Trackers 창에 그 상태가 표시됩니다.

<a id="the-tracker-panel"></a>

## Tracker panel

**Tracker panel**은 같은 데이터를 보여 주는 더 큰 측면 패널입니다. 캐릭터 초상화와 속마음도 보여 줍니다.

1. **Chat settings**를 여세요.
2. 제목 표시줄의 **Tracker panel** 버튼(주사위)을 클릭하거나 **Quick** 보기에서 **Tracker panel** 스위치를 켜세요. 패널이 켜져 있는 동안 주사위가 강조됩니다.
3. 다시 클릭하면 패널이 숨겨집니다. 그러면 컴퓨터에서는 트래커가 Trackers 창에 표시됩니다.

컴퓨터에서는 패널이 채팅의 왼쪽이나 오른쪽에 고정되며, **Desktop size**(데스크톱 크기)에서 정한 너비까지 메시지 옆에 맞춰 들어갑니다. 머리글에는 **Edit trackers**(연필), **Display options**(표시 옵션, 슬라이더), **Close tracker panel**(트래커 패널 닫기, **X**)이 있습니다. 패널을 닫으면 같은 가장자리의 **Tracker panel** 탭으로 접힙니다. 탭을 클릭하면 다시 열립니다. 사이드바를 열었을 때처럼 창이 둘 다 담기에 좁으면 메시지와 메시지 입력란이 조금 좁아집니다. 울트라와이드 모니터처럼 창이 아주 넓으면(약 2400픽셀 이상) 패널은 화면 맨 가장자리가 아니라 메시지 바로 옆에 전체 높이의 열로 표시됩니다. 메시지가 옆으로 이동해 공간을 내주므로 둘이 가운데에 나란히 놓입니다. 가로로 든 iPad에서는 메시지 옆에 공간이 없으므로 읽기 편한 너비로 채팅 가장자리 위에 패널이 열립니다. 이때는 세로로 든 태블릿처럼 가장자리 탭 대신 상단 바 아래의 장면 표시줄로 패널을 열고 닫으며, **X**로도 닫을 수 있습니다. Trackers 창이 표시되는 채팅에서는 표시줄을 처음 탭할 때 해당 채팅이 패널 방식으로 전환됩니다. 컴퓨터에서 패널이 아주 좁아지면 타일이 한 열로 늘어선 형태로 바뀝니다. 장면의 장소, 시간, 날씨, 각 캐릭터의 초상화와 기분, 에이전트 활동이 표시됩니다. 타일을 클릭하면 해당 트래커 위치에서 패널이 채팅 위로 넓게 펼쳐집니다. 패널 바깥을 클릭하거나 **Esc**를 누르면 다시 좁아집니다. **Edit trackers**도 패널을 넓히며, **Done**을 클릭할 때까지 넓게 유지됩니다. 편집하는 동안 패널의 움직이는 가장자리에 손잡이가 나타납니다. 끌어서 너비를 조절하고 놓으면 **Compact**(컴팩트), **Standard**(표준), **Expanded**(확장) 중 하나에 맞춰집니다(Display options의 **Desktop size**와 같습니다). 손잡이에 포커스가 있으면 왼쪽과 오른쪽 화살표 키로 크기를 한 단계씩 바꿀 수 있습니다. 편집 모드가 아닐 때는 가장자리에 손잡이가 없으므로 실수로 크기를 바꿀 수 없습니다. 휴대폰이나 세로로 든 태블릿에서는 컴퓨터의 표시 방식과 관계없이 트래커가 있는 모든 Roleplay 채팅이 같은 방식으로 표시됩니다. 상단 바 아래의 장면 막대에 장소, 시간, 날씨와 등장인물의 얼굴이 나옵니다. 탭하면 Tracker 시트가 열리고, 다시 탭하면 닫힙니다. Tracker panel 설정과 채팅의 패널 또는 창 선택은 컴퓨터의 화면에만 적용됩니다. 패널이나 다른 화면이 채팅을 가리는 동안에는 채팅의 이동 가능한 버튼이 숨겨지며, 같은 자리에 다시 나타납니다.

### 표시 옵션

**Display options**(패널 머리글의 슬라이더)에는 다음 항목이 있습니다.

- **Dock on**(고정 위치): 채팅의 **Left**(왼쪽) 또는 **Right**(오른쪽)입니다.
- **Size**(크기): **Compact**(컴팩트), **Standard**(표준), **Expanded**(확장)입니다.
- **Stats show as**(스탯 표시 방식): **Bars**(막대) 또는 **Gauges**(게이지)입니다.
- **Open in its own window**(별도 창으로 열기)는 패널을 원하는 곳에 놓을 수 있는 브라우저 창으로 옮깁니다. 그 창에서는 같은 항목이 **Dock back in Marinara**(Marinara에 다시 고정)로 표시됩니다.
- **Edit raw tracker data**(트래커 원시 데이터 편집)는 채팅의 트래커를 State Editor에서 엽니다.
- **Tracker panel settings**(트래커 패널 설정)는 **Settings**(설정)에서 패널 설정을 엽니다.
- **How the Tracker panel works**(트래커 패널 작동 방식)는 짧은 설명을 보여 줍니다.

### 트래커 필드 사용자 지정하기

패널 머리글의 **Edit trackers**(연필)를 클릭하세요. 머리글이 도구 4개와 선택한 도구를 설명하는 한 줄이 있는 편집 막대로 바뀝니다. 끝나면 **Done**을 클릭하세요.

- **Add**: World 섹션에는 **Add world field**(월드 필드 추가)가, 등장 캐릭터 카드마다 **Add custom field**(사용자 지정 필드 추가)가 생깁니다. 필드 이름은 일반 모드에서도 계속 보입니다.
- **Delete**(삭제): 사용자 지정 세계 필드나 캐릭터 필드를 지우세요. 필드를 지우면 그 필드의 잠금도 함께 사라집니다.
- **Lock**: 사용자 지정 필드도 기본 필드와 똑같이 잠깁니다.
- **Hide**(숨기기): 캐릭터 카드에서 **Mood**, **Look**, **Outfit**, **Thoughts**(생각) 중 하나를 고르세요. 숨긴 필드는 Tracker panel과 HUD에서 사라지고, 값이 비워지며, 에이전트가 다시 채우지 않도록 잠긴 상태로 남습니다. **Hide**를 다시 고르면 빈 필드로 다시 표시할 수 있습니다. 모든 채팅의 모든 캐릭터에서 트래커가 특정 필드를 기록하지 않게 하려면 [Character Tracker](../agents/built-in-agents.md#character-tracker) 설정의 **Character fields**(캐릭터 필드)에서 끄세요.

에이전트는 사용자 지정 필드의 값을 갱신합니다. 에이전트는 답의 `removed`에 이름을 적어 세계 필드나 **Custom Tracker** 필드를 삭제할 수도 있습니다. 필드를 지키려면 [잠그세요](#lock-mode).

### 새 초상화 만들기

Character Tracker에 이미지 연결이 있으면 캐릭터의 큰 카드에서 새 초상화를 만들 수 있습니다. 작은 카드에서는 **Feature character card**(캐릭터 카드 강조)를 클릭해 큰 카드를 여세요. Trackers 창에는 항상 큰 카드가 표시됩니다. 모든 그림 버튼은 초상화 오른쪽 위의 **⋯** 안에 있습니다(초상화에 마우스를 올리면 나타나며 터치 화면에서는 항상 표시됩니다). **Look**(외모)와 **Outfit**(복장)에는 **Make a new portrait from the look**(외모로 새 초상화 만들기) 또는 **Make a new portrait from the look and outfit**(외모와 복장으로 새 초상화 만들기)를 고르세요. 두 번째 항목은 캐릭터에게 복장이 있을 때만 표시됩니다. **Change tracker art**는 대신 그림을 고를 수 있게 합니다([직접 그림 고르기](#choose-a-picture-yourself) 참고). 캐릭터 카드라면 카드 자체의 아바타를 바꾸지 않고 현재 장면에만 쓰는 초상화로 저장되며, 같은 메뉴의 **Revert to card portrait**(카드 초상화로 복원)을 누르면 카드 초상화로 되돌아갑니다. 같은 메뉴에서 초상화를 확대하거나 축소하고 보기를 초기화할 수도 있습니다. 초점을 옮기려면 그림 자체를 끌어 이동하세요. 새 초상화가 준비될 때까지 이전 초상화가 유지되며 그동안 ⋯이 회전합니다. 생성에 실패해도 이전 초상화가 유지됩니다. 표정 스프라이트로 표시되는 캐릭터는 **Use expression sprites for tracker portraits**를 끄거나 일치하는 스프라이트가 없어질 때까지 이 옵션을 숨깁니다.

Character Tracker 설정에서 **AI로 초상화 프롬프트 재작성**를 켜면 Illustrator 모델이 **외형**, **기분**, 상반신 **복장**을 한 초상화 프롬프트로 합칩니다. 편집 필드로 지시를 조정할 수 있습니다.

<a id="choose-a-picture-yourself"></a>

### 직접 그림 고르기

로어북 항목의 그림처럼 캐릭터의 그림을 이미 가지고 있을 때 사용하세요.

1. 작은 카드에서 캐릭터의 둥근 그림을 클릭하거나, 큰 카드의 초상화에서 **⋯** 을 열고 **Change tracker art**를 고르세요.
2. 그림을 가져올 곳을 고르세요.
   - **Lorebook**(로어북)은 이 채팅이 쓰는 로어북 항목의 그림을 표시합니다. 캐릭터 이름이 붙은 항목이 먼저 나옵니다.
   - **Gallery**(갤러리)는 채팅 자체의 그림과 캐릭터 및 페르소나의 갤러리와 스프라이트를 표시합니다.
   - **Upload from this device**는 파일 선택 창을 엽니다.
3. 그림을 클릭하세요. 트래커의 캐릭터 그림이 바뀝니다.

Marinara는 사본을 저장하므로 원본은 나중에 삭제해도 됩니다. 캐릭터 카드라면 이 그림은 현재 장면에만 적용되며, **Revert to card portrait**를 클릭하면 카드 자체의 초상화로 되돌아갑니다.

캐릭터가 표정 스프라이트로 표시되는 동안 큰 카드에는 **Change tracker art**가 없고 선택한 그림도 표시되지 않습니다. 그곳에서 그림을 보려면 **Use expression sprites for tracker portraits**를 끄세요.

### Tracker panel 설정

**Settings → Roleplay**(설정 → 롤플레이)를 열고 **Tracker panel** 섹션을 찾으세요.

| 설정 | 기능 |
| --- | --- |
| **Tracker panel** | 주사위 버튼처럼 패널을 켜거나 끕니다. 기본적으로 켜져 있습니다. 켜져 있으면 라벨에 "Shown in the Roleplay HUD"(롤플레이 HUD에 표시됨)라고 표시됩니다. |
| **Dock Tracker panel to edge**(트래커 패널을 가장자리에 고정) | 패널을 화면 가장자리에 붙이고, 근처의 채팅 컨트롤이 패널과 겹치지 않게 합니다. |
| **Use expression sprites for tracker portraits**(트래커 초상화에 얼굴 표정 스프라이트 사용) | 표정 스프라이트가 있으면 일반 아바타 대신 캐릭터의 현재 표정 스프라이트를 씁니다. [캐릭터 스프라이트](../characters/sprites.md)를 참고하세요. |
| **Panel background**(패널 배경) | 패널의 색상이나 그라데이션입니다. |
| **Desktop size** | 패널 너비입니다. **Compact**, **Standard**, **Expanded** 중에서 고릅니다. |
| **Thought display mode**(추론 표시 모드) | **Docked**는 캐릭터 카드 안에 속마음을 엽니다. **Floating**은 초상화 옆에 말풍선으로 엽니다. |
| **Always show Docked thoughts**(고정된 생각 항상 표시) | **Docked**일 때 주요 캐릭터의 속마음을 버튼 뒤에 숨기지 않고 항상 보이게 합니다. |
| **Stat display mode**(스탯 표시 모드) | 스탯을 막대나 원형 게이지로 보여 줍니다. |
| **Temperature unit**(온도 단위) | **°C**(기본값) 또는 **°F**입니다. 표시만 바뀌고 저장된 값은 바뀌지 않습니다. |

<a id="the-state-editor"></a>

## State Editor

**State Editor**(상태 편집기)는 현재 턴의 모든 트래커를 한 창에 보여 주므로, 트래커를 하나씩 열지 않고도 값을 찾아 고칠 수 있습니다. 휴대폰에서도 작동합니다.

다음 중 한 곳에서 여세요.

- Tracker panel 머리글의 **Display options**(슬라이더)를 누른 다음 **Edit raw tracker data**.
- **Trackers** 창의 제목 표시줄이나 별도 창으로 꺼낸 트래커의 제목 표시줄에 있는 **{ }** 버튼.
- 휴대폰에서는 Tracker 시트의 **Display options**, 클래식 레이아웃에서는 **World State**와 **Player & Tracker** 패널의 **{ }** 버튼.
- **Agent Suite**(에이전트 모음)의 **Tracker Data**(트래커 데이터) 아래에 있는 **Open in State Editor** 링크.

편집기는 열기 전에 있던 트래커의 섹션에서 열립니다. 예를 들어 World State는 **Scene**(장면)에서 열립니다.

- **턴 줄**: 검색창 아래에 있습니다. 편집 중인 메시지와 스와이프를 알려 줍니다. 예를 들어 "Editing message #12 · swipe 2 of 3"입니다. **Latest**(최신)는 가장 최근 턴을 표시합니다. 스와이프마다 상태가 따로 있으므로, 다른 스와이프를 편집하려면 먼저 스와이프를 바꾸세요.
- **섹션**: **Scene**, **Present Characters**, **Persona Stats**, **Inventory Tracker**, **Custom Tracker Fields**(커스텀 트래커 필드), **Active Quests**입니다. 휴대폰에서는 편집기 위의 칩으로 나타납니다. 점은 바뀐 섹션을 표시합니다.
- **검색**: `mood`처럼 키나 값을 입력하세요. 결과를 클릭하면 그곳으로 이동합니다.
- **Fields**(필드): 각 섹션은 **Fields**로 열리며, 텍스트, 숫자, 켜기/끄기 값을 입력하는 상자가 있습니다.
- **No value**(값 없음): 빈 필드에는 **Text**(텍스트), **Number**(숫자), **On/off**(켜기/끄기) 중에서 고르는 선택지가 표시됩니다.
- **Add item**(항목 추가): 바로 위 항목을 복사해 항목을 추가합니다.
- **Add**(추가): 섹션이나 빈 카드에 이름 붙은 필드를 추가합니다.
- **×**: 항목을 삭제하거나 값을 비웁니다.
- **JSON**: 원본 데이터를 편집합니다. **Format**(서식 정리)은 JSON을 깔끔하게 정리합니다. JSON이 깨진 섹션은 고칠 때까지 저장할 수 없습니다.
- **Revert**(되돌리기): 한 섹션에서 바꾼 내용을 취소합니다.

캐릭터 카드와 퀘스트 카드는 이야기가 만들기 때문에 여기서 새로 추가할 수 없습니다. 캐릭터의 스탯처럼 카드 안의 목록은 편집할 수 있습니다.

저장하려면 다음과 같이 하세요.

1. **Review changes**(변경 사항 검토)를 클릭해 바뀐 내용을 줄 단위로 확인하세요.
2. **Save changes**(변경 사항 저장)를 클릭하세요. 편집하던 턴에 모든 섹션을 한꺼번에 기록합니다.

저장하기 전까지 변경 내용은 창 안에 남습니다. 창을 닫으면 Marinara가 변경 내용을 버리기 전에 확인을 묻습니다.

작동하지 않는 경우: 편집하는 동안 이야기가 진행되었다면 편집기는 새 값을 덮어쓰지 않습니다. 새 답변이나 스와이프가 생기거나, 바꾼 섹션을 트래커가 갱신하면 저장이 거부되고 **Reload**(다시 불러오기) 버튼이 나타납니다. **Reload**는 가장 최신 상태를 보여 주고 초안을 버립니다.

## 관련 가이드

- [다운로드 가능한 에이전트 레퍼런스](../agents/built-in-agents.md)
- [에이전트: 채팅을 도와주는 AI](../agents/agents-overview.md)
- [캐릭터 색상과 롤플레이 스탯](../characters/colors-and-stats.md): **Stats**(스탯) 탭에서 페르소나나 캐릭터가 처음 갖는 막대와 능력치를 정합니다.
- [Roleplay Mode: 시작하기](getting-started.md)
- [Game Mode: HUD 위젯](../game/hud-widgets.md)
