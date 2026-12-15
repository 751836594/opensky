const { test } = require("node:test");
const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const { gnome, isGnomeWayland } = require("../app/gnome");
const { linux } = require("../app/linux");
const { permissions } = require("../app/permissions");

// A stand-in for gnome-portal.py. It answers each request with reply().
function helper(reply) {
  const started = [];
  const sent = [];
  const spawn = (file, args, options) => {
    const child = new EventEmitter();
    started.push({ file, args, options, child });
    child.stdout = new EventEmitter();
    child.stderr = new EventEmitter();
    child.stdin = Object.assign(new EventEmitter(), {
      write(line) {
        const message = JSON.parse(line);
        sent.push(message);
        queueMicrotask(() => {
          if (message.op === "start" && !reply.start)
            child.say({
              id: message.id,
              token: "next",
              monitor: { x: 0, y: 0, width: 800, height: 600 },
            });
          else (reply[message.op] || child.ack)(message, child);
        });
      },
      end: () => (child.ended = true),
    });
    child.say = (message, bytes = Buffer.alloc(0)) =>
      child.stdout.emit(
        "data",
        Buffer.concat([Buffer.from(JSON.stringify(message) + "\n"), bytes]),
      );
    child.ack = ({ id }) => child.say({ id });
    return child;
  };
  return { spawn, started, sent };
}

test("use the portal on GNOME Wayland only", () => {
  const wayland = { WAYLAND_DISPLAY: "wayland-0" };
  assert(isGnomeWayland({ ...wayland, XDG_CURRENT_DESKTOP: "ubuntu:GNOME" }));
  assert(!isGnomeWayland({ ...wayland, XDG_CURRENT_DESKTOP: "KDE" }));
  assert(!isGnomeWayland({ XDG_CURRENT_DESKTOP: "GNOME" }));
  assert(
    !isGnomeWayland({
      ...wayland,
      XDG_CURRENT_DESKTOP: "GNOME",
      HYPRLAND_INSTANCE_SIGNATURE: "x",
    }),
  );
  assert(linux({ ...wayland, XDG_CURRENT_DESKTOP: "GNOME" }).gnome);
});

test("share once, remember the permission and reuse the session", async () => {
  const fake = helper({});
  const driver = gnome({ spawn: fake.spawn });
  const saved = [];
  driver.portal.token = { load: () => "old", save: (t) => saved.push(t) };
  await Promise.all([driver.move({ x: 1, y: 2 }), driver.scroll(-250)]);
  assert.equal(fake.started.length, 1);
  assert.deepEqual(saved, ["next"]);
  assert.deepEqual(
    fake.sent.map(({ id, ...rest }) => rest),
    [
      { op: "start", token: "old" },
      { op: "move", x: 1, y: 2 },
      { op: "scroll", steps: -3 },
    ],
  );
  await assert.rejects(driver.move({ x: 1.5, y: 2 }), /coordinates/);
  driver.close();
  assert(fake.started[0].child.ended);
});

test("read a frame split across chunks, with a reply right behind it", async () => {
  const pixels = Buffer.from([10, 1, 2, 3, 10, 5, 6, 7]);
  const fake = helper({
    frame({ id }, child) {
      const all = Buffer.concat([
        Buffer.from(JSON.stringify({ id, width: 2, height: 1, bytes: 8 })),
        Buffer.from("\n"),
        pixels,
        Buffer.from(JSON.stringify({ id: id + 1, x: 4, y: 5, active: true })),
        Buffer.from("\n"),
      ]);
      for (let i = 0; i < all.length; i += 5)
        child.stdout.emit("data", all.subarray(i, i + 5));
    },
    pointer() {},
  });
  const driver = gnome({ spawn: fake.spawn });
  await driver.open();
  const [shot, point] = await Promise.all([
    driver.screenshot(),
    driver.cursor(),
  ]);
  assert.deepEqual(shot.image, pixels);
  assert.equal(shot.width, 2);
  assert.deepEqual(point, { x: 4, y: 5 });
  assert.equal(driver.typing(), true);
  driver.close();
  assert.equal(driver.typing(), false);
});

test("a declined request or a stopped share fails clearly and can be retried", async () => {
  let allow = false;
  const fake = helper({
    start({ id }, child) {
      if (allow) child.say({ id, monitor: {} });
      else child.say({ id, error: "Screen sharing was declined." });
    },
    click() {},
  });
  const driver = gnome({ spawn: fake.spawn });
  await assert.rejects(driver.open(), /declined/);
  allow = true;
  await driver.open();
  const click = driver.click({}, "left", 1);
  await new Promise(setImmediate);
  // The person pressed GNOME's own stop button.
  fake.started[1].child.say({ event: "closed" });
  await assert.rejects(click, /sharing ended/);
  await driver.open();
  assert.equal(fake.started.length, 3);
  driver.close();
});

test("missing system packages name what to install", async () => {
  const fake = helper({
    start(_, child) {
      child.stderr.emit("data", "ValueError: Namespace GstVideo not available");
      child.emit("close");
    },
  });
  await assert.rejects(
    gnome({ spawn: fake.spawn }).open(),
    /Install python3-gi/,
  );
});

test("stop sharing after a quiet period", async () => {
  const fake = helper({});
  const driver = gnome({ spawn: fake.spawn, silent: 10 });
  await driver.press(["ctrl", "enter", "a"]);
  assert.deepEqual(fake.sent.at(-1).keys, [0xffe3, 0xff0d, "a"]);
  await new Promise((resolve) => setTimeout(resolve, 60));
  assert(fake.started[0].child.ended);
});

test("setup explains the GNOME permission", () => {
  const state = (has) => permissions("linux", {}, false, {}, () => has, true);
  assert.equal(state(true).input, "test");
  assert.match(state(true).detail, /Allow Remote Interaction/);
  assert.equal(state(false).input, "help");
});

// These rules decide when Opensky hands control back.
test("tell the person's input apart from our own", (t) => {
  const code = `
import importlib.util, sys
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location("portal", sys.argv[1])
portal = importlib.util.module_from_spec(spec)
spec.loader.exec_module(portal)

def run(events, until=2.0):
    """Poll every 40 ms. Return when the person was first noticed."""
    a = portal.Activity()
    latest, now, queue = 0.0, 1.0, sorted(events)
    while now < until:
        while queue and queue[0][0] <= now:
            at, kind = queue.pop(0)
            if kind == "settle":
                a.settle(at, 0.3)
                continue
            if kind == "frame":
                a.pointer(at)
                continue
            latest = at
            if kind == "ours":
                a.sent = at
        a.update(now, now - latest)
        if a.active(now):
            return now
        now += 0.04
    return None

assert run([]) is None
assert run([(1.1, "ours"), (1.2, "ours")]) is None
assert 1.2 < run([(1.2, "key")]) < 1.4
assert 1.3 < run([(1.1, "ours"), (1.3, "key")]) < 1.5
assert run([(1.2, "mouse"), (1.23, "frame")]) is None
assert run([(1.1, "settle"), (1.15, "key")]) is None
assert portal.layout_keys("us")["A"] == (65, 30)
assert "A" not in portal.layout_keys("ir") and "س" in portal.layout_keys("ir")
`;
  const file = path.join(__dirname, "../app/gnome-portal.py");
  const ready = spawnSync("/usr/bin/python3", [
    "-c",
    'import gi; gi.require_version("Gst", "1.0"); gi.require_version("GstVideo", "1.0"); from gi.repository import GstVideo; import ctypes; ctypes.CDLL("libxkbcommon.so.0")',
  ]);
  if (ready.status !== 0) return t.skip("needs PyGObject and GStreamer");
  const result = spawnSync("/usr/bin/python3", ["-c", code, file]);
  assert.equal(result.status, 0, String(result.stderr));
});
