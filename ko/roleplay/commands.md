# Roleplay 명령어

명령어는 Roleplay(롤플레이) 채팅에서 캐릭터가 스스로 할 수 있는 행동입니다. 캐릭터는 답변 안에 `[illustrate: ...]`처럼 짧은 대괄호 문구로 명령어를 작성합니다. Marinara는 대괄호 안을 읽고 행동을 실행한 뒤 메시지에서 그 문구를 숨깁니다. 요청하지 않아도 캐릭터가 그림을 보여 주거나, 소리를 재생하거나, 비밀을 간직하거나, 전투를 시작하게 하려면 사용하세요. 모두 선택 사항이며 처음에는 꺼져 있습니다.

<a id="turn-on-a-command"></a>

## 명령어 켜기

1. **Chat settings → Agents**를 열고 **Commands**(명령어)를 펼치세요.
2. 맨 위의 **Commands** 스위치를 켜세요. 안에 있는 명령은 모두 꺼진 상태로 시작합니다.
3. 원하는 명령을 켜세요. 회색으로 표시된 명령에는 아직 필요한 것이 표시됩니다.

- **Illustrations**(일러스트), **Video clips**(동영상 클립): 이 채팅에 Illustrator 에이전트를 추가하세요.
- **Combat**(전투): 이 채팅에 Combat 에이전트를 추가하세요.
- **Soundtrack**(사운드트랙): Music DJ 에이전트를 추가하고 에이전트를 켜세요.
- **Whisper**(귓속말): 일대일 채팅이나 **Individual**(개별) 생성을 쓰는 그룹 채팅을 사용하세요.
- **Sound Cues**(사운드 큐): Game Assets의 소리를 재생할 때는 따로 필요한 것이 없습니다. 새 소리를 생성하려면 효과음이 켜진 Music & Sound Effects(음악 및 효과음) 연결을 고르세요.
- **Gallery Pictures**(갤러리 사진): 각 캐릭터의 Gallery에서 설명을 붙인 사진입니다. 이모지와 스티커를 제외하고 최신 사진을 최대 20개 제공합니다. [사진 설명하기](../characters/galleries.md#describe-pictures)를 참고하세요.
- **Documents**(문서), **HTML Artifacts**(HTML 아티팩트), **Personal Notes**(개인 메모), **Reminders**(미리 알림), **Rolls**(주사위 굴리기), **Direct Messages**(DM), **Interruptions**(끼어들기): 따로 필요한 것이 없습니다.

**Rolls**, **Combat**, **Documents**, **Whisper**는 사용할 대상도 정합니다. **All**(모두) 캐릭터 또는 **Narrator**(내레이터)만 허용할 수 있습니다. 내레이터는 **Narrator character**(내레이터 캐릭터)에서 고른 캐릭터입니다. 내레이터 전용 명령어를 사용하고 모두의 메모, 미리 알림, 귓속말을 읽을 수 있습니다.

작동하지 않는 경우: 회색으로 표시된 명령은 필요한 에이전트나 채팅 유형이 빠져 있는 것입니다. 스위치 아래의 문구를 읽어 보세요.

<a id="illustrations"></a>

## 일러스트

시작하기 전에: 채팅에 Illustrator 에이전트를 추가하고 **Illustrations**를 켜세요.

캐릭터는 `[illustrate: subject="..." characters="..."]`로 이미지를 요청할 수 있습니다. 이미지는 채팅의 Illustrator 설정을 사용하며 메시지 아래에 나타납니다.

**Render in-line**(본문 안에 표시)을 켜면 각 이미지가 메시지 안, 캐릭터가 명령을 적은 위치에 표시됩니다. 이미지를 선택하면 프롬프트를 볼 수 있고, **X**로 제거할 수 있습니다. 이 설정은 새 이미지에만 적용됩니다. Illustrator 에이전트가 스스로 만드는 이미지와 비주얼 노벨 레이아웃은 바뀌지 않습니다.

`/illustrate`로 직접 일러스트를 만들 수도 있습니다. Roleplay에서는 Illustrator 에이전트가 필요합니다.

<a id="sound-cues"></a>

## 사운드 큐

**Sound Cues**를 켜면 캐릭터가 `[sound: description="..."]`로 짧은 소리를 재생할 수 있습니다. Marinara는 먼저 [게임 에셋](../game/game-assets.md)에서 일치하는 효과음을 찾습니다. 기본 제공 소리, 업로드한 소리, 이전에 생성한 소리가 대상입니다. Game Mode(게임 모드)와 같은 방식으로 폴더명과 파일명의 단어로 찾으며, [의미로 에셋 찾기](../game/game-assets.md#match-assets-by-meaning)가 켜져 있으면 의미로도 찾습니다.

일치하는 소리가 없을 때의 동작은 **Sound source**(사운드 소스)로 정합니다.

| 옵션 | 일치하는 효과음이 없을 때 |
| --- | --- |
| **Library, then generate**(라이브러리에 없으면 생성)(기본값) | Marinara가 **Sound effects connection**(효과음 연결)으로 새 소리를 생성하고 Game Assets에 저장해 나중의 사운드 큐에서도 찾을 수 있게 합니다. |
| **Library only**(라이브러리만) | 소리를 재생하지 않습니다. Marinara가 아무것도 생성하지 않으므로 연결이 필요하지 않습니다. |

작동하지 않는 경우: **Library only**에서는 어떤 소리인지 파일 이름에 적힌 소리를 업로드하거나 **Match assets by meaning**(의미로 에셋 찾기)을 켜세요.

<a id="artifacts-on-demand"></a>

## 요청형 아티팩트

**HTML Artifacts**를 켜면 내레이터가 이야기 속 물건 하나를 만들 수 있습니다. 마법서 한 페이지, 표지판, 편지에 그린 스케치, 터미널 출력 화면 같은 것입니다. 명령은 `[html: prompt="..."]`입니다. 에이전트가 필요하지 않습니다. `/html <what you want>`로 직접 요청할 수도 있습니다.

아티팩트는 답변이 끝난 뒤 내레이터가 명령을 넣은 위치에 나타납니다. 비주얼 노벨 레이아웃에서는 표시만 보입니다. 답변 하나에 아티팩트를 최대 3개까지 만들 수 있으며, 하나하나가 별도의 모델 요청입니다. 요청은 **Immersive HTML** 에이전트에 연결이 있으면 그 연결을, 없으면 기본 에이전트 연결을, 그것도 없으면 채팅의 연결을 씁니다. 동시에 몇 개를 실행할지는 그 연결의 **Parallel requests** 설정(연결 편집기에 있음)이 정합니다. 단순히 꾸민 페이지라면 기본 제공 **Documents** 종류가 무료이고 바로 나옵니다.

내레이터는 아티팩트의 HTML을 보지 않습니다. 이후 턴에는 아티팩트의 읽을 수 있는 텍스트와 모습에 대한 한 줄 설명으로 이루어진 짧은 일반 텍스트 버전을 봅니다. 메시지 아래의 "used html command" 표시를 열어 그 텍스트를 읽거나 편집하거나 아티팩트를 삭제하세요. 삭제하면 내레이터의 기억에서도 사라집니다. 아티팩트 생성에 실패하면 표시에서 이유를 알려 줍니다.

<a id="let-characters-start-a-fight"></a>

## 캐릭터가 전투를 시작하게 하기

시작하기 전에: **Library → Agents**(라이브러리 → 에이전트)에서 **Combat**을 설치하고, 이 채팅에 **Combat** 에이전트를 추가한 다음, **Combat**(전투) 명령을 켜세요.

그러면 캐릭터가 장면이 전투로 이어질 때 `[combat]`으로 전투를 시작할 수 있습니다. 그러면 Combat 에이전트가 현재 장면을 바탕으로 전투 추적을 시작합니다. 이 명령어가 켜져 있으면 Combat 에이전트는 답변마다 실행되지 않습니다. `[combat]` 명령어가 나온 뒤나 이미 전투가 진행 중일 때만 실행됩니다.

**Who can start combat**(전투를 시작할 수 있는 대상)에서 **All** 캐릭터 또는 **Narrator**만 허용하도록 고르세요. **Encounter**로 직접 전투를 시작할 수도 있습니다. [전투 조우(Roleplay)](combat-encounters.md)를 참고하세요.

<a id="whispers-and-secrets"></a>

## 귓속말과 비밀

답변 안의 비공개 방백, 비밀, 환영을 사용하려면 **Whisper**를 켜세요. 명령어는 `[whisper: character="name" text="the secret"]`입니다. 채팅의 캐릭터 한 명 또는 내 페르소나를 정확히 지정하세요. 해당 캐릭터, 내레이터, 보낸 사람만 프롬프트로 그 텍스트를 받습니다. 보낸 사람은 귓속말한 캐릭터이며, Impersonate를 사용하면 내 페르소나입니다. Marinara는 알 수 없거나 모호한 이름이 지정된 귓속말을 무시하므로 비밀이 새어 나가지 않습니다.

- **Reveal a secret**(비밀 드러내기)은 귓속말을 화면에 보여 줍니다. 내가 보는 화면만 바뀌고 캐릭터가 아는 내용은 바뀌지 않습니다. 내 페르소나에게 보낸 귓속말은 바로 보입니다.
- **Edit whisper**(귓속말 편집)로 텍스트를 고친 다음 **Save**(저장)를 누르세요. 귓속말을 삭제하려면 텍스트를 지우고 **Save**를 누르세요. **Cancel**(취소)을 누르면 그대로 남습니다.
- 내 메시지에 귓속말을 적어 캐릭터 한 명에게 귓속말을 보낼 수 있습니다. 캐릭터나 내레이터의 메시지를 편집할 때도 같은 대괄호 문법이 작동합니다. 텍스트는 `text="I love you."`처럼 쓸 수 있으며 여러 줄에 걸쳐 작성해도 됩니다.
- 귓속말만 있는 메시지는 받지 않는 캐릭터에게 숨겨집니다.
- **Hide from AI**(AI에게서 숨기기)로 메시지를 일부 캐릭터에게 숨기면, 귓속말 수신자는 귓속말은 그대로 받지만 메시지의 나머지 부분은 받지 않습니다.

에이전트도 귓속말을 읽을 수 있습니다.

- 귓속말을 읽는 에이전트는 Echo Chamber, 트래커, Lorebook Keeper, Long-Term Memory입니다. 그룹 채팅에서는 **Smart**(스마트) 응답 순서도 귓속말을 읽으므로, 귓속말 때문에 그 캐릭터가 다음에 답하게 될 수 있습니다.
- 각 귓속말에는 비공개 표시와 수신자 이름이 붙습니다. 에이전트가 이를 바탕으로 작성한 로어북 항목이나 트래커 메모 등은 다른 캐릭터에게도 전달될 수 있습니다.
- 호스팅한 멀티플레이어 방에서는 에이전트와 **Smart** 응답 순서가 귓속말을 받지 않습니다.
- Relationship Tracker와 Memory Nag는 채팅을 직접 읽으며 귓속말은 보지 않습니다.

## Merged 그룹의 메모

**Merged (Narrator)** 생성에서는 하나의 답변이 모든 캐릭터의 말을 전하므로 내레이터가 메모와 미리 알림을 모두 관리합니다.

- 캐릭터를 지정하지 않은 메모는 기억해 둘 이야기 흐름을 위한 내레이터 자신의 메모입니다. **Narrator character**를 골랐다면 그 캐릭터의 메모가 됩니다.
- 내레이터는 특정 캐릭터의 비밀이나 계획처럼 캐릭터 한 명을 위한 메모도 보관할 수 있습니다. 프롬프트에서 그 메모는 해당 캐릭터만 아는 내용으로 표시됩니다.
- 그룹을 **Individual** 생성 방식으로 바꾸면 각 메모는 다시 원래 소유자의 메모로 처리됩니다. 캐릭터는 다시 자신의 메모만 받으며, 내레이터 캐릭터는 계속 모든 메모를 읽습니다.

<a id="your-private-notes"></a>

## 나만의 비공개 메모

**Personal Notes**를 켠 다음 내 메시지에 `[notes: content="your private note"]`를 적으세요. 이 메모는 내레이터만 받으며, 다른 캐릭터나 공용 에이전트에게는 전달되지 않습니다. 메시지의 명령 세부 정보에서 편집하거나 삭제하세요. 캐릭터가 비활성화되거나 그룹에서 제거되면 내레이터는 그 캐릭터의 메모를 더 이상 받지 않습니다. 캐릭터를 다시 켜면 메모가 돌아옵니다.

메시지 하나에 메모를 남길 수도 있습니다.

1. 메시지의 **⋯**(**More actions**(추가 작업))을 클릭하고 **Bookmark, pin or note**(북마크, 핀 또는 메모)를 선택하세요. 휴대폰이나 태블릿에서는 대신 메시지를 길게 누르세요.
2. **Private note**(비공개 메모)를 작성하세요. 기본적으로 메모는 비공개로 유지되며 모델에 전송되지 않습니다.
3. 모델과 공유하려면 **Narrator sees the note**(서술자에게 메모 표시)를 켜세요. 그룹에서는 그 아래 목록에서 캐릭터를 고르세요. 그 캐릭터만 해당 메시지 옆에 붙은 메모를 받습니다. 공유하려면 일대일 채팅이나 **Individual** 그룹 생성이 필요합니다.

**Remove note**(메모 삭제)는 공유도 중단합니다.

<a id="video-clips"></a>

## 동영상 클립

시작하기 전에: 채팅에 Illustrator 에이전트를 추가하고 Illustrator의 **Scene videos**(장면 비디오)에서 동영상 연결을 고르세요.

**Video clips**를 켜면 캐릭터가 `[video: subject="the moment" motion="what moves and how the camera moves" characters="names"]`로 중요한 순간의 짧은 클립을 요청할 수 있습니다. 모델은 동작이 중요한 순간에는 `[illustrate]`보다 이 명령을 우선하도록 지시받습니다. 클립은 Illustrator의 **First frame**(첫 프레임)에 지정된 그림에서 시작합니다(새 Illustrator 그림, 캐릭터의 아바타나 스프라이트, 또는 없음). 준비되면 답변 안에서 재생됩니다. 캐릭터는 **Video Run Interval**(동영상 실행 간격)이 허용할 때만 클립을 요청할 수 있으며, 각 클립은 **Max videos per reply**(응답당 동영상 수) 한도에 포함됩니다(**Settings → Media → Video generation**(설정 → 미디어 → 동영상 생성)).

<a id="character-interruptions"></a>

## 캐릭터의 끼어들기

**Interruptions**를 켜면 캐릭터가 상황에 맞을 때 가장 최근 메시지를 끊을 수 있습니다. 명령어는 `[interrupt: part="a verbatim phrase of at least three words"]`입니다. Marinara는 답변 바로 전 메시지에서 해당 구절을 찾아 그 구절 뒤에서 메시지를 끊고 대시를 붙입니다. 중간에 끊긴 대사도 닫는 따옴표는 유지합니다. 구절이 없거나 두 번 나오면 메시지를 바꾸지 않습니다.

원본을 되돌리려면 답변의 명령 정보를 열고 **Restore original message**(원본 메시지 복원)를 선택하세요. 재생성하면 먼저 원본 전체를 복원하므로 새 답변이 다시 선택할 수 있습니다. 기존 스와이프를 고르면, 복원하지 않은 한 그 스와이프의 끼어들기가 적용됩니다. 나중에 직접 편집한 내용은 유지됩니다.

## 관련 가이드

- [Roleplay Mode: 시작하기](getting-started.md)
- [전투 인카운터(Roleplay)](combat-encounters.md)
- [Illustrator 에이전트](../media/illustrator-agent.md)
- [슬래시 명령어 참조](../chats/slash-commands.md)
- [캐릭터가 사용할 명령어 고르기](../conversation/getting-started.md#choose-which-commands-a-character-can-use)(Conversation 모드)
