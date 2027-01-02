# 対応しているAIプロバイダー

このページは、Marinara Engineが接続できる主なサービスのリファレンスです。サービスごとに、APIキーの入手先、デフォルトのアドレス、知っておきたいクセをまとめています。接続を順を追って追加する方法は、先に[AIプロバイダーへの接続](connecting-to-a-provider.md)を読んでください。

サービスは、**New connection**(新しい接続)の後、生成するものに応じた**Text**(テキスト)、**Image**(画像)、**Video**(動画)、**Voice**(音声)、**Decision**(判断)のタブで選びます。検索欄に入力すると、すべてのタブを検索します。一覧には、以下に挙げる名前が表示されます。アドレスとは、Marinaraがリクエストを送る宛先のWebアドレスです。アドレスは接続に属します。接続カードの**Key, address, balance**(キー、アドレス、残高)をクリックすると**Edit connection**(アカウントを編集)が開き、**Address**(アドレス)として表示されます。既知のサービスなら、Marinaraが自動で入力します。変更するのは、プロキシや自分で動かしているサーバーを使う場合だけにしてください。モデルは接続のアドレスを使います。プロバイダーごとにパスがあるプロキシでは、モデルエディターの **+ Own address**(+ 個別のアドレス)をクリックすると、1つのモデルに同じサーバーの別のパスを設定できます。

モデルは頻繁に入れ替わるため、このページには一覧を載せていません。接続すると、選択画面にモデルの一覧が読み込まれます。読み込み直すには、選択画面で**Refresh model list**(モデル一覧を更新)をクリックします。

## チャットサービス

これらのサービスはAPIキーを使います。ただし、3つのサブスクリプションサービスは、自分のコンピューター上でのサインインを使います。

| サービス | キーの入手先 |
| --- | --- |
| LinkAPI | `linkapi.ai` |
| OpenAI | `platform.openai.com/api-keys` |
| Anthropic | `console.anthropic.com/settings/keys` |
| Google Gemini | `aistudio.google.com/apikey` |
| Google Vertex AI | `cloud.google.com/vertex-ai/docs/authentication`(資格情報のガイド) |
| Mistral | `console.mistral.ai/api-keys` |
| Cohere | `dashboard.cohere.com/api-keys` |
| OpenRouter | `openrouter.ai/keys` |
| NanoGPT | `nano-gpt.com/api` |
| xAI / Grok | `console.x.ai` |
| Arli AI | `www.arliai.com/connection` |
| Z.AI | `z.ai/manage-apikey/apikey-list` |
| DeepSeek | `platform.deepseek.com/api_keys` |
| AI Horde | `aihorde.net/register` (任意、参照： [AI Horde](#ai-horde)) |
| BeaverNet | `net.beaverai.org/connection` |
| OpenAI-compatible、Claude (Subscription)、OpenAI (ChatGPT)、Grok CLI (Subscription) | キーのページはありません。下の注記を参照してください。 |

デフォルトのアドレスは次のとおりです。Marinaraが自動で入力します。

- LinkAPI: `https://linkapi.ai/v1`(独自のキーを使うOpenAI互換のゲートウェイ)
- OpenAI: `https://api.openai.com/v1`
- Anthropic: `https://api.anthropic.com/v1`
- Google Gemini: `https://generativelanguage.googleapis.com/v1beta`
- Google Vertex AI: `https://us-central1-aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/us-central1`
- Mistral: `https://api.mistral.ai/v1`
- Cohere: `https://api.cohere.ai/compatibility/v1`
- OpenRouter: `https://openrouter.ai/api/v1`
- NanoGPT: `https://nano-gpt.com/api/v1`
- xAI / Grok: `https://api.x.ai/v1`
- Arli AI: `https://api.arliai.com/v1`
- Z.AI: `https://api.z.ai/api/paas/v4`
- DeepSeek: `https://api.deepseek.com/v1`
- AI Horde: `https://oai.aihorde.net/v1`
- BeaverNet: `https://net.beaverai.org/v1`
- OpenAI-compatibleとサブスクリプションサービス: なし。アドレスを自分で入力するか、アドレスが不要です。

キーのページのアドレスは、すべて`https://`で始まります。

3つのサブスクリプションサービスでは、**API key**(APIキー)欄とアドレス欄が表示されません。埋め込みにも対応していません。インストールとサインインの手順は[Claude、ChatGPT、Grokのサブスクリプション接続](subscription-clis.md)にあり、プランの使用量についてもそちらで説明しています。

アグリゲーターとは、1つのキーで多くの企業のモデルを利用できるサービスです。OpenRouterとNanoGPTはアグリゲーターです。ゲートウェイも同じ考え方のもので、自分で動かすか借りて使うプロキシを指します。

## サービスごとの注意点

### OpenAI

**OpenAI**はGPTシリーズのモデルを提供しています。GPT Imageの画像を使うには、**OpenAI**を追加し、同じ接続で**画像**のモデルを選びます。同じキーで画像を作れるほかのサービスでも同様です。

### Anthropic

**Anthropic**はClaudeのモデルを提供しています。プロンプトキャッシュを使うと、サービスがプロンプトの冒頭部分を再利用できるため、長いチャットのコストを抑えられることがあります。モデルエディターの**Enable prompt caching**(プロンプトキャッシュを有効にする)でオンにします。**Anthropic**は埋め込みに対応していません([埋め込み](#embeddings)を参照)。

### Google GeminiとGoogle Vertex AI

**Google Gemini**は、Google AI Studio経由でGeminiのモデルを提供します。Googleの選択肢のうち、こちらのほうが手軽です。どちらのGoogleの選択肢でも、MarinaraはGoogleの調整可能なセーフティフィルターをオフにします。ただし、**カスタムパラメーター**で自分で設定したカテゴリーは除きます。児童の安全などに関するGoogleの基本的な保護は引き続き適用されます。

**Google Vertex AI**は、Google CloudのプロジェクトからGeminiを利用するもので、設定の手間が多くかかります。アドレスを編集し、`YOUR_PROJECT_ID`を自分のプロジェクトIDに置き換えてください。リージョンが`us-central1`でない場合は、そこも変更します。**API key**(APIキー)欄には次のいずれかを入力でき、どれを貼り付けたかはMarinaraが判別します。

1. サービスアカウントのJSONキー(Google Cloudが発行する、サービスアカウントを指定したファイル)。
2. OAuthのアクセストークン(たとえば`gcloud auth print-access-token`で取得したもの)。
3. Vertex APIキー。この種類のキーにはGoogleがモデルの一覧を提供しないため、モデルの選択画面にはMarinara独自の一覧が表示されます。

Googleのドキュメントに沿ったMarinaraのコード内の注記によると、**Gemini 4 Argon**、**Gemini 4 Carbon**、**Gemini 4 Neon**は`global`、`us`、`eu`のロケーションでのみ動作し、`us-central1`のような単一のリージョンでは動きません。いずれを使う場合も、アドレスを`https://aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/global`に設定してください。ほかのロケーションではGoogleがエラーを返し、Marinaraがそのエラーを表示します。

### Cohere

**Cohere**はOpenAI互換のエンドポイントを使います。古いCohere v2のアドレスを貼り付けた場合は、Marinaraが互換エンドポイントに切り替えます。

### OpenRouter

**OpenRouter**はアグリゲーターで、モデルエディターに次の2つの項目が追加されます。

- **Preferred provider**(優先プロバイダー)は、転送先を名前で指定した1つのバックエンドに固定します。名前は、OpenRouterのモデルページに表示されているものと一致させる必要があります。自動で振り分ける場合は空のままにします。
- **Enable prompt caching**(プロンプトキャッシュを有効にする)は、次のメッセージでモデルが再利用できるプロンプトの部分に印を付け、長いチャットの費用を抑えます。OpenRouter接続に追加する各モデルでは、最初からオンになっています。どこに印を付けるかはモデルによって異なります。

| モデル | キャッシュする内容 | 保持時間 |
| --- | --- | --- |
| Claude | システムプロンプト（要約があると2分割し、新しい要約でも**Past Events**より前をキャッシュに保持）、**キャッシュの深さ**までの履歴、最新メッセージ | 5分、**トークンキャッシュの延長(1時間)** では1時間 |
| Qwen | システムプロンプトと**Cache depth**までのチャット履歴 | 5分 |
| Gemini | システムプロンプト | 5分 |
| GPT-5.6以降 | システムプロンプト、**キャッシュの深さ**以上さかのぼった10メッセージごとの固定位置までのチャット履歴、最新のメッセージ | 30分 |
| 以前のGPT、DeepSeek、Grok、Kimiなど | スイッチのオンとオフにかかわらず、サービスが独自にキャッシュします | サービスが決定 |

Marinaraは、前のメッセージのキャッシュが残るように、各チャットで同じバックエンドを使い続けることもOpenRouterに求めます。これはスイッチがオフでも機能します。**Preferred provider**を設定すると、代わりにそのバックエンドに固定します。

OpenAI自身がGPT-5.6以降を実行する場合、チャット履歴はキャッシュされたままです。Google Vertexが実行する場合、新しいメッセージがキャッシュから読み込むのはシステムプロンプトだけで、プロンプト全体がキャッシュから読み込まれるのは、変更せずに再送信したプロンプトだけです。AzureやAmazon Bedrockなど、OpenRouterがGPTを振り分ける他のサービスはテストされていません。OpenRouterに最初にOpenAIを試させるには、モデルの**Preferred provider**を`openai`に設定してください。OpenAIがリクエストを受けられない場合、OpenRouterが別のサービスに送ることがあり、そのメッセージではチャット履歴をキャッシュなしで読み直します。

メッセージ間でプロンプトの先頭が変わらない場合に、キャッシュの節約効果が最も大きくなります。[プロンプトキャッシュ](../prompts/conditional-prompts.md#prompt-caching)を参照してください。

> **注:** キャッシュへの書き込みは通常の入力より費用がかかります。たとえばClaudeでは、5分のキャッシュで1.25倍、1時間のキャッシュで2倍です。読み取りは大幅に安くなります。OpenRouterの[プロンプトキャッシュガイド](https://openrouter.ai/docs/guides/best-practices/prompt-caching)を参照してください。

### NanoGPT

**NanoGPT**は、モデル一覧を内蔵していないアグリゲーターです。接続すると、アカウントで使えるモデルが選択画面に読み込まれます。選択画面はNanoGPTの詳細なカタログを読み、サブスクリプションの対象となるモデルに印を付けます。

| バッジ | 意味 |
| --- | --- |
| **プラン** | サブスクリプションに含まれ、通常の消費率です。 |
| **プラン ×2**などのより大きい値 | 含まれますが、トークン1個につき、割り当てをその倍数だけ消費します。 |
| **有料**、または価格 | 含まれません。使用料は有料残高から差し引かれます。 |
| バッジなし | NanoGPTにそのモデルのサブスクリプション情報がありませんでした。 |

#### サブスクリプション使用量

NanoGPTのサブスクリプションがある場合、接続に現在の割り当てを表示できます。

1. 接続の行にある **⋯** をクリックし、**Edit connection**(アカウントを編集)を選んで、**Usage and balance**(使用量と残高)を開きます。
2. 外部からの読み取りがオフになっている場合は、**Turn on**(オンにする)をクリックします。管理キーを追加するには、**Add a usage-only key**(使用量専用のキーを追加)をクリックし、キーを貼り付けて、**Show usage**(使用量を表示)をクリックします。
3. **Show the usage meter on the card**(カードに使用量メーターを表示)をオンにして保存します。

メーターには、週ごとと日ごとの入力トークンの割り当てが、残量とそれぞれのリセットまでの時間とともに表示されます。たとえば`42M remaining · resets in 4d`です。NanoGPTが報告できない割り当ては、未使用ではなく不明として表示されます。無効なサブスクリプションは、全量が残っているようには描かれず、その状態が明示されます。更新ボタンで読み取り直せます。

使用量の読み取りには、次の2種類の認証情報を使えます。

- **管理キー**(推奨)。`https://nano-gpt.com/settings#management-api-tokens`で、使用量の読み取り専用として作成します。割り当てを読み取れますが、モデルの実行や残高の消費はできません。Marinaraは暗号化して保存し、NanoGPTの管理エンドポイントにだけ送信します。
- **自分のAPIキー**。管理キーが保存されていない場合に使われます。これでも動作しますが、割り当ての読み取りに、残高を消費できるキーを使うことになります。

同じメーターは、チャットの接続選択にあるコンテキストバーの下と、チャットの**Connection**(接続)設定にも表示されます。チャットのモデルがNanoGPTのもので、メーターがオンになっている場合だけ表示され、**Shuffle**(シャッフル)では表示されません。

### xAI / Grok

**xAI / Grok**はGrokのモデルを提供しています。Grok 4.6と4.7は、500,000トークンのコンテキストウィンドウと、**Extra high**までの推論に対応しています。**Web Search**(ウェブ検索)を含むチャットツールに対応しているため、検索結果を完成した返信に反映できます。

### Arli AI

**Arli AI**は、モデル一覧を内蔵していないホスト型のチャットサービスです。接続すると、選択画面にモデルが読み込まれます。Arli AIで画像を作るには、**Arli AI**を追加し、同じ接続で**Image**(画像)のモデルを選びます。

### Z.AI

**Z.AI**はGLM（GLM 5.4、GLM 5.3、GLM 5.3 Flash以前）を独自APIで提供します。GLM 5.2、5.3、5.4は推論の**最大**に対応します。初期アドレスは従量課金用です。Coding Planは別の接続先を使うため、そのキーはここでは使えない場合があります。

GLM Coding Planのキーを使うには、接続の**アドレス**を`https://api.z.ai/api/coding/paas/v4`に設定します。GLM 5.4は常に思考するため、**推論の度合い**は**低**、**高**、**最大**で、**オフ**はありません。

### DeepSeek

**DeepSeek**は`deepseek-flash`と`deepseek-v4-pro`を提供しています。DeepSeekはデフォルトで思考します。**推論の度合い**にはDeepSeek独自の段階を使い、**オフ**にするとそのリクエストでは思考しません。DeepSeekは**中**のリクエストを**高**として処理します。思考の内容は、いつもの思考表示で返信に表示されます。

適用されないパラメーターもあるため、パネルではそれらを表示しません。**詳しさ**、**Top K**、各種ペナルティーは廃止されており、無視されます。**温度**は思考がオフのときだけ表示されます。**Top P**は、`deepseek-v4-pro`では思考がオフのとき、`deepseek-flash`では思考がオンのときに表示されます。

DeepSeekには、**OpenAI**にDeepSeekのアドレスを指定するのではなく、DeepSeek専用のタイルで接続してください。OpenAIのサービスはOpenAIのモデルを前提としているため、DeepSeekのモデルでは生成の設定項目が非表示になり、設定のほとんどが送信されません。

DeepSeekは、ピーク時間帯以外は半額になります。現在どの料金が適用され、いつ切り替わるかを確認するには、アカウントの行の**⋯**をクリックし、**アカウントを編集**を選んで、**使用量と残高**を見てください。MarinaraがDeepSeekモデルの横に表示する価格は、現在適用されている料金です。

### AI Horde

**AI Horde**はボランティアのコンピューターでモデルを動かす無料ネットワークです。タイルは専用アドレスで**OpenAI-compatible**接続を設定します。

**APIキー**の初期値はアカウント不要の匿名キー`0000000000`です。匿名リクエストは待ち時間が最長です。`aihorde.net/register`の無料キーで短縮できます。自分のコンピューターを共有するとkudos（優先順位を上げるHordeポイント）を獲得します。

kudosがない場合、AI Hordeは返信とプロンプト(メッセージと一緒にMarinaraが送る内容全体)の長さも制限します。ネットワークが混み合うと、この上限は小さくなります。そのときMarinaraは、短めの返信を求めて自動的にリクエストを送り直します。プロンプトが長すぎる場合は、いちばん古いメッセージを省いて送ります。

一覧は現在稼働するモデルで、頻繁に変わります。待ち行列次第で数秒から数分かかります。タイムアウトしたら別モデルかサーバーの制限延長を試してください（[タイムアウト](#timeouts)参照）。

### BeaverNet

**BeaverNet**は余ったGPUでモデルを動かし、皆で使う無料コミュニティーネットワークです。タイルは専用アドレスで**OpenAI-compatible**接続を設定します。`net.beaverai.org/connection`で無料キーを作成してください。

### OpenAI-compatible

**OpenAI-compatible**は、Ollama、LM Studio、KoboldCppなど、OpenAIのリクエスト形式を受け付けるサーバーやプロキシに接続します。**New connection**(新しい接続)の一覧では、**OpenAI-compatible address**(OpenAI互換のアドレス)として表示されます。ほとんどのローカルサーバーでは、キーは空のままでかまいません。アドレスは自分で入力します。サーバーの`/v1`アドレス、または`/chat/completions`で終わるチャット用の完全なアドレスです。チャット補完だけに対応し、サーバー側で独自のチャットテンプレートを適用します。[ローカルモデルやセルフホストモデルへの接続](local-self-hosted.md)を参照してください。Marinaraが自分で動かす小さなモデルについては、[Sidecarのセットアップ](local-model.md)を参照してください。

## 画像と動画

NovelAIは現在、画像専用のサービスです。チャットのタイルはありません。

**Images & video**(画像と動画)の下にある各タイルには、それぞれ独自のアドレスがあり、キーが必要かどうかもタイルごとに異なります。タイルは、NovelAI、Venice.ai、Atlas Cloud、fal.ai、SpicyAPI、Pollinations、Stable Horde、Seedance 2.0、Klingと、ローカルサーバーのComfyUI、SD Web UI (AUTOMATIC1111 / Forge)、SwarmUI、RunPod Serverless (ComfyUI)、Draw Things、Block Entropyです。Draw Things、ComfyUI、SwarmUI、SD Web UI、RunPodには**セルフホスト**のタグが付きます。

OpenAI、OpenRouter、xAI、NanoGPT、Arli AI、Z.AI、Googleの画像と動画のモデルは、そのサービスのチャット用接続から使います。チャット用の接続を追加し、その接続で**Image**(画像)または**Video**(動画)のモデルを選んでください。

**Kling**には、[kling.ai/dev/api-key](https://kling.ai/dev/api-key)で取得したAPIキーと、前払いのユニットが必要です。Klingアプリのサブスクリプションには含まれません。[Klingのモデル](../media/scene-video.md#kling-models)を参照してください。

[画像生成プロバイダーと設定](../media/image-providers.md)と[シーン動画の生成](../media/scene-video.md)を参照してください。

## Decision

**Decision**(判定)タブのタイルは、**TypeSafe**(デフォルトのアドレスは`https://api.typesafe.ai`)、**Own decision server**(自分の判定サーバー)、**Built-in model (decisions)**(判定用の内蔵モデル)です。このタブには、独自のDecisionモデルを持つ**NanoGPT**、**OpenRouter**、**Google Gemini**も並びます([NanoGPT経由](decision-models.md#through-nanogpt)と[OpenRouterまたはGoogle Gemini経由](decision-models.md#through-openrouter-or-google-gemini)を参照)。OpenAIのチャット形式を使うほかのチャットサービスも判定に使えますが、対数確率(考えられる各回答のスコア)を返すモデルに限られます。Decisionモデルは、チャットについてのはい・いいえの質問に答えます。[Decisionモデル](decision-models.md)を参照してください。

## Audio

**Voice**(音声)の下にある音声サービスは、キャラクターの声とナレーションを読み上げます。**Audio source**(音声の提供元)を選びます。

| ソース | 内容 |
| --- | --- |
| ElevenLabs | キャラクターの声とナレーション。 |
| OpenAI-compatible | OpenAIの音声形式に合わせた任意のサーバー、およびOpenRouter、Mistral、NanoGPT。アドレスには、`/audio/speech`で終わる音声用の完全なURLも使えます。 |
| PocketTTS | 自分のコンピューターで動かす無料の音声サーバー。 |
| xAI Voice | xAIの音声サービス。 |

**追加**の**音声**の種類チップには、**ElevenLabs**、**PocketTTS**、**独自の音声サーバー**、コンピューターで動かせる場合は**内蔵モデル(TTS)**)、同じキーで音声も利用できるチャットサービスのOpenRouter、Mistral、xAI、NanoGPTが並びます。OpenAIは2027年1月6日に[音声モデルを停止する](../media/tts-setup.md#set-the-address-key-and-model)ため、含まれません。**独自の音声サーバー**は、KokoroやAllTalkなど、自分で動かすOpenAI互換の音声サーバーです。**サーバーアドレス**と、必要に応じてキーを設定します。[自分の音声サーバー](../media/tts-setup.md#your-own-speech-server)を参照してください。

ソースごとに、デフォルトのアドレスとモデルが入力されます。**Default voice**(デフォルトの声)は、キャラクターごとの声など、より細かい指定がないときに使われる声です。**Request timeout (seconds)**(リクエストのタイムアウト、秒単位)は、Marinaraが読み上げる1行を待つ時間です。音声サーバーが遅い場合は値を大きくしてください。

Marinaraがデフォルトで使う読み上げ用の接続を選ぶには、ConnectionsページのMain modelの下にある**用途**をクリックし、**音声**をクリックします。その接続でメッセージを読み上げるには、**音声合成**カードの**ソース**でその接続を選びます。[Text to Speech (TTS)の設定](../media/tts-setup.md)と[音声の接続を使う](../media/tts-setup.md#use-a-voice-model-from-a-connection)を参照してください。

## Music & Sound Effects

この種類の接続は、読み上げとは別に、インストゥルメンタルの音楽と効果音を作ります。追加するには、**ライブラリー → 接続 → 新しい接続**で**音楽**をクリックし、**ElevenLabs**、**SunoAPI**、**独自の音楽サーバー**のいずれかをクリックします。[音楽と効果音の接続の追加](connecting-to-a-provider.md#adding-a-music--sound-effects-connection)を参照してください。アップグレード(下記を参照)やインポートでも作られます。編集は**モデルを編集**で行い、そこでサービスを選んで、**音楽生成**、**効果音生成**、またはその両方をオンにします。Gameのセットアップでは**音楽と効果音の接続**で接続を指定します。デフォルトの選択肢は**デフォルトの音楽と効果音の接続を使う**です。

サービスは次のとおりです。

- **ElevenLabs**: デフォルトのアドレスは`https://api.elevenlabs.io`です。ElevenLabsのキーが必要です。音楽と効果音には別々のモデル欄があります。ElevenLabsは、2027年1月31日に`music_v1`を、2027年3月1日に`eleven_text_to_sound_v2`を廃止します。アカウントにこれらがまだ指定されている場合、Marinaraは代わりに`music_v2_5`または`eleven_text_to_sound_v3`を要求し、既存のトラックはそのまま保持します。
- **SunoAPI**: デフォルトのアドレスは`https://apibox.erweima.ai`です。[sunoapi.org](https://sunoapi.org/)のキーが必要で、音楽をオンにする場合は公開HTTPSの**SunoAPI music callback URL**(SunoAPIの音楽コールバックURL)も必要です。これはSunoAPI独自のサービスで、Sunoのサブスクリプションへのサインインではありません。
- **Custom compatible server**(カスタム互換サーバー、**新しい接続**では**Own music server**(独自の音楽サーバー)): 自分のサーバーのアドレスです。音楽または効果音の明示的なエンドポイントパスと、対応するリクエスト形式が必要です。[互換オーディオの入出力仕様](../media/tts-setup.md#game-music-and-sound-effects-on-a-compatible-audio-server)を参照してください。

注意点:

- Marinaraはトラックの完成を自分で確認しますが、SunoAPIにはコールバックアドレスが必要です。アドレスは自分で用意してください。Marinaraは作成しません。
- 音楽スタイルのプロンプトは最大1,000文字、効果音のプロンプトは最大500文字です。
- リクエストごとに、プロバイダーの料金が発生する場合があります。[音楽API](https://docs.sunoapi.org/suno-api/generate-music)と[効果音API](https://docs.sunoapi.org/suno-api/generate-sounds)を参照してください。SunoAPIの効果音は、有料アカウントではまだ検証していません。

アップグレードすると、生成がオンになっている各Audio接続に、別のMusic & Sound Effects接続が追加されます。以前の独立したElevenLabsのGame設定からも専用の接続が作成される場合があるため、複数表示されることがあります。読み上げ用の接続と声の割り当ては変わらず、保存済みのGameのアカウントIDも変わりません。生成が動作するのは、対応する移行済みの接続が利用でき、音楽または効果音のオプションがオンになっている場合だけです。それ以外の場合は、適切な別の接続を選んでください。移行された接続を削除しても、再起動で再作成されることはありません。プロファイルから復元したエンドポイントは、ローカルで確認して保存するまで使えません。

生成オーディオはGameごとにオンにします。または、Roleplayのコマンド設定で**効果音**をオンにすると、`[sound: description="..."]`を使えます。Gacha Forgeには独自のオーディオ生成設定があります。生成がオフでも、同梱のGameの音声は使えます。

<a id="embeddings"></a>

## 埋め込み

埋め込みは、テキストを数値の並びに変換し、Marinaraが関連するテキストを見つけられるようにする仕組みです。ロアブックのセマンティック検索とMemory Recallを支えています。ほとんどのチャットサービスでは、モデルの**モデルを編集**ウィンドウの**その他** → **セマンティック検索(埋め込み)**で、埋め込みモデルと、任意の**埋め込みのエンドポイントURL**を設定できます。

**Anthropic**、**Claude (Subscription)**、**OpenAI (ChatGPT)**、**Grok CLI (Subscription)** は埋め込みを作れません。これらを使う場合は、**Embedding provider**(埋め込み用のプロバイダー)ドロップダウンで、OpenAI互換の接続、**Google Gemini**、**Built-in model**(内蔵モデル)など、ほかの接続を借ります。

独自の埋め込み設定がないすべてのアカウントで1つの埋め込みの生成元を使うには、ConnectionsページのMain modelの下にある**Jobs ›**(用途 ›)をクリックし、**Embeddings**(埋め込み)をクリックします。**Marinara's own search**(Marinara独自の検索)を選ぶと、内蔵の埋め込みモデルを使い続けます。アカウント自身の埋め込みモデルや**Embedding provider**の設定は、引き続き優先されます。変更した後は、ロアブックと記憶をベクトル化し直してください。[ロアブックのセマンティック検索](../lorebooks/semantic-search.md)を参照してください。

<a id="built-in-embedding-model"></a>

### 内蔵の埋め込みモデル

Marinaraは、アカウントなしで自分のコンピューター上で埋め込みモデルを実行できます。**ライブラリー → 接続**を開き、**このデバイス上 → 埋め込み**に進んで、**モデル**でモデルを選び、ダウンロードしてください。**埋め込みに使用**を押すと、**埋め込み**の役割に設定されます。

| モデル | ダウンロード | 向いている用途 |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**おすすめ**) | 0.64 GB | 高精度なテキスト検索、長いテキスト |
| EmbeddingGemma-300M | 0.33 GB | 小型のコンピューター、短いテキスト |
| Nemotron-3.5-Embed-1B | 2.06 GB | テキストと画像 |

Nemotron-3.5-Embed-1Bは画像も読み取れます。**埋め込み**モデルに設定すると、[Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page)は写っている内容からPDFのページを探し、[意味でアセットを検索](../game/game-assets.md#match-assets-by-meaning)は背景画像を確認し、[背景の再利用](../media/scene-backgrounds.md)はライブラリーの画像を確認します。[Backgroundエージェント](../roleplay/backgrounds.md)は意味の分からない名前のライブラリー画像を選べるようになり、ライブラリーの[背景ページ](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show)は写っている内容から画像を探し、[絵文字とステッカー](../conversation/emoji-stickers-gifs.md)は画像の内容に基づいて候補に挙がります。必要なメモリーは多めで(動作中は約3.6 GB)、画像1枚を読み取るのにプロセッサーでは約10～15秒かかります。グラフィックカードではもっと速くなります。コンピューターにまだない場合は、モデルと一緒に、判断モデルが使う新しいllama.cppプログラムもダウンロードされます。ポーランド語には対応していません。

モデルは安全に切り替えられます。Marinaraは2つのモデルのベクトルを混ぜません。切り替えた後は、ロアブックと記憶をベクトル化し直してください。ファイルのページ、アセットの照合、背景画像のデータは自動で作り直されます。

### 内蔵の埋め込みモデル

Marinaraは、アカウントなしで自分のコンピューター上で埋め込みモデルを実行できます。**接続**を開き、**内蔵**タブで**内蔵モデル**を開いてください。**内蔵モデル(埋め込み)** までスクロールし、**モデル**でモデルを選び、ダウンロードしてください。**埋め込みに使用**を押すと、**埋め込み**の役割に設定されます。

| モデル | ダウンロード | 向いている用途 |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**おすすめ**) | 0.64 GB | 高精度なテキスト検索、長いテキスト |
| EmbeddingGemma-300M | 0.33 GB | 小型のコンピューター、短いテキスト |
| Nemotron-3.5-Embed-1B | 2.06 GB | テキストと画像 |

Nemotron-3.5-Embed-1Bは画像も読み取れます。**埋め込み**モデルに設定すると、[Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page)は写っている内容からPDFのページを探し、[意味でアセットを検索](../game/game-assets.md#match-assets-by-meaning)は背景画像を確認し、[背景の再利用](../media/illustrator-agent.md#check-pictures-with-a-decision-model)はライブラリーの画像を確認します。[Backgroundエージェント](../roleplay/backgrounds.md)は意味の分からない名前のライブラリー画像を選べるようになり、ライブラリーの[背景ページ](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show)は写っている内容から画像を探し、[絵文字とステッカー](../conversation/emoji-stickers-gifs.md)は画像の内容に基づいて候補に挙がります。必要なメモリーは多めで(動作中は約3.6 GB)、画像1枚を読み取るのにプロセッサーでは約10～15秒かかります。グラフィックカードではもっと速くなります。コンピューターにまだない場合は、モデルと一緒に、判断モデルが使う新しいllama.cppプログラムもダウンロードされます。ポーランド語には対応していません。

モデルは安全に切り替えられます。Marinaraは2つのモデルのベクトルを混ぜません。切り替えた後は、ロアブックと記憶をベクトル化し直してください。ファイルのページ、アセットの照合、背景画像のデータは自動で作り直されます。

<a id="timeouts"></a>

## タイムアウト

遅いモデルでは、チャットの返信やエージェントの呼び出しがサーバーの制限時間に達することがあります。制限時間を延ばすには、**設定 → 詳細設定 → リクエストのタイムアウト**を開いてください。[サーバー設定](../CONFIGURATION.md#timeouts)を参照してください。

## 関連ガイド

- [AIプロバイダーへの接続](connecting-to-a-provider.md)
- [Claude、ChatGPT、Grokのサブスクリプション接続](subscription-clis.md)
- [ローカルモデルやセルフホストモデルへの接続](local-self-hosted.md)
- [画像生成プロバイダーと設定](../media/image-providers.md)
- [シーン動画の生成](../media/scene-video.md)
- [Decisionモデル](decision-models.md)
- [Text to Speech (TTS)の設定](../media/tts-setup.md)
