# 페르소나

페르소나는 채팅에서 나를 나타내는 캐릭터 카드입니다. 내 이름, 내 설명, 그 밖의 선택 항목으로 이루어집니다. Marinara는 이 내용을 모든 프롬프트에 담아 보내므로 AI는 누구와 이야기하는지 알 수 있습니다. 페르소나는 여러 개 보관해 두고 채팅마다 하나를 고를 수 있습니다. 페르소나를 사용하는 방법은 [채팅에서 페르소나 선택하기](choosing-your-persona.md)를 참고하세요.

## 페르소나 만들기

1. **Library**(라이브러리)를 열고 **Personas**(페르소나)를 여세요.
2. 위쪽의 **New persona**(새 페르소나)를 클릭하세요. 아직 저장되지 않은 새 페르소나가 페이지로 열립니다. (격자의 **New persona** 타일에서는 템플릿도 고를 수 있습니다.)
3. 원하면 캐릭터를 만들 때처럼 **Choose avatar**(아바타 선택)를 클릭해 사진을 추가하세요.
4. **Name**(이름)을 입력하세요. 유일한 필수 필드입니다.
5. **Description**(설명)에 이름, 외모, 행동 방식을 적으세요.
6. 위쪽의 **Save**(저장)를 클릭하세요. 그전에는 아무것도 저장되지 않습니다.

페르소나가 저장되고 Persona Editor에서 열리면 나머지를 채울 수 있습니다. 클래식 레이아웃에서는 **New persona**를 클릭하면 **Create persona**(페르소나 만들기) 창이 열립니다.

그런 다음 사용할 채팅에서 이 페르소나를 고르세요. [채팅에서 페르소나 선택하기](choosing-your-persona.md)를 참고하세요.

## 페르소나가 하는 일

Marinara는 모든 프롬프트에 페르소나를 담아 AI에 보냅니다. 페르소나를 보내지 않으려면 채팅에서 **None**(없음)을 고르세요. 페르소나가 없으면 AI는 나를 "User"라고 부릅니다.

`{{user}}` 매크로는 자리 표시자입니다. Marinara는 프롬프트를 보내기 전에 이 매크로를 페르소나의 이름으로 바꿉니다. 페르소나의 이름이 Alex라면 `{{user}}`는 Alex가 됩니다. [매크로](../prompts/macros.md)를 참고하세요.

## Personas 페이지

**Library → Personas**(라이브러리 → 페르소나)를 여세요. [Characters 페이지](library-organization.md#the-characters-page)와 같은 방식으로 동작합니다. 초상화 카드, **Import**, **New persona**(새 페르소나)(빈 상태나 템플릿으로 시작), 검색란, 정렬 메뉴(**A to Z**(오름차순), **Z to A**(내림차순), **Recent**(최근), **Newest**(최신순), **Oldest**(오래된순), **Most tokens**(토큰 많은 순), **Fewest tokens**(토큰 적은 순), **My order**(내 순서))와 카드 크기 옵션이 있습니다. Characters 페이지와 달리 **Tags** 버튼은 없습니다. **List view**(목록 보기)에서는 카드를 클릭하면 페르소나 편집기가 열립니다. **Grid view**(격자 보기)에서는 그림을 클릭해 페르소나를 크게 본 다음 **Edit persona**(페르소나 편집)를 클릭하면 편집기가 열립니다.

Characters 페이지와 같은 도구를 쓸 수 있습니다. 카드의 **⋯** 메뉴(**Duplicate**, **Move to folder**(폴더로 이동), **Export**, **Select**, **Delete**), 카드를 끌어 **My order**로 정렬하기, **New folder**(새 폴더)(폴더 안에 폴더를 넣을 수 있습니다. [폴더 안의 폴더](library-organization.md#folders-inside-folders) 참고), **Select**로 여러 페르소나를 한 번에 `marinara-personas.zip`으로 내보내거나 삭제하기가 있습니다. [카드 작업](library-organization.md#a-cards-actions)을 참고하세요.

## 클래식 레이아웃: Personas 패널

클래식 **Personas** 패널은 같은 폴더와 순서를 목록으로 표시합니다. 행을 클릭하면 그 페르소나가 Persona Editor에서 열립니다.

| 컨트롤 | 하는 일 |
| --- | --- |
| **Download**(다운로드) | [Card Browser](bot-browser.md)를 엽니다. 여기서 PlotLight의 페르소나도 찾을 수 있습니다. |
| **Open Library**(라이브러리 열기) | 전체 화면 Persona Library(페르소나 라이브러리)를 엽니다. Character Library와 같은 그리드와 미리보기를 씁니다. |
| **New** | 페르소나를 만듭니다. |
| **Import**(가져오기) | **Import persona**(페르소나 가져오기) 창을 엽니다. |
| **Select**(선택) | 일괄 삭제와 내보내기를 위한 선택 모드를 켭니다. |
| 검색 상자 | 플레이스홀더는 **Search personas/tags**(페르소나/태그 검색)입니다. 이름, 설명, 코멘트, 태그에서 찾습니다. 태그 검색은 [검색](library-organization.md#search)을 참고하세요. |
| 정렬 드롭다운 | **Manual order**, **A-Z**, **Z-A**, **Newest**, **Oldest**, **Most tokens**(토큰 많은 순), **Fewest tokens**(토큰 적은 순)(예상 크기이며 각 행에도 표시됩니다). |
| **New folder**(새 폴더) | 폴더를 만듭니다. |
| **Tags**(태그) | 필터링할 태그 목록을 펼칩니다. |

**Manual order**에서는 행을 끌거나, 포커스가 있는 행에서 <kbd>Alt</kbd>+<kbd>Up</kbd> 또는 <kbd>Alt</kbd>+<kbd>Down</kbd>을 누르세요. 터치스크린에서는 행을 길게 눌러 집어 드세요. 행에 마우스를 올리면 **Duplicate**(복제)와 **Delete**(삭제)가 나타납니다. 페르소나가 많으면 스크롤할 때 더 불러옵니다. 페르소나가 하나도 없으면 패널에 **No personas yet**(아직 페르소나가 없습니다)이라고 표시됩니다.

## Persona Editor

Persona Editor는 자체 탭의 페이지로 열립니다. 위쪽 경로에는 **Library › Personas ›**(라이브러리 › 페르소나 ›)와 페르소나 이름이 표시됩니다. **Personas**를 클릭하면 목록으로 돌아갑니다. 페이지 위쪽에는 다음이 있습니다.

- **Save**. 저장할 내용이 없으면 **Saved**(저장됨)가 표시되고, 무언가를 바꾸면 **Unsaved changes**(저장하지 않은 변경 사항)와 **Save** 버튼이 표시됩니다. <kbd>Ctrl</kbd>+<kbd>S</kbd>(Mac에서는 <kbd>Cmd</kbd>+<kbd>S</kbd>)로도 저장할 수 있습니다. **Save**는 페르소나의 버전 번호를 유지합니다.
- **Save version**(버전 저장). **Save** 옆의 화살표를 누르면 **Save**와 **Save version**이 표시됩니다. **Save version**은 [Character Editor](creating-and-editing-characters.md)에서처럼 버전 번호를 한 단계 올립니다(1.0 → 1.1). <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>(Mac에서는 <kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd>)로도 같은 작업을 할 수 있습니다.
- **⋯**(**More actions**(추가 작업)) 메뉴에는 **Ask Professor Mari**(Mari 교수님에게 묻기), **Export persona**(페르소나 내보내기), **Move to Characters**(캐릭터로 이동), **Add persona as character**(페르소나를 캐릭터로 추가), **Duplicate persona**(페르소나 복제), **Delete persona**(페르소나 삭제)가 있습니다.

왼쪽에는 아바타(**Add a picture**(사진 추가)와 **Upload**(업로드). 이미지 생성 연결을 설정해 두었다면 마법봉 버튼으로 그림을 생성할 수도 있습니다), `Modern AU version` 같은 짧은 라벨을 쓰는 제목이나 코멘트 입력란, 태그, **Ask Professor Mari**, **Help me fill this**(채우는 것 도와주기)가 있습니다.

자동으로 저장되는 내용은 없습니다. 저장하지 않은 변경 사항이 있는 상태로 편집기를 나가면 Marinara가 먼저 **Save**, **Don't save**(저장 안 함), **Keep editing**(계속 편집) 중 하나를 고르도록 묻습니다.

**On this persona**(이 페르소나에 적용)에는 페르소나의 구성 요소인 **Card**(**Description** 포함), **Persona lorebook**(페르소나 로어북), **Details**(세부 정보)가 나열됩니다. 클릭하면 해당 부분으로 이동합니다. 나머지 요소에는 **+** 가 붙어 있습니다. **Images**(이미지), **Colors**(색상), **Conversation profile**(대화 프로필), **Roleplay stats**(롤플레이 스탯), **Game mode**(게임 모드)를 클릭하면 페이지에 추가됩니다.

창이 매우 넓으면 페르소나 편집기에도 Character Editor와 같은 **Inspector**(검사기)가 필드 옆에 표시됩니다([매우 넓은 창의 Inspector](creating-and-editing-characters.md#the-inspector-on-a-very-wide-window) 참고). **Preview**(미리보기)에는 페르소나의 **Description**, **Personality**(성격), **Appearance**(모양), **Backstory**(배경 이야기)가 표시되고 `{{user}}`는 페르소나 이름으로 표시됩니다. **Chats with this persona**(이 페르소나로 하는 채팅)도 있습니다.

Persona Editor는 [캐릭터 편집기](creating-and-editing-characters.md)와 같은 방식으로 동작합니다. 아래 내용은 다른 점을 다룹니다.

| 구성 요소 | 페르소나에서 다른 점 |
| --- | --- |
| **Details** | 정체성과 보관함 정보. 이 표 아래 목록을 참고하세요. |
| **Card** | 아래 [Card](#card)을 참고하세요. |
| **Conversation profile** | Conversation(대화) 모드에서만 쓰이는 필드. [Conversation Mode 프로필](../conversation/profiles.md)을 참고하세요. |
| **Lorebook** | 이 페르소나가 채팅에 있을 때 작동하는 로어북 항목을 연결합니다. [로어북 개요](../lorebooks/overview.md)를 참고하세요. |
| **Images** | **Character sheet**(캐릭터 시트), **Sprites**(스프라이트)(Game과 Roleplay에서 쓰는 캐릭터 그림. **Facial expressions**, **Full-body**, **Clips**, **Upload folder**(폴더 업로드) 포함), **Gallery**(갤러리)(참고 이미지와 동영상. **Upload persona images**(페르소나 이미지 업로드), **Upload persona videos**(페르소나 동영상 업로드) 포함)가 있습니다. [캐릭터 스프라이트](sprites.md)와 [캐릭터와 페르소나 갤러리](galleries.md)를 참고하세요. |
| **Colors** | 이름, 대사, 메시지 말풍선 색상. [캐릭터 색상과 롤플레이 스탯](colors-and-stats.md)을 참고하세요. |
| **Roleplay stats**와 **Game mode** | 상태 막대, RPG 속성, Game Mode 블록. 아래 [Roleplay stats와 Game Mode](#roleplay-stats-and-game-mode)를 참고하세요. |

**Details**에는 다음이 표시됩니다.

- **Copy**(복사)가 있는 **Persona ID**(페르소나 ID).
- 아바타 자르기.
- **Name**과 **Creator**(제작자).
- **Other names**(다른 이름). 페르소나가 쓰는 별명, 전체 이름, 호칭입니다. Roleplay 채팅에서는 이 이름에도 이름 색상을 적용할 수 있습니다. [메시지 속 페르소나 이름에 색상 적용](choosing-your-persona.md#color-your-name-in-messages)을 참고하세요.
- **Phonetic name**(발음 표기 이름). 음성 합성이 내 이름을 읽을 때만 쓰입니다.
- **Title / comment**(제목 / 설명). 짧은 라벨입니다.
- **Version**(버전). 기본값은 `1.0`이고 **Version history**(버전 기록) 스위치가 있습니다.
- **Tags**.
- **Creator notes**(제작자 노트). AI에는 절대 전송되지 않습니다.

### Card

**Card**에는 AI에 나를 설명하는 필드가 들어 있습니다. **Description**은 항상 표시되고, 나머지 필드는 처음에는 그 아래의 **+** 버튼으로 표시됩니다. 각 필드에 예상 토큰 수가 표시됩니다.

| 필드 | 쓸 내용 | AI에 전송 |
| --- | --- | --- |
| **Summary**(요약) | 보관함과 미리보기에 표시하는 개요. | 아니요 |
| **Description** | 전반적인 정체성과 역할. | 모든 프롬프트 |
| **Personality**(성격) | 기질, 행동, 말버릇. | 예 |
| **Backstory**(배경 이야기) | 이력, 출신, 인간관계. | 예 |
| **Appearance**(모양) | 외모, 복장, 시각적 세부 사항. | 예 |
| **Scenario**(시나리오) | 롤플레이에서 나의 기본 상황. | 예 |
| **Public summary**(공개 요약) | 카드에서 비공개 내용을 뺀 부분. | `{{personaPublicFace}}`를 쓰거나 에이전트의 **Persona**(페르소나) 소스를 **Public summary**로 설정할 때만 |
| **Example dialogue**(예시 대화) | 대화 예시. `<START>`로 구분하세요. 내 페르소나에는 `{{user}}`, 상대 캐릭터에는 `{{char}}`를 쓰세요. | 예 |

**Negative tags**(네거티브 태그)가 있는 **Appearance**의 **Image tags**(이미지 태그) 탭과 **Public summary**는 캐릭터에서와 똑같이 동작합니다. [Card](creating-and-editing-characters.md#card)을 참고하세요. Roleplay 채팅에서는 카드의 나머지 내용 대신 **Public summary**를 전송할 수도 있습니다. [공개 요약만 전송하기](choosing-your-persona.md#send-only-your-public-summary)를 참고하세요. 텍스트 상자에서는 매크로를 쓸 수 있습니다.

다음 기능은 캐릭터에서와 똑같이 동작하며, 대상이 페르소나라는 점만 다릅니다.

- 각 필드 위의 마법봉 버튼으로 필드를 대신 작성할 수 있습니다. [마법봉으로 카드 필드 생성](creating-and-editing-characters.md#write-a-card-field-with-the-wand)을 참고하세요.
- **Appearance** 아래의 **Wardrobe**(옷장)에는 채팅에서 **Chat settings → Wardrobe**(채팅 설정 → 옷장)로 고를 수 있는 의상과 변신이 들어 있습니다. [옷장으로 캐릭터 꾸미기](creating-and-editing-characters.md#dress-a-character-with-the-wardrobe)를 참고하세요.
- 각 필드 아래의 **Add alternate field**(대체 필드 추가)로 선택한 채팅에 다른 버전을 줄 수 있습니다. **Active in** 목록에는 이 페르소나를 쓰는 채팅만 표시되며, 채팅에서 다른 페르소나를 선택하면 할당이 일시 중지됩니다. 각 대체 필드에 이름을 붙일 수 있고, **Chat settings → Card field alternates**(채팅 설정 → 카드 대체 필드)에서 서로 전환할 수 있습니다. [선택한 채팅에서 대체 필드 사용](creating-and-editing-characters.md#use-an-alternate-field-in-selected-chats)을 참고하세요.
- **Version history**(버전 히스토리)는 **Details** 아래에 있습니다. 처음 편집하기 전에는 `Previous persona states will appear here after the next edit.`이 표시됩니다. **Reset**(초기화)은 모든 스냅샷을 삭제하고 버전을 1.0으로 설정합니다. [버전 히스토리](creating-and-editing-characters.md#version-history)를 참고하세요.

<a id="roleplay-stats-and-game-mode"></a>

### Roleplay stats와 Game Mode

**Roleplay stats**에는 서로 다른 두 블록이 있습니다. 둘 다 채팅 중 화면에 표시되는 스탯 패널인 HUD에 반영됩니다.

- **Enable Persona stats**(페르소나 능력치 활성화)는 허기와 기분 같은 욕구를 나타내는 미터인 상태 막대를 켭니다. 새로 켜면 Satiety, Energy, Hygiene, Mood가 각각 100 중 100으로 시작합니다. **Persona Stats**(페르소나 스탯) 에이전트가 이야기 전개에 따라 이 값을 조정합니다.
- **Enable Roleplay stats**(롤플레이 스탯 활성화)는 Pools(HP와 MP 같은 막대)와 Attributes(힘 같은 숫자)를 켭니다. 둘 다 [캐릭터 색상과 롤플레이 스탯](colors-and-stats.md)에서 설명합니다. 새로 켜면 HP와 MP가 100 중 100으로, STR, DEX, CON, INT, WIS, CHA가 10으로 시작합니다. 이 값은 전투와 Game Mode(게임 모드)에서, 그리고 선택적 굴림에서 페르소나와 함께 전송됩니다. 에이전트는 이 값을 갱신하지 않습니다.

**Tracker custom fields**(트래커 사용자 지정 필드)는 부상처럼 트래커가 최신 상태로 유지하는 텍스트 필드입니다. [트래커 커스텀 필드](colors-and-stats.md#tracker-custom-fields)를 참고하세요.

**Game mode** 아래의 **Game mode icon**(Game Mode 아이콘) 블록은 Game Mode 전투에서 내 토큰에 표시할 그림을 정합니다. [Game Mode 아이콘](colors-and-stats.md#game-mode-icon)을 참고하세요. Game Mode 규칙 집합(테이블톱 방식 게임용 규칙 모음)이 설치되어 있으면 **Ruleset sheets**(룰셋 시트) 블록에 그 규칙 집합에서 쓸 내 시작 빌드가 들어갑니다. [규칙 집합 시트](colors-and-stats.md#ruleset-sheets)를 참고하세요. 여기서 정한 값은 새 채팅을 시작할 때의 기본값입니다.

## 페르소나 가져오기와 내보내기

가져오려면 **Personas** 페이지에서 **Import**를 클릭하세요. **Import persona** 창은 `.marinara` 파일과 `.json` 파일을 받으며, 여러 파일을 한꺼번에 가져올 수도 있습니다. Marinara 파일은 페르소나 정보 전체와 스프라이트, 갤러리 구성까지 복원합니다. 다른 도구에서 만든 일반 JSON 파일은 필드를 하나씩 대응시켜 새 페르소나로 만듭니다. 이름은 반드시 있어야 합니다. 파일마다 성공 또는 실패 표시가 나타납니다.

내보내려면 편집기에서 **⋯** 를 클릭한 다음 **Export persona**를 클릭하거나, 선택 모드에서 **Export**(내보내기)를 사용하세요. **Export persona** 창에서는 두 가지 형식을 고를 수 있습니다.

| 형식 | 결과 |
| --- | --- |
| **Marinara native** | Marinara 페르소나 정보, 스프라이트, 연결된 로어북을 모두 담습니다. Marinara를 설치한 환경끼리 페르소나를 옮길 때 쓰세요. |
| **Compatible JSON** | 다른 도구용으로 기본 페르소나 필드만 담습니다. |

일괄 내보내기를 하면 페르소나마다 파일이 하나씩 든 zip 파일 하나를 다운로드합니다.

## 페르소나 복제하기와 삭제하기

복제하려면 행에서 **Duplicate**를 클릭하거나 편집기의 **⋯** 메뉴에서 **Duplicate persona**를 클릭하세요. 복사본의 이름은 "{original name} (Copy)"이며, 카드 필드, 색상, 스탯, Convo 필드가 모두 유지됩니다. 어느 채팅의 페르소나도 바뀌지 않습니다.

삭제하려면 행이나 편집기의 **⋯** 메뉴에서 **Delete**를 클릭한 다음 확인하세요. 페르소나가 **Recently deleted**로 이동하며, 확인 메시지에 **Undo**(되돌리기)가 있습니다. 30일 동안 [최근 삭제한 항목](../chats/managing-chats.md#recently-deleted)에서 복원할 수 있습니다. 열려면 Chats 목록 위쪽의 **Recently deleted**(복원 화살표가 있는 휴지통)를 클릭하거나 **Settings → Data → Recently deleted**(설정 → 데이터 → 최근 삭제 항목)로 이동한 다음, **Show**(표시) 메뉴에서 **Personas**를 고르세요. 여러 개를 삭제하려면 **More actions**(**⋯**)를 클릭한 다음 **Select personas**(페르소나 선택)를 클릭하고 페르소나를 체크한 다음 선택 막대에서 **Delete**를 사용하세요. 삭제에 실패하면 해당 페르소나가 선택된 채로 남으므로 다시 시도할 수 있습니다.

<a id="move-a-card-between-characters-and-personas"></a>

## Characters와 Personas 사이에서 카드 옮기기

Persona Editor의 **…** 메뉴에 있는 **Move to Characters**와 Character Editor의 **Move to Personas**(페르소나로 이동)는 같은 카드를 다른 라이브러리로 옮깁니다. 복사하지 않습니다. 카드의 채팅, 갤러리, 버전, 로어북, 음성을 유지하며 편집기는 그 카드를 연 채로 남습니다.

- 저장하지 않은 변경 사항부터 저장합니다. 저장에 실패하면 카드는 제자리에 남습니다.
- 각 라이브러리는 자체 폴더를 사용하므로 카드는 기존 폴더에서 빠집니다.
- 메시지에 몇 초 동안 **Undo**(되돌리기)가 표시됩니다. 카드를 이전 라이브러리와 원래 있던 폴더로 되돌립니다.
- Professor Mari는 캐릭터로 남습니다.
- 채팅에서 그 카드로 플레이하고 있었다면 이동 후에도 계속 그 카드로 플레이합니다. 해당 채팅의 로어북, 의상, 메시지 기록은 유지됩니다.
- 기존 게임은 카드를 이동한 뒤에도 플레이어를 유지합니다. 새 게임에서는 페르소나에서만 플레이어를 고를 수 있습니다.

카드를 유지하면서 다른 라이브러리에 독립적인 사본을 만들려면 **Add persona as character**나 **Import character as persona**(캐릭터를 페르소나로 가져오기)를 쓰세요.

## 페르소나를 캐릭터로 추가하기

편집기의 **⋯** 메뉴에 있는 **Add persona as character**는 내 캐릭터에 새 카드를 만듭니다. 카드의 필드와 아바타를 복사하지만 갤러리와 캐릭터 시트는 복사하지 않습니다. 새 카드에서는 아바타 자르기, 갤러리에서 가져온 **Game mode icon**(게임 모드 아이콘), 대체 필드를 사용하는 채팅의 세 가지를 다시 설정하세요. 페르소나는 그대로 남습니다. 새 카드를 편집하려면 [캐릭터 만들기와 편집](creating-and-editing-characters.md)을 참고하세요.

## 관련 가이드

- [채팅에서 페르소나 선택하기](choosing-your-persona.md)
- [캐릭터 색상과 롤플레이 스탯](colors-and-stats.md)
- [캐릭터 만들기와 편집](creating-and-editing-characters.md)
- [Conversation Mode 프로필](../conversation/profiles.md)
- [매크로](../prompts/macros.md)
