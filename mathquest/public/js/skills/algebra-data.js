/* Algebra, Data and Measurement skills for classes 5-8. */
(function (root) {
  const GY = root.GY;
  const { gcd, inr, sn, frac, simp, round } = GY.math;

  GY.addTags({
    "alg-unlike": "Adds unlike terms together (e.g. 3x + 4 = 7x): sort terms into like groups first",
    "alg-sign": "Loses or flips a minus sign while collecting terms: practise keeping the sign with its term",
    "alg-bracket": "Does not change every sign (or multiply every term) when removing brackets",
    "alg-words": "Writes word phrases in the wrong order (e.g. '3 less than y' as 3 − y)",
    "alg-operation": "Picks the wrong operation when turning words into algebra",
    "alg-coefficient": "Confuses coefficient, variable and constant term",
    "alg-power": "Mixes up x and x² as if they were like terms, or adds powers while adding terms",

    "sub-juxtapose": "Reads 3x as the digits '3' and x side by side instead of 3 × x",
    "sub-order": "Adds before multiplying after substituting: revise order of operations",
    "sub-negative": "Makes sign errors when substituting negative values: use brackets around the value",
    "sub-square": "Reads x² as 2 × x instead of x × x",
    "sub-slip": "Leaves out a term after substituting",

    "eq-inverse": "Uses the same operation instead of the inverse to move a number across '='",
    "eq-one-side": "Does a step to only one side of the equation: use the balance model",
    "eq-sign": "Gets the sign wrong while transposing terms or with negative answers",
    "eq-divide": "Stops before dividing by the coefficient of x (or divides too early)",
    "eq-bracket": "Multiplies only the first term inside a bracket while solving",
    "eq-setup": "Cannot turn a word problem into the right equation",

    "ineq-symbol": "Confuses the symbols < , > , ≤ and ≥",
    "ineq-boundary": "Unsure whether the boundary number is included (strict or 'or equal to')",
    "ineq-flip": "Does not reverse the inequality sign when multiplying or dividing by a negative number",
    "ineq-inverse": "Uses the wrong inverse operation while solving an inequality",

    "iden-middle": "Forgets the middle term: thinks (a + b)² = a² + b²",
    "iden-middle-half": "Uses ab instead of 2ab for the middle term",
    "iden-sign": "Gets signs wrong in identities such as (a − b)² or (a + b)(a − b)",
    "iden-square": "Does not square the coefficient: (3x)² written as 3x²",
    "iden-product": "Mixes up the sum and product in (x + a)(x + b)",

    "fact-hcf": "Picks the wrong common factor: revise HCF of numbers and variables",
    "fact-divide": "Does not divide every term by the common factor",
    "fact-sign": "Chooses the wrong signs inside the factors",
    "fact-pair": "Picks a number pair with the right product but wrong sum (or the reverse)",
    "fact-squares": "Confuses a perfect square with a difference of squares",

    "set-repeat": "Counts or lists repeated elements more than once",
    "set-union-inter": "Confuses union (all elements) with intersection (common elements)",
    "set-difference": "Gets set difference backwards or keeps the common elements",
    "set-subset": "Uses n or 2n instead of 2ⁿ for the number of subsets",
    "set-overlap": "Counts the overlap twice in two-set problems",
    "set-notation": "Mixes up set notation: element, set, empty set and number of elements",

    "chart-key": "Counts symbols but ignores the key of the pictograph",
    "chart-half": "Counts a half symbol as a full one or ignores it",
    "chart-read": "Reads the wrong bar or row, or misreads the scale",
    "chart-compare": "Adds when the question asks 'how many more' (or the reverse)",
    "chart-fraction": "Compares a part with the other part instead of with the whole",

    "line-read": "Reads the wrong point on a line graph",
    "line-change": "Gives a value on the graph when the question asks for the change between two points",
    "line-slope": "Cannot tell which part of a line graph shows the fastest rise, fall or no change",
    "line-speed": "Does not divide distance by time to get speed from a graph",

    "avg-confuse": "Confuses mean, median, mode and range",
    "avg-unsorted": "Finds the median without arranging the data in order first",
    "avg-count": "Divides by the wrong number of values when finding the mean",
    "avg-frequency": "Gives the frequency instead of the value (or ignores frequency)",
    "avg-missing": "Cannot work backwards from the mean to the total",

    "prob-part-part": "Writes favourable : unfavourable instead of favourable out of total",
    "prob-total": "Uses the number of colours or types instead of the number of outcomes",
    "prob-complement": "Finds the probability of the event when asked for 'not' the event",
    "prob-count": "Misses or miscounts favourable outcomes",
    "prob-scale": "Unsure that probability runs from 0 (impossible) to 1 (certain)",

    "len-factor": "Uses the wrong conversion factor for length (10, 100, 1000)",
    "len-direction": "Multiplies when should divide (or the reverse) in length conversions",
    "len-mixed": "Joins the digits of mixed units (e.g. 3 m 5 cm = 35 cm)",
    "len-ruler": "Reads only the end mark on a ruler and ignores where the object starts",
    "len-step": "Stops after one step of a multi-step length problem",

    "wt-factor": "Uses the wrong conversion factor (1 kg = 1000 g, 1 L = 1000 mL)",
    "wt-direction": "Multiplies when should divide (or the reverse) in weight or capacity conversions",
    "wt-mixed": "Joins the digits of mixed units (e.g. 2 kg 50 g = 250 g)",
    "wt-step": "Stops after one step of a multi-step weight or capacity problem",

    "time-hands": "Mixes up the hour and minute hands, or reads the minute number as minutes",
    "time-base60": "Treats 1 hour as 100 minutes",
    "time-ampm": "Makes errors with am/pm and the 24-hour clock",
    "time-duration": "Cannot count the time passed across an hour or midnight",
    "time-units": "Uses the wrong factor between time units",
  });

  /* ---------- small helpers ---------- */
  const M = "−";
  const sum = (a) => a.reduce((s, x) => s + x, 0);
  const br = (v) => (v < 0 ? "(" + sn(v) + ")" : String(v));
  const plus = (v) => (v < 0 ? " " + M + " " + Math.abs(v) : " + " + v);

  /* Polynomials: list of [coefficient, "variables"] such as [[3,"x²"],[-2,"x"],[5,""]] */
  const degree = (v) => [...v].reduce((d, ch) => d + (ch === "²" ? 1 : ch === "⁴" ? 3 : 1), 0);
  const letters = (v) => v.replace(/(.)²/g, "$1$1");
  const combine = (t) => {
    const m = {};
    for (const [c, v] of t) m[v] = (m[v] || 0) + c;
    return Object.keys(m).filter((v) => m[v] !== 0).sort((a, b) => degree(b) - degree(a) || (letters(a) < letters(b) ? -1 : 1)).map((v) => [m[v], v]);
  };
  const fmt = (t) => {
    const u = t.filter(([c]) => c !== 0);
    if (!u.length) return "0";
    return u.map(([c, v], i) => {
      const body = (Math.abs(c) === 1 && v ? "" : Math.abs(c)) + v;
      return i ? (c < 0 ? " " + M + " " : " + ") + body : (c < 0 ? M : "") + body;
    }).join("");
  };
  const show = (t) => fmt(combine(t));
  const mulVar = (a, b) => {
    const count = {};
    for (const s of [a, b]) for (const m of s.matchAll(/([a-z])(²?)/g)) count[m[1]] = (count[m[1]] || 0) + (m[2] ? 2 : 1);
    return Object.keys(count).sort().map((k) => k + (count[k] === 2 ? "²" : count[k] === 3 ? "³" : count[k] === 4 ? "⁴" : "")).join("");
  };
  const mul = (p, q) => combine(p.flatMap(([a, u]) => q.map(([b, v]) => [a * b, mulVar(u, v)])));

  /** mcq from [label, tag] pairs */
  const pick = (r, correct, wrongs) => r.mcq(correct, wrongs.map(([label, tag]) => ({ label, tag })));
  /** mcq of polynomials; a wrong option equal in value to the answer is removed */
  const pickP = (r, correct, wrongs) => {
    const key = show(correct);
    return pick(r, key, wrongs.map(([p, tag]) => [show(p), tag]).filter(([l]) => l !== key));
  };
  /** mcq of factorised forms. A form is {k: outer polynomial, f: [brackets]} */
  const F = (k, ...f) => ({ k, f });
  const expand = (x) => x.f.reduce((p, q) => mul(p, q), x.k);
  const flabel = (x) => {
    const k = show(x.k);
    const outer = k === "1" && x.f.length ? "" : x.k.length > 1 ? "(" + k + ")" : k;
    if (x.f.length === 2 && show(x.f[0]) === show(x.f[1])) return outer + "(" + fmt(x.f[0]) + ")²";
    return outer + x.f.map((p) => "(" + fmt(p) + ")").join("");
  };
  const pickF = (r, correct, wrongs) => {
    const key = show(expand(correct));
    return pick(r, flabel(correct), wrongs.filter(([w]) => show(expand(w)) !== key).map(([w, tag]) => [flabel(w), tag]));
  };
  /** numeric entry; wrongs: [value, tag] */
  const num = (answer, wrongs = []) => {
    const a = String(answer), av = GY.parseNum(a), seen = [av], wrong = [];
    for (const [v, tag] of wrongs) {
      const s = typeof v === "number" ? String(round(v)) : v, n = GY.parseNum(s);
      if (Number.isFinite(n) && !seen.some((x) => Math.abs(x - n) < 1e-9)) { seen.push(n); wrong.push({ value: s, tag }); }
    }
    return { type: "num", answer: a, wrong };
  };
  /** order question; list: [{label, v}] with distinct v */
  const order = (r, list, tag) => {
    const items = r.shuffle(list);
    return { type: "order", items: items.map((x) => ({ label: x.label })), answer: items.map((_, i) => i).sort((a, b) => items[a].v - items[b].v), tag };
  };
  const line = (min, max, step, answer, labelEvery, wrongs, tag) => ({
    type: "line", min, max, step, answer, labelEvery, tag,
    wrong: wrongs.filter(([v]) => v !== answer && v >= min && v <= max).map(([value, t]) => ({ value, tag: t })),
  });
  const distinct = (r, n, a, b, step = 1) => r.sample(Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step), n);
  const Q = (answer, prompt, hint, explain, visual) => (visual ? { ...answer, prompt, hint, explain, visual } : { ...answer, prompt, hint, explain });

  /* ---------- visuals ---------- */
  const { wrap, txt, pt } = GY.svg;
  const ln = (x1, y1, x2, y2, c = "ink") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;
  const balance = (left, right) =>
    wrap(320, 120, ln(40, 58, 280, 58) + `<path d="M160 58L140 108L180 108Z" class="soft"/>` + box(30, 24, 104, 34, "empty") + box(186, 24, 104, 34, "empty") + txt(82, 46, left) + txt(238, 46, right), "balance scale");
  const clock = (h, m) => {
    let s = `<circle cx="80" cy="80" r="74" class="empty"/>`;
    for (let i = 1; i <= 12; i++) { const [x, y] = pt(80, 80, 60, 90 - i * 30); s += txt(x, y + 5, i); }
    const [hx, hy] = pt(80, 80, 32, 90 - (h % 12) * 30 - m / 2), [mx, my] = pt(80, 80, 52, 90 - m * 6);
    s += `<line x1="80" y1="80" x2="${hx}" y2="${hy}" class="ink" style="stroke-width:6"/>` + ln(80, 80, mx, my, "accent") + `<circle cx="80" cy="80" r="4" class="fill"/>`;
    return wrap(160, 160, s, "clock face");
  };
  /** rows: [{label, value}], one circle = key, half circles allowed */
  const pictograph = (rows, key, unit) => {
    let s = "";
    rows.forEach((row, i) => {
      const y = 18 + i * 30, full = Math.floor(row.value / key), half = row.value % key !== 0;
      s += txt(40, y + 5, row.label);
      for (let k = 0; k < full; k++) s += `<circle cx="${96 + k * 24}" cy="${y}" r="10" class="fill"/>`;
      if (half) s += `<path d="M${96 + full * 24} ${y - 10}A10 10 0 0 0 ${96 + full * 24} ${y + 10}Z" class="fill"/>`;
    });
    const ky = 18 + rows.length * 30;
    s += `<circle cx="96" cy="${ky}" r="10" class="fill"/>` + txt(190, ky + 5, `= ${key} ${unit}`);
    return wrap(340, ky + 18, s, "pictograph");
  };
  /** bar chart with a y-axis scale (values are read from the gridlines) */
  const barScale = (data, step) => {
    const top = Math.ceil(Math.max(...data.map((d) => d.value)) / step) * step, n = top / step, H = 140;
    const W = 50 + data.length * 52, Y = (v) => round(10 + H - (v / top) * H, 2);
    let s = "";
    for (let i = 0; i <= n; i++) s += ln(36, Y(i * step), W - 4, Y(i * step), i ? "soft" : "ink") + txt(20, Y(i * step) + 4, i * step);
    data.forEach((d, i) => { const x = 48 + i * 52; s += box(x, Y(d.value), 30, round((d.value / top) * H, 2), "fill") + txt(x + 15, H + 28, d.label); });
    return wrap(W, H + 36, s + ln(36, 10, 36, H + 10), "bar chart");
  };
  /** line graph; every point is labelled with its value */
  const graph = (data) => {
    const top = Math.max(...data.map((d) => d.value), 1), W = 60 + (data.length - 1) * 56;
    const X = (i) => 30 + i * 56, Y = (v) => round(150 - (v / top) * 120, 2);
    let s = ln(14, 150, W - 8, 150);
    data.forEach((d, i) => { if (i) s += ln(X(i - 1), Y(data[i - 1].value), X(i), Y(d.value), "accent"); });
    data.forEach((d, i) => { s += `<circle cx="${X(i)}" cy="${Y(d.value)}" r="5" class="fill"/>` + txt(X(i), Y(d.value) - 10, d.value) + txt(X(i), 170, d.label); });
    return wrap(W, 178, s, "line graph");
  };
  const venn = (a, both, b, outside) =>
    wrap(300, 170, box(4, 4, 292, 162, "none ink") + `<circle cx="118" cy="85" r="68" class="none ink"/><circle cx="182" cy="85" r="68" class="none accent"/>` +
      txt(80, 90, a) + txt(150, 90, both) + txt(220, 90, b) + txt(60, 24, "A") + txt(240, 24, "B") + (outside === undefined ? "" : txt(276, 156, outside)), "Venn diagram");
  const balls = (colours) => {
    const s = colours.map((c, i) => { const x = 22 + (i % 8) * 34, y = 22 + Math.floor(i / 8) * 34; return `<circle cx="${x}" cy="${y}" r="14" class="${c.cls}"/>` + txt(x, y + 5, c.ch); }).join("");
    return wrap(280, 10 + Math.ceil(colours.length / 8) * 34, s, "balls in a bag");
  };

  /* =================================================================== ALGEBRA */
  GY.skill({
    id: "algebra-expressions", title: "Algebraic Expressions", strand: "Algebra", icon: "🔤",
    learn: {
      idea: "A letter stands for a number we do not know yet, and only terms with the same letters can be added.",
      steps: ["Find the like terms: same letters with the same powers.", "Add or subtract their coefficients, keeping each sign with its term.", "Leave unlike terms as they are."],
      example: { q: "Simplify 5x + 3 − 2x + 4", a: "Group like terms: (5x − 2x) + (3 + 4) = 3x + 7" },
    },
    gen(r, level) {
      const v = r.pick(["x", "y", "n", "a", "m"]);
      if (level === 1) {
        const kind = r.int(1, 4);
        if (kind === 1) {
          const a = r.int(2, 9), b = r.int(1, 9);
          return Q(pickP(r, [[a + b, v]], [[[[a + b, v + "²"]], "alg-power"], [[[a * b, v]], "alg-operation"], [[[a + b, ""]], "alg-coefficient"], [[[Math.abs(a - b), v]], "alg-operation"]]),
            `Simplify: ${fmt([[a, v]])} + ${fmt([[b, v]])}`, "These are like terms. Count how many " + v + " you have in all.", `${a} lots of ${v} and ${b} more lots of ${v} make ${a + b}${v}.`);
        }
        if (kind === 2) {
          const a = r.int(2, 9), b = r.int(2, 9);
          return Q(pickP(r, [[a, v], [b, ""]], [[[[a + b, v]], "alg-unlike"], [[[a + b, ""]], "alg-unlike"], [[[a * b, v]], "alg-unlike"]]),
            `${r.name()} is asked to simplify ${a}${v} + ${b}. Which is correct?`, `Is ${b} the same kind of term as ${a}${v}?`,
            `${a}${v} has the letter ${v} but ${b} does not. They are unlike terms, so the expression stays ${a}${v} + ${b}.`);
        }
        if (kind === 3) {
          const k = r.int(2, 12), t = r.int(1, 5);
          const c = [
            [`${k} more than ${v}`, `${v} + ${k}`, [[`${k}${v}`, "alg-operation"], [`${v} ${M} ${k}`, "alg-operation"], [`${k} ${M} ${v}`, "alg-operation"]]],
            [`${k} less than ${v}`, `${v} ${M} ${k}`, [[`${k} ${M} ${v}`, "alg-words"], [`${v} + ${k}`, "alg-operation"], [`${v} ÷ ${k}`, "alg-operation"]]],
            [`${k} times ${v}`, `${k}${v}`, [[`${v} + ${k}`, "alg-operation"], [`${v} ÷ ${k}`, "alg-operation"], [`${v} ${M} ${k}`, "alg-operation"]]],
            [`${v} divided by ${k}`, `${v} ÷ ${k}`, [[`${k} ÷ ${v}`, "alg-words"], [`${k}${v}`, "alg-operation"], [`${v} ${M} ${k}`, "alg-operation"]]],
            [`${k} subtracted from ${v}`, `${v} ${M} ${k}`, [[`${k} ${M} ${v}`, "alg-words"], [`${v} + ${k}`, "alg-operation"], [`${k}${v}`, "alg-operation"]]],
          ][t - 1];
          return Q(pick(r, c[1], c[2]), `Which expression means "${c[0]}"?`, "Try it with a number in place of the letter.", `"${c[0]}" is written as ${c[1]}.`);
        }
        const a = r.int(2, 12), b = r.int(13, 25), askC = r.bool();
        return Q(num(askC ? a : b, [[askC ? b : a, "alg-coefficient"], [a + b, "alg-unlike"]]),
          `In the expression ${a}${v} + ${b}, what is the ${askC ? "coefficient of " + v : "constant term"}?`, "The coefficient multiplies the letter. The constant has no letter.",
          `In ${a}${v} + ${b}, the coefficient of ${v} is ${a} and the constant term is ${b}.`);
      }
      if (level === 2) {
        const kind = r.int(1, 4);
        if (kind === 1) {
          const a = r.int(5, 12), b = r.int(2, 12), c = r.int(2, 4), d = r.int(1, 9);
          const e = [[a, v], [b, ""], [-c, v], [-d, ""]];
          const ans = combine(e);
          return Q(pickP(r, ans, [[[[a + c, v], [b + d, ""]], "alg-sign"], [[[a - c, v], [b + d, ""]], "alg-sign"], [[[a + c, v], [b - d, ""]], "alg-sign"], [[[a - c + b - d, v]], "alg-unlike"]]),
            `Simplify: ${fmt(e)}`, "Group the " + v + " terms together and the plain numbers together.",
            `(${a}${v} ${M} ${c}${v}) + (${b} ${M} ${d}) = ${fmt(ans)}`);
        }
        if (kind === 2) {
          const a = r.int(2, 8), b = r.int(2, 8), c = r.int(1, 8), d = r.int(1, 8);
          const e1 = [[a, "x"], [c, "y"]], e2 = [[b, "x"], [-d, "y"]];
          const ans = combine([...e1, ...e2]);
          return Q(pickP(r, ans, [[[[a + b, "x"], [c + d, "y"]], "alg-sign"], [[[a + b + c - d, "xy"]], "alg-unlike"], [[[a + b, "x²"], [c - d, "y²"]], "alg-power"], [[[a - b, "x"], [c + d, "y"]], "alg-sign"]]),
            `Add: (${fmt(e1)}) and (${fmt(e2)})`, "Add the x terms and the y terms separately.", `x terms: ${a}x + ${b}x = ${a + b}x. y terms: ${c}y ${M} ${d}y = ${fmt([[c - d, "y"]])}. Total: ${fmt(ans)}`);
        }
        if (kind === 3) {
          const p = r.int(2, 9), q = r.int(2, 9), who = r.name();
          const item = r.pick([["pens", "notebooks"], ["mangoes", "bananas"], ["samosas", "laddoos"], ["kites", "spinning tops"]]);
          return Q(pickP(r, [[p, "x"], [q, "y"]], [[[[p + q, "xy"]], "alg-unlike"], [[[q, "x"], [p, "y"]], "alg-words"], [[[p * q, "xy"]], "alg-operation"], [[[p + q, "x"]], "alg-unlike"]]),
            `${who} buys ${p} ${item[0]} at ₹x each and ${q} ${item[1]} at ₹y each. What is the total cost in rupees?`, "Cost = number of items × price of one.",
            `${item[0]}: ${p}x rupees. ${item[1]}: ${q}y rupees. Total = ${p}x + ${q}y.`);
        }
        const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9);
        return Q(num(-b, [[b, "alg-sign"], [a, "alg-coefficient"], [c, "alg-coefficient"]]),
          `What is the coefficient of y in ${a}x ${M} ${b}y + ${c}?`, "The sign in front of a term belongs to it.", `The y term is ${M}${b}y, so its coefficient is ${sn(-b)}.`);
      }
      const kind = r.int(1, 4);
      if (kind === 1) {
        const a = r.int(5, 12), b = r.int(1, 9), c = r.int(2, 4), d = r.int(1, 9);
        const ans = [[a - c, v], [b + d, ""]];
        return Q(pickP(r, ans, [[[[a - c, v], [b - d, ""]], "alg-bracket"], [[[a + c, v], [b - d, ""]], "alg-bracket"], [[[c - a, v], [-b - d, ""]], "alg-words"], [[[a + c, v], [b + d, ""]], "alg-sign"]]),
          `Subtract ${c}${v} ${M} ${d} from ${a}${v} + ${b}.`, "Write it as (first) − (second). The minus changes every sign in the second bracket.",
          `(${a}${v} + ${b}) ${M} (${c}${v} ${M} ${d}) = ${a}${v} + ${b} ${M} ${c}${v} + ${d} = ${show(ans)}`);
      }
      if (kind === 2) {
        const k = r.int(3, 6), a = r.int(2, 5), b = r.int(1, 7), m = r.int(2, 3), c = r.int(1, 4), d = r.int(1, 6);
        const ans = combine([[k * a, v], [k * b, ""], [-m * c, v], [m * d, ""]]);
        return Q(pickP(r, ans, [[[[k * a - m * c, v], [k * b - m * d, ""]], "alg-bracket"], [[[k * a - c, v], [b + d, ""]], "alg-bracket"], [[[k * a + m * c, v], [k * b - m * d, ""]], "alg-sign"], [[[k * a - m * c, v], [b + d, ""]], "alg-bracket"]]),
          `Simplify: ${k}(${fmt([[a, v], [b, ""]])}) ${M} ${m}(${fmt([[c, v], [-d, ""]])})`, "Multiply each term inside the bracket, watching the signs.",
          `= ${k * a}${v} + ${k * b} ${M} ${m * c}${v} + ${m * d} = ${fmt(ans)}`);
      }
      if (kind === 3) {
        const a = r.int(2, 8), b = r.int(2, 8), c = r.int(2, 8), d = r.int(1, 8);
        const e = [[a, "x²"], [b, "x"], [c, "x²"], [-d, "x"]];
        const ans = combine(e);
        return Q(pickP(r, ans, [[[[a + c + b - d, "x²"]], "alg-power"], [[[a + c, "x²"], [b + d, "x"]], "alg-sign"], [[[a + b, "x²"], [c - d, "x"]], "alg-power"], [[[a + c, "x⁴"], [b - d, "x²"]], "alg-power"]]),
          `Simplify: ${fmt(e)}`, "x² and x are not like terms.", `x² terms: ${a}x² + ${c}x² = ${a + c}x². x terms: ${b}x ${M} ${d}x = ${fmt([[b - d, "x"]])}. Answer: ${fmt(ans)}`);
      }
      const a = r.int(2, 6), b = r.int(1, 9), c = r.int(1, 5);
      const ans = [[2 * a + 2 * c, "x"], [2 * b, ""]];
      return Q(pickP(r, ans, [[[[a + c, "x"], [b, ""]], "alg-operation"], [[[2 * a + 2 * c, "x"], [b, ""]], "alg-bracket"], [[[2 * a + 2 * c + 2 * b, "x"]], "alg-unlike"], [[[a * c, "x²"], [b * c, "x"]], "alg-operation"]]),
        `A rectangular park has length (${fmt([[a, "x"], [b, ""]])}) m and breadth ${fmt([[c, "x"]])} m. What is its perimeter in metres?`, "Perimeter = 2 × (length + breadth).",
        `2 × (${fmt([[a, "x"], [b, ""]])} + ${fmt([[c, "x"]])}) = 2 × (${fmt([[a + c, "x"], [b, ""]])}) = ${fmt(ans)}`);
    },
  });

  GY.skill({
    id: "substitution", title: "Substitution", strand: "Algebra", icon: "🔁",
    learn: {
      idea: "Swap each letter for its number, then work it out like normal arithmetic.",
      steps: ["Put the value in place of the letter, using brackets.", "Do powers first, then multiply and divide, then add and subtract."],
      example: { q: "Find 3x + 4 when x = 5", a: "3 × 5 + 4 = 15 + 4 = 19" },
    },
    gen(r, level) {
      if (level === 1) {
        const kind = r.int(1, 4), x = r.int(2, 9), a = r.int(2, 9), b = r.int(1, 9);
        if (kind === 1) {
          const add = r.bool() || a * x < b;
          const ans = add ? a * x + b : a * x - b, s = add ? "+" : M;
          return Q(num(ans, [[Number(`${a}${x}`) + (add ? b : -b), "sub-juxtapose"], [a * (add ? x + b : x - b), "sub-order"], [add ? a + x + b : a + x - b, "sub-juxtapose"]]),
            `If x = ${x}, find the value of ${a}x ${s} ${b}.`, `${a}x means ${a} × x.`, `${a} × ${x} ${s} ${b} = ${a * x} ${s} ${b} = ${ans}`);
        }
        if (kind === 2) {
          const base = r.pick([25, 30, 40]), per = r.int(11, 18), k = r.int(3, 12), t = base + per * k;
          return Q(num(t, [[(base + per) * k, "sub-order"], [per * k, "sub-slip"], [base + per + k, "sub-juxtapose"]]),
            `An auto ride costs ₹(${base} + ${per}k) for k kilometres. ${r.name()} travels ${k} km. What is the fare in rupees?`, "Replace k with the distance. Multiply first.",
            `${base} + ${per} × ${k} = ${base} + ${per * k} = ₹${t}`);
        }
        if (kind === 3) {
          const list = [{ label: "x + 1", v: x + 1 }, { label: "2x + 1", v: 2 * x + 1 }, { label: "3x + 2", v: 3 * x + 2 }, { label: "x − 1", v: x - 1 }, { label: "5x", v: 5 * x }];
          const chosen = r.sample(list, 4);
          return Q(order(r, chosen, "sub-juxtapose"), `Take x = ${x}. Arrange these from smallest to largest value.`, "Work out each value first.",
            chosen.slice().sort((p, q) => p.v - q.v).map((c) => `${c.label} = ${c.v}`).join(", "));
        }
        const q2 = r.int(2, 9), p = q2 * r.int(2, 9);
        const ans = p / q2 + b;
        return Q(num(ans, [[p / q2, "sub-slip"], [p * q2 + b, "sub-order"], [p - q2 + b, "sub-order"]]),
          `If m = ${p}, find m ÷ ${q2} + ${b}.`, "Divide before adding.", `${p} ÷ ${q2} + ${b} = ${p / q2} + ${b} = ${ans}`);
      }
      if (level === 2) {
        const kind = r.int(1, 4);
        if (kind === 1) {
          const x = -r.int(2, 8), a = r.int(2, 7), b = r.int(1, 12), ans = a * x + b;
          return Q(num(ans, [[-a * x + b, "sub-negative"], [ans - 2 * b, "sub-negative"], [a + x + b, "sub-juxtapose"]]),
            `Find ${a}x + ${b} when x = ${sn(x)}.`, "A positive times a negative is negative.", `${a} × ${br(x)} + ${b} = ${sn(a * x)} + ${b} = ${sn(ans)}`);
        }
        if (kind === 2) {
          const x = r.int(3, 9), a = r.int(2, 5), ans = a * x * x;
          return Q(num(ans, [[a * 2 * x, "sub-square"], [(a * x) ** 2, "sub-order"], [a + x * x, "sub-juxtapose"]]),
            `Find ${a}x² when x = ${x}.`, "Square first, then multiply.", `${a} × ${x}² = ${a} × ${x * x} = ${ans}`);
        }
        if (kind === 3) {
          const a = r.int(2, 9), b = r.int(2, 9), p = r.int(2, 6), q = r.int(2, 6), ans = p * a - q * b;
          return Q(num(ans, [[p * a + q * b, "sub-negative"], [(p - q) * (a + b), "sub-order"], [p * b - q * a, "sub-slip"]]),
            `If a = ${a} and b = ${b}, find ${p}a ${M} ${q}b.`, "Multiply each letter first, then subtract.", `${p} × ${a} ${M} ${q} × ${b} = ${p * a} ${M} ${q * b} = ${sn(ans)}`);
        }
        const l = r.int(8, 30), w = r.int(3, 7), ans = 2 * (l + w);
        return Q(num(ans, [[l + w, "sub-slip"], [2 * l + w, "sub-order"], [l * w, "sub-slip"]]),
          `The perimeter of a rectangle is P = 2(l + b). Find P in metres when l = ${l} m and b = ${w} m.`, "Do the bracket first.", `P = 2 × (${l} + ${w}) = 2 × ${l + w} = ${ans} m`);
      }
      const kind = r.int(1, 4), x = -r.int(2, 6);
      if (kind === 1) {
        const a = r.int(2, 4), b = r.int(2, 6), c = r.int(1, 9), ans = a * x * x - b * x + c;
        return Q(num(ans, [[a * x * x + b * x + c, "sub-negative"], [-a * x * x - b * x + c, "sub-negative"], [a * 2 * x - b * x + c, "sub-square"]]),
          `Find the value of ${a}x² ${M} ${b}x + ${c} when x = ${sn(x)}.`, "Put brackets around the negative number.",
          `${a} × (${sn(x)})² ${M} ${b} × (${sn(x)}) + ${c} = ${a * x * x} + ${-b * x} + ${c} = ${ans}`);
      }
      if (kind === 2) {
        const c = r.int(20, 60), ans = c - x * x;
        return Q(num(ans, [[c + x * x, "sub-negative"], [c - 2 * x, "sub-square"], [(c - x) * (c - x), "sub-order"]]),
          `Find ${c} ${M} x² when x = ${sn(x)}.`, "(negative)² is positive, but the minus in front stays.", `${c} ${M} (${sn(x)})² = ${c} ${M} ${x * x} = ${sn(ans)}`);
      }
      if (kind === 3) {
        const a = r.int(2, 9), b = -r.int(2, 9), ans = a * a - a * b + b * b;
        return Q(num(ans, [[a * a + a * b + b * b, "sub-negative"], [a * a - a * b - b * b, "sub-negative"], [2 * a - a * b + 2 * b, "sub-square"]]),
          `If a = ${a} and b = ${sn(b)}, find a² ${M} ab + b².`, "Work out a², ab and b² one by one.",
          `a² = ${a * a}, ab = ${sn(a * b)}, b² = ${b * b}. So ${a * a} ${M} (${sn(a * b)}) + ${b * b} = ${ans}`);
      }
      const k = r.int(2, 9), list = [{ label: "x", v: x }, { label: "x²", v: x * x }, { label: "x³", v: x ** 3 }, { label: `x + ${k + 7}`, v: x + k + 7 }, { label: `${M}2x`, v: -2 * x }];
      const seen = new Set();
      const uniq = r.shuffle(list).filter((i) => !seen.has(i.v) && seen.add(i.v)).slice(0, 4);
      return Q(order(r, uniq, "sub-negative"), `Take x = ${sn(x)}. Arrange from smallest to largest.`, "Negative numbers are smaller than positive numbers.",
        uniq.slice().sort((p, q) => p.v - q.v).map((i) => `${i.label} = ${sn(i.v)}`).join(", "));
    },
  });

  GY.skill({
    id: "linear-equations", title: "Linear Equations", strand: "Algebra", icon: "⚖️",
    learn: {
      idea: "An equation is a balanced scale: whatever you do to one side, do to the other side too.",
      steps: ["Remove brackets and collect x terms on one side.", "Undo + with − and × with ÷, on both sides.", "Check by putting your answer back into the equation."],
      example: { q: "Solve 3x + 5 = 20", a: "Subtract 5: 3x = 15. Divide by 3: x = 5. Check: 3 × 5 + 5 = 20" },
    },
    gen(r, level) {
      if (level === 1) {
        const kind = r.int(1, 5), x = r.int(2, 15), a = r.int(2, 12);
        if (kind === 1) return Q(num(x, [[x + 2 * a, "eq-inverse"], [x + a, "eq-one-side"]]), `Solve: x + ${a} = ${x + a}`,
          `Take ${a} away from both sides.`, `x = ${x + a} ${M} ${a} = ${x}`, balance(`x + ${a}`, x + a));
        if (kind === 2) return Q(num(x + a, [[x - a, "eq-inverse"], [x, "eq-one-side"]]), `Solve: y ${M} ${a} = ${x}`,
          `Add ${a} to both sides.`, `y = ${x} + ${a} = ${x + a}`);
        if (kind === 3) return Q(num(x, [[a * x * a, "eq-inverse"], [a * x - a, "eq-inverse"]]), `Solve: ${a}x = ${a * x}`,
          `Divide both sides by ${a}.`, `x = ${a * x} ÷ ${a} = ${x}`, balance(`${a}x`, a * x));
        if (kind === 4) return Q(num(a * x, [[x + a, "eq-inverse"], [x, "eq-one-side"]]), `Solve: m ÷ ${a} = ${x}`,
          `Multiply both sides by ${a}.`, `m = ${x} × ${a} = ${a * x}`);
        const who = r.name(), t = x + a;
        return Q(pick(r, `x + ${a} = ${t}`, [[`x ${M} ${a} = ${t}`, "eq-setup"], [`${a}x = ${t}`, "eq-setup"], [`x + ${t} = ${a}`, "eq-setup"]]),
          `${who} had some marbles (x). After winning ${a} more, ${who} has ${t}. Which equation is right?`, "Winning more means adding.", `Start with x, add ${a}, get ${t}: x + ${a} = ${t}.`);
      }
      if (level === 2) {
        const kind = r.int(1, 5), a = r.int(2, 9), b = r.int(1, 15);
        if (kind === 1) {
          const x = r.pick([-1, 1]) * r.int(2, 12), c = a * x + b;
          return Q(num(x, [[(c + b) / a, "eq-inverse"], [c - b, "eq-divide"], [-x, "eq-sign"]]), `Solve: ${a}x + ${b} = ${sn(c)}`,
            `First take ${b} from both sides, then divide by ${a}.`, `${a}x = ${sn(c)} ${M} ${b} = ${sn(c - b)}, so x = ${sn(c - b)} ÷ ${a} = ${sn(x)}`);
        }
        if (kind === 2) {
          const x = r.int(2, 14), c = a * x - b;
          return Q(num(x, [[(c - b) / a, "eq-inverse"], [c + b, "eq-divide"]]), `Solve: ${a}x ${M} ${b} = ${sn(c)}`,
            `Add ${b} to both sides first.`, `${a}x = ${sn(c)} + ${b} = ${c + b}, so x = ${x}`);
        }
        if (kind === 3) {
          const x = r.int(2, 12), c = a * x + b;
          return Q(num(x, [[(c + b) / a, "eq-setup"], [c - b, "eq-divide"]]), `${a} times a number, increased by ${b}, is ${c}. Find the number.`,
            "Call the number x and write an equation.", `${a}x + ${b} = ${c}. So ${a}x = ${c - b} and x = ${x}.`);
        }
        if (kind === 4) {
          const x = r.int(-8, 8) || 3, k = r.int(1, 9);
          return Q(line(-10, 10, 1, x, 5, [[-x, "eq-sign"], [x + 2 * k, "eq-inverse"]], "eq-sign"), `Solve x + ${k} = ${sn(x + k)} and mark x on the number line.`,
            `Subtract ${k} from both sides.`, `x = ${sn(x + k)} ${M} ${k} = ${sn(x)}`);
        }
        const price = r.int(8, 30), n = r.int(3, 9), extra = r.int(10, 50), total = n * price + extra;
        return Q(num(price, [[(total + extra) / n, "eq-inverse"], [total - extra, "eq-divide"], [total / n, "eq-setup"]]),
          `${r.name()} buys ${n} notebooks and a bag costing ₹${extra}. The bill is ₹${total}. What is the price of one notebook in rupees?`,
          "Let one notebook cost ₹x.", `${n}x + ${extra} = ${total}, so ${n}x = ${total - extra} and x = ₹${price}.`, balance(`${n}x + ${extra}`, total));
      }
      const kind = r.int(1, 5);
      if (kind === 1) {
        const x = r.int(-9, 9) || 4, c = r.int(2, 5), a = c + r.int(1, 5), b = r.int(-12, 12) || 5, d = (a - c) * x + b;
        return Q(num(x, [[-x, "eq-sign"], [(d - b) / (a + c), "eq-sign"], [(d + b) / (a - c), "eq-inverse"]]),
          `Solve: ${a}x${plus(b)} = ${fmt([[c, "x"], [d, ""]])}`, "Bring the x terms to the left and the numbers to the right.",
          `${a}x ${M} ${c}x = ${sn(d)} ${M} ${br(b)}, so ${fmt([[a - c, "x"]])} = ${sn(d - b)} and x = ${sn(x)}`);
      }
      if (kind === 2) {
        const x = r.int(-6, 10) || 2, k = r.int(2, 7), a = r.int(1, 9), t = k * (x + a);
        return Q(num(x, [[simp(t - a, k), "eq-bracket"], [t - a, "eq-divide"], [-x, "eq-sign"]]),
          `Solve: ${k}(x + ${a}) = ${sn(t)}`, `Divide both sides by ${k}, or open the bracket.`, `x + ${a} = ${sn(t)} ÷ ${k} = ${sn(x + a)}, so x = ${sn(x)}`);
      }
      if (kind === 3) {
        const q = r.int(3, 9), p = r.int(1, 30), d = gcd(p, q) === 1 ? p : p * q + 1, b = r.int(1, 9), c = d + b, ans = simp(d, q);
        return Q(num(ans, [[simp(c + b, q), "eq-sign"], [simp(q, d), "eq-divide"], [d, "eq-divide"]]),
          `Solve: ${q}x + ${b} = ${c}. Give your answer as a fraction.`, `Subtract ${b}, then divide by ${q}.`, `${q}x = ${d}, so x = ${ans}`);
      }
      if (kind === 4) {
        const son = r.int(9, 14), k = r.int(3, 4), dad = son * k, after = r.int(3, 9), total = son + dad + 2 * after;
        return Q(num(son, [[simp(total, k + 1), "eq-setup"], [dad, "eq-setup"], [son + after, "eq-setup"]]),
          `A mother is ${k} times as old as her child. After ${after} years, their ages will add up to ${total}. How old is the child now?`,
          "Child = x, mother = kx. Both get older.", `(x + ${after}) + (${k}x + ${after}) = ${total}, so ${k + 1}x = ${total - 2 * after} and x = ${son}.`);
      }
      const n = r.int(8, 60), total = 3 * n + 3;
      return Q(num(n + 2, [[n, "eq-setup"], [total / 3, "eq-setup"], [n + 1, "eq-setup"]]),
        `Three consecutive numbers add up to ${total}. What is the largest of them?`, "Call them x, x + 1 and x + 2.",
        `x + (x + 1) + (x + 2) = ${total}, so 3x = ${total - 3} and x = ${n}. The largest is ${n + 2}.`);
    },
  });

  GY.skill({
    id: "inequalities", title: "Inequalities", strand: "Algebra", icon: "↔️",
    learn: {
      idea: "An inequality says one side is bigger or smaller, so many numbers can be answers.",
      steps: ["Solve it like an equation, step by step.", "If you multiply or divide by a negative number, turn the sign around.", "≤ and ≥ include the boundary number; < and > do not."],
      example: { q: "Solve −2x < 6", a: "Divide by −2 and flip the sign: x > −3" },
    },
    gen(r, level) {
      if (level === 1) {
        const kind = r.int(1, 4), k = r.int(3, 30);
        if (kind === 1) {
          const phrase = r.pick([["at least", "≥"], ["at most", "≤"], ["more than", ">"], ["less than", "<"]]);
          const ctx = r.pick([["The number of students in a team, x, is", ""], ["The marks, x, needed for a star are", ""], ["The age x of a player is", " years"]]);
          return Q(pick(r, `x ${phrase[1]} ${k}`, ["≥", "≤", ">", "<"].filter((s) => s !== phrase[1]).map((s) => [`x ${s} ${k}`, (s === "≥" && phrase[1] === ">") || (s === ">" && phrase[1] === "≥") || (s === "≤" && phrase[1] === "<") || (s === "<" && phrase[1] === "≤") ? "ineq-boundary" : "ineq-symbol"])),
            `${ctx[0]} ${phrase[0]} ${k}${ctx[1]}. Which inequality shows this?`, `Can x be exactly ${k}?`, `"${phrase[0]} ${k}" is written x ${phrase[1]} ${k}.`);
        }
        if (kind === 2) {
          const gt = r.bool(), good = gt ? k + r.int(1, 6) : k - r.int(1, Math.min(3, k));
          const s = gt ? ">" : "<", dir = gt ? -1 : 1;
          return Q(pick(r, good, [[k, "ineq-boundary"], [k + dir, "ineq-symbol"], [k + dir * r.int(2, 3), "ineq-symbol"]]),
            `Which number makes x ${s} ${k} true?`, `It must be ${gt ? "bigger" : "smaller"} than ${k}, not equal to it.`, `${good} ${s} ${k} is true.`);
        }
        if (kind === 3) {
          const gt = r.bool(), m = r.int(-6, 6), ans = gt ? m + 1 : m - 1;
          return Q(line(-10, 10, 1, ans, 5, [[m, "ineq-boundary"], [gt ? m - 1 : m + 1, "ineq-symbol"]], "ineq-symbol"),
            `Mark the ${gt ? "smallest" : "greatest"} integer x for which x ${gt ? ">" : "<"} ${sn(m)}.`, `${sn(m)} itself does not count.`,
            `The integers ${gt ? "bigger" : "smaller"} than ${sn(m)} start at ${sn(ans)}.`);
        }
        const a = r.int(-20, 20), b = a + (r.pick([-1, 1]) * r.int(1, 9));
        const s = a < b ? "<" : ">";
        return Q(pick(r, s, [[a < b ? ">" : "<", "ineq-symbol"], ["=", "ineq-symbol"]]), `Fill the blank: ${sn(a)} __ ${sn(b)}`,
          "On a number line, the number on the right is bigger.", `${sn(a)} ${s} ${sn(b)}`);
      }
      if (level === 2) {
        const kind = r.int(1, 4), a = r.int(2, 12), x = r.int(3, 15), s = r.pick(["<", ">", "≤", "≥"]);
        const other = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" }, strict = { "<": "≤", ">": "≥", "≤": "<", "≥": ">" };
        if (kind === 1) return Q(pick(r, `x ${s} ${x}`, [[`x ${other[s]} ${x}`, "ineq-symbol"], [`x ${strict[s]} ${x}`, "ineq-boundary"], [`x ${s} ${x + 2 * a}`, "ineq-inverse"]]),
          `Solve: x + ${a} ${s} ${x + a}`, `Take ${a} from both sides. The sign stays the same.`, `x ${s} ${x + a} ${M} ${a}, so x ${s} ${x}`);
        if (kind === 2) return Q(pick(r, `x ${s} ${x}`, [[`x ${other[s]} ${x}`, "ineq-flip"], [`x ${strict[s]} ${x}`, "ineq-boundary"], [`x ${s} ${a * x * a}`, "ineq-inverse"], [`x ${s} ${a * x - a}`, "ineq-inverse"]]),
          `Solve: ${a}x ${s} ${a * x}`, `Divide both sides by ${a}. It is positive, so no flip.`, `x ${s} ${a * x} ÷ ${a}, so x ${s} ${x}`);
        if (kind === 3) {
          const k = r.int(2, 6), strictQ = r.bool(), total = k * x + r.int(1, k - 1) * (r.bool() ? 1 : 0), b = r.int(1, 9);
          const sign = strictQ ? "<" : "≤", ans = strictQ ? Math.ceil(total / k) - 1 : Math.floor(total / k);
          return Q(num(ans, [[ans + 1, "ineq-boundary"], [ans - 1, "ineq-boundary"], [total, "ineq-inverse"]]),
            `What is the greatest whole number x with ${k}x + ${b} ${sign} ${total + b}?`, "Solve first, then pick the biggest whole number allowed.",
            `${k}x ${sign} ${total}, so x ${sign} ${simp(total, k)}. The greatest whole number is ${ans}.`);
        }
        const price = r.int(12, 45), money = r.int(100, 500), n = Math.floor(money / price);
        return Q(num(n, [[n + 1, "ineq-boundary"], [money - price, "ineq-inverse"]]),
          `${r.name()} has ₹${money}. One notebook costs ₹${price}. What is the greatest number of notebooks that can be bought?`,
          `Solve ${price}x ≤ ${money}.`, `${price} × ${n} = ${price * n} ≤ ${money}, but ${price} × ${n + 1} = ${price * (n + 1)} is too much. Answer: ${n}.`);
      }
      const kind = r.int(1, 4), a = r.int(2, 7), x = r.int(-8, 8) || 3, s = r.pick(["<", ">", "≤", "≥"]);
      const other = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };
      if (kind === 1) return Q(pick(r, `x ${other[s]} ${sn(x)}`, [[`x ${s} ${sn(x)}`, "ineq-flip"], [`x ${other[s]} ${sn(-x)}`, "eq-sign"], [`x ${s} ${sn(-x)}`, "ineq-flip"]]),
        `Solve: ${M}${a}x ${s} ${sn(-a * x)}`, `You are dividing by ${M}${a}. What happens to the sign?`, `Divide by ${M}${a} and flip the sign: x ${other[s]} ${sn(x)}`);
      if (kind === 2) {
        const b = r.int(1, 15), rhs = b - a * x;
        return Q(pick(r, `x ${other[s]} ${sn(x)}`, [[`x ${s} ${sn(x)}`, "ineq-flip"], [`x ${other[s]} ${sn(-x)}`, "eq-sign"], [`x ${other[s]} ${simp(rhs + b, -a).replace("-", M)}`, "ineq-inverse"]]),
          `Solve: ${b} ${M} ${a}x ${s} ${sn(rhs)}`, `Take ${b} from both sides, then divide by ${M}${a}.`,
          `${M}${a}x ${s} ${sn(rhs - b)}. Dividing by ${M}${a} flips the sign: x ${other[s]} ${sn(x)}`);
      }
      if (kind === 3) {
        const lo = r.int(-6, 4), hi = lo + r.int(3, 9), b = r.int(1, 9), count = hi - lo;
        return Q(num(count, [[count + 1, "ineq-boundary"], [count - 1, "ineq-boundary"], [a * count, "ineq-inverse"]]),
          `How many integers x satisfy ${sn(a * lo + b)} < ${a}x + ${b} ≤ ${sn(a * hi + b)}?`, `Subtract ${b} from all three parts, then divide by ${a}.`,
          `${sn(lo)} < x ≤ ${sn(hi)}. The integers go from ${sn(lo + 1)} to ${sn(hi)}: that is ${count} integers.`);
      }
      const m = r.int(-6, 6), strictQ = r.bool(), sign = strictQ ? "<" : "≤", ans = strictQ ? m + 1 : m;
      return Q(line(-10, 10, 1, ans, 5, [[strictQ ? m : m + 1, "ineq-boundary"], [-ans, "eq-sign"], [strictQ ? m - 1 : m - 1, "ineq-flip"]], "ineq-flip"),
        `Mark the smallest integer x for which ${M}${a}x ${sign} ${sn(-a * m)}.`, "Dividing by a negative number flips the sign.",
        `x ${other[sign]} ${sn(m)}, so the smallest integer is ${sn(ans)}.`);
    },
  });

  GY.skill({
    id: "identities", title: "Algebraic Identities", strand: "Algebra", icon: "✨",
    learn: {
      idea: "Identities are shortcuts that are true for every number.",
      steps: ["(a + b)² = a² + 2ab + b²", "(a − b)² = a² − 2ab + b²", "(a + b)(a − b) = a² − b²", "(x + a)(x + b) = x² + (a + b)x + ab"],
      example: { q: "Find 102² using an identity", a: "(100 + 2)² = 10000 + 400 + 4 = 10404" },
    },
    gen(r, level) {
      if (level === 1) {
        const v = r.pick(["x", "y", "a", "p"]), k = r.int(1, 12), kind = r.int(1, 3), v2 = v + "²";
        if (kind === 3) return Q(pickP(r, [[1, v2], [-k * k, ""]], [[[[1, v2], [k * k, ""]], "iden-sign"], [[[1, v2], [-2 * k, v], [-k * k, ""]], "iden-sign"], [[[1, v2], [-2 * k, v], [k * k, ""]], "iden-sign"], [[[1, v2], [-k, ""]], "iden-square"]]),
          `Expand: (${v} + ${k})(${v} ${M} ${k})`, "Use (a + b)(a − b) = a² − b².", `= ${v}² ${M} ${k}² = ${v}² ${M} ${k * k}`);
        const s = kind === 1 ? 1 : -1, sg = s > 0 ? "+" : M;
        return Q(pickP(r, [[1, v2], [2 * s * k, v], [k * k, ""]], [[[[1, v2], [s * k * k, ""]], "iden-middle"], [[[1, v2], [s * k, v], [k * k, ""]], "iden-middle-half"], [[[1, v2], [2 * s * k, v], [s * k * k, ""]], s > 0 ? "iden-square" : "iden-sign"], [[[1, v2], [2 * s * k, v], [2 * k, ""]], "iden-square"]]),
          `Expand: (${v} ${sg} ${k})²`, `It means (${v} ${sg} ${k}) × (${v} ${sg} ${k}).`, `= ${v}² ${sg} 2 × ${v} × ${k} + ${k}² = ${show([[1, v2], [2 * s * k, v], [k * k, ""]])}`);
      }
      if (level === 2) {
        const kind = r.int(1, 5);
        if (kind === 1) {
          const a = r.int(2, 6), b = r.int(1, 9), s = r.pick([1, -1]), sg = s > 0 ? "+" : M, yy = r.bool() ? "y" : "";
          const ans = [[a * a, "x²"], [2 * s * a * b, "x" + yy], [b * b, yy && "y²"]];
          return Q(pickP(r, ans, [[[[a * a, "x²"], [s * b * b, yy && "y²"]], "iden-middle"], [[[a, "x²"], [2 * s * a * b, "x" + yy], [b * b, yy && "y²"]], "iden-square"], [[[a * a, "x²"], [s * a * b, "x" + yy], [b * b, yy && "y²"]], "iden-middle-half"], [[[a * a, "x²"], [-2 * s * a * b, "x" + yy], [b * b, yy && "y²"]], "iden-sign"]]),
            `Expand: (${a}x ${sg} ${fmt([[b, yy]])})²`, `Here the first term is ${a}x, so square all of it.`, `(${a}x)² ${sg} 2 × ${a}x × ${fmt([[b, yy]])} + (${fmt([[b, yy]])})² = ${show(ans)}`);
        }
        if (kind === 2) {
          const base = r.pick([50, 100, 200]), d = r.int(1, 7), s = r.pick([1, -1]), n = base + s * d, ans = n * n;
          return Q(num(ans, [[base * base + s * d * d, "iden-middle"], [base * base + s * base * d + d * d, "iden-middle-half"], [base * base - s * 2 * base * d + d * d, "iden-sign"]]),
            `Use an identity to find ${n}².`, `Write ${n} as ${base} ${s > 0 ? "+" : M} ${d}.`,
            `(${base} ${s > 0 ? "+" : M} ${d})² = ${base * base} ${s > 0 ? "+" : M} ${2 * base * d} + ${d * d} = ${ans}`);
        }
        if (kind === 3) {
          const base = r.pick([20, 50, 100, 200]), d = r.int(1, 8), ans = base * base - d * d;
          return Q(num(ans, [[base * base + d * d, "iden-sign"], [base * base, "iden-middle"], [base * base - 2 * d, "iden-square"]]),
            `Find ${base + d} × ${base - d} using an identity.`, "Use (a + b)(a − b).", `(${base} + ${d})(${base} ${M} ${d}) = ${base * base} ${M} ${d * d} = ${ans}`);
        }
        if (kind === 4) {
          const a = r.int(2, 9), b = r.int(2, 9);
          return Q(pickP(r, [[a * a, "x²"], [-b * b, ""]], [[[[a * a, "x²"], [b * b, ""]], "iden-sign"], [[[a, "x²"], [-b * b, ""]], "iden-square"], [[[a * a, "x²"], [-2 * a * b, "x"], [b * b, ""]], "iden-sign"], [[[a * a, "x²"], [-b, ""]], "iden-square"]]),
            `Expand: (${a}x + ${b})(${a}x ${M} ${b})`, "Difference of squares.", `(${a}x)² ${M} ${b}² = ${a * a}x² ${M} ${b * b}`);
        }
        const k = r.int(2, 12);
        return Q(num(2 * k, [[k, "iden-middle-half"], [k * k, "iden-square"]]),
          `Fill the box: (x + ${k})² = x² + □x + ${k * k}`, "The middle term is 2ab.", `2 × x × ${k} = ${2 * k}x, so the box is ${2 * k}.`);
      }
      const kind = r.int(1, 5);
      if (kind === 1) {
        const a = r.int(2, 9) * r.pick([1, -1]), b = r.int(1, 8) * r.pick([1, -1]);
        const t = (k) => `(x${plus(k)})`;
        const ans = [[1, "x²"], [a + b, "x"], [a * b, ""]];
        return Q(pickP(r, ans, [[[[1, "x²"], [a * b, "x"], [a + b, ""]], "iden-product"], [[[1, "x²"], [a * b, ""]], "iden-middle"], [[[1, "x²"], [a + b, "x"], [-a * b, ""]], "iden-sign"], [[[1, "x²"], [-a - b, "x"], [a * b, ""]], "iden-sign"], [[[1, "x²"], [a - b, "x"], [a * b, ""]], "iden-sign"]]),
          `Expand: ${t(a)}${t(b)}`, "x² + (sum) x + (product).", `Sum = ${sn(a + b)}, product = ${sn(a * b)}. So we get ${show(ans)}`);
      }
      if (kind === 2) {
        const x = r.int(3, 12), y = r.int(1, x - 1), s = x + y, p = x * y, ans = s * s - 2 * p;
        return Q(num(ans, [[s * s, "iden-middle"], [s * s - p, "iden-middle-half"], [s * s + 2 * p, "iden-sign"]]),
          `If a + b = ${s} and ab = ${p}, find a² + b².`, "Start from (a + b)² = a² + 2ab + b².", `a² + b² = (a + b)² ${M} 2ab = ${s * s} ${M} ${2 * p} = ${ans}`);
      }
      if (kind === 3) {
        const k = r.int(3, 20), minus = r.bool(), ans = minus ? k * k + 2 : k * k - 2;
        return Q(num(ans, [[k * k, "iden-middle"], [minus ? k * k - 2 : k * k + 2, "iden-sign"], [minus ? k * k + 1 : k * k - 1, "iden-middle-half"]]),
          `If x ${minus ? M : "+"} ${frac(1, "x")} = ${k}, find x² + ${frac(1, "x²")}.`, "Square both sides.",
          `x² ${minus ? M : "+"} 2 + ${frac(1, "x²")} = ${k * k}, so x² + ${frac(1, "x²")} = ${ans}`);
      }
      if (kind === 4) {
        const a = r.int(40, 90), d = r.int(2, 9), b = a - d, ans = a * a - b * b;
        return Q(num(ans, [[d * d, "iden-middle"], [a * a + b * b, "iden-sign"], [a + b, "iden-product"]]),
          `Find ${a}² ${M} ${b}² quickly.`, "a² − b² = (a + b)(a − b).", `(${a} + ${b}) × (${a} ${M} ${b}) = ${a + b} × ${d} = ${ans}`);
      }
      const a = r.int(2, 6), b = r.int(1, 7);
      return Q(pickP(r, [[4 * a * b, "x"]], [[[[2 * a * a, "x²"], [2 * b * b, ""]], "iden-sign"], [[[2 * a * b, "x"]], "iden-middle-half"], [[[2 * b * b, ""]], "iden-middle"], [[[4 * a * b, "x"], [2 * b * b, ""]], "iden-sign"]]),
        `Simplify: (${fmt([[a, "x"], [b, ""]])})² ${M} (${fmt([[a, "x"], [-b, ""]])})²`, "Expand both squares and subtract every term.",
        `(${show(mul([[a, "x"], [b, ""]], [[a, "x"], [b, ""]]))}) ${M} (${show(mul([[a, "x"], [-b, ""]], [[a, "x"], [-b, ""]]))}) = ${4 * a * b}x`);
    },
  });

  GY.skill({
    id: "factorisation", title: "Factorisation", strand: "Algebra", icon: "🧩",
    learn: {
      idea: "Factorising is un-multiplying: writing an expression as a product.",
      steps: ["Take out the highest common factor first.", "Look for a² − b² or a perfect square.", "For x² + bx + c, find two numbers with sum b and product c.", "Multiply back to check."],
      example: { q: "Factorise x² + 5x + 6", a: "2 + 3 = 5 and 2 × 3 = 6, so (x + 2)(x + 3)" },
    },
    gen(r, level) {
      const X = [[1, "x"]], bin = (a, c, v = "x", w = "") => [[a, v], [c, w]], K = (n, v = "") => [[n, v]];
      if (level === 1) {
        const g = r.int(2, 9), p = r.int(1, 7), kind = r.int(1, 4);
        let q = r.int(1, 9);
        while (gcd(p, q) !== 1 || gcd(p + 1, q) !== 1) q++;
        const s = r.pick([1, -1]);
        if (kind === 1) return Q(pickF(r, F(K(g), bin(p, s * q)), [[F(K(g), bin(p, s * g * q)), "fact-divide"], [F(K(g), bin(g * p, s * q)), "fact-divide"], [F(K(g), bin(p, -s * q)), "fact-sign"], [F(K(g, "x"), bin(p, s * q, "", "")), "fact-hcf"], [F(K(g * p), bin(1, s * q)), "fact-hcf"]]),
          `Factorise: ${fmt(bin(g * p, s * g * q))}`, `What is the biggest number that divides both ${g * p} and ${g * q}?`, `HCF is ${g}: ${flabel(F(K(g), bin(p, s * q)))}`);
        if (kind === 2) return Q(num(g, [[g * p * q, "fact-hcf"], [1, "fact-hcf"], [g * p, "fact-hcf"]]),
          `What is the HCF of the terms ${g * p}a and ${g * q}b?`, "Find the biggest number that divides both coefficients.", `HCF of ${g * p} and ${g * q} is ${g}. a and b are different letters, so no letter is common.`);
        const v = r.pick(["x", "y", "a"]), v2 = v + "²";
        if (kind === 3) return Q(pickF(r, F(K(1, v), bin(p + 1, s * q, v)), [[F(K(1, v), bin(p + 1, s * q, v, v)), "fact-divide"], [F(K(1, v2), bin(p + 1, s * q, "", "")), "fact-hcf"], [F(K(1, v), bin(p + 1, -s * q, v)), "fact-sign"], [F(K(q, v), bin(p + 1, s, v)), "fact-hcf"]]),
          `Factorise: ${fmt([[p + 1, v2], [s * q, v]])}`, `Both terms have ${v} in them.`, `${v} is common: ${flabel(F(K(1, v), bin(p + 1, s * q, v)))}`);
        return Q(pickF(r, F(K(g, v), bin(p, s * q, v)), [[F(K(g, v), bin(g * p, s * q, v)), "fact-divide"], [F(K(g, v), bin(p, s * g * q, v)), "fact-divide"], [F(K(g, v2), bin(p, s * q, "", "")), "fact-hcf"], [F(K(g, v), bin(p, -s * q, v)), "fact-sign"]]),
          `Factorise completely: ${fmt([[g * p, v2], [s * g * q, v]])}`, "Take out the common number and the common letter.", `HCF is ${g}${v}: ${flabel(F(K(g, v), bin(p, s * q, v)))}`);
      }
      const one = K(1);
      if (level === 2) {
        const kind = r.int(1, 4), a = r.int(1, 12), m = r.pick([1, 1, 2, 3, 5]);
        if (kind === 1) {
          const k = gcd(m, a) === 1 ? m : 1;
          return Q(pickF(r, F(one, bin(k, a), bin(k, -a)), [[F(one, bin(k, -a), bin(k, -a)), "fact-squares"], [F(one, bin(k, a), bin(k, a)), "fact-squares"], [F(one, bin(k, a * a), bin(k, -1)), "fact-pair"]]),
            `Factorise: ${fmt([[k * k, "x²"], [-a * a, ""]])}`, "This is a difference of two squares.", `(${fmt([[k, "x"]])})² ${M} ${a}² = ${flabel(F(one, bin(k, a), bin(k, -a)))}`);
        }
        if (kind === 2) {
          const s = r.pick([1, -1]), k = gcd(m, a) === 1 ? m : 1;
          return Q(pickF(r, F(one, bin(k, s * a), bin(k, s * a)), [[F(one, bin(k, -s * a), bin(k, -s * a)), "fact-sign"], [F(one, bin(k, a), bin(k, -a)), "fact-squares"], [F(one, bin(k, s * a * a), bin(k, s)), "fact-pair"], [F(one, bin(k, s * 2 * a), bin(k, s * 2 * a)), "fact-pair"]]),
            `Factorise: ${fmt([[k * k, "x²"], [2 * s * k * a, "x"], [a * a, ""]])}`, "Is it a perfect square? Check the middle term.",
            `It is (${fmt([[k, "x"]])})² ${s > 0 ? "+" : M} 2(${fmt([[k, "x"]])})(${a}) + ${a}² = ${flabel(F(one, bin(k, s * a), bin(k, s * a)))}`);
        }
        if (kind === 3) {
          const p = r.int(2, 9), q = r.int(2, 9), s = r.pick([1, -1]);
          const f = F(one, [[1, "x"], [p, ""]], [[1, "y"], [s * q, ""]]);
          return Q(pickF(r, f, [[F(one, [[1, "x"], [q, ""]], [[1, "y"], [s * p, ""]]), "fact-pair"], [F(one, [[1, "x"], [p, ""]], [[1, "y"], [-s * q, ""]]), "fact-sign"], [F(one, [[1, "x"], [s * q, ""]], [[1, "y"], [p, ""]]), "fact-pair"], [F(one, [[1, "x"], [1, "y"]], [[p, ""], [s * q, ""]]), "fact-hcf"]].slice(0, p + s * q === 0 ? 3 : 4)),
            `Factorise by grouping: ${fmt([[1, "xy"], [s * q, "x"], [p, "y"], [s * p * q, ""]])}`, "Take x common from the first two terms.",
            `x(y${plus(s * q)}) + ${p}(y${plus(s * q)}) = ${flabel(f)}`);
        }
        const k = r.int(2, 15);
        return Q(num(k, [[k * k, "fact-squares"], [2 * k, "fact-squares"]]),
          `x² ${M} ${k * k} = (x + □)(x ${M} □). What number goes in each box?`, "Which number squared gives " + k * k + "?", `${k}² = ${k * k}, so the box is ${k}.`);
      }
      const kind = r.int(1, 4);
      if (kind === 1 || kind === 2) {
        const p = r.int(1, 9) * r.pick([1, -1]);
        let q = r.int(1, 9) * r.pick([1, -1]);
        while (p + q === 0 || p === q) q = q > 0 ? q + 1 : q - 1;
        const b = p + q, c = p * q, f = (i, j) => F(one, bin(1, i), bin(1, j));
        const e = fmt([[1, "x²"], [b, "x"], [c, ""]]);
        if (kind === 2) return Q(num(Math.max(p, q), [[-Math.max(p, q), "fact-sign"], [Math.max(p, q) === p ? q : p, "fact-pair"]]),
          `${e} = (x + m)(x + n). If m and n are integers, what is the larger of the two?`, `Find two numbers with sum ${sn(b)} and product ${sn(c)}.`,
          `The numbers are ${sn(p)} and ${sn(q)}. The larger is ${sn(Math.max(p, q))}.`);
        return Q(pickF(r, f(p, q), [[f(-p, -q), "fact-sign"], [f(p, -q), "fact-sign"], [f(-p, q), "fact-sign"], [f(c, 1), "fact-pair"], [f(b, 1), "fact-pair"]]),
          `Factorise: ${e}`, `Find two numbers with product ${sn(c)} and sum ${sn(b)}.`, `${sn(p)} + ${br(q)} = ${sn(b)} and ${sn(p)} × ${br(q)} = ${sn(c)}, so ${flabel(f(p, q))}`);
      }
      const k = r.int(2, 7), a = r.int(1, 9);
      if (kind === 3) {
        const f = F(K(k), bin(1, a), bin(1, -a));
        return Q(pickF(r, f, [[F(K(k), bin(1, -a), bin(1, -a)), "fact-squares"], [F(K(k), bin(1, k * a), bin(1, -a)), "fact-divide"], [F(K(k, "x"), bin(1, a), bin(1, -a)), "fact-hcf"], [F(K(k), bin(1, a), bin(1, a)), "fact-squares"]]),
          `Factorise completely: ${fmt([[k, "x²"], [-k * a * a, ""]])}`, "First take out the common number.", `${k}(x² ${M} ${a * a}) = ${flabel(f)}`);
      }
      const d = a + r.int(1, 5), f = F(K(k, "x"), bin(1, a), bin(1, d));
      return Q(pickF(r, f, [[F(K(k, "x"), bin(1, -a), bin(1, -d)), "fact-sign"], [F(K(k, "x"), bin(1, a * d), bin(1, 1)), "fact-pair"], [F(K(k), bin(1, a), bin(1, d)), "fact-divide"], [F(K(k, "x"), bin(1, a + d), bin(1, 1)), "fact-pair"]]),
        `Factorise completely: ${fmt([[k, "x^3"], [k * (a + d), "x²"], [k * a * d, "x"]]).replace("x^3", "x³")}`, `Take out ${k}x first.`,
        `${k}x(${show([[1, "x²"], [a + d, "x"], [a * d, ""]])}) = ${flabel(f)}`);
    },
  });

  const setS = (a) => (a.length ? "{" + [...a].sort((x, y) => x - y).join(", ") + "}" : "{ }");
  GY.skill({
    id: "sets", title: "Sets", strand: "Algebra", icon: "⭕",
    learn: {
      idea: "A set is a clear collection of different things, written inside curly brackets.",
      steps: ["List each element only once.", "A ∪ B means everything in A or B.", "A ∩ B means only what is in both.", "A − B means in A but not in B."],
      example: { q: "A = {1, 2, 3}, B = {3, 4}. Find A ∪ B and A ∩ B.", a: "A ∪ B = {1, 2, 3, 4} and A ∩ B = {3}" },
    },
    gen(r, level) {
      if (level === 1) {
        const kind = r.int(1, 4);
        if (kind === 1) {
          const w = r.pick(["BANANA", "INDIA", "MATHEMATICS", "KOLKATA", "SUCCESS", "COFFEE", "MYSURU", "PEPPER", "CHENNAI", "ASSAM", "LADAKH", "GOOGOL"]);
          const u = new Set(w).size;
          return Q(num(u, [[w.length, "set-repeat"]]), `A is the set of letters in the word ${w}. What is n(A)?`,
            "Repeated letters are written only once.", `A = {${[...new Set(w)].join(", ")}}, so n(A) = ${u}.`);
        }
        const s = distinct(r, r.int(4, 6), 1, 30);
        if (kind === 2) {
          const inside = r.pick(s), out = distinct(r, 8, 1, 40).filter((x) => !s.includes(x));
          return Q(pick(r, inside, out.slice(0, 3).map((x) => [x, "set-notation"])), `A = ${setS(s)}. Which of these belongs to A (∈ A)?`, "Look inside the curly brackets.", `${inside} is listed in A, so ${inside} ∈ A.`);
        }
        if (kind === 3) return Q(num(s.length, [[sum(s), "set-notation"], [Math.max(...s), "set-notation"]]),
          `A = ${setS(s)}. What is n(A)?`, "n(A) means how many elements A has.", `A has ${s.length} elements.`);
        const n = r.int(3, 6), step = r.int(2, 9), ms = Array.from({ length: n }, (_, i) => step * (i + 1)), lim = step * n + 1;
        return Q(pick(r, setS(ms), [[setS([0, ...ms]), "set-notation"], [setS([...ms, step * (n + 1)]), "set-notation"], [setS([1, ...ms]), "set-notation"], [setS(ms.slice(1)), "set-notation"]]),
          `Write in roster form: the set of natural-number multiples of ${step} less than ${lim}.`, `Count in ${step}s starting from ${step}.`, setS(ms));
      }
      const pool = distinct(r, 9, 1, 20), both = pool.slice(0, r.int(1, 3)), onlyA = pool.slice(3, 3 + r.int(1, 3)), onlyB = pool.slice(6, 6 + r.int(1, 3));
      const A = [...both, ...onlyA], B = [...both, ...onlyB], U = [...both, ...onlyA, ...onlyB];
      if (level === 2) {
        const kind = r.int(1, 4);
        const given = `A = ${setS(A)} and B = ${setS(B)}.`;
        if (kind === 1) return Q(pick(r, setS(U), [[setS(both), "set-union-inter"], [setS(onlyA), "set-difference"], [setS([...onlyA, ...onlyB]), "set-union-inter"]]),
          `${given} Find A ∪ B.`, "Union: everything from both, listed once.", `A ∪ B = ${setS(U)}`);
        if (kind === 2) return Q(pick(r, setS(both), [[setS(U), "set-union-inter"], [setS(onlyA), "set-difference"], [setS([...onlyA, ...onlyB]), "set-union-inter"], ["{ }", "set-union-inter"]]),
          `${given} Find A ∩ B.`, "Intersection: only the common elements.", `A ∩ B = ${setS(both)}`);
        if (kind === 3) return Q(num(U.length, [[A.length + B.length, "set-overlap"], [both.length, "set-union-inter"]]),
          `The Venn diagram shows the elements of sets A and B. What is n(A ∪ B)?`, "Count every element inside either circle once.",
          `n(A ∪ B) = ${onlyA.length} + ${both.length} + ${onlyB.length} = ${U.length}`, venn(onlyA.join(" "), both.join(" "), onlyB.join(" ")));
        const lo = r.int(1, 20), hi = lo + r.int(8, 14), even = r.bool();
        const all = Array.from({ length: hi - lo - 1 }, (_, i) => lo + 1 + i).filter((x) => (x % 2 === 0) === even);
        return Q(pick(r, setS(all), [[setS(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).filter((x) => (x % 2 === 0) === even).concat([lo, hi].filter((x) => (x % 2 === 0) !== even))), "set-notation"], [setS(all.map((x) => x + 1)), "set-notation"], [setS(all.slice(1)), "set-notation"], [setS(all.slice(0, -1)), "set-notation"]]),
          `Write in roster form: {x : x is an ${even ? "even" : "odd"} number, ${lo} < x < ${hi}}`, `${lo} and ${hi} themselves are not included.`, setS(all));
      }
      const kind = r.int(1, 4);
      if (kind === 1) {
        const rev = r.bool(), ans = rev ? onlyB : onlyA;
        return Q(pick(r, setS(ans), [[setS(rev ? onlyA : onlyB), "set-difference"], [setS(both), "set-union-inter"], [setS(rev ? B : A), "set-difference"], [setS([...onlyA, ...onlyB]), "set-difference"]]),
          `A = ${setS(A)} and B = ${setS(B)}. Find ${rev ? "B − A" : "A − B"}.`, "Start with the first set and remove anything that is also in the second.", `${rev ? "B − A" : "A − B"} = ${setS(ans)}`);
      }
      if (kind === 2) {
        const n = r.int(2, 7), proper = r.bool(), ans = 2 ** n - (proper ? 1 : 0), s = distinct(r, n, 1, 30);
        return Q(num(ans, [[n, "set-subset"], [2 * n, "set-subset"], [n * n, "set-subset"], [proper ? 2 ** n : 2 ** n - 1, "set-notation"]]),
          `How many ${proper ? "proper " : ""}subsets does ${setS(s)} have?`, "A set with n elements has 2ⁿ subsets.",
          `2^${n} = ${2 ** n} subsets${proper ? `; leaving out the set itself gives ${ans} proper subsets` : ""}.`);
      }
      const a = r.int(8, 25), bo = r.int(3, 15), b = r.int(8, 25), none = r.int(2, 9), total = a + bo + b + none;
      const games = r.pick([["cricket", "football"], ["kabaddi", "kho-kho"], ["chess", "carrom"], ["tea", "coffee"]]);
      if (kind === 3) return Q(num(a + bo + b, [[a + b + 2 * bo, "set-overlap"], [a + b, "set-union-inter"], [total, "set-notation"]]),
        `In a class, ${a + bo} students like ${games[0]}, ${b + bo} like ${games[1]} and ${bo} like both. How many like at least one of them?`, "Do not count the students who like both twice.",
        `n(A ∪ B) = ${a + bo} + ${b + bo} ${M} ${bo} = ${a + bo + b}`);
      return Q(num(none, [[total - (a + bo) - (b + bo), "set-overlap"], [total - bo, "set-union-inter"]]),
        `There are ${total} students. In the Venn diagram, A is those who like ${games[0]} and B is those who like ${games[1]}. How many like neither?`, "Add the three regions, then subtract from the total.",
        `${total} ${M} (${a} + ${bo} + ${b}) = ${none}`, venn(a, bo, b, "?"));
    },
  });

  /* =================================================================== DATA */
  const FRUIT = ["Mango", "Apple", "Banana", "Guava", "Orange"];
  const GROUPS = [
    { labels: FRUIT, unit: "children", what: "favourite fruit of children in a school" },
    { labels: ["Mon", "Tue", "Wed", "Thu", "Fri"], unit: "books", what: "books borrowed from the library" },
    { labels: ["Red", "Blue", "Green", "Yellow"], unit: "cars", what: "cars in a parking lot by colour" },
    { labels: ["Cricket", "Kho-kho", "Chess", "Hockey"], unit: "children", what: "favourite game of children" },
    { labels: ["5A", "5B", "6A", "6B"], unit: "trees", what: "trees planted by each class" },
  ];
  const pickData = (r, k) => {
    const g = r.pick(GROUPS), n = Math.min(4, g.labels.length);
    const labels = r.sample(g.labels, n), vals = distinct(r, n, 2, 12);
    return { g, data: labels.map((label, i) => ({ label, value: vals[i] * k })) };
  };

  GY.skill({
    id: "pictograph-bar", title: "Pictographs and Bar Graphs", strand: "Data", icon: "📊",
    learn: {
      idea: "Graphs show numbers as pictures so we can compare them quickly.",
      steps: ["Read the key or the scale first.", "Find the row or bar you need.", "For 'how many more', subtract."],
      example: { q: "One circle = 10 children. A row has 3 and a half circles. How many children?", a: "3 × 10 + 5 = 35 children" },
    },
    gen(r, level) {
      if (level === 1) {
        const key = r.pick([2, 5, 10]), { g, data } = pickData(r, 1);
        data.forEach((d) => (d.value = Math.min(9, Math.ceil(d.value * 0.75)) * key));
        const t = r.pick(data), pic = pictograph(data, key, g.unit), intro = `The pictograph shows ${g.what}.`, kind = r.int(1, 3);
        if (kind === 1) return Q(num(t.value, [[t.value / key, "chart-key"], [t.value + key, "chart-read"]]),
          `${intro} How many ${g.unit} are shown for ${t.label}?`, "Count the circles, then use the key.", `${t.value / key} circles × ${key} = ${t.value}`, pic);
        const most = r.bool(), best = (most ? Math.max : Math.min)(...data.map((d) => d.value));
        const winners = data.filter((d) => d.value === best);
        if (kind === 2 && winners.length === 1) return Q(pick(r, winners[0].label, data.filter((d) => d !== winners[0]).map((d) => [d.label, "chart-read"])),
          `${intro} Which has the ${most ? "most" : "fewest"}?`, "Compare the lengths of the rows.", `${winners[0].label} has ${best} ${g.unit}.`, pic);
        const u = t;
        return Q(num(u.value / key, [[u.value, "chart-key"], [u.value * key, "chart-key"]]),
          `One circle stands for ${key} ${g.unit}. How many circles are needed to show ${u.value} ${g.unit}?`, `How many ${key}s make ${u.value}?`, `${u.value} ÷ ${key} = ${u.value / key} circles`);
      }
      if (level === 2) {
        const kind = r.int(1, 4);
        if (kind <= 2) {
          const key = r.pick([4, 10, 20]), g = r.pick(GROUPS), labels = r.sample(g.labels, 4), halves = distinct(r, 4, 3, 17);
          if (!halves.some((h) => h % 2)) halves[0] = [3, 5, 7, 9, 11, 13, 15, 17].find((h) => !halves.includes(h));
          const data = labels.map((label, i) => ({ label, value: (halves[i] * key) / 2 }));
          const t = r.pick(data.filter((d) => d.value % key)), pic = pictograph(data, key, g.unit);
          if (kind === 1) return Q(num(t.value, [[t.value + key / 2, "chart-half"], [t.value - key / 2, "chart-half"], [Math.ceil(t.value / key), "chart-key"]]),
            `The pictograph shows ${g.what}. How many ${g.unit} are shown for ${t.label}?`, "A half circle is worth half the key.",
            `${Math.floor(t.value / key)} full circles = ${t.value - key / 2}, plus a half = ${key / 2}. Total ${t.value}.`, pic);
          const total = sum(data.map((d) => d.value));
          return Q(num(total, [[total / key, "chart-key"], [data.reduce((s, d) => s + Math.ceil(d.value / key) * key, 0), "chart-half"]]),
            `The pictograph shows ${g.what}. What is the total number of ${g.unit}?`, "Work out each row, then add.", `${data.map((d) => d.value).join(" + ")} = ${total}`, pic);
        }
        const step = r.pick([5, 10, 20]), { g, data } = pickData(r, step);
        const pair = r.sample(data, 2).sort((a, b) => b.value - a.value), [a, b] = pair, vis = barScale(data, step * 2);
        if (kind === 3) return Q(num(a.value - b.value, [[a.value + b.value, "chart-compare"], [a.value, "chart-read"], [(a.value - b.value) / step, "chart-read"]]),
          `Bar graph of ${g.what}. How many more ${g.unit} are there for ${a.label} than for ${b.label}?`, "Read both bars from the scale, then subtract.", `${a.value} ${M} ${b.value} = ${a.value - b.value}`, vis);
        return Q(num(a.value + b.value, [[a.value - b.value, "chart-compare"], [a.value, "chart-read"]]),
          `Bar graph of ${g.what}. How many ${g.unit} are there for ${a.label} and ${b.label} together?`, "Read both bars, then add.", `${a.value} + ${b.value} = ${a.value + b.value}`, vis);
      }
      const step = r.pick([10, 20, 50, 100]), { g, data } = pickData(r, step / 2), vis = barScale(data, step);
      const total = sum(data.map((d) => d.value)), kind = r.int(1, 4), t = r.pick(data), intro = `Bar graph of ${g.what}.`;
      const note = data.map((d) => `${d.label}: ${d.value}`).join(", ");
      if (kind === 1) {
        const ans = simp(t.value, total);
        return Q(num(ans, [[simp(t.value, total - t.value), "chart-fraction"], [simp(1, data.length), "chart-read"]]),
          `${intro} What fraction of the total is ${t.label}? (Write like 2/7.)`, "Fraction = that bar ÷ total of all bars.", `${note}. Total ${total}. Fraction = ${t.value}/${total} = ${ans}`, vis);
      }
      if (kind === 2) return Q(order(r, data.map((d) => ({ label: d.label, v: d.value })), "chart-read"),
        `${intro} Arrange the groups from the fewest to the most.`, "Compare the heights of the bars.", data.slice().sort((a, b) => a.value - b.value).map((d) => `${d.label} (${d.value})`).join(", "), vis);
      if (kind === 3) {
        const hi = Math.max(...data.map((d) => d.value)), lo = Math.min(...data.map((d) => d.value));
        return Q(num(hi - lo, [[hi + lo, "chart-compare"], [hi, "chart-read"]]),
          `${intro} What is the difference between the tallest and shortest bars?`, "A bar between two lines is halfway.", `${note}. ${hi} ${M} ${lo} = ${hi - lo}`, vis);
      }
      return Q(num(total, [[total - t.value, "chart-read"], [Math.max(...data.map((d) => d.value)), "chart-read"]]),
        `${intro} How many ${g.unit} are there in all?`, "Read every bar. A bar between two lines is halfway.", `${note}. Total = ${total}`, vis);
    },
  });

  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const SERIES = [
    { what: "temperature (in °C) in Delhi", unit: "°C", lo: 18, hi: 42 },
    { what: "number of ice creams sold at a stall", unit: "ice creams", lo: 10, hi: 90 },
    { what: "money (in ₹) saved in a piggy bank each day", unit: "rupees", lo: 5, hi: 60 },
    { what: "number of pages Meera read each day", unit: "pages", lo: 8, hi: 50 },
  ];
  GY.skill({
    id: "line-graphs", title: "Line Graphs", strand: "Data", icon: "📈",
    learn: {
      idea: "A line graph shows how something changes over time.",
      steps: ["Read the labels along the bottom.", "Each dot gives one value.", "A line going up means increase; flat means no change; down means decrease."],
      example: { q: "A plant is 4 cm on Monday and 7 cm on Tuesday. How much did it grow?", a: "7 − 4 = 3 cm" },
    },
    gen(r, level) {
      let S = r.pick(SERIES);
      const sumKind = level === 2 ? r.int(1, 3) : 0;
      if (sumKind === 2 && S.unit === "°C") S = r.pick(SERIES.slice(1));
      const vals = distinct(r, 5, S.lo, S.hi);
      const data = vals.map((value, i) => ({ label: DAYS[i], value })), vis = graph(data), intro = `The graph shows the ${S.what}.`;
      const i = r.int(0, 4);
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) return Q(num(vals[i], [[vals[(i + 1) % 5], "line-read"], [vals[(i + 4) % 5], "line-read"]]),
          `${intro} What was the value on ${DAYS[i]}?`, "Find the day, then read the dot above it.", `On ${DAYS[i]} it was ${vals[i]} ${S.unit}.`, vis);
        const high = r.bool(), best = (high ? Math.max : Math.min)(...vals), k = vals.indexOf(best);
        return Q(pick(r, DAYS[k], r.shuffle(DAYS.slice(0, 5).filter((d) => d !== DAYS[k])).map((d) => [d, "line-read"])),
          `${intro} On which day was it the ${high ? "highest" : "lowest"}?`, `Look for the ${high ? "highest" : "lowest"} dot.`, `${DAYS[k]} had ${best} ${S.unit}.`, vis);
      }
      const diffs = vals.slice(1).map((v, k) => v - vals[k]);
      if (level === 2) {
        const kind = sumKind, k = r.int(0, 3), d = Math.abs(diffs[k]);
        if (kind === 1) return Q(num(d, [[vals[k + 1], "line-change"], [vals[k] + vals[k + 1], "line-change"]]),
          `${intro} By how much did it ${diffs[k] > 0 ? "increase" : "decrease"} from ${DAYS[k]} to ${DAYS[k + 1]}?`, "Subtract the smaller value from the bigger one.",
          `${Math.max(vals[k], vals[k + 1])} ${M} ${Math.min(vals[k], vals[k + 1])} = ${d}`, vis);
        if (kind === 2) {
          const total = sum(vals);
          return Q(num(total, [[Math.max(...vals), "line-read"], [total - vals[4], "line-read"]]),
            `${intro} What is the total for all five days?`, "Read each dot and add.", `${vals.join(" + ")} = ${total}`, vis);
        }
        const above = r.int(S.lo + 2, S.hi - 2), count = vals.filter((v) => v > above).length;
        return Q(num(count, [[5 - count, "line-read"], [vals.filter((v) => v >= above).length + 1, "line-read"]]),
          `${intro} On how many days was it more than ${above}?`, `Check each dot against ${above}.`, `Values above ${above}: ${vals.filter((v) => v > above).join(", ") || "none"}. Count = ${count}.`, vis);
      }
      const kind = r.int(1, 4);
      if (kind === 1) {
        const rise = diffs.some((d) => d > 0), sel = diffs.map((d) => (rise ? d : -d)), best = Math.max(...sel);
        const names = diffs.map((_, k) => `${DAYS[k]} to ${DAYS[k + 1]}`), k = sel.indexOf(best);
        if (sel.filter((x) => x === best).length === 1) return Q(pick(r, names[k], r.shuffle(names.filter((_, j) => j !== k)).map((n) => [n, "line-slope"])),
          `${intro} Between which two days was the biggest ${rise ? "rise" : "fall"}?`, "Find the steepest part of the line.", `${names[k]}: a change of ${best}.`, vis);
      }
      if (kind === 2) {
        const mean = r.int(S.lo + 6, S.hi - 6), a = r.int(1, 5), b = r.int(1, 5);
        const v = r.shuffle([mean - a, mean + a, mean - b, mean + b, mean]), d = v.map((value, k) => ({ label: DAYS[k], value }));
        return Q(num(mean, [[mean * 5, "avg-count"], [round((mean * 5) / 4), "avg-count"], [Math.max(...v), "line-read"]]),
          `${intro} What is the mean (average) of the five days?`, "Add all five values and divide by 5.", `(${v.join(" + ")}) ÷ 5 = ${mean}`, graph(d));
      }
      const speed = r.pick([10, 12, 15, 20, 30, 40]), rest = r.int(1, 3), pts = [0];
      for (let h = 1; h <= 4; h++) pts.push(pts[h - 1] + (h === rest + 1 ? 0 : speed));
      const g = graph(pts.map((value, h) => ({ label: h + " h", value }))), story = `The graph shows the distance (km) a cyclist has travelled.`;
      if (kind === 3) {
        const names = [0, 1, 2, 3].map((h) => `${h} h to ${h + 1} h`);
        return Q(pick(r, names[rest], r.shuffle(names.filter((_, j) => j !== rest)).map((n) => [n, "line-slope"])),
          `${story} During which hour did the cyclist rest?`, "When resting, the distance does not change.", `From ${names[rest]} the line is flat at ${pts[rest]} km.`, g);
      }
      return Q(num(speed, [[pts[4], "line-speed"], [round(pts[4] / 4), "line-speed"], [speed * 4, "line-speed"]]),
        `${story} What was the speed (km per hour) from 0 h to 1 h?`,
        "Speed = distance covered ÷ time taken.", `The cyclist covers ${speed} km in 1 hour, so the speed is ${speed} km per hour.`, g);
    },
  });

  const listData = (r, n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
  const sorted = (a) => a.slice().sort((x, y) => x - y);
  const median = (a) => { const s = sorted(a), m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  /** n values whose mean is exactly `mean` */
  const withMean = (r, n, mean, spread) => {
    const out = [];
    for (let i = 0; i + 1 < n; i += 2) { const d = r.int(0, spread); out.push(mean - d, mean + d); }
    if (n % 2) out.push(mean);
    return r.shuffle(out);
  };
  const oneMode = (r, n, lo, hi) => {
    const vals = distinct(r, n - 2, lo, hi), m = vals[0];
    return { data: r.shuffle([...vals, m, m]), m };
  };
  GY.skill({
    id: "mean-median-mode", title: "Mean, Median and Mode", strand: "Data", icon: "🎯",
    learn: {
      idea: "These are ways to describe a whole list with one typical number.",
      steps: ["Mean: add all, divide by how many.", "Median: arrange in order, take the middle one.", "Mode: the value that comes most often.", "Range: largest minus smallest."],
      example: { q: "Find the mean, median and mode of 3, 7, 3, 9, 8", a: "Mean = 30 ÷ 5 = 6. In order: 3, 3, 7, 8, 9, so median = 7. Mode = 3" },
    },
    gen(r, level) {
      const ctx = r.pick(["marks in a class test", "runs scored by a batter", "ages of players", "number of books read", "goals scored"]);
      if (level === 1) {
        const kind = r.int(1, 4);
        if (kind === 1) {
          const { data, m } = oneMode(r, r.int(6, 8), 1, 20);
          return Q(num(m, [[median(data), "avg-confuse"], [3, "avg-frequency"], [Math.max(...data), "avg-confuse"]]),
            `Find the mode of these ${ctx}: ${data.join(", ")}`, "Which number appears most often?", `${m} appears 3 times, more than any other. Mode = ${m}.`);
        }
        if (kind === 2) {
          const n = r.pick([3, 5]), mean = r.int(5, 25), data = withMean(r, n, mean, 4);
          return Q(num(mean, [[mean * n, "avg-count"], [median(data) , "avg-confuse"], [round((mean * n) / (n - 1)), "avg-count"]]),
            `Find the mean of: ${data.join(", ")}`, "Add them all, then divide by how many there are.", `(${data.join(" + ")}) ÷ ${n} = ${mean * n} ÷ ${n} = ${mean}`);
        }
        if (kind === 3) {
          const data = distinct(r, r.pick([5, 7]), 2, 40), md = median(data);
          return Q(num(md, [[data[(data.length - 1) / 2], "avg-unsorted"], [round(sum(data) / data.length, 2), "avg-confuse"]]),
            `Find the median of: ${data.join(", ")}`, "First arrange them from smallest to largest.", `In order: ${sorted(data).join(", ")}. The middle value is ${md}.`);
        }
        const data = distinct(r, r.int(4, 5), 1, 50);
        return Q(order(r, data.map((v) => ({ label: String(v), v })), "avg-unsorted"),
          `To find a median you first arrange the data. Put these ${ctx} in order, smallest first.`, "Start with the smallest.", sorted(data).join(", "));
      }
      if (level === 2) {
        const kind = r.int(1, 4);
        if (kind === 1) {
          const data = distinct(r, r.pick([4, 6]), 2, 40), md = median(data), s = sorted(data), h = data.length / 2;
          return Q(num(md, [[(data[h - 1] + data[h]) / 2, "avg-unsorted"], [s[h], "avg-confuse"], [s[h - 1], "avg-confuse"]]),
            `Find the median of: ${data.join(", ")}`, "With an even count, take the mean of the two middle values.", `In order: ${s.join(", ")}. Median = (${s[h - 1]} + ${s[h]}) ÷ 2 = ${md}`);
        }
        if (kind === 2) {
          const data = listData(r, 7, 3, 45), hi = Math.max(...data), lo = Math.min(...data);
          if (hi !== lo) return Q(num(hi - lo, [[hi + lo, "avg-confuse"], [Math.abs(data[6] - data[0]), "avg-unsorted"], [hi, "avg-confuse"]]),
            `Find the range of these ${ctx}: ${data.join(", ")}`, "Range = largest − smallest.", `${hi} ${M} ${lo} = ${hi - lo}`);
        }
        if (kind === 3) {
          const mean = r.int(4, 16), data = withMean(r, 5, mean, 3);
          return Q(line(0, 20, 1, mean, 5, [[Math.max(...data), "avg-confuse"], [Math.min(...data), "avg-confuse"]], "avg-count"),
            `Mark the mean of ${data.join(", ")} on the number line.`, "Add, then divide by 5.", `${mean * 5} ÷ 5 = ${mean}`);
        }
        const mean = r.int(20, 60), n = r.pick([4, 6]), data = withMean(r, n, mean, 9);
        return Q(num(mean, [[mean * n, "avg-count"], [round((mean * n) / (n - 1), 2), "avg-count"]]),
          `${r.name()} scored ${data.join(", ")} in ${n} matches. What is the average score?`, "Average = total ÷ number of matches.", `${mean * n} ÷ ${n} = ${mean}`);
      }
      const kind = r.int(1, 4);
      if (kind === 1) {
        const mean = r.int(20, 60), data = withMean(r, 5, mean, 9), x = data.pop();
        return Q(num(x, [[mean, "avg-missing"], [mean * 5, "avg-missing"], [mean * 4 - sum(data), "avg-count"]]),
          `The mean of 5 marks is ${mean}. Four of them are ${data.join(", ")}. What is the fifth?`, "Total = mean × 5.", `Total = ${mean} × 5 = ${mean * 5}. Fifth = ${mean * 5} ${M} ${sum(data)} = ${x}`);
      }
      if (kind === 2) {
        const n = r.int(4, 9), mean = r.int(10, 30), k = r.int(1, 4), x = mean + k * (n + 1), nm = mean + k;
        return Q(num(nm, [[(mean + x) / 2, "avg-missing"], [round((mean * n + x) / n, 2), "avg-count"], [mean, "avg-missing"]]),
          `The mean weight of ${n} parcels is ${mean} kg. One more parcel of ${x} kg is added. What is the new mean in kg?`, "Find the old total first.",
          `Old total = ${mean * n}. New total = ${mean * n + x}. New mean = ${mean * n + x} ÷ ${n + 1} = ${nm}`);
      }
      if (kind === 3) {
        const vals = sorted(distinct(r, 3, 1, 9)), top = r.int(0, 2), freq = [2, 3, 4].map((f, i) => (i === top ? f + 5 : f));
        const table = vals.map((v, i) => `${v} (${freq[i]} children)`).join(", ");
        const askMode = r.bool();
        if (askMode) return Q(num(vals[top], [[freq[top], "avg-frequency"], [vals[1], "avg-confuse"], [Math.max(...vals), "avg-confuse"]]),
          `Number of pets and how many children have that number: ${table}. What is the mode?`, "The mode is the value with the highest frequency.", `The highest frequency is ${freq[top]}, for the value ${vals[top]}.`);
        const all = vals.flatMap((v, i) => Array(freq[i]).fill(v)), md = median(all);
        return Q(num(md, [[vals[1], "avg-frequency"], [median(freq), "avg-frequency"]]),
          `Number of pets and how many children have that number: ${table}. What is the median number of pets?`, "Imagine writing each value as many times as its frequency.", `The list is ${all.join(", ")}. Median = ${md}.`);
      }
      const mean = r.int(10, 40), k = r.int(2, 9), dbl = r.bool(), ans = dbl ? mean * k : mean + k;
      return Q(num(ans, [[mean, "avg-missing"], [dbl ? mean + k : mean * k, "avg-missing"]]),
        `The mean of some numbers is ${mean}. If every number is ${dbl ? "multiplied by " + k : "increased by " + k}, what is the new mean?`, "Try it with two small numbers.", `The mean changes in the same way: ${mean} ${dbl ? "×" : "+"} ${k} = ${ans}`);
    },
  });

  const COL = [{ n: "red", ch: "R", cls: "fill" }, { n: "blue", ch: "B", cls: "empty" }, { n: "green", ch: "G", cls: "soft" }];
  GY.skill({
    id: "probability", title: "Probability", strand: "Data", icon: "🎲",
    learn: {
      idea: "Probability tells how likely something is, from 0 (impossible) to 1 (certain).",
      steps: ["Count all equally likely outcomes.", "Count the outcomes you want.", "Probability = wanted ÷ total."],
      example: { q: "A die is rolled. What is the probability of an even number?", a: "Even: 2, 4, 6. So 3 out of 6 = 1/2" },
    },
    gen(r, level) {
      const fopt = (n, d, wrongs) => pick(r, simp(n, d), wrongs.filter(([a, b]) => b > 0 && Math.abs(a / b - n / d) > 1e-9).map(([a, b, tag]) => [simp(a, b), tag]));
      const bag = (k) => {
        const counts = COL.slice(0, k).map(() => r.int(1, 5)), list = r.shuffle(COL.slice(0, k).flatMap((c, i) => Array(counts[i]).fill(c)));
        return { counts, total: sum(counts), vis: balls(list), desc: counts.map((c, i) => `${c} ${COL[i].n}`).join(" and ") };
      };
      if (level === 1) {
        const kind = r.int(1, 3);
        if (kind === 1) {
          const n = r.int(2, 9);
          const [event, ans] = r.pick([
            [`picking a red ball from a bag with only ${n} red balls`, "Certain"], [`picking a blue ball from a bag with only ${n} red balls`, "Impossible"],
            [`getting a ${r.int(7, 12)} on a normal die`, "Impossible"], ["getting a number less than 7 on a normal die", "Certain"],
            [`picking a red ball from a bag with ${n * 3 + 3} red balls and 1 blue ball`, "Likely"], [`picking a blue ball from a bag with ${n * 3 + 3} red balls and 1 blue ball`, "Unlikely"],
          ]);
          return Q(pick(r, ans, ["Certain", "Impossible", "Likely", "Unlikely"].filter((x) => x !== ans).map((x) => [x, "prob-scale"])),
            `How likely is ${event}?`, "Can it happen? Must it happen?", `It is ${ans.toLowerCase()}.`);
        }
        const b = bag(2), i = r.int(0, 1), c = b.counts[i], o = b.total - c;
        if (kind === 2) return Q(fopt(c, b.total, [[c, o, "prob-part-part"], [1, 2, "prob-total"], [o, b.total, "prob-complement"], [1, b.total, "prob-count"], [c + 1, b.total, "prob-count"]]),
          `A bag has ${b.desc} balls (R = red, B = blue). One is picked without looking. What is the probability it is ${COL[i].n}?`, "Favourable balls out of all balls.", `${c} out of ${b.total} = ${simp(c, b.total)}`, b.vis);
        return Q(num(b.total, [[2, "prob-total"], [Math.max(...b.counts), "prob-count"]]),
          `A bag has ${b.desc} balls. You pick one ball. How many possible outcomes are there (counting each ball)?`, "Every ball could be picked.", `There are ${b.total} balls, so ${b.total} outcomes.`, b.vis);
      }
      if (level === 2) {
        const kind = r.int(1, 4);
        if (kind === 1) {
          const k = r.int(1, 5);
          const [name, set] = r.pick([[`a number greater than ${k}`, [1, 2, 3, 4, 5, 6].filter((x) => x > k)], ["a prime number", [2, 3, 5]], ["an odd number", [1, 3, 5]], [`a number less than ${k + 1}`, [1, 2, 3, 4, 5, 6].filter((x) => x <= k)], ["a multiple of 3", [3, 6]]]);
          const c = set.length;
          return Q(fopt(c, 6, [[c, 6 - c, "prob-part-part"], [1, 6, "prob-count"], [6 - c, 6, "prob-complement"], [c + 1, 6, "prob-count"]]),
            `A fair die is rolled once. What is the probability of getting ${name}?`, "List the numbers that work.", `Favourable: ${set.join(", ")} (${c} of 6) = ${simp(c, 6)}`);
        }
        if (kind === 2) {
          const n = r.pick([10, 12, 15, 20, 25, 30]), m = r.int(3, 6), c = Math.floor(n / m);
          return Q(num(simp(c, n), [[simp(c, n - c), "prob-part-part"], [simp(1, m), "prob-count"], [simp(1, n), "prob-count"]]),
            `Cards numbered 1 to ${n} are shuffled. One is drawn. What is the probability that it is a multiple of ${m}? (Write like 2/7.)`, `List the multiples of ${m} up to ${n}.`,
            `Multiples: ${Array.from({ length: c }, (_, i) => m * (i + 1)).join(", ")}. Probability = ${c}/${n} = ${simp(c, n)}`);
        }
        if (kind === 3) {
          const w = r.pick(["INDIA", "BANANA", "MATHS", "MUMBAI", "KERALA", "ASSAM", "PENCIL", "CRICKET", "JAIPUR", "SCHOOL"]);
          const L = r.pick([...w]), c = [...w].filter((x) => x === L).length, u = new Set(w).size;
          return Q(num(simp(c, w.length), [[simp(1, u), "prob-total"], [simp(c, w.length - c), "prob-part-part"], [simp(1, w.length), "prob-count"]]),
            `A letter is chosen at random from the word ${w}. What is the probability that it is ${L}? (Write like 2/7.)`, "Count every letter, including repeats.", `${L} appears ${c} time(s) out of ${w.length} letters = ${simp(c, w.length)}`);
        }
        const parts = r.pick([4, 6, 8, 10, 12]), ans = r.int(1, parts - 1), s = simp(ans, parts), [n, d] = s.split("/").map(Number);
        return Q({ type: "shade", parts, answer: ans, tag: "prob-count" },
          `A spinner has ${parts} equal sectors. Shade sectors so that the probability of landing on a shaded one is ${frac(n, d)}.`, `What is ${n}/${d} of ${parts}?`, `${n}/${d} of ${parts} = ${ans} sectors.`);
      }
      const kind = r.int(1, 5);
      if (kind === 1) {
        const b = bag(3), i = r.int(0, 2), c = b.counts[i], notc = b.total - c;
        return Q(fopt(notc, b.total, [[c, b.total, "prob-complement"], [notc, c, "prob-part-part"], [2, 3, "prob-total"], [notc - 1, b.total, "prob-count"], [notc + 1, b.total, "prob-count"]]),
          `A bag has ${b.desc} balls (R, B, G). What is the probability of NOT picking a ${COL[i].n} ball?`, "Count all the balls of other colours.", `${notc} out of ${b.total} = ${simp(notc, b.total)}. Also 1 ${M} ${simp(c, b.total)}.`, b.vis);
      }
      if (kind === 2) {
        const [name, c, set] = r.pick([["two heads", 1, "HH"], ["exactly one head", 2, "HT, TH"], ["at least one head", 3, "HH, HT, TH"], ["no heads", 1, "TT"], ["two tails", 1, "TT"], ["at least one tail", 3, "HT, TH, TT"], ["the same face on both", 2, "HH, TT"], ["different faces", 2, "HT, TH"]]);
        const who = r.name();
        return Q(fopt(c, 4, [[c, 3, "prob-total"], [1, 2, "prob-count"], [4 - c, 4, "prob-complement"], [1, 4, "prob-count"], [1, 3, "prob-total"]]),
          `${who} tosses two fair coins. What is the probability of getting ${name}?`, "The outcomes are HH, HT, TH, TT.", `Favourable: ${set} (${c} of 4) = ${simp(c, 4)}`);
      }
      if (kind === 3) {
        const red = r.int(2, 8), blue = r.int(red + 1, 12);
        return Q(num(blue - red, [[blue, "prob-part-part"], [red + blue, "prob-count"]]),
          `A bag has ${red} red and ${blue} blue balls. How many red balls must be added so that the probability of picking red is 1/2?`, "For a half, red and blue must be equal.", `${red} + □ = ${blue}, so add ${blue - red}.`);
      }
      if (kind === 4) {
        const d = r.pick([4, 5, 8, 10]), n = r.int(1, d - 1), rain = r.bool(), ans = rain ? round(1 - n / d) : round(n / d);
        return Q(line(0, 1, round(1 / d), ans, d, [[rain ? round(n / d) : round(1 - n / d), "prob-complement"]], "prob-scale"),
          rain ? `The probability that it rains today is ${frac(n, d)}. Mark the probability that it does NOT rain.` : `A spinner has ${d} equal parts and ${n} of them are yellow. Mark the probability of yellow on the line from 0 to 1.`,
          "Each small step is one part out of " + d + ".", rain ? `1 ${M} ${n}/${d} = ${d - n}/${d}` : `${n} out of ${d} = ${n}/${d}`);
      }
      const t = r.pick([8, 10, 12, 20]), counts = distinct(r, 4, 1, t - 1), names = ["gold", "silver", "green", "pink"];
      const list = counts.map((c, i) => ({ label: `${names[i]} (${c} of ${t})`, v: c }));
      return Q(order(r, list, "prob-scale"), `Four bags each hold ${t} marbles. You win by picking the named colour. Arrange the bags from least likely to most likely to win.`,
        "More winning marbles out of the same total means more likely.", sorted(counts).map((c) => `${c}/${t}`).join(", "));
    },
  });

  /* =================================================================== MEASUREMENT */
  /* Unit conversion questions shared by length and weight/capacity. units: [big, small, factor] */
  const toSmall = (r, pre, u, whole) => {
    const [big, small, f] = u, v = whole ? r.int(2, 25) : round(r.int(11, 199) / 10);
    const ans = round(v * f);
    return Q(num(ans, [[v * (f === 1000 ? 100 : f === 100 ? 1000 : 100), pre + "-factor"], [v / f, pre + "-direction"]]),
      `Convert ${v} ${big} to ${small}.`, `1 ${big} = ${f} ${small}. A smaller unit needs a bigger number.`, `${v} × ${f} = ${inr(ans)} ${small}`);
  };
  const toBig = (r, pre, u, whole) => {
    const [big, small, f] = u, v = whole ? r.int(2, 25) : round(r.int(11, 199) / 10);
    const s = round(v * f);
    return Q(num(v, [[s * f, pre + "-direction"], [s / (f === 1000 ? 100 : f === 100 ? 1000 : 100), pre + "-factor"]]),
      `Convert ${inr(s)} ${small} to ${big}.`, `${f} ${small} make 1 ${big}.`, `${inr(s)} ÷ ${f} = ${v} ${big}`);
  };
  const mixed = (r, pre, u) => {
    const [big, small, f] = u, a = r.int(2, 9), b = f === 10 ? r.int(1, 9) : f === 100 ? r.int(1, 9) : r.pick([5, 8, 25, 40, 50, 75]);
    const ans = a * f + b;
    return Q(num(ans, [[Number(`${a}${b}`), pre + "-mixed"], [a * (f === 1000 ? 100 : f === 100 ? 1000 : 100) + b, pre + "-factor"], [a + b, pre + "-factor"]]),
      `Write ${a} ${big} ${b} ${small} in ${small}.`, `Change the ${big} into ${small} first, then add.`, `${a} × ${f} + ${b} = ${a * f} + ${b} = ${inr(ans)} ${small}`);
  };
  const orderUnits = (r, pre, u, what) => {
    const [big, small, f] = u, vals = distinct(r, 4, 1, 40).map((k) => k * (f / 20));
    const list = vals.map((v, i) => ({ v, label: i % 2 ? `${round(v / f)} ${big}` : `${inr(v)} ${small}` }));
    return Q(order(r, list, pre + "-factor"), `Arrange these ${what} from smallest to largest.`, `Change everything to ${small} first.`,
      list.slice().sort((a, b) => a.v - b.v).map((x) => `${x.label} (= ${inr(x.v)} ${small})`).join(", "));
  };

  const ruler = (start, end) => {
    const X = (v) => 20 + v * 25;
    let s = box(10, 40, 320, 34, "empty") + box(X(start), 14, (end - start) * 25, 14, "fill");
    for (let i = 0; i <= 12; i++) s += ln(X(i), 40, X(i), 52) + txt(X(i), 68, i);
    return wrap(340, 80, s, "ruler");
  };
  GY.skill({
    id: "length-units", title: "Length", strand: "Measurement", icon: "📏",
    learn: {
      idea: "Big units change into small units by multiplying, and small into big by dividing.",
      steps: ["1 cm = 10 mm", "1 m = 100 cm", "1 km = 1000 m", "Use the same unit before adding or comparing."],
      example: { q: "Write 3 m 5 cm in cm", a: "3 × 100 + 5 = 305 cm" },
    },
    gen(r, level) {
      const CM = ["cm", "mm", 10], Mt = ["m", "cm", 100], KM = ["km", "m", 1000];
      const u = r.pick([CM, Mt, KM]);
      if (level === 1) {
        const kind = r.int(1, 4);
        if (kind === 1) return toSmall(r, "len", u, true);
        if (kind === 2) return toBig(r, "len", u, true);
        if (kind === 3) {
          const start = r.int(1, 5), len = r.int(2, 7);
          return Q(num(len, [[start + len, "len-ruler"], [len + 1, "len-ruler"]]), "How long is the coloured strip, in cm? The ruler is marked in cm.",
            "It does not start at 0. Count the gaps.", `${start + len} ${M} ${start} = ${len} cm`, ruler(start, start + len));
        }
        const [obj, ans, w1, w2] = r.pick([["the length of a pencil", "cm", "m", "km"], ["the distance from Delhi to Agra", "km", "cm", "mm"], ["the thickness of a coin", "mm", "m", "km"], ["the height of a classroom door", "m", "mm", "km"], ["the length of an ant", "mm", "m", "km"], ["the length of a cricket pitch", "m", "mm", "km"], ["the length of a river", "km", "cm", "mm"], ["the width of your notebook", "cm", "km", "m"], ["the length of a school bus", "m", "mm", "km"], ["the length of the Ganga", "km", "m", "cm"]]);
        return Q(pick(r, ans, [[w1, "len-factor"], [w2, "len-factor"]]), `Which unit is best to measure ${obj}?`, "Picture how big each unit is.", `We measure ${obj} in ${ans}.`);
      }
      if (level === 2) {
        const kind = r.int(1, 5);
        if (kind === 1) return mixed(r, "len", u);
        if (kind === 2) return toSmall(r, "len", u, false);
        if (kind === 3) return toBig(r, "len", u, false);
        if (kind === 4) return orderUnits(r, "len", r.pick([Mt, KM]), "lengths");
        const a = r.int(1, 4), b = r.int(10, 90), c = r.int(25, 95), ans = a * 100 + b + c;
        return Q(num(ans, [[a + b + c, "len-factor"], [Number(`${a}${b}`) + c, "len-mixed"], [a * 100 + b, "len-step"]]),
          `${r.name()} has a ribbon ${a} m ${b} cm long and another ${c} cm long. What is the total length in cm?`, "Change everything to cm.", `${a * 100 + b} + ${c} = ${ans} cm`);
      }
      const kind = r.int(1, 4);
      if (kind === 1) {
        const piece = r.pick([15, 20, 25, 30, 40, 50]), n = r.int(6, 30), total = piece * n, m = round(total / 100);
        return Q(num(n, [[round(m / piece), "len-factor"], [total - piece, "len-step"], [total, "len-step"]]),
          `A rope ${m} m long is cut into pieces of ${piece} cm each. How many pieces are there?`, "Use the same unit for both.", `${m} m = ${total} cm. ${total} ÷ ${piece} = ${n}`);
      }
      if (kind === 2) {
        const km = r.int(1, 4), mt = r.pick([50, 75, 150, 250, 400, 600]), days = r.int(3, 7), one = km * 1000 + mt, ans = round((2 * one * days) / 1000, 3);
        return Q(num(ans, [[round((one * days) / 1000, 3), "len-step"], [2 * one * days, "len-factor"], [round((2 * one) / 1000, 3), "len-step"]]),
          `${r.name()}'s school is ${km} km ${mt} m from home. How many km is travelled going to school and back for ${days} days?`,
          "One day means going and coming back.", `One way = ${one} m. ${days} days = 2 × ${one} × ${days} = ${inr(2 * one * days)} m = ${ans} km`);
      }
      if (kind === 3) {
        const l = r.int(20, 90), w = r.int(10, l - 5), rounds = r.int(2, 8), per = 2 * (l + w), ans = per * rounds;
        return Q(num(ans, [[per, "len-step"], [(l + w) * rounds, "len-step"], [l * w, "len-step"]]),
          `A park is ${l} m long and ${w} m wide. ${r.name()} jogs ${rounds} rounds along its boundary. How many metres is that?`, "One round = the perimeter.", `Perimeter = 2 × (${l} + ${w}) = ${per} m. ${per} × ${rounds} = ${ans} m`);
      }
      const total = r.int(3, 9), used = r.int(105, total * 100 - 5), left = total * 100 - used;
      return Q(num(left, [[used - total, "len-factor"], [total * 1000 - used, "len-factor"]]),
        `A tailor has ${total} m of cloth and uses ${round(used / 100)} m. How many cm of cloth is left?`, "Change both to cm.", `${total * 100} ${M} ${used} = ${left} cm`);
    },
  });

  GY.skill({
    id: "weight-capacity", title: "Weight and Capacity", strand: "Measurement", icon: "🧃",
    learn: {
      idea: "We weigh things in grams and kilograms, and measure liquids in millilitres and litres.",
      steps: ["1 g = 1000 mg", "1 kg = 1000 g", "1 L = 1000 mL", "Use the same unit before adding or comparing."],
      example: { q: "Write 2 kg 50 g in grams", a: "2 × 1000 + 50 = 2050 g" },
    },
    gen(r, level) {
      const KG = ["kg", "g", 1000], L = ["L", "mL", 1000], G = ["g", "mg", 1000];
      const u = r.pick([KG, L, G]);
      if (level === 1) {
        const kind = r.int(1, 4);
        if (kind === 1) return toSmall(r, "wt", u, true);
        if (kind === 2) return toBig(r, "wt", u, true);
        if (kind === 3) {
          const [obj, ans, w1, w2] = r.pick([["a sack of rice", "kg", "mg", "mL"], ["a spoon of medicine", "mL", "L", "kg"], ["a grain of sugar", "mg", "kg", "L"], ["water in a bucket", "L", "mL", "kg"], ["a pencil's weight", "g", "kg", "L"], ["your body weight", "kg", "g", "L"], ["milk in a large can", "L", "g", "mL"], ["the weight of an apple", "g", "mg", "mL"], ["drops of eye medicine", "mL", "L", "kg"], ["petrol in a car tank", "L", "mL", "g"]]);
          return Q(pick(r, ans, [[w1, "wt-factor"], [w2, "wt-factor"]]), `Which unit is best for ${obj}?`, "Weight uses mg, g, kg. Liquids use mL, L.", `We use ${ans} for ${obj}.`);
        }
        const [small, unit, f, what] = r.pick([[250, "g", 1000, "packets of tea"], [200, "g", 1000, "packets of dal"], [500, "mL", 1000, "bottles of juice"], [250, "mL", 1000, "glasses of lassi"], [100, "g", 1000, "packets of masala"], [125, "mL", 1000, "cups of chai"]]);
        const k = r.int(1, 5), n = (k * f) / small, big = unit === "g" ? "kg" : "L";
        return Q(num(n, [[f / small, "wt-step"], [(k * 100) / small, "wt-factor"], [small * k, "wt-step"]]),
          `How many ${what} of ${small} ${unit} each make ${k} ${big}?`, `How many ${unit} are in ${k} ${big}?`, `${k} ${big} = ${k * f} ${unit}. ${k * f} ÷ ${small} = ${n}`);
      }
      if (level === 2) {
        const kind = r.int(1, 5);
        if (kind === 1) return mixed(r, "wt", u);
        if (kind === 2) return toSmall(r, "wt", u, false);
        if (kind === 3) return toBig(r, "wt", u, false);
        if (kind === 4) { const w = r.pick([KG, L]); return orderUnits(r, "wt", w, w === KG ? "weights" : "amounts of liquid"); }
        const a = r.int(2, 6), used = r.int(3, 18) * 50, ans = a * 1000 - used;
        return Q(num(ans, [[a * 100 - used, "wt-factor"], [a * 1000 + used, "wt-step"], [used - a, "wt-factor"]]),
          `A can holds ${a} L of milk. ${used} mL is used for kheer. How many mL are left?`, "Change litres to mL first.", `${a * 1000} ${M} ${used} = ${ans} mL`);
      }
      const kind = r.int(1, 4);
      if (kind === 1) {
        const item = r.pick(["apples", "tomatoes", "onions", "potatoes", "grapes"]), rate = r.int(2, 12) * 20, g = r.pick([250, 500, 750, 1250, 1500, 2250, 2500]);
        const ans = (rate * g) / 1000;
        return Q(num(ans, [[rate * g, "wt-factor"], [(rate * g) / 100, "wt-factor"], [rate, "wt-step"]]),
          `One kilogram of ${item} costs ₹${rate}. What is the cost of ${inr(g)} g in rupees?`, "Change grams into kg.", `${g} g = ${g / 1000} kg. ₹${rate} × ${g / 1000} = ₹${ans}`);
      }
      if (kind === 2) {
        const n = r.int(12, 60), dose = r.pick([100, 150, 200, 250]), total = n * dose, ans = round(total / 1000);
        return Q(num(ans, [[total, "wt-factor"], [total / 100, "wt-factor"]]),
          `${n} students each get ${dose} mL of milk at the mid-day meal. How many litres of milk are needed?`, "Multiply first, then change to litres.", `${n} × ${dose} = ${inr(total)} mL = ${ans} L`);
      }
      if (kind === 3) {
        const full = r.pick([2, 3, 5]), cup = r.pick([150, 200, 250, 300]), n = r.int(3, Math.floor((full * 1000 - 1) / cup)), ans = full * 1000 - n * cup;
        return Q(num(ans, [[n * cup, "wt-step"], [full * 1000 - cup, "wt-step"]]),
          `A ${full} L jug of buttermilk fills ${n} glasses of ${cup} mL each. How many mL remain?`, "Find the total poured out first.", `${full * 1000} ${M} ${n} × ${cup} = ${full * 1000} ${M} ${n * cup} = ${ans} mL`);
      }
      const n = r.int(4, 12), g = r.pick([150, 200, 250, 350, 400, 450]), box1 = r.pick([200, 300, 500]), total = n * g + box1, ans = round(total / 1000, 3);
      return Q(num(ans, [[round((n * g) / 1000, 3), "wt-step"], [total, "wt-factor"]]),
        `A box weighs ${box1} g. It holds ${n} packets of ${g} g each. What is the total weight in kg?`, "Add the box weight too.", `${n} × ${g} + ${box1} = ${inr(total)} g = ${ans} kg`);
    },
  });

  const p2 = (n) => String(n).padStart(2, "0");
  const t12 = (mins) => { const m = ((mins % 1440) + 1440) % 1440, h = Math.floor(m / 60); return `${h % 12 || 12}:${p2(m % 60)} ${h < 12 ? "am" : "pm"}`; };
  const t24 = (mins) => `${p2(Math.floor(mins / 60) % 24)}:${p2(mins % 60)}`;
  const dur = (m) => `${Math.floor(m / 60)} h ${m % 60} min`;
  GY.skill({
    id: "time", title: "Time", strand: "Measurement", icon: "⏰",
    learn: {
      idea: "Time goes in 60s: 60 seconds make a minute and 60 minutes make an hour.",
      steps: ["The short hand shows hours; the long hand shows minutes.", "Each number on the clock means 5 minutes for the long hand.", "After 12 noon, add 12 to get 24-hour time.", "To find time passed, jump to the next full hour first."],
      example: { q: "How long is it from 9:40 to 11:15?", a: "9:40 to 10:00 is 20 min, 10:00 to 11:15 is 1 h 15 min. Total 1 h 35 min" },
    },
    gen(r, level) {
      if (level === 1) {
        const kind = r.int(1, 4);
        if (kind === 1) {
          const h = r.int(1, 12), m = r.int(1, 11) * 5, f = (a, b) => `${a}:${p2(b)}`;
          return Q(pick(r, f(h, m), [[f(m / 5, (h * 5) % 60), "time-hands"], [f(h, m / 5), "time-hands"], [f((h % 12) + 1, m), "time-hands"]]),
            "What time does the clock show?", "The thick short hand is the hour hand.", `Hour hand past ${h}, minute hand on ${m / 5} which means ${m} minutes: ${f(h, m)}`, clock(h, m));
        }
        if (kind === 2) {
          const h = r.int(2, 9), m = r.pick([0, 5, 10, 15, 20, 30, 45]), ans = h * 60 + m;
          return Q(num(ans, [[h * 100 + m, "time-base60"], [h + m, "time-units"]]), `How many minutes are there in ${h} hours${m ? " " + m + " minutes" : ""}?`,
            "1 hour = 60 minutes.", `${h} × 60 + ${m} = ${ans} minutes`);
        }
        if (kind === 3) {
          const h = r.int(7, 10), m = r.int(0, 3) * 5, d = r.int(2, 7) * 5, who = r.name();
          return Q(num(d, [[h * 100 + m + d, "time-duration"], [m + d, "time-duration"]]), `${who} starts homework at ${h}:${p2(m)} and finishes at ${h}:${p2(m + d)}. How many minutes does it take?`,
            "Both times are in the same hour.", `${m + d} ${M} ${m} = ${d} minutes`);
        }
        const [unit, f, small] = r.pick([["minutes", 60, "seconds"], ["days", 24, "hours"], ["weeks", 7, "days"], ["years", 12, "months"]]), n = r.int(2, 9);
        return Q(num(n * f, [[n * 100, "time-units"], [n * (f === 60 ? 24 : 60), "time-units"], [n + f, "time-units"]]), `How many ${small} are there in ${n} ${unit}?`,
          `1 ${unit.slice(0, -1)} = ${f} ${small}.`, `${n} × ${f} = ${n * f} ${small}`);
      }
      if (level === 2) {
        const kind = r.int(1, 4);
        if (kind === 1) {
          const t = r.int(13, 23) * 60 + r.int(0, 11) * 5;
          return Q(pick(r, t12(t), [[t12(t - 720), "time-ampm"], [t12(t - 120), "time-ampm"], [t12(t - 600), "time-ampm"]]),
            `A railway ticket shows ${t24(t)} hours. What is this in 12-hour time?`, "Subtract 12 from the hour.", `${t24(t)} = ${t12(t)}`);
        }
        if (kind === 2) {
          const start = r.int(7, 10) * 60 + r.int(7, 11) * 5, d = r.int(4, 16) * 5 + 30, end = start + d;
          return Q(pick(r, t12(end), [[t12(end - 60), "time-duration"], [t12(end + 60), "time-duration"], [t12(end + 40), "time-base60"], [t12(end - 40), "time-base60"]]),
            `A movie starts at ${t12(start)} and lasts ${d} minutes. When does it end?`, "Add the hours first, then the minutes.", `${t12(start)} + ${dur(d)} = ${t12(end)}`);
        }
        const start = r.int(6, 10) * 60 + r.int(5, 11) * 5, h = r.int(1, 4), d = h * 60 + r.int(1, 11) * 5, end = start + d;
        const wrongHM = (Math.floor(end / 60) * 100 + (end % 60)) - (Math.floor(start / 60) * 100 + (start % 60));
        if (kind === 3) return Q(num(d, [[wrongHM, "time-base60"], [d + 60, "time-duration"], [d - 60, "time-duration"]]),
          `A bus leaves Pune at ${t12(start)} and arrives at ${t12(end)}. How many minutes is the journey?`, "Jump to the next full hour first.", `The journey is ${dur(d)} = ${d} minutes.`);
        return Q(pick(r, dur(d), [[dur(d + 60), "time-duration"], [`${Math.floor(wrongHM / 100)} h ${wrongHM % 100} min`, "time-base60"], [dur(d - 60), "time-duration"]]),
          `School starts at ${t12(start)} and ends at ${t12(end)}. How long is it?`, "Count whole hours, then the extra minutes.", `From ${t12(start)} to ${t12(end)} is ${dur(d)}.`, clock(Math.floor(start / 60), start % 60));
      }
      const kind = r.int(1, 4);
      if (kind === 1) {
        const start = r.int(19, 23) * 60 + r.int(0, 11) * 5, end = r.int(3, 7) * 60 + r.int(0, 11) * 5, d = 1440 - start + end;
        return Q(pick(r, dur(d), [[dur(start - end), "time-duration"], [dur(d + 60), "time-duration"], [dur(d - 60), "time-duration"], [dur(Math.abs(d - 720)), "time-ampm"]]),
          `A night train leaves at ${t24(start)} and reaches the next morning at ${t24(end)}. How long is the journey?`, "Count up to midnight, then add the morning.",
          `To midnight: ${dur(1440 - start)}. After midnight: ${dur(end)}. Total: ${dur(d)}.`);
      }
      if (kind === 2) {
        const end = r.int(9, 18) * 60 + r.int(0, 11) * 5, d = r.int(14, 40) * 5, start = end - d;
        return Q(pick(r, t12(start), [[t12(end + d), "time-duration"], [t12(start + 60), "time-duration"], [t12(start - 60), "time-duration"], [t12(start - 40), "time-base60"]]),
          `A cricket practice lasted ${dur(d)} and ended at ${t12(end)}. When did it start?`, "Go backwards: take away the hours, then the minutes.", `${t12(end)} ${M} ${dur(d)} = ${t12(start)}`);
      }
      if (kind === 3) {
        const times = distinct(r, 4, 1, 287).map((k) => k * 5);
        const list = times.map((v, i) => ({ v, label: i % 2 ? `${t24(v)} hours` : t12(v) }));
        return Q(order(r, list, "time-ampm"), "Arrange these times of one day from earliest to latest.", "Change them all to 24-hour time.",
          list.slice().sort((a, b) => a.v - b.v).map((x) => `${x.label} (= ${t24(x.v)})`).join(", "));
      }
      const lap = r.int(65, 115), n = r.int(3, 8), total = lap * n, m = Math.floor(total / 60), s = total % 60;
      const f = (a, b) => `${a} min ${b} s`;
      return Q(pick(r, f(m, s), [[f(Math.floor(total / 100), total % 100), "time-base60"], [f(m + 1, s), "time-units"], [f(n, lap - 60), "time-units"], [f(m - 1, s), "time-units"]]),
        `${r.name()} runs each lap in ${lap} seconds. How long do ${n} laps take?`, "Find the total seconds, then make groups of 60.", `${lap} × ${n} = ${total} s = ${f(m, s)}`);
    },
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
