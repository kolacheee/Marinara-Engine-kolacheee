# Marinara Engineのインストール

Marinaraは自分のデバイスで動きます。下の表から、使っているデバイスに合ったガイドを選んでください。

## プラットフォームを選ぶ

| 使っているデバイス | ガイド |
| --- | --- |
| Windows | [Windowsインストールガイド](installation/windows.md) |
| macOSまたはLinux | [macOS / Linuxインストールガイド](installation/macos-linux.md) |
| DockerまたはPodman | [コンテナーでの実行(Docker / Podman)](installation/containers.md) |
| Androidのスマートフォンやタブレット | [Androidインストールガイド](installation/android-termux.md) |
| iPhoneやiPad | [iOS / iPadOS](installation/ios-pwa.md) |

## どれを選べばよいか?

- **Windows:** Windowsインストーラーを使います。すべてを設定し、デスクトップにショートカットも作ります。
- **Android:** [APKをダウンロード](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk)します。ダウンロードしたファイルを開き、アプリで**Install / Start Marinara**(Marinaraのインストール/起動)をタップします。
- **macOS、Linux、または家庭内のサーバー:** どちらかを選びます。ネイティブのガイドでは、ランチャースクリプトを使ってMarinaraをコンピューター上で直接動かします。DockerならNode.jsは不要で、ビルドも行いませんが、先にDockerをインストールする必要があります。
- **iPhoneやiPad:** これらのデバイスではMarinaraのサーバーを動かせません。コンピューター、家庭内のサーバー、Androidデバイスのいずれかでサーバーを動かし、Safariで開きます。手順はiOSのガイドで説明しています。
- **コードを編集したい場合:** ソースから実行します。コードをダウンロードし、自分のデバイスでアプリをビルドする方法です。Windows、macOSとLinux、Androidの各ガイドが、いずれもこの方法を扱っています。

Androidでは、Marinaraは**Termux**の中で動きます。Termuxは、スマートフォンに小さなLinuxシステムを用意する無料のAndroidアプリです。Termuxの準備はAPKが代わりに行います。

## 必要なもの

- インストール後に、返信を書くためのAIサービスを追加する必要があります。Marinaraは無料ですが、ほとんどのAIサービスは使用量に応じて料金がかかります。AI HordeやOpenRouterの無料モデルなら、無料で始められます。[AIプロバイダーへの接続](connections/connecting-to-a-provider.md)を参照してください。
- ソースから実行する場合: **Node.js**のバージョン24、25、26のいずれかと、**Git**が必要です。Node.jsはアプリを動かします。Gitはコードをダウンロードし、アップデートします。どちらのダウンロード先へのリンクも、プラットフォームごとのガイドにあります。
- DockerまたはPodmanの場合: Node.jsは不要です。推奨しているCompose構成では、プロジェクトのファイルをダウンロードするために、Gitを一度だけ使います。

## Marinaraを開く

Marinaraが動いているときは、同じデバイスのブラウザーで次のアドレスを開きます。このアドレスは別のデバイスからは使わないでください。

```text
http://127.0.0.1:7860
```

`127.0.0.1`はこのデバイスを指します。`7860`はデフォルトのポートで、アプリが待ち受ける番号です。ランチャー(Marinaraを起動するスクリプト)は、同じネットワーク上のほかのデバイスからもMarinaraに届くようにしますが、ログインを設定するまでそれらのデバイスはブロックされたままです。DockerまたはPodmanでインストールした場合は、ポートの行を変更するまで、このデバイスからの接続にしか応答しません。[コンテナー](installation/containers.md#open-marinara-from-another-device)を参照してください。

## スマートフォンでMarinaraを開く(同じWi-Fi)

よくある使い方として、自宅のコンピューターで動かしているMarinaraを、同じWi-Fiにつながったスマートフォンやタブレットから使う手順です。

1. コンピューターで、`start.bat`、`start.sh`、`start-termux.sh`、Windowsインストーラーのいずれかのランチャーを使ってMarinaraを起動します。ランチャーを使うと、ほかのデバイスから接続できます。代わりに`pnpm start`を使う場合は、先に`.env`ファイルへ`HOST=0.0.0.0`を追加してください。DockerまたはPodmanの場合は、先に[別のデバイスからMarinaraを開く](installation/containers.md#open-marinara-from-another-device)の手順に従ってください。
2. ログインを設定します。コンピューターで`http://localhost:7860`を開き、**設定 → 詳細設定 → アクセス**の**リモートログイン**でユーザー名とパスワードを設定してください。(スマートフォンからMarinaraを開くこともできます。アクセスを制限するページで、サーバーログにある1回限りのセットアップコードを入力します。)
3. コンピューターのローカルIPアドレスを調べます。Windowsでは`ipconfig`を実行し、**IPv4 Address**を確認します。macOSまたはLinuxでは`hostname -I`を実行します。`192.168.1.50`のような形式です。
4. 同じWi-Fiにつながったスマートフォンで、ブラウザーから`http://192.168.1.50:7860`を開きます。自分のアドレスに置き換え、`PORT`を変更していれば、その値を使ってください。
5. ユーザー名とパスワードでログインします。ブラウザーはログインした状態を保ちます。

外出先や別のネットワークから使う場合は、Tailscaleを使ってください。[Tailscaleでどこからでも接続](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale)を参照してください。iPhoneの場合は、[iOS / iPadOS](installation/ios-pwa.md)を参照してください。ページが読み込まれない場合は、[トラブルシューティング](TROUBLESHOOTING.md)を参照してください。

## インストールが終わったら

接続の追加、キャラクターの作成やインポート、チャットの開始については、[Marinara Engineをはじめる](home/welcome.md)を読んでください。後からアップデートするには、[Marinara Engineのアップデート](UPGRADING.md)を参照してください。

## 関連ガイド

- [Windowsインストールガイド](installation/windows.md)
- [macOS / Linuxインストールガイド](installation/macos-linux.md)
- [コンテナーでの実行(Docker / Podman)](installation/containers.md)
- [Android(Termux)インストールガイド](installation/android-termux.md)
- [iOS / iPadOS](installation/ios-pwa.md)
- [Marinara Engineのアップデート](UPGRADING.md)
- [Marinara Engineをはじめる](home/welcome.md)
