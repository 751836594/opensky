# Security and privacy

Report vulnerabilities through [GitHub private vulnerability reporting](https://github.com/saadkamal/opensky/security/advisories/new). Include the affected version, environment, minimal reproduction with synthetic data, and expected impact. Do not post keys, audio, personal screenshots, or exploit details in public issues. The latest release is the supported line.

## Trust boundaries

Opensky can operate applications with your desktop permissions. Screen content can contain malicious instructions. A model can misunderstand a request or act on the wrong window. Confirmation for sensitive actions is requested in the model instructions and is not enforced by the operating system. Supervise actions, keep sensitive windows closed, and use a separate low-risk desktop for testing. Stop cancels future actions but cannot undo input already delivered.

- Local commands run without a model. Screenshots overwrite the clipboard and screen recordings are saved as local files. Clipboard managers and sync services may retain copies.
- ChatGPT mode uses a local Codex process with an ephemeral thread and a desktop tool. Requests, selected screen images and voice clips go to the signed-in service. Codex manages its own login and may have local logging or policies.
- API mode sends audio while listening, plus selected frames and prompts, to OpenAI. Stored keys use Electron safeStorage. On Linux, Opensky refuses to save a key with the basic_text backend. Environment variables are an alternative. Custom instructions and connection preferences are stored in plain text under Electron's user data directory.
- OpenRouter mode sends text, images and optional voice clips to OpenRouter and its upstream providers. The model list uses OpenRouter’s public catalog. OpenAI and OpenRouter keys occupy separate slots in the OS-encrypted preferences.
- Automatic listening is opt-in. With it enabled, the microphone starts when you open Opensky. Use Stop from the tray even when the bar is temporarily hidden. Turn off automatic listening under Permissions to prevent it on the next launch.
- Ollama requests go to the loopback interface. Use a trusted local installation with cloud features disabled. Check the license and behavior of the model you choose.
- On Hyprland, grim can capture a display without a portal prompt. Input utilities run as the current user. Never start Opensky as root or disable the Chromium sandbox to fix a launch failure.

Use the stop button or tray menu. On Omarchy set up the dedicated [stop binding](docs/linux.md) before testing. See the [license](LICENSE) for warranty terms.
