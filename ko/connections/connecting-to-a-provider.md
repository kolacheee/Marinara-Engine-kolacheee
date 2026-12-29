# AI 제공자에 연결하기

채팅을 하려면 Marinara Engine에 AI 모델이 있어야 합니다. AI 서비스의 연결을 추가하고, 그 API 키를 붙여넣고, 모델을 고르면 됩니다. API 키는 서비스가 발급하는 비밀 문자열로, Marinara가 그 서비스의 내 계정을 쓸 수 있게 해 줍니다. 비밀번호처럼 다루세요. Marinara는 Marinara를 실행하는 컴퓨터에서 돌아가는 내장 모델인 **Sidecar**도 제공합니다. 키는 필요 없지만, 채팅이 아닌 보조 작업을 위한 모델입니다. [Sidecar 설정](local-model.md)을 참고하세요.

> **무료인가요?** Marinara는 무료입니다. 하지만 AI 서비스는 대체로 유료입니다. 대부분 사용량에 따라 요금을 청구하거나, 키를 쓰기 전에 크레딧 충전을 요구합니다. 무료로 시작하려면 다음을 참고하세요.
>
> - **AI Horde**는 가입이 필요 없습니다. Marinara가 익명 키를 채워 줍니다. 자원봉사자가 모델을 실행하므로 답변이 대기열에서 기다릴 수 있습니다. 무료 AI Horde 계정이 있으면 대기 시간이 줄어듭니다.
> - **OpenRouter**에는 무료 모델이 있습니다(목록의 **Free models**(무료 모델) 태그). 무료 계정과 키가 필요하며, OpenRouter는 무료 모델의 분당·일일 요청 수를 제한합니다. [OpenRouter의 제한](https://openrouter.ai/docs/api-reference/limits)을 참고하세요.
> - **Sidecar**는 비용이 들지 않지만, 좋은 채팅이나 롤플레이를 하기에는 너무 작습니다. 트래커와 장면 효과 같은 보조 작업을 위한 모델입니다.

## 연결 추가하기

시작하기 전에 쓰려는 서비스에서 API 키를 받으세요. 서비스를 고르면 키 단계에 **Where do I find my key?**(키는 어디서 찾나요?) 링크가 있습니다. 많이 쓰는 서비스에서 이 링크가 여는 페이지는 다음과 같습니다.

- AI Horde(무료, 계정 없이 사용 가능): [aihorde.net/register](https://aihorde.net/register)
- OpenRouter(무료 모델 있음): [openrouter.ai/keys](https://openrouter.ai/keys)
- LinkAPI: [linkapi.ai](https://linkapi.ai/)
- NanoGPT: [nano-gpt.com/api](https://nano-gpt.com/api)
- OpenAI: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Anthropic: [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
- Google Gemini: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

대부분의 서비스는 키를 쓰기 전에 가입을 요구하며, 크레딧 충전까지 요구하는 곳도 있습니다. 다른 서비스는 [지원하는 AI 제공자](providers-reference.md)를 참고하세요. 내 컴퓨터에서 모델을 쓰려면 [로컬 모델 또는 자체 호스팅 모델 연결하기](local-self-hosted.md)를 참고하세요.

1. **Library → Connections**(라이브러리 → 연결)를 여세요. (오른쪽 위의 **Library**를 클릭한 다음 **Connections**를 클릭하세요. 또는 <kbd>Ctrl</kbd>+<kbd>K</kbd>를 누르고 `connections`를 입력하세요. 휴대폰이나 태블릿에서는 상단 막대의 제목을 탭해 검색하세요.)
2. **New connection**(새 연결)을 클릭하세요. 위쪽에서 모델이 실행되는 위치를 고르세요:
   - **Online service**(온라인 서비스): OpenAI, Anthropic, Google, OpenRouter 같은 호스팅 서비스를 해당 키로 사용합니다. 이 가이드에서는 이 선택지를 설명합니다.
   - **Proxy**(프록시): 다른 사람이 공유한 프록시나 목록에 없는 서비스 등 모든 OpenAI 호환 주소(사용자 지정 URL)입니다. 실제 프록시가 아니어도 직접 쓰는 OpenAI 호환 주소는 여기에 입력합니다. [프록시 추가하기](#adding-a-proxy)를 참고하세요.
   - **On this computer**(이 컴퓨터): Ollama나 LM Studio처럼 직접 실행하는 서버입니다. [로컬 또는 자체 호스팅 모델 연결하기](local-self-hosted.md)를 참고하세요.

   Marinara는 이 기기에서 선택을 기억합니다. 처음에는 **Proxy**로 열리며, 아직 채팅 연결이 없으면 **Online service**로 열립니다.
3. **Online service**에서는 **Recommended**(추천), **Subscriptions**(구독), **Services A–Z**(서비스 A–Z) 순으로 목록이 표시됩니다. 검색란 아래의 탭(**Text**(텍스트), **Image**(이미지), **Video**(동영상), **Voice**(음성), **Decision**(결정), **Music**(음악))으로 목록을 좁힐 수 있습니다. **Text**에는 채팅 서비스가 있습니다. 원하는 서비스를 클릭하거나 **Search services or paste a key**(서비스 검색 또는 키 붙여넣기)에 입력하세요. 이 검색란에 키를 붙여넣어도 됩니다. `sk-ant-`(Anthropic), `sk-or-`(OpenRouter), `sk-proj-`(OpenAI), `AIza`(Google), `pst-`(NovelAI)로 시작하는 키는 해당 서비스가 키가 입력된 상태로 열립니다. Marinara는 키의 앞부분만 읽으며, 서비스를 알아내려고 키를 어디에도 보내지 않습니다. 여러 서비스에서 쓰는 일반 `sk-` 키를 비롯한 다른 키는 서비스를 직접 골라야 합니다. 채팅 연결을 추가하기 전에는 **Text** 탭에 **Recommended** 서비스만 표시됩니다. 나머지를 보려면 **Show all services**(모든 서비스 보기)를 클릭하세요.
4. 키가 아직 입력되어 있지 않으면 **API key**(API 키)에 붙여넣으세요. 눈 모양 버튼을 클릭해 키를 빠짐없이 붙여넣었는지 확인하세요. **AI Horde**는 익명 키가 이미 입력되어 있습니다.
5. **Connect**(연결)를 클릭하세요. Marinara가 키를 테스트하고 서비스의 모델 목록을 읽습니다.
6. 카드에 **… is connected**(… 연결됨)가 표시됩니다. **Found in … — use it for:**(…에서 찾았습니다. 사용할 용도:) 아래의 각 행은 **Main**(메인)이나 **Images**(이미지) 같은 작업 하나입니다. Main은 채팅 답변을 쓰는 작업입니다. Marinara가 찾은 모델이 맡을 작업을 체크하세요. 서비스에 모델 목록이 없으면 행에 모델 ID를 입력하세요.
7. **Done**(완료)을 클릭하세요. 연결이 이제 맡는 작업을 알려 주는 메시지와 **Undo**(되돌리기)가 표시됩니다. 작업을 지정하지 않고 연결을 보관하려면 **Skip for now**(나중에 설정)를 클릭하세요.

화면에서 확인할 내용: Connections 페이지에 연결 카드가 표시되고, 위쪽의 **Main model**(메인 모델)에 답변을 쓰는 모델이 표시됩니다. 채팅을 시작해 메시지를 보내 보세요. 답변이 오면 모두 정상입니다.

다음 두 곳에서도 같은 창을 열지만, 마지막 단계가 다릅니다.

- **새 채팅에서 열었을 때**는 **Connect** 후에 창에 서비스의 모델이 표시됩니다. **Recommended** 모델이 맨 위에 있습니다. 하나를 클릭하거나 **Search or enter model ID…**(검색 또는 모델 ID 입력…)에 이름을 입력한 다음 **Start chatting**(채팅 시작)을 클릭하세요. 채팅이 그 모델을 사용합니다. **Make … my Main model**(… 모델을 내 Main 모델로 설정) 또는 **Set … as Main**(… 모델을 Main으로 설정)을 선택하면 Main 모델로도 지정됩니다.
- **작업의 모델 목록에서 열었을 때**는 해당 작업으로 돌아가며, 목록에 새 모델이 표시됩니다.

작동하지 않는 경우:

- **The key was not accepted. Check that you copied all of it.**(키가 거부되었습니다. 키를 빠짐없이 복사했는지 확인하세요.) 키를 다시 붙여넣고 **Try again**(다시 시도)을 클릭하세요. 키는 고른 서비스에서 발급한 것이어야 합니다.
- **The service is busy, or your credit is used up.**(서비스가 바쁘거나 크레딧을 모두 썼습니다.) 서비스 웹사이트에서 크레딧을 충전하거나, 잠시 기다린 다음 다시 시도하세요.
- **Marinara could not reach**라는 메시지가 나옵니다. Marinara가 서비스에 접속하지 못했다는 뜻입니다. 인터넷 연결을 확인한 다음 **Try again**을 클릭하세요.

<a id="adding-a-proxy"></a>

### 프록시 추가하기

프록시는 커뮤니티에서 운영하는 리버스 프록시처럼 요청을 모델에 전달하는 서버입니다. 대부분의 프록시는 OpenAI 요청 형식을 받습니다. 게이트웨이, 목록에 없는 호스팅 서비스, 다른 사람이 알려 준 사용자 지정 URL 등 모든 OpenAI 호환 주소에도 **Proxy** 탭을 사용하세요.

1. **Library → Connections**에서 **New connection**을 클릭한 다음 **Proxy**를 클릭하세요.
2. **Server address**(서버 주소)에 `https://proxy.example.com/v1` 같은 프록시 주소를 입력하세요.
3. 프록시에서 비밀번호나 키를 받았다면 **API key (optional)**(API 키, 선택 사항)에 붙여넣으세요.
4. **Connect**를 클릭하세요. Marinara가 프록시의 모델 목록을 읽습니다. 그런 다음 위의 6단계처럼 맡길 작업을 고르세요.

Claude나 Gemini 형식만 받는 프록시는 **Online service**에서 설정합니다. **Anthropic**이나 **Google Gemini**를 고른 다음 **More options → Address**(추가 옵션 → 주소)에 프록시 주소를 입력하세요.

**Edit connection**(계정 편집)에는 서비스 이름 앞에 연결의 모델이 실행되는 위치(**Online service**, **Proxy**, **On this computer**)가 표시됩니다. 추가할 때 쓴 탭이 아니라 주소를 따릅니다. `http://127.0.0.1:5001/v1`처럼 이 컴퓨터의 주소라면 **Proxy**에서 추가했어도 **On this computer**로 표시됩니다.

<a id="optional-connection-fields"></a>

### 선택 사항인 연결 필드

필요할 때만 입력하고, 그 외에는 비워 두세요. 이름은 키 단계에서 창 제목으로 표시됩니다. 클릭하면 바꿀 수 있습니다. 나머지 필드는 키 단계의 **More options**(추가 옵션) 아래에 있습니다.

- **Name (optional)**(이름, 선택 사항): Connections 페이지에 표시되는 이름입니다. 창 맨 위의 제목이므로 그 자리에 새 이름을 입력하세요. 비워 두면 서비스 이름을 쓰며, **Proxy** 아래의 OpenAI 호환 주소라면 주소 자체(예: `127.0.0.1:5001`)를 씁니다. 같은 서비스의 두 번째 연결에는 `OpenAI · …a1b2`처럼 키의 마지막 4자가 붙습니다.
- **Address**(주소): Marinara가 요청을 보내는 곳입니다. **Online service**에서 고른 서비스만 **More options** 아래에 이 필드가 있습니다. **Proxy**와 **On this computer**에서는 맨 위의 **Server address** 필드입니다. 비워 두면 Marinara가 서비스 자체 주소를 씁니다. 프록시, 게이트웨이, 직접 운영하는 서버를 쓸 때만 입력하세요. 내 컴퓨터에서 로그인하는 서비스에는 이 필드가 표시되지 않습니다. OpenAI 채팅 형식을 쓰는 서비스는 `/chat/completions`로 끝나는 전체 주소도 사용할 수 있습니다. Marinara는 모든 요청에 그 앞부분을 사용합니다.
- **Requests per minute**(분당 요청 수): 이 연결에서 Marinara의 요청 속도를 늦춥니다. 비워 두면 제한이 없습니다. 1~600 사이의 값을 쓸 수 있습니다.
- **Parallel requests**(병렬 요청): 동시에 실행되는 요청 수입니다. 비워 두면 제한이 없습니다. 단, 내 컴퓨터나 홈 네트워크의 OpenAI 호환 연결(또는 자체 호스팅으로 표시한 연결)은 비워 두면 한 번에 요청 2개를 처리합니다. 1~16 사이의 값을 쓸 수 있습니다. 요청이 빈자리를 기다릴 때는 답변 전에 실행되는 에이전트, 답변, 답변과 함께 또는 답변 후에 실행되는 에이전트, 그 밖의 모든 작업 순서로 처리됩니다. 2개 이상으로 설정하면 답변이 쓸 자리는 항상 비어 있습니다.

키 대신 내 컴퓨터의 로그인을 쓰는 서비스도 있습니다. 이런 서비스에는 **Sign in**(로그인) 태그가 붙고 키 입력란이 없습니다. [Claude, ChatGPT, Grok 구독 연결](subscription-clis.md)을 참고하세요. 내 컴퓨터의 서버라면 [로컬 모델 또는 자체 호스팅 모델 연결하기](local-self-hosted.md)를 참고하세요. 테스트가 실패하면 **Continue anyway**(그래도 계속)가 나타납니다. 이 버튼은 테스트를 통과하지 않은 채로 연결을 저장합니다.

<a id="adding-a-music--sound-effects-connection"></a>

### Music & Sound Effects 연결 추가하기

**Music & Sound Effects**(음악 및 효과음) 연결은 Game Mode, Roleplay의 **Sound Cues**(사운드 큐), Gacha Forge 같은 에이전트를 위한 음악과 효과음을 만듭니다. 메시지를 소리 내어 읽는 음성 연결과는 별개입니다.

1. **Library → Connections**에서 **New connection**을 클릭한 다음 **Music** 탭을 클릭하세요. 목록에 **ElevenLabs**, **SunoAPI**, **Own music server**(자체 음악 서버)가 표시됩니다.
2. 사용하는 서비스를 클릭하세요.
3. API 키를 붙여넣으세요. **Own music server**는 먼저 **Server address**(서버 주소)를 입력하세요. 키는 선택 사항입니다.
4. **Connect**를 클릭하세요. Marinara는 키를 테스트하지 않고 연결을 저장합니다. 효과음은 켜져 있습니다. **ElevenLabs**와 **Own music server**는 음악도 켜져 있습니다. SunoAPI 음악은 다음 단계에서 콜백 URL을 추가할 때까지 꺼져 있습니다. **ElevenLabs**는 창이 닫히면 연결을 사용할 준비가 끝납니다.
5. **SunoAPI**나 **Own music server**는 연결의 모델 편집기가 열립니다. SunoAPI는 **SunoAPI music callback URL**(SunoAPI 음악 콜백 URL)을 입력하고 **Music generation**(음악 생성)을 켜세요. 자체 서버는 **Generation API format**(생성 API 형식)을 고르고 엔드포인트 경로를 입력하세요. 그런 다음 저장하세요.

첫 Music & Sound Effects 연결이 기본값이 되며, Game 설정의 **Use the default Music & Sound Effects connection**(기본 음악 및 효과음 연결 사용)가 이 연결을 사용합니다. 키를 확인하려면 **Edit model**(모델 편집)로 연결의 모델을 열고 **Generate test music**(테스트 음악 생성)을 클릭하세요. 테스트 곡마다 서비스에서 요금이 발생할 수 있습니다. 서비스별 자세한 내용은 [음악 및 효과음](providers-reference.md#music--sound-effects)을 참고하세요.

### 연결 없이 채팅 시작하기

모델이 없는 상태에서 채팅을 시작하면 Marinara가 먼저 **New connection** 창을 엽니다. **Connect** 후에 모델을 클릭한 다음 **Start chatting**을 클릭하세요.

## Connections 페이지

연결은 **Connections** 페이지(**Library → Connections**)에서 관리합니다. Library 목록의 **Connections** 항목에 연결 수가 표시됩니다. 위에서 아래로 다음 항목이 표시됩니다.

- **Import**(가져오기, 연결 파일 불러오기), 내보내기 버튼, **New connection**.
- **Main model**: 답변을 쓰는 모델입니다. 클릭하면 다른 모델을 고를 수 있습니다. 아래에는 어떤 작업이 Main을 쓰고 어떤 작업이 전용 모델을 쓰는지 설명하는 문장과 **Jobs ›**(작업 ›)가 표시됩니다. **Jobs ›** 는 **Jobs**(작업) 페이지를 엽니다([작업별 모델 고르기](#choosing-the-model-for-each-job) 참고). 모델이 필요한 작업이 있으면 **need attention**(확인 필요) 개수가 표시됩니다.
- 연결마다 카드 하나가 표시됩니다. 카드에는 별표를 붙인 모델과 각 모델의 작업(**Main**, **Agents**(에이전트) 등)이 나열됩니다. 카드 아래쪽의 **Browse all … models**(모델 …개 둘러보기)는 연결의 전체 목록을 엽니다. **Key, address, balance ›**(키, 주소, 잔액 ›) 또는 키가 없을 때의 **Fix key**(키 수정)는 연결 페이지를 엽니다. 문제가 있을 때만 카드에 **Needs a key**(키 필요)나 **Off**(꺼짐)가 표시됩니다.
- **On this device**(이 기기): [Sidecar](local-model.md)와 음성 모델처럼 Marinara가 자체 컴퓨터에서 실행할 수 있는 구성 요소입니다. 아직 설정하지 않은 구성 요소는 **… more on this device**(이 기기에 …개 더 있음)를 열면 나옵니다.

목록이 커지면 도구가 더 나타납니다. 모델이 약 8개이거나 연결이 3개가 되면 **Search connections and models**(계정 및 모델 검색)가 표시됩니다. 연결 종류가 둘 이상이면 **All kinds**(모든 종류)(**Chat**(채팅), **Images**, **Video**, **Voice**)가 표시됩니다. 폴더를 만들면 **By connection**(계정별) / **By folder**(폴더별)가 표시됩니다.

연결마다 **Edit connection**, **Replace key**, **Add model**이 있는 **⋯** 버튼이 있습니다. **Edit connection**에는 **Use this connection**(이 계정 사용, 삭제하지 않고 끄기), [선택 사항인 필드](#optional-connection-fields)가 있으며, 그 안의 **⋯** 메뉴에는 **Delete connection**(계정 삭제)이 있습니다. 폴더로 모델을 묶으려면 [연결 정리하기](organizing-connections.md)를 참고하세요.

**연결**은 서비스 하나에 대해 저장한 키, 로그인 또는 주소 하나입니다. 같은 서비스의 키를 2개 쓴다면 연결도 2개입니다. **모델**은 연결에서 저장해 둔 AI 모델 하나입니다. 저장한 모델마다 자기 설정이 따로 있습니다.

<a id="choosing-the-model-for-each-job"></a>

## 작업별 모델 고르기

작업은 모델이 나 대신 하는 일입니다. 모든 작업을 보려면 Connections 페이지의 **Main model** 아래에서 **Jobs ›** 를 클릭하세요. **Jobs** 페이지에는 모든 작업과 그 역할이 표시됩니다.

| 작업 | 역할 |
| --- | --- |
| **Main** | 채팅의 답변을 씁니다. |
| **Agents** | 에이전트의 백그라운드 작업을 실행합니다. |
| **Impersonate**(유저 사칭) | 요청하면 나 대신 메시지를 씁니다. |
| **Professor Mari** | Professor Mari의 채팅에서 답합니다. |
| **Quick answers**(빠른 답변) | 검색에서 짧은 질문에 답합니다. |
| **Images**, **Video**, **Voice** | 그림을 그리고, 동영상 클립을 만들고, 답변을 소리 내어 읽습니다. |
| **Dictation**(받아쓰기) | 말을 텍스트로 바꿉니다. |
| **Decision** | 에이전트와 Illustrator를 위한 간단한 예/아니요 판정을 합니다. |
| **Embeddings**(임베딩) | 오래된 메시지와 로어를 의미로 찾습니다. |
| **Image reading**(이미지 읽기) | 보낸 그림을 설명합니다. |

페이지는 작업을 **Main model**, **Own model**(전용 모델, 자체 모델이 있는 작업), **Following another job**(다른 작업 따름, 대부분 Main 사용), **Off or not set**(꺼짐 또는 미설정)으로 나눕니다. Main과 다른 모델을 써야 할 때만 작업에 전용 모델이 필요합니다.

Main, Agents와 미디어 작업 외에 **Image reading**(이미지 판독)과 **Schedules**(스케줄)도 있습니다. **Schedules**는 캐릭터의 스케줄을 작성하는 모델입니다([스케줄](../conversation/schedules.md) 참고). 자체 모델이 없으면 채팅의 모델을 따르고, 그것도 없으면 Main을 따릅니다.

작업의 모델을 바꾸려면 **Jobs** 페이지에서 해당 작업을 클릭하세요. 그 작업의 **Model for**(용도별 모델) 창이 열립니다. **Decision**과 **Embeddings**는 [Decision 모델](decision-models.md)과 [지원하는 AI 제공자](providers-reference.md#embeddings)도 참고하세요. **Dictation**은 음성 설정을 엽니다.

**Model for** 창에서는 다음과 같이 하세요.

1. 목록을 보세요.
2. 모델을 클릭하세요. 목록에서 그 모델이 **Now**(현재) 아래에 표시되고, 이어서 **Starred**(별표) 모델이, 그다음에 저장한 모델이 연결별로 표시됩니다. 연결 아래의 **All models**(모든 모델)는 그 연결의 전체 목록을 엽니다. **Search all models or paste a model ID**(모든 모델 검색 또는 모델 ID 붙여넣기)에 입력하면 모든 계정을 한 번에 검색합니다. 먼저 모델을 저장할 필요는 없습니다.

창 위쪽의 **If it fails**(실패하면)는 첫 번째 모델이 실패했을 때 대신 답할 두 번째 모델을 고릅니다. 아래쪽의 **New connection**은 **New connection** 창을 엽니다.

### 기능에 모델이 필요할 때

특정 종류의 모델 없이는 작동하지 않는 기능에는 **Needs an image model**(이미지 모델 필요) 라벨이 표시됩니다(동영상, 오디오, 판단, 채팅 모델도 마찬가지입니다). 이 라벨은 **Agents** 페이지의 에이전트 카드, **Chat settings**(채팅 설정), 에이전트 편집기, 이미지 창과 동영상 창에 나타납니다. 옆의 **Set up**(설정)을 클릭한 다음 모델을 고르거나 **New connection**을 클릭하세요. 작업에 모델이 정해지면 라벨이 사라집니다.

## 연결 테스트하기

**Connect**가 이미 키를 테스트합니다. 나중에 다시 테스트하려면 연결의 **⋯** 을 클릭하고 **Edit connection**을 고르세요. 저장하기 전에 입력하는 동안 키와 주소를 다시 확인합니다. 로그인 서비스나 미디어 서비스처럼 이 방식으로 확인할 수 없는 연결에는 대신 **Test connection**(계정 테스트) 버튼이 있습니다.

<a id="choosing-a-model-for-one-chat"></a>

## 한 채팅에 쓸 모델 고르기

새 채팅은 **Main** 모델을 씁니다. 한 채팅에만 다른 모델을 쓰려면 채팅 입력란의 모델 버튼(칩 아이콘이며, 마우스를 올리면 현재 모델이 표시됩니다)을 클릭하거나, **Chat settings → Connection**(채팅 설정 → 연결)의 **Model**(모델) 필드를 쓰세요. 둘 다 **Model for this chat**(이 채팅의 모델)을 엽니다.

- **Now**에는 채팅이 쓰는 모델이 표시됩니다. **Now · this chat only**(현재 · 이 채팅만)는 채팅에 따로 고른 모델이 있다는 뜻입니다. **Now · same as Main**(현재 · Main과 동일)은 Main을 쓴다는 뜻입니다.
- **Recent**(최근)와 **Starred**에는 내 모델이 연결별로 표시됩니다.
- **Search all connections or paste a model ID…**(모든 연결 검색 또는 모델 ID 붙여넣기…)는 모든 연결을 검색합니다. **Browse**(찾아보기)는 한 연결의 전체 목록을 엽니다.
- **Same as Main**(Main과 동일)은 채팅에 따로 고른 모델을 지웁니다. **Shuffle**(셔플)은 매번 다른 모델을 고릅니다.

여기서 고른 모델은 그 채팅에만 적용됩니다. 연결의 전체 목록(**All models**)에서 고른 모델은 내 모델 목록에 추가되지 않고 그 채팅에서 시험해 봅니다. 모델을 고른 기기의 메시지 입력란 위에 **Trying**(시험 중)과 모델 이름이 표시되며, **Star**(별표, 내 모델 목록에 추가), **Tune**(조정, 추가 후 설정 열기), **Undo**가 함께 있습니다. 이 안내는 채팅의 다음 답변 뒤에 또는 직접 닫으면 사라집니다. 내 모델 목록에서 모델을 고른 뒤에 나오는 메시지에는 **Make it my Main model**(내 메인 모델로 설정)과 **Undo**(되돌리기)가 있습니다. 이 알림을 끄려면 **Settings → Chatting → Message info → Show model switch notice**를 끄세요. Game Mode(게임 모드)에서는 이 필드의 라벨이 **Game Master model**(GM / 파티 모델)입니다.

## 자주 나는 오류

테스트나 메시지 전송이 실패하면 다음부터 확인하세요.

- 키가 틀렸거나 만료된 경우. 연결의 **⋯** 을 클릭하고 **Replace key**(키 교체)를 고른 다음 키를 다시 붙여넣으세요. 키가 없는 연결에는 **Needs a key**(키 필요)가 표시됩니다.
- 연결이 꺼져 있는 경우. **Off**가 표시됩니다. **⋯** 을 클릭하고 **Edit connection**을 고른 다음 **Use this connection**을 켜세요.
- 다른 서비스의 키를 넣은 경우. 서비스마다 자기 키가 따로 필요합니다.
- **Address**가 차단된 경우. 비워 두면 서비스 자체 주소를 씁니다.

더 많은 해결 방법은 [Marinara Engine 문제 해결](../TROUBLESHOOTING.md)을 참고하세요.

## 관련 가이드

- [연결 정리하기](organizing-connections.md)
- [지원하는 AI 제공자](providers-reference.md)
- [Claude, ChatGPT, Grok 구독 연결](subscription-clis.md)
- [로컬 모델 또는 자체 호스팅 모델 연결하기](local-self-hosted.md)
