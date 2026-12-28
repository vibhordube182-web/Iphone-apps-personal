/* "Play with it" models. Each lab is a few controls plus a pure render(values, state) -> {view, say}.
   Lesson files choose one with {type, ...params}. */
(function (root) {
  const GY = (root.GY = root.GY || {});
  const { gcd, inr, sn, frac, simp, round } = GY.math;
  const { wrap, txt, pt } = GY.svg;
  const R = (x, y, w, h, cls, extra = "") => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" class="${cls}" ${extra}/>`;
  const L = (x1, y1, x2, y2, cls = "ink") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
  const C = (x, y, r, cls) => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`;
  const P = (pts, cls) => `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" class="${cls}"/>`;
  const S = (id, label, min, max, value, step = 1) => ({ id, label, min, max, step, value: Math.min(max, Math.max(min, value)) });
  const angleName = (d) => (d < 90 ? "acute" : d === 90 ? "a right angle" : d < 180 ? "obtuse" : d === 180 ? "a straight angle" : d < 360 ? "reflex" : "a full turn");
  const bar = (y, n, d, cls = "fill") => Array.from({ length: d }, (_, i) => R(10 + (i * 300) / d, y, 300 / d, 38, i < n ? cls : "empty")).join("");
  const roman = (n) => [["C", 100], ["XC", 90], ["L", 50], ["XL", 40], ["X", 10], ["IX", 9], ["V", 5], ["IV", 4], ["I", 1]].reduce((s, [r, v]) => { while (n >= v) { s += r; n -= v; } return s; }, "");
  const isPrime = (n) => n > 1 && Array.from({ length: Math.floor(Math.sqrt(n)) - 1 }, (_, i) => i + 2).every((d) => n % d);

  const labs = {
    fraction: (p) => ({
      controls: [S("d", "Cut into", 1, 12, p.d || 4), S("n", "Take", 0, 12, p.n ?? 1)],
      render: ({ n, d }) => { const k = Math.min(n, d); return { view: GY.svg.pie(k, d, 180) + GY.svg.fractionBar(k, d), say: `${frac(k, d)} = ${round(k / d, 3)} = ${round((k / d) * 100, 1)}%` }; },
    }),
    "fraction-compare": (p) => ({
      controls: [S("a", "Top A", 0, 12, p.a ?? 1), S("b", "Parts A", 1, 12, p.b || 2), S("c", "Top B", 0, 12, p.c ?? 2), S("d", "Parts B", 1, 12, p.d || 4)],
      render: ({ a, b, c, d }) => { a = Math.min(a, b); c = Math.min(c, d); return { view: wrap(320, 96, bar(4, a, b) + bar(52, c, d), "two fraction bars"), say: `${frac(a, b)} ${a * d === c * b ? "=" : a * d > c * b ? "&gt;" : "&lt;"} ${frac(c, d)}` }; },
    }),
    "fraction-add": (p) => ({
      controls: [S("a", "First: take", 0, 6, p.a ?? 1), S("b", "out of", 2, 6, p.b || 2), S("c", "Second: take", 0, 6, p.c ?? 1), S("d", "out of", 2, 6, p.d || 3)],
      render: ({ a, b, c, d }) => {
        a = Math.min(a, b); c = Math.min(c, d);
        const m = (b * d) / gcd(b, d), x = (a * m) / b, y = (c * m) / d;
        const cells = (top, n, cls) => Array.from({ length: m }, (_, i) => R(10 + (i * 300) / m, top, 300 / m, 30, i < n ? cls : "empty")).join("");
        const rows = Math.max(1, Math.ceil((x + y) / m));
        const sum = Array.from({ length: rows * m }, (_, i) => R(10 + ((i % m) * 300) / m, 100 + Math.floor(i / m) * 34, 300 / m, 30, i < x ? "fill" : i < x + y ? "accent" : "empty")).join("");
        return { view: wrap(320, 104 + rows * 34, cells(4, x, "fill") + cells(40, y, "accent") + txt(160, 90, `cut both into ${m} equal pieces`) + sum, "adding fractions"), say: `${frac(x, m)} + ${frac(y, m)} = ${frac(x + y, m)}` };
      },
    }),
    "fraction-grid": (p) => ({
      controls: [S("a", "Across: take", 1, 6, p.a || 2), S("b", "out of", 2, 6, p.b || 3), S("c", "Down: take", 1, 6, p.c || 1), S("d", "out of", 2, 6, p.d || 2)],
      render: ({ a, b, c, d }) => {
        a = Math.min(a, b); c = Math.min(c, d);
        let s = "";
        for (let r = 0; r < d; r++) for (let k = 0; k < b; k++) s += R(10 + (k * 240) / b, 10 + (r * 180) / d, 240 / b, 180 / d, k < a && r < c ? "fill" : k < a || r < c ? "soft" : "empty");
        return { view: wrap(260, 200, s, "fraction of a fraction"), say: `${frac(c, d)} of ${frac(a, b)} = ${frac(a * c, b * d)}` };
      },
    }),
    balance: (p) => ({
      // a boxes + b weights on the left, c weights on the right
      controls: [],
      init: { a: p.a || 2, b: p.b ?? 3, x: p.x || 4, c: (p.a || 2) * (p.x || 4) + (p.b ?? 3), tilt: 0 },
      actions: [
        { label: "Take 1 from both sides", run: (s) => { if (s.b && !s.tilt) { s.b--; s.c--; } } },
        { label: "Take 1 from left only", run: (s) => { if (s.b && !s.tilt) { s.b--; s.tilt = 1; } } },
        { label: "Share both sides equally", run: (s) => { if (!s.b && s.a > 1 && !s.tilt) { s.c /= s.a; s.a = 1; } } },
        { label: "Start again", run: (s, init) => Object.assign(s, init) },
      ],
      render: (_, s) => {
        const dy = s.tilt * 14;
        let g = P([[170, 112], [150, 150], [190, 150]], "soft") + L(50, 112 - dy, 290, 112 + dy) + L(20, 112 - dy, 140, 112 - dy) + L(200, 112 + dy, 320, 112 + dy);
        for (let i = 0; i < s.a; i++) g += R(24 + i * 30, 80 - dy, 27, 30, "fill") + txt(37 + i * 30, 72 - dy, "x");
        for (let i = 0; i < s.b; i++) g += C(32 + (i % 8) * 14, 48 - Math.floor(i / 8) * 14 - dy, 6, "accent");
        for (let i = 0; i < s.c; i++) g += C(208 + (i % 8) * 14, 102 - Math.floor(i / 8) * 14 + dy, 6, "accent");
        const left = `${s.a > 1 ? s.a : ""}x${s.b ? " + " + s.b : ""}`;
        return { view: wrap(340, 156, g, "balance scale"), say: s.tilt ? "It tipped over! The two sides are not equal any more." : s.a === 1 && !s.b ? `x = <b>${s.c}</b>. You solved it!` : `${left} = ${s.c}` };
      },
    }),
    jumps: (p) => ({
      controls: [S("start", "Start at", p.min ?? -10, p.max ?? 10, p.start ?? 0), S("jump", "Jump by", -10, 10, p.jump ?? 3)],
      render: ({ start, jump }) => {
        const min = p.min ?? -10, max = p.max ?? 10, end = start + jump, lo = Math.min(min, end), hi = Math.max(max, end);
        const X = (v) => 20 + ((v - lo) / (hi - lo)) * 320;
        const show = (v) => (p.den ? (v < 0 ? "−" : "") + simp(Math.abs(v), p.den) : sn(v));
        let g = L(10, 70, 350, 70);
        for (let v = lo; v <= hi; v++) g += L(X(v), 65, X(v), 75) + ((v - lo) % Math.ceil((hi - lo) / 10) === 0 ? txt(X(v), 92, show(v)) : "");
        if (jump) g += `<path d="M${X(start)} 66 Q${(X(start) + X(end)) / 2} 0 ${X(end)} 66" class="accent none"/>`;
        g += C(X(start), 70, 5, "empty") + C(X(end), 70, 7, "fill");
        return { view: wrap(360, 98, g, "number line"), say: `${show(start)} ${jump < 0 ? "+ (" + show(jump) + ")" : "+ " + show(jump)} = <b>${show(end)}</b>` };
      },
    }),
    array: (p) => ({
      controls: [S("n", "Number of laddoos", 1, p.max || 48, p.n || 12), S("r", "Rows", 1, 12, p.r || 2)],
      render: ({ n, r }) => {
        const c = Math.ceil(n / r), left = r * c - n;
        let g = "";
        for (let i = 0; i < n; i++) g += C(14 + (i % c) * Math.min(22, 300 / c), 14 + Math.floor(i / c) * 22, Math.min(9, 130 / c), "fill");
        const f = Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
        const extra = isPrime(n) ? `${n} is prime: only one row or one long line works.` : Number.isInteger(Math.sqrt(n)) ? `${n} is a square number: it can make a perfect square.` : "";
        return { view: wrap(320, r * 22 + 8, g, "dots in rows"), say: `${left ? `${r} rows leaves a gap, so ${r} is not a factor.` : `<b>${r} × ${c} = ${n}</b>`}<br>Factors of ${n}: ${f.join(", ")}. ${extra}` };
      },
    }),
    area: (p) => ({
      controls: [S("w", p.tenths ? "Across (tenths)" : "Length (m)", 1, 12, p.w || 5), S("h", p.tenths ? "Down (tenths)" : "Breadth (m)", 1, 10, p.h || 3)],
      render: ({ w, h }) => {
        let g = "";
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) g += R(10 + x * 24, 10 + y * 24, 24, 24, "soft");
        g += R(10, 10, w * 24, h * 24, "accent none");
        return { view: wrap(Math.max(160, w * 24 + 20), h * 24 + 20, g, "floor tiles"), say: p.tenths ? `${w / 10} × ${h / 10} = <b>${(w * h) / 100}</b><br>${w * h} tiny squares, each one hundredth` : `Tiles inside (area): <b>${w * h} m²</b><br>Fence around (perimeter): <b>${2 * (w + h)} m</b>` };
      },
    }),
    cuboid: (p) => ({
      controls: [S("l", "Length", 1, 8, p.l || 4), S("w", "Width", 1, 6, p.w || 3), S("h", "Height", 1, 6, p.h || 2)],
      render: ({ l, w, h }) => {
        const u = 22, d = 11;
        let g = "";
        for (let z = w - 1; z >= 0; z--) for (let y = 0; y < h; y++) for (let x = 0; x < l; x++) {
          const X = 20 + x * u + z * d, Y = 80 + (6 - y) * u - z * d - u;
          g += R(X, Y, u, u, "soft") + P([[X, Y], [X + d, Y - d], [X + u + d, Y - d], [X + u, Y]], "empty") + P([[X + u, Y], [X + u + d, Y - d], [X + u + d, Y + u - d], [X + u, Y + u]], "fill");
        }
        return { view: wrap(270, 240, g, "stack of unit cubes"), say: `${l} × ${w} × ${h} = <b>${l * w * h} cubes</b><br>Paper to wrap it: <b>${2 * (l * w + w * h + l * h)} squares</b>` };
      },
    }),
    angle: (p) => ({
      controls: [S("d", "Turn (degrees)", 0, 360, p.deg ?? 60, 5)],
      render: ({ d }) => ({ view: d === 360 ? wrap(300, 260, C(150, 130, 30, "accent none") + L(150, 130, 265, 130), "full turn") : GY.svg.angle(d, d + "°"), say: `${d}° is <b>${d === 0 ? "no turn yet" : angleName(d)}</b>` }),
    }),
    "angle-pair": (p) => ({
      controls: [S("d", "Move the arm", 10, 170, p.deg ?? 50, 5)],
      render: ({ d }) => { const [x, y] = pt(160, 130, 110, d); return { view: wrap(320, 145, L(20, 130, 300, 130) + L(160, 130, x, y, "accent") + txt(...pt(160, 134, 48, d / 2), d + "°") + txt(...pt(160, 134, 48, (180 + d) / 2), 180 - d + "°"), "two angles on a line"), say: `${d}° + ${180 - d}° = <b>180°</b>, always` }; },
    }),
    parallel: (p) => ({
      controls: [S("d", "Tilt the crossing road", 30, 150, p.deg ?? 60, 5)],
      render: ({ d }) => {
        const dx = 90 / Math.tan((d * Math.PI) / 180) / 2, b = [160 - dx, 135], t = [160 + dx, 45];
        const lab = (c, at, v, cls) => txt(...pt(c[0], c[1] + 4, 28, at), v + "°", cls);
        return { view: wrap(320, 180, L(20, 45, 300, 45) + L(20, 135, 300, 135) + L(160 - dx * 1.7, 166, 160 + dx * 1.7, 14, "accent") + lab(t, d / 2, d) + lab(t, (180 + d) / 2, 180 - d) + lab(b, d / 2, d) + lab(b, (180 + d) / 2, 180 - d), "parallel lines and a transversal"), say: `The same two angles, ${d}° and ${180 - d}°, appear at both crossings.` };
      },
    }),
    triangle: (p) => ({
      controls: [S("a", "Left angle", 20, 120, p.a ?? 60, 5), S("b", "Right angle", 20, 120, p.b ?? 60, 5)],
      render: ({ a, b }) => {
        b = Math.min(b, 160 - a);
        const c = 180 - a - b, rad = Math.PI / 180, side = Math.sin(b * rad) / Math.sin(c * rad);
        const raw = [[0, 0], [1, 0], [side * Math.cos(a * rad), side * Math.sin(a * rad)]];
        const xs = raw.map((v) => v[0]), k = Math.min(260 / (Math.max(...xs) - Math.min(...xs)), 150 / raw[2][1]);
        const q = raw.map(([x, y]) => [round(30 + (x - Math.min(...xs)) * k, 1), round(175 - y * k, 1)]);
        const strip = `<div class="angle-sum"><i style="flex:${a}">${a}°</i><i style="flex:${b}">${b}°</i><i style="flex:${c}">${c}°</i></div>`;
        return { view: wrap(320, 190, P(q, "soft"), "triangle") + strip, say: `${a}° + ${b}° + ${c}° = <b>180°</b>. The three corners always make a straight line.` };
      },
    }),
    polygon: (p) => ({
      controls: [S("n", "Number of sides", 3, 10, p.n || 4)],
      render: ({ n }) => {
        const q = Array.from({ length: n }, (_, i) => pt(120, 110, 90, 90 + (360 / n) * i));
        const cuts = q.slice(2, -1).map((v) => L(q[0][0], q[0][1], v[0], v[1], "accent")).join("");
        return { view: wrap(240, 215, P(q, "soft") + cuts, "regular polygon"), say: `${n} sides · ${n - 2} triangle${n > 3 ? "s" : ""} inside, so the angles add to <b>${(n - 2) * 180}°</b><br>Lines of symmetry: ${n}` };
      },
    }),
    circle: (p) => ({
      controls: [S("r", "Radius (cm)", 1, 10, p.r || 4)],
      render: ({ r }) => ({ view: wrap(320, 210, C(160, 92, r * 8, "soft") + L(160, 92, 160 + r * 8, 92, "accent") + txt(160 + r * 4, 86, r) + L(160 - (r * 8 * 3.14) / 2, 195, 160 + (r * 8 * 3.14) / 2, 195, "accent") + txt(160, 188, "the edge, unrolled"), "circle"), say: `Diameter ${2 * r} cm · Edge ≈ <b>${round(2 * 3.14 * r, 2)} cm</b> · Area ≈ ${round(3.14 * r * r, 2)} cm²` }),
    }),
    pythagoras: (p) => ({
      controls: [S("a", "Side a", 2, 8, p.a || 3), S("b", "Side b", 2, 8, p.b || 4)],
      render: ({ a, b }) => {
        const k = 11, o = [120, 180], A = [o[0] + a * k, o[1]], B = [o[0], o[1] - b * k];
        const ux = B[1] - A[1], uy = A[0] - B[0]; // outward normal of the slant side
        const c = Math.sqrt(a * a + b * b);
        return { view: wrap(320, 290, R(o[0], o[1], a * k, a * k, "soft") + R(o[0] - b * k, B[1], b * k, b * k, "soft") + P([A, B, [B[0] - ux, B[1] - uy], [A[0] - ux, A[1] - uy]], "accent") + P([o, A, B], "fill") + txt(o[0] + (a * k) / 2, o[1] + (a * k) / 2 + 4, a * a) + txt(o[0] - (b * k) / 2, o[1] - (b * k) / 2 + 4, b * b) + txt((A[0] + B[0]) / 2 - ux / 2, (A[1] + B[1]) / 2 - uy / 2 + 4, a * a + b * b), "squares on the sides of a right triangle"), say: `${a * a} + ${b * b} = <b>${a * a + b * b}</b>, so the slant side is ${Number.isInteger(c) ? c : "about " + round(c, 2)}` };
      },
    }),
    shop: (p) => {
      const mode = p.mode || "discount";
      return {
        controls: mode === "interest" ? [S("price", "Money saved (₹)", 1000, 50000, p.price || 10000, 1000), S("rate", "Interest % a year", 1, 15, p.rate || 8), S("years", "Years", 1, 20, p.years || 5)]
          : [S("price", mode === "profit" ? "You bought it for (₹)" : "Price tag (₹)", 100, 2000, p.price || 800, 50), mode === "profit" ? S("sell", "You sell it for (₹)", 50, 2500, p.sell || 1000, 50) : S("rate", "Discount %", 0, 90, p.rate ?? 25, 5)],
        render: (v) => {
          if (mode === "interest") {
            const si = v.price * (1 + (v.rate * v.years) / 100), ci = v.price * (1 + v.rate / 100) ** v.years;
            return { view: GY.svg.bars([{ label: "Start", value: v.price }, { label: "Simple", value: Math.round(si) }, { label: "Compound", value: Math.round(ci) }]), say: `After ${v.years} years: simple ₹${inr(Math.round(si))}, compound <b>₹${inr(Math.round(ci))}</b>` };
          }
          if (mode === "profit") {
            const d = v.sell - v.price;
            return { view: GY.svg.bars([{ label: "Cost", value: v.price }, { label: "Selling", value: v.sell }]), say: d === 0 ? "No profit, no loss." : `${d > 0 ? "Profit" : "Loss"} <b>₹${inr(Math.abs(d))}</b> = ${round((Math.abs(d) / v.price) * 100, 1)}% of the cost` };
          }
          const off = (v.price * v.rate) / 100;
          return { view: wrap(320, 50, R(10, 8, 300, 34, "empty") + R(10, 8, 300 * (1 - v.rate / 100), 34, "fill"), "price after discount"), say: `You save ₹${inr(round(off, 2))} and pay <b>₹${inr(round(v.price - off, 2))}</b>` };
        },
      };
    },
    ratio: (p) => {
      const names = p.names || ["lemon", "water"], a = p.a || 1, b = p.b || 4;
      return {
        controls: [S("k", "How many batches", 1, 6, 1)],
        render: ({ k }) => {
          const dots = (n, y, cls) => Array.from({ length: n }, (_, i) => C(12 + (i % 15) * 20, y + Math.floor(i / 15) * 20, 8, cls)).join("");
          const rowsA = Math.ceil((a * k) / 15), rowsB = Math.ceil((b * k) / 15), y2 = rowsA * 20 + 40;
          return { view: wrap(310, y2 + rowsB * 20 + 4, txt(155, 12, names[0]) + dots(a * k, 28, "accent") + txt(155, y2 - 6, names[1]) + dots(b * k, y2 + 10, "fill"), "mixture"), say: `${a * k} : ${b * k} is the same taste as <b>${a} : ${b}</b>` };
        },
      };
    },
    speed: (p) => ({
      controls: [S("s", "Speed (km/h)", 5, 120, p.speed || 40, 5), S("t", "Time (hours)", 1, 8, p.time || 2)],
      render: ({ s, t }) => ({ view: wrap(330, 70, L(10, 50, 320, 50) + Array.from({ length: t }, (_, i) => L(10 + ((i + 1) / 8) * ((s * 310) / 120), 42, 10 + ((i + 1) / 8) * ((s * 310) / 120), 58)).join("") + `<text x="${10 + ((t / 8) * s * 310) / 120}" y="34" text-anchor="middle" style="font-size:28px">🚌</text>`, "bus journey"), say: `${s} km every hour × ${t} h = <b>${s * t} km</b>` }),
    }),
    workers: (p) => ({
      controls: [S("w", "Painters", 1, 12, p.workers || 4)],
      render: ({ w }) => { const total = p.total || 24; return { view: wrap(320, 80, Array.from({ length: w }, (_, i) => `<text x="${20 + i * 26}" y="30" text-anchor="middle" style="font-size:22px">🧑‍🎨</text>`).join("") + R(10, 46, 300, 22, "empty") + R(10, 46, 300 / w, 22, "fill"), "painters and days"), say: `${w} painter${w > 1 ? "s" : ""} need <b>${round(total / w, 1)} days</b>. ${w} × ${round(total / w, 1)} = ${total} painter-days, always.` }; },
    }),
    data: (p) => {
      const start = (p.values || [3, 5, 2, 5, 8]).slice(0, 6);
      return {
        controls: start.map((v, i) => S("v" + i, (p.labels || ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"])[i], 0, p.max || 20, v)),
        render: (v) => {
          const vals = start.map((_, i) => v["v" + i]), sorted = vals.slice().sort((a, b) => a - b), n = vals.length;
          const count = {}; vals.forEach((x) => (count[x] = (count[x] || 0) + 1));
          const top = Math.max(...Object.values(count));
          const mode = top === 1 ? "none" : Object.keys(count).filter((k) => count[k] === top).join(" and ");
          const median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
          const labels = p.labels || ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
          const top2 = Math.max(...vals, 1), at = vals.map((v, i) => [30 + i * 50, round(120 - (v / top2) * 100, 1)]);
          const view = p.line ? wrap(30 + (n - 1) * 50 + 30, 148, L(8, 120, 30 + (n - 1) * 50 + 22, 120) + `<polyline points="${at.map((q) => q.join(",")).join(" ")}" class="ink none"/>` + at.map(([x, y], i) => C(x, y, 6, "fill") + txt(x, y - 11, vals[i]) + txt(x, 140, labels[i])).join(""), "line graph")
            : GY.svg.bars(vals.map((value, i) => ({ value, label: labels[i] })));
          return { view, say: `Mean <b>${round(vals.reduce((a, b) => a + b, 0) / n, 2)}</b> · Median <b>${median}</b> · Mode <b>${mode}</b>` };
        },
      };
    },
    chance: (p) => ({
      controls: [S("red", "Red balls", 0, 10, p.red ?? 3), S("blue", "Blue balls", 1, 10, p.blue ?? 1)],
      init: { drawn: 0, hits: 0, key: "" },
      actions: [10, 100].map((n) => ({ label: `Draw ${n} times`, run: (s, _, v) => { for (let i = 0; i < n; i++) { s.drawn++; if (Math.random() < v.red / (v.red + v.blue)) s.hits++; } } })),
      render: ({ red, blue }, s) => {
        if (s.key !== red + ":" + blue) Object.assign(s, { drawn: 0, hits: 0, key: red + ":" + blue });
        const balls = Array.from({ length: red + blue }, (_, i) => C(20 + (i % 10) * 28, 20 + Math.floor(i / 10) * 28, 11, i < red ? "accent" : "fill")).join("");
        return { view: wrap(290, red + blue > 10 ? 70 : 42, balls, "bag of balls"), say: `Chance of red = ${frac(red, red + blue)} (about ${Math.round((red / (red + blue)) * 100)}%)<br>${s.drawn ? `In ${s.drawn} draws, red came ${s.hits} times (${Math.round((s.hits / s.drawn) * 100)}%)` : "Press a button and test it."}` };
      },
    }),
    pattern: (p) => {
      const mul = p.op === "mul", start = p.start ?? (mul ? 1 : 4), step = p.step ?? (mul ? 2 : 3);
      return {
        controls: [S("n", p.label || "Which term?", 1, mul ? 10 : 30, 4)],
        render: ({ n }) => {
          const term = (i) => (mul ? start * step ** (i - 1) : start + step * (i - 1));
          const list = Array.from({ length: Math.min(n, 10) }, (_, i) => `<span class="term">${inr(term(i + 1))}</span>`).join("");
          const rule = mul ? (start === 1 ? "" : start + " × ") + `${step}<sup>${n - 1}</sup>` : `${start} + ${step} × ${n - 1}`;
          return { view: `<div class="terms">${list}${n > 10 ? '<span class="term">…</span>' : ""}</div>`, say: `Term ${n} = ${rule} = <b>${inr(term(n))}</b>` };
        },
      };
    },
    placevalue: (p) => {
      const names = ["Ones", "Tens", "Hundreds", "Thousands", "Ten thousands", "Lakhs"], n0 = String(p.number || 4527).padStart(1, "0");
      const places = Math.min(6, Math.max(n0.length, 4));
      return {
        controls: Array.from({ length: places }, (_, i) => places - 1 - i).map((i) => S("d" + i, names[i], 0, 9, Math.floor((p.number || 4527) / 10 ** i) % 10)),
        render: (v) => { const parts = Array.from({ length: places }, (_, i) => places - 1 - i).map((i) => v["d" + i] * 10 ** i); return { view: `<div class="terms big">${inr(parts.reduce((a, b) => a + b, 0))}</div>`, say: parts.filter(Boolean).map((x) => inr(x)).join(" + ") || "0" }; },
      };
    },
    roman: (p) => ({
      controls: [S("n", "Number", 1, 399, p.n || 14)],
      render: ({ n }) => ({ view: `<div class="terms big">${roman(n)}</div>`, say: `${n} in Roman numerals. Try doing 48 + 36 this way!` }),
    }),
    clock: (p) => ({
      controls: [S("h", "Hour", 1, 12, p.h || 3), S("m", "Minutes", 0, 55, p.m ?? 20, 5)],
      render: ({ h, m }) => {
        const face = Array.from({ length: 12 }, (_, i) => txt(...pt(100, 105, 74, 90 - (i + 1) * 30), i + 1)).join("");
        const [hx, hy] = pt(100, 100, 45, 90 - (h % 12) * 30 - m / 2), [mx, my] = pt(100, 100, 62, 90 - m * 6);
        return { view: wrap(200, 200, C(100, 100, 92, "soft") + face + L(100, 100, hx, hy) + L(100, 100, mx, my, "accent") + C(100, 100, 5, "fill"), "clock"), say: `${h}:${String(m).padStart(2, "0")} · ${(h % 12) * 60 + m} minutes after 12 o’clock` };
      },
    }),
    units: (p) => {
      const w = p.kind === "weight";
      return {
        controls: [S("x", w ? "Grams" : "Centimetres", w ? 100 : 10, w ? 5000 : 500, w ? 1250 : 135, w ? 50 : 5)],
        render: ({ x }) => ({ view: wrap(320, 46, R(10, 10, 300, 24, "empty") + R(10, 10, (300 * x) / (w ? 5000 : 500), 24, "fill"), "measure"), say: w ? `${inr(x)} g = <b>${x / 1000} kg</b> = ${inr(x * 1000)} mg` : `${x} cm = <b>${x / 100} m</b> = ${inr(x * 10)} mm` }),
      };
    },
    grid: (p) => ({
      controls: [S("x", "Steps east", 0, 8, p.x ?? 3), S("y", "Steps north", 0, 8, p.y ?? 5)],
      render: ({ x, y }) => {
        let g = "";
        for (let i = 0; i <= 8; i++) g += L(30 + i * 28, 10, 30 + i * 28, 234, "grid") + L(30, 234 - i * 28, 254, 234 - i * 28, "grid") + txt(30 + i * 28, 250, i) + txt(16, 238 - i * 28, i);
        g += `<path d="M30 234H${30 + x * 28}V${234 - y * 28}" class="accent none"/>` + C(30 + x * 28, 234 - y * 28, 8, "fill");
        return { view: wrap(270, 258, g, "map grid"), say: `The treasure is at <b>(${x}, ${y})</b>: ${x} east, then ${y} north.` };
      },
    }),
    sets: (p) => {
      const items = p.items || ["Aarav", "Diya", "Kabir", "Meera", "Zoya", "Rohan"], names = p.names || ["Cricket", "Chess"];
      return {
        controls: [],
        init: { where: items.map(() => 0) },
        actions: items.map((it, i) => ({ label: it, run: (s) => { s.where = s.where.slice(); s.where[i] = (s.where[i] + 1) % 4; } })),
        render: (_, s) => {
          const spots = [[170, 172], [70, 70], [270, 70], [170, 70]], used = [0, 0, 0, 0];
          const g = items.map((it, i) => { const w = s.where[i], [x, y] = spots[w], k = used[w]++; return txt(w ? x : 30 + i * 56, w ? y + k * 17 : y, it); }).join("");
          const count = (f) => s.where.filter(f).length;
          return { view: wrap(340, 190, `<circle cx="125" cy="90" r="82" class="soft" opacity=".6"/><circle cx="215" cy="90" r="82" class="soft" opacity=".6"/>` + txt(80, 14, names[0]) + txt(260, 14, names[1]) + g, "Venn diagram"), say: `Tap a name to move it. Both: <b>${count((w) => w === 3)}</b> · Either: <b>${count((w) => w > 0)}</b> · Neither: <b>${count((w) => !w)}</b>` };
        },
      };
    },
    identity: (p) => ({
      controls: [S("a", "a", 2, 10, p.a || 6), S("b", "b", 1, 6, p.b || 3)],
      render: ({ a, b }) => {
        const k = 200 / (a + b), x = a * k;
        return { view: wrap(230, 230, R(10, 10, x, x, "fill") + R(10 + x, 10, b * k, x, "soft") + R(10, 10 + x, x, b * k, "soft") + R(10 + x, 10 + x, b * k, b * k, "accent") + `<text x="${10 + x / 2}" y="${14 + x / 2}" text-anchor="middle" style="fill:#fff">a² = ${a * a}</text>` + txt(10 + x + (b * k) / 2, 14 + x / 2, "ab") + txt(10 + x / 2, 14 + x + (b * k) / 2, "ab") + txt(10 + x + (b * k) / 2, 14 + x + (b * k) / 2, "b²"), "square split into four parts"), say: `(${a} + ${b})² = ${a * a} + ${a * b} + ${a * b} + ${b * b} = <b>${(a + b) ** 2}</b>` };
      },
    }),
  };

  GY.labTypes = Object.keys(labs);
  GY.labModel = (cfg) => labs[cfg.type](cfg);

  /** Draw a lab into `host`. onPlay fires the first time the child touches it. */
  GY.renderLab = function (host, cfg, onPlay = () => {}) {
    const model = GY.labModel(cfg);
    const values = Object.fromEntries(model.controls.map((c) => [c.id, c.value]));
    const state = JSON.parse(JSON.stringify(model.init || {})), init = JSON.parse(JSON.stringify(state));
    let played = false;
    const touch = () => { if (!played) { played = true; onPlay(); } };
    host.innerHTML = `<div class="lab-view"></div><p class="lab-say" aria-live="polite"></p>
      ${model.controls.map((c) => `<label class="slider" for="lab-${c.id}"><span>${c.label}</span><input type="range" id="lab-${c.id}" data-id="${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"><output>${c.value}</output></label>`).join("")}
      <div class="chips">${(model.actions || []).map((a, i) => `<button type="button" data-act="${i}">${a.label}</button>`).join("")}</div>`;
    const draw = () => { const out = model.render(values, state); host.querySelector(".lab-view").innerHTML = out.view; host.querySelector(".lab-say").innerHTML = out.say; };
    host.querySelectorAll("input").forEach((el) => el.addEventListener("input", () => { values[el.dataset.id] = Number(el.value); el.nextElementSibling.textContent = el.value; touch(); draw(); }));
    host.querySelectorAll("[data-act]").forEach((el) => el.addEventListener("click", () => { model.actions[+el.dataset.act].run(state, init, values); touch(); draw(); }));
    draw();
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
