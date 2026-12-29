# Character.AIやJanitorAIから移ってきたら

Marinara Engine(以下Marinara)は、Character.AIやJanitorAIと同じように、キャラクターとチャットするためのアプリです。大きな違いは、誰が動かすかです。Character.AIとJanitorAIは、すべてを運営側が動かすWebサイトです。Marinaraは自分で動かすアプリで、返信を書くAIモデルも自分で選びます。

## 違うところ

- **自分で動かします。** Marinaraは、自分のコンピューター(または自分で設定したスマートフォン、サーバー、自宅のマシン)で動きます。キャラクターやチャットは、企業のWebサイトではなく、そこに保存されます。[データの保存場所](where-data-is-stored.md)を参照してください。
- **モデルを自分で用意します。** Sidecar(後述)を除き、Marinaraには独自のAIモデルはありません。通常はAPIキー(サービスから発行され、Marinaraがアカウントを利用するための秘密のコード)を使ってAIサービスに接続します。JanitorAIでは「プロキシの使用」や「API設定」として知っているかもしれません。[AIプロバイダーへの接続](../connections/connecting-to-a-provider.md)を参照してください。
- **費用がかかることもありますが、無料でも使えます。** Marinara自体は無料です。多くのAIサービスは使った分だけ料金がかかり、価格はモデルによって異なります。無料で始める方法は次のとおりです。
  - **OpenRouter**には無料モデルがあります。`openrouter.ai`でアカウントを作り、**Connections**(接続)でキーを追加してください。
  - **AI Horde**は、ボランティアが共有するチャットモデルを無料で利用できます。そのため、返信が遅いことがあります。[AI Horde](../connections/providers-reference.md#ai-horde)を参照してください。
  - **Sidecar**は、Marinaraを動かしているコンピューター上で動く内蔵モデルです。アカウントは不要ですが、小さなモデルで、大手サービスよりも遅めです。[Sidecarのセットアップ](../connections/local-model.md)を参照してください。
- **内容のルールを自分で決めます。** ロールプレイを始めるときに、**Content**(コンテンツ)で**NSFW**か**SFW**を選びます。モデルが何を書けるかは、選んだAIサービスやモデルにもよります。
- **設定は多めですが、変更できることも豊富です。** プロンプト、プリセット、ロアブック、エージェントは、すべて自分で編集できます。最初は気にしなくてもかまいません。デフォルトのままで使えます。

AIチャット自体が初めてなら、[AIの基礎](../home/ai-basics.md)でモデル、トークン、コンテキストを平易な言葉で説明しています。

## キャラクターの入手方法

- **オンラインで探します。** **Library**(ライブラリー)、**Characters**(キャラクター)を開き、**Browse online**(オンラインで探す)をクリックします。Marinara内から公開キャラクターサイトを検索できます。最初の検索先は**ChubAI**です。**JannyAI**にはJanitorAIのキャラクターが載っているので、ほとんどのJanitorAIのボットをそこで見つけてインポートできます。キャラクターをクリックして、**Import**(インポート)をクリックしてください。検索欄にChubやJannyAIのキャラクターのリンクを貼り付けて、そのカードを開くこともできます。まだキャラクターがいない場合は、ホーム画面の**Browse online characters**(キャラクターを探す)からも同じページを開けます。[Card Browser](../characters/bot-browser.md)を参照してください。
- **カードファイルをインポートします。** キャラクターカードのファイル(`.png`、`.json`、`.charx`)があれば、**Characters**ページの**Import**をクリックします。Chub、JannyAI、SillyTavernなどのアプリのカードを使えます。[キャラクターカードのインポートとエクスポート](../characters/import-export.md)を参照してください。
- **自分で作ります。** **New character**(新しいキャラクター)をクリックするか、内蔵アシスタントのProfessor Mariに頼んで一緒に作れます。Character.AIではキャラクターをカードファイルとしてダウンロードできないため、移すには挨拶と説明を新しいキャラクターにコピーしてください。[キャラクターの作成と編集](../characters/creating-and-editing-characters.md)を参照してください。

## 自分のペルソナ

ペルソナは、自分を表すカードです。Character.AIやJanitorAIのペルソナと同じように、名前と説明を持ちます。**Library → Personas → New persona**(ライブラリー → ペルソナ → 新しいペルソナ)で作り、チャットの開始時に選んでください。[ペルソナ](../characters/personas.md)を参照してください。

## 2つのチャット方法: ConversationとRoleplay

Marinaraには、普段使う2つのチャットモードがあります(3つ目のGameは、AIのゲームマスターが進めるゲーム用です)。

- **Conversation**は、テキストメッセージのやり取りに似ています。短いメッセージを<kbd>Enter</kbd>で送信し、キャラクターから先にメッセージが届くこともあります。キャラクターの挨拶は使いません。[Conversationモード: はじめに](../conversation/getting-started.md)を参照してください。
- **Roleplay**は、Character.AIやJanitorAIのチャットに最も近いモードです。地の文を含む長めの返信があり、チャットはキャラクターの挨拶で始まります。<kbd>Enter</kbd>で改行し、<kbd>Ctrl</kbd>+<kbd>Enter</kbd>で送信します。[Roleplayモード: はじめに](../roleplay/getting-started.md)を参照してください。

どちらもホーム画面から始められます。

## 再生成、スワイプ、編集

- **スワイプ。** AIの返信には、スワイプと呼ばれる複数のバージョンを持たせられます。最新の返信の下にある矢印で切り替え、最後のものより先に進むと、新しい返信が作られます。スマートフォンでは、返信を横にスワイプしてください。使い慣れた再生成に当たる操作です。
- **Regenerate**(再生成)は、古い返信を残したまま、新しいバージョンを作ります。
- **Edit**(編集)では、自分のメッセージもAIのメッセージも編集できます。Roleplayでは、メッセージ上に鉛筆があります。Conversationでは、メッセージの **⋯** メニューにあります。スマートフォンではメッセージを長押ししてください。<kbd>Ctrl</kbd>+<kbd>Enter</kbd>で編集を保存します。
- **Delete**(削除)と**Branch from here**(ここから分岐、その時点から新しいチャットを始める)もあります。

[メッセージの操作: 編集、削除、スワイプ、再生成](../chats/messages.md)を参照してください。

## 記憶

どのモデルにも、一度に読めるテキストの量に限りがあります。長いチャットでは古いメッセージから読めなくなり、キャラクターはそれを「忘れ」ます。Marinaraには、その助けになる方法がいくつかあります。

- **Memory Recall**は、今の発言に関連する古いメッセージを探し、再び追加します。まずはこれを使ってください。
- **Summaries**(Roleplayのチャット設定内)は、古いメッセージを短い要約に置き換えます。
- **Lorebooks**(ロアブック)には、AIに知っておいてほしい世界の情報を保存します。キーワードが出てくると追加されます。
- **Author's Notes**(作者のメモ、Roleplay)は、AIが返信のたびに読むメモです。

コンテキストウィンドウが大きいモデルも、より多くのことを覚えていられます。[Memory Recallとチャットの要約](../agents/memory.md)と[ロアブックの概要](../lorebooks/overview.md)を参照してください。

## 関連ガイド

- [AIプロバイダーへの接続](../connections/connecting-to-a-provider.md)
- [Card Browser](../characters/bot-browser.md)
- [SillyTavernから移ってきたら](coming-from-sillytavern.md)
- [AIの基礎](../home/ai-basics.md)
