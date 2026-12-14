# SillyTavern에서 넘어오기

SillyTavern에서 쓰던 기능은 대부분 Marinara Engine(이하 Marinara)에도 있으며, 이름이 다른 경우도 있습니다. 표에서 익숙한 용어를 찾은 뒤 **Show me**(위치 보기)를 누르면 앱의 해당 위치가 열리고, 이름을 누르면 가이드를 읽을 수 있습니다.

검색(**Ctrl+K**, 휴대폰에서는 제목 탭)에 SillyTavern 용어를 입력해도 됩니다. "chat completion preset", "world info", "regex", "author's note" 모두 Marinara의 해당 기능으로 연결됩니다.

캐릭터, 채팅, 프리셋과 World Info를 옮기려면 [SillyTavern에서 가져오기](importing-from-sillytavern.md)를 참고하세요. 채팅은 메시지 날짜, 작가 노트, 페르소나, 채팅 변수와 추론을 유지하고, 프리셋은 샘플러 설정을 유지합니다. 로어북은 원래 속했던 캐릭터와 페르소나에 계속 연결되어 있습니다.

## 같은 기능의 Marinara 이름

| SillyTavern의 이름 | Marinara의 이름 | 위치 | |
| ------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------- |
| Chat Completion 프리셋, AI Response Configuration(샘플러) | [프리셋](../prompts/presets.md) | Library(라이브러리) → **Presets**(프리셋). 온도, Top P/K, Min P와 페널티는 프리셋의 **Parameters**(매개변수)에 있습니다. | [위치 보기](#show-presets) |
| Prompt Manager | [프리셋 섹션](../prompts/presets.md) | Library → **Presets**, 프리셋 열기 → **Prompt order**(프롬프트 순서) | [위치 보기](#show-presets) |
| 저장된 채팅 구성, 채팅 기본값 | [채팅 구성](../chats/settings-profiles.md) | Library → **Chat setups**(채팅 구성), 또는 New Roleplay(새 롤플레이) → **Use a chat setup**(채팅 구성 사용) | [위치 보기](#show-settingsProfiles) |
| World Info, World Book | [로어북](../lorebooks/overview.md) | Library(라이브러리) → **Lorebooks**(로어북) | [위치 보기](#show-lorebooks) |
| Author's Note | [작가 노트](../roleplay/getting-started.md#authors-notes) | Chat settings → **Author's Notes**(작가 노트) | [위치 보기](#show-authorsNotes) |
| Regex | [정규식 스크립트](../extending/regex-scripts.md) | Library → **Regex scripts**(정규식 스크립트) | [위치 보기](#show-regexScripts) |
| 그룹 채팅 | [그룹 채팅](../chats/group-chats.md) | 채팅에 캐릭터를 두 명 이상 추가 | [위치 보기](#show-groupChats) |
| 캐릭터 카드, 대체 인사말 | [캐릭터 카드](../characters/import-export.md) | Library → **Characters**(캐릭터) → **Import**(가져오기). 대체 인사말은 첫 메시지의 스와이프가 됩니다. | |
| Quick Replies | [빠른 답장과 슬래시 명령](../chats/guided-and-impersonate.md) | Settings → **Chatting**(채팅 중) → **Message box**(메시지 입력창) → **Quick replies**(퀵 리플라이)(처음에는 켜짐), 또는 `/` 입력 | [위치 보기](#show-quickReplies) |
| 확장(Summarize, Image Generation 등) | [에이전트](../agents/agents-overview.md) | Library → **Agents**(에이전트), 그다음 채팅별로 켜기 | [위치 보기](#show-agents) |
| Summarize, Vector Storage | [기억 회상과 요약](../agents/memory.md) | Chat settings → **Memory Recall**(기억 회상) | [위치 보기](#show-memory) |
| Data Bank | [지식 소스](../agents/knowledge-sources.md) | Library → **Agents** → **Knowledge Retrieval**(지식 검색) 또는 **Knowledge Router**(지식 라우터), 그다음 채팅별로 켜기(Roleplay) | [위치 보기](#show-knowledgeSources) |
| API Connections, Connection Profiles | [연결](../connections/connecting-to-a-provider.md) | Library → **Connections**(연결) | [위치 보기](#show-connections) |
| Prompt Itemization | [Peek Prompt](../chats/peek-prompt.md) | 가장 최근 AI 답변 → **⋯** → **Peek prompt**(프롬프트 미리보기) | [위치 보기](#show-peekPrompt) |
| AIO Prompt Viewer 확장 | [AIO](../prompts/prompt-viewer.md) | 상단 표시줄의 **AIO** 버튼(🥞), 또는 `aio` 검색 | |
| 체크포인트, 분기 | [분기](../chats/branches.md) | 메시지 → **Branch from here**(여기서 분기) | [위치 보기](#show-branches) |
| 스와이프, 다시 굴리기 | [스와이프](../chats/messages.md) | 답변 아래 화살표, 또는 터치스크린에서 스와이프 | [위치 보기](#show-swipes) |
| Persona Management | [페르소나](../characters/personas.md) | Library → **Personas**(페르소나) | [위치 보기](#show-personas) |
| UI 테마, 사용자 지정 CSS | [테마와 CSS 테마](../appearance/custom-css-themes.md) | Settings(설정) → **Appearance**(모양) | [위치 보기](#show-themes) |

**Show me**는 가능하면 페이지를 열거나 해당 단계를 시작합니다. Peek Prompt나 기억처럼 채팅 안에 있는 기능은 먼저 채팅을 여세요. 그렇지 않으면 가이드가 열립니다. Author's Note는 Chat settings에서 찾을 수 있는 위치를 설명하는 가이드를 엽니다.

아무것도 보내기 전에 전체 프롬프트를 보고 원하는 부분을 그 자리에서 편집하려면 **AIO**(상단 표시줄의 🥞 버튼)를 여세요. [AIO: 올인원 프롬프트 뷰어](../prompts/prompt-viewer.md)를 참고하세요.

## 다르게 작동하는 기능

- **프리셋.** 프리셋은 페이지로 열립니다. 왼쪽의 **Overview**(개요), **Mode prompts**(모드 프롬프트), **Variables**(변수), **Parameters**, **Regex**(정규식)에 설정이 있으며, 그 아래 **Prompt order**에 SillyTavern의 Prompt Manager처럼 섹션 목록이 표시됩니다.
- **지시 및 컨텍스트 템플릿 없음.** Marinara는 채팅 메시지를 보내고 모델 서버가 모델 자체 템플릿을 적용하므로 SillyTavern의 **Advanced Formatting**에서 고를 항목이 없습니다. 프리셋의 섹션이 스토리 문자열을 대신합니다.
- **샘플러.** 프리셋의 설정은 해당 프리셋을 쓰는 채팅의 시작값입니다. 연결이나 채팅에 설정한 값이 우선합니다. 최대 답변 길이와 컨텍스트 크기는 연결에서 정합니다. Top A와 반복 페널티는 여기에서 설정할 수 없습니다.
- **작가 노트.** SillyTavern의 메시지 계산 방식에 따라 N개 메시지마다 채팅의 지정한 깊이에 들어갑니다. 역할이 **System**(시스템)이고 **Post-processing messages**(메시지 후처리)가 기본값인 **Merge same-role messages**(적용)이면, 그 깊이에 있는 내 메시지나 AI 메시지 안에 들어갑니다. 역할이 **User**(유저)나 **Assistant**(어시스턴트)이면 별도 메시지 대신 해당 깊이의 내 메시지나 캐릭터 메시지에 추가됩니다. **Peek prompt**에 들어간 위치가 표시됩니다.
- **그룹 채팅.** Roleplay에서는 기본적으로 내레이터 한 명이 모든 캐릭터를 연기하여 토큰을 덜 사용합니다. SillyTavern처럼 캐릭터마다 차례로 답하게 하려면 Chat settings → **Group chat**(그룹 채팅)을 열고 모드를 바꾸세요. SillyTavern에서 가져온 그룹은 이미 **Individual**(개별) 모드를 사용합니다.
- **키.** Roleplay에서 Enter는 새 줄을 추가하고 **Ctrl+Enter**는 전송합니다. Conversation과 Game에서는 Enter로 전송합니다. 모드마다 바꾸려면 Settings → **Chatting** → **Message box**의 **Send on Enter**(엔터 키로 전송)를 사용하세요. 화살표 키로 스와이프 사이를 이동하려면 같은 탭의 **Editing & swipes**(편집 및 스와이프) 아래에서 **Left/Right Arrow move between swipes**(왼쪽/오른쪽 화살표로 스와이프 전환)를 켜야 합니다. 한 번의 클릭으로 SillyTavern의 키 설정을 쓰려면 Settings → **Chatting** → **Message box**의 **Use SillyTavern keys**(SillyTavern 키 사용)를 켜세요(설정이나 **Ctrl+K**에서 "SillyTavern keys"를 검색해도 됩니다). 두 설정이 모두 켜지며, 끄면 둘 다 기본값으로 돌아갑니다. 폴더 가져오기에서도 같은 옵션을 제공합니다([SillyTavern 폴더 가져오기](importing-from-sillytavern.md#import-a-sillytavern-folder) 참고).
- **Quick Replies.** 여기서는 **Send**(전송) 옆에서 한 번 클릭하는 동작인 **Post only**(단순 작성), **Guide reply**(지시 작성), **Impersonate**(유저 사칭)를 뜻합니다. Roleplay에는 네 번째로 **Impersonate as draft**(Impersonate 초안 작성)도 있습니다(또는 **Impersonate and post**(Impersonate 후 게시), **Impersonate**가 하지 않는 쪽). 처음부터 켜져 있으며 **Send** 옆의 점 세 개 버튼 안에 있습니다. 숨기거나 표시할 항목을 고르려면 Settings → **Chatting** → **Message box**의 **Quick replies**를 사용하세요. **Custom quick replies**(사용자 지정 퀵 리플라이) 아래의 **Add**(추가)로 고정 메시지, 매크로 또는 슬래시 명령을 보내는 버튼을 직접 만들 수 있습니다. SillyTavern의 Quick Reply 세트는 가져오지 않습니다.
- **World Info 설정.** SillyTavern은 스캔 깊이, 재귀 스캔과 예산을 전역 World Info 설정에 저장합니다. 여기서는 로어북마다 자체 설정이 있습니다. 폴더를 가져오면 SillyTavern의 설정이 가져온 로어북에 복사됩니다. World Info 파일 하나를 가져오면 스캔 깊이는 2, 재귀 스캔은 꺼짐으로 설정됩니다. 단, 항목에서 재귀 스캔 스위치를 쓰는 경우는 예외이며, 가져오기 결과에 어떤 설정이 적용되었는지 표시됩니다.
- **캐릭터 정규식.** 카드의 정규식 스크립트는 해당 캐릭터에만 적용됩니다. 그 캐릭터가 있는 채팅은 프리셋이나 저장된 채팅 레이아웃에서 다른 모드를 지정하지 않았다면 **Scoped regex scripts**(범위 지정 정규식 스크립트)가 **Exclusive**(단독)로 설정되어 시작합니다. 따라서 SillyTavern처럼 스크립트가 그 캐릭터의 메시지를 바꿉니다. [정규식 스크립트](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting)를 참고하세요.
- **기본 정규식.** 모든 설치본에는 AI로 보내는 내용에서 HTML을 제거하는 전역 스크립트 **Clean HTML (Outgoing Prompt)**가 있습니다. 메시지에는 HTML이 계속 표시됩니다. Chub에서 흔히 볼 수 있는 HTML로 서식을 지정한 카드는 그 서식 없이 텍스트를 보냅니다. AI가 HTML을 봐야 하는 카드라면 Library → **Regex scripts**에서 이 스크립트를 끄세요.
- **세 가지 채팅 모드.** Marinara는 채팅을 **Conversation**(대화)(DM 같은 메시지 대화), **Roleplay**(롤플레이)(내레이션이 있는 긴 장면), **Game**(게임)(게임 마스터가 규칙에 따라 세계를 진행)으로 나눕니다. 새 채팅을 만들 때마다 원하는 모드를 물으며, 설정에는 해당 모드에서 쓰는 항목만 표시됩니다.
- **채팅 시작하기.** 새 채팅을 만들면 짧은 설정 과정이 열립니다. 자주 쓰는 구성을 채팅 구성으로 저장하면 다음에는 **Use a chat setup**을 누른 뒤 **Apply & Start**(적용 및 시작)를 누르는 한 단계로 시작할 수 있습니다. 채팅 구성에 별표를 달면 해당 모드의 새 채팅에 기본값으로 쓰입니다.
- **모든 것을 찾는 검색.** **Ctrl+K**로 채팅, 캐릭터, 설정과 가이드를 찾고, 명령을 실행하고, Professor Mari의 도움으로 질문에 답할 수 있습니다.
- **Professor Mari.** Marinara의 내장 어시스턴트는 앱에 관한 질문에 답하고 캐릭터, 로어북과 에이전트를 만들어 줄 수 있습니다. 홈에서 여세요.

## 지원하지 않거나 다른 기능

| SillyTavern의 기능 | Marinara의 기능 |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| STscript(파이프, 변수, 클로저, `/run`) | 정해진 [슬래시 명령](../chats/slash-commands.md)을 제공합니다. 명령을 연결하거나 스크립트를 실행하지는 않습니다. 반복해서 쓰는 텍스트에는 사용자 지정 퀵 리플라이나 매크로를 쓰세요. |
| 로짓 바이어스 | 지원하지 않습니다. |
| CFG(분류기 없는 가이던스) | 지원하지 않습니다. |
| 텍스트 완성 API, 지시 및 컨텍스트 템플릿 | 채팅 완성만 지원합니다. 로컬 서버는 채팅 엔드포인트를 통해 작동하며, 이 엔드포인트가 모델 자체 템플릿을 적용합니다. |
| 작가 노트의 위치 | 노트는 항상 채팅의 지정한 깊이에 들어갑니다. 가져온 노트는 깊이, 빈도, 역할을 유지하며, 가져오기 결과에는 SillyTavern에서 노트를 스토리 문자열 앞이나 뒤에 배치했던 채팅이 표시됩니다. |
| 매크로 | `{{char}}`, `{{user}}`, `{{random:a,b,c}}`, `{{random::a::b}}`, `{{pick}}`, `{{roll}}`, `{{setvar}}`, `{{getvar}}` 같은 일반적인 매크로는 동일하게 작동하며, 채팅을 가져올 때 채팅 변수도 함께 옮겨집니다. STscript처럼 Marinara에 없는 기능의 매크로는 지원하지 않습니다. 전체 목록은 [프롬프트 매크로](../prompts/macros.md)를 참고하세요. |

## 관련 가이드

- [SillyTavern에서 가져오기](importing-from-sillytavern.md)
- [채팅 구성](../chats/settings-profiles.md)
- [채팅 설정](../chats/chat-settings.md)
