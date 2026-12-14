const $ = (id) => document.getElementById(id);
const input = $("prompt");
let voice = false,
  busy = false,
  stream,
  context,
  recorder,
  display,
  opening,
  remove = false,
  version = 0;
const video = document.createElement("video");
video.muted = true;
new ResizeObserver(() =>
  sky.send("resize", document.querySelector("main").offsetHeight + 32),
).observe(document.querySelector("main"));
function refresh() {
  const text = !!input.value.trim();
  $("go").classList.toggle("text", text);
  $("go").classList.toggle("voice", voice);
  $("go").title = text ? "Run command" : voice ? "End voice" : "Start voice";
  $("go").setAttribute("aria-label", $("go").title);
  $("stop").hidden = !busy && !voice;
}
function status(text) {
  $("response").hidden = !text;
  $("answer").textContent = text;
  $("answer").scrollTop = $("answer").scrollHeight;
}
function fail(e) {
  status(
    e.message.replace(/^Error invoking remote method '[^']+': Error: /, ""),
  );
}
input.oninput = () => {
  refresh();
  if (input.value.length === 1 && $("settings").hidden) sky.send("warm");
};
$("dismiss").onclick = () => status("");
$("back").onclick = () => {
  $("settings").hidden = true;
  $("key").value = "";
  input.focus();
};
$("gear").onclick = async () => {
  if (!$("settings").hidden) return $("back").click();
  sky.send("stop");
  const prefs = await sky.invoke("settings");
  remove = false;
  $("settings").hidden = false;
  $("shortcut").textContent = prefs.shortcut;
  $("provider").value = prefs.provider;
  $("model").value = prefs.model;
  updateProvider();
  $("key").disabled = prefs.env;
  $("key").placeholder = prefs.env
    ? "Using OPENAI_API_KEY"
    : prefs.key
      ? "••••••••••••••••"
      : "sk-…";
  $("remove").hidden = !prefs.key || prefs.env;
  $("preferences").value = prefs.preferences;
  $("slow").checked = prefs.slow;
  for (const id of ["access", "screen"]) {
    $(id).hidden = prefs[id];
    $(id).onclick = () => sky.send("permission", id);
  }
};
let checking = 0;
async function updateProvider(login = false) {
  const id = ++checking;
  const plan = $("provider").value === "chatgpt";
  $("plan").hidden = !plan;
  $("api").hidden = $("provider").value !== "api";
  $("local").hidden = $("provider").value !== "ollama";
  if (!plan) return;
  $("login").hidden = true;
  $("account").textContent = login
    ? "Finish signing in in your browser…"
    : "Checking Codex…";
  try {
    const connected = await sky.invoke("account", login);
    if (id !== checking) return;
    $("account").textContent = connected
      ? "Connected to ChatGPT"
      : "Signed out";
    $("login").hidden = connected;
  } catch (e) {
    if (id !== checking) return;
    $("account").textContent = e.message.replace(
      /^Error invoking remote method '[^']+': Error: /,
      "",
    );
    $("login").hidden = false;
  }
}
$("provider").onchange = () => updateProvider();
$("login").onclick = () => updateProvider(true);
$("remove").onclick = () => {
  remove = true;
  $("key").placeholder = "sk-…";
  $("remove").hidden = true;
};
$("settings").onsubmit = async (e) => {
  e.preventDefault();
  try {
    await sky.invoke("save", {
      provider: $("provider").value,
      model: $("model").value.trim(),
      key: $("provider").value === "api" ? $("key").value.trim() : "",
      preferences: $("preferences").value,
      slow: $("slow").checked,
      remove,
    });
    $("back").click();
  } catch (e) {
    fail(e);
  }
};
function release() {
  version++;
  if (recorder?.state === "recording") recorder.stop();
  display?.getTracks().forEach((t) => t.stop());
  display = null;
  video.srcObject = null;
  opening = null;
}
function reset() {
  release();
  context?.close();
  context = null;
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  voice = busy = false;
  refresh();
}
async function startVoice() {
  const v = version;
  const session = await sky.invoke("voice");
  if (v !== version || !session) return;
  voice = true;
  refresh();
  const mic = await navigator.mediaDevices.getUserMedia({
    audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true },
  });
  if (v !== version) {
    mic.getTracks().forEach((t) => t.stop());
    return;
  }
  stream = mic;
  context = new AudioContext({ sampleRate: 24000 });
  await context.audioWorklet.addModule("audio.js");
  if (v !== version) return;
  const processor = new AudioWorkletNode(context, "pcm");
  processor.port.onmessage = (e) => {
    if (voice) sky.send("audio", e.data);
  };
  context
    .createMediaStreamSource(stream)
    .connect(processor)
    .connect(context.destination);
  await context.resume();
  if (session.capture) await capture();
}
$("command").onsubmit = async (e) => {
  e.preventDefault();
  $("settings").hidden = true;
  $("key").value = "";
  if (input.value.trim()) {
    sky.send("command", input.value);
    input.value = "";
    refresh();
  } else if (voice) sky.send("stop");
  else
    try {
      await startVoice();
    } catch (e) {
      sky.send("stop");
      setTimeout(() => fail(e), 60);
    }
};
$("stop").onclick = () => sky.send("stop");
document.onkeydown = (e) => {
  if (e.key === "Escape") {
    if (!$("settings").hidden) $("back").click();
    else sky.send("hide");
  }
};
function capture() {
  if (opening) return opening;
  const v = version;
  opening = (async () => {
    const s = await navigator.mediaDevices.getDisplayMedia({
      video: { frameRate: 24 },
      audio: false,
    });
    if (v !== version) {
      s.getTracks().forEach((t) => t.stop());
      throw Error("Cancelled");
    }
    display = s;
    s.getVideoTracks()[0].onended = () => sky.send("stop");
    video.srcObject = s;
    await video.play();
  })();
  return opening;
}
async function media(kind, arg) {
  await capture();
  if (kind === "record") {
    const parts = [];
    const blob = await new Promise((resolve, reject) => {
      recorder = new MediaRecorder(display, { mimeType: "video/webm" });
      const current = recorder;
      current.ondataavailable = (e) => parts.push(e.data);
      current.onerror = () => reject(Error("Recording failed"));
      current.onstop = () => resolve(new Blob(parts));
      current.start();
      setTimeout(() => {
        if (current.state === "recording") current.stop();
      }, arg * 1000);
    });
    return blob.arrayBuffer();
  }
  const { videoWidth: w, videoHeight: h } = video;
  const c = document.createElement("canvas");
  const r = kind === "crop" ? arg : { x: 0, y: 0, w: 1000, h: 1000 };
  const scale = kind === "crop" ? 1 : Math.min(1, 1440 / Math.max(w, h));
  c.width = Math.max(1, Math.round(((w * r.w) / 1000) * scale));
  c.height = Math.max(1, Math.round(((h * r.h) / 1000) * scale));
  c.getContext("2d").drawImage(
    video,
    (w * r.x) / 1000,
    (h * r.y) / 1000,
    (w * r.w) / 1000,
    (h * r.h) / 1000,
    0,
    0,
    c.width,
    c.height,
  );
  return kind === "crop" ? c.toDataURL() : c.toDataURL("image/jpeg", 0.78);
}
sky.on("ui", async (name, data) => {
  switch (name) {
    case "setup":
      input.value = data;
      refresh();
      if ($("settings").hidden) $("gear").click();
      break;
    case "focus":
      input.focus();
      break;
    case "status":
      status(data);
      break;
    case "busy":
      busy = data;
      refresh();
      break;
    case "reset":
      reset();
      break;
    case "release":
      release();
      break;
    case "cancel":
      if (recorder?.state === "recording") recorder.stop();
      break;
    case "media":
      try {
        sky.send("result", data.id, await media(data.kind, data.arg));
      } catch (e) {
        sky.send("result", data.id, null, e.message);
      }
  }
});
input.focus();
