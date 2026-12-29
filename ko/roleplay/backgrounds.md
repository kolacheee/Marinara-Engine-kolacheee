# 이야기를 따라 바뀌는 배경

Roleplay(롤플레이) 채팅은 메시지 뒤에 장면 전체를 채우는 그림을 표시합니다. 그림은 그대로 유지되거나 이야기의 흐름에 따라 바뀔 수 있습니다. **Background**(배경) 에이전트가 보유한 그림 중에서 고르고, 고정한 장소에서는 항상 그 장소의 그림이 나타나며, 캐릭터 갤러리의 그림은 그 캐릭터가 있는 모든 채팅에 따라갑니다. 그림이 바뀌면 Marinara는 이전 그림에서 새 그림으로 서서히 전환합니다.

이 기능들은 모두 이미지 생성 없이도 쓸 수 있습니다. 이미지 모델이 없으면 업로드한 그림 중에서 고르고, 그림이 전혀 없으면 배경은 단색으로 표시됩니다.

## 배경 한눈에 보기

| 원하는 것 | 사용할 기능 | 가이드 |
| --- | --- | --- |
| 이 채팅 뒤에 그림 하나 표시 | **Chat settings → Background**(채팅 설정 → 배경) | [채팅 하나에만 배경 지정하기](#set-a-background-for-one-chat) |
| 장면에 따라 그림 바꾸기 | **Background** 에이전트 | [Background 에이전트에게 배경 맡기기](#let-the-background-agent-pick) |
| 한 장소를 항상 같은 모습으로 표시 | 고정한 장소 | [장소에 배경 고정하기](#pin-a-background-to-a-place) |
| 캐릭터가 있는 모든 채팅에 그 캐릭터의 방 표시 | 갤러리 배경 | [캐릭터를 따라가는 배경](#backgrounds-that-follow-a-character) |
| 새 장소, 날씨, 시간대에 맞는 새 그림 | **Illustrator** 에이전트 | [Illustrator가 만드는 배경](../media/scene-backgrounds.md) |
| 그림 업로드, 태그 지정, 정리, 흐림 효과 적용 | Background Library(배경 라이브러리) | [배경 라이브러리](../appearance/chat-backgrounds.md) |

이야기가 어떤 장소에 도착하면 Marinara는 이 채팅에서 그 장소에 고정한 배경, 그 장소가 지정된 갤러리 배경, Background 에이전트의 선택 순으로 결정합니다. 고정 장소와 갤러리 장소가 자동으로 그림을 바꾸려면 **World State**의 위치나 **World Maps**를 통해 이야기의 현재 장소를 알아야 합니다. 둘 다 없어도 Background 에이전트는 장소 정보로 갤러리 배경을 볼 수 있습니다. 어느 것도 맞지 않을 때만 Illustrator가 새 그림을 그립니다. 어떤 그림이 선택되든 라이브러리에 이야기의 날씨와 시간에 맞는 버전이 있으면 그 버전을 보여 줍니다.

<a id="set-a-background-for-one-chat"></a>

## 채팅 하나에만 배경 지정하기

1. 채팅을 여세요. 그다음 **Chat settings → Background**를 여세요.
2. **Recent**(최근 항목) 그림을 클릭하거나, **Browse library**(라이브러리 찾아보기)를 클릭해 그림을 고르세요.

그 채팅만 바뀝니다. 기본값으로 되돌리려면 미리보기의 X(**Clear selection**(선택 해제))를 클릭하세요. **Settings → Appearance → Backgrounds**(설정 → 모양 → 배경) 끝의 선택기도 열린 채팅에 같은 기능을 합니다. 아직 그림이 없다면 [배경 가져오기](../appearance/chat-backgrounds.md#import-a-background)를 참고하세요.

## 날씨와 시간이 그림을 바꾸는 방식

이야기 속 날씨와 시간대는 세 가지 방식으로 장면을 바꿀 수 있습니다. 함께 작동하며, 그중 하나만 따로 쓸 수도 있습니다.

| 바뀌는 것 | 보이는 모습 | 켜기 |
| --- | --- | --- |
| 움직이는 날씨 | 배경 위에 그려지는 비, 눈, 안개, 꽃잎, 별 또는 달 | **Settings → Appearance → Effects**(설정 → 모양 → 효과)의 **Dynamic weather effects**(동적 날씨 효과)(기본으로 켜짐) |
| 그림 자체 | 비 오는 날, 눈 오는 날, 새벽 또는 밤으로 다시 그린 같은 장소 | Illustrator 카드의 **Weather versions of backgrounds**(배경의 날씨별 버전)과 **Time of day versions of backgrounds**(배경 시간대 버전), 또는 [직접 만들기](#make-a-weather-or-time-of-day-version-yourself) |
| 테마 | 배경 장식과 날씨에 쓰이는 테마 고유의 색 | 날씨를 꾸미는 테마. [테마 속 날씨](../appearance/theme-weather.md)를 참고하세요 |

날씨와 시간은 **World State** 에이전트에서 오거나, 장소에 **World Maps**를 쓰는 채팅에서는 World Maps에서 옵니다. 이미 라이브러리에 있는 버전은 비용 없이 표시됩니다. 별도의 에이전트 실행이나 새 그림이 필요 없습니다.

<a id="set-the-weather-yourself"></a>

### 날씨 직접 정하기

비를 내리게 하는 데 에이전트는 필요 없습니다.

1. Roleplay 채팅에서 **Chat settings → Background**(채팅 설정 → 배경)을 여세요.
2. **Weather effect**(날씨 효과) 아래에서 **Rain**(비), **Thunderstorm**(뇌우), **Snow**(눈), **Fog**(안개), **Falling blossoms**(흩날리는 꽃잎), **Aurora**(오로라) 같은 종류를 고르세요. 날씨가 즉시 표시됩니다.
3. 멈추려면 **None**(없음)을 고르세요.

**World State** 에이전트가 켜져 있으면 이야기 속 날씨가 바뀔 때 직접 고른 날씨가 대체됩니다. 직접 고른 날씨를 유지하려면 **Weather**(날씨) 값을 잠그세요. [잠금 모드](hud-and-trackers.md#lock-mode)를 참고하세요.

<a id="make-a-weather-or-time-of-day-version-yourself"></a>

## 날씨나 시간대 버전을 직접 만들기

그림은 낮의 침실인데 이야기는 비 오는 밤 그곳에서 시작할 수 있습니다. Illustrator를 기다릴 필요는 없습니다.

1. 채팅을 여세요. 그다음 **Chat settings → Background**를 여세요.
2. **이 배경의 다른 버전 만들기**에서 **날씨**와 **Time of day**를 고르세요. **원본 그대로**는 해당 요소를 원본 그림 그대로 유지합니다.
3. **버전 만들기**을 누르세요.

Illustrator의 이미지 연결이 원본을 바탕으로 다시 그리며, 갤러리 그림도 가능합니다. 채팅에는 새 버전이 표시됩니다. 배경 라이브러리에 저장되므로 나중에 다시 만들지 않고 사용할 수 있습니다. 이미 있는 버전이면 즉시 표시합니다. 이미지 연결은 기존 그림에서 시작할 수 있어야 합니다.

### 내 그림을 버전으로 쓰기

이미지 연결이 없거나 이미 밤 풍경 그림이 있나요? 위에서처럼 **Weather**(날씨)와 **Time of day**를 고른 다음 **Upload a version**(버전 업로드)을 클릭하고 파일을 선택하세요. Marinara는 원본 옆에 해당 버전의 이름으로 저장하고 화면에 표시합니다. 다시 그린 버전과 똑같이, 이야기에서 그 날씨나 시간대가 되면 해당 그림으로 바뀝니다. 같은 날씨와 시간대에 다시 업로드하면 기존 버전을 교체합니다.

그림을 다시 그릴 수 있는 이미지 연결이 없으면 **Make version**(버전 만들기)은 흐리게 표시됩니다. **Upload a version**은 날씨나 시간대를 고를 때까지 흐리게 표시됩니다.

<a id="let-the-background-agent-pick"></a>

## Background 에이전트에게 배경 맡기기

**Background** 에이전트는 답변이 끝날 때마다 실행됩니다. 장면을 읽고 모든 배경 중에서 가장 잘 어울리는 그림을 고릅니다. 보유한 그림만 고르므로, 새 그림을 만들려면 Illustrator를 사용하세요.

1. Roleplay 채팅을 열고 오른쪽 위의 **Chat settings**(채팅 설정)를 여세요.
2. **Agents**(에이전트)를 열고 **Enable agents**(에이전트 활성화)를 켜세요.
3. **Background** 에이전트를 추가하세요.

이제 이야기의 장소가 바뀌면 배경도 자동으로 바뀝니다. 에이전트는 그림이 아닌 텍스트를 읽으므로 다음 정보로 선택합니다.

- **라이브러리 그림**은 파일 이름과 태그로 선택합니다. 폴더 안의 그림도 포함합니다.
- 채팅의 캐릭터와 페르소나의 **갤러리 배경**은 장소 라벨(예: `dorm kitchen`)과 설명으로 선택합니다.
- 이 채팅의 **고정한 장소**는 고정된 그림의 이름으로 선택합니다.

파일 이름이 무작위 영문자와 숫자뿐이고(예: `70c60b32-6b8c-….jpg`) 태그도 없는 라이브러리 그림은 장소를 알 수 없어 제외됩니다. 장소 태그나 명확한 이름을 붙이면 선택할 수 있습니다. 내장 Nemotron-3.5-Embed-1B처럼 **Embeddings**(임베딩) 모델이 그림을 읽으면 이런 그림도 최대 40장까지 목록에 포함되며, 각 그림에 가장 비슷한 장소 종류 두 가지가 표시됩니다(예: "성, 탑"). Marinara가 그림을 읽은 다음 턴부터 반영되며, 프로세서에서는 한 장에 약 10~15초가 걸립니다. 목록에 현재 장소를 보여 주는 것이 없으면 추측하지 않고 현재 그림을 유지합니다.

**채팅 설정 → 배경**의 미리보기 아래에는 현재 그림을 고른 이유가 표시됩니다. 직접 그림을 고르면 이 줄은 사라집니다.

잘되지 않으면: 배경이 한두 개뿐이면 계속 그 그림만 고릅니다. 라이브러리에 더 추가하세요. 느리다면 연결을 확인하세요. 연결이 한 번에 요청 하나만 처리하면 Lorebook Keeper 같은 다른 에이전트를 기다립니다.

<a id="pin-a-background-to-a-place"></a>

## 장소에 배경 고정하기

한 장소가 항상 같은 모습이어야 할 때 사용하세요. John의 침실에는 항상 `john-bedroom`이, 내 침실에는 항상 `my-bedroom`이 표시되게 할 수 있습니다. 이야기가 고정한 장소에 도착하면 Background 에이전트가 무엇을 골랐든 그 장소의 그림이 표시됩니다.

1. 오른쪽 위의 **Chat settings**를 열고 **Background**를 여세요.
2. **Pinned places** 아래에서 **Add place**를 클릭하세요.
3. 빈 그림을 클릭하고 배경을 고르세요. `John's bedroom`처럼 이야기에서 쓰는 그대로 장소를 입력하세요.
4. 선택 사항: 그 아래에 `John's room, the master bedroom`처럼 이야기에서 쓸 수 있는 다른 이름을 쉼표로 구분해 추가하세요.

더 빠른 방법: 이야기가 해당 장소에 있고 알맞은 그림이 표시되어 있을 때 **Pin this picture to "John's bedroom"**(이 사진을 "John's bedroom"에 고정)을 클릭하세요.

고정한 배경을 표시하려면 이야기의 현재 장소를 알아야 하므로, **World State**(세계 상태) 에이전트의 위치(또는 World Maps)를 사용합니다. 목록 아래쪽에는 **Story is at**과 장소가 표시되고, **Here**는 현재 적용 중인 고정 항목을 표시합니다.

### 장소를 일치시키는 방식

- 가장 구체적인 이름이 우선합니다. `John's bedroom`과 `{{user}}'s bedroom`은 섞이지 않으며, 단순히 `bedroom`으로 고정한 배경은 따로 고정하지 않은 침실에만 적용됩니다.
- 중간에 한두 단어가 있어도 일치합니다. "John's guest bedroom"은 그 장소를 정확히 지정한 다른 고정 항목이 없으면 `John's bedroom`과 일치합니다. 쉼표나 다른 소유자를 넘어 연결하지 않으므로, "John's house, Mara's bedroom"은 John의 침실로 취급하지 않습니다.
- `{{user}}`는 내 페르소나 이름이고 `{{char}}`는 채팅의 모든 캐릭터를 가리키므로, `{{user}}'s bedroom`은 "Alyssa's bedroom"과 일치합니다.
- "My"와 "our"는 메시지를 쓴 사람을 가리킵니다. John의 답변에서 이야기의 장소를 "my bedroom"이라고 하면 John의 침실이고, 그의 답변에서 "your bedroom"은 내 침실입니다. 내가 쓴 메시지의 "your bedroom"은 채팅에 캐릭터가 한 명뿐일 때 그 캐릭터의 침실입니다.
- 대소문자, 악센트 부호, 아포스트로피는 구분하지 않습니다. 이름은 단어 전체가 일치해야 합니다. `John`은 "Johnson"과 일치하지 않습니다.
- **World Maps**를 사용할 때는 대신 **World Maps place** 목록에서 장소를 고르세요. 건물에 배경을 고정하면 별도로 고정하지 않은 건물 안의 방에도 적용됩니다.

### 배경 고정으로 달라지는 점

- 도착할 때 그림이 한 번 표시됩니다. 그곳에 있는 동안 직접 다른 배경을 고르면 이야기가 다른 장소로 이동할 때까지 직접 고른 배경이 유지됩니다.
- 고정 장소에서는 Background 에이전트가 그림을 바꿀 수 없고 Illustrator도 새 배경을 그리지 않습니다. **배경의 날씨별 버전**나 **배경의 시간대별 버전**가 켜져 있으면 고정 그림에도 비, 눈, 안개, 밤 버전이 적용됩니다.

작동하지 않는 경우: 목록 아래의 **Story is at**에 장소가 표시되는지, 고정 항목의 이름 중 하나가 그 안에 단어 그대로 들어 있는지 확인하세요.

<a id="backgrounds-that-follow-a-character"></a>

## 캐릭터를 따라가는 배경

캐릭터나 페르소나의 **Gallery**(갤러리)에 있는 그림을 배경으로 지정할 수 있습니다. 그러면 채팅마다 따로 고정하지 않아도 그 캐릭터가 있는 모든 채팅에 나타납니다.

1. 캐릭터의 **Images → Gallery**(이미지 → 갤러리)를 여세요. 그림의 태그 버튼을 클릭하고 **Use as background**를 고르세요.
2. `{{char}}'s bedroom, {{char}}'s room`처럼 그림에 나온 장소를 쉼표로 구분해 입력하세요. 캐릭터 갤러리에서 `{{char}}`는 그 캐릭터이고, 페르소나 갤러리에서 `{{user}}`는 그 페르소나입니다. 그림이 특정 장소를 나타내지 않으면 비워 두세요.

그러면 그림의 태그 버튼에 **Background:** 와 장소가 표시됩니다. 클릭하면 **Edit places**로 장소를 수정하거나 **Remove background tag**로 배경 태그를 제거할 수 있습니다.

그 캐릭터가 있는 채팅에서는 **Chat settings → Background**의 **From character and persona galleries** 아래에 이 그림들이 나열됩니다. 하나를 클릭하면 사용할 수 있습니다. 장소 이름을 지정한 그림은 고정한 장소처럼 작동하며, **Pinned places** 아래에 "In John's gallery, follows them into every chat"이라는 문구와 함께 나열됩니다. 채팅 자체에서 고정한 배경은 같은 장소의 갤러리 그림보다 우선합니다.

### 채팅 그림을 캐릭터 갤러리로 옮기기

Illustrator가 한 채팅에서 그린 배경을 캐릭터의 그림으로 영구히 남길 수 있습니다.

1. 채팅에서 **Chat settings → Gallery**(채팅 설정 → 갤러리)를 여세요.
2. 그림의 사람 버튼(**Add to a character's or persona's gallery**)을 클릭하고 누구의 그림인지 고르세요.

배경 지정과 장소도 함께 옮겨집니다. 그림을 복사하는 것이 아니며, 채팅을 삭제해도 그 캐릭터나 페르소나의 갤러리에 남습니다. 캐릭터를 **Marinara Native**로 내보내면 이 지정 정보가 유지됩니다.

갤러리 배경에도 날씨 버전이 적용됩니다. 비나 눈 버전은 Background Library에 `gallery-…--wx-rain.png`로 저장됩니다.

## 관련 가이드

- [Illustrator가 만드는 배경](../media/scene-backgrounds.md): 새 장소 그리기, 날씨 및 시간대 버전, 창문 마스크.
- [배경 라이브러리](../appearance/chat-backgrounds.md): 업로드, 태그, 폴더, 흐림 효과.
- [캐릭터와 페르소나 갤러리](../characters/galleries.md)
- [Roleplay Mode: 시작하기](getting-started.md)
