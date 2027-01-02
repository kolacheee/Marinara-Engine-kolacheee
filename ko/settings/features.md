# 기능 스위치

일부 서버 동작은 선택 사항입니다. **Recover deleted chat messages**(삭제된 채팅 메시지 복구)를 제외한 모든 스위치는 처음에 꺼져 있습니다. 이 스위치는 삭제한 메시지를 **Undo**(되돌리기)로 되살릴 수 있도록 처음부터 켜져 있습니다. 스위치는 **Settings**(설정)의 여러 위치에 있습니다.

- **Stable lorebook picks**, **Lorebook and tool stats**(로어북 및 도구 통계), **Vectors on for new lorebooks**(새 로어북의 벡터 켜기): **Settings → Advanced → Lorebooks**(설정 → 고급 → 로어북).
- **Retry failed provider calls**와 **Weighted shuffle**(가중치 셔플): **Settings → Advanced → Timeouts & retries**(설정 → 고급 → 타임아웃 및 재시도).
- **Recover deleted chat messages**: **Settings → Data → Recently deleted**(설정 → 데이터 → 최근 삭제 항목).

또는 Settings에서 스위치 이름을 검색하세요. 각 스위치가 별도의 결과로 표시됩니다.

변경은 즉시 적용됩니다. 서버 재시작이나 페이지 새로고침은 필요 없습니다.

<a id="overview"></a>

<a id="switches-at-a-glance"></a>

## 스위치 한눈에 보기

스위치 목록은 이곳에 모여 있습니다. 다른 가이드에서도 이 목록으로 연결됩니다.

| 스위치 | 기본값 | Settings에서의 위치 | 환경 변수 | 재시작 필요 |
| --- | --- | --- | --- | --- |
| **Stable lorebook picks**(안정적인 로어북 선택) | 꺼짐 | **Settings → Advanced → Lorebooks** | `LOREBOOK_STABLE_GROUP_WINNERS` | 아니요 |
| **Retry failed provider calls**(실패한 프로바이더 호출 재시도) | 꺼짐 | **Settings → Advanced → Timeouts & retries** | `PROVIDER_RETRY_TRANSIENT_ERRORS` | 아니요 |
| **Lorebook and tool stats**(로어북 및 도구 통계) | 꺼짐 | **Settings → Advanced → Lorebooks** | 없음 | 아니요 |
| **Recover deleted chat messages**(삭제된 채팅 메시지 복구) | 켜짐 | **Settings → Data → Recently deleted** | 없음 | 아니요 |
| **Vectors on for new lorebooks** | 꺼짐 | **Settings → Advanced → Lorebooks** | `LOREBOOK_NEW_BOOK_VECTORS` | 아니요 |
| **Weighted shuffle** | 꺼짐 | **Settings → Advanced → Timeouts & retries** | 없음 | 아니요 |

"재시작 필요"는 스위치와 환경 변수 모두에 해당합니다. Settings에서 바꾼 내용은 즉시 적용되며, `.env`의 변수를 바꾸면 Marinara가 파일을 읽는 즉시 적용됩니다([재시작과 즉시 반영](../CONFIGURATION.md#restart-or-hot-reload) 참고). 설정 키는 [스위치](#switches)에 나와 있습니다.

<a id="server-switches-in-env"></a>

## .env의 서버 스위치

기능 스위치는 아니지만 다른 사람이 작성한 코드나 서버 기능을 켜므로 함께 질문하는 경우가 많습니다. 모두 기본값은 꺼짐이며 `.env`에서만 설정합니다.

| 변수 | 허용하는 기능 | 재시작 필요 |
| --- | --- | --- |
| `CUSTOM_TOOL_SCRIPT_ENABLED` | Custom tools 편집기의 **Script** 유형입니다. [사용자 지정 도구](../extending/custom-tools.md#script)를 참고하세요. | 아니요 |
| `ENABLE_EXTERNAL_EXTENSIONS` | **Settings → Advanced → Security**(설정 → 고급 → 보안)의 **Allow third-party extension imports**(서드파티 확장 가져오기 허용) 스위치입니다. [개인 확장](../extending/personal-extensions.md#allow-third-party-imports)을 참고하세요. | 아니요 |
| `ENABLE_CUSTOM_AGENT_REPOS` | **Allow custom agent imports**(사용자 지정 에이전트 가져오기 허용)가 켜져 있을 때 **Library → Agents → Custom sources**(라이브러리 → 에이전트 → 사용자 지정 소스)의 GitHub 에이전트 저장소입니다. | 아니요 |
| `MULTIPLAYER_ENABLED` | 멀티플레이어 방입니다. [선택적 멀티플레이어](../CONFIGURATION.md#optional-multiplayer)를 참고하세요. | 예 |

"아니요"는 Marinara가 `.env`의 변경을 자동으로 감지한다는 뜻입니다. 이후 페이지를 새로 고쳐 앱에 반영하세요. `.env` 감시 기능이 꺼져 있으면(`MARINARA_ENV_WATCH=0`) 대신 다시 시작하세요.

<a id="switches"></a>

## 스위치

<a id="stable-lorebook-picks"></a>

### 로어북 그룹 선택 재사용하기

설정 키: `stableLorebookGroupPicks`. 환경 변수: `LOREBOOK_STABLE_GROUP_WINNERS`.

켜짐: 로어북 포함 그룹은 일치하는 후보가 같은 동안 해당 채팅에서 같은 승자를 유지합니다. 다른 채팅이나 후보 집합은 다르게 선택할 수 있습니다.

꺼짐: 생성할 때마다 승자를 다시 추첨합니다.

<a id="retry-failed-provider-calls"></a>

### 제공자 연결 오류 재시도하기

설정 키: `providerRetry`. 환경 변수: `PROVIDER_RETRY_TRANSIENT_ERRORS`.

켜짐: 거부되거나 도달 불가능한 연결, 또는 게이트웨이 502/503을 짧은 무작위 대기 시간 후 최대 두 번 재시도합니다. 텍스트가 도착하기 전만 해당됩니다. 504나 끊어진 연결은 재시도하지 않습니다. 연결에 폴백이 있으면 Marinara는 재시도하지 않고 즉시 폴백을 사용합니다.

꺼짐: 속도 제한만 재시도합니다.

### 로어북 및 도구 통계

설정 키: `usageAndActivationStats`. 환경 변수는 없습니다.

켜짐: 응답이 정상적으로 저장되면 Marinara가 어떤 로어북 항목이 활성화되었는지 기록하므로, 로어북 편집기에서 사용 빈도에 따라 항목을 정렬하고 필터링할 수 있습니다. **Continue**(계속하기)로 추가한 텍스트는 활성화 기록을 남기지 않습니다.

Marinara는 사용자 지정 도구마다 호출 횟수와 실패 횟수도 셉니다. 도구 편집기에 횟수와 최근 오류 5개가 표시됩니다. [채팅에서 도구 작동 확인하기](../extending/custom-tools.md#see-how-a-tool-does-in-your-chats)를 참고하세요.

꺼짐: 아무것도 기록하지 않으며, 로어북 편집기와 도구 편집기는 통계를 숨깁니다.

<a id="keep-deleted-conversation-messages"></a>

### 삭제된 채팅 메시지 복구

설정 키: `messageTrash`. 환경 변수는 없습니다.

켜짐(기본값): 삭제한 채팅 메시지는 채팅 검색의 **Trash**(휴지통) 탭으로 가고, **Moved to trash**(메시지를 휴지통으로 이동함) 알림에 **Undo**가 표시됩니다. 30일 안에 Trash 탭에서 **Restore**(복원)를 사용하세요. 그 뒤에는 완전히 삭제됩니다. Game 메시지와 롤백으로 인한 삭제는 여전히 영구적입니다.

꺼짐: 삭제한 메시지는 바로 제거됩니다.

### 새 로어북의 벡터 켜기

설정 키: `newLorebookVectors`. 환경 변수: `LOREBOOK_NEW_BOOK_VECTORS`.

켜짐: 새 로어북은 **Vectors**(벡터)가 켜진 상태로 시작하므로 항목을 바로 벡터화하고 의미로 찾을 수 있습니다.

꺼짐: 새 로어북은 **Vectors**가 꺼진 상태로 시작합니다. 키워드는 계속 작동하며, 나중에 로어북에서 **Vectors**를 켤 수 있습니다.

이 스위치는 자체 **Vectors** 값 없이 만드는 로어북의 시작값만 정합니다. **Create lorebook**(로어북 만들기)(스위치가 표시되어 해당 로어북의 값을 바꿀 수 있음), 파일에 자체 설정이 없는 가져오기, Game Mode나 Lorebook Keeper가 만드는 로어북이 해당됩니다. 기존 로어북은 자체 설정을 유지합니다. Professor Mari가 만드는 로어북은 이미 **Vectors**가 켜진 상태로 시작합니다.

### 가중치 셔플

설정 키: `weightedShuffle`. 환경 변수는 없습니다.

켜짐: Shuffle 풀의 각 모델에 가중치가 있으며, 가중치가 높은 모델이 더 자주 선택됩니다. 가중치 입력란은 채팅 모델 선택기의 Shuffle 목록에서 모델 옆에 표시됩니다. [일부 모델을 더 자주 선택하기](../connections/organizing-connections.md#pick-some-models-more-often)를 참고하세요.

꺼짐: 풀의 모든 모델이 같은 확률로 선택됩니다. 저장된 가중치는 유지됩니다.

## 우선순위

1. **환경 변수.** 스위치의 환경 변수가 설정되어 있으면 기능을 켜든 끄든 저장된 스위치보다 우선합니다. Settings는 변수 이름과 함께 잠긴 스위치로 표시합니다. 빈 값은 미설정으로 봅니다.
2. **저장된 스위치.** [개요](#overview) 표에 나온 Settings의 해당 위치에 저장한 값입니다.
3. **기본값.** 꺼짐입니다. 단, **Recover deleted chat messages**는 켜짐입니다.

| 변수 | 제어 대상 | 값 |
| --- | --- | --- |
| `LOREBOOK_STABLE_GROUP_WINNERS` | 로어북 그룹 선택 재사용 | `true`, `1`, `yes`, `on`은 켭니다. 다른 값은 끕니다. |
| `PROVIDER_RETRY_TRANSIENT_ERRORS` | 제공자 연결 오류 재시도 | `true`, `1`, `yes`, `on`은 켭니다. 다른 값은 끕니다. |
| `LOREBOOK_NEW_BOOK_VECTORS` | 새 로어북의 벡터 켜기 | `true`, `1`, `yes`, `on`이면 켜집니다. 그 밖의 값이면 꺼집니다. |

환경 변수는 확인할 때마다 읽으므로 `.env` 변경은 재시작 없이 적용됩니다.

## 개발자용

<a id="where-the-settings-are-stored"></a>

모든 스위치는 앱 설정 `features`에 불리언 JSON 객체 하나로 함께 저장합니다. 기본값과 다른 값만 저장합니다. 키가 없거나, 객체가 비어 있거나, 값을 읽을 수 없으면 모두 기본값을 뜻합니다. **Recover deleted chat messages**(삭제된 채팅 메시지 복구)를 제외한 모든 스위치가 꺼집니다. 서버는 메모리에 사본을 유지하며, `features` 행에 쓰면 사본이 즉시 갱신됩니다. API는 `GET`과 `PUT /api/app-settings/features`입니다. `PUT`은 전체 객체를 대체하며 알 수 없는 키와 불리언이 아닌 값을 거부합니다.

레지스트리는 스위치 이름과 기본값을 담은 `packages/shared/src/schemas/feature-settings.schema.ts`입니다. `FEATURE_SWITCH_NAMES`, `FEATURE_SWITCH_DEFAULTS`, `featureSettingsSchema`에 스위치를 추가하고 영어 카탈로그의 `settings.features.<key>`(또는 `FeatureSwitchesSettings.tsx`의 `TEXT_KEYS`에 나열된 다른 이름)에 레이블과 도움말을 작성하세요. `packages/client/src/components/panels/settings/FeatureSwitchesSettings.tsx`의 `SERVER_SWITCHES`에 넣으면 Settings에 표시됩니다. 서버는 `packages/server/src/services/features/feature-settings.ts`의 `isFeatureEnabled("<key>")`로 확인합니다. 클라이언트는 `packages/client/src/hooks/use-feature-settings.ts`의 `useFeatureEnabled("<key>")`를 사용합니다.

## 관련 가이드

- [설정 개요](settings-overview.md)
- [서버 설정 참고 자료](../CONFIGURATION.md#feature-switches)
- [메시지 조작](../chats/messages.md)
