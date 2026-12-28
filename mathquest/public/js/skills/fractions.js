/* Ganit Yatra - fractions, decimals, rational numbers, percentages, money, ratio and speed (classes 5-8). */
(function (root) {
  const GY = root.GY;
  const { gcd, lcm, inr, sn, frac, simp, round } = GY.math;

  GY.addTags({
    "frac-basic-part-part": "Compares shaded parts with unshaded parts instead of with the whole",
    "frac-basic-swap": "Swaps the numerator and the denominator",
    "frac-basic-unshaded": "Gives the fraction that is not asked for (the other part of the whole)",
    "frac-basic-bigger-den": "Thinks a bigger denominator always means a bigger fraction",
    "frac-basic-one-part": "Finds one equal part but does not multiply by the numerator",
    "frac-basic-mixed": "Makes mistakes changing between mixed numbers and improper fractions",
    "frac-basic-same-den": "Cannot order fractions that have the same denominator",
    "frac-basic-ticks": "Reads a fraction number line wrongly (counts marks instead of equal gaps)",
    "frac-equiv-add": "Adds or subtracts the same number from top and bottom to make an equivalent fraction",
    "frac-equiv-one-side": "Changes only the numerator or only the denominator",
    "frac-equiv-compare-num": "Compares fractions by looking only at the numerators",
    "frac-add-den": "Adds or subtracts the denominators when adding or subtracting fractions",
    "frac-add-no-convert": "Changes to a common denominator but forgets to change the numerators",
    "frac-add-wrong-op": "Adds when the question needs subtraction, or the other way round",
    "frac-add-whole": "Loses or mishandles the whole-number part when adding or subtracting mixed numbers",
    "frac-mul-cross": "Cross-multiplies when multiplying fractions",
    "frac-mul-whole-both": "Multiplies both numerator and denominator by the whole number",
    "frac-mul-add": "Adds instead of multiplying fractions",
    "frac-mul-mixed": "Multiplies whole parts and fraction parts of mixed numbers separately",
    "frac-mul-common-den": "Keeps the common denominator while multiplying, as in addition",
    "frac-div-no-flip": "Multiplies without taking the reciprocal of the divisor",
    "frac-div-flip-first": "Takes the reciprocal of the first number instead of the divisor",
    "frac-div-mixed": "Divides mixed numbers without first changing them to improper fractions",
    "dec-place": "Mixes up tenths, hundredths and thousandths",
    "dec-longer-bigger": "Thinks a decimal with more digits is always bigger",
    "dec-fraction-digits": "Writes a fraction as a decimal by placing its digits around the point",
    "dec-add-align": "Lines up digits from the right instead of lining up the decimal points",
    "dec-add-parts": "Adds the whole parts and decimal parts separately and does not carry",
    "dec-add-wrong-op": "Adds when the question needs subtraction, or the other way round",
    "dec-add-borrow": "Makes a borrowing or carrying mistake with decimals",
    "dec-mul-point": "Puts the decimal point in the wrong place after multiplying or dividing",
    "dec-mul-zero": "Just writes zeros at the end of a decimal when multiplying by 10 or 100",
    "dec-mul-direction": "Moves the decimal point the wrong way when multiplying or dividing by 10 or 100",
    "dec-mul-add": "Adds or subtracts when the question needs multiplication or division",
    "rat-neg-order": "Orders negative numbers as if the minus sign was not there",
    "rat-sign": "Gets the sign wrong when working with negative rational numbers",
    "rat-add-den": "Adds the denominators when adding rational numbers",
    "rat-no-convert": "Adds numerators without first making the denominators the same",
    "rat-inverse-mix": "Mixes up the additive inverse (opposite) and the reciprocal",
    "rat-standard": "Makes mistakes writing a rational number in standard form",
    "pct-as-amount": "Treats the percentage as if it were the actual amount",
    "pct-divide": "Divides by the percentage number instead of taking per hundred",
    "pct-convert": "Makes mistakes changing between fractions, decimals and percentages",
    "pct-base": "Works out a percentage on the wrong base (not the original or total)",
    "pct-part-asked": "Stops at the percentage part and does not answer what is left or the new total",
    "pct-successive": "Adds or cancels two percentage changes instead of applying one after the other",
    "pl-swap": "Confuses profit with loss (adds when it should subtract)",
    "pl-base-sp": "Works out profit or loss percentage on selling price instead of cost price",
    "pl-amount-as-pct": "Treats rupees of profit, loss or discount as a percentage",
    "pl-overhead": "Forgets to add repair or transport costs to the cost price",
    "pl-only-change": "Gives only the profit, loss or discount instead of the final price",
    "si-no-time": "Forgets to multiply by the time when finding simple interest",
    "si-amount": "Confuses interest with amount (principal plus interest)",
    "si-months": "Uses the number of months as if it were years",
    "si-formula": "Uses the simple interest formula wrongly",
    "ci-simple": "Uses simple interest when the question needs compound interest",
    "ci-amount": "Confuses compound interest with the total amount",
    "ci-one-period": "Works out only one time period instead of all of them",
    "ci-half-year": "Does not halve the rate and double the periods for half-yearly interest",
    "ci-decrease": "Treats a decrease in value (depreciation) as an increase",
    "ratio-order": "Writes the terms of a ratio in the wrong order",
    "ratio-part-whole": "Compares one part with the total instead of with the other part",
    "ratio-additive": "Uses the difference instead of multiplying or dividing to keep a ratio equal",
    "ratio-units": "Forms a ratio without first making the units the same",
    "ratio-share": "Divides the total by one term instead of by the sum of the terms",
    "ratio-wrong-part": "Gives the share of the wrong person or part",
    "prop-additive": "Adds the same number to get the missing term instead of using the same ratio",
    "prop-setup": "Multiplies the wrong pair of terms in a proportion",
    "prop-check": "Cannot test whether two ratios are equal",
    "unit-one-only": "Stops after finding the value of one unit",
    "unit-no-divide": "Multiplies the given total without first finding the value of one unit",
    "unit-additive": "Adds or subtracts the difference in quantity instead of finding the value of one unit",
    "var-wrong-type": "Treats inverse variation as direct variation, or the other way round",
    "var-additive": "Adds or subtracts the same amount instead of using ratio or product",
    "var-identify": "Cannot tell direct variation from inverse variation",
    "var-step": "Stops in the middle of a multi-step variation problem",
    "sdt-formula": "Mixes up when to multiply or divide with speed, distance and time",
    "sdt-time-units": "Does not change minutes into hours correctly",
    "sdt-convert": "Uses 18/5 and 5/18 the wrong way round (km/h and m/s)",
    "sdt-average": "Finds average speed by averaging the two speeds",
    "sdt-length": "Forgets a length when a train crosses a pole, platform or bridge",
    "sdt-relative": "Adds speeds when they should be subtracted, or the other way round",
  });

  /* ---------- small helpers ---------- */
  const F = (n, d) => (d === 1 ? sn(n) : (n < 0 ) !== (d < 0) ? "−" + frac(Math.abs(n), Math.abs(d)) : frac(Math.abs(n), Math.abs(d)));
  const S = (n, d) => { const g = gcd(n, d) * (d < 0 ? -1 : 1); return F(n / g, d / g); };
  const mixed = (w, n, d) => `${w} ${frac(n, d)}`;
  const asMixed = (n, d) => { const g = gcd(n, d); n /= g; d /= g; const w = Math.floor(n / d), m = n % d; return m === 0 ? String(w) : w ? mixed(w, m, d) : frac(m, d); };
  /** option objects: v is the value, used so two options never mean the same thing */
  const O = (label, v, tag) => ({ label: String(label), v: v === undefined ? String(label) : v, tag });
  const Fo = (n, d, tag) => O(F(n, d), n / d, tag);
  const key = (v) => (typeof v === "number" ? round(v, 8) : v);
  /** a negative slip looks silly beside a positive answer, unless signs are the point of the question */
  const silly = (v, right, tag) => right > 0 && v < 0 && !String(tag).startsWith("rat-");
  function mc(r, correct, wrongs, extra) {
    const seen = new Set([key(correct.v)]), out = [];
    for (const w of wrongs) {
      if (typeof w.v === "number" && (!Number.isFinite(w.v) || silly(w.v, correct.v, w.tag))) continue;
      if (!seen.has(key(w.v))) { seen.add(key(w.v)); out.push({ label: w.label, tag: w.tag }); }
    }
    return Object.assign(r.mcq(correct.label, out), extra);
  }
  /** typed answer; wrongs are [value, tag] pairs, values that equal the answer are dropped */
  function num(answer, wrongs, extra) {
    const seen = new Set([key(GY.parseNum(answer))]), wrong = [];
    for (const [value, tag] of wrongs) {
      const s = typeof value === "number" ? String(round(value, 4)) : value, v = GY.parseNum(s);
      if (Number.isFinite(v) && !silly(v, GY.parseNum(answer), tag) && !seen.has(key(v))) { seen.add(key(v)); wrong.push({ value: s, tag }); }
    }
    return Object.assign({ type: "num", answer: String(answer), wrong }, extra);
  }
  const fnum = (n, d, wrongs, extra) => num(simp(n, d), wrongs, Object.assign({ simplest: true }, extra));
  /** items: [{label, v}] with different values */
  function order(r, items, desc, tag, extra) {
    const sh = r.shuffle(items);
    const answer = sh.map((_, i) => i).sort((a, b) => (desc ? sh[b].v - sh[a].v : sh[a].v - sh[b].v));
    return Object.assign({ type: "order", items: sh.map((x) => ({ label: x.label })), answer, tag }, extra);
  }
  /** first `n` items with different values from a generator */
  function distinct(n, make) {
    const out = [], seen = new Set();
    for (let i = 0; i < 500 && out.length < n; i++) { const x = make(); if (!seen.has(key(x.v))) { seen.add(key(x.v)); out.push(x); } }
    return out;
  }
  /** a proper fraction in lowest terms with denominator from dens */
  function proper(r, dens) {
    const d = r.pick(dens);
    let n = r.int(1, d - 1);
    while (gcd(n, d) !== 1) n = r.int(1, d - 1);
    return [n, d];
  }
  const D = (x) => String(round(x, 4));
  const money = (x) => { const [i, f] = round(x, 2).toFixed(2).split("."); return "₹" + inr(Number(i)) + (f === "00" ? "" : "." + f); };
  const R = (x, tag) => O(money(x), round(x, 2), tag);
  const P = (x, tag) => O(D(x) + "%", round(x, 4), tag);
  const V = (x, unit, tag) => O(D(x) + (unit ? " " + unit : ""), round(x, 4), tag);
  const FOOD = ["roti", "paratha", "pizza", "dosa", "cake", "chocolate bar"];
  const SWEET = ["laddoos", "barfis", "pedas", "gulab jamuns", "jalebis", "rasgullas"];

  /* ================= FRACTIONS ================= */
  GY.skill({
    id: "fraction-basics", title: "What is a Fraction?", strand: "Fractions", icon: "🍰",
    learn: {
      idea: "A fraction tells how many equal parts of a whole you are talking about.",
      steps: ["The bottom number (denominator) says how many equal parts the whole is cut into.", "The top number (numerator) says how many of those parts we take.", "To find a fraction of a number, divide by the bottom and multiply by the top."],
      example: { q: "A roti is cut into 4 equal pieces. Meera eats 3. What fraction did she eat?", a: "3 out of 4 equal pieces, so she ate " + frac(3, 4) + "." },
    },
    gen(r, level) {
      const v = r.int(1, level === 1 ? 4 : 5);
      if (level === 1) {
        if (v === 1) {
          const d = r.int(3, 10), n = r.int(1, d - 1), pie = r.bool();
          return mc(r, Fo(n, d), [Fo(n, d - n, "frac-basic-part-part"), Fo(d - n, d, "frac-basic-unshaded"), Fo(d, n, "frac-basic-swap"), Fo(n, d + 1), Fo(n + 1, d + 1)],
            { prompt: "What fraction of the shape is shaded?", visual: pie ? GY.svg.pie(n, d) : GY.svg.fractionBar(n, d), hint: "Count all the equal parts first. That is the bottom number.", explain: `There are ${d} equal parts and ${n} are shaded, so the fraction is ${F(n, d)}.` });
        }
        if (v === 2) {
          const d = r.int(3, 12), n = r.int(1, d - 1);
          return { type: "shade", parts: d, answer: n, tag: "frac-basic-unshaded", prompt: `Shade ${F(n, d)} of the bar.`, hint: "The top number says how many parts to shade.", explain: `The bar has ${d} equal parts. ${F(n, d)} means shade ${n} of them.` };
        }
        if (v === 3) {
          const [a, b] = r.sample([2, 3, 4, 5, 6, 8, 10, 12], 2), big = Math.min(a, b), small = Math.max(a, b), food = r.pick(FOOD);
          return mc(r, Fo(1, big), [Fo(1, small, "frac-basic-bigger-den"), O("Both are the same size", "same", "frac-basic-bigger-den")],
            { prompt: `Which piece of ${food} is bigger: ${F(1, a)} of it or ${F(1, b)} of it?`, hint: "If you share with more people, is your piece bigger or smaller?", explain: `Cutting into ${big} pieces gives bigger pieces than cutting into ${small} pieces. So ${F(1, big)} is bigger.` });
        }
        const d = r.int(2, 6), each = r.int(2, 9), total = d * each, name = r.name(), s = r.pick(SWEET);
        return num(each, [[total - d, "frac-basic-one-part"], [d, "frac-basic-swap"]], { prompt: `${name} has ${total} ${s}. ${name} gives ${F(1, d)} of them to a friend. How many ${s} is that?`, hint: `Share ${total} into ${d} equal groups.`, explain: `${total} ÷ ${d} = ${each} ${s}.` });
      }
      if (level === 2) {
        if (v === 1) {
          const [n, d] = proper(r, [3, 4, 5, 6, 8]), k = r.int(2, Math.floor(24 / d)), total = d * k;
          return { type: "shade", parts: total, answer: n * k, tag: "frac-basic-one-part", prompt: `Shade ${F(n, d)} of this bar of ${total} parts.`, hint: `First find ${F(1, d)} of ${total}.`, explain: `${total} ÷ ${d} = ${k}, and ${k} × ${n} = ${n * k} parts.` };
        }
        if (v === 2) {
          const [n, d] = proper(r, [3, 4, 5, 6, 8, 10]), k = r.int(3, 12), total = d * k, ctx = r.pick([["balls in a cricket practice session", "balls were hit for four", "How many balls were hit for four?"], ["students in a class", "students come by bus", "How many students come by bus?"], ["mangoes in a basket", "mangoes are ripe", "How many mangoes are ripe?"], ["pages in a storybook", "pages have pictures", "How many pages have pictures?"]]);
          return num(n * k, [[k, "frac-basic-one-part"], [total - n * k, "frac-basic-unshaded"]], { prompt: `There are ${total} ${ctx[0]}. ${F(n, d)} of the ${ctx[1]}. ${ctx[2]}`, hint: `Divide ${total} by ${d}, then multiply by ${n}.`, explain: `${total} ÷ ${d} = ${k}. Then ${k} × ${n} = ${n * k}.` });
        }
        if (v === 3) {
          const d = r.int(7, 15), ns = r.sample(Array.from({ length: d - 1 }, (_, i) => i + 1), 4), desc = r.bool(), sorted = ns.slice().sort((a, b) => (desc ? b - a : a - b));
          return order(r, ns.map((n) => ({ label: F(n, d), v: n / d })), desc, "frac-basic-same-den", { prompt: `Arrange from ${desc ? "biggest to smallest" : "smallest to biggest"}.`, hint: "The bottom numbers are the same, so compare the top numbers.", explain: `All have denominator ${d}: ${sorted.map((n) => F(n, d)).join(", ")}.` });
        }
        if (v === 4) {
          const d = r.pick([4, 5, 8, 10]), n = r.int(1, d - 1);
          return { type: "line", min: 0, max: 1, step: 1 / d, answer: n / d, labelEvery: d, tag: "frac-basic-ticks", wrong: n > 1 ? [{ value: (n - 1) / d, tag: "frac-basic-ticks" }] : [], prompt: `Mark ${F(n, d)} on the number line.`, hint: `The space from 0 to 1 is cut into ${d} equal gaps.`, explain: `Each gap is ${F(1, d)}. Start at 0 and jump ${n} gap${n > 1 ? "s" : ""}.` };
        }
        const d = r.int(5, 12), a = r.int(1, d - 2), b = r.int(1, d - a - 1), left = d - a - b, [x, y] = r.sample(["Aarav", "Diya", "Kabir", "Meera", "Rohan", "Zoya"], 2);
        return mc(r, Fo(left, d), [Fo(a + b, d, "frac-basic-unshaded"), Fo(left, a + b, "frac-basic-part-part"), Fo(d, left, "frac-basic-swap"), Fo(d - a, d), Fo(d - b, d)],
          { prompt: `A cake has ${d} equal slices. ${x} eats ${a} and ${y} eats ${b}. What fraction of the cake is left?`, visual: GY.svg.pie(a + b, d), hint: "First count the slices that are left.", explain: `Slices left = ${d} − ${a} − ${b} = ${left}. So ${F(left, d)} of the cake is left.` });
      }
      if (v === 1) {
        const [n, d] = proper(r, [3, 4, 5, 6, 7, 8]), w = r.int(1, 6), t = w * d + n;
        return num(`${t}/${d}`, [[`${w + n}/${d}`, "frac-basic-mixed"], [`${w * n + d}/${d}`, "frac-basic-mixed"], [`${w * n}/${d}`, "frac-basic-mixed"]], { prompt: `Write ${mixed(w, n, d)} as an improper fraction.`, hint: "How many parts are there in the wholes? Then add the extra parts.", explain: `${w} × ${d} + ${n} = ${t}, so the answer is ${F(t, d)}.` });
      }
      if (v === 2) {
        const [n, d] = proper(r, [3, 4, 5, 6, 7, 8, 9]), w = r.int(2, 7), t = w * d + n;
        const M = (a, b, c, tag) => O(mixed(a, b, c), a + b / c, tag);
        return mc(r, M(w, n, d), [M(n, w, d, "frac-basic-mixed"), M(w, d - n, d, "frac-basic-mixed"), M(w + 1, n, d), M(w - 1, n, d)],
          { prompt: `Which mixed number is equal to ${F(t, d)}?`, hint: `How many full groups of ${d} are there in ${t}?`, explain: `${t} ÷ ${d} = ${w} remainder ${n}, so ${F(t, d)} = ${mixed(w, n, d)}.` });
      }
      if (v === 3) {
        const d = r.pick([4, 5, 8, 10]), w = r.int(1, 2), n = r.int(1, d - 1), ans = w + n / d;
        return { type: "line", min: 0, max: 3, step: 1 / d, answer: ans, labelEvery: d, tag: "frac-basic-ticks", wrong: [{ value: n / d, tag: "frac-basic-mixed" }], prompt: `Mark ${F(w * d + n, d)} on the number line.`, hint: "Change it to a mixed number first.", explain: `${F(w * d + n, d)} = ${mixed(w, n, d)}. Go to ${w}, then move ${n} small gap${n > 1 ? "s" : ""} of ${F(1, d)}.` };
      }
      if (v === 4) {
        const n = r.int(1, 5), ds = r.sample([6, 7, 8, 9, 10, 11, 12, 13, 15], 4), desc = r.bool(), sorted = ds.slice().sort((a, b) => (desc ? a - b : b - a));
        return order(r, ds.map((d) => ({ label: F(n, d), v: n / d })), desc, "frac-basic-bigger-den", { prompt: `Arrange from ${desc ? "biggest to smallest" : "smallest to biggest"}.`, hint: "Same top number: more pieces in the whole means each piece is smaller.", explain: `Correct order: ${sorted.map((d) => F(n, d)).join(", ")}.` });
      }
      const [a, b] = r.pick([[3, 4], [4, 3], [5, 4], [3, 5], [4, 5], [5, 3]]), k = r.int(2, 8), total = a * b * k, first = total / a, rest = total - first, ans = rest / b, name = r.name();
      return num(ans, [[total / b, "frac-basic-one-part"], [rest, "frac-basic-one-part"], [rest - ans, "frac-basic-unshaded"]], { prompt: `${name} had ${money(total)}. ${name} spent ${F(1, a)} of it on books, and then ${F(1, b)} of the <b>remaining</b> money on a toy. How many rupees did the toy cost?`, hint: "Find the money left after the books first.", explain: `Books: ${total} ÷ ${a} = ${first}. Left: ${rest}. Toy: ${rest} ÷ ${b} = ${money(ans)}.` });
    },
  });

  GY.skill({
    id: "equivalent-fractions", title: "Equivalent Fractions", strand: "Fractions", icon: "🟰",
    learn: {
      idea: "Different-looking fractions can stand for the same amount.",
      steps: ["Multiply the top and the bottom by the same number.", "Or divide the top and the bottom by the same number.", "To compare fractions, first make the bottom numbers the same."],
      example: { q: "Write " + frac(12, 18) + " in simplest form.", a: "Divide top and bottom by 6: " + frac(2, 3) + "." },
    },
    gen(r, level) {
      const v = r.int(1, 4);
      if (level === 1) {
        const [n, d] = proper(r, [2, 3, 4, 5, 6, 8]), k = r.int(2, Math.floor(24 / d)), N = n * k, Dn = d * k;
        if (v === 1) return num(N, [[n + (Dn - d), "frac-equiv-add"], [n, "frac-equiv-one-side"]], { prompt: `Fill in the missing number: ${F(n, d)} = ${frac("?", Dn)}`, hint: `What do you multiply ${d} by to get ${Dn}?`, explain: `${d} × ${k} = ${Dn}, so ${n} × ${k} = ${N}.` });
        if (v === 2) return { type: "shade", parts: Dn, answer: N, tag: "frac-equiv-one-side", visual: GY.svg.fractionBar(n, d), prompt: `Shade the same amount as the bar shown (${F(n, d)}).`, hint: `Your bar has ${Dn} parts. Each old part is now ${k} small parts.`, explain: `${F(n, d)} = ${F(N, Dn)}, so shade ${N} parts.` };
        return mc(r, Fo(N, Dn), [Fo(n + k, d + k, "frac-equiv-add"), Fo(N, d, "frac-equiv-one-side"), Fo(n, Dn, "frac-equiv-one-side"), Fo(N + 1, Dn + 1), Fo(N, Dn + 1)],
          { prompt: `Which fraction is equal to ${F(n, d)}?`, hint: "Multiply top and bottom by the same number.", explain: `Multiply top and bottom by ${k}: ${F(n, d)} = ${F(N, Dn)}.` });
      }
      if (level === 2) {
        const [n, d] = proper(r, [2, 3, 4, 5, 6, 7, 8, 9]), k = r.int(2, 8), N = n * k, Dn = d * k;
        if (v === 1) return fnum(n, d, [], { prompt: `Write ${F(N, Dn)} in its simplest form.`, hint: "Find the biggest number that divides both.", explain: `HCF of ${N} and ${Dn} is ${k}. ${N} ÷ ${k} = ${n}, ${Dn} ÷ ${k} = ${d}. Answer: ${F(n, d)}.` });
        if (v === 2) return num(Dn, [[d + (N - n), "frac-equiv-add"], [d, "frac-equiv-one-side"]], { prompt: `Fill in the missing number: ${F(n, d)} = ${frac(N, "?")}`, hint: `What do you multiply ${n} by to get ${N}?`, explain: `${n} × ${k} = ${N}, so ${d} × ${k} = ${Dn}.` });
        if (v === 3) return num(n, [[N - (Dn - d), "frac-equiv-add"], [N, "frac-equiv-one-side"]], { prompt: `Fill in the missing number: ${F(N, Dn)} = ${frac("?", d)}`, hint: `What do you divide ${Dn} by to get ${d}?`, explain: `${Dn} ÷ ${k} = ${d}, so ${N} ÷ ${k} = ${n}.` });
        const [a, b] = distinct(2, () => { const [x, y] = proper(r, [3, 4, 5, 6, 8, 10, 12]); return { x, y, v: x / y }; });
        const L = lcm(a.y, b.y), big = a.v > b.v ? a : b, small = big === a ? b : a;
        return mc(r, Fo(big.x, big.y), [Fo(small.x, small.y, "frac-equiv-compare-num"), O("They are equal", "eq", "frac-equiv-compare-num")],
          { prompt: `Which is greater: ${F(a.x, a.y)} or ${F(b.x, b.y)}?`, hint: "Make the denominators the same.", explain: `${F(a.x, a.y)} = ${F(a.x * L / a.y, L)} and ${F(b.x, b.y)} = ${F(b.x * L / b.y, L)}. So ${F(big.x, big.y)} is greater.` });
      }
      if (v === 1) {
        const [n, d] = proper(r, [3, 4, 5, 7, 8, 9, 11, 13]), k = r.pick([6, 8, 9, 12, 14, 15, 16, 18]);
        return fnum(n, d, [], { prompt: `Reduce ${F(n * k, d * k)} to its lowest terms.`, hint: "You may divide more than once.", explain: `Divide top and bottom by their HCF, ${k}: ${F(n * k, d * k)} = ${F(n, d)}.` });
      }
      if (v === 2) {
        const items = distinct(4, () => { const [x, y] = proper(r, [2, 3, 4, 5, 6, 8, 10, 12]); return { x, y, v: x / y }; });
        const L = items.reduce((l, f) => lcm(l, f.y), 1), desc = r.bool(), sorted = items.slice().sort((a, b) => (desc ? b.v - a.v : a.v - b.v));
        return order(r, items.map((f) => ({ label: F(f.x, f.y), v: f.v })), desc, "frac-equiv-compare-num", { prompt: `Arrange from ${desc ? "greatest to smallest" : "smallest to greatest"}.`, hint: "Change them all to the same denominator.", explain: `With denominator ${L}: ${sorted.map((f) => `${F(f.x, f.y)} = ${F(f.x * L / f.y, L)}`).join(", ")}.` });
      }
      if (v === 3) {
        const [n, d] = proper(r, [3, 4, 5, 7, 8]), ks = r.sample([2, 3, 4, 5, 6, 7], 3), k = r.int(2, 6), odd = r.bool() ? [n * k + 1, d * k + 1] : [n + k, d + k];
        const good = ks.map((m) => O(F(n * m, d * m), (n * m) / (d * m), "frac-equiv-one-side"));
        const q = r.mcq(F(odd[0], odd[1]), good.map((g) => ({ label: g.label, tag: g.tag })));
        return Object.assign(q, { prompt: `Which fraction is <b>NOT</b> equal to ${F(n, d)}?`, hint: "Reduce each option to simplest form.", explain: `${F(odd[0], odd[1])} does not reduce to ${F(n, d)}. The others do.` });
      }
      const [a, b] = distinct(2, () => { const [x, y] = proper(r, [4, 5, 6, 8, 10, 12, 15]); return { x, y, v: x / y }; });
      const [p, q] = r.sample(["Aarav", "Diya", "Kabir", "Meera", "Farhan", "Tara"], 2), L = lcm(a.y, b.y), aWins = a.v > b.v;
      return mc(r, O(aWins ? p : q), [O(aWins ? q : p, undefined, "frac-equiv-compare-num"), O("Both got the same share", undefined, "frac-equiv-compare-num")],
        { prompt: `${p} hit ${F(a.x, a.y)} of the balls faced for runs. ${q} hit ${F(b.x, b.y)} of the balls faced for runs. Who hit a bigger fraction?`, hint: "Make the denominators the same before comparing.", explain: `${p}: ${F(a.x * L / a.y, L)}. ${q}: ${F(b.x * L / b.y, L)}. So ${aWins ? p : q} hit a bigger fraction.` });
    },
  });

  GY.skill({
    id: "fraction-add", title: "Adding and Subtracting Fractions", strand: "Fractions", icon: "🍕",
    learn: {
      idea: "You can only add or subtract pieces that are the same size.",
      steps: ["Make the denominators the same (use the LCM).", "Change each numerator to match.", "Add or subtract the numerators only, then simplify."],
      example: { q: frac(1, 2) + " + " + frac(1, 3) + " = ?", a: frac(3, 6) + " + " + frac(2, 6) + " = " + frac(5, 6) },
    },
    gen(r, level) {
      const v = r.int(1, 3);
      if (level === 1) {
        const d = r.int(5, 15), add = r.bool();
        let a = r.int(1, d - 1), b = r.int(1, d - 1);
        if (add) { a = r.int(1, d - 2); b = r.int(1, d - 1 - a); } else { a = r.int(2, d - 1); b = r.int(1, a - 1); }
        const t = add ? a + b : a - b, op = add ? "+" : "−";
        const extra = { prompt: `${F(a, d)} ${op} ${F(b, d)} = ? (simplest form)`, hint: "The pieces are the same size. Work only with the top numbers.", explain: `${F(a, d)} ${op} ${F(b, d)} = ${frac(`${a} ${op} ${b}`, d)} = ${F(t, d)}${gcd(t, d) > 1 ? " = " + S(t, d) : ""}.` };
        if (v === 1) return fnum(t, d, [[add ? `${t}/${2 * d}` : "", "frac-add-den"], [`${add ? Math.abs(a - b) : a + b}/${d}`, "frac-add-wrong-op"]], extra);
        if (v === 3) { const f = r.pick(FOOD), [x, y] = r.sample(["Aarav", "Diya", "Kabir", "Meera", "Rohan", "Zoya"], 2);
          extra.prompt = add ? `${x} ate ${F(a, d)} of a ${f} and ${y} ate ${F(b, d)} of it. What fraction did they eat together?` : `There was ${F(a, d)} of a ${f} left. ${x} ate ${F(b, d)} of the whole ${f}. What fraction is left now?`; }
        return mc(r, O(S(t, d), t / d), [add ? Fo(t, 2 * d, "frac-add-den") : Fo(a + b, d, "frac-add-wrong-op"), add ? Fo(Math.abs(a - b), d, "frac-add-wrong-op") : Fo(t, 2 * d, "frac-add-den"), Fo(t + 1, d), Fo(t, d + 1)], extra);
      }
      if (level === 2) {
        let a, b, c, d;
        do {
          if (r.bool()) { [a, b] = proper(r, [2, 3, 4, 5, 6]); d = b * r.int(2, 4); c = r.int(1, d - 1); }
          else { [a, b] = proper(r, [2, 3, 4, 5]); [c, d] = proper(r, [3, 4, 5, 7]); }
        } while (b === d || a * d === c * b);
        let add = r.bool();
        if (!add && a / b < c / d) [a, b, c, d] = [c, d, a, b];
        const L = lcm(b, d), x = (a * L) / b, y = (c * L) / d, t = add ? x + y : x - y, op = add ? "+" : "−";
        const extra = { prompt: `${F(a, b)} ${op} ${F(c, d)} = ? (simplest form)`, hint: `Use ${L} as the common denominator.`, explain: `${F(a, b)} = ${F(x, L)} and ${F(c, d)} = ${F(y, L)}. ${F(x, L)} ${op} ${F(y, L)} = ${F(t, L)}${gcd(t, L) > 1 ? " = " + S(t, L) : ""}.` };
        const wd = add ? `${a + c}/${b + d}` : `${a - c}/${b - d}`, nc = `${add ? a + c : a - c}/${L}`;
        if (v === 3) { const name = r.name();
          extra.prompt = add ? `${name} walked ${F(a, b)} km to the market and then ${F(c, d)} km to school. How many km did ${name} walk in all?` : `A jug had ${F(a, b)} litre of lassi. ${name} drank ${F(c, d)} litre. How many litres are left?`; }
        if (v === 2) return mc(r, O(S(t, L), t / L), [O(frac(add ? a + c : a - c, add ? b + d : b - d), GY.parseNum(wd), "frac-add-den"), Fo(add ? a + c : a - c, L, "frac-add-no-convert"), Fo(add ? Math.abs(x - y) : x + y, L, "frac-add-wrong-op"), Fo(t + 1, L)], extra);
        return fnum(t, L, [[wd, "frac-add-den"], [nc, "frac-add-no-convert"], [`${add ? Math.abs(x - y) : x + y}/${L}`, "frac-add-wrong-op"]], extra);
      }
      if (v === 1) {
        let [a, b] = proper(r, [2, 3, 4, 5, 6]), [c, d] = proper(r, [3, 4, 6, 8]), w = r.int(2, 6), u = r.int(1, w - 1);
        const add = r.bool(), L = lcm(b, d), x = (a * L) / b, y = (c * L) / d, t = add ? (w + u) * L + x + y : (w - u) * L + x - y, op = add ? "+" : "−";
        const slip = add ? `${x + y}/${L}` : `${(w - u) * L + Math.abs(x - y)}/${L}`;
        return fnum(t, L, [[slip, "frac-add-whole"], [add ? `${(w + u) * (b + d) + a + c}/${b + d}` : "", "frac-add-den"]], { prompt: `${mixed(w, a, b)} ${op} ${mixed(u, c, d)} = ? (You may answer as ${"a mixed number or an improper fraction"}.)`, hint: "Change both to improper fractions first.", explain: `${F(w * b + a, b)} ${op} ${F(u * d + c, d)} = ${F((w * L + x), L)} ${op} ${F(u * L + y, L)} = ${F(t, L)} = ${asMixed(t, L)}.` });
      }
      if (v === 2) {
        const set = r.pick([[2, 3, 4], [2, 4, 8], [3, 4, 6], [2, 3, 6], [2, 5, 10], [3, 6, 9], [4, 5, 10]]);
        const fs = set.map((d) => proper(r, [d])), L = set.reduce(lcm), ns = fs.map(([n, d]) => (n * L) / d), t = ns[0] + ns[1] + ns[2];
        return fnum(t, L, [[`${fs[0][0] + fs[1][0] + fs[2][0]}/${set[0] + set[1] + set[2]}`, "frac-add-den"], [`${fs[0][0] + fs[1][0] + fs[2][0]}/${L}`, "frac-add-no-convert"]], { prompt: `${fs.map(([n, d]) => F(n, d)).join(" + ")} = ?`, hint: `The LCM of ${set.join(", ")} is ${L}.`, explain: `${ns.map((n) => F(n, L)).join(" + ")} = ${F(t, L)}${t >= L || gcd(t, L) > 1 ? " = " + asMixed(t, L) : ""}.` });
      }
      let a, b, c, d;
      do { [a, b] = proper(r, [3, 4, 5, 6]); [c, d] = proper(r, [4, 5, 8, 10]); } while (a / b + c / d >= 1);
      const L = lcm(b, d), used = (a * L) / b + (c * L) / d, left = L - used, name = r.name();
      return mc(r, O(S(left, L), left / L), [O(S(used, L), used / L, "frac-add-wrong-op"), Fo(b + d - a - c, b + d, "frac-add-den"), Fo(Math.abs(L - a - c), L, "frac-add-no-convert"), Fo(left + 1, L), Fo(1, L)],
        { prompt: `${name} spent ${F(a, b)} of the pocket money on a kite and ${F(c, d)} on mithai. What fraction of the money is <b>left</b>?`, hint: "The whole money is 1. Add what was spent, then subtract from 1.", explain: `Spent: ${F((a * L) / b, L)} + ${F((c * L) / d, L)} = ${F(used, L)}. Left: ${F(L, L)} − ${F(used, L)} = ${F(left, L)}${gcd(left, L) > 1 ? " = " + S(left, L) : ""}.` });
    },
  });

  GY.skill({
    id: "fraction-multiply", title: "Multiplying Fractions", strand: "Fractions", icon: "✖️",
    learn: {
      idea: "Multiplying by a fraction means taking a part of something.",
      steps: ["Change mixed numbers into improper fractions.", "Multiply top with top and bottom with bottom.", "Simplify the answer. Remember that 'of' means multiply."],
      example: { q: "What is " + frac(2, 3) + " of " + frac(4, 5) + "?", a: frac("2 × 4", "3 × 5") + " = " + frac(8, 15) },
    },
    gen(r, level) {
      const v = r.int(1, 3);
      if (level === 1) {
        const [a, b] = proper(r, [3, 4, 5, 6, 7, 8]), w = r.int(2, 9);
        if (v === 3) { const total = b * r.int(2, 12), ans = (total / b) * a, s = r.pick(SWEET);
          return num(ans, [[total / b, "frac-basic-one-part"], [total - ans, "frac-basic-unshaded"]], { prompt: `A shop made ${total} ${s}. It sold ${F(a, b)} of them. How many ${s} were sold?`, hint: "'Of' means multiply.", explain: `${F(a, b)} × ${total} = ${total} ÷ ${b} × ${a} = ${ans}.` }); }
        const extra = { prompt: v === 2 ? `Each child drinks ${F(a, b)} litre of milk. How many litres do ${w} children drink?` : `${w} × ${F(a, b)} = ? (simplest form)`, hint: `Think of adding ${F(a, b)}, ${w} times.`, explain: `${w} × ${F(a, b)} = ${frac(`${w} × ${a}`, b)} = ${F(w * a, b)}${gcd(w * a, b) > 1 || w * a > b ? " = " + asMixed(w * a, b) : ""}.` };
        if (v === 1) return fnum(w * a, b, [[`${w * a}/${w * b}`, "frac-mul-whole-both"], [`${w * b + a}/${b}`, "frac-mul-add"], [`${a}/${w * b}`, "frac-mul-cross"]], extra);
        return mc(r, O(S(w * a, b), (w * a) / b), [O(frac(w * a, w * b), a / b, "frac-mul-whole-both"), O(mixed(w, a, b), w + a / b, "frac-mul-add"), Fo(a, w * b, "frac-mul-cross"), Fo(w * a + 1, b)], extra);
      }
      if (level === 2) {
        const [a, b] = proper(r, [2, 3, 4, 5, 6, 7]), [c, d] = proper(r, [3, 4, 5, 8, 9]), t = a * c, u = b * d, L = lcm(b, d);
        const extra = { prompt: `${F(a, b)} × ${F(c, d)} = ? (simplest form)`, hint: "Top × top, bottom × bottom.", explain: `${frac(`${a} × ${c}`, `${b} × ${d}`)} = ${F(t, u)}${gcd(t, u) > 1 ? " = " + S(t, u) : ""}.` };
        const wrongs = [[`${a * d}/${b * c}`, "frac-mul-cross"], [`${a * d + c * b}/${b * d}`, "frac-mul-add"], [`${((a * L) / b) * ((c * L) / d)}/${L}`, "frac-mul-common-den"]];
        if (v === 2) { const name = r.name();
          extra.prompt = `${F(c, d)} of a field is a garden. Marigolds grow on ${F(a, b)} of the garden. What fraction of the whole field has marigolds?`; extra.hint = `Find ${F(a, b)} of ${F(c, d)}.`;
          return mc(r, O(S(t, u), t / u), [Fo(a * d, b * c, "frac-mul-cross"), Fo(a * d + c * b, u, "frac-mul-add"), Fo(((a * L) / b) * ((c * L) / d), L, "frac-mul-common-den"), Fo(t, u + 1)], extra); }
        if (v === 3) extra.prompt = `What is ${F(a, b)} of ${F(c, d)} kg of sugar? Answer in kg (simplest form).`;
        return fnum(t, u, wrongs, extra);
      }
      const [a, b] = proper(r, [2, 3, 4, 5]), [c, d] = proper(r, [2, 3, 4, 5, 7]), w = r.int(1, 4), x = r.int(1, 4);
      const p = w * b + a, q = x * d + c, t = p * q, u = b * d;
      if (v === 3) {
        const [e, f] = proper(r, [3, 4, 5, 6]), total = f * b * r.int(2, 6), used = (total / f) * e, rest = total - used, ans = (rest / b) * a, name = r.name();
        if (!Number.isInteger(ans)) throw new Error("fraction-multiply remainder");
        return num(ans, [[(total / b) * a, "frac-basic-one-part"], [rest, "frac-basic-one-part"], [rest - ans, "frac-basic-unshaded"]], { prompt: `${name} has ${total} stamps. ${name} gives ${F(e, f)} of them to a cousin, and then ${F(a, b)} of the <b>remaining</b> stamps to a friend. How many stamps does the friend get?`, hint: "Find how many are left first.", explain: `Cousin: ${F(e, f)} of ${total} = ${used}. Left: ${rest}. Friend: ${F(a, b)} of ${rest} = ${ans}.` });
      }
      const extra = { prompt: v === 1 ? `${mixed(w, a, b)} × ${mixed(x, c, d)} = ?` : `A rangoli mat is ${mixed(w, a, b)} m long and ${mixed(x, c, d)} m wide. What is its area in square metres?`, hint: "Change both mixed numbers to improper fractions first.", explain: `${F(p, b)} × ${F(q, d)} = ${F(t, u)}${gcd(t, u) > 1 || t > u ? " = " + asMixed(t, u) : ""}.` };
      const sep = w * x * u + a * c;
      if (v === 1) return fnum(t, u, [[`${sep}/${u}`, "frac-mul-mixed"], [`${p * d + q * b}/${u}`, "frac-mul-add"], [`${p * d}/${b * q}`, "frac-mul-cross"]], extra);
      return mc(r, O(asMixed(t, u), t / u), [O(asMixed(sep, u), sep / u, "frac-mul-mixed"), O(asMixed(p * d + q * b, u), (p * d + q * b) / u, "frac-mul-add"), O(asMixed(p * d, b * q), (p * d) / (b * q), "frac-mul-cross"), O(asMixed(t + 1, u), (t + 1) / u)], extra);
    },
  });

  GY.skill({
    id: "fraction-divide", title: "Dividing Fractions", strand: "Fractions", icon: "➗",
    learn: {
      idea: "Dividing asks how many of the second amount fit into the first.",
      steps: ["Keep the first number as it is.", "Change ÷ to × and flip the second number (its reciprocal).", "Multiply and simplify."],
      example: { q: frac(3, 4) + " ÷ " + frac(1, 8) + " = ?", a: frac(3, 4) + " × " + frac(8, 1) + " = " + frac(24, 4) + " = 6" },
    },
    gen(r, level) {
      const v = r.int(1, 3);
      if (level === 1) {
        if (v === 1) { const d = r.int(2, 8), w = r.int(2, 9), ctx = r.pick([["kg of besan", "packet", "kg", "packets can you fill"], ["litres of juice", "glass", "litre", "glasses can you fill"], ["metres of ribbon", "piece", "metre", "pieces can you cut"]]);
          return num(w * d, [[`${w}/${d}`, "frac-div-no-flip"], [`1/${w * d}`, "frac-div-flip-first"]], { prompt: `You have ${w} ${ctx[0]}. Each ${ctx[1]} takes ${F(1, d)} ${ctx[2]}. How many ${ctx[3]}?`, hint: `How many ${F(1, d)}s are in 1 whole?`, explain: `${w} ÷ ${F(1, d)} = ${w} × ${d} = ${w * d}.` }); }
        const [a, b] = proper(r, [2, 3, 4, 5, 6, 7]), w = r.int(2, 6);
        const extra = { prompt: v === 2 ? `${F(a, b)} of a pizza is shared equally by ${w} friends. What fraction of the whole pizza does each one get?` : `${F(a, b)} ÷ ${w} = ? (simplest form)`, hint: `Dividing by ${w} is the same as multiplying by ${F(1, w)}.`, explain: `${F(a, b)} × ${F(1, w)} = ${F(a, b * w)}${gcd(a, b * w) > 1 ? " = " + S(a, b * w) : ""}.` };
        if (v === 3) return fnum(a, b * w, [[`${a * w}/${b}`, "frac-div-no-flip"], [`${b * w}/${a}`, "frac-div-flip-first"]], extra);
        return mc(r, O(S(a, b * w), a / (b * w)), [O(S(a * w, b), (a * w) / b, "frac-div-no-flip"), O(S(b * w, a), (b * w) / a, "frac-div-flip-first"), Fo(a, b + w), Fo(a + 1, b * w)], extra);
      }
      if (level === 2) {
        const [a, b] = proper(r, [2, 3, 4, 5, 7, 8]);
        let c, d;
        do { [c, d] = proper(r, [2, 3, 4, 5, 6, 9]); } while (a * d === c * b);
        const t = a * d, u = b * c;
        const extra = { prompt: `${F(a, b)} ÷ ${F(c, d)} = ? (simplest form)`, hint: "Flip the second fraction and multiply.", explain: `${F(a, b)} × ${F(d, c)} = ${F(t, u)}${gcd(t, u) > 1 || t > u ? " = " + asMixed(t, u) : ""}.` };
        const wrongs = [[`${a * c}/${b * d}`, "frac-div-no-flip"], [`${b * c}/${a * d}`, "frac-div-flip-first"]];
        if (v === 2) return mc(r, O(S(t, u), t / u), [Fo(a * c, b * d, "frac-div-no-flip"), Fo(u, t, "frac-div-flip-first"), Fo(t + 1, u), Fo(t, u + 1)], extra);
        if (v === 3) { extra.prompt = `A rectangle has area ${F(a, b)} m² and length ${F(c, d)} m. What is its width in metres?`; extra.hint = "Width = area ÷ length."; }
        return fnum(t, u, wrongs, extra);
      }
      const [a, b] = proper(r, [2, 3, 4, 5]);
      if (v === 1) {
        const [c, d] = proper(r, [2, 3, 4, 6]), w = r.int(2, 6), x = r.int(1, 3), p = w * b + a, q = x * d + c, t = p * d, u = b * q;
        return fnum(t, u, [[`${p * q}/${b * d}`, "frac-div-no-flip"], [`${u}/${t}`, "frac-div-flip-first"], [`${w * c * b + a * d * x}/${x * b * c}`, "frac-div-mixed"]], { prompt: `${mixed(w, a, b)} ÷ ${mixed(x, c, d)} = ?`, hint: "First write both as improper fractions.", explain: `${F(p, b)} ÷ ${F(q, d)} = ${F(p, b)} × ${F(d, q)} = ${F(t, u)}${gcd(t, u) > 1 || t > u ? " = " + asMixed(t, u) : ""}.` });
      }
      const count = r.int(3, 15), w = r.int(1, 3), p = w * b + a, total = count * p;
      if (v === 2) return num(count, [[`${total * p}/${b * b}`, "frac-div-no-flip"], [`${b * b}/${total * p}`, "frac-div-flip-first"]], { prompt: `A tailor has ${asMixed(total, b)} m of cloth. One kurta needs ${mixed(w, a, b)} m. How many kurtas can the tailor stitch?`, hint: "Divide the total cloth by the cloth for one kurta.", explain: `${F(total, b)} ÷ ${F(p, b)} = ${F(total, b)} × ${F(b, p)} = ${count}.` });
      const [c, d] = proper(r, [3, 4, 5, 6, 7]), k = r.int(2, 6);
      // c/d of a number is k*c, so the number is k*d
      return num(k * d, [[`${k * c * c}/${d}`, "frac-div-no-flip"], [`${d}/${k * c * c}`, "frac-div-flip-first"]], { prompt: `${F(c, d)} of a number is ${k * c}. What is the number?`, hint: `The number is ${k * c} ÷ ${F(c, d)}.`, explain: `${k * c} ÷ ${F(c, d)} = ${k * c} × ${F(d, c)} = ${k * d}.` });
    },
  });

  /* ================= DECIMALS ================= */
  GY.skill({
    id: "decimals-basics", title: "Understanding Decimals", strand: "Decimals", icon: "🔟",
    learn: {
      idea: "Decimals are a neat way to write tenths, hundredths and thousandths.",
      steps: ["The first place after the point is tenths, the next is hundredths, then thousandths.", "Zeros at the end do not change the value: 0.5 = 0.50.", "To compare, check the whole part first, then tenths, then hundredths."],
      example: { q: "Which is bigger, 0.7 or 0.65?", a: "0.7 = 0.70, and 70 hundredths is more than 65 hundredths. So 0.7 is bigger." },
    },
    gen(r, level) {
      const v = r.int(1, 4);
      if (level === 1) {
        if (v === 1) { const w = r.int(0, 9), t = r.int(1, 9), x = D(w + t / 10);
          return num(x, [[`${w * 10 + t}/100`, "dec-place"], [w ? `${t}.${w}` : String(t), "dec-fraction-digits"]], { prompt: `Write ${w ? w + " and " : ""}${F(t, 10)} as a decimal.`, hint: "Tenths go just after the decimal point.", explain: `The ${t} in the tenths place is written just after the point: ${x}.` }); }
        if (v === 2) { const n = r.int(1, 9);
          return { type: "shade", parts: 10, answer: n, tag: "dec-place", prompt: `Shade 0.${n} of the bar.`, hint: "The bar has 10 equal parts. Each part is 0.1.", explain: `0.${n} is ${n} tenth${n > 1 ? "s" : ""}, so shade ${n} part${n > 1 ? "s" : ""}.` }; }
        if (v === 3) { const x = r.int(1, 19) / 10;
          return { type: "line", min: 0, max: 2, step: 0.1, answer: x, labelEvery: 10, tag: "dec-place", wrong: [], prompt: `Mark ${D(x)} on the number line.`, hint: "Each small gap is one tenth (0.1).", explain: `Start at 0 and count ${Math.round(x * 10)} tenths to reach ${D(x)}.` }; }
        const [a, b, c] = r.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3), which = r.int(0, 2), names = ["tens", "ones", "tenths"], vals = [a * 10, b, c / 10], digit = [a, b, c][which];
        return mc(r, V(vals[which]), [V(vals[(which + 1) % 3] / [a, b, c][(which + 1) % 3] * digit, "", "dec-place"), V(vals[(which + 2) % 3] / [a, b, c][(which + 2) % 3] * digit, "", "dec-place"), V(digit / 100, "", "dec-place"), V(digit * 100, "", "dec-place")],
          { prompt: `In the number ${a}${b}.${c}, what is the value of the digit ${digit}?`, hint: "Look at which place the digit is in.", explain: `${digit} is in the ${names[which]} place, so its value is ${D(vals[which])}.` });
      }
      if (level === 2) {
        if (v === 1) { const n = r.int(1, 99), w = r.int(0, 20), x = D(w + n / 100);
          return num(x, [[w + n / 10, "dec-place"], [w + n / 1000, "dec-place"]], { prompt: `Write ${w ? w + " and " : ""}${F(n, 100)} as a decimal.`, hint: "Hundredths need two places after the point.", explain: `${F(n, 100)} = 0.${String(n).padStart(2, "0")}, so the answer is ${x}.` }); }
        if (v === 2) { const t = r.int(2, 9), w = r.int(0, 9), long = (t - 1) * 10 + r.int(1, 9), a = `${w}.${t}`, b = `${w}.${long}`;
          return mc(r, O(a, w + t / 10), [O(b, w + long / 100, "dec-longer-bigger"), O("Both are equal", "eq", "dec-place")],
            { prompt: `Which is greater: ${r.bool() ? `${a} or ${b}` : `${b} or ${a}`}?`, hint: "Write both with two decimal places.", explain: `${a} = ${a}0, and ${a}0 is greater than ${b}.` }); }
        if (v === 3) { const rs = r.int(0, 50), ps = r.bool() ? r.int(1, 9) : r.int(10, 99), pp = String(ps).padStart(2, "0"), x = D(rs + ps / 100);
          return num(x, [[`${rs}.${ps}`, "dec-place"], [rs + ps / 1000, "dec-place"]], { prompt: `Write ${rs ? rs + " rupees " : ""}${ps} paise in rupees, using a decimal.`, hint: "100 paise make 1 rupee.", explain: `${ps} paise = ${F(ps, 100)} rupee = ₹0.${pp}.${rs ? ` In all: ₹${rs}.${pp}.` : ""}` }); }
        const w = r.int(0, 5), t = r.int(1, 8), h = r.int(1, 9);
        const items = [`${w}.${t}`, `${w}.0${h}`, `${w}.${t}${h}`, `${w}.${t + 1}`].map((s) => ({ label: s, v: Number(s) }));
        return order(r, items, false, "dec-longer-bigger", { prompt: "Arrange from smallest to biggest.", hint: "Give every number two decimal places.", explain: items.slice().sort((a, b) => a.v - b.v).map((i) => i.v.toFixed(2)).join(", ") + "." });
      }
      if (v === 1) { const [n, d] = proper(r, [2, 4, 5, 8, 20, 25, 50]), w = r.int(0, 5), x = D(w + n / d);
        return num(x, [[`${w}.${n}${d}`, "dec-fraction-digits"], [`${w + n}.${d}`, "dec-fraction-digits"], [w + n / 10, "dec-place"]], { prompt: `Write ${w ? mixed(w, n, d) : F(n, d)} as a decimal.`, hint: "Make the denominator 10, 100 or 1000.", explain: `${F(n, d)} = ${F((n * (d === 8 ? 1000 : 100)) / d, d === 8 ? 1000 : 100)}, so the answer is ${x}.` }); }
      if (v === 2) { const g = r.bool() ? r.int(1, 99) : r.int(100, 999), kg = r.int(0, 9), u = r.pick([["g", "kg"], ["m", "km"], ["mL", "L"]]), x = D(kg + g / 1000);
        return num(x, [[`${kg}.${g}`, "dec-place"], [kg + g / 100, "dec-place"], [kg * 1000 + g, "dec-place"]], { prompt: `Write ${kg ? kg + " " + u[1] + " " : ""}${g} ${u[0]} in ${u[1]}.`, hint: `1000 ${u[0]} make 1 ${u[1]}.`, explain: `${g} ${u[0]} = ${F(g, 1000)} ${u[1]}, so the answer is ${x} ${u[1]}.` }); }
      if (v === 3) { const w = r.int(0, 9), a = r.int(1, 8), items = distinct(5, () => { const s = r.pick([`${w}.${a}`, `${w}.0${a}`, `${w}.00${a}`, `${w}.${a}0${a}`, `${w}.0${a}${a}`, `${w}.${a}${a}`, `${w}.${a + 1}`]); return { label: s, v: Number(s) }; });
        const desc = r.bool();
        return order(r, items, desc, "dec-longer-bigger", { prompt: `Arrange from ${desc ? "biggest to smallest" : "smallest to biggest"}.`, hint: "Give every number three decimal places.", explain: items.slice().sort((x, y) => (desc ? y.v - x.v : x.v - y.v)).map((i) => i.v.toFixed(3)).join(", ") + "." }); }
      const w = r.int(1, 9), a = r.int(1, 9), b = r.int(1, 9), c = r.int(1, 9), x = (w * 1000 + a * 100 + b * 10 + c) / 1000;
      const wx = (w * 1000 + c * 100 + b * 10 + a) / 1000;
      return num(D(x), [[wx, "dec-place"], [(w * 1000 + a * 100 + b * 10 + c) / 100, "dec-place"]], { prompt: `Write as one decimal: ${w} + ${F(c, 1000)} + ${F(a, 10)} + ${F(b, 100)}`, hint: "Put each part in its own place: tenths, hundredths, thousandths.", explain: `${a} tenths, ${b} hundredths, ${c} thousandths: ${D(x)}.` });
    },
  });

  GY.skill({
    id: "decimal-add", title: "Adding and Subtracting Decimals", strand: "Decimals", icon: "➕",
    learn: {
      idea: "Line up the decimal points, then add or subtract just like whole numbers.",
      steps: ["Write the numbers so the points are one below the other.", "Fill empty places with zeros.", "Add or subtract, and bring the point straight down."],
      example: { q: "3.5 + 1.75 = ?", a: "3.50 + 1.75 = 5.25" },
    },
    gen(r, level) {
      const v = r.int(1, 3);
      // numbers are built as integers with p decimal places, so there is no rounding error
      const make = (p, lo, hi) => { let n = r.int(lo, hi); if (n % 10 === 0) n += r.int(1, 9); return { n, p, x: n / 10 ** p, s: (n / 10 ** p).toFixed(p) }; };
      const align = (a, b, sign) => Math.abs(a.n + sign * b.n) / 10 ** Math.max(a.p, b.p);
      const workedAdd = (a, b, add, res) => { const p = Math.max(a.p, b.p); return `${a.x.toFixed(p)} ${add ? "+" : "−"} ${b.x.toFixed(p)} = ${res.toFixed(p)}.`; };
      if (level === 3 && v === 1) {
        const a = make(3, 1001, 9999), b = make(2, 101, 999), c = make(1, 11, 19), res = round(a.x + b.x - c.x, 3);
        return num(D(res), [[a.x + b.x + c.x, "dec-add-wrong-op"], [(a.n + b.n - c.n) / 1000, "dec-add-align"], [res + 1, "dec-add-borrow"]], { prompt: `${a.s} + ${b.s} − ${c.s} = ?`, hint: "Give each number three decimal places.", explain: `${a.s} + ${b.x.toFixed(3)} = ${(a.x + b.x).toFixed(3)}, then − ${c.x.toFixed(3)} = ${res.toFixed(3)}.` });
      }
      if (level === 3 && v === 2) {
        const note = r.pick([200, 500]), a = make(2, 2000, note * 45), b = make(2, 1000, note * 45), total = round(a.x + b.x, 2), res = round(note - total, 2), name = r.name();
        return mc(r, R(res), [R(total, "dec-add-wrong-op"), R(round(res + 1, 2), "dec-add-borrow"), R(round(note - a.x + b.x, 2), "dec-add-wrong-op"), R(round(res + 10, 2), "dec-add-borrow")],
          { prompt: `${name} buys a book for ${money(a.x)} and a pen set for ${money(b.x)}. ${name} pays with a ${money(note)} note. How much change will ${name} get?`, hint: "Add the prices first, then subtract from the note.", explain: `Total = ${money(total)}. Change = ${money(note)} − ${money(total)} = ${money(res)}.` });
      }
      let a, b;
      if (level === 1) { a = make(1, 11, 99); b = make(1, 11, 99); }
      else if (level === 2) { a = make(r.pick([1, 2]), 101, 999); b = make(3 - a.p, 11, 999); }
      else { a = make(3, 5001, 99999); b = make(1, 11, 49); }
      let add = level === 3 ? false : r.bool();
      if (!add && a.x === b.x) add = true;
      if (!add && a.x < b.x) [a, b] = [b, a];
      const res = round(add ? a.x + b.x : a.x - b.x, 3), op = add ? "+" : "−";
      const wrongs = [[align(a, b, add ? 1 : -1), "dec-add-align"], [round(add ? Math.abs(a.x - b.x) : a.x + b.x, 3), "dec-add-wrong-op"]];
      if (add) { const sa = a.s.split("."), sb = b.s.split("."); wrongs.push([`${+sa[0] + +sb[0]}.${+sa[1] + +sb[1]}`, "dec-add-parts"]); }
      wrongs.push([round(res + 1, 3), "dec-add-borrow"], [round(res + 0.1, 3), "dec-add-borrow"]);
      const extra = { prompt: `${a.s} ${op} ${b.s} = ?`, hint: "Line up the decimal points.", explain: workedAdd(a, b, add, res) };
      if (v === 3) {
        const name = r.name();
        extra.prompt = add ? r.pick([`${name} bought ${a.s} kg of onions and ${b.s} kg of potatoes. What is the total weight in kg?`, `${name} ran ${a.s} km on Monday and ${b.s} km on Tuesday. How many km in all?`])
          : r.pick([`A rope is ${a.s} m long. ${name} cuts off ${b.s} m. How many metres are left?`, `A can had ${a.s} L of milk. ${b.s} L was used. How many litres are left?`]);
      }
      if (v === 1) return num(D(res), wrongs, extra);
      return mc(r, V(res), wrongs.map(([x, tag]) => V(Number(x), "", tag)), extra);
    },
  });

  GY.skill({
    id: "decimal-multiply", title: "Multiplying and Dividing Decimals", strand: "Decimals", icon: "🧮",
    learn: {
      idea: "Multiply as whole numbers, then put the decimal point back.",
      steps: ["Ignore the points and multiply.", "Count the decimal places in both numbers and give the answer that many.", "× 10, 100, 1000 moves the point right. ÷ moves it left."],
      example: { q: "1.2 × 0.3 = ?", a: "12 × 3 = 36. There are 2 decimal places in all, so 0.36." },
    },
    gen(r, level) {
      const v = r.int(1, 3);
      const nz = (lo, hi) => { let n = r.int(lo, hi); if (n % 10 === 0) n += r.int(1, 9); return n; };
      if (level === 1) {
        if (v === 1 || v === 3) {
          const p = r.pick([1, 2, 3]), n = nz(11, 9999), x = n / 10 ** p, k = r.pick([10, 100, 1000]), times = v === 1, res = round(times ? x * k : x / k, 8), other = round(times ? x / k : x * k, 8);
          const exact = (z) => String(round(z, 8));
          return { type: "mcq", ...mc(r, O(exact(res), res), [O(exact(other), other, "dec-mul-direction"), ...(times ? [O(x.toFixed(p) + "0".repeat(String(k).length - 1), x, "dec-mul-zero")] : []), O(exact(res * 10), res * 10, "dec-mul-point"), O(exact(res / 10), res / 10, "dec-mul-point")]),
            prompt: `${x.toFixed(p)} ${times ? "×" : "÷"} ${k} = ?`, hint: `Move the point ${String(k).length - 1} place(s) to the ${times ? "right" : "left"}.`, explain: `Moving the point ${String(k).length - 1} place(s) ${times ? "right" : "left"} gives ${exact(res)}.` };
        }
        const n = nz(2, 99), w = r.int(2, 9), x = n / 10, res = round(x * w, 2);
        return num(D(res), [[res * 10, "dec-mul-point"], [res / 10, "dec-mul-point"], [x + w, "dec-mul-add"]], { prompt: `${x.toFixed(1)} × ${w} = ?`, hint: `First find ${n} × ${w}.`, explain: `${n} × ${w} = ${n * w}. One decimal place gives ${D(res)}.` });
      }
      if (level === 2) {
        if (v === 1) {
          const a = nz(11, 99), b = nz(2, 49), res = (a * b) / 100;
          return num(D(res), [[res * 10, "dec-mul-point"], [res * 100, "dec-mul-point"], [(a + b) / 10, "dec-mul-add"]], { prompt: `${(a / 10).toFixed(1)} × ${(b / 10).toFixed(1)} = ?`, hint: "The answer has 2 decimal places.", explain: `${a} × ${b} = ${a * b}. Two decimal places: ${D(res)}.` });
        }
        if (v === 2) {
          const price = r.int(40, 240) / 2, kg = r.int(3, 19) / 2, res = round(price * kg, 2), item = r.pick(["apples", "mangoes", "tomatoes", "paneer", "kaju katli", "rice"]);
          return mc(r, R(res), [R(res * 10, "dec-mul-point"), R(res / 10, "dec-mul-point"), R(price + kg, "dec-mul-add"), R(res + price, "dec-mul-add")],
            { prompt: `1 kg of ${item} costs ${money(price)}. What is the cost of ${D(kg)} kg?`, hint: "Cost = price of 1 kg × number of kg.", explain: `${D(price)} × ${D(kg)} = ${money(res)}.` });
        }
        const w = r.int(2, 9), q = nz(11, 199), total = (q * w) / 10, res = q / 10;
        return num(D(res), [[res * 10, "dec-mul-point"], [res / 10, "dec-mul-point"], [total * w, "dec-mul-add"]], { prompt: `A ribbon ${D(total)} m long is cut into ${w} equal pieces. How long is each piece in metres?`, hint: "Divide, and keep the point in line.", explain: `${D(total)} ÷ ${w} = ${D(res)}.` });
      }
      if (v === 1) {
        const a = nz(101, 999), b = nz(11, 99), res = (a * b) / 1000;
        return num(D(res), [[res * 10, "dec-mul-point"], [res / 10, "dec-mul-point"], [a / 100 + b / 10, "dec-mul-add"]], { prompt: `${(a / 100).toFixed(2)} × ${(b / 10).toFixed(1)} = ?`, hint: "Count the decimal places in both numbers.", explain: `${a} × ${b} = ${a * b}. Three decimal places: ${D(res)}.` });
      }
      if (v === 2) {
        const d = r.pick([2, 3, 4, 5, 6, 8, 12, 15, 25]), q = nz(11, 99), total = (q * d) / 100, divisor = d / 10, res = q / 10;
        return num(D(res), [[res * 10, "dec-mul-point"], [res / 10, "dec-mul-point"], [total * divisor, "dec-mul-add"]], { prompt: `${D(total)} ÷ ${D(divisor)} = ?`, hint: "Multiply both numbers by 10 so you divide by a whole number.", explain: `${D(total)} ÷ ${D(divisor)} = ${D(total * 10)} ÷ ${d} = ${D(res)}.` });
      }
      const l = nz(21, 99), w = nz(11, 59), res = (l * w) / 100;
      return mc(r, V(res, "m²"), [V(res * 10, "m²", "dec-mul-point"), V(res / 10, "m²", "dec-mul-point"), V((l + w) / 10, "m²", "dec-mul-add"), V((2 * (l + w)) / 10, "m²", "dec-mul-add")],
        { prompt: `A room is ${D(l / 10)} m long and ${D(w / 10)} m wide. What is its area?`, visual: GY.svg.rect(D(l / 10) + " m", D(w / 10) + " m", l / w), hint: "Area = length × width.", explain: `${D(l / 10)} × ${D(w / 10)} = ${D(res)} m².` });
    },
  });

  /* ================= RATIONAL NUMBERS ================= */
  GY.skill({
    id: "rational-numbers", title: "Rational Numbers", strand: "Number System", icon: "⚖️",
    learn: {
      idea: "A rational number is any number that can be written as p/q, where p and q are integers and q is not zero.",
      steps: ["Standard form has a positive denominator and no common factor.", "On the number line, negative numbers are to the left of zero; further left means smaller.", "Add, subtract, multiply and divide like fractions, keeping track of the signs."],
      example: { q: "Write " + frac(6, "−8") + " in standard form.", a: "Divide top and bottom by −2: −" + frac(3, 4) + "." },
    },
    gen(r, level) {
      const v = r.int(1, 4);
      const signed = (dens) => { const [n, d] = proper(r, dens); return [r.bool(0.6) ? -n : n, d]; };
      if (level === 1) {
        if (v === 1) {
          const [n, d] = proper(r, [2, 3, 4, 5, 7, 8, 9]), k = r.int(2, 7), negDen = r.bool();
          return fnum(-n, d, [[`${n}/${d}`, "rat-sign"], [`${-d}/${n}`, "rat-standard"]], { prompt: `Write ${negDen ? frac(n * k, "−" + d * k) : "−" + frac(n * k, d * k)} in standard form.`, hint: "Make the denominator positive and remove common factors. Type a minus sign if needed.", explain: `Divide top and bottom by ${k}. The number is negative, so the answer is ${F(-n, d)}.` });
        }
        if (v === 2) {
          const d = r.int(3, 11), [a, b] = r.sample(Array.from({ length: 2 * d }, (_, i) => -(i + 1)).filter((x) => x % d !== 0), 2), big = Math.max(a, b), small = Math.min(a, b);
          return mc(r, Fo(big, d), [Fo(small, d, "rat-neg-order"), O("They are equal", "eq", "rat-neg-order")], { prompt: `Which is greater: ${F(a, d)} or ${F(b, d)}?`, hint: "On a number line, which one is closer to zero?", explain: `${F(big, d)} is to the right of ${F(small, d)} on the number line, so it is greater.` });
        }
        if (v === 3) {
          const d = r.pick([4, 5, 8]), n = r.pick(Array.from({ length: 2 * d - 1 }, (_, i) => i + 1).filter((x) => x !== d)), ans = -n / d;
          return { type: "line", min: -2, max: 2, step: 1 / d, answer: ans, labelEvery: d, tag: "rat-sign", wrong: [{ value: -ans, tag: "rat-sign" }], prompt: `Mark ${F(-n, d)} on the number line.`, hint: "Negative numbers are on the left of 0.", explain: `Start at 0 and move ${n} gap${n > 1 ? "s" : ""} of ${F(1, d)} to the left.` };
        }
        const [n, d] = signed([3, 4, 5, 7, 8, 9, 11]), inv = r.bool();
        return mc(r, inv ? Fo(-n, d) : Fo(n < 0 ? -d : d, Math.abs(n)), [Fo(n, d, "rat-sign"), inv ? Fo(n < 0 ? -d : d, Math.abs(n), "rat-inverse-mix") : Fo(-n, d, "rat-inverse-mix"), inv ? Fo(n < 0 ? d : -d, Math.abs(n), "rat-inverse-mix") : Fo(n < 0 ? d : -d, Math.abs(n), "rat-sign")],
          { prompt: `What is the ${inv ? "additive inverse" : "reciprocal (multiplicative inverse)"} of ${F(n, d)}?`, hint: inv ? "Which number adds to it to give 0?" : "Which number multiplies with it to give 1?", explain: inv ? `${F(n, d)} + (${F(-n, d)}) = 0.` : `${F(n, d)} × ${F(n < 0 ? -d : d, Math.abs(n))} = 1. Flip the fraction and keep the sign.` });
      }
      if (level === 2) {
        if (v === 4) {
          const items = distinct(4, () => { const [n, d] = signed([2, 3, 4, 5, 6]); return { n, d, v: n / d }; });
          return order(r, items.map((f) => ({ label: F(f.n, f.d), v: f.v })), false, "rat-neg-order", { prompt: "Arrange from smallest to greatest.", hint: "Negatives are smaller than positives. Use a common denominator.", explain: items.slice().sort((a, b) => a.v - b.v).map((f) => `${F(f.n, f.d)} = ${F((f.n * 60) / f.d, 60)}`).join(", ") + "." });
        }
        let a, b, c, d;
        do { [a, b] = signed([2, 3, 4, 5, 6]); [c, d] = signed([3, 4, 6, 8]); if (a > 0 && c > 0) a = -a; } while (b === d);
        const add = r.bool(), L = lcm(b, d), x = (a * L) / b, y = (c * L) / d, t = add ? x + y : x - y, op = add ? "+" : "−";
        const cs = c < 0 ? `(${F(c, d)})` : F(c, d);
        const extra = { prompt: `${F(a, b)} ${op} ${cs} = ?`, hint: `Use denominator ${L}. Be careful with the signs.`, explain: `${F(a, b)} = ${F(x, L)}, ${F(c, d)} = ${F(y, L)}. ${F(x, L)} ${op} ${y < 0 ? "(" + F(y, L) + ")" : F(y, L)} = ${F(t, L)}${gcd(t, L) > 1 && t ? " = " + S(t, L) : ""}.` };
        const other = add ? x - y : x + y;
        if (v === 1) return mc(r, O(t ? S(t, L) : "0", t / L), [Fo(-t, L, "rat-sign"), Fo(other, L, "rat-sign"), Fo(add ? a + c : a - c, b + d, "rat-add-den"), Fo(add ? a + c : a - c, L, "rat-no-convert"), Fo(t + 1, L)], extra);
        return t === 0 ? num("0", [[`${other}/${L}`, "rat-sign"]], extra)
          : fnum(t, L, [[`${-t}/${L}`, "rat-sign"], [`${other}/${L}`, "rat-sign"], [`${add ? a + c : a - c}/${b + d}`, "rat-add-den"], [`${add ? a + c : a - c}/${L}`, "rat-no-convert"]], extra);
      }
      let [a, b] = signed([2, 3, 4, 5, 7, 8]);
      const [c, d] = signed([3, 4, 5, 9]);
      if (a > 0 && c > 0) a = -a;
      const cs = c < 0 ? `(${F(c, d)})` : F(c, d);
      if (v === 1 || v === 2) {
        const mul = v === 1, t = mul ? a * c : a * d * Math.sign(c), u = mul ? b * d : b * Math.abs(c);
        const slip = mul ? [`${a * d * Math.sign(c)}/${b * Math.abs(c)}`, "frac-mul-cross"] : [`${a * c}/${b * d}`, "frac-div-no-flip"];
        return fnum(t, u, [[`${-t}/${u}`, "rat-sign"], slip], { prompt: `${F(a, b)} ${mul ? "×" : "÷"} ${cs} = ?`, hint: mul ? "Same signs give a positive answer, different signs give negative." : "Multiply by the reciprocal of the second number.", explain: `${F(a, b)} × ${mul ? cs : F(c < 0 ? -d : d, Math.abs(c))}. The answer is ${F(t, u)}${gcd(t, u) > 1 ? " = " + S(t, u) : ""}.` });
      }
      if (v === 3) {
        const L = lcm(b, d), x = (a * L) / b, y = (c * L) / d, t = y - x;
        const extra = { prompt: `What should be added to ${F(a, b)} to get ${F(c, d)}?`, hint: "Subtract the first number from the second.", explain: `${F(c, d)} − (${F(a, b)}) = ${F(y, L)} − (${F(x, L)}) = ${F(t, L)}${gcd(t, L) > 1 && t ? " = " + S(t, L) : ""}.` };
        return t === 0 ? num("0", [[`${x + y}/${L}`, "rat-sign"]], extra) : fnum(t, L, [[`${-t}/${L}`, "rat-sign"], [`${x + y}/${L}`, "rat-sign"], [`${c - a}/${L}`, "rat-no-convert"]], extra);
      }
      // a rational number strictly between two others
      const q = r.int(3, 11), p = r.int(-9, 6), mid = 2 * p + 1;
      return mc(r, Fo(mid, 2 * q), [Fo(-mid, 2 * q, "rat-sign"), Fo(2 * p - 1, 2 * q, "rat-neg-order"), Fo(2 * p + 3, 2 * q, "rat-neg-order")], { prompt: `Which rational number lies between ${F(p, q)} and ${F(p + 1, q)}?`, hint: `Write both with denominator ${2 * q}.`, explain: `${F(p, q)} = ${F(2 * p, 2 * q)} and ${F(p + 1, q)} = ${F(2 * p + 2, 2 * q)}. ${F(mid, 2 * q)} is in between.` });
    },
  });

  /* ================= PERCENTAGE AND MONEY ================= */
  GY.skill({
    id: "percentage", title: "Percentage", strand: "Comparing Quantities", icon: "💯",
    learn: {
      idea: "Per cent means 'out of 100'.",
      steps: ["x% means x out of 100.", "To find x% of a number, multiply the number by x and divide by 100.", "To change a fraction into a percentage, multiply by 100."],
      example: { q: "What is 20% of ₹350?", a: "20 × 350 ÷ 100 = ₹70" },
    },
    gen(r, level) {
      const v = r.int(1, 4);
      if (level === 1) {
        if (v === 1) {
          const parts = r.pick([10, 20]), k = r.int(1, parts - 1), pct = (k * 100) / parts;
          return { type: "shade", parts, answer: k, tag: "pct-as-amount", prompt: `Shade ${pct}% of the bar.`, hint: `The whole bar is 100%. Each of the ${parts} parts is ${100 / parts}%.`, explain: `${pct} ÷ ${100 / parts} = ${k} parts.` };
        }
        if (v === 2) {
          const [n, d] = proper(r, [2, 4, 5, 10, 20, 25, 50]), pct = (n * 100) / d;
          return num(pct, [[n, "pct-convert"], [n / d, "pct-convert"], [d, "pct-convert"]], { prompt: `Write ${F(n, d)} as a percentage (type just the number).`, hint: "Make the denominator 100.", explain: `${F(n, d)} × 100 = ${pct}%.` });
        }
        if (v === 3) {
          const n = r.bool() ? r.int(1, 9) : r.int(11, 99);
          return mc(r, V(n / 100), [V(n / 10, "", "pct-convert"), V(n / 1000, "", "pct-convert"), V(n, "", "pct-as-amount")], { prompt: `Write ${n}% as a decimal.`, hint: "Per cent means divide by 100.", explain: `${n}% = ${F(n, 100)} = ${D(n / 100)}.` });
        }
        const pct = r.pick([10, 20, 25, 50, 75]), total = 20 * r.int(2, 30), ans = (total * pct) / 100;
        return num(ans, [[pct, "pct-as-amount"], [total / pct, "pct-divide"], [total - ans, "pct-part-asked"]], { prompt: `What is ${pct}% of ${total}?`, hint: `${pct}% means ${pct} out of every 100.`, explain: `${pct} × ${total} ÷ 100 = ${ans}.` });
      }
      if (level === 2) {
        if (v === 1) {
          const pct = r.int(2, 19) * 5, total = 20 * r.int(3, 100), ans = (total * pct) / 100, item = r.pick(["school has " + total + " children. " + pct + "% of them are girls. How many girls are there?", "farmer grew " + total + " kg of wheat and sold " + pct + "% of it. How many kg were sold?", "library has " + total + " books. " + pct + "% are in Hindi. How many books are in Hindi?"]);
          return num(ans, [[pct, "pct-as-amount"], [total / pct, "pct-divide"], [total - ans, "pct-part-asked"]], { prompt: `A ${item}`, hint: `Find ${pct}% of ${total}.`, explain: `${pct} × ${total} ÷ 100 = ${ans}.` });
        }
        if (v === 2) {
          const out = r.pick([20, 25, 40, 50, 75, 80, 200]), step = out / gcd(out, 100), got = step * r.int(Math.ceil(out / 3 / step), Math.floor((out - 1) / step)), pct = (got * 100) / out, name = r.name();
          return mc(r, P(pct), [P(got, "pct-as-amount"), P(out - got, "pct-base"), P(100 - pct, "pct-part-asked"), P(pct + 5), P(pct - 5)], { prompt: `${name} scored ${got} marks out of ${out} in a maths test. What percentage is that?`, hint: "Marks got ÷ total marks × 100.", explain: `${got} ÷ ${out} × 100 = ${D(pct)}%.` });
        }
        if (v === 3) {
          const pct = r.int(2, 18) * 5, total = 100 * r.int(2, 40), part = (total * pct) / 100, name = r.name();
          return mc(r, R(total - part), [R(part, "pct-part-asked"), R(total - pct, "pct-as-amount"), R(total + part, "pct-part-asked"), R(total - part + 100)], { prompt: `${name}'s family earns ${money(total)} in a week and spends ${pct}% of it. How much money is saved?`, hint: "Find the amount spent, then subtract.", explain: `Spent = ${money(part)}. Saved = ${money(total)} − ${money(part)} = ${money(total - part)}.` });
        }
        const k = r.pick([2, 4, 5, 10, 20]), whole = k * r.int(3, 20), part = whole / k * r.int(1, k - 1), pct = (part * 100) / whole, u = r.pick([["paise", "rupees", 100], ["cm", "m", 100]]);
        const big = r.int(1, 5), small = big * r.pick([5, 10, 20, 25, 40, 50, 75]);
        return r.bool() ? num(pct, [[part, "pct-as-amount"], [(whole * 100) / part, "pct-base"], [100 - pct, "pct-part-asked"]], { prompt: `What percentage of ${whole} is ${part}? (type just the number)`, hint: "Part ÷ whole × 100.", explain: `${part} ÷ ${whole} × 100 = ${D(pct)}%.` })
          : num(small / big, [[small, "pct-as-amount"], [big / small, "pct-base"]], { prompt: `What percentage of ${big} ${big === 1 ? u[1].slice(0, u[1] === "m" ? 1 : -1) : u[1]} is ${small} ${u[0]}? (type just the number)`, hint: "Make the units the same first.", explain: `${big} ${u[1]} = ${big * u[2]} ${u[0]}. ${small} ÷ ${big * u[2]} × 100 = ${D(small / big)}%.` });
      }
      if (v === 1) {
        const old = 20 * r.int(5, 100), pct = r.int(1, 12) * 5, up = r.bool(), ch = (old * pct) / 100, now = up ? old + ch : old - ch, item = r.pick(["cricket bat", "school bag", "bicycle", "pair of shoes"]);
        return mc(r, P(pct), [P(ch, "pct-as-amount"), P(round((ch * 100) / now, 2), "pct-base"), P(round((now * 100) / old, 2), "pct-part-asked"), P(pct + 5), P(pct + 10)],
          { prompt: `The price of a ${item} changed from ${money(old)} to ${money(now)}. What is the percentage ${up ? "increase" : "decrease"}?`, hint: "Change ÷ original price × 100.", explain: `Change = ${money(ch)}. ${ch} ÷ ${old} × 100 = ${pct}%.` });
      }
      if (v === 2) {
        const pct = r.pick([5, 10, 15, 20, 25, 30, 40, 60, 75]), whole = 20 * r.int(3, 60), part = (whole * pct) / 100;
        return num(whole, [[(part * pct) / 100, "pct-base"], [part + pct, "pct-as-amount"], [part + (part * pct) / 100, "pct-base"]], { prompt: `${pct}% of the students in a school play kho-kho. That is ${part} students. How many students are in the school?`, hint: `${pct}% is ${part}. First find 1%.`, explain: `1% = ${part} ÷ ${pct} = ${D(part / pct)}. 100% = ${D(part / pct)} × 100 = ${whole}.` });
      }
      if (v === 3) {
        const a = r.pick([10, 20, 30, 40, 50]), b = r.pick([10, 20, 30, 40, 50]), base = 100 * r.int(2, 50), up = (base * (100 + a)) / 100, res = (up * (100 - b)) / 100;
        return mc(r, R(res), [R((base * (100 + a - b)) / 100, "pct-successive"), R(up, "pct-part-asked"), R((base * (100 - b)) / 100, "pct-base"), R(res + 100)], { prompt: `A toy costs ${money(base)}. Its price goes up by ${a}% and then comes down by ${b}%. What is the price now?`, hint: "The second change is on the new price.", explain: `After the rise: ${money(up)}. ${b}% of that is ${money(up - res)}. New price: ${money(res)}.` });
      }
      const o = 200 * r.int(10, 200), pct = r.int(1, 8) * 5, up = r.bool(), ch = (o * pct) / 100, now = up ? o + ch : o - ch;
      return num(now, [[o + (up ? pct : -pct), "pct-as-amount"], [ch, "pct-part-asked"], [up ? o - ch : o + ch, "pct-part-asked"]], { prompt: `A town had ${inr(o)} people. The number ${up ? "increased" : "decreased"} by ${pct}%. What is the population now?`, hint: `Find ${pct}% of the old number first.`, explain: `${pct}% of ${inr(o)} = ${inr(ch)}. New population = ${inr(now)}.` });
    },
  });

  GY.skill({
    id: "profit-loss", title: "Profit, Loss and Discount", strand: "Comparing Quantities", icon: "🛍️",
    learn: {
      idea: "If you sell for more than you paid you make a profit; for less, a loss.",
      steps: ["Profit = selling price − cost price. Loss = cost price − selling price.", "Profit % and loss % are always worked out on the cost price.", "Discount is taken off the marked price."],
      example: { q: "A bat bought for ₹400 is sold for ₹500. Find the profit %.", a: "Profit = ₹100. 100 ÷ 400 × 100 = 25%." },
    },
    gen(r, level) {
      const v = r.int(1, 3), item = r.pick(["cricket bat", "school bag", "kite set", "football", "wall clock", "sari", "toy train", "table fan"]), name = r.name();
      const pct = r.pick([5, 10, 15, 20, 25, 30, 40]), cp = 100 * r.int(2, 30), ch = (cp * pct) / 100, gain = r.bool(), sp = gain ? cp + ch : cp - ch, word = gain ? "profit" : "loss";
      if (level === 1) {
        if (v === 1) return num(ch, [[cp + sp, "pl-swap"]], { prompt: `${name} bought a ${item} for ${money(cp)} and sold it for ${money(sp)}. How many rupees was the ${word}?`, hint: "Find the difference between the two prices.", explain: `${gain ? `${sp} − ${cp}` : `${cp} − ${sp}`} = ${ch}. The ${word} is ${money(ch)}.` });
        if (v === 2) return mc(r, R(sp), [R(gain ? cp - ch : cp + ch, "pl-swap"), R(ch, "pl-only-change"), R(sp + 100), R(cp)], { prompt: `${name} bought a ${item} for ${money(cp)} and sold it at a ${word} of ${money(ch)}. What was the selling price?`, hint: gain ? "A profit means it was sold for more." : "A loss means it was sold for less.", explain: `${cp} ${gain ? "+" : "−"} ${ch} = ${sp}. Selling price ${money(sp)}.` });
        return mc(r, O(`${gain ? "Profit" : "Loss"} of ${money(ch)}`), [O(`${gain ? "Loss" : "Profit"} of ${money(ch)}`, undefined, "pl-swap"), O(`${gain ? "Profit" : "Loss"} of ${money(sp)}`, undefined, "pl-only-change"), O(`${gain ? "Loss" : "Profit"} of ${money(cp + sp)}`, undefined, "pl-swap")], { prompt: `A shopkeeper buys a ${item} for ${money(cp)} and sells it for ${money(sp)}. What happens?`, hint: "Is the selling price more or less than the cost price?", explain: `Selling price is ${gain ? "more" : "less"} than cost price, so there is a ${word} of ${money(ch)}.` });
      }
      if (level === 2) {
        const onSp = round((ch * 100) / sp, 2);
        const extra = { prompt: `${name} bought a ${item} for ${money(cp)} and sold it for ${money(sp)}. Find the ${word} percentage.`, hint: `${gain ? "Profit" : "Loss"} % = ${word} ÷ cost price × 100.`, explain: `${gain ? "Profit" : "Loss"} = ${money(ch)}. ${ch} ÷ ${cp} × 100 = ${pct}%.` };
        if (v === 1) return num(pct, [[onSp, "pl-base-sp"], [ch, "pl-amount-as-pct"]], { ...extra, prompt: extra.prompt + " (type just the number)" });
        if (v === 2) return mc(r, P(pct), [P(onSp, "pl-base-sp"), P(ch, "pl-amount-as-pct"), P(pct + 5), P(pct + 10)], extra);
        const off = (cp * pct) / 100;
        return mc(r, R(cp - off), [R(off, "pl-only-change"), R(cp - pct, "pl-amount-as-pct"), R(cp + off, "pl-swap"), R(cp - off - 50)], { prompt: `A ${item} has a marked price of ${money(cp)}. The shop gives a ${pct}% discount. What do you pay?`, hint: "Find the discount first, then subtract.", explain: `Discount = ${pct}% of ${cp} = ${money(off)}. You pay ${money(cp - off)}.` });
      }
      if (v === 1) {
        const extraCost = 100 * r.int(1, 5), total = cp + extraCost, p = r.pick([10, 20, 25, 30]), s = (total * (100 + p)) / 100;
        return mc(r, P(p), [P(round(((s - cp) * 100) / cp, 2), "pl-overhead"), P(round(((s - total) * 100) / s, 2), "pl-base-sp"), P(s - total, "pl-amount-as-pct"), P(p + 5)], { prompt: `${name} bought an old scooter for ${money(cp * 10)}, spent ${money(extraCost * 10)} on repairs and sold it for ${money(s * 10)}. Find the profit percentage.`, hint: "Repair cost is part of the cost price.", explain: `Cost price = ${money(total * 10)}. Profit = ${money((s - total) * 10)}. ${(s - total) * 10} ÷ ${total * 10} × 100 = ${p}%.` });
      }
      if (v === 2) {
        const wrongBase = round((sp * 100) / (100 + (gain ? -pct : pct)), 2);
        return num(cp, [[(sp * (100 + (gain ? -pct : pct))) / 100, "pl-base-sp"], [gain ? sp - pct : sp + pct, "pl-amount-as-pct"], [wrongBase, "pl-swap"]], { prompt: `${name} sold a ${item} for ${money(sp)} and made a ${word} of ${pct}%. What was the cost price in rupees?`, hint: `The selling price is ${100 + (gain ? pct : -pct)}% of the cost price.`, explain: `${100 + (gain ? pct : -pct)}% of CP = ${sp}. CP = ${sp} × 100 ÷ ${100 + (gain ? pct : -pct)} = ${money(cp)}.` });
      }
      const mp = 200 * r.int(3, 30), disc = r.pick([10, 20, 25, 30]), buy = (mp * r.pick([50, 60])) / 100, s = (mp * (100 - disc)) / 100, profit = s - buy;
      return mc(r, R(profit), [R(mp - buy, "pl-only-change"), R(s, "pl-only-change"), R(mp - disc - buy, "pl-amount-as-pct"), R(profit + 100)], { prompt: `A shopkeeper buys a ${item} for ${money(buy)}, marks it at ${money(mp)} and gives a ${disc}% discount. How much profit does the shopkeeper make?`, hint: "First find the selling price after the discount.", explain: `Selling price = ${mp} − ${(mp * disc) / 100} = ${s}. Profit = ${s} − ${buy} = ${money(profit)}.` });
    },
  });

  GY.skill({
    id: "simple-interest", title: "Simple Interest", strand: "Comparing Quantities", icon: "🏦",
    learn: {
      idea: "Interest is the extra money paid for using someone's money.",
      steps: ["P is the money borrowed or saved, R is the rate per year, T is the time in years.", "Simple interest = P × R × T ÷ 100.", "Amount = P + interest."],
      example: { q: "Find the simple interest on ₹2,000 at 5% a year for 3 years.", a: "2000 × 5 × 3 ÷ 100 = ₹300" },
    },
    gen(r, level) {
      const v = r.int(1, 3), name = r.name(), rate = r.int(3, 12);
      let p = 500 * r.int(2, 40), t = r.int(2, 5);
      const si = (p * rate * t) / 100;
      if (level === 1) {
        t = r.int(1, 4);
        const I = (p * rate * t) / 100, one = (p * rate) / 100;
        const extra = { prompt: `Find the simple interest on ${money(p)} at ${rate}% per year for ${t} year${t > 1 ? "s" : ""}.`, hint: "SI = P × R × T ÷ 100.", explain: `${p} × ${rate} × ${t} ÷ 100 = ${money(I)}.` };
        if (v === 1) return num(I, [[one, "si-no-time"], [p + I, "si-amount"], [p * rate * t, "si-formula"]], extra);
        if (v === 2) extra.prompt = `${name} puts ${money(p)} in a bank that gives ${rate}% simple interest each year. How much interest will ${name} get after ${t} year${t > 1 ? "s" : ""}?`;
        return mc(r, R(I), [R(one, "si-no-time"), R(p + I, "si-amount"), R(I * 10, "si-formula"), R(I + 100), R(I + 50)], extra);
      }
      if (level === 2) {
        if (v === 3) {
          const P2 = 1200 * r.int(1, 25), m = r.pick([3, 4, 6, 8, 9, 15, 18]), I = (P2 * rate * m) / 1200;
          return num(I, [[(P2 * rate * m) / 100, "si-months"], [(P2 * rate) / 100, "si-no-time"], [P2 + I, "si-amount"]], { prompt: `Find the simple interest in rupees on ${money(P2)} at ${rate}% per year for ${m} months.`, hint: "Change months into years: months ÷ 12.", explain: `T = ${F(m, 12)} year. SI = ${P2} × ${rate} × ${m} ÷ (100 × 12) = ${money(I)}.` });
        }
        const extra = { prompt: `${name} borrows ${money(p)} at ${rate}% simple interest per year. How much must be paid back after ${t} years?`, hint: "Amount = principal + interest.", explain: `SI = ${p} × ${rate} × ${t} ÷ 100 = ${money(si)}. Amount = ${p} + ${si} = ${money(p + si)}.` };
        if (v === 1) return num(p + si, [[si, "si-amount"], [p + (p * rate) / 100, "si-no-time"]], extra);
        return mc(r, R(p + si), [R(si, "si-amount"), R(p + (p * rate) / 100, "si-no-time"), R(p - si, "si-formula"), R(p + si + 100)], extra);
      }
      if (v === 1) return num(rate, [[round(((p + si) * 100) / (p * t), 2), "si-amount"], [rate * t, "si-no-time"]], { prompt: `${money(p)} earns ${money(si)} as simple interest in ${t} years. What is the rate per cent per year? (type just the number)`, hint: "R = SI × 100 ÷ (P × T).", explain: `${si} × 100 ÷ (${p} × ${t}) = ${rate}%.` });
      if (v === 2) return num(t, [[round(((p + si) * 100) / (p * rate), 2), "si-amount"], [round((si * 100) / p, 2), "si-formula"]], { prompt: `In how many years will ${money(p)} grow to ${money(p + si)} at ${rate}% simple interest per year?`, hint: "First find the interest. Then T = SI × 100 ÷ (P × R).", explain: `SI = ${p + si} − ${p} = ${si}. T = ${si} × 100 ÷ (${p} × ${rate}) = ${t} years.` });
      return mc(r, R(p), [R(si, "si-amount"), R((si * 100) / rate, "si-no-time"), R((si * rate * t) / 100, "si-formula"), R(p + 500), R(p + 1000)], { prompt: `What sum of money gives ${money(si)} simple interest in ${t} years at ${rate}% per year?`, hint: "P = SI × 100 ÷ (R × T).", explain: `${si} × 100 ÷ (${rate} × ${t}) = ${money(p)}.` });
    },
  });

  GY.skill({
    id: "compound-interest", title: "Compound Interest", strand: "Comparing Quantities", icon: "📈",
    learn: {
      idea: "In compound interest, you also earn interest on your earlier interest.",
      steps: ["Find the interest for the first year and add it to the money.", "Use this new amount to find the next year's interest.", "Compound interest = final amount − starting money. A short way: A = P × (1 + R/100) multiplied T times."],
      example: { q: "Find the compound interest on ₹1,000 at 10% for 2 years.", a: "Year 1: ₹1,100. Year 2: ₹1,100 + ₹110 = ₹1,210. CI = ₹210." },
    },
    gen(r, level) {
      const v = r.int(1, 3), name = r.name(), rate = r.pick([5, 10, 20]);
      const grow = (p, pc, n) => { let a = p; for (let i = 0; i < n; i++) a = round(a + (a * pc) / 100, 2); return a; };
      if (level === 1) {
        const p = 400 * r.int(2, 30), a1 = grow(p, rate, 1), a2 = grow(p, rate, 2), i1 = a1 - p, i2 = a2 - a1;
        if (v === 1) return num(i2, [[i1, "ci-simple"], [a2, "ci-amount"], [a2 - p, "ci-amount"]], { prompt: `${money(p)} is kept at ${rate}% compound interest per year. How many rupees of interest are earned in the <b>second</b> year alone?`, hint: "In year 2, the interest is on the amount after year 1.", explain: `After year 1: ${money(a1)}. Year 2 interest = ${rate}% of ${a1} = ${money(i2)}.` });
        const extra = { prompt: `${name} saves ${money(p)} at ${rate}% compound interest per year. What is the amount after 2 years?`, hint: "Work out one year at a time.", explain: `Year 1: ${p} + ${i1} = ${a1}. Year 2: ${a1} + ${i2} = ${money(a2)}.` };
        if (v === 2) return num(a2, [[p + 2 * i1, "ci-simple"], [a1, "ci-one-period"], [a2 - p, "ci-amount"]], extra);
        return mc(r, R(a2), [R(p + 2 * i1, "ci-simple"), R(a1, "ci-one-period"), R(a2 - p, "ci-amount"), R(a2 + 100)], extra);
      }
      if (level === 2) {
        if (v === 1) {
          const p = 2000 * r.int(1, 25), a = grow(p, rate, 2), ci = a - p, s = (p * rate * 2) / 100;
          return mc(r, R(ci), [R(s, "ci-simple"), R(a, "ci-amount"), R((p * rate) / 100, "ci-one-period"), R(ci + 100)], { prompt: `Find the compound interest on ${money(p)} for 2 years at ${rate}% per year, compounded every year.`, hint: "CI = final amount − principal.", explain: `Amount = ${money(a)}. CI = ${a} − ${p} = ${money(ci)}.` });
        }
        const up = v === 2, p = 2000 * r.int(2, 40), pc = up ? rate : -rate, a = grow(p, pc, 2), item = r.pick(["scooter", "computer", "tractor", "car"]);
        return num(a, [[p + (2 * p * pc) / 100, "ci-simple"], [grow(p, pc, 1), "ci-one-period"], [up ? grow(p, -rate, 2) : grow(p, rate, 2), up ? "ci-simple" : "ci-decrease"]], { prompt: up ? `A village has ${inr(p)} people. The population grows by ${rate}% every year. What will it be after 2 years?` : `A ${item} is worth ${money(p)}. Its value falls by ${rate}% every year. What will it be worth (in rupees) after 2 years?`, hint: "Apply the change one year at a time.", explain: `After year 1: ${inr(grow(p, pc, 1))}. After year 2: ${inr(a)}.` });
      }
      if (v === 1) {
        const p = 8000 * r.int(1, 10), a = grow(p, rate, 3), ci = a - p;
        return mc(r, R(ci), [R((p * rate * 3) / 100, "ci-simple"), R(a, "ci-amount"), R(grow(p, rate, 2) - p, "ci-one-period"), R(ci + 200)], { prompt: `Find the compound interest on ${money(p)} for 3 years at ${rate}% per year, compounded every year.`, hint: "Do three years, one at a time.", explain: `Year 1: ${inr(grow(p, rate, 1))}. Year 2: ${inr(grow(p, rate, 2))}. Year 3: ${inr(a)}. CI = ${money(ci)}.` });
      }
      if (v === 2) {
        const yr = r.pick([10, 20]), half = yr / 2, p = 400 * r.int(2, 50), a = grow(p, half, 2);
        return num(a, [[grow(p, yr, 1), "ci-half-year"], [grow(p, yr, 2), "ci-half-year"], [a - p, "ci-amount"]], { prompt: `What amount (in rupees) will ${money(p)} become in 1 year at ${yr}% per year, compounded <b>half-yearly</b>?`, hint: `Use ${half}% for each half year, two times.`, explain: `Rate per half year = ${half}%. First half: ${inr(grow(p, half, 1))}. Second half: ${inr(a)}.` });
      }
      const p = 2000 * r.int(1, 30), ci = grow(p, rate, 2) - p, s = (p * rate * 2) / 100, diff = ci - s;
      return num(diff, [[ci, "ci-amount"], [s, "ci-simple"], [(p * rate) / 100, "ci-one-period"]], { prompt: `What is the difference (in rupees) between compound interest and simple interest on ${money(p)} for 2 years at ${rate}% per year?`, hint: "Find both and subtract.", explain: `CI = ${inr(ci)}, SI = ${inr(s)}. Difference = ${money(diff)}.` });
    },
  });

  /* ================= RATIO, PROPORTION, VARIATION ================= */
  const Ra = (a, b, tag) => O(`${a} : ${b}`, a / b, tag);
  GY.skill({
    id: "ratio", title: "Ratio", strand: "Ratio and Proportion", icon: "🥣",
    learn: {
      idea: "A ratio compares two quantities of the same kind.",
      steps: ["Write the quantities in the order the question asks.", "Use the same unit for both.", "Divide both terms by their HCF to get the simplest form."],
      example: { q: "There are 12 boys and 18 girls. What is the ratio of boys to girls?", a: "12 : 18 = 2 : 3" },
    },
    gen(r, level) {
      const v = r.int(1, 3);
      let a = r.int(1, 9), b = r.int(1, 9);
      while (a === b || gcd(a, b) !== 1) { a = r.int(1, 9); b = r.int(1, 9); }
      const k = r.int(2, 8), A = a * k, B = b * k;
      const things = r.pick([["red balls", "blue balls"], ["mangoes", "bananas"], ["boys", "girls"], ["laddoos", "barfis"], ["kites", "balloons"]]);
      if (level === 1) {
        const rev = r.bool(), x = rev ? [B, A, things[1], things[0]] : [A, B, things[0], things[1]], c = rev ? [b, a] : [a, b];
        if (v === 3) {
          const n = r.int(1, 7), m = r.int(1, 7);
          return { type: "shade", parts: n + m, answer: n, tag: "ratio-part-whole", prompt: `Shade the bar so that shaded : unshaded = ${n} : ${m}.`, hint: "How many parts are there altogether?", explain: `There are ${n + m} parts in all. Shade ${n} and leave ${m} unshaded.` };
        }
        return mc(r, Ra(c[0], c[1]), [Ra(c[1], c[0], "ratio-order"), Ra(c[0], c[0] + c[1], "ratio-part-whole"), Ra(c[1], c[0] + c[1], "ratio-part-whole"), Ra(c[0] + 1, c[1])],
          { prompt: `A box has ${A} ${things[0]} and ${B} ${things[1]}. What is the ratio of ${x[2]} to ${x[3]}, in simplest form?`, hint: "Order matters. Then divide both by the same number.", explain: `${x[0]} : ${x[1]} = ${c[0]} : ${c[1]} (dividing both by ${k}).` });
      }
      if (level === 2) {
        if (v === 1) return num(B, [[A + (b - a), "ratio-additive"], [(A * a) / b, "ratio-order"]], { prompt: `The ratio of ${things[0]} to ${things[1]} is ${a} : ${b}. If there are ${A} ${things[0]}, how many ${things[1]} are there?`, hint: `${a} parts make ${A}. Find one part.`, explain: `One part = ${A} ÷ ${a} = ${k}. Number of ${things[1]} = ${b} × ${k} = ${B}.` });
        if (v === 2) {
          const u = r.pick([["paise", "₹", 100], ["cm", "m", 100], ["g", "kg", 1000], ["minutes", "hour", 60]]);
          const big = r.int(1, 3), total = big * u[2], small = r.pick([u[2] / 10, u[2] / 5, u[2] / 4, u[2] / 2, (u[2] * 3) / 10]), g = gcd(small, total), bl = u[1] === "₹" ? "₹" + big : `${big} ${u[1] === "hour" && big > 1 ? "hours" : u[1]}`;
          return mc(r, Ra(small / g, total / g), [Ra(small / gcd(small, big), big / gcd(small, big), "ratio-units"), Ra(total / g, small / g, "ratio-order"), Ra(small / g, (total - small) / g, "ratio-part-whole"), Ra(small / g, total / g + 1)],
            { prompt: `What is the ratio of ${small} ${u[0]} to ${bl}, in simplest form?`, hint: "Change both to the smaller unit.", explain: `${bl} = ${total} ${u[0]}. ${small} : ${total} = ${small / g} : ${total / g}.` });
        }
        return mc(r, Ra(a, a + b), [Ra(a, b, "ratio-part-whole"), Ra(a + b, a, "ratio-order"), Ra(b, a + b, "ratio-wrong-part"), Ra(a + 1, a + b)],
          { prompt: `A class team has ${A} ${things[0] === "boys" ? "boys" : "batters"} and ${B} ${things[0] === "boys" ? "girls" : "bowlers"}. What is the ratio of ${things[0] === "boys" ? "boys" : "batters"} to <b>all</b> players, in simplest form?`, hint: "Find the total first.", explain: `Total = ${A + B}. ${A} : ${A + B} = ${a} : ${a + b}.` });
      }
      if (v === 1) {
        const total = (a + b) * k * 10, first = r.bool(), [x, y] = r.sample(["Aarav", "Diya", "Kabir", "Meera", "Rohan", "Zoya"], 2), ans = (first ? a : b) * k * 10, part = first ? a : b;
        return num(ans, [[total - ans, "ratio-wrong-part"], [round(total / part, 2), "ratio-share"], [round((total * part) / (first ? b : a), 2), "ratio-part-whole"]], { prompt: `${x} and ${y} share ${money(total)} in the ratio ${a} : ${b}. How many rupees does ${first ? x : y} get?`, hint: "Add the ratio terms to find the number of parts.", explain: `Parts = ${a + b}. One part = ${total} ÷ ${a + b} = ${k * 10}. Share = ${part} × ${k * 10} = ${money(ans)}.` });
      }
      if (v === 2) {
        const c = r.int(2, 7), total = (a + b + c) * k, m = Math.max(a, b, c);
        return num(m * k, [[round(total / m, 2), "ratio-share"], [Math.min(a, b, c) * k, "ratio-wrong-part"]], { prompt: `${total} sweets are shared among three children in the ratio ${a} : ${b} : ${c}. How many sweets does the child with the <b>biggest</b> share get?`, hint: "Add all three terms.", explain: `Parts = ${a + b + c}. One part = ${k}. Biggest share = ${m} × ${k} = ${m * k}.` });
      }
      const d = Math.abs(a - b) * k, big = Math.max(a, b) * k, small = Math.min(a, b) * k;
      return num(big + small, [[big, "ratio-wrong-part"], [round((d * (a + b)) / Math.max(a, b), 2), "ratio-additive"]], { prompt: `Two numbers are in the ratio ${a} : ${b}. Their difference is ${d}. What is their <b>sum</b>?`, hint: "The difference is also a number of parts.", explain: `Difference = ${Math.abs(a - b)} part(s) = ${d}, so one part = ${k}. Sum = ${a + b} × ${k} = ${big + small}.` });
    },
  });

  GY.skill({
    id: "proportion", title: "Proportion", strand: "Ratio and Proportion", icon: "🔗",
    learn: {
      idea: "A proportion says that two ratios are equal.",
      steps: ["a : b :: c : d means a/b = c/d.", "In a proportion, product of the extremes (a × d) = product of the means (b × c).", "Use this to find a missing term."],
      example: { q: "3 : 4 :: 9 : ?", a: "3 × ? = 4 × 9 = 36, so ? = 12." },
    },
    gen(r, level) {
      const v = r.int(1, 3);
      let a = r.int(2, 9), b = r.int(2, 12);
      while (a === b || gcd(a, b) !== 1) { a = r.int(2, 9); b = r.int(2, 12); }
      if (level === 1) {
        const k = r.int(2, 9), c = a * k, d = b * k;
        if (v === 1) {
          const yes = r.bool(), dd = yes ? d : b + (c - a);
          return mc(r, O(yes ? "Yes" : "No"), [O(yes ? "No" : "Yes", undefined, "prop-check")], { prompt: `Are ${a} : ${b} and ${c} : ${dd} in proportion?`, hint: "Simplify the second ratio.", explain: yes ? `${c} : ${dd} = ${a} : ${b}, so yes.` : `${a} × ${dd} = ${a * dd} but ${b} × ${c} = ${b * c}. They are not equal, so no.` });
        }
        if (v === 2) return num(d, [[b + (c - a), "prop-additive"], [round((a * c) / b, 2), "prop-setup"]], { prompt: `Find the missing term: ${a} : ${b} :: ${c} : ?`, hint: `What is ${a} multiplied by to get ${c}?`, explain: `${a} × ${k} = ${c}, so ${b} × ${k} = ${d}.` });
        return mc(r, V(c), [V(a + (d - b), "", "prop-additive"), V(round((b * d) / a, 2), "", "prop-setup"), V(c + a), V(c - a)], { prompt: `Find the missing term: ${a} : ${b} :: ? : ${d}`, hint: `What is ${b} multiplied by to get ${d}?`, explain: `${b} × ${k} = ${d}, so ${a} × ${k} = ${c}.` });
      }
      if (level === 2) {
        const g = r.int(2, 6), k = r.int(2, 9), A = a * g, B = b * g, C = a * k, Dd = b * k;
        if (v === 1) return num(Dd, [[B + (C - A), "prop-additive"], [round((A * C) / B, 2), "prop-setup"]], { prompt: `Find x: ${A} : ${B} :: ${C} : x`, hint: "Product of extremes = product of means.", explain: `${A} × x = ${B} × ${C} = ${B * C}, so x = ${Dd}.` });
        if (v === 2) {
          const u = r.pick([["cups of flour", "cups of sugar", "A recipe uses"], ["litres of water", "litres of milk", "A tea stall mixes"], ["bags of cement", "bags of sand", "A mason mixes"]]);
          return num(Dd, [[B + (C - A), "prop-additive"], [round((A * C) / B, 2), "prop-setup"]], { prompt: `${u[2]} ${A} ${u[0]} with ${B} ${u[1]}. For the same mix with ${C} ${u[0]}, how many ${u[1]} are needed?`, hint: "Write a proportion.", explain: `${A} : ${B} :: ${C} : x. x = ${B} × ${C} ÷ ${A} = ${Dd}.` });
        }
        const right = `${C} : ${Dd}`, s = r.int(1, 4);
        return mc(r, O(right, C / Dd), [Ra(Dd, C, "prop-check"), Ra(A + s, B + s, "prop-additive"), Ra(C + 1, Dd + 1, "prop-additive"), Ra(C, Dd + 1, "prop-check")], { prompt: `Which ratio is in proportion with ${A} : ${B}?`, hint: "Write each ratio in simplest form.", explain: `${A} : ${B} = ${a} : ${b}, and ${right} is also ${a} : ${b}.` });
      }
      if (v === 1) {
        const m = r.int(2, 6), n = m + r.int(1, 4), x = r.int(1, 4), p = x * m * m, q = x * m * n, s = x * n * n;
        return r.bool()
          ? num(q, [[(p + s) / 2, "prop-additive"], [p * s, "prop-setup"]], { prompt: `Find the mean proportional between ${p} and ${s}.`, hint: "If p : x :: x : s, then x × x = p × s.", explain: `x² = ${p} × ${s} = ${p * s}, so x = ${q}.` })
          : num(s, [[2 * q - p, "prop-additive"], [round((p * p) / q, 2), "prop-setup"]], { prompt: `Find the third proportional to ${p} and ${q}.`, hint: `${p} : ${q} :: ${q} : x`, explain: `${p} × x = ${q} × ${q}, so x = ${q * q} ÷ ${p} = ${s}.` });
      }
      if (v === 2) {
        const scale = r.pick([2, 4, 5, 8, 10, 12, 15, 20, 25, 50]), m1 = r.int(2, 9), m2 = m1 + r.int(2, 9);
        return num(m2 * scale, [[m1 * scale + (m2 - m1), "prop-additive"], [round((m1 * m2) / (m1 * scale), 4), "prop-setup"]], { prompt: `On a map, ${m1} cm stands for ${m1 * scale} km. How many km does ${m2} cm stand for?`, hint: "Map distance and real distance are in proportion.", explain: `1 cm = ${scale} km, so ${m2} cm = ${m2 * scale} km.` });
      }
      const k = r.int(2, 8), extra = r.int(1, 9), c = a * k, d = b * k;
      return num(extra, [[(d + extra) - (c + extra), "prop-additive"], [d, "prop-setup"]], { prompt: `What number must be subtracted from ${d + extra} so that the result is the fourth term of the proportion ${a} : ${b} :: ${c} : ?`, hint: "First find the fourth proportional.", explain: `The fourth term is ${b} × ${c} ÷ ${a} = ${d}. ${d + extra} − ${d} = ${extra}.` });
    },
  });

  GY.skill({
    id: "unitary-method", title: "Unitary Method", strand: "Ratio and Proportion", icon: "1️⃣",
    learn: {
      idea: "Find the value of one first, then find the value of as many as you need.",
      steps: ["Divide to find the value of one.", "Multiply to find the value of many.", "Check: more items should cost more."],
      example: { q: "4 pens cost ₹60. What do 7 pens cost?", a: "1 pen = 60 ÷ 4 = ₹15. 7 pens = 15 × 7 = ₹105." },
    },
    gen(r, level) {
      const v = r.int(1, 3), item = r.pick(["pens", "notebooks", "erasers", "samosas", "mangoes", "coconuts", "laddoos", "cricket balls"]), name = r.name();
      const n = r.int(3, 9), price = r.int(3, 25) * (level === 3 ? 5 : 1);
      let m = r.int(2, 15);
      while (m === n) m = r.int(2, 15);
      const total = n * price;
      if (level === 1) {
        if (v === 3) return mc(r, R(m * price), [R(m * total, "unit-no-divide"), R(total + (m - n), "unit-additive"), R(price, "unit-one-only"), R(m * price + price)], { prompt: `One of the ${item} costs ${money(price)}. What do ${m} ${item} cost?`, hint: "Many cost more than one: multiply.", explain: `${price} × ${m} = ${money(m * price)}.` });
        return num(price, [[total - n, "unit-additive"], [total * n, "unit-no-divide"]], { prompt: v === 1 ? `${n} ${item} cost ${money(total)}. How many rupees does 1 cost?` : `${name} paid ${money(total)} for ${n} ${item}. Find the price of one, in rupees.`, hint: "Share the total cost equally.", explain: `${total} ÷ ${n} = ${money(price)}.` });
      }
      if (level === 2) {
        const extra = { hint: "First find the value of one.", prompt: "", explain: "" };
        if (v === 3) {
          const km = r.int(12, 22), l = r.int(3, 9), l2 = l + r.int(1, 8);
          return num(km * l2, [[km, "unit-one-only"], [km * l * l2, "unit-no-divide"], [km * l + (l2 - l), "unit-additive"]], { ...extra, prompt: `A car goes ${km * l} km on ${l} litres of petrol. How many km will it go on ${l2} litres?`, explain: `1 litre: ${km * l} ÷ ${l} = ${km} km. ${l2} litres: ${km} × ${l2} = ${km * l2} km.` });
        }
        extra.prompt = `${n} ${item} cost ${money(total)}. What will ${m} ${item} cost?`;
        extra.explain = `1 costs ${total} ÷ ${n} = ${money(price)}. ${m} cost ${price} × ${m} = ${money(m * price)}.`;
        if (v === 1) return num(m * price, [[price, "unit-one-only"], [total * m, "unit-no-divide"], [total + (m - n), "unit-additive"]], extra);
        return mc(r, R(m * price), [R(price, "unit-one-only"), R(total * m, "unit-no-divide"), R(total + (m - n), "unit-additive"), R(m * price + price)], extra);
      }
      if (v === 1) return num(m, [[total * m, "unit-no-divide"], [price, "unit-one-only"], [round((m * price) / total, 2), "unit-no-divide"]], { prompt: `${n} ${item} cost ${money(total)}. How many ${item} can ${name} buy with ${money(m * price)}?`, hint: "Find the price of one, then divide the money by it.", explain: `1 costs ${money(price)}. ${m * price} ÷ ${price} = ${m}.` });
      if (v === 2) {
        const g = r.pick([250, 500, 750]), per = r.int(4, 30) * 4, want = r.pick([1500, 2000, 2500, 3000]), cost = (per * g) / 250, ans = (per * want) / 250;
        return mc(r, R(ans), [R(cost * (want / 1000), "unit-no-divide"), R(cost + (want - g) / 250, "unit-additive"), R(per * 4, "unit-one-only"), R(ans + per)], { prompt: `${g} g of dry fruit mithai costs ${money(cost)}. What will ${D(want / 1000)} kg cost?`, hint: "Find the price of 250 g first.", explain: `250 g costs ${g === 250 ? "" : `${cost} ÷ ${g / 250} = `}${money(per)}. ${D(want / 1000)} kg is ${want / 250} lots of 250 g: ${money(ans)}.` });
      }
      const p1 = r.int(5, 20), p2 = p1 + r.pick([-2, -1, 1, 2]), n1 = r.int(3, 6), n2 = n1 + r.int(2, 6);
      const A = `Shop A: ${n1} for ${money(n1 * p1)}`, B = `Shop B: ${n2} for ${money(n2 * p2)}`;
      return mc(r, O(p1 < p2 ? A : B), [O(p1 < p2 ? B : A, undefined, "unit-one-only"), O("Both cost the same each", undefined, "unit-additive")], { prompt: `${name} wants to buy ${item}. Which is the better deal?<br>${A}<br>${B}`, hint: "Find the price of one in each shop.", explain: `Shop A: ${money(p1)} each. Shop B: ${money(p2)} each. The cheaper one is better.` });
    },
  });

  GY.skill({
    id: "direct-inverse", title: "Direct and Inverse Variation", strand: "Ratio and Proportion", icon: "🔄",
    learn: {
      idea: "Some things grow together; others move opposite ways.",
      steps: ["Direct: both increase together, and x ÷ y stays the same.", "Inverse: one increases while the other decreases, and x × y stays the same.", "Decide the type first, then calculate."],
      example: { q: "6 workers paint a wall in 4 days. How long will 8 workers take?", a: "Inverse: 6 × 4 = 24, and 24 ÷ 8 = 3 days." },
    },
    gen(r, level) {
      const v = r.int(1, 3);
      let a = r.int(2, 12), b = r.int(2, 12);
      while (a === b) b = r.int(2, 12);
      const k = r.int(2, 9);
      // direct: a items -> a*k ; inverse: a workers x days = a*b*m
      const directQ = () => {
        const c = r.pick([["notebooks cost", "₹", "notebooks"], ["kg of rice cost", "₹", "kg of rice"], ["cricket balls cost", "₹", "cricket balls"]]);
        const y1 = a * k * 5, y2 = b * k * 5;
        return { ans: y2, add: y1 + (b - a), wrongType: round(y1 * a / b, 2), prompt: `${a} ${c[0]} ${money(y1)}. How many rupees will ${b} ${c[2]} cost?`, explain: `Direct variation: one costs ${y1} ÷ ${a} = ${k * 5}. So ${b} cost ${b} × ${k * 5} = ${y2}.` };
      };
      const inverseQ = () => {
        const x1 = a * r.int(1, 3);
        let x2 = b * r.int(1, 2);
        if (x2 === x1) x2 += 2;
        const product = lcm(x1, x2) * r.int(2, 4), y1 = product / x1, y2 = product / x2;
        const c = r.pick([["workers can build a wall in", "days", "workers"], ["taps can fill a tank in", "hours", "taps"], ["machines can print the books in", "hours", "machines"]]);
        return { ans: y2, add: y1 + (x1 - x2), wrongType: round((y1 * x2) / x1, 2), prompt: `${x1} ${c[0]} ${y1} ${c[1]}. How many ${c[1]} will ${x2} ${c[2]} take, working at the same rate?`, explain: `Inverse variation: ${x1} × ${y1} = ${product}. ${product} ÷ ${x2} = ${y2} ${c[1]}.` };
      };
      const ask = (q) => num(q.ans, [[q.wrongType, "var-wrong-type"], [q.add > 0 ? q.add : "", "var-additive"]], { prompt: q.prompt, hint: "Will the answer be bigger or smaller? Decide if it is direct or inverse.", explain: q.explain });
      if (level === 1) {
        if (v === 1) {
          const c = r.pick([
            ["The number of pencils bought and the total cost", "Direct"], ["The number of workers and the days needed to finish a job", "Inverse"], ["The speed of a car and the time taken for a fixed trip", "Inverse"], ["The litres of petrol and the money paid", "Direct"],
            ["The number of children sharing a cake and the size of each share", "Inverse"], ["The side of a square and its perimeter", "Direct"], ["The time a fan runs and the electricity it uses", "Direct"], ["The number of taps filling a tank and the time to fill it", "Inverse"],
            ["The number of cows and the days a fixed stock of fodder lasts", "Inverse"], ["The number of rotis made and the flour used", "Direct"], ["A child's age and the child's shoe size", "Neither"], ["The roll number of a student and marks in a test", "Neither"],
          ]);
          const names = { Direct: "Direct variation", Inverse: "Inverse variation", Neither: "Neither" };
          return mc(r, O(names[c[1]]), Object.keys(names).filter((x) => x !== c[1]).map((x) => O(names[x], undefined, "var-identify")), { prompt: `${c[0]}: what kind of variation is this?`, hint: "If one doubles, what happens to the other?", explain: c[1] === "Direct" ? "Both go up together at the same rate, so it is direct." : c[1] === "Inverse" ? "When one doubles, the other becomes half, so it is inverse." : "There is no fixed rule linking them, so it is neither." });
        }
        return ask(v === 2 ? directQ() : inverseQ());
      }
      if (level === 2) {
        if (v === 3) {
          const inv = r.bool(), x1 = r.int(2, 6), x2 = x1 * r.int(2, 4), y1 = (x2 / x1) * r.int(2, 9), y2 = inv ? (x1 * y1) / x2 : (y1 * x2) / x1;
          return mc(r, V(y2), [V(inv ? (y1 * x2) / x1 : round((x1 * y1) / x2, 2), "", "var-wrong-type"), V(y1 + (x2 - x1), "", "var-additive"), V(y2 + 1), V(y2 + x1)], { prompt: `x and y are in <b>${inv ? "inverse" : "direct"}</b> proportion. When x = ${x1}, y = ${y1}. What is y when x = ${x2}?`, hint: inv ? "x × y stays the same." : "y ÷ x stays the same.", explain: inv ? `${x1} × ${y1} = ${x1 * y1}. ${x1 * y1} ÷ ${x2} = ${y2}.` : `x became ${x2 / x1} times, so y becomes ${x2 / x1} times: ${y2}.` });
        }
        return ask(r.bool() ? directQ() : inverseQ());
      }
      if (v === 1) {
        const n = 10 * r.int(2, 12), extra = n * r.pick([1, 2]) / 2, days = r.int(3, 8) * ((n + extra) / gcd(n, n + extra)), after = r.int(1, 2) * (((n + extra) / gcd(n, n + extra))), total = days + after, left = (n * days) / (n + extra);
        return num(left, [[days, "var-step"], [(n * total) / (n + extra), "var-step"], [(days * (n + extra)) / n, "var-wrong-type"]], { prompt: `A hostel has food for ${n} students for ${total} days. After ${after} days, ${extra} more students join. For how many more days will the food last?`, hint: "First find how many days of food were left for the old group.", explain: `Food left is for ${n} students for ${days} days. Now ${n + extra} students: ${n} × ${days} ÷ ${n + extra} = ${left} days.` });
      }
      if (v === 2) {
        const w1 = r.int(2, 6), h1 = r.pick([4, 5, 6, 8]), d1 = r.int(2, 6) * 2, h2 = r.pick([4, 5, 6, 8].filter((h) => h !== h1)), d2 = r.int(2, 12), work = w1 * h1 * d1;
        const w2 = work / (h2 * d2);
        if (Number.isInteger(w2) && w2 > 0) return num(w2, [[round((w1 * d1) / d2, 2), "var-step"], [round((w1 * h2 * d2) / (h1 * d1), 2), "var-wrong-type"]], { prompt: `${w1} workers, working ${h1} hours a day, finish a job in ${d1} days. How many workers are needed to finish it in ${d2} days, working ${h2} hours a day?`, hint: "Total work = workers × hours × days.", explain: `Total = ${w1} × ${h1} × ${d1} = ${work} worker-hours. ${work} ÷ (${h2} × ${d2}) = ${w2} workers.` });
        const made = w1 * h2 * k, W = w1 * h2, out = h2 * W * d1;
        return num(out, [[h2 * w1 * d1, "var-step"], [h2 * W, "var-step"]], { prompt: `${w1} machines make ${made} toys in ${k} days. How many toys will ${W} machines make in ${d1} days? (All machines work at the same rate.)`, hint: "Find the toys made by 1 machine in 1 day.", explain: `1 machine in 1 day: ${made} ÷ (${w1} × ${k}) = ${h2}. ${W} machines in ${d1} days: ${h2} × ${W} × ${d1} = ${out}.` });
      }
      const inv = r.bool(), x = r.int(3, 9), y = inv ? 4 * r.int(3, 15) : x * r.int(2, 6), c = inv ? x * y : y / x, x2 = inv ? x * 2 : x * 3, x3 = inv ? x * 4 : x * 5, f = (z) => (inv ? c / z : c * z);
      return num(f(x2), [[inv ? (y * x2) / x : round((x * y) / x2, 2), "var-wrong-type"], [inv ? y - (x2 - x) : y + (x2 - x), "var-additive"]], { prompt: `In this table, y varies ${inv ? "inversely" : "directly"} as x. Find the missing value.<br>x: ${x}, ${x2}, ${x3}<br>y: ${y}, ?, ${f(x3)}`, hint: inv ? "Find x × y from a full column." : "Find y ÷ x from a full column.", explain: `${inv ? `x × y = ${c}` : `y ÷ x = ${c}`}, so when x = ${x2}, y = ${f(x2)}.` });
    },
  });

  /* ================= SPEED ================= */
  GY.skill({
    id: "speed-distance", title: "Speed, Distance and Time", strand: "Ratio and Proportion", icon: "🚆",
    learn: {
      idea: "Speed tells how far something goes in one unit of time.",
      steps: ["Speed = distance ÷ time.", "Distance = speed × time, and time = distance ÷ speed.", "Keep units matching. km/h × 5/18 = m/s."],
      example: { q: "A train goes 240 km in 3 hours. Find its speed.", a: "240 ÷ 3 = 80 km/h" },
    },
    gen(r, level) {
      const v = r.int(1, 3), name = r.name(), who = r.pick(["A train", "A bus", "A car", "An auto"]);
      if (level === 1) {
        const s = r.int(4, 18) * 5, t = r.int(2, 8), d = s * t;
        if (v === 1) return num(s, [[d * t, "sdt-formula"], [d - t, "sdt-formula"]], { prompt: `${who} travels ${d} km in ${t} hours. What is its speed in km/h?`, hint: "Speed = distance ÷ time.", explain: `${d} ÷ ${t} = ${s} km/h.` });
        if (v === 2) return mc(r, V(d, "km"), [V(round(s / t, 2), "km", "sdt-formula"), V(s + t, "km", "sdt-formula"), V(d + s, "km"), V(d - s, "km")], { prompt: `${who} moves at ${s} km/h for ${t} hours. How far does it go?`, hint: "Each hour it covers the same distance.", explain: `${s} × ${t} = ${d} km.` });
        return num(t, [[d * s, "sdt-formula"], [d - s, "sdt-formula"]], { prompt: `${who} has to cover ${d} km at ${s} km/h. How many hours will it take?`, hint: "Time = distance ÷ speed.", explain: `${d} ÷ ${s} = ${t} hours.` });
      }
      if (level === 2) {
        if (v === 1) {
          const s = r.int(1, 10) * 12, min = r.pick([10, 15, 20, 30, 40, 45, 90, 150]), d = (s * min) / 60;
          return num(d, [[s * min, "sdt-time-units"], [(s * min) / 100, "sdt-time-units"], [round(min / s, 2), "sdt-formula"]], { prompt: `${name} rides at ${s} km/h for ${min} minutes. How many km is that?`, hint: "Change minutes into hours first.", explain: `${min} minutes = ${F(min / gcd(min, 60), 60 / gcd(min, 60))} hour. ${s} × ${min} ÷ 60 = ${D(d)} km.` });
        }
        if (v === 2) {
          const m = r.int(1, 8) * 5, kmh = (m * 18) / 5, toMs = r.bool(), ans = toMs ? m : kmh, given = toMs ? kmh : m;
          return mc(r, V(ans, toMs ? "m/s" : "km/h"), [V(round(toMs ? (given * 18) / 5 : (given * 5) / 18, 2), toMs ? "m/s" : "km/h", "sdt-convert"), V(toMs ? given * 1000 : given * 60, toMs ? "m/s" : "km/h", "sdt-convert"), V(ans + 5, toMs ? "m/s" : "km/h"), V(ans + 10, toMs ? "m/s" : "km/h")], { prompt: `Change ${given} ${toMs ? "km/h into m/s" : "m/s into km/h"}.`, hint: toMs ? "Multiply by 5/18." : "Multiply by 18/5.", explain: `${given} × ${toMs ? F(5, 18) : F(18, 5)} = ${ans} ${toMs ? "m/s" : "km/h"}.` });
        }
        const h = r.int(1, 4), min = r.pick([15, 30, 45]), s = r.int(8, 20) * 4, d = s * (h + min / 60);
        return num(s, [[round(d / (h + min / 100), 2), "sdt-time-units"], [round(d / h, 2), "sdt-time-units"], [round(d * (h + min / 60), 2), "sdt-formula"]], { prompt: `A bus covers ${d} km in ${h} hour${h > 1 ? "s" : ""} ${min} minutes. Find its speed in km/h.`, hint: "Write the time in hours.", explain: `Time = ${D(h + min / 60)} hours. ${d} ÷ ${D(h + min / 60)} = ${s} km/h.` });
      }
      if (v === 1) {
        const [s1, s2] = r.pick([[30, 60], [40, 60], [20, 30], [60, 90], [10, 15], [45, 30], [60, 40], [90, 45], [24, 40], [36, 45], [72, 48], [80, 20]]), avg = (2 * s1 * s2) / (s1 + s2), d = lcm(s1, s2) * r.int(1, 2);
        return mc(r, V(avg, "km/h"), [V((s1 + s2) / 2, "km/h", "sdt-average"), V(s1 + s2, "km/h", "sdt-average"), V(Math.abs(s1 - s2), "km/h", "sdt-formula"), V(avg + 4, "km/h")], { prompt: `${name}'s family drives ${d} km to a fort at ${s1} km/h and returns the same way at ${s2} km/h. What is the average speed for the whole trip?`, hint: "Average speed = total distance ÷ total time.", explain: `Total distance ${2 * d} km. Time = ${d}/${s1} + ${d}/${s2} = ${D(d / s1)} + ${D(d / s2)} = ${D(d / s1 + d / s2)} hours. ${2 * d} ÷ ${D(d / s1 + d / s2)} = ${D(avg)} km/h.` });
      }
      if (v === 2) {
        const ms = r.pick([10, 15, 20, 25, 30]), kmh = (ms * 18) / 5, t = r.int(10, 40), dist = ms * t, pole = r.bool(0.35);
        const L = pole ? dist : 10 * r.int(8, Math.max(9, Math.floor(dist / 10) - 5)), plat = dist - L;
        if (pole || plat <= 0) return num(t, [[round(dist / kmh, 2), "sdt-convert"], [round(dist / ((kmh * 18) / 5), 2), "sdt-convert"]], { prompt: `A train ${dist} m long runs at ${kmh} km/h. How many seconds does it take to cross a pole?`, hint: "To cross a pole the train must cover its own length. Use m/s.", explain: `${kmh} km/h = ${ms} m/s. ${dist} ÷ ${ms} = ${t} s.` });
        return num(t, [[round(L / ms, 2), "sdt-length"], [round(plat / ms, 2), "sdt-length"], [round(dist / kmh, 2), "sdt-convert"]], { prompt: `A train ${L} m long runs at ${kmh} km/h. How many seconds does it take to cross a platform ${plat} m long?`, hint: "It must cover the train length plus the platform length.", explain: `Distance = ${L} + ${plat} = ${dist} m. Speed = ${ms} m/s. Time = ${dist} ÷ ${ms} = ${t} s.` });
      }
      const s1 = r.int(8, 14) * 5, s2 = r.int(4, 7) * 5, t = r.int(2, 5), opp = r.bool(), rel = opp ? s1 + s2 : s1 - s2, d = rel * t;
      return num(t, [[round(d / (opp ? s1 - s2 : s1 + s2), 2), "sdt-relative"], [round(d / s1, 2), "sdt-relative"]], { prompt: opp ? `Two trains are ${d} km apart and run <b>towards</b> each other at ${s1} km/h and ${s2} km/h. After how many hours will they meet?` : `A car at ${s1} km/h chases a truck at ${s2} km/h that is ${d} km ahead. After how many hours will the car catch it?`, hint: opp ? "The gap closes from both sides." : "The gap closes by the difference of the speeds.", explain: `The gap closes at ${s1} ${opp ? "+" : "−"} ${s2} = ${rel} km each hour. ${d} ÷ ${rel} = ${t} hours.` });
    },
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
