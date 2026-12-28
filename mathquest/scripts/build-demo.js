#!/usr/bin/env node
// Bundles the app into one self-contained HTML file that runs in demo mode.
const fs = require("fs"), path = require("path");
const pub = path.join(__dirname, "../public"), read = (f) => fs.readFileSync(path.join(pub, f), "utf8");
let html = read("index.html")
  .replace('<link rel="stylesheet" href="css/app.css">', () => `<style>\n${read("css/app.css")}</style>`)
  .replace('<script src="config.js"></script>\n', "")
  .replace(/<script src="(js\/[^"]+)"><\/script>/g, (_, f) => `<script>\n${read(f).replace(/<\/script/gi, "<\\/script")}</script>`);
const out = process.argv[2] || path.join(__dirname, "../dist/ganit-yatra-demo.html");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(out, Math.round(html.length / 1024) + " KB");
