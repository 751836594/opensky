# How long until Opensky acts?

In a short test with a changing screen, **the first valid desktop action arrived about 1.2–1.3 seconds after speech ended**. We tested real Gemini Live endpoints with a simulated desktop. This measures the wait before Opensky can start acting. A real app still needs time to receive input and draw the result.

[How to reproduce this test](#run-it-yourself) · [How the live session works](#what-opensky-streams) · [API costs](costs.md)

## Two different waits

**Connection setup** happens when you start listening. **Speech to first action** starts when the last block of the spoken request has been submitted. Keeping a session open lets you give another command without paying the connection delay again. It also keeps sharing your microphone and screen until you stop.

| Route | Median setup | Median speech to first action | Observed action range | Correct first actions |
| --- | ---: | ---: | ---: | ---: |
| Gemini 4 Live · Google AI Studio | 0.83 s | 1.31 s | 0.91–1.58 s | 4/4 |
| Gemini 3.8 Live · OpenRouter | 3.47 s | 1.16 s | 1.13–1.35 s | 4/4 |

Google connected sooner in these runs. Once connected, both routes were close. The ranges overlap, the models differ, and four runs per route are too few to rank providers. Network distance, server load, prompt length, screen complexity and pauses in real speech can all change the result.

### What we tested

On December 15, 2026, we ran [the live test](../scripts/check-gemini.js) on an Apple M3 Max Mac with macOS 27.2.1 and Node 22.23.5. Each run opened a new connection. The test used macOS speech synthesis to say “Display a label at the center of my screen. Set the label text to the background color you see now.” A blue 400 × 300 image switched to red halfway through the clip. The model needed the newer image to answer correctly.

The timer stopped at the entry to a simulated desktop handler. The handler checked for one validated label action containing “red” and returned a result to the model. It never controlled a real window. Both routes also sent a follow-up after the simulated action.

**Included** in first-action latency are end-of-speech detection, the remaining network and model work, delivery of the function call, parsing and action validation. **Excluded** are connection setup, the duration of the spoken clip, physical microphone and desktop capture, OS input, display refresh and the final reply. The images were preloaded. Real desktop screenshots can be much larger.

### Raw observations

All times are milliseconds. The setup clock runs from opening the model connection until the provider acknowledges the session configuration. Each pair of columns is a separate set of four runs.

| Run | Google setup | Google first action | OpenRouter setup | OpenRouter first action |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1517 | 913 | 3422 | 1130 |
| 2 | 848 | 1577 | 4472 | 1126 |
| 3 | 680 | 1203 | 3520 | 1189 |
| 4 | 813 | 1419 | 2602 | 1350 |

These are the four spoken runs per route using the integrated client during development. We refined image delivery for typed prompts and post-action feedback before the fourth run. Separate connection probes and typed checks are outside this sample. One early OpenRouter connection attempt returned HTTP 503. Opensky now retries that handshake once, before sending any input.

### What a one-step test misses

We also simulated a second task. The first label had to identify a blue screen. Only **after the first call** did the screen turn red. The next call had to identify the new color. One early run reported yellow. We changed the direct Google route to attach the latest image to its tool result, keeping the observation paired with the action. OpenRouter sends the updated image before the function result. Both routes identified blue and then red on the retest. A passing example cannot guarantee visual accuracy on arbitrary desktops.

The [offline tests](../test/gemini.test.js) separately verify that frames and audio can be sent during an unfinished action, that idle frames cannot initiate a tool call, and that cancelled work cannot send late results.

## How this relates to [Skydive](https://openai.com/index/meet-skydive/)

Opensky takes inspiration from [OpenAI's Skydive](https://openai.com/index/meet-skydive/). OpenAI describes a desktop assistant that keeps receiving video and voice while it acts and can sometimes start the first step before you finish speaking.

As of the test date, we couldn't find a public OpenAI endpoint exposing that complete desktop session. OpenAI's [computer use guide](https://developers.openai.com/api/docs/guides/tools-computer-use) describes a loop with screenshots. [Astra's video tool](https://developers.openai.com/api/docs/guides/tools-video-understanding) inspects recorded video. Signing in with ChatGPT gives Opensky access to the models available through Codex. It doesn't give Opensky the [Skydive desktop runtime](https://learn.chatgpt.com/docs/features/skydive).

**Gemini Live solves the simultaneous input problem.** A model can receive speech and see a changing desktop during the same session, even while an action runs. The remaining question is how quickly it notices a change, decides and acts. Google limits live video to one frame per second. A change just after a sample can wait nearly a second for the next capture, plus capture and network time. Our tests observed the first call after speech ended. They don't establish that Opensky can reliably act mid-sentence.

OpenAI's [published Skydive speed test](https://openai.com/index/meet-skydive/) measures how quickly it can see new information and click. Our test starts at the end of speech and stops before a real click. The two results cannot be converted into a speed ratio.

## What Opensky streams

- **Google AI Studio** uses the [Gemini Live WebSocket](https://aistudio.google.com/docs/live-api/capabilities) with 16 kHz PCM audio and JPEG video. Gemini 4 Live uses its default fast mode with [non-blocking functions](https://aistudio.google.com/docs/live-api/tools#async-function-calling). Opensky keeps the media stream running during tools and executes desktop steps in order.
- **OpenRouter** uses the [Gemini 3.8 Live realtime route](https://openrouter.ai/google/gemini-3.8-live). It accepts 24 kHz PCM and image events on a persistent WebSocket. This route is in alpha. The regular OpenRouter chat connection still submits a completed clip.
- **Both Live routes** use 20 ms microphone blocks. Opensky samples the primary desktop about once a second while listening, skips byte-identical background frames, and also captures fresh views for typed commands and tool feedback. Proactive video actions are off. A typed or spoken turn is required for a desktop action. The bar displays transcripts of model replies without playing the generated voice.
- **Sessions and privacy.** Google supports [context compression and session resumption](https://aistudio.google.com/docs/live-api/session-management). Opensky keeps resumption state in memory and refreshes a direct connection when idle after Google's advance notice. A disconnect can still end a session. Use Stop to end sharing. [Read the privacy notes](../SECURITY.md) before using a live model.

## Run it yourself

Use a test key with a small spend limit. Set `GEMINI_API_KEY` for Google or `OPENROUTER_API_KEY` for OpenRouter in your shell environment. These commands make real API calls and may incur charges. They never read saved desktop-app keys.

```sh
npm ci
npm run test:gemini
npm run test:gemini -- --openrouter
```

macOS uses its local `say` and `afconvert` utilities. Elsewhere, or with `--text`, the script sends a typed request and a red image. Report typed results separately. To test local responsiveness without any provider, run `npm run smoke` in a graphical session. It measures submission of a built-in label command through the Electron overlay DOM. That measurement excludes network inference.
