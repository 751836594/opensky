# Contributing to Opensky

A small, reproducible improvement is welcome. Start with a fork, clone it, then use Node.js 24 and npm.

```sh
npm ci
npm run check
npm run smoke
npm start
```

The smoke test opens real windows in an isolated profile. It uses a synthetic video stream and does not call a model. Run it in a graphical session. On a Linux CI host use `xvfb-run -a npm run smoke`. The optional `npm run test:chatgpt` sends a fixed question and the bundled icon using your signed-in Codex account. That test consumes plan usage.

## Find your way around

| Area | Start here |
| --- | --- |
| Command recognition, tool contract and batch validation | [commands.js](app/commands.js) |
| Window lifecycle, interruption and action execution | [main.js](app/main.js) |
| Desktop drivers | [native.js](app/native.js) and [linux.js](app/linux.js) |
| Renderer and trusted bridge | [bar.js](app/bar.js) and [preload.js](app/preload.js) |
| Audio and speech boundaries | [audio.js](app/audio.js) and [speech.js](app/speech.js) |
| Model sessions | [codex.js](app/codex.js), [realtime.js](app/realtime.js) and [ollama.js](app/ollama.js), [openrouter.js](app/openrouter.js) |
| Setup and provider selection | [setup.js](app/setup.js), [providers.js](app/providers.js) and [permissions.js](app/permissions.js) |
| Icons and banner | Edit the SVG files, then run `npm run assets` |

## Before opening a pull request

- Keep local commands independent of model latency. For performance claims, give the machine, sample count, cold or warm state and exactly what was timed.
- Validate the whole action batch before touching the desktop. Recheck cancellation after asynchronous work. Never pass a model-generated command to a shell.
- Keep credentials in the main process. Use synthetic frames, fake transports and harmless text fixtures in tests.
- Run `npx prettier --write app scripts test package.json` and `npm run check`. For a packaging change, also run `npm run pack` and inspect the unpacked app.
- Describe the OS, what you verified, and any limitations. Flag new dependencies, permissions and network destinations.

## Build archives

Run `npm run dist -- --publish never` on the target OS and architecture. Linux x64 has a shortcut, `npm run dist:linux`. Use native hosts for release builds so npm installs the right optional Koffi binary. The post-pack check rejects unexpected top-level files and missing native binaries on macOS and Windows. Keep signing credentials out of the repository. Forks should change the application ID, repository metadata and branding before distributing their own builds.

Contributions are accepted under the [MIT license](LICENSE).
