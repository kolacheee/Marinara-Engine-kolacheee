# 캐릭터 만들기와 편집

캐릭터 카드는 AI 캐릭터를 정의하는 파일입니다. 그 캐릭터가 누구인지, 어떻게 말하는지, 어떤 모습인지, 채팅이 어떻게 시작되는지가 여기에 담깁니다. 카드는 Character Editor(캐릭터 편집기)에서 작성합니다. AI는 답변할 때마다 카드 필드를 읽으므로, 명확하고 구체적으로 쓸수록 캐릭터가 일관되게 유지됩니다.

<a id="create-a-character"></a>

## 캐릭터 만들기

1. **Library**(라이브러리)를 연 다음 **Characters**(캐릭터)를 여세요.
2. 위쪽의 **New character**(새 캐릭터)를 클릭하세요. 저장하지 않은 새 캐릭터가 페이지로 열리며, 이름 아래에 **New · not saved yet**가 표시됩니다.(격자의 **New character** 타일에서는 템플릿도 고를 수 있습니다.)
3. **Name**(이름)을 입력하세요. 이름은 필수입니다.
4. **Choose avatar**(아바타 선택)를 클릭해 그림을 추가하세요. 이 단계는 선택입니다.
5. **Description**(설명)에 캐릭터가 누구인지, **First message**(첫 메시지)에 Roleplay 채팅을 어떻게 시작할지 적으세요. 여기서는 둘 다 선택 사항입니다.
6. 위쪽의 **Save**(저장)를 클릭하세요. 그전에는 아무것도 저장되지 않습니다.

캐릭터가 저장되고 그 자리에 전체 Character Editor가 열립니다. 인사말, 로어북, 그림을 비롯한 나머지 내용을 여기서 설정하세요. 내용을 바꾼 뒤에는 **Save**를 다시 클릭하세요.

새 캐릭터를 **Save**하기 전에 나가면 앱이 저장할지 묻습니다. 클래식 레이아웃에서는 **New character**를 누르면 대신 **Create character**(캐릭터 만들기) 창이 열립니다.

이미 카드 파일이 있다면 대신 **Import / Export**(가져오기 / 내보내기)를 클릭하세요. [캐릭터 카드 가져오기와 내보내기](import-export.md)를 참고하세요. 다른 사람이 만든 캐릭터를 찾으려면 **Browse online**(온라인에서 찾아보기)을 클릭하세요. [Card Browser](bot-browser.md)를 참고하세요.

<a id="start-a-chat-with-your-character"></a>

### 내 캐릭터와 채팅 시작하기

편집기 위쪽의 **Chat**(채팅)을 클릭하세요. 아직 채팅이 없으면 **Conversation**(대화), **Roleplay**(롤플레이), **Game**(게임) 중 시작할 채팅 모드를 묻습니다. 캐릭터의 채팅이 생기면 **Chat**에 최근 채팅과 그 아래 새 채팅 항목이 표시됩니다.

위쪽에 **Unsaved changes**(저장하지 않은 변경 사항)가 표시되면 **Chat**이 먼저 카드를 저장하므로 채팅에 편집 내용이 적용됩니다. 저장에 실패하면 오류와 함께 카드에 머물며 채팅은 열리지 않습니다.

채팅을 시작할 때 그 캐릭터를 고를 수도 있습니다. [Roleplay Mode: 시작하기](../roleplay/getting-started.md) 또는 [Conversation Mode: 시작하기](../conversation/getting-started.md)를 참고하세요.

## Character Editor 한눈에 보기

Character Editor는 별도 탭의 페이지로 열립니다. 위쪽 경로에는 **Library › Characters ›**(라이브러리 › 캐릭터 ›)와 캐릭터 이름이 표시됩니다. **Characters**를 클릭하면 라이브러리로 돌아갑니다.

페이지 위쪽에는 가장 자주 쓰는 컨트롤이 있습니다.

- **Chat**. [내 캐릭터와 채팅 시작하기](#start-a-chat-with-your-character)를 참고하세요.
- **Save**. 저장할 내용이 없으면 **Saved**(저장됨)가 표시되고, 무언가 바꾸면 **Unsaved changes**와 **Save** 버튼이 표시됩니다. 작업하는 동안에는 아바타를 업로드하는 중이면 **Uploading…**(업로드 중…), 로어북을 카드에 추가하는 중이면 **Embedding…**(임베딩 중…), 그 밖에는 **Saving…**(저장 중…)이 표시됩니다. <kbd>Ctrl</kbd>+<kbd>S</kbd>(Mac에서는 <kbd>Cmd</kbd>+<kbd>S</kbd>)로도 저장할 수 있습니다. **Save**는 카드의 버전 번호를 유지합니다.
- **Save version**(버전 저장). **Save** 옆의 화살표를 누르면 **Save**와 **Save version**이 있는 짧은 메뉴가 열립니다. **Save version**에는 `Save version (v1.0 → v1.1)`처럼 다음 번호가 표시됩니다. 편집 내용을 저장하고 버전 번호를 한 단계 올리며, 다른 변경 사항이 없어도 번호가 올라갑니다. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd>(Mac에서는 <kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd>)도 같은 동작을 합니다. **Version history**(버전 기록) 스위치가 켜져 있을 때 화살표가 표시됩니다.
- **⋯**(**More actions**(추가 작업)) 메뉴에는 다음 항목이 있습니다.
  - **Add to favorites**(즐겨찾기에 추가)(또는 **Remove from favorites**(즐겨찾기에서 제거)). Library 카드의 별과 같은 기능으로, 즉시 저장되고 저장하지 않은 변경 사항으로 취급되지 않으며 카드 버전도 바뀌지 않습니다.
  - **Ask Professor Mari**(Mari 교수님에게 묻기). Professor Mari에게 이 카드에 관해 묻습니다.
  - **Export character**(캐릭터 내보내기). [캐릭터 카드 가져오기와 내보내기](import-export.md)를 참고하세요.
  - **Update from card file…**(카드 파일로 업데이트…). [이미 보유한 캐릭터 업데이트하기](import-export.md#update-a-character-you-already-have)를 참고하세요.
  - **Move to Personas**(페르소나로 이동). 같은 카드를 페르소나 라이브러리에 넣습니다. [Characters와 Personas 사이에서 카드 옮기기](personas.md#move-a-card-between-characters-and-personas)를 참고하세요.
  - **Import character as persona**(캐릭터를 페르소나로 가져오기). 이 카드를 새 페르소나로 복사합니다. [페르소나](personas.md)를 참고하세요.
  - **Duplicate character**(캐릭터 복제). 캐릭터의 스프라이트를 포함한 사본을 만들고 엽니다.
  - **Delete character**(캐릭터 삭제).

왼쪽에는 아바타(**Add a picture**(사진 추가)와 **Upload**(업로드)), `Modern AU version`처럼 짧은 꼬리표를 다는 제목 또는 코멘트 입력란, 제작자와 버전이 표시된 줄, 태그와 **Ask Professor Mari**가 있습니다. 그 옆에는 작업 중인 필드에 맞춰 바뀌는 제안이 표시됩니다. 예를 들어 비어 있으면 **Help me fill this**(채우는 것 도와주기), 길면 **Tighten this**(간결하게 다듬기)가 표시됩니다.

그 아래의 **On this card**(이 카드에 적용)에는 카드가 사용하는 부분이 나열됩니다. **Card**(카드)(**Description**과 **Dialogue & greetings**(대화 & 그리팅) 포함), **Character lorebook**(캐릭터 로어북), **Details**(세부 정보)는 항상 표시되며, **Images**(이미지)처럼 내용이 있는 다른 부분도 표시됩니다. 클릭하면 해당 부분으로 이동합니다. 비어 있는 부분에는 **+** 가 표시되며 **Player setup**(플레이어 설정), **Images**, **Colors**(색상), **Voice**(음성), **Conversation profile**(대화 프로필), **Roleplay stats**(롤플레이 스탯), **Game mode**(게임 모드), **Advanced**(고급) 순서로 나열됩니다. 클릭하면 페이지에 추가됩니다.

**+ tag**에 태그를 입력하면 라이브러리에서 이미 쓰고 있는 일치하는 태그가 아래에 표시됩니다. 클릭하거나 <kbd>↓</kbd>와 <kbd>Enter</kbd>를 누르면 기존 표기 그대로 추가됩니다. 기존 태그와 대소문자만 다르게 입력한 태그는 기존 표기를 따릅니다.

태블릿 또는 좁은 창에서는 그림이 작게 표시되며 코멘트, 제작자 줄, 태그 옆에 놓이고, 그 아래에 **Crop**(자르기), **Generate**(생성), **Replace**(교체)가 있습니다. 휴대폰에서는 **Crop**, **Generate**, **Replace**가 그림 아래 작은 아이콘 버튼으로 표시됩니다(포인터를 올리거나 길게 누르면 이름이 표시됩니다). 오른쪽 위 **⋯** 메뉴에도 **Crop picture**(그림 자르기), **Generate picture**(그림 생성), **Replace picture**(그림 교체)로 들어 있습니다. 카드의 각 부분은 옆으로 스크롤할 수 있는 버튼 한 줄로 표시되고 **+** 부분은 별도 줄에 표시되므로, 첫 필드가 화면 위쪽 가까이에 놓입니다.

<a id="the-inspector-on-a-very-wide-window"></a>

### 아주 넓은 창의 Inspector

아주 넓은 창(오른쪽 사이드바를 연 상태에서 약 2560픽셀 이상)에서는 카드 필드가 읽기 편한 너비를 유지하며 옆에 **Inspector**(검사기)가 표시됩니다. 탭은 4개입니다.

- **Preview**(미리보기)는 카드가 어떻게 읽히는지 보여 줍니다. 첫 메시지가 채팅 메시지로 표시되며, `{{char}}`와 `{{user}}`는 현재 활성 페르소나에 맞춰 채워집니다(화살표로 대체 인사말을 넘겨 볼 수 있습니다). 그다음에는 **Description**, **Personality**(성격), **Scenario**(시나리오), **Appearance**(모양)가 표시됩니다. **Chats with this character**(이 캐릭터와 하는 채팅)에는 이 캐릭터와 나눈 최근 채팅이 나열됩니다. **Open beside**(옆에 열기)는 편집기 옆의 [분할 보기](../home/tabs-and-drafts.md#split-view-two-pages-at-once)로 채팅을 엽니다.
- **Tokens**(토큰)는 각 프롬프트 필드의 예상 토큰 수와 합계를 보여 줍니다. 각 필드 아래의 예상치와 같은 값입니다. 채팅은 인사말 하나로 시작하므로 합계에는 가장 긴 인사말만 반영됩니다.
- **Versions**(버전)는 카드의 버전 히스토리이며, **Details**와 같은 목록입니다.
- **Lorebooks**(로어북)는 카드에 연결된 로어북을 **Open**(열기), **Open beside**와 함께 나열하고 내장 로어북의 항목 수를 보여 줍니다. **Manage lorebooks**(로어북 관리)는 카드의 **Lorebook** 부분으로 이동합니다.

Inspector는 저장 여부와 관계없이 입력한 내용을 보여 줍니다. **Hide panel**(패널 숨기기)로 닫으면 편집기가 다른 편집기와 같은 너비로 가운데에 배치되고, **Show panel**(패널 표시)로 다시 열 수 있습니다. Marinara는 캐릭터 편집기와 페르소나 편집기 모두에 이 선택을 기억합니다. 작은 창과 분할 보기의 각 영역에는 Inspector가 없으며 편집기는 기존과 같은 모습입니다.

자동으로 저장되는 내용은 없습니다. 저장하지 않은 변경 사항이 있는 상태에서 편집기를 나가면 Marinara가 먼저 **Save**, **Don't save**(저장 안 함), **Keep editing**(계속 편집) 중 하나를 묻습니다. 저장 전에 페이지가 다시 로드되면 **Restore**(복원)나 **Discard**(버리기)로 저장하지 않은 변경 사항을 복원하거나 버릴 수 있습니다.

별도 가이드가 있는 부분은 다음과 같습니다.

| 부분 | 가이드 |
| --- | --- |
| **Player setup** | [플레이어 설정](interactive-onboarding.md) |
| **Conversation profile** | [Conversation Mode 프로필](../conversation/profiles.md) |
| **Character lorebook** | [로어북을 캐릭터와 페르소나에 연결하기](../lorebooks/linking-to-characters.md) |
| **Images** | [캐릭터 스프라이트](sprites.md)와 [캐릭터와 페르소나 갤러리](galleries.md). 아래 [Images](#images)을 참고하세요. |
| **Colors**와 **Roleplay stats** | [캐릭터 색상과 롤플레이 스탯](colors-and-stats.md) |

아래 절에서는 **Details**, **Card**, **Images**, **Voice**, **Advanced**와 아바타, 버전 히스토리를 설명합니다.

<a id="images"></a>

## 이미지

**Images**에는 그림 속 캐릭터의 모습에 관한 설정이 모여 있습니다. 맨 위의 버튼으로 각 부분으로 이동할 수 있습니다.

- **Character sheet**(캐릭터 시트): 캐릭터의 참조 이미지입니다. **Manage**(관리)를 클릭해 만들거나 업로드하거나 고르고, 이미지를 생성할 때 아바타보다 우선 사용하려면 **Use character sheet**(캐릭터 시트를 참조로 사용)를 켜세요. [캐릭터 시트](sprites.md#character-sheet)를 참고하세요.
- **Selfie instructions**: 카메라 스타일이나 표정 등 이 캐릭터의 Conversation 셀카에 적용할 선택적 지침입니다. Noodle과 Slurp도 각 설정에서 켜면 이 지침을 사용할 수 있습니다. [셀카](../conversation/selfies.md)를 참고하세요.
- **Sprites**(스프라이트): 표정, 전신 스프라이트, 통화 클립입니다. [캐릭터 스프라이트](sprites.md)를 참고하세요.
- **Gallery**(갤러리): 캐릭터와 함께 보관하는 이미지와 동영상입니다. [캐릭터와 페르소나 갤러리](galleries.md)를 참고하세요.

페르소나의 **Images**도 **Selfie instructions**를 제외하면 같은 부분으로 구성됩니다.

<a id="metadata-tab"></a>
<a id="basics"></a>

<a id="details"></a>

## 세부 정보

**Details**에는 카드의 신원과 정리에 필요한 정보가 들어갑니다. 카드를 분류하고 공유하고 추적하는 데 쓰이며, 대부분은 AI에 전달되지 않습니다.

- **Character ID**(캐릭터 ID). 읽기 전용이며 카드를 저장한 뒤에 나타납니다. **Copy**(복사)를 클릭하면 복사됩니다.
- **Name**(이름). 화면에 표시되는 이름입니다. 프롬프트에서는 `{{char}}`로 쓰입니다. `{{char}}`는 Marinara가 캐릭터 이름으로 바꿔 넣는 자리 표시자입니다.
- **Other names**(다른 이름). `Clark Kent, Kal-El, Mr. Kent`처럼 캐릭터가 쓰는 별명, 전체 이름, 호칭을 입력합니다. 여러 이름을 쉼표로 구분하고 <kbd>Enter</kbd>를 누르거나 **Add**(추가)를 클릭하세요. Roleplay 채팅에서는 이 이름에도 이름 색상을 적용할 수 있습니다. Character Tracker는 이 이름 중 하나로 추적하는 캐릭터를 카드에 연결합니다. [캐릭터 색상](colors-and-stats.md#the-three-colors)을 참고하세요.
- **Creator**(제작자). 카드를 만든 사람입니다. 공유할 때 제작자를 밝히는 데 씁니다.
- **Version**(버전). `1.0`과 같은 카드 버전 번호로, 내보낸 카드에도 포함됩니다(Chub에서 표시됩니다). 새 카드는 `1.0`에서 시작합니다. 언제든 직접 번호를 입력할 수 있습니다. **Version history** 스위치를 켜면 편집기 위쪽의 **Save version**을 사용할 때만 번호가 한 단계 올라갑니다(1.0 → 1.1). **Save**는 번호를 유지합니다. 그 밖의 작업으로는 바뀌지 않습니다. 카드 생성이나 첫 그림 지정, 채팅의 카드 편집기에서 저장한 편집 내용, 에이전트, Professor Mari, 가져오기나 내보내기로는 바뀌지 않습니다. 버전 히스토리는 이 스위치가 켜져 있을 때만 이전 버전을 보관합니다. 스위치를 끄면 번호가 그대로 유지되고 **Save version**은 표시되지 않습니다.
- **Talkativeness**(수다스러움). 0에서 100퍼센트까지의 슬라이더입니다. 그룹 채팅에서 이 캐릭터가 얼마나 자주 말할지 정합니다. 기본값은 50퍼센트입니다.
- **Tags**(태그). 태그 추가 입력란에 태그를 입력하고 <kbd>Enter</kbd>를 누르거나 **Add**(추가)를 클릭하세요. 여러 태그는 쉼표로 구분하세요. 입력란은 라이브러리에서 이미 쓰고 있는 태그를 많이 쓰인 순서대로 추천합니다. 태그 하나는 옆의 X로 지우고, 전부 지울 때는 **Remove all**(전체 삭제)을 클릭하세요.
- **Creator notes**(제작자 노트). AI에 절대 전달되지 않는 비공개 메모입니다.

**Split description into fields**(설명을 필드별로 분할)는 **Version** 아래에 있는 버튼입니다. 라벨이 붙은 텍스트(성격, 외모, 배경 이야기, 시나리오, 규칙, 예시 대화)를 **Description**에서 꺼내 각자의 필드로 옮깁니다. 먼저 짧은 요약이 표시되며, 적용하면 카드가 저장되고 분할 전 카드는 버전 히스토리에 보관됩니다. **Description**이 비어 있으면 이 버튼은 꺼져 있습니다.

**Version history**(버전 히스토리) 패널도 여기에 있습니다. [버전 히스토리](#version-history)를 참고하세요.

<a id="card-tab"></a>
<a id="personality--story"></a>
<a id="appearance"></a>

<a id="card"></a>

## 카드

**Card**는 글을 작성하는 주요 작업 공간입니다. **Description**과 **Dialogue & greetings**는 항상 표시됩니다. 나머지 필드는 **Card** 섹션 끝, 마지막 필드 아래의 한 줄에 **+** 버튼으로 표시됩니다. **+ Summary**(요약), **+ Personality**(성격), **+ Backstory**(배경 이야기), **+ Appearance**(모양), **+ Wardrobe**(옷장), **+ Scenario**(시나리오), **+ Public summary**(공개 요약), **+ Example dialogue**(대화 예시)입니다. 이미 텍스트가 있는 필드는 버튼 대신 필드로 표시됩니다. 클릭하면 필드가 추가됩니다. 각 필드에는 예상 토큰 수가 표시됩니다.

| 필드 | 쓸 내용 | AI에 전달 |
| --- | --- | --- |
| **Summary**(요약) | 라이브러리와 카드 미리보기에 표시할 짧은 개요입니다. | 아니요 |
| **Description** | 캐릭터의 전반적인 정체성과 역할입니다. | 모든 프롬프트 |
| **Personality**(성격) | 기질, 말버릇, 행동 양식입니다. | 예 |
| **Backstory**(배경 이야기) | 지나온 이력, 출신, 중요한 인간관계입니다. | 예 |
| **Appearance**(모양) | 외모, 옷차림, 시각적 특징입니다. AI 아바타 프롬프트의 바탕으로도 쓰입니다. | 예 |
| **Scenario**(시나리오) | 이 캐릭터로 새 채팅을 시작할 때 쓰는 기본 상황입니다. | 예 |
| **Public summary** | 카드에서 비공개 내용을 뺀 부분입니다. | 매크로나 설정에서 요청할 때만 |

**Public summary**는 다른 등장인물이 캐릭터에 대해 보거나 알 수 있는 내용입니다. 외모, 태도, 역할, 평판, 비밀이 아닌 인간관계 등이 해당합니다. 비밀, 속마음, 사적인 과거, 캐릭터를 연기하는 방법에 관한 지시사항은 빼세요. 이 내용은 해당 캐릭터 카드의 일부로 전송되지 않습니다. 프롬프트에서는 `{{publicFace}}` 매크로를 넣은 곳에서만 읽으며, 페르소나에는 `{{personaPublicFace}}`를 씁니다. [프롬프트 매크로](../prompts/macros.md#identity-character-and-persona-macros)를 참고하세요. Individual Roleplay 그룹 채팅에서는 **Others' Public summaries**(다른 캐릭터의 공개 요약)가 다른 캐릭터의 턴에 이 내용을 보냅니다. [Individual 모드의 다른 설정](../chats/group-chats.md#more-individual-settings)을 참고하세요. **Characters**(캐릭터)나 **Persona**(페르소나) 소스가 **Public summary**로 설정된 에이전트는 카드 대신 이 내용을 읽습니다. [기타 설정](../agents/custom-agents.md#other-settings)을 참고하세요. **Send Public summaries**(공개 요약 전송)를 켜면 Roleplay의 Impersonate도 카드 대신 이 내용을 읽습니다. [Impersonate 설정](../chats/guided-and-impersonate.md#the-impersonate-settings)을 참고하세요.

**모양**에는 **서술문**(서술문)와 **이미지 태그**(이미지 태그) 탭이 있습니다. **서술문**는 외모를 설명하는 본문입니다. **Image tags**에는 LoRA 트리거 단어(사용자 지정 이미지 스타일을 켜는 키워드)처럼 이미지 프롬프트에 쓸 짧은 태그를 적습니다. 태그를 입력하면 **이미지 프롬프트에 사용**(이미지 프롬프트에 사용)가 체크되고, 탭의 점이 사용 중임을 보여 줍니다. 체크된 상태에서 태그가 채워져 있으면 이미지 프롬프트는 태그를 적힌 그대로 쓰고, 서술문은 배경 정보로만 포함됩니다. 태그를 보관만 하려면 체크를 해제하세요. 그러면 이미지 프롬프트는 **서술문**를 사용합니다. AI 아바타 프롬프트도 태그를 바탕으로 채워집니다. 내레이터는 항상 **서술문** 텍스트를 봅니다. **Images**의 **외모로 이동**(외모로 이동)로 이곳을 열 수 있습니다. 탭에 전용 마법봉이 있습니다. [마법봉으로 이미지 태그 만들기](#image-tags-from-the-wand)를 보세요.

태그 아래의 **Negative tags**(네거티브 태그)에는 캐릭터를 그릴 때 절대 포함하지 않을 요소를 나열합니다. 예를 들어 긴 머리 캐릭터에 자꾸 앞머리가 생기면 `bangs`를 입력합니다. 이 태그도 **Use for image prompts**(이미지 프롬프트에 사용)를 따르며, 입력하면 이 설정이 체크됩니다. 위쪽 태그를 비워 두면 이미지 프롬프트는 계속 **Prose**(서술문)를 사용하고 네거티브 태그도 함께 사용합니다. 적용 위치는 그림에 따라 다릅니다.

- **캐릭터별 프롬프트를 사용하는 NovelAI**: 해당 캐릭터의 네거티브 프롬프트에만 들어가므로 다른 캐릭터의 앞머리는 유지됩니다.
- **이 캐릭터만 나오는 그림**(일러스트, 셀카, 아바타, 트래커 초상화): 그림의 네거티브 프롬프트에 들어갑니다.
- **다른 이미지 모델에서 여러 캐릭터가 나오는 그림**: 모두에게 적용되는 공통 네거티브 프롬프트에서는 제외됩니다. Illustrator는 그래도 그 특징이 그림에 들어가지 않도록 합니다.

Illustrator에서는 **Attach card appearance**(카드 외형 첨부) 설정을 따릅니다. [Illustrator](../media/illustrator-agent.md)를 참고하세요.

**Dialogue & greetings** 구역에서는 채팅이 어떻게 시작되고 캐릭터가 어떤 말투를 쓰는지 정합니다.

- **First message**. 새 Roleplay 채팅의 첫 메시지입니다. Conversation(대화)과 Game(게임) 채팅은 인사말로 시작하지 않습니다.
- **Alternate greetings**(대체 인사말). 추가로 준비하는 첫 메시지입니다. 새 Roleplay 채팅에서는 첫 메시지의 다른 버전(스와이프)이 되므로 원하는 인사말로 스와이프할 수 있습니다. 위아래 컨트롤로 순서를 바꾸고, X로 하나를 지우세요. 첫 메시지가 1번 인사말이므로 첫 대체 인사말은 2번입니다. 비워 둔 대체 인사말은 저장할 때 제외됩니다.
- **Group-only greetings**(그룹 전용 인사말). 카드에 있는 경우에만 표시됩니다(V3 카드에 포함될 수 있습니다). 카드 제작자가 그룹 채팅용으로 작성한 인사말입니다. 편집하거나 삭제할 수 있고 카드와 내보내기 파일에도 유지되지만, Marinara의 새 채팅은 첫 메시지나 대체 인사말로 시작합니다.
- **Example dialogue**(예시 대화). 캐릭터의 말투를 알려 주는 대화 예시입니다. 예시는 `<START>`로 구분하고, 자리 표시자로 `{{user}}`와 `{{char}}`를 쓰세요.

```text
<START>
{{user}}: Hello!
{{char}}: *waves excitedly* Hey there!
```

인사말과 예시 메시지에는 캐릭터의 Gallery 이미지를 표시할 수 있습니다. [갤러리 이미지를 메시지와 인사말에서 다시 사용하기](galleries.md#reuse-a-gallery-image-in-messages-and-greetings)를 참고하세요. 인사말에 다른 웹사이트의 이미지가 표시되면 **Save images locally**(이미지를 로컬에 저장)로 Gallery에 사본을 보관할 수 있습니다. [인사말의 웹 이미지 저장하기](galleries.md#save-web-images-from-greetings)를 참고하세요.

<a id="write-a-card-field-with-the-wand"></a>

### 마법봉으로 카드 필드 작성하기

**요약**, **설명**, **성격**, **배경 이야기**, **모양**(두 탭 모두), **시나리오**, **Public summary**, **예시 대화**, **첫 메시지**와 각 **Alternate greeting** 필드 위에는 아이콘만 있는 마법봉 버튼이 있습니다. 툴팁에 그 버튼이 작성할 필드가 표시됩니다.

시작하기 전에: 작동하는 텍스트 연결을 설정하세요. [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)를 참고하세요.

1. 필드에 `smart, scientist, handsome`처럼 유지할 아이디어를 적거나 비워 두세요.
2. AI가 참고할 다른 카드 필드를 채우세요. 먼저 저장할 필요는 없습니다.
3. 해당 필드의 마법봉을 클릭하세요. Marinara는 입력한 텍스트를 시작 정보로 삼아 그 필드를 작성합니다. 길이는 입력한 텍스트와 카드에 담긴 내용의 양에 따라 달라집니다. 필드가 글머리 기호나 이름표가 붙은 줄 같은 형식을 쓰거나 텍스트에서 특정 형식을 요청하면 마법봉도 그 형식을 따릅니다.
4. 결과를 수정한 다음 **Save**를 클릭하세요. 이전 텍스트를 되돌리려면 마법봉 작업이 끝났을 때 표시되는 메시지에서 **Undo**(되돌리기)를 클릭하세요.

일부 마법봉은 다른 내용을 작성합니다.

| 필드 | 마법봉이 작성하는 내용 |
| --- | --- |
| **Summary** | 카드의 이름, **Description**, **Personality**, **Backstory**, **Scenario**를 바탕으로 한두 문장을 작성해 필드의 텍스트를 대체합니다. |
| **Example dialogue** | 짧은 대화 예시 두세 개입니다. |
| **First message**와 **Alternate greeting** | 사용자의 답변 여지를 남기는 1~3문단의 첫 메시지 하나입니다. 비어 있는 **Alternate greeting**에서는 다른 인사말과 다른 상황으로 시작합니다. |
| **Public summary** | 카드의 나머지 내용에서 비공개 부분을 뺀 내용입니다. |
| **Appearance**의 **Image tags** | 한 줄의 이미지 태그입니다. [마법봉으로 이미지 태그 만들기](#image-tags-from-the-wand)를 참고하세요. |

마법봉은 **Connections**(연결)에서 **Agents**(에이전트) 작업에 지정한 모델을 사용하며, 없으면 **Main**(메인) 모델을 사용합니다. 그 모델이 실패하면 **If it fails**(실패할 경우)에 설정한 모델이 대신합니다.

마법봉은 저장하지 않은 초안에서 선택한 필드만 바꿉니다. 생성에 실패하면 입력한 텍스트가 그대로 남습니다. 기다리는 동안 그 필드를 수정하거나 다른 카드로 바꾸면, 늦게 도착한 결과가 작업한 내용을 덮어쓰지 않습니다. 마법봉 사용 후 필드를 수정했다면 **Undo**도 그 필드를 건드리지 않습니다. 마법봉을 쓰는 데 Professor Mari는 필요하지 않습니다.

<a id="image-tags-from-the-wand"></a>

#### 마법봉으로 이미지 태그 만들기

**모양**의 **이미지 태그** 마법봉은 카드의 외모 설명, 주로 **모양**에서 태그를 만들고 **이미지 프롬프트에 사용**를 켭니다.

- 외모 설명으로 설명되지 않는 기존 태그(LoRA 트리거 등)는 원문 그대로 맨 앞에 남습니다.
- 그다음 새 태그 `1girl`, `1boy`, `1other` 중 하나와 몸, 머리, 눈, 피부, 얼굴, 무늬의 지속적인 특징이 옵니다. 남은 태그가 없으면 `1girl`, `1boy`, `1other`로 시작합니다.
- 새 태그는 영어 소문자, 쉼표 구분이며 Danbooru(많은 모델이 태그를 학습한 애니메이션 이미지 사이트) 형식입니다.
- 카드에 명시된 특징만 씁니다. 의상, 표정, 포즈, 장소는 장면마다 달라 제외합니다.

실제 Danbooru 태그 목록이 아닌 모델이 만들므로 이미지 모델이 모르는 표현일 수 있습니다. 저장 전에 확인하고 편집하세요.

## 아바타 추가하기

아바타는 채팅과 라이브러리에서 캐릭터를 나타내는 그림입니다.

### 그림 업로드하기

1. 편집기 왼쪽 위 그림 타일의 **Upload**를 클릭하세요.
2. 이미지 파일을 고르세요. 새 그림이 바로 나타납니다.

캐릭터에 아바타가 생기면 **Details** 아래에 아바타 자르기 도구가 나타납니다. 이 도구로 원 안에서 그림을 옮기거나 확대하고, 아바타를 지울 수도 있습니다.

### AI로 아바타 생성하기

시작하기 전에: 이미지 생성 연결을 추가하세요. AI 아바타 버튼은 이미지 생성 연결이 있을 때만 나타납니다. [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)를 참고하세요.

1. 아바타 타일 위에 마우스를 올리고 마법봉 버튼을 클릭하세요. **Generate character avatar**(캐릭터 아바타 생성) 창이 열립니다.
2. **Image generation connection**(이미지 생성 연결)을 고르세요.
3. **Avatar prompt**(아바타 프롬프트)를 확인하거나 고치세요. **Use for image prompts**가 체크되어 있고 **Appearance**의 **Image tags**가 채워져 있으면 그 태그로 시작합니다. 그렇지 않으면 **Appearance**, **Description**, **Personality** 중 먼저 텍스트가 있는 것을 씁니다.
4. 카드에 이미 아바타가 있으면 **Use current avatar as a reference**(현재 아바타를 참조로 사용)를 체크할 수 있습니다. [캐릭터 시트](sprites.md#character-sheet)가 있으면 **Use the character sheet as a reference**(캐릭터 시트를 참조로 사용)을 체크하고 프롬프트를 비워 둘 수 있습니다.
5. **Generate**(생성)를 클릭하세요. 다시 시도하려면 **Regenerate**(재생성)를 클릭하세요.
6. 결과가 마음에 들면 **Use avatar**(아바타 사용)를 클릭하세요.

그림 크기는 **Library → Chat setups → Image settings → Canvases**(라이브러리 → 채팅 구성 → 이미지 설정 → 캔버스)의 **Portraits**(초상화) 캔버스를 따르며, 기본값은 1024 x 1024입니다. **Review prompts before sending**(전송 전 프롬프트 검토)이 켜져 있으면 요청할 때마다 먼저 프롬프트 검토 단계가 나타납니다.

## 음성

**Voice**(음성)에서는 Text to Speech(음성 합성)이 캐릭터의 메시지를 소리 내어 읽을 때 캐릭터의 목소리를 정합니다.

- **Voice**. 이 캐릭터의 목소리입니다. 바꾸면 **Save**를 누르지 않아도 바로 저장됩니다. **Connections**(연결)의 **Voice** 작업 설정에 있는 이 캐릭터의 행과 같은 설정입니다. 비워 두면 기본 목소리를 씁니다. 이 카드가 다른 세계관(AU) 사본인 경우처럼 이름이 같은 다른 카드에 목소리가 있으면, 이 카드도 그 목소리를 쓰기 때문에 빈 입력란에 그 목소리 이름이 표시됩니다.
- **Preview**(미리 듣기). 그 목소리로 짧은 문장을 재생합니다. 문장에는 캐릭터 이름이 들어가고, **Phonetic name**(발음 표기 이름)을 설정했다면 그 이름이 들어갑니다.
- **Phonetic name**. 발음을 바로잡을 때만 쓰는 선택 항목입니다. 카드의 일부이므로 유지하려면 **Save**를 클릭하세요.

Text to Speech가 꺼져 있거나 모든 캐릭터가 한 목소리를 함께 쓰면 **Voice** 입력란 대신 짧은 안내 문구가 표시됩니다. 한 목소리를 함께 쓰는 경우에는 안내 문구에 **Use a voice per character**(캐릭터별 음성 사용)가 함께 나옵니다. **Open Text to speech settings**(TTS 설정 열기)를 누르면 **Connections**의 **Voice** 작업 설정이 열립니다. [Text to Speech(TTS) 설정](../media/tts-setup.md)을 참고하세요.

## 고급

**Advanced**에는 프롬프트 제어 항목이 있습니다. 일반 캐릭터라면 비워 두세요. Conversation, Roleplay, Game 모드에 적용됩니다. Conversation과 Game에서 프리셋은 모드 프롬프트(Conversation 또는 Game 프롬프트)만 제공합니다. 캐릭터의 Post-history instructions나 Depth prompt를 끄지는 않습니다.

- **System prompt**(시스템 프롬프트). 캐릭터별 지시문입니다. 현재 프리셋의 캐릭터 블록, Conversation의 캐릭터 컨텍스트, Game의 캐릭터 카드를 통해 들어갑니다. 채팅의 주 시스템 프롬프트를 대체하지는 않습니다. 다만 SillyTavern과 같은 예외가 있습니다. 캐릭터가 한 명인 Roleplay 채팅에서는 `{{original}}`이 들어 있는 System prompt가 프리셋의 **Main Prompt**를 대체하며, `{{original}}`은 Main Prompt의 텍스트를 나타냅니다.
- **Post-history instructions**(대화 이후 지시사항). 채팅 기록 뒤, AI가 글을 쓰기 직전에 놓이는 텍스트입니다. "Stay in character" 같은 문구가 그 예입니다.
- **Depth prompt**(깊이 주입 프롬프트). 채팅 기록 안에 주입되는 텍스트입니다. **Depth**(깊이)는 몇 개 메시지 앞에 넣을지 정하며, 0은 가장 최근 메시지 바로 뒤입니다. 기본값은 4입니다. **Role**(역할)은 **System**(시스템), **User**(유저), **Assistant**(어시스턴트) 중 하나이며, 기본값은 System입니다. **Post-processing messages**(메시지 후처리)가 **Merge same-role messages**(적용)(기본값)로 설정되어 있으면 System 깊이 프롬프트는 삽입 위치 바로 앞의 메시지 안에 들어갑니다. 사용자 메시지나 AI 메시지 모두 해당합니다. [Peek prompt](../chats/peek-prompt.md)를 참고하세요.

**Regex scripts**(정규식 스크립트) 구역에는 이 캐릭터에만 적용되는 찾아 바꾸기 스크립트가 들어갑니다. [정규식 스크립트](../extending/regex-scripts.md)를 참고하세요.

<a id="use-an-alternate-field-in-selected-chats"></a>

## 선택한 채팅에서 대체 필드 사용하기

대체 필드는 선택한 채팅에서만 같은 캐릭터의 설명, 외모, 배경 이야기 등을 다르게 쓰게 하고, 다른 채팅은 원본을 유지합니다. **Description**, **Personality**, **Backstory**, **Scenario**, **Public face**(공개 요약), **Appearance**, **Example dialogue** 각각의 아래에 **Add alternate field**(대체 필드 추가)가 있습니다. 아직 추가하지 않은 필드에는 이 버튼이 없습니다. 먼저 **Card** 섹션 끝에서 해당 필드의 **+** 버튼(예: **+ Backstory**)을 클릭하세요.

1. 바꾸려는 필드 아래의 **Add alternate field**를 클릭하세요. Marinara가 그 필드의 텍스트를 새 대체 필드에 복사합니다.
2. 선택 사항: **Backstory alternate 1**(배경 이야기 대체 필드 1)처럼 대체 필드의 제목을 클릭하고 `Young` 같은 이름을 입력하세요. 이름은 최대 60자입니다. 이름을 비워 두면 번호가 붙은 제목이 유지됩니다.
3. 대체 필드를 수정하세요. 대체 필드에는 전용 마법봉이 있습니다. 이 마법봉은 대체 필드의 텍스트와 이름을 시작 정보로 쓰며 원본 필드는 바꾸지 않습니다. 텍스트와 이름이 모두 없으면 원본 및 다른 대체 필드와 다른 버전을 작성합니다.
4. **Active in 0 chats**(0개 채팅에서 활성)를 열고 이 대체 필드를 쓸 채팅을 체크하세요. 이 캐릭터가 포함된 채팅만 표시됩니다.
5. **Save**를 클릭하세요.

채팅 안에서도 고를 수 있습니다. **Chat settings**(채팅 설정)를 열고 **Card field alternates**(카드 대체 필드)를 펼치세요. 이 섹션에는 채팅의 페르소나와 채팅에서 대체 필드를 가진 각 캐릭터가 필드마다 메뉴 하나와 함께 표시됩니다. **Original**(원본)을 고르거나 이름으로 대체 필드를 고르세요. 카드는 바로 저장되며, 선택은 다음 답변부터 적용됩니다. 채팅에 대체 필드가 있는 항목이 하나도 없으면 이 섹션은 표시되지 않습니다.

규칙은 다음과 같습니다.

- 한 채팅은 필드마다 대체 필드를 하나만 쓸 수 있습니다. 다른 대체 필드에서 그 채팅을 체크하거나 Chat settings에서 다른 대체 필드를 고르면 그쪽으로 옮겨 갑니다.
- 체크한 채팅이 없으면 대체 필드는 나중에 쓰도록 비활성 상태로 남습니다.
- 비어 있는 대체 필드는 해당 채팅에서 그 필드를 비웁니다.
- **모양** 대체 필드에는 자체 **서술문**와 **이미지 태그** 탭과 자체 **Negative tags**가 있습니다. 해당 채팅에서는 대체 필드의 태그와 네거티브 태그가 카드의 태그를 대신합니다. 태그가 비어 있거나 체크가 해제되어 있으면 카드의 태그가 아니라 대체 필드의 서술문을 이미지 프롬프트에 사용합니다. 새 대체 필드는 카드의 태그도 복사합니다. 전용 **이미지 태그** 마법봉은 대안의 설명과 태그를 읽습니다.
- 채팅별 시나리오와 이미지 외형 덮어쓰기 설정은 계속 우선 적용됩니다.
- **Summary**에는 대체 필드가 없습니다. 이전 버전에서 만든 대체 필드는 카드와 내보낸 파일에 남지만 어디에서도 사용하지 않습니다.
- 캐릭터가 채팅에서 빠지면 그 할당은 일시 중지되며, 캐릭터를 다시 추가하면 재개됩니다.
- 카드 내보내기, 가져오기, 복제, 캐릭터와 페르소나 간 변환에서는 대체 텍스트를 유지하지만 채팅 체크는 지웁니다. 전체 프로필 백업은 체크도 유지합니다.

대체 필드를 삭제하려면 휴지통 버튼을 클릭하고 **Delete**(삭제)로 확인한 다음 **Save**를 클릭하세요. 그 대체 필드를 쓰던 채팅은 원본 필드로 돌아갑니다. 대체 필드를 삭제해도 원본 필드는 삭제되지 않습니다.

<a id="dress-a-character-with-the-wardrobe"></a>

## 옷장으로 캐릭터의 모습 바꾸기

**Wardrobe**(옷장)은 **Card**(카드) 부분의 **Appearance**(외모) 바로 아래에 있습니다. 외모에 덧붙이는 의상과 외모를 대체하는 변신을 보관하므로, 카드 전체를 복사하지 않고도 채팅에서 캐릭터의 모습을 바꿀 수 있습니다. **Chat settings → Wardrobe**(채팅 설정 → 옷장)에서 캐릭터가 착용할 항목을 고르세요. [옷장: 의상과 변신](wardrobe.md)을 참고하세요.

<a id="version-history"></a>

## 버전 히스토리

**Version history** 스위치가 켜져 있으면 카드를 변경하여 저장할 때마다 **Details** 아래의 **Version history**에 스냅샷이 추가됩니다. **Save**와 **Save version** 모두 같습니다. 그 전까지는 `Previous card states will appear here after the next edit.`이 표시됩니다. 저장된 스냅샷 수는 카운터로 확인할 수 있습니다. 더 새로운 카드로 캐릭터를 업데이트할 때는 스위치가 꺼져 있어도 항상 먼저 스냅샷을 저장합니다. [이미 있는 캐릭터 업데이트하기](import-export.md#update-a-character-you-already-have)를 참고하세요.

저장된 버전과 현재 카드를 비교하려면 다음과 같이 하세요.

1. **Details**를 여세요.
2. **Version history**에서 저장된 버전을 클릭하세요. 비교 창이 열리고 카드 필드를 나란히 보여 주며, 달라진 필드마다 표시해 줍니다.

이전 버전으로 되돌리려면 다음과 같이 하세요.

1. 그 버전의 비교 창을 열거나, 목록에서 그 버전의 복원 아이콘을 클릭하세요.
2. **Restore this version**(이 버전 복원)을 클릭한 다음 확인하세요.

Marinara는 먼저 현재 카드를 버전 히스토리에 저장합니다(이미 그 버전과 같으면 저장하지 않습니다). 그래서 나중에 다시 되돌릴 수 있습니다.

패널의 다른 컨트롤은 다음과 같습니다.

- 연필 아이콘은 복원하지 않고 스냅샷의 카드 버전 번호를 바꿉니다.
- 휴지통 아이콘은 스냅샷을 지웁니다. 현재 카드는 바뀌지 않습니다.
- **Reset**(초기화)은 저장된 스냅샷을 모두 지우고 카드 버전을 1.0으로 되돌립니다. Marinara가 확인을 요청하며, 이 작업은 되돌릴 수 없습니다. 저장하지 않은 편집 내용이 있으면 **Reset**은 꺼져 있습니다.

## 에이전트가 제안한 카드 수정 검토하기

Roleplay 채팅에서는 선택 사항인 에이전트가 장면을 바탕으로 카드 필드의 작은 수정을 제안할 수 있습니다. 이때 **Review character card updates**(캐릭터 카드 업데이트 검토) 창이 열리므로 무엇을 남길지 직접 정합니다. 제안된 수정마다 다음 중 하나를 고르세요.

- **Approve**(승인)는 수정을 적용하고 버전 히스토리 항목을 추가합니다. 버전 번호는 그대로 유지됩니다.
- **Regenerate**는 에이전트에게 다시 시도하도록 요청합니다.
- **Reject**(거부)는 제안을 버립니다.

제안이 만들어진 뒤 텍스트가 바뀌었다면, 앱이 먼저 경고한 다음에야 강제로 적용할 수 있게 합니다. 이런 에이전트를 켜고 끄는 방법은 [에이전트: 채팅을 도와주는 AI](../agents/agents-overview.md)를 참고하세요.

## 작동하지 않을 때

- **마법봉이 아무 반응이 없거나 실패합니다.** 작동하는 텍스트 연결이 있는지 확인하세요. 실패해도 초안은 절대 덮어쓰이지 않습니다.
- **AI 아바타 버튼이 없습니다.** 먼저 이미지 생성 연결을 추가하세요.
- **Professor Mari를 삭제할 수 없습니다.** Professor Mari는 Marinara가 시작할 때마다 초기화하는 기본 캐릭터입니다. [Professor Mari, 앱 안의 어시스턴트](../home/professor-mari.md)를 참고하세요.

## 관련 가이드

- [옷장: 의상과 변신](wardrobe.md)
- [페르소나](personas.md)
- [캐릭터 카드 가져오기와 내보내기](import-export.md)
- [캐릭터 라이브러리 정리하기](library-organization.md)
