# 로컬 모델 또는 자체 호스팅 모델 연결하기

이 가이드에서는 Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM, text-generation-webui(oobabooga) 같은 프로그램을 통해 내 컴퓨터나 서버에서 돌아가는 AI 모델에 Marinara Engine을 연결하는 방법을 설명합니다. 별도의 서버 없이 Marinara가 직접 실행하는 작은 내장 모델인 Sidecar는 [Sidecar 설정](local-model.md)을 참고하세요.

## OpenAI 호환 연결 설정하기

앱에서는 이런 연결을 **OpenAI-compatible**(OpenAI 호환)이라고 부릅니다. 서버가 OpenAI 채팅 API와 같은 요청 형식을 받는다는 뜻입니다. Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM, text-generation-webui 모두 이 형식을 받습니다.

시작하기 전에 모델 서버를 설치하고, 실행하고, 모델을 불러오세요. 예를 들어 `ollama.com`에서 Ollama를 다운로드하고 안내에 따라 모델을 받으세요. Marinara는 서버에 연결할 뿐이며 서버를 대신 실행해 주지 않습니다. 서버는 내 컴퓨터의 웹 주소에서 요청에 응답하며, 이 주소를 엔드포인트라고 합니다.

1. **Library → Connections**(라이브러리 → 연결)를 열고 **New connection**(새 연결)을 클릭한 다음 위쪽의 **On this computer**(이 컴퓨터)를 클릭하세요. (휴대폰이나 네트워크를 통해 Marinara에 접속하는 다른 컴퓨터에서는 Marinara가 실행 중인 컴퓨터를 뜻합니다.) **Text**(텍스트) 탭에 목록이 열립니다.
2. Marinara가 자신의 컴퓨터에서 실행 중인 것으로 찾은 서버가 먼저 표시되며, 각 서버의 모델 수도 함께 나옵니다. **Self-hosted**(자체 호스팅) 아래에서 사용하는 서버를 클릭하세요. **Ollama**, **LM Studio**, **KoboldCpp**, **llama.cpp**, **TabbyAPI**, **vLLM**, **text-generation-webui** 중 하나입니다. **Search services**(서비스 검색)에 이름을 입력해도 됩니다. `tabby`, `vllm`, `ooba`, `oobabooga`로도 찾을 수 있습니다. 다른 서버라면 위쪽의 **Proxy**(프록시)를 클릭하고 주소를 입력하세요.
3. **Server address**(서버 주소)를 확인하세요. 이름이 나온 서버는 일반적으로 쓰는 주소가 미리 채워져 있습니다. 다른 서버라면 그 서버의 주소를 입력하세요. 아래 표를 참고하세요. `/chat/completions`로 끝나는 전체 채팅 주소도 사용할 수 있습니다. Marinara는 그 앞부분을 사용합니다. 주소를 입력하는 동안 Marinara가 확인하고, 서버의 응답 여부를 입력란 아래에 표시합니다.
4. 대부분의 로컬 서버는 키가 필요 없으므로 **API key (optional)**(API 키, 선택 사항)은 비워 두세요. TabbyAPI는 다릅니다. 처음 실행할 때 키를 만들고 키 없는 요청은 거부하므로, **API key**(API 키) 필드가 주소 바로 아래에 있습니다. TabbyAPI 폴더의 `api_tokens.yml`에서 `api_key`를 복사해 붙여 넣으세요(또는 `disable_auth`로 키 검사를 끄세요). **More options**(추가 옵션)에 **Requests per minute**(분당 요청 수)와 **Parallel requests**(병렬 요청)가 있습니다([작업 순서에 따른 요청 처리](#requests-go-in-task-order) 참고).
5. **Connect**(연결)를 클릭하세요. 확인에 실패했다면 버튼에 **Continue anyway**(계속 진행)가 표시되며, 확인을 통과하지 않은 채로 연결을 저장합니다.
6. 창에 "_내 연결_ 연결됨"이 표시되고, 이어서 "_내 연결_에서 모델 N개를 찾았습니다. 사용할 작업:"(또는 "_내 연결_에서 찾았습니다. 사용할 용도:")이 표시됩니다. 이 서버로 채팅에 답하려면 **Main**(메인)을 체크하세요. 서버에 모델이 여러 개 있으면 **Main** 아래의 드롭다운에서 모델을 고르세요. 하나뿐이면 아래 줄에 사용할 모델 이름이 표시됩니다. **Done**(완료)을 클릭하세요. **Skip for now**(나중에 설정)를 클릭하거나 창을 닫으면 작업을 지정하지 않고 연결을 추가합니다. 나중에 **Connections** 위쪽의 **Main model**(메인 모델) 상자에서 작업을 지정하세요.

이제 **Connections**에 연결과 모델이 표시됩니다. 이름이 있는 서버(Ollama, LM Studio 등)는 그 이름을 유지합니다. **Proxy**에서 주소로 추가한 서버는 `192.168.1.20:5001`처럼 해당 주소가 이름이 됩니다. 이름을 바꾸려면 제목을 클릭하세요.

작동하지 않는 경우:

- **Marinara could not reach**라는 메시지가 나옵니다. Marinara가 그 주소에 접속하지 못했다는 뜻입니다. 서버가 실행 중인지, 주소와 포트가 맞는지 확인하세요.
- 주소가 다른 컴퓨터에 있습니다. [다른 컴퓨터의 서버에 연결하기](#reach-a-server-on-another-computer)를 참고하세요.

Kokoro나 AllTalk처럼 직접 운영하는 음성 서버는 [자체 음성 서버](../media/tts-setup.md#your-own-speech-server)를 참고하세요.

<a id="use-whatever-model-the-server-has-loaded"></a>

## 서버에 불러온 모델 그대로 사용하기

로컬 또는 자체 호스팅 서버는 현재 불러온 모델로 답할 수 있으므로, 연결에 **Default**(기본값) 모델을 둘 수 있습니다. Connections 표에는 "Whatever model the server has loaded"라고 표시되며 별표가 없습니다.

- llama.cpp와 KoboldCpp는 모델 하나를 실행하며, 요청에 어떤 이름이 들어 있어도 그 모델로 답하므로 Default는 모델 이름을 보내지 않습니다.
- Ollama와 LM Studio는 이름이 필요합니다. 이 경우 Default는 서버에서 어떤 모델이 실행 중인지 확인하고(Ollama의 `/api/ps`, LM Studio의 불러온 모델) 그 이름을 보냅니다. Ollama에 실행 중인 모델이 없으면 "Ollama has no model running"과 함께 답변이 멈춥니다. `ollama run <model>`로 모델을 실행하거나 이름이 있는 모델을 추가하세요. 일반적인 주소(포트 11434)의 Ollama가 실행 중인 모델을 묻는 요청에 응답하지 않으면, 이름 없이 요청을 보내는 대신 "Ollama did not say which model is running"과 함께 답변이 멈춥니다.
- 내 컴퓨터나 네트워크의 서버용 연결을 새로 만들면 서버에 따라 **Default** 모델이 들어 있을 수 있습니다. 없다면, 또는 나중에 추가하려면 연결의 **⋯** 을 클릭하고 **Add model**(모델 추가)을 고르세요. **Default**가 첫 번째 행에 있습니다.
- **Default**도 다른 모델처럼 쓰세요. **Main model** 상자에서 **Main**으로 지정하거나, **Model for this chat**에서 고르세요.
- **Default**를 클릭하면 이름이 있는 모델처럼 매개변수와 프롬프트 프리셋 등의 자체 설정을 지정할 수 있습니다.

**Default**는 내 컴퓨터나 네트워크의 서버와 자체 기본값이 있는 Grok CLI에 표시됩니다([구독 CLI](subscription-clis.md) 참고). 호스팅된 API 서비스에는 모델 이름이 필요합니다.

<a id="addresses-of-common-local-servers"></a>

## 많이 쓰는 로컬 서버의 주소

포트는 서버가 컴퓨터에서 사용하는 번호가 붙은 통로입니다. `localhost`는 지금 이 컴퓨터라는 뜻이므로, Marinara와 서버가 같은 컴퓨터에서 돌아간다면 이 주소를 그대로 쓰면 됩니다(Docker는 제외, [Docker에서 Marinara 사용하기](#marinara-in-docker) 참고).

| 서버 | 주소 | 참고 |
| --- | --- | --- |
| Ollama | `http://localhost:11434/v1` | |
| LM Studio | `http://localhost:1234/v1` | |
| KoboldCpp | `http://localhost:5001/v1` | |
| llama.cpp | `http://localhost:8080/v1` | |
| TabbyAPI | `http://localhost:5000/v1` | 키 검사를 끄지 않았다면 `api_tokens.yml`의 키가 필요합니다. |
| vLLM | `http://localhost:8000/v1` | `--api-key`를 지정해 시작한 경우에만 키가 필요합니다. |
| text-generation-webui | `http://localhost:5000/v1` | oobabooga라고도 합니다. `--api`를 지정해 시작하세요. |

이름이 나온 서버는 각각 **Self-hosted** 아래에 타일이 있으며, 선택하면 이 주소가 채워집니다. TabbyAPI와 text-generation-webui는 포트 5000을 함께 쓰므로 둘 중 하나만 그 포트에서 실행하세요. 둘 다 실행하려면 한쪽 서버의 포트와 **Server address**를 바꾸세요.

`.local`로 끝나는 이름(예: `http://gpu-box.local:11434/v1`)은 `localhost`처럼 별도 설정 없이 작동합니다.

**Edit model**(모델 편집)의 주소 입력란에는 "Only use URLs from providers you trust. A malicious endpoint could intercept your messages and API keys."라는 경고가 표시됩니다. 직접 준비했거나 완전히 믿을 수 있는 주소만 입력하세요.

Windows에서는 서버가 실행 중이어도 차단될 수 있습니다. Marinara가 서버를 감지하지 못한다면 Windows Defender 방화벽이 막고 있을 수 있습니다. **Windows Security → Firewall & network protection → Allow an app through firewall**(Windows 보안 → 방화벽 및 네트워크 보호 → 방화벽을 통해 앱 허용)을 열고 Node.js나 사용 중인 서버 프로그램을 추가하세요.

<a id="test-the-connection"></a>

## 연결 테스트하기

**Connect**가 이미 주소를 확인했습니다. 모델이 답하는지 확인하려면 다음과 같이 하세요.

1. **Connections** 패널에서 내 모델을 클릭하세요. 모델 편집기가 열립니다.
2. **Provider tests**(연결 테스트) 아래에서 **Send test message**(테스트 메시지 전송)를 클릭하세요. 짧은 메시지를 보내고 답변, 사용한 토큰 수, 종료 이유를 보여 줍니다. **Cut off at the output limit**(출력 한도에서 잘림)는 **Max output tokens**(최대 출력 토큰)에 도달해 멈췄다는 뜻입니다.

테스트를 통과하면 채팅을 열고 **Model for this chat**(이 채팅의 모델)에서 모델을 고르세요. [한 채팅에 쓸 모델 고르기](connecting-to-a-provider.md#choosing-a-model-for-one-chat)를 참고하세요.

테스트가 실패하면 서버가 모델을 불러온 채로 실행 중인지, 주소와 포트가 정확히 일치하는지 확인하세요. 다른 컴퓨터의 서버라면 아래 단계도 확인하세요.

<a id="reach-a-server-on-another-computer"></a>

## 다른 컴퓨터의 서버에 연결하기

`localhost`, `127.0.0.1`, `.local` 이름 같은 주소는 언제나 쓸 수 있습니다. 모델 서버가 네트워크의 다른 컴퓨터에 있다면 Marinara는 그 사설 주소를 기본적으로 차단하며, 주소 확인 결과에 그 이유가 표시됩니다. Marinara 서버를 운영하는 사람이 환경 변수로 허용할 수 있습니다. 환경 변수는 서버가 시작할 때 읽어 들이는 설정입니다.

1. 서버의 `.env` 파일을 여세요. 일반 설치라면 Marinara 프로젝트 폴더에 있습니다. Docker와 Podman은 [서버 설정 참고 문서](../CONFIGURATION.md#edit-the-env-file)를 참고하세요.
2. 다음 줄을 추가하세요.

```
PROVIDER_LOCAL_URLS_ENABLED=true
```

3. 파일을 저장하고 Marinara 서버를 다시 시작하세요.
4. `http://192.168.1.50:11434/v1`처럼 다른 컴퓨터의 주소를 쓰세요.

Android에서는 이 설정을 따로 지정하지 않으면 기본적으로 켜져 있습니다.

## 판정에 모델 사용하기

같은 모델이 두 번째 사본을 불러오지 않고도 에이전트 활성화 확인 같은 판정 질문에 답할 수 있습니다. **Library → Connections**를 열고 **New connection**을 클릭한 다음 **Decision**(판단) 탭을 열고 **Own decision server**(자체 판단 서버)를 골라 같은 주소를 입력하세요. (클래식 레이아웃에서는 모델의 **⋯** 에 있는 **Use this model for decisions**(이 모델을 결정에 사용) 바로가기가 주소를 채워 줍니다.) [Decision 모델](decision-models.md#on-a-server-you-already-run)을 참고하세요.

<a id="requests-go-in-task-order"></a>

## 작업 순서에 따른 요청 처리

내 컴퓨터나 홈 네트워크의 서버에 대한 OpenAI 호환 연결은 Marinara의 요청을 한 번에 2개씩 받습니다. 처리 순서는 답변 전에 실행되는 에이전트, 답변, 답변과 함께 또는 답변 후에 실행되는 에이전트, 그 밖의 모든 작업입니다. 두 자리 중 하나는 답변용으로 비워 두므로, 트래커나 기억 보조 작업 때문에 답변이 뒤에서 기다리는 일이 없습니다.

서버가 동시에 처리하는 요청 수가 다르면(예: Ollama의 `OLLAMA_NUM_PARALLEL`, LM Studio나 KoboldCpp의 병렬 설정), 연결 카드의 **Key, address, balance**(키, 주소, 잔액)을 클릭해 **Edit connection**(연결 편집)을 열고 **More options**(추가 옵션)을 연 다음 **Parallel requests**(병렬 요청)을 같은 수로 설정하세요(비어 있으면 2로 표시됩니다). 2 이상이면 트래커와 백그라운드 작업이 답변을 위해 하나를 비워 둡니다. 1이면 Marinara가 요청을 한 번에 하나씩 보내므로 실행 중인 트래커가 끝날 때까지 답변이 기다릴 수 있습니다.

## Treat as local/custom endpoint 토글

**Edit model**에서 **Local / custom endpoint**(로컬/사용자 지정 엔드포인트) 아래에 **Treat as local/custom endpoint**(로컬/사용자 지정 엔드포인트로 취급) 토글이 있습니다. 기본값은 꺼짐입니다. 이 토글은 연결에 묶이지 않은 예전 모델에만 표시됩니다. 지금 추가하는 모델에는 표시되지 않습니다.

알려진 서비스가 아닌 프록시나 자체 호스팅 서버라면 켜세요. 켜면 Marinara가 항상 도구 호출을 시도하며, Professor Mari가 네이티브 도구 호출만 쓰는 대신 대체 도구 방식(JSON 도구 프로토콜)도 쓸 수 있게 됩니다. Professor Mari가 도구를 쓴 뒤 멈추거나, 서버가 OpenAI 호환이라고 하면서 도구 호출을 제대로 처리하지 못한다면 켜세요. 이 토글 없이도 모델이 잘 작동한다면 꺼 두세요.

## 로컬 모델 고급 사용자를 위한 설정

### 채팅 완성만 지원

Marinara는 모든 요청을 메시지 목록으로 서버의 채팅 완성 엔드포인트(`/v1/chat/completions`)에 보냅니다. 텍스트 완성 모드나 자체 instruct 템플릿은 없습니다. 서버가 채팅 템플릿으로 메시지를 모델의 프롬프트 형식으로 바꿉니다. 답변 형식이 잘못되면 서버의 템플릿을 수정하세요. 예를 들어 llama.cpp의 `--jinja`나 `--chat-template <name>`, 또는 LM Studio, KoboldCpp, TabbyAPI의 채팅 템플릿 설정을 사용하세요.

<a id="which-samplers-reach-which-server"></a>

### 서버별로 전달되는 샘플러

| Marinara의 설정 | 요청 키 | 참고 |
| --- | --- | --- |
| **Temperature**(온도), **Top P**, **Max Output Tokens**(최대 출력 토큰) | `temperature`, `top_p`, `max_tokens` | 모든 서버에 보냅니다. |
| **Frequency penalty**(빈도 패널티), **Presence penalty**(존재 패널티) | `frequency_penalty`, `presence_penalty` | 0이 아닐 때 보냅니다. |
| **Top K**, **Min P** | `top_k`, `min_p` | 0이 아닐 때 사용자 지정 엔드포인트에 보냅니다. |
| **Verbosity**(상세도) | `verbosity` | 모델 ID가 GPT-5 또는 GPT-6 모델일 때만 보냅니다. 다른 모델에는 보내지 않습니다. |
| **Stop sequences**(중지 시퀀스) | `stop` | **Advanced parameters**(고급 매개변수)에 한 줄에 하나씩 입력하세요. 줄바꿈은 `\n`으로 쓰세요. |
| **Samplers for your own server**(자체 서버용 샘플러) | 아래 참고 | 각 스위치를 켜기 전까지 꺼져 있습니다. |
| **Custom Parameters**(사용자 지정 매개변수) | 원하는 키 | 그 밖의 설정을 위한 원시 JSON입니다. |

내 컴퓨터, 네트워크 또는 인터넷(대여한 GPU나 터널)에 있는 자체 서버에서는 채팅의 **Advanced parameters** 또는 모델의 **Default chat parameters**(기본 채팅 파라미터)에 있는 **Advanced parameters**에 **Samplers for your own server**가 표시됩니다. OpenRouter, DeepSeek, Chutes 같은 알려진 온라인 서비스에서는 표시되지 않습니다. 여기에는 **Repetition penalty**(반복 페널티)(`repetition_penalty`), **Repetition penalty range**(반복 페널티 범위)(`repetition_penalty_range`), **DRY multiplier**(DRY 배수), **DRY base**(DRY 밑값), **DRY allowed length**(DRY 허용 길이)(`dry_multiplier`, `dry_base`, `dry_allowed_length`), **XTC threshold**(XTC 임계값)와 **XTC probability**(XTC 확률)(`xtc_threshold`, `xtc_probability`), **Typical P**(`typical_p`), **Mirostat mode**(Mirostat 모드), **tau**(Mirostat tau), **eta**(Mirostat eta)(`mirostat`, `mirostat_tau`, `mirostat_eta`), **Smoothing factor**(평활화 계수)(`smoothing_factor`)가 있습니다. 서버는 모르는 키를 무시하며, 일부 샘플러는 서버마다 이름이 다릅니다. llama.cpp는 `repeat_penalty`와 `repeat_last_n`, KoboldCpp는 `rep_pen`과 `rep_pen_range`, TabbyAPI와 text-generation-webui는 `mirostat_mode`를 받습니다. 이런 이름은 **Custom Parameters**에 넣으세요.

```json
{ "repeat_penalty": 1.1, "repeat_last_n": 256 }
```

DRY의 시퀀스 구분자는 목록이므로 **Custom Parameters**에 넣으세요.

```json
{ "dry_multiplier": 0.8, "dry_base": 1.75, "dry_allowed_length": 2, "dry_sequence_breakers": ["\n", ":", "\"", "*"] }
```

```json
{ "xtc_threshold": 0.1, "xtc_probability": 0.5 }
```

Ollama의 OpenAI 엔드포인트는 OpenAI 설정(temperature, top P, 페널티, stop, seed)만 받습니다. 다른 샘플러와 컨텍스트 크기는 Modelfile(`PARAMETER num_ctx 16384`)이나 `OLLAMA_CONTEXT_LENGTH`로 설정하세요.

전송한 내용을 보려면 답변의 **Peek prompt**(프롬프트 미리보기)를 여세요. 헤더에 요청의 모든 설정이 요청 키로 표시되며, **Copy request JSON**(요청 JSON 복사)은 요청 본문을 전송한 그대로 복사합니다.

### 프롬프트에 포함되는 내용

Peek prompt는 전송한 그대로 메시지를 보여 줍니다. 메시지에 포함된 다음 두 가지는 프리셋이 아닌 채팅 모드에서 비롯됩니다.

- **Conversation**(대화) 채팅에서는 각 메시지가 `[14:05] Mari: hi`처럼 시간과 발화자로 시작합니다. 이전 날짜의 메시지에는 날짜 줄이 붙으며, `<context>` 블록으로 현재 시간, 날짜, 온라인인 사람과 그들의 스케줄을 모델에 알려 줍니다. 모델이 시간을 인식하는 데 필요하므로 이를 끄는 설정은 없습니다. Roleplay 채팅은 둘 다 추가하지 않습니다.
- Roleplay와 Game에서는 프리셋이 섹션을 XML로 감쌀 때 에이전트의 트래커 값이 `<context>` 블록에 들어갑니다.

### 컨텍스트 크기

Marinara는 모델의 **Max context window**(최대 컨텍스트 크기)에 맞춰 프롬프트 크기를 조절하고, 오래된 메시지부터 버려 크기를 맞춥니다. 앱을 열 때마다 내 컴퓨터나 네트워크의 서버에 실행 중인 컨텍스트 크기를 묻고 그 값으로 채웁니다.

| 서버 | Marinara가 읽는 곳 |
| --- | --- |
| llama.cpp | `/props`(시작할 때 지정한 `-c`) |
| KoboldCpp | `/api/extra/true_max_context_length` |
| TabbyAPI | `/v1/model` (`max_seq_len`) |
| text-generation-webui | `/v1/internal/model/info` (`truncation_length`) |
| Ollama | 실행 중인 모델은 `/api/ps`, 그 외에는 모델의 Modelfile에 설정한 `num_ctx` |
| LM Studio | 불러온 모델의 `/api/v0/models` |
| vLLM 또는 다른 서버 | 위의 서버별 조회에서 응답이 없을 때 `/v1/models`(`max_model_len` 또는 `context_length`) |

**Max context window**에 직접 입력한 값은 앱이 바꾸지 않으며, 입력란 아래에 "Set by you"라고 표시됩니다. 서버에서 보고한 값에는 "Reported by your server when the app opened"라고 표시되고, 모델 목록에서 가져온 값에도 출처가 표시됩니다.

서버가 아무 값도 알려 주지 않으면 모델의 컨텍스트를 32K(32,768토큰)로 추정합니다. Connections 페이지에는 "32K context (assumed)"로 표시되며, 모델 편집기의 **Max context window** 아래에도 추정값임이 표시됩니다. 이 변경 전에 저장한 모델은 기존의 128K를 유지합니다(직접 입력한 값과 구별할 수 없어 이 값도 추정값으로 표시됩니다). 서버가 실제로 실행하는 크기로 설정하세요. 서버의 컨텍스트가 더 작으면 서버가 프롬프트를 직접 자르며, 흔히 앞부분부터 자르므로 오류 없이도 캐릭터 카드와 지침이 사라질 수 있습니다.

Professor Mari는 질문 앞에 약 15,000토큰(자신의 지침과 도구)을 보내므로 컨텍스트가 16K 이상인 모델이 필요합니다. 32K면 답변할 여유도 생깁니다.

<a id="thinking-models"></a>

### 추론 모델

Marinara는 모델의 추론이 `reasoning_content`, `<think>`, `<thinking>`, `<thought>` 태그 또는 Gemma의 채널 마커로 전달되면 **View model thoughts**(모델의 생각 보기) 안에 숨깁니다. 다른 래퍼는 **Advanced parameters**의 **Thinking tags**(추론 태그)에 추가하세요. **Reasoning Effort: Off**(추론 강도: 꺼짐)는 `reasoning_effort: "none"`과 `chat_template_kwargs: {"enable_thinking": false}`를 보내 Qwen 3와 비슷한 채팅 템플릿의 추론을 끕니다. 어디서 실행하든 추론 강도를 받는 일부 모델 계열(Kimi K3, OpenAI의 GPT-5 이상 등)을 제외하면 다른 단계는 자체 서버의 모델에 전송되지 않으므로, **Advanced parameters**에 Reasoning Effort가 전송되지 않는 것으로 표시됩니다.

<a id="marinara-in-docker"></a>

### Docker에서 Marinara 사용하기

Docker 컨테이너 안에서 `localhost`는 내 컴퓨터가 아닌 컨테이너 자체를 가리킵니다. Docker를 실행하는 컴퓨터의 모델 서버에 연결하려면 다음과 같이 하세요.

1. `http://host.docker.internal:11434/v1`을 사용하세요(서버의 포트로 바꾸세요). Linux에서는 먼저 `docker-compose.yml`의 서비스에 `extra_hosts: ["host.docker.internal:host-gateway"]`를 추가하세요.
2. `host.docker.internal`은 사설 주소이므로 [다른 컴퓨터의 서버에 연결하기](#reach-a-server-on-another-computer)에 따라 `PROVIDER_LOCAL_URLS_ENABLED=true`를 설정하세요.
3. 모델 서버가 루프백 외부의 연결도 받도록 설정하세요(예: `OLLAMA_HOST=0.0.0.0`, llama.cpp의 `--host 0.0.0.0`).

## 관련 가이드

- [AI 제공자에 연결하기](connecting-to-a-provider.md)
- [Sidecar 설정](local-model.md)
- [Decision 모델](decision-models.md)
- [서버 설정 참고 문서](../CONFIGURATION.md)
