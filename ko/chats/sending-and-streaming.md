# 메시지 보내기와 스트리밍

메시지를 입력해 보내면 답변이 나타납니다. 이 가이드에서는 메시지 보내기, 첨부 파일, 스트리밍, 답변 멈추기, 다시 시도, 오류 읽는 법을 설명합니다.

## 메시지 보내기

시작하기 전에: 채팅에 모델이 지정되어 있어야 합니다. [AI 제공자에 연결하기](../connections/connecting-to-a-provider.md)를 참고하세요.

1. 채팅 아래쪽의 입력 막대에 글을 입력하세요.
2. **Send**(전송)를 클릭하세요. Roleplay에서는 <kbd>Ctrl</kbd>+<kbd>Enter</kbd>(Mac에서는 <kbd>⌘</kbd>+<kbd>Enter</kbd>)를 누르세요. Conversation과 Game에서는 <kbd>Enter</kbd>를 누르세요. 메시지 상자의 플레이스홀더와 한 번 표시되는 팁에도 이 안내가 나옵니다.

보낸 메시지가 나타나고, 이어서 답변이 작성되는 대로 **Streaming speed**(스트리밍 속도)에 설정된 속도로 표시됩니다. 한 채팅에서 동시에 생성할 수 있는 답변은 하나뿐입니다. 답변이 스트리밍되는 동안 **Send**는 정지 버튼으로 바뀝니다.

작동하지 않는 경우: 채팅에 모델이 설정되어 있지 않으면 답변이 바로 실패하고, 설정된 연결이 없다는 메시지가 나타납니다. [채팅 설정](chat-settings.md)에서 모델을 고르세요.

### Send on Enter

**Settings → Chatting → Message box**(설정 → 채팅 중 → 메시지 입력창)에 있습니다. 채팅 모드마다 토글이 하나씩 있으며, 설정한 기기에 저장되므로 휴대폰과 컴퓨터에서 다르게 설정할 수 있습니다.

| 채팅 모드 | 기본값 | 꺼져 있을 때 |
| --- | --- | --- |
| Roleplay | 꺼짐 | <kbd>Enter</kbd>를 누르면 줄이 바뀌고, <kbd>Ctrl</kbd>+<kbd>Enter</kbd>(Mac에서는 <kbd>Cmd</kbd>+<kbd>Enter</kbd>)나 **Send**로 보냅니다. |
| Conversations | 켜짐 | <kbd>Ctrl</kbd>+<kbd>Enter</kbd>(Mac에서는 <kbd>Cmd</kbd>+<kbd>Enter</kbd>)로 보냅니다. |
| Game | 켜짐 | <kbd>Ctrl</kbd>+<kbd>Enter</kbd>(Mac에서는 <kbd>Cmd</kbd>+<kbd>Enter</kbd>)로 보냅니다. |

Roleplay(롤플레이)는 메시지가 길고 줄바꿈이 자주 필요해서 기본값이 꺼짐입니다. Professor Mari에게는 별도의 토글인 **Enter sends to Professor Mari**(Enter로 Professor Mari에게 전송)가 **Settings → General → Professor Mari**(설정 → 일반 → Professor Mari)에 있습니다.

## 이미지와 파일 첨부

1. 입력 막대의 더하기 버튼을 탭하세요. 컴퓨터에서는 버튼 위에, 휴대폰에서는 화면 아래에서 올라오는 시트로 메뉴가 열립니다. 휴대폰에서 입력하는 동안에는 텍스트 공간을 확보하도록 더하기 버튼과 **Model and persona**(모델 및 페르소나) 버튼이 하나의 화살표 버튼으로 접힙니다. 화살표를 탭하면 다시 나타납니다.
2. **Attach files or photos**(파일 또는 사진 첨부)를 고르고 파일을 선택하세요. 입력란 위에 작은 칩으로 표시됩니다.
3. 평소처럼 보내세요.

메뉴를 열지 않고 메시지 상자에 그림이나 파일을 붙여넣거나 끌어다 놓아도 됩니다.

Marinara는 이미지, PDF 파일, 일반 텍스트 파일(`.txt`, `.md`, `.markdown`, `.json`, `.jsonl`, `.csv`, `.log`, `.xml`, `.yaml`, `.yml`)을 받습니다. 파일 하나의 크기는 20 MB 이하여야 합니다. 이보다 큰 파일이나 지원하지 않는 형식은 안내와 함께 거부됩니다.

보낼 그림을 직접 생성하려면 [그림 생성하기](#generate-a-picture)를 참고하세요.

모델이 비전 기능을 지원해야만 이미지를 볼 수 있습니다. 텍스트만 처리하는 모델이라면 **Chat settings → Advanced parameters**(채팅 설정 → 고급 매개변수)에서 **Image captioning**(이미지 캡셔닝)을 켜세요. 기본값은 꺼짐입니다. 그러면 Marinara가 직접 고른 모델로 각 이미지를 글로 설명하고, 이미지 대신 그 설명을 보냅니다.

## 그림 생성하기

더하기 메뉴의 **Attach**(첨부) 섹션에 있는 **Generate a picture**(그림 생성)는 이미지 연결로 그림을 만들고 다음 메시지에 첨부합니다. `/photo`를 입력해도 열리며, 명령어 뒤에 쓴 내용이 설명으로 들어갑니다.

1. **What it shows**에 그림을 설명하세요. 채팅의 스타일 프로필과 아트 스타일을 더해 입력한 그대로 이미지 모델에 보냅니다.
2. 선택 사항: **Who's in it**에서 그림에 나올 캐릭터를 체크하고, 페르소나를 넣으려면 **Me**(나)를 체크하세요. 이들의 외모가 설명에 추가됩니다.
3. 선택 사항: **Write the prompt for me**를 켜세요. 그러면 입력한 글을 그대로 보내는 대신 채팅의 Prompt Model이 설명과 선택한 인물들의 외모를 이미지 프롬프트로 바꿉니다. 이 내용만 읽으며 채팅은 읽지 않습니다. 스위치 상태는 모든 채팅에 공통으로 기억됩니다. 채팅에 Prompt Model이 없거나 모델이 실패하면 양식에 이유가 표시되고 그림은 생성되지 않습니다.
4. **Shape**를 **Square**, **Wide**, **Tall** 중에서 고르세요. **Library → Chat setups → Image settings → Canvases**(라이브러리 → 채팅 구성 → 이미지 설정 → 캔버스)의 **Portraits**(초상화), **Backgrounds**(배경), **Illustrations**(일러스트) 크기를 사용하되 선택한 모양을 유지합니다.
5. **Generate**(생성)를 고르세요. 그림 생성에는 1분 정도 걸릴 수 있습니다. Settings에서 **Review prompts before sending**(전송 전 프롬프트 검토)이 켜져 있으면 먼저 프롬프트를 보고 편집할 수 있습니다.
6. **How it's sent**에서 모델이 그림을 읽는 방식을 고르세요. **Sent in the chat**는 사용자가 그림을 보냈다고 읽게 하고, **Reference for the narrator**는 이야기의 일부가 아닌 사용자의 참조 그림으로 읽게 합니다. 양식을 열 때마다 Conversation은 **Sent in the chat**, Roleplay는 **Reference for the narrator**로 시작합니다. 모델은 그림에 대해 작성한 설명을 읽습니다.
7. **Attach**를 고르세요. 첨부 파일처럼 입력란 위에 그림이 칩으로 표시되고 다음 메시지와 함께 전송됩니다.

첨부하기 전에 **Edit**(편집)를 누르면 전체 이미지 뷰어에서 그림이 열립니다. 프롬프트를 바꿔 재생성하거나, 연결이 지원한다면 영역을 칠해 편집할 수 있습니다. **Attach**는 뷰어에서 마지막으로 선택한 그림을 사용합니다. **Change description**은 첫 단계로 돌아갑니다.

첨부하지 않은 그림은 양식을 닫을 때 모두 삭제됩니다. 채팅을 바꾸거나 페이지를 새로고침할 때도 마찬가지이므로 시도한 그림으로 채팅 갤러리가 가득 차지 않습니다. 첨부한 그림은 갤러리에 남습니다.

NovelAI 이미지 모델에서는 선택한 인물 중 이미지 태그가 있는 인물마다 그림 안에서 별도의 캡션을 갖습니다. **Write the prompt for me**가 켜져 있으면 Prompt Model이 이 캡션도 작성합니다. 검토 화면에 캡션이 표시되며 확인한 프롬프트와 함께 전달됩니다.

인물의 아바타를 이미지 모델에 참조 그림으로 보낼지는 채팅 자체 설정을 따릅니다. Conversation은 셀카 설정, Roleplay는 Illustrator 설정, Game은 Game 자체 설정을 사용합니다. 전송했다면 그림 아래에 이를 알리는 줄이 표시됩니다.

첨부한 그림은 갤러리와의 연결을 유지합니다. 보낸 메시지에서 그림을 클릭하면 이미지 뷰어가 열리고 **Regenerate**(재생성)와 프롬프트가 표시됩니다. 새 버전은 메시지의 그림을 교체하며, 갤러리에서 삭제하면 메시지에서도 사라집니다.

Conversation은 셀카와 마찬가지로 채팅의 이미지 연결을 사용합니다. Roleplay는 Illustrator 에이전트의 이미지 연결을 사용합니다. 지정된 연결이 없으면 Marinara가 기본 이미지 연결을 사용합니다.

## 더하기 메뉴

더하기 메뉴에는 **Attach files or photos**, **Generate a picture** 외에도 자주 쓰는 [슬래시 명령어](slash-commands.md)가 행으로 표시되므로 명령어를 외울 필요가 없습니다.

| 섹션 | Conversation | Roleplay |
| --- | --- | --- |
| **Attach** | **Attach files or photos**, **Generate a picture** | **Attach files or photos**, **Generate a picture** |
| **Fun** | **Selfie**(셀카), **Video message**(동영상 메시지), **Games**, **Roll dice**(주사위 굴리기) | **Illustrate**(이미지 생성), **Video clip**, **Roll dice**, **Random event**, **HTML panel** |
| **Reference**(참조) | **Link with @**(@로 연결) | 없음 |
| **Chat**(채팅) | **Status**(상태), **Remind me**, **New scene**, **Messages**(메시지), **Peek prompt**(프롬프트 미리보기), **Help**(도움말) | **Guide the reply**, **Impersonate**, **Speak as**, **Text a character**, **New scene**, **Messages**, **Peek prompt**, **Help** |

- **Games**, **Random event**, **Peek prompt**, **Help**는 `/games`, `/random`, `/prompt`, `/help`를 입력한 것처럼 즉시 실행됩니다. 입력하던 내용은 상자에 남습니다. **Peek prompt**는 [프롬프트 미리보기](peek-prompt.md)를 엽니다.
- 다른 명령어 행은 컴퓨터에서는 창으로, 휴대폰에서는 화면 아래에서 올라오는 시트로 양식을 엽니다. 양식에서 세부 내용을 입력하면 **Same as typing** 아래에 실행할 명령어가 표시됩니다. 기본 버튼은 명령어를 직접 입력한 것처럼 실행하며, 입력하던 내용은 상자에 남습니다.
  - **Video message**는 누구인지 묻습니다. **Selfie**는 그림에 누가 나오는지 묻습니다. 채팅의 캐릭터들과 페르소나인 **Me**를 원하는 만큼 고르세요. 처음 고른 인물이 셀카를 보내며 나머지는 함께 등장합니다. 그림에 무엇을 담을지도 묻습니다.
  - **Guide the reply**는 답할 인물 또는 **Anyone**과 이야기가 나아갈 방향을 묻습니다.
  - **Status**는 상태를 묻고, 캐릭터가 여럿인 채팅에서는 캐릭터도 묻습니다.
  - **Roll dice**는 `1d20`으로 시작하며 d4부터 d100까지 버튼이 있습니다. `2d6+3`처럼 원하는 주사위를 입력할 수 있습니다.
  - **Remind me**는 시간과 분 또는 **15 min** 같은 버튼으로 대기 시간을 정하고, 무엇을 알려 줄지 묻습니다.
  - **Impersonate**(Roleplay)는 하위 메뉴입니다. [하위 메뉴](#submenus-and-more)를 참고하세요. **Write it as a draft**는 먼저 편집할 수 있도록 메시지 상자에 답변을 넣습니다. **Post it**은 답변을 작성하고 즉시 보냅니다. 둘 다 방향을 선택적으로 지정할 수 있습니다. **Impersonate prompt**는 이 채팅에서 Impersonate에 쓰는 지시를 보여 주며, 수정하거나 **Reset to default**(기본값으로 초기화)로 되돌릴 수 있습니다. [가이드 생성과 Impersonate](guided-and-impersonate.md)를 참고하세요.
  - **Speak as**(Roleplay)는 말할 인물과 메시지를 묻습니다. `/as`처럼 상자에 첨부한 파일은 그 캐릭터의 메시지와 함께 전송됩니다. 메시지와 첨부를 모두 비워 두면 캐릭터가 직접 답변을 작성합니다.
  - **Text a character**(Roleplay)는 받을 캐릭터와 내용을 묻고, 연결된 Conversation이 있으면 연결된 채팅과 개인 채팅 중 어디로 보낼지도 묻습니다. [이야기에서 캐릭터에게 문자 보내기](connected-chats.md#text-a-character-from-the-story)를 참고하세요.
  - **New scene**은 무슨 일이 일어나는지 묻습니다. 비워 두면 지금까지의 대화를 이어갑니다. `/scene`처럼 채팅에서 Roleplay 장면을 분기합니다.
  - **HTML panel**(Roleplay)은 패널에 무엇을 표시할지 묻고 **Map**(지도), **Letter**(편지), **Notice board**, **Character sheet**(캐릭터 시트)라는 시작 항목 4개를 제공합니다. 패널은 스크립트 없이 그려지므로 말을 옮기는 보드가 아니라 그림입니다.
  - **Messages**는 **Hide messages**, **Unhide messages**, **Go to message**가 있는 하위 메뉴입니다. 처음 두 항목은 채팅의 첫 메시지부터 세어 메시지 하나 또는 처음과 마지막 번호를 묻습니다. Roleplay의 **Hide messages**는 캐릭터 한 명에게만 메시지를 숨길 수 있습니다. **Go to message**는 번호 하나를 묻고 해당 위치로 스크롤합니다.
  - **Illustrate**에는 4~9처럼 그림에 참고할 메시지 범위, 등장인물(채팅의 캐릭터들과 **Me**를 원하는 만큼 선택하거나, 아무도 선택하지 않아 장면에 맡기기), 그림에 담을 내용을 지정할 수 있습니다. 범위를 비워 두면 최신 메시지를 사용합니다.
  - 메시지가 없는 알림처럼 빠진 내용이 있으면 양식이 실행 전에 해당 필드에 알려 줍니다.
  - 양식을 닫아도 실행할 때까지 그 채팅에서 입력한 내용이 유지됩니다.
  - 답변이 아직 생성 중이면 양식의 버튼은 답변이 끝날 때까지 기다립니다.
  - 이름이 같은 두 캐릭터는 명령어가 구별할 수 없어 선택할 수 없습니다. **Selfie**에서 Me라는 이름을 가진 캐릭터처럼 명령어가 다른 인물로 읽을 이름도 마찬가지입니다. **Illustrate**는 인물을 목록으로 쓰므로 쉼표나 따옴표가 있는 이름, 페르소나와 이름이 같은 캐릭터가 있을 때의 **Me**도 선택할 수 없습니다. **Selfie**는 이름에 쉼표나 따옴표가 있는 캐릭터가 셀카를 보내게 할 수는 있지만 그 캐릭터를 함께 등장하는 인물 목록에 넣을 수는 없습니다. 양식에서 이를 알리고 먼저 고르도록 안내합니다. **Illustrate**는 100자를 넘는 이름도 거부합니다.
- **Link with @**는 `@`를 입력하고, 직접 `@`를 입력했을 때처럼 채팅의 캐릭터 목록을 엽니다.

### 하위 메뉴와 More

**Impersonate**나 **Messages**처럼 화살표가 있는 행은 그 자리에서 선택 항목을 엽니다. 메뉴는 열린 채로 유지되며 맨 위에는 현재 위치의 이름이 있는 뒤로 가기 행이 표시됩니다. <kbd>Right arrow</kbd>로 하위 메뉴를 열고 <kbd>Left arrow</kbd>나 <kbd>Escape</kbd>로 돌아가세요. 최상위 메뉴에서 <kbd>Escape</kbd>를 누르면 메뉴가 닫힙니다.

마지막 행인 **More**는 모든 명령어 행과 각 행의 고정 버튼이 있는 목록을 엽니다. 처음에는 모든 행이 고정되어 최상위 메뉴에 있습니다. 행의 고정 버튼(**Move … to More**)을 누르면 최상위 메뉴에서 빠집니다. 해당 행은 **More**에 남으며, **Keep … in the menu**로 다시 고정할 수 있습니다. 고정된 행의 순서를 바꾸려면 손잡이를 끌거나, 손잡이에 포커스를 맞추고 <kbd>Alt</kbd> + <kbd>Up</kbd> 또는 <kbd>Down</kbd>을 누르세요.

Roleplay와 Conversation은 각각 고정 상태를 따로 유지합니다. 설정과 함께 저장되므로 사용하는 모든 기기에 같은 메뉴가 표시됩니다.

행은 채팅에서 해당 명령어를 사용할 수 있을 때만 표시됩니다. **Generate a picture**, **Selfie**, **Video message**, **Illustrate**, **Video clip**에는 Illustrator 에이전트가 필요합니다.

방향키로 메뉴 안에서 이동하고 <kbd>Enter</kbd>로 선택하세요. <kbd>Escape</kbd>는 메뉴를 닫습니다. 휴대폰에서는 시트를 아래로 당기거나 바깥을 탭하면 닫힙니다.

## 메시지 안에 갤러리 이미지 표시하기

첨부 파일은 모델이 보는 용도입니다. 갤러리 링크는 메시지 본문 안에 이미지를 표시해 직접 볼 수 있게 합니다. 메시지는 Markdown 이미지 문법을 지원하며, Marinara는 `card://` 링크를 갤러리 파일로 해석합니다.

```text
![a caption](card://characters/<character-id>/gallery/<filename>.png)
```

Roleplay에서는 채팅의 에셋 브라우저가 링크를 대신 넣어 줄 수 있습니다. 메시지, 인사말, 예시 대화에 직접 붙여 넣어도 됩니다.

캐릭터 자신의 갤러리에는 휴대 가능한 `card://self/gallery/<filename>` 형식을 쓰세요. 캐릭터를 내보냈다가 가져온 뒤에도 계속 작동합니다. 갤러리의 **Copy image reference**(이미지 참조 복사) 버튼이 이 형식을 만듭니다. [캐릭터 갤러리](../characters/galleries.md#reuse-a-gallery-image-in-messages-and-greetings)를 참고하세요.

## 답변 스트리밍

스트리밍은 답변을 한꺼번에 보여 주지 않고 단어 단위로 보여 줍니다. 이 설정은 **Settings → Chatting → Responses**(설정 → 채팅 중 → 응답)에 있습니다.

| 설정 | 기본값 | 하는 일 |
| --- | --- | --- |
| **Enable streaming**(스트리밍 활성화) | 켜짐 | 답변을 쓰이는 대로 보여 줍니다. 끄면 모델이 다 쓴 뒤에 답변 전체가 나타납니다. |
| **Streaming speed**(스트리밍 속도) | 50 | 1에서 100까지의 슬라이더입니다. 값이 낮을수록 타자기 효과가 느려집니다. 모델이 글을 쓰는 속도는 바뀌지 않습니다. |
| **Trim incomplete sentences from the response**(응답에서 완성되지 않은 문장 제거) | 꺼짐 | 답변을 저장하기 전에 끝의 미완성 문장을 지웁니다. 온전히 끝난 답변과 명령문 형태의 마무리는 그대로 둡니다. |

## 입력 중 표시와 진행 표시

첫 단어가 도착하기 전에는 캐릭터 이름과 함께 움직이는 점 세 개가 보입니다. 그룹 채팅에서는 답변하는 모든 캐릭터의 이름이 표시됩니다. 서버가 프롬프트를 준비하는 동안에는 진행 문구가 아래 라벨을 차례로 보여 줍니다. 일부 단계는 채팅에서 해당 기능을 쓸 때만 실행되므로, 모든 문구가 보이지는 않을 수 있습니다.

- **Preparing context...**
- **Building prompt...**
- **Scanning lorebooks...**
- **Recalling memories...**
- **Running agents...**
- **Retrieving knowledge...**
- **Generating...**

캐릭터의 상태가 바쁨이나 자리 비움이면 점 대신 대기 표시가 나타납니다. 캐릭터가 응답할 수 있게 되면 답변이 시작됩니다.

## 모델의 생각 보기

일부 모델은 "thinking"이라고 부르는 숨은 추론 과정을 함께 돌려줍니다. 답변에 추론이 있으면 메시지에 뇌 모양 아이콘인 **View model thoughts**(모델의 생각 보기)가 나타납니다. 클릭하면 추론 내용을 읽을 수 있습니다.

이 기능이 작동하려면 모델이 추론 내용을 돌려줘야 합니다. 일부 모델은 추론을 평범한 텍스트 태그로 감쌉니다. 그런 모델이라면 생성 설정에서 **Thinking tags**(추론 태그)를 지정해 Marinara가 추론과 답변을 나눌 수 있게 하세요. [생성 파라미터](../prompts/generation-parameters.md)를 참고하세요.

## 답변 멈추기

정지 버튼을 클릭하세요. 답변이 스트리밍되는 동안에는 **Send** 버튼이 정지 버튼입니다. 이미 들어온 텍스트는 대개 남습니다. 직접 멈춘 경우에는 오류가 표시되지 않습니다.

## 다시 입력하지 않고 재시도하기

마지막 메시지가 내가 보낸 것이고 AI가 답하지 않았다면, 입력란을 비워 둔 채 **Send**를 클릭하세요(또는 <kbd>Enter</kbd>를 누르세요). Marinara는 같은 메시지를 다시 올리지 않고 새 답변을 시작합니다. Conversation(대화)에서는 이 상태일 때 버튼에 원형 화살표가 표시됩니다. 입력란에 쓰다 만 글이 있으면 **Send**는 그 글을 보냅니다.

Roleplay에서는 AI가 이미 답한 뒤에도 빈 **Send**로 완전히 새로운 답변을 시작합니다. 앞 답변에 덧붙이지는 않습니다. 앞 답변을 늘리려면 해당 답변의 **⋯** 메뉴에서 **이어 쓰기**를 선택하거나 `/continue`를 쓰세요. [메시지 조작](messages.md)을 참고하세요.

## 생성 오류가 떴을 때

답변에 실패하면 화면 아래에 토스트(짧은 팝업 메시지)가 몇 초 동안 나타나고, 내 메시지에 **Failed · Retry**(실패 · 다시 시도) 줄이 표시됩니다. 이유를 다시 보려면 **Failed**를, 답변을 다시 요청하려면 **Retry**를 클릭하세요. 토스트의 텍스트는 복사할 수 있습니다.

채팅의 연결에 문제가 있는 경우(서버에 접속할 수 없거나, 키가 거부되었거나, 연결의 크레딧이 소진된 경우) 토스트가 한 문장으로 설명하며, 해당 연결의 페이지를 여는 **Open connection**(연결 열기) 버튼을 표시합니다.

Marinara는 그 밖의 일부 오류를 다음에 할 일로 바꾸어 안내합니다.

| 원인 | 토스트가 알려 주는 내용 |
| --- | --- |
| 모델이 지원하지 않는 파라미터를 거부함 | **Chat settings → Advanced parameters**를 열고 그 파라미터의 **Send**를 끄세요. |
| 모델이 요구하는 파라미터가 꺼져 있음 | 같은 곳에서 **Send**를 다시 켜세요. |
| 답변이 비어 있는 채로 돌아옴 | 메시지를 다시 보내세요. |
| 이미 답변을 생성하고 있음 | 기다리거나 정지 버튼으로 멈추세요. |
| 설정된 연결이 없음 | 채팅에 연결을 설정하세요. |

오류가 계속되면 [문제 해결](../TROUBLESHOOTING.md)을 참고하세요.

## 느린 연결과 모바일 탭

긴 답변은 시간이 걸릴 수 있습니다. 언제든 멈출 수 있습니다. 휴대폰에서는 다른 곳으로 전환하면 브라우저가 채팅 탭을 잠시 멈출 수 있습니다. 그때 답변이 스트리밍 중이었다면 Marinara는 **Finishing in background...**를 표시한 뒤 서버에서 답변이 끝났는지 확인합니다. 답변이 나타나지 않으면 잠시 뒤에 채팅을 새로 고치세요.
