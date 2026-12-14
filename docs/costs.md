# What does an hour of Opensky cost?

**Plan around $1.33 per hour on OpenAI Realtime, $0.22 on Realtime mini or $0.30 on OpenRouter** for the regular voice workload below. These are modeled USD costs using published rates checked on **December 15, 2026**, not a measured invoice or a spending cap.

The app has no hourly fee. A window sitting open is different from a user issuing commands. OpenAI Realtime streams microphone audio while listening. ChatGPT and OpenRouter send clips after a pause. Background speech can trigger requests, so stop listening when you step away.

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
| Light | OpenRouter | $0.05 | $0.23 | $0.36 |
| Regular | OpenAI Realtime | $1.33 | $6.63 | $10.61 |
| Regular | OpenAI Realtime mini | $0.22 | $1.10 | $1.76 |
| Regular | OpenRouter | $0.30 | $1.52 | $2.43 |
| Heavy | OpenAI Realtime | $5.94 | $29.68 | $47.50 |
| Heavy | OpenAI Realtime mini | $1.00 | $5.01 | $8.01 |
| Heavy | OpenRouter | $1.00 | $5.01 | $8.02 |

Totals use unrounded hourly values. Five and eight hours repeat the same activity pattern and session breaks. These are not estimates for a single uninterrupted eight-hour conversation. Long-running sessions can cost substantially more as the same history is processed again.

- **Built-in commands** have $0 model charges for any duration. Opening the calculator or taking a local screenshot does not require a model.
- **Local Ollama** has $0 hosted inference charges when using a local model without cloud features. Hardware, electricity and model downloads are excluded.
- **ChatGPT via Codex** draws from your [plan allowance](https://developers.openai.com/codex/pricing/). Within that allowance there is no separate API charge. Fast and Ultrafast can use more of your allowance. The subscription price and any extra credits are separate. Model access and usage limits vary, so an hourly conversion would be misleading.

## Published rates used

All figures below are USD per **one million tokens**. Opensky replies with text and desktop actions, so no synthesized speech is included.

| Model | Text input | Image input | Audio input | Text output |
| --- | ---: | ---: | ---: | ---: |
| [OpenAI GPT-Realtime-2.1](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) | $4.00 | $5.00 | $32.00 | $24.00 |
| [OpenAI GPT-Realtime-2.1 mini](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini) | $0.60 | $0.80 | $10.00 | $2.40 |
| [Google Gemini 3.5 Flash via OpenRouter](https://openrouter.ai/google/gemini-3.5-flash) | $1.50 | $1.50 | $3.00 | $9.00 |

The OpenRouter figures use the [live model catalog](https://openrouter.ai/api/v1/models) entry for `google/gemini-3.5-flash`, including its separate audio rate. The catalog reports prices per token. These estimates exclude taxes, credit purchase fees, optional services, retries and any external tool charges. Changing model, route or pricing tier changes the result.

## Where the tokens go

- **Instructions and output.** We budget 1,000 text tokens for the system prompt and tool definitions, 20 per request, 80 for tool feedback and 100 generated tokens per response, including any billed reasoning. Lengthy answers and large tool arguments cost more.
- **Screens.** We assume 1,100 image tokens for OpenAI and 1,120 for Gemini per frame. These are planning assumptions for typical desktop images downscaled to at most 1,440 pixels on the longest side. Actual counts vary by aspect ratio, model and image detail.
- **Audio.** We budget 0.6 seconds of padding per utterance, [10 input tokens per second for Realtime](https://developers.openai.com/api/docs/guides/realtime-costs) and [32 for Gemini](https://ai.google.dev/gemini-api/docs/tokens). We model detected speech only, with no false triggers.
- **Realtime history.** We budget an opening image and a changed screen at the pause. Unchanged views can save an upload. Each follow-up adds another frame. Prior context is counted on each response, with a modeled 75% cache hit rate on repeated input. Cached text and audio cost $0.40 per million, images $0.50. Mini cached text, audio and images cost $0.06, $0.30 and $0.08 respectively. With no cache hits the regular full-size case rises to **$2.55 per hour**.
- **OpenRouter history.** The app resends the voice clip across tool turns with the most recent image, the tool results and up to four earlier exchanges. We assume no cache discount. A regular first request sends two frames across two responses and about 424 audio tokens in total.

## Recalculate for your workflow

Run `npm run costs` to reproduce the table with the [calculator](../scripts/costs.js). Change the rates, request count, utterance duration, rounds or session length to model a different workflow. The calculator requires only Node.js and makes no network requests.

For a personal estimate, run a representative 15-minute session with a dedicated provider key, stop listening, and check the [OpenAI usage dashboard](https://platform.openai.com/usage) or [OpenRouter activity](https://openrouter.ai/activity). Multiply the recorded charge by four for an hour at that pace. Include idle periods and realistic session breaks in the sample.
