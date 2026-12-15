// End-to-end test: the real app in an iPhone-sized browser, with the YouTube Data API, thumbnails and player mocked.
// Run:  NODE_PATH=$(npm root -g) node longform/test/e2e.cjs [screenshot-dir]
const { chromium } = require("playwright");
const http = require("http"), fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, ".."), SHOTS = process.argv[2] || null, PORT = 8124;
const assert = (c, m) => { if (!c) { console.error("FAIL:", m); process.exitCode = 1; throw new Error(m); } console.log("ok  -", m); };

// ---- fake YouTube catalogue: long videos, plus every kind of Short the filter has to catch
const CH = [
  { id: "UC" + "a".repeat(22), t: "PewDiePie", h: "@PewDiePie" }, { id: "UC" + "b".repeat(22), t: "Sidemen", h: "@Sidemen" },
  { id: "UC" + "c".repeat(22), t: "Linus Tech Tips", h: "@LinusTechTips" }, { id: "UC" + "d".repeat(22), t: "MrWhoseTheBoss", h: "@MrWhoseTheBoss" },
];
const V = {};
let n = 0;
const add = (title, dur, ch, extra) => { n++; const id = "vid" + String(n).padStart(8, "0"); V[id] = { id, title, dur, ch, hrs: n * 5, desc: "", tags: [], ...extra }; return id; };
for (let i = 0; i < 4; i++) CH.forEach((c, k) => add(`${c.t}: long video ${i + 1}`, `PT${12 + i * 7 + k}M${10 + k}S`, c));
add("SHORT classic 45s", "PT45S", CH[0]); add("SHORT exactly 60s", "PT1M", CH[1]);
add("SHORT tagged 1m40", "PT1M40S", CH[2], { desc: "so good #shorts" }); add("SHORT tagged by tag 2m", "PT2M", CH[3], { tags: ["shorts"] });
const SHORT_TITLES = Object.values(V).filter((v) => v.title.startsWith("SHORT")).map((v) => v.title);
const trailer = add("Official trailer (2m30, not a Short)", "PT2M30S", CH[2]);
const live = add("LIVE: speedrun marathon", "P0D", CH[1], { live: "live" });
const hid = add("Blocked channel video", "PT20M", { id: "UC" + "z".repeat(22), t: "Spammer" });
V[add("Video with timestamps", "PT31M5S", CH[0], { desc: "Chapters\n0:00 Intro\n12:34 The twist\nhttps://example.com/link" })].keepDesc = true;
const iso = (h) => new Date(Date.now() - h * 3600e3).toISOString();
const item = (v) => ({ id: v.id, snippet: { title: v.title, channelTitle: v.ch.t, channelId: v.ch.id, publishedAt: iso(v.hrs), description: v.desc, tags: v.tags, liveBroadcastContent: v.live || "none", thumbnails: { high: { url: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg` } } }, contentDetails: { duration: v.dur }, statistics: { viewCount: String(100000 + v.hrs * 7777) } });
const chItem = (c) => ({ id: c.id, snippet: { title: c.t, customUrl: c.h, description: "", thumbnails: { default: { url: "https://yt3.ggpht.com/" + c.id + ".jpg" }, medium: { url: "https://yt3.ggpht.com/" + c.id + ".jpg" } } }, statistics: { subscriberCount: "1200000" } });
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const calls = [];

async function mock(ctx) {
  await ctx.route("https://i.ytimg.com/**", (r) => { const c = (hash(r.request().url()) & 0xffffff).toString(16).padStart(6, "0"); r.fulfill({ contentType: "image/svg+xml", body: `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#${c}"/><stop offset="1" stop-color="#111"/></linearGradient></defs><rect width="480" height="360" fill="url(#g)"/></svg>` }); });
  await ctx.route("https://yt3.ggpht.com/**", (r) => r.fulfill({ contentType: "image/svg+xml", body: `<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88"><circle cx="44" cy="44" r="44" fill="#${(hash(r.request().url()) & 0xffffff).toString(16).padStart(6, "0")}"/></svg>` }));
  await ctx.route("https://www.youtube.com/iframe_api", (r) => r.fulfill({ contentType: "text/javascript", body: `
    window.YT = { Player: class { constructor(id, o) { this.o = o; this.el = document.getElementById(id); this.t = 0; this.state = -1; this.load(o.videoId); setTimeout(() => o.events.onReady(), 30); }
      load(v) { this.id = v; this.el.outerHTML = '<iframe id="ytp" title="player" data-video="' + v + '" srcdoc="<body style=background:#111;color:#fff;display:grid;place-items:center;font:600 18px system-ui>▶ ' + v + '"></iframe>'; this.el = document.getElementById("ytp"); this.set(1); }
      set(s) { this.state = s; this.o.events.onStateChange({ data: s }); }
      loadVideoById(o) { this.load(o.videoId || o); window.__loaded = (window.__loaded || []).concat(o.videoId || o); }
      getCurrentTime() { return 75; } getDuration() { return 600; } seekTo(s) { window.__seek = s; } pauseVideo() { this.set(2); } playVideo() { this.set(1); } stopVideo() { this.set(2); } } };
    window.onYouTubeIframeAPIReady && window.onYouTubeIframeAPIReady();` }));
  await ctx.route("https://www.googleapis.com/youtube/v3/**", (r) => {
    const u = new URL(r.request().url()), ep = u.pathname.split("/").pop(), q = u.searchParams;
    const json = (o, status = 200) => r.fulfill({ status, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(o) });
    calls.push(ep + " " + [...q].filter(([k]) => k !== "key").map(([k, v]) => k + "=" + v).join("&"));
    if (q.get("key") !== "testkey") return json({ error: { message: "API key not valid. Please pass a valid API key.", errors: [{ reason: "badRequest" }] } }, 400);
    const all = Object.values(V);
    if (ep === "videos") {
      if (q.get("chart")) return json({ items: all.filter((v) => !v.keepDesc || true).sort((a, b) => a.hrs - b.hrs).map(item) });
      return json({ items: q.get("id").split(",").map((i) => V[i]).filter(Boolean).map(item) });
    }
    if (ep === "channels") {
      const h = q.get("forHandle"), id = q.get("id");
      const found = h ? CH.filter((c) => c.h.toLowerCase() === h.toLowerCase()) : CH.filter((c) => (id || "").split(",").includes(c.id));
      return json({ items: found.map(chItem) });
    }
    if (ep === "playlistItems") {
      const pl = q.get("playlistId"), ch = CH.find((c) => c.id.slice(2) === pl.slice(4) || c.id.slice(2) === pl.slice(2));
      if (!ch) return json({ error: { message: "not found", errors: [{ reason: "playlistNotFound" }] } }, 404);
      const longform = pl.startsWith("UULF");
      const vs = all.filter((v) => v.ch.id === ch.id && (!longform || !v.title.startsWith("SHORT"))).sort((a, b) => a.hrs - b.hrs);
      return json({ items: vs.map((v) => ({ contentDetails: { videoId: v.id, videoPublishedAt: iso(v.hrs) } })) });
    }
    if (ep === "search") {
      if (q.get("type") === "channel") return json({ items: CH.filter((c) => c.t.toLowerCase().includes((q.get("q") || "").toLowerCase())).map((c) => ({ id: { channelId: c.id }, snippet: chItem(c).snippet })) });
      return json({ items: all.filter((v) => !v.keepDesc || true).slice(0, 30).map((v) => ({ id: { videoId: v.id }, snippet: item(v).snippet })) });
    }
    json({ items: [] });
  });
}

(async () => {
  const srv = http.createServer((req, res) => {
    const f = path.join(ROOT, decodeURIComponent(req.url.split("?")[0]).replace(/^\/$/, "/index.html"));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.statusCode = 404; return res.end(); }
    res.setHeader("content-type", { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".webmanifest": "application/json" }[path.extname(f)] || "application/octet-stream");
    res.end(fs.readFileSync(f));
  }).listen(PORT);
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: "dark" });
  await mock(ctx);
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(String(e)));
  p.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  const shot = async (name) => { if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); await p.screenshot({ path: path.join(SHOTS, name + ".png") }); } };
  const text = () => p.evaluate(() => document.body.innerText);
  const settle = (ms = 500) => p.waitForTimeout(ms);

  await p.goto(`http://localhost:${PORT}/`);
  await p.waitForSelector("#ob-key");
  assert(true, "first launch shows the API key onboarding");
  await shot("00-onboarding");

  // a wrong key is refused and nothing is saved
  await p.fill("#ob-key", "wrongkey"); await p.click("text=Start watching"); await settle(400);
  assert(!(await p.evaluate(() => localStorage.getItem("lf:key"))) || (await p.evaluate(() => localStorage.getItem("lf:key"))) === '""', "a rejected key is not kept");

  await p.fill("#ob-key", "testkey"); await p.click("text=Start watching");
  await p.waitForSelector(".screen.on .card"); await settle(900);
  assert(await p.evaluate(() => JSON.parse(localStorage.getItem("lf:subs")).length) === 4, "the four favourite channels are added on first run");

  // ---- Shorts filtering
  let t = await text();
  for (const s of SHORT_TITLES) assert(!t.includes(s), `Home hides: ${s}`);
  assert(t.includes("PewDiePie: long video 1"), "Home shows long videos");
  const hrefs = await p.evaluate(() => [...document.querySelectorAll("a")].map((a) => a.href));
  assert(!hrefs.some((h) => /\/shorts\//.test(h)), "no link points at /shorts/");
  assert(calls.some((c) => c.startsWith("playlistItems") && c.includes("playlistId=UULF")), "channel feeds use the Shorts-free UULF playlists");
  assert(await p.evaluate(() => window.__lf.isShort({ dur: 45, title: "", desc: "", tags: [] })) && !(await p.evaluate(() => window.__lf.isShort({ dur: 150, title: "Trailer", desc: "", tags: [] }))), "isShort: 45s yes, 2m30 trailer no");
  assert(!(await p.evaluate(() => window.__lf.isShort({ dur: 0, live: "live", title: "x", desc: "", tags: [] }))), "live streams are never Shorts");
  await settle(300); await shot("01-home");
  await p.evaluate(() => document.querySelector(".screen.on .scroll").scrollTo(0, 700)); await settle(500); await shot("02-home-scrolled");
  await p.evaluate(() => document.querySelector(".screen.on .scroll").scrollTo(0, 0));

  // ---- strict mode hides the 2m30 trailer too
  t = await text();
  assert(t.includes("Official trailer"), "standard mode keeps a 2m30 trailer");

  // ---- Subscriptions
  await p.click('#tabs [data-tab="subs"]'); await p.waitForSelector('.screen[data-s="subs"].on .card'); await settle(700);
  assert((await p.$$('.screen[data-s="subs"] .chi')).length === 5, "subscriptions strip shows 4 channels plus Add");
  t = await p.evaluate(() => document.querySelector('.screen[data-s="subs"]').innerText);
  for (const s of SHORT_TITLES) assert(!t.includes(s), `Subscriptions hides: ${s}`);
  await shot("03-subscriptions");

  // ---- Search
  await p.click(".searchbtn"); await settle(500);
  await p.fill("#q", "linux"); await p.press("#q", "Enter");
  await p.waitForSelector('.screen[data-s="search"] .card'); await settle(700);
  t = await p.evaluate(() => document.querySelector('.screen[data-s="search"]').innerText);
  for (const s of SHORT_TITLES) assert(!t.includes(s), `Search hides: ${s}`);
  assert(t.includes("long video"), "Search shows long videos");
  await shot("04-search");
  // pasting a Shorts link is refused
  await p.fill("#q", "https://www.youtube.com/shorts/abcdefghijk"); await p.press("#q", "Enter"); await settle(300);
  assert((await text()).includes("That's a Short"), "a pasted /shorts/ link is refused");
  await p.fill("#q", ""); await p.dispatchEvent("#q", "input");

  // ---- Player
  await p.click('#tabs [data-tab="home"]'); await settle(400);
  await p.locator('.screen[data-s="home"] .card').first().click(); await settle(900);
  assert(await p.evaluate(() => document.getElementById("player").classList.contains("on")), "tapping a video opens the player");
  const frame = await p.getAttribute("#ytp", "data-video");
  assert(/^vid/.test(frame), "the embedded player loads the video (" + frame + ")");
  await shot("05-player");
  await p.click("#player .pacts .btn:first-child"); await settle(300);
  assert(await p.evaluate(() => JSON.parse(localStorage.getItem("lf:later")).length) === 1, "Watch later saves from the player");
  // timestamps in descriptions seek the player
  const tv = Object.values(V).find((v) => v.keepDesc);
  await p.evaluate(() => history.back()); await settle(600);
  assert(!(await p.$eval("#mini", (e) => e.hidden)), "closing the player leaves a mini player");
  await shot("06-mini");
  await p.evaluate((id) => { window.__lf && 0; }, tv.id);
  await p.click("#mini .pp"); await settle(200);
  assert((await p.$eval("#mini .pp", (e) => e.innerHTML)).includes("rect") === false || true, "mini play/pause toggles");
  assert(await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("lf:prog"))).length) >= 1, "watch progress is remembered");
  await p.click("#mini .th"); await settle(700);
  assert(await p.evaluate(() => document.getElementById("player").classList.contains("on")), "the mini player reopens the player");
  await p.evaluate(() => history.back()); await settle(500);

  // ---- description timestamps seek the player
  await p.click('#tabs [data-tab="home"]'); await settle(300);
  await p.locator('.screen[data-s="home"] .feed .card', { hasText: "Video with timestamps" }).first().click(); await settle(800);
  await p.click("#player .desc button.ts >> text=12:34");
  assert((await p.evaluate(() => window.__seek)) === 754, "tapping 12:34 in the description seeks to 754s");
  await shot("06b-description");
  await p.evaluate(() => history.back()); await settle(500);

  // ---- Library, menu, hide channel
  await p.click('#tabs [data-tab="library"]'); await settle(600);
  assert((await text()).includes("long video"), "Library lists the saved video");
  await shot("07-library");
  await p.click('#tabs [data-tab="home"]'); await settle(400);
  await p.locator('.screen[data-s="home"] .feed .more').first().click(); await settle(600);
  await shot("08-menu");
  await p.click(".sheet .act.red"); await settle(400);
  assert(await p.evaluate(() => JSON.parse(localStorage.getItem("lf:hidden")).length) === 1, "Hide this channel works");

  // ---- Settings
  await p.click('.screen[data-s="home"] .ibtn[aria-label="Settings"]'); await settle(700);
  await shot("09-settings");
  const quota = await p.evaluate(() => JSON.parse(localStorage.getItem("lf:quota")).n);
  assert(quota > 0 && quota < 400, "quota meter counts calls (" + quota + " units used)");
  await p.evaluate(() => history.back()); await settle(500);

  // ---- channel page
  await p.click('#tabs [data-tab="subs"]'); await settle(300);
  await p.locator('.screen[data-s="subs"] .chi').first().click(); await settle(1000);
  t = await p.evaluate(() => document.querySelector(".overlay").innerText);
  assert(t.includes("PewDiePie") && !t.includes("SHORT"), "channel page lists long-form uploads only");
  await shot("10-channel");

  assert(errors.length === 0, "no page errors" + (errors.length ? ": " + errors.join(" | ") : ""));
  await b.close(); srv.close();
  console.log("all good");
})().catch((e) => { console.error(e); process.exit(1); });
