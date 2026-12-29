# Preset Editor와 프롬프트 관리

프리셋은 프롬프트의 설계도를 저장해 둔 것입니다. 프롬프트는 Marinara가 답변마다 모델에 보내는 글입니다. 프리셋은 무엇을 어떤 순서로 넣을지 정합니다. 직접 작성한 지시, 캐릭터 카드, 페르소나, 채팅 기록, 로어북 항목 등이 여기에 들어갑니다. **Preset Editor**(프리셋 편집기)로 프리셋을 만든 다음 채팅에 지정하세요.

프리셋은 **Roleplay**(롤플레이) 채팅에서 Sections로 전체 프롬프트를 조립합니다. **Conversation**(대화)과 **Game**(게임) 채팅도 프리셋을 쓰지만, Conversation 프롬프트나 Game 프롬프트 하나(편집기의 **Conversation Mode**(대화 모드)와 **Game Mode**(게임 모드) 입력란)와 **Parameters**(파라미터)만 사용합니다. 이것이 Conversation을 시작할 때 고르는 **Preset**(프리셋)입니다. [Conversation과 Game 채팅](#conversation-and-game-chats)을 참고하세요. 프리셋에는 API 키가 필요 없지만, 프롬프트를 보내려면 동작하는 연결이 있어야 합니다. [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)를 참고하세요.

## 채팅에 프리셋 지정하기

프리셋은 채팅이 사용해야 비로소 동작합니다. **Roleplay** 채팅에서는 아래 두 곳 중 한 곳에서 프리셋을 지정할 수 있습니다. 직접 만들려면 [프리셋 만들기](#create-a-preset)를 참고하세요.

**Presets**(프리셋) 패널에서 지정하기:

1. 채팅을 여세요.
2. **Presets** 패널에서 프리셋 행을 찾으세요. 컴퓨터에서는 행 위에 마우스를 올리면 버튼이 나타납니다.
3. 체크 표시 모양의 **Assign to chat**(채팅에 할당) 버튼을 클릭하세요. 체크 표시는 프리셋이 사용 중이라는 뜻입니다. 다시 클릭하면 지정이 해제됩니다.

**Chat settings**(채팅 설정)에서 지정하기:

1. 채팅을 연 다음 **Chat settings**를 여세요.
2. **Prompt preset**(프롬프트 프리셋)을 찾아 드롭다운에서 프리셋을 고르세요.

프리셋에 변수가 있으면 **Configure preset variables**(프리셋 변수 구성) 창이 열립니다. [프리셋 변수](preset-variables.md)를 참고하세요. 프리셋을 바꾸면 앞서 고른 변수 값은 지워집니다.

<a id="create-a-preset"></a>

## 프리셋 만들기

1. **Library → Presets**(라이브러리 → 프리셋)를 여세요. Library는 오른쪽에 있습니다.
2. **New preset**(새 프리셋)을 클릭하세요. 아직 저장되지 않은 새 프리셋이 페이지로 열립니다.
3. **Name**(이름)을 입력하세요. 필수 입력란입니다. 원하면 **Description**(설명)도 추가하세요.
4. 위쪽의 **Save**(저장)를 클릭하세요. 이 전에는 아무것도 저장되지 않습니다. 프리셋이 기본 프롬프트 순서로 **Preset Editor**에서 열립니다.
5. 왼쪽의 **Prompt order**(프롬프트 순서) 아래에서 프롬프트를 구성하세요.
6. 오른쪽 위의 **Save**(저장)를 클릭하세요.

편집기는 저절로 저장하지 않습니다. 바꿀 때마다 **Save**를 클릭하세요. 저장하지 않은 편집 내용이 있는 채로 나가면 **Keep editing**(계속 편집), **Discard**(변경 취소), **Save & close**(저장 & 닫기) 버튼이 있는 경고가 나타납니다.

프리셋을 내보내려면 위쪽의 **⋯** 메뉴를 열고 **Export**(내보내기)를 고르세요. 저장하지 않은 편집 내용이 있으면 Marinara가 먼저 저장하라고 요청합니다. SillyTavern에서 가져올 수 있는 파일로 저장하려면 같은 메뉴에서 **Export for SillyTavern**(SillyTavern용으로 내보내기)을 고르세요. [SillyTavern용으로 내보내기](#export-for-sillytavern)를 참고하세요. 삭제하려면 위쪽의 **⋯** 메뉴를 열고 **Delete preset**(프리셋 삭제)을 고르세요. 클래식 레이아웃에서는 내보내기가 위쪽 화살표 아이콘(툴팁 **Export preset**(프리셋 내보내기))이고, 삭제가 휴지통 아이콘입니다.

<a id="export-for-sillytavern"></a>

### SillyTavern용으로 내보내기

**Export for SillyTavern**은 프리셋을 SillyTavern 채팅 완성 프리셋으로 저장합니다. SillyTavern의 **AI Response Configuration** 패널에서 가져오세요. 파일에는 다음 내용이 유지됩니다.

- 프롬프트 순서, 각 프롬프트의 역할, 켜짐/꺼짐 상태, 깊이 주입.
- 프롬프트 텍스트에 기록된 XML 또는 Markdown 래핑. 그룹은 내부 프롬프트를 감싸는 여는 프롬프트와 닫는 프롬프트가 됩니다.
- SillyTavern 자체 마커로 변환된 Character, Persona, World Info, Chat Examples, Chat History 마커.
- 프리셋의 기본 선택값으로 채워진 `{{POV}}` 같은 프리셋 변수.
- temperature, Top P, Top K, Min P, 페널티, 어시스턴트 프리필.
- 프리셋에 연결된 정규식 스크립트.

Chat Summary, Memory Recall, 에이전트 데이터처럼 SillyTavern에서 지원하지 않는 마커는 제외됩니다. **Export**(Marinara 자체 파일)는 모든 내용을 유지합니다.

## Presets 페이지

**Library → Presets**에는 프리셋이 **Description**, **Sections**, **Author**(작성자), **Default**(기본값), **Updated**(업데이트됨) 열이 있는 표로 나열됩니다. 위쪽에는 **Import**(가져오기)(`.json` 파일 불러오기)와 **New preset**이 있습니다. **All**(전체) / **Defaults**(기본값)로 목록을 좁히고, 검색 옆의 **Tags**(태그)로 고른 태그가 붙은 프리셋만 볼 수 있습니다(가져온 프리셋에는 **Imported**(가져옴)와 **ST** 같은 출처 태그가 붙습니다). **List**(목록) / **Gallery**(갤러리)로 보기를 전환하며, 정렬 메뉴에서는 **Recently edited**(최근 편집순), **A to Z**(오름차순), **Z to A**(내림차순), **My order**(내 순서)를 고를 수 있습니다. 프리셋을 클릭하면 열립니다.

프리셋을 정리하는 방법은 다음과 같습니다.

- 행 끝의 **⋯** 버튼을 클릭하거나 행을 오른쪽 클릭하면 **Duplicate**(복제), **Move to folder**(폴더로 이동), **Export**(내보내기), **Export for SillyTavern**, **Select**(선택), **Delete**(삭제)가 나타납니다. **Duplicate**는 수정 가능한 사본을 만들어 엽니다. 기본 제공 프리셋을 사용자 지정하려면 이 방법을 쓰세요. 기본 프리셋은 삭제할 수 없습니다.
- **Delete**(삭제)는 로어북을 **Recently deleted**(최근 삭제 항목)로 옮기며, 확인 메시지에 **Undo**(되돌리기)가 표시됩니다. 30일 안에 그곳에서 복원하면 항목과 캐릭터 및 채팅 연결도 함께 돌아옵니다. [최근 삭제 항목](../chats/managing-chats.md#recently-deleted)을 참고하세요.
- **New folder**(새 폴더)(제목 옆의 폴더 아이콘)로 프리셋을 묶습니다. 프리셋을 폴더 위로 끌어다 놓거나 **Move to folder**를 쓰세요.
- **Delete**는 직접 만든 프리셋을 **Recently deleted**로 이동하며, 확인 메시지에 **Undo**(되돌리기)가 표시됩니다. 30일 이내에 그곳에서 복원하세요. 내장 프리셋을 삭제하면 대신 기본값으로 복원됩니다. [최근 삭제한 항목](../chats/managing-chats.md#recently-deleted)을 참고하세요.
- **Select**(제목 옆의 체크 아이콘)로 프리셋을 여러 개 고른 다음, 아래쪽 막대에서 **Move to folder**, **Export**(`marinara-presets.zip` 하나로 내보내기), **Delete**를 사용할 수 있습니다.

정규식 스크립트에는 [라이브러리 → 정규식 스크립트](../extending/regex-scripts.md)라는 별도 페이지가 있고, 사용자 지정 도구에도 [라이브러리 → 사용자 지정 도구](../extending/custom-tools.md)라는 별도 페이지가 있습니다.

## 클래식 레이아웃의 Presets 패널

패널에는 **Prompts**, **Regexes**(정규식), **Tools**(도구), **Chat setups**(채팅 구성)의 네 탭이 있습니다. 각 탭 맨 위에는 같은 버튼 줄과 검색창이 있습니다. **Prompts** 탭에서는 **Create preset**으로 만들고, **Import preset**으로 `.json` 파일을 불러오며, **Select presets**로 여러 프리셋을 한 번에 내보내거나 삭제하세요. **Select all presets**는 검색 결과에 표시된 모든 프리셋을 체크합니다. **Regexes** 탭에는 정규식 스크립트가 있습니다. [정규식 스크립트](../extending/regex-scripts.md#manage-your-scripts)를 참고하세요. **Tools** 탭에는 사용자 지정 도구가 있습니다. [사용자 지정 도구](../extending/custom-tools.md)를 참고하세요. **Chat setups** 탭에는 채팅 구성이 있습니다. [채팅 구성](../chats/settings-profiles.md#the-chat-setups-tab)을 참고하세요.

- **Search presets**는 목록을 걸러 냅니다.
- 정렬 메뉴에서는 **Manual order**(수동 정렬), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Most tokens**(토큰이 많은 순), **Fewest tokens**(토큰이 적은 순) 중에서 고릅니다. 크기는 프리셋이 항상 보내는 활성 섹션의 텍스트 자체를 기준으로 계산합니다. 캐릭터, 로어북, 채팅 기록 등의 마커 섹션은 채팅별로 채워지므로 집계에 포함되지 않습니다. 각 행에 추정 크기가 표시됩니다. **Manual order**에서는 행을 끌거나, 포커스가 있는 행에서 <kbd>Alt</kbd>+<kbd>Up</kbd> 또는 <kbd>Alt</kbd>+<kbd>Down</kbd>을 누르세요. 터치스크린에서는 행을 길게 눌러 집어 드세요.
- **New folder**(새 폴더)로 프리셋을 폴더로 묶을 수 있습니다. 프리셋을 폴더 위로 끌어다 놓고, 폴더 이름은 더블 클릭하거나 두 번 탭해서 바꾸세요. 폴더 안에 폴더를 넣을 수 있습니다. [폴더 안의 폴더](../characters/library-organization.md#folders-inside-folders)를 참고하세요.

각 행에는 이름, 래핑 형식, 섹션 개수, 작성자가 표시됩니다. 기본 프리셋에는 **DEFAULT**(기본) 배지가 붙습니다. 행을 클릭하면 프리셋이 열립니다.

## Preset Editor의 페이지

편집기 왼쪽 열에는 **Preset**(프리셋) 아래에 프리셋의 페이지가 나열되고, 그 아래 **Prompt order**에 섹션 목록이 표시됩니다. 페이지나 섹션을 클릭하면 오른쪽에 열립니다. 휴대폰에서는 같은 페이지 목록으로 편집기가 열리며, **Overview**는 **Details**(세부 정보)라는 이름으로 표시됩니다. 클래식 레이아웃에서는 페이지가 위쪽의 탭이며, **Prompt order**는 **Sections**(섹션) 탭입니다.

| 페이지 | 내용 |
| --- | --- |
| **Overview**(개요) | 이름, 설명, 래핑 형식, 작성자. |
| **Mode prompts**(모드 프롬프트) | Conversation 채팅과 Game 채팅의 모드 프롬프트, **Game story settings**. 클래식 레이아웃의 **Prompts** 탭입니다. |
| **Variables**(변수) | 프리셋의 변수. [프리셋 변수](preset-variables.md)를 참고하세요. |
| **Prompts** | Conversation 채팅과 Game 채팅의 모드 프롬프트. |
| **Regex**(정규식) | 이 프리셋에 연결된 정규식 스크립트와 **Scoped regex default**(범위 정규식 기본값). [정규식 스크립트](../extending/regex-scripts.md)를 참고하세요. |
| **Prompt order** | 블록과 마커로 짜는 프롬프트 구조. [섹션과 마커](#sections-and-markers)를 참고하세요. |

### 개요

- **Name**은 **Presets** 패널에 표시되는 제목입니다.
- **Description**은 짧은 요약입니다.
- **Wrap format**(감싸기 형식)은 섹션을 어떤 형식으로 만들지 정합니다([래핑 형식](#wrap-formats) 참고).
- **Author**(작성자)는 선택 사항인 제작자 이름으로, 프리셋을 공유할 때 쓸모가 있습니다.
- **Tags**는 Presets 페이지의 **Tags** 필터에 쓰도록 프리셋을 분류합니다. 태그를 입력하고 Enter를 누르거나, 태그의 **×** 를 클릭해 제거하세요.

읽기 전용 카드 두 개에 **Sections**와 **Groups**(그룹) 개수가 표시됩니다.

### 모드 프롬프트

- **Conversation Mode**(대화 모드)는 이 프리셋의 Conversation 프롬프트를 넣는 텍스트 상자입니다. 비워 두면 내장 프롬프트를 씁니다.
- **Roleplay Mode**(롤플레이 모드)는 여기서 편집할 수 없습니다. Roleplay는 **Sections**에서 조립한 프롬프트를 씁니다.
- **Game Mode**(게임 모드)는 이 프리셋의 Game 프롬프트를 넣는 텍스트 상자입니다. 비워 두면 내장 프롬프트를 씁니다.
- **Game story settings**(게임 이야기 설정)는 Game Mode에 이야기 스타일, 폭력, 콘텐츠 제한을 적용합니다. [게임 이야기 설정](#game-story-settings)을 참고하세요.

<a id="game-story-settings"></a>

#### 게임 이야기 설정

프리셋에 스토리 스타일, 폭력 묘사 수준, 콘텐츠 제한 사항을 담아 Game Mode에 적용하면 게임마다 설정할 필요가 없습니다. [스토리 스타일, 폭력 묘사, 콘텐츠 제한 사항](../game/story-settings.md#story-style-violence-and-content-boundaries)을 참고하세요.

1. **Mode prompts**의 **Game story settings** 아래에서 **Bring story settings to games that use this preset**을 켜세요.
2. **Story style**과 **Violence** 수준을 고르세요. **Follow rating**은 각 게임의 폭력을 해당 등급의 기본값으로 유지합니다.
3. 선택 사항: **Content boundaries**를 한 줄에 하나씩 적으세요.
4. **Save**(저장)를 클릭하세요.

설정 페이지나 **Chat settings → Prompt preset**에서 게임에 프리셋을 고르면 게임이 프리셋의 이야기 스타일과 폭력 수준을 적용합니다. 프리셋의 콘텐츠 제한은 게임에 이미 있는 제한에 추가되므로 게임 자체의 제한은 하나도 지워지지 않습니다. 나중에 프리셋을 편집해도 이미 그 프리셋을 고른 게임은 바뀌지 않습니다. 이 설정은 프리셋을 복제하거나 내보내거나 가져올 때 유지됩니다.

## Marinara's Universal Preset 편집하기

**Marinara's Universal Preset**(Marinara 범용 프리셋)은 내장 프리셋이며, **Presets** 패널에서 **Built-in**(내장)으로 표시됩니다. 다른 프리셋처럼 열어서 편집하세요. Marinara를 업데이트해도 편집한 내용은 유지됩니다.

편집한 내용을 되돌리려면 내장 버전을 복원하세요.

1. 프리셋을 여세요. 내장 버전과 달라지면 상단 바에 원형 화살표 아이콘(툴팁 **Restore defaults**(기본값 복원))이 표시됩니다.
2. 아이콘을 클릭한 다음 **Restore defaults**를 클릭해 확인하세요. 저장한 내용과 저장하지 않은 내용을 포함한 프리셋의 편집 내용이 교체됩니다.

**Presets** 패널에서 프리셋을 삭제해도 제거하는 대신 기본값을 복원하므로, 사용 중인 채팅에서 계속 유지됩니다.

업데이트로 이 프리셋의 새 버전이 나오면, Marinara는 프리셋을 편집하지 않은 경우에만 새 버전을 적용합니다. 편집했다면 편집 내용이 유지되며, **Restore defaults**는 현재 프리셋을 새 버전으로 교체합니다.

이 프리셋은 프롬프트 텍스트는 제공하지만 생성 파라미터는 제공하지 않으므로 **Parameters** 페이지에 설정이 없습니다. 예전에 저장된 샘플링, 추론, 서식, 토큰 설정은 무시되고, 대신 연결 설정, 채팅별 덮어쓰기, 앱 기본값이 적용됩니다.

<a id="sections-and-markers"></a>

## 섹션과 마커

프롬프트는 **Prompt order**에서 만듭니다. 섹션은 위에서 아래 순서로 조립됩니다.

1. **Add section**(섹션 추가)을 클릭하세요.
2. **Prompt block**(프롬프트 블록), 마커 또는 에이전트 섹션을 고르세요. 목록은 섹션이 삽입하는 내용에 따라 묶여 있으며, 검색창에서 이름이나 설명으로 찾을 수 있습니다. **In preset**(프리셋에 있음)은 프리셋에 이미 있는 항목을 표시합니다.

**Prompt block**은 직접 쓰는 글입니다. 시스템 지시, 어조 규칙처럼 모든 프롬프트에 넣고 싶은 것을 씁니다. 마커에는 자체 글이 없습니다. Marinara가 프롬프트를 보낼 때 채팅의 실제 내용으로 채웁니다.

| 마커 | 삽입되는 내용 |
| --- | --- |
| **Character Info** | 현재 캐릭터 카드의 세부 정보. |
| **Persona**(페르소나) | 현재 페르소나의 세부 정보. |
| **Chat History**(채팅 히스토리) | 채팅 메시지. |
| **최근 기록** | **채팅 히스토리**에서 가져온 최신 메시지. [Recent History로 기록 나누기](#split-the-history-with-recent-history) 참고. |
| **Chat Summary**(채팅 요약) | 취합된 채팅 요약. |
| **Older Summaries**(이전 요약) | **Semantic retrieval**(의미 기반 검색)이 답변을 위해 회상한 이전 요약으로, **Chat Summary**에서 가져옵니다. [Older Summaries로 회상한 요약 옮기기](#move-recalled-summaries-with-older-summaries)를 참고하세요. |
| **Dialogue Examples** | 캐릭터의 예시 대화. |
| **Lorebook Marker (All)** | 활성 로어북 항목 전체. |
| **Lorebook Marker (Before)** | 앞에 들어가도록 설정한 로어북 항목. |
| **Lorebook Marker (After)** | 뒤에 들어가도록 설정한 로어북 항목. |
| **Memory Recall**(기억 회상) | [Memory Recall](../agents/memory.md)이 답변마다 찾는 기억. 이 마커가 없으면 채팅 기록 바로 앞에 들어갑니다. |

마커 행에는 **MARKER**(마커) 배지가 붙습니다. 대부분의 마커에는 직접 입력할 수 없습니다. 로어북 항목을 앞과 뒤로 나누려는 것이 아니라면 **Lorebook Marker (All)** 을 쓰세요.

드물게 쓰는 마커가 다섯 가지 더 있습니다.

- **Current scene summary**(현재 장면 요약)와 **Recalled scenes**(회상된 장면)는 Advanced Memory Recall이 만든 요약을 배치합니다. **Recalled scenes** 마커가 없으면 요약은 채팅 기록 앞에 나타납니다. [Advanced Memory Recall](../agents/advanced-memory.md#preset-placement)을 참고하세요.
- **Others' Public summaries**(다른 캐릭터의 공개 요약)는 **Others' Public summaries**가 켜진 Individual 모드의 그룹 Roleplay 채팅에서 다른 캐릭터의 공개 요약을 배치합니다. 등장인물 정보를 한데 모으려면 **Character Info**나 **Persona** 옆에 두세요. 이 마커가 없거나 숨겨져 있으면 첫 시스템 메시지 바로 뒤에 들어갑니다. [그룹 채팅](../chats/group-chats.md)을 참고하세요.
- **Current Wardrobe**(현재 옷장)는 이 채팅에서 각 캐릭터가 무엇을 입고 있는지 알려 주는 메모를 배치합니다. 이 마커가 없으면 채팅 기록 바로 뒤에 들어갑니다. 메모를 빼려면 마커를 숨기세요. [캐릭터 만들기와 편집](../characters/creating-and-editing-characters.md)을 참고하세요.
- **ID macro cards**(ID 매크로 카드)는 캐릭터의 카드 ID를 이중 중괄호 안에 입력해 프롬프트로 불러온 캐릭터 카드를 배치합니다. 이 마커가 없으면 기본 위치에 들어갑니다. [프롬프트 매크로](macros.md)를 참고하세요.

활성화된 **Dialogue Examples** 마커가 없으면, 비어 있지 않은 예시 대화가 프리셋의 래핑 형식에 맞춰 **Character Info**의 시나리오 뒤에 덧붙습니다. 위치를 직접 정하려면 이 마커를 추가하세요. Marinara가 예시 대화를 두 번 넣는 일은 없습니다.

채팅에 활성 로어북이 있는데 프리셋에 로어북 마커가 없으면 "Add a lorebook marker when this preset should receive active lorebook entries."라는 경고가 나타납니다. 항목이 모델에 전달되도록 로어북 마커를 추가하세요. [로어북 개요](../lorebooks/overview.md)를 참고하세요.

"inject as section"을 켠 사용자 지정 에이전트가 있으면 추가 메뉴에 **Agent sections**(에이전트 섹션)가 나타납니다. 각 섹션은 해당 에이전트의 최신 출력을 넣으며, 그 앞뒤로 직접 지시를 덧붙일 수 있습니다.

### 섹션 편집하기

1. 섹션 이름이나 화살표를 클릭해 펼치세요.
2. **Name**이나 역할(**System**, **User**, **Assistant**)을 바꾸세요.
3. **Prompt block**이라면 **Content**(내용)를 편집하세요. 내용에는 [매크로](macros.md)를 쓸 수 있습니다.
4. 오른쪽 위의 **Save**를 클릭하세요.

행의 컨트롤은 다음과 같습니다.

- **Duplicate**(복제)는 섹션을 복사합니다.
- 눈 아이콘은 섹션을 켜거나 끕니다.
- **Delete**(삭제)는 섹션을 지웁니다.
- 순서를 바꾸려면 손잡이를 끌거나, 위아래 화살표를 쓰거나, 터치스크린에서 길게 누르세요.

### 그룹

그룹은 여러 섹션을 컨테이너 하나로 묶습니다.

1. **Prompt order** 아래에서 **Groups**를 클릭한 다음 **New group**(새 그룹)을 클릭하세요.
2. 그룹 이름을 클릭해 이름을 바꾸세요.
3. 섹션을 펼치고 **Group**(그룹) 드롭다운에서 그 그룹을 고르세요.

**XML**이면 그룹은 부모 태그 하나가 됩니다. **마크다운**이면 제목 하나가 됩니다. 같은 그룹이라도 서로 붙어 있지 않은 섹션은 각각 따로 태그나 제목을 받습니다. 그룹을 삭제해도 섹션은 삭제되지 않습니다. 섹션은 그대로 남지만 더 이상 그룹에 속하지 않습니다.

### 위치와 깊이

각 섹션의 편집기에는 **Position**(위치)이 있습니다.

- **Ordered (in sequence)**(순서대로)는 섹션을 목록에 놓인 자리에 그대로 넣습니다. 보통은 이 방식을 씁니다.
- **Depth (from end of chat)**(깊이, 채팅 끝 기준)은 **Depth**(깊이) 숫자를 써서, 채팅 끝에서 지정한 메시지 수만큼 위쪽에 섹션을 넣습니다. 깊이가 0이면 마지막 메시지 뒤에 들어갑니다. 모델이 최신 메시지 가까이에서 봐야 하는 당부에 쓰세요. **Post-processing messages**(메시지 후처리)가 **Merge same-role messages**(기본값)로 설정되어 있으면, 이 방식으로 배치하거나 **Chat History** 뒤에 배치한 System 섹션은 사용자 메시지든 AI 메시지든 해당 섹션 바로 앞의 메시지 안에 담아 전송합니다.

<a id="wrap-formats"></a>

## 래핑 형식

**Overview** 페이지의 **Wrap format**은 각 섹션을 어떻게 감쌀지 정합니다.

| 형식 | 결과 |
| --- | --- |
| **XML** | 각 섹션이 태그 안에 들어갑니다. 그룹은 부모 태그가 됩니다. 기본값입니다. |
| **Markdown**(마크다운) | 각 섹션에 제목이 붙습니다. 그룹은 한 단계 위의 제목이 됩니다. |
| **NONE** | 감싸지 않습니다. 내용이 쓴 그대로 전송됩니다. |

대부분의 모델에는 XML이 잘 맞습니다. 태그가 없을 때 모델이 더 잘 답하는 경우에만 다른 형식을 시도해 보세요.

**Prompt block** 하나만 태그나 제목 없이 보내려면 그 블록을 펼치고 **Send without wrapper**(래퍼 없이 전송)를 켜세요. 그룹의 태그가 여전히 블록을 감쌀 수 있으므로, 아무것도 감싸지 않은 상태로 보내려면 블록을 그룹에서 빼세요. 마커는 항상 래퍼를 유지하며, 형식이 **NONE**이면 이 스위치는 표시되지 않습니다.

<a id="conversation-and-game-chats"></a>

## Conversation 채팅과 Game 채팅

이 채팅들은 Sections로 프롬프트를 조립하지 않습니다. 프리셋의 **Conversation Mode**나 **Game Mode** 입력란에 있는 모드 프롬프트 하나를 쓰며, 입력란이 비어 있으면 내장 프롬프트를 씁니다. New Conversation 화면의 **Preset** 선택기에서 고르고, 나중에 Chat settings에서 바꿀 수 있습니다. **Chat settings**의 **Prompt preset** 섹션에는 저장된 프리셋이 나열된 **Prompt source**(프롬프트 소스) 드롭다운이 있습니다. 처음에는 **Default conversation prompt**(기본 대화(콘보) 프롬프트) 또는 **Default game prompt**(기본 게임 프롬프트)로 시작하며, 프리셋이 하나도 없으면 **No presets available**(사용 가능한 프리셋 없음)이라고 표시됩니다. **Presets** 패널에서는 지정 버튼에 "Prompt presets are not available in conversation mode."가 표시됩니다.

드롭다운 아래의 배지는 프롬프트를 어디서 가져오는지 보여 줍니다.

| 배지 | 의미 |
| --- | --- |
| **Default** | 내장 프롬프트. |
| **Preset** | 고른 프리셋의 프롬프트. |
| **Style**(스타일) | 선택한 GM 프롬프트 스타일의 프롬프트. Game 채팅에만 있습니다. |
| **Custom** | 이 채팅에만 적용되는 채팅 전용 편집본. 다른 모든 것보다 우선합니다. |

텍스트 상자에는 사용 중인 프롬프트가 표시됩니다. 내용을 고치면 채팅 전용 사본이 만들어집니다. 입력한 글이 프리셋이나 기본값과 완전히 같으면 Marinara는 사용자 지정이 아닌 것으로 처리합니다. 사용자 지정 편집본이 있는 동안에는 툴팁이 **Reset to default prompt**(기본 프롬프트로 초기화)인 초기화 아이콘이 나타납니다.

Game 채팅에는 컨트롤이 더 있습니다. **Story style**, **Violence**, **Content boundaries**, **Rating guidelines**(등급 지침)는 게임 이야기에 무엇이 들어갈 수 있는지 정합니다. [게임 도중 변경하기](../game/story-settings.md#change-them-during-a-game)를 참고하세요. 프롬프트를 조정하는 컨트롤도 두 개 있습니다. **GM prompt style**(GM 프롬프트 스타일)은 Game 프롬프트만 대체하며, 채팅 전용 편집본이 여전히 우선합니다. **Extra instructions**(추가 지침)는 Game 프롬프트에 글을 덧붙입니다. 길이는 2000자까지이며, "Write in the style of Terry Pratchett." 같은 지시를 넣을 수 있습니다.

<a id="order-sections-for-prompt-caching"></a>

## 프롬프트 캐시를 위한 섹션 순서 정하기

프롬프트 캐시는 서비스가 이미 읽은 프롬프트의 앞부분을 재사용하게 하므로, 긴 채팅의 비용이 줄고 답변이 빨라집니다. 서비스는 지난 메시지 이후 처음 바뀐 텍스트 앞까지만 프롬프트를 재사용합니다. 따라서 바뀌지 않는 텍스트는 위쪽에 두고, 자주 바뀌는 텍스트는 프롬프트 뒤쪽에 두세요. 요금과 캐시에 필요한 최소 길이는 제공자와 모델에 따라 다릅니다.

메시지마다 자주 바뀌는 텍스트:

- **회상한 기억.** 기본적으로 채팅 기록 앞에 배치되므로, 기억이 바뀌면 서비스가 캐시된 기록을 재사용할 수 없습니다. 기억을 직접 배치하려면 프리셋에 **Memory Recall** 마커를 추가하세요. **Chat History** 아래로 끌거나 **Position**을 **Depth (from end of chat)** 로 설정해 기록 안에 넣으세요. 모델이 이야기보다 기억을 먼저 읽으면 답변이 기억을 더 잘 따르므로, 기본적으로 기록 앞에 배치합니다.
- **회상한 요약.** **Semantic retrieval**이 회상하는 요약도 같은 식으로 바뀝니다. **Older Summaries** 마커를 쓰면 그 요약을 기록 아래로 옮길 수 있습니다. [회상된 요약을 Older Summaries로 옮기기](#move-recalled-summaries-with-older-summaries)를 참고하세요.
- 로어북 항목이나 에이전트 섹션처럼 **이야기 도중 바뀌는 세부 정보**. **Chat History**와 **Recent History** 사이에 두세요. [Recent History로 기록 나누기](#split-the-history-with-recent-history)를 참고하세요.
- **판정 블록과 프리셋 변수.** 판정 분기나 판정이 바꾼 변수 값이 달라지면 그 지점부터 재사용이 중단됩니다. 바뀌지 않은 앞부분은 여전히 재사용할 수 있습니다. [판정 블록과 프롬프트 캐시](#decision-blocks-and-prompt-caching)를 참고하세요.
- **잘라 낸 채팅 기록.** **Limit context messages**(메시지 컨텍스트 제한)가 매 턴 가장 오래된 메시지를 제외하면 기록의 시작 부분도 매 턴 바뀝니다. [오래된 메시지를 단계적으로 제외하기](generation-parameters.md#drop-old-messages-in-steps)를 참고하세요.

직접 연결한 Anthropic 계정에서 **프롬프트 캐싱 활성화**(프롬프트 캐싱 활성화)을 켜면 Marinara는 시스템 프롬프트의 끝과, 최신 메시지에서 **캐시 깊이**(캐시 깊이)만큼 거슬러 올라간 채팅 메시지(기본 5개)에 표시를 합니다. 기록 앞의 내용이 바뀌면 시스템 경계와 그 뒤 기록의 캐시가 무효화될 수 있습니다. 표시된 기록 경계 뒤의 변경은 캐시된 부분을 유지할 수 있습니다. 채팅에 요약이 있으면 **Past Events** 바로 앞에 세 번째 표시를 합니다. 새 요약을 저장하는 턴에는 Past Events와 기록을 다시 보내지만, 그 앞의 시스템 프롬프트는 계속 캐시에서 읽습니다. OpenRouter의 Claude 모델에도 같은 표시를 합니다. 제공자의 최신 [Anthropic 프롬프트 캐시 가이드](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)나 [OpenAI 프롬프트 캐시 가이드](https://developers.openai.com/api/docs/guides/prompt-caching)를 참고하세요.

<a id="decision-blocks-and-prompt-caching"></a>

### 판정 블록과 프롬프트 캐시

섹션에 `{{#if decision:"..."}}` 판정 블록을 넣으면, 채팅에 관한 문장이 참일 때만 그 부분을 보냅니다. [Decision 모델에 묻기](conditional-prompts.md#asking-the-decision-model)를 참고하세요.

자주 바뀌는 판정 블록은 기록 뒤 지침이나 깊이가 얕은 작가 노트처럼 프롬프트 뒤쪽에 두세요. 답이 거의 바뀌지 않는 판정만 위쪽에 두세요. 프리셋 변수 옵션도 텍스트가 `{{name}}`이 있는 곳에 들어가므로 같은 원리가 적용됩니다. 재생성 시 판정 답변을 재사용하는 Marinara 자체 답변 캐시는 제공자의 프롬프트 캐시와 별개입니다. [답변 재사용](conditional-prompts.md#answer-reuse)을 참고하세요.

비활성화된 섹션과 그룹의 문장은 절대 묻지 않으며, **Decision statements per turn**(턴당 판단문 수)에도 포함되지 않습니다.

## AI가 받은 내용 확인하기

**Peek prompt**(프롬프트 미리보기)는 메시지에 대해 조립이 끝난 프롬프트 전체를 보여 줍니다. 이상한 답변의 원인을 찾는 가장 빠른 방법입니다. [Peek Prompt: AI가 받은 내용 확인하기](../chats/peek-prompt.md)를 참고하세요.

<a id="split-the-history-with-recent-history"></a>

## Recent History로 기록 나누기

**Recent History**는 목록에서 자신이 놓인 위치에 최신 채팅 메시지를 삽입하고, **Chat History**는 그보다 오래된 메시지를 삽입합니다. 두 마커 사이에 놓은 섹션은 오래된 메시지와 최신 메시지 사이에 들어갑니다. 장면의 장소나 등장인물처럼 이야기 도중 바뀌는 정보에 쓰세요. 바뀌지 않는 정보는 **Chat History** 위에 두세요.

1. **Prompt order** 아래에서 **Add section**을 클릭한 다음 **Recent History**(최근 기록)를 클릭하세요. **Chat History** 바로 뒤에 배치됩니다.
2. 펼쳐 **최근 메시지**를 정하세요(기본 4).
3. **Lorebook Marker**나 에이전트처럼 바뀌는 섹션을 사이로 끌어 놓으세요.
4. **Save**(저장)를 클릭하세요.

모델은 최신 메시지 가까이에서 변경 정보를 읽어 잘 기억합니다. 옛 메시지는 고정되어 캐시를 재사용합니다. Claude 캐시를 켜면 옛 기록 끝에 캐시 지점이 생깁니다.

- **채팅 히스토리**의 **최대 메시지 수**는 양쪽 합계입니다. 비우면 모두 보냅니다.
- **최근 메시지**보다 적으면 모두 **최근 기록**로 갑니다.
- **Depth (from end of chat)** 로 설정한 섹션은 채팅 메시지만 셉니다. 깊이가 **Recent messages**보다 크면 오래된 메시지 사이에 들어가므로 캐시에서 그 메시지를 재사용할 수 없게 됩니다.
- **채팅 히스토리**가 없으면 전체를 보냅니다. 그 위의 **최근 기록**나 두 번째 마커는 보내지 않습니다. 각각 경고합니다.
- **XML**에서는 옛 기록은 `<chat_history>`, 새 기록은 `<recent_history>`, 최신은 `<last_message>`입니다.
- 이전 Marinara는 **최근 기록**를 몰라 가져오기를 거부할 수 있습니다.

<a id="move-recalled-summaries-with-older-summaries"></a>

## Older Summaries로 회상한 요약 옮기기

**Semantic retrieval**을 켠 긴 Roleplay 채팅에서는 답변에 최신 요약과, 지금 일어나는 일과 맞는 오래된 요약이 함께 들어갑니다. 이 마커가 없으면 **Chat Summary**가 둘 다 담습니다. 마커가 있으면 **Chat Summary**에는 최근 요약이 남고, **Older Summaries**는 자신이 놓인 위치에 회상된 요약을 삽입합니다. [Semantic retrieval](../agents/memory.md#semantic-retrieval)을 참고하세요.

다음 순서를 권장합니다.

1. **Chat Summary**: 최근 요약. 이어지는 메시지 바로 앞에 옵니다.
2. **Chat History**: 이전 메시지입니다.
3. **Older Summaries**: 지금 일어나는 일과 맞는 오래된 요약.
4. 로어북 마커와 내용이 바뀌는 다른 섹션입니다.
5. **Recent History**: 최신 메시지입니다.

회상한 요약은 메시지마다 바뀔 수 있습니다. **Chat History** 아래에 두면 기록이 프롬프트 캐시에 저장되는 것을 방해하지 않습니다.

추가하려면 **Add section**을 클릭한 다음 **Older Summaries**를 클릭하세요. **Recent History** 바로 앞에 배치됩니다. **Recent History**가 없으면 **Chat Summary** 바로 뒤에 배치되며, 아래로 끌어 옮길 수 있습니다.

- 최근 요약과 회상한 요약의 수는 채팅의 **Chat Summary** 패널에 있는 **Semantic retrieval** 아래의 슬라이더로 정합니다.
- **Semantic retrieval**이 꺼져 있거나 임베딩 소스가 없으면 모든 요약이 **Chat Summary**에 남고 마커는 아무것도 보내지 않습니다.
- 마커를 숨기면 회상한 요약이 **Chat Summary**로 돌아갑니다.
- Advanced Memory가 켜져 있으면 직접 요약을 배치하므로 마커는 아무것도 보내지 않습니다.
- 프리셋에서는 첫 번째 **Older Summaries**만 사용됩니다.
- **Peek prompt**는 **Exact Text Model Request** 배지 아래에서 각 요약이 어디로 갔는지 보여 줍니다. **Live preview**는 아무것도 회상하지 않으므로 모든 요약이 **Chat Summary**에 있습니다.
- 이전 Marinara 버전은 **Older Summaries**를 알지 못하므로 이 마커가 있는 프리셋을 가져올 때 거부할 수 있습니다.

## 관련 가이드

- [프리셋 변수](preset-variables.md)
- [프롬프트 매크로](macros.md)
- [생성 파라미터](generation-parameters.md)
- [채팅 구성](../chats/settings-profiles.md)
- [채팅 설정 개요](../chats/chat-settings.md)
- [Peek Prompt: AI가 받은 내용 확인하기](../chats/peek-prompt.md)
