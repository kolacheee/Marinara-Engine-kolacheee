# 모양 설정

이 가이드에서는 Marinara의 색상, 글자 크기, 간격, 배경, 채팅 버튼과 창을 바꾸는 **Appearance**(모양) 탭을 설명합니다. 옆에 있는 **Conversation**(대화), **Roleplay**(롤플레이), **Game**(게임) 탭에서는 각 채팅 모드의 스타일을 정합니다.

모습을 바꾸는 선택기는 네 가지입니다. **Theme** 아래 설명에서 각각의 역할을 안내합니다. **Visual style**은 기본 모습을 정하고, **CSS theme**(CSS 테마)는 그 위에 앱 전체의 스타일을 바꾸며, **Chat widget style**(**Chat buttons & windows**)은 채팅 버튼과 창만 바꿉니다. **Chat settings**에 있는 채팅 자체의 **Theme**이 해당 채팅에서는 우선합니다. 휴대폰에서는 **Appearance** 옆의 **?** 를 탭해 설명을 읽으세요.

다른 내용을 찾고 있다면 아래 가이드를 참고하세요.

- 미리 만들어진 스타일이나 나만의 테마: [사용자 지정 CSS 테마](custom-css-themes.md)
- 다른 폰트: [사용자 지정 폰트와 Google Fonts](fonts.md)
- 채팅 배경 이미지: [배경 라이브러리](chat-backgrounds.md)
- 채팅에서 캐릭터 고유의 모습: [카드 CSS 테마 가이드](card-css-theming.md)

## 모양 설정 열기

1. **Library → Settings**(라이브러리 → 설정)를 여세요.
2. **Appearance** 탭을 클릭하세요.
3. 탭 아래 줄에서 섹션 이름을 클릭해 바로 이동하거나 스크롤하세요.

휴대폰에서는 **Settings → Appearance**(설정 → 모양)에 섹션 목록이 표시됩니다. 섹션을 탭해 여세요. 휴대폰이나 태블릿에서 **Layout**은 Android 앱에만 표시됩니다.

| 탭 | 섹션 |
| --- | --- |
| **Appearance** | **Theme**(테마), **CSS themes**(CSS 테마), **Fonts & text size**(글꼴 및 텍스트 크기), **Accessibility**(접근성), **Text colors**(텍스트 색상), **Layout**(레이아웃), **Effects**(효과), **Backgrounds**(배경), **Chat buttons & windows**(채팅 버튼 및 창) |
| **Conversation** | **Conversation layout**(대화 레이아웃), **Schedules & time zone**(스케줄 및 시간대), **Conversation background**(대화 배경) |
| **Roleplay** | **Tracker panel**(트래커 패널), **Roleplay messages**(롤플레이 메시지), **Avatars**(아바타), **Visual novel**(비주얼 노벨) |
| **Game** | **Game text**(게임 텍스트), **Game art**(게임 아트), **Game assets**(게임 에셋) |

처음부터 다시 시작하려면 **Theme** 맨 아래의 **Reset appearance**(외형 초기화)를 클릭하세요. 겉모습이 Marinara 기본값으로 돌아가고, 현재 채팅의 배경이 지워지며, 사용자 지정 테마도 꺼집니다.

클래식 레이아웃에서는 이 섹션들이 **Appearance** 탭의 **App**(앱), **Conversation**, **Roleplay**, **Game** 버튼 네 개 안에 있습니다.

## 테마

| 설정 | 하는 일 |
| --- | --- |
| **Visual style**(비주얼 스타일) | 드롭다운이며, 선택한 스타일의 설명이 아래에 표시됩니다. **Default (Marinara)** 는 자두색과 분홍색에 별이 빛나는 배경을 사용합니다. **SillyTavern**은 원래 SillyTavern처럼 깔끔하고 미니멀합니다. 겉모습만 바꾸며, SillyTavern에서 데이터를 가져오는 기능과는 아무 관계가 없습니다. **Stage**는 새 레이아웃의 자두색, 황동색, 진홍색을 사용합니다. 스타일은 강조 색상, 표면, 효과를 바꿉니다. 채팅 모드 색상(Conversation은 청록색, Roleplay는 주황색, Game은 분홍색)은 모든 스타일에서 같으며, 그 색상을 따르는 Home 위젯과 배지도 마찬가지입니다. |
| **New layout**(새 레이아웃) | 기본값은 켜짐입니다. 클래식 레이아웃으로 돌아가려면 끄세요. 이 가이드들은 새 레이아웃을 먼저 설명합니다. |
| **Look on this device**(이 기기의 모양) | 기본값인 **Same as my other devices**(다른 기기와 동일)는 비주얼 스타일, 색상, 폰트, 사용자 지정 테마를 모든 기기에서 공유합니다. **Only this device**(이 기기만)를 고르면 휴대폰은 밝게, 컴퓨터는 어둡게 쓰는 것처럼 이 기기만 다른 모습으로 설정할 수 있습니다. |
| **Color scheme**(색상 구성) | **Dark**(어둡게, 기본값), **Light**(라이트), **Follow system**(시스템 설정 따르기), **Follow time of day**(시간대 따르기) 중에서 고릅니다. 마지막 옵션은 이 기기의 시계를 기준으로 지정한 시간에 전환합니다. |
| **Custom mouse pointer**(사용자 지정 마우스 포인터) | 기본값은 켜짐입니다. Marinara의 강조 색상 커서를 사용합니다. 시스템 커서를 쓰거나 사용자 지정 테마에 커서를 맡기려면 끄세요. |
| **Accent color**(강조 색상) | 버튼, 활성 아이콘, 포커스 링, 하이라이트, 외곽선의 색상입니다. 기본값은 분홍, 주황, 청록이 섞인 **Marinara gradient**(Marinara 그라디언트)입니다. |
| **Accent pulse**(강조 효과) | 강조 색상이 부드럽게 밝아졌다 어두워지거나 그라데이션의 색 사이를 순환하게 합니다. 기본값은 데스크톱에서 켜짐, 휴대폰에서 꺼짐입니다. |
| **RGB mode**(RGB 모드) | 강조 색상이 무지개 색을 따라 순환하게 합니다. 저장해 둔 **Accent color**는 바뀌지 않습니다. 기본값은 꺼짐입니다. |
| **Tint menus with the accent color** | 기본값은 꺼짐입니다. 휴대폰을 포함해 모든 메뉴, 목록, 팝업에 강조 색상을 반투명하게 입힙니다. **Accent pulse**와 **RGB mode**를 따릅니다. 둘 다 꺼져 있고 강조 색상이 그라데이션이면 그라데이션의 주 색상을 씁니다. |

**Accent color**는 단색이나 그라데이션을 받습니다. 그라데이션은 두 가지 이상의 색이 부드럽게 섞이는 표현입니다. 기본값으로 되돌리려면 **Reset to default**(기본값으로 초기화)를 클릭하세요. 앱 배경은 Dark 또는 Light 모드를 따르며, 사용자 지정 테마에서 자체 배경을 정할 수도 있습니다. **Accent pulse**와 **RGB mode**는 한 번에 하나만 켤 수 있습니다.

### App icon

데스크톱 앱과 휴대폰 앱은 다른 아이콘을 표시할 수 있습니다. 브라우저와 Termux APK에는 이 설정이 없습니다.

1. **Settings → Appearance → Theme**(설정 → 모양 → 테마)를 여세요.
2. **App icon**(앱 아이콘)에서 일곱 가지 아이콘 중 하나를 고르세요.

원래 아이콘으로 돌아가려면 **Default**(기본값)를 고르세요.

| 앱 | 고른 아이콘이 표시되는 곳 |
| --- | --- |
| Android | 홈 화면과 앱 목록. 앱에서 나가고 몇 초 뒤에 바뀝니다. |
| iPhone과 iPad | 홈 화면. 바로 바뀌며 시스템이 메시지를 표시합니다. |
| Windows | 창, 작업 표시줄, 알림 영역. 바로 가기는 기본 아이콘을 유지합니다. |
| macOS | 앱이 열려 있는 동안의 Dock. |
| Linux | 창과 시스템 트레이. 독과 앱 메뉴는 기본 아이콘을 유지할 수 있습니다. |

앱은 이 선택을 고른 기기에만 저장합니다. 백업이나 프로필에는 들어가지 않으며, 다른 기기는 각자의 아이콘을 유지합니다. 앱을 업데이트해도 바뀌지 않습니다.

## 글꼴 및 텍스트 크기

- **Font**(폰트)는 앱 폰트를 정합니다. [사용자 지정 폰트와 Google Fonts](fonts.md)를 참고하세요.
- **Display size**(디스플레이 사이즈)는 이 기기에서 앱 전체의 기준 글자 크기를 정합니다. 변경 사항은 즉시 적용됩니다.

| 선택지 | 크기 |
| --- | --- |
| **Tiny**(매우 작음) | 12 px |
| **Small**(작음) | 14 px |
| **Medium**(중간) | 16 px |
| **Default** | 17 px |
| **Large**(큼) | 19 px |
| **Larger**(더 크게) | 22 px |
| **Extra large**(매우 크게) | 26 px |
| **Extra extra large**(매우 매우 크게) | 30 px |
| **Maximum**(최대) | 34 px |

휴대폰에서 큰 크기를 선택하면 화면이 큰 글자를 위한 공간을 확보합니다. 상단 막대의 버튼은 더 커지지 않고, 채팅 제목에는 모드의 약어(**CO**, **RP**, **GM**) 없이 기호만 표시됩니다. Home의 **Conversation**, **Roleplay**, **Game** 버튼은 이름을 잘라내는 대신 여러 줄에 걸쳐 배치됩니다. **Recent chats**(최근 채팅)는 각 채팅의 모드를 기호로 표시해 채팅 이름을 최대 두 줄로 보여 줄 공간을 확보합니다.

- **Chat font size**(채팅 폰트 사이즈)는 채팅 메시지 글자 크기를 정하는 슬라이더입니다. 범위는 12 px에서 72 px까지이고, 기본값은 16 px입니다. 표시된 크기는 Default 디스플레이 사이즈를 기준으로 합니다. **Display size**를 키우거나 줄이면 채팅 텍스트도 앱의 나머지 부분과 함께 조정됩니다.
- **Chat picture size**(채팅 이미지 크기)는 Conversation과 Roleplay 메시지의 이미지 크기를 정합니다. **Small**(작게), **Medium**(중간), **Large**(크게, 기본값), 높이 제한이 없는 **Full**(전체) 중에서 고르세요. **Full**에서는 메시지 본문의 이미지가 메시지 너비도 채웁니다. 채팅 하나의 크기만 바꾸려면 이미지에 마우스를 올리고(휴대폰에서는 메시지를 탭하세요), 모서리의 **Picture size**(이미지 크기) 버튼을 선택한 다음 크기를 고르세요. 그 채팅은 자체 크기를 유지합니다. 카드에서 직접 스타일을 지정한 이미지는 카드에 작성된 그대로 유지됩니다.

## 접근성

| 설정 | 하는 일 |
| --- | --- |
| **Line spacing**(줄 간격) | 메시지와 긴 글의 줄 사이 간격입니다. **Default**(기본값), **Relaxed (1.6)**(여유롭게 (1.6)), **Loose (1.8)**(넉넉하게 (1.8)), **Double (2.0)**(두 배 (2.0)) 중에서 고릅니다. 메뉴와 버튼은 크기를 유지합니다. |
| **Letter spacing**(글자 간격) | 앱 전체의 글자 사이 간격입니다. **Default**, **A little wider**(조금 넓게), **Wider**(넓게), **Widest**(가장 넓게) 중에서 고릅니다. |
| **High contrast**(고대비) | 텍스트, 테두리, 포커스 색상을 더 선명하게 표시합니다. **Follow system**을 고르면 기기에서 더 높은 대비를 요청할 때 켜집니다. |
| **Strong focus rings**(강한 포커스 링) | 키보드로 선택한 항목에 굵은 윤곽선을 표시합니다. <kbd>Tab</kbd>을 누르면 **Skip to content**(콘텐츠로 건너뛰기) 링크도 표시됩니다. |
| **Reduce motion**(동작 줄이기) | 애니메이션, 전환, **Accent pulse**, 테마 효과를 멈춥니다. 기기에서 동작 줄이기를 요청하면 자동으로 켜집니다. |
| **Theme art strength**(테마 아트 강도) | 사용자 지정 테마의 배경 그림과 오버레이(비, 낙엽, 주사선)가 얼마나 진하게 보일지 정합니다. 테마의 그림 때문에 글을 읽기 어렵다면 낮추세요. |
| **Color-blind-safe colors**(색각 이상 친화 색상) | 상태 점, 게이지, 삭제 버튼에 초록색과 빨간색 대신 파란색과 주황색을 사용합니다. |

## 텍스트 색상

색상마다 Dark와 Light 값이 따로 있으며, 사용 중인 색상 구성에 따라 이름 끝에 **(Dark)** 또는 **(Light)** 가 붙습니다.

- **Chat text color**(채팅 글자색)는 메시지 본문의 기본 글자 색입니다. 기본값은 Dark에서 `#d4d4d4`, Light에서 `#1a1025`입니다.
- **Default dialogue color**(기본 대사 색상)는 캐릭터나 페르소나에 자체 dialogue highlight color가 없을 때 따옴표 안의 대사에 쓰입니다. 카드에 지정된 색상이 우선합니다. **Chat buttons & windows**에서 **Apply preset colors**(프리셋 색상 적용)가 켜져 있는 동안에는 대사에 그 스타일의 글자 색상이 쓰입니다.
- **Chat interface text color**(채팅 UI 텍스트 색상)는 트래커 위젯, 폴더 라벨, 설정 설명문, 채팅 버튼으로 여는 창처럼 채팅 주변 컨트롤의 글자 색을 정합니다. 기본값은 **Chat text color**와 같습니다.
- **Text outline / stroke**(텍스트 윤곽선 / 스트로크)는 글자에 윤곽선을 넣어 복잡한 배경 위에서도 읽기 쉽게 합니다. 색상을 정하고 **Width**(굵기)를 0에서 5 px 사이로 지정하세요. 기본값은 0.5 px이고, 0으로 두면 윤곽선이 꺼집니다. **Light**에서는 어두운 글자가 굵어 보이는 것을 막기 위해 기본 검은색 윤곽선을 그리지 않습니다. 윤곽선을 쓰려면 Light용 윤곽선 색상을 고르세요.

## 레이아웃

- **Desktop sidebar width**(데스크톱 사이드바 너비)는 컴퓨터에서 양쪽 사이드바의 너비를 정합니다. 사이드바의 안쪽 가장자리를 드래그하거나, 그 가장자리에 포커스를 두고 방향키를 눌러 조절할 수도 있습니다. 기본 너비로 되돌리려면 가장자리를 두 번 클릭하거나 **Reset width**(너비 초기화)를 누르세요. 이 설정은 이 기기에만 적용됩니다. 휴대폰은 기존 배치를 유지합니다.
- **Library side**(라이브러리 위치)는 **Chats**(채팅)와 **Library**(라이브러리)가 있는 사이드바를 창의 **Right**(기본값) 또는 **Left**에 고정합니다. 왼쪽에 고정하면 **Library** 버튼이 상단 바 왼쪽의 로고 옆으로 이동하고, 사이드바의 가장자리와 크기 조절 핸들도 함께 이동합니다. 휴대폰이나 세로로 든 태블릿에서는 **Library** 버튼이 로고 옆에 놓이고 사이드바가 왼쪽에서 밀려 들어옵니다. **Chat settings**(채팅 설정)는 오른쪽에 그대로 있습니다.
- **Show when chats were last used**(채팅 마지막 사용 시간 표시)는 채팅 목록의 각 행 끝에 시간을 표시합니다. 기본값은 켜짐입니다.
- **Show message counts**(메시지 수 표시)는 채팅 목록의 각 행 끝에 해당 채팅의 메시지 수를 표시합니다. 기본값은 켜짐입니다.
- **Show Android status bar**(Android 상태 표시줄 표시)는 Android 앱에서 휴대폰의 상태 표시줄을 보여 줍니다.

<a id="effects"></a>

## 효과

- **Dynamic weather effects (rain, snow, fog, etc.)**(동적 날씨 효과(비, 눈, 안개 등))는 기본값이 켜짐입니다. **World State** 에이전트가 관리하는 이야기 속 날씨와 시간대에 맞춰 날씨를 보여 줍니다. Roleplay 채팅에서는 에이전트 없이 날씨를 직접 고를 수도 있습니다. [날씨 직접 정하기](../roleplay/backgrounds.md#set-the-weather-yourself)를 참고하세요.
- **Reduce ambient effects**(앰비언트 효과 줄이기)는 장식용 애니메이션, 파티클, 회전하는 미리보기, 텍스트가 서서히 나타나는 효과를 멈춥니다. 데스크톱 앱은 [트레이 아이콘 메뉴](../installation/desktop-app.md#use-the-tray-icon)에서 **Hardware acceleration**(하드웨어 가속)을 끄면 이 설정을 켭니다. 이 설정은 다시 끌 수 있습니다.
- **주사위 굴림을 텍스트로 표시**(기본값 꺼짐)는 주사위 애니메이션 대신 주사위와 각 결과, 합계를 짧은 텍스트로 보여 줍니다. 주사위는 계속 굴러가며 모델과 게임도 결과를 받습니다. 기술 판정의 주사위를 포함해 모든 채팅 모드에 적용됩니다.
- **Reduced paint effects**(렌더링 효과 간소화)는 부담이 큰 반투명 패널과 그림자를 단순하게 바꿔 느린 기기에서도 매끄럽게 작동하도록 합니다.

## 배경

이 섹션은 **Open chat's background**(현재 열린 채팅 배경화면)라는 이름으로 시작하며, 선택기는 맨 끝에 있습니다. 그 사이의 설정은 모든 채팅에 적용됩니다.

- **Background blur**(배경 흐림): 채팅 뒤의 배경을 부드럽게 처리합니다. **Off**부터 24 px까지 정할 수 있습니다.
- **Theme overlays**(테마 덮개 효과): 배경 그림 위에 테마의 색조, 격자, 가장자리 음영을 얼마나 덮을지 **Full**(전체), **Soft**(약하게), **Off** 중에서 정합니다.
- **Conversation background image opacity**(대화 배경 이미지 불투명도): Conversation 모드에서 채팅 배경이 얼마나 진하게 보일지 정합니다.
- **Chat background behind side panels**(사이드 패널 뒤에 채팅 배경 표시): 열린 채팅의 배경을 부드럽게 처리해 사이드바와 상단 표시줄 뒤까지 펼칩니다.
- **Chat list backgrounds**(채팅 목록 배경): 채팅 목록에서 각 채팅의 배경을 행 뒤에 은은한 배너로 보여 줍니다. **Active & hovered**, **Every row**, **Off** 중에서 고르세요.

섹션 끝의 선택기에는 열린 채팅의 배경(또는 **Default background**(기본 배경))과 최대 3개의 **Recent**(최근 항목) 배경이 표시됩니다. 그림을 클릭하면 이 채팅에 적용되며, 다른 배경을 고르려면 **Browse library**(라이브러리 찾아보기)를 클릭하세요. 채팅 안의 **Chat settings → Background**(채팅 설정 → 배경)도 같은 기능입니다.

[배경 라이브러리](chat-backgrounds.md)를 참고하세요.

<a id="chat-buttons--windows"></a>

## 채팅 버튼 및 창

**Chat widget style**(채팅 위젯 스타일)은 이동 가능한 채팅 버튼, 창, 섹션의 모습을 정합니다. **Default**, **Dottore**(차가운 파란색, 옅은 금속, 잘린 모서리), **Professor Mari**(금색 테두리의 동화책 프레임과 보석 같은 파란색) 중에서 고르세요. 하나를 고르면 아래 컨트롤이 초기화됩니다.

| 컨트롤 | 하는 일 |
| --- | --- |
| **Font** | **Preset font**(프리셋 폰트), **App font**(앱 폰트), **Sans serif**(산세리프), **Storybook serif**(동화책 세리프), **Technical monospace**(기술용 고정폭) 중에서 고릅니다. |
| **Shape**(모양) | **Preset shape**(프리셋 모양), **Rounded**(둥근 모서리), **Square**, **Cut corners**(잘린 모서리), **Arched**(아치형) 중에서 고릅니다. |
| **Button size (px)**(버튼 크기(px)) | 이동 가능한 채팅 버튼과 아이콘의 크기를 바꿉니다. 32에서 96 사이의 값을 입력하거나, 비워 두면 기본값을 씁니다. |
| **Border & buttons color**(테두리 및 버튼 색상), **Background color**(배경 색상), **Text color**(텍스트 색상) | 세 가지 주요 색상입니다. 하나를 초기화하면 프리셋과 Dark 또는 Light 모드를 따릅니다. |
| **Apply preset font**(프리셋 폰트 적용), **Apply preset shape**(프리셋 모양 적용), **Apply preset colors** | 그 스타일을 메시지, 입력란, 채팅 컨트롤에도 적용합니다. 기본값은 꺼짐입니다. |

Professor Mari에게 사용자 지정 채팅 스타일을 만들어 달라고 할 수 있습니다. 채팅에서 요청하세요.

## CSS 테마

미리 만들어진 테마와 직접 만들거나 가져온 테마를 다룹니다. [사용자 지정 CSS 테마](custom-css-themes.md)를 참고하세요.

## Conversation 탭

- **Conversation layout**에 있는 **Chat layout**(채팅 레이아웃)은 Conversation 메시지의 표시 방식을 바꾸며, 실시간 미리보기를 보여 줍니다. **Linear**(기본값)는 채팅 형식의 행으로, **Bubbles**는 메신저 형식의 말풍선으로 표시합니다.
- **Custom bubble width**(기본 꺼짐)는 넓은 화면의 **Bubbles** 레이아웃에서 말풍선이 커질 수 있는 너비를 정합니다. 끄면 말풍선이 한 줄에 약 65~75자가 들어가는 읽기 편한 너비까지만 커집니다. 켜면 채팅 영역의 40%~100%를 설정하는 **Bubble width** 슬라이더가 나타나며, 시작값은 75%입니다. 100%에서는 말풍선이 아바타 옆의 행을 채웁니다. **Linear**의 행은 이미 전체 너비를 사용하므로 바뀌지 않습니다.
- **Custom message box width**(기본 꺼짐)는 채팅 아래쪽의 메시지 입력란 너비를 줄이고 가운데에 배치합니다. 켜면 채팅 영역의 40%~100%를 설정하는 **Message box width** 슬라이더가 나타나며, 시작값은 75%입니다.
- 휴대폰과 너비가 768픽셀 미만인 창에서는 두 설정 모두 기본 너비를 유지합니다.
- **Avatar shape**(아바타 모양)는 **Circular**(원형) 또는 **Square**(사각형)입니다. 아바타 크기는 그대로입니다.
- **Profile pictures on phones**(휴대폰 프로필 사진)는 모든 채팅 모드에서 휴대폰의 메시지 옆에 표시할 사진을 정합니다. 기본값인 **Mini**(미니)는 캐릭터 이름 앞과 내 이름 뒤에 작은 사진을 배치해 메시지가 전체 너비를 유지하게 합니다. **Full**(전체)은 사진 열을 유지하고, **Off**(끔)는 사진을 숨깁니다. 태블릿과 컴퓨터에서는 항상 전체 사진을 표시합니다.
- **Conversation background**에 있는 **Conversation theme**(대화 테마)는 모든 Conversation 채팅 뒤에 깔리는 두 색상 그라데이션을 정합니다. **Dark** 탭과 **Light** 탭은 각자 그라데이션을 따로 가집니다. 채팅별 설정이 아니라 모든 Conversation 채팅에 적용되는 기본값입니다.

스와이프 메뉴 스위치는 **Settings → Chatting → Editing & swipes**(설정 → 채팅 → 편집 및 스와이프)에 있습니다.

## Roleplay 탭

**Tracker panel**은 Roleplay 채팅 옆의 스탯, 옷차림, 위치 패널의 모양을 정합니다. [Roleplay HUD와 트래커](../roleplay/hud-and-trackers.md)를 참고하세요.

**Roleplay messages**

| 설정 | 하는 일 | 기본값 |
| --- | --- | --- |
| **Chat position**(채팅 위치) | 넓은 화면에서 메시지와 입력 상자가 놓일 위치입니다. **Left**(왼쪽), **Center**(가운데), **Right**(오른쪽) 중에서 고릅니다. 휴대폰에서는 화면 너비를 그대로 씁니다. | **Center** |
| **Custom chat width**(사용자 지정 채팅 너비) | 메시지 열의 너비를 직접 정합니다. | 꺼짐 |
| **Roleplay messages background opacity**(롤플레이 메시지 배경 불투명도) | 값을 낮추면 말풍선 너머로 배경이 비쳐 보입니다. 카드와 프리셋의 반투명 색상보다 우선합니다. | 90% |
| **Stretch messages**(메시지 너비 늘리기) | 모든 메시지가 행 전체를 채워 짧은 메시지도 긴 메시지와 나란히 정렬됩니다. | 꺼짐 |
| **Line under names**(이름 아래 선) | 이름 아래의 가는 선을 표시합니다. 기본값은 켜짐입니다. | 꺼짐 |

**Avatars**

| 설정 | 하는 일 | 기본값 |
| --- | --- | --- |
| 아바타 스타일 | **None**(없음), **Small circles**(작은 원형), **Small rectangles**(작은 직사각형), **Glued side panel**, **Faded side panel**(페이드 사이드 패널) 중에서 고릅니다. 마지막 옵션은 넓은 초상화가 메시지 안으로 서서히 흐려지도록 표시합니다. 이 기기에만 적용됩니다. | **Small circles** |
| **Scrollable avatars**(스크롤 가능한 아바타) | 긴 메시지를 스크롤하는 동안에도 아바타가 계속 보이게 합니다. | 꺼짐 |
| **Narrator's cycling avatars**(내레이터 아바타 순환), **Narrator's avatar borders**(내레이터 아바타 테두리) | 한 명의 Narrator가 그룹을 대신해 말할 때의 아바타 표시 방식입니다. 순환을 켜면 멤버들의 그림이 번갈아 나타나고, 끄면 나란히 표시됩니다. 휴대폰이나 세로로 놓은 태블릿에서는 대신 Narrator 이름에 작은 **N** 그림이 붙습니다. | |
| **Message avatar scale**(메시지 아바타 크기) | 75%에서 250%까지입니다. 이 기기에만 적용됩니다. | 100% |
| **Default sprite scale**(기본 스프라이트 배율) | 50%에서 175%까지입니다. 채팅별로 지정한 스프라이트 크기가 계속 우선합니다. | 100% |

**Visual novel**

**Visual novel display**(비주얼 노벨 표시)는 완성된 문단을 한 번에 하나씩, 대화 초상화와 설정해 둔 스프라이트와 함께 보여 줍니다. 새 Roleplay 채팅과 별도 설정이 없는 채팅의 표시 방식을 정합니다. **Auto-play VN paragraphs**(VN 문단 자동 재생), **Paragraph delay**(문단 지연 시간), **Dialogue portrait scale**(대화 초상화 배율), **Full-body sprite scale**(전신 스프라이트 크기)로 재생 방식을 정합니다.

**Show thinking in messages**(메시지에 추론 표시)와 **Keep thinking expanded**(생각 펼친 상태 유지)는 **Settings → Chatting → Thinking**(설정 → 채팅 → 추론)에 있습니다.

## Game 탭

**Game text**

- **Instantly reveal game text**(게임 텍스트 즉시 표시)는 타이핑 효과를 건너뜁니다.
- **Mouse-wheel + click navigation**(마우스 휠 + 클릭 탐색)은 마우스로 이야기를 넘길 수 있게 합니다.
- **Game narration speed**(게임 내레이션 속도)와 **Game auto-play segment delay**(게임 자동 재생 구간 간격)는 글이 나타나고 다음으로 넘어가는 속도를 정합니다.
- **Game dialogue display**(게임 대사 화면): 기본값인 **Classic dialogue box**는 구간 하나를 보여 주며, 지난 대사는 **Logs**(로그)에 있습니다. **History above dialogue box**는 이전 구간을 대화 상자 위쪽에 표시합니다.
- **Game text effects**(게임 텍스트 효과, 기본값 켜짐)는 극적인 단어, 모두 대문자로 쓴 강조, 괄호 속 방백, 텍스트 효과 태그에 애니메이션을 적용합니다. 평범한 텍스트로 보려면 끄세요.

**Game art**에는 슬라이더가 두 개 있습니다. **dialogue portrait scale**(75%에서 175%, 기본값 100%)과 **Full-body sprite scale**(75%에서 275%, 기본값 135%)입니다.

**Game assets**는 [게임 에셋](../game/game-assets.md)에서 설명합니다.

## 이 기기에만 저장되는 설정

Appearance 설정 대부분은 다른 기기와 동기화됩니다. **This device only**(이 기기에만 적용) 표시가 있는 설정은 동기화되지 않으며, 지금 쓰는 브라우저에 저장됩니다. **New layout**, **Accent pulse**, **RGB mode**, **Display size**, **Chat font size**, **Desktop sidebar width**, **Reduced paint effects**, 아바타 스타일과 **Message avatar scale**이 해당합니다. 한 기기만 완전히 다른 모습으로 쓰려면 **Theme**의 **Look on this device**를 사용하세요. 무엇이 동기화되는지는 [설정 개요](../settings/settings-overview.md)를 참고하세요.

## 관련 가이드

- [사용자 지정 CSS 테마](custom-css-themes.md)
- [사용자 지정 폰트와 Google Fonts](fonts.md)
- [배경 라이브러리](chat-backgrounds.md)
- [카드 CSS 테마 가이드](card-css-theming.md)
- [설정 개요](../settings/settings-overview.md)
