[← 语言列表](README.md) · [English](../../README.md)

# Opensky · 快速上手

Opensky 是一款受 [OpenAI Skydive](https://openai.com/index/meet-skydive/) 启发的实验性开源替代工具。你可以说出或输入指令，让它帮你操作桌面。

[下载](https://github.com/saadkamal/opensky/releases/latest) · [Linux / Omarchy](../linux.md) · [观看 33 秒演示](https://saadkamal.github.io/opensky/#demo)

1. 在 Mac 上，打开 DMG，将 Opensky 拖到“应用程序”（**Applications**）文件夹。在 Windows 上，运行 `Setup.exe`。在 Linux 上，先安装所需的桌面工具，解压后运行 `./opensky`。
2. 无需账号也能试用。选择 **Skip for now**，输入 `label 你好`，按 <kbd>Enter</kbd>。屏幕上会短暂显示“你好”。
3. 打开 **Settings → Connection**，选择 ChatGPT 并登录，或输入服务商提供的 API 密钥。
4. 在 **Permissions** 中检查 **Desktop control**（Mac 上为 **Accessibility**）和 **Screen capture** 权限。语音输入还需要 **Microphone** 权限。使用云端模型时，屏幕图像和音频可能会发送给服务商。

要使用 `向下滚动` 等多语言指令或在 **Settings → Connection → Language** 中设置语言，请[从源码构建](../../README.md#build-from-source)。0.6.0 安装包尚未包含这些功能。语音输入支持哪些语言取决于所选模型。

> 点击 **Stop** 即可结束会话。若支持全局快捷键，1 秒内连按两次 <kbd>Esc</kbd> 可停止任务并隐藏指令栏。
