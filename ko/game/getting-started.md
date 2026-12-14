# Game Mode: 시작하기

Game Mode(게임 모드)는 Marinara Engine을 AI 게임 마스터가 진행하는 1인용 롤플레잉 게임으로 바꿔 줍니다. 이 가이드에서는 게임을 시작하고, 첫 턴을 플레이하고, 컨트롤을 찾는 방법을 안내합니다.

채팅 모드는 Conversation(대화), Roleplay(롤플레이), Game Mode의 3가지이며, Game Mode는 그중 하나입니다. 게임 마스터(GM)는 세계를 서술하고, 만나는 모든 캐릭터를 연기하고, 다음에 무슨 일이 일어날지 정하는 AI입니다. 테이블톱 게임의 던전 마스터와 같은 역할입니다. Marinara는 지도, 파티, 플레이어가 아닌 캐릭터(NPC), 아이템, 퀘스트, 게임 속 시간과 날씨를 추적합니다. 긴 게임은 여러 **세션**으로 나눌 수 있습니다. 캠페인 하나를 여러 번의 게임 모임으로 나눠 진행하는 것과 같습니다.

모든 규칙 요소를 다 써야 하는 것은 아닙니다. 전투와 주사위를 건너뛰고 이야기 위주로 플레이해도 됩니다.

## 시작하기 전에

필요한 것은 하나뿐입니다. GM이 사용할 AI 연결입니다. 아직 추가하지 않았다면 [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)를 참고하세요.

나머지는 모두 선택 사항이고 기본값은 꺼짐입니다. 나중에 추가해도 됩니다.

- **이미지.** **Illustrator** 에이전트가 NPC 초상화, 장소 배경, 장면 그림을 그립니다. **Library → Agents**(라이브러리 → 에이전트)에서 다운로드하세요. 이미지 연결이 필요합니다. 없어도 이야기, 상태 추적, 전투는 그대로 쓸 수 있지만 그림 영역은 비어 있습니다.
- **Sidecar의 장면 효과.** 내장 모델 Sidecar는 Marinara가 실행되는 컴퓨터에서 추가 비용 없이 배경과 음악을 고릅니다. 이 모델을 다운로드하면 기본 **Scene effects model**(장면 효과 연결)이 됩니다. 그 전까지 기본값은 **Skip - use inline tags from GM**(건너뛰기 - GM의 인라인 태그 사용)입니다. [Sidecar 설정](../connections/local-model.md)을 참고하세요.
- **스토리보드.** Storyboard 에이전트를 다운로드한 다음 게임에서 켜세요. [스토리보드 에이전트 가이드](storyboard.md)를 참고하세요.
- **동영상.** 동영상 연결은 장면 동영상이나 움직이는 스토리보드를 쓸 때만 필요합니다.
- **음악.** **Music DJ** 에이전트가 Spotify나 로컬 음악 폴더의 음악을 재생합니다.

## 게임 시작하기

1. 홈 화면에서 **Game**(게임)을 클릭하세요. 또는 오른쪽 위의 **Library**(라이브러리), 사이드바 위쪽의 **Chats**(채팅) 순서로 채팅을 열고 **Game** 탭을 고른 다음 **New**(새로 만들기)를 클릭하세요. **New Game**(새 게임) 페이지가 별도 탭에서 열립니다. [채팅 목록 관리](../chats/managing-chats.md)를 참고하세요.
2. **Who's playing**(참여 캐릭터) 아래에서 **Party members**(파티원)를 고르고, **Your persona**(내 페르소나)를 확인한 다음(새 Conversation이나 Roleplay처럼 마지막으로 쓴 페르소나로 시작합니다), **Your goals**(내 목표)를 입력하세요.
3. 같은 영역의 마지막에 있는 **Model**(모델), 즉 Game Master를 구동할 모델을 확인하세요. 전에 추가한 연결을 선택하세요. 목록이 비어 있으면 먼저 연결을 추가하세요. 월드 생성에는 성능 좋은 유료 모델을 고르세요([모델 고르기](#choosing-a-model) 참고).
4. 나머지는 모두 **More options**(옵션 더 보기) 아래에 있으며 기본값이 있으므로 그대로 두어도 됩니다. 위쪽 제목을 클릭해 모험에 이름을 붙이세요.
5. 아래쪽의 **Start**(시작)를 클릭하세요(클래식 레이아웃에서는 **Create world**(세계 생성)). Marinara가 세계를 만드는 동안 버튼에 **Generating World…**(세계 생성 중…)가 표시됩니다. 모델에 보내는 큰 요청 하나이므로 끝날 때까지 기다리세요.
6. 세계가 준비되면 선택한 모델로 게임이 자동으로 시작됩니다. GM이 첫 메시지를 쓰는 동안 세계 개요가 타이핑되듯 표시됩니다. 플레이하려면 **Continue**(계속)를 클릭하세요.

세계는 준비되었지만 아직 시작하지 않은 게임(예: 페이지를 새로 불러왔거나 다른 기기에서 설정한 게임)에는 대신 **Start Game**(게임 시작)이 표시됩니다. 클릭하면 시작합니다. 게임에 모델이 아직 없을 때만 **Game Master model**(게임 마스터 모델)을 묻습니다. 사용자 지정 HUD 위젯이 켜져 있으면(기본값) **Start Game** 아래에 **Review Starting Widgets**(시작 위젯 검토) 버튼이 있습니다. 건너뛰어도 되고, 이 버튼으로 시작 위젯을 먼저 바꿔도 됩니다. [Game Mode: HUD 위젯](hud-widgets.md)을 참고하세요.

**Start**를 클릭하기 전에 페이지를 닫으면 채팅 목록에 게임이 **Setup not finished**(설정이 완료되지 않음) 상태로 남습니다. 열어서 설정을 마치세요.

> **팁:** Game Mode가 처음이라면 **Game Master**(게임 마스터)를 **Standalone GM**(독립형 GM)에 그대로 두세요. Marinara가 능청스러운 서술자를 만들어 줍니다.

작동하지 않는 경우 [월드 생성이 JSON 오류나 422 오류로 실패합니다](#world-generation-fails-with-a-json-or-422-error)를 참고하세요.

### 설정 페이지

페이지는 짧은 **Who's playing** 영역 하나로 시작합니다. 나머지는 모두 같은 페이지의 **More options** 아래에 접혀 있습니다. 시작하기 전에 수정해야 할 입력란이 그 안에 있으면 More options가 자동으로 펼쳐집니다.

| 영역 | 설정하는 항목 |
|---|---|
| **Who's playing** | **Party members**, **Your persona**(직접 연기할 캐릭터), 모험에서 바라는 **Your goals**, Game Master를 구동할 **Model**입니다. 파티원마다 시작할 MRPG 트리는 카드의 **Game Mode** 섹션에서 가져옵니다([캐릭터의 트리 고르기](mrpg-classes.md#choose-a-characters-trees) 참고). |
| **More options: Game**(옵션 더 보기: 게임) | 선택 사항인 **Scene effects model**, **Custom parameters**(사용자 지정 매개변수), **Game Mode**입니다. 지금은 **Visual novel**(비주얼 노벨)만 있으며 선택지가 아닌 일반 텍스트로 표시됩니다. **Experiences**(경험)는 다운로드한 경험으로 게임을 플레이합니다. |
| **More options: World**(옵션 더 보기: 세계) | **Genre**(장르), **Setting**(설정), **Tone**(분위기), **Difficulty**(난이도), **Combat**(전투)(**Turn-Based** 또는 **Tactical**(전술)), 보스와 동료 옵션, **Content rating**(콘텐츠 등급), **Story style**(이야기 스타일), **Violence**(폭력), **Content boundaries**(콘텐츠 제한), **Language**(언어)입니다. 새 게임은 모두 **MRPG**(Marinara RPG) 클래스로 플레이합니다([MRPG 클래스](mrpg-classes.md) 참고). 규칙 집합이 설치되어 있으면 **Rules**(규칙) 선택지가 나타납니다([규칙 선택](#choose-rules) 참고). |
| **More options: Game Master**(옵션 더 보기: 게임 마스터) | **Game Master**(**Standalone GM** 또는 캐릭터 카드), **GM intro message**(GM 도입 메시지)([GM 도입 메시지](#the-gm-intro-message) 참고), 선택 사항인 **Preferences**(취향)입니다. |
| **More options: 나머지** | GM이 정해진 사실로 다루는 **Lorebooks**(로어북)입니다(로어북은 세계의 배경 사실을 모아 둔 것입니다. [로어북](../lorebooks/overview.md) 참고). **Features**(기능): **Quick Time Events**(퀵 타임 이벤트), 다운로드한 에이전트(**Illustrator**, **Music DJ**, **Lorebook Keeper**)마다 하나씩 표시되는 카드가 있는 **Enable agents**(에이전트 활성화), **Game Audio**(게임 오디오), **Custom HUD Widgets**(커스텀 HUD 위젯), **Start Muted**(음소거 시작), **Adjust Game Assets for this Game**(이 게임의 게임 에셋 조정)입니다. **GM instructions**(GM 지시사항): **Game presentation**(게임 연출)과 **GM Prompt**(GM 프롬프트)입니다. |

다운로드한 에이전트가 없으면 **Features**에는 **Enable agents** 대신 **No agents downloaded yet.**가 표시됩니다. **Browse agents** 버튼을 클릭하면 에이전트를 다운로드할 수 있는 **Agents**(에이전트) 페이지가 열립니다.

아래쪽 막대는 Conversation과 Roleplay 설정 페이지의 막대와 같은 방식으로 작동합니다.

| 버튼 | 하는 일 |
| --- | --- |
| **Import setup**(설정 가져오기) | 저장된 설정 파일을 불러옵니다. 좁은 화면에서는 아이콘만 표시됩니다. |
| **Export setup** | 이 설정을 파일로 저장합니다. 좁은 화면에서는 아이콘만 표시됩니다. |
| **Save as default**(기본값으로 저장) | 이 브라우저에서 만드는 모든 새 게임이 이 선택 사항으로 시작합니다. 게임 이름은 저장되지 않습니다. 저장하면 버튼이 **Reset defaults**로 바뀝니다. 클릭하면 저장한 기본값을 지우고 이 페이지를 내장 선택 사항으로 다시 시작합니다. |
| **Start** | 세계를 만들고 게임을 시작합니다. |

**Setting**과 **Your goals** 옆의 **Ideas**(아이디어) 버튼은 페이지를 열 때마다 다른 제안을 보여 줍니다. Tactical 게임에서는 GM이 전투마다 짧은 개요를 쓰고 Marinara가 이를 바탕으로 보드를 만듭니다. [전투](combat.md#tactical-battles-and-terrain)를 참고하세요.

**World** 영역에는 보스 전투 옵션도 있습니다. **GM directs bosses**(GM이 보스를 지휘함)는 기본으로 켜져 있습니다. 이 옵션을 켜면 GM이 GM 연결을 사용해 보스의 턴을 결정하므로 잠시 시간이 걸릴 수 있습니다. 일반 적은 스스로 결정합니다. 다만 **GM directs bosses**가 켜져 있고 게임의 규칙 집합이 상대 진영을 Game Master에게 맡기면 그렇지 않습니다([Game Master 텍스트](../extending/ruleset-sheets.md#game-master-text) 참고). **GM directs bosses**가 켜져 있는 동안에는 **Game Master also plays named and brilliant opponents**(게임 마스터가 이름이 있거나 지능이 뛰어난 상대도 조작)로 GM이 이름 있는 캐릭터와 아주 영리한 적도 연기하게 할 수 있으며, 이 옵션은 기본으로 켜져 있습니다. 다음 두 옵션은 항상 표시됩니다. **Companions fight on their own**(동료 자율 전투)은 기본으로 켜져 있으며, 파티 전체를 직접 조종하려면 끄세요. **Let cruel opponents strike the fallen**(잔혹한 상대가 쓰러진 캐릭터를 공격하도록 허용)은 기본으로 꺼져 있습니다. 새 게임에는 **Permadeath**(영구 사망, 기본 꺼짐)도 있습니다. 전투에서 쓰러진 파티원을 전투가 끝나기 전에 구하지 못하면 영원히 잃습니다. [전투](combat.md)를 참고하세요.

**Hierarchical Maps** 에이전트(지금 이름은 World Maps, [World Maps](../agents/hierarchical-maps.md) 참고)를 다운로드하고 **Enable agents**를 켜면, **Features**에서 **Hierarchical world map**(계층형 세계 지도) 초안을 만들거나, 저장된 지도 템플릿을 쓰거나, 공유 세계를 연결할 수도 있습니다.

### 알아 두면 좋은 기본값

| 설정 | 기본값 | 비고 |
|---|---|---|
| Genre | Fantasy | 여러 개 고를 수 있으며 직접 입력한 항목도 추가할 수 있습니다. |
| Tone | Heroic | 여러 개 고를 수 있습니다. |
| Difficulty | Normal | **Casual**, **Normal**, **Hard**, **Brutal** 중에서 고릅니다. 높을수록 전투가 어려워집니다. MRPG 게임에서는 적의 수가 늘고 더 강한 적이 나옵니다([MRPG 게임의 전투](combat.md#battles-in-an-mrpg-game) 참고). Legacy 게임에서는 적의 공격이 더 세게 들어갑니다([난이도 보정](combat.md#difficulty-scaling) 참고). |
| 콘텐츠 등급(성적 콘텐츠만) | SFW | **SFW** 또는 **NSFW**입니다. 성적 콘텐츠만 결정합니다. NSFW는 노골적인 장면을 허용할 뿐 강제하지 않습니다. |
| 이야기 스타일 | 표준 | **Gentle**(온화함)은 부담이 적은 GM입니다. [이야기 스타일, 폭력, 콘텐츠 제한](#story-style-violence-and-content-boundaries)을 참고하세요. |
| 폭력 | 심각함(SFW) 또는 노골적(NSFW) | **Mild**(경미함), **Serious**(심각함), **Graphic**(노골적) 중 하나입니다. 콘텐츠 등급과 별도로 설정합니다. |
| 콘텐츠 제한 | 없음 | GM이 이야기에서 제외할 주제입니다. |
| Language | English | 게임 속 모든 글이 이 언어로 작성됩니다. |
| Game Master | Standalone GM | **Character GM**(캐릭터 GM)은 내 캐릭터 카드 하나를 GM으로 씁니다. |
| Scene effects model | Built-in model | 내장 모델을 다운로드한 뒤에만 해당합니다. 그 전까지 기본값은 **Skip - use inline tags from GM**입니다. |
| Enable agents | Off | 에이전트를 다운로드하면 표시됩니다. 켜면 에이전트 카드가 보입니다. |
| Illustrator | Off | Illustrator 에이전트와 이미지 연결이 필요합니다. |
| Music DJ | Off | Spotify나 로컬 음악 폴더가 필요합니다. |
| Custom HUD Widgets | On | 모델이 새 세계에 맞는 상태 위젯을 디자인합니다. |
| Quick Time Events | On | 스크린 리더로 플레이하거나 시간 제한 없이 플레이하려면 끄세요. |
| Start Muted | Off | 모든 소리를 끈 상태로 게임을 시작합니다. |
| Game presentation | Standard | 아래를 참고하세요. |

### 이야기 스타일, 폭력, 콘텐츠 제한

**World** 영역에는 이야기에 무엇이 포함될 수 있고 얼마나 강하게 다룰지 정하는 설정 네 가지가 있습니다. **Content rating** 아래에 함께 있습니다. 게임을 시작한 뒤에도 콘텐츠 등급을 제외한 나머지는 모두 바꿀 수 있습니다. [게임 중에 바꾸기](#change-them-during-a-game)를 참고하세요.

| 설정 | 정하는 내용 |
| --- | --- |
| **Content rating** | **SFW**: 일반 독자를 위한 이야기입니다. 로맨스와 애정 표현은 손잡기, 포옹, 입맞춤 수준에 머물며 성행위 장면은 직접 묘사하지 않습니다. **NSFW**: 성행위 장면을 노골적으로 묘사할 수 있습니다. 다른 것은 정하지 않습니다. |
| **Story style**(이야기 스타일) | **Standard**(표준): 실수와 불운이 실질적인 결과로 이어집니다. **Gentle**: 실제 도전은 있지만 좌절이 처벌이나 트라우마로 심해지지 않습니다. |
| **Violence**(폭력) | **Mild**, **Serious**, **Graphic**: 폭력을 묘사하는 방식입니다. SFW는 **Serious**, NSFW는 **Graphic**으로 시작하며, 이는 각 등급이 원래 뜻하던 수준입니다. |
| **Content boundaries**(콘텐츠 제한) | `harm to animals`처럼 이야기에서 절대 보고 싶지 않은 주제를 한 줄에 하나씩 적습니다. |

#### Gentle 이야기 스타일

GM이 실수할 때마다 벌을 주지 않고 이야기와 캐릭터를 즐기고 싶다면 **Gentle**을 고르세요. **Gentle**에서는 다음과 같이 진행됩니다.

- 좌절은 시간, 체면, 자원을 잃거나 우회하는 것으로 이어집니다. GM은 이를 부상, 굴욕, 소중한 사람의 상실, 직접 유도하지 않은 트라우마로 되갚지 않습니다.
- GM은 캐릭터 자신의 기술이나 선택이 중요할 때만 스킬 판정을 요청합니다. 장애, 질환, 신체, 배경처럼 캐릭터가 통제할 수 없는 일에 대해서는 절대 굴리지 않습니다. [Gentle 게임의 스킬 판정](dice-and-skill-checks.md#skill-checks-in-a-gentle-game)을 참고하세요.
- 세계는 따뜻한 방향으로 계획됩니다. 이야기의 흐름은 상처뿐 아니라 희망과 관계에서도 자라나며, 반전은 배신감 대신 놀라움을 줍니다.

**Gentle**은 내장 GM 지침만 대체합니다. **GM Prompt**를 직접 작성했다면 GM은 그 텍스트를 유지합니다. 전투, 피해, 난이도 설정은 두 스타일에서 동일하게 작동합니다.

#### 콘텐츠 제한

주제를 한 줄에 하나씩, 최대 40개와 전체 2,000자까지 적으세요. 어느 한도든 넘는 부분은 제외됩니다. GM은 각 주제를 등급, 분위기, 모든 캐릭터의 성격, 줄거리보다 우선하는 엄격한 제한으로 취급합니다. 이를 언급하거나 위협, 반전, 과거 이야기로 쓰거나 암시하지 않습니다. 직접 먼저 언급하면 GM은 짧게 다루고 넘어갑니다. 콘텐츠 제한은 두 이야기 스타일과 두 등급 모두에서 적용되며, 직접 작성한 등급 지침으로도 없앨 수 없습니다.

> **참고:** 이야기는 AI 모델이 쓰므로 Marinara는 적어 둔 주제가 절대 등장하지 않는다고 보장할 수 없습니다. 등장하면 답변을 스와이프하거나 편집하세요.

#### 등급 지침 편집하기

등급 버튼 아래에서 **Edit rating guidelines**(등급 지침 편집)를 펼치면 선택한 등급, 폭력, 이야기 스타일에 따라 GM이 받는 텍스트가 표시됩니다. 이 게임만의 콘텐츠 규칙을 정하려면 편집하고, 내장 텍스트로 돌아가려면 **Reset to default**(기본값으로 초기화)를 클릭하세요. 텍스트를 바꾸지 않는 동안에는 선택한 등급, 폭력, 스타일을 따릅니다.

#### 게임 중에 바꾸기

**Chat settings → Prompt preset**(채팅 설정 → 프롬프트 프리셋)을 여세요. 게임에서는 이 섹션에 **Story style**, **Violence**, **Content boundaries**, **Rating guidelines**(등급 지침)도 있습니다. 변경 사항은 다음 턴부터 적용됩니다. 콘텐츠 등급 자체는 게임을 만들면 고정됩니다.

프롬프트 프리셋에도 이야기 스타일, 폭력 수준, 콘텐츠 제한을 담아 모든 게임에서 재사용할 수 있습니다. [게임 이야기 설정](../prompts/presets.md#game-story-settings)을 참고하세요.

<a id="choose-rules"></a>

### 규칙 선택

**Rules**는 새 게임에서, 그리고 규칙 집합이 하나 이상 설치되어 있을 때만 나타납니다. 기본값은 **Marinara's own rules**(Marinara 자체 룰)로, 내장 d20 판정과 여섯 능력치 시트를 씁니다. **5e (SRD 5.1)** 같은 규칙 집합은 이를 테이블톱 시스템 자체의 판정과 캐릭터 시트로 바꾸며, 전투도 자체 규칙으로 진행할 수 있습니다. 설정 페이지에는 각 규칙 집합이 다루는 범위가 표시됩니다. 게임을 만든 뒤에는 이 선택을 바꿀 수 없습니다. [규칙 집합으로 플레이하기](rulesets.md)를 참고하세요.

<a id="the-gm-intro-message"></a>

### GM 도입 메시지

**Party** 아래의 **GM intro message**는 게임이 어떻게 시작될지 정합니다.

- **None**(없음, 기본값): GM이 알아서 게임을 시작합니다.
- **Defined**(고정): 첫 메시지를 보여 줄 그대로 입력하세요. 게임은 이 텍스트로 시작하며, 재생성해도 같은 텍스트가 나옵니다.
- **Guided**(안내): 시작 장소와 그곳에 있는 인물처럼 시작 장면이 어떻게 흘러가야 하는지 설명하세요. GM이 그 설명을 바탕으로 시작 장면을 씁니다.

텍스트는 최대 8,000자까지 쓸 수 있습니다. 이중 중괄호는 쓸 수 없고, **Guided** 텍스트에는 대괄호도 쓸 수 없습니다. 쓸 수 없는 텍스트라면 입력란에 그 사실이 표시됩니다. 세계의 스토리가 자체 시작 메시지를 정할 수도 있습니다. 그러면 입력란이 잠김으로 표시되며 바꿀 수 없습니다.

### 스토리보드 최적화

**More options → GM instructions**(옵션 더 보기 → GM 지시사항) 아래에서 **Game presentation**은 **Standard**(표준) 또는 **Storyboard Optimized**(스토리보드 최적화) 중에서 고를 수 있습니다. **Storyboard Optimized**는 Storyboard Game Prompt를 사용해 GM 턴을 영상으로 찍을 수 있는 시각적 장면 단위로 다듬습니다. Storyboard 에이전트를 다운로드하거나 켜지 않고, 이미지 생성이나 동영상 생성을 켜지 않으며, 계정도 바꾸지 않습니다. 게임을 만든 뒤에 **Chat settings → Agents → Storyboards**(채팅 설정 → 에이전트 → 스토리보드)에서 따로 설정하세요.

**GM Prompt** 편집기는 선택한 연출의 프롬프트를 미리 보여 줍니다. 텍스트를 그대로 두면 내장 프리셋이 계속 선택된 상태로 남습니다. 텍스트를 편집하면 내 텍스트가 프리셋을 덮어씁니다.

설정을 마친 뒤에도 다른 방식인 애니메이션풍 단일 컷 조합을 쓸 수 있습니다. Animation Planner에는 **Anime Episode Director**를, Storyboard video prompt에는 **Anime Game Video**를 고르세요.

## 첫 턴 플레이하기

내 캐릭터가 하는 행동이나 말을 입력해 보내세요. GM이 답하고 세계를 갱신하며, 주사위 굴림을 요청하거나 전투를 시작할 수도 있습니다.

파일 첨부 버튼 옆의 말풍선 버튼으로 메시지를 받을 대상을 정합니다. 툴팁은 **Choose who to address**(말할 대상 선택)입니다.

| 모드 | 하는 일 |
|---|---|
| 기본 | 메시지가 장면 안의 행동이나 대사로 들어갑니다. GM과 파티가 이야기 안에서 반응합니다. |
| **Talk to Party**(파티에게 말하기) | `[To the party]` 표시를 붙여 동료들에게 말합니다. 파티가 비어 있지 않을 때만 표시됩니다. |
| **Talk to GM**(GM에게 말하기) | `[To the GM]` 표시를 붙여 캐릭터 밖에서 GM에게 묻습니다. 예를 들어 "내 캐릭터가 그 신전에 대해 알고 있나요?"처럼 물을 수 있습니다. |

메뉴에서 켜져 있는 모드에는 **On** 표시가 붙습니다. 끄려면 같은 항목을 다시 클릭하세요.

<a id="the-games-controls"></a>

## 서술 아래의 도구

서술 상자 아래에는 **Logs**(로그)(GM이 서술한 모든 내용), **Inventory**(인벤토리)(소지한 아이템 수 표시), **Combat**(현재 장소에 있는 상대와 전투 시작), 장면을 볼 수 있도록 서술 상자를 접는 버튼이 있습니다. 컴퓨터나 가로로 든 태블릿에서는 이름이 붙은 버튼이 한 줄로 표시됩니다.

휴대폰이나 세로로 든 태블릿에서는 **Actions**(행동) 버튼 하나로 표시됩니다. 누르면 화면 아래에서 패널이 열리며, **Logs**, **Inventory**, **Combat**, **Map**(지도), **Party**(파티), **Journal**(일지), **Roll dice**(주사위 굴리기), **Collapse narration**(나레이션 접기)가 각각 한 줄 설명과 함께 나열됩니다. **Map**, **Party**, **Journal**은 해당 탭의 게임 패널을 열고, **Roll dice**는 메시지 입력란의 주사위 버튼과 같은 주사위 선택기를 엽니다(메시지를 쓸 차례가 되면 사용할 수 있습니다). GM이 보여 주는 메모나 책에서는 **Inventory**와 **Combat**이 제공되지 않습니다. 패널 밖을 탭하거나 **Close**(닫기)를 탭하거나 뒤로 스와이프하면 닫힙니다.

컴퓨터에서는 문장을 수정하는 버튼(**Edit**(편집), **Copy**(복사), **Translate**(번역), **Branch before this decision**(이 결정을 내리기 전 지점에서 분기 생성))이 내레이션 상자 모서리에 있습니다. 휴대폰에서는 대신 내레이션 상자를 길게 누르세요. 채팅 메시지를 길게 누를 때처럼 **Edit**, **Copy**, **Branch**(분기), **Translate**가 있는 패널이 열립니다.

## 게임 컨트롤

게임의 제어 항목은 두 곳에 나뉘어 있습니다.

**게임 패널**은 게임 오른쪽에 있습니다. **Party**, **Inventory**, **Journal**, **Map**, **Sessions**(세션) 탭이 있습니다. 위쪽 막대의 게임 컨트롤러 버튼으로 표시하거나 숨깁니다(**Show game pane**(게임 패널 표시), **Hide game pane**(게임 패널 숨기기)). 창이 좁아서 장면 옆에 놓을 수 없으면 장면 위에 겹쳐 열립니다. **Party**에는 각 멤버의 카드와 전체 시트를 여는 **Open sheet ›**(시트 열기)가 표시됩니다. **Sessions**에는 세션 기록과 현재 세션의 버튼이 있습니다([Game Mode: 세션과 저장](sessions-and-saves.md) 참고).

**Chat settings**에는 사용 빈도가 낮은 도구가 위쪽의 세 섹션에 있습니다. 휴대폰이나 세로로 든 태블릿에서는 Chat settings를 연 다음 **All settings**(모든 설정)를 여세요.

| 섹션 | 내용 |
| --- | --- |
| **Session** | 세션 번호와 상태입니다. **Checkpoints**로 이전 시점으로 돌아갑니다([게임 저장 방식](sessions-and-saves.md#how-your-game-saves) 참고). **End Session**(세션 종료), 세션이 끝난 뒤에는 **New Session**이 있습니다. 스토리보드 배경에서는 다시 재생, 재생/일시정지, 음소거도 있습니다. 지도가 열려 있으면 **Show the map**이나 **Show the overworld**로 보기를 전환합니다. |
| **Volume** | **Master**(마스터), **Music**(음악), **Sound Effects**(효과음), **TTS**, **Ambient**(앰비언트)의 음량입니다. |
| **Game tools**(게임 도구) | **Game Assets**(장면 미디어와 Asset Browser, [게임 에셋](game-assets.md) 참고), **Edit game data**([게임 데이터 직접 편집하기](sessions-and-saves.md#editing-game-data-by-hand) 참고), **Settings → Game**(설정 → 게임)을 여는 **Narration & playback settings**(내레이션 및 재생 설정)가 있습니다. 이어서 **Retry turn**, **Retry scene analysis**, **Retry Music DJ**(Music DJ가 음악을 재생할 때), **Retry asset images**가 있습니다. |

게임이 Conversation에 연결되어 있으면 **Connected chat** 컨트롤로 둘 사이를 전환합니다. [연결된 채팅](../chats/connected-chats.md#switching-between-connected-chats)을 참고하세요.

### 클래식 레이아웃에서

컴퓨터에서는 채팅 오른쪽 위 근처의 버튼으로 컨트롤을 엽니다. 휴대폰에서는 이동할 수 있는 점 세 개짜리 **Chat tools**(채팅 도구) 메뉴에서 찾으세요. 태블릿은 들고 있는 방향에 따라 바뀝니다. 가로로 들면 컴퓨터 레이아웃과 버튼을, 세로로 들면 휴대폰 레이아웃과 **Chat tools** 메뉴를 씁니다.

| 컨트롤 | 들어 있는 것 |
|---|---|
| **Game controls**(게임 컨트롤, 게임 컨트롤러 아이콘) | **Retry turn**(턴 재시도), **Retry scene analysis**(장면 분석 재시도), Music DJ가 음악을 재생할 때의 **Retry Music DJ**(Music DJ 재시도), **Retry asset images**(에셋 이미지 재시도)이 있습니다. 스토리보드 배경에는 다시 재생, 재생/일시정지, 음소거도 있습니다. **Edit game data**(게임 데이터 편집)는 저장된 데이터를 직접 고칩니다([게임 데이터 직접 고치기](sessions-and-saves.md#editing-game-data-by-hand) 참고). **Checkpoints**(체크포인트)는 이전 시점으로 돌아갑니다([게임이 저장되는 방식](sessions-and-saves.md#how-your-game-saves) 참고). |
| **Session**(세션, 깃펜) | 세션 기록, 일지, 세션 조작입니다. [Game Mode: 세션과 저장 데이터](sessions-and-saves.md)를 참고하세요. |
| **Volume**(음량, 스피커) | **Master**, **Music**, **Sound Effects**, **TTS**, **Ambient** 음량입니다. |
| **Game Assets**(게임 에셋, 폴더) | 장면 미디어와 Asset Browser입니다. [게임 에셋](game-assets.md)을 참고하세요. |
| **Connected chat**(연결된 채팅) | 게임이 Conversation에 연결되어 있을 때 표시됩니다. [연결된 채팅](../chats/connected-chats.md#switching-between-connected-chats)을 참고하세요. |

도구를 고르면 컴퓨터에서는 이동할 수 있는 창으로, 휴대폰에서는 화면 너비의 패널로 열립니다. 컴퓨터에서는 도구 버튼을 끌어 옮기세요. 휴대폰에서는 점 세 개 메뉴를 옮기거나, 잠금을 풀어 메뉴 안의 도구 순서를 바꾸세요. [컨트롤 창과 버튼](../chats/chat-settings.md#control-windows-and-their-buttons)을 참고하세요.

컨트롤을 **Chat settings** 안에 둘 수도 있습니다. 컨트롤 창을 열고 **Put back in Chat settings**(채팅 설정으로 되돌리기)를 선택하세요. 그러면 그곳에 펼칠 수 있는 섹션으로 표시되며, 섹션의 별도 창 버튼을 누르면 다시 창이 됩니다. 이 선택은 게임마다 저장됩니다. **Reset view**(보기 초기화)는 처음 배치로 되돌립니다.

**Character Profiles**(캐릭터 프로필)는 컴퓨터와 휴대폰 모두에서 Chat tools 밖에 있습니다. 초상화 버튼을 원하는 곳으로 끌어 놓고, 열어서 파티원을 고른 다음 그 캐릭터의 시트를 보거나 편집하세요. 휴대폰에서는 **Map**(지도)에도 이동할 수 있는 버튼이 따로 있습니다. 둘 다 채팅 위젯 스타일을 따르고, 이 게임에서의 위치를 저장하며, 열린 창에서 잠글 수 있습니다.

<a id="choosing-a-model"></a>

## 모델 고르기

Game Mode에서 가장 어려운 부분은 월드 생성입니다. 빠진 필드 하나 없는 길고 엄격한 JSON 문서(정확하지 않으면 게임이 읽지 못하는 텍스트 형식)를 모델에게 요구하기 때문입니다. 채팅을 잘하는 모델도 이 단계에서는 실패할 수 있습니다.

- 월드 생성에는 유료 계정으로 쓰는 성능 좋은 최신 최상위 모델을 쓰세요. 2026년 기준으로 Anthropic Claude, OpenAI GPT, Google Gemini 같은 주요 제공자의 플래그십 등급에서 좋은 결과를 얻었다는 플레이어 보고가 있습니다. 모델 이름은 자주 바뀌므로 고정된 목록이 아니라 예시로 보세요.
- 추천하는 모델 중 가장 저렴한 모델은 DeepSeek V4 Flash와 Claude Haiku 5.5입니다. 둘 다 2026년 10월 31일 기준으로 실제 플레이에서 테스트했습니다.
- 이후 턴에는 더 저렴한 모델을 써도 될 때가 있습니다. 턴에는 엄격한 JSON이 아니라 서술이 필요하기 때문입니다. GM이 NPC를 잊거나 앞선 내용과 어긋나면 다시 더 강한 모델로 바꾸세요.
- 월드 생성에는 무료 모델이나 자동 라우팅 모델을 피하세요. 유효한 JSON을 만들지 못하는 작은 모델로 라우팅될 수 있습니다. 작은 오픈 웨이트 모델도 대개 실패합니다.

파라미터 전체 설명은 [생성 파라미터](../prompts/generation-parameters.md)를 참고하세요.

## 턴에 드는 비용

Game Mode는 3가지 AI 요청을 보냅니다.

1. **월드 생성.** **Start**을 클릭할 때 한 번 실행됩니다. 월드 개요, 시작 지도, NPC, 파티 시트, 위젯을 돌려주는 큰 요청 하나입니다.
2. **게임 턴.** 메시지마다 현재 상태를 담은 프롬프트가 새로 만들어집니다. GM이 서술하고 세계를 갱신합니다. 전투 라운드 계산은 모델이 아니라 엔진이 하므로 결과가 공정하게 유지됩니다.
3. **세션 요약.** 세션을 끝내면 GM이 요약과 연속성 메모를 씁니다. 다음 세션을 시작하면 이야기를 잇는 짧은 메시지를 씁니다. 지난 세션은 요약으로 압축되므로 캠페인이 길어져도 모델이 감당할 수 있습니다.

<a id="optional-tool-planning-and-lore-searches"></a>

## 선택적 도구 계획과 로어 검색

플레이 중 **Chat settings → Function calling**(채팅 설정 → 기능 호출)을 여세요.

- **Let the GM search lore**(게임 마스터의 로어 검색 허용)를 켜면 GM이 로어북의 사실을 의미로 찾아볼 수 있습니다. 먼저 해당 로어북의 벡터화를 켜고 항목을 벡터화하세요. 검색은 활성화한 로어북과 폴더, 채팅별 항목 스위치를 따릅니다. 임베딩 연결을 사용하며 모델 요청이 하나 늘어날 수 있습니다. Game 채팅에서 로어북을 찾아보려면 **Let the model use tools**(모델의 도구 사용 허용)가 켜져 있어도 이 스위치가 필요합니다. 이 스위치가 꺼져 있으면 도구 선택 목록에서 `search_lorebook`을 쓸 수 없습니다.
- **Game tool provider**(게임 도구 연결)의 기본값은 **Same as narrator**(서술자와 동일)이며, 일반 도구 반복 흐름을 유지합니다(한 턴에 최대 4차례). 다른 연결을 고르면 서술 전에 별도의 계획 요청을 한 번 실행합니다. 그 모델이 도구를 고르고, 서술자는 그 결과를 텍스트로 받습니다. 이렇게 하면 턴마다 그 연결에 요청이 하나 더 들어갑니다. 저렴한 모델로 비용을 줄일 수 있지만 다른 도구를 고를 수도 있습니다. 계획 단계 한 번으로는 두 번째 검색을 이어서 실행할 수 없습니다.
- **Finish rolled turns in one request**(굴림이 포함된 턴을 한 번의 요청으로 완료)는 기본으로 켜져 있으며, 주사위를 굴리는 턴에서 요청을 하나 줄입니다. [Game Mode: 주사위와 스킬 판정](dice-and-skill-checks.md#finishing-a-rolled-turn-in-one-request)을 참고하세요.

Claude와 Grok 구독 연결은 네이티브 도구 호출을 지원하지 않습니다. 관련 컨트롤에 이 내용이 설명되며, 지원되는 **Game tool provider**를 선택하지 않으면 비활성화된 채로 남습니다. 텍스트 명령과 주사위 태그는 계속 작동합니다. 별도 연결이 없거나 그 요청이 실패하면, 도구 작업 없이 서술하는 대신 해당 턴에서 실패를 알립니다.

로컬 모델이 제한된 GPU 메모리를 공유한다면 **Chat settings → Agents**(채팅 설정 → 에이전트)를 열고 **Run Game tasks one at a time**(게임 작업을 한 번에 하나씩 실행)을 켜세요. 그러면 해당 Game 채팅 안에서 서술, 에이전트, 장면 미디어가 서로를 기다립니다. 기본값은 꺼짐이며, 다른 채팅이나 애플리케이션에 대비해 GPU를 예약해 두지는 않습니다.

## 에이전트 켜기

에이전트는 GM과 함께 실행되는 선택형 AI 도우미입니다. 요청을 추가로 보내므로 비용이 늘어납니다. 쓰려면 플레이 중 **Chat settings → Agents**를 열고 **Enable agents**를 켜세요. Game Mode에서 유용한 에이전트는 2가지입니다.

- **Game Session Keeper**는 세션이 이어져도 흐름이 끊기지 않도록 돕습니다.
- **Music DJ**는 배경 음악을 고릅니다.

**Review agent outputs**(에이전트 출력 검토)로 에이전트가 만든 결과를 확인할 수 있습니다. [에이전트: 채팅을 도와주는 AI](../agents/agents-overview.md)를 참고하세요.

## 문제 해결

<a id="world-generation-fails-with-a-json-or-422-error"></a>

### 월드 생성이 JSON 오류나 422 오류로 실패합니다

모델이 JSON 전체를 만들어 내지 못했을 가능성이 가장 큽니다. 다음을 순서대로 시도하세요.

1. GM이 어떤 모델을 쓰는지 확인하세요. 무료 모델이나 자동 라우팅 모델이라면 성능 좋은 유료 모델로 바꾸세요.
2. 다시 시도하세요. 한 번만 일어나는 실패도 있습니다.
3. 배경이나 선호 사항 입력란이 길면 줄이세요. 입력이 길면 JSON에 쓸 여유가 줄어듭니다.

호출이 거의 성공했다면 Marinara가 **Repair JSON**(JSON 수정) 창을 띄웁니다. 월드 설정과 세션 종료에서는 먼저 **Try again**(다시 시도)을 제시하며, **Fix the reply by hand**(응답 직접 수정)는 모델의 원본 출력을 줄 번호가 붙은 편집기로 엽니다. 상태 줄에 JSON이 유효한지, 아니면 구문 분석 오류가 무엇인지 표시됩니다. 월드 설정에서는 적용하기 전에 게임에 아직 필요한 필드(`storyArc`나 `worldOverview` 등)도 나열합니다. **Format**(형식 정리)을 클릭해 읽을 수 있는 JSON을 정리한 다음, **Apply Repaired JSON**(수정한 JSON 적용)을 클릭하면 다시 시도하는 비용 없이 고친 내용을 쓸 수 있습니다. **Repair JSON**은 세션 요약과 다른 구조화 호출에서도 나타납니다. 더 많은 해결 방법은 [Marinara Engine 문제 해결](../TROUBLESHOOTING.md)을 참고하세요.

### 어두운 톤을 골랐는데 GM이 밝게 서술합니다

게임의 **Story style**이 **Standard**인지 확인하세요. **Gentle**은 의도적으로 좌절을 가볍게 다룹니다([Gentle 이야기 스타일](#the-gentle-story-style) 참고). 계속 밝은 어조를 유지하는 모델이 있습니다. 설정의 **Preferences** 입력란에 "서술을 음울하게 유지하고 실패를 미화하지 마세요"처럼 분명한 지시를 넣으세요. 아니면 기본 어조가 원하는 톤에 맞는 모델로 바꾸세요.

### 모델이 턴 작성을 거절할 때

모델이 턴 작성을 거절하면 토스트에 **The model declined this request**가 표시됩니다. 일부 모델은 게임의 등급 지침, 프리셋, 캐릭터 카드의 특정 표현에 반응해 거절합니다. 다음 순서로 시도하세요.

1. 해당 턴을 다시 시도하세요. 한 번만 거절하는 경우도 있습니다.
2. 등급 지침을 편집했다면 **Chat settings → Prompt preset**을 열고 **Rating guidelines**를 내장 텍스트로 초기화하세요.
3. 이 게임에 다른 모델을 써 보세요.

## 각 주제가 있는 곳

- [Game Mode: 전투](combat.md): 인카운터, 행동 메뉴, 피해 계산, 퀵 타임 이벤트.
- [Game Mode: MRPG 클래스](mrpg-classes.md): 클래스 선택, 스탯, 레벨과 승급, 클래스 시트, 공유 게임, Legacy 게임 전환.
- [Game Mode: 파티와 NPC](party-and-npcs.md): Character Profiles, 캐릭터 시트, 모험 일지.
- [Game Mode: 세션과 저장 데이터](sessions-and-saves.md): 세션 끝내기와 시작하기, 기록, 체크포인트.
- [Game Mode: 지도, 시간, 날씨](map-time-weather.md): 지도 보기, 시계, 날씨, 사기.
- [Game Mode: 주사위와 스킬 판정](dice-and-skill-checks.md): 주사위 메뉴와 스킬 판정 규칙.
- [Game Mode: HUD 위젯](hud-widgets.md): 화면에 표시되는 상태 위젯.
- [게임 에셋](game-assets.md): 음악, 소리, 스프라이트, 배경 라이브러리.
- [스토리보드 에이전트 가이드](storyboard.md): Game Mode와 Roleplay의 스토리보드.
- [Roleplay Mode: 시작하기](../roleplay/getting-started.md): Author's Notes(작가 노트)는 Game Mode에서도 똑같이 작동합니다.
