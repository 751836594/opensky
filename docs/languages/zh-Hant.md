[← 語言列表](README.md) · [English](../../README.md)

# Opensky · 快速入門

Opensky 是一套受 [OpenAI Skydive](https://openai.com/index/meet-skydive/) 啟發的實驗性開源替代方案。你可以用語音或文字下指令，讓它幫你操作電腦桌面。

[下載](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [觀看 33 秒示範](https://saadkamal.github.io/opensky/#demo)

1. 在 Mac 上開啟 DMG，將 Opensky 拖曳到「應用程式」（**Applications**）資料夾。在 Windows 上執行 `Setup.exe`。在 Linux 上先安裝必要的桌面工具，解壓縮後執行 `./opensky`。
2. 沒有帳號也能試用。選擇 **Skip for now**，輸入 `label 你好`，再按 <kbd>Enter</kbd>，螢幕上就會短暫顯示「你好」。
3. 開啟 **Settings → Connection**，選擇 ChatGPT 並登入，或輸入服務供應商提供的 API 金鑰。
4. 在 **Permissions** 中確認 **Desktop control**（Mac 上為 **Accessibility**）和 **Screen capture** 權限。語音輸入還需要 **Microphone** 權限。使用雲端模型時，螢幕畫面和音訊可能會傳送給服務供應商。

若要使用 `向下捲動` 等多語言指令，或在 **Settings → Connection → Language** 設定語言，請[從原始碼建置](../../README.md#build-from-source)。0.6.0 安裝程式尚未包含這些功能。語音輸入支援的語言依模型而異。

> 選擇 **Stop** 即可結束工作階段。若系統支援全域快速鍵，在 1 秒內連按兩次 <kbd>Esc</kbd> 可停止工作並隱藏指令列。
