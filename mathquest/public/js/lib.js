/* Kyun? - shared helpers. Classic script; also loaded by Node (server and tests). */
(function (root) {
  const GY = (root.GY = root.GY || {});
  GY.skills = {};
  GY.tags = {};
  GY.lessons = {};
  GY.missions = {};

  /** Register a skill. See test/validate.js for the contract every question must meet. */
  GY.skill = function (def) {
    if (GY.skills[def.id]) throw new Error("duplicate skill " + def.id);
    GY.skills[def.id] = def;
  };
  /** The "why" lesson for a skill. See test/validate.js for the contract. */
  GY.lesson = function (skillId, def) {
    if (GY.lessons[skillId]) throw new Error("duplicate lesson " + skillId);
    GY.lessons[skillId] = def;
  };
  /** A multi-step real-life story where maths is the tool. */
  GY.mission = function (def) {
    if (GY.missions[def.id]) throw new Error("duplicate mission " + def.id);
    GY.missions[def.id] = def;
  };
  /** Register misconception tags: {tagId: "Sentence a teacher can act on"} */
  GY.addTags = function (map) { Object.assign(GY.tags, map); };

  /* ---------- maths ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);
  const round = (x, dp = 6) => Math.round((x + Number.EPSILON) * 10 ** dp) / 10 ** dp;
  /** Indian digit grouping: 1234567 -> "12,34,567" */
  const inr = (n) => {
    const neg = n < 0;
    const [i, f] = String(Math.abs(n)).split(".");
    const last3 = i.slice(-3), rest = i.slice(0, -3);
    const g = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + last3 : last3;
    return (neg ? "−" : "") + g + (f ? "." + f : "");
  };
  /** Signed number with a real minus sign, for display. */
  const sn = (n) => (n < 0 ? "−" + Math.abs(n) : String(n));
  /** Stacked fraction HTML. */
  const frac = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
  /** Simplest form as a plain answer string: "3/4" or "2" */
  const simp = (n, d) => { const g = gcd(n, d) * (d < 0 ? -1 : 1); n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; };
  GY.math = { gcd, lcm, round, inr, sn, frac, simp };

  /* ---------- random ---------- */
  GY.rng = function (seed) {
    let s = seed >>> 0 || 1;
    const next = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
    for (let i = 0; i < 8; i++) next();
    const r = {
      next,
      /** integer in [a, b] inclusive */
      int: (a, b) => a + Math.floor(next() * (b - a + 1)),
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      bool: (p = 0.5) => next() < p,
      shuffle(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
      sample: (arr, n) => r.shuffle(arr).slice(0, n),
      name: () => r.pick(["Aarav", "Diya", "Kabir", "Meera", "Ishaan", "Anaya", "Rohan", "Saanvi", "Arjun", "Zoya", "Vivaan", "Kiara", "Farhan", "Tara", "Joseph", "Gurpreet"]),
      /**
       * Multiple choice. correct: string|number. wrongs: array of string|number|{label, tag}.
       * Duplicates of the answer or of each other are dropped. Returns {type, options, answer}.
       */
      mcq(correct, wrongs, n = 4) {
        const seen = new Set([String(correct)]);
        const opts = [];
        for (const w of wrongs) {
          const o = typeof w === "object" && w !== null ? { label: String(w.label), tag: w.tag } : { label: String(w) };
          if (!seen.has(o.label)) { seen.add(o.label); opts.push(o); }
          if (opts.length === n - 1) break;
        }
        // Top up numeric questions that lost a distractor to a collision.
        const num = typeof correct === "number" ? correct : /^-?\d+$/.test(correct) ? Number(correct) : null;
        for (let k = 1; num !== null && opts.length < n - 1; k++) {
          for (const v of [num + k, num - k]) {
            if (opts.length < n - 1 && (num < 0 || v >= 0) && !seen.has(String(v))) { seen.add(String(v)); opts.push({ label: String(v) }); }
          }
        }
        const all = r.shuffle([{ label: String(correct) }, ...opts]);
        return { type: "mcq", options: all, answer: all.findIndex((o) => o.label === String(correct)) };
      },
    };
    return r;
  };

  /* ---------- answer checking ---------- */
  /** Parse "3/4", "1 3/4", "-2.5", "1,200" to a number; NaN if not a number. */
  GY.parseNum = function (s) {
    s = String(s).trim().replace(/−/g, "-").replace(/,/g, "");
    let m;
    if ((m = s.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/))) return (m[1] ? -1 : 1) * (+m[2] + +m[3] / +m[4]);
    if ((m = s.match(/^(-?\d+)\/(-?\d+)$/))) return +m[2] ? +m[1] / +m[2] : NaN;
    return /^-?(\d+(\.\d*)?|\.\d+)$/.test(s) ? Number(s) : NaN;
  };
  const same = (a, b) => Math.abs(a - b) < 1e-9;
  /** Returns {correct, tag, note}. `given` shape depends on q.type. */
  GY.check = function (q, given) {
    if (q.type === "mcq") {
      const o = q.options[given];
      return { correct: given === q.answer, tag: given === q.answer ? null : (o && o.tag) || null };
    }
    if (q.type === "order") return { correct: JSON.stringify(given) === JSON.stringify(q.answer), tag: JSON.stringify(given) === JSON.stringify(q.answer) ? null : q.tag || null };
    if (q.type === "line") {
      const ok = same(given, q.answer);
      const w = !ok && (q.wrong || []).find((w) => same(w.value, given));
      return { correct: ok, tag: ok ? null : (w && w.tag) || q.tag || null };
    }
    if (q.type === "shade") return { correct: given === q.answer, tag: given === q.answer ? null : q.tag || null };
    // num
    const g = GY.parseNum(given), a = GY.parseNum(q.answer);
    if (same(g, a)) {
      if (q.simplest) {
        const m = String(given).trim().match(/(-?\d+)\/(\d+)$/);
        if (m && gcd(+m[1], +m[2]) !== 1) return { correct: false, tag: "not-simplest", note: "Right value! Now write it in its simplest form." };
      }
      return { correct: true, tag: null };
    }
    const w = (q.wrong || []).find((w) => same(GY.parseNum(w.value), g));
    return { correct: false, tag: (w && w.tag) || null };
  };
  GY.addTags({ "not-simplest": "Gets the value right but does not reduce fractions to simplest form" });

  /* ---------- SVG visuals (use currentColor and CSS classes so they theme) ---------- */
  const wrap = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" class="viz" style="max-width:${w}px" role="img" aria-label="${label || "diagram"}">${body}</svg>`;
  const txt = (x, y, s, extra = "") => `<text x="${x}" y="${y}" text-anchor="middle" ${extra}>${s}</text>`;
  const pt = (cx, cy, r, deg) => [round(cx + r * Math.cos((deg * Math.PI) / 180), 2), round(cy - r * Math.sin((deg * Math.PI) / 180), 2)];
  GY.svg = {
    wrap, txt, pt,
    fractionBar(n, d, width = 300) {
      const w = width / d;
      return wrap(width + 4, 48, Array.from({ length: d }, (_, i) => `<rect x="${2 + i * w}" y="4" width="${w}" height="40" class="${i < n ? "fill" : "empty"}"/>`).join(""), "fraction bar");
    },
    pie(n, d, size = 140) {
      const c = size / 2, R = c - 4;
      let s = "";
      for (let i = 0; i < d; i++) {
        const [x1, y1] = pt(c, c, R, 90 - (360 / d) * i), [x2, y2] = pt(c, c, R, 90 - (360 / d) * (i + 1));
        s += d === 1 ? `<circle cx="${c}" cy="${c}" r="${R}" class="${n ? "fill" : "empty"}"/>` : `<path d="M${c} ${c}L${x1} ${y1}A${R} ${R} 0 0 1 ${x2} ${y2}Z" class="${i < n ? "fill" : "empty"}"/>`;
      }
      return wrap(size, size, s, "fraction circle");
    },
    /** marks: [{v, label}] drawn as dots */
    numberLine(min, max, step, marks = [], labelEvery = 1) {
      const W = 340, X = (v) => round(20 + ((v - min) / (max - min)) * (W - 40), 2);
      let s = `<line x1="10" y1="34" x2="${W - 10}" y2="34" class="ink"/>`;
      const n = Math.round((max - min) / step);
      for (let i = 0; i <= n; i++) {
        const v = round(min + i * step);
        s += `<line x1="${X(v)}" y1="28" x2="${X(v)}" y2="40" class="ink"/>`;
        if (i % labelEvery === 0) s += txt(X(v), 58, sn(v));
      }
      for (const m of marks) s += `<circle cx="${X(m.v)}" cy="34" r="6" class="fill"/>` + txt(X(m.v), 18, m.label || "");
      return wrap(W, 66, s, "number line");
    },
    /** an angle of `deg` degrees at the vertex */
    angle(deg, label = "") {
      const cx = 150, cy = 130, R = 115;
      const [x, y] = pt(cx, cy, R, deg), [ax, ay] = pt(cx, cy, 30, 0), [bx, by] = pt(cx, cy, 30, deg);
      const [lx, ly] = pt(cx, cy, 52, deg / 2);
      return wrap(300, deg > 180 ? 260 : 145, `<path d="M${cx + R} ${cy}L${cx} ${cy}L${x} ${y}" class="ink none"/><path d="M${ax} ${ay}A30 30 0 ${deg > 180 ? 1 : 0} 0 ${bx} ${by}" class="accent none"/>` + txt(lx, ly + 4, label), "angle");
    },
    /** labelled rectangle, sides given as text */
    rect(wLabel, hLabel, ratio = 1.6) {
      const h = 110, w = Math.max(60, Math.min(230, h * ratio));
      return wrap(w + 90, h + 45, `<rect x="45" y="10" width="${w}" height="${h}" class="soft"/>` + txt(45 + w / 2, h + 32, wLabel) + txt(22, 14 + h / 2, hLabel), "rectangle");
    },
    /** data: [{label, value}] */
    bars(data, unit = "") {
      const max = Math.max(...data.map((d) => d.value), 1), bw = 46, W = data.length * bw + 20;
      const s = data.map((d, i) => { const h = (d.value / max) * 110, x = 15 + i * bw; return `<rect x="${x}" y="${130 - h}" width="30" height="${h}" class="fill"/>` + txt(x + 15, 123 - h, d.value + unit) + txt(x + 15, 148, d.label); }).join("");
      return wrap(W, 156, s + `<line x1="8" y1="130" x2="${W - 8}" y2="130" class="ink"/>`, "bar chart");
    },
    /** dot grid / array, for multiplication and factors */
    dots(rows, cols) {
      let s = "";
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += `<circle cx="${12 + c * 20}" cy="${12 + r * 20}" r="7" class="fill"/>`;
      return wrap(cols * 20 + 4, rows * 20 + 4, s, "dot array");
    },
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
