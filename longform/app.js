// Longform: YouTube without Shorts. Data comes from the official YouTube Data API (your own key), playback from the
// official embedded player. Shorts are removed three ways: channel feeds use YouTube's "long-form uploads" playlists
// (UULF, which never contain Shorts), everything else is filtered by length and #shorts markers, and /shorts/ links are refused.
(() => {
"use strict";

/* ------------------------------------------------------------------ storage */
const LS = {
  get(k, d) { try { const v = localStorage.getItem("lf:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("lf:" + k, JSON.stringify(v)); } catch (e) {} },
};
const S = {
  key: LS.get("key", ""), region: LS.get("region", "AU"), strict: LS.get("strict", false), autoplay: LS.get("autoplay", true),
  subs: LS.get("subs", []), later: LS.get("later", []), hist: LS.get("hist", []), prog: LS.get("prog", {}),
  hidden: LS.get("hidden", []), recents: LS.get("recents", []), ch: LS.get("ch", {}), blocked: LS.get("blocked", 0),
  quota: LS.get("quota", { d: "", n: 0 }), seeded: LS.get("seeded", false),
};
const save = (k) => LS.set(k, S[k]);

/* ------------------------------------------------------------------ helpers */
const $ = (s, r = document) => r.querySelector(s);
function h(tag, a, ...kids) {
  const e = document.createElement(tag);
  if (a) for (const k in a) {
    const v = a[k];
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "html") e.innerHTML = v; // only ever fed the static icon strings below
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(9)) { if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(String(c))); }
  return e;
}
const ICON = {
  more: '<svg viewBox="0 0 24 24" class="fill"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  refresh: '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>',
  chev: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 15V3.5M8 7l4-4 4 4M6 11H5.5A1.5 1.5 0 0 0 4 12.5v6A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5H18"/></svg>',
  ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/></svg>',
  eyeoff: '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.2A9.7 9.7 0 0 1 12 5c5.5 0 9 7 9 7a15 15 0 0 1-2.9 3.6M6.5 6.6A15 15 0 0 0 3 12s3.5 7 9 7a9 9 0 0 0 4-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  play: '<svg viewBox="0 0 24 24" class="fill"><path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L9.2 4.5A.8.8 0 0 0 8 5.2z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" class="fill"><rect x="6" y="5" width="4.3" height="14" rx="1.2"/><rect x="13.7" y="5" width="4.3" height="14" rx="1.2"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.6 15.6 4.4 4.4"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7"/></svg>',
};
const pdur = (s) => { const m = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(s || ""); return m ? (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0) : 0; };
const fdur = (s) => { s = Math.round(s); const hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60; return (hh ? hh + ":" + String(mm).padStart(2, "0") : mm) + ":" + String(ss).padStart(2, "0"); };
const cnt = (n) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
function ago(iso) {
  const s = (Date.now() - new Date(iso)) / 1000;
  for (const [n, u] of [[31536000, "year"], [2592000, "month"], [604800, "week"], [86400, "day"], [3600, "hour"], [60, "minute"]]) if (s >= n) { const k = Math.floor(s / n); return k + " " + u + (k > 1 ? "s" : "") + " ago"; }
  return "just now";
}
let toastT;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2300); }
const pacificDay = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });

/* ------------------------------------------------------------------ YouTube Data API */
const memo = new Map();
function apiErr(reason, message, status) { const e = new Error(message || reason); e.reason = reason; e.status = status; return e; }
function spend(n) { const d = pacificDay(); if (S.quota.d !== d) S.quota = { d, n: 0 }; S.quota.n += n; save("quota"); }
async function yt(ep, p, ttl = 300) {
  if (!S.key) throw apiErr("nokey");
  const q = new URLSearchParams();
  for (const k in p) if (p[k] != null && p[k] !== "") q.set(k, p[k]);
  const ck = ep + "?" + q, hit = memo.get(ck);
  if (hit && Date.now() - hit.t < ttl * 1000) return hit.j;
  q.set("key", S.key);
  let r;
  try { r = await fetch("https://www.googleapis.com/youtube/v3/" + ep + "?" + q); } catch (e) { throw apiErr("offline"); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw apiErr((j.error && j.error.errors && j.error.errors[0] && j.error.errors[0].reason) || String(r.status), j.error && j.error.message, r.status);
  spend(ep === "search" ? 100 : 1);
  memo.set(ck, { t: Date.now(), j });
  return j;
}
function explain(e) {
  if (e.reason === "badRequest" && /API key/i.test(e.message || "")) return "YouTube rejected that API key. Check it in Settings.";
  switch (e.reason) {
    case "nokey": return "Add your YouTube API key in Settings to get started.";
    case "offline": return "You're offline, or YouTube can't be reached.";
    case "quotaExceeded": case "rateLimitExceeded": return "Today's free YouTube quota is used up. It resets at midnight Pacific time.";
    case "keyInvalid": case "badRequest": case "API_KEY_INVALID": return "YouTube rejected that API key. Check it in Settings.";
    case "ipRefererBlocked": case "forbidden": case "accessNotConfigured": return "This key isn't allowed here. Enable the YouTube Data API v3 for it, and make sure its website restriction includes this site.";
    default: return "YouTube said: " + (e.message || e.reason);
  }
}

const VID = new Map();
function norm(it) {
  const s = it.snippet || {}, c = it.contentDetails || {}, st = it.statistics || {}, th = s.thumbnails || {};
  const id = typeof it.id === "string" ? it.id : (it.id && it.id.videoId);
  const t = (th.maxres || th.standard || th.high || th.medium || {}).url || "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
  return { id, title: s.title || "", ch: s.channelTitle || "", chId: s.channelId || "", pub: s.publishedAt, dur: pdur(c.duration), views: st.viewCount != null ? +st.viewCount : null, live: s.liveBroadcastContent, desc: s.description || "", tags: s.tags || [], thumb: t };
}
const snap = (v) => ({ id: v.id, title: v.title, ch: v.ch, chId: v.chId, pub: v.pub, dur: v.dur, views: v.views, thumb: v.thumb });
async function details(ids) {
  ids = [...new Set(ids)];
  const need = ids.filter((i) => !VID.has(i));
  for (let i = 0; i < need.length; i += 50) {
    const j = await yt("videos", { part: "snippet,contentDetails,statistics", id: need.slice(i, i + 50).join(",") }, 600);
    for (const it of j.items || []) VID.set(it.id, norm(it));
  }
  return ids.map((i) => VID.get(i)).filter(Boolean);
}
const shown = new Set();
function isShort(v) {
  if (v.live === "live") return false;
  if (v.dur > 0 && v.dur <= 60) return true;
  if (v.dur > 0 && v.dur <= 180) {
    if (S.strict) return true;
    if (/#shorts?\b/i.test(v.title + " " + v.desc.slice(0, 400)) || (v.tags || []).some((t) => /^#?shorts?$/i.test(t))) return true;
  }
  return false;
}
function visible(v) {
  if (S.hidden.some((x) => x.id === v.chId)) return false;
  if (isShort(v)) { if (!shown.has(v.id)) { shown.add(v.id); S.blocked++; save("blocked"); } return false; }
  if (v.dur === 0 && v.live !== "live") return false; // premieres that have not started
  return true;
}
const chanOf = (id) => S.ch[id];
async function ensureAvatars(ids) {
  const need = [...new Set(ids)].filter((i) => i && !S.ch[i]);
  for (let i = 0; i < need.length; i += 50) {
    try {
      const j = await yt("channels", { part: "snippet", id: need.slice(i, i + 50).join(",") }, 3600);
      for (const it of j.items || []) S.ch[it.id] = { t: it.snippet.title, a: (it.snippet.thumbnails.default || {}).url };
      save("ch");
    } catch (e) { break; }
  }
  for (const id of need) { const c = S.ch[id]; if (c) document.querySelectorAll('.av[data-ch="' + id + '"]').forEach((el) => paintAv(el, c.a)); }
}
function paintAv(el, url) { if (!url) return; el.style.backgroundImage = "url(" + url + ")"; el.classList.add("has"); }
function avatar(chId, name, cls) {
  const el = h("div", { class: "av" + (cls ? " " + cls : ""), "data-ch": chId }, (name || "?").trim().charAt(0).toUpperCase());
  const c = chanOf(chId); if (c) paintAv(el, c.a);
  return el;
}
const subscribed = (id) => S.subs.some((c) => c.id === id);
function toggleSub(ch) {
  if (subscribed(ch.id)) S.subs = S.subs.filter((c) => c.id !== ch.id);
  else S.subs.push({ id: ch.id, title: ch.title, a: ch.a });
  if (ch.a) { S.ch[ch.id] = { t: ch.title, a: ch.a }; save("ch"); }
  save("subs"); subsCache = null; return subscribed(ch.id);
}

// Channel uploads without Shorts: UC… -> UULF… ("long-form videos"). Falls back to the plain uploads playlist.
async function uploads(chId, tok, n) {
  let j;
  try { j = await yt("playlistItems", { part: "contentDetails", playlistId: "UULF" + chId.slice(2), maxResults: n, pageToken: tok }, 300); }
  catch (e) { if (e.status === 404 && !tok) j = await yt("playlistItems", { part: "contentDetails", playlistId: "UU" + chId.slice(2), maxResults: n }, 300); else throw e; }
  return { ids: (j.items || []).map((i) => i.contentDetails.videoId), pubs: (j.items || []).map((i) => i.contentDetails.videoPublishedAt), next: j.nextPageToken };
}
async function chanVideos(chId, tok) {
  const u = await uploads(chId, tok, 20);
  const vids = await details(u.ids);
  return { items: vids.filter(visible), next: u.next };
}
let subsCache = null;
async function subFeed() {
  if (subsCache && Date.now() - subsCache.t < 600000) return subsCache.v;
  const all = [], q = S.subs.slice();
  await Promise.all(Array.from({ length: 5 }, async () => {
    while (q.length) { const c = q.shift(); try { const u = await uploads(c.id, null, 6); u.ids.forEach((id, i) => all.push({ id, pub: u.pubs[i] })); } catch (e) { if (e.reason === "quotaExceeded") throw e; } }
  }));
  all.sort((a, b) => new Date(b.pub) - new Date(a.pub));
  const vids = (await details(all.slice(0, 60).map((x) => x.id))).filter(visible);
  subsCache = { t: Date.now(), v: vids };
  return vids;
}
async function trending(tok) {
  const j = await yt("videos", { part: "snippet,contentDetails,statistics", chart: "mostPopular", regionCode: S.region, maxResults: 40, pageToken: tok }, 900);
  const items = (j.items || []).map(norm); items.forEach((v) => VID.set(v.id, v));
  return { items: items.filter(visible), next: j.nextPageToken };
}
async function searchVideos(q, order, tok) {
  const j = await yt("search", { part: "snippet", type: "video", q, order, regionCode: S.region, maxResults: 30, pageToken: tok }, 900);
  const vids = await details((j.items || []).map((i) => i.id.videoId));
  return { items: vids.filter(visible), next: j.nextPageToken };
}
const cnorm = (it) => ({ id: typeof it.id === "string" ? it.id : it.id.channelId, title: it.snippet.title, a: ((it.snippet.thumbnails || {}).medium || (it.snippet.thumbnails || {}).default || {}).url, handle: it.snippet.customUrl, subs: it.statistics && !it.statistics.hiddenSubscriberCount ? +it.statistics.subscriberCount : null, banner: it.brandingSettings && it.brandingSettings.image && it.brandingSettings.image.bannerExternalUrl, desc: it.snippet.description });
async function findChannels(input) {
  input = input.trim(); let m;
  const part = "snippet,statistics";
  if ((m = input.match(/channel\/(UC[\w-]{22})/) || input.match(/^(UC[\w-]{22})$/))) return ((await yt("channels", { part, id: m[1] }, 3600)).items || []).map(cnorm);
  if ((m = input.match(/@[\w.\-]+/))) return ((await yt("channels", { part, forHandle: m[0] }, 3600)).items || []).map(cnorm);
  const j = await yt("search", { part: "snippet", type: "channel", q: input, maxResults: 8 }, 3600);
  return (j.items || []).map(cnorm);
}

/* ------------------------------------------------------------------ overlays + history (so the iPhone back swipe works) */
const overlays = [];
function pushOverlay(close) { overlays.push(close); history.pushState({ lf: overlays.length }, ""); }
function back() { history.back(); }
window.addEventListener("popstate", () => { const c = overlays.pop(); if (c) c(); });
function sheet(title, content) {
  const bd = h("div", { class: "backdrop", onclick: back }), sh = h("div", { class: "sheet" }, h("i", { class: "handle" }), title && h("h3", null, title), content);
  document.body.append(bd, sh);
  requestAnimationFrame(() => requestAnimationFrame(() => { bd.classList.add("on"); sh.classList.add("on"); }));
  pushOverlay(() => { bd.classList.remove("on"); sh.classList.remove("on"); setTimeout(() => { bd.remove(); sh.remove(); }, 450); });
  return sh;
}
function overlay(title, build) {
  const scroll = h("div", { class: "scroll nodock" }), el = h("section", { class: "overlay" },
    h("header", { class: "bar" }, h("button", { class: "back", onclick: back, html: ICON.back + "<span>Back</span>" }), h("b", { class: "bt" }, title)), scroll);
  scroll.addEventListener("scroll", () => el.classList.toggle("small", scroll.scrollTop > 40), { passive: true });
  document.body.append(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("on")));
  pushOverlay(() => { el.classList.remove("on"); setTimeout(() => el.remove(), 450); });
  build(scroll);
  return el;
}

/* ------------------------------------------------------------------ components */
function skeleton(n) {
  return h("div", { class: "feed" }, Array.from({ length: n }, () => h("div", { class: "card sk" }, h("div", { class: "thumb" }), h("div", { class: "line" }), h("div", { class: "line", style: "width:50%" }))));
}
function errBox(e, retry) {
  return h("div", { class: "err" }, explain(e), e.reason === "nokey" || /key|referer|forbidden|accessNotConfigured/i.test(e.reason || "") ? h("div", null, h("button", { class: "btn", onclick: openSettings }, "Open Settings")) : retry && h("div", null, h("button", { class: "btn", onclick: retry }, "Try again")));
}
function progOf(id) { const p = S.prog[id]; return p && p.d ? Math.min(1, p.p / p.d) : 0; }
function videoCard(v, opts) {
  opts = opts || {};
  const pr = progOf(v.id);
  const img = h("img", { alt: "", loading: "lazy", src: v.thumb, onload() { this.classList.add("ld"); } });
  if (img.complete && img.naturalWidth) img.classList.add("ld");
  const thumb = h("div", { class: "thumb" }, img, v.live === "live" ? h("span", { class: "badge live" }, "LIVE") : v.dur ? h("span", { class: "badge" }, fdur(v.dur)) : null, pr > 0.02 ? h("div", { class: "prog" }, h("i", { style: "width:" + Math.round(pr * 100) + "%" })) : null);
  const meta = [v.ch, v.views != null ? cnt(v.views) + " views" : null, v.pub ? ago(v.pub) : null].filter(Boolean).join(" · ");
  const open = () => play(v, opts.queue);
  if (opts.row) return h("div", { class: "row", "data-ch": v.chId, onclick: open }, thumb, h("div", { class: "mt" }, h("b", null, v.title), h("small", null, meta)), h("button", { class: "more", "aria-label": "More", onclick: (e) => { e.stopPropagation(); videoMenu(v); }, html: ICON.more }));
  const av = avatar(v.chId, v.ch);
  av.addEventListener("click", (e) => { e.stopPropagation(); openChannel(v.chId); });
  return h("div", { class: "card", "data-ch": v.chId, onclick: open, role: "button", tabindex: "0" }, thumb,
    h("div", { class: "meta" }, av, h("div", { class: "mt" }, h("b", null, v.title), h("small", null, meta)), h("button", { class: "more", "aria-label": "More", onclick: (e) => { e.stopPropagation(); videoMenu(v); }, html: ICON.more })));
}
// Infinite list. `loader(token)` returns {items, next}; it keeps loading until a screenful survives the Shorts filter.
function feed(loader, o) {
  o = o || {};
  const box = h("div", { class: o.row ? "list" : "feed" }), sent = h("div", { class: "sent" }), wrap = h("div", null, box, sent), seen = new Set(), queue = [];
  let next = null, busy = false, done = false, first = true;
  async function more() {
    if (busy || done) return; busy = true;
    sent.replaceChildren(h("div", { class: "spin" }));
    try {
      let got = 0, tries = 0;
      do {
        const r = await loader(next); next = r.next; tries++;
        if (!next) done = true;
        const fresh = r.items.filter((v) => !seen.has(v.id));
        fresh.forEach((v) => { seen.add(v.id); queue.push(v); box.append(videoCard(v, { row: o.row, queue })); });
        got += fresh.length;
        ensureAvatars(fresh.map((v) => v.chId));
      } while (!done && got < 6 && tries < 4);
      sent.replaceChildren();
      if (first && !box.children.length && done) sent.append(h("p", { class: "empty" }, o.empty || "Nothing to show."));
      else if (!done && !got) sent.append(h("div", { style: "text-align:center;padding:20px" }, h("button", { class: "btn", onclick: () => { busy = false; more(); } }, "Load more")));
      busy = false; first = false;
      if (!done && got && sent.offsetParent && sent.getBoundingClientRect().top < innerHeight + 500) setTimeout(more, 50);
      return;
    } catch (e) { sent.replaceChildren(errBox(e, () => { busy = false; more(); })); busy = false; first = false; return; }
  }
  new IntersectionObserver((es) => { if (es[0].isIntersecting) more(); }, { rootMargin: "700px" }).observe(sent);
  return wrap;
}
function hcards(vids) { return h("div", { class: "hrow" }, vids.map((v) => videoCard(v, { queue: vids }))); }

/* ------------------------------------------------------------------ menus */
function videoMenu(v) {
  const later = S.later.some((x) => x.id === v.id);
  const sh = sheet(null, h("div", null,
    h("button", { class: "act", onclick: () => { back(); toggleLater(v); }, html: ICON.clock + "<span>" + (later ? "Remove from Watch later" : "Save to Watch later") + "</span>" }),
    h("button", { class: "act", onclick: () => { back(); share(v); }, html: ICON.share + "<span>Share</span>" }),
    h("button", { class: "act", onclick: () => { back(); openChannel(v.chId); }, html: ICON.search + "<span>Go to " + esc(v.ch || "channel") + "</span>" }),
    h("button", { class: "act red", onclick: () => { back(); hideChannel(v); }, html: ICON.eyeoff + "<span>Hide this channel</span>" })));
  return sh;
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function toggleLater(v) {
  if (S.later.some((x) => x.id === v.id)) { S.later = S.later.filter((x) => x.id !== v.id); toast("Removed from Watch later"); }
  else { S.later.unshift(snap(v)); toast("Saved to Watch later"); }
  save("later"); if (current === "library") screens.library.render();
}
function share(v) {
  const url = "https://youtu.be/" + v.id;
  if (navigator.share) navigator.share({ title: v.title, url }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast("Link copied"));
}
function hideChannel(v) {
  if (!v.chId || S.hidden.some((x) => x.id === v.chId)) return;
  S.hidden.push({ id: v.chId, title: v.ch }); save("hidden"); subsCache = null;
  document.querySelectorAll(".card, .row").forEach((c) => { if (c.dataset.ch === v.chId) c.remove(); });
  toast("Hidden. Undo it in Settings."); screens.home.dirty = true;
}

/* ------------------------------------------------------------------ screen factory + tabs */
const screens = {};
let current = "home";
function makeScreen(name, title, acts) {
  const scroll = h("div", { class: "scroll" }), body = h("div", { class: "body" });
  const el = h("section", { class: "screen", "data-s": name },
    h("header", { class: "bar" }, h("b", { class: "bt" }, title), h("div", { class: "acts" }, acts || [])), scroll);
  scroll.addEventListener("scroll", () => el.classList.toggle("small", scroll.scrollTop > 40), { passive: true });
  scroll.append(h("h1", { class: "lt" }, title), body);
  $("#screens").append(el);
  return (screens[name] = { el, scroll, body, loaded: false, dirty: false });
}
const gearBtn = () => h("button", { class: "ibtn", "aria-label": "Settings", onclick: openSettings, html: ICON.gear });
function go(tab) {
  if (tab === current) { screens[tab].scroll.scrollTo({ top: 0, behavior: "smooth" }); if (tab === "search") $("#q") && $("#q").focus(); return; }
  current = tab;
  const idx = ["home", "subs", "library"].indexOf(tab);
  const tabs = $("#tabs"); tabs.classList.toggle("none", idx < 0); if (idx >= 0) tabs.style.setProperty("--i", idx);
  tabs.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.tab === tab));
  $(".searchbtn").classList.toggle("on", tab === "search");
  for (const k in screens) screens[k].el.classList.toggle("on", k === tab);
  const s = screens[tab];
  if (!s.loaded || s.dirty) { s.loaded = true; s.dirty = false; s.render(); }
  if (tab === "search" && !$("#q").value) setTimeout(() => $("#q").focus(), 350);
}

/* ---------------- Home */
const REGIONS = { AU: "Australia", IN: "India", US: "United States", GB: "United Kingdom", CA: "Canada", NZ: "New Zealand", SG: "Singapore", AE: "United Arab Emirates", IE: "Ireland", ZA: "South Africa", DE: "Germany", FR: "France", JP: "Japan", BR: "Brazil" };
function onboarding() {
  return h("div", null,
    h("div", { class: "hero" }, h("img", { class: "logo", src: "icon-192.png", alt: "" }), h("p", { class: "sub", style: "padding:0 0 10px;font-size:17px;color:#fff" }, "YouTube, minus the Shorts. One free key from Google and you're in.")),
    h("ol", { class: "steps" },
      h("li", null, "Open ", h("a", { href: "https://console.cloud.google.com/apis/library/youtube.googleapis.com", target: "_blank", rel: "noopener" }, "Google Cloud Console"), ", create a project and press ", h("b", null, "Enable"), " on YouTube Data API v3."),
      h("li", null, "Credentials, ", h("b", null, "Create credentials"), ", ", h("b", null, "API key"), ". Restrict it to this website's address so nobody else can use it."),
      h("li", null, "Paste it below. It stays on this phone.")),
    h("div", { class: "grp", style: "margin-top:18px" }, h("div", { class: "cell" }, h("input", { id: "ob-key", type: "password", placeholder: "AIza…", autocomplete: "off", autocapitalize: "off", spellcheck: "false", style: "text-align:left;color:#fff" }))),
    h("div", { style: "padding:0 var(--pad)" }, h("button", { class: "btn solid", onclick: () => saveKey($("#ob-key").value) }, "Start watching")));
}
async function saveKey(v) {
  v = (v || "").trim(); if (!v) return toast("Paste your key first");
  const prev = S.key; S.key = v; save("key"); memo.clear();
  try {
    await yt("videos", { part: "id", chart: "mostPopular", maxResults: 1, regionCode: S.region }, 0);
  } catch (e) { S.key = prev; save("key"); return toast(explain(e).slice(0, 80)); }
  if (!S.seeded && !S.subs.length) {
    S.seeded = true; save("seeded");
    for (const hd of ["@PewDiePie", "@Sidemen", "@LinusTechTips", "@MrWhoseTheBoss"]) { try { const c = (await findChannels(hd))[0]; if (c && !subscribed(c.id)) toggleSub(c); } catch (e) {} }
  }
  toast("You're in"); subsCache = null;
  Object.values(screens).forEach((s) => (s.dirty = true));
  if (overlays.length) back();
  screens[current].dirty = false; screens[current].render();
}
function buildHome() {
  const s = makeScreen("home", "Home", [h("button", { class: "ibtn", "aria-label": "Refresh", onclick: () => { subsCache = null; memo.clear(); s.render(); }, html: ICON.refresh }), gearBtn()]);
  s.render = async () => {
    const b = s.body; b.replaceChildren();
    if (!S.key) return b.append(onboarding());
    const parts = [];
    const cont = Object.entries(S.prog).filter(([, p]) => p.p > 20 && p.d && p.p / p.d < 0.94).sort((a, b2) => b2[1].u - a[1].u).slice(0, 10).map(([id]) => S.hist.find((x) => x.id === id)).filter(Boolean);
    if (cont.length) { b.append(h("div", { class: "h2", style: "margin-top:6px" }, "Continue watching"), hcards(cont)); ensureAvatars(cont.map((v) => v.chId)); }
    if (S.subs.length) {
      const holder = h("div", null, h("div", { class: "h2" }, "New from your channels", h("small", { onclick: () => go("subs") }, "See all")), skeleton(2));
      b.append(holder);
      subFeed().then((vids) => {
        holder.replaceChildren(h("div", { class: "h2" }, "New from your channels", h("small", { onclick: () => go("subs") }, "See all")));
        const top = vids.slice(0, 8);
        holder.append(top.length ? hcards(top) : h("p", { class: "empty" }, "No new videos yet."));
        ensureAvatars(top.map((v) => v.chId));
      }).catch((e) => holder.replaceChildren(errBox(e)));
    }
    b.append(h("div", { class: "h2" }, "Trending in " + (REGIONS[S.region] || S.region)));
    b.append(feed(trending, { empty: "Nothing trending right now." }));
    if (S.blocked) b.append(h("p", { class: "note", style: "text-align:center" }, S.blocked + " Shorts kept out of your feed."));
  };
}

/* ---------------- Subscriptions */
function buildSubs() {
  const s = makeScreen("subs", "Subscriptions", [gearBtn()]);
  s.render = () => {
    const b = s.body; b.replaceChildren();
    if (!S.key) return b.append(onboarding());
    const strip = h("div", { class: "strip" }, S.subs.map((c) => {
      const av = avatar(c.id, c.title); if (c.a) paintAv(av, c.a);
      return h("button", { class: "chi", onclick: () => openChannel(c.id) }, av, h("span", null, c.title));
    }), h("button", { class: "chi add", onclick: openAddChannel }, h("div", { class: "av", html: ICON.plus }), h("span", null, "Add")));
    b.append(strip);
    if (!S.subs.length) return b.append(h("p", { class: "empty" }, "Add the channels you actually watch. Their feeds come from YouTube's long-form upload lists, so Shorts never show up."));
    const box = h("div", null, skeleton(3)); b.append(box);
    subFeed().then((vids) => {
      box.replaceChildren(vids.length ? h("div", { class: "feed" }, vids.map((v) => videoCard(v, { queue: vids }))) : h("p", { class: "empty" }, "No recent videos."));
      ensureAvatars(vids.map((v) => v.chId));
    }).catch((e) => box.replaceChildren(errBox(e, s.render)));
  };
}
function openAddChannel() {
  const results = h("div"), input = h("input", { type: "text", placeholder: "@handle, channel link or name", autocapitalize: "off", autocorrect: "off", spellcheck: "false", enterkeyhint: "search" });
  async function run() {
    const q = input.value.trim(); if (!q) return;
    results.replaceChildren(h("div", { class: "spin" }));
    try {
      const list = await findChannels(q);
      results.replaceChildren(...(list.length ? list.map(chRow) : [h("p", { class: "empty", style: "margin:20px" }, "No channel found.")]));
    } catch (e) { results.replaceChildren(errBox(e, run)); }
  }
  function chRow(c) {
    const av = h("div", { class: "av" }, c.title.charAt(0)); paintAv(av, c.a);
    const btn = h("button", { class: "btn" + (subscribed(c.id) ? "" : " solid") }, subscribed(c.id) ? "Added" : "Add");
    btn.onclick = () => { const on = toggleSub(c); btn.textContent = on ? "Added" : "Add"; btn.classList.toggle("solid", !on); screens.subs.dirty = true; screens.home.dirty = true; };
    return h("div", { class: "chrow" }, av, h("div", { class: "mt" }, h("b", null, c.title), h("small", null, [c.handle, c.subs != null ? cnt(c.subs) + " subscribers" : null].filter(Boolean).join(" · "))), btn);
  }
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { input.blur(); run(); } });
  const sh = sheet("Add a channel", h("div", null, h("div", { class: "field" }, h("span", { html: ICON.search, style: "display:contents" }), input), results));
  setTimeout(() => input.focus(), 450);
  const closeFn = overlays[overlays.length - 1];
  overlays[overlays.length - 1] = () => { closeFn(); if (current === "subs") screens.subs.render(); };
}

/* ---------------- Search */
function buildSearch() {
  const s = makeScreen("search", "Search", []);
  let order = "relevance", last = "";
  const input = h("input", { id: "q", type: "search", placeholder: "Search videos, or paste a link", enterkeyhint: "search", autocapitalize: "off", autocorrect: "off", spellcheck: "false" });
  const res = h("div");
  const form = h("form", { class: "field", onsubmit: (e) => { e.preventDefault(); input.blur(); run(input.value); } }, h("span", { html: ICON.search, style: "display:contents" }), input);
  const chips = h("div", { class: "chips" }, [["relevance", "Relevance"], ["date", "Newest"], ["viewCount", "Most viewed"], ["rating", "Top rated"]].map(([k, t]) => h("button", { class: "chip" + (k === order ? " on" : ""), onclick(e) { order = k; chips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === e.currentTarget)); if (last) run(last); } }, t)));
  s.body.append(form, res);
  function recents() {
    res.replaceChildren(S.recents.length ? h("div", null, h("div", { class: "h2", style: "margin-top:4px" }, "Recent", h("small", { onclick: () => { S.recents = []; save("recents"); recents(); } }, "Clear")),
      h("div", { class: "grp" }, S.recents.map((q) => h("button", { class: "cell", style: "width:100%", onclick: () => { input.value = q; run(q); } }, h("span", { html: ICON.clock, style: "display:contents;color:var(--fg2)" }), h("span", { class: "sp", style: "text-align:left" }, q))))) : h("p", { class: "empty" }, "Search never shows Shorts."));
  }
  async function run(q) {
    q = (q || "").trim(); if (!q) return recents();
    const link = q.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|live\/|shorts\/))([\w-]{11})/);
    if (link) {
      if (/shorts\//.test(q)) { res.replaceChildren(h("p", { class: "empty" }, "That's a Short, so it's blocked here.")); return; }
      res.replaceChildren(h("div", { class: "spin" }));
      try { const [v] = await details([link[1]]); res.replaceChildren(); if (v) { play(v); input.value = ""; recents(); } else res.append(h("p", { class: "empty" }, "Couldn't find that video.")); } catch (e) { res.replaceChildren(errBox(e)); }
      return;
    }
    last = q; S.recents = [q, ...S.recents.filter((x) => x !== q)].slice(0, 10); save("recents");
    res.replaceChildren(chips, feed((tok) => searchVideos(q, order, tok), { empty: "No results without Shorts." }));
  }
  input.addEventListener("input", () => { if (!input.value) { last = ""; recents(); } });
  s.render = recents;
}

/* ---------------- Library */
function buildLibrary() {
  const s = makeScreen("library", "Library", [gearBtn()]);
  let tab = LS.get("libtab", "later");
  s.render = () => {
    const b = s.body; b.replaceChildren();
    const seg = h("div", { class: "seg" }, [["later", "Watch later"], ["hist", "History"]].map(([k, t]) => h("button", { class: k === tab ? "on" : "", onclick: () => { tab = k; LS.set("libtab", k); s.render(); } }, t + (S[k].length ? " · " + S[k].length : ""))));
    b.append(seg);
    const list = S[tab];
    if (!list.length) return b.append(h("p", { class: "empty" }, tab === "later" ? "Tap ••• on any video to save it for later." : "Videos you watch show up here."));
    b.append(h("div", { class: "list" }, list.map((v) => videoCard(v, { row: true, queue: list }))));
    ensureAvatars(list.map((v) => v.chId));
    if (tab === "hist") b.append(h("div", { style: "padding:16px var(--pad)" }, h("button", { class: "btn red", onclick: () => { S.hist = []; S.prog = {}; save("hist"); save("prog"); s.render(); } }, "Clear history")));
  };
}

/* ---------------- Channel page */
function openChannel(id) {
  if (!id) return;
  overlay("", (scroll) => {
    const head = h("div"), list = h("div");
    scroll.append(head, list);
    (async () => {
      head.append(h("div", { class: "spin", style: "margin-top:120px" }));
      try {
        const j = await yt("channels", { part: "snippet,statistics,brandingSettings", id }, 1800);
        const c = j.items && j.items[0] && cnorm(j.items[0]); if (!c) throw apiErr("notFound", "Channel not found.");
        const av = h("div", { class: "av", style: "width:84px;height:84px;font-size:32px" }, c.title.charAt(0)); paintAv(av, c.a);
        const btn = h("button", { class: "btn" }); const sync = () => { const on = subscribed(c.id); btn.textContent = on ? "Subscribed" : "Subscribe"; btn.classList.toggle("solid", !on); };
        btn.onclick = () => { toggleSub(c); sync(); screens.subs.dirty = true; screens.home.dirty = true; }; sync();
        head.replaceChildren(
          c.banner ? h("div", { style: "height:calc(var(--sat) + 120px);background:#0b0b0d center/cover url(" + c.banner + "=w1200)" }) : h("div", { style: "height:calc(var(--sat) + 70px)" }),
          h("div", { style: "display:flex;gap:16px;align-items:center;padding:16px var(--pad)" }, av, h("div", { class: "mt" }, h("b", { style: "font-size:22px;-webkit-line-clamp:2" }, c.title), h("small", null, [c.handle, c.subs != null ? cnt(c.subs) + " subscribers" : null].filter(Boolean).join(" · ")))),
          h("div", { style: "padding:0 var(--pad) 8px" }, btn), h("div", { class: "h2" }, "Videos"));
        list.append(feed((tok) => chanVideos(id, tok), { empty: "No long-form videos on this channel." }));
      } catch (e) { head.replaceChildren(h("div", { style: "height:90px" }), errBox(e)); }
    })();
  });
}

/* ---------------- Settings */
function openSettings() {
  const used = (S.quota.d === pacificDay() ? S.quota.n : 0);
  const keyIn = h("input", { type: "password", value: S.key, placeholder: "AIza…", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
  const tog = (k, onchange) => { const b = h("button", { class: "sw" + (S[k] ? " on" : ""), role: "switch", "aria-checked": String(S[k]), onclick() { S[k] = !S[k]; save(k); b.classList.toggle("on", S[k]); b.setAttribute("aria-checked", String(S[k])); subsCache = null; onchange && onchange(); } }); return b; };
  const region = h("select", { onchange() { S.region = this.value; save("region"); screens.home.dirty = true; memo.clear(); } }, Object.entries(REGIONS).map(([k, t]) => h("option", { value: k, selected: k === S.region }, t)));
  const dirtyAll = () => Object.values(screens).forEach((x) => (x.dirty = true));
  const hiddenCells = S.hidden.map((c) => { const row = h("div", { class: "cell" }, h("span", { class: "sp" }, c.title), h("button", { class: "btn", onclick: () => { S.hidden = S.hidden.filter((x) => x.id !== c.id); save("hidden"); row.remove(); subsCache = null; dirtyAll(); } }, "Unhide")); return row; });
  const sh = sheet("Settings", h("div", null,
    h("div", { class: "grp" },
      h("div", { class: "cell" }, h("span", null, "API key"), keyIn),
      h("div", { class: "cell", style: "justify-content:flex-end" }, h("button", { class: "btn solid", onclick: () => saveKey(keyIn.value) }, "Save and test"))),
    h("div", { class: "grp" },
      h("div", { class: "cell" }, h("span", { class: "sp" }, "Region", h("small", null, "For trending and search")), region),
      h("div", { class: "cell" }, h("span", { class: "sp" }, "Strict Shorts filter", h("small", null, "Also hide any video under 3 minutes")), tog("strict", dirtyAll)),
      h("div", { class: "cell" }, h("span", { class: "sp" }, "Autoplay next"), tog("autoplay"))),
    hiddenCells.length ? h("div", null, h("div", { class: "h2", style: "margin-top:0" }, "Hidden channels"), h("div", { class: "grp" }, hiddenCells)) : null,
    h("div", { class: "grp" }, h("div", { class: "cell", style: "display:block" }, h("div", { style: "display:flex;justify-content:space-between" }, h("span", null, "YouTube quota today"), h("span", { style: "color:var(--fg2)" }, used.toLocaleString() + " / 10,000")), h("div", { class: "meter" }, h("i", { style: "width:" + Math.min(100, used / 100) + "%" })), h("small", null, "A search costs 100, everything else 1. Resets at midnight Pacific."))),
    h("div", { class: "grp" }, h("div", { class: "cell" }, h("span", { class: "sp" }, "Shorts kept out so far"), h("span", { style: "color:var(--fg2)" }, S.blocked.toLocaleString()))),
    h("p", { class: "note" }, "Longform uses YouTube's official API and player, so ads inside videos still play. It is not signed in to your Google account: your subscriptions, history and Watch later live only on this phone."),
    h("div", { style: "padding:6px var(--pad)" }, h("button", { class: "btn red", onclick: () => { if (confirm("Erase the key, channels, history and everything else saved on this phone?")) { Object.keys(localStorage).filter((k) => k.startsWith("lf:")).forEach((k) => localStorage.removeItem(k)); location.reload(); } } }, "Erase everything"))));
  return sh;
}

/* ------------------------------------------------------------------ player */
const P = { yt: null, ready: false, v: null, queue: [], timer: null, playing: false, api: null };
function loadApi() {
  return P.api || (P.api = new Promise((res) => {
    if (window.YT && window.YT.Player) return res();
    window.onYouTubeIframeAPIReady = res;
    document.head.append(h("script", { src: "https://www.youtube.com/iframe_api" }));
  }));
}
function descNodes(text, seek) {
  const out = [], re = /(https?:\/\/[^\s]+|(?:\d{1,2}:)?\d{1,2}:\d{2})/g; let last = 0, m;
  while ((m = re.exec(text))) {
    out.push(text.slice(last, m.index)); last = m.index + m[0].length;
    if (/^https?:/.test(m[0])) out.push(h("a", { href: m[0], target: "_blank", rel: "noopener" }, m[0].replace(/^https?:\/\/(www\.)?/, "").slice(0, 38)));
    else { const sec = m[0].split(":").reverse().reduce((a, x, i) => a + (+x) * Math.pow(60, i), 0); out.push(h("button", { class: "ts", onclick: () => seek(sec) }, m[0])); }
  }
  out.push(text.slice(last)); return out;
}
function recordProgress() {
  if (!P.yt || !P.ready || !P.v) return;
  try {
    const t = P.yt.getCurrentTime(), d = P.yt.getDuration();
    if (d > 0 && t > 1) { S.prog[P.v.id] = { p: t, d, u: Date.now() }; save("prog"); }
  } catch (e) {}
}
function setPlaying(on) { P.playing = on; const b = $("#mini .pp"); if (b) b.innerHTML = on ? ICON.pause : ICON.play; }
function play(v, queue) {
  if (!v) return;
  P.v = v; P.queue = queue || [];
  S.hist = [snap(v), ...S.hist.filter((x) => x.id !== v.id)].slice(0, 100); save("hist");
  buildPlayerUI(v); showPlayer();
  loadApi().then(() => {
    const start = Math.max(0, Math.floor((S.prog[v.id] && progOf(v.id) < 0.94 ? S.prog[v.id].p : 0) - 2));
    if (P.yt) { if (P.ready) P.yt.loadVideoById({ videoId: v.id, startSeconds: start }); else P.pending = { videoId: v.id, startSeconds: start }; return; }
    P.yt = new YT.Player("ytp", {
      videoId: v.id, host: "https://www.youtube-nocookie.com",
      playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1, fs: 1, iv_load_policy: 3, color: "white", start, origin: location.origin },
      events: {
        onReady: () => { P.ready = true; if (P.pending) { P.yt.loadVideoById(P.pending); P.pending = null; } },
        onStateChange: (e) => {
          const st = e.data; setPlaying(st === 1);
          if (st === 1) { clearInterval(P.timer); P.timer = setInterval(recordProgress, 4000); }
          else { clearInterval(P.timer); recordProgress(); }
          if (st === 0 && S.autoplay) { const i = P.queue.findIndex((x) => x.id === P.v.id), nx = P.queue[i + 1]; if (nx) { P.v = nx; play(nx, P.queue); } }
        },
        onError: (e) => {
          const blocked = e.data === 101 || e.data === 150;
          $(".stage").append(h("div", { class: "perr" }, h("div", null, blocked ? "The uploader doesn't allow this video to play outside YouTube." : "This video can't be played right now."), h("a", { class: "btn solid", href: "https://www.youtube.com/watch?v=" + P.v.id, target: "_blank", rel: "noopener" }, "Open in YouTube")));
        },
      },
    });
  });
}
function buildPlayerUI(v) {
  const root = $("#player");
  const later = S.later.some((x) => x.id === v.id), c = chanOf(v.chId) || {};
  const ch = { id: v.chId, title: v.ch, a: c.a };
  const seek = (sec) => { try { P.yt.seekTo(sec, true); P.yt.playVideo(); } catch (e) {} };
  const desc = h("div", { class: "desc clamp" }, descNodes(v.desc || "", seek));
  desc.addEventListener("click", (e) => { if (e.target.closest("a,button")) return; desc.classList.toggle("clamp"); });
  const subBtn = h("button", { class: "btn" }), syncSub = () => { const on = subscribed(v.chId); subBtn.textContent = on ? "Subscribed" : "Subscribe"; subBtn.classList.toggle("solid", !on); };
  subBtn.onclick = () => { toggleSub(ch); syncSub(); screens.subs.dirty = true; screens.home.dirty = true; }; syncSub();
  const laterBtn = h("button", { class: "btn", html: ICON.clock + "<span>" + (later ? "Saved" : "Watch later") + "</span>" });
  laterBtn.onclick = () => { toggleLater(v); laterBtn.lastChild.textContent = S.later.some((x) => x.id === v.id) ? "Saved" : "Watch later"; };
  const av = avatar(v.chId, v.ch); ensureAvatars([v.chId]);
  const up = h("div");
  const body = h("div", { class: "pbody" },
    h("h1", null, v.title),
    h("p", { class: "sm" }, [v.views != null ? cnt(v.views) + " views" : null, v.pub ? ago(v.pub) : null].filter(Boolean).join(" · ")),
    h("div", { class: "chrow", onclick: () => { minimize(); setTimeout(() => openChannel(v.chId), 60); } }, av, h("div", { class: "mt" }, h("b", null, v.ch)), subBtn),
    h("div", { class: "pacts" }, laterBtn, h("button", { class: "btn", html: ICON.share + "<span>Share</span>", onclick: () => share(v) }), h("a", { class: "btn", href: "https://www.youtube.com/watch?v=" + v.id, target: "_blank", rel: "noopener", html: ICON.ext + "<span>YouTube</span>" })),
    v.desc ? desc : null,
    h("div", { class: "h2" }, "More from " + (v.ch || "this channel")), up);
  subBtn.addEventListener("click", (e) => e.stopPropagation());
  const grab = h("div", { class: "grab", onclick: minimize }, h("i"));
  enableDrag(grab);
  // the stage (and the iframe inside it) is created once and never moved, or the player would reload
  let stage = root.querySelector(".stage");
  if (!stage) { stage = h("div", { class: "stage" }, h("div", { id: "ytp" })); root.append(stage); }
  root.querySelectorAll(".grab,.pbody").forEach((n) => n.remove());
  root.insertBefore(grab, stage); root.append(body);
  stage.querySelectorAll(".perr").forEach((n) => n.remove());
  if (v.chId) up.append(feed((tok) => chanVideos(v.chId, tok).then((r) => ({ items: r.items.filter((x) => x.id !== v.id), next: r.next })), { row: true, empty: "No other videos." }));
  if (!P.queue.length && v.chId) chanVideos(v.chId).then((r) => { P.queue = [v, ...r.items.filter((x) => x.id !== v.id)]; }).catch(() => {});
}
function showPlayer() {
  const root = $("#player");
  $("#mini").hidden = true;
  root.classList.remove("gone"); root.classList.add("on"); root.setAttribute("aria-hidden", "false");
  if (!root.dataset.open) { root.dataset.open = "1"; pushOverlay(minimize.close); }
}
function minimize() { if ($("#player").dataset.open) history.back(); }
minimize.close = () => {
  const root = $("#player"); delete root.dataset.open; root.style.transform = ""; root.classList.remove("on", "drag");
  root.classList.add("gone"); root.setAttribute("aria-hidden", "true");
  showMini();
};
function showMini() {
  const v = P.v; if (!v) return;
  const m = $("#mini"); m.hidden = false;
  m.replaceChildren(
    h("div", { class: "th", style: "background-image:url(" + v.thumb + ")", onclick: () => reopen() }),
    h("div", { class: "mt", onclick: () => reopen(), style: "min-width:0;flex:1" }, h("b", null, v.title), h("small", null, v.ch)),
    h("button", { class: "ibtn pp", "aria-label": "Play or pause", html: P.playing ? ICON.pause : ICON.play, onclick: () => { try { P.playing ? P.yt.pauseVideo() : P.yt.playVideo(); } catch (e) {} } }),
    h("button", { class: "ibtn", "aria-label": "Close player", html: ICON.x, onclick: closePlayer }));
}
function reopen() { showPlayer(); }
function closePlayer() { recordProgress(); try { P.yt.stopVideo(); } catch (e) {} $("#mini").hidden = true; P.v = null; setPlaying(false); const root = $("#player"); root.classList.remove("gone"); root.replaceChildren(); P.yt = null; P.ready = false; }
function enableDrag(el) {
  const root = $("#player"); let y0 = null, dy = 0;
  el.addEventListener("touchstart", (e) => { y0 = e.touches[0].clientY; dy = 0; root.classList.add("drag"); }, { passive: true });
  el.addEventListener("touchmove", (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); root.style.transform = "translateY(" + dy + "px)"; }, { passive: true });
  el.addEventListener("touchend", () => { root.classList.remove("drag"); root.style.transform = ""; if (dy > 110) minimize(); y0 = null; });
}
document.addEventListener("visibilitychange", () => { if (document.hidden) recordProgress(); });

/* ------------------------------------------------------------------ boot */
buildHome(); buildSubs(); buildSearch(); buildLibrary();
$("#tabs").addEventListener("click", (e) => { const b = e.target.closest("button[data-tab]"); if (b) go(b.dataset.tab); });
$(".searchbtn").addEventListener("click", () => go("search"));
screens.home.el.classList.add("on"); screens.home.loaded = true; screens.home.render();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
if (location.hostname === "localhost") window.__lf = { S, isShort, visible };
})();
