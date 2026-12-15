const ChatCompletions = require("./chat-completions");
const { ready, transcribe } = require("./local-services");

const base = "https://ai-gateway.vercel.sh/v1";
async function gatewayModels(request = fetch) {
  const response = await request(base + "/models", {
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("Vercel AI Gateway model list unavailable.");
  const { data } = await response.json();
  return data
    .filter(
      (m) =>
        m.type === "language" &&
        m.modalities?.input?.includes("image") &&
        m.modalities?.output?.includes("text") &&
        (m.supported_parameters?.includes("tools") ??
          m.tags?.includes("tool-use")) &&
        !/(?:-|:|\/)batch$/.test(m.id),
    )
    .map(({ id }) => ({ id }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

class WhisperGateway extends ChatCompletions {
  static rate = 16000;

  // Set the pause used to detect the end of a spoken command.
  constructor(...args) {
    super(...args);
    this.speech.pauseBlocks = 13;
  }
  // Verify that the local Whisper service is ready for voice commands.
  voiceReady() {
    return ready("whisper", this.request);
  }
  // Send the audio clip to local Whisper with the current language and cancellation signal.
  transcribe(audio, signal) {
    return transcribe(audio, this.request, signal, this.language);
  }
}
class Vercel extends WhisperGateway {
  static label = "Vercel AI Gateway";
  static endpoint = base + "/chat/completions";
}

class CustomGateway extends WhisperGateway {
  static label = "OpenAI-compatible API";
}

module.exports = { Vercel, CustomGateway, gatewayModels };
