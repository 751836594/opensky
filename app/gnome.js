// GNOME Wayland only lets an app see the screen or send input through the
// desktop portal. One helper holds that session, so the person approves once.
const { spawn: start } = require("node:child_process");
const path = require("node:path");

const SILENT = 90000;
const symbols = {
  enter: 0xff0d,
  tab: 0xff09,
  backspace: 0xff08,
  space: 0x20,
  escape: 0xff1b,
  delete: 0xffff,
  home: 0xff50,
  end: 0xff57,
  left: 0xff51,
  up: 0xff52,
  right: 0xff53,
  down: 0xff54,
  pageup: 0xff55,
  pagedown: 0xff56,
  ctrl: 0xffe3,
  primary: 0xffe3,
  shift: 0xffe1,
  alt: 0xffe9,
  meta: 0xffeb,
};

function isGnomeWayland(env) {
  return Boolean(
    env.WAYLAND_DISPLAY &&
    !env.HYPRLAND_INSTANCE_SIGNATURE &&
    (env.XDG_CURRENT_DESKTOP || "").split(":").includes("GNOME"),
  );
}

class Portal {
  constructor({ spawn = start, silent = SILENT } = {}) {
    this.spawn = spawn;
    this.silent = silent;
    this.requests = new Map();
    this.id = 0;
    this.touched = false;
    // Replaced by the app so a later launch can skip the GNOME dialog.
    this.token = { load: () => null, save: () => {} };
  }
  open() {
    return (this.opening ||= this.connect().catch((e) => {
      this.close();
      throw e;
    }));
  }
  async connect() {
    const env = { ...process.env };
    // An AppImage sets these for Electron. They can break the system Python.
    for (const name of ["LD_LIBRARY_PATH", "LD_PRELOAD"]) delete env[name];
    const file = path
      .join(__dirname, "gnome-portal.py")
      .replace("app.asar" + path.sep, "app.asar.unpacked" + path.sep);
    const child = (this.child = this.spawn("/usr/bin/python3", ["-I", file], {
      env,
      stdio: ["pipe", "pipe", "pipe"],
    }));
    let problem = "",
      data = Buffer.alloc(0),
      chunks = [],
      size = 0,
      header;
    const ended = (message) => {
      if (this.child === child) this.close(message);
    };
    child.stderr.on("data", (text) => {
      problem = (problem + text).slice(-2000);
    });
    child.stdin.on("error", () => {});
    child.on("error", () =>
      ended("Install python3 to control GNOME on Wayland."),
    );
    child.on("close", () =>
      ended(
        /No module named|Namespace .* not available|no element/.test(problem)
          ? "Install python3-gi, gir1.2-gst-plugins-base-1.0 and gstreamer1.0-pipewire."
          : "GNOME screen sharing ended.",
      ),
    );
    child.stdout.on("data", (chunk) => {
      // Frames are several megabytes. Join them once, when they are complete.
      chunks.push(chunk);
      size += chunk.length;
      for (;;) {
        if (header) {
          if (size < header.bytes) return;
          data = Buffer.concat(chunks);
          const image = data.subarray(0, header.bytes);
          chunks = [data.subarray(header.bytes)];
          size -= header.bytes;
          this.settle(header, image);
          header = null;
        } else {
          data = Buffer.concat(chunks);
          const end = data.indexOf(10);
          if (end < 0) {
            chunks = [data];
            return;
          }
          const message = JSON.parse(data.subarray(0, end));
          chunks = [data.subarray(end + 1)];
          size = chunks[0].length;
          if (message.bytes) header = message;
          else if (message.event === "closed")
            ended("GNOME screen sharing ended.");
          else this.settle(message);
        }
      }
    });
    const ready = await this.send("start", { token: this.token.load() });
    if (ready.token) this.token.save(ready.token);
    this.bounds = ready.monitor;
  }
  settle(message, image) {
    const request = this.requests.get(message.id);
    if (!request) return;
    this.requests.delete(message.id);
    if (message.error) request.reject(Error(message.error));
    else request.resolve(image ? { ...message, image } : message);
  }
  send(op, values) {
    return new Promise((resolve, reject) => {
      const id = ++this.id;
      this.requests.set(id, { resolve, reject });
      this.child.stdin.write(JSON.stringify({ ...values, id, op }) + "\n");
    });
  }
  async call(op, values) {
    await this.open();
    clearTimeout(this.timer);
    // Stop sharing when Opensky has nothing to do.
    this.timer = setTimeout(() => this.close(), this.silent);
    this.timer.unref?.();
    return this.send(op, values);
  }
  close(message = "GNOME screen sharing ended.") {
    clearTimeout(this.timer);
    const child = this.child;
    this.child = this.opening = this.bounds = null;
    this.touched = false;
    child?.stdin.end();
    for (const request of this.requests.values())
      request.reject(Error(message));
    this.requests.clear();
  }
}

function gnome(options) {
  const portal = new Portal(options);
  return {
    gnome: true,
    portal,
    // Updated by cursor(), which Opensky reads right before this.
    typing: () => portal.touched,
    open: () => portal.open(),
    close: () => portal.close(),
    // Ignore the key or click that started the command.
    async release() {
      portal.touched = false;
      await portal.call("settle");
    },
    async cursor() {
      const { x, y, active } = await portal.call("pointer");
      portal.touched = active;
      return { x, y };
    },
    async monitor() {
      await portal.open();
      return portal.bounds;
    },
    // Raw BGRA pixels. There is no image to compress or decode on the way.
    screenshot: () => portal.call("frame"),
    async move({ x, y }) {
      if (!Number.isSafeInteger(x) || !Number.isSafeInteger(y))
        throw Error("Invalid pointer coordinates.");
      await portal.call("move", { x, y });
    },
    click: (_, button, count) =>
      portal.call("click", {
        button: button === "right" ? "right" : "left",
        count,
      }),
    async scroll(dy) {
      if (!dy) return;
      const steps = Math.sign(dy) * Math.max(1, Math.round(Math.abs(dy) / 100));
      await portal.call("scroll", { steps });
    },
    press: (names) =>
      portal.call("press", {
        // The helper finds letters on the active keyboard layout.
        keys: names.map((name) => symbols[name] ?? name),
      }),
    // GNOME can only press keys that the active layout has.
    typable: async (text) => (await portal.call("typable", { text })).typable,
    type: (text) => portal.call("type", { text }),
    paste: () => portal.call("paste"),
  };
}
module.exports = { gnome, isGnomeWayland, Portal };
