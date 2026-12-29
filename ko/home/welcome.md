# Marinara Engine 시작하기

Marinara Engine은 AI 캐릭터와 채팅하고 롤플레이하는 앱입니다. 내 컴퓨터에서 직접 실행됩니다. 이 가이드에서는 홈 화면과 첫 채팅까지의 단계를 설명합니다.

## 첫 채팅 시작하기

시작하기 전에: 답변을 작성할 AI 서비스가 필요합니다. 대부분의 서비스는 Marinara에 붙여 넣을 API 키(비밀번호 같은 비밀 코드)를 제공합니다.

> **무료인가요?** Marinara는 무료입니다. AI 서비스는 대개 무료가 아니며, 대부분 사용량에 따라 요금을 청구합니다. 무료로 시작하려면 **AI Horde**(가입은 필요 없지만 답변이 대기열에서 기다릴 수 있습니다)나 **OpenRouter**의 무료 모델(무료 계정이 필요하며 하루 요청 수가 제한됩니다)을 고르세요. [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)를 참고하세요.

1. Marinara Engine을 설치하고 브라우저에서 여세요. [Marinara Engine 설치](../INSTALLATION.md)에서 사용 중인 플랫폼을 고르세요.
2. 연결을 추가하세요. AI 서비스 하나에 쓰는 API 키 하나를 연결하세요. [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)를 참고하세요.
3. 연결에서 쓸 모델을 고르세요. 방법은 같은 가이드에서 설명합니다.
4. 캐릭터를 만들거나 가져오세요. 오른쪽 위의 **Library**(라이브러리)를 클릭해 **Library → Characters**(라이브러리 → 캐릭터)를 열고 **New character**(새 캐릭터)를 클릭하거나, **Import**(가져오기)를 클릭해 파일에서 카드를 불러오세요. [캐릭터 만들기와 편집](../characters/creating-and-editing-characters.md)을 참고하세요.
5. 홈에서 **Conversation**(대화), **Roleplay**(롤플레이), **Game**(게임)을 클릭하세요. 또는 채팅 목록을 여세요. 오른쪽 위의 **Library**를 클릭하고 사이드바 위쪽에서 **Chats**(채팅)를 고른 다음, **Conversation**, **Roleplay**, **Game** 탭 중 하나를 선택하고 **New**(새로 만들기)를 클릭하세요.
6. 새 탭에서 설정 페이지가 열립니다. 캐릭터를 고른 다음 **Start**(시작)를 클릭하세요. Roleplay에서는 **Content rating**(콘텐츠 등급)도 고를 수 있으며, 선택 사항입니다.

결과: 새 채팅이 열리고 첫 메시지를 쓸 수 있습니다.

아직 연결이 없으면 Marinara가 연결 추가 창을 먼저 엽니다.

Marinara에는 온라인 AI가 들어 있지 않습니다. 대부분은 온라인 서비스에 연결합니다. Marinara가 실행 중인 컴퓨터에서 API 키 없이 실행되는 내장 모델 **Sidecar**를 다운로드할 수도 있습니다. 트래커 같은 작은 보조 작업에 적합하며, 채팅용은 아닙니다. [Sidecar 설정](../connections/local-model.md)을 참고하세요.

Marinara를 처음 열면 먼저 나이와 언어를 묻습니다. 그다음 짧은 안내 투어가 시작됩니다. [첫 실행 튜토리얼](tutorial.md)을 참고하세요. 마지막 카드에서 첫 캐릭터와 채팅을 만들도록 도와주는 [AI 롤플레이 입문](tutorial.md#play-the-introduction-to-ai-roleplay)을 시작할 수 있습니다. 나중에 홈의 **Things to try**(엔진 배우기)에서 시작할 수도 있습니다. 단계 중간에 막히면 내장 어시스턴트인 Professor Mari에게 물어보세요. [Professor Mari, 앱 안의 어시스턴트](professor-mari.md)를 참고하세요.

<a id="confirm-your-age-and-accept-the-terms"></a>

### 나이를 확인하고 약관에 동의하기

Marinara Engine은 성인만 사용할 수 있습니다. 무엇보다 먼저 만 18세 이상인지 묻고 이용 약관을 보여 줍니다. 이 화면이 생기기 전에 설치한 경우에는 업데이트한 뒤에 묻습니다.

1. **Are you 18 or older?**(만 18세 이상인가요?) 아래에서 **Yes**(예)를 클릭하세요. Marinara는 이것을 한 번만 묻고, 그 설치에서는 다시 묻지 않습니다.
2. 주요 내용을 읽으세요. 링크를 열면 전체 이용 약관(**Terms of use**)과 개인정보 처리방침(**Privacy policy**)을 볼 수 있습니다.
3. **Accept**(동의)를 클릭하세요. 나중에 약관이 바뀌면 Marinara가 한 번 더 보여 줄 수 있습니다.

서버가 두 답변을 모두 저장하므로 어느 기기에서든 다른 브라우저에서는 다시 묻지 않습니다. 휴대폰 앱은 휴대폰마다 따로 한 번 묻습니다. 여러 사람이 쓰는 서버에서는 한 번의 답변이 모두에게 적용됩니다.

**No**(아니요)를 고르면 데스크톱 앱과 Android 앱은 닫힙니다. 브라우저와 iPhone에는 대신 **Marinara Engine is for adults only**(Marinara Engine은 성인만 사용할 수 있습니다)가 표시되며, 페이지나 앱은 직접 닫습니다. 실수로 **No**를 클릭했다면 브라우저 탭이나 앱을 닫고 Marinara를 다시 여세요.

<a id="choose-your-language"></a>

### 언어 고르기

그다음 새로 설치한 Marinara는 언어 목록을 보여 줍니다. 각 언어는 그 언어로 쓴 이름으로 표시됩니다. 기기의 언어가 목록에 있으면 이미 선택되어 있습니다.

1. 언어를 고르세요.
2. **Continue**(계속)를 클릭하세요. 영어를 제외한 언어는 한 번 다운로드되므로 이 단계에는 인터넷 연결이 필요합니다.

다운로드에 실패하면 **Try again**(다시 시도)이나 **Continue in English**(영어로 계속)를 클릭하세요. 언어는 나중에 **Settings → General → Language**(설정 → 일반 → 언어)에서 바꿀 수 있습니다.

<a id="finding-your-way-around"></a>

## 화면 구성과 탐색

Marinara에는 어떤 테마를 쓰든 위치가 바뀌지 않는 두 영역이 있습니다.

- **상단 바.** 왼쪽에는 Home(홈)으로 이동하는 Marinara 로고(포인터를 올리면 밝아집니다)와 열어 둔 채팅, 캐릭터, 페이지마다 하나씩 생기는 탭이 있습니다. 오른쪽의 **+** 버튼(Search, 또는 <kbd>Ctrl</kbd>+<kbd>K</kbd>, Mac에서는 <kbd>⌘</kbd>+<kbd>K</kbd>)으로 채팅, 캐릭터, 정규식 스크립트, 배경, 설정, 가이드를 찾거나 열고 Professor Mari에게 질문할 수 있습니다. 채팅, 캐릭터, 정규식 스크립트, 배경, 설정, 가이드 또는 Professor Mari에게 할 질문입니다([검색](search.md) 참고). 그다음에 있는 팬케이크 버튼 🥞(**AIO**, All-in-one의 줄임말)은 채팅이 보내는 프롬프트를 보여 줍니다([AIO](../prompts/prompt-viewer.md) 참고). 이어서 이 가이드를 여는 **Docs**(문서), 채팅이 열려 있을 때 표시되는 **Chat settings**(채팅 설정), 사이드바의 Library 화면을 여는 **Library**(라이브러리)가 있습니다. 사이드바가 표시되는 동안에는 Chats 화면에서도 버튼에 불이 켜지며, 다시 누르면 사이드바를 숨깁니다. 사이드바를 왼쪽에 고정하려면 [모양 설정](../appearance/appearance-settings.md)의 **Library side**(라이브러리 위치)를 참고하세요. 그러면 **Library**(라이브러리)가 상단 바 왼쪽의 로고 옆으로 이동합니다.
- 오른쪽의 **사이드바** 위쪽에는 **Chats | Library**(채팅 | 라이브러리) 전환 버튼이 있습니다. **Chats**는 **Conversation**, **Roleplay**, **Game** 탭에 채팅을 나열합니다([채팅 목록 관리하기](../chats/managing-chats.md) 참고). **Library**에는 **Characters**(캐릭터), **Personas**(페르소나), **Lorebooks**(로어북), **Presets**(프리셋), **Chat setups**(채팅 구성), **Regex scripts**(정규식 스크립트), **Connections**(연결), **Agents**, **Custom tools**(사용자 지정 도구), **Assets**(에셋), 그리고 **Settings**(설정)와 **Extensions**(확장)가 있습니다. 하나를 고르면 가운데에 해당 페이지가 열립니다.

Engine이 현재 보고 있지 않은 작업을 하는 동안 상단 바의 **+** 왼쪽에 **Working** 칩이 나타납니다(휴대폰에서는 숫자가 있는 둥근 버튼). 클릭하면 실행 중인 작업과 사용하는 모델을 볼 수 있습니다.

- 생성 중인 그림과 동영상. 스프라이트 세트 전체도 포함하며, 실행 중인 수와 차례를 기다리는 수가 한 행에 표시됩니다.
- 예약된 타임라인 새로고침 등 Noodle 같은 부가 기능이 모델을 사용해 글을 쓰는 작업
- 내장 모델이 답변 외의 작업을 처리 중인 상태. 그 작업 뒤에서 답변이 기다리면 **Your reply is waiting for it**가 표시됩니다.
- 캐릭터가 먼저 메시지를 쓰는 작업과 지난 채팅을 날짜별로 요약하는 작업
- 검색을 위한 그림 읽기, 파일의 페이지별 검색 준비, 로어북 벡터화와 답변 후 기억 갱신
- 모델 다운로드, 자동 백업, 부가 기능 설치와 Marinara Engine 업데이트

그림과 동영상에는 **Stop**(중지)이, 그림 읽기에는 **Pause**(일시 정지)가 있습니다. 채팅 관련 행에는 **Open**(열기)이 있습니다. 2초 안에 끝나는 작업은 표시되지 않습니다. 실행 중인 작업이 없으면 칩이 사라집니다.

컴퓨터에서는 두 페이지를 나란히 표시할 수도 있습니다. [분할 보기](tabs-and-drafts.md#split-view-two-pages-at-once)를 참고하세요.

휴대폰이나 태블릿에서는 왼쪽 위의 로고를 누르면 Home으로 이동하며, **Library**(겹친 모양 버튼)는 오른쪽 위에 있습니다. Library를 누르면 페이지 위로 사이드바의 Library 화면이 펼쳐지며, **Chats** 화면에서도 다시 탭하면 닫힙니다(**Library side**를 **Left**(왼쪽)로 설정하면 버튼이 로고 옆에 놓이고 사이드바가 왼쪽에서 밀려 들어옵니다), 위쪽에 같은 **Chats | Library** 전환 버튼이 있습니다. Library 화면 아래쪽에는 **Settings**, **Docs**, **All tabs**(모든 탭)가 있습니다. 검색하려면 상단 바의 제목을 탭하고, 열려 있는 탭을 보려면 숫자 버튼을 탭하세요. [탭, 분할 보기와 저장하지 않은 변경 사항](tabs-and-drafts.md)과 [터치 제스처](../chats/messages.md#touch-gestures)를 참고하세요.

## 홈 화면 한눈에 보기

홈은 열려 있는 채팅이 없을 때 보입니다. 위쪽에는 인사말, 버전 번호, 그리고 각 모드로 새 채팅을 시작하는 **Conversation**, **Roleplay**, **Game**이 있습니다. 아직 모델을 설정하지 않았다면 **New connection**(새 연결)을 누르면 **New connection** 창이 열립니다. **Professor**(교수님)는 Professor Mari를 별도 탭에서 열며, 설치한 앱(예: Story Writer)도 여기에 버튼을 추가합니다. **Widgets**(위젯)로 아래의 카드를 배치할 수 있습니다.

**Continue 패널(아주 넓은 화면).** 약 2560픽셀 이상의 화면에서는 위젯이 홈의 평소 너비를 유지하며 각 위젯의 높이는 내용에 맞춰집니다. 바로 옆에는 **Continue**(계속하기) 패널이 표시되며, 위젯과 패널이 함께 페이지 가운데에 배치됩니다. 너비는 페이지 자체를 기준으로 하므로 분할 보기에서는 각 영역을 따로 셉니다. 패널에는 마지막 Conversation 또는 Roleplay 채팅의 최근 턴, 해당 채팅에 보내는 답장 입력란(**Send**(전송)를 클릭하거나 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>를 누르세요), **Open chat**(채팅 열기), **Open beside**(옆에 열기)([분할 보기](tabs-and-drafts.md#split-view-two-pages-at-once)의 반대쪽에 채팅을 엽니다), 다른 최근 채팅을 보여 주는 **Also waiting for you**(답장을 기다리는 다른 채팅)가 있습니다. **Hide panel**(패널 숨기기)로 숨기고, **Widgets** 옆의 **Show panel**(패널 표시)로 다시 표시할 수 있습니다. 그보다 좁은 화면에서는 홈이 그대로입니다.

클래식 레이아웃(**Settings → Appearance → Theme → New layout**(설정 → 모양 → 테마 → 새 레이아웃)에서 새 레이아웃을 끄면 적용됨)에서는 홈이 웹 브라우저처럼 보입니다. 탭, 검색 바, **Discord**, **Support**(지원), **Credits**(크레딧), **Documentation**(문서), **Tutorial**(튜토리얼), **FAQ**, **Achievements**(업적), **Widgets** 북마크가 있습니다.

<a id="choose-a-chat-mode"></a>

## 채팅 모드 고르기

채팅을 시작할 때 모드를 고릅니다.

- **Conversation**: 메신저 앱처럼 생긴 단순한 AI 채팅입니다. [Conversation Mode: 시작하기](../conversation/getting-started.md)를 참고하세요.
- **Roleplay**: 캐릭터 한 명 이상이 나오는 이야기입니다. 앱이 장소와 시간 같은 장면 정보를 추적합니다. [Roleplay Mode: 시작하기](../roleplay/getting-started.md)를 참고하세요.
- **Game**: 1인용 게임입니다. AI가 이야기를 서술하는 게임 마스터 역할을 합니다. 동료 무리(파티), 주사위 굴림, 지도, 퀘스트가 함께합니다. [Game Mode: 시작하기](../game/getting-started.md)를 참고하세요.

<a id="home-widgets"></a>

## 홈 위젯

위젯은 보이거나 숨기고 옮길 수 있는 작은 카드입니다.

1. 홈에서 **Widgets**를 클릭하세요. **Settings → General → Home**(설정 → 일반 → 홈)이 열립니다. 여기에는 **Built-in**(기본 제공), **Agents**(에이전트), **Personal**(개인) 아래로 위젯이 나열됩니다.
2. 위젯의 스위치를 켜거나 끄면 위젯을 보이거나 숨길 수 있습니다. 다시 보이게 한 위젯은 홈의 첫 번째 빈자리로 갑니다.
3. 위젯을 옮기려면 홈에서 위젯 오른쪽 위 모서리의 손잡이를 끄세요. 컴퓨터에서는 위젯 위에 마우스를 올리면 손잡이가 나타납니다.

위젯 배치는 이 브라우저에 저장됩니다. 개인 위젯에는 편집 버튼과 삭제 버튼도 있습니다. 클래식 레이아웃에서는 Widgets 창 맨 아래의 **Browser chrome**(브라우저 UI)에 스위치가 하나 있습니다. **Show URL bar**(URL 표시줄 표시)는 컴퓨터에서 홈의 검색 바를 보이거나 숨깁니다.

Professor Mari에게 부탁하면 개인 위젯을 만들어 줍니다. 설치한 에이전트도 위젯을 추가할 수 있습니다.

## 참고: 기본 제공 위젯

각 위젯에는 이름이 하나 있습니다. 홈 카드의 제목과 **Settings → General → Home**의 스위치 이름이 같습니다. 카드 제목 위의 작은 줄은 분위기를 더하는 문구입니다.

| 위젯 | 하는 일 | 처음부터 표시 |
| --- | --- | --- |
| **Professor Mari** | **Ask Professor Mari**(Professor Mari에게 묻기)는 Professor Mari와의 채팅을 엽니다. | 예 |
| **Recent chats**(최근 채팅) | 최근 채팅입니다. 하나를 클릭하면 다시 열립니다. 비어 있으면 **Your chats will show here**(채팅이 여기에 표시됩니다)라고 표시됩니다. | 예 |
| **Things to try**(시도해 볼 것) | 기능 하나씩을 다루는 다음 세 가지 작은 시도를 제안합니다. 모두 해 보거나 팁을 끄면 대신 **Documentation**, **Replay the welcome tour**(환영 둘러보기 다시 보기), **Read FAQ**(FAQ 보기)를 표시합니다. [시도해 볼 것](#things-to-try)을 참고하세요. | 예 |
| **What's new**(새 소식) | 현재 실행 중인 버전, **See what's new**(새로운 기능 보기)와 **Read release notes**(릴리스 노트 보기)입니다. | 예 |
| **Community**(커뮤니티) | **Discord**, **Support**, **Credits**로 가는 링크입니다. | 예 |
| **Character library**(캐릭터 라이브러리) | 날마다 새로 고른 내 캐릭터입니다. | 아니요 |
| **Agents to try** | 아직 설치하지 않은 에이전트입니다. **Browse agents**(에이전트 둘러보기)는 카탈로그를 엽니다. | 아니요 |
| **Character of the day**(오늘의 캐릭터) | 라이브러리의 캐릭터 하나를 **Start a chat**(채팅 시작), **View character**(캐릭터 보기)와 함께 보여 줍니다. | 아니요 |
| **Clock & calendar**(시계 및 달력) | 오늘 날짜와 시간입니다. | 아니요 |
| **Achievements** | 최근 업적과 가장 가까운 다음 업적입니다. Achievements 설정이 켜져 있어야 합니다. | 아니요 |

<a id="things-to-try"></a>

## 시도해 볼 것

**Things to try** 위젯은 다음에 시도할 기능 세 가지를 제안합니다. 각 과제는 이전 과제에 이어집니다. 갤러리 사진을 스티커로 만들고, 그 스티커를 채팅에서 보내는 식입니다.

처음에는 새 사용자에게 필요한 첫 작업을 담은 **Core**(기본: 여기서 시작) 코스부터 시작합니다. **New connection**으로 AI 모델 추가, 캐릭터 찾기(온라인에서 찾아보거나 카드 파일 가져오기), 페르소나 만들기, Conversation과 Roleplay 채팅 시작, 다른 답변으로 스와이프하기, 메시지 편집, 검색으로 찾기를 다룹니다. SillyTavern이나 Character.AI에서 옮겨 온다면 **Coming from SillyTavern or Character.AI? Bring your data**(SillyTavern에서 왔나요? 데이터 가져오기)가 처음부터 표시됩니다. 선택 사항이므로 해당하지 않으면 건너뛰세요. 직접 캐릭터를 만들면 **Find a character**(캐릭터 찾기)는 더 이상 추천되지 않고, 채팅을 시작하면 SillyTavern 가져오기도 추천되지 않습니다. 둘 다 **See all**에는 남습니다. Game을 시작하면 **Game mode**(Game Mode) 코스가 열리고, 홈 위젯 추가와 Chat settings 배치 저장은 **Your workspace**(내 작업 공간)에 있습니다.

- 과제를 클릭하면 앱의 해당 위치가 열립니다. 검색 과제는 검색을 열고, 시작 과제는 해당 채팅의 설정을 시작하며, 위젯 과제는 **Widgets** 버튼에 테두리 표시를 합니다. 해당 위치가 없으면 가이드에서 그 과제를 설명하는 섹션이 열립니다. 휴대폰이나 태블릿에서는 스와이프와 편집 과제를 누르면 터치 제스처가 열립니다.
- 체크 표시를 클릭하면 완료로 표시하고, 가위표를 클릭하면 건너뜁니다. 건너뛴 과제는 다시 표시되지 않습니다.
- 해당 모드의 채팅, 스와이프나 편집, 스티커 라벨처럼 Marinara가 완료를 확인할 수 있는 과제는 대부분 자동으로 체크됩니다. 나머지는 직접 체크하세요.
- 카드 아래쪽의 **See all**은 모든 과제를 코스별로 나열하고 **Show me**(위치 보기)를 함께 표시합니다. Core 코스를 마치기 전에는 버튼이 Core만 집계합니다. 예를 들면 **See all (3/10 to start)**(모두 보기(시작 과제 3/10))입니다. 코스의 과제는 먼저 해야 할 과제를 마치면 나타납니다. **Only in this layout**(이 레이아웃에서만) 아래의 코스는 새 레이아웃의 기능을 다룹니다. 위쪽 막대 스와이프처럼 휴대폰 전용 과제는 휴대폰이나 태블릿에서만 표시됩니다. Things to try는 주요 기능을 다루며, 나머지는 문서에서 설명합니다.
- 코스를 마치면 해당 **Explorer** 업적이 열립니다. 선택 과제는 완료하지 않아도 됩니다.

위젯은 **Settings > General > Confirmations & help**(설정 > 일반 > 확인 및 도움말)의 **Feature tips** 설정을 따릅니다. 팁을 끄면 가이드 링크가 표시됩니다. 진행 상황은 이 브라우저에 저장됩니다.

### AI 기초와 심화 탐구

**See all**(모두 보기)에는 탭이 두 개 더 있습니다.

- **AI basics**(AI 기초): AI가 처음인 사람을 위한 짧은 투어입니다. 모델이 무엇인지, Marinara가 어떤 종류를 쓰는지, 토큰과 컨텍스트, 캐릭터, 페르소나, 로어북이 무엇인지 설명하고, 원한다면 모델 설정도 돕습니다. 설정 단계는 건너뛸 수 있습니다. 마지막에는 Professor Mari를 만납니다. 환영 튜토리얼의 마지막 카드에서 제안합니다. 튜토리얼을 건너뛰면 첫 Main 모델을 설정한 뒤 작은 창에서 한 번 묻습니다. [AI 기초](ai-basics.md)를 참고하세요.
- **Deep dives**(심화 탐구): 선택 기준이 명확하지 않은 설정과, 카드의 **Creator notes**(제작자 노트)에 넣는 CSS처럼 잘 알려지지 않은 기능을 다룹니다. 자주 쓰는 그룹이 먼저 표시됩니다. 심화 탐구 카드의 **Got it**을 눌러야만 완료로 표시되며, 행에는 별도의 체크가 없습니다.

각 항목을 열면 가이드의 관련 부분으로 이동해 강조 표시하고, 그 아래 카드에서 쉬운 말로 설명합니다. **Got it**(확인)을 클릭하면 완료로 표시됩니다. AI basics에서는 다음 단계도 열립니다. **Core**(기본) 코스를 마치면 위젯의 마지막 줄에 심화 탐구 하나가 추천됩니다. AI basics나 Deep dives의 그룹 하나를 마치면 **Explorer**(탐험가) 업적이 열리고, 모든 심화 탐구를 마치면 업적이 하나 더 열립니다. 투어를 제안하는 창도 **Feature tips**(기능 팁) 설정을 따릅니다.

## 도움받는 곳

- 홈 화면에서 Professor Mari에게 물어보세요.
- 빠른 답을 보려면 **Things to try** 위젯에서 **See all**을 연 다음 **Read FAQ**를 클릭하세요.
- 앱 안의 가이드를 보려면 상단 바에서 **Docs**를 클릭하세요.
- **Community** 위젯에서 **Discord**를 클릭하면 커뮤니티로 연결되고, **Support**를 클릭하면 프로젝트를 후원할 수 있습니다.

무언가 고장 났다면 [Marinara Engine 문제 해결](../TROUBLESHOOTING.md)을 참고하세요.

## 관련 가이드

- [Marinara Engine 설치](../INSTALLATION.md)
- [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)
- [캐릭터 만들기와 편집](../characters/creating-and-editing-characters.md)
- [첫 실행 튜토리얼](tutorial.md)
- [탭, 분할 보기와 저장하지 않은 변경 사항](tabs-and-drafts.md)
- [Professor Mari, 앱 안의 어시스턴트](professor-mari.md)
