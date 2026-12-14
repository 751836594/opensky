# What does an hour of Opensky cost?

**Plan around $1.33 per hour on OpenAI Realtime, $0.22 on Realtime mini, $0.30 on OpenRouter with Gemini 3.5 Flash or $0.63 for ten minutes of Gemini Live sharing** for the regular voice workload below. These are modeled USD costs using published rates checked on **December 15, 2026**, not a measured invoice or a spending cap.

The app has no hourly fee. A window sitting open is different from a user issuing commands. OpenAI Realtime streams microphone audio while listening. Gemini Live streams mic audio and changing screen images even during pauses. ChatGPT and standard OpenRouter chat send clips after a pause. Background speech can trigger requests, so stop listening when you step away.

| Activity | Spoken requests per hour | Speech per request | Model responses per request | Requests before stopping voice |
| --- | ---: | ---: | ---: | ---: |
| Light · occasional questions | 10 | 4 seconds | 1 | 1 |
| Regular · one action and a check | 30 | 6 seconds | 2 | 3 |
| Heavy · several desktop steps | 60 | 8 seconds | 3 | 5 |

## Estimated usage charges

| Activity | Connection | 1 hour | 5 hours | 8 hours |
| --- | --- | ---: | ---: | ---: |
| Light | OpenAI Realtime | $0.19 | $0.95 | $1.52 |
| Light | OpenAI Realtime mini | $0.03 | $0.15 | $0.25 |
| Light | OpenRouter · Gemini 3.5 Flash | $0.05 | $0.23 | $0.36 |
| Light | Gemini Live · 20 s per request | $0.06 | $0.29 | $0.47 |
| Regular | OpenAI Realtime | $1.33 | $6.63 | $10.61 |
| Regular | OpenAI Realtime mini | $0.22 | $1.10 | $1.76 |
| Regular | OpenRouter · Gemini 3.5 Flash | $0.30 | $1.52 | $2.43 |
| Regular | Gemini Live · 20 s per request | $0.63 | $3.15 | $5.04 |
| Heavy | OpenAI Realtime | $5.94 | $29.68 | $47.50 |
| Heavy | OpenAI Realtime mini | $1.00 | $5.01 | $8.01 |
| Heavy | OpenRouter · Gemini 3.5 Flash | $1.00 | $5.01 | $8.02 |
| Heavy | Gemini Live · 20 s per request | $2.90 | $14.49 | $23.18 |
| Regular | Gemini Live · 60 min per hour | $3.08 | $15.39 | $24.63 |

Totals use unrounded hourly values. Five and eight hours repeat the same activity pattern and session breaks. These are not estimates for a single uninterrupted eight-hour conversation. Long-running sessions can cost substantially more as the same history is processed again.

- **Built-in commands** have $0 model charges for any duration. Opening the calculator or taking a local screenshot does not require a model.
- **Local Ollama** has $0 hosted inference charges when using a local model without cloud features. Hardware, electricity and model downloads are excluded.
- **ChatGPT via Codex** draws from your [plan allowance](https://developers.openai.com/codex/pricing/). Within that allowance there is no separate API charge. Fast and Ultrafast can use more of your allowance. The subscription price and any extra credits are separate. Model access and usage limits vary, so an hourly conversion would be misleading.

## What changes with Gemini Live?

For the regular workload, sharing for 20 seconds around each request adds up to **10 minutes per hour**. Leaving Live running between the same 30 commands makes that **60 minutes per hour**. Both examples assume you stop and restart after every three requests. The longer example models ten six-minute sessions where supported. An uninterrupted session can cost more as its history grows.

The calculator uses the same published token rates for [Gemini 4 Live on Google AI Studio](https://aistudio.google.com/docs/models/gemini-4-live#pricing) and [Gemini 3.8 Live on OpenRouter](https://openrouter.ai/google/gemini-3.8-live). The services can tokenize images and manage history differently. The estimates use paid rates even where free quota is available.

- We allow 25 audio input tokens per second for the full sharing time and one changed frame every two seconds at 258 tokens per frame. Opensky skips identical background frames. Video, scrolling and other motion can push uploads toward one per second. Each action batch adds one feedback image.
- Live generates audio even though the app displays the transcript. We allow two seconds of speech per command plus 100 output text tokens per response for tool arguments, reasoning and transcripts.
- We model [reprocessing the session context](https://docs.cloud.google.com/gemini/platform/models/live-api/best-practices) on every response, including instructions, earlier frames, audio and tool feedback. These are planning assumptions. Compare your actual provider usage before enabling automatic listening.

## Published rates used

All figures below are USD per **one million tokens**. Gemini Live audio output costs $12 per million tokens. The other examples use text and tool output only.

| Model | Text input | Image input | Audio input | Text output |
| --- | ---: | ---: | ---: | ---: |
| [OpenAI GPT-Realtime-2.1](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) | $4.00 | $5.00 | $32.00 | $24.00 |
| [OpenAI GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) | $0.60 | $0.80 | $10.00 | $2.40 |
| [Gemini 4 Live](https://aistudio.google.com/docs/models/gemini-4-live#pricing) and [Gemini 3.8 Live via OpenRouter](https://openrouter.ai/google/gemini-3.8-live) | $0.75 | $1.00 | $3.00 | $4.50 |
| [Google Gemini 3.5 Flash via OpenRouter](https://openrouter.ai/google/gemini-3.5-flash) | $1.50 | $1.50 | $3.00 | $9.00 |

The standard OpenRouter chat figures use the [live model catalog](https://openrouter.ai/api/v1/models) entry for `google/gemini-3.5-flash`, including its separate audio rate. The catalog reports prices per token. These estimates exclude taxes, credit purchase fees, optional services, retries and any external tool charges. Changing model, route or pricing tier changes the result.

## Where the tokens go

- **Instructions and output.** We budget 1,000 text tokens for the system prompt and tool definitions, 20 per request, 80 for tool feedback and 100 generated tokens per response, including any billed reasoning. Lengthy answers and large tool arguments cost more.
- **Screens.** We assume 1,100 image tokens for OpenAI and 1,120 for Gemini 3.5 Flash per frame. These are planning assumptions for typical desktop images downscaled to at most 1,440 pixels on the longest side. Actual counts vary by aspect ratio, model and image detail.
- **Audio.** We budget 0.6 seconds of padding per utterance, [10 input tokens per second for Realtime](https://developers.openai.com/api/docs/guides/realtime-costs) and [32 for Gemini 3.5 Flash](https://ai.google.dev/gemini-api/docs/tokens). We model detected speech only, with no false triggers.
- **Realtime history.** We budget an opening image and a changed screen at the pause. Unchanged views can save an upload. Each follow-up adds another frame. Prior context is counted on each response, with a modeled 75% cache hit rate on repeated input. Cached text and audio cost $0.40 per million, images $0.50. Mini cached text, audio and images cost $0.06, $0.30 and $0.08 respectively. With no cache hits the regular full-size case rises to **$2.55 per hour**.
- **OpenRouter chat history.** The app resends the voice clip across tool turns with the most recent image, the tool results and up to four earlier exchanges. We assume no cache discount. A regular first request sends two frames across two responses and about 424 audio tokens in total.

## Recalculate for your workflow

Run `npm run costs` to reproduce the table with the [calculator](../scripts/costs.js). Change the rates, request count, utterance duration, rounds or session length to model a different workflow. The calculator requires only Node.js and makes no network requests.

For a personal estimate, run a representative 15-minute session with a dedicated provider key, stop listening, and check the [OpenAI usage dashboard](https://platform.openai.com/usage) or [OpenRouter activity](https://openrouter.ai/activity). Multiply the recorded charge by four for an hour at that pace. Include idle periods and realistic session breaks in the sample.
