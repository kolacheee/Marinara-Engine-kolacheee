# ローカルモデルやセルフホストモデルへの接続

このガイドでは、Ollama、LM Studio、KoboldCpp、llama.cpp、TabbyAPI、vLLM、text-generation-webui(oobabooga)などのプログラムを通じて、自分のコンピューターやサーバーで動くAIモデルにMarinara Engineを接続します。別のサーバーを用意せずにMarinaraが自分で動かす小さな内蔵モデル、Sidecarについては、[Sidecarのセットアップ](local-model.md)を参照してください。

## OpenAI互換接続の作成

アプリでは、この種類の接続を**OpenAI-compatible**(OpenAI互換)と呼びます。サーバーが、OpenAIのチャットAPIと同じリクエスト形式を受け付けるという意味です。Ollama、LM Studio、KoboldCpp、llama.cpp、TabbyAPI、vLLM、text-generation-webuiはいずれも対応しています。

始める前に、モデルサーバーをインストールして起動し、モデルを読み込んでおいてください。たとえば、`ollama.com`からOllamaをダウンロードし、その手順に従ってモデルを取得します。Marinaraはサーバーに接続するだけで、サーバーを起動することはありません。サーバーは、コンピューター上のWebアドレスでリクエストに応答します。このアドレスをエンドポイントと呼びます。

1. **ライブラリー → 接続**を開き、**新しい接続**、上部の**このコンピューター上**の順にクリックします。(ネットワーク経由でMarinaraにアクセスするスマートフォンや別のコンピューターでは、Marinaraが動いているコンピューターを指します。)**テキスト**タブで一覧が開きます。
2. Marinaraが自身のコンピューターで動作中と検出したサーバーが先頭に並び、それぞれのモデル数も表示されます。**セルフホスト**で、使っているサーバー(**Ollama**、**LM Studio**、**KoboldCpp**、**llama.cpp**、**TabbyAPI**、**vLLM**、**text-generation-webui**)をクリックします。**サービスを検索**に名前を入力することもできます。`tabby`、`vllm`、`ooba`、`oobabooga`でも見つかります。それ以外のサーバーでは、上部の**プロキシ**をクリックしてアドレスを入力します。
3. **サーバーアドレス**を確認します。名前の挙がったサーバーでは、一般的なアドレスがすでに入力されています。それ以外のサーバーでは、そのアドレスを入力します。下の表を参照してください。`/chat/completions`で終わる完全なチャット用アドレスも使えます。Marinaraは、その手前の部分を使います。入力中にMarinaraがアドレスを確認し、サーバーが応答するかどうかを欄の下に表示します。
4. ほとんどのローカルサーバーにキーは不要なので、**APIキー(任意)** は空のままにします。TabbyAPIは例外です。初回起動時にキーを作成し、キーのないリクエストを拒否するため、**APIキー**欄がアドレスのすぐ下にあります。TabbyAPIのフォルダー内の`api_tokens.yml`にある`api_key`を貼り付けてください(または`disable_auth`でキーの確認をオフにします)。**その他のオプション**には、**1分あたりのリクエスト数**と**並列リクエスト数**があります([処理の種類に応じたリクエストの実行順](#requests-go-in-task-order)を参照)。
5. **Connect**(接続)をクリックします。確認に失敗している場合、ボタンは**Continue anyway**(このまま続ける)になり、確認に合格しないまま接続を保存します。
6. ウィンドウに「_接続名_に接続済み」、続いて「_接続名_でモデルN個が見つかりました。用途:」(または「_接続名_で見つかりました。用途を選択:」)と表示されます。このサーバーでチャットに返信するには、**メイン**にチェックを入れます。サーバーに複数のモデルがある場合は、**メイン**の下のドロップダウンでモデルを選びます。それ以外の場合は、その下の行に使うモデル名が表示されます。**完了**をクリックします。**今はスキップ**を選ぶかシートを閉じると、役割を割り当てずに接続を追加します。あとから**接続**の上部にある**メインモデル**ボックスで役割を割り当ててください。

**Connections**に、接続とそのモデルが表示されます。名前を選んで追加したサーバー(Ollama、LM Studioなど)は、その名前を使います。**Proxy**でアドレスを入力して追加したサーバーは、`192.168.1.20:5001`のように、そのアドレスが名前になります。名前を変えるには、タイトルをクリックします。

うまくいかなかった場合:

- アドレスについて**Marinara could not reach**と表示された場合は、サーバーが動いていること、アドレスとポートが一致していることを確認してください。
- アドレスが別のコンピューターにある場合は、[別のコンピューターにあるサーバーへの接続](#reach-a-server-on-another-computer)を参照してください。

KokoroやAllTalkなど、自分で動かす音声サーバーについては、[自分の音声サーバー](../media/tts-setup.md#your-own-speech-server)を参照してください。

<a id="use-whatever-model-the-server-has-loaded"></a>

## サーバーに読み込まれているモデルを使う

ローカルまたはセルフホストのサーバーは、読み込まれているモデルで応答できるため、その接続には**Default**(デフォルト)モデルを登録できます。Connectionsの表では「Whatever model the server has loaded」と表示され、星はありません。

- llama.cppとKoboldCppは1つのモデルを動かし、リクエストでどの名前を指定してもそのモデルで応答するため、Defaultはモデル名を送信しません。
- OllamaとLM Studioにはモデル名が必要です。これらでは、Defaultが動作中のモデルをサーバーに問い合わせ(Ollamaの`/api/ps`、LM Studioの読み込み済みモデル)、その名前を送信します。Ollamaでモデルが動いていない場合は、「Ollama has no model running」と表示されて返信が止まります。`ollama run <model>`でモデルを起動するか、名前を指定したモデルを追加してください。通常のアドレス(ポート11434)のOllamaがこの問い合わせに応答しない場合は、モデル名なしで送信する代わりに、「Ollama did not say which model is running」と表示されて返信が止まります。
- 自分のコンピューターやネットワーク上のサーバー用に新しく作成した接続には、サーバーによっては最初から**デフォルト**モデルがあります。含まれていない場合や、あとから追加する場合は、接続の **⋯** をクリックして**Add model**(モデルを追加)を選びます。**Default**が最初の行にあります。
- **Default**はほかのモデルと同じように使えます。**Main model**(メインモデル)ボックスで**Main**(メイン)に設定するか、**Model for this chat**(このチャットのモデル)で選びます。
- **Default**をクリックすると、名前のあるモデルと同じように、パラメーターやプロンプトプリセットなどの独自の設定を指定できます。

**Default**は、自分のコンピューターやネットワーク上のサーバーと、独自のデフォルトを持つGrok CLIで使えます([サブスクリプションCLI](subscription-clis.md)を参照)。ホスティングされたAPIサービスには、モデル名が必要です。

<a id="addresses-of-common-local-servers"></a>

## 代表的なローカルサーバーのアドレス

ポートとは、サーバーがコンピューター上で使う番号付きの通信路のことです。`localhost`は同じコンピューターを意味するので、Marinaraとサーバーが1台のコンピューターで動いている場合は、これらのアドレスをそのまま使えます(Dockerの場合は除きます。[Docker内のMarinara](#marinara-in-docker)を参照)。

| サーバー | アドレス | 補足 |
| --- | --- | --- |
| Ollama | `http://localhost:11434/v1` | |
| LM Studio | `http://localhost:1234/v1` | |
| KoboldCpp | `http://localhost:5001/v1` | |
| llama.cpp | `http://localhost:8080/v1` | |
| TabbyAPI | `http://localhost:5000/v1` | キーの確認をオフにしていなければ、`api_tokens.yml`のキーが必要です。 |
| vLLM | `http://localhost:8000/v1` | `--api-key`を指定して起動した場合だけキーが必要です。 |
| text-generation-webui | `http://localhost:5000/v1` | oobaboogaとも呼ばれます。`--api`を指定して起動してください。 |

名前の挙がった各サーバーには、**セルフホスト**の下に専用のタイルがあり、このアドレスが自動で入力されます。TabbyAPIとtext-generation-webuiはどちらもポート5000を使うため、そのポートで動かすのはどちらか一方にするか、一方のサーバーと**サーバーアドレス**のポートを変更してください。

`.local`で終わる名前(`http://gpu-box.local:11434/v1`など)は、`localhost`と同じように設定なしで使えます。

**Edit model**(モデルの編集)では、アドレス欄に「Only use URLs from providers you trust. A malicious endpoint could intercept your messages and API keys.」という警告が表示されます。自分で用意したアドレス、または完全に信頼できるアドレスだけを入力してください。

Windowsでは、サーバーが動いていても遮断されることがあります。Marinaraがサーバーを検出できない場合は、Windows Defender Firewallが遮断している可能性があります。**Windows Security → Firewall & network protection → Allow an app through firewall**(Windowsセキュリティ → ファイアウォールとネットワーク保護 → ファイアウォールによるアプリケーションの許可)を開き、Node.jsまたは使っているサーバーのプログラムを追加してください。

<a id="test-the-connection"></a>

## 接続のテスト

**Connect**(接続)の時点で、アドレスはすでに確認されています。モデルが応答するかどうかを確認するには、次のようにします。

1. **Connections**(接続)パネルでモデルをクリックします。モデルエディターが開きます。
2. **Provider tests**(プロバイダーのテスト)で**Send test message**(テストメッセージを送信)をクリックします。短いメッセージを送り、返信と、使ったトークン数、終了した理由を表示します。**Cut off at the output limit**は、**Max output tokens**(最大出力トークン)によって止まったことを示します。

成功したら、チャットを開き、**Model for this chat**(このチャットのモデル)でそのモデルを選びます。[1つのチャットで使うモデルを選ぶ](connecting-to-a-provider.md#choosing-a-model-for-one-chat)を参照してください。

テストが失敗したときは、サーバーがモデルを読み込んだ状態で動いているか、アドレスとポートが正確に一致しているかを確認してください。別のコンピューターにあるサーバーの場合は、次の手順も確認してください。

<a id="reach-a-server-on-another-computer"></a>

## 別のコンピューターにあるサーバーへの接続

`localhost`、`127.0.0.1`、`.local`の名前のようなアドレスは常に使えます。モデルサーバーがネットワーク上の別のコンピューターにある場合、Marinaraはそのプライベートアドレスをデフォルトで遮断し、アドレスの確認結果にその旨を表示します。Marinaraサーバーを運用している人は、環境変数でこれを許可できます。環境変数とは、サーバーが起動時に読み込む設定のことです。

1. サーバーの`.env`ファイルを開きます。通常のインストールでは、Marinaraのプロジェクトフォルダーにあります。DockerとPodmanについては、[サーバー設定リファレンス](../CONFIGURATION.md#edit-the-env-file)を参照してください。
2. 次の行を追加します。

```
PROVIDER_LOCAL_URLS_ENABLED=true
```

3. ファイルを保存し、Marinaraサーバーを再起動します。
4. `http://192.168.1.50:11434/v1`のように、別のコンピューターのアドレスを使います。

Androidでは、この設定を指定しない場合はデフォルトでオンになります。

## モデルを判定に使う

同じモデルで、エージェントの起動チェックのような判定の質問にも答えられます。2つ目のコピーを読み込む必要はありません。**Library → Connections**(ライブラリー → 接続)を開き、**New connection**(新しい接続)をクリックします。**Decision**(判断)タブを開き、**Own decision server**(独自の判断サーバー)を選んで、同じアドレスを入力します。(クラシックレイアウトでは、モデルの **⋯** にある**Use this model for decisions**(このモデルを判断に使う)ショートカットを使うと、自動的に入力されます。)[Decisionモデル](decision-models.md#on-a-server-you-already-run)を参照してください。

<a id="requests-go-in-task-order"></a>

## 処理の種類に応じたリクエストの実行順

自分のコンピューターやホームネットワーク上のサーバーへのOpenAI互換接続では、Marinaraは同時に2件までリクエストを送り、処理の種類に応じた順番で実行します。返信前に動くエージェント、返信、返信と並行して動くエージェントや返信後に動くエージェント、その他すべての処理の順です。2つの実行枠のうち1つは返信用に空けておくため、トラッカーや記憶を補助する処理のせいで返信が後回しになることはありません。

サーバーが同時に実行するリクエスト数の設定(Ollamaの`OLLAMA_NUM_PARALLEL`や、LM StudioまたはKoboldCppの並列実行の設定など)がこれと異なる場合は、接続のカードで**Key, address, balance**(キー、アドレス、残高)をクリックして**Edit connection**(接続を編集)を開き、**More options**(その他のオプション)を開いて、**Parallel requests**(並列リクエスト数)を同じ数に設定してください(空の場合は2と表示されます)。2以上にすると、トラッカーやバックグラウンド処理は返信用の実行枠を1つ空けておきます。1にすると、Marinaraはリクエストを1件ずつ送るため、実行中のトラッカーが終わるまで返信が待つことがあります。

## Treat as local/custom endpoint

**Edit model**(モデルの編集)では、**Local / custom endpoint**(ローカル/カスタムエンドポイント)の下に、**Treat as local/custom endpoint**(ローカル/カスタムのエンドポイントとして扱う)というトグルがあります。デフォルトはオフです。この切り替えは、接続に結び付いていない古いモデルにだけ表示されます。今追加するモデルには表示されません。

既知のサービスではないプロキシやセルフホストのサーバーでは、これをオンにしてください。オンにすると、Marinaraは常にツール呼び出しを試みるようになります。また、Professor Mariがネイティブのツール呼び出しだけに頼らず、代替のツール方式(JSONのツールプロトコル)を使えるようになります。Professor Mariがツールを使ったあとで止まってしまう場合や、サーバーがOpenAI互換をうたっていてもツール呼び出しをうまく扱えない場合は、オンにしてください。オフのままでモデルが動いているなら、オフのままにしておきます。

## ローカルモデルの上級者向け情報

### チャット補完のみ

Marinaraは、すべてのリクエストをメッセージのリストとしてサーバーのチャット補完エンドポイント(`/v1/chat/completions`)に送ります。テキスト補完モードや独自の指示テンプレートはありません。サーバーがチャットテンプレートを使って、メッセージをモデルのプロンプト形式に変換します。返信の形式がおかしい場合は、サーバー側のテンプレートを修正してください。たとえば、llama.cppの`--jinja`や`--chat-template <name>`、LM Studio、KoboldCpp、TabbyAPIのチャットテンプレート設定を使います。

<a id="which-samplers-reach-which-server"></a>

### サーバーごとに送信されるサンプラー

| Marinaraの設定 | リクエストのキー | 補足 |
| --- | --- | --- |
| **Temperature**(温度)、**Top P**、**Max Output Tokens**(最大出力トークン) | `temperature`, `top_p`, `max_tokens` | すべてのサーバーに送信します。 |
| **Frequency penalty**(頻度ペナルティ)、**Presence penalty**(存在ペナルティ) | `frequency_penalty`, `presence_penalty` | 0以外の場合に送信します。 |
| **Top K**、**Min P** | `top_k`, `min_p` | 0以外の場合にカスタムエンドポイントに送信します。 |
| **詳しさ** | `verbosity` | モデルIDがGPT-5またはGPT-6のモデルの場合だけ送信します。ほかのモデルには送信しません。 |
| **Stop sequences**(停止シーケンス) | `stop` | **詳細パラメーター**で1行に1つずつ指定します。改行は`\n`と書きます。 |
| **Samplers for your own server**(自分のサーバー用サンプラー) | 下記参照 | それぞれのスイッチをオンにするまでオフです。 |
| **Custom Parameters**(カスタムパラメーター) | 任意 | ほかの設定を指定するための生のJSONです。 |

**Samplers for your own server**は、自分のコンピューター、ネットワーク、インターネット上(レンタルGPUやトンネル)にある自分のサーバーの場合に、**詳細パラメーター**(チャットの設定、またはモデルの**デフォルトのチャットパラメーター**)に表示されます。OpenRouter、DeepSeek、Chutesなど、既知のオンラインサービスでは表示されません。**Repetition penalty**(繰り返しペナルティ)(`repetition_penalty`)、**Repetition penalty range**(繰り返しペナルティの範囲)(`repetition_penalty_range`)、**DRY multiplier**(DRY倍率)、**DRY base**(DRYベース)、**DRY allowed length**(DRY許容長)(`dry_multiplier`, `dry_base`, `dry_allowed_length`)、**XTC threshold**(XTCしきい値)と**XTC probability**(XTC確率)(`xtc_threshold`, `xtc_probability`)、**Typical P**(`typical_p`)、**Mirostat mode**(Mirostatモード)、**tau**(Mirostat tau)、**eta**(Mirostat eta)(`mirostat`, `mirostat_tau`, `mirostat_eta`)、**Smoothing factor**(平滑化係数)(`smoothing_factor`)があります。サーバーは認識しないキーを無視します。また、一部のサンプラーはサーバーによって名前が異なります。llama.cppでは`repeat_penalty`と`repeat_last_n`、KoboldCppでは`rep_pen`と`rep_pen_range`、TabbyAPIとtext-generation-webuiでは`mirostat_mode`を使います。これらの名前は**Custom Parameters**に指定してください。

```json
{ "repeat_penalty": 1.1, "repeat_last_n": 256 }
```

DRYの区切りシーケンスはリストなので、これも**Custom Parameters**に指定します。

```json
{ "dry_multiplier": 0.8, "dry_base": 1.75, "dry_allowed_length": 2, "dry_sequence_breakers": ["\n", ":", "\"", "*"] }
```

```json
{ "xtc_threshold": 0.1, "xtc_probability": 0.5 }
```

OllamaのOpenAIエンドポイントが受け付けるのは、OpenAIの設定(温度、Top P、ペナルティ、stop、seed)だけです。それ以外のサンプラーとコンテキストサイズは、Modelfile(`PARAMETER num_ctx 16384`)または`OLLAMA_CONTEXT_LENGTH`で設定してください。

送信した内容を確認するには、返信の**Peek prompt**(プロンプトをのぞく)を開きます。ヘッダーに、リクエスト内のすべての設定がリクエストのキー名で表示されます。**Copy request JSON**(リクエストJSONをコピー)を使うと、送信したとおりのリクエスト本文をコピーできます。

### プロンプトの内容

Peek promptには、送信したとおりのメッセージが表示されます。そのうち、次の2つはプリセットではなくチャットモードによるものです。

- **Conversation**のチャットでは、各メッセージの先頭に`[14:05] Mari: hi`のような時刻と発言者が付き、過去の日のメッセージには日付の行が付きます。また、`<context>`ブロックで、現在の時刻、日付、オンラインのメンバーとそのスケジュールをモデルに伝えます。モデルが時間を把握するために必要なため、オフにする設定はありません。Roleplayのチャットでは、どちらも追加されません。
- RoleplayとGameでは、プリセットがセクションをXMLで囲む場合、エージェントのトラッカー値が`<context>`ブロックに入ります。

### コンテキストサイズ

Marinaraは、モデルの**Max context window**(最大コンテキストウィンドウ)に収まるようにプロンプトの長さを調整し、古いメッセージから除外します。アプリを開くたびに、自分のコンピューターやネットワーク上のサーバーに実行中のコンテキストサイズを問い合わせ、その値を入力します。

| サーバー | Marinaraが読み取る場所 |
| --- | --- |
| llama.cpp | `/props`(起動時に指定した`-c`) |
| KoboldCpp | `/api/extra/true_max_context_length` |
| TabbyAPI | `/v1/model`(`max_seq_len`) |
| text-generation-webui | `/v1/internal/model/info`(`truncation_length`) |
| Ollama | 動作中のモデルでは`/api/ps`、それ以外ではモデルのModelfileで設定した`num_ctx` |
| LM Studio | 読み込み済みのモデルでは`/api/v0/models` |
| vLLMなど、ほかのサーバー | 上記のいずれも応答しなかった場合は、`/v1/models`(`max_model_len`または`context_length`) |

**最大コンテキストウィンドウ**に自分で入力した値は、アプリが変更することはありません。欄の下には「自分で設定した値です。Marinaraが変更することはありません。」と表示されます。サーバーが報告した値には「アプリを開いたときにサーバーから報告された値です。」と表示され、モデル一覧から取得した値にもその旨が表示されます。

サーバーが何も報告しない場合は、32K(32,768トークン)と推定して設定します。Connectionsページには「32K context (assumed)」と表示され、モデルエディターの**Max context window**の下にもその旨が表示されます。この変更より前に保存したモデルは、以前の128Kのままです(手動で入力した値と区別できないため、これも推定として表示されます)。サーバーが実際に使っている値に設定してください。サーバー側のコンテキストが小さいと、サーバー自身がプロンプトを切り詰めます。先頭から切り詰めることが多いため、エラーが出ないままキャラクターカードや指示が失われることがあります。

Professor Mariは質問の前に約15,000トークン(自身の指示とツール)を送るため、少なくとも16Kのコンテキストを持つモデルが必要です。32Kなら回答のための余裕もできます。

<a id="thinking-models"></a>

### 推論モデル

モデルの推論が`reasoning_content`、`<think>`、`<thinking>`、`<thought>`タグの中、またはGemmaのチャンネルマーカーで届く場合、Marinaraは**View model thoughts**(モデルの思考を表示)の中に隠します。ほかの囲みは、**詳細パラメーター**の**思考のタグ**に追加してください。**Reasoning Effort: Off**(推論の度合い: オフ)では、`reasoning_effort: "none"`と`chat_template_kwargs: {"enable_thinking": false}`を送信し、Qwen 3などのチャットテンプレートで推論をオフにします。それ以外のレベルは、どこで動かしていても受け付ける一部のモデル系統(Kimi K3、OpenAIのGPT-5以降など)を除き、自分のサーバー上のモデルには送信しません。そのため、**詳細パラメーター**ではReasoning Effortが送信されないと表示されます。

<a id="marinara-in-docker"></a>

### Docker内のMarinara

Dockerコンテナー内の`localhost`は、自分のコンピューターではなくコンテナー自身を指します。Dockerが動いているコンピューター上のモデルサーバーに接続するには、次のようにします。

1. `http://host.docker.internal:11434/v1`を使います(ポートはサーバーのものに合わせてください)。Linuxでは、先に`docker-compose.yml`のサービスに`extra_hosts: ["host.docker.internal:host-gateway"]`を追加します。
2. `host.docker.internal`はプライベートアドレスなので、[別のコンピューターにあるサーバーへの接続](#reach-a-server-on-another-computer)の手順に従い、`PROVIDER_LOCAL_URLS_ENABLED=true`を設定します。
3. モデルサーバーがループバック以外でも接続を受け付けるようにします(たとえば`OLLAMA_HOST=0.0.0.0`、llama.cppでは`--host 0.0.0.0`)。

## 関連ガイド

- [AIプロバイダーへの接続](connecting-to-a-provider.md)
- [Sidecarのセットアップ](local-model.md)
- [Decisionモデル](decision-models.md)
- [サーバー設定リファレンス](../CONFIGURATION.md)
