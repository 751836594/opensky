const { Speech } = require("./speech");
const { instructions } = require("./realtime");
const { tool, validate } = require("./commands");
const { routerModels } = require("./providers");

async function catalog(request = fetch) {
  const response = await request("https://openrouter.ai/api/v1/models", {
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("OpenRouter model list unavailable.");
  return routerModels((await response.json()).data);
}

class OpenRouter {
  constructor(key, callbacks, request = fetch) {
    Object.assign(this, callbacks);
    this.key = key;
    this.request = request;
    this.history = [];
    this.speech = new Speech(
      () => {
        this.interrupt();
        this.status("Listening…");
      },
      (audio) => this.ask(null, audio),
      this.prepare,
    );
  }
  async voiceReady() {
    if (!this.audioEnabled)
      throw Error("Choose an OpenRouter model with audio input in Settings.");
  }
  audio(data) {
    this.speech.push(data);
  }
  async ask(text, audio) {
    const turn = new AbortController();
    this.turn = turn;
    const messages = [
      { role: "system", content: instructions + "\n" + this.preferences },
      ...this.history,
    ];
    const prompt = audio
      ? {
          type: "input_audio",
          input_audio: { format: "wav", data: audio.split(",")[1] },
        }
      : { type: "text", text };
    try {
      for (let i = 0; i < 20; i++) {
        this.arm();
        this.status("Looking…");
        const url = await this.frame();
        if (turn.signal.aborted) return;
        const content = [
          i
            ? { type: "text", text: "Updated screen after your actions." }
            : prompt,
          { type: "image_url", image_url: { url } },
        ];
        messages.push({ role: "user", content });
        this.status("Thinking…");
        const res = await this.request(
          "https://openrouter.ai/api/v1/chat/completions",
          {
            method: "POST",
            redirect: "error",
            signal: AbortSignal.any([turn.signal, AbortSignal.timeout(90000)]),
            headers: {
              Authorization: "Bearer " + this.key,
              "Content-Type": "application/json",
              "X-Title": "Opensky",
            },
            body: JSON.stringify({
              model: this.model,
              messages,
              tools: [
                {
                  type: "function",
                  function: {
                    name: tool.name,
                    description: tool.description,
                    parameters: tool.parameters,
                  },
                },
              ],
              ...(this.model === "google/gemini-3.5-flash"
                ? { reasoning: { effort: "low" } }
                : {}),
            }),
          },
        );
        if (!res.ok)
          throw Error(
            {
              401: "Check your OpenRouter API key.",
              402: "OpenRouter needs more credits.",
              429: "OpenRouter rate limit reached. Try again shortly.",
            }[res.status] ||
              "OpenRouter returned " +
                res.status +
                ". Check model availability.",
          );
        const message = (await res.json()).choices?.[0]?.message;
        if (turn.signal.aborted) return;
        if (!message) throw Error("No response from OpenRouter.");
        if (!message.tool_calls?.length) {
          if (typeof message.content !== "string" || !message.content.trim())
            throw Error("No answer from this model.");
          this.history = [
            ...this.history,
            { role: "user", content: text || "Previous spoken request" },
            { role: "assistant", content: message.content },
          ].slice(-8);
          this.done(message.content);
          return;
        }
        if (
          message.tool_calls.length !== 1 ||
          message.tool_calls[0].function.name !== tool.name
        )
          throw Error("Unsupported tool request.");
        const call = message.tool_calls[0];
        const result = await this.act(
          validate(JSON.parse(call.function.arguments).steps),
        );
        if (turn.signal.aborted) return;
        content.pop();
        messages.push(message, {
          role: "tool",
          tool_call_id: call.id,
          content: result || "Executed",
        });
      }
      throw Error("Paused after 20 steps.");
    } catch (e) {
      if (!turn.signal.aborted) this.fail(e.message);
    }
  }
  interrupt() {
    this.turn?.abort();
    this.speech.reset();
    this.cancel();
  }
  close() {
    this.turn?.abort();
    this.speech.reset();
    this.history = [];
  }
  fail(message) {
    this.close();
    this.error(message);
  }
}
module.exports = { OpenRouter, catalog };
