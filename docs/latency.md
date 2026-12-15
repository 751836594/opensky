# How fast is Opensky?

In eight tests with Gemini Live, Opensky had its first action ready **0.91 to 1.58 seconds after the voice clip ended**. I used real API calls, a computer-generated voice and a simulated desktop. A real app still needs time to respond to the click or keystroke.

[Run the test](#run-it-yourself) · [Raw timings](#raw-timings) · [What Opensky streams](#what-opensky-streams) · [API costs](costs.md)

## Connecting and giving a command

I timed two things separately. **Setup** starts when Opensky opens the connection and ends when the provider confirms it’s ready. **Time after speech** starts when Opensky sends the last block of audio in the clip and ends when it has a valid desktop action ready to run.

| Route | Median setup | Median after speech | Range after speech | Correct labels |
| --- | ---: | ---: | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | 1.31 s | 0.91–1.58 s | 4/4 |
| Gemini 3.8 Live · OpenRouter | 3.47 s | 1.16 s | 1.13–1.35 s | 4/4 |

Google connected sooner in these runs. Once connected, the times overlapped. I wouldn’t rank the providers on four runs apiece, especially since each ran a different model. Your network, screenshot size and even where you pause in a sentence can change the result.

Keep the connection open and you skip the setup delay on your next command. Your mic and screen stay shared during the pause.

## Did it see the screen change?

I started with a blue screen and used the Mac’s built-in voice to generate a clip of this request.

> Display a label at the center of my screen. Set the label text to the background color you see now.

Halfway through the clip, the screen turned red. A model working from the first image would still see blue. **All eight actions used the word “red”.**

I ran [the test](../scripts/check-gemini.js) on December 15, 2026, on an Apple M3 Max Mac running macOS 27.2.1 and Node.js 22.23.5. Each run opened a fresh connection. The two 400 × 300 images were already in memory.

The timer stops as soon as Opensky hands the action to the simulated desktop. The test checks for a single label containing “red” and sends a result back. Both models replied again after that.

The time after speech includes detecting the end of the command, the remaining network and model work, delivery of the action request and Opensky’s checks. It excludes setup, the clip itself, microphone and screen capture, OS input, display refresh and the final reply. A full desktop screenshot can be much larger than the test images.

### Raw timings

All values are in milliseconds. I ran each model four times. Runs in the same row happened separately.

| Run | Google setup | Google first action | OpenRouter setup | OpenRouter first action |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1517 | 913 | 3422 | 1130 |
| 2 | 848 | 1577 | 4472 | 1126 |
| 3 | 680 | 1203 | 3520 | 1189 |
| 4 | 813 | 1419 | 2602 | 1350 |

Before the fourth run, I adjusted how Opensky sends images with typed requests and after actions. The table only includes spoken requests. In a separate connection check, OpenRouter returned HTTP 503 once. Opensky now retries that connection once before sending any input.

### The time it said “yellow”

I also tried a two-step task. The screen stayed blue until the model asked for its first label. Only then did it turn red. The next label should have said “red.” In one early run I got **yellow**.

I changed how Opensky reports the result of an action to Google. It now attaches the latest image directly to that result. On OpenRouter, it sends the image just before the result. Both models got blue, then red on the retest. I’d still keep an eye on every click, especially in a busy window.

The [offline tests](../test/gemini.test.js) also check that audio and video keep flowing while an action runs, that an idle screen update can’t trigger an action on its own and that cancelled tasks can’t send results later.

## How this relates to [Skydive](https://openai.com/index/meet-skydive/)

What interested me about [OpenAI’s demo](https://openai.com/index/meet-skydive/) was that the assistant keeps watching and listening as it works. Sometimes it can get started before you’ve even finished speaking.

When I ran these tests, I couldn’t find a public OpenAI API for the full [Skydive experience in ChatGPT](https://learn.chatgpt.com/docs/features/skydive). OpenAI’s [computer use guide](https://developers.openai.com/api/docs/guides/tools-computer-use) describes a sequence of screenshots and actions. [Astra’s video tool](https://developers.openai.com/api/docs/guides/tools-video-understanding) works with recorded video. When you sign in through Codex, Opensky sends a voice clip and a screenshot after you pause.

**Gemini Live can take audio and new screen images while an action is running.** The catch is the [one-frame-per-second video limit](https://aistudio.google.com/docs/live-api/capabilities#sending-video). If a menu opens just after a frame goes out, nearly a second can pass before the next capture. Then the image still has to reach the model. In all eight runs, the first action came after the clip ended.

[OpenAI’s published benchmark](https://openai.com/index/meet-skydive/) starts when new information appears and ends with a click. My clock starts at the end of speech and stops before any click. You can’t tell which app is faster from those two numbers.

## What Opensky streams

Both Gemini Live connections send microphone audio in 20 ms blocks. While listening, Opensky checks your primary screen about once a second and skips identical frames. It also takes fresh screenshots for typed requests and after a batch of actions. You have to speak or type to start a task. Opensky shows the reply as text in the bar.

- **Google AI Studio** uses the [Gemini Live WebSocket](https://aistudio.google.com/docs/live-api/capabilities) with 16 kHz PCM audio and JPEG frames. Gemini 4 Live uses its default fast mode with [non-blocking functions](https://aistudio.google.com/docs/live-api/tools#async-function-calling). Opensky runs desktop steps in order while streaming continues.
- **OpenRouter** uses [Gemini 3.8 Live](https://openrouter.ai/google/gemini-3.8-live) with 24 kHz PCM audio and images over a persistent WebSocket. This service is in alpha. The separate **OpenRouter API** option sends a completed voice clip.
- **Session recovery** on Google uses [context compression and session resumption](https://aistudio.google.com/docs/live-api/session-management). Opensky keeps the resumption handle in memory. When Google signals an upcoming disconnect, Opensky tries to renew the connection while idle. A disconnect can still end the session.

Press **Stop** in the bar or tray to end sharing. [Read the privacy notes](../SECURITY.md) before trying a live model.

## Where else does Opensky save time?

Opensky keeps the bar in memory and runs exact commands locally. For typed ChatGPT requests, it starts preparing Codex while you type. After a typed request, the model connection can stay open for 90 seconds.

OpenAI Realtime sends 20 ms chunks of microphone audio and uploads a screenshot when speech starts. Opensky checks for changes locally during speech and can send an updated view at the pause. Once a complete action request passes validation, Opensky can run it while the rest of the response is still arriving. A model can request up to eight actions in a batch before it sees the next screenshot.

## Run it yourself

Set `GEMINI_API_KEY` for Google or `OPENROUTER_API_KEY` for OpenRouter in your shell. Use a test key with a small spending limit. The script reads the key from your environment and makes billable API calls. It leaves your saved desktop keys alone.

Install the dependencies with `npm ci`, then pick a command.

| Provider | Run one test |
| --- | --- |
| Google AI Studio | `npm run test:gemini` |
| OpenRouter | `npm run test:gemini -- --openrouter` |

The spoken test uses `say` and `afconvert` on macOS. On other platforms, or with `--text`, the script sends a typed request and a red image. Report those timings separately.

To measure the app without an API call, run `npm run smoke` in a graphical session. It times a local `label` command from submission to the update of the Electron overlay, before the display refreshes.
