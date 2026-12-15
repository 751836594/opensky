// Render the GitHub article, static charts and interactive copy for GitHub Pages.
const fs = require("node:fs");
const path = require("node:path");
const { marked } = require("marked");
const { vision, pointing } = require("./results");
const { controls } = require("./pointing");
const figures = require("./figures");
const folder = path.join(__dirname, "../docs/inside-opensky");
const save = (name, data) => fs.writeFileSync(path.join(folder, name), data);
for (const [name, render] of Object.entries(figures))
  save(name + ".svg", render());
const content = fs.readFileSync(path.join(folder, "README.md"), "utf8");
const [heading, byline, first, ...sections] = content.trim().split(/\n\n/);
const title = heading.replace(/^# /, "");
const date = byline.replaceAll("*", "");
const repo = "https://github.com/saadkamal/opensky";
const base = "https://saadkamal.github.io/opensky/";
const url = base + "inside-opensky/";
const description =
  "How Opensky handles desktop commands, streams audio and screen updates, and measures latency with Gemini Live, Whisper, MiniCPM, Ollama and MonstarX Studio.";
const names = [
  "Command routing",
  "Timing a scroll",
  "Live screen updates",
  "Local vision",
  "MiniCPM Live",
  "Taking control",
  "What’s next",
];
const slugs = [
  "routing",
  "scroll",
  "streaming",
  "vision",
  "minicpm",
  "stop",
  "next",
];
const data = controls.map(([screen, target, box], index) => {
  const file = fs.readFileSync(
    path.join(folder, "../screenshots", screen + ".png"),
  );
  return {
    screen,
    target,
    box,
    width: file.readUInt32BE(16),
    height: file.readUInt32BE(20),
    trials: vision.map(([name, label]) => ({
      label,
      ...pointing(name).results[index],
    })),
  };
});
const explore = `<section class="explorer" aria-labelledby="try-title" hidden>
 <div class="kicker">Interactive figure</div>
 <h3 id="try-title">Where did the model point?</h3>
 <p>Pick a screenshot and a model. The blue dot is the saved answer. The green outline is the control I asked it to find.</p>
 <div class="selectors">
 <label>Target<select id="screen">${data.map(({ target }, i) => `<option value="${i}"${i === 2 ? " selected" : ""}>${target}</option>`).join("")}</select></label>
 <label>Model<select id="model">${vision.map(([, label], i) => `<option value="${i}">${label}</option>`).join("")}</select></label>
 </div>
 <output aria-live="polite" id="measured"></output>
 <div class="canvas"><div id="sample"><img id="fixture" alt=""><span id="region"></span><span id="point"></span></div></div>
 <script id="observations" type="application/json">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script>
</section>`;
let position = 0;
const article = marked
  .parse(sections.join("\n\n").replace(/\[Inspect all 35 predictions.+?\n/, ""))
  .replaceAll("<h2>", () => `<h2 id="${slugs[position++]}">`)
  .replaceAll(
    "<table>",
    '<div class="scroll" role="region" tabindex="0" aria-label="Test results"><table>',
  )
  .replaceAll("</table>", "</table></div>")
  .replaceAll(/<p>(<img [^>]+>)<\/p>/g, "<figure>$1</figure>")
  .replace("<!-- explorer -->", explore);
if (position !== names.length || !article.includes("observations"))
  throw Error("Update post navigation or interactive figure");
const brand = `<a class="brand" href="../"><img src="../icon.svg" width="32" height="32" alt="">Opensky</a>`;
save(
  "index.html",
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · Engineering</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#0a2464">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base}social.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../icon.svg">
<link rel="stylesheet" href="post.css">
<script defer src="explorer.js"></script>
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description, author: { "@type": "Person", name: "Saad Kamal", url: "https://github.com/saadkamal" }, datePublished: "2026-12-15", image: base + "social.png", url, mainEntityOfPage: url })}</script>
</head>
<body>
<header>
<nav aria-label="Site">${brand}<a href="${repo}/tree/main/docs/inside-opensky">Read on GitHub ↗</a></nav>
<div class="mast"><div class="kicker">Engineering &nbsp; / &nbsp; Desktop AI</div><h1>${title}</h1><div class="byline">${date}</div></div>
</header>
<main>
<aside><nav aria-label="Article contents"><div class="kicker">In this post</div>
${names.map((n, i) => `<a href="#${slugs[i]}">${n}</a>`).join("\n")}
<a class="source" href="${repo}/tree/main/docs/benchmarks">Get the data ↗</a></nav></aside>
<article>
<div class="lead">${marked.parse(first)}</div>
${article}
</article>
</main>
<footer>${brand}<a href="${repo}/releases/latest">Download Opensky ↓</a><a href="#top">Back to top ↑</a></footer>
</body>
</html>
`,
);
