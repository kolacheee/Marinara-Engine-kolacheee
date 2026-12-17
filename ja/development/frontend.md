# フロントエンドアーキテクチャ(開発者向け)

これは開発者向けの資料で、エンドユーザー向けのガイドではありません。Marinara Engineのクライアントがどう作られているかを説明します。扱う範囲は、Reactアプリの構成、Zustandストア、React Queryのフック、主要なコンポーネント、そしてサーバーAPIのマップです。アプリの使い方を知りたい場合は、ユーザーガイドから読んでください。

## 概要

Marinara Engineは、Conversation、Roleplay、Game Modeの3つのモードを備えたAIチャットアプリです。クライアントはReact 19のシングルページアプリで、Viteが配信し、Tailwind CSS v4でスタイルを当て、Progressive Web App (PWA)としてパッケージ化しています。

クライアントの実体は`packages/client`にあります。Fastify製のAPIサーバー(`packages/server`)とはRESTおよびServer-Sent Events (SSE)で通信します。両者で共有するデータ契約(型、Zodスキーマ、定数)は`packages/shared`にあり、双方から読み込みます。

## アプリのアーキテクチャ

### シェルのレイアウト

`components/layout/AppShell.tsx`がトップバー、中央ペイン、1つのサイドバーを配置します。サイドバーにはチャットか1つのパネルのどちらかが表示され、両方が同時に表示されることはありません。デフォルトでは右側に固定され、`sidebarSide`が`"left"`のときは左側に固定されます。

```
+-----------------------------------+----------------+
|  Center                           |  Sidebar       |
|                                   |                |
|  Chat area or Editor              |  Chats         |
|  (lazy-loaded)                    |  (chat list,   |
|                                   |  folders,      |
|  ChatConversationSurface          |  mode tabs)    |
|  ChatRoleplaySurface              |                |
|  GameSurface                      |  or a panel:   |
|  CardEditorScreen                 |  Characters    |
|  LorebookEditor                   |  Personas      |
|  PresetEditor                     |  Lorebooks     |
|  ...other editors                 |  Presets, ...  |
+-----------------------------------+----------------+
```

- サイドバー(`AppShell.tsx`内の`[data-component="SidebarSlot"]`): デスクトップでは1つのスロットです。スライドするラッパー(`SidebarSlotPanel`)内に、2つのレイヤーが重なっています。`ChatSidebarPanel`は`components/layout/ChatSidebar.tsx`を描画し、フォルダーとモードタブ(Conversation、Roleplay、Game)を備えたチャット一覧を表示します。未読数と通知バブルをここから読み込むため、デスクトップでは常にマウントされています。`RightPanelDesktop`は`components/layout/RightPanel.tsx`を描画し、初めてパネルを開いたときにマウントされます。隠れているレイヤーは`invisible`、`inert`、`aria-hidden`になります。チャットとパネルの切り替えは即座に行われ、サイドバーの開閉時はスライドします。
- 幅: サイドバーの内側の端にある1つの区切り(aria-label "Resize sidebar")で、`SHARED_SIDEBAR_WIDTH_MIN`(280)から`SHARED_SIDEBAR_WIDTH_MAX`(480)までの共有幅を設定します。読み取りには`selectSharedSidebarWidth`を使ってください。ストアは`sidebarWidth`と`rightPanelWidth`を同じ値に保ちます。
- 配置側: `sidebarSide: "left"`のとき、スロットにCSSの`order: -1`が適用されます。Reactツリー内の位置は変わらないため、配置側を変更してもパネルは再マウントされません。`--mari-chat-ui-inset-left` / `--mari-chat-ui-inset-right`、固定されたTracker Panelのオフセット、モードレスの`Modal`のインセットは、配置側に追従します。
- スマートフォンとタブレット: `isMobileShellViewport()`がtrueのとき(`MOBILE_SHELL_MEDIA_QUERY`に該当するか、ウィンドウが固定レイアウトには狭すぎる場合)、サイドバーは右から開く全画面シートとなり、`ChatSidebarPanel`または`RightPanelMobile`として描画されます。そこには`sidebarSide`は適用されません。
- 中央ペイン: アクティブなチャット画面か、全画面のエディター(キャラクター、ロアブック、プリセットなど)のどちらかです。同時に表示するのは片方だけで、エディターを開くとチャット領域と入れ替わります。
- パネル(`components/layout/RightPanel.tsx`): `rightPanel`に対応するパネルコンポーネントを表示し、訪問済みのパネルはマウントしたままにします。[パネルの仕組み](#panel-system-componentspanels)を参照してください。
- トップバー(`components/layout/TopBar.tsx`): 片側にホームとチャット情報を配置します。サイドバー側では、`[data-tour="panel-buttons"]`の先頭にチャットボタン(`[data-tour="sidebar-toggle"]`)があり、その後に各パネルのボタンが1つずつ並びます。`sidebarSide: "left"`のときはバーが反転し(`flex-row-reverse`)、パネルボタンが左、ホームが右端になります。スマートフォンとタブレットではチャットはホームの隣に置かれ、スマートフォンではチャットとパネルボタンが**More**(その他)メニューに移ります。

### ナビゲーション

ナビゲーションは状態が駆動します。URLルーターはありません。何を描画するかは`stores/ui.store.ts`のZustandストアが決めます。

| 遷移先                 | ストアの項目          | 呼び出す関数                                      |
| ---------------------- | -------------------- | ------------------------------------------------- |
| キャラクターエディターを開く  | `characterDetailId`  | `openCharacterDetail(id)`                          |
| ロアブックエディターを開く  | `lorebookDetailId`   | `openLorebookDetail(id)`                           |
| プリセットエディターを開く  | `presetDetailId`     | `openPresetDetail(id)`                             |
| 接続エディターを開く      | `connectionDetailId` | `openConnectionDetail(id)`                         |
| エージェントエディターを開く | `agentDetailId`      | `openAgentDetail(id)`                              |
| ペルソナエディターを開く   | `personaDetailId`    | `openPersonaDetail(id)`                            |
| パネルを表示する | `rightPanel` | `openRightPanel(name)` / `toggleRightPanel(name)` |
| チャットを表示する | `sidebarOpen` | `toggleSidebar()` / `setSidebarOpen(open)` |
| ウィンドウを開く         | `modal`              | `openModal(type, props?)`                          |

チャットとパネルはサイドバーを共有するため、どの画面サイズでも同時には表示されません。`openRightPanel`と`toggleRightPanel`はチャットを閉じ、`toggleSidebar`と`setSidebarOpen(true)`はパネルを閉じます。`setSidebarOpen(false)`は、開いているパネルに影響しません。パネルが開いている間は`selectSidebarShown`がfalseになるため、古い状態で両方のフラグがtrueでもパネルを描画します。また、永続化された状態でも、そのような保存済みの組み合わせはパネルだけに変換されます。

### コード分割

主要なエディターと重量級のコンポーネントは、`AppShell.tsx`で`React.lazy()`と`Suspense`を使って遅延読み込みします。これで初期バンドルを小さく保てます(後述のバンドルサイズの上限を参照)。

## 状態管理

### Zustandストア(クライアント側の状態)

UIと実行時の状態には、`packages/client/src/stores/`にあるZustandストア群を使います。`ui.store.ts`は永続化されるストアです。`modal-sizes.store.ts`はサイズ変更可能なダイアログのサイズだけを専用のストレージキーに保存し、サイズ変更でUIのスナップショットを書き直さないようにします。残りは、チャット、エージェント、ゲーム、ローカルモデルのランタイム、翻訳、ダイアログ、バックフィルの実行時状態を保持します。

現在のストアファイルは次のとおりです: `agent.store.ts`、`backfill.store.ts`、`chat-tools-menu.store.ts`、`chat.store.ts`、`combat-screen.store.ts`、`conversation-games.store.ts`、`dialog.store.ts`、`encounter.store.ts`、`floating-window.store.ts`、`gallery.store.ts`、`game-asset.store.ts`、`game-mode.store.ts`、`game-state.store.ts`、`modal-sizes.store.ts`、`roleplay-sheet.store.ts`、`sidecar.store.ts`、`translation.store.ts`、`ui.store.ts`。テーブルゲームのストアは、それぞれのダウンロードできるパッケージに移りました。`conversation-games.store.ts`が扱うのは、Conversationのゲームの選択と準備だけです。`combat-screen.store.ts`は表示中の戦闘画面とラウンドを追跡し、その間だけ上部バーに戦闘の操作を表示できるようにします。`roleplay-sheet.store.ts`は、Roleplayチャットでどのメンバーのルールセットのシートを開いているかを追跡します。

#### `ui.store.ts`: 設定とUIの外枠

永続化ストアです(Zustandの`persist`ミドルウェア経由でlocalStorageに保存します)。保持する内容は次のとおりです。ダイアログのサイズ(`modal-sizes.store.ts`)以外の永続化する値は、すべてここに置きます。

- テーマ: `visualTheme`(「default」または「sillytavern」)、`data-theme`の値(darkまたはlight)、色の個別上書き。
- 外観: `fontSize`、`chatFontSize`、`fontFamily`、カスタムフォント、カーソルのスタイル。
- チャットの表示: `boldDialogue`、`showTimestamps`、`showModelName`、`messagesPerPage`。
- 文字の装飾: チャットの文字色、Roleplayのメッセージ背景の不透明度、文字の縁取り。
- ストリーミング: `enableStreaming`と`streamingSpeed`。
- Conversationのテーマ: メッセージ吹き出しのグラデーション色。
- サウンド: `convoNotificationSound`と`rpNotificationSound`。
- 挙動: `confirmBeforeDelete`、`enterToSendRP`、`enterToSendConvo`、`weatherEffects`、`guideGenerations`。
- ナビゲーション: `rightPanel`、`rightPanelOpen`、`sidebarOpen`、`settingsTab`、`*DetailId`のすべての項目、`modal`。
- サイドバーのレイアウト: `sidebarSide`(`"right"`または`"left"`、デフォルトは`"right"`。端末間で同期され、`resetAppearanceSettings`で`"right"`にリセットされます)と、`sidebarWidth` / `rightPanelWidth`(同じ値に保たれます。読み取りには`selectSharedSidebarWidth`を使ってください)。

同期されるカスタムテーマは`ui.store.ts`には保存しません。React Query経由でサーバーから取得し、同じMarinaraインスタンスに接続したデバイス間でミラーリングします。

#### `chat.store.ts`: チャットの実行時状態

永続化しません。アクティブなチャットセッションを追跡します。

- `activeChatId`: 表示中のチャット。
- `messages`: 現在のメッセージ配列。
- `isStreaming`、`streamBuffer`: 生成中の状態。
- `inputDrafts`: チャットごとの下書きメッセージ。
- `currentInput`: チャット入力欄の現在の値。
- `perChatTyping`: 入力中インジケーターの状態。
- `unreadCounts`、`chatNotifications`: 通知バッジ。
- `abortControllers`: 実行中の生成をキャンセルするためのもの。

#### `agent.store.ts`: エージェントの実行

生成中と生成後のエージェントパイプラインの状態を追跡します。

- `activeAgents`: 実行中のエージェント。
- `thoughtBubbles`: リアルタイムに表示するエージェントの思考。
- `echoMessages`: エコーチェンバー(視聴者のチャットを模したもの)。
- `cyoaChoices`: 分岐選択肢のUI。
- `debugLog`: パフォーマンス指標とトークン使用量。
- `failedAgentTypes`: エラーになったエージェント(再試行UI用)。

#### `game-state.store.ts`: RPGコンパニオン

Roleplayモードのシーンと世界の状態を保持します。

- `current`(GameState): 日付、時刻、場所、天候、登場中のキャラクター、イベント、プレイヤーの能力値、クエスト、インベントリー。
- `isVisible`、`expandedSections`: HUDの表示状態。

#### `encounter.store.ts`: 戦闘システム

ターン制戦闘の状態です。

- `active`: エンカウント中かどうか。
- `party`、`enemies`: HP、攻撃手段、状態異常を持つ戦闘参加者。
- `environment`: 戦場の詳細。
- `playerActions`、`encounterLog`: 行動キューと履歴。
- `combatResult`: 勝利、敗北、逃走、中断のいずれか。

#### `gallery.store.ts`: 画像のオーバーレイ

- `pinnedImages`: チャット領域にオーバーレイとしてピン留めした画像。

### React Query(サーバーのデータ)

サーバーのデータはすべてTanStack React Queryで取得してキャッシュします。設定は`lib/query-client.ts`にあります。

- Stale time: 30秒(全体のデフォルト)。
- リトライ: 1回。
- フォーカス時の再取得: 無効。
- キャッシュ: メモリー上のみ(永続化なし)。

エンティティーごとに専用のフックファイルがあり、クエリーとミューテーションのフックをエクスポートします。

## フックのリファレンス

フックはすべて`src/hooks/`にあり、`use-{entity}.ts`という命名に従います。以下の表は主なフックだけを示しています。すべてのフックは`packages/client/src/hooks/`にあります。

### チャットのフック(`use-chats.ts`)

| フック                              | 種類           | 説明                                          |
| ---------------------------------- | -------------- | -------------------------------------------- |
| `useChats()`                       | クエリー          | すべてのチャット                                    |
| `useChat(id)`                      | クエリー          | IDで指定した1件のチャット                            |
| `useChatMessages(chatId, perPage)` | 無限クエリー | チャットのメッセージをページ単位で取得                |
| `useChatGroup(groupId)`            | クエリー          | チャットグループ                                   |
| `useCreateChat()`                  | ミューテーション       | チャットを新規作成                            |
| `useDeleteChat()`                  | ミューテーション       | チャットを削除                            |
| `useUpdateChatMetadata()`          | ミューテーション       | チャットのメタデータを更新(エージェント、スプライトなど) |
| `useBranchChat()`                  | ミューテーション       | 指定したメッセージからチャットを分岐させる        |
| `useUpdateMessage()`               | ミューテーション       | メッセージ本文を編集(楽観的更新)     |
| `useDeleteMessage()`               | ミューテーション       | メッセージを1件削除                     |
| `useDeleteMessages()`              | ミューテーション       | メッセージを複数削除                     |
| `useSetActiveSwipe()`              | ミューテーション       | 別の生成結果のスワイプに切り替える       |
| `usePeekPrompt()`                  | ミューテーション       | 組み立て後のプロンプトをプレビュー             |
| `useClearAllData()`                | ミューテーション       | すべて削除(元に戻せません)              |

### キャラクターのフック(`use-characters.ts`)

| フック                  | 種類     | 説明                            |
| ---------------------- | -------- | -------------------------------------- |
| `useCharacters()`      | クエリー    | すべてのキャラクター                         |
| `useCharacter(id)`     | クエリー    | 1件のキャラクター(カードデータを解析済み) |
| `useCreateCharacter()` | ミューテーション | キャラクターを作成                       |
| `useUpdateCharacter()` | ミューテーション | キャラクターカードのデータを更新            |
| `useDeleteCharacter()` | ミューテーション | キャラクターを削除                       |
| `useUploadAvatar()`    | ミューテーション | アバター画像をアップロード                    |
| `usePersonas()`        | クエリー    | すべてのペルソナ                         |
| `usePersona(id)`       | クエリー    | 1件のペルソナ                         |
| `useCreatePersona()`   | ミューテーション | ペルソナを作成                       |
| `useUpdatePersona()`   | ミューテーション | ペルソナを更新                       |
| `useDeletePersona()`   | ミューテーション | ペルソナを削除                       |
| `useCharacterGroups()` | クエリー    | キャラクターグループ                       |
| `usePersonaGroups()`   | クエリー    | ペルソナグループ                       |

### プリセットのフック(`use-presets.ts`)

| フック                           | 種類     | 説明                                                          |
| ------------------------------ | -------- | ---------------------------------------------------------- |
| `usePresets()`                 | クエリー    | すべてのプリセット                                                |
| `usePresetFull(id)` | Query | セクション、グループ、変数を含む1つのプリセット |
| `useDefaultPreset()` | クエリー | デフォルトのプリセット |
| `useUpdatePreset()` | ミューテーション | プリセットを更新 |
| `useDeletePreset()` | ミューテーション | プリセットを削除 |
| `useDuplicatePreset()` | Mutation | プリセットを複製 |
| `useSetDefaultPreset()` | Mutation | プリセットをデフォルトに設定 |
| `useCreateSection()` | Mutation | プロンプトセクションを作成(更新、削除、並べ替えのフックも同じ場所にあります) |
| `useCreateGroup()` | Mutation | セクショングループを作成(更新、削除のフックも同じ場所にあります) |
| `useCreateVariable()` | Mutation | プリセット変数(旧選択ブロック)を作成(更新、削除、並べ替えのフックも同じ場所にあります) |

### エージェントのフック(`use-agents.ts`)

| フック                | 種類     | 説明                     |
| -------------------- | -------- | ------------------------------- |
| `useAgentConfigs()`  | クエリー    | すべてのエージェント設定        |
| `useCreateAgent()` | ミューテーション | カスタムエージェントを作成 |
| `useUpdateAgent()` | ミューテーション | エージェント設定を更新 |
| `useDeleteAgent()` | ミューテーション | エージェントを削除 |
| `useUpdateAgentByType()` | Mutation | エージェントの種類を指定して設定を更新 |

### 生成のフック(`use-generate.ts`)

いちばん複雑なフックです。`{ generate, retryAgents }`を返します。

`generate(params)`はオプションオブジェクトを1つ受け取ります。項目には`chatId`、`connectionId`、`userMessage`、`regenerateMessageId`、`continueMessageId`、`impersonate`、`attachments`などがあります。そのチャットですでに生成が実行中の場合は`false`を返します。処理の流れは次のとおりです。

1. `chat.store.ts`のストリーミング状態を立てる。
2. 生成リクエストを`/api/generate`へ送る。
3. `token`、`agent_start`、`agent_result`、`agent_error`、`thinking`、`tool_call`、`game_state`、`game_state_patch`、`text_rewrite`、`scene_created`、`done`、`error`といったSSEイベントを解析する。
4. 新しいメッセージでReact Queryのキャッシュを更新する。
5. 思考バブルとデバッグ情報をエージェントストアに入れる。
6. エラーはトースト通知で扱う。

### そのほかのフック

`src/hooks/`フォルダーには、機能ごとのフックが多数あります。代表的なものは次のとおりです。

| ファイル                        | 用途                                       |
| ------------------------------ | ----------------------------------------- |
| `use-connections.ts`           | API接続のCRUDと接続テスト             |
| `use-lorebooks.ts`             | ロアブックとエントリーのCRUD                    |
| `use-scene.ts`                 | シーンの計画、作成、終了       |
| `use-encounter.ts`             | 戦闘エンカウントの開始、行動、要約     |
| `use-autonomous-messaging.ts`  | 自律メッセージ送信のポーリングとスケジュール  |
| `use-idle-detection.ts`        | 10分間の無操作を検出                 |
| `use-background-autonomous.ts` | 非アクティブなチャットへのバックグラウンドポーリング      |
| `use-translate.ts`             | テキストの翻訳                          |
| `use-apply-regex.ts`           | メッセージへの正規表現スクリプトの適用         |
| `use-custom-tools.ts` | カスタムツールのCRUD、並べ替え、一括切り替え |
| `use-knowledge-sources.ts`     | 知識ソースの管理                |
| `use-gallery.ts`               | チャットのギャラリー画像                      |
| `use-chat-folders.ts`          | チャットフォルダーのCRUDと並べ替え          |
| `use-regex-scripts.ts`         | 正規表現スクリプトのCRUD                       |
| `use-haptic.ts`                | ハプティックデバイスの接続とコマンド      |

## コンポーネントガイド

### チャットシステム(`components/chat/`)

チャットシステムは最も大きな機能領域です。`ChatArea.tsx`が3つの描画サーフェス(Conversation、Roleplay、Game Mode)を遅延読み込みします。

#### Conversationモード(`ChatConversationSurface.tsx`)

メッセンジャー風の吹き出しチャットです。ユーザーのメッセージが右、アシスタントのメッセージが左に並びます。主な機能は次のとおりです。

- 無限スクロールのページング(上へスクロールすると古いメッセージを読み込みます)。
- メッセージ単位の操作: 編集、コピー、再生成、削除、分岐、プロンプトの確認。
- 添付ファイル(画像とファイル)への対応。
- 絵文字とGIFのピッカー。
- スラッシュコマンド。
- 新着メッセージの通知音。
- チャットごとの下書き保持。

#### Roleplayモード(`ChatRoleplaySurface.tsx`)

暗く没入感のあるRPG風のインターフェイスです。Conversationの機能をすべて備えたうえで、次の要素が加わります。

- キャラクターのスプライト。表情はexpressionエージェントが切り替えます。
- ゲームの状態(時刻、場所、天候、登場中のキャラクター)を表示するRoleplay HUD。
- 天候エフェクト(シーンの天候に合わせたパーティクルのオーバーレイ)。
- エコーチェンバーのパネル(視聴者の反応を模したもの)。
- ターン制の行動システムを備えた戦闘エンカウント。
- 有効なロアブックのエントリーを表示する世界情報のパネル。
- ミニロールプレイに分岐するためのシーンシステム。
- クロスフェードで切り替わる背景画像。

#### Game Mode(`GameSurface.tsx`)

AIゲームマスター(GM)の画面です。chatフォルダーの外、`components/game/GameSurface.tsx`にあります。チャットのモードが`game`のとき、`ChatArea.tsx`がこれを描画します。専用のゲームストア(`game-mode.store.ts`、`game-asset.store.ts`、`game-state.store.ts`)を読み取り、`use-game.ts`と`use-game-storyboards.ts`のフックを通じてセッション、ダイスロール、スキル判定、マップ、ターンごとの絵コンテを動かします。

#### 主要なコンポーネント

- `ChatArea.tsx`: 中心となる司令塔です。すべてのデータ(メッセージ、キャラクター、ペルソナ)を取得し、キャラクターのマップを組み立て、チャットのモードを判定して、適切なサーフェスを描画します。
- `ChatMessage.tsx`: メッセージ1件を描画します。Markdownの表示、スワイプの切り替え、編集、操作メニューを担当します。編集中の再描画を避けるため、非制御の`EditTextarea`サブコンポーネントを使います。
- `ChatInput.tsx`: 入力欄です。高さの自動調整、下書きの保持、スラッシュコマンドの補完、添付ファイルの処理、絵文字やGIFの挿入に対応します。

### エディターのコンポーネント

リソースの種類ごとに、チャット領域と入れ替わる全画面エディターがあります。

| エディター            | ファイル                                          | 扱う内容                                                                         |
| ----------------- | --------------------------------------------- | ------------------------------------------------------------------------------- |
| カードエディター | `components/cards/CardEditorScreen.tsx` | キャラクターとペルソナのカード: 項目、アバター、画像、ステータス、バージョン、メタデータ |
| Lorebook Editor   | `components/lorebooks/LorebookEditor.tsx`     | ロアブックのメタデータと、キー、発動条件、挿入設定を持つエントリー   |
| Preset Editor     | `components/presets/PresetEditor.tsx`         | プロンプトのセクション、グループ、マーカー、生成パラメーター、choice block          |
| Connection Editor | `components/connections/ConnectionEditor.tsx` | APIプロバイダー、ベースURL、モデル、コンテキストウィンドウ、各種フラグ                            |
| Agent Editor      | `components/agents/AgentEditor.tsx`           | エージェントのプロンプトテンプレート、フェーズ、接続、ツール、設定                       |

**キャラクターとペルソナで共通のカードエディター。** `AppShell`は、`library`(`character`または`persona`)とカードidを渡し、`${library}:${id}`をキーとして`CardEditorScreen`をマウントするため、別のカードを開くと新しい画面がマウントされます。この画面は、両方のライブラリーで共通の部分を担います。カードの読み取り(`useCharacter`)、下書きセッション(`useCardEditorSession`)、書き込みロック(`useCardWriteLock`)、未保存の変更の状態とアンロード時の警告、離れる際の保存、保存状態、Prof. Mariによる項目のレビューです。ライブラリーごとに異なる動作(保存ルール、アバター、削除、メニュー、モーダル、表示するセクション)は、カード操作のフックである`characters/use-character-card-actions.tsx`または`personas/use-persona-card-actions.tsx`から、`cards/card-editor-actions.ts`の契約を通じて提供されます。画面はレンダーのたびに両方のフックを呼び出しますが、開いていないライブラリーのフックには`id: null`を渡し、待機状態に保ちます。各セクションも、`library`と`cardId`をpropsとして受け取る共通の`components/cards/Card*Section.tsx`コンポーネントです。両方のライブラリーに適用すべきルールは、片方のフックではなく、画面または共通のセクションに置きます。

### ウィンドウシステム(`components/modals/`)

ウィンドウは`components/layout/ModalRenderer.tsx`が描画します。`ui.store.modal`を読み取り、対応するコンポーネントを`Suspense`の内側に描画します。ウィンドウのコンポーネントは`components/modals/`以下にあります。

現在のウィンドウの種類には次のようなものがあります(網羅ではなく代表例です)。

| 種類                        | コンポーネント                     | 用途                                    |
| -------------------------- | ----------------------------- | ------------------------------------------ |
| `create-character`         | `CreateCharacterModal`        | キャラクターの簡易作成(名前とアバター) |
| `create-connection`        | `CreateConnectionModal`       | 接続の簡易作成                   |
| `create-persona`           | `CreatePersonaModal`          | ペルソナの簡易作成                      |
| `create-lorebook`          | `CreateLorebookModal`         | ロアブックの簡易作成                     |
| `create-preset`            | `CreatePresetModal`           | プリセットの簡易作成                       |
| `import-character`         | `ImportCharacterModal`        | ファイル(JSONまたはPNG)からインポート             |
| `import-connection`        | `ImportConnectionModal`       | 接続パッケージのインポート              |
| `import-lorebook`          | `ImportLorebookModal`         | ファイルからインポート                          |
| `import-preset`            | `ImportPresetModal`           | ファイルからインポート                          |
| `import-persona`           | `ImportPersonaModal`          | ファイルからインポート                          |
| `character-card-update`    | `CharacterCardUpdateModal`    | エージェントが提案したカード更新の確認       |
| `agent-write-approval`     | `AgentWriteApprovalModal`     | エージェントの書き込みに対する同意と確認             |
| `docs-viewer`              | `DocsViewerModal`             | アプリ内のドキュメントビューアー               |
| `st-bulk-import`           | `STBulkImportModal`           | SillyTavernのデータを一括インポート             |
| `about-me-viewer`          | `AboutMeViewerModal`          | ConversationモードのAbout Meを表示          |
| `scene-prompt-preferences` | `ScenePromptPreferencesModal` | シーンプロンプトの設定                     |

モーダルを使う場面: 設定やエディターはインラインで表示し、モーダルにはしません。使用を認められている少数の単発操作用ウィンドウは、`DESIGN.md`の「ウィンドウ(モーダルとポップオーバー)」に記載されています。

ウィンドウの共通パターン: どのウィンドウも`{ open, onClose }`を受け取り、中身を`Modal`ベースコンポーネントで包み、API呼び出しにはミューテーションを使い、`mutation.isPending`から読み込み中の表示を出します。

### パネルシステム(`components/panels/`)

パネルはサイドバー内でチャットと入れ替わって開き、検索、並べ替え、絞り込みができるリソース一覧を表示します。リソースをクリックすると、中央ペインにそのエディターが開きます。

パネルは`RightPanel.tsx`の2か所に登録します。

1. `PANEL_CONFIG`: タイトル、アイコン、グラデーションの色。
2. `RIGHT_PANELS`(`right-panel-panels.ts`内): コンポーネントのマップ。

パネルは`RightPanel`内の`useState`で保持する`mountedPanels` Setを通じて状態を維持します。このSetが訪問済みのパネルを記録します。一度マウントしたパネルは状態を保つためDOMに残り、`display: none`または`aria-hidden`で隠れます。このSetは1回の`RightPanel`のマウントに属するため、スマートフォンのシートを再び開く場合など、再マウント時には現在のパネルだけから始まります。

### UIプリミティブ(`components/ui/`)

| コンポーネント          | 説明                                                            |
| ------------------ | --------------------------------------------------------------------- |
| `Modal`            | 基本のウィンドウ。背景クリック、Escキー、開閉アニメーションに対応。`resizeKey`を指定するとコンピューターで辺や角からサイズ変更でき(中央位置を保持)、専用ストア`modal-sizes.store.ts`でキーごとにサイズを記憶します。 |
| `ColorPicker`      | 単色またはグラデーションのピッカー。プリセットの見本付き                   |
| `ExpandedTextarea` | 長い文章を編集するための全画面ポータルオーバーレイ              |
| `EmojiPicker`      | 検索できる絵文字のポップオーバー(ポータルで描画)                            |
| `GifPicker`        | Giphy APIを使ったGIF検索                                          |
| `HelpTooltip`      | ホバーするとポータルで位置決めしたツールチップを表示するアイコン                     |
| `LibraryToolbar` | すべてのライブラリーパネルで共通のツールバー(下記参照) |
| `EditorHeader` | すべての全画面エディター共通のヘッダー（後述） |

UIコンポーネントはすべて制御コンポーネント(valueとonChange)として作り、オーバーレイはポータルで描画します。

**ライブラリーパネルは`LibraryToolbar`を使います。** Characters、Personas、Lorebooks、Agents、Presetsパネルの各タブは、上部の操作をこのコンポーネントで描画します。任意のライブラリー行(全幅ボタン1つ、またはDownload / Open Libraryの組み合わせ)、作成 / インポート / エクスポート / 選択、共通の並べ替えメニュー付き検索、New Folder、そして`children`としてパネルのフィルターを渡します。行はスロットではなく型付きのpropsなので、新しいライブラリーパネルも、別々に変更されていくコピーではなく同じマークアップを使えます。パネル内でツールバーを手作りする代わりに、ここにpropを追加してください。

`LibraryToolbar.tsx`は、`|`で区切った1本の長い`.mari-chrome-segmented`ボタンである`SegmentedButtons`もエクスポートします。ダウンロード / ライブラリーを開くの組み合わせと、Presetsパネルの**Prompts**(プロンプト) / **Regexes**(正規表現) / **Tools**(ツール) / **Profiles**(プロファイル)タブを描画するため、すべてのパネルの最上段が同じ高さになります。`groupLabel`を渡すと、その行はタブの`role="group"`となり、`pressed`が各タブの`aria-pressed`を設定します。`.mari-chrome-segmented`には`flex-shrink: 0`が指定されているため、Charactersのようにパネル独自の高さ固定のflexスクロール領域があっても、この行は押し縮められません。

**全画面エディターは`EditorHeader`を使います。** 戻る、アイコンタイル、名前、任意のセクションタブ、操作、閉じるを2種類のレイアウトで描画します。`nav`（セクションタブ）があると`mari-editor-header--with-nav`の密度規則がタブ基準で寸法を決めます。ない場合、スマートフォンでは操作が別行になりSaveはアイコンだけになります。名前、タイル内容、ボタンはスロットなので各エディター固有の名前欄と操作を保てます。ボタンは`EditorSaveButton`と`EditorHeaderAction`で作り、ラベルをツールチップ兼アクセシブル名にします。独自ヘッダーを組む代わりに、ここへスロットやパーツを追加してください。

### 使う共有要素の選び方

独自のコントロールやヘルパーを書く前に、以下を使ってください。専用のコピーには共有版の修正が反映されません。パスは`packages/client/src/`以下です。

| 用途 | 使うもの | 場所 |
| --- | --- | --- |
| ダイアログ、またはスマートフォンのボトムシート | `Modal`。ボタンには`footer`を使います | `components/ui/Modal.tsx` |
| 確認、入力、警告、短い選択肢 | `showConfirmDialog`、`showPromptDialog`、`showAlertDialog`、`showChoiceDialog` | `lib/app-dialogs.ts` |
| ボタンや欄の隣のメニューや小さなパネル | `Popover`。メニュー行には`MenuItems`を使います | `components/ui/Popover.tsx` |
| レイヤーのEscape、外側の押下、戻る操作 | `useDismiss` | `hooks/use-dismiss.ts` |
| 固定リストから1つの値を選ぶ | `Select`([ピッカーとドロップダウン](#pickers-and-dropdowns)を参照) | `components/ui/Select.tsx` |
| 検索欄 | `SearchInput` | `components/ui/SearchInput.tsx` |
| エディター内の見出し付きの設定パネル | `FieldGroup` | `components/ui/FieldGroup.tsx` |
| 少数の選択肢を横並びのボタンで選ぶ | `AgentSettingsSegmentedControl`(枠付きの1行には`variant="joined"`) | `components/chat/AgentSettingsControls.tsx` |
| 空のサイドバーリスト | `EmptyState` | `components/ui/EmptyState.tsx` |
| ライブラリーのフォルダーの見出し行 | `LibraryFolderHeader` | `components/ui/LibraryFolderHeader.tsx` |
| 数値欄 | `DraftNumberInput`: 入力中のテキストを保持し、フォーカスが外れたときかEnterで確定します | `components/ui/DraftNumberInput.tsx` |
| 読み込み表示 | `Spinner` | `components/ui/Spinner.tsx` |
| サイドバー、パネル、ツールバーのボタン | `.mari-chrome-control`。`--primary`、`--small`、`--icon`、`--danger`などの修飾子を使います | `styles/globals.css` |
| 同じUI外枠内のテキスト欄 | `.mari-chrome-field`(高さを小さくするには`--compact`) | `styles/globals.css` |
| `Modal`のフッターやスマートフォンのシートのボタン | `SHEET_BUTTON_PRIMARY`、`SHEET_BUTTON_SECONDARY`、`SHEET_BUTTON_DESTRUCTIVE`、`SHEET_BUTTON_QUIET` | `components/ui/neutral-surface-styles.ts` |
| 操作失敗のトースト | `toastError(error, fallback)` | `lib/error-text.ts` |
| コンポーネント内のメディアクエリー | `useMatchMedia`。`PHONE_LAYOUT_QUERY`などの名前付きクエリーを使います | `hooks/use-match-media.ts` |
| 選択またはドロップしたファイルの読み取り | `readBlobAsDataUrl` | `lib/read-file.ts` |

削除前には`showConfirmDialog({ ..., tone: "destructive" })`で確認し、ブラウザーの`confirm()`は使わないでください。

## APIクライアント(`lib/api-client.ts`)

サーバーとの通信はすべて`api`オブジェクトを経由します。

```typescript
import { api, ApiError } from "@/lib/api-client";
```

| メソッド                         | シグネチャ           | 説明                           |
| ------------------------------ | ------------------- | ------------------------------------- |
| `api.get<T>(path)`             | `GET /api{path}`    | JSONを取得                            |
| `api.post<T>(path, body)`      | `POST /api{path}`   | JSONを送信し、JSONを受け取る               |
| `api.put<T>(path, body)`       | `PUT /api{path}`    | 全体を更新                            |
| `api.patch<T>(path, body)`     | `PATCH /api{path}`  | 一部を更新                            |
| `api.delete(path)`             | `DELETE /api{path}` | リソースを削除                       |
| `api.upload(path, FormData)`   | `POST /api{path}`   | multipartでのファイルアップロード                 |
| `api.download(path, filename)` | `GET /api{path}`    | ダウンロードと保存先ウィンドウの表示          |
| `api.streamEvents(path, body)` | `POST /api{path}`   | SSEの非同期ジェネレーター(すべてのイベント種別) |

エラーは`ApiError`としてthrowされます。`status`と`message`のプロパティーを持ちます。

## ピッカーとドロップダウン

「値を選ぶ」コントロールはすべて、共通のピッカーウィンドウを開きます。ピッカーのデザイン変更(表示面、行のスタイル、幅)は、機能側ではなく、以下の共有コンポーネントで行ってください。ネイティブの`<select>`を使ったり、独自のポップオーバーにリストを描画したりしないでください。

| レイヤー | ファイル | 担当する部分 |
| --- | --- | --- |
| ウィンドウ | `components/ui/PickerWindow.tsx` | 表示面です。デスクトップではフィールドの横にポップオーバーを表示し、行に必要な幅を取ります(最小幅はフィールドの幅、最大幅は352 px、フィールドがそれより広い場合はその幅)。スマートフォンではボトムシート(`Modal`)になり、`Modal`の内部ではポップオーバーのままにするため、シートが2枚重なることはありません。Escape、戻る操作、外側のクリック、フィールドが画面外に出るスクロールで閉じます。 |
| 行 | `components/ui/PickerParts.tsx` | `PickRow`(画像、タイトル、2行に折り返す補足テキスト、バッジ、チェックまたはチェックボックスを備えた1行)、`PickerSearch`、フォルダーの見出し、`usePickerKeyboard`(矢印キー、Enter)。 |
| リスト | `components/ui/PickerFolderList.tsx` | 本体です。検索ボックス、ライブラリーのフォルダーまたは`group`でまとめた行、単一選択または複数選択、フォルダーごとの「すべて追加」を扱います。 |
| フィールド | `components/ui/Select.tsx` | `Select`: 固定のリストから1つの値を選びます。ネイティブの`<select>`の代わりです。コンボボックスのトリガー、選択肢が`SELECT_SEARCH_MIN`個以上の場合の検索、閉じたフィールドでの矢印キー操作と文字入力による候補選択を備えます。 |
| | `components/ui/PickerField.tsx` | `PickerField`(「なし」の行とフォルダーを備えた1項目の選択)、`PickerListField` / `PickerListWindow`(複数項目。選択した項目は削除ボタン付きでフィールドの下に並びます)、`useFieldWindow`(開閉状態と、閉じたときにフィールドへフォーカスを戻す処理)。 |
| | `components/ui/LibraryPickers.tsx`, `components/characters/CharacterSelect.tsx` | 上記を使って作られたプリセット、ロアブック、キャラクター、ペルソナのフィールドです。 |

ピッカーの追加方法:

- **リストから1つの値:** `Select`を使ってください。`label`を渡すと、フィールドの名前とウィンドウのタイトルになります。
- **ライブラリーの1項目**(フォルダー、画像、「なし」の行付き): `PickerField`、または`LibraryPickers.tsx`内の対応するフィールドを使ってください。
- **複数の項目:** `PickerListField`を使ってください。Escapeと外側のクリックでウィンドウが閉じますが、選択では閉じません。
- **フィールド以外のもの**(「Conversationにリンク」のように、少数の選択肢を開くボタン): 開閉状態とフォーカスに`useFieldWindow`を使い、ボタンを基準に配置する`PickerWindow`と、その内部の`PickerFolderList`または`PickRow`を使ってください。

接続とモデルのピッカー(`ConnectionSelect` / `ModelPicker`、独自のウィンドウを使用)と、ロアブックエントリーの状態メニュー(`LorebookEntryRow.tsx`、独自に配置するメニュー)は、まだ共通ピッカーに移行していません。独自の表示面を持つほかのコントロールである、アイコンギャラリー(`StatIconPicker`)、タグの自動補完、コンテキストメニューとアクションメニューは、ピッカーではありません。

**テスト。** `Select`のトリガーは`role="combobox"`を持ち、選択した値を`data-value`に格納し、そのウィンドウはフィールドのラベルを名前にした`dialog`になります。行には`data-pick-row`が付き、単一選択の選択済み行には`aria-current="true"`、複数選択の行には`aria-pressed`が付きます。`e2e/select-field.ts`には`chooseOption`と`pickerLabels`があり、以前のネイティブのselectに対するPlaywrightの`selectOption`を置き換えます。

## スタイリングの仕組み

### Tailwind CSS v4

このプロジェクトはTailwind CSS v4を`@tailwindcss/vite`プラグインで使います(PostCSSの設定は不要です)。テーマのトークンは`globals.css`のCSSカスタムプロパティーから対応付けます。

```css
@theme {
  --color-primary: var(--primary);
  --color-background: var(--background);
  --color-border: var(--border);
  /* ... */
}
```

### テーマのアーキテクチャ

`globals.css`はラベル付きのセクションに分かれています。Tailwindの`@theme`マッピング、ダークテーマの変数、ライトテーマの上書き、ベースのリセット、カスタムカーソル、スクロールバー、ガラス風パネル、グロー系ユーティリティー、UIコンポーネント、キーフレームアニメーションなどが含まれます。ほかにも、チャットのアニメーション、モードごとのチャットのスタイル、スプライトとゲームのHUD、関数呼び出しカード、レスポンシブの規則、取り込んだSillyTavernテーマ、アクセシビリティーの規則、パフォーマンスのヒントを扱うセクションがあります。

### カスタムテーマ

カスタムテーマは自由に作成できます。テーマの定義はMarinaraのサーバーに保存し、接続中のデバイス間で同期します。有効になっているカスタムテーマも共有されます。CSSは`CustomThemeInjector.tsx`が`style`タグとして挿入します。

同期されるテーマのCSSからは、`--marinara-theme-accent-pulse: enabled`で組み込みのAccent Pulseエンジンを呼び出せます。現在のAppearanceのアクセント色ではなく特定のテーマのアクセント色でパルスさせたいときは、`--marinara-theme-accent-pulse-source: #a78bfa`(またはグラデーション)を追加します。

### Personal Extensions

Personal Extensionsは、サーバーに保存され、ハッシュの完全一致で承認される、サンドボックス内で動くコードです。AddonsのUIは`use-personal-extensions.ts`を使います。`PersonalExtensionInjector.tsx`は、承認済みのBrowser用コードを不透明オリジンのサンドボックス化iframe内の専用Workerで実行し、変更不可のアクティブチャットのコンテキストスナップショットを仲介します。コンテキストの項目は常に存在します。アクティブなチャットがないときは`chatId`と`characterId`が`null`になり、`characterIds`は空になります。アクティブなキャラクターカードと選択中のペルソナの一部の項目を読むには、別途宣言してハッシュに紐づけた権限が必要です。サーバー側の拡張機能は、macOSのSeatbeltまたはLinuxのBubblewrap内の独立したNodeプロセスで動き、どちらのバックエンドも使えない場合は動作を停止します。外部ソースを使うには、`.env`のゲートに加えて、一覧表示、承認、実行の各境界でDanger Zoneのオプトインが必要です。

この機能を変更する前に、[Personal Extensionのアーキテクチャ](personal-extensions.md)を読んでください。

## 共有パッケージ(`packages/shared`)

フロントエンドは`@marinara-engine/shared`から型、スキーマ、定数を読み込みます。

### 定数

`packages/shared/src/constants/`の主なファイルは次のとおりです。

- `defaults.ts`: `APP_VERSION`、`PROFESSOR_MARI_ID`、`DEFAULT_CONNECTION_ID`、`DEFAULT_GENERATION_PARAMS`、`MAX_FILE_SIZES`、`LIMITS`などをエクスポートします。バージョンの出所であり、生成設定のデフォルト値も持ちます。
- `providers.ts`: `PROVIDERS`をエクスポートします。APIプロバイダーの設定(OpenAI、Anthropic、Googleなど)で、URLと認証方法を含みます。
- `model-lists.ts`: プロバイダーごとの静的なモデル一覧と、画像生成プロバイダー向けの`IMAGE_GENERATION_SOURCES`です。
- `agent-prompts.ts`: 基本の要約プロンプトとsecret plotのプロンプトに加えて、インストール済みのエージェントパッケージが提供するプロンプトを実行時に引くための仕組みです。

### スキーマ(Zod)

入力の検証はすべて`packages/shared/src/schemas/`のZodスキーマで行います。代表的なファイルは次のとおりです。

| スキーマファイル             | 対象エンティティー                                                           |
| ----------------------- | ------------------------------------------------------------------ |
| `agent.schema.ts`       | AgentConfigの作成と更新、エージェントのフェーズ、結果の種別          |
| `character.schema.ts`   | キャラクターカード、互換性のメタデータ、character book、グループ   |
| `chat.schema.ts`        | チャットの作成、メッセージの作成、生成リクエスト                   |
| `connection.schema.ts`  | API接続の作成と更新                                   |
| `custom-tool.schema.ts` | カスタムツールの定義                                            |
| `lorebook.schema.ts`    | ロアブックとエントリーの作成/更新、発動条件、スケジュール |
| `prompt.schema.ts`      | プリセット、セクション、グループ、choice block、生成パラメーター         |
| `regex.schema.ts`       | 正規表現スクリプトの作成と更新                                   |
| `personal-extension.schema.ts` | Personal Extensionの下書き、ハッシュ完全一致による承認、ロールバック、専用ストレージ |

このフォルダーには、アプリ設定、チャットの設定プロファイル、Conversationの通話、カスタム絵文字とスタンプ、Noodle、テーマのスキーマもあります。

### 型

エンティティーの型定義は`packages/shared/src/types/`にあります。主なファイルの例は次のとおりです。

| 型のファイル             | 主なインターフェイス                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `agent.ts`            | `AgentConfig`, `AgentResult`, `AgentContext`, `ToolDefinition`, `ToolCall`, `ToolResult`, `BUILT_IN_AGENTS` |
| `character.ts`        | `Character`, `CharacterCardV2`, `CharacterData`, `RPGStatsConfig`                                           |
| `chat.ts`             | `Chat`, `ChatMetadata`, `Message`, `MessageExtra`, `GenerationInfo`, `StreamEvent`                          |
| `connection.ts`       | `APIConnection`, `ModelInfo`, `ModelCapabilities`, `ConnectionTestResult`                                   |
| `combat-encounter.ts` | `CombatPartyMember`, `CombatEnemy`, `CombatActionResult`, `EncounterSettings`                               |
| `game-state.ts`       | `GameState`, `PresentCharacter`, `PlayerStats`, `QuestProgress`, `InventoryItem`                            |
| `lorebook.ts`         | `Lorebook`, `LorebookEntry`, `ActivationCondition`, `LorebookSchedule`, `QuestData`                         |
| `persona.ts`          | `Persona`, `PersonaStatsConfig`                                                                             |
| `personal-extension.ts` | `PersonalExtension`、実行時のメタデータ、リビジョン、ソース、サーバー側の実行状態                         |
| `prompt.ts`           | `PromptPreset`, `PromptSection`, `PromptGroup`, `ChoiceBlock`, `GenerationParameters`                       |
| `scene.ts`            | `SceneMeta`, `SceneFullPlan`                                                                                |
| `haptic.ts`           | `HapticDevice`, `HapticStatus`, `HapticDeviceCommand`                                                       |

### ユーティリティー

| ファイル              | 用途                                                                                                                                    |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `macro-engine.ts` | `resolveMacros(template, context)`: `{{date}}`、`{{char}}`、`{{random}}`、`{{roll:2d6}}`、`{{getvar::name}}`などのマクロを置き換えます     |
| `xml-wrapper.ts`  | `nameToXmlTag()`: 表示名をXMLタグ用のスラッグに変換します(「World Info (Before)」は「world_info_before」になります)                           |

## APIエンドポイント

サーバー(`packages/server`)は`/api`以下にREST APIを公開します。以下は全体像であり、網羅した一覧ではありません。正確な情報は`packages/server/src/routes/index.ts`と個々のルートファイルにあります。

### 主要リソース

| プレフィックス               | メソッド                  | 説明                                                                                |
| -------------------- | ------------------------ | ----------------------------------------------------------------------------------- |
| `/api/characters`    | GET, POST, PATCH, DELETE | キャラクターのCRUD、グループ、エクスポート(JSONまたはPNG)                                               |
| `/api/chats`         | GET, POST, PATCH, DELETE | チャットのCRUD、メッセージ、メタデータ、接続と接続解除                                     |
| `/api/prompts`       | GET, POST, PATCH, DELETE | プリセットのCRUD、セクション、グループ、choice block、エクスポート                                      |
| `/api/connections`   | GET, POST, PATCH, DELETE | API接続のCRUD、複製、テスト                                                      |
| `/api/agents`        | GET, POST, PATCH, DELETE | エージェントのCRUD、エコーメッセージ、実行履歴。組み込みエージェントの切り替えは`PUT /api/agents/toggle/:agentType`を使います |
| `/api/lorebooks`     | GET, POST, PATCH, DELETE | ロアブックのCRUD、エントリー、エクスポート                                                            |
| `/api/custom-tools` | GET, POST, PUT, PATCH, DELETE | カスタムツールのCRUD、`PUT /reorder`、`PUT /enabled` |
| `/api/regex-scripts` | GET, POST, PUT, PATCH, DELETE | 正規表現スクリプトのCRUD、`PUT /reorder`、`PUT /enabled` |
| `/api/library-folders/regex` | GET, POST, PATCH, DELETE | 正規表現スクリプトのフォルダーのCRUD、一時停止状態、`POST /move` |
| `/api/library-folders/functions` | GET, POST, PATCH, DELETE | カスタムツールのフォルダーのCRUD、一時停止状態、`POST /move` |

`PUT /api/regex-scripts/enabled`は`scriptIds`と`enabled`を受け取ります。存在しないIDがあれば、どのスクリプトも更新せず404を返します。一覧には保存済みの`enabled`とは別に`pausedByFolder`が含まれます。`PUT /api/custom-tools/enabled`も`toolIds`で同じように動作し、カスタムツールの一覧にも`pausedByFolder`が含まれます。一時停止したフォルダー内のツールは、モデルに一切提示されません。

エージェントの記憶機能のツールは`/api/agents/memory/:agentType/:chatId`を使います。`agentType`はエージェントの種別文字列、`chatId`は対象チャットのidです。

### 生成

| エンドポイント                     | メソッド | 説明                                          |
| ---------------------------- | ------ | ---------------------------------------------------- |
| `/api/generate`              | POST   | エージェントパイプラインを伴うメインのSSE生成          |
| `/api/generate/retry-agents` | POST   | 呼び出し側が指定したエージェント種別をSSEで再実行 |

### チャットの機能

| プレフィックス                    | エンドポイント                        | 説明                  |
| ------------------------- | -------------------------------- | ---------------------------- |
| `/api/chat-folders`       | CRUDと並べ替え                | チャットフォルダーの管理       |
| `/api/conversation` | schedule, status, activity, autonomous | 自律メッセージ送信システム |
| `/api/scene`              | create, plan, conclude           | シーンの分岐             |
| `/api/encounter`          | init, action, summary            | 戦闘エンカウント            |
| `/api/translate`          | POST                             | テキストの翻訳             |
| `/api/game`               | CRUDと各種アクション                 | Game Modeのセッションと状態 |
| `/api/game-assets`        | CRUDとアップロード                 | ゲームのアセット                  |
| `/api/game-rulesets` | インポート、スキーマ、ソース、削除 | インポートしたGame Modeのルールセット |
| `/api/game-worlds` | ライブラリーのCRUDと世界の編集 | 新しいゲームとマップパック用の世界ライブラリー |
| `/api/game-tile-packs` | タイルパック、および`/creatures`と`/boards` | マップ、クリーチャー、戦闘盤面のアートパック |
| `/api/turn-games` | catalog, state, start, move, resign | Conversationのテーブルゲーム(ゲームはパッケージが提供します) |
| `/api/conversation-calls` | 通話とセッションのルート(Conversation通話パッケージが登録) | Conversationの音声通話 |

### メディアとアセット

| プレフィックス                        | 説明                  |
| ----------------------------- | ---------------------------- |
| `/api/avatars/file/:filename` | アバター画像の配信         |
| `/api/backgrounds`            | 背景のCRUDとアップロード  |
| `/api/sprites/:characterId`   | スプライトの表情の管理 |
| `/api/fonts`                  | カスタムフォントの管理       |
| `/api/gallery/:chatId`        | チャットごとのギャラリー画像      |
| `/api/global-gallery`         | 全体のギャラリー画像        |
| `/api/tts`                    | 音声合成のルート        |
| `/api/speech-to-text` | 音声認識サーバーの設定とテスト |
| `/api/avatar-models` | アバターエージェント用の2Dと3Dのアバターモデル |
| `/api/avatar-generation` | スプライトからのアバターの下書きとTripoのキー |
| `/api/avatar-classify` | アバターの感情分類器とそのローカルモデル |
| `/api/youtube`                | YouTube DJのルート         |
| `/api/custom-emojis`          | カスタム絵文字のアセット          |
| `/api/custom-stickers`        | カスタムスタンプのアセット        |
| `/api/gifs/search`            | GIF検索(Giphyのプロキシ)     |

### 外部サービスとの連携

| プレフィックス                          | 説明                  |
| ------------------------------- | ---------------------------- |
| `/api/bot-browser/chub/*`       | Chubのキャラクター検索        |
| `/api/bot-browser/janny/*`      | JannyAIの検索                  |
| `/api/bot-browser/pygmalion/*`  | Pygmalionの検索               |
| `/api/bot-browser/wyvern/*`     | Wyvernの検索                  |
| `/api/bot-browser/datacat/*`    | DataCatの検索                 |
| `/api/haptic/*`                 | ハプティックデバイスの制御        |
| `/api/spotify/*`                | Spotifyの認証                 |
| `/api/knowledge-sources`        | 検索用のナレッジベース |

### システム

| エンドポイント                        | 説明                             |
| ------------------------------- | --------------------------------------- |
| `/api/updates/check` | GitHubリリースに対するバージョン確認。gitインストールの場合は、チェックアウトがアップデートチャンネルからどれだけ遅れているかも確認 |
| `/api/updates/channel` | アップデートチャンネル、現在のブランチ、チャンネル一覧 |
| `/api/updates/apply` | アップデートを適用 |
| `/api/backup`                   | フルバックアップ、エクスポート、インポート             |
| `/api/import/*`                 | SillyTavernとMarinaraのプロファイルのインポート |
| `/api/admin/clear-all`          | 全データの削除                    |
| `/api/themes`                   | 同期されるカスタムテーマ                |
| `/api/personal-extensions`      | サンドボックス化した拡張機能のポリシー、下書き、承認、実行、専用ストレージ |
| `/api/app-settings`             | サーバー側のアプリ設定                |
| `/api/sidecar`                  | ローカルモデルのランタイム                     |
| `/api/chat-presets`             | チャットの設定プロファイル(名称は旧来のまま) |
| `/api/connection-folders`       | 接続のフォルダー                      |
| `/api/prompt-overrides`         | 組み込みプロンプトの上書き               |
| `/api/achievements`             | 実績の解除                    |
| `/api/capability-packages` | エージェントのカタログ、インストール、アップデート、リリースノート、パッケージのアセット |
| `/api/noodle` | Noodleのソーシャルタイムライン(Noodleパッケージが登録) |
| `/api/professor-mari/workspace` | Professor Mariのワークスペース操作     |
| `/api/professor-mari/quick` | Professor Mariのクイック回答と、その編集の提案の適用 |

## PWAへの対応

このアプリはVitePWAで構成したProgressive Web Appです。

- マニフェスト: `public/manifest.json`。アプリ名は「Marinara Engine」、表示モードはstandalone、テーマはダークです。
- アイコン: 64pxのファビコン、192pxと512pxのマスカブルアイコン、スプラッシュ用のロゴ。
- Service worker: Workboxを`registerType: "prompt"`で使用するため、新しいバージョンはユーザーが受け入れるまで待機します。
- キャッシュ: 静的アセットはキャッシュし、`/api/*`のルートはNetworkOnlyです。
- キープアライブ: `lib/keep-alive.ts`がWeb Locks APIとBroadcastChannelのpingを使い、タブがスリープしないようにします。

### バージョン不一致の検出

`App.tsx`は5分ごとに`/api/health`をポーリングします。サーバーのバージョンがクライアントのキャッシュ済みバージョンと異なる場合、クライアントは`lib/browser-runtime.ts`の`forceRefreshSpa`で自身を再読み込みします。この関数はService workerの登録を解除し、キャッシュを消去します。

## エージェントシステム

エージェントシステムは、設定可能なパイプラインでAIの応答を処理します。エージェントは3つのフェーズで動きます。

1. 生成前: メインのLLM呼び出しの前(例: コンテキストの挿入、知識の取得)。
2. 並行: メインの生成と同時(例: 世界の状態の追跡、戦闘)。
3. 後処理: メインの応答の後(例: 文章の書き直し、ロアブックの更新)。

再試行のリクエストは、明示的な`agentTypes`の一覧を付けて`/api/generate/retry-agents`へ送ります。**Re-run Trackers**(トラッカーの再実行)のような広い範囲のUI操作は、有効なトラッカーの種別をすべて渡します。個々のウィジェットの操作は、対象のトラッカーだけを渡します。

エージェントの記憶機能のツール(Narrative DirectorのSecret Plotパネルなど)は`/api/agents/memory/:agentType/:chatId`を使います。このルートは、チャットごとの記憶を保存するよう設定されたエージェントに適用されます。Secret Plotの記憶は、現在の設定では`director`の下に保存しますが、以前のチャット向けに`secret-plot-driver`も引き続き受け付けます。

### 公式のダウンロード可能なエージェント

軽量なEngine本体は、実行時のエージェントレジストリーが空の状態で出荷されます。公開カタログの[Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents)からインストールしたパッケージが、検証済みのエージェントマニフェスト、クライアントとサーバーの機能エントリーポイント、UIのスロットを実行時に追加します。有効な定義は互換性のために`BUILT_IN_AGENTS`から参照できますが、実体は同梱の実装ではなくインストール済みパッケージです。公式カタログには次のパッケージがあります。

| エージェント                    | フェーズ           | 機能                                                      |
| ------------------------ | --------------- | ----------------------------------------------------------------- |
| `prose-guardian`         | post_processing | 文章の質を保つ(繰り返しの抑制、描写重視)       |
| `continuity`             | post_processing | 整合性の問題を検出し、書き直しの指示を出せる        |
| `director`               | pre_generation  | 物語の方向づけと、任意でSecret Plotの状態を挿入する       |
| `echo-chamber`           | parallel        | 観客の反応をシミュレートする                                      |
| `world-state`            | post_processing | 物語から日付、時刻、場所、天候を抽出する     |
| `expression`             | post_processing | キャラクターのスプライトの表情を選ぶ                                |
| `quest`                  | post_processing | クエストの作成、更新、完了を追跡する                    |
| `background`             | post_processing | 場面に合う背景画像を選ぶ                                |
| `character-tracker`      | post_processing | キャラクターの状態の変化を追跡する                                |
| `persona-stats`          | post_processing | プレイヤーのペルソナの能力値の変化を追跡する                                |
| `custom-tracker`         | post_processing | 自分で定義した構造化データの状態を追跡する                              |
| `inventory-tracker`      | post_processing | 通貨、装備中の品、持ち物を追跡する                                      |
| `quartermaster` | post_processing | Roleplayのキャラクターシート、装備中の品、服装を管理する |
| `beholder` | post_processing | 各キャラクターが身に着けているもの、持っているもの、けがを追跡する |
| `relationship-tracker` | post_processing | キャラクターとペルソナがお互いをどう感じているかを追跡する |
| `memory-nag` | post_processing | 約束などのやり残しを覚えておき、モデルに思い出させる |
| `illustrator`            | post_processing | シーンの画像プロンプトとメディアのリクエストを生成する                  |
| `lorebook-keeper`        | post_processing | ロアブックのエントリーを自動で作成、更新する                            |
| `card-evolution-auditor` | post_processing | キャラクターカードを点検し、成長の案を出す                    |
| `combat`                 | parallel        | 戦闘のラウンド、HP、行動順、結果を追跡する            |
| `html`                   | post_processing | 完成したRoleplayの応答を書き直し、作中世界に馴染むHTMLの演出を加える |
| `spotify`                | post_processing | Music DJの再生を制御する(Spotify、YouTube、ローカルの音楽)     |
| `knowledge-retrieval`    | pre_generation  | 知識ソースからコンテキストを取得する                       |
| `knowledge-router`       | pre_generation  | 関連するロアブックと知識のエントリーを振り分ける                    |
| `long-term-memory` | feature | 永続的なメモリーを保存し、関連するコンテキストを呼び出します |
| `haptic`                 | post_processing | ハプティックデバイスへコマンドを送る                                |
| `cyoa`                   | post_processing | 選択肢のプロンプトを生成する                                    |
| `storyboard` | post_processing | 静止画またはアニメーションのGame・Roleplayストーリーボードを計画します |
| `2d-avatars` | feature | スプライトまたはメッシュの2Dアバターをアニメーション表示 |
| `3d-avatars` | feature | VRM、MMD PMX、GLB、FBXの3Dアバターをアニメーション表示 |
| `conversation-calls`     | feature         | Conversationに音声/動画通話と関連設定を追加する          |
| `hierarchical-maps`      | feature         | RoleplayとGame Modeにマップ、空間的なコンテキスト、移動を追加する             |
| `noodle` | feature | ローカルのNoodleのソーシャルフィードをHomeに追加します |
| `otome-forge` | feature | キャラクターから作る乙女ゲームOtome HearthをHomeに追加 |
| `saucelings` | feature | キャラクターが育てるバーチャルペットSaucelingsをHomeに追加 |
| `slurp2` | feature | キャラクター向けの非公開のクリエイターアプリSlurpをHomeに追加します |
| `story-writer` | feature | 本を共同執筆する作業場Story WriterをHomeに追加 |
| `gacha-forge` | feature | ガチャのゲームモードをHomeに追加します |
| `blackjack` | feature | ConversationのBlackjackテーブルを追加 |
| `uno`                    | feature         | ConversationにUNOのテーブルを追加する                               |
| `chess`                  | feature         | ConversationにChessの盤面を追加する                              |
| `poker`                  | feature         | ConversationにTexas Hold'emのテーブルを追加する                         |
| `eightball`              | feature         | Conversationに8-Ball Poolのテーブルを追加する                       |
| `tic-tac-toe`            | feature         | ConversationにTic-Tac-Toeの盤面を追加する                        |
| `rock-paper-scissors`    | feature         | ConversationにRock-Paper-Scissorsの対戦を追加する                     |
| `wordle` | feature | Conversationの毎日のWordleレースを追加 |

### エージェントの結果の種別

エージェントは型付きの結果を返し、フロントエンドがそれを処理します。`packages/shared/src/types/agent.ts`の`AgentResultType`ユニオンには次の値が含まれます。

`game_state_update`、`text_rewrite`、`sprite_change`、`echo_message`、`quest_update`、`image_prompt`、`context_injection`、`continuity_check`、`director_event`、`lorebook_update`、`character_card_update`、`character_card_create`、`background_change`、`character_tracker_update`、`persona_stats_update`、`custom_tracker_update`、`inventory_tracker_update`、`spotify_control`、`youtube_control`、`local_music_control`、`haptic_command`、`cyoa_choices`、`secret_plot`、`game_master_narration`、`party_action`、`game_map_update`、`game_state_transition`、`prompt_patch`、`character_activity_update`、`frontend_theme_update`、`about_me_update`、`memory_nag`。

## チャットのモード

### Conversationモード

1人または複数のAIキャラクターとの純粋な会話形式です。キャラクターには状態(オンライン、離席、取り込み中、オフライン)を設定でき、返信のタイミングや文体に影響します。組み込みエージェントは全体で有効にするのではなく、チャットごとに追加します。

### Roleplayモード

ゲームの状態を追跡する、没入型の物語体験です。シーンのコンテキスト(場所、時刻、天候)、キャラクターの登場状況と気分、プレイヤーの能力値、インベントリーとクエスト、戦闘エンカウント、ロアブックからの世界情報、スプライトの表情を扱います。

### Game Mode

AIゲームマスター(GM)によるセッションです。パーティーメンバー、ダイス、ゲームの状態、アセット、絵コンテ、ジャーナル、そして構造化されたセッションの進行を備えます。Game Modeは、ゲームの状態、アセット、テーブルゲーム、シーンの動画、絵コンテのために専用のストアとルートを使います。利用者向けの操作の流れは[Game Mode: はじめに](../game/getting-started.md)を参照してください。

## 開発

### コマンド

依存関係をインストールします。

```bash
pnpm install
```

サーバーとクライアントをホットリロード付きで起動します。

```bash
pnpm dev
```

クライアントの開発サーバーだけを起動します。

```bash
pnpm dev:client
```

APIサーバーだけを起動します。

```bash
pnpm dev:server
```

基本の検証(Prettier、ESLint、型チェック、本番ビルド。メモリーの少ないマシンでは`MARINARA_CHECK_JOBS=1`を設定)を実行します。

```bash
pnpm check
```

本番用にビルドします。

```bash
pnpm build
```

### バンドルサイズの上限

- メインのエントリー: 最大1 MB。
- チャンクごと: `chunkSizeWarningLimit`は512 KBです。超えるとビルドの警告が表示されますが、ビルドは失敗しません。
- ベンダーの分割: react、tanstack、motion、zustand、icons、misc。

### パスエイリアス

TypeScriptとViteのどちらの設定でも、`@/*`は`./src/*`に解決されます。

## 関連ガイド

- [アーキテクチャマップ(開発者向け)](architecture-map.md)
- [ファイルネイティブストレージ](file-storage.md)
