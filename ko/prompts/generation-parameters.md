# 생성 파라미터

생성 파라미터는 **Temperature**(온도)와 **Max output tokens**(최대 출력 토큰)처럼 모델이 답변을 쓰는 방식을 조절하는 설정입니다. 프리셋과 연결이 기본값을 제공하며, **Chat settings**(채팅 설정)의 **Advanced parameters**(고급 매개변수) 섹션에서 채팅 하나에 한해 덮어쓸 수 있습니다. 평범한 채팅과 롤플레이에는 기본값이 잘 맞으므로, 특정한 문제를 해결할 때만 바꾸세요.

## 찾는 위치

| 항목 | 위치 |
| --- | --- |
| 프리셋의 시작 값 | **Presets**(프리셋)에서 프리셋을 열고 **Parameters**(파라미터) 탭 |
| 모델에 저장된 값 | **Library → Connections**(라이브러리 → 연결)에서 모델을 열고 **Parameters**(파라미터) 아래의 **Default chat parameters**(기본 채팅 파라미터) 섹션에서 **Use custom defaults for this model**(이 연결에 사용자 지정 기본값 사용)을 켜기 |
| 채팅 하나의 덮어쓰기 | **Chat settings**의 **Advanced parameters** 섹션 |

프리셋은 컨텍스트나 출력 토큰 한도를 설정하지 않습니다. 컨텍스트 창은 **Connections**에서, 출력 한도는 **Connections**나 **Advanced parameters**에서 설정하세요. 이전 프리셋 파일도 계속 불러올 수 있지만, 저장된 토큰 한도는 무시됩니다. 기본 제공 **Marinara's Universal Preset**(Marinara 범용 프리셋)은 생성 파라미터를 제공하지 않습니다.

채팅 하나의 파라미터를 덮어쓰려면 다음과 같이 하세요.

1. 채팅을 여세요.
2. **Chat settings**(채팅 설정)를 여세요.
3. **Advanced parameters**를 찾아 클릭해서 펼치세요. 휴대폰이나 태블릿에서는 **All settings**(모든 설정)를 탭한 다음 **Advanced parameters**를 탭하면 별도 페이지로 열립니다.
4. **Temperature** 같은 파라미터를 찾아 새 값을 입력하세요.
5. 이름 옆의 작은 스위치를 확인하세요. 꺼져 있으면 켜세요. 스위치가 꺼진 파라미터는 전송되지 않으므로 값을 바꿔도 아무 효과가 없습니다([전송 스위치](#the-send-switch) 참고).

섹션 제목 옆의 **?** 에서 설명을 볼 수 있습니다. 변경 사항은 이 채팅에만 적용되고, 각 파라미터 아래의 **In use**(사용 중) 줄은 최종적으로 적용되는 값을 보여 줍니다([기본값이 겹치고 덮어써지는 방식](#how-defaults-layer-and-override) 참고). Top A 같은 추가 숫자형 파라미터는 **Settings**, **Advanced**, **Custom request parameters**(사용자 지정 요청 매개변수) 순서로 열어 추가하세요([사용자 지정 요청 파라미터](#custom-request-parameters) 참고). 채팅 모델이 사용하지 않는 설정은 숨겨집니다([일부 파라미터를 무시하는 모델도 있습니다](#some-models-ignore-some-parameters) 참고). **Advanced parameters**는 Conversation(대화), Roleplay(롤플레이), Game(게임) 채팅에서 쓸 수 있습니다.

## 파라미터별 쉬운 설명

숫자 파라미터마다 입력란이 있으며, **Min P**를 제외하면 전송 스위치도 있습니다(아래 참고).

| 파라미터 | 하는 일 | 범위 |
| --- | --- | --- |
| **Temperature** | 무작위성입니다. 낮을수록 초점이 맞고 예측 가능해집니다. 높을수록 창의적이 됩니다. 1 근처가 흔히 쓰는 중간값입니다. | 0에서 2 |
| **Max output tokens** | 모델에 한 턴에 요청할 가장 긴 답변입니다. 토큰은 글을 잘게 나눈 조각입니다. 답변이 잘리면 올리세요. 모델 페이지의 Model 섹션에 있는 **Max output tokens (ceiling)**(최대 출력 토큰, 상한)이 상한을 정합니다. | 정해진 상한 없음 |
| **Top P** | 모델은 확률이 가장 높은 단어들 중에서, 그 확률의 합이 이 값에 이를 때까지의 후보만 놓고 고릅니다. 1이면 모든 단어를 고려합니다. | 0에서 1 |
| **Top K** | 각 단계에서 확률이 가장 높은 몇 개의 단어로 후보를 제한합니다. 0이면 꺼집니다. 이 설정을 무시하는 서비스가 많습니다. | 0에서 500 |
| **Min P** | 가장 가능성이 높은 단어의 확률에 이 비율을 곱한 값보다 가능성이 낮은 단어는 제외합니다. 0이면 끕니다. 내장 모델과 llama.cpp나 KoboldCpp 같은 사용자 지정 엔드포인트에만 전송합니다. | 0에서 1 |
| **Frequency penalty**(빈도 페널티) | 이미 많이 나온 단어일수록 더 강하게 억제합니다. 양수 값은 같은 단어의 반복을 줄입니다. | -2에서 2 |
| **Presence penalty**(존재 페널티) | 한 번이라도 나온 단어를 억제합니다. 양수 값은 새로운 화제로 옮겨 가게 합니다. | -2에서 2 |

**Frequency penalty**와 **Presence penalty**를 반복 페널티라고 합니다.

**Reasoning effort**(추론 강도)는 사고가 가능한 모델에게 답하기 전에 얼마나 추론할지 알려 줍니다. 사고가 가능한 모델이란 먼저 감춰진 단계에서 문제를 풀어 보는 모델입니다. 선택지는 **Off**(꺼짐), **Low**(낮음), **Medium**(중간), **High**(높음), **Extra high**(매우 높음), **Maximum**(최대)입니다. Gemini Helium에는 **Minimal**(최소)도 있습니다. 고른 단계를 모델이 지원하지 않으면 Marinara가 지원하는 가장 가까운 단계를 보냅니다. 모델을 고르면 버튼 이름이 그 모델이 받는 단계에 맞춰 바뀌므로, **Maximum**이 **Max**(최대), **Extra high**, **High**로 보일 수 있습니다. OpenRouter, NanoGPT, Mistral은 모델 목록에 각 모델의 단계를 제공하며, 버튼은 그 목록을 따릅니다.

- 전송 스위치가 켜져 있으면, 모델이 사고 끄기를 지원한다고 알려진 경우 **Off**는 서비스에 사고를 끄도록 요청합니다. 일부 모델은 사고를 끌 수 없어 여전히 추론을 돌려줄 수 있습니다. 사고가 반드시 없어야 한다면 추론 모델이 아닌 모델을 고르세요.
- 전송 스위치가 꺼져 있으면 추론에 관한 설정을 보내지 않고, 서비스가 자체 기본값을 씁니다.

Mistral 5, Kimi K3, MiniMax M4처럼 항상 추론하는 모델도 있습니다. 이 모델에는 **Off** 버튼이 없으며, 이전에 **Off**로 저장했다면 Marinara는 **Low**를 보냅니다. **Temperature**와 **Top P**는 고정되어 있어 패널에 표시되지 않습니다. MiniMax M4는 단계를 받지 않으면 **Max**로 추론합니다.

**Verbosity**(상세도)는 답변의 길이와 자세함을 정합니다. 선택지는 **None**, **Low**, **Medium**, **High**입니다. 이 설정을 쓰는 모델은 일부뿐입니다.

## 조정 요령

무엇이 효과가 있었는지 알 수 있도록 한 번에 하나씩만 바꾸세요. 이것은 경험에서 나온 요령이며, 모델마다 다릅니다.

| 문제 | 시도해 볼 것 |
| --- | --- |
| 답변이 딱딱하거나 반복적입니다 | **Temperature**를 1.1에서 1.3 사이로 조금 올리세요. |
| 답변이 두서없거나 주제에서 벗어납니다 | **Temperature**를 0.7에서 0.9 사이로 낮추세요. |
| 답변이 잘립니다 | **Max output tokens**를 올리세요. |
| 캐릭터가 같은 표현을 반복합니다 | **Frequency penalty**나 **Presence penalty**를 0.3에서 0.6 사이로 조금 올리세요. |

어떤 메시지에 어떤 파라미터가 전송되었는지 보려면 **Peek prompt**(프롬프트 미리보기)를 쓰세요. 채팅 완성 서비스(OpenAI 호환 서버, OpenAI, OpenRouter 등)의 답변에서는 헤더에 요청에 담긴 모든 설정이 요청 키별로 표시되며, **Copy request JSON**(요청 JSON 복사)은 전송된 그대로 요청 본문 전체를 복사합니다. 다른 서비스에서는 모델, temperature, 최대 토큰, 추론 강도 등을 보여 줍니다.

<a id="the-send-switch"></a>

## 전송 스위치

**Min P**를 제외한 모든 숫자 파라미터와 **Reasoning effort**, **Verbosity**에는 이름 옆에 작은 스위치가 있습니다. 글자 라벨은 없습니다. 마우스를 올리면 "This parameter is sent to the model" 또는 "This parameter is not sent to the model."이 표시됩니다.

- 켜짐: Marinara가 요청에 파라미터를 포함합니다.
- 꺼짐: Marinara가 파라미터를 빼고, 서비스가 자체 기본값을 씁니다. 0이나 1 같은 값을 지정하는 것과는 다릅니다. 값을 지정하면 무엇을 쓸지 서비스에 여전히 알려 주는 셈입니다. **Min P**에는 스위치가 없습니다. 0이면 아무것도 보내지 않고, 더 큰 값은 이를 받는 서비스에 전송됩니다(위 표 참고).

서비스가 두 설정을 함께 쓸 수 없다고 할 때(하나를 끄세요), 또는 오류가 어떤 파라미터를 받을 수 없다고 하거나(끄세요) 반드시 필요하다고 할 때(켜세요) 이 스위치를 쓰세요.

스위치를 바꾸기 전까지 채팅은 연결과 프리셋의 스위치를 따릅니다. 채팅 자체의 **Advanced parameters**에서 설정한 숫자(Temperature, Max Output Tokens, Top P, Top K, Min P, Frequency penalty, Presence penalty)는 모델 자체의 스위치가 꺼져 있어도 전송되며, 채팅을 다른 모델로 바꿔도 계속 전송됩니다. 전송을 멈추려면 채팅에서 해당 스위치를 끄세요. 저장된 기본값이 없는 계정은 모델이 받는 모든 설정을 전송합니다. **Temperature**, **Top P**, **Max output tokens**, **Reasoning effort**를 보내고, **Top K**, **Min P**, **Frequency**, **Presence**는 0이 아닐 때 보냅니다. 저장된 기본값이 없는 모델에서 **Use custom defaults for this model**을 켜면 각 설정은 현재 전송 상태로 시작합니다. 전송 스위치가 켜져 있으면 사용 중인 값을, 그렇지 않으면 꺼짐을 표시합니다. 따라서 설정을 바꾸기 전에는 이 옵션을 켜도 전송 내용이 바뀌지 않습니다.

**In use** 줄("In use: 0.95 · from preset")은 실제 전송 내용을 따르며 값의 출처가 프리셋, 연결, 이 채팅, 내장 기본값 중 무엇인지 알려 줍니다. 휴대폰이나 태블릿의 채팅 설정 페이지를 포함한 모든 기기에 표시됩니다. 예를 들어 자체 서버의 사용자 지정 엔드포인트는 일부 모델 계열에만 Reasoning Effort 단계를 보내므로, 다른 모델에서는 **not sent**(전송되지 않음)로 표시됩니다(**Off**는 계속 전송됩니다. [로컬 또는 자체 호스팅 모델 연결하기](../connections/local-self-hosted.md#thinking-models) 참고).

## 기본값

아래 값은 편집기에 표시되는 값이며, 항상 그대로 전송되는 것은 아닙니다. 프리셋이 없으면 모델과 채팅의 덮어쓰기를 적용하기 전에 출력 4096토큰으로 생성을 시작합니다. **In use** 줄에는 최종적으로 결정된 값이 표시됩니다. 아래의 "전송 여부"는 저장된 기본값이 없는 계정을 기준으로 합니다([전송 스위치](#the-send-switch) 참고).

| 파라미터 | 시작 값 | 전송 여부 |
| --- | --- | --- |
| Temperature | 1 | 예 |
| Max Output Tokens | 4096이며, Roleplay 설정 페이지와 모델의 **Default chat parameters**에서도 같습니다. | 예: 모델이나 채팅에 다른 값을 저장하지 않으면 4096 |
| Top P | 1 | 예 |
| Top K | 0(꺼짐) | 0이 아닐 때만 |
| Min P | 0(꺼짐) | 0이 아닐 때만, 내장 모델과 사용자 지정 엔드포인트에만 |
| Min P | 0(꺼짐) | 아니요. 0보다 큰 값은 Min P를 지원하는 곳에 전송됩니다. |
| Frequency | 0 | 0이 아닐 때만 |
| Presence | 0 | 0이 아닐 때만 |
| Reasoning Effort | Maximum, 모델이 받는 가장 높은 단계로 표시됨(주로 **High**) | 모델이 받는 경우 |
| Verbosity | High | 모델이 받는 경우. 사용자 지정 또는 자체 호스팅 엔드포인트에는 모델 ID가 GPT-5나 GPT-6일 때만 전송합니다. |

전송 스위치가 꺼져 있어도 값은 입력란에 그대로 보입니다. 스위치를 켜기 전에는 전송되지 않습니다.

## 프리필과 추론 태그

**Assistant prefill**(어시스턴트 프리필)은 AI 답변의 맨 앞에 덧붙이는 선택 사항 텍스트입니다. 모델이 지원하지 않는다면 비워 두세요.

- 프리필은 가장 마지막에 전송됩니다. 내 메시지와 그 뒤에 오는 모든 지시보다도 뒤입니다.
- 채팅이 AI 답변으로 끝나고 **Post-processing messages**(메시지 후처리)가 **Merge same-role messages**이면, 프리필은 그 답변의 끝에 덧붙습니다.
- 일부 모델은 AI 자신의 말로 끝나는 프롬프트를 거부합니다. 어떤 모델을 쓰든 **Claude (Subscription)** 도 여기에 해당합니다. 이런 모델에서는 Marinara가 프리필을 AI의 마지막 답변 맨 앞에 대신 덧붙이므로, 새 답변은 프리필로 시작하지 않습니다.
- 아직 AI 답변이 없는 채팅에서는 프리필이 맨 끝에 내 메시지로 전송됩니다.

**Assistant reasoning prefill**(어시스턴트 추론 프리필)은 화면에 보이는 답변보다 앞서, AI 추론의 맨 앞에 덧붙이는 선택 사항인 숨겨진 텍스트입니다. Kimi K3처럼 별도의 추론 프리필을 지원하는 모델에만 쓰세요. **Assistant prefill**과 함께 쓸 수 있습니다.

**Thinking tags**(추론 태그)는 모델이 일반 텍스트 안에서 감춰진 추론을 어떻게 표시하는지 Marinara에 알려 주어, 그 추론을 **View model thoughts**(모델의 생각 보기) 뒤에 숨길 수 있게 합니다. 한 줄에 감싸개 하나씩 적고, 가운데에 숨겨진 텍스트가 들어갈 자리를 두세요. think, thinking, thought, 파이프, 채널, 대괄호 쌍처럼 흔한 감싸개는 이미 인식합니다. 특이한 감싸개를 쓸 때만 필요합니다.

## Custom Parameters

**Custom parameters**(사용자 지정 매개변수)를 쓰면 Marinara에 입력란이 없는 설정을 그대로 넣을 수 있습니다. JSON 객체를 입력하면 Marinara가 요청에 합쳐 줍니다.

- 연결 기본값으로 저장하면 그 연결을 쓰는 모든 텍스트 생성에 전송됩니다. Conversation, Roleplay, Game, Noodle, 요약, 에이전트, 설치한 에이전트 패키지가 모두 포함됩니다. 내 컴퓨터에서 돌아가는 사용자 지정 엔드포인트도 마찬가지입니다.
- 채팅별 Custom Parameters는 그 채팅에만 더해지며, 같은 키가 있으면 연결 값을 덮어씁니다.
- 키를 잘못 쓰면 서비스가 요청을 거부할 수 있습니다. `true`, `false`, `null`은 소문자로 쓰세요. 서비스의 가이드가 키를 넣으라고 안내하지 않는 한 비워 두세요.

<a id="custom-request-parameters"></a>

## 사용자 지정 요청 파라미터

**Settings → Advanced → Custom request parameters**(설정 → 고급 → 사용자 지정 요청 매개변수)에서는 Top A나 시드처럼 Marinara에 필드가 없는 숫자형 설정을 추가합니다. 각 설정에는 **Name**(이름), **Request key**(요청 키)(서비스가 요구하는 정확한 키, 예: `top_a`), **Minimum value**(최솟값), **Maximum value**(최댓값)가 있으며 툴팁은 선택 사항입니다. 추가하면 모든 채팅의 **Advanced parameters**와 각 모델의 **Default chat parameters**에 표시되고, 전송 스위치는 꺼진 상태로 시작합니다. `temperature`나 `stop`처럼 Marinara가 이미 직접 보내는 키는 추가할 수 없습니다.

사용자 지정 엔드포인트와 내 컴퓨터나 네트워크의 서버에는 **Samplers for your own server**(자체 서버용 샘플러)도 표시됩니다. 반복 페널티와 범위, DRY, XTC, Typical P, Mirostat, 평활화 계수가 있으며, 각각 직접 켜기 전까지는 꺼져 있습니다. 요청 키는 [서버별로 전달되는 샘플러](../connections/local-self-hosted.md#which-samplers-reach-which-server)를 참고하세요.

## 중지 시퀀스

**Advanced parameters**의 **Stop sequences**(중지 시퀀스)는 모델이 그중 하나를 쓰는 즉시 답변을 끝냅니다. 한 줄에 하나씩 쓰고 줄바꿈은 `\n`으로 표시하세요. `\nUser:`는 "User:"로 시작하는 새 줄 앞에서 멈춥니다. 채팅이나 연결에서 자체 값을 설정하기 전까지는 프리셋의 중지 시퀀스를 적용합니다. 에이전트는 사용하지 않습니다.

## Service Tier

**Service tier**(서비스 티어)는 채팅의 연결이 OpenRouter나 NanoGPT를 쓸 때만 나타납니다. 서비스가 요청을 어떤 경로로 처리할지 고릅니다. **Default**(기본값)는 티어를 보내지 않습니다. **Flex**는 더 저렴하지만 느릴 수 있습니다. **Priority**는 더 빠르지만 비용이 더 들 수 있습니다.

## Save as connection default

**Advanced parameters**(고급 매개변수) 맨 아래의 **Save as connection default**(연결 기본값으로 저장)은 현재 값을 연결에 저장합니다. 그 뒤로 그 연결을 쓰는 새 채팅은 이 값에서 시작합니다. 이 버튼은 저장된 일반 연결에서 채팅이 자체 모델을 쓰는 경우에만 나타납니다. 채팅이 **Same as Main**을 쓰는 경우(대신 **Connections**에서 Main 모델의 기본값을 설정하세요), 무작위 풀, 내장 모델에서는 보이지 않습니다.

**Reset to defaults**(기본값으로 초기화)는 채팅별 변경을 모두 지우고 채팅을 상속된 설정으로 되돌립니다. 상속된 전송 스위치는 선택한 연결을 따릅니다. 직접 바꾼 전송 스위치는 초기화할 때까지 채팅별 덮어쓰기로 남습니다.

<a id="how-defaults-layer-and-override"></a>

## 기본값이 겹치고 덮어쓰이는 순서

Marinara는 각 파라미터를 다음 목록 순서로 결정합니다. 뒤의 항목이 앞의 항목을 덮어씁니다.

1. 프리셋의 **Parameters**. 프리셋을 쓰지 않으면 내장 기본값입니다. 프리셋은 출력 한도를 설정할 수 없으므로 출력은 4096토큰에서 시작합니다. Roleplay에서는 연결의 프리셋 덮어쓰기가 채팅에서 선택한 프리셋보다 우선합니다.
2. 모델의 **Default chat parameters**.
3. 이 채팅의 **Advanced parameters**.
4. 출력 한도. Game은 모델의 알려진 출력 한도를 적용하고, 연결의 **Max output tokens (ceiling)** 은 모든 모드에서 요청을 제한합니다. 사용 가능한 컨텍스트에 따라 예산이 더 줄어들 수 있습니다.

파라미터 옆의 **In use**(사용 중) 줄에는 실제로 쓰이는 값과 그 값이 나온 계층이 표시됩니다. 예를 들어 **사용 중: 16384 · 이 채팅** 또는 **사용 중: 4096 · output token cap**으로 표시됩니다. 전송 스위치를 끄면 **not sent**(전송되지 않음)이라고 표시됩니다. 연결에 설정된 Max Output Tokens가 필드의 값보다 낮으면 **Capped by connection (400)** 으로 표시되며, 연결의 값이 함께 나옵니다. Top K, Min P와 두 페널티는 0일 때 요청에서 빠지므로 **Sent: 꺼짐(0)** 입니다. 그래도 서비스는 파라미터를 요구하거나 지원하지 않는 값을 조정할 수 있습니다. Custom Parameters와 컨텍스트 맞춤 과정에서 최종 요청이 바뀔 수도 있습니다. 채팅 파라미터를 초기화하면 이 채팅의 덮어쓰기(3번 항목)만 지워집니다. 그러면 값은 모델의 **Default chat parameters**가 설정되어 있으면 거기서, 아니면 프리셋에서 옵니다. 출력 한도(4번 항목)는 그 뒤에도 적용됩니다.

어떤 모드도 자체 값을 추가로 덮어쓰지 않습니다. [장면](../roleplay/scenes.md)도 다른 Roleplay 채팅처럼 이 계층을 따릅니다. Game은 저장된 연결 및 채팅 파라미터를 쓰며, 샘플링, 추론, 최소 출력 크기를 강제하지 않습니다.

<a id="some-models-ignore-some-parameters"></a>

## 일부 파라미터를 무시하는 모델도 있습니다

모든 모델이 모든 파라미터를 받아들이지는 않습니다. 어떤 모델이 설정을 무시하거나 거부한다는 사실을 Marinara가 알고 있으면 그 설정을 요청에서 빼고 컨트롤도 숨깁니다. 그래서 **Advanced parameters**와 모델의 **Default chat parameters**에는 모델이 실제로 받는 설정만 표시됩니다. temperature 같은 샘플링 설정을 거부하는 추론 모델에서 흔한 일입니다. 예를 들어 Gemini 3와 Gemini 4 모델은 **Temperature**, **Top P**, **Top K**, **Frequency**, **Presence**를 받지 않습니다. 모델 목록이 내장된 제공자에서 Marinara가 모르는 모델을 쓰면 **Max output tokens**와 Custom Parameters만 전송됩니다.

모델 자체가 받아들이는 설정이라도 서비스에서 차단할 수 있습니다. OpenRouter는 각 모델이 받아들이는 설정을 알려 주고, Marinara는 나머지를 숨깁니다. 다른 서비스는 요청을 거부할 때만 이를 알려 줍니다. 거부 사유에 이런 설정 중 하나가 명시되면 Marinara는 그 설정을 빼고 메시지를 다시 보내 답변을 받을 수 있게 합니다. 그때부터 해당 서비스와 모델에는 그 설정을 보내지 않습니다. 해당 컨트롤도 다른 컨트롤처럼 숨겨집니다. Marinara는 이를 30일 동안 기억합니다. Custom Parameters에 직접 추가한 설정은 항상 작성한 그대로 전송됩니다.

숨겨진 컨트롤도 보려면 **지원되지 않는 파라미터 표시**를 클릭하세요. 각 컨트롤에는 **이 모델로 전송되지 않음**이 표시되며, 이 모델이 답하는 동안에는 값을 바꿔도 아무 효과가 없습니다.

목록은 채팅에서 답할 모델에 따라 달라집니다.

- 자체 모델이 있는 채팅은 그 모델을 사용합니다. 연결의 모델 목록에서 이 채팅에만 쓰도록 고른 모델도 포함됩니다.
- 자체 모델이 없는 채팅은 Main 모델로 답하므로 Main의 설정을 표시합니다. Advanced parameters에도 이 사실이 안내됩니다("이 채팅에는 자체 모델이 없으므로 Main 모델인…").
- **Shuffle**로 설정된 채팅은 답변마다 다른 모델이 응답할 수 있으므로 모든 설정을 표시합니다. 각 모델은 자신이 사용하지 않는 설정을 무시합니다.

매번 답하는 모델이 바뀌는 자동 라우팅 모델을 쓰면 파라미터가 턴마다 다르게 동작할 수 있습니다. 동작을 일정하게 유지하려면 모델 하나를 고정하세요.

<a id="parameters-for-agents"></a>

## 에이전트용 파라미터

에이전트 호출은 실행에 쓰는 모델에 저장된 **Default chat parameters**를 따릅니다. 에이전트 자체 모델, **Agents**(에이전트) 작업에 지정한 모델, 채팅의 모델 순으로 사용합니다. 전송 스위치와 모델 한도는 채팅 답변과 똑같이 적용됩니다. 아래 규칙은 에이전트가 채팅의 **Advanced parameters**를 언제 사용하는지 설명합니다.

Roleplay에서는 채팅의 **Reasoning effort**와 전송 스위치가 Illustrator의 **Prompt model**(프롬프트 모델)에도 적용됩니다. 채팅에서 이 설정을 지정하면 자동 삽화, 내레이터 명령, 수동 삽화가 해당 설정을 사용합니다. 대체 모델에 자체 추론 강도가 저장되어 있으면 그 값을 사용합니다.

- **에이전트에 전송하는 설정:** Temperature, Top P, Top K, Frequency, Presence, Reasoning Effort, Verbosity, Service Tier, Custom Parameters, 사용자 지정 헤더, 그리고 **Settings**(설정), **Advanced**(고급), **Custom request parameters** 순서로 열어 추가한 추가 파라미터(Top A나 시드 등)입니다. 전송 스위치가 꺼진 파라미터는 전송하지 않습니다.
- **에이전트에 전송하지 않는 설정:** Max Output Tokens, 정지 시퀀스, 프리필, Thinking Tags와 그 밖의 프롬프트 형식 설정입니다. 각 에이전트는 자신의 **Max output tokens**를 유지합니다.
- **Temperature:** 에이전트는 연결의 온도를 쓰며, 저장된 값이 없으면 0.7을 씁니다. Beholder는 항상 0을 쓰고, Illustrator의 프롬프트 작성기는 자체 값을 씁니다. 채팅 답변 중에는 채팅 연결을 쓰는 에이전트가 채팅에서 결정된 온도와 전송 스위치를 따릅니다. 재시도에는 연결에 저장된 값을 씁니다.
- **Reasoning effort:** 전송 스위치를 켜면 고른 단계나 **Off**가 그 연결에서 이 설정을 받는 모델을 쓰는 모든 에이전트에 적용됩니다. **Use custom defaults for this model**은 이 스위치를 현재 전송 상태로 시작합니다. 높은 단계는 에이전트의 속도를 늦추고 비용을 늘리므로, 사고를 줄이려면 더 낮은 단계를 고르거나 스위치를 꺼 두세요. 저장된 단계가 없으면 JSON으로 답하는 에이전트는 사고를 끄도록 요청하고, 다른 에이전트는 모델 기본값을 그대로 둡니다. Gemini 4 Argon과 Carbon은 사고를 끌 수 없으므로 Google AI Studio와 Vertex에서는 해당 에이전트가 대신 **Medium**을 전송하고, Gemini 4 Hydrogen, Gemini 4 Neon, Gemini Helium의 에이전트는 **High**를 전송합니다.
- **추론용 추가 공간:** 연결에 Reasoning Effort가 저장되어 있거나 모델이 Gemini 4 Argon, Carbon, Hydrogen, Neon 또는 Gemini Helium이면, Marinara는 연결의 출력 상한, 모델 한도, 남은 컨텍스트 범위 안에서 에이전트의 **Max output tokens**(최대 출력 토큰)에 추론용 공간을 더합니다. 사용자 지정 엔드포인트는 단계를 전송하지 않을 때도 이 여유를 받습니다.

설치한 에이전트 패키지도 같은 연결 값을 따릅니다. 연결이 저장하고 전송하는 값은 패키지가 요청한 값을 대신하며, 설정하지 않은 항목은 패키지 자체 설정을 유지합니다. 연결에서 꺼 둔 **Reasoning effort**나 **Max output tokens**는 패키지가 요청해도 전송하지 않습니다. Temperature와 Verbosity는 꺼진 상태로 시작하므로 패키지 자체 값이 유지됩니다.

장면 계획과 **End scene**(장면 끝내기)이 쓰는 요약도 같은 방식으로 모델에 저장된 값을 따릅니다. 계획은 모델에 더 큰 값이 저장되어 있지 않으면 자체 출력 한도인 16384토큰을 유지하므로, 저장된 **Max output tokens**가 작아도 계획이 짧게 잘리지 않습니다.

## 채팅 기록 제한

이 **Advanced parameters** 설정은 각 프롬프트에 채팅 기록을 얼마나 넣을지 정합니다. 모델에 파라미터로 전송되지는 않습니다.

### 컨텍스트 메시지 제한

**Limit context messages**(메시지 컨텍스트 제한)는 채팅 전체 대신 마지막 N개의 메시지만 보냅니다. **컨텍스트 메시지 제한**(컨텍스트 메시지 제한)이라는 라벨로도 표시됩니다. 기본값은 꺼짐입니다. 켜면 개수가 50에서 시작하고, 1에서 9999까지 지정할 수 있습니다. 숫자가 작을수록 비용이 낮아지고 속도가 빨라지지만, AI가 기억하는 내용도 줄어듭니다. 켜면 단계를 이미 정하지 않은 경우 **Drop old messages in steps**(오래된 메시지 단계별 제거)도 10으로 켭니다. 답장마다 하나를 빼면 프롬프트 캐시가 기록을 재사용하지 못하기 때문입니다.

**Advanced memory recall**(고급 기억 회상)을 켠 Roleplay 채팅에서는 이 제한을 쓰지 않습니다. Advanced Memory Recall은 **Maximum allowed context before compression (tokens)**(압축 전 최대 허용 컨텍스트)로 보낼 기록의 양을 정합니다. 보내는 기록을 줄이려면 **Chat settings → Memory recall**(채팅 설정 → 기억 회상)에서 그 설정을 낮추세요. [Advanced Memory Recall](../agents/advanced-memory.md)를 참고하세요.

<a id="drop-old-messages-in-steps"></a>

### 오래된 메시지를 묶어서 제외하기

**Drop old messages in steps**는 기본 꺼짐입니다. 켜면 응답마다 하나씩 제외하는 대신 지정한 수만큼 오래된 메시지를 프롬프트에서 한꺼번에 제외합니다. 초기값 10, 범위 2~100입니다.

이 설정이 없으면 긴 채팅이 한도에 도달한 뒤 응답할 때마다 가장 오래된 메시지를 제외합니다. 그러면 기록의 시작 부분이 매 턴 바뀌어 프롬프트 캐싱이 기록을 재사용할 수 없습니다. 묶음 크기가 10이면 새 메시지가 약 10개 쌓일 때까지 기록의 시작 부분을 그대로 유지하다가 한 번에 10개를 제외합니다. 대부분의 응답은 캐시된 기록을 재사용하고, 약 10번 중 한 번의 응답이 캐시를 새로 씁니다. 프롬프트의 나머지 부분은 [프롬프트 캐싱을 위한 섹션 순서 정하기](presets.md#order-sections-for-prompt-caching)를 참고하세요.

오래된 메시지를 자르는 모든 곳에 적용합니다.

- **Limit context messages**.
- 프롬프트가 넘칠 때 연결의 컨텍스트 크기.
- 프리셋 Chat History의 **최대 메시지 수**.
- **Hide summarised messages**(요약된 메시지 숨기기)가 켜져 있을 때 요약된 메시지. 이때는 요약 자체가 묶음의 단위입니다. 요약된 메시지는 새 요약이 저장되는 턴에만 Chat History에서 제거됩니다. 그 턴에는 Past Events도 바뀝니다. 요약과 다음 요약 사이에는 기록의 시작 지점이 그대로 유지됩니다.

대신 단계 직후에는 들어갈 수 있는 수보다 최대 단계 수만큼 적은 옛 메시지를 봅니다. 단계가 **Limit context messages**의 절반보다 크면 한도의 절반으로 처리하므로 메시지가 몇 개만 남는 일은 없습니다. Advanced Memory Recall은 장면으로 기록 크기를 정하므로 켜면 이 설정이 숨겨집니다.

자동 요약이 요약된 메시지를 숨기면 **Limit context messages**를 다음 합계 이상으로 두세요. **Recent message tail**(유지할 최근 메시지 수), 요약의 **Every**(매) 횟수, **Read behind**(이전 내용 읽기)의 답변 하나당 메시지 두 개, 답변할 메시지 하나, 단계 수입니다. 유지 수 10, Every 5, Read behind 1, 단계 10이면 28입니다. 더 낮으면 요약 사이에도 메시지를 빼며 매번 캐시를 다시 씁니다. Advanced parameters가 한도가 낮을 때 필요한 수를 표시합니다.

**Memory recall**이 켜져 있으면 메시지가 한도를 벗어날 때 회상용으로 저장됩니다. 단계적 제외를 켜면 한 단계 먼저 저장하므로 단계 때문에 일찍 제외된 메시지도 회상할 수 있습니다.

### Exclude past reasoning

**Exclude past reasoning**(과거 추론 제외)은 기본적으로 켜져 있습니다. 이전 턴에 저장된 추론을 새 프롬프트에서 뺍니다. 예전 추론을 모델에 다시 넣어야 할 분명한 이유가 없다면 켜 두세요.

이 옵션을 끄면 **Past reasoning blocks**(이전 추론 블록)가 표시됩니다. 기본값은 1이며, 사용 가능한 가장 최근 추론 블록 하나를 유지합니다. 0이면 사용 가능한 모든 블록을 포함합니다. 저장된 생각이 삭제되지는 않으며, 현재 연결이 지원하는 추론만 다시 보낼 수 있습니다.

## Image captioning

**Image captioning**(이미지 캡셔닝)을 켜면 Marinara가 이미지를 보내는 대신 다른 모델로 첨부된 이미지를 하나씩 글로 설명합니다. 이미지를 볼 수 없는 모델에 쓰세요. 기본값은 꺼짐입니다.

1. **Advanced parameters**에서 **Image captioning**을 켜세요.
2. **Captioning model**(캡션 연결) 드롭다운에서 모델을 고르세요.
3. 필요하면 이미지마다 함께 보내는 지시인 **Captioning prompt**(캡션 프롬프트)를 고치세요. 초기화 버튼을 누르거나 입력란을 비우면 엔진 전체의 이미지 판독 프롬프트로 돌아갑니다. 프롬프트는 이 채팅에만 저장되며, **Save as connection default**(연결 기본값으로 저장)로는 복사되지 않습니다.

스위치가 꺼져 있어도 **Library › Connections**(라이브러리 › 연결)에 **Image reading**(이미지 판독) 모델이 설정되어 있으면 입력란이 표시됩니다. 이때 채팅 자체 모델이 이미지를 볼 수 없을 때마다 해당 모델이 이 채팅의 이미지를 설명합니다.

### 판독 모델에 요청하는 내용

**Library › Connections**에서 **Defaults**(기본값)의 **Image reading**을 열고 모델 목록 아래의 **Image reading settings**(이미지 판독 설정)를 고르세요. 다음 설정은 모든 채팅에 적용됩니다.

- **Instructions**(지침): 모든 이미지와 함께 보내는 시스템 프롬프트입니다. 채팅 자체의 **Captioning prompt**가 이를 대신합니다.
- **Request**(요청): 각 이미지와 함께 보내는 메시지입니다. `{{filename}}`은 이미지 파일 이름으로 바뀝니다.
- **Answer length (tokens)**(답변 길이, 토큰): 기본값은 700입니다. 사고 모델은 이 길이의 일부를 사고에 쓰므로 설명이 비어 있거나 잘려 오면 길이를 늘리거나 사고를 끄세요. 모델의 **Max output tokens**(최대 출력 토큰) 한도는 계속 적용됩니다.
- **Temperature**: 기본값은 0.2입니다.

**Instructions**와 **Request**에는 내장 텍스트로 되돌리는 초기화 버튼이 있습니다. **Answer length**(답변 길이)나 **Temperature**를 비우면 내장 값을 다시 사용합니다. 로컬 모델에 직접 물을 때는 이미지를 잘 설명하지만 Marinara에서는 그렇지 않다면, 직접 사용하는 시스템 프롬프트와 질문을 **Instructions**와 **Request**에 복사하세요. 모델의 인라인 사고(`<think>…</think>`)는 설명에서 제거됩니다.

작동하지 않는 경우: 캡션 연결이 고장 났거나 삭제되었거나 아무것도 돌려주지 않아서 캡션 생성에 실패하면, 답변이 **Image captioning failed** 오류와 함께 중단됩니다. Marinara가 이미지를 대신 보내지는 않습니다. 캡션 모델을 고치거나 바꾸거나, **Image captioning**을 끄세요.

## 관련 가이드

- [Preset Editor와 프롬프트 관리](presets.md)
- [Peek Prompt: AI가 받은 내용 확인하기](../chats/peek-prompt.md)
- [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)
