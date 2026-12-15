[← 語言一覽](README.md) · [English](../../README.md)

# Opensky · 快速上手

Opensky 係一個受 [OpenAI Skydive](https://openai.com/index/meet-skydive/) 啟發嘅實驗性開源替代方案。你可以開口講或者打字落指令，叫佢幫你操作電腦。

[下載](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [睇 33 秒示範](https://saadkamal.github.io/opensky/#demo)

1. 用 Mac 就打開 DMG，將 Opensky 拖去「應用程式」（**Applications**）資料夾。用 Windows 就執行 `Setup.exe`。用 Linux 就先裝好所需嘅桌面工具，解壓之後執行 `./opensky`。
2. 冇帳戶都試得。揀 **Skip for now**，打入 `label 你好`，再撳 <kbd>Enter</kbd>，畫面就會顯示「你好」，過一陣就會消失。
3. 去 **Settings → Connection**，揀 ChatGPT 登入，或者輸入服務供應商畀你嘅 API 密鑰。
4. 喺 **Permissions** 檢查 **Desktop control**（Mac 上叫 **Accessibility**）同 **Screen capture** 嘅權限。用語音先要開 **Microphone**。用雲端模型嗰陣，畫面同聲音可能會傳送畀服務供應商。

想試 `向下碌` 呢類多語言指令，或者喺 **Settings → Connection → Language** 揀語言，就要[用原始碼編譯](../../README.md#build-from-source)。0.6.0 安裝版仲未有呢啲功能。語音輸入支援邊啲語言，要睇你揀咩模型。

> 撳 **Stop** 就可以結束今次連線。如果用到全域快捷鍵，1 秒內連撳兩次 <kbd>Esc</kbd> 就會停低手頭嘅工作，收埋指令列。
