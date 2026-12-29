# Marinaraがデータを保存する場所

Marinara Engineがデータを保存しているフォルダーを見つけます。データを移したりコピーしたりするときに、どの部分を残すべきかもわかります。

Marinara Engine(以下Marinara)は手元のコンピューターで動き、キャラクター、チャット、設定をそこに保存します。返信を生成するときは、接続したAIサービスへチャットの内容が送られます。

<a id="find-the-data-folder"></a>

## データフォルダーの見つけ方

作成したものはすべて、サーバーを動かしているコンピューター上の1つのフォルダーに入ります。これがデータフォルダーです。この場所の設定は`DATA_DIR`で、サーバーを起動する前に渡す値(環境変数)です。**Settings**(設定)では変更できませんが、確認はできます。

- デスクトップアプリでは、移動していなければ、Windowsは`%APPDATA%\Marinara Engine\data`、macOSは`~/Library/Application Support/Marinara Engine/data`、Linuxは`~/.config/Marinara Engine/data`です。
- Androidアプリでは、アプリ専用のストレージの中にあり、開くことはできません。[Androidからのデータのコピー](#copy-your-data-from-android)を参照してください。
- iPhoneとiPadのアプリでは、アプリ専用のストレージの中にあります。「ファイル」アプリには表示されません。デバイス自体のバックアップには、iCloudでもコンピューターでも、このフォルダーが含まれます。[データのコピーを取っておく](../installation/iphone-app.md#keep-a-copy-of-your-data)を参照してください。
- そのほかのインストールでは、デフォルトで、サーバーのファイルの隣にある`data`という名前のフォルダーです。`DATA_DIR`を設定している場合は、`DATA_DIR`が指すフォルダーです。
- 公式のDockerコンテナーでは、`/app/data`です。
- 正確なパスを確認するには、**設定 → データ → バックアップと復元**を開きます。自動バックアップの設定の下にある**データフォルダー:** の行に表示されます。設定で`data folder`を検索しても見つかります。または、Marinaraを起動したウィンドウ(ターミナルまたはコンソール)を見ます。起動すると、`[storage] DATA_DIR=`で始まる行に続けてパスが出力されます。そのウィンドウが見つからない場合は、Marinaraのフォルダーの中にある`data`という名前のフォルダーを探してください。

デスクトップアプリでフォルダーを移すには、[データフォルダーを移動する](../installation/desktop-app.md#move-the-data-folder)を参照してください。そのほかのインストールでは、`DATA_DIR`を設定してMarinaraを再起動します。[サーバー設定リファレンス](../CONFIGURATION.md)を参照してください。

デスクトップアプリは、ほかのインストールでは別の場所にある2つのものも、データフォルダーに保存します。サーバーの設定を書く`.env`ファイルと、`logs`にあるログです。

## 中に入っているもの

テキストデータは`storage`フォルダーにあります。キャラクター、チャット、メッセージ、ロアブック、プリセット、接続です。Marinaraはこれを多数の小さなファイルとして保存します。古い構成からアップグレードした後は、`storage/tables/`に、名前が`.pre-shard`で終わる古いコピーが見つかることがあります。Marinaraはこれを削除しません。すべてが動くことを確認できたら、空き容量を増やすために自分で削除できます。

画像、音声、その他のファイルは、`storage`の隣にある専用のフォルダーに入ります。フォルダー名は次のとおりです。

| フォルダー | 入っているもの |
| --- | --- |
| `avatars` | キャラクターとペルソナのアバター |
| `sprites` | キャラクターのスプライト画像 |
| `avatar-models` | **2D Avatars**と**3D Avatars**エージェントのファイル。PNGTuberの画像や3Dモデルなど |
| `backgrounds` | アップロードしたチャットの背景 |
| `gallery` | ギャラリーの画像 |
| `fonts` | 追加したカスタムフォント |
| `knowledge-sources` | 知識エージェント用にアップロードしたファイル |
| `game-assets` | Game Modeのアセット |
| `game-scene-videos` | Game Modeのシーン動画 |
| `conversation-call-character-videos` | Conversationの通話で使うキャラクターの動画 |
| `custom-emojis` | カスタム絵文字の画像 |
| `custom-stickers` | カスタムスタンプの画像 |
| `notification-sounds` | 自分で設定した通知音 |
| `long-term-memory` | 長期記憶エージェント用のデータ |
| `lorebooks/images`、`prompts/images`、`agents/images`、`connections/images` | ロアブック、プリセット、エージェント、接続に付けた画像 |

データフォルダーには、`backups/`([自動バックアップ](backup-and-restore.md#automatic-backups))、暗号化キーのファイル、**ライブラリー → エージェント**からインストールしたエージェントが入る`capability-packages/`もあります([エージェントリポジトリーと外部拡張機能](../agents/agent-repositories.md#how-installed-agent-packages-are-kept)を参照)。ログイン情報とサインイン済みのブラウザーは`.remote-login.json`と`.remote-sessions.json`に、管理者シークレットのフィンガープリントは`.admin-secret.json`にあります。**バックアップをダウンロード**には、表にあるすべてのフォルダー、`storage`フォルダー、キーのファイルが含まれます。

### ダウンロードしたモデル

このコンピューター上で動くモデルは、データフォルダー内の次の2つのフォルダーに保存されます。

| フォルダー | 入っているもの |
| --- | --- |
| `models` | ダウンロードしたモデル: Sidecarモデル、内蔵の埋め込みモデル、**Marinara独自の検索**に使う小さなモデル、Whisperの音声入力モデル、音声モデル、アバターの気分を判定するモデル |
| `sidecar-runtime` | モデルを動かすプログラム(llama.cpp、およびApple Silicon上のMLX) |

これらは数GBの容量を使うことがあります。**バックアップをダウンロード**と自動バックアップには、どちらのフォルダーも含まれません。そのため、別のコンピューターで復元した後は、必要になったときにMarinaraが再度ダウンロードします。容量を空けるには、**ライブラリー → 接続 → このデバイス上**の各モデルのページで削除してください。たとえば、**埋め込み**の**ファイルを削除**や、**音声入力**のごみ箱ボタンを使います。開発者は[ファイルネイティブストレージ](../development/file-storage.md)を読んでください。

<a id="keep-the-encryption-key-file"></a>

## 暗号化キーのファイルを残す

Marinaraは、保存したAPIキーを暗号化します。そのためのキーが、データフォルダー内の`.encryption-key`ファイルです。

このファイルなしでデータを新しいコンピューターにコピーすると、Marinaraは保存したAPIキーを読み取れません。APIキーを入力し直すことになります。データフォルダーの残りと一緒にコピーしてください。

構成によっては、ファイルの代わりに`ENCRYPTION_KEY`環境変数でキーを渡します。その場合、コピーするファイルはありません。その値を別に安全に保管してください。[サーバー設定リファレンス](../CONFIGURATION.md)を参照してください。

iPhoneとiPadのアプリでは、キーはデバイスのキーチェーン(iOSがパスワードを保管する場所)にあります。キーのファイルはありません。データを別のiPhoneに移してキーが一緒に移らなかった場合は、APIキーの再入力が必要なアカウントの名前がバナーに表示されます。それぞれのキーを**Connections**(接続)で入力してください。

<a id="copy-your-data-from-android"></a>

## Androidからのデータのコピー

Androidでは、データフォルダーはroot権限なしでは手が届かないアプリのストレージにあるため、コピーできません。これはAndroidアプリとTermuxの両方に当てはまります。**設定 → データ → バックアップと復元 → バックアップをダウンロード**を使います。`.zip`には、`.encryption-key`ファイルが存在すれば含まれます。[Marinaraのバックアップと復元](backup-and-restore.md)を参照してください。

自動バックアップは、同じアプリのストレージに保存されます。アプリをアンインストールしたりリセットしたりすると、実データと一緒に消えることがあります。コピーを別の場所にも置いてください。

TermuxのデータをAndroidアプリに移すには、[Termuxからデータを移す](../installation/android-app.md#move-your-data-over-from-termux)を参照してください。

## 関連ガイド

- [Marinaraのバックアップと復元](backup-and-restore.md)
- [データの消去とリセット](clearing-data.md)
- [サーバー設定リファレンス](../CONFIGURATION.md)
- [ファイルネイティブストレージ](../development/file-storage.md)
