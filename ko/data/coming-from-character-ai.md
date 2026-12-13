# Character.AI나 JanitorAI에서 넘어오기

Marinara Engine(이하 Marinara)은 Character.AI, JanitorAI와 마찬가지로 캐릭터와 채팅하는 앱입니다. 가장 큰 차이는 누가 실행하느냐입니다. Character.AI와 JanitorAI는 모든 것을 대신 실행해 주는 웹사이트입니다. Marinara는 직접 실행하는 앱이며, 답변을 쓸 AI 모델도 직접 고릅니다.

## 달라지는 점

- **직접 호스팅합니다.** Marinara는 내 컴퓨터(또는 직접 설정한 휴대폰, 서버, 가정용 기기)에서 실행됩니다. 캐릭터와 채팅은 회사 웹사이트가 아닌 그 기기에 저장됩니다. [데이터가 저장되는 곳](where-data-is-stored.md)을 참고하세요.
- **모델을 직접 연결합니다.** Sidecar(아래 참고)를 제외하면 Marinara에는 자체 AI 모델이 없습니다. 보통 API 키(서비스가 발급하는 비밀 코드로, Marinara가 내 계정을 사용할 수 있게 함)를 써서 AI 서비스에 연결합니다. JanitorAI 사용자라면 "프록시 사용"이나 "API 설정"으로 알고 있을 수 있습니다. [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)를 참고하세요.
- **비용이 들 수 있지만 무료로 쓸 수도 있습니다.** Marinara 자체는 무료입니다. 대부분의 AI 서비스는 사용량에 따라 요금을 청구하며, 가격은 모델마다 다릅니다. 무료로 시작하는 방법은 다음과 같습니다.
  - **OpenRouter**에는 무료 모델이 있습니다. `openrouter.ai`에서 계정을 만든 다음 **Connections**(연결)에 키를 추가하세요.
  - **AI Horde**는 자원자들이 공유하는 채팅 모델을 무료로 실행하므로 답변이 느릴 수 있습니다. [AI Horde](../connections/providers-reference.md#ai-horde)를 참고하세요.
  - **Sidecar**는 Marinara가 실행되는 컴퓨터에서 돌아가는 내장 모델입니다. 계정이 필요하지 않지만, 규모가 작고 대형 서비스보다 느립니다. [Sidecar 설정](../connections/local-model.md)을 참고하세요.
- **콘텐츠 규칙을 직접 정합니다.** 롤플레이를 시작할 때 **Content**(콘텐츠 등급)를 **NSFW**(성인용) 또는 **SFW**(일반용)로 고릅니다. 모델이 어떤 내용을 써 주는지는 선택한 AI 서비스와 모델에 따라서도 달라집니다.
- **설정할 것도, 바꿀 수 있는 것도 더 많습니다.** 프롬프트, 프리셋, 로어북, 에이전트를 모두 직접 편집할 수 있습니다. 처음에는 신경 쓰지 않아도 됩니다. 기본값으로도 사용할 수 있습니다.

AI 채팅 자체가 처음인가요? [AI 기초](../home/ai-basics.md)에서 모델, 토큰, 컨텍스트를 쉬운 말로 설명합니다.

## 캐릭터 구하기

- **온라인에서 찾아봅니다.** **Library**(라이브러리)를 열고 **Characters**(캐릭터)에서 **Browse online**(온라인에서 찾아보기)을 클릭하세요. Marinara 안에서 공개 캐릭터 사이트를 검색합니다. 첫 소스는 **ChubAI**입니다. **JannyAI**에는 JanitorAI 캐릭터가 있으므로 대부분의 JanitorAI 봇을 찾아 가져올 수 있습니다. 캐릭터를 클릭한 다음 **Import**(가져오기)를 클릭하세요. 검색 상자에 Chub나 JannyAI 캐릭터 링크를 붙여넣어 해당 카드를 열 수도 있습니다. 아직 캐릭터가 없다면 홈 화면의 **Browse online characters**(캐릭터 찾기)로 같은 페이지를 열 수 있습니다. [Card Browser](../characters/bot-browser.md)를 참고하세요.
- **카드 파일을 가져옵니다.** 캐릭터 카드 파일(`.png`, `.json`, `.charx`)이 있다면 **Characters** 페이지에서 **Import**를 클릭하세요. Chub, JannyAI, SillyTavern과 비슷한 앱의 카드를 사용할 수 있습니다. [캐릭터 카드 가져오기와 내보내기](../characters/import-export.md)를 참고하세요.
- **직접 만듭니다.** **New character**(새 캐릭터)를 클릭하거나 내장 어시스턴트 Professor Mari에게 함께 만들어 달라고 요청하세요. Character.AI에서는 캐릭터를 카드 파일로 다운로드할 수 없으므로, 캐릭터를 옮기려면 인사말과 설명을 복사해 새 캐릭터에 넣으세요. [캐릭터 만들기와 편집](../characters/creating-and-editing-characters.md)을 참고하세요.

## 내 페르소나

페르소나는 나를 대신하는 카드로, Character.AI나 JanitorAI의 페르소나처럼 내 이름과 설명을 담습니다. **Library → Personas → New persona**(라이브러리 → 페르소나 → 새 페르소나)에서 만든 다음 채팅을 시작할 때 고르세요. [페르소나](../characters/personas.md)를 참고하세요.

## 두 가지 채팅 방식: Conversation과 Roleplay

Marinara에는 일상적으로 쓰는 채팅 모드가 두 가지 있습니다(세 번째 모드인 Game은 AI 게임 마스터가 진행하는 게임용입니다).

- **Conversation**(대화)은 문자 메시지를 주고받는 것과 같습니다. 메시지가 짧고 <kbd>Enter</kbd>로 전송하며, 캐릭터가 먼저 메시지를 보낼 수도 있습니다. 캐릭터의 인사말은 쓰지 않습니다. [Conversation Mode: 시작하기](../conversation/getting-started.md)를 참고하세요.
- **Roleplay**(롤플레이)는 Character.AI나 JanitorAI의 채팅과 가장 비슷합니다. 내레이션을 포함한 긴 답변을 주고받으며, 캐릭터의 인사말로 채팅을 시작합니다. <kbd>Enter</kbd>는 새 줄을 만들고 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>로 전송합니다. [Roleplay Mode: 시작하기](../roleplay/getting-started.md)를 참고하세요.

둘 다 홈 화면에서 시작할 수 있습니다.

## 다시 굴리기, 스와이프와 편집

- **스와이프.** AI 답변 하나에 여러 버전을 둘 수 있으며, 이를 스와이프라고 부릅니다. 가장 최근 답변 아래의 화살표로 버전을 전환하세요. 마지막 버전을 지나면 새 버전이 만들어집니다. 휴대폰에서는 답변을 옆으로 스와이프하세요. 익숙한 다시 굴리기 기능입니다.
- **Regenerate**(재생성)는 기존 버전을 유지하면서 새 답변 버전을 만듭니다.
- **Edit**(편집)로 내 메시지든 AI의 메시지든 편집할 수 있습니다. Roleplay에서는 메시지에 연필 아이콘이 있습니다. Conversation에서는 메시지의 **⋯** 메뉴에 있습니다. 휴대폰에서는 메시지를 길게 누르세요. <kbd>Ctrl</kbd>+<kbd>Enter</kbd>로 편집 내용을 저장합니다.
- **Delete**(삭제)와 **Branch from here**(여기서 분기 생성)(그 지점에서 새 채팅 시작)도 같은 곳에 있습니다.

[메시지 동작: 편집, 삭제, 스와이프, 재생성](../chats/messages.md)을 참고하세요.

## 기억

모델마다 한 번에 읽을 수 있는 텍스트 양에는 한계가 있습니다. 채팅이 길어지면 가장 오래된 메시지가 제외되어 캐릭터가 그 내용을 "잊습니다". Marinara에는 이를 돕는 몇 가지 방법이 있습니다.

- **Memory Recall**(기억 회상)은 방금 한 말과 관련된 이전 메시지를 찾아 다시 추가합니다. 여기서 시작하세요.
- **Summaries**(요약)(Roleplay Chat settings)는 오래된 메시지를 짧은 요약으로 대체합니다.
- **Lorebooks**(로어북)에는 AI가 항상 알아야 할 세계의 정보를 담으며, 키워드가 나오면 해당 정보가 추가됩니다.
- **Author's Notes**(작가노트)(Roleplay)는 AI가 답변할 때마다 읽는 노트입니다.

컨텍스트 창이 더 큰 모델도 더 많은 내용을 기억합니다. [Memory Recall과 채팅 요약](../agents/memory.md)과 [로어북 개요](../lorebooks/overview.md)를 참고하세요.

## 관련 가이드

- [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)
- [Card Browser](../characters/bot-browser.md)
- [SillyTavern에서 넘어오기](coming-from-sillytavern.md)
- [AI 기초](../home/ai-basics.md)
