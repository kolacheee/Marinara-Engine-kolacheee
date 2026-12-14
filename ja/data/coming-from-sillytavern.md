# SillyTavernから移ってきたら

SillyTavernで使っていた機能の多くは、Marinara Engine(以下Marinara)にもあります。名前が違う場合もあります。表で見慣れた言葉を探し、**Show me**(案内する)を押すとアプリ内の該当する場所が開きます。名前を押すとガイドを読めます。

SillyTavernでの呼び方を検索(**Ctrl+K**、スマートフォンではタイトルをタップ)に入力することもできます。「chat completion preset」「world info」「regex」「author's note」は、いずれもMarinaraの対応する機能につながります。

キャラクター、チャット、プリセット、World Infoを移すには、[SillyTavernからのインポート](importing-from-sillytavern.md)を参照してください。チャットはメッセージの日付、作者のメモ、ペルソナ、チャット変数、推論を保持し、プリセットはサンプラー設定を保持します。ロアブックも、元のキャラクターやペルソナとのリンクを保持します。

## 同じ機能のMarinaraでの呼び方

| SillyTavernでの名前 | Marinaraでの名前 | 場所 | |
| ------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------- |
| Chat Completionプリセット、AI Response Configuration(サンプラー) | [プリセット](../prompts/presets.md) | Library → **Presets**(プリセット)。Temperature、Top P/K、Min P、各ペナルティーはプリセットの**Parameters**(パラメーター)にあります | [案内する](#show-presets) |
| Prompt Manager | [プリセットのセクション](../prompts/presets.md) | Library → **Presets**でプリセットを開く → **Prompt order**(プロンプトの順序) | [案内する](#show-presets) |
| 保存済みのチャット設定、チャットのデフォルト設定 | [チャットセットアップ](../chats/settings-profiles.md) | Library → **Chat setups**(チャットセットアップ)、または新しいRoleplay → **Use a chat setup**(チャットセットアップを使う) | [案内する](#show-settingsProfiles) |
| World Info、World Book | [ロアブック](../lorebooks/overview.md) | Library → **Lorebooks**(ロアブック) | [案内する](#show-lorebooks) |
| Author's Note | [作者のメモ](../roleplay/getting-started.md#authors-notes) | チャット設定 → **作者の注記** | [案内する](#show-authorsNotes) |
| Regex | [正規表現スクリプト](../extending/regex-scripts.md) | Library → **Regex scripts**(正規表現スクリプト) | [案内する](#show-regexScripts) |
| グループチャット | [グループチャット](../chats/group-chats.md) | チャットに2人以上のキャラクターを追加 | [案内する](#show-groupChats) |
| キャラクターカード、代替の挨拶 | [キャラクターカード](../characters/import-export.md) | Library → **Characters**(キャラクター) → **Import**(インポート)。代替の挨拶は、最初のメッセージのスワイプになります | |
| クイック返信 | [クイック返信とスラッシュコマンド](../chats/guided-and-impersonate.md) | Settings → **Chatting**(チャットの動作) → **Message box**(メッセージ入力欄) → **Quick replies**(クイック返信、最初はオン)、または`/`を入力 | [案内する](#show-quickReplies) |
| 拡張機能(Summarize、Image Generationなど) | [エージェント](../agents/agents-overview.md) | Library → **Agents**(エージェント)で追加し、チャットごとにオン | [案内する](#show-agents) |
| Summarize、Vector Storage | [Memory Recallと要約](../agents/memory.md) | Chat settings → **Memory Recall** | [案内する](#show-memory) |
| Data Bank | [知識ソース](../agents/knowledge-sources.md) | ライブラリー → **エージェント** → **知識の検索**または**Knowledge Router**、続けてチャットごとにオン(Roleplay) | [案内する](#show-knowledgeSources) |
| API接続、接続プロファイル | [接続](../connections/connecting-to-a-provider.md) | Library → **Connections**(接続) | [案内する](#show-connections) |
| プロンプトの内訳 | [プロンプトをのぞく](../chats/peek-prompt.md) | 最新のAIの返信 → **⋯** → **Peek prompt**(プロンプトをのぞく) | [案内する](#show-peekPrompt) |
| AIO Prompt Viewer拡張機能 | [AIO](../prompts/prompt-viewer.md) | トップバーの**AIO**ボタン(🥞)、または`aio`を検索 | |
| チェックポイント、分岐 | [分岐](../chats/branches.md) | メッセージ → **Branch from here**(ここから分岐) | [案内する](#show-branches) |
| スワイプ、再生成 | [スワイプ](../chats/messages.md) | 返信の下の矢印、またはタッチ画面でスワイプ | [案内する](#show-swipes) |
| ペルソナ管理 | [ペルソナ](../characters/personas.md) | Library → **Personas**(ペルソナ) | [案内する](#show-personas) |
| UIテーマ、カスタムCSS | [テーマとCSSテーマ](../appearance/custom-css-themes.md) | Settings → **Appearance**(外観) | [案内する](#show-themes) |

**Show me**は、可能な場合はページを開くか、その手順を開始します。チャット内にある機能(Peek promptや記憶機能)では、先にチャットを開いてください。開いていない場合はガイドが開きます。作者のメモではガイドが開き、チャット設定内の場所を確認できます。

送信前にプロンプト全体を確認し、どの部分でもその場で編集するには、**AIO**(トップバーの🥞ボタン)を開いてください。[AIO: オールインワンのプロンプトビューアー](../prompts/prompt-viewer.md)を参照してください。

## 使い方が異なる機能

- **プリセット。** プリセットはページとして開きます。左側の**Overview**(概要)、**Mode prompts**(モード別プロンプト)、**Variables**(変数)、**Parameters**(パラメーター)、**Regex**(正規表現)に設定があり、その下の**Prompt order**(プロンプトの順序)にはSillyTavernのPrompt Managerのようにセクションが並びます。
- **インストラクトテンプレートとコンテキストテンプレートはありません。** Marinaraはチャットメッセージを送り、モデルのサーバーがそのモデル専用のテンプレートを適用します。そのため、SillyTavernの**Advanced Formatting**に相当する選択はありません。ストーリー文字列の役割はプリセットのセクションが担います。
- **サンプラー。** プリセットの設定は、そのプリセットを使うチャットの初期値になります。接続やチャットで設定した値が優先されます。最大応答長とコンテキストサイズは接続で設定します。Top Aと反復ペナルティーの設定はありません。
- **作者のメモ。** SillyTavernと同じ数え方でN件のメッセージごとに、指定した深さでチャットに挿入されます。ロールが**システム**で、**メッセージの後処理**が**Merge same-role messages**(同じロールのメッセージを結合)(デフォルト)の場合、挿入位置の直前にあるメッセージの中に入れて送られます。自分のメッセージでもAIのメッセージでも同じです。ロールが**ユーザー**または**アシスタント**の場合、独立したメッセージにはせず、その深さにある自分またはキャラクターのメッセージに追加します。**プロンプトをのぞく**で挿入位置を確認できます。
- **グループチャット。** Roleplayでは、デフォルトで1人のナレーターが全キャラクターを演じるため、トークンを節約できます。SillyTavernのようにキャラクターが順番に返信するようにするには、Chat settings → **グループチャット**を開いてモードを切り替えてください。SillyTavernからインポートしたグループは、最初から**Individual**(個別)モードを使います。
- **キー操作。** RoleplayではEnterで改行し、**Ctrl+Enter**で送信します。ConversationとGameではEnterで送信します。モードごとに変更するには、Settings → **Chatting**(チャットの動作) → **Message box**(メッセージ入力欄)の**Send on Enter**(Enterで送信)を使ってください。矢印キーでスワイプを切り替えるには、同じタブの**編集とスワイプ**にある**Left/Right Arrow move between swipes**(左右の矢印キーでスワイプを切り替え)をオンにする必要があります。SillyTavernのキー操作にワンクリックで切り替えるには、**設定 → チャットの動作 → メッセージ入力欄**で**SillyTavernのキー操作を使う**をオンにしてください(設定か**Ctrl+K**で「SillyTavernのキー操作」を検索することもできます)。両方がオンになり、オフにすると両方がデフォルトに戻ります。フォルダーのインポートにも同じ選択肢があります([SillyTavernのフォルダーをインポートする](importing-from-sillytavern.md#import-a-sillytavern-folder)を参照)。
- **クイック返信。** Marinaraでは、**Send**(送信)の隣にある、1クリックで使える**Post only**(投稿のみ)、**Guide reply**(返信を方向づける)、**Impersonate**(なりきり)を指します。Roleplayでは4つ目として**なりすましを下書きに**(または**なりすまして投稿**のうち、**Impersonate**が行わないほう)もあります。最初はオンで、**送信**の隣の3点ボタンにあります。非表示にするか、表示する項目を選ぶには、設定 → **チャットの動作** → **メッセージ入力欄**の**クイック返信**を使ってください。**Custom quick replies**(カスタムクイック返信)の**Add**(追加)で、決まったメッセージ、マクロ、スラッシュコマンドを送る独自のボタンを作れます。SillyTavernのQuick Replyセットはインポートされません。
- **World Infoの設定。** SillyTavernでは、スキャン深度、再帰、予算をグローバルなWorld Info設定で管理します。Marinaraではロアブックごとに設定します。フォルダーをインポートすると、SillyTavernの設定が取り込まれるロアブックにコピーされます。World Infoファイルを単独でインポートすると、スキャン深度は2、再帰スキャンはオフになります。ただし、エントリーで再帰のスイッチを使っている場合は異なり、インポート時にどちらの設定になるか表示されます。
- **キャラクターの正規表現。** カードの正規表現スクリプトは、そのキャラクターだけを対象としたままです。そのキャラクターのいるチャットでは、プリセットや保存済みのチャットレイアウトで別のモードを選んでいない限り、**範囲限定の正規表現スクリプト**が**Exclusive**(排他)で始まります。そのため、SillyTavernと同じように、そのキャラクターのメッセージが変更されます。[正規表現スクリプト](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting)を参照してください。
- **デフォルトの正規表現。** どのインストールにも、AIに送る内容からHTMLを取り除くグローバルスクリプト**Clean HTML (Outgoing Prompt)**があります。メッセージの表示にはHTMLが残ります。Chubでよく見られるような、HTMLで書式を設定しているカードでは、HTMLを除いたテキストを送ります。AIにHTMLを見せる必要があるカードでは、Library → **Regex scripts**(正規表現スクリプト)でこのスクリプトをオフにしてください。
- **3つのチャットモード。** Marinaraはチャットを**Conversation**(DMのようなメッセージのやり取り)、**Roleplay**(地の文を含む長いシーン)、**Game**(ゲームマスターがルールのある世界を進行)に分けています。新しいチャットではモードを選び、設定にはそのモードで使うものだけが表示されます。
- **チャットの開始。** 新しいチャットでは短いセットアップが開きます。よく使う設定をチャットセットアップとして保存すると、次回は**Use a chat setup**(チャットセットアップを使う)から**Apply & Start**(適用して開始)を選ぶだけです。チャットセットアップに星を付けると、そのモードの新しいチャットのデフォルトになります。
- **検索ですべてを探す。** **Ctrl+K**でチャット、キャラクター、設定、ガイドを探したり、コマンドを実行したり、Professor Mariの助けを借りて質問への答えを得たりできます。
- **Professor Mari。** Marinaraの内蔵アシスタントはアプリについての質問に答え、キャラクター、ロアブック、エージェントを作れます。ホーム画面から開いてください。

## 対応していない機能や違いのある機能

| SillyTavernの機能 | Marinaraでの対応 |
| --- | --- |
| STscript(パイプ、変数、クロージャー、`/run`) | 決まった[スラッシュコマンド](../chats/slash-commands.md)があります。連結やスクリプトの実行はできません。繰り返し使うテキストには、カスタムクイック返信やマクロを使ってください。 |
| ロジットバイアス | 対応していません。 |
| CFG(分類器なしガイダンス) | 対応していません。 |
| テキスト補完API、インストラクトテンプレート、コンテキストテンプレート | チャット補完だけに対応しています。ローカルサーバーは、そのモデル専用のテンプレートを適用するチャット用エンドポイントを通して使います。 |
| 作者のメモの位置 | メモは常に、指定した深さでチャットに挿入されます。インポートされたメモは深さ、頻度、ロールを保持し、SillyTavernでストーリー文字列の前後にメモを置いていたチャットは、インポート時に名前が表示されます。 |
| マクロ | `{{char}}`、`{{user}}`、`{{random:a,b,c}}`、`{{random::a::b}}`、`{{pick}}`、`{{roll}}`、`{{setvar}}`、`{{getvar}}`など、よく使うものは同じように動きます。チャット変数もチャットと一緒にインポートされます。STscriptなど、Marinaraにない機能のマクロには対応するものがありません。全一覧は[プロンプトマクロ](../prompts/macros.md)を参照してください。 |

## 関連ガイド

- [SillyTavernからのインポート](importing-from-sillytavern.md)
- [チャットセットアップ](../chats/settings-profiles.md)
- [チャット設定](../chats/chat-settings.md)
