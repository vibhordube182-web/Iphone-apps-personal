#!/usr/bin/env node
// Kyun? server: serves the app and a small JSON API. No dependencies.
//   node server.js            -> http://localhost:8080
//   PORT, DATA_FILE, TEACHER_CODE (required to create teacher accounts, if set), TZ_OFFSET_MIN (default 330 = IST)
// Run it behind HTTPS (Render, Fly, Railway, a school server with a reverse proxy).
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");
const PUB = path.join(__dirname, "public");
for (const f of ["js/lib.js", "js/labs.js", "js/syllabus.js", "js/core.js"]) require(path.join(PUB, f));
for (const dir of ["js/skills", "js/lessons"]) for (const f of fs.readdirSync(path.join(PUB, dir)).sort()) require(path.join(PUB, dir, f));
const GY = globalThis.GY;

function createServer({ dataFile = process.env.DATA_FILE || path.join(__dirname, "data", "data.json"), teacherCode = process.env.TEACHER_CODE || "" } = {}) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  let db = GY.emptyDb();
  // A corrupt data file must stop the server, not be silently replaced with an empty one.
  if (fs.existsSync(dataFile)) db = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  const core = GY.createCore(db, {
    hash: (s, salt) => crypto.scryptSync(s, salt, 32).toString("hex"),
    random: (n) => Array.from(crypto.randomBytes(n), (b) => "abcdefghijklmnopqrstuvwxyz234567"[b & 31]).join(""),
    now: () => Date.now(), tzOffset: Number(process.env.TZ_OFFSET_MIN ?? 330), teacherCode,
  });

  let timer = null;
  const flush = () => {
    if (!timer) return;
    clearTimeout(timer); timer = null;
    for (const [k, v] of Object.entries(db.sessions)) if (v.exp < Date.now()) delete db.sessions[k];
    fs.writeFileSync(dataFile + ".tmp", JSON.stringify(db), { mode: 0o600 });
    fs.renameSync(dataFile + ".tmp", dataFile);
  };
  const save = () => { timer = timer || setTimeout(flush, 500); };

  const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png" };
  const HEADERS = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer" };

  const server = http.createServer((req, res) => {
    const send = (code, obj) => { res.writeHead(code, { ...HEADERS, "Content-Type": "application/json", "Cache-Control": "no-store" }); res.end(JSON.stringify(obj)); };
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { return send(400, { error: "Bad request." }); }

    if (pathname.startsWith("/api/")) {
      if (req.method !== "POST" || !/^application\/json/.test(req.headers["content-type"] || "")) return send(405, { error: "POST JSON only." });
      let body = "";
      req.on("data", (c) => { body += c; if (body.length > 20000) req.destroy(); });
      req.on("end", () => {
        const name = pathname.slice(5);
        try {
          const args = JSON.parse(body || "{}");
          args.token = (req.headers.authorization || "").replace(/^Bearer /, "");
          const out = core.call(name, args);
          if (core.writes.has(name)) save();
          send(200, out);
        } catch (e) {
          if (e instanceof GY.ApiError) return send(e.status, { error: e.message });
          if (e instanceof SyntaxError) return send(400, { error: "Bad request." });
          console.error(e); send(500, { error: "Something went wrong." });
        }
      });
      return;
    }

    if (pathname === "/config.js") { res.writeHead(200, { ...HEADERS, "Content-Type": MIME[".js"] }); return res.end(`window.GY_SERVER = ${JSON.stringify({ teacherCode: !!teacherCode })};`); }
    const file = path.join(PUB, pathname === "/" ? "index.html" : pathname);
    if (!file.startsWith(PUB + path.sep)) return send(404, { error: "Not found." });
    fs.readFile(file, (err, data) => {
      if (err) return send(404, { error: "Not found." });
      res.writeHead(200, { ...HEADERS, "Content-Type": MIME[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" });
      res.end(data);
    });
  });
  server.flush = flush;
  return server;
}

if (require.main === module) {
  const server = createServer(), port = Number(process.env.PORT || 8080);
  server.listen(port, () => console.log(`Kyun? on http://localhost:${port}` + (process.env.TEACHER_CODE ? "" : "  (set TEACHER_CODE to restrict teacher sign-up)")));
  for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => { server.flush(); process.exit(0); });
}
module.exports = { createServer };
