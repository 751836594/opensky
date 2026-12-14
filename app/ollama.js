const { validate, tool } = require("./commands");
const { instructions } = require("./realtime");

const format = {
  type: "object",
  properties: {
    answer: {
      type: "string",
      description: "Brief final answer. Empty while acting.",
    },
    steps: { ...tool.parameters.properties.steps, minItems: 0 },
  },
  required: ["answer", "steps"],
  additionalProperties: false,
};

class Ollama {
  constructor(_, callbacks, request = fetch) {
    Object.assign(this, callbacks);
    this.request = request;
    this.history = [];
  }
  async ask(text) {
    const round = new AbortController();
    this.round = round;
    const messages = [
      {
        role: "system",
        content:
          instructions +
          " Return JSON. For actions put desktop steps in steps. When finished use an empty steps array and fill answer. Preferences: " +
          this.preferences,
      },
      ...this.history,
    ];
    try {
      for (let i = 0; i < 20; i++) {
        this.arm();
        this.status("Looking…");
        const frame = await this.frame();
        if (round.signal.aborted) return;
        messages.push({
          role: "user",
          content: i
            ? "Here is the updated screen. Continue only if needed."
            : text,
          images: [frame.split(",")[1]],
        });
        this.status("Thinking locally…");
        const response = await this.request("http://127.0.0.1:11434/api/chat", {
          method: "POST",
          redirect: "error",
          signal: AbortSignal.any([round.signal, AbortSignal.timeout(120000)]),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: this.model,
            stream: false,
            format,
            messages,
            options: { temperature: 0 },
          }),
        });
        if (!response.ok)
          throw Error(
            "Ollama returned " +
              response.status +
              ". Check the installed vision model in Settings.",
          );
        const { message } = await response.json();
        if (round.signal.aborted) return;
        const { answer, steps } = JSON.parse(message.content);
        if (!Array.isArray(steps) || typeof answer !== "string")
          throw Error("Invalid model response.");
        if (!steps.length) {
          this.history = [
            ...this.history,
            { role: "user", content: text },
            { role: "assistant", content: answer },
          ].slice(-8);
          this.done(answer || "Done");
          return;
        }
        delete messages.at(-1).images;
        messages.push({ role: "assistant", content: message.content });
        const result = await this.act(validate(steps));
        if (round.signal.aborted) return;
        if (result) messages.push({ role: "user", content: result });
      }
      throw Error("Paused after 20 steps. Ask to continue.");
    } catch (e) {
      if (!round.signal.aborted)
        this.fail(
          e.message === "fetch failed"
            ? "Start Ollama on localhost:11434 and try again."
            : e.message,
        );
    }
  }
  interrupt() {
    this.round?.abort();
    this.cancel();
  }
  close() {
    this.round?.abort();
    this.history = [];
  }
  fail(message) {
    this.close();
    this.error(message);
  }
}
module.exports = Ollama;
