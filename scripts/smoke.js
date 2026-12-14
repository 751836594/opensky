process.on("uncaughtException", (e) => {
  console.error(e);
  process.exitCode = 1;
});
setTimeout(() => {
  console.error("Smoke timeout");
  process.exit(1);
}, 15000).unref();
const { app, BrowserWindow } = require("electron");
const { setTimeout: wait } = require("node:timers/promises");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const dir = fs.mkdtempSync(
  require("node:path").join(require("node:os").tmpdir(), "opensky-test-"),
);
app.setPath("userData", dir);
delete process.env.OPENAI_API_KEY;
const start = performance.now();
require("../app/main");
app
  .whenReady()
  .then(async () => {
    await wait(800);
    const bar = BrowserWindow.getAllWindows().find((w) =>
      w.webContents.getURL().endsWith("bar.html"),
    );
    const run = (code) => bar.webContents.executeJavaScript(code);
    const check = async (code) => {
      for (let i = 0; i < 60; i++) {
        if (await run(code)) return;
        await wait(25);
      }
      throw Error(
        "Timeout waiting for " +
          code +
          " " +
          (await run("document.body.innerText")),
      );
    };
    assert(bar.isVisible());
    console.log(
      "Visible after initial wait",
      Math.round(performance.now() - start),
      bar.getBounds(),
    );
    await run("sky.send('command','What is this?')");
    await check('document.getElementById("prompt").value==="What is this?"');
    await check('!document.getElementById("settings").hidden');
    await wait(150);
    assert(bar.getBounds().height > 300);
    await run(
      `document.getElementById("provider").value="api"; document.getElementById("provider").dispatchEvent(new Event("change")); document.getElementById("settings").requestSubmit()`,
    );
    await check('document.getElementById("settings").hidden');
    assert.equal(
      await run('sky.invoke("settings").then(p=>p.provider)'),
      "api",
    );
    const send = (value) =>
      run(
        'document.getElementById("prompt").value=' +
          JSON.stringify(value) +
          ';document.getElementById("command").requestSubmit()',
      );
    const t = performance.now();
    await send("label Hello");
    await check('document.getElementById("answer").textContent==="Done"');
    console.log(
      "Label dispatch observed within",
      Math.round(performance.now() - t),
      "ms",
    );
    const overlay = BrowserWindow.getAllWindows().find((w) => w !== bar);
    assert.equal(
      await overlay.webContents.executeJavaScript("document.body.innerText"),
      "Hello",
    );
    const times = [];
    for (let i = 0; i < 20; i++) {
      const begin = performance.now();
      await send("label Test" + i);
      await overlay.webContents.executeJavaScript(`new Promise(resolve=>{
      const check=()=>document.body.innerText==='Test${i}'?resolve():setTimeout(check,1)
      check()
    })`);
      times.push(performance.now() - begin);
    }
    times.sort((a, b) => a - b);
    console.log(
      "Warm submit to overlay DOM (20 samples), median",
      times[9].toFixed(1),
      "ms, p95",
      times[18].toFixed(1),
      "ms",
    );
    await send("What is this?");
    await check('document.body.innerText.includes("API key")');
    assert(!overlay.isVisible());
    console.log("Settings, overlay and offline error passed");
    // Exercise video, downsampling, cropping and recording without capturing the user's desktop.
    const proof = await run(`(async()=>{
    navigator.mediaDevices.getDisplayMedia=async()=>{
      const canvas=document.createElement('canvas')
      canvas.width=1920;canvas.height=1080
      const ctx=canvas.getContext('2d')
      const timer=setInterval(()=>ctx.fillRect(0,0,100,100),40)
      setTimeout(()=>clearInterval(timer),2000)
      return canvas.captureStream(24)
    }
    const frame=await media('frame')
    const crop=await media('crop',{x:0,y:0,w:500,h:500})
    const data=await media('record',1)
    release()
    return [frame.slice(0,15),crop.slice(0,14),data.byteLength]
  })()`);
    assert.equal(proof[0], "data:image/jpeg");
    assert.equal(proof[1], "data:image/png");
    assert(proof[2] > 100);
    console.log("Synthetic capture, crop and recording passed");
    app.exit(process.exitCode || 0);
  })
  .catch((e) => {
    console.error(e);
    app.exit(1);
  });
