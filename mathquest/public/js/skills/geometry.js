/* Ganit Yatra - Geometry and Measurement skills (classes 5-8, CBSE and ICSE). */
(function (root) {
  const GY = root.GY;
  const { inr, frac, round } = GY.math;
  const { wrap, txt, pt } = GY.svg;

  GY.addTags({
    "angle-type-mixup": "Confuses the names of angle types: compare each angle with 90° and 180° using a paper corner",
    "angle-reflex": "Gives the smaller angle when the reflex angle is asked (or the other way): practise 360° minus the angle",
    "angle-turn": "Cannot link turns to degrees: practise quarter, half and full turns with body movements and a clock",
    "angle-clock": "Uses the wrong number of degrees on a clock: show that each number is 30° and each minute is 6°",
    "angle-direction": "Mixes up clockwise, anticlockwise or compass directions: practise turning on a compass drawn on the floor",
    "angle-comp-supp": "Mixes up complementary (90°) and supplementary (180°) angles: drill both with paper folding",
    "angle-vertical": "Does not know vertically opposite angles are equal: draw crossing lines and measure all four angles",
    "angle-sum-line": "Uses the wrong total for angles on a line (180°) or around a point (360°)",
    "angle-algebra": "Sets up an angle equation wrongly or stops before the final answer: practise writing the equation first",
    "par-names": "Mixes up corresponding, alternate and co-interior angles: colour the F, Z and C shapes on diagrams",
    "par-equal-supp": "Treats co-interior angles as equal (or alternate/corresponding as adding to 180°): sort angle pairs into two groups",
    "par-test": "Does not know which angle facts prove two lines are parallel: revise the converse rules",
    "tri-angle-sum": "Forgets that the three angles of a triangle add to 180°: tear the corners off a paper triangle and join them",
    "tri-classify": "Mixes up triangle names by sides and by angles: sort cut-out triangles in two different ways",
    "tri-inequality": "Does not apply the triangle inequality: try making triangles with sticks of different lengths",
    "tri-exterior": "Gets the exterior angle property wrong: show that exterior angle = sum of the two opposite inside angles",
    "tri-isosceles": "Does not spot which angles of an isosceles triangle are equal: angles opposite equal sides are equal",
    "tri-side-angle": "Does not link bigger angles to longer opposite sides: measure sides and angles of a few triangles",
    "cong-rule": "Picks the wrong congruence rule (SSS, SAS, ASA, RHS): check whether the angle is between the two sides",
    "cong-aaa": "Thinks equal angles alone (AAA) or SSA prove congruence: draw two different-sized triangles with the same angles",
    "cong-match": "Matches the wrong corresponding parts: the letter order in ΔABC ≅ ΔPQR tells which vertex matches which",
    "cong-meaning": "Thinks same shape or same area means congruent: congruent figures must fit exactly on top of each other",
    "quad-names": "Confuses the special quadrilaterals: make a property chart (sides, angles, diagonals) with the class",
    "quad-angle-sum": "Forgets that the angles of a quadrilateral add to 360°: cut a quadrilateral into two triangles",
    "quad-parallelogram": "Mixes up opposite (equal) and next-door (180°) angles or sides of a parallelogram",
    "quad-property": "Is unsure which properties each quadrilateral always has, especially for diagonals: explore with folded paper",
    "shape-names": "Mixes up polygon names and number of sides: make a chart from triangle to decagon",
    "shape-diagonal": "Counts diagonals wrongly (counts sides or counts each diagonal twice)",
    "shape-angle-sum": "Uses the wrong angle sum for a polygon: split polygons into triangles from one corner",
    "shape-exterior": "Mixes up interior and exterior angles of a polygon: walk around a polygon and see the turns add to 360°",
    "shape-tiling": "Does not see why shapes tile: the angles meeting at a point must add to exactly 360°",
    "circle-parts": "Mixes up the parts of a circle (radius, diameter, chord, arc, sector): label a large drawn circle",
    "circle-rd": "Mixes up radius and diameter: always halve or double before using a formula",
    "circle-formula": "Mixes up circumference (2πr) and area (πr²): contrast 'going around' with 'covering inside'",
    "circle-semi": "Forgets the straight diameter in the perimeter of a semicircle: trace the whole boundary with a finger",
    "cons-tool": "Does not know which geometry box tool to use for which job: hands-on practice with the geometry box",
    "cons-steps": "Does construction steps in the wrong order: do the construction together while saying each step aloud",
    "cons-bisect": "Does not understand bisecting (cutting into two equal parts): fold paper to bisect lines and angles",
    "cons-possible": "Cannot tell which angles or triangles can be constructed: build angles from 60° and 90° by halving",
    "sym-lines": "Counts lines of symmetry wrongly (often counts a rectangle's diagonals): fold cut-out shapes to check",
    "sym-rotation": "Is unsure about rotational symmetry: turn a tracing of the shape and count how often it fits in one turn",
    "sym-reflect": "Slides a pattern instead of reflecting it: use a mirror on grid paper",
    "solid-names": "Mixes up the names of solids: sort real objects (boxes, cans, balls, cones) by shape",
    "solid-fev": "Miscounts faces, edges and vertices: count them on real models and mark each one",
    "solid-euler": "Cannot use Euler's formula F + V − E = 2: fill a table for several solids and spot the pattern",
    "solid-net": "Cannot picture how a net folds into a solid: cut out and fold real nets",
    "solid-view": "Cannot picture top and front views: look at real objects from different directions",
    "pyth-add-sides": "Adds or subtracts the sides instead of their squares: show the squares drawn on each side",
    "pyth-hyp": "Picks the wrong side as hypotenuse or adds when subtraction is needed: it is opposite the right angle",
    "pyth-root": "Stops at the square of the side and forgets the square root",
    "pyth-check": "Cannot test whether a triangle is right-angled: check the longest side's square against the other two",
    "geo-area-perimeter": "Mixes up area and perimeter: use string for the boundary and square tiles for the inside",
    "geo-half-perimeter": "Adds only some of the sides for perimeter: trace and tick every side of the shape",
    "geo-missing-side": "Cannot work backwards to a missing length: write the formula first, then solve for the unknown",
    "geo-cost-rounds": "Forgets the last step of a word problem (rounds, rate, cost or amount left): underline what is asked",
    "geo-units": "Makes mistakes changing units (for example 1 m² = 10,000 cm², not 100)",
    "geo-composite": "Cannot split a compound shape into simple parts, or adds a part that should be subtracted",
    "geo-half": "Forgets or misuses the half in the area of a triangle, rhombus or trapezium: two copies make a parallelogram",
    "geo-slant": "Uses the slant side instead of the perpendicular height in area: draw the height at a right angle to the base",
    "vol-area": "Mixes up volume with area or adds the edges: build boxes with unit cubes, layer by layer",
    "vol-hidden": "Counts only the cubes that can be seen: take the stack apart layer by layer",
    "vol-units": "Makes mistakes changing units of capacity (1 litre = 1000 cm³, 1 m³ = 1000 litres)",
    "vol-scale": "Thinks doubling the edges only doubles the volume: build a 2×2×2 cube from unit cubes",
    "vol-cylinder": "Uses the wrong formula for the volume of a cylinder (πr²h): base area times height",
    "map-swap": "Swaps the two coordinates: always go along first, then up",
    "map-direction": "Mixes up North, South, East and West on a map: practise with a compass rose",
    "map-count": "Miscounts steps on a grid (counts lines instead of gaps): count each jump aloud",
    "map-scale": "Cannot use a map scale: build a table of map length against real length",
  });

  /* ---------- small helpers ---------- */
  const PI = Math.PI, rad = (d) => (d * PI) / 180, r2 = (x) => round(x, 2);
  /** "a" or "an" in front of a word or number */
  const an = (x) => (/^([aeiou]|8|11(?!\d)|18(?!\d))/i.test(String(x)) ? "an" : "a");
  const skill = (def) => GY.skill({ strand: "Geometry", ...def, gen: (r, level) => r.pick(def.levels[level - 1])(r, level) });
  /** numeric question; wrongs: [[value, tag], ...] */
  const num = (answer, wrongs, o) => {
    const a = round(answer, 4), seen = new Set([a]), wrong = [];
    for (const [v, tag] of wrongs) {
      const x = round(v, 4);
      if (Number.isFinite(x) && x > 0 && !seen.has(x)) { seen.add(x); wrong.push({ value: String(x), tag }); }
    }
    return { type: "num", answer: String(a), wrong, ...o };
  };
  const mc = (r, correct, wrongs, o) => ({ ...r.mcq(correct, wrongs), ...o });
  const tg = (tag, ...labels) => labels.map((label) => ({ label, tag }));
  /** ordering question: `steps` given in the correct order */
  const ord = (r, steps, tag, o) => {
    let idx = r.shuffle(steps.map((_, i) => i));
    if (idx.every((v, i) => v === i)) idx = idx.reverse();
    return { type: "order", items: idx.map((i) => ({ label: steps[i] })), answer: steps.map((_, i) => idx.indexOf(i)), tag, ...o };
  };

  /* ---------- drawing helpers (screen coords; angles in maths sense, anticlockwise) ---------- */
  const seg = (a, b, cls = "ink", extra = "") => `<line x1="${r2(a[0])}" y1="${r2(a[1])}" x2="${r2(b[0])}" y2="${r2(b[1])}" class="${cls}" ${extra}/>`;
  const dash = (a, b, cls = "ink") => seg(a, b, cls, 'stroke-dasharray="5 4"');
  const poly = (ps, cls = "soft") => `<polygon points="${ps.map((p) => r2(p[0]) + "," + r2(p[1])).join(" ")}" class="${cls}"/>`;
  const path = (d, cls = "ink none", extra = "") => `<path d="${d}" class="${cls}" ${extra}/>`;
  const circ = (x, y, R, cls = "soft") => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(R)}" class="${cls}"/>`;
  const dot = (p) => circ(p[0], p[1], 3.5, "fill");
  const T = (p, s) => txt(r2(p[0]), r2(p[1] + 5), s);
  const arc = (c, R, a1, a2) => {
    const s = pt(c[0], c[1], R, a1), e = pt(c[0], c[1], R, a2);
    return path(`M${s[0]} ${s[1]}A${R} ${R} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${e[0]} ${e[1]}`, "accent none");
  };
  const dirOf = (a, b) => (Math.atan2(a[1] - b[1], b[0] - a[0]) * 180) / PI;
  /** interior wedge at v between p and q: [startAngle, sweep] with sweep <= 180 */
  const wedge = (v, p, q) => {
    const a = dirOf(v, p), b = dirOf(v, q), d = (((b - a) % 360) + 360) % 360;
    return d <= 180 ? [a, d] : [b, 360 - d];
  };
  const rightMark = (v, p, q, s = 11) => {
    const u = (w) => { const d = Math.hypot(w[0] - v[0], w[1] - v[1]); return [(s * (w[0] - v[0])) / d, (s * (w[1] - v[1])) / d]; };
    const a = u(p), b = u(q);
    return path(`M${r2(v[0] + a[0])} ${r2(v[1] + a[1])}L${r2(v[0] + a[0] + b[0])} ${r2(v[1] + a[1] + b[1])}L${r2(v[0] + b[0])} ${r2(v[1] + b[1])}`, "accent none");
  };
  /** arc (and label) for the interior angle at v of the corner p-v-q */
  const mark = (v, p, q, label, R = 20) => {
    const [a, d] = wedge(v, p, q);
    // never draw the right-angle square on an unknown angle: it would give the answer away
    let s = Math.abs(d - 90) < 0.6 && !/[?x∠]/.test(label) ? rightMark(v, p, q) : arc(v, R, a, a + d);
    if (label && label.trim()) s += T(pt(v[0], v[1], R + (d < 40 ? 30 : d < 65 ? 22 : 16) + label.length, a + d / 2), label);
    return s;
  };
  /** n equal-length tick marks in the middle of segment ab */
  const ticks = (a, b, n) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    let s = "";
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * 5, m = [(a[0] + b[0]) / 2 + ux * o, (a[1] + b[1]) / 2 + uy * o];
      s += seg([m[0] - uy * 7, m[1] + ux * 7], [m[0] + uy * 7, m[1] - ux * 7], "accent");
    }
    return s;
  };
  const centroid = (ps) => [ps.reduce((s, p) => s + p[0], 0) / ps.length, ps.reduce((s, p) => s + p[1], 0) / ps.length];
  /** label placed just outside the side ab, away from point c */
  const sideLabel = (a, b, c, label, off = 15) => {
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0];
    const L = Math.hypot(nx, ny); nx /= L; ny /= L;
    if ((c[0] - m[0]) * nx + (c[1] - m[1]) * ny > 0) { nx = -nx; ny = -ny; }
    const extra = Math.abs(nx) * label.length * 3.5;
    return T([m[0] + nx * (off + extra), m[1] + ny * off], label);
  };
  /** scale points (maths coords, y up) into a box; returns screen points */
  const fit = (ps, w, h, pad) => {
    const xs = ps.map((p) => p[0]), ys = ps.map((p) => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), dx = Math.max(...xs) - x0, dy = Math.max(...ys) - y0;
    const k = Math.min((w - 2 * pad) / dx, (h - 2 * pad) / (dy || 1));
    return ps.map((p) => [r2((w - dx * k) / 2 + (p[0] - x0) * k), r2(h - (h - dy * k) / 2 - (p[1] - y0) * k)]);
  };
  /** triangle with angle A at left of the base and B at right; returns maths coords [A, B, C] */
  const triA = (A, B) => {
    const b = Math.sin(rad(B)) / Math.sin(rad(180 - A - B));
    return [[0, 0], [1, 0], [b * Math.cos(rad(A)), b * Math.sin(rad(A))]];
  };
  /** triangle from side lengths: BC = a, CA = b, AB = c */
  const triS = (a, b, c) => { const x = (b * b + c * c - a * a) / (2 * c); return [[0, 0], [c, 0], [x, Math.sqrt(b * b - x * x)]]; };
  const names = (ps, letters, off = 14) => {
    const g = centroid(ps);
    return ps.map((p, i) => { const d = Math.hypot(p[0] - g[0], p[1] - g[1]); return T([p[0] + ((p[0] - g[0]) / d) * off, p[1] + ((p[1] - g[1]) / d) * off], letters[i]); }).join("");
  };
  /** triangle picture with optional angle labels [A,B,C] and side labels [AB,BC,CA] */
  const triPic = (math, { angles = [], sides = [], letters, tick = [], w = 340, h = 220 } = {}) => {
    const p = fit(math, w, h, 40), g = centroid(p);
    let s = poly(p);
    for (let i = 0; i < 3; i++) if (angles[i]) s += mark(p[i], p[(i + 1) % 3], p[(i + 2) % 3], angles[i]);
    for (let i = 0; i < 3; i++) if (sides[i]) s += sideLabel(p[i], p[(i + 1) % 3], g, sides[i]);
    for (let i = 0; i < 3; i++) if (tick[i]) s += ticks(p[i], p[(i + 1) % 3], tick[i]);
    if (letters) s += names(p, letters);
    return wrap(w, h, s, "triangle");
  };
  const regular = (n, cx, cy, R) => Array.from({ length: n }, (_, i) => pt(cx, cy, R, 90 + (360 / n) * i + (n % 2 ? 0 : 180 / n)));
  /** rectangle drawn roughly to scale */
  const rectPic = (a, b, la, lb, extra = () => "") => {
    const k = Math.min(220 / a, 130 / b);
    const w = Math.max(a * k, 70), h = Math.max(b * k, 45);
    return wrap(r2(w + 140), r2(h + 50), `<rect x="70" y="10" width="${r2(w)}" height="${r2(h)}" class="soft"/>` + extra(70, 10, w, h) + (la ? T([70 + w / 2, h + 28], la) : "") + (lb ? T([36, 10 + h / 2], lb) : ""), "rectangle");
  };
  /** unit-square figure from list of [col,row] */
  const cells = (list, s = 26) => {
    const W = Math.max(...list.map((c) => c[0])) + 1, H = Math.max(...list.map((c) => c[1])) + 1;
    return wrap(W * s + 6, H * s + 6, list.map(([x, y]) => `<rect x="${3 + x * s}" y="${3 + y * s}" width="${s}" height="${s}" class="soft"/>`).join(""), "shape made of unit squares");
  };
  /** staircase-like figure: column heights, bottom aligned */
  const columns = (hs) => { const H = Math.max(...hs), list = []; hs.forEach((h, x) => { for (let y = 0; y < h; y++) list.push([x, H - 1 - y]); }); return list; };
  const colPerim = (hs) => 2 * hs.length + hs.reduce((s, h, i) => s + Math.abs(h - (hs[i - 1] || 0)), 0) + hs[hs.length - 1];
  /** L-shape: W x H rectangle with a w x h corner removed at top right */
  const lPic = (W, H, w, h, labels) => {
    const k = Math.min(200 / W, 150 / H), x = 70, y = 26, X = (v) => x + v * k, Y = (v) => y + v * k;
    const p = [[X(0), Y(0)], [X(W - w), Y(0)], [X(W - w), Y(h)], [X(W), Y(h)], [X(W), Y(H)], [X(0), Y(H)]];
    const [bottom, left, top, right, inH, inW] = labels;
    let s = poly(p);
    if (bottom) s += T([X(W / 2), Y(H) + 16], bottom);
    if (left) s += T([x - 32, Y(H / 2)], left);
    if (top) s += T([X((W - w) / 2), y - 13], top);
    if (right) s += T([X(W) + 32, Y((H + h) / 2)], right);
    if (inH) s += T([X(W - w) + 28, Y(h / 2)], inH);
    if (inW) s += T([X(W - w / 2), Y(h) - 12], inW);
    return wrap(r2(W * k + 140), r2(H * k + 56), s, "L shaped figure");
  };

  /* =============== 1. Angle types =============== */
  const kind = (d) => (d < 90 ? "Acute angle" : d === 90 ? "Right angle" : d < 180 ? "Obtuse angle" : d === 180 ? "Straight angle" : d < 360 ? "Reflex angle" : "Complete angle");
  const KINDS = ["Acute angle", "Right angle", "Obtuse angle", "Straight angle", "Reflex angle"];
  const kindWhy = (d) => `${d}° is ${d < 90 ? "less than 90°" : d === 90 ? "exactly 90°" : d < 180 ? "more than 90° but less than 180°" : d === 180 ? "exactly 180°" : "more than 180° but less than 360°"}, so it is called ${/^[AO]/.test(kind(d)) ? "an" : "a"} <b>${kind(d).toLowerCase()}</b>.`;
  const angleName = (r, d, visual, prompt) => mc(r, kind(d), tg("angle-type-mixup", ...r.shuffle(KINDS.filter((k) => k !== kind(d)))), {
    prompt, visual, hint: "Compare it with a square corner (90°) and a straight line (180°).", explain: kindWhy(d),
  });
  const DIRS = ["North", "East", "South", "West"];
  const compass = () => wrap(160, 160, seg([80, 30], [80, 130]) + seg([30, 80], [130, 80]) + T([80, 16], "N") + T([80, 144], "S") + T([146, 80], "E") + T([14, 80], "W"), "compass");
  const clock = (h, m) => {
    let s = circ(100, 100, 92);
    for (let i = 1; i <= 12; i++) s += T(pt(100, 100, 76, 90 - 30 * i), i);
    return wrap(200, 200, s + seg([100, 100], pt(100, 100, 42, 90 - 30 * h - m / 2), "accent", 'style="stroke-width:5px"') + seg([100, 100], pt(100, 100, 62, 90 - 6 * m), "ink") + dot([100, 100]), "clock");
  };
  skill({
    id: "angle-types", title: "Types of Angles", icon: "📐",
    learn: {
      idea: "An angle measures how much you turn, and its name depends on how big the turn is.",
      steps: ["Acute: less than 90°. Right: exactly 90°.", "Obtuse: between 90° and 180°. Straight: exactly 180°.", "Reflex: between 180° and 360°. A full turn is 360°."],
      example: { q: "What type of angle is 135°?", a: "135° is more than 90° and less than 180°, so it is an obtuse angle." },
    },
    levels: [
      [
        (r) => { const d = r.pick([25, 35, 45, 55, 65, 90, 115, 130, 145, 160, 180]); return angleName(r, d, GY.svg.angle(d), "What type of angle is shown?"); },
        (r) => { const d = r.pick([r.int(10, 80), 90, r.int(100, 170), 180]); return angleName(r, d, "", `What type of angle measures <b>${d}°</b>?`); },
        (r) => {
          const [name, n] = r.pick([["a quarter turn", 1], ["a half turn", 2], ["a three-quarter turn", 3]]), parts = r.pick([4, 8, 12]);
          const a = (parts / 4) * n;
          return { type: "shade", parts, answer: a, tag: "angle-turn", prompt: `A round chapati is cut into ${parts} equal slices. Shade slices to show <b>${name}</b> (${90 * n}°).`, hint: `A full turn is all ${parts} slices.`, explain: `${90 * n}° is ${n}/4 of 360°. ${n}/4 of ${parts} slices = <b>${a} slices</b>.` };
        },
        (r) => {
          const start = r.int(0, 3), q = r.pick([1, 2]), end = DIRS[(start + q) % 4], who = r.name();
          return mc(r, end, tg("angle-direction", ...DIRS.filter((d) => d !== end)), { prompt: `${who} is facing <b>${DIRS[start]}</b> and makes a ${q === 1 ? "quarter" : "half"} turn clockwise. Which way is ${who} facing now?`, visual: compass(), hint: "Clockwise goes N → E → S → W → N.", explain: `Start at ${DIRS[start]} and move ${q} quarter turn${q > 1 ? "s" : ""} clockwise: you face <b>${end}</b>.` });
        },
      ],
      [
        (r) => { const d = r.pick([40, 75, 100, 155, 210, 235, 260, 290, 320]); return angleName(r, d, GY.svg.angle(d), "Look at the marked angle. What type is it?"); },
        (r) => {
          const h = r.pick([1, 2, 3, 4, 5, 7, 8, 9, 10, 11]), d = 30 * Math.min(h, 12 - h);
          return num(d, [[Math.min(h, 12 - h), "angle-clock"], [6 * Math.min(h, 12 - h), "angle-clock"], [360 - d, "angle-reflex"], [30 * h, "angle-reflex"]], { prompt: `What is the smaller angle between the clock hands at <b>${h} o'clock</b>? (in degrees)`, visual: clock(h, 0), hint: "The clock is 360° split into 12 equal parts.", explain: `Each number is 360 ÷ 12 = 30°. Numbers between the hands: ${Math.min(h, 12 - h)}. ${Math.min(h, 12 - h)} × 30 = <b>${d}°</b>.` });
        },
        (r) => {
          const list = [r.int(15, 80), 90, r.int(100, 165), 180, r.int(200, 340)];
          const pick = r.sample(list, 4).sort((a, b) => a - b);
          return ord(r, pick.map((d) => (d === 90 ? "a right angle" : d === 180 ? "a straight angle" : `an angle of ${d}°`)), "angle-type-mixup", { prompt: "Arrange these angles from <b>smallest to biggest</b>.", hint: "A right angle is 90° and a straight angle is 180°.", explain: `The sizes are ${pick.map((d) => d + "°").join(" < ")}.` });
        },
        (r) => {
          const [n, d] = r.pick([[1, 3], [1, 4], [1, 6], [2, 3], [3, 4], [1, 12], [5, 12], [1, 8], [3, 8], [1, 5]]), a = (360 * n) / d;
          return num(a, [[(180 * n) / d, "angle-turn"], [(90 * n) / d, "angle-turn"], [360 - a, "angle-reflex"]], { prompt: `A merry-go-round turns ${frac(n, d)} of a full turn. How many degrees does it turn?`, hint: "One full turn is 360°.", explain: `${n}/${d} of 360° = 360 ÷ ${d} × ${n} = <b>${a}°</b>.` });
        },
      ],
      [
        (r) => {
          const d = r.int(5, 16) * 10 + r.pick([0, 5]), a = 360 - d, c = [120, 110];
          const v = wrap(240, 220, seg(c, [210, 110]) + seg(c, pt(120, 110, 90, d)) + arc(c, 30, d, 360) + arc(c, 22, 0, d) + T(pt(120, 110, 44, d / 2), d + "°") + T(pt(120, 110, 48, d + a / 2), "?"), "reflex angle");
          return num(a, [[180 - d, "angle-reflex"], [d, "angle-reflex"], [d + 180, "angle-reflex"]], { prompt: `One angle between two lines is ${d}°. Find the <b>reflex</b> angle marked “?” (in degrees).`, visual: v, hint: "Both angles together make one full turn.", explain: `Reflex angle = 360° − ${d}° = <b>${a}°</b>.` });
        },
        (r) => {
          const m = r.int(1, 11) * 5;
          return num(6 * m, [[m, "angle-clock"], [30 * m, "angle-clock"], [360 - 6 * m, "angle-reflex"]], { prompt: `How many degrees does the <b>minute hand</b> of a clock turn in <b>${m} minutes</b>?`, hint: "In 60 minutes it turns 360°.", explain: `In 1 minute it turns 360 ÷ 60 = 6°. In ${m} minutes it turns ${m} × 6 = <b>${6 * m}°</b>.` });
        },
        (r) => {
          const h = r.int(1, 11), ha = 30 * h + 15, diff = Math.abs(180 - ha), a = Math.min(diff, 360 - diff), whole = Math.abs(180 - 30 * h);
          return num(a, [[Math.min(whole, 360 - whole), "angle-clock"], [360 - a, "angle-reflex"], [a + 30, "angle-clock"]], { prompt: `Find the smaller angle between the clock hands at <b>${h}:30</b> (in degrees).`, visual: clock(h, 30), hint: "At half past, the hour hand is halfway between two numbers.", explain: `The minute hand is at 180° (from 12). The hour hand is at ${h} × 30° + 15° = ${ha}°. The difference is <b>${a}°</b>.` });
        },
        (r) => {
          const start = r.int(0, 3), t = [r.pick([90, 180, 270]), r.pick([90, 180, 270])], opp = r.bool();
          const total = t[0] + (opp ? -t[1] : t[1]), net = ((total % 360) + 360) % 360, end = DIRS[(start + net / 90) % 4];
          return mc(r, end, tg("angle-direction", ...DIRS.filter((d) => d !== end)), { prompt: `A robot faces <b>${DIRS[start]}</b>. It turns ${t[0]}° clockwise and then ${t[1]}° ${opp ? "anticlockwise" : "clockwise"}. Which way does it face now?`, visual: compass(), hint: "Turns in opposite directions cancel each other.", explain: `Net turn = ${opp ? (total === 0 ? `${t[0]}° − ${t[1]}° = 0°` : `${Math.max(...t)}° − ${Math.min(...t)}° = ${Math.abs(total)}° ${total > 0 ? "clockwise" : "anticlockwise"}`) : `${t[0]}° + ${t[1]}° = ${total}° clockwise`}. From ${DIRS[start]} you end up facing <b>${end}</b>.` });
        },
      ],
    ],
  });

  /* =============== 2. Angle pairs =============== */
  /** rays from one point; labels for the wedges between consecutive rays */
  const rays = (dirs, labels, square) => {
    const c = [160, 130], full = dirs[dirs.length - 1] === 360;
    let s = "";
    for (let i = 0; i < dirs.length - (full ? 1 : 0); i++) s += seg(c, pt(c[0], c[1], 108, dirs[i]));
    for (let i = 0; i + 1 < dirs.length; i++) {
      const a = dirs[i], b = dirs[i + 1], R = 22 + (i % 2) * 6;
      s += arc(c, R, a, b) + T(pt(c[0], c[1], R + (b - a < 45 ? 48 : 28), (a + b) / 2), labels[i]);
    }
    if (square) s += rightMark(c, [210, 130], [160, 80], 14);
    const low = Math.max(...dirs.map((d) => pt(c[0], c[1], 108, d)[1]), c[1]);
    return wrap(320, r2(low + 18), s + dot(c), "angles at a point");
  };
  /** two crossing lines, angle a between them on the right */
  const cross = (a, lab) => {
    const c = [160, 115];
    let s = seg(pt(160, 115, 140, 0), pt(160, 115, 140, 180)) + seg(pt(160, 115, 105, a), pt(160, 115, 105, a + 180));
    [[0, a], [a, 180], [180, 180 + a], [180 + a, 360]].forEach(([x, y], i) => { if (lab[i]) s += arc(c, 22, x, y) + T(pt(160, 115, y - x < 60 ? 64 : 48, (x + y) / 2), lab[i]); });
    return wrap(320, 230, s, "two crossing lines");
  };
  const complement = (r, total) => {
    const name = total === 90 ? "complement" : "supplement", other = total === 90 ? 180 : 90;
    const a = total === 90 ? r.int(12, 78) : r.int(25, 155);
    return num(total - a, [[other - a, "angle-comp-supp"], [360 - a, "angle-sum-line"], [total + a, "angle-comp-supp"]], {
      prompt: `What is the <b>${name}</b> of ${a}°? (in degrees)`, hint: `${total === 90 ? "Complementary" : "Supplementary"} angles add up to ${total}°.`,
      explain: `${total}° − ${a}° = <b>${total - a}°</b>.`,
    });
  };
  skill({
    id: "angle-pairs", title: "Pairs of Angles", icon: "✂️",
    learn: {
      idea: "Angles often come in pairs that follow simple rules, so one angle can tell you the other.",
      steps: ["Complementary angles add to 90°. Supplementary angles add to 180°.", "Angles on a straight line add to 180°. Angles around a point add to 360°.", "When two lines cross, vertically opposite angles are equal."],
      example: { q: "Two angles on a straight line: one is 70°. Find the other.", a: "180° − 70° = 110°." },
    },
    levels: [
      [
        (r) => complement(r, 90),
        (r) => complement(r, 180),
        (r) => { const a = r.int(5, 13) * 5; return num(90 - a, [[180 - a, "angle-comp-supp"], [a, "angle-comp-supp"]], { prompt: "Find the angle marked “?” (in degrees).", visual: rays([0, a, 90], [a + "°", "?"], true), hint: "The two angles together make a right angle.", explain: `? = 90° − ${a}° = <b>${90 - a}°</b>.` }); },
        (r) => { const a = r.int(5, 31) * 5; return { type: "line", min: 0, max: 180, step: 5, labelEvery: 6, answer: 180 - a, tag: "angle-comp-supp", wrong: a < 90 ? [{ value: 90 - a, tag: "angle-comp-supp" }] : [], prompt: `${a}° and another angle make a straight line. Mark the other angle (in degrees) on the number line.`, hint: "A straight line is 180°.", explain: `180° − ${a}° = <b>${180 - a}°</b>.` }; },
        (r) => {
          const t = r.pick(["Complementary", "Supplementary", "Neither"]), a = r.int(20, 70), b = t === "Complementary" ? 90 - a : t === "Supplementary" ? 180 - a : r.pick([100, 120, 200]) - a;
          return mc(r, t, tg("angle-comp-supp", ...["Complementary", "Supplementary", "Neither"].filter((x) => x !== t)), { prompt: `The angles <b>${a}°</b> and <b>${b}°</b> are…`, hint: "Add them first.", explain: `${a}° + ${b}° = ${a + b}°. ${t === "Neither" ? "It is not 90° or 180°, so they are <b>neither</b>." : `So they are <b>${t.toLowerCase()}</b>.`}` });
        },
      ],
      [
        (r) => {
          const a = r.int(7, 16) * 5 - r.pick([0, 2]), adj = r.bool(), ans = adj ? 180 - a : a;
          return num(ans, [[adj ? a : 180 - a, "angle-vertical"], [360 - a, "angle-sum-line"], [Math.abs(90 - a), "angle-comp-supp"]], { prompt: "Two straight lines cross. Find the angle marked “?” (in degrees).", visual: cross(a, adj ? [a + "°", "?"] : [a + "°", "", "?"]), hint: adj ? "The two marked angles lie on a straight line." : "Look at where the two angles sit: they are across from each other.", explain: adj ? `The angles are on a straight line, so ? = 180° − ${a}° = <b>${ans}°</b>.` : `Vertically opposite angles are equal, so ? = <b>${a}°</b>.` });
        },
        (r) => {
          const a = r.int(7, 14) * 5, b = r.int(7, Math.min(14, 30 - a / 5)) * 5, c = 180 - a - b;
          return num(c, [[360 - a - b, "angle-sum-line"], [180 - a, "angle-sum-line"], [a + b, "angle-sum-line"]], { prompt: "The angles lie on a straight line. Find “?” (in degrees).", visual: rays([0, a, a + b, 180], [a + "°", b + "°", "?"]), hint: "All three add to 180°.", explain: `? = 180° − ${a}° − ${b}° = <b>${c}°</b>.` });
        },
        (r) => {
          const a = r.int(14, 26) * 5, b = r.int(14, 24) * 5, c = r.int(10, Math.min(20, (320 - a - b) / 5)) * 5, d = 360 - a - b - c;
          return num(d, [[180 - c, "angle-sum-line"], [a + b + c, "angle-sum-line"], [Math.abs(d - 180), "angle-sum-line"]], { prompt: "Four paths meet at a roundabout. Find the angle “?” (in degrees).", visual: rays([0, a, a + b, a + b + c, 360], [a + "°", b + "°", c + "°", "?"]), hint: "A full turn around a point is 360°.", explain: `? = 360° − (${a}° + ${b}° + ${c}°) = 360° − ${a + b + c}° = <b>${d}°</b>.` });
        },
        (r) => {
          const a = r.int(20, 70), name = r.pick(["complement", "supplement"]), t = name === "complement" ? 90 : 180, x = t - a;
          return num(x, [[(name === "complement" ? 180 : 90) - a, "angle-comp-supp"], [a, "angle-comp-supp"]], { prompt: `A ladder makes an angle of ${a}° with the floor. What is the ${name} of this angle? (in degrees)`, hint: `${name === "complement" ? "Complement" : "Supplement"}: the pair adds to ${t}°.`, explain: `${t}° − ${a}° = <b>${x}°</b>.` });
        },
      ],
      [
        (r) => {
          const t = r.pick([90, 180]);
          const [p, q] = r.pick(t === 90 ? [[1, 2], [2, 3], [1, 4], [4, 5], [1, 5], [2, 7], [7, 8], [1, 9], [4, 11], [1, 8]] : [[1, 2], [2, 3], [1, 4], [4, 5], [1, 5], [2, 7], [5, 7], [3, 7], [7, 8], [1, 9], [1, 3], [3, 5]]);
          const u = t / (p + q), big = u * q;
          return num(big, [[u * p, "angle-algebra"], [u, "angle-algebra"], [((t === 90 ? 180 : 90) / (p + q)) * q, "angle-comp-supp"]], { prompt: `Two ${t === 90 ? "complementary" : "supplementary"} angles are in the ratio ${p} : ${q}. Find the <b>bigger</b> angle (in degrees).`, hint: `Share ${t}° into ${p} + ${q} equal parts.`, explain: `1 part = ${t}° ÷ ${p + q} = ${u}°. Bigger angle = ${q} × ${u}° = <b>${big}°</b>.` });
        },
        (r) => {
          const x = r.int(20, 40), k = r.pick([2, 3]), c = r.int(1, 4) * 5, a = k * x + c, b = 180 - a, d = b - x;
          const eb = d === 0 ? "x" : d > 0 ? `x + ${d}` : `x − ${-d}`, sum = c + d;
          return num(x, [[a, "angle-algebra"], [round((360 - sum) / (k + 1), 1), "angle-sum-line"], [round((90 - sum) / (k + 1), 1), "angle-comp-supp"]], { prompt: `The two angles on a straight line are (${k}x + ${c})° and (${eb})°. Find the value of x.`, visual: rays([0, a, 180], [`(${k}x+${c})°`, `(${eb})°`]), hint: "Add the two expressions and make them equal to 180.", explain: `${k + 1}x ${sum < 0 ? "− " + -sum : "+ " + sum} = 180, so ${k + 1}x = ${180 - sum} and <b>x = ${x}</b>.` });
        },
        (r) => {
          const d = r.int(1, 14) * 10, big = (180 + d) / 2;
          return num(big, [[(180 - d) / 2, "angle-algebra"], [(90 + d) / 2, "angle-comp-supp"], [180 - d, "angle-algebra"]], { prompt: `Two supplementary angles differ by ${d}°. Find the bigger angle (in degrees).`, hint: "If the smaller angle is x, the bigger one is x + the difference.", explain: `x + (x + ${d}) = 180, so 2x = ${180 - d} and x = ${(180 - d) / 2}. Bigger angle = <b>${big}°</b>.` });
        },
        (r) => {
          const x = r.int(16, 70), k = r.pick([3, 4, 5]), c = (k - 2) * x;
          return num(2 * x, [[x, "angle-algebra"], [180 - 2 * x, "angle-vertical"]], { prompt: `Vertically opposite angles measure (${k}x − ${c})° and (2x)°. Find the size of each angle (in degrees).`, visual: cross(2 * x, [`(${k}x−${c})°`, "", "(2x)°"]), hint: "Vertically opposite angles are equal. Find x, then the angle.", explain: `${k}x − ${c} = 2x, so ${k - 2}x = ${c} and x = ${x}. Each angle = 2 × ${x} = <b>${2 * x}°</b>.` });
        },
      ],
    ],
  });

  /* =============== 3. Parallel lines =============== */
  // positions at a crossing: 0 upper-right, 1 upper-left, 2 lower-left, 3 lower-right
  const posVal = (th, i) => (i % 2 ? 180 - th : th);
  const parPic = (th, marks) => {
    const top = [180 + 45 / Math.tan(rad(th)), 75], bot = [180 - 45 / Math.tan(rad(th)), 165];
    let s = seg([15, 75], [345, 75]) + seg([15, 165], [345, 165]) + seg(pt(top[0], top[1], 62, th), pt(bot[0], bot[1], 62, th + 180));
    s += path("M312 69L322 75L312 81M312 159L322 165L312 171") + T([18, 60], "l") + T([18, 150], "m");
    for (const [line, pos, label] of marks) {
      const c = line ? bot : top, w = [[0, th], [th, 180], [180, 180 + th], [180 + th, 360]][pos];
      s += arc(c, 17, w[0], w[1]) + T(pt(c[0], c[1], (w[1] - w[0] < 65 ? 40 : 30) + label.length * 2, (w[0] + w[1]) / 2), label);
    }
    return wrap(360, 240, s, "two lines cut by a transversal");
  };
  const PAIRS = [
    { name: "Corresponding angles", eq: true, at: [[0, 0], [1, 1], [2, 2], [3, 3]] },
    { name: "Alternate interior angles", eq: true, at: [[2, 0], [3, 1]] },
    { name: "Co-interior angles", eq: false, at: [[2, 1], [3, 0]] },
    { name: "Alternate exterior angles", eq: true, at: [[1, 3], [0, 2]] },
  ];
  const theta = (r) => r.pick([45, 50, 55, 60, 65, 70, 75, 105, 110, 115, 120, 125, 130, 135]);
  const findPar = (r, types) => {
    const th = theta(r), p = r.pick(types), [i, j] = r.pick(p.at), flip = r.bool();
    const a = flip ? posVal(th, j) : posVal(th, i), ans = p.eq ? a : 180 - a;
    return num(ans, [[180 - ans, "par-equal-supp"], [360 - a, "angle-sum-line"], [Math.abs(90 - a), "par-names"]], {
      prompt: "Lines l and m are parallel. Find the angle marked “?” (in degrees).", visual: parPic(th, [[0, i, flip ? "?" : a + "°"], [1, j, flip ? a + "°" : "?"]]),
      hint: "First name the pair of angles. Are they equal, or do they add to 180°?",
      explain: `These are ${p.name.toLowerCase()}, which ${p.eq ? "are equal" : "add up to 180°"} when lines are parallel. ? = ${p.eq ? "" : `180° − ${a}° = `}<b>${ans}°</b>.`,
    });
  };
  skill({
    id: "parallel-lines", title: "Parallel Lines and a Transversal", icon: "🛤️",
    learn: {
      idea: "When one line cuts across two parallel lines, the angles repeat in a neat pattern.",
      steps: ["Corresponding angles (F shape) are equal.", "Alternate interior angles (Z shape) are equal.", "Co-interior angles (C shape) add up to 180°."],
      example: { q: "Lines are parallel. One co-interior angle is 65°. Find the other.", a: "Co-interior angles add to 180°, so the other is 180° − 65° = 115°." },
    },
    levels: [
      [
        (r) => {
          const th = theta(r), p = r.pick(PAIRS), [i, j] = r.pick(p.at);
          return mc(r, p.name, tg("par-names", ...r.shuffle(PAIRS.filter((q) => q !== p).map((q) => q.name))), { prompt: "What is the name of the pair of angles marked a and b?", visual: parPic(th, [[0, i, "a"], [1, j, "b"]]), hint: "Are they between the two lines or outside? On the same side of the crossing line or opposite sides?", explain: `a and b are <b>${p.name.toLowerCase()}</b>.` });
        },
        (r) => findPar(r, [PAIRS[0]]),
        (r) => {
          const p = r.pick(PAIRS.slice(0, 3)), a = r.pick([r.int(40, 85), r.int(95, 140)]), ans = p.eq ? a : 180 - a;
          return num(ans, [[180 - ans, "par-equal-supp"], [360 - a, "angle-sum-line"]], { prompt: `Two parallel lines are cut by a transversal. One of a pair of <b>${p.name.toLowerCase()}</b> is ${a}°. Find the other (in degrees).`, hint: "F and Z shapes: equal. C shape: adds to 180°.", explain: `${p.name} ${p.eq ? "are equal" : "add to 180°"}, so the answer is <b>${ans}°</b>.` });
        },
      ],
      [
        (r) => findPar(r, [PAIRS[1], PAIRS[2]]),
        (r) => findPar(r, PAIRS),
        (r) => {
          const a = r.pick([r.int(8, 17), r.int(19, 28)]) * 5, co = r.bool(), ans = co ? 180 - a : a;
          return num(ans, [[180 - ans, "par-equal-supp"], [360 - a, "angle-sum-line"]], { prompt: `A road crosses two parallel railway tracks. It makes an angle of ${a}° with the first track. What is the ${co ? "<b>co-interior</b>" : "<b>corresponding</b>"} angle at the second track? (in degrees)`, hint: "The tracks are parallel lines and the road is the transversal.", explain: co ? `Co-interior angles add to 180°: 180° − ${a}° = <b>${ans}°</b>.` : `Corresponding angles are equal: <b>${a}°</b>.` });
        },
      ],
      [
        (r) => {
          const a = r.pick([r.int(45, 80), r.int(100, 135)]), x = r.int(Math.ceil(a / 3) + 2, Math.ceil(a / 3) + 14), c = 3 * x - a, y = a - 2 * x;
          const e = y === 0 ? "2x" : y > 0 ? `2x + ${y}` : `2x − ${-y}`;
          return num(x, [[a, "angle-algebra"], [round((180 + c - y) / 5, 1), "par-equal-supp"]], { prompt: `Lines l and m are parallel. The alternate interior angles are (3x − ${c})° and (${e})°. Find x.`, visual: parPic(a, [[0, 2, `(3x−${c})°`], [1, 0, `(${e})°`]]), hint: "Alternate angles are equal, so write an equation.", explain: `3x − ${c} = ${e}, so x = ${c} ${y === 0 ? "" : y > 0 ? "+ " + y : "− " + -y} = <b>${x}</b>.` });
        },
        (r) => {
          const x = r.pick([r.int(23, 42), r.int(48, 66)]), a = 2 * x, b = 180 - a, d = b - x;
          const e = d === 0 ? "x" : d > 0 ? `x + ${d}` : `x − ${-d}`;
          return num(x, [[a, "angle-algebra"], [d, "par-equal-supp"]], { prompt: `Lines l and m are parallel. The co-interior angles are (2x)° and (${e})°. Find x.`, visual: parPic(180 - a, [[0, 3, "(2x)°"], [1, 0, `(${e})°`]]), hint: "Co-interior angles add to 180°.", explain: `2x + ${e} = 180, so 3x = ${180 - d} and <b>x = ${x}</b>.` });
        },
        (r) => {
          const p = r.pick(PAIRS.slice(0, 3)), a = r.int(10, 26) * 5, yes = r.bool(), b = (p.eq ? a : 180 - a) + (yes ? 0 : r.pick([-10, 10]));
          const good = p.eq ? "the angles are equal" : "the angles add to 180°", badTxt = p.eq ? "the angles are not equal" : "the angles do not add to 180°";
          const correct = yes ? `Yes, ${good}` : `No, ${badTxt}`;
          return mc(r, correct, tg("par-test", yes ? `No, ${p.eq ? "the angles must add to 180°" : "the angles are not equal"}` : `Yes, ${p.eq ? "they add to less than 360°" : "any two inside angles work"}`, "We can never tell from angles"), { prompt: `A line cuts lines p and q. A pair of <b>${p.name.toLowerCase()}</b> measure ${a}° and ${b}°. Is p parallel to q?`, hint: "For parallel lines, what must be true about this pair?", explain: `${p.name} of parallel lines ${p.eq ? "are equal" : "add to 180°"}. Here they are ${a}° and ${b}°, so <b>${correct}</b>.` });
        },
        (r) => {
          const a = r.int(6, 11) * 5, b = r.int(6, 11) * 5, P = [200, 110], k = 70;
          const A = [P[0] - k / Math.tan(rad(a)), 40], B = [P[0] - k / Math.tan(rad(b)), 180];
          const s = seg([20, 40], [330, 40]) + seg([20, 180], [330, 180]) + seg(A, P) + seg(P, B) + mark(A, [330, 40], P, a + "°") + mark(B, [330, 180], P, b + "°") + mark(P, A, B, "?") + T([20, 26], "l") + T([20, 166], "m") + path("M306 34L316 40L306 46M306 174L316 180L306 186");
          return num(a + b, [[180 - a - b, "tri-angle-sum"], [360 - a - b, "angle-sum-line"], [Math.abs(a - b), "par-names"], [180 - a, "par-equal-supp"]], { prompt: "Lines l and m are parallel. Find the angle “?” at the bend (in degrees).", visual: wrap(350, 210, s, "bent line between parallel lines"), hint: "Draw a third parallel line through the bend.", explain: `A parallel line through the bend splits “?” into two alternate angles: ${a}° and ${b}°. So ? = ${a}° + ${b}° = <b>${a + b}°</b>.` });
        },
      ],
    ],
  });

  /* =============== 4. Triangles =============== */
  const angles3 = (r) => { let A, B; do { A = r.int(7, 16) * 5; B = r.int(7, 16) * 5; } while (180 - A - B < 35); return [A, B, 180 - A - B]; };
  const thirdAngle = (r) => {
    const [A, B, C] = angles3(r);
    return num(C, [[360 - A - B, "tri-angle-sum"], [A + B, "tri-angle-sum"], [180 - A, "tri-angle-sum"]], { prompt: "Find the missing angle “?” of this triangle (in degrees).", visual: triPic(triA(A, B), { angles: [A + "°", B + "°", "?"] }), hint: "The three angles add to 180°.", explain: `? = 180° − ${A}° − ${B}° = <b>${C}°</b>.` });
  };
  /** triangle ABC with the base extended beyond B to D */
  const extPic = (A, B, atA, atC, atB) => {
    const [Pa, Pb, Pc, D] = fit([...triA(A, B), [1.45, 0]], 350, 220, 40);
    return wrap(350, 220, poly([Pa, Pb, Pc]) + seg(Pb, D) + mark(Pa, Pb, Pc, atA) + mark(Pc, Pa, Pb, atC) + mark(Pb, Pc, D, atB), "triangle with exterior angle");
  };
  skill({
    id: "triangles", title: "Triangles", icon: "🔺",
    learn: {
      idea: "Every triangle has three sides and three angles, and its angles always add up to 180°.",
      steps: ["By sides: equilateral (3 equal), isosceles (2 equal), scalene (none equal).", "By angles: acute, right or obtuse.", "Any two sides together must be longer than the third side.", "An exterior angle equals the sum of the two opposite inside angles."],
      example: { q: "Two angles of a triangle are 50° and 60°. Find the third.", a: "180° − 50° − 60° = 70°." },
    },
    levels: [
      [
        (r) => {
          const t = r.pick(["Equilateral", "Isosceles", "Scalene"]), a = r.int(5, 9), b = a + r.pick([-2, 2, 3]);
          const s = t === "Equilateral" ? [a, a, a] : t === "Isosceles" ? [b, a, a] : [a, a + 1, a + 3];
          return mc(r, t, tg("tri-classify", ...["Equilateral", "Isosceles", "Scalene", "Right-angled"].filter((x) => x !== t)), { prompt: "Name this triangle <b>by its sides</b>.", visual: triPic(triS(s[1], s[2], s[0]), { sides: s.map((v) => v + " cm") }), hint: "Count how many sides are equal.", explain: `The sides are ${s.join(" cm, ")} cm: ${t === "Equilateral" ? "all three are equal" : t === "Isosceles" ? "exactly two are equal" : "all are different"}, so it is <b>${t.toLowerCase()}</b>.` });
        },
        (r) => {
          const t = r.pick(["Acute-angled", "Right-angled", "Obtuse-angled"]);
          const big = t === "Acute-angled" ? r.int(62, 80) : t === "Right-angled" ? 90 : r.int(100, 120);
          const lo = Math.max(30, 180 - 2 * big), A = r.int(lo, Math.min(big, 150 - big)), B = 180 - big - A;
          const list = r.shuffle([A, B, big]);
          return mc(r, t, tg("tri-classify", ...["Acute-angled", "Right-angled", "Obtuse-angled"].filter((x) => x !== t)), { prompt: `A triangle has angles ${list.join("°, ")}°. Name it <b>by its angles</b>.`, visual: triPic(triA(list[0], list[1]), { angles: list.map((v) => v + "°") }), hint: "Look at the biggest angle.", explain: `The biggest angle is ${Math.max(...list)}°, so it is <b>${t.toLowerCase()}</b>.` });
        },
        thirdAngle,
        (r) => { const a = r.int(25, 65); return num(90 - a, [[180 - a, "tri-angle-sum"], [a, "tri-classify"]], { prompt: `In a right-angled triangle, one of the other angles is ${a}°. Find the third angle (in degrees).`, visual: triPic(triA(90, a), { angles: [" ", a + "°", "?"] }), hint: "The right angle already uses 90°.", explain: `180° − 90° − ${a}° = <b>${90 - a}°</b>.` }); },
      ],
      [
        (r) => {
          const a = r.int(3, 9), b = r.int(4, 10);
          const good = [a, b, r.int(Math.abs(a - b) + 1, a + b - 1)];
          const bad = () => { const x = r.int(2, 8), y = r.int(2, 8); return r.shuffle([x, y, x + y + r.int(0, 3)]); };
          const f = (s) => s.map((v) => v + " cm").join(", ");
          return mc(r, f(good), tg("tri-inequality", f(bad()), f(bad()), f(bad())), { prompt: `${r.name()} has sets of three sticks. Which set <b>can</b> make a triangle?`, hint: "The two shorter sticks together must be longer than the longest one.", explain: `For ${f(good)}, every two sides add to more than the third side. In each other set the two shorter sticks are not long enough.` });
        },
        (r) => {
          const [A, B, C] = angles3(r), ext = A + C;
          return num(ext, [[180 - ext, "tri-exterior"], [360 - ext, "tri-exterior"], [Math.abs(A - C), "tri-exterior"]], { prompt: "Find the <b>exterior</b> angle marked “?” (in degrees).", visual: extPic(A, B, A + "°", C + "°", "?"), hint: "Exterior angle = sum of the two opposite inside angles.", explain: `? = ${A}° + ${C}° = <b>${ext}°</b>.` });
        },
        (r) => {
          const base = r.int(7, 14) * 5, v = 180 - 2 * base, askV = r.bool(), ans = askV ? v : base;
          return num(ans, askV ? [[180 - base, "tri-isosceles"], [base, "tri-isosceles"]] : [[180 - v, "tri-isosceles"], [v, "tri-isosceles"], [90 - v, "tri-angle-sum"]], { prompt: askV ? `The two equal angles of an isosceles triangle are ${base}° each. Find the third angle (in degrees).` : `An isosceles roof frame has a top angle of ${v}°. Find each of the other two angles (in degrees).`, visual: triPic(triA(base, base), { tick: [0, 1, 1], angles: askV ? [base + "°", base + "°", "?"] : ["?", "?", v + "°"] }), hint: "Angles opposite the equal sides are equal.", explain: askV ? `180° − 2 × ${base}° = <b>${v}°</b>.` : `(180° − ${v}°) ÷ 2 = <b>${base}°</b>.` });
        },
        thirdAngle,
      ],
      [
        (r) => {
          const [p, q, s] = r.pick([[1, 2, 3], [2, 3, 4], [3, 4, 5], [1, 1, 2], [2, 3, 5], [1, 4, 5], [2, 2, 5], [4, 5, 9], [5, 6, 7], [1, 2, 2], [3, 3, 4]]), u = 180 / (p + q + s), big = u * s;
          return num(big, [[u, "tri-angle-sum"], [u * p, "tri-angle-sum"], [2 * big, "tri-angle-sum"]], { prompt: `The angles of a triangle are in the ratio ${p} : ${q} : ${s}. Find the <b>largest</b> angle (in degrees).`, hint: "Split 180° into equal parts.", explain: `Total parts = ${p + q + s}. 1 part = ${u}°. Largest = ${s} × ${u}° = <b>${big}°</b>.` });
        },
        (r) => {
          const x = r.int(35, 55), d = r.int(1, 4) * 5, third = 180 - 2 * x - d, e = third - x;
          const es = e === 0 ? "x" : e > 0 ? `x + ${e}` : `x − ${-e}`;
          return num(x, [[x + d, "angle-algebra"], [round((360 - d - e) / 3, 1), "tri-angle-sum"]], { prompt: `The angles of a triangle are x°, (x + ${d})° and (${es})°. Find x.`, visual: triPic(triA(x, x + d), { angles: ["x°", `(x+${d})°`, `(${es})°`], w: 370, h: 240 }), hint: "Add all three and set the total to 180.", explain: `3x ${d + e < 0 ? "− " + -(d + e) : "+ " + (d + e)} = 180, so 3x = ${180 - d - e} and <b>x = ${x}</b>.` });
        },
        (r) => {
          const a = r.int(5, 14), b = r.int(4, 12), most = r.bool(), ans = most ? a + b - 1 : Math.abs(a - b) + 1;
          return num(ans, [[most ? a + b : Math.abs(a - b), "tri-inequality"], [most ? a + b + 1 : a + b, "tri-inequality"]], { prompt: `Two sides of a triangle are ${a} cm and ${b} cm. What is the <b>${most ? "greatest" : "smallest"}</b> possible whole-number length of the third side (in cm)?`, hint: "The third side must be less than the sum and more than the difference of the other two.", explain: `The third side is more than ${Math.abs(a - b)} cm and less than ${a + b} cm, so the answer is <b>${ans} cm</b>.` });
        },
        (r) => {
          let A, B, C; do { [A, B, C] = angles3(r); } while (A === B || B === C || A === C);
          const list = [["BC", A], ["CA", B], ["AB", C]].sort((x, y) => x[1] - y[1]);
          return ord(r, list.map((s) => "Side " + s[0]), "tri-side-angle", { prompt: `In ΔABC, ∠A = ${A}°, ∠B = ${B}° and ∠C = ${C}°. Order the sides from <b>shortest to longest</b>.`, visual: triPic(triA(A, B), { letters: ["A", "B", "C"] }), hint: "The longest side is opposite the biggest angle.", explain: list.map((s) => `${s[0]} is opposite ${s[1]}°`).join(", ") + ". The smaller the angle, the shorter the side." });
        },
        (r) => {
          const [A, B, C] = angles3(r), ext = 180 - B;
          return num(C, [[180 - C, "tri-exterior"], [ext + A, "tri-exterior"], [180 - A, "tri-angle-sum"]], { prompt: "Find the inside angle marked “?” (in degrees).", visual: extPic(A, B, A + "°", "?", ext + "°"), hint: "The outside angle equals the two opposite inside angles added together.", explain: `${ext}° = ${A}° + ?, so ? = <b>${C}°</b>.` });
        },
      ],
    ],
  });

  /* =============== 5. Congruence =============== */
  /** two copies of a scalene triangle, the second turned, with matching marks */
  const twin = (r, { sides = [0, 0, 0], angs = [0, 0, 0], right = false }) => {
    const base = right ? [[0, 0], [4, 0], [0, 3]] : triA(70, 45);
    const turn = r.pick([0, 20, -20, 180]), mirror = r.bool();
    const other = base.map(([x, y]) => { const X = mirror ? -x : x; return [X * Math.cos(rad(turn)) - y * Math.sin(rad(turn)), X * Math.sin(rad(turn)) + y * Math.cos(rad(turn))]; });
    // one scale for both, so that they really are the same size
    const span = (ps, i) => Math.max(...ps.map((p) => p[i])) - Math.min(...ps.map((p) => p[i]));
    const k = Math.min(120 / Math.max(span(base, 0), span(other, 0)), 125 / Math.max(span(base, 1), span(other, 1)));
    const place = (ps, cx) => {
      const mx = (Math.max(...ps.map((p) => p[0])) + Math.min(...ps.map((p) => p[0]))) / 2, my = (Math.max(...ps.map((p) => p[1])) + Math.min(...ps.map((p) => p[1]))) / 2;
      return ps.map((p) => [r2(cx + (p[0] - mx) * k), r2(100 - (p[1] - my) * k)]);
    };
    let s = "";
    [[place(base, 90), ["A", "B", "C"]], [place(other, 270), ["P", "Q", "R"]]].forEach(([p, L]) => {
      s += poly(p);
      for (let i = 0; i < 3; i++) if (sides[i]) s += ticks(p[i], p[(i + 1) % 3], sides[i]);
      for (let i = 0; i < 3; i++) {
        if (right && i === 0) { s += rightMark(p[0], p[1], p[2]); continue; }
        const [a, d] = wedge(p[i], p[(i + 1) % 3], p[(i + 2) % 3]);
        for (let j = 0; j < angs[i]; j++) s += arc(p[i], 14 + j * 4, a, a + d);
      }
      s += names(p, L);
    });
    return wrap(360, 200, s, "two triangles with equal parts marked");
  };
  const RULES = {
    SSS: { sides: [1, 2, 3], why: "all three pairs of sides are equal" },
    SAS: { sides: [1, 0, 2], angs: [1, 0, 0], why: "two sides and the angle between them are equal" },
    ASA: { sides: [1, 0, 0], angs: [1, 2, 0], why: "two angles and the side between them are equal" },
    RHS: { sides: [0, 1, 2], right: true, why: "there is a right angle, the hypotenuses are equal and one more side is equal" },
  };
  const ruleQ = (r, key) => mc(r, key, [...tg("cong-rule", ...r.shuffle(Object.keys(RULES).filter((k) => k !== key)).slice(0, 2)), ...tg("cong-aaa", "AAA")], { prompt: "Matching marks show equal parts. Which rule proves the two triangles are congruent?", visual: twin(r, RULES[key]), hint: "S = side, A = angle, R = right angle, H = hypotenuse. Look at what is marked.", explain: `Here ${RULES[key].why}. That is the <b>${key}</b> rule.` });
  const V = ["A", "B", "C"], W = ["P", "Q", "R"];
  const corr = (r) => { const m = r.shuffle(W); return { m, stmt: `ΔABC ≅ Δ${m.join("")}` }; };
  skill({
    id: "congruence", title: "Congruent Triangles", icon: "👯",
    learn: {
      idea: "Congruent figures are twins: same shape and same size, so one fits exactly on the other.",
      steps: ["Rules for triangles: SSS, SAS, ASA (or AAS) and RHS.", "AAA is not a rule: it fixes the shape but not the size.", "In ΔABC ≅ ΔPQR, A matches P, B matches Q and C matches R."],
      example: { q: "ΔABC ≅ ΔPQR and AB = 5 cm. Which side of ΔPQR is 5 cm?", a: "A matches P and B matches Q, so PQ = 5 cm." },
    },
    levels: [
      [
        (r) => ruleQ(r, r.pick(Object.keys(RULES))),
        (r) => {
          const { m, stmt } = corr(r), i = r.int(0, 2);
          return mc(r, m[i], tg("cong-match", ...W.filter((x) => x !== m[i])), { prompt: `${stmt}. Which vertex of the second triangle matches vertex <b>${V[i]}</b>?`, hint: "Match the letters by their position.", explain: `${V[i]} is letter number ${i + 1}, so it matches letter number ${i + 1} of Δ${m.join("")}: <b>${m[i]}</b>.` });
        },
        (r) => {
          const cm = r.int(3, 9);
          const [yes, ...no] = r.pick([
            [`Two squares with side ${cm} cm`, `Two rectangles with area ${cm * 4} cm²`, "Any two squares", "A small and a big photo of the same face"],
            [`Two circles with radius ${cm} cm`, "Any two circles", "Any two rectangles", "A circle and a square of equal area"],
            [`Two line segments each ${cm} cm long`, `Two triangles with perimeter ${cm * 3} cm`, "Any two equilateral triangles", "Any two right-angled triangles"],
            [`Two new ₹${cm > 5 ? 10 : 20} notes of the same design`, "A ₹10 note and a ₹100 note", "A cricket ball and a football", "Two leaves from a tree"],
          ]);
          return mc(r, yes, tg("cong-meaning", ...no), { prompt: "Which pair is <b>always congruent</b>?", hint: "Would one fit exactly on top of the other, every time?", explain: `<b>${yes}</b> have the same shape and the same size.` });
        },
      ],
      [
        (r) => {
          const { m, stmt } = corr(r), k = r.int(0, 2), L = [r.int(4, 6), r.int(7, 9), r.int(10, 12)];
          const idx = [[0, 1], [1, 2], [0, 2]], [i, j] = idx[k];
          const given = idx.map((p, n) => `${V[p[0]]}${V[p[1]]} = ${L[n]} cm`);
          const ask = m[i] + m[j];
          return num(L[k], L.filter((_, n) => n !== k).map((v) => [v, "cong-match"]), { prompt: `${stmt}. ${given.join(", ")}. Find the length of <b>${ask}</b> (in cm).`, hint: "Which letters of the first triangle match these two?", explain: `${m[i]} matches ${V[i]} and ${m[j]} matches ${V[j]}, so ${ask} = ${V[i]}${V[j]} = <b>${L[k]} cm</b>.` });
        },
        (r) => {
          const a = r.int(4, 8), b = a + r.int(1, 3), c = b + 1, x = r.int(8, 14) * 5;
          const [text, key, why] = r.pick([
            [`AB = PQ = ${a} cm, BC = QR = ${b} cm, CA = RP = ${c} cm`, "SSS", "three pairs of sides are equal"],
            [`AB = PQ = ${a} cm, ∠B = ∠Q = ${x}°, BC = QR = ${b} cm`, "SAS", "the equal angle B is between the two equal sides"],
            [`∠A = ∠P = 50°, AB = PQ = ${a} cm, ∠B = ∠Q = ${x}°`, "ASA", "the equal side AB is between the two equal angles"],
            [`∠B = ∠Q = 90°, AC = PR = ${c + 3} cm, BC = QR = ${b} cm`, "RHS", "the right angle, hypotenuse and one side are equal"],
          ]);
          return mc(r, key, tg("cong-rule", ...Object.keys(RULES).filter((k) => k !== key)), { prompt: `In ΔABC and ΔPQR: ${text}. Which rule shows they are congruent?`, hint: "Sketch the triangles and mark what is given.", explain: `${why[0].toUpperCase() + why.slice(1)}: <b>${key}</b>.` });
        },
        (r) => {
          const bad = r.pick(["AAA", "SSA"]), x = r.int(8, 12) * 5, y = r.int(8, 12) * 5;
          const prompt = bad === "AAA" ? `Two triangles both have angles ${x}°, ${y}° and ${180 - x - y}°. Are they surely congruent?` : "Two sides and an angle that is NOT between them are equal (the angle is not a right angle). Are the triangles surely congruent?";
          const correct = bad === "AAA" ? "No, they may be different sizes" : "No, two different triangles may be possible";
          return mc(r, correct, tg("cong-aaa", "Yes, by AAA", "Yes, by SAS", "Yes, by ASA"), { prompt, hint: "Can you draw two different triangles with this information?", explain: `<b>${correct}</b>. ${bad} is not a congruence rule.` });
        },
      ],
      [
        (r) => {
          const { m, stmt } = corr(r), A = r.int(11, 15) * 5, B = r.int(6, 10) * 5, ang = [A, B, 180 - A - B], i = r.int(0, 2);
          const o = [0, 1, 2].filter((n) => n !== i);
          return num(ang[i], [[ang[o[0]], "cong-match"], [ang[o[1]], "cong-match"], [180 - ang[i], "tri-angle-sum"]], { prompt: `${stmt}. In ΔABC, ∠${V[o[0]]} = ${ang[o[0]]}° and ∠${V[o[1]]} = ${ang[o[1]]}°. Find <b>∠${m[i]}</b> (in degrees).`, hint: "Find the third angle of ΔABC, then match the letters.", explain: `∠${V[i]} = 180° − ${ang[o[0]]}° − ${ang[o[1]]}° = ${ang[i]}°. ${m[i]} matches ${V[i]}, so ∠${m[i]} = <b>${ang[i]}°</b>.` });
        },
        (r) => {
          const [rule, given, need, wrongs] = r.pick([
            ["SAS", "AB = PQ and BC = QR", "∠B = ∠Q", ["∠A = ∠P", "∠C = ∠R", "CA = RP"]],
            ["SSS", "AB = PQ and BC = QR", "CA = RP", ["∠B = ∠Q", "∠A = ∠P", "∠C = ∠R"]],
            ["ASA", "∠A = ∠P and ∠B = ∠Q", "AB = PQ", ["BC = QR", "CA = RP", "∠C = ∠R"]],
            ["RHS", "∠B = ∠Q = 90° and AB = PQ", "AC = PR", ["BC = QR", "∠A = ∠P", "∠C = ∠R"]],
            ["SAS", "AB = PQ and ∠A = ∠P", "AC = PR", ["BC = QR", "∠B = ∠Q", "∠C = ∠R"]],
            ["ASA", "BC = QR and ∠B = ∠Q", "∠C = ∠R", ["∠A = ∠P", "AB = PQ", "CA = RP"]],
            ["SAS", "BC = QR and CA = RP", "∠C = ∠R", ["∠A = ∠P", "∠B = ∠Q", "AB = PQ"]],
            ["SSS", "BC = QR and CA = RP", "AB = PQ", ["∠A = ∠P", "∠B = ∠Q", "∠C = ∠R"]],
          ]);
          return mc(r, need, tg("cong-rule", ...r.shuffle(wrongs)), { prompt: `We know ${given}. What else is needed to prove ΔABC ≅ ΔPQR by <b>${rule}</b>?`, hint: `Write down what each letter of ${rule} stands for.`, explain: `For ${rule} we also need <b>${need}</b>.` });
        },
        (r) => {
          const half = r.int(3, 9), leg = half + r.int(2, 6), A = [160, 25], D = [160, 165], B = [80, 165], C = [240, 165];
          const s = poly([A, B, C]) + seg(A, D) + ticks(A, B, 1) + ticks(A, C, 1) + rightMark(D, C, A) + T([160, 12], "A") + T([66, 172], "B") + T([254, 172], "C") + T([160, 180], "D");
          return num(half, [[2 * half, "cong-match"], [4 * half, "cong-match"], [leg, "cong-match"]], { prompt: `AB = AC = ${leg + 5} cm and AD ⟂ BC. If BC = ${2 * half} cm, find BD (in cm).`, visual: wrap(320, 195, s, "isosceles triangle with height"), hint: "Are ΔADB and ΔADC congruent?", explain: `ΔADB ≅ ΔADC by RHS, so BD = DC. BD = ${2 * half} ÷ 2 = <b>${half} cm</b>.` });
        },
        (r) => {
          const { m, stmt } = corr(r), good = `ΔBCA ≅ Δ${m[1]}${m[2]}${m[0]}`;
          return mc(r, good, tg("cong-match", `ΔBCA ≅ Δ${m[0]}${m[1]}${m[2]}`, `ΔBCA ≅ Δ${m[2]}${m[0]}${m[1]}`, `ΔBCA ≅ Δ${m[1]}${m[0]}${m[2]}`), { prompt: `If ${stmt}, which statement is also correct?`, hint: "Each letter must stay with its partner.", explain: `A↔${m[0]}, B↔${m[1]}, C↔${m[2]}. Writing B, C, A needs ${m[1]}, ${m[2]}, ${m[0]}: <b>${good}</b>.` });
        },
      ],
    ],
  });

  /* =============== 6. Quadrilaterals =============== */
  const QUAD = {
    Square: { p: [[0, 0], [3, 0], [3, 3], [0, 3]], tick: [1, 1, 1, 1], right: true, also: [] },
    Rectangle: { p: [[0, 0], [5, 0], [5, 3], [0, 3]], tick: [1, 2, 1, 2], right: true, also: ["Parallelogram", "Trapezium"] },
    Rhombus: { p: [[0, 0], [4, 0], [6, 3.46], [2, 3.46]], tick: [1, 1, 1, 1], also: ["Parallelogram", "Kite", "Trapezium"] },
    Parallelogram: { p: [[0, 0], [5.5, 0], [7, 3], [1.5, 3]], tick: [1, 2, 1, 2], also: ["Trapezium"] },
    Trapezium: { p: [[0, 0], [7, 0], [5.5, 3], [2.5, 3]], tick: [0, 0, 0, 0], also: [] },
    Kite: { p: [[2.5, 0], [5, 4], [2.5, 5.8], [0, 4]], tick: [2, 1, 1, 2], also: [] },
  };
  const quadPic = (name) => {
    const q = QUAD[name], p = fit(q.p, 300, 200, 20);
    let s = poly(p);
    p.forEach((v, i) => { const w = p[(i + 1) % 4]; if (q.tick[i]) s += ticks(v, w, q.tick[i]); if (q.right) s += rightMark(v, w, p[(i + 3) % 4]); });
    if (name === "Trapezium") for (const i of [0, 2]) { const x = (p[i][0] + p[i + 1][0]) / 2, y = p[i][1]; s += path(`M${x - 4} ${y - 6}L${x + 4} ${y}L${x - 4} ${y + 6}`, "accent none"); }
    return wrap(300, 200, s, "quadrilateral");
  };
  const fourth = (r) => {
    let a, b, c, d; do { a = r.int(12, 26) * 5; b = r.int(12, 26) * 5; c = r.int(12, 24) * 5; d = 360 - a - b - c; } while (d < 40 || d > 150);
    return num(d, [[a + b + c - 180, "quad-angle-sum"], [a + b + c, "quad-angle-sum"], [540 - a - b - c, "quad-angle-sum"], [Math.abs(180 - c), "quad-angle-sum"]], { prompt: `Three angles of a quadrilateral are ${a}°, ${b}° and ${c}°. Find the fourth angle (in degrees).`, hint: "The four angles add to 360°.", explain: `360° − (${a}° + ${b}° + ${c}°) = 360° − ${a + b + c}° = <b>${d}°</b>.` });
  };
  const pgram = (th, lab) => {
    const h = 100, dx = h / Math.tan(rad(th)), w = 170, x = (360 - w - dx) / 2;
    const p = [[x, 135], [x + w, 135], [x + w + dx, 35], [x + dx, 35]];
    let s = poly(p);
    p.forEach((v, i) => { if (lab[i]) s += mark(v, p[(i + 1) % 4], p[(i + 3) % 4], lab[i]); });
    return wrap(360, 170, s + names(p, ["A", "B", "C", "D"]), "parallelogram ABCD");
  };
  skill({
    id: "quadrilaterals", title: "Quadrilaterals", icon: "🔷",
    learn: {
      idea: "Quadrilaterals are four-sided shapes, and each family member has its own special powers.",
      steps: ["The four angles always add to 360°.", "Parallelogram: opposite sides and angles equal; next-door angles add to 180°.", "A rectangle has all right angles, a rhombus has all equal sides, a square has both.", "A kite has two pairs of equal next-door sides; a trapezium has a pair of parallel sides."],
      example: { q: "One angle of a parallelogram is 70°. Find the angle next to it.", a: "Next-door angles add to 180°, so it is 110°." },
    },
    levels: [
      [
        (r) => {
          const n = r.pick(Object.keys(QUAD));
          const others = r.shuffle(Object.keys(QUAD).filter((k) => k !== n && !QUAD[n].also.includes(k)));
          return mc(r, n, tg("quad-names", ...others), { prompt: "Equal marks show equal sides, small squares show right angles and arrows show parallel sides. What is the <b>most exact</b> name for this shape?", visual: quadPic(n), hint: "Check which sides are equal and whether the corners are right angles.", explain: `This shape is a <b>${n.toLowerCase()}</b>.` });
        },
        fourth,
        (r) => {
          const [n, clue] = r.pick([["Square", "all sides equal and all angles 90°"], ["Rectangle", "all angles 90°, but next-door sides of different lengths"], ["Rhombus", "all sides equal but no right angle"], ["Trapezium", "exactly one pair of parallel sides"], ["Kite", "two pairs of equal next-door sides, but not all four sides equal"], ["Parallelogram", "both pairs of opposite sides parallel, no right angle, and next-door sides unequal"]]);
          const thing = r.pick(["A window pane", "A floor tile", "A garden plot", "A paper cut-out", "A rangoli design"]);
          return mc(r, n, tg("quad-names", ...r.shuffle(Object.keys(QUAD).filter((k) => k !== n))), { prompt: `${thing} has ${clue}. What is its shape? (Choose the most exact name.)`, hint: "Picture each shape and test the clues.", explain: `A shape with ${clue} is a <b>${n.toLowerCase()}</b>.` });
        },
      ],
      [
        (r) => {
          const th = r.int(10, 16) * 5 - 5, i = r.pick([1, 2, 3]), ans = i === 2 ? th : 180 - th, lab = [th + "°", "", "", ""]; lab[i] = "?";
          return num(ans, [[180 - ans, "quad-parallelogram"], [360 - th, "quad-angle-sum"], [90 - th, "quad-parallelogram"]], { prompt: `ABCD is a parallelogram with ∠A = ${th}°. Find ∠${"ABCD"[i]} (in degrees).`, visual: pgram(th, lab), hint: i === 2 ? "C is opposite to A." : `${"ABCD"[i]} is next to A.`, explain: i === 2 ? `Opposite angles are equal: ∠C = <b>${th}°</b>.` : `Next-door angles add to 180°: 180° − ${th}° = <b>${ans}°</b>.` });
        },
        (r) => {
          const [q, good, bad] = r.pick([
            ["rectangle", "Its diagonals are equal", ["All its sides are equal", "Its diagonals cross at right angles", "It has only one pair of parallel sides"]],
            ["rhombus", "Its diagonals cross at right angles", ["Its diagonals are always equal", "All its angles are 90°", "Only one pair of sides is equal"]],
            ["parallelogram", "Its diagonals cut each other in half", ["Its diagonals are always equal", "All its sides are always equal", "All its angles are always 90°"]],
            ["kite", "Its diagonals cross at right angles", ["Both pairs of opposite sides are parallel", "All its sides are always equal", "All its angles are always equal"]],
            ["square", "Its diagonals are equal and cross at right angles", ["Its diagonals are unequal", "Only opposite sides are equal", "Its angles add to 180°"]],
          ]);
          return mc(r, good, tg("quad-property", ...r.shuffle(bad)), { prompt: `Which statement is <b>always true</b> for a ${q}?`, hint: "Draw two different examples and test each statement.", explain: `For every ${q}: <b>${good.toLowerCase()}</b>.` });
        },
        (r) => {
          const a = r.int(6, 15), b = r.int(4, 12), P = 2 * (a + b);
          return num(P, [[a + b, "geo-half-perimeter"], [a * b, "geo-area-perimeter"], [4 * a, "quad-parallelogram"]], { prompt: `In parallelogram ABCD, AB = ${a} cm and BC = ${b} cm. Find its perimeter (in cm).`, hint: "Opposite sides of a parallelogram are equal.", explain: `CD = ${a} cm and DA = ${b} cm. Perimeter = 2 × (${a} + ${b}) = <b>${P} cm</b>.` });
        },
        fourth,
      ],
      [
        (r) => {
          const [p, q, s, t] = r.pick([[1, 2, 3, 4], [2, 3, 3, 4], [1, 1, 2, 2], [3, 4, 5, 6], [2, 2, 3, 5], [4, 5, 7, 8], [1, 2, 4, 5], [2, 3, 6, 7], [3, 5, 7, 9]]), u = 360 / (p + q + s + t);
          return num(u * t, [[u, "quad-angle-sum"], [u * p, "quad-angle-sum"], [(u * t) / 2, "quad-angle-sum"]], { prompt: `The angles of a quadrilateral are in the ratio ${p} : ${q} : ${s} : ${t}. Find the largest angle (in degrees).`, hint: "Share 360° in this ratio.", explain: `1 part = 360 ÷ ${p + q + s + t} = ${u}°. Largest = ${t} × ${u}° = <b>${u * t}°</b>.` });
        },
        (r) => {
          const x = r.int(25, 55), a = 2 * x + 10, b = 180 - a, d = b - x, e = d === 0 ? "x" : d > 0 ? `x + ${d}` : `x − ${-d}`;
          return num(a, [[x, "angle-algebra"], [b, "quad-parallelogram"]], { prompt: `In parallelogram ABCD, ∠A = (2x + 10)° and ∠B = (${e})°. Find ∠A (in degrees).`, visual: pgram(Math.max(50, Math.min(130, a)), ["∠A", "∠B", "", ""]), hint: "∠A and ∠B are next to each other.", explain: `2x + 10 + ${e} = 180, so 3x = ${170 - d} and x = ${x}. ∠A = 2 × ${x} + 10 = <b>${a}°</b>.` });
        },
        (r) => {
          const a = r.int(25, 62), h = Math.tan(rad(a));
          const f = fit([[-1, 0], [0, h], [1, 0], [0, -h]], 320, 230, 26);
          const s = poly(f) + dash(f[0], f[2]) + dash(f[1], f[3]) + mark(f[0], f[2], f[1], a + "°", 26) + mark(f[1], f[3], f[0], "?", 20) + names(f, ["A", "B", "C", "D"]);
          return num(90 - a, [[180 - a, "quad-property"], [a, "quad-property"], [180 - 2 * a, "quad-property"]], { prompt: `ABCD is a rhombus. The diagonal AC makes an angle of ${a}° with side AB. Find the angle “?” between side AB and diagonal BD (in degrees).`, visual: wrap(320, 230, s, "rhombus with diagonals"), hint: "Diagonals of a rhombus cross at 90°.", explain: `In the small triangle: 180° − 90° − ${a}° = <b>${90 - a}°</b>.` });
        },
        (r) => {
          const [good, bad] = r.pick([
            ["Every square is a rhombus", ["Every rhombus is a square", "Every rectangle is a square", "Every parallelogram is a rectangle"]],
            ["Every rectangle is a parallelogram", ["Every parallelogram is a rhombus", "Every rhombus is a rectangle", "Every kite is a square"]],
            ["A rhombus with one right angle is a square", ["A parallelogram with one right angle is a square", "A quadrilateral with equal diagonals is always a rectangle", "Every kite is a rhombus"]],
            ["Every rhombus is a kite", ["Every kite is a rhombus", "Every trapezium is a parallelogram", "Every rectangle is a rhombus"]],
            ["Every square is a rectangle", ["Every rectangle is a rhombus", "Every parallelogram is a square", "Every kite is a parallelogram"]],
          ]);
          return mc(r, good, tg("quad-names", ...r.shuffle(bad)), { prompt: "Which statement is <b>true</b>?", hint: "Does the first shape have every property of the second?", explain: `<b>${good}.</b>` });
        },
      ],
    ],
  });

  /* =============== 7. 2-D shapes and polygons =============== */
  const POLY = { 3: "Triangle", 4: "Quadrilateral", 5: "Pentagon", 6: "Hexagon", 7: "Heptagon", 8: "Octagon", 9: "Nonagon", 10: "Decagon" };
  const polyPic = (n, extra = () => "") => { const p = regular(n, 110, 105, 90); return wrap(220, 205, poly(p) + extra(p), "polygon"); };
  const otherPolys = (r, n) => r.shuffle([n - 2, n - 1, n + 1, n + 2].filter((k) => POLY[k])).map((k) => POLY[k]);
  skill({
    id: "shapes-2d", title: "Shapes and Polygons", icon: "⬣",
    learn: {
      idea: "A polygon is a closed shape made only of straight sides, and it is named by how many sides it has.",
      steps: ["3 triangle, 4 quadrilateral, 5 pentagon, 6 hexagon, 8 octagon.", "Angle sum of an n-sided polygon = (n − 2) × 180°.", "The exterior angles of a convex polygon add to 360°.", "A polygon with n sides has n(n − 3) ÷ 2 diagonals."],
      example: { q: "What is the angle sum of a hexagon?", a: "(6 − 2) × 180° = 720°." },
    },
    levels: [
      [
        (r) => { const n = r.int(3, 8); return mc(r, POLY[n], tg("shape-names", ...otherPolys(r, n)), { prompt: "What is this shape called?", visual: polyPic(n), hint: "Count the sides carefully.", explain: `It has ${n} sides, so it is called ${an(POLY[n])} <b>${POLY[n].toLowerCase()}</b>.` }); },
        (r) => { const n = r.int(3, 10), what = r.pick(["sides", "corners (vertices)"]); return num(n, [[n - 1, "shape-names"], [n + 1, "shape-names"], [n + 2, "shape-names"]], { prompt: `How many ${what} does ${an(POLY[n])} <b>${POLY[n].toLowerCase()}</b> have?`, hint: "Think about the meaning of the name.", explain: `${an(POLY[n]) === "an" ? "An" : "A"} ${POLY[n].toLowerCase()} has <b>${n}</b> ${what}.` }); },
        (r) => {
          const list = r.sample([3, 4, 5, 6, 7, 8, 9, 10], 4).sort((a, b) => a - b);
          return ord(r, list.map((n) => POLY[n]), "shape-names", { prompt: "Arrange these from <b>fewest sides to most sides</b>.", hint: "Penta = 5, hexa = 6, octa = 8.", explain: list.map((n) => `${POLY[n]} ${n}`).join(", ") + "." });
        },
        (r) => {
          const [thing, ans] = r.pick([["a cell of a honeycomb", "Hexagon"], ["the front of a samosa", "Triangle"], ["a STOP road sign", "Octagon"], ["a page of your notebook", "Quadrilateral"], ["a black patch on a football", "Pentagon"], ["a carrom board", "Quadrilateral"]]);
          return mc(r, ans, tg("shape-names", ...r.shuffle(["Triangle", "Quadrilateral", "Pentagon", "Hexagon", "Octagon"].filter((x) => x !== ans))), { prompt: `Which polygon is the shape of ${thing}?`, hint: "Picture it and count the edges.", explain: `It is shaped like ${an(ans)} <b>${ans.toLowerCase()}</b>.` });
        },
      ],
      [
        (r) => {
          const n = r.int(4, 10), d = (n * (n - 3)) / 2;
          return num(d, [[n * (n - 3), "shape-diagonal"], [n, "shape-diagonal"], [n - 3, "shape-diagonal"], [(n * (n - 1)) / 2, "shape-diagonal"]], { prompt: `How many diagonals does ${an(POLY[n])} ${POLY[n].toLowerCase()} have?`, visual: n <= 6 ? polyPic(n) : "", hint: "From each corner you can draw (n − 3) diagonals. Each one gets counted twice.", explain: `${n} × (${n} − 3) ÷ 2 = <b>${d}</b>.` });
        },
        (r) => {
          const n = r.int(5, 10), s = (n - 2) * 180;
          return num(s, [[n * 180, "shape-angle-sum"], [(n - 1) * 180, "shape-angle-sum"], [360, "shape-exterior"]], { prompt: `Find the sum of the interior angles of ${an(POLY[n])} ${POLY[n].toLowerCase()} (in degrees).`, visual: n <= 6 ? polyPic(n) : "", hint: "Cut it into triangles from one corner.", explain: `It splits into ${n - 2} triangles: ${n - 2} × 180° = <b>${s}°</b>.` });
        },
        (r) => {
          const good = r.pick(["Equilateral triangle", "Square", "Regular hexagon"]);
          return mc(r, good, tg("shape-tiling", ...r.shuffle(["Regular pentagon", "Regular octagon", "Circle", "Regular heptagon"])), { prompt: `${r.name()} wants to cover a floor with <b>only one kind</b> of tile and no gaps. Which tile works?`, hint: "The corners meeting at a point must make exactly 360°.", explain: `The corners of ${an(good)} <b>${good.toLowerCase()}</b> fit together to make 360° exactly.` });
        },
        (r) => {
          const concave = r.bool(), n = r.int(5, 8), p = regular(n, 110, 105, 90), turn = r.int(0, n - 1);
          if (concave) p[turn] = [r2(110 + (110 - p[turn][0]) * 0.15), r2(105 + (105 - p[turn][1]) * 0.15)];
          return mc(r, concave ? "Concave" : "Convex", tg("shape-names", concave ? "Convex" : "Concave", "Not a polygon"), { prompt: "Which word describes this polygon?", visual: wrap(220, 205, poly(p), "polygon"), hint: "Does any corner point inwards?", explain: concave ? "One corner is pushed inwards (an inside angle more than 180°), so it is <b>concave</b>." : "No corner points inwards, so it is <b>convex</b>." });
        },
      ],
      [
        (r) => {
          const n = r.pick([5, 6, 8, 9, 10, 12]), ext = 360 / n, int = 180 - ext, askInt = r.bool();
          return num(askInt ? int : ext, [[askInt ? ext : int, "shape-exterior"], [(n - 2) * 180, "shape-angle-sum"], [askInt ? 360 - int : 180 / n, "shape-angle-sum"]], { prompt: `Find each <b>${askInt ? "interior" : "exterior"}</b> angle of a regular polygon with ${n} sides (in degrees).`, visual: n <= 8 ? polyPic(n) : "", hint: "The exterior angles add to 360°.", explain: `Exterior angle = 360 ÷ ${n} = ${ext}°.` + (askInt ? ` Interior = 180° − ${ext}° = <b>${int}°</b>.` : ` So the answer is <b>${ext}°</b>.`) });
        },
        (r) => {
          const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24]), ext = 360 / n, useInt = r.bool();
          return num(n, [[180 / ext, "shape-exterior"], [n + 2, "shape-angle-sum"], [useInt ? round(360 / (180 - ext), 1) : n - 2, "shape-exterior"]], { prompt: `Each ${useInt ? "interior" : "exterior"} angle of a regular polygon is ${useInt ? 180 - ext : ext}°. How many sides does it have?`, hint: "First find the exterior angle.", explain: (useInt ? `Exterior = 180° − ${180 - ext}° = ${ext}°. ` : "") + `Sides = 360 ÷ ${ext} = <b>${n}</b>.` });
        },
        (r) => {
          let list, x; do { list = [r.int(18, 26) * 5, r.int(18, 26) * 5, r.int(18, 24) * 5, r.int(18, 24) * 5]; x = 540 - list.reduce((a, b) => a + b); } while (x < 60 || x > 160);
          const t = 540 - x;
          return num(x, [[x - 180, "shape-angle-sum"], [720 - t, "shape-angle-sum"], [Math.abs(360 - t), "shape-angle-sum"]], { prompt: `Four angles of a pentagon are ${list.join("°, ")}°. Find the fifth angle (in degrees).`, hint: "A pentagon's angles add to (5 − 2) × 180°.", explain: `540° − ${t}° = <b>${x}°</b>.` });
        },
      ],
    ],
  });

  /* =============== 8. Circles =============== */
  const PARTS = ["Radius", "Diameter", "Chord", "Arc", "Sector", "Centre"];
  const circlePart = (part, turn) => {
    const c = [110, 105], R = 85, P = (d) => pt(110, 105, R, d + turn), A = P(25), B = P(140);
    let s = circ(110, 105, R);
    const thick = 'style="stroke-width:6px"';
    if (part === "Radius") s += seg(c, A, "accent", thick);
    if (part === "Diameter") s += seg(P(205), A, "accent", thick);
    if (part === "Chord") s += seg(P(215), P(325), "accent", thick);
    if (part === "Arc") s += path(`M${A[0]} ${A[1]}A${R} ${R} 0 0 0 ${B[0]} ${B[1]}`, "accent none", thick) + dot(A) + dot(B);
    if (part === "Sector") s += path(`M110 105L${A[0]} ${A[1]}A${R} ${R} 0 0 0 ${B[0]} ${B[1]}Z`, "fill");
    s += part === "Centre" ? circ(110, 105, 8, "fill") : dot(c);
    return wrap(220, 210, s, "circle with one part highlighted");
  };
  const radPic = (label, dia) => wrap(220, 210, circ(110, 105, 85) + dot([110, 105]) + seg(dia ? [25, 105] : [110, 105], [195, 105], "accent") + T([dia ? 110 : 152, 90], label), "circle");
  const piOf = (r) => (r.bool() ? { p: 22 / 7, s: frac(22, 7), rad: () => 7 * r.int(1, 6) } : { p: 3.14, s: "3.14", rad: () => r.pick([5, 10, 15, 20, 25, 50, 100]) });
  skill({
    id: "circles", title: "Circles", icon: "⭕",
    learn: {
      idea: "Every point on a circle is the same distance from its centre, and that distance is the radius.",
      steps: ["Diameter = 2 × radius. It is the longest chord.", "Circumference (distance around) = 2πr.", "Area (space inside) = πr².", "Use π = 22/7 or 3.14 as the question says."],
      example: { q: "Find the circumference of a circle with radius 7 cm (π = 22/7).", a: "2 × 22/7 × 7 = 44 cm." },
    },
    levels: [
      [
        (r) => { const p = r.pick(PARTS); return mc(r, p, tg("circle-parts", ...r.shuffle(PARTS.filter((x) => x !== p && !(p === "Diameter" && x === "Chord")))), { prompt: "What is the highlighted part of the circle called? (Choose the most exact name.)", visual: circlePart(p, r.int(0, 11) * 30), hint: "Does it touch the centre? Is it straight or curved?", explain: `It is the <b>${p.toLowerCase()}</b>.` }); },
        (r) => { const x = r.int(3, 30); return num(2 * x, [[x / 2, "circle-rd"], [x, "circle-rd"], [x + 2, "circle-rd"]], { prompt: `The radius of a round roti is ${x} cm. What is its diameter (in cm)?`, visual: radPic(x + " cm"), hint: "The diameter goes right across.", explain: `Diameter = 2 × ${x} = <b>${2 * x} cm</b>.` }); },
        (r) => { const x = r.int(2, 30); return num(x, [[4 * x, "circle-rd"], [2 * x, "circle-rd"]], { prompt: `A bangle has a diameter of ${2 * x} cm. What is its radius (in cm)?`, visual: radPic(2 * x + " cm", true), hint: "The radius is half the diameter.", explain: `Radius = ${2 * x} ÷ 2 = <b>${x} cm</b>.` }); },
        (r) => {
          const x = r.int(3, 12);
          return mc(r, `${2 * x} cm`, tg("circle-rd", `${x} cm`, `${3 * x} cm`, `${4 * x} cm`), { prompt: `What is the length of the <b>longest chord</b> of a circle with radius ${x} cm?`, hint: "The longest chord passes through the centre.", explain: `The longest chord is the diameter: 2 × ${x} = <b>${2 * x} cm</b>.` });
        },
      ],
      [
        (r) => {
          const P = piOf(r), x = P.rad(), C = r2(2 * P.p * x);
          return num(C, [[r2(P.p * x * x), "circle-formula"], [r2(P.p * x), "circle-rd"], [r2(4 * P.p * x), "circle-rd"]], { prompt: `Find the circumference of a circle with radius ${x} cm (in cm). Take π = ${P.s}.`, visual: radPic(x + " cm"), hint: "Circumference = 2 × π × r.", explain: `2 × ${P.s} × ${x} = <b>${C} cm</b>.` });
        },
        (r) => {
          const d = 7 * r.int(1, 12), C = (22 * d) / 7;
          return num(C, [[2 * C, "circle-rd"], [r2((22 / 7) * (d / 2) ** 2), "circle-formula"]], { prompt: `A round park fountain has a diameter of ${d} m. How long is a railing around it (in m)? Take π = ${frac(22, 7)}.`, visual: radPic(d + " m", true), hint: "Distance around = π × diameter.", explain: `${frac(22, 7)} × ${d} = <b>${C} m</b>.` });
        },
        (r) => {
          const x = 7 * r.int(1, 10), C = (44 * x) / 7;
          return num(x, [[2 * x, "circle-rd"], [C / 2, "circle-formula"]], { prompt: `The circumference of a circle is ${C} cm. Find its radius (in cm). Take π = ${frac(22, 7)}.`, hint: "C = 2πr, so r = C ÷ (2π).", explain: `r = ${C} × 7 ÷ 44 = <b>${x} cm</b>.` });
        },
      ],
      [
        (r) => {
          const P = piOf(r), x = P.rad(), A = r2(P.p * x * x);
          return num(A, [[r2(2 * P.p * x), "circle-formula"], [r2(P.p * 4 * x * x), "circle-rd"], [r2(P.p * 2 * x * x), "circle-formula"]], { prompt: `Find the area of a circular rangoli of radius ${x} cm (in cm²). Take π = ${P.s}.`, visual: radPic(x + " cm"), hint: "Area = π × r × r.", explain: `${P.s} × ${x} × ${x} = <b>${A} cm²</b>.` });
        },
        (r) => {
          const d = 7 * r.pick([10, 20]), rev = r.pick([50, 100, 200, 500]), C = (22 * d) / 7, m = (C * rev) / 100;
          return num(m, [[C * rev, "geo-units"], [2 * m, "circle-rd"], [C / 100, "geo-cost-rounds"]], { prompt: `A cycle wheel has diameter ${d} cm. How far does the cycle go, <b>in metres</b>, when the wheel turns ${rev} times? Take π = ${frac(22, 7)}.`, hint: "One turn covers one circumference.", explain: `One turn = ${frac(22, 7)} × ${d} = ${C} cm. ${rev} turns = ${inr(C * rev)} cm = <b>${m} m</b>.` });
        },
        (r) => {
          const x = 7 * r.int(1, 8), curve = (22 * x) / 7, ans = curve + 2 * x;
          const s = path("M25 120A85 85 0 0 1 195 120Z", "soft") + T([110, 137], 2 * x + " cm");
          return num(ans, [[curve, "circle-semi"], [2 * curve, "circle-semi"], [2 * curve + 2 * x, "circle-semi"]], { prompt: `Find the perimeter of this semicircle (in cm). Take π = ${frac(22, 7)}.`, visual: wrap(220, 150, s, "semicircle"), hint: "Curved part plus the straight diameter.", explain: `Curved part = π × ${x} = ${curve} cm. Add the diameter ${2 * x} cm: <b>${ans} cm</b>.` });
        },
        (r) => {
          const a = 7 * r.int(1, 3), b = a + 7, ans = (22 * (b * b - a * a)) / 7;
          const s = circ(110, 105, 90, "fill") + circ(110, 105, (90 * a) / b, "empty") + dot([110, 105]) + seg([110, 105], pt(110, 105, (90 * a) / b, 0), "ink") + seg([110, 105], pt(110, 105, 90, 90), "ink");
          return num(ans, [[r2((22 / 7) * (b - a) ** 2), "circle-formula"], [(22 * b * b) / 7, "geo-composite"], [r2((44 / 7) * (b - a)), "circle-formula"]], { prompt: `A circular path lies between circles of radius ${b} m and ${a} m. Find the area of the path (in m²). Take π = ${frac(22, 7)}.`, visual: wrap(220, 210, s, "ring shaped path"), hint: "Big circle area minus small circle area.", explain: `${frac(22, 7)} × (${b}² − ${a}²) = ${frac(22, 7)} × ${b * b - a * a} = <b>${inr(ans)} m²</b>.` });
        },
      ],
    ],
  });

  /* =============== 9. Constructions =============== */
  const bisectorPic = () => {
    const s = seg([50, 110], [270, 110]) + dash([160, 25], [160, 195], "accent") + path("M135 45Q160 55 185 45M135 175Q160 165 185 175") + rightMark([160, 110], [270, 110], [160, 25]) + ticks([50, 110], [160, 110], 1) + ticks([160, 110], [270, 110], 1) + T([38, 110], "A") + T([282, 110], "B") + T([174, 126], "M");
    return wrap(320, 205, s, "perpendicular bisector of AB");
  };
  const STEPS = {
    bisector: ["Draw the line segment AB", "Open the compass to more than half of AB", "With A as centre, draw arcs above and below AB", "With the same opening and B as centre, cut those arcs", "Join the two points where the arcs cross"],
    sixty: ["Draw a ray OA", "With O as centre, draw an arc that cuts OA at P", "With P as centre and the same opening, cut the arc at Q", "Join O to Q and extend it"],
    anglebis: ["With vertex O as centre, draw an arc cutting both arms", "With one cut point as centre, draw an arc inside the angle", "With the other cut point as centre and same opening, cut that arc", "Join O to the crossing point"],
    circle: ["Mark a point O for the centre", "Open the compass to the radius using a ruler", "Place the compass needle on O", "Turn the pencil all the way around"],
    segment: ["Draw a long line with a ruler and mark a point P on it", "Open the compass to the length of AB", "With P as centre, draw an arc cutting the line", "Name the cutting point Q: PQ is the copy of AB"],
    sss: ["Draw the base BC with a ruler", "With B as centre, draw an arc of radius BA", "With C as centre, draw an arc of radius CA to cut it", "Name the crossing point A", "Join AB and AC"],
    sas: ["Draw the side BC with a ruler", "At B, draw a ray making the given angle", "On the new ray, mark A at the given length from B", "Join A to C"],
    asa: ["Draw the side BC with a ruler", "At B, draw a ray making the first angle", "At C, draw a ray making the second angle", "Name the point where the two rays meet A"],
  };
  const stepQ = (r, [key, title]) => ord(r, STEPS[key], "cons-steps", { prompt: `Put the steps to <b>${title}</b> in the correct order.`, hint: "Start with the line or point everything else is built on.", explain: "<ol>" + STEPS[key].map((s) => `<li>${s}</li>`).join("") + "</ol>" });
  skill({
    id: "constructions", title: "Geometric Constructions", icon: "🧭",
    learn: {
      idea: "With a ruler and compass you can draw exact shapes, like a real architect.",
      steps: ["A compass keeps a fixed distance, so it draws circles and arcs.", "A perpendicular bisector cuts a segment into two equal parts at 90°.", "An angle bisector cuts an angle into two equal angles.", "60° comes from equal compass arcs; halve angles to get 30° and 15°."],
      example: { q: "You bisect an 80° angle. What is each part?", a: "80° ÷ 2 = 40°." },
    },
    levels: [
      [
        (r) => {
          const x = r.int(3, 9);
          const [job, tool] = r.pick([[`draw a circle of radius ${x} cm`, "Compass"], [`measure an angle of ${x * 10}°`, "Protractor"], [`draw a straight line segment ${x} cm long`, "Ruler"], [`draw an arc of radius ${x} cm`, "Compass"], [`draw an angle of ${x * 10 + 5}°`, "Protractor"]]);
          return mc(r, tool, tg("cons-tool", ...r.shuffle(["Compass", "Protractor", "Ruler", "Divider", "Eraser"].filter((t) => t !== tool))), { prompt: `${r.name()} wants to ${job}. Which tool is best?`, hint: "Think about what each tool in the geometry box does.", explain: `Use a <b>${tool.toLowerCase()}</b>.` });
        },
        (r) => { const x = r.int(2, 9); return num(x, [[2 * x, "circle-rd"], [4 * x, "circle-rd"]], { prompt: `To draw a circle of diameter ${2 * x} cm, how wide should you open the compass (in cm)?`, hint: "The compass opening is the radius.", explain: `Radius = ${2 * x} ÷ 2 = <b>${x} cm</b>.` }); },
        (r) => { const x = r.int(3, 15); return num(x, [[2 * x, "cons-bisect"], [4 * x, "cons-bisect"]], { prompt: `The dashed line is the perpendicular bisector of AB. If AB = ${2 * x} cm, find AM (in cm).`, visual: bisectorPic(), hint: "A bisector cuts into two equal halves.", explain: `AM = ${2 * x} ÷ 2 = <b>${x} cm</b>.` }); },
        (r) => stepQ(r, r.pick([["circle", "draw a circle"], ["segment", "copy a line segment AB"]])),
      ],
      [
        (r) => { const a = r.int(2, 17) * 10; return num(a / 2, [[a, "cons-bisect"], [2 * a, "cons-bisect"], [180 - a, "cons-bisect"]], { prompt: `${r.name()} bisects an angle of ${a}°. How big is each new angle (in degrees)?`, visual: GY.svg.angle(a, a + "°"), hint: "Bisect means cut into two equal parts.", explain: `${a}° ÷ 2 = <b>${a / 2}°</b>.` }); },
        (r) => stepQ(r, r.pick([["bisector", "draw the perpendicular bisector of AB"], ["sixty", "construct a 60° angle"], ["anglebis", "bisect an angle"]])),
        (r) => { const x = r.int(2, 12); return num(2 * x, [[x, "cons-bisect"], [4 * x, "cons-bisect"]], { prompt: `M is the point where the perpendicular bisector meets AB. If AM = ${x} cm, how long is AB (in cm)?`, visual: bisectorPic(), hint: "AM and MB are equal.", explain: `AB = 2 × ${x} = <b>${2 * x} cm</b>.` }); },
        (r) => {
          const a = 2 * r.int(2, 9);
          return mc(r, `More than ${a / 2} cm`, tg("cons-steps", `Less than ${a / 2} cm`, `Exactly ${a / 4} cm`, "Any opening will work"), { prompt: `To draw the perpendicular bisector of ${an(a)} ${a} cm segment, the compass opening must be…`, visual: bisectorPic(), hint: "The arcs from both ends must cross each other.", explain: `The arcs cross at two points only if the radius is <b>more than ${a / 2} cm</b> (half of ${a} cm).` });
        },
      ],
      [
        (r) => {
          const good = r.pick([15, 30, 45, 75, 105, 120, 135, 150]);
          return mc(r, good + "°", tg("cons-possible", ...r.sample([20, 40, 50, 70, 80, 100, 110, 130, 140], 3).map((a) => a + "°")), { prompt: "Which angle can be constructed with only a <b>ruler and compass</b>?", hint: "Start from 60° and 90°, then halve or add.", explain: `<b>${good}°</b> can be built from 60° and 90° by halving, adding or subtracting. The others cannot.` });
        },
        (r) => stepQ(r, r.pick([["sss", "construct ΔABC when three sides are given (SSS)"], ["sas", "construct ΔABC when two sides and the angle between them are given (SAS)"], ["asa", "construct ΔABC when two angles and the side between them are given (ASA)"]])),
        (r) => {
          const ok = () => { const a = r.int(3, 6), b = r.int(a, 8); return [a, b, r.int(Math.max(2, b - a + 1), a + b - 1)]; };
          const x = r.int(2, 5), y = r.int(3, 6), bad = [x, y, x + y + r.int(0, 2)], f = (t) => t.join(" cm, ") + " cm";
          return mc(r, f(bad), tg("cons-possible", f(ok()), f(ok()), f([x + 3, y + 3, x + y + 2])), { prompt: "Which triangle <b>cannot</b> be constructed?", hint: "Will the two arcs from the ends of the base meet to make a triangle?", explain: `In ${f(bad)}: ${x} + ${y} = ${x + y}, which is not more than ${bad[2]}. The arcs never make a triangle.` });
        },
        (r) => {
          const [start, times] = r.pick([[60, 1], [60, 2], [90, 1], [90, 2], [120, 2], [120, 3], [180, 2], [180, 3], [90, 3], [60, 3]]), a = start / 2 ** times;
          return num(a, [[start / 2, "cons-bisect"], [start / times, "cons-bisect"], [start - times, "cons-bisect"]], { prompt: `${r.name()} constructs a ${start}° angle and bisects it. ${times === 1 ? "What is each part" : `Then one of the parts is bisected again, ${times} bisections in all. What is the smallest angle`} (in degrees)?`, hint: "Each bisection halves the angle.", explain: `${start}° halved ${times} time${times > 1 ? "s" : ""} = <b>${a}°</b>.` });
        },
      ],
    ],
  });

  /* =============== 10. Symmetry =============== */
  const shapePic = (kind_, extra = "") => {
    let body;
    if (kind_ === "square") body = `<rect x="50" y="40" width="120" height="120" class="soft"/>`;
    else if (kind_ === "rectangle") body = `<rect x="30" y="55" width="160" height="90" class="soft"/>`;
    else if (kind_ === "equilateral triangle") body = poly(regular(3, 110, 120, 90));
    else if (kind_ === "isosceles triangle") body = poly([[110, 20], [160, 180], [60, 180]]);
    else if (kind_ === "scalene triangle") body = poly([[50, 30], [195, 170], [25, 170]]);
    else if (kind_ === "rhombus") body = poly([[110, 25], [160, 100], [110, 175], [60, 100]]);
    else if (kind_ === "parallelogram") body = poly([[65, 55], [205, 55], [155, 145], [15, 145]]);
    else if (kind_ === "kite") body = poly([[110, 20], [165, 75], [110, 185], [55, 75]]);
    else if (kind_ === "regular pentagon") body = poly(regular(5, 110, 105, 85));
    else body = poly(regular(6, 110, 100, 85));
    return wrap(220, 200, body + extra, kind_);
  };
  const flower = (n) => {
    let s = "";
    for (let i = 0; i < n; i++) { const a = 90 + (360 / n) * i, p = pt(100, 100, 88, a), q = pt(100, 100, 55, a + 130 / n), w = pt(100, 100, 55, a - 130 / n); s += path(`M100 100Q${q} ${p}Q${w} 100 100Z`, "soft"); }
    return wrap(200, 200, s + circ(100, 100, 9, "fill"), "flower design");
  };
  const pinwheel = (n) => {
    let s = "";
    for (let i = 0; i < n; i++) { const a = 90 + (360 / n) * i; s += poly([[100, 100], pt(100, 100, 88, a), pt(100, 100, 55, a - 180 / n)]); }
    return wrap(200, 200, s + circ(100, 100, 6, "fill"), "pinwheel design");
  };
  const SYM = [["square", 4, 4], ["rectangle", 2, 2], ["equilateral triangle", 3, 3], ["isosceles triangle", 1, 1], ["scalene triangle", 0, 1], ["rhombus", 2, 2], ["parallelogram", 0, 2], ["kite", 1, 1], ["regular pentagon", 5, 5], ["regular hexagon", 6, 6]];
  const linesQ = (r, list) => {
    const [n, l] = r.pick(list);
    const usual = n === "rectangle" || n === "rhombus" ? 4 : n === "parallelogram" ? 2 : l + 1;
    return num(l, [[usual, "sym-lines"], [l * 2, "sym-lines"], [l - 1, "sym-lines"]], { prompt: `How many lines of symmetry does this ${n} have?`, visual: shapePic(n), hint: "A line of symmetry folds the shape so both halves match exactly.", explain: `This ${n} has <b>${l}</b> line${l === 1 ? "" : "s"} of symmetry.` });
  };
  const grid = (W, H, filled, mirrorX) => {
    let s = "";
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) s += `<rect x="${4 + x * 28}" y="${4 + y * 28}" width="28" height="28" class="${filled.some((c) => c[0] === x && c[1] === y) ? "fill" : "empty"}"/>`;
    return wrap(W * 28 + 8, H * 28 + 8, s + seg([4 + mirrorX * 28, 0], [4 + mirrorX * 28, H * 28 + 8], "accent", 'style="stroke-width:5px"'), "grid with a mirror line");
  };
  skill({
    id: "symmetry", title: "Symmetry", icon: "🦋",
    learn: {
      idea: "A shape is symmetrical when one part matches another, like the two wings of a butterfly.",
      steps: ["Line symmetry: fold along the line and both halves match.", "Rotational symmetry: the shape looks the same after a turn of less than 360°.", "Order = how many times it matches in one full turn.", "A regular polygon with n sides has n lines and order n."],
      example: { q: "How many lines of symmetry does a rectangle have?", a: "2 lines. The diagonals are not lines of symmetry." },
    },
    levels: [
      [
        (r) => linesQ(r, SYM.slice(0, 8)),
        (r) => {
          const [set, good] = r.pick([["AMTUVWY", "A vertical line"], ["BCDE", "A horizontal line"], ["FGJLPR", "No line of symmetry"], ["H", "Both vertical and horizontal lines"]]), ch = r.pick([...set]);
          return mc(r, good, tg("sym-lines", ...["A vertical line", "A horizontal line", "No line of symmetry", "Both vertical and horizontal lines"].filter((x) => x !== good)), { prompt: `Think of the capital letter <b>${ch}</b>. What line symmetry does it have?`, visual: wrap(120, 110, `<text x="60" y="88" text-anchor="middle" style="font:bold 92px Arial,sans-serif">${ch}</text>`, "letter " + ch), hint: "Imagine folding it top to bottom, then side to side.", explain: `${ch} has: <b>${good.toLowerCase()}</b>.` });
        },
        (r) => {
          const lines = { square: [[[50, 40], [170, 160]], true], rectangle: [[[30, 55], [190, 145]], false], rhombus: [[[110, 10], [110, 190]], true], "isosceles triangle": [[[110, 8], [110, 195]], true], parallelogram: [[[65, 55], [155, 145]], false], kite: [[[110, 8], [110, 196]], true] };
          const n = r.pick(Object.keys(lines)), [line, good] = lines[n], correct = good ? "Yes" : "No";
          return mc(r, correct, tg("sym-lines", good ? "No" : "Yes"), { prompt: `Is the dashed line a line of symmetry of this ${n}?`, visual: shapePic(n, dash(line[0], line[1], "accent")), hint: "Would the two halves sit exactly on each other after folding?", explain: `<b>${correct}</b>. ${good ? "Folding on the dashed line matches both halves." : "The halves are the same size but do not land on each other when folded."}` });
        },
        (r) => { const n = r.int(3, 8); return num(n, [[2 * n, "sym-lines"], [n / 2, "sym-lines"], [1, "sym-lines"]], { prompt: "How many lines of symmetry does this flower design have?", visual: flower(n), hint: "Draw a line through the centre along a petal or between petals.", explain: `It has ${n} equal petals, so <b>${n}</b> lines of symmetry.` }); },
      ],
      [
        (r) => {
          const [n, , o] = r.pick(SYM.filter((s) => s[2] > 1));
          return num(o, [[1, "sym-rotation"], [o * 2, "sym-rotation"], [n === "parallelogram" ? 4 : o - 1, "sym-rotation"]], { prompt: `What is the order of rotational symmetry of this ${n}?`, visual: shapePic(n), hint: "Turn it once fully. How many times does it look the same?", explain: `This ${n} fits onto itself <b>${o}</b> times in one full turn.` });
        },
        (r) => { const n = r.int(3, 8); return num(n, [[1, "sym-rotation"], [2 * n, "sym-rotation"], [360 / n, "sym-rotation"]], { prompt: "What is the order of rotational symmetry of this pinwheel?", visual: pinwheel(n), hint: "Count the matching positions in one full turn.", explain: `It has ${n} identical blades, so the order is <b>${n}</b>.` }); },
        (r) => {
          const H = r.int(3, 4), x = r.int(0, 2), y = r.int(0, H - 1), image = 5 - x;
          const label = (c, rr) => `column ${c + 1}, row ${rr + 1}`;
          return mc(r, label(image, y), tg("sym-reflect", label(x + 3, y), label(image, (y + 1) % H), label(image === 5 ? 4 : image + 1, y), label(image === 3 ? 4 : image - 1, y)), { prompt: "The thick line is a mirror. Where is the reflection of the shaded square? (Count columns from the left and rows from the top.)", visual: grid(6, H, [[x, y]], 3), hint: "The image is the same distance from the mirror on the other side.", explain: `There ${2 - x === 1 ? "is 1 box" : `are ${2 - x} boxes`} between the square and the mirror, so its image is in <b>${label(image, y)}</b>.` });
        },
        (r) => linesQ(r, SYM),
      ],
      [
        (r) => {
          const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12]), a = 360 / n;
          return num(a, [[180 / n, "sym-rotation"], [n, "sym-rotation"], [180 - a, "shape-exterior"]], { prompt: `A rangoli has rotational symmetry of order ${n}. What is the smallest angle of turn that makes it look the same (in degrees)?`, visual: n <= 8 ? pinwheel(n) : "", hint: "A full turn is shared equally.", explain: `360° ÷ ${n} = <b>${a}°</b>.` });
        },
        (r) => {
          const left = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, r.int(4, 6)).map((i) => [i % 3, Math.floor(i / 3)]);
          const right = r.shuffle(left).slice(0, r.int(1, left.length - 2)).map(([x, y]) => [5 - x, y]), need = left.length - right.length;
          return num(need, [[left.length, "sym-reflect"], [left.length + right.length, "sym-reflect"]], { prompt: "How many <b>more</b> squares must be shaded to make the thick line a line of symmetry?", visual: grid(6, 4, [...left, ...right], 3), hint: "Reflect each shaded square and check if its image is shaded.", explain: `The ${left.length} squares on the left need ${left.length} images on the right. ${right.length} ${right.length === 1 ? "is" : "are"} already there, so shade <b>${need}</b> more.` });
        },
        (r) => {
          const [good, bad] = r.pick([["Parallelogram", ["Square", "Rectangle", "Kite", "Isosceles triangle"]], ["Letter S", ["Letter A", "Letter H", "Letter E", "Letter T"]], ["Letter Z", ["Letter H", "Letter M", "Letter D", "Letter O"]], ["Letter N", ["Letter H", "Letter Y", "Letter O", "Letter B"]]]);
          return mc(r, good, tg("sym-rotation", ...r.shuffle(bad)), { prompt: "Which one has <b>rotational symmetry but no line of symmetry</b>?", hint: "Turn it half way round, then try folding it.", explain: `<b>${good}</b> looks the same after a half turn but cannot be folded into matching halves.` });
        },
        (r) => {
          const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12]);
          return num(n, [[360 / n, "sym-rotation"], [180 / (360 / n), "sym-rotation"], [n / 2, "sym-rotation"]], { prompt: `A design matches itself after every turn of ${360 / n}°. What is its order of rotational symmetry?`, hint: "How many such turns make 360°?", explain: `360 ÷ ${360 / n} = <b>${n}</b>.` });
        },
      ],
    ],
  });

  /* =============== 11. Solids =============== */
  /** a prism seen from the front and a little to the side; hidden edges are dashed */
  const prismPic = (base, dx, dy) => {
    const n = base.length, back = base.map(([x, y]) => [x + dx, y + dy]);
    const area = base.reduce((t, p, i) => t + p[0] * base[(i + 1) % n][1] - base[(i + 1) % n][0] * p[1], 0);
    const seen = base.map((p, i) => { const q = base[(i + 1) % n]; return ((q[1] - p[1]) * dx - (q[0] - p[0]) * dy) * Math.sign(area) > 0; });
    let faces = "", hidden = "";
    base.forEach((p, i) => {
      const k = (i + 1) % n;
      if (seen[i]) faces += poly([p, base[k], back[k], back[i]]);
      else hidden += dash(back[i], back[k]);
      if (!seen[i] && !seen[(i + n - 1) % n]) hidden += dash(p, back[i]);
    });
    return faces + poly(base) + hidden;
  };
  const SOLID = {
    Cube: () => prismPic([[55, 70], [145, 70], [145, 160], [55, 160]], 40, -35),
    Cuboid: () => prismPic([[20, 85], [165, 85], [165, 150], [20, 150]], 40, -35),
    "Triangular prism": () => prismPic([[40, 165], [130, 165], [85, 90]], 70, -45),
    "Square pyramid": () => { const a = [110, 22], b = [[35, 165], [150, 165], [190, 125], [75, 125]]; return poly([b[0], b[1], a]) + poly([b[1], b[2], a]) + dash(b[0], b[3]) + dash(b[3], b[2]) + dash(b[3], a); },
    Cylinder: () => path("M55 45L55 155A55 18 0 0 0 165 155L165 45", "soft") + '<ellipse cx="110" cy="45" rx="55" ry="18" class="soft"/>',
    Cone: () => path("M55 155L110 25L165 155A55 18 0 0 1 55 155Z", "soft") + path("M55 155A55 18 0 0 1 165 155", "ink none", 'stroke-dasharray="5 4"'),
    Sphere: () => circ(110, 100, 75) + '<ellipse cx="110" cy="100" rx="75" ry="22" class="ink none" stroke-dasharray="5 4"/>',
  };
  const solidPic = (n) => wrap(220, 190, SOLID[n](), "a solid shape");
  const FEV = { Cube: [6, 12, 8], Cuboid: [6, 12, 8], "Triangular prism": [5, 9, 6], "Square pyramid": [5, 8, 5], "Triangular pyramid": [4, 6, 4], "Pentagonal prism": [7, 15, 10], "Hexagonal prism": [8, 18, 12], "Pentagonal pyramid": [6, 10, 6], "Hexagonal pyramid": [7, 12, 7] };
  const fevQ = (r, names_) => {
    const n = r.pick(names_), k = r.int(0, 2), what = ["faces", "edges", "vertices"][k], v = FEV[n][k];
    return num(v, [...FEV[n].filter((x) => x !== v).map((x) => [x, "solid-fev"]), [v - 1, "solid-fev"]], { prompt: `How many <b>${what}</b> does a ${n.toLowerCase()} have?`, visual: SOLID[n] ? solidPic(n) : "", hint: "Faces are flat surfaces, edges are where faces meet, vertices are corners. Do not forget the hidden ones.", explain: `A ${n.toLowerCase()} has ${FEV[n][0]} faces, ${FEV[n][1]} edges and ${FEV[n][2]} vertices. Answer: <b>${v}</b>.` });
  };
  const sq = (x, y, s, label = "") => `<rect x="${x}" y="${y}" width="${s}" height="${s}" class="soft"/>` + (label !== "" ? T([x + s / 2, y + s / 2], label) : "");
  const CROSS = [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]];
  const NETS = {
    Cube: () => wrap(140, 180, CROSS.map(([x, y]) => sq(10 + x * 40, 10 + y * 40, 40)).join(""), "a net"),
    "Square pyramid": () => wrap(220, 220, sq(80, 80, 60) + poly([[80, 80], [140, 80], [110, 15]]) + poly([[140, 80], [140, 140], [205, 110]]) + poly([[140, 140], [80, 140], [110, 205]]) + poly([[80, 140], [80, 80], [15, 110]]), "a net"),
    Cylinder: () => wrap(230, 185, '<rect x="30" y="55" width="170" height="70" class="soft"/>' + circ(115, 28, 27) + circ(115, 152, 27), "a net"),
    Cone: () => wrap(220, 215, path("M110 15L30 115A128 128 0 0 0 190 115Z", "soft") + circ(110, 175, 31), "a net"),
    "Triangular prism": () => wrap(205, 210, [0, 1, 2].map((i) => `<rect x="${20 + i * 55}" y="60" width="55" height="90" class="soft"/>`).join("") + poly([[75, 60], [130, 60], [102.5, 12.4]]) + poly([[75, 150], [130, 150], [102.5, 197.6]]), "a net"),
    "Triangular pyramid": () => wrap(200, 185, poly([[20, 170], [180, 170], [100, 31.4]]) + seg([60, 100.7], [140, 100.7]) + seg([60, 100.7], [100, 170]) + seg([140, 100.7], [100, 170]), "a net"),
  };
  skill({
    id: "solids-3d", title: "3-D Solids", icon: "🧊",
    learn: {
      idea: "Solids have length, breadth and height, so you can pick them up and hold them.",
      steps: ["Faces are flat surfaces, edges are lines where faces meet, vertices are corners.", "A net is a flat shape that folds into a solid.", "For solids with flat faces and no holes, F + V − E = 2 (Euler's formula)."],
      example: { q: "A cube has 6 faces and 8 vertices. How many edges?", a: "6 + 8 − E = 2, so E = 12." },
    },
    levels: [
      [
        (r) => { const n = r.pick(Object.keys(SOLID)); return mc(r, n, tg("solid-names", ...r.shuffle(Object.keys(SOLID).filter((k) => k !== n && !(n === "Cube" && k === "Cuboid")))), { prompt: "Name this solid. (Choose the most exact name.)", visual: solidPic(n), hint: "Look at the shape of its faces. Are any surfaces curved?", explain: `This is a <b>${n.toLowerCase()}</b>.` }); },
        (r) => {
          const [o, n] = r.pick([["a dice", "Cube"], ["a brick", "Cuboid"], ["a cricket ball", "Sphere"], ["a water pipe", "Cylinder"], ["a birthday cap", "Cone"], ["a matchbox", "Cuboid"], ["a round tin of ghee", "Cylinder"], ["a laddoo", "Sphere"], ["an ice-cream cone", "Cone"], ["a sugar cube", "Cube"]]);
          return mc(r, n, tg("solid-names", ...r.shuffle(["Cube", "Cuboid", "Sphere", "Cylinder", "Cone"].filter((x) => x !== n && !(n === "Cube" && x === "Cuboid")))), { prompt: `Which solid is <b>${o}</b> shaped like?`, hint: "Does it roll? Does it have corners?", explain: `It is shaped like a <b>${n.toLowerCase()}</b>.` });
        },
        (r) => fevQ(r, ["Cube", "Cuboid", "Square pyramid", "Triangular prism"]),
      ],
      [
        (r) => fevQ(r, Object.keys(FEV)),
        (r) => { const n = r.pick(Object.keys(NETS)); return mc(r, n, tg("solid-net", ...r.shuffle(Object.keys(NETS).filter((k) => k !== n))), { prompt: "Which solid can you make by folding this net?", visual: NETS[n](), hint: "Which shapes are in the net, and how many of each?", explain: `This net folds into a <b>${n.toLowerCase()}</b>.` }); },
        (r) => {
          const vals = r.shuffle([1, 2, 3, 4, 5, 6]), [i, j] = r.shuffle(r.pick([[0, 4], [1, 3], [2, 5]]));
          return mc(r, vals[j], tg("solid-net", ...r.shuffle(vals.filter((v) => v !== vals[j] && v !== vals[i]))), { prompt: `This net is folded into a cube. Which number is on the face <b>opposite ${vals[i]}</b>?`, visual: wrap(152, 196, CROSS.map(([x, y], k) => sq(10 + x * 44, 10 + y * 44, 44, vals[k])).join(""), "a cube net with numbers"), hint: "Opposite faces never touch along an edge. In a straight row, skip one square.", explain: `When folded, ${vals[i]} and <b>${vals[j]}</b> face each other.` });
        },
      ],
      [
        (r) => {
          const n = r.int(3, 12), prism = r.bool(), F = prism ? n + 2 : n + 1, Vx = prism ? 2 * n : n + 1, E = prism ? 3 * n : 2 * n;
          const k = r.int(0, 2), given = [["faces", F], ["edges", E], ["vertices", Vx]], ask = given[k], rest = given.filter((_, i) => i !== k);
          return num(ask[1], [[k === 1 ? F + Vx + 2 : k === 0 ? E - Vx : E - F, "solid-euler"], [ask[1] + 2, "solid-euler"], [ask[1] - 2, "solid-euler"]], { prompt: `A solid with flat faces has ${rest[0][1]} ${rest[0][0]} and ${rest[1][1]} ${rest[1][0]}. How many ${ask[0]} does it have?`, hint: "Use F + V − E = 2.", explain: `F + V − E = 2 gives ${ask[0]} = <b>${ask[1]}</b>. Check: ${F} + ${Vx} − ${E} = 2.` });
        },
        (r) => {
          const n = r.int(5, 12), prism = r.bool(), what = r.pick(["edges", "vertices", "faces"]);
          const P = { faces: n + 2, edges: 3 * n, vertices: 2 * n }, Y = { faces: n + 1, edges: 2 * n, vertices: n + 1 }, v = (prism ? P : Y)[what];
          return num(v, [[(prism ? Y : P)[what], "solid-fev"], [n, "solid-fev"]], { prompt: `A ${prism ? "prism" : "pyramid"} has a base with <b>${n} sides</b>. How many ${what} does it have?`, hint: prism ? "A prism has two identical bases joined by rectangles." : "A pyramid has one base and a point on top.", explain: `For a ${prism ? "prism" : "pyramid"} with ${an(n)} ${n}-sided base: ${what} = <b>${v}</b>.` });
        },
        (r) => {
          const [solid, view, good, bad] = r.pick([
            ["Cylinder", "top", "A circle", ["A rectangle", "A triangle", "A square"]],
            ["Cylinder", "front", "A rectangle", ["A circle", "A triangle", "A circle with a dot at the centre"]],
            ["Cone", "front", "A triangle", ["A circle", "A rectangle", "A circle with a dot at the centre"]],
            ["Cone", "top", "A circle with a dot at the centre", ["A triangle", "A rectangle", "A square with both diagonals"]],
            ["Square pyramid", "top", "A square with both diagonals", ["A triangle", "A circle", "A rectangle"]],
            ["Square pyramid", "front", "A triangle", ["A square with both diagonals", "A rectangle", "A circle"]],
            ["Sphere", "top", "A circle", ["A square", "A triangle", "A rectangle"]],
            ["Cube", "top", "A square", ["A circle", "A triangle", "A square with both diagonals"]],
          ]);
          return mc(r, good, tg("solid-view", ...r.shuffle(bad)), { prompt: `A ${solid.toLowerCase()} stands on a table. What is its <b>${view} view</b>?`, visual: solidPic(solid), hint: view === "top" ? "Imagine looking straight down on it." : "Imagine your eyes level with it, looking straight ahead.", explain: `The ${view} view is <b>${good.toLowerCase()}</b>.` });
        },
      ],
    ],
  });

  /* =============== 12. Pythagoras =============== */
  const TR = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26], [20, 21, 29], [9, 40, 41]];
  /** right triangle with base a and height b; labels for base, height, hypotenuse */
  const rt = (a, b, la, lb, lc, note = "") => {
    const k = Math.min(190 / a, 150 / b), w = a * k, h = b * k, x = (340 - w) / 2;
    const P = [x, 25 + h], Q = [x + w, 25 + h], R = [x, 25], g = centroid([P, Q, R]);
    return wrap(340, r2(h + 60), poly([P, Q, R]) + rightMark(P, Q, R) + sideLabel(P, Q, g, la) + sideLabel(R, P, g, lb) + sideLabel(Q, R, g, lc) + (note ? txt(170, 14, note) : ""), "right angled triangle");
  };
  const hyp = (r, list, unit = "cm") => {
    const [a, b, c] = r.pick(list), sw = r.bool(), x = sw ? b : a, y = sw ? a : b;
    return num(c, [[a + b, "pyth-add-sides"], [c * c, "pyth-root"], [b - a, "pyth-add-sides"]], { prompt: `Find the hypotenuse (in ${unit}).`, visual: rt(x, y, `${x} ${unit}`, `${y} ${unit}`, "?"), hint: "c² = a² + b²", explain: `c² = ${x}² + ${y}² = ${x * x} + ${y * y} = ${c * c}. So c = <b>${c} ${unit}</b>.` });
  };
  const leg = (r, list) => {
    const [a, b, c] = r.pick(list), sw = r.bool(), x = sw ? b : a, y = sw ? a : b;
    return num(y, [[c - x, "pyth-add-sides"], [c * c - x * x, "pyth-root"], [c + x, "pyth-hyp"]], { prompt: "Find the missing side (in cm).", visual: rt(x, y, `${x} cm`, "?", `${c} cm`), hint: "The longest side is given. Subtract the squares.", explain: `?² = ${c}² − ${x}² = ${c * c} − ${x * x} = ${y * y}, so ? = <b>${y} cm</b>.` });
  };
  skill({
    id: "pythagoras", title: "Baudhayana–Pythagoras Theorem", icon: "📏",
    learn: {
      idea: "In a right-angled triangle, the square on the longest side equals the other two squares added together.",
      steps: ["The hypotenuse is the longest side, opposite the right angle.", "hypotenuse² = base² + height²", "To find a shorter side, subtract: leg² = hypotenuse² − other leg²."],
      example: { q: "The legs are 3 cm and 4 cm. Find the hypotenuse.", a: "3² + 4² = 9 + 16 = 25, so the hypotenuse is 5 cm." },
    },
    levels: [
      [
        (r) => hyp(r, TR.slice(0, 5)),
        (r) => {
          const a = r.int(3, 12), b = r.int(3, 12);
          return num(a * a + b * b, [[(a + b) ** 2, "pyth-add-sides"], [2 * a + 2 * b, "pyth-add-sides"], [a * b, "pyth-add-sides"]], { prompt: `Squares are drawn on the two shorter sides (${a} cm and ${b} cm) of a right triangle. What is the area of the square on the hypotenuse (in cm²)?`, visual: rt(a, b, `${a} cm`, `${b} cm`, ""), hint: "Add the areas of the two smaller squares.", explain: `${a}² + ${b}² = ${a * a} + ${b * b} = <b>${a * a + b * b} cm²</b>.` });
        },
        (r) => {
          const L = r.sample(["P", "Q", "R", "X", "Y", "Z", "M", "N", "K"], 3), at = r.int(0, 2), sides = [L[0] + L[1], L[1] + L[2], L[0] + L[2]];
          const good = sides.find((s) => !s.includes(L[at]));
          return mc(r, good, tg("pyth-hyp", ...sides.filter((s) => s !== good)), { prompt: `Triangle ${L.join("")} has a right angle at <b>${L[at]}</b>. Which side is the hypotenuse?`, hint: "It is opposite the right angle.", explain: `The side that does not touch ${L[at]} is <b>${good}</b>.` });
        },
      ],
      [
        (r) => leg(r, TR.slice(0, 8)),
        (r) => hyp(r, TR),
        (r) => {
          const t = r.pick(TR.slice(0, 8)), bad = (k) => { const x = r.pick(TR.slice(0, 8)); return [x[0], x[1], x[2] + k]; };
          const f = (s) => s.join(", ");
          return mc(r, f(t), tg("pyth-check", f(bad(1)), f(bad(2)), f([t[0] + 1, t[1] + 1, t[2] + 1])), { prompt: "Which set of side lengths (in cm) makes a <b>right-angled</b> triangle?", hint: "Check whether the two smaller squares add up to the biggest square.", explain: `${t[0]}² + ${t[1]}² = ${t[0] ** 2 + t[1] ** 2} = ${t[2]}², so <b>${f(t)}</b> is right-angled.` });
        },
        (r) => {
          const [a, b, c] = r.pick(TR.slice(0, 7)), who = r.name();
          return num(c, [[a + b, "pyth-add-sides"], [c * c, "pyth-root"]], { prompt: `${who} walks ${a} m east from school and then ${b} m north. How far is ${who} from school in a straight line (in m)?`, visual: rt(a, b, `${a} m`, `${b} m`, "?"), hint: "East and north are at right angles.", explain: `√(${a}² + ${b}²) = √${c * c} = <b>${c} m</b>.` });
        },
      ],
      [
        (r) => {
          const [a, b, c] = r.pick(TR.slice(0, 8));
          return num(b, [[c - a, "pyth-add-sides"], [b * b, "pyth-root"]], { prompt: `A ${c} m ladder leans on a wall. Its foot is ${a} m from the wall. How high up the wall does it reach (in m)?`, visual: rt(a, b, `${a} m`, "?", `${c} m`), hint: "The ladder is the hypotenuse.", explain: `height² = ${c}² − ${a}² = ${c * c - a * a}, so height = <b>${b} m</b>.` });
        },
        (r) => {
          const [a, b, c] = r.pick(TR.slice(0, 7));
          return num(b + c, [[c, "geo-composite"], [a + b, "pyth-add-sides"], [c - b, "geo-composite"]], { prompt: `A bamboo pole breaks ${b} m above the ground. Its top touches the ground ${a} m from the foot, still attached at the break. How tall was the pole (in m)?`, visual: rt(a, b, `${a} m`, `${b} m`, "broken part"), hint: "Find the broken part, then add the standing part.", explain: `Broken part = √(${a}² + ${b}²) = ${c} m. Height = ${b} + ${c} = <b>${b + c} m</b>.` });
        },
        (r) => {
          const [a, b, c] = r.pick(TR.slice(0, 8));
          return num(4 * c, [[c, "geo-cost-rounds"], [4 * (a + b), "pyth-add-sides"], [2 * (a + b), "geo-half-perimeter"]], { prompt: `The diagonals of a rhombus are ${2 * a} cm and ${2 * b} cm. Find its <b>perimeter</b> (in cm).`, hint: "The diagonals cut each other in half at right angles.", explain: `The half-diagonals are ${a} cm and ${b} cm, so side = √(${a * a} + ${b * b}) = ${c} cm. Perimeter = 4 × ${c} = <b>${4 * c} cm</b>.` });
        },
        (r) => {
          const [a, b, c] = r.pick(TR.slice(0, 7)), A = a * b;
          return num(A, [[a * c, "pyth-hyp"], [(a * b) / 2, "geo-half"], [2 * (a + b), "geo-area-perimeter"]], { prompt: `A rectangle has one side ${a} cm and diagonal ${c} cm. Find its area (in cm²).`, visual: rectPic(b, a, "?", `${a} cm`, (x, y, w, h) => seg([x, y + h], [x + w, y]) + T([x + w / 2 - 22, y + h / 2 - 10], `${c} cm`)), hint: "First find the other side.", explain: `Other side = √(${c}² − ${a}²) = ${b} cm. Area = ${a} × ${b} = <b>${A} cm²</b>.` });
        },
      ],
    ],
  });

  /* =============== 13. Perimeter =============== */
  const rectDims = (r, a = 3, b = 15) => { const l = r.int(a + 2, b); return [l, r.int(2, l - 1)]; };
  const rectPerim = (r) => {
    const [l, w] = rectDims(r), P = 2 * (l + w);
    return num(P, [[l + w, "geo-half-perimeter"], [l * w, "geo-area-perimeter"], [2 * l + w, "geo-half-perimeter"]], { prompt: "Find the perimeter of this rectangle (in m).", visual: rectPic(l, w, l + " m", w + " m"), hint: "Go all the way around: four sides.", explain: `2 × (${l} + ${w}) = <b>${P} m</b>.` });
  };
  const gridPerim = (r, n, max) => {
    const hs = Array.from({ length: n }, () => r.int(1, max)), P = colPerim(hs), A = hs.reduce((s, h) => s + h, 0);
    return num(P, [[A, "geo-area-perimeter"], [4 * n, "geo-half-perimeter"], [P - n, "geo-half-perimeter"]], { prompt: "Each small square has side 1 cm. Find the perimeter of the shape (in cm).", visual: cells(columns(hs)), hint: "Count only the edges on the outside boundary.", explain: `Count every outside edge: ${n} on the bottom, ${n} on the top and ${P - 2 * n} upright ones give <b>${P} cm</b>.` });
  };
  skill({
    id: "perimeter", title: "Perimeter", icon: "🔲",
    learn: {
      idea: "Perimeter is the total distance around the outside of a shape.",
      steps: ["Add the lengths of all the sides.", "Rectangle: 2 × (length + breadth). Square: 4 × side.", "Keep all lengths in the same unit."],
      example: { q: "Find the perimeter of a 5 m by 3 m rectangle.", a: "2 × (5 + 3) = 16 m." },
    },
    levels: [
      [
        rectPerim,
        (r) => { const s = r.int(5, 40); return num(4 * s, [[s * s, "geo-area-perimeter"], [2 * s, "geo-half-perimeter"]], { prompt: `A square photo frame has side ${s} cm. Find its perimeter (in cm).`, visual: rectPic(1, 1, s + " cm", s + " cm"), hint: "A square has 4 equal sides.", explain: `4 × ${s} = <b>${4 * s} cm</b>.` }); },
        (r) => { const a = r.int(5, 12), b = r.int(5, 12), c = r.int(Math.abs(a - b) + 3, a + b - 2); return num(a + b + c, [[a + b, "geo-half-perimeter"], [(a * b) / 2, "geo-area-perimeter"]], { prompt: "Find the perimeter of this triangle (in cm).", visual: triPic(triS(b, c, a), { sides: [a + " cm", b + " cm", c + " cm"] }), hint: "Add all three sides.", explain: `${a} + ${b} + ${c} = <b>${a + b + c} cm</b>.` }); },
        (r) => gridPerim(r, r.int(3, 4), 3),
      ],
      [
        (r) => {
          const [l, w] = rectDims(r), P = 2 * (l + w);
          return num(w, [[P - l, "geo-missing-side"], [P - 2 * l, "geo-missing-side"], [r2(P / l), "geo-area-perimeter"]], { prompt: `The perimeter of a rectangle is ${P} cm and its length is ${l} cm. Find its breadth (in cm).`, visual: rectPic(l, w, l + " cm", "?"), hint: "Half the perimeter is length + breadth.", explain: `${P} ÷ 2 = ${l + w}. Breadth = ${l + w} − ${l} = <b>${w} cm</b>.` });
        },
        (r) => {
          const l = r.int(20, 60), w = r.int(10, 19), rate = r.int(3, 12) * 5, P = 2 * (l + w);
          return num(P * rate, [[(l + w) * rate, "geo-half-perimeter"], [l * w * rate, "geo-area-perimeter"], [P, "geo-cost-rounds"]], { prompt: `A farmer fences ${an(l)} ${l} m by ${w} m field. Fencing costs ₹${rate} per metre. Find the total cost (in ₹).`, visual: rectPic(l, w, l + " m", w + " m"), hint: "First find how many metres of fence are needed.", explain: `Perimeter = 2 × (${l} + ${w}) = ${P} m. Cost = ${P} × ${rate} = <b>₹${inr(P * rate)}</b>.` });
        },
        (r) => {
          const n = r.pick([5, 6, 8]), s = r.int(3, 15);
          return num(n * s, [[(n - 1) * s, "geo-half-perimeter"], [4 * s, "shape-names"], [n + s, "geo-half-perimeter"]], { prompt: `Find the perimeter of a regular ${POLY[n].toLowerCase()} with each side ${s} cm (in cm).`, visual: polyPic(n), hint: "All sides are equal.", explain: `${n} × ${s} = <b>${n * s} cm</b>.` });
        },
        (r) => {
          const W = r.int(8, 14), H = r.int(6, 10), w = r.int(3, W - 4), h = r.int(2, H - 3), P = 2 * (W + H);
          return num(P, [[W + H + (W - w) + (H - h), "geo-half-perimeter"], [W * H - w * h, "geo-area-perimeter"], [P - w - h, "geo-composite"]], { prompt: "Find the perimeter of this L-shaped plot (in m).", visual: lPic(W, H, w, h, [W + " m", H + " m", W - w + " m", H - h + " m", h + " m", w + " m"]), hint: "Add all six sides.", explain: `${W} + ${H} + ${W - w} + ${h} + ${w} + ${H - h} = <b>${P} m</b>.` });
        },
      ],
      [
        (r) => {
          const l = r.int(10, 25) * 10, w = r.int(5, 9) * 10, n = r.int(2, 6), P = 2 * (l + w), d = (P * n) / 1000;
          return num(d, [[P * n, "geo-units"], [P / 1000, "geo-cost-rounds"], [((l + w) * n) / 1000, "geo-half-perimeter"]], { prompt: `${r.name()} runs ${n} rounds of ${an(l)} ${l} m by ${w} m park. How far is that <b>in kilometres</b>?`, hint: "One round is the perimeter. 1 km = 1000 m.", explain: `One round = ${P} m. ${n} rounds = ${P * n} m = <b>${d} km</b>.` });
        },
        (r) => {
          const s = r.int(6, 20) * 2, l = r.int(s + 1, 2 * s - 2), w = 2 * s - l;
          return num(w, [[4 * s - l, "geo-missing-side"], [r2((s * s) / l), "geo-area-perimeter"], [l - s, "geo-missing-side"]], { prompt: `A wire bent into a square of side ${s} cm is straightened and bent into a rectangle of length ${l} cm. Find the breadth of the rectangle (in cm).`, hint: "The length of the wire stays the same.", explain: `Wire = 4 × ${s} = ${4 * s} cm. Breadth = ${4 * s} ÷ 2 − ${l} = <b>${w} cm</b>.` });
        },
        (r) => {
          const w = r.int(4, 20), k = r.pick([2, 3]), P = 2 * w * (k + 1);
          return num(k * w, [[w, "geo-missing-side"], [P / 2 - k, "geo-missing-side"], [r2(P / k), "geo-half-perimeter"]], { prompt: `A hall is ${k === 2 ? "twice" : "three times"} as long as it is wide. Its perimeter is ${P} m. Find its length (in m).`, visual: rectPic(k, 1, "length", "width"), hint: "Let the width be w. Then write the perimeter using w.", explain: `2 × (${k}w + w) = ${P}, so w = ${w}. Length = ${k} × ${w} = <b>${k * w} m</b>.` });
        },
        (r) => gridPerim(r, r.int(5, 6), 4),
        (r) => {
          const l = r.int(8, 16), w = r.int(5, l - 1), c = r.int(2, 3), P = 2 * (l + w);
          const cut = (x, y, W, H) => { const u = (c * W) / l, v = (c * H) / w; return `<rect x="${r2(x + W - u)}" y="${y}" width="${r2(u)}" height="${r2(v)}" class="empty" stroke-dasharray="4 3"/>` + T([x + W - u / 2, y + v + 12], "cut"); };
          return num(P, [[P - 4 * c, "geo-composite"], [P - 2 * c, "geo-composite"], [l * w - c * c, "geo-area-perimeter"]], { prompt: `A square of side ${c} cm is cut from one corner of ${an(l)} ${l} cm by ${w} cm card. Find the perimeter of the remaining card (in cm).`, visual: rectPic(l, w, l + " cm", w + " cm", cut), hint: "Compare the two new edges with the two edges that were removed.", explain: `The two new edges are as long as the two removed ones, so the perimeter stays 2 × (${l} + ${w}) = <b>${P} cm</b>.` });
        },
      ],
    ],
  });

  /* =============== 14. Area of rectangles =============== */
  const rectArea = (r) => {
    const [l, w] = rectDims(r), A = l * w;
    return num(A, [[2 * (l + w), "geo-area-perimeter"], [l + w, "geo-area-perimeter"]], { prompt: "Find the area of this rectangle (in m²).", visual: rectPic(l, w, l + " m", w + " m"), hint: "Area = length × breadth.", explain: `${l} × ${w} = <b>${A} m²</b>.` });
  };
  skill({
    id: "area-rect", title: "Area of Rectangles", icon: "🟩",
    learn: {
      idea: "Area tells how many unit squares are needed to cover a shape completely.",
      steps: ["Rectangle area = length × breadth.", "Square area = side × side.", "Area is written in square units like cm² or m²."],
      example: { q: "Find the area of a 6 m by 4 m room.", a: "6 × 4 = 24 m²." },
    },
    levels: [
      [
        rectArea,
        (r) => { const hs = Array.from({ length: r.int(3, 5) }, () => r.int(1, 3)), A = hs.reduce((s, h) => s + h, 0); return num(A, [[colPerim(hs), "geo-area-perimeter"]], { prompt: "Each small square is 1 cm². Find the area of the shape (in cm²).", visual: cells(columns(hs)), hint: "Count the squares inside.", explain: `Column by column there are ${hs.join(" + ")} = ${A} squares, so the area is <b>${A} cm²</b>.` }); },
        (r) => { const l = r.int(2, 6), w = r.int(2, 3), A = l * w; return { type: "shade", parts: 24, answer: A, tag: "geo-area-perimeter", prompt: `A rug is ${l} m long and ${w} m wide. Each box is 1 m². Shade as many boxes as the rug covers.`, hint: `Think of ${w} rows with ${l} boxes each.`, explain: `${l} × ${w} = <b>${A} boxes</b>.` }; },
        (r) => { const s = r.int(5, 30); return num(s * s, [[4 * s, "geo-area-perimeter"], [2 * s, "geo-area-perimeter"]], { prompt: `A square handkerchief has side ${s} cm. Find its area (in cm²).`, visual: rectPic(1, 1, s + " cm", s + " cm"), hint: "side × side", explain: `${s} × ${s} = <b>${s * s} cm²</b>.` }); },
      ],
      [
        (r) => {
          const [l, w] = rectDims(r, 4, 20);
          return num(w, [[l * w - l, "geo-missing-side"], [(l * w) / 2 - l, "geo-area-perimeter"]], { prompt: `A rectangular garden has area ${l * w} m² and length ${l} m. Find its breadth (in m).`, visual: rectPic(l, w, l + " m", "?"), hint: "Divide the area by the length.", explain: `${l * w} ÷ ${l} = <b>${w} m</b>.` });
        },
        (r) => {
          const l = r.int(6, 15), w = r.int(3, 5), rate = r.int(4, 20) * 10, A = l * w;
          return num(A * rate, [[2 * (l + w) * rate, "geo-area-perimeter"], [A, "geo-cost-rounds"]], { prompt: `Flooring ${an(l)} ${l} m by ${w} m room costs ₹${rate} per m². Find the total cost (in ₹).`, visual: rectPic(l, w, l + " m", w + " m"), hint: "Find the area first.", explain: `Area = ${A} m². Cost = ${A} × ${rate} = <b>₹${inr(A * rate)}</b>.` });
        },
        (r) => {
          const s = r.int(4, 12), a = r.int(2, s - 1), b = 2 * s - a;
          return mc(r, "The square", tg("geo-area-perimeter", "The rectangle", "Both have the same area", "Area cannot be found"), { prompt: `A square of side ${s} m and ${an(b)} ${b} m by ${a} m rectangle have the <b>same perimeter</b>. Which has the bigger area?`, hint: "Work out both areas.", explain: `Square: ${s * s} m². Rectangle: ${a * b} m². <b>The square</b> is bigger.` });
        },
        rectArea,
      ],
      [
        (r) => {
          const W = r.int(8, 14), H = r.int(6, 10), w = r.int(3, W - 4), h = r.int(2, H - 3), A = W * H - w * h;
          return num(A, [[W * H, "geo-composite"], [W * H + w * h, "geo-composite"], [2 * (W + H), "geo-area-perimeter"]], { prompt: "Find the area of this L-shaped floor (in m²).", visual: lPic(W, H, w, h, [W + " m", H + " m", W - w + " m", H - h + " m", h + " m", w + " m"]), hint: "Big rectangle minus the missing corner, or split it into two rectangles.", explain: `${W} × ${H} − ${w} × ${h} = ${W * H} − ${w * h} = <b>${A} m²</b>.` });
        },
        (r) => {
          const l = r.int(10, 30), w = r.int(6, l - 2), p = r.int(1, 3), A = (l + 2 * p) * (w + 2 * p) - l * w;
          const k = Math.min(200 / (l + 2 * p), 140 / (w + 2 * p)), W = (l + 2 * p) * k, H = (w + 2 * p) * k;
          const band = Math.max(8, p * k);
          const s = `<rect x="55" y="10" width="${r2(W)}" height="${r2(H)}" class="fill"/><rect x="${r2(55 + band)}" y="${r2(10 + band)}" width="${r2(W - 2 * band)}" height="${r2(H - 2 * band)}" class="empty"/>` + T([55 + W / 2, 10 + H / 2 - 8], "garden") + T([55 + W / 2, 10 + H / 2 + 12], `${l} m × ${w} m`) + T([55 + W / 2, H + 26], `path ${p} m wide`);
          return num(A, [[(l + p) * (w + p) - l * w, "geo-composite"], [(l + 2 * p) * (w + 2 * p), "geo-composite"], [2 * (l + w) * p, "geo-composite"]], { prompt: `A path ${p} m wide runs all around <b>outside</b> ${an(l)} ${l} m by ${w} m garden. Find the area of the path (in m²).`, visual: wrap(r2(W + 110), r2(H + 45), s, "garden with path"), hint: "Outer rectangle minus inner rectangle.", explain: `Outer = ${l + 2 * p} × ${w + 2 * p} = ${(l + 2 * p) * (w + 2 * p)}. Inner = ${l * w}. Path = <b>${A} m²</b>.` });
        },
        (r) => {
          const l = r.int(3, 8), w = r.int(2, 5), t = r.pick([20, 25, 50]), n = (l * w * 10000) / (t * t);
          return num(n, [[r2((l * w * 100) / (t * t)), "geo-units"], [(l * w * 100) / t, "geo-units"], [l * w, "geo-cost-rounds"]], { prompt: `How many square tiles of side ${t} cm are needed to cover ${an(l)} ${l} m by ${w} m floor?`, hint: "Change metres to centimetres first.", explain: `Floor = ${l * 100} cm × ${w * 100} cm. Along the length: ${(l * 100) / t} tiles. Along the breadth: ${(w * 100) / t}. Total = <b>${inr(n)}</b> tiles.` });
        },
        (r) => {
          const a = r.int(2, 25);
          return num(a * 10000, [[a * 100, "geo-units"], [a * 1000, "geo-units"]], { prompt: `A wall has an area of ${a} m². Write this area in cm².`, hint: "1 m = 100 cm, in both directions.", explain: `1 m² = 100 × 100 = 10,000 cm². So ${a} m² = <b>${inr(a * 10000)} cm²</b>.` });
        },
      ],
    ],
  });

  /* =============== 15. Area of other shapes =============== */
  /** triangle or parallelogram with dashed height, drawn to scale */
  const basePic = (kind_, b, h, bl, hl, slant) => {
    // the slant side, when labelled, fixes the lean of the parallelogram
    const lean = slant ? Math.sqrt(slant * slant - h * h) : b * 0.3;
    const k = Math.min(200 / (b + lean), 130 / h), W = b * k, H = h * k, sh = lean * k, x = (340 - W - (kind_ === "tri" ? 0 : sh)) / 2 + 10, y = 20 + H;
    const A = [x, y], B = [x + W, y], C = [x + sh, 20], D = [x + W + sh, 20], foot = [x + sh, y];
    let s = poly(kind_ === "tri" ? [A, B, C] : [A, B, D, C]) + dash(C, foot, "accent") + rightMark(foot, B, C, 9) + T([x + W / 2, y + 16], bl) + T([x + sh + 24, 20 + H / 2], hl);
    if (slant) s += sideLabel(A, C, B, slant + " cm");
    return wrap(360, r2(H + 50), s, kind_ === "tri" ? "triangle with its height" : "parallelogram with its height");
  };
  const trapPic = (a, b, h, la, lb, lh) => {
    const k = Math.min(200 / b, 130 / h), B = b * k, A = a * k, H = h * k, x = (320 - B) / 2, off = (B - A) * 0.4;
    const p = [[x, 30 + H], [x + B, 30 + H], [x + off + A, 30], [x + off, 30]], foot = [x + off, 30 + H];
    return wrap(320, r2(H + 60), poly(p) + dash(p[3], foot, "accent") + rightMark(foot, p[1], p[3], 9) + T([x + off + A / 2, 16], la) + T([x + B / 2, H + 46], lb) + T([x + off + 24, 30 + H / 2], lh), "trapezium");
  };
  const triArea = (r) => {
    const b = r.int(5, 16), h = r.int(2, 6) * 2, A = (b * h) / 2;
    return num(A, [[b * h, "geo-half"], [b + h, "geo-area-perimeter"]], { prompt: "Find the area of this triangle (in cm²).", visual: basePic("tri", b, h, b + " cm", h + " cm"), hint: "Half of base × height.", explain: `½ × ${b} × ${h} = <b>${A} cm²</b>.` });
  };
  const pArea = (r) => {
    const b = r.int(8, 15), h = r.int(4, 8), sl = h + r.int(1, 2);
    return num(b * h, [[b * sl, "geo-slant"], [(b * h) / 2, "geo-half"], [2 * (b + sl), "geo-area-perimeter"]], { prompt: "Find the area of this parallelogram (in cm²).", visual: basePic("par", b, h, b + " cm", h + " cm", sl), hint: "Use the height that makes a right angle with the base.", explain: `Area = base × height = ${b} × ${h} = <b>${b * h} cm²</b>. The slant side ${sl} cm is not needed.` });
  };
  skill({
    id: "area-shapes", title: "Area of Triangles and Quadrilaterals", icon: "🔶",
    learn: {
      idea: "Many shapes can be cut and rearranged into rectangles, which makes their area easy to find.",
      steps: ["Parallelogram: base × height.", "Triangle: ½ × base × height.", "Trapezium: ½ × (sum of parallel sides) × height.", "Rhombus: ½ × d₁ × d₂."],
      example: { q: "Triangle with base 8 cm and height 5 cm.", a: "½ × 8 × 5 = 20 cm²." },
    },
    levels: [
      [
        triArea,
        pArea,
        (r) => { const b = r.int(5, 20), h = r.int(2, 6) * 2; return num((b * h) / 2, [[b * h, "geo-half"], [b + h, "geo-area-perimeter"]], { prompt: `A triangular flag has base ${b} cm and height ${h} cm. Find the area of cloth needed (in cm²).`, hint: "A triangle is half of a rectangle.", explain: `½ × ${b} × ${h} = <b>${(b * h) / 2} cm²</b>.` }); },
      ],
      [
        (r) => {
          const a = r.int(4, 9), b = a + r.int(3, 8), h = r.int(2, 5) * 2, A = ((a + b) * h) / 2;
          return num(A, [[(a + b) * h, "geo-half"], [a * b, "geo-composite"], [b * h, "geo-composite"]], { prompt: "Find the area of this trapezium (in m²).", visual: trapPic(a, b, h, a + " m", b + " m", h + " m"), hint: "Average of the parallel sides × height.", explain: `½ × (${a} + ${b}) × ${h} = <b>${A} m²</b>.` });
        },
        (r) => {
          const p = r.int(3, 8) * 2, q = r.int(4, 12), A = (p * q) / 2;
          const k = Math.min(220 / p, 150 / q), w = (p * k) / 2, h = (q * k) / 2, P = [[160 - w, 100], [160, 100 - h], [160 + w, 100], [160, 100 + h]];
          return num(A, [[p * q, "geo-half"], [p + q, "geo-area-perimeter"]], { prompt: `A rhombus-shaped kite has diagonals ${p} cm and ${q} cm. Find its area (in cm²).`, visual: wrap(320, 200, poly(P) + dash(P[0], P[2], "accent") + dash(P[1], P[3], "accent") + rightMark([160, 100], P[2], P[1], 9), "rhombus with diagonals"), hint: "Half the product of the diagonals.", explain: `½ × ${p} × ${q} = <b>${A} cm²</b>.` });
        },
        (r) => {
          const b = r.int(5, 15), h = r.int(2, 7) * 2, A = (b * h) / 2;
          return num(h, [[h / 2, "geo-half"], [A - b, "geo-missing-side"]], { prompt: `A triangle has area ${A} cm² and base ${b} cm. Find its height (in cm).`, visual: basePic("tri", b, h, b + " cm", "?"), hint: "Area = ½ × base × height. Work backwards.", explain: `height = 2 × ${A} ÷ ${b} = <b>${h} cm</b>.` });
        },
        pArea,
      ],
      [
        (r) => {
          const b = r.int(6, 14), h = r.int(4, 9), t = r.int(2, 4) * 2, A = b * h + (b * t) / 2;
          const k = Math.min(200 / b, 180 / (h + t)), W = b * k, x = (320 - W) / 2, mid = 10 + t * k, bot = mid + h * k;
          const s = poly([[x, bot], [x + W, bot], [x + W, mid], [x + W / 2, 10], [x, mid]]) + dash([x, mid], [x + W, mid]) + dash([x + W / 2, 10], [x + W / 2, mid], "accent") + T([x + W / 2 + 24, (10 + mid) / 2 + 6], t + " m") + T([x - 24, (mid + bot) / 2], h + " m") + T([x + W / 2, bot + 16], b + " m");
          return num(A, [[b * h + b * t, "geo-half"], [b * h, "geo-composite"], [b * (h + t), "geo-composite"]], { prompt: "A wall is a rectangle with a triangle on top. Find its area (in m²).", visual: wrap(320, r2(bot + 28), s, "house shaped wall"), hint: "Find the two areas separately and add.", explain: `Rectangle ${b} × ${h} = ${b * h}. Triangle ½ × ${b} × ${t} = ${(b * t) / 2}. Total = <b>${A} m²</b>.` });
        },
        (r) => {
          const l = r.int(5, 10) * 2, w = r.int(3, l / 2) * 2 - 2, A = (l * w) / 2;
          const tri = (x, y, W, H) => poly([[x, y + H], [x + W, y + H], [x + W / 2, y]], "fill");
          return num(A, [[l * w, "geo-half"], [(l * w) / 4, "geo-half"]], { prompt: "The coloured triangle has the same base and height as the rectangle. Find the area of the part <b>not</b> coloured (in cm²).", visual: rectPic(l, w, l + " cm", w + " cm", tri), hint: "What fraction of the rectangle does the triangle cover?", explain: `Rectangle = ${l * w}. Triangle = ½ × ${l} × ${w} = ${A}. Remaining = <b>${A} cm²</b>.` });
        },
        (r) => {
          const l = r.int(30, 60), w = r.int(20, 29), p = r.int(2, 5), A = p * l + p * w - p * p;
          const roads = (x, y, W, H) => `<rect x="${r2(x)}" y="${r2(y + H / 2 - 9)}" width="${r2(W)}" height="18" class="fill"/><rect x="${r2(x + W / 2 - 9)}" y="${r2(y)}" width="18" height="${r2(H)}" class="fill"/>`;
          return num(A, [[p * l + p * w, "geo-composite"], [l * w - A, "geo-composite"]], { prompt: `Two cross roads, each ${p} m wide, run through the middle of ${an(l)} ${l} m by ${w} m park. Find the area of the roads (in m²).`, visual: rectPic(l, w, l + " m", w + " m", roads), hint: "The middle square is counted twice.", explain: `${p} × ${l} + ${p} × ${w} − ${p} × ${p} = <b>${A} m²</b>.` });
        },
        (r) => {
          const a = r.int(4, 9), b = a + r.int(2, 8), h = r.int(2, 5) * 2, A = ((a + b) * h) / 2;
          return num(b, [[(2 * A) / h, "geo-missing-side"], [A / h - a, "geo-half"], [(2 * A) / h + a, "geo-missing-side"]], { prompt: `A trapezium has area ${A} cm², height ${h} cm and one parallel side ${a} cm. Find the other parallel side (in cm).`, visual: trapPic(a, b, h, a + " cm", "?", h + " cm"), hint: "Sum of parallel sides = 2 × area ÷ height.", explain: `${a} + ? = 2 × ${A} ÷ ${h} = ${a + b}, so ? = <b>${b} cm</b>.` });
        },
      ],
    ],
  });

  /* =============== 16. Volume =============== */
  /** stack of unit cubes l (across) x w (deep) x h (tall), drawn with every visible face */
  const stack = (l, w, h) => {
    const s = Math.min(34, 200 / (l + w * 0.5), 150 / (h + w * 0.5)), d = s * 0.5, x0 = 10, y0 = 10 + w * d;
    const F = (i, j) => [x0 + i * s, y0 + j * s];
    let o = "";
    for (let i = 0; i < l; i++) for (let k = 0; k < w; k++) { const [x, y] = F(i, 0); o += poly([[x + k * d, y - k * d], [x + s + k * d, y - k * d], [x + s + (k + 1) * d, y - (k + 1) * d], [x + (k + 1) * d, y - (k + 1) * d]]); }
    for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const [x, y] = F(l, j); o += poly([[x + k * d, y - k * d], [x + (k + 1) * d, y - (k + 1) * d], [x + (k + 1) * d, y + s - (k + 1) * d], [x + k * d, y + s - k * d]]); }
    for (let i = 0; i < l; i++) for (let j = 0; j < h; j++) { const [x, y] = F(i, j); o += poly([[x, y], [x + s, y], [x + s, y + s], [x, y + s]]); }
    return wrap(r2(l * s + w * d + 20), r2(h * s + w * d + 20), o, "stack of unit cubes");
  };
  const boxPic = (la, wa, ha) => wrap(300, 185, prismPic([[55, 70], [195, 70], [195, 150], [55, 150]], 45, -40) + T([125, 167], la) + T([250, 134], wa) + T([26, 110], ha), "cuboid");
  const boxVol = (r) => {
    const l = r.int(5, 15), w = r.int(2, 8), h = r.int(2, 9), v = l * w * h;
    return num(v, [[l + w + h, "vol-area"], [l * w, "vol-area"], [2 * (l * w + w * h + h * l), "vol-area"]], { prompt: "Find the volume of this box (in cm³).", visual: boxPic(l + " cm", w + " cm", h + " cm"), hint: "Volume = length × breadth × height.", explain: `${l} × ${w} × ${h} = <b>${v} cm³</b>.` });
  };
  skill({
    id: "volume", title: "Volume and Capacity", icon: "📦",
    learn: {
      idea: "Volume tells how much space a solid takes up, counted in unit cubes.",
      steps: ["Cuboid: length × breadth × height.", "Cube: side × side × side.", "1000 cm³ = 1 litre and 1 m³ = 1000 litres.", "Cylinder: π × r² × height."],
      example: { q: "Volume of a 4 cm × 3 cm × 2 cm box.", a: "4 × 3 × 2 = 24 cm³." },
    },
    levels: [
      [
        (r) => {
          const l = r.int(2, 5), w = r.int(2, 4), h = r.int(2, 4), v = l * w * h;
          return num(v, [[l * h + l * w + w * h, "vol-hidden"], [l * h, "vol-hidden"], [l + w + h, "vol-area"]], { prompt: "The block is completely filled with 1 cm³ cubes. Find its volume (in cm³).", visual: stack(l, w, h), hint: "Count the cubes in one layer, then count the layers.", explain: `One layer has ${l} × ${w} = ${l * w} cubes. ${h} layers make <b>${v} cm³</b>.` });
        },
        boxVol,
        (r) => { const s = r.int(2, 12); return num(s ** 3, [[3 * s, "vol-area"], [s * s, "vol-area"], [6 * s * s, "vol-area"]], { prompt: `Find the volume of a cube of side ${s} cm (in cm³).`, visual: wrap(220, 190, SOLID.Cube() + T([100, 176], s + " cm"), "cube"), hint: "side × side × side", explain: `${s} × ${s} × ${s} = <b>${inr(s ** 3)} cm³</b>.` }); },
      ],
      [
        (r) => {
          const l = r.int(4, 12), w = r.int(2, 8), h = r.int(2, 9), v = l * w * h;
          return num(h, [[v - l * w, "geo-missing-side"], [w * h, "geo-missing-side"]], { prompt: `A box has volume ${v} cm³, length ${l} cm and breadth ${w} cm. Find its height (in cm).`, visual: boxPic(l + " cm", w + " cm", "?"), hint: "Divide the volume by the base area.", explain: `${v} ÷ (${l} × ${w}) = <b>${h} cm</b>.` });
        },
        (r) => {
          const l = r.int(2, 8) * 10, w = r.int(2, 5) * 10, h = r.int(2, 6) * 10, v = (l * w * h) / 1000;
          return num(v, [[l * w * h, "vol-units"], [(l * w * h) / 100, "vol-units"]], { prompt: `A fish tank is ${l} cm long, ${w} cm wide and ${h} cm tall. How many <b>litres</b> of water can it hold?`, visual: boxPic(l + " cm", w + " cm", h + " cm"), hint: "1 litre = 1000 cm³.", explain: `${l} × ${w} × ${h} = ${inr(l * w * h)} cm³ = <b>${v} litres</b>.` });
        },
        (r) => {
          const s = r.int(2, 5), a = r.int(2, 6), b = r.int(2, 4), c = r.int(2, 4), n = a * b * c;
          return num(n, [[n * s * s, "vol-area"], [a + b + c, "vol-area"], [n * s * s * s, "geo-cost-rounds"]], { prompt: `How many cubes of side ${s} cm fit into a carton ${a * s} cm × ${b * s} cm × ${c * s} cm?`, hint: "How many fit along each edge?", explain: `${a} along the length × ${b} along the breadth × ${c} along the height = <b>${n}</b>.` });
        },
        boxVol,
      ],
      [
        (r) => {
          const R = 7 * r.int(1, 3), h = r.int(2, 12), v = (22 * R * R * h) / 7;
          const art = wrap(220, 200, SOLID.Cylinder() + seg([110, 45], [165, 45], "accent") + T([137, 14], R + " cm") + T([192, 100], h + " cm"), "cylinder");
          return num(v, [[r2((44 / 7) * R * h), "vol-cylinder"], [4 * v, "vol-cylinder"], [r2((22 / 7) * R * h), "vol-cylinder"]], { prompt: `Find the volume of a cylinder with radius ${R} cm and height ${h} cm (in cm³). Take π = ${frac(22, 7)}.`, visual: art, hint: "Area of the circular base × height.", explain: `${frac(22, 7)} × ${R} × ${R} × ${h} = <b>${inr(v)} cm³</b>.` });
        },
        (r) => {
          const l = r.int(2, 6), w = r.int(1, 4), h = r.int(1, 3), v = l * w * h * 1000, used = r.int(1, 9) * 100;
          return num(v - used, [[l * w * h * 100 - used, "vol-units"], [v, "geo-cost-rounds"], [v + used, "geo-composite"]], { prompt: `A full water tank measures ${l} m × ${w} m × ${h} m. After ${used} litres are used, how many litres are left?`, visual: boxPic(l + " m", w + " m", h + " m"), hint: "1 m³ = 1000 litres.", explain: `Full tank = ${l * w * h} m³ = ${inr(v)} litres. Left = ${inr(v)} − ${used} = <b>${inr(v - used)} litres</b>.` });
        },
        (r) => {
          const k = r.pick([2, 3, 4]), s = r.int(2, 9);
          return num(k ** 3, [[k, "vol-scale"], [k * k, "vol-scale"], [3 * k, "vol-scale"]], { prompt: `The side of ${an(s)} ${s} cm cube is made ${k} times as long. How many times does the volume become?`, hint: "Find both volumes and compare.", explain: `Old: ${s ** 3} cm³. New: ${(s * k) ** 3} cm³. That is <b>${k ** 3}</b> times.` });
        },
        (r) => {
          const a = r.pick([4, 6, 8, 10, 12]), v = a * a * a, b = a / 2, l = a * r.pick([1, 2]), h = v / (l * b);
          return num(h, [[v / l, "geo-missing-side"], [a, "vol-area"]], { prompt: `A metal cube of side ${a} cm is melted to make a cuboid ${l} cm long and ${b} cm wide. Find the height of the cuboid (in cm).`, hint: "Melting does not change the volume.", explain: `Volume = ${a} × ${a} × ${a} = ${v} cm³. Height = ${v} ÷ (${l} × ${b}) = <b>${h} cm</b>.` });
        },
      ],
    ],
  });

  /* =============== 17. Maps and coordinates =============== */
  const PLACES = ["School", "Temple", "Park", "Market", "Library", "Hospital", "Station", "Gurudwara", "Church", "Mosque", "Bank", "Zoo"];
  const N = 8, CELL = 32, GX = (x) => 34 + x * CELL, GYc = (y) => 20 + (N - y) * CELL;
  const gridMap = (pts) => {
    let s = "";
    for (let i = 0; i <= N; i++) s += seg([GX(i), GYc(0)], [GX(i), GYc(N)], "ink", 'opacity="0.25"') + seg([GX(0), GYc(i)], [GX(N), GYc(i)], "ink", 'opacity="0.25"') + T([GX(i), GYc(0) + 14], i) + (i ? T([GX(0) - 14, GYc(i)], i) : "");
    s += seg([GX(0), GYc(0)], [GX(N), GYc(0)]) + seg([GX(0), GYc(0)], [GX(0), GYc(N)]);
    for (const [x, y, l] of pts) s += dot([GX(x), GYc(y)]) + T([GX(x), GYc(y) - 13], l);
    return wrap(GX(N) + 46, GYc(0) + 30, s + T([GX(N) + 28, 30], "N ↑"), "grid map");
  };
  /** n places at well separated points */
  const spots = (r, n) => {
    const names_ = r.sample(PLACES, n), used = [];
    while (used.length < n) { const x = r.int(1, 7), y = r.int(1, 7); if (!used.some((p) => Math.abs(p[0] - x) + Math.abs(p[1] - y) < 3)) used.push([x, y, names_[used.length]]); }
    return used;
  };
  const co = (x, y) => `(${x}, ${y})`;
  const coordQ = (r) => {
    const s = spots(r, 3), [x, y, n] = s[0];
    const wrongs = [{ label: co(y, x), tag: "map-swap" }, { label: co(x + 1, y), tag: "map-count" }, { label: co(x, y + 1), tag: "map-count" }, { label: co(x - 1, y), tag: "map-count" }];
    return mc(r, co(x, y), wrongs, { prompt: `What are the coordinates of the <b>${n}</b>?`, visual: gridMap(s), hint: "Go along the bottom first, then up.", explain: `From 0, go ${x} along and ${y} up: <b>${co(x, y)}</b>.` });
  };
  skill({
    id: "maps-coordinates", title: "Maps and Coordinates", icon: "🗺️",
    learn: {
      idea: "Two numbers can tell the exact spot of anything on a grid map.",
      steps: ["Write coordinates as (along, up).", "North is up, South is down, East is right, West is left.", "A scale tells what 1 unit on the map means in real life."],
      example: { q: "Where is (3, 2)?", a: "Start at 0, go 3 steps east and then 2 steps north." },
    },
    levels: [
      [
        coordQ,
        (r) => {
          const s = spots(r, 4), [x, y, n] = s[0];
          return mc(r, n, s.slice(1).map((p) => ({ label: p[2], tag: p[0] === y && p[1] === x ? "map-swap" : "map-count" })), { prompt: `Which place is at <b>${co(x, y)}</b>?`, visual: gridMap(s), hint: "The first number is along, the second is up.", explain: `${x} along and ${y} up is the <b>${n}</b>.` });
        },
        (r) => {
          const [a, b] = r.sample(PLACES, 2), x = r.int(1, 4), y = r.int(1, 7), d = r.int(2, 4), horiz = r.bool(), flip = r.bool();
          const P = horiz ? [x, y] : [y, x], Q = horiz ? [x + d, y] : [y, x + d];
          const from = [...(flip ? Q : P), a], to = [...(flip ? P : Q), b];
          const dir = to[0] > from[0] ? "East" : to[0] < from[0] ? "West" : to[1] > from[1] ? "North" : "South";
          return mc(r, dir, tg("map-direction", ...DIRS.filter((q) => q !== dir)), { prompt: `In which direction must you walk from the <b>${a}</b> to the <b>${b}</b>?`, visual: gridMap([from, to]), hint: "North is at the top of the map.", explain: `The ${b} is straight to the <b>${dir}</b> of the ${a}.` });
        },
      ],
      [
        (r) => {
          const x = r.int(1, 4), y = r.int(1, 4), e = r.int(1, 4), n = r.int(1, 3), name = r.name();
          return mc(r, co(x + e, y + n), [{ label: co(y + n, x + e), tag: "map-swap" }, { label: co(x + n, y + e), tag: "map-direction" }, { label: co(e, n), tag: "map-count" }, { label: co(x + e, y + n + 1), tag: "map-count" }], { prompt: `${name} starts at point S, walks ${e} step${e > 1 ? "s" : ""} East and then ${n} step${n > 1 ? "s" : ""} North. Where is ${name} now?`, visual: gridMap([[x, y, "S"]]), hint: "East changes the first number, North changes the second.", explain: `Start at ${co(x, y)}. East: ${x} + ${e} = ${x + e}. North: ${y} + ${n} = ${y + n}. Answer <b>${co(x + e, y + n)}</b>.` });
        },
        (r) => {
          const s = spots(r, 2), [a, b] = s, dx = Math.abs(a[0] - b[0]), dy = Math.abs(a[1] - b[1]), per = r.pick([100, 200, 50]);
          return num((dx + dy) * per, [[dx + dy, "map-scale"], [Math.max(dx, dy) * per, "map-count"], [(dx + dy + 1) * per, "map-count"]], { prompt: `Roads run only along the grid lines. Each square side is ${per} m. What is the shortest walk from the ${a[2]} to the ${b[2]} (in m)?`, visual: gridMap(s), hint: "Count the steps sideways and the steps up or down.", explain: `${dx} steps across + ${dy} steps up or down = ${dx + dy} steps. ${dx + dy} × ${per} = <b>${(dx + dy) * per} m</b>.` });
        },
        coordQ,
        (r) => {
          const k = r.pick([2, 5, 10, 20, 25]), d = r.int(2, 9), [a, b] = r.sample(["the fort", "the lake", "the museum", "the village", "the dam", "the airport"], 2);
          return num(d * k, [[d + k, "map-scale"], [d, "map-scale"], [r2(k / d), "map-scale"]], { prompt: `On a map, 1 cm shows ${k} km. On this map, ${a} and ${b} are ${d} cm apart. What is the real distance (in km)?`, hint: "Each centimetre stands for the same distance.", explain: `${d} × ${k} = <b>${d * k} km</b>.` });
        },
      ],
      [
        (r) => {
          const x = r.int(1, 3), y = r.int(1, 3), w = r.int(2, 4), h = r.int(2, 4), c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], miss = r.int(0, 3), [mx, my] = c[miss];
          const shown = c.filter((_, i) => i !== miss).map((p, i) => [p[0], p[1], "PQR"[i]]);
          return mc(r, co(mx, my), [{ label: co(my, mx), tag: "map-swap" }, { label: co(mx + 1, my), tag: "map-count" }, { label: co(mx, my + 1), tag: "map-count" }, { label: co(mx - 1, my), tag: "map-count" }], { prompt: "P, Q and R are three corners of a rectangle. Where is the fourth corner?", visual: gridMap(shown), hint: "Opposite sides of a rectangle are equal and line up.", explain: `The fourth corner must line up with the others: <b>${co(mx, my)}</b>.` });
        },
        (r) => {
          const x = r.int(2, 5), y = r.int(2, 5), n = r.int(1, 3), w = r.int(1, 2), s = r.int(1, 2), d = r.int(1, 3), e = d === w && n === s ? d + 1 : d;
          const ex = x - w + e, ey = y + n - s;
          return mc(r, co(ex, ey), [{ label: co(ey, ex), tag: "map-swap" }, { label: co(x + w - e, y - n + s), tag: "map-direction" }, { label: co(ex + 1, ey), tag: "map-count" }, { label: co(ex, ey + 1), tag: "map-count" }], { prompt: `A treasure hunt starts at point S. Walk ${n} North, ${w} West, ${s} South and then ${e} East. Where is the treasure?`, visual: gridMap([[x, y, "S"]]), hint: "Handle East–West and North–South separately.", explain: `Along: ${x} − ${w} + ${e} = ${ex}. Up: ${y} + ${n} − ${s} = ${ey}. The treasure is at <b>${co(ex, ey)}</b>.` });
        },
        (r) => {
          const s = spots(r, 2), [a, b] = s, dx = Math.abs(a[0] - b[0]), dy = Math.abs(a[1] - b[1]), per = r.pick([250, 500]), d = ((dx + dy) * per) / 1000;
          return num(2 * d, [[d, "map-count"], [2 * d * 1000, "geo-units"], [2 * (dx + dy), "map-scale"]], { prompt: `Each square side is ${per} m and roads follow the grid lines. ${r.name()} goes from the ${a[2]} to the ${b[2]} and back by the shortest routes. How far is that <b>in km</b>?`, visual: gridMap(s), hint: "Find one way first, then double it.", explain: `One way = ${dx + dy} × ${per} m = ${d} km. Both ways = <b>${2 * d} km</b>.` });
        },
        (r) => {
          const k = r.pick([5, 10, 20, 25, 50]), d = r.int(3, 12);
          return num(d, [[d * k * k, "map-scale"], [d * k - k, "map-scale"]], { prompt: `A map uses the scale 1 cm = ${k} km. Two cities are ${d * k} km apart. How far apart are they on the map (in cm)?`, hint: "This time divide.", explain: `${d * k} ÷ ${k} = <b>${d} cm</b>.` });
        },
      ],
    ],
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
