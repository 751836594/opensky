<p align="center">
  <img src="docs/banner.png" width="100%" alt="Opensky — Your desktop, by voice or text.">
</p>

<p align="center">
  <a href="https://github.com/saadkamal/opensky/actions/workflows/ci.yml"><img alt="Build and test" src="https://github.com/saadkamal/opensky/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://github.com/saadkamal/opensky/releases"><img alt="GitHub release" src="https://img.shields.io/github/v/release/saadkamal/opensky?include_prereleases&amp;color=2768ed&amp;label=download"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-1767d6"></a>
  <a href="docs/linux.md"><img alt="Omarchy setup" src="https://img.shields.io/badge/Omarchy-Hyprland-165d74"></a>
</p>

<p align="center">
  <a href="https://saadkamal.github.io/opensky/">Overview</a> ·
  <a href="#download">Download</a> ·
  <a href="docs/latency.md">Latency tests</a> ·
  <a href="#inside-opensky">Screenshots</a> ·
  <a href="#what-does-it-cost">Costs</a> ·
  <a href="#try-it-in-30-seconds">Quick start</a> ·
  <a href="#choose-a-connection">Connections</a> ·
  <a href="docs/linux.md">Linux guide</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

# Opensky · An open-source alternative to [OpenAI Skydive](https://openai.com/index/meet-skydive/)

**Opensky is an experimental desktop assistant for macOS, Windows and Linux, including Omarchy.** Inspired by [OpenAI’s Skydive](https://openai.com/index/meet-skydive/), it lets you speak or type a request and watch it highlight, click, scroll or type in the app you’re using. You can interrupt it or stop it from the tray.

Saad Kamal built Opensky with **[OpenAI GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) in Codex**. Astra wrote the implementation and tests, helped tune the live desktop loop and prepared the cross-platform releases. You can choose a different model when you run the app.

This is an independent, MIT-licensed experiment. OpenAI makes [the original Skydive for ChatGPT](https://learn.chatgpt.com/docs/features/skydive). Opensky has its own code, model connections and safeguards. Supervise actions and try it on a low-risk desktop first.

Try **“Highlight the export button”** to get a pointer without clicking anything. Or enter **`screenshot`** to copy the screen immediately, even offline.

## How fast does it act?

[Skydive](https://openai.com/index/meet-skydive/) keeps receiving live video and voice while it acts. We couldn't find a public OpenAI endpoint for the complete Skydive session. **Gemini Live gives Opensky that same ability to receive screen updates and audio during actions.** Google accepts up to [one video frame per second](https://aistudio.google.com/docs/live-api/capabilities#sending-video), so fast changes can still take a moment to reach the model.

We tested this with an image that changed color halfway through a spoken command. Each route used the new color in all four runs.

| Live model | Connect once | End of speech → first action |
| --- | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | **1.31 s** |
| Gemini 3.8 Live · OpenRouter | 3.47 s | **1.16 s** |

Medians from real API calls with generated speech and a simulated desktop. The action timer ends before OS input. OpenAI’s [Skydive benchmark](https://openai.com/index/meet-skydive/) measures a different task. [See every timing, the two-step test and how to reproduce it](docs/latency.md).

## Download

[**Opensky 0.5.0 · Early access**](https://github.com/saadkamal/opensky/releases/tag/v0.5.0) · [SHA-256 checksums](https://github.com/saadkamal/opensky/releases/download/v0.5.0/SHA256SUMS)

| Desktop | Download | Start |
| --- | --- | --- |
| macOS · Apple Silicon | [Mac ZIP](https://github.com/saadkamal/opensky/releases/download/v0.5.0/Opensky-0.5.0-mac-arm64.zip) | Extract and open Opensky.app. Allow Accessibility for input and Screen Recording for capture. |
| Windows · x64 | [Windows ZIP](https://github.com/saadkamal/opensky/releases/download/v0.5.0/Opensky-0.5.0-win-x64.zip) | Extract the entire folder. Run Opensky.exe alongside its resources. |
| Linux · x64 | [Linux tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.5.0/Opensky-0.5.0-linux-x64.tar.gz) | Install the [desktop tools](docs/linux.md), extract and run `./opensky`. |

The Mac build is ad hoc signed and unnotarized. The Windows build is unsigned. Your OS may block these downloads. You can also [build from source](#build-from-source).

**On Omarchy?** The [Hyprland setup](docs/linux.md) includes floating window rules, a summon shortcut and a dedicated stop binding. Hyprland support is experimental and currently targets a single active display. X11 input uses xdotool.

## Inside Opensky

<table>
<tr><td width="50%"><img src="docs/screenshots/command.png" alt="Light command bar with a typed calendar request and active ChatGPT model"></td><td width="50%"><img src="docs/screenshots/listening.png" alt="Dark listening bar with a calendar answer, waveform and stop control"></td></tr>
<tr><td align="center">Type a request</td><td align="center">Speak and see the answer</td></tr>
<tr><td><img src="docs/screenshots/connect.png" alt="ChatGPT sign-in detected and voice-capable model selected"></td><td><img src="docs/screenshots/permissions.png" alt="Permissions checklist for desktop control, screen capture and microphone"></td></tr>
<tr><td align="center">Choose your connection and model</td><td align="center">Check permissions before listening</td></tr>
<tr><td><img src="docs/screenshots/gemini.png" alt="Google Gemini Live connection with the model and screen sharing notice"></td><td><img src="docs/screenshots/openrouter.png" alt="OpenRouter API connection and model selector"></td></tr>
<tr><td align="center">Stream with Gemini Live</td><td align="center">Choose an OpenRouter model</td></tr>
</table>

<details>
<summary>See custom instructions</summary>
<p align="center">
  <img width="48%" src="docs/screenshots/preferences.png" alt="Preferences for the shortcut, custom instructions and mouse speed">
</p>
</details>

Captured from Opensky on macOS with sample account and calendar data. Permissions vary by desktop.

## What does it cost?

Built-in commands and local Ollama have **no hosted model fee**. ChatGPT uses your plan allowance. For API users, here is a typical voice workload of 30 six-second commands per hour, one action and one follow-up response per command, with breaks every three requests.

| Connection | 1 hour | 5 hours | 8 hours |
| --- | ---: | ---: | ---: |
| OpenAI · GPT-Realtime-2.1 mini | $0.22 | $1.10 | $1.76 |
| OpenAI · GPT-Realtime-2.1 | $1.33 | $6.63 | $10.61 |
| OpenRouter · Gemini 3.5 Flash | $0.30 | $1.52 | $2.43 |
| Gemini Live · 10 min of sharing per hour | $0.63 | $3.15 | $5.04 |
| Gemini Live · 60 min of sharing per hour | $3.08 | $15.39 | $24.63 |

USD estimates for repeated short sessions. Gemini Live costs depend on how long you share and how often the screen changes. [See light and heavy use, pricing sources, cache assumptions and the calculator](docs/costs.md).

## Try it in 30 seconds

1. Open Opensky. Setup checks your existing ChatGPT sign-in and lists the models it can use. Without a session, choose **Gemini Live**, **OpenAI API**, **OpenRouter API**, or **Ollama**. Select **Skip for now** for local commands only.
2. Choose **Continue → Check all permissions**. On Mac, grant Accessibility, Screen Recording and Microphone access. Quit and reopen if macOS requires it. On Windows, check screen and microphone access. Elevated windows are protected. Linux checks desktop utilities and offers capture and microphone tests.
3. Select **Start listening** for voice, or **Use text only**. Enable **Listen automatically on launch** to start the microphone each time you open the app. This is optional. A green indicator shows when listening. With Gemini Live, your mic and primary screen are shared even in silence.
4. Try `label Hello`. Press <kbd>Ctrl</kbd> + <kbd>Space</kbd> or use **Show Opensky** from the tray. The bar gets out of the way for AI screen capture and returns without taking focus. The active provider and model appear beneath the input.

**Stop** ends the session. During automation, press <kbd>Esc</kbd> twice within a second to stop and hide where global shortcuts are available. On Hyprland, use the [compositor binding](packaging/omarchy/opensky.lua) or `opensky --stop`.

## Choose a connection

| Mode | Text | Voice | What you need |
| --- | :---: | :---: | --- |
| Built-in commands | ✓ | — | Nothing else. Exact commands run on your machine. |
| Local vision | ✓ | — | [Ollama](https://ollama.com/) and an installed vision model. |
| ChatGPT | ✓ | ✓* | [Codex CLI](https://developers.openai.com/codex/cli/) signed in with ChatGPT. Plan limits apply. |
| Gemini Live · Google AI Studio | ✓ | ✓ | A [Gemini API key](https://aistudio.google.com/apikey). Defaults to `gemini-4-live`. |
| Gemini Live · OpenRouter | ✓ | ✓ | An [OpenRouter key](https://openrouter.ai/settings/keys) with realtime access to `google/gemini-3.8-live` (alpha). |
| OpenRouter | ✓ | ✓* | An [OpenRouter API key](https://openrouter.ai/keys) and a model with image and tool support. |
| OpenAI Realtime | ✓ | ✓ | An OpenAI API key with Realtime access and separate API billing. |

**Gemini Live.** Choose **Gemini Live · Google AI Studio** or **Gemini Live · OpenRouter**. Paste that provider’s key, or set `GEMINI_API_KEY` or `OPENROUTER_API_KEY` before launching. Both OpenRouter modes share one saved key. Switching providers turns off automatic listening until you opt in again. Use the mic to start sharing, then **Stop** to end both streams. Text-only use sends images on demand. Replies appear as text in the bar.

**Local vision.** Run `ollama pull qwen2.5vl:3b`, start Ollama, then select **Ollama · This computer** and save. The model name is editable. Opensky sends text and images to `127.0.0.1:11434`. Use a locally installed model and disable cloud features in Ollama for offline use.

**ChatGPT.** Select **ChatGPT subscription · Codex**. Opensky recognizes your existing Codex session. If signed out, choose **Sign in** or run `codex login`. No API key is required and Opensky never switches to API billing on a failed request. \*Voice requires a model with audio and image input. Speech is submitted after a short pause.

**Realtime.** Select **OpenAI API · Realtime**. Save a key using the OS key store or set `OPENAI_API_KEY` before launching. This mode streams microphone audio while listening and starts uploading the screen as speech begins. The default is `gpt-realtime-2.1`. Select a compatible model or enter its ID. The saved selection takes precedence over the initial `OPENSKY_MODEL` environment default.

**OpenRouter.** Select **OpenRouter API**. Enter a separate OpenRouter key or set `OPENROUTER_API_KEY`. The model picker filters the [provider catalog](https://openrouter.ai/models) for image and tool support. Models labeled Voice also accept audio. The default is `google/gemini-3.5-flash` when available. Pricing and data handling depend on the route.

## Choosing for speed

- **For a changing desktop**, try Gemini 4 Live. It had the shortest connection delay in our [small test](docs/latency.md). With an existing OpenRouter key, select its Gemini Live option for the same spoken workflow.
- **For short voice commands**, try [GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) with an OpenAI API key. Opensky streams 20 ms microphone blocks, uploads a view when speech starts and samples the screen locally during speech. It sends an updated view at the pause if needed. A completed, validated tool call can start before the full response finishes. Feedback includes a fresh image after each batch.
- **For a ChatGPT subscription**, choose an audio-capable model such as GPT-6.3 Astra. The processing speed menu shows Fast or Ultrafast only when Codex advertises them for that model. These modes can use more of your allowance. Explicitly selecting one also shortens the end-of-speech pause from 360 to 260 ms. Leave it on Codex settings if you pause mid-sentence.
- **For predictable commands**, type a built-in action below. It runs on your computer without a network round trip.

Opensky keeps Codex warm and sends a voice clip and screenshot together after the pause. The [Astra video tool](https://developers.openai.com/api/docs/guides/tools-video-understanding) inspects recorded video. Choose Gemini Live for continuous screen updates.

## Local command reference

| Type this | What happens |
| --- | --- |
| `open calculator` · `open files` · `open browser` | Launch a mapped application. Availability varies by OS. |
| `scroll down` · `scroll up 400` | Scroll under the pointer. |
| `click` | Click at the pointer. Submit with Enter. |
| `type Hello` | Insert everything after the first space literally. |
| `press primary+a` | Send Command+A on Mac or Ctrl+A on Windows and Linux. |
| `label Look here` | Show a temporary overlay. |
| `screenshot` | Replace the clipboard with a screen image. |
| `record 3` | Save a silent WebM in Movies or Videos. Choose 1–15 seconds. |

## Speed and control

Opensky keeps the bar in memory. Exact commands skip inference. ChatGPT prepares its local connection while you type. The model can request up to eight validated actions in one batch before inspecting a new frame. Typed sessions stay warm for 90 seconds.

On one Apple Silicon Mac, 20 warm local label commands took **8.6 ms median** and **16.4 ms p95** from submission to updating the overlay DOM. This measures local dispatch, excluding physical display refresh, model inference and network time. Run `npm run smoke` to measure it on your machine.

> [!IMPORTANT]
> Once configured, unmatched prompts can share your primary screen with the selected provider. The model can interact with real apps. Keep sensitive windows closed and supervise actions. A request for confirmation in model instructions cannot guarantee that a sensitive action will be blocked. [Read the privacy and security notes](SECURITY.md).

## Build from source

Use Node.js 24 and npm. Install the [Linux prerequisites](docs/linux.md) when applicable.

```sh
git clone https://github.com/saadkamal/opensky.git
cd opensky
npm ci
npm start
```

| Command | Purpose |
| --- | --- |
| `npm run check` | Check formatting and run the offline tests. |
| `npm run test:gemini` | Run an opt-in [Gemini Live timing test](docs/latency.md#run-it-yourself) with synthetic data. API charges may apply. |
| `npm run smoke` | Launch an isolated graphical test with synthetic screen data. |
| `npm run pack` | Build and inspect an unpacked app for this OS. |
| `npm run dist` | Create a distributable archive. |

See [CONTRIBUTING.md](CONTRIBUTING.md) for the code map, test conventions and fork checklist. Reports from different Linux desktops, screen scales and keyboard layouts are especially useful.

## Is Opensky an open-source version of [Skydive](https://learn.chatgpt.com/docs/features/skydive)?

Opensky is an independently built alternative to [OpenAI Skydive](https://openai.com/index/meet-skydive/). You can inspect, modify and fork the desktop app under the MIT license. The hosted models behind it are separate services with their own terms. For local use, try the built-in commands or connect Ollama to a local vision model.

## License

[MIT](LICENSE) · Copyright 2026 Saad Kamal and Opensky contributors.

The app, drivers, tests and artwork sources are in this repository. No Opensky account or private backend is required. Third-party tools, models and hosted services have their own licenses and terms. Opensky is an independent project.
