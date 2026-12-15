[← 言語一覧](README.md) · [English](../../README.md)

# Opensky · クイックスタート

Opensky は、[OpenAI Skydive](https://openai.com/index/meet-skydive/) に着想を得て開発した、実験的なオープンソースの代替アプリです。音声や文字でデスクトップを操作できます。

[ダウンロード](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [デモを見る（33 秒）](https://saadkamal.github.io/opensky/#demo)

1. Mac では DMG を開き、Opensky を「アプリケーション」（**Applications**）へドラッグします。Windows では `Setup.exe` を実行します。Linux では必要なデスクトップツールを入れ、アーカイブを展開して `./opensky` を実行します。
2. アカウントなしで試すには、**Skip for now** を選び、`label こんにちは` と入力して <kbd>Enter</kbd> を押します。画面に「こんにちは」と表示されます。
3. **Settings → Connection** で ChatGPT を選んでサインインするか、利用するサービスの API キーを入力します。
4. **Permissions** で**Desktop control**（Mac では **Accessibility**）と **Screen capture** の権限を確認します。**Microphone** は音声入力時のみ必要です。クラウドサービスには画面の画像や音声が送信されることがあります。

`下にスクロールして` などの多言語コマンドと **Settings → Connection → Language** は、[ソースからビルドした版](../../README.md#build-from-source)で使えます。インストーラー版 0.6.0 には含まれません。音声入力の対応言語はモデルによって異なります。

> セッションを終了するには **Stop** を選びます。グローバルショートカットが使える環境では、1 秒以内に <kbd>Esc</kbd> を 2 回押すと、作業が止まり、バーが隠れます。
