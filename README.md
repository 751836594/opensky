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
  <a href="#download">Download</a> ·
  <a href="#try-it-in-30-seconds">Quick start</a> ·
  <a href="#choose-a-connection">Connections</a> ·
  <a href="docs/linux.md">Linux guide</a> ·
  <a href="CONTRIBUTING.md">Contribute</a>
</p>

**Opensky is a small floating command bar for macOS, Windows and Linux.** Summon it over the app you’re using, type or speak a request, and follow along as it highlights controls, scrolls, clicks or types. Interrupt it with another instruction or stop it from the tray.

Try **“Highlight the export button”** to get a pointer without clicking anything. Or enter **`screenshot`** to copy the screen immediately, even offline.

## Download

[**Opensky 0.3.0 · Early access**](https://github.com/saadkamal/opensky/releases/tag/v0.3.0) · [SHA-256 checksums](https://github.com/saadkamal/opensky/releases/download/v0.3.0/SHA256SUMS)

| Desktop | Download | Start |
| --- | --- | --- |
| macOS · Apple Silicon | [Mac ZIP](https://github.com/saadkamal/opensky/releases/download/v0.3.0/Opensky-0.3.0-mac-arm64.zip) | Extract and open Opensky.app. Allow Accessibility for input and Screen Recording for capture. |
| Windows · x64 | [Windows ZIP](https://github.com/saadkamal/opensky/releases/download/v0.3.0/Opensky-0.3.0-win-x64.zip) | Extract the entire folder. Run Opensky.exe alongside its resources. |
| Linux · x64 | [Linux tar.gz](https://github.com/saadkamal/opensky/releases/download/v0.3.0/Opensky-0.3.0-linux-x64.tar.gz) | Install the [desktop tools](docs/linux.md), extract and run `./opensky`. |

The Mac build is ad hoc signed and unnotarized. The Windows build is unsigned. Your OS may block these downloads. You can also [build from source](#build-from-source).

**On Omarchy?** The [Hyprland setup](docs/linux.md) includes floating window rules, a summon shortcut and a dedicated stop binding. Hyprland support is experimental and currently targets a single active display. X11 input uses xdotool.

## Try it in 30 seconds

1. Press <kbd>Ctrl</kbd> + <kbd>Space</kbd> or choose **Show Opensky** from the tray. Drag the blue logo to move the bar.
2. Enter `label Hello`. A temporary label appears over your desktop. No key or model is needed.
3. Open a scratch document, summon the bar again and enter `type Hello from Opensky`. The text goes into the focused app.
4. For natural language, open the sliders, choose a connection and save. Ask **“What’s on my screen?”** or select the microphone with an empty input.

**Stop** ends the session. During automation, press <kbd>Esc</kbd> twice within a second to stop and hide where global shortcuts are available. On Hyprland, use the [compositor binding](packaging/omarchy/opensky.lua) or `opensky --stop`.

## Choose a connection

| Mode | Text | Voice | What you need |
| --- | :---: | :---: | --- |
| Built-in commands | ✓ | — | Nothing else. Exact commands run on your machine. |
| Local vision | ✓ | — | [Ollama](https://ollama.com/) and an installed vision model. |
| ChatGPT | ✓ | ✓* | [Codex CLI](https://developers.openai.com/codex/cli/) signed in with ChatGPT. Plan limits apply. |
| OpenAI Realtime | ✓ | ✓ | An OpenAI API key with Realtime access and separate API billing. |

**Local vision.** Run `ollama pull qwen2.5vl:3b`, start Ollama, then select **Local vision · Ollama** and save. The model name is editable. Opensky sends text and images to `127.0.0.1:11434`. Use a locally installed model and disable cloud features in Ollama for offline use.

**ChatGPT.** Select **ChatGPT subscription · Codex**. Opensky recognizes your existing Codex session. If signed out, choose **Sign in with ChatGPT** or run `codex login`. No API key is required and Opensky never switches to API billing on a failed request. \*Voice requires a model with audio and image input. Speech is submitted after a short pause.

**Realtime.** Select **OpenAI API · Realtime**. Save a key using the OS key store or set `OPENAI_API_KEY` before launching. This mode streams microphone audio while listening and starts uploading the screen as speech begins. Set `OPENSKY_MODEL` to override the Realtime model.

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
| `npm run smoke` | Launch an isolated graphical test with synthetic screen data. |
| `npm run pack` | Build and inspect an unpacked app for this OS. |
| `npm run dist` | Create a distributable archive. |

See [CONTRIBUTING.md](CONTRIBUTING.md) for the code map, test conventions and fork checklist. Reports from different Linux desktops, screen scales and keyboard layouts are especially useful.

## License

[MIT](LICENSE) · Copyright 2026 Saad Kamal and Opensky contributors.

The app, drivers, tests and artwork sources are in this repository. No Opensky account or private backend is required. Third-party tools, models and hosted services have their own licenses and terms. Opensky is an independent project.
