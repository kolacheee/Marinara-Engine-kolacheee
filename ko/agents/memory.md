# Memory Recall과 채팅 요약

모든 AI 모델은 한 번에 정해진 분량의 글만 읽을 수 있습니다. 이 분량을 컨텍스트 창이라고 부릅니다. 채팅이 길어지면 가장 오래된 메시지부터 컨텍스트 창 밖으로 밀려나고, AI는 그 내용을 잊어버립니다. Marinara Engine(이하 Marinara)에는 그 기록을 되살리는 방법이 여러 가지 있습니다. 이 가이드에서는 각 기능을 켜는 방법과 제대로 작동하지 않을 때 고치는 방법을 설명합니다.

## 어떤 기억 기능을 써야 하나요?

**Memory Recall**(기억 회상)부터 시작하세요. **Marinara's own search**(Marinara 자체 검색)가 컴퓨터에서 실행되므로(Lite 빌드와 Android 제외), 따로 설정하지 않아도 작동합니다. 채팅이 아주 길어지면 요약을 추가하세요.

| 기능 | 하는 일 | 작동하는 모드 |
| --- | --- | --- |
| **Memory Recall** | 프롬프트에 더 이상 들어가지 않는 이전 메시지에서 방금 한 말과 관련된 부분을 찾아 추가합니다. | 모든 모드 |
| **Summaries**(요약)(Roleplay) | 오래된 메시지를 짧은 줄거리로 바꿔 넣습니다. | Roleplay |
| **Summaries**(Conversation) | 하루 단위로 요약한 다음, 한 주 단위로 요약합니다. 항상 켜져 있습니다. | Conversation |
| [**Advanced Memory Recall**(고급 기억 회상)](advanced-memory.md) | 현재 기록, 장면 요약, 회상된 발췌를 함께 관리합니다. 선택 기능이며 Memory Recall 대신 사용합니다. | Roleplay와 Game Mode |

Memory Recall과 요약은 하는 일이 서로 달라서 함께 켜 둘 수 있습니다. Memory Recall과 Advanced Memory Recall은 함께 쓸 수 없으므로 **Chat settings → Memory Recall**(채팅 설정 → 기억 회상)의 **Memory**(기억)에서 **Off**(꺼짐), **Simple**(단순), **Advanced**(고급) 중 하나를 고릅니다.

- **Simple**은 Memory Recall입니다. 관련된 이전 메시지를 회상해 프롬프트에 추가합니다.
- **Advanced**는 Advanced Memory Recall입니다. 긴 롤플레이를 위해 기억을 만들고 갱신합니다. Roleplay와 Game Mode에서만 표시됩니다. Conversation 채팅에는 **Off**와 **Simple**이 있습니다.
- **Off**는 아무것도 회상하지 않습니다.

전환해도 각 모드가 준비한 기억은 유지됩니다. Game Mode에서는 Memory Recall과, 선택 사항으로 Advanced Memory Recall을 쓸 수 있습니다([Game Mode에서 사용하기](advanced-memory.md#in-game-mode) 참고). Game Mode에는 자체 요약 기능이 없습니다.

다운로드할 수 있는 [Long-Term Memory](built-in-agents.md#long-term-memory)와 [Memory Nag](built-in-agents.md#memory-nag) 에이전트는 각자 기억 보관함을 가진 별도 패키지입니다.

## Memory Recall

Memory Recall은 임베딩을 사용합니다. 임베딩은 메시지의 의미를 숫자로 나타낸 지문 같은 것입니다. Marinara는 지난 메시지를 조각이라고 부르는 작은 묶음으로 저장합니다. 그리고 새 메시지의 지문을 저장해 둔 지문과 비교해 가장 가까운 조각을 프롬프트에 추가합니다.

### Memory Recall 켜기

1. 채팅을 열고 **Chat settings**(채팅 설정)를 클릭하세요.
2. **Memory Recall** 섹션을 찾으세요.
3. **Memory**를 **Simple**로 설정하세요.

이 설정은 채팅마다 따로 저장됩니다. Conversation 채팅과, 장면이 활성화되어 있는 Roleplay 또는 Game 채팅에서는 처음에 **Simple**로 설정됩니다. 그 밖의 채팅에서는 처음에 **Off**로 설정됩니다.

**Memory**(기억)이 **Simple**(단순)이 아닌 동안에는 채팅의 사용자 지정 에이전트가 청크를 읽지 않는 한 새 청크를 만들지 않습니다. 이미 있는 청크는 유지됩니다. **Simple**(단순)을 고르면 Marinara가 백그라운드에서 밀린 작업을 따라잡으며, 그동안 작성된 메시지로 청크를 만듭니다. 그동안 채팅을 계속할 수 있습니다. 긴 채팅에서는 시간이 조금 걸립니다. 임베딩에 연결을 사용하면 따라잡는 동안 이 지난 메시지가 해당 서비스로 전송됩니다.

작동하지 않는 경우: Memory Recall에는 임베딩 소스가 필요합니다(다음 섹션). 아무것도 설정하지 않으면 Marinara가 **Marinara's own search**를 사용하므로, 대부분은 그 섹션을 건너뛰어도 됩니다. **Memory Recall**이 보이기는 하는지 확인하세요. Marinara Lite라고 부르는 일부 컨테이너 빌드에서는 이 기능이 완전히 꺼져 있습니다.

<a id="set-the-embedding-source-optional"></a>

### 임베딩 소스 설정하기(선택 사항)

Memory Recall에는 지문을 만드는 모델이 필요합니다. 아무것도 설정하지 않으면 Marinara는 **Marinara's own search**(아래 참고)를 사용하며, 대부분은 이것으로 충분합니다. 대신 서비스를 사용하려면 채팅 설정이 아니라 계정에서 설정하세요.

시작하기 전에: 임베딩을 제공하는 연결이 필요합니다. [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)를 참고하세요.

1. **Connections**(연결)를 열고 모델을 클릭해 **Edit model**(모델 편집)을 여세요.
2. **More**(더보기)를 클릭하고 **Semantic search (embeddings)**(시맨틱 검색)를 찾으세요.
3. 임베딩 모델 이름을 입력하세요. 예를 들면 `text-embedding-3-small`입니다.
4. 선택 사항: 주소를 바꾸려면 **Embedding endpoint URL**(임베딩 엔드포인트 URL)을 설정하세요.
5. 선택 사항: 다른 연결의 키와 주소를 빌려 쓰려면 **Embedding provider**(임베딩 연결)를 사용하세요. **Same as this provider**(이 연결과 동일)는 이 연결 자체의 키와 주소를 그대로 씁니다.

임베딩을 제공하지 않는 서비스도 있습니다. 그럴 때 Marinara는 OpenAI 호환 연결, Google, 내장 모델 같은 임베딩 전용 연결을 고르라고 안내합니다.

어디서나 한 가지 소스를 쓰려면 **Connections**(연결)의 **Jobs**(작업) 탭에서 **Embeddings**(임베딩) 작업에 지정하세요(**Main model**(메인 모델) 아래의 **Jobs ›**(작업 ›)). 자체 임베딩 모델이 없는 연결은 그 소스를 사용합니다. 연결에 직접 설정한 값이 계속 우선합니다.

임베딩 연결도 **Embeddings** 기본값도 없으면 Marinara는 **Marinara's own search**로 대체합니다. 처음 필요할 때 한 번 다운로드하는 작은 모델이며, API 키 없이 컴퓨터에서 실행됩니다. Lite 빌드나 Android에서는 실행되지 않습니다. 특히 영어 이외의 언어에서 더 나은 결과를 얻으려면 **Library → Connections → On this device → Embeddings**(라이브러리 → 연결 → 이 기기 → 임베딩)에서 내장 임베딩 모델을 다운로드하세요. 이 모델은 [Sidecar](../connections/local-model.md)를 다운로드할 때 설치되는 프로그램에서 실행됩니다.

같은 설정이 로어북 시맨틱 검색에도 쓰이므로, 한 번만 설정하면 두 기능에 모두 적용됩니다.

### 저장된 기억 보기와 관리하기

1. **Chat settings → Memory Recall**을 여세요.
2. **Access memories for this chat**(이 채팅의 기억에 접근)을 클릭하세요. **Memories for This Chat**(이 채팅의 기억) 창이 열립니다. Advanced Memory가 켜져 있으면 뷰어가 Roleplay 서랍 안에 표시됩니다.

이 창에는 저장된 조각의 개수와 대략적인 토큰 수가 표시됩니다. 각 조각 카드에는 날짜 범위, 메시지 개수, 만들어진 시각, 상태가 나옵니다.

| 상태 | 의미 |
| --- | --- |
| **Vectorized** | 지문이 만들어져 검색할 준비가 끝났습니다. |
| **Waiting for vector** | 지문을 아직 만드는 중입니다. |
| **Embedding unavailable** | 지문을 만들 수 있는 임베딩 소스가 없습니다. |

도구 모음에는 기억을 내보내고, 가져오고, 다시 만들고, 지우는 아이콘이 있습니다.

- 조각의 휴지통 아이콘을 누르면 **Forget Memory**(기억 잊기)가 열립니다. **Forget**(잊기)으로 확인하세요.
- 전체 삭제 아이콘을 누르면 **Clear Memories**(기억 지우기)가 열립니다. **Clear**(지우기)로 확인하세요. 회상용 기억만 지워지고 채팅 메시지는 지워지지 않습니다.
- 새로고침 아이콘은 현재 메시지로 모든 조각을 다시 만듭니다. 임베딩 모델을 바꾼 뒤에 사용하세요.
- 내보내기는 `.marinara.json` 파일로 저장합니다. 가져오기는 `.json` 또는 `.marinara` 파일을 받아 기존 기억에 합칩니다.

<a id="what-memory-recall-adds"></a>

### Memory Recall이 추가하는 내용

Memory Recall은 프롬프트에 더 이상 없는 메시지만 다시 가져옵니다. 전체 채팅이 컨텍스트 창에 들어가는 동안에는 AI가 이미 모든 메시지를 읽으므로 아무것도 추가하지 않습니다. 프롬프트 크기를 맞추려고 이전 메시지를 제외하기 시작하면 그 메시지를 검색합니다.

- 조각 안의 메시지가 모두 프롬프트에 없을 때만 해당 조각을 회상합니다.
- 회상한 기억도 공간을 차지합니다. 기억을 추가할 때는 그 공간을 마련하려고 원래 들어갈 수 있었던 메시지 중 가장 오래된 것을 제외할 수 있습니다. 회상은 이 메시지도 다시 가져올 수 있습니다.
- **Context message limit**(컨텍스트 메시지 제한)으로 제외된 메시지도 프롬프트 밖에 있는 것으로 봅니다.
- 다른 채팅에서 가져온 기억은 언제든 회상할 수 있습니다.

이전 메시지 전체에서 회상하게 하려면 **Memory**가 **Simple**로 설정되어 있을 때 그 아래에 표시되는 **Recall from the whole chat**(전체 채팅에서 회상)을 켜세요. 그러면 프롬프트에 이미 있는 메시지가 기억에 자주 반복됩니다. 반복된 내용도 토큰을 쓰며, 기억은 채팅 기록 앞에 놓이고 매 턴 바뀌므로 서비스의 프롬프트 캐시가 기록을 재사용할 수 없습니다.

회상된 기억은 채팅 기록 바로 앞에 들어갑니다. 위치를 직접 정하려면 채팅의 프리셋에 **Memory Recall** 마커를 추가하세요. [프롬프트 캐시를 위한 섹션 순서 정하기](../prompts/presets.md#order-sections-for-prompt-caching)를 참고하세요. Conversation 프롬프트에서는 `{{memories}}` 매크로로 배치합니다.

[Peek Prompt](../chats/peek-prompt.md)의 실시간 미리보기는 Memory Recall을 실행하지 않습니다. 회상이 켜져 있으면 실제 답변에 들어가는 것보다 많은 기록이 표시될 수 있습니다.

### Memory Recall의 동작 방식

- **Memory**(기억)이 **Simple**(단순)인 동안 Marinara는 답변이 끝날 때마다 백그라운드에서 청크를 만듭니다. 그 외에는 **Vectors/embeddings**와 **Recalled memories**(회상된 기억) 소스를 모두 가진 [사용자 지정 에이전트](custom-agents.md)를 채팅에서 사용할 때만 만듭니다.
- 조각 하나가 만들어지려면 새 메시지가 5개 이상 있어야 합니다.
- 약하게 일치하는 조각은 건너뛰므로, 기억이 있어도 아무것도 불러오지 않을 수 있습니다. 회상된 기억에는 프롬프트의 작은 부분만 쓰입니다.
- 임베딩 모델을 바꾸면 예전 조각은 더 이상 맞지 않습니다. 조각을 다시 만드세요.
- 채팅의 메시지를 삭제하면 해당 조각도 함께 삭제됩니다.

<a id="summaries-in-roleplay"></a>

## Roleplay의 요약

Roleplay의 **Summaries** 섹션은 오래된 메시지를 요약 항목이라고 부르는 짧은 줄거리로 압축합니다. 각 항목은 AI가 쓸 수도 있고 직접 쓸 수도 있으며, 항목마다 켜고 끌 수 있습니다.

**Chat settings**를 열고 **Lorebooks**(로어북) 아래의 **Summaries**를 펼치세요. 컴퓨터에서는 별도 창으로 꺼낼 수 있습니다. [섹션을 별도 창으로 꺼내기](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window)를 참고하세요.

### 요약 항목 만들기

1. **Summary scope**(요약 범위)에서 최근 메시지는 **Last**(마지막)를, 메시지 구간은 **Range**(범위)를 고르세요.
2. AI에게 항목을 쓰게 하려면 **Generate**(생성)를 클릭하고, 직접 입력하려면 **Write**(작성)를 클릭하세요.

각 항목에는 제목, 출처 범위 또는 메시지 개수, 시간대가 있으면 그 시간대, 예상 토큰 수가 표시됩니다. 시간대는 "3일째 저녁"처럼 이야기에서 항목이 일어나는 때입니다. 요약 프롬프트가 요청하면 AI가 채우며, 내장 프롬프트는 이를 요청합니다. **Edit**에서 직접 설정할 수도 있습니다. 항목을 켜거나 끄고, 펼치고, **Edit**(편집)로 고치거나 **Delete**(삭제)로 지울 수 있습니다. **Show Inactive**(비활성 표시)와 **Hide Inactive**(비활성 숨기기)는 목록에 표시할 항목을 바꿉니다. **Activate All**(전체 활성화)과 **Deactivate All**(전체 비활성화)은 모든 항목을 한 번에 전환합니다.

여러 항목을 바꾸려면 항목에 체크한 다음(컴퓨터에서는 Shift를 누른 채 클릭하면 범위를 선택할 수 있습니다) **Enable selected**(선택 항목 활성화)나 **Disable selected**(선택 항목 비활성화)를 사용하세요.

**Review agent outputs**(에이전트 출력 검토)가 켜져 있으면 AI 요약은 승인을 기다립니다. [에이전트 승인과 Agent Suite](approvals-and-agent-suite.md)를 참고하세요.

### Automatic Summaries

**Automatic Summaries**(자동 요약) 패널은 채팅하는 동안 요약을 최신 상태로 유지합니다.

1. **Enabled**(활성화)를 켜세요.
2. **Every**에 요약과 요약 사이에 지나갈 사용자와 AI의 메시지 수를 설정하세요. 기본값은 5이고, 1에서 200까지 지정할 수 있습니다.
3. **Read behind**(이전 내용 읽기)에 요약이 기다릴 최신 AI 답변 수를 설정하세요. 기본값은 1입니다. 다음 답변이 도착한 뒤 최신 답변을 요약하므로 스와이프해도 이미 요약된 답변이 바뀌지 않습니다. 0은 최신 답변을 포함합니다. 범위는 0에서 20까지입니다.
4. 선택 사항: 요약이 한 번도 없던 예전 채팅을 요약하려면 **Summarize older messages**(이전 메시지 요약)를 클릭하세요. 진행 막대가 표시됩니다. 일찍 끝내려면 **Stop**(중지)을 클릭하세요.

자동 요약은 아직 요약되지 않은 메시지만 다룹니다. 어떤 요약이든 포함한 가장 최신 메시지 다음부터 개수를 세므로, **Summarize older messages**나 직접 만든 요약 뒤에는 **Every**만큼 새 메시지가 쌓여야 다음 자동 요약이 만들어집니다. 요약이 없는 채팅의 첫 자동 요약은 최신 메시지만 다룹니다. 나머지는 **Summarize older messages**로 요약하세요.

**이전 요약 자동 결합**는 기본으로 꺼져 있습니다. 켠 뒤 **다음 수를 초과하면**을 설정하세요(초기 10, 범위 2~100). 새 자동 요약으로 장 밖의 활성 요약 수가 이 값을 넘으면 최신 것을 제외한 모두를 **결합 프롬프트**로 하나의 **장**로 합칩니다. 장은 이전 항목이 다루던 메시지를 순서대로 유지하며, 목록에 **Chapter**(장) 태그가 표시됩니다. 장은 작성된 그대로 보관됩니다. 이후 결합은 장을 그대로 두므로 초기 사건을 반복 요약하며 세부 내용을 잃지 않습니다. 장 자체가 같은 개수를 넘을 때만 최신 장 외의 장들을 합치므로 긴 채팅이 필요합니다. 새 요약 저장 직후 요약 블록이 어차피 바뀌는 시점에 실행해 프롬프트 캐시를 추가로 깨지 않습니다. 결합 실패 시 항목은 그대로 남습니다.

### 요약 프롬프트, 제공자, 출력 크기

- **Summary Prompt**(요약 프롬프트): AI가 사용하는 지시를 바꾸려면 **Edit**를 클릭하세요. **Templates**(템플릿)를 클릭하면 **New template**(새 템플릿), **Duplicate**(복제), **Edit**, **Delete**로 저장된 프롬프트를 관리할 수 있습니다. 템플릿은 전역 설정입니다. 한 Roleplay 채팅에서 템플릿을 고르면 모든 Roleplay 채팅의 프롬프트가 바뀝니다.
- **Summary Provider**(요약 연결): 요약을 쓰는 연결입니다. 기본 에이전트 연결을 먼저 쓰고, 그다음으로 채팅 자체의 연결을 씁니다.
- **Maximum output size**(최대 출력 크기): 요약의 최대 길이입니다. 기본값은 4096토큰이고, 1에서 32768까지 지정할 수 있습니다.

### 컨텍스트 소스

요약 모델이 프롬프트와 요약할 메시지 외에 받는 정보를 에이전트의 컨텍스트 소스처럼 고릅니다. 모든 요약 요청에는 현재 장면에 없는 캐릭터까지 채팅의 모든 캐릭터 이름도 나열하므로 요약에서 올바른 이름을 사용합니다. **Generate**, **Range**, **Backfill**, Automatic Summaries에 적용되며, **Combine**에는 이 정보가 전달되지 않습니다.

- **Characters**(캐릭터): 채팅에 있는 모든 캐릭터의 카드입니다. **Public Face**는 각 캐릭터의 이름과 Public Face만 보냅니다. 기본적으로 켜져 있으며 **Public Face**로 설정되어 있습니다.
- **Persona**(페르소나): 페르소나의 카드이며, **Public Face**나 **Full card**로 보냅니다. 기본적으로 켜져 있으며 **Public Face**로 설정되어 있습니다.
- **Tracker data**(트래커 데이터): 요약할 마지막 메시지 시점의 트래커 또는 선택한 섹션만 포함하며, 해당 메시지들에서 날짜, 시간, 위치가 바뀔 때마다 그 정보도 포함합니다. 기본값은 꺼짐입니다.
- **Lorebook entries**(로어북 항목): 항상 켜진 항목과 요약할 메시지 어디에든 키워드가 나오는 항목입니다. 로어북의 검색 깊이와 관계없습니다. 기본값은 꺼짐입니다.
- **Author notes**(작가노트): 채팅의 현재 작가 노트입니다. 기본값은 꺼짐입니다.

아래 표시 옵션처럼 한 채팅에서 바꾸기 전까지 모든 Roleplay 채팅에 적용됩니다. 바꾼 뒤 **Save as default**(기본값으로 저장)를 누르면 그 채팅의 선택이 기본값이 되고, **Reset**(초기화)은 그 기본값으로 되돌립니다.

### 표시 옵션

- **Summary headers & present range**: 답변 프롬프트에서 각 항목에 메시지, 시간대, 제목을 표시하며(예: `Messages #40–#55 · Day 3 — The harbor`), 어떤 메시지를 원문 전체로 보내는지도 표시합니다. 이 줄은 메시지마다 바뀌므로 최신 메시지 바로 앞의 `<context>` 블록에 트래커 데이터와 함께 들어갑니다. 기본값은 꺼짐입니다. 한 채팅에서 바꾸기 전까지 모든 Roleplay 채팅에 적용됩니다. 바꾼 뒤 **Save as default**를 누르면 그 채팅의 선택이 기본값이 되고, **Reset**은 그 기본값으로 되돌립니다.
- **Private notes**: 일부 캐릭터만 아는 사실을 요약에 보관할 수 있습니다. 기본값은 꺼짐이며, 위와 같이 **Save as default**와 **Reset**을 쓸 수 있습니다. [비공개 메모](#private-notes)를 참고하세요.
- **Hide summarised messages**(요약된 메시지 숨기기): 요약이 포함한 원본 메시지를 숨깁니다. 기본값은 꺼짐입니다.
- **Recent message tail**(유지할 최근 메시지 수): 숨기기가 켜져 있어도 최신 메시지를 이 개수만큼 보이게 둡니다. 기본값은 10입니다. 0 이상의 정수라면 무엇이든 쓸 수 있습니다. 0으로 두면 요약된 묶음 전체를 숨깁니다. 값이 클수록 프롬프트가 커지고 비용도 늘어납니다.
- **Collapse hidden messages**(숨겨진 메시지 접기): 숨겨진 메시지가 채팅 기록에 어떻게 표시될지 바꿉니다.

유지할 최근 메시지 수는 요약된 메시지에 적용되는 제한입니다. 요약된 메시지가 유지할 최근 메시지보다 오래되었으면, 다음 요약이 숨기기 전이라도 바로 프롬프트에서 빠집니다. 아직 어떤 요약에도 포함되지 않은 오래된 메시지는 빼면 내용이 사라지므로 계속 전송됩니다. 이런 메시지가 있으면 Summaries는 **Recent message tail** 아래에 그 개수를 표시합니다. 이 메시지를 요약하려면 **Summarize older messages**를 클릭하세요.

**Drop old messages in steps**를 켜면(Chat settings → Advanced parameters), 유지할 최근 메시지 수를 최신 메시지가 아니라 요약이 포함한 가장 최신 메시지부터 거슬러 셉니다. 새 요약을 저장하는 턴에만 요약된 메시지가 프롬프트에서 빠지므로, 요약 사이에 채팅 기록의 시작 부분이 그대로 유지되어 프롬프트 캐시를 계속 재사용합니다. [오래된 메시지를 단계적으로 제외하기](../prompts/generation-parameters.md#drop-old-messages-in-steps)를 참고하세요.

<a id="private-notes"></a>

### 비공개 메모

비밀, 거짓말한 사람만 아는 거짓말, 다른 캐릭터가 놓친 장면처럼 일부 캐릭터만 아는 사실이 있습니다. **Private notes**를 켜면 요약 모델이 이런 사실을 항목에 비공개 메모로 추가하고, 각 메모에 그 사실을 아는 캐릭터를 지정할 수 있습니다. 캐릭터는 이름으로 지정합니다. 채팅의 어떤 캐릭터와도 일치하지 않는 이름은 제외되며, 알려진 이름이 하나도 없는 메모도 제외됩니다.

응답 프롬프트에서 각 캐릭터는 자신을 지정한 노트만 보며, 노트는 공유 요약 텍스트 뒤에 캐릭터 조합마다 한 블록씩 들어갑니다. 예를 들면 `[Known only to Kaito: Kaito took the key from the desk.]`입니다. 병합된 그룹 채팅에서는 함께 답하는 캐릭터가 프롬프트 하나를 공유합니다. 각 블록은 한 번만 나오고 해당하는 캐릭터가 표시되며, 그 블록을 해당 캐릭터에게만 보여 주는 대신 모델에 누가 아는지 알려 줍니다. 노트는 캐릭터 이름 기준으로 적용되므로 이름이 같은 두 캐릭터는 노트를 공유합니다. 채팅 요약을 받는 에이전트, Advanced Memory, 요약의 임베딩은 비공개 노트를 보지 못합니다. 응답 프롬프트를 편집하는 에이전트는 그 프롬프트를 노트까지 포함해 있는 그대로 읽습니다.

**Private notes**가 켜져 있으면 **Summary Prompt** 카드에 **Private notes** 탭이 생깁니다. 이 프롬프트는 요약 모델에 어떤 사실이 비공개인지와 각 메모의 작성 방법을 알려 줍니다. 기본 제공 프롬프트는 사실을 3인칭으로 쓰도록 하며, 말투가 드러나는 실제 대사를 짧게 포함하여 나중에 그 말투를 재현할 수 있게 합니다. **Edit**를 선택하여 프롬프트를 그 자리에서 바꾸세요. 예를 들어 각 캐릭터가 1인칭으로 회상하도록 할 수 있으며, 캐릭터가 하나인 채팅에서도 작동합니다. **Reset to default**로 기본 제공 프롬프트를 복원합니다. 앱이 프롬프트 뒤에 응답 형식을 추가하므로 편집해도 메모를 읽는 방식은 깨지지 않습니다. 이 프롬프트는 모든 채팅에 적용되며 Long-term memory 가져오기 프롬프트에는 추가되지 않습니다.

항목을 펼치면 노트를 읽을 수 있습니다. **Edit**에서 노트 텍스트를 바꾸고, 그 노트를 아는 캐릭터를 고르고, **Add private note**로 노트를 추가하거나 삭제할 수 있습니다. 항목에 노트만 있고 요약 텍스트가 없을 수도 있습니다.

항목을 결합하면 요약 텍스트만 짧아집니다. 노트는 그대로 이어지며, 각 노트에는 그 노트가 온 항목을 나타내는 라벨이 붙습니다. 예를 들면 `Messages #12–#20 — The harbor`입니다. 노트가 합쳐서 50개를 넘는 항목들은 결합할 수 없으니, 먼저 노트를 일부 삭제하세요.

**Private notes**를 끄면 새 노트는 더 이상 만들어지지 않습니다. 이미 저장된 노트는 항목에 남아 계속 해당 캐릭터에게 전달됩니다. 없애려면 **Edit**에서 삭제하세요. Advanced Memory가 켜져 있으면 응답이 Advanced Memory를 거쳐 요약을 받는데 Advanced Memory는 요약의 공유 텍스트만 쓰므로, 비공개 노트는 누구에게도 전달되지 않습니다.

<a id="semantic-retrieval"></a>

### 의미 기반 검색

긴 채팅에는 요약이 많이 쌓입니다. **Semantic retrieval**(의미 기반 검색)을 켜면 답변에 최신 요약을 유지하고, 오래된 요약은 전부 보내는 대신 현재 상황에 맞는 것만 회상합니다. Memory Recall과 같은 임베딩 소스가 필요합니다([임베딩 소스 설정하기](#set-the-embedding-source-optional) 참고). Advanced Memory가 켜져 있으면 Advanced Memory가 요약 회상을 처리하며 이 설정은 사용하지 않습니다.

- **Recent summaries**는 항상 유지됩니다.
- **Older summaries**는 답변이 회상할 오래된 요약의 최대 개수를 정합니다.
- **Relevance threshold**(관련성 임계값)는 관련성이 너무 낮은 회상 요약을 제외합니다.

답변은 프리셋의 **Chat Summary** 섹션에서 두 종류를 모두 받으며, 회상한 요약이 먼저 옵니다. 회상한 요약을 채팅 기록 뒤처럼 다른 곳에 보내려면 프리셋에 **Older Summaries** 마커를 추가하세요. [Older Summaries로 회상한 요약 옮기기](../prompts/presets.md#move-recalled-summaries-with-older-summaries)를 참고하세요.

Marinara는 요약을 대화와 비교하기 위해 각 요약을 벡터(임베딩)로 바꿔 채팅에 저장합니다. Semantic retrieval이 켜져 있으면 직접 작성했든, Automatic Summary가 만들었든, 백필이나 결합으로 만들었든 모든 요약은 저장하거나 편집한 직후 벡터를 얻습니다. 슬라이더 아래의 Chat Summary에는 `12/15 summaries vectorized`처럼 벡터가 있는 요약 수와 벡터를 만드는 임베딩 모델이 표시됩니다.

- **Vectorize N missing**은 누락된 벡터를 지금 만듭니다. 요약이 이미 있는 채팅에서 Semantic retrieval을 켠 뒤 사용하세요.
- **Re-vectorize all**은 모든 벡터를 다시 만듭니다. 임베딩 모델을 바꾼 뒤 사용하세요.

<a id="see-which-summaries-a-reply-used"></a>

### 답변에 쓰인 요약 확인하기

**Chat settings**의 **Active context**는 **Chat Summary** 아래에 최신 답변에 들어간 요약을 로어북 항목처럼 나열합니다. 개수 표시 줄에는 요약 수와 대략적인 토큰 수가 나옵니다. 맨 위 목록의 **Chat Summary**를 선택하면 Chat Summary 패널이 열립니다.

- **RECALLED**: Semantic retrieval이 회상한 오래된 요약이며, `Vector 0.312`처럼 일치 점수가 표시됩니다.
- **RECENT**: Semantic retrieval이 항상 유지하는 최신 요약 중 하나입니다.
- **ALWAYS**: Semantic retrieval이 꺼져 있거나, 켜져 있어도 선택하지 못해서(예: 임베딩 소스가 없음) 전송된 요약입니다.

회상한 요약이 먼저, 최신 요약이 그다음에 표시됩니다. 각 행에는 `#12–#40`처럼 포함하는 메시지 범위와 비공개 메모에 지정된 캐릭터 그룹별 `Known only to …` 줄이 표시됩니다. 행을 선택하면 텍스트와 메모를 읽을 수 있습니다. **Open**은 Chat Summary 패널의 해당 항목으로 이동합니다.

이전 Marinara 버전으로 작성한 답변에는 이런 기록이 없습니다. 다음 답변 전까지 Active Context는 모든 답변이 받는 요약을 보여 주고 목록을 추정값으로 표시합니다. 회상한 요약은 다음 답변 뒤에 나타납니다. Advanced Memory가 켜져 있으면 각 답변이 받을 내용을 Advanced Memory가 정하므로 Active Context는 행 대신 한 줄을 표시합니다.

<a id="when-messages-change"></a>

### 메시지가 바뀔 때

각 요약 항목은 포함하는 메시지의 텍스트를 기억합니다. 그 메시지를 편집하거나, 다른 버전으로 스와이프하거나, 삭제하면 항목에 **Messages changed**가 표시됩니다. 메시지를 숨기거나 표시하는 것은 해당하지 않습니다. 이 기능이 추가되기 전에 작성한 항목은 Chat Summary가 처음 확인할 때부터 추적하므로 그전에 한 편집은 표시되지 않습니다.

표시가 붙은 항목에는 버튼 두 개가 있으며, 하나를 고르기 전까지는 아무것도 바뀌지 않습니다.

- **Re-summarize**는 현재 **Summary Prompt**와 컨텍스트 소스를 사용하여 항목이 숨긴 메시지까지 포함해 메시지로부터 항목을 다시 작성합니다. 직접 AI에게 숨긴 메시지는 제외하며, 항목은 더 이상 그 메시지를 포함하지 않습니다. 목록의 위치, 켜짐 또는 꺼짐 상태, 숨긴 메시지는 유지됩니다. 항목을 직접 편집했다면 편집 내용이 대체되므로 Chat Summary가 먼저 확인합니다. 추적을 시작하기 전에 작성한 항목도 편집 여부를 알 수 없어 확인합니다. **Private notes**가 켜져 있으면 새 메모가 이전 메모를 대체하며, 꺼져 있으면 기존 메모를 유지합니다. 500개가 넘는 메시지를 포함하는 항목은 다시 요약할 수 없습니다.
- **Keep as is**는 텍스트를 그대로 두고 메시지가 다시 바뀔 때까지 표시를 지웁니다.

표시가 붙은 항목을 결합하면 결합한 항목에도 표시가 붙습니다. Advanced Memory가 켜져 있으면 자체 요약을 최신 상태로 유지하므로 항목에 표시를 붙이지 않습니다.

### 메시지 삭제하기

메시지가 **Trash**(휴지통) 탭으로 이동하는지와 관계없이, 메시지를 삭제하면 요약 항목도 갱신됩니다.

- 항목에 포함된 메시지를 모두 삭제하면 해당 항목도 함께 삭제됩니다.
- 채팅의 마지막 메시지들을 삭제하면 그중 하나라도 포함하는 항목은 모두 삭제됩니다. **Branch from here**에서도 이런 항목은 제외됩니다. **Last** 아래의 **Write**로 직접 입력한 항목은 어떤 메시지도 포함하지 않으므로 유지됩니다.
- 포함된 메시지 중 일부만 삭제되고 나머지가 남아 있는 항목은 그대로 유지되며 **Messages changed**가 표시됩니다. [메시지가 바뀔 때](#when-messages-change)를 참고하세요.

삭제된 항목이 숨기고 있던 나머지 메시지는 항목을 직접 삭제했을 때처럼 다시 표시됩니다. **Trash** 탭에서 메시지를 복원해도 해당 항목은 돌아오지 않습니다.

### 병합된 그룹 채팅

병합된 그룹 채팅에서는 답변 하나가 모든 캐릭터를 대신해 말합니다. `{{#if char == "Kaito"}}…{{/if}}`처럼 특정 캐릭터를 위해 쓴 항목의 일부는 그 부분이 적용되는 모든 캐릭터에게 유지되며, "known only to Kaito"처럼 누가 아는지 표시됩니다. Advanced Memory의 **Narrator**(내레이터)만 받는 부분은 포함하지 않습니다. 캐릭터가 한 명씩 답하는 그룹 채팅과 캐릭터가 하나인 채팅에서는 각 캐릭터가 이전과 같이 항목을 읽으며, Narrator는 모든 부분을 읽습니다.

## Conversation의 요약

Conversation 채팅은 날짜별로 하루를 요약한 다음, 끝난 주를 묶어 주간 요약을 만듭니다. 그러면 프롬프트에는 주간 요약, 이번 주의 일별 요약, 오늘 메시지만 담깁니다. 이 기능은 자동으로 실행되며 끌 수 없습니다.

### 요약 편집하기

1. Conversation 채팅을 열고 **Chat settings**를 클릭하세요.
2. **Summaries**를 찾으세요.
3. **Edit summaries**(요약 편집)를 클릭하세요.

창에는 주간 항목이 먼저 나오고, 아직 주간으로 묶이지 않은 날짜가 그 뒤에 나옵니다. 항목을 펼치면 **Summary**(요약) 본문과 **Key Details**(주요 내용) 행을 편집할 수 있습니다.

### 하루가 끝나는 시각 정하기

- **Day rollover hour**(하루 시작 시간 설정): 요약에서 새 하루가 시작되는 시각입니다. 기본값은 4 AM입니다. 12 AM부터 11 AM까지 아무 시각이나 고를 수 있습니다. 이 시각 이전의 메시지는 전날로 셉니다. 채팅하지 않는 시간대를 고르세요. 요약이 이미 있는 상태에서 바꾸면 Marinara가 예전 요약은 이전 시각을 기준으로 만들어졌다고 알려 줍니다.
- **Recent message tail**(유지할 최근 메시지 수): 요약된 뒤에도 오늘 메시지 중 최신 몇 개를 원문 그대로 남길지 정합니다. 기본값은 10입니다. 값이 클수록 프롬프트가 커지고 비용도 늘어납니다.

### 빠진 날짜 채우기

예전 채팅을 가져온 뒤처럼 어떤 날의 요약이 빠질 수 있습니다. 창의 **Missing Summaries**(누락된 요약) 패널에 **Backfill**(백필) 버튼이 있습니다. 한 번에 최근 날짜를 최대 14일까지 다시 시도합니다. 요약 모델을 바꿔도 이미 있는 일별 항목과 주간 항목을 다시 쓰지는 않습니다.

## Advanced Memory Recall(Roleplay와 Game Mode)

<a id="fixing-memory-problems"></a>
<a id="optional-decision-model"></a>
<a id="deciding-who-sees-new-messages"></a>
<a id="turn-it-on"></a>
<a id="settings"></a>
<a id="prepare-existing-history"></a>
<a id="re-scan-scenes"></a>
<a id="character-recollections"></a>
<a id="in-game-mode"></a>
<a id="advanced-memory-reference"></a>
<a id="how-scenes-are-detected-and-summarized"></a>
<a id="the-live-window-and-the-budget"></a>
<a id="what-recall-returns"></a>
<a id="access-memories-for-this-chat"></a>
<a id="who-can-read-a-scene"></a>
<a id="how-decision-recall-works"></a>
<a id="preset-placement"></a>
<a id="limits"></a>

Advanced Memory Recall은 현재 기록 창, 연속성 요약, 오래된 발췌를 함께 관리하는 선택 모드입니다. 채팅을 장면으로 나누고, 끝난 장면마다 요약하며, 응답마다 중요한 장면과 정확한 메시지를 회상합니다. Agents 스위치 없이 작동하며 다운로드 에이전트가 필요하지 않습니다. 설정 방법, 설정 항목, 참고 사항은 별도 가이드인 [Advanced Memory Recall](advanced-memory.md)에서 설명합니다. [기억 문제 해결하기](advanced-memory.md#fixing-memory-problems), [선택 사항인 Decision 모델](advanced-memory.md#optional-decision-model), [새 메시지를 볼 대상 정하기](advanced-memory.md#deciding-who-sees-new-messages)로 바로 이동할 수도 있습니다. 작동 방식은 [Advanced Memory 참고 문서](advanced-memory.md#advanced-memory-reference)를 참고하세요.

<a id="troubleshooting"></a>

## 문제 해결

| 문제 | 해결 방법 |
| --- | --- |
| Memory Recall이 아무것도 불러오지 않을 때 | 임베딩 소스가 설정되어 있는지 확인하세요. 조각이 **Embedding unavailable** 상태라면 **Semantic search (embeddings)** 모델을 설정하거나 내장 모델을 사용하세요. [Sidecar 설정](../connections/local-model.md)을 참고하세요. |
| 조각이 **Waiting for vector** 상태일 때 | 잠시 기다리세요. 지문은 **Memory**(기억)이 **Simple**(단순)인 동안 답변이 끝난 뒤에 만들어집니다. |
| 관련된 내용이 없는 것 같을 때 | 회상은 관련이 깊은 기억만 추가합니다. 아무것도 추가하지 않는 것은 정상입니다. |
| 채팅이 짧을 때 Memory Recall이 아무것도 추가하지 않음 | 정상입니다. 회상은 컨텍스트 창에 더 이상 들어가지 않는 메시지만 추가합니다. [Memory Recall이 추가하는 내용](#what-memory-recall-adds)을 참고하세요. |
| 임베딩 모델을 바꾼 뒤 회상이 나빠졌을 때 | **Memories for This Chat**에서 다시 만들기 아이콘을 사용하세요. |
| 요약이 생성되지 않을 때 | 채팅에 작동하는 텍스트 연결이 필요합니다. Roleplay의 **Summaries**는 **Summary Provider**를 사용합니다. 쓸 수 있는 연결이 없으면 생성을 건너뜁니다. |
| AI 요약이 나타나지 않을 때 | **Review agent outputs**가 승인을 기다리고 있을 수 있습니다. |
| 요약이 멈춰 있을 때 | 실패한 요약은 잠시 뒤 다시 시도합니다. **Summarize older messages**(Roleplay)나 **Backfill**(Conversation)을 실행하세요. |

다른 문제는 [Marinara Engine 문제 해결](../TROUBLESHOOTING.md)을 참고하세요.

## 관련 가이드

- [Sidecar 설정](../connections/local-model.md)
- [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)
- [Conversation Mode: 시작하기](../conversation/getting-started.md)
- [Roleplay Mode: 시작하기](../roleplay/getting-started.md)
- [Marinara Engine 문제 해결](../TROUBLESHOOTING.md)
