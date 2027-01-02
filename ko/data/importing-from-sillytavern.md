# SillyTavern에서 가져오기

SillyTavern 데이터를 Marinara Engine으로 가져옵니다. 파일을 하나씩 가져올 수도 있고, SillyTavern 폴더 전체를 검사해서 한 번에 모두 가져올 수도 있습니다.

Character.AI나 JanitorAI에서 옮기려면 [Character.AI나 JanitorAI에서 옮겨 오기](coming-from-character-ai.md)를 참고하세요.

## 옮길 수 있는 것

| SillyTavern 데이터 | Marinara에서는 |
| --- | --- |
| 캐릭터 | 캐릭터 |
| 채팅과 그룹 채팅 | 채팅 |
| 프리셋 | 프리셋(프롬프트 섹션과 프리셋의 샘플러 설정) |
| World Info | 로어북(특정 단어가 나올 때 AI가 읽는 메모) |
| 배경 | 채팅 배경 |
| 페르소나 | 페르소나(채팅에서 나를 대신하는 프로필) |
| 정규식 스크립트 | 정규식 스크립트(텍스트를 바꾸는 찾아 바꾸기 규칙): 각 카드의 스크립트, 프리셋의 스크립트, `settings.json`의 전역 스크립트(폴더 가져오기) |
| 로어북 연결 | 카드의 World Info 책, 페르소나의 로어북, 캐릭터의 추가 책, 모든 채팅에 켜진 책(폴더 가져오기) |
| 채팅 변수, 추론 | 채팅의 변수와 각 답변의 추론 |

## 파일 하나씩 빠르게 가져오기

1. **Settings → Data → SillyTavern import**(설정 → 데이터 → SillyTavern 가져오기)를 여세요.
2. 가져올 파일 형식에 맞는 버튼을 클릭하세요.
3. 파일을 선택하세요. **Import character (JSON/PNG)**(캐릭터 가져오기(JSON/PNG)), **Import preset (JSON)**(프리셋 가져오기 (JSON)), **Import lorebook (JSON)**(로어북 가져오기 (JSON))은 Library의 **Import**(가져오기)와 같은 창을 엽니다. 선택 옵션과 가져온 항목 및 가져오지 못한 항목을 보여 주는 결과도 같습니다.

| 버튼 | 파일 |
| --- | --- |
| **Import character (JSON/PNG)** | `.json` 또는 `.png` 캐릭터 카드입니다. |
| **Import chat (JSONL)**(채팅 가져오기 (JSONL)) | `.jsonl` 채팅 기록입니다. 한 줄에 JSON 기록 하나가 들어가는 형식으로, SillyTavern이 채팅을 저장할 때 쓰는 형식입니다. |
| **Import preset (JSON)** | `.json` 프리셋입니다. |
| **Import lorebook (JSON)** | `.json` World Info 파일입니다. |

버튼 위의 **Tag imported**(가져옴 태그 지정)와 **Tag source**(출처 태그 지정)는 기본으로 켜져 있으며, 가져오는 항목에 **Imported**(가져옴)와 **ST** 태그를 붙입니다. 붙이지 않을 태그의 체크를 해제하세요. 열리는 창에도 같은 선택이 기본으로 적용됩니다. 가져온 항목은 원래 이름과 설명을 유지합니다. 정규식 스크립트는 텍스트를 바꾸는 찾아 바꾸기 규칙입니다. [캐릭터 카드 가져오기와 내보내기](../characters/import-export.md) 문서를 참고하세요.

캐릭터 카드에 로어북이 들어 있으면 Import character 막대에서 처리 방법을 묻습니다. **Import lorebook**(로어북 가져오기)은 재사용할 수 있는 로어북으로 보관하고, **Import hidden**(숨김으로 가져오기)은 캐릭터와의 연결을 유지하면서 Lorebook 목록에는 표시하지 않으며, **Skip lorebook**은 캐릭터만 가져옵니다.

카드를 가져오면 해당 행에 함께 가져온 내용이 표시됩니다. 정규식 스크립트, **Depth prompt**(깊이 주입 프롬프트)로 유지된 Character's Note, 가장 가까운 위치로 옮긴 로어북 항목, World Info 로어북입니다. 카드에는 World Info 책의 이름이 기록되어 있으며, 여기에도 같은 이름의 로어북이 있으면 연결됩니다. 없으면 행에 책 이름이 표시됩니다. **Import lorebook (JSON)** 으로 가져오면 그때 카드에 연결됩니다.

SillyTavern은 스캔 깊이와 재귀 설정을 전역 설정에 보관하므로, World Info 파일 하나에는 자체 스캔 깊이나 재귀 설정이 없습니다. 스캔 깊이는 2, 재귀 스캔은 꺼진 상태로 가져오지만, 항목이 재귀 스위치를 사용하면 재귀가 켜집니다. 가져오기 결과에 어느 설정인지 표시됩니다. 로어북 설정에서 바꾸세요.

**Import chat (JSONL)** 은 파일에 다른 모드가 기록되어 있지 않으면 Roleplay 채팅을 만들고 엽니다. 보고서에는 함께 가져온 Author's Note, 페르소나, 채팅 변수, AI에 숨겨진 메시지가 표시됩니다. **Close**(닫기)를 클릭할 때까지 표시됩니다. 채팅 사용자와 같은 이름의 페르소나가 없으면 **Create persona "name"**(페르소나 "name" 만들기)이 표시됩니다. 이 버튼은 해당 페르소나를 만들고 채팅에서 사용하도록 설정합니다.

### JSON 파일에서 정규식 스크립트 가져오기

SillyTavern은 정규식 스크립트를 `.json` 파일로 내보냅니다. Library → **Regex scripts**(정규식 스크립트)를 열고 위쪽의 **Import**를 클릭하세요. 카드 자체의 스크립트는 카드와 함께 들어오며, `settings.json`의 전역 스크립트는 폴더 가져오기로 들어옵니다.

### 원하는 모드로 채팅 가져오기

모드를 고르려면 **Chats**(채팅) 목록에서 채팅 파일을 가져오세요. 원하는 모드의 탭을 클릭한 다음 **New**(새로 만들기) 옆의 **Import**(가져오기) 버튼(다운로드 화살표)를 클릭하세요. SillyTavern 채팅은 그 탭의 모드로 열립니다. [새 채팅으로 가져오기](../chats/export-import.md#import-a-chat-as-a-new-chat) 문서를 참고하세요.

<a id="import-a-sillytavern-folder"></a>

## SillyTavern 폴더 가져오기

시작하기 전에: 휴대폰 앱이 휴대폰 자체에서 Marinara를 실행할 때는 폴더를 가져올 수 없으므로 파일을 하나씩 가져오세요. 마법사는 서버 컴퓨터에 있는 파일을 읽습니다. SillyTavern이 다른 컴퓨터에 있다면 먼저 SillyTavern을 설치한 폴더를 Marinara 컴퓨터로 복사하세요. Marinara 컴퓨터에서는 추가 설정 없이 마법사를 사용할 수 있습니다. 다른 기기에서 쓰려면 관리자 시크릿을 설정하고 **Settings → Advanced → Security**(설정 → 고급 → 보안)에 입력하세요. [Marinara 백업과 복원](backup-and-restore.md) 문서와 [서버 설정 참고 문서](../CONFIGURATION.md)의 "Privileged APIs (ADMIN_SECRET)" 섹션을 참고하세요.

1. **Settings → Data → SillyTavern import**(설정 → 데이터 → SillyTavern 가져오기)를 여세요.
2. **Import from SillyTavern folder**를 클릭하세요.
3. SillyTavern 폴더를 선택하세요. 보통 `data/`나 `public/` 폴더가 들어 있는 최상위 폴더를 고르세요. 다음 방법 중 하나를 쓰세요.
   - **Browse**를 클릭해 폴더를 고릅니다.
   - 폴더 선택 창이 없으면(원격 서버) 앱 안의 폴더 브라우저가 열립니다. 이 브라우저는 서버를 실행하는 사용자의 홈 폴더 안에 있는 폴더만 보여 줍니다. **Select this folder**를 클릭하세요.
   - **Folder**(폴더)에 `/home/you/SillyTavern` 같은 경로를 입력하세요. 입력한 경로가 서버를 실행하는 사용자의 홈 폴더 안에 있으면 사용할 수 있습니다. 서버의 `IMPORT_ALLOWED_ROOTS`가 설정되어 있으면 대신 그 설정에 나열된 폴더 중 하나 안에 있어야 합니다.
4. **Scan folder**(폴더 스캔)를 클릭하세요. Marinara가 각 분류에서 몇 개를 찾았는지 보여 줍니다.
5. **Choose exactly what to import**에서 가져올 항목을 체크하세요. 분류마다 **All** 버튼과 **None** 버튼이 있고, 개별 항목을 펼치거나 숨기는 화살표가 있습니다.
6. **Import selected**를 클릭하세요. 진행 막대에 현재 항목과 분류별 개수가 표시됩니다.
7. 모두 가져오면 창이 닫히고 **Import complete!** 메시지에 분류별 개수가 표시됩니다. 실패했거나 건너뛰었거나 확인할 것이 있으면 창이 계속 열려 있습니다. 결과를 읽고 **Done**을 클릭하세요. 각 행에는 가져온 개수와 이미 있어서 건너뛴 개수가 표시됩니다. 개수 아래의 **Not brought over**(가져오지 않은 항목)에는 폴더에 있지만 여기에는 해당 기능이 없는 항목이 표시됩니다. 짧은 목록에는 작가 노트, 페르소나, 채팅 변수를 유지한 채팅 수, 여기서 페르소나를 찾지 못한 SillyTavern 사용자 이름, 프리셋의 World Info 배치 방식, 제외된 프리셋 설정, 연결되거나 전역으로 설정된 로어북이 표시됩니다. 폴더에 채팅 자체 로어북(SillyTavern의 채팅 로어)가 있으면 해당 채팅에서 그 로어북이 켜집니다. 채팅 하나를 가져올 때는 같은 이름의 로어북이 이미 있으면 켜집니다. 없으면 결과에 이름이 표시되므로, 로어북을 가져온 뒤 **Chat settings > Lorebooks**(채팅 설정 > 로어북)에서 추가할 수 있습니다.

**Skip what's already here**(이미 있는 항목 건너뛰기)는 기본으로 켜져 있으며, 이전에 폴더로 가져왔든 파일을 하나씩 가져왔든 이미 있는 캐릭터, 채팅, 페르소나, 프리셋, 로어북은 제외합니다. 같은 이름의 프리셋이나 로어북이 파일과 같은 날짜를 가지고 있으면 이미 있는 것으로 봅니다. 따라서 SillyTavern에서 변경한 파일은 새 사본으로 다시 들어옵니다. 내 페르소나와 이름이 같은 SillyTavern 페르소나는 복사되지 않습니다. 그 페르소나의 채팅은 내 페르소나에 연결됩니다. 이전 버전에서 파일 하나씩 가져온 채팅은 알아보지 못하므로 한 번 더 가져옵니다.

**Keyboard**(키보드)의 **Use SillyTavern keys (Enter sends in Roleplay, ←/→ swipe)**(SillyTavern 키 사용, Roleplay에서 Enter로 전송, ←/→로 스와이프, 최신 스와이프에서 →로 새 스와이프 생성)는 기본으로 꺼져 있습니다. 체크하면 가져오기가 끝난 뒤 Marinara가 Roleplay의 **Send on Enter**(엔터 키로 전송)와 **Left/Right Arrow move between swipes**(왼쪽/오른쪽 화살표로 스와이프 전환)를 켜서 SillyTavern처럼 키를 쓸 수 있습니다. 둘 다 일반 설정입니다. 가져오기 없이 같은 키 설정을 쓰거나 다시 끄려면 **Settings → Chatting → Message box**(설정 → 채팅 중 → 메시지 입력창)의 **Use SillyTavern keys**(SillyTavern 키 사용)를 사용하세요. 스위치 하나로 둘 다 바꿉니다(끄면 둘 다 기본값으로 돌아갑니다). 같은 곳의 **Message box**(메시지 입력창)와 **Editing & swipes**(편집 및 스와이프)에서 각각 따로 바꿀 수도 있습니다.

대부분의 항목은 처음부터 선택되어 있습니다. `deterministic`, `neutral`, `universal-*` 프리셋 같은 SillyTavern 기본 제공 프리셋은 Marinara가 선택하지 않은 상태로 두며, 배너로 그 사실을 알립니다. 사본이 필요하지 않다면 선택하지 않은 채로 두세요.

검사 결과에 캐릭터가 있으면 옵션이 세 개 더 나타납니다.

**Card tags**(카드 태그)(기본값 **All**(모두)):

- **All**은 원본 태그를 유지합니다.
- **None**(없음)은 태그를 건너뜁니다.
- **Existing only**는 이미 있는 태그만 남깁니다.

**Regex scripts**(기본값 **Each character**(각 캐릭터)):

- **Each character**는 각 카드의 스크립트를 그 캐릭터에게만 묶어 둡니다. 그 캐릭터가 있는 채팅은 **Scoped regex scripts**(범위 지정 정규식 스크립트)가 **Exclusive**(단독)로 설정된 상태로 시작하므로, SillyTavern에서처럼 그 캐릭터의 메시지를 바꿉니다. [정규식 스크립트](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting)를 참고하세요.
- **Global**(전역)은 스크립트를 **Library → Regex scripts**(라이브러리 → 정규식 스크립트)에 추가하며, 여기서 모든 채팅에 실행됩니다. [정규식 스크립트](../extending/regex-scripts.md#manage-your-scripts)를 참고하세요.

**Lorebooks**(로어북)(기본값 **All**)는 캐릭터 카드 안의 로어북에 적용됩니다.

- **All**은 각 카드의 로어북을 Lorebook 라이브러리로 가져옵니다.
- **Hidden**(숨김)은 Lorebook 라이브러리에 표시되지 않게 가져옵니다. 해당 캐릭터에는 계속 적용됩니다.
- **None**은 로어북을 카드 안에만 유지합니다.

작동하지 않는 경우:

- "Could not find SillyTavern data directory."는 Marinara가 그 폴더를 읽지 못한다는 뜻입니다. SillyTavern의 최상위 폴더를 선택하세요.
- "Marinara can only read folders inside your home folder"는 폴더가 서버를 실행하는 사용자의 홈 폴더 밖에 있다는 뜻입니다. SillyTavern 폴더를 홈 폴더 안으로 옮기거나 서버 운영자에게 `IMPORT_ALLOWED_ROOTS` 설정으로 해당 위치를 허용하도록 요청하세요. 이 설정이 있으면 선택기로 고른 폴더도 나열된 폴더 중 하나 안에 있어야 합니다. [서버 설정 참고 문서](../CONFIGURATION.md)를 참고하세요.
- **Browse**에 홈 폴더 밖의 경로를 입력하면 폴더 탐색기가 홈 폴더에서 열립니다.
- 항목 하나가 실패하면 Marinara는 그 항목을 건너뛰고 계속 진행하며, 마지막 단계의 경고 목록에 `Character "Foo": error message`처럼 표시합니다.

## 데이터가 처리되는 방식

- 한 캐릭터에 속한 채팅 파일은 하나의 채팅의 분기로 가져옵니다. 분기는 따로 이어 갈 수 있는 채팅 사본입니다. 파일을 하나씩 가져올 때처럼 각 채팅에는 SillyTavern 파일의 이름이 붙습니다. 파일 이름이 여전히 "New Chat"이면 캐릭터 이름을 씁니다.
- 그룹 채팅은 **Individual**(개별) 모드의 Roleplay 채팅으로 들어오므로, 각 캐릭터가 SillyTavern의 발언 순서대로 차례로 답합니다. 그룹 채팅 파일 하나를 가져오면 각 답변을 Library에 이미 있는 같은 이름의 캐릭터에 연결하므로, 캐릭터를 먼저 가져오세요. 일치하는 캐릭터가 없는 화자는 캐릭터 연결 없이 대사만 유지됩니다.
- SillyTavern에서 AI에 숨긴 메시지는 숨겨진 상태를 유지합니다.
- 가져온 항목은 가져오기를 실행한 날짜가 아니라 원본 파일의 마지막 변경 날짜를 그대로 씁니다. 각 채팅 메시지도 SillyTavern이 저장한 날짜를 유지합니다.
- 채팅의 **작가노트**는 깊이, 빈도, 역할과 함께 가져옵니다. SillyTavern에서 스토리 문자열 앞이나 뒤에 배치했다면 Marinara는 채팅의 해당 깊이에 추가하며, 가져오기 결과에 이 사실을 알립니다. SillyTavern에서 꺼져 있던 노트(빈도 0)는 꺼진 상태로 유지됩니다. JSONL로 내보낼 때는 SillyTavern 자체 키로 노트를 다시 기록합니다.
- 채팅 파일에는 여기서 새로 시작하는 채팅처럼 기본 프롬프트 프리셋이 지정되며, 파일 하나를 가져오면 해당 프리셋 이름을 알려 줍니다. 기본 프리셋이 없으면 채팅에도 프리셋이 없으며, 가져오기 결과에 이 사실을 알립니다. **Chat settings > Prompt preset**(채팅 설정 > 프롬프트 프리셋)에서 다른 프리셋을 고르세요. 분기로 가져온 채팅은 열려 있는 채팅의 프리셋을 유지합니다.
- 캐릭터가 한 명인 Roleplay 채팅에서는 SillyTavern에서처럼 `{{original}}`이 들어 있는 카드의 **System prompt**(시스템 프롬프트)가 프리셋의 **Main Prompt**를 대체합니다. `{{original}}`이 Main Prompt의 텍스트로 바뀌어 한 번만 전송되며, 카드는 자체 System Prompt를 제외합니다. SillyTavern에서 **Forbid Overrides**가 켜져 있던 Main Prompt는 유지되며, 그룹 채팅에서도 프리셋의 Main Prompt가 유지됩니다. `{{original}}`이 없는 카드 System Prompt는 이전처럼 카드 안에서 전송됩니다.
- 채팅은 SillyTavern에서 사용한 페르소나에 연결됩니다. 고정한 페르소나가 있으면 그것을, 없으면 채팅 사용자와 이름이 같은 페르소나를 사용합니다. 페르소나를 같은 작업에서 함께 가져오거나, 먼저 그 이름의 페르소나를 만드세요. 일치하는 페르소나가 없으면 채팅에 페르소나가 지정되지 않으며, 가져오기 결과에 찾지 못한 페르소나의 이름이 표시됩니다.
- 프리셋은 SillyTavern의 World Info 위치 두 곳을 유지합니다. **World Info (before)** 와 **World Info (after)** 가 각각 별도의 섹션이 되므로, 캐릭터 뒤로 설정한 항목은 그대로 뒤에 옵니다. 프리셋에서 둘 중 하나를 끄면 SillyTavern에서처럼 해당 항목이 제외됩니다. World Info 위치가 하나뿐인 프리셋에는 두 위치의 항목을 모두 보내는 **World Info** 섹션 하나가 생깁니다. 이전 버전에서 가져온 프리셋에는 **World Info** 섹션이 하나만 있을 수 있습니다. 나누려면 다시 가져오거나, **Prompt order**(프롬프트 순서)에서 원하는 위치에 **Lorebook marker (before)** 와 **Lorebook marker (after)** 를 추가하고 기존 **World Info** 섹션을 제거하세요.
- SillyTavern의 작가 노트 앞뒤에 배치된 World Info 항목은 작가 노트가 있는 깊이 4에 시스템 역할로 들어갑니다(노트 뒤의 항목은 노트 앞의 항목 바로 뒤에 옵니다. 순서 값이 1 증가하며, 가져오기 결과에 이 사실을 알립니다). 예시 메시지 앞뒤에 배치된 항목은 캐릭터 정의 뒤로 이동합니다. 가져오기 결과에 이동한 개수가 표시됩니다.
- 프리셋은 온도, Top P, Top K, Min P, 빈도 및 존재 페널티, 추론 강도, 어시스턴트 프리필, **Squash system messages**(시스템 메시지 합치기)의 샘플러 설정을 가져옵니다. 이 값은 해당 프리셋을 쓰는 채팅의 시작값이며, 연결이나 채팅의 자체 값이 여전히 우선합니다. 최대 답변 길이와 컨텍스트 크기는 연결 설정을 유지하며, 연결에서 설정할 수 있도록 가져오기 결과에 파일의 수치를 알려 줍니다. 반복 페널티는 프리셋에 유지되지 않습니다. 가져오기 결과에 값이 표시되므로 연결이나 채팅의 **Advanced parameters**(고급 매개변수) 아래 **Samplers for your own server**에서 설정할 수 있습니다. Top A는 여기에서 설정할 수 없어 제외됩니다.
- SillyTavern은 마커 프롬프트(Chat History, Char Description, World Info 등)를 자체적으로 채우므로, 일부 파일에는 프롬프트 순서에 이름만 기록되어 있습니다. 이런 경우에도 섹션을 만들며, 가져오기 결과에 나열합니다. 프롬프트 순서 항목 중 파일에 해당 프롬프트가 없는 것은 제외된 항목으로 이름이 표시됩니다. **Chat history** 섹션이 없는 프리셋은 채팅 메시지를 하나도 보내지 않습니다. 가져오기 결과에서 이를 경고하며, 채팅이 그 프리셋을 사용하는 동안 **Chat settings > Prompt preset**에서도 경고합니다.
- 로어북은 SillyTavern에서 연결된 대로 연결됩니다. 카드의 World Info 책은 캐릭터에 연결되며, `settings.json`에서 캐릭터에 지정한 추가 책도 연결됩니다. 페르소나의 로어북은 페르소나에 연결됩니다. SillyTavern에서 모든 채팅에 켜 둔 책은 전역으로 설정됩니다. 이름은 지정되어 있지만 폴더에도 없고 여기에도 없는 책은 목록에 표시되므로, 가져온 뒤 로어북 설정에서 연결할 수 있습니다. 카드 자체의 로어북 이름이 World Info 책과 같으면 카드의 사본만 연결됩니다.
- 폴더의 로어북은 `settings.json`에 있는 SillyTavern의 World Info 설정을 사용합니다. 스캔 깊이, 재귀 스캔, 재귀 단계 제한(무제한은 여기서 가능한 최대값인 10으로 바뀜), 토큰 예산 상한입니다. SillyTavern의 기본 예산은 컨텍스트의 일정 비율이며 여기에는 대응하는 설정이 없으므로, 상한을 설정하지 않았다면 책은 2048토큰을 유지합니다.
- 채팅의 변수(`{{setvar}}`와 `{{getvar}}`)는 채팅 변수가 되고, 각 답변의 추론은 생각이 됩니다.
- 체크포인트와 원래 채팅을 같은 작업에서 함께 가져오면, 체크포인트는 두 채팅이 공유하는 마지막 메시지 뒤에서 갈라진 원래 채팅의 분기가 됩니다.
- 카드의 Character's Note는 **Depth prompt**(Advanced 탭)가 되며, 같은 깊이와 역할로 전송됩니다.
- **Import selected** 위의 **Tag imported**나 **Tag source** 체크를 해제하지 않으면 캐릭터, 페르소나, 로어북, 프리셋, 채팅에 **Imported**와 **ST** 태그가 붙습니다. 이름과 설명은 원래대로 유지됩니다.

## 옮겨지지 않는 것

마법사는 첫 표에 있는 분류만 읽습니다. 전역 앱 설정과 연결 프로필 같은 다른 SillyTavern 데이터는 가져오지 않습니다. 폴더 가져오기 결과의 **Not brought over** 목록에는 여기에서 지원하지 않는 기능으로 발견된 Quick Reply 세트, 지시 템플릿, 컨텍스트 템플릿, 시스템 프롬프트의 개수가 표시됩니다.

다음 항목도 가져오지 않습니다.

- 슬래시 명령, World Info, 추론에만 실행되는 정규식 스크립트는 여기의 정규식 스크립트가 지원하지 않습니다. 가져오기 결과에 그 개수가 표시됩니다.
- 작가 노트의 위치입니다. 노트는 항상 채팅의 해당 깊이에 들어갑니다.
- STscript, 로짓 편향, CFG는 여기에 대응하는 기능이 없습니다. [SillyTavern에서 넘어오기](coming-from-sillytavern.md#not-available-or-different)를 참고하세요.

메시지 날짜를 읽도록 바뀌기 전에 가져온 채팅은 메시지 날짜가 가져온 시각으로 지정되었습니다. 고치려면 해당 채팅을 삭제하고 파일을 다시 가져오세요(폴더 가져오기에서는 **Skip what's already here**의 체크를 해제하세요).

## 관련 가이드

- [캐릭터 카드 가져오기와 내보내기](../characters/import-export.md)
- [로어북 가져오기와 내보내기](../lorebooks/import-export.md)
- [채팅 내보내기와 가져오기](../chats/export-import.md)
- [정규식 스크립트](../extending/regex-scripts.md)
