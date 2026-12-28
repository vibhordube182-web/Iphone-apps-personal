/* Numbers strand: place value to integers, classes 5-8 (CBSE and ICSE). */
(function (root) {
  const GY = root.GY;
  const { gcd, lcm, inr, sn } = GY.math;

  GY.addTags({
    "pv-face-value": "Confuses the face value of a digit with its place value",
    "pv-wrong-place": "Reads a digit in the wrong place (for example, ten thousands instead of lakhs)",
    "pv-zero-placeholder": "Leaves out the zeros for empty places when writing a large number",
    "pv-system": "Mixes up the Indian and International place value systems",
    "cmp-sign": "Mixes up the signs < and >",
    "cmp-first-digit": "Compares first digits without first counting how many digits each number has",
    "cmp-last-digit": "Compares digits from the right instead of starting at the highest place",
    "cmp-order-reversed": "Mixes up ascending (small to big) and descending (big to small) order",
    "cmp-leading-zero": "Puts 0 in the first place when making a smallest number",
    "rnd-wrong-way": "Rounds the wrong way: needs practice with the 'look at the next digit' rule",
    "rnd-wrong-place": "Rounds to a different place from the one asked",
    "rnd-keeps-digits": "Changes the rounding digit but does not turn the digits after it into zeros",
    "rnd-exact": "Finds the exact answer when an estimate is asked for",
    "rom-add-all": "Adds all Roman symbols and misses the subtraction rule (reads IV as 6)",
    "rom-repeat-four": "Repeats a Roman symbol four times instead of using subtraction",
    "rom-illegal": "Subtracts Roman symbols that are not allowed (writes IC for 99)",
    "rom-symbol": "Does not yet know the value of each Roman symbol (I, V, X, L, C, D, M)",
    "rom-order": "Puts the smaller Roman symbol on the wrong side (mixes up IX and XI)",
    "as-no-carry": "Forgets to add the carried digit in addition",
    "as-small-from-big": "Subtracts the smaller digit from the bigger one instead of borrowing",
    "as-borrow": "Borrows 10 but forgets to reduce the digit it was borrowed from",
    "as-wrong-op": "Adds when the story needs subtraction, or the other way round",
    "as-one-step": "Stops after the first step of a two-step problem",
    "mul-carry": "Forgets to add the carried digit while multiplying",
    "mul-shift": "Does not shift the second row (forgets the placeholder zero) in long multiplication",
    "mul-partial": "Multiplies only tens by tens and ones by ones, missing the cross parts",
    "mul-add": "Adds the numbers instead of multiplying",
    "mul-zeros": "Puts the wrong number of zeros when multiplying by tens or hundreds",
    "mul-table": "Slips in multiplication tables",
    "div-zero": "Misses a zero in the middle or at the end of the quotient",
    "div-remainder-ignored": "Does not think about what the remainder means in a story problem",
    "div-remainder-mix": "Mixes up the quotient and the remainder",
    "div-table": "Makes table or subtraction slips during long division",
    "div-check": "Does not know that dividend = divisor × quotient + remainder",
    "ooo-left-to-right": "Works from left to right and ignores that × and ÷ come before + and −",
    "ooo-bracket": "Ignores or wrongly opens brackets",
    "ooo-add-first": "Does + before − (or × before ÷) instead of going left to right",
    "ooo-expression": "Cannot turn a story into the correct number expression",
    "fm-mix-up": "Confuses factors with multiples",
    "fm-one-self": "Forgets that 1 and the number itself are factors",
    "fm-multiple-add": "Adds instead of multiplying to find a multiple",
    "fm-not-factor": "Picks a number that does not divide exactly",
    "pr-one": "Thinks 1 is a prime number",
    "pr-odd": "Thinks every odd number is prime",
    "pr-two": "Thinks 2 is not prime because it is even",
    "pr-composite": "Stops factorising while some factors are still composite",
    "pr-test": "Cannot yet tell prime numbers from composite numbers",
    "pr-factorise": "Makes mistakes in prime factorisation (factors do not multiply back to the number)",
    "hl-swap": "Confuses HCF with LCM",
    "hl-not-highest": "Finds a common factor but not the highest one",
    "hl-not-lowest": "Finds a common multiple but not the lowest one",
    "hl-story": "Cannot decide whether a story problem needs HCF or LCM",
    "dv-last-digit": "Uses only the last digit to test divisibility by 3 or 9",
    "dv-even-four": "Thinks every even number is divisible by 4 (or uses the wrong number of last digits)",
    "dv-one-test": "Checks only one of the two tests needed for 6",
    "dv-three-nine": "Mixes up the rules for 3 and 9",
    "dv-eleven": "Does not use the alternate digit sums rule for 11",
    "dv-basic": "Does not yet know the tests for 2, 5 and 10",
    "dv-smallest": "Finds a digit or number that works but is not the smallest",
    "np-same-gap": "Assumes the gap stays the same without checking all terms",
    "np-off-by-one": "Is one step ahead or behind when finding a term of a pattern",
    "np-add-multiply": "Confuses an adding pattern with a multiplying pattern",
    "np-rule": "Does not use the full rule of a pattern (misses the starting number)",
    "sq-double": "Multiplies by 2 instead of squaring (thinks 7² = 14)",
    "sq-half": "Halves the number instead of finding its square root",
    "sq-root-slip": "Picks a nearby wrong root without checking by squaring",
    "sq-split-root": "Thinks √(a + b) is the same as √a + √b",
    "sq-perfect": "Cannot tell which numbers are perfect squares",
    "sq-pairing": "Does not pair prime factors correctly to make a perfect square",
    "cu-triple": "Multiplies by 3 instead of cubing (thinks 4³ = 12)",
    "cu-square": "Squares the number when it should be cubed, or finds a square root for a cube root",
    "cu-third": "Divides by 3 to find a cube root",
    "cu-root-slip": "Picks a nearby wrong cube root without checking by cubing",
    "cu-grouping": "Does not group prime factors in threes to make a perfect cube",
    "ex-times": "Multiplies the base by the exponent (thinks 2⁵ = 10)",
    "ex-swap": "Swaps the base and the exponent",
    "ex-product-law": "Multiplies the exponents when multiplying powers (should add them)",
    "ex-quotient-law": "Divides or adds the exponents when dividing powers (should subtract them)",
    "ex-power-law": "Adds the exponents for a power of a power (should multiply them)",
    "ex-zero": "Thinks any number to the power 0 is 0 (or the number itself)",
    "ex-negative": "Thinks a negative exponent makes the answer negative",
    "ex-sign": "Gets the sign wrong when a negative number is raised to a power",
    "ex-standard": "Counts the wrong power of 10 in standard form",
    "int-context": "Uses the wrong sign for situations like below zero, loss or going down",
    "int-compare": "Thinks a negative number with a bigger digit is greater (−8 > −3)",
    "int-direction": "Moves the wrong way on the number line",
    "int-gap": "Cannot count the distance between a negative and a positive number across zero",
    "int-ignore-sign": "Ignores the minus signs and just adds or subtracts the digits",
    "int-wrong-sign": "Gets the digits right but puts the wrong sign on the answer",
    "int-minus-negative": "Does not change subtracting a negative into adding",
    "int-sub-order": "Subtracts in the wrong order",
    "int-neg-neg": "Thinks negative × negative (or ÷) is negative",
    "int-pos-neg": "Thinks positive × negative (or ÷) is positive",
    "int-add-not-multiply": "Adds integers when the question needs multiplication or division",
  });

  /* ---------- small helpers ---------- */
  /** Typed-number question. wrongs: [[value, tag]]. */
  const num = (answer, wrongs = [], extra = {}) => {
    const seen = new Set([Number(answer)]);
    const wrong = [];
    for (const [v, tag] of wrongs) {
      if (!Number.isInteger(v) || seen.has(v)) continue;
      seen.add(v);
      wrong.push({ value: String(v), tag });
    }
    return { type: "num", answer: String(answer), wrong, ...extra };
  };
  /** Multiple choice. wrongs: [[label, tag]]. */
  const mc = (r, correct, wrongs) => r.mcq(correct, wrongs.map(([label, tag]) => ({ label, tag })));
  /** Order question; `sorted` is the list of labels in the correct order. */
  const order = (r, sorted, tag) => {
    let mix = r.shuffle(sorted);
    if (mix.every((v, i) => v === sorted[i])) mix = mix.slice(1).concat(mix[0]);
    return { type: "order", items: mix.map((label) => ({ label: String(label) })), answer: sorted.map((v) => mix.indexOf(v)), tag };
  };
  const run = (r, list) => r.pick(list)();
  const q = (base, prompt, hint, explain, visual) => (visual ? { ...base, prompt, hint, explain, visual } : { ...base, prompt, hint, explain });
  const distinct = (r, n, make) => {
    const set = new Set();
    while (set.size < n) set.add(make());
    return [...set];
  };
  const digitsIn = (r, len) => r.int(10 ** (len - 1), 10 ** len - 1);
  const b = (s) => `<b>${s}</b>`;
  const sup = (base, e) => `${base}<sup>${e < 0 ? "−" + -e : e}</sup>`;
  const par = (n) => (n < 0 ? `(${sn(n)})` : String(n));
  const nz = (r, lo, hi) => (r.bool() ? 1 : -1) * r.int(lo, hi);

  const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
  const two = (n) => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : ""));
  function words(n) {
    const out = [];
    for (const [size, name] of [[1e7, "crore"], [1e5, "lakh"], [1000, "thousand"], [100, "hundred"]]) {
      const k = Math.floor(n / size);
      if (k) out.push(two(k) + " " + name);
      n %= size;
    }
    if (n) out.push(two(n));
    const s = out.join(" ");
    return s[0].toUpperCase() + s.slice(1);
  }
  const PLACES = ["ones", "tens", "hundreds", "thousands", "ten thousands", "lakhs", "ten lakhs", "crores", "ten crores"];

  /* =============================== place value =============================== */
  GY.skill({
    id: "place-value", title: "Place Value", strand: "Numbers", icon: "🔢",
    learn: {
      idea: "Where a digit sits tells you how much it is worth.",
      steps: [
        "Start from the right: ones, tens, hundreds, thousands, ten thousands, lakhs, ten lakhs, crores.",
        "Place value = the digit × the value of its place. Face value is just the digit.",
        "Indian commas come after 3 digits from the right, then after every 2 digits.",
        "If a place is empty, write 0 there.",
      ],
      example: { q: "What is the place value of 7 in 3,72,518?", a: "7 is in the ten thousands place, so its place value is 7 × 10,000 = 70,000." },
    },
    gen(r, level) {
      const len = level === 1 ? r.int(4, 5) : level === 2 ? r.int(6, 7) : r.int(8, 9);
      // A number with some zeros in it, so place holders get practised.
      const sparse = () => {
        const d = Array.from({ length: len }, (_, i) => (i === 0 ? r.int(1, 9) : r.bool(0.55) ? r.int(1, 9) : 0));
        if (!d.slice(1).includes(0)) d[r.int(1, len - 2)] = 0;
        return Number(d.join(""));
      };
      const valueOfDigit = () => {
        const ds = r.sample([1, 2, 3, 4, 5, 6, 7, 8, 9, 0], len);
        if (ds[0] === 0) ds.push(ds.shift());
        const n = Number(ds.join(""));
        const i = r.pick(ds.map((d, k) => k).filter((k) => ds[k] > 1 && k < len - 1));
        const d = ds[i], p = len - 1 - i, v = d * 10 ** p;
        return q(mc(r, inr(v), [[String(d), "pv-face-value"], [inr(v * 10), "pv-wrong-place"], [inr(v / 10), "pv-wrong-place"], [inr(v * 100), "pv-wrong-place"]]),
          `What is the <b>place value</b> of ${b(d)} in ${b(inr(n))}?`,
          "Count the places from the right: ones, tens, hundreds, thousands...",
          `In ${inr(n)}, the digit ${d} is in the ${PLACES[p]} place. Place value = ${d} × ${inr(10 ** p)} = ${b(inr(v))}.`);
      };
      const fromWords = () => {
        const n = sparse();
        const squashed = Number(String(n).replace(/0/g, ""));
        return q(num(n, [[squashed, "pv-zero-placeholder"], [n * 10, "pv-wrong-place"], [Math.floor(n / 10), "pv-wrong-place"]]),
          `Write this number in figures:<br><b>${words(n)}</b>`,
          "Think of the places one by one. Put 0 in any place that is not named.",
          `${words(n)} = ${b(inr(n))}. Empty places are filled with 0.`);
      };
      const expanded = () => {
        const n = sparse();
        const s = String(n);
        const parts = [...s].map((d, i) => +d * 10 ** (s.length - 1 - i)).filter(Boolean);
        return q(num(n, [[Number(s.replace(/0/g, "")), "pv-zero-placeholder"], [n * 10, "pv-wrong-place"]]),
          `Which number is this?<br><b>${parts.map(inr).join(" + ")}</b>`,
          "Each part fills one place. Missing places get 0.",
          `${parts.map(inr).join(" + ")} = ${b(inr(n))}.`);
      };
      const commas = () => {
        const n = digitsIn(r, level === 3 ? r.int(8, 9) : r.int(6, 7));
        const intl = n.toLocaleString("en-US"), ind = inr(n);
        const toIntl = r.bool();
        const right = toIntl ? intl : ind;
        const other = toIntl ? ind : intl;
        return q(mc(r, right, [[other, "pv-system"], [String(n).replace(/\B(?=(\d{4})+(?!\d))/g, ","), "pv-system"], [String(n).replace(/\B(?=(\d{2})+(?!\d))/g, ","), "pv-system"]]),
          `Put commas in ${b(n)} using the <b>${toIntl ? "International" : "Indian"}</b> system.`,
          toIntl ? "International system: a comma after every 3 digits from the right." : "Indian system: 3 digits from the right, then groups of 2.",
          `${toIntl ? "International: groups of 3 (thousands, millions)" : "Indian: 3 digits, then 2 and 2 (thousands, lakhs, crores)"} → ${b(right)}.`);
      };
      const convert = () => {
        const k = r.int(2, 95);
        const [from, fv, to, tv] = r.pick([["crore", 1e7, "lakh", 1e5], ["million", 1e6, "lakh", 1e5], ["crore", 1e7, "million", 1e6], ["lakh", 1e5, "thousand", 1000], ["billion", 1e9, "crore", 1e7]]);
        const ans = (k * fv) / tv;
        return q(num(ans, [[ans * 10, "pv-system"], [ans / 10, "pv-system"], [k, "pv-system"]]),
          `${b(k + " " + from)} = how many <b>${to}</b>?`,
          `First write ${k} ${from} in figures.`,
          `${k} ${from} = ${inr(k * fv)}. One ${to} = ${inr(tv)}. ${inr(k * fv)} ÷ ${inr(tv)} = ${b(inr(ans))} ${to}.`);
      };
      const difference = () => {
        const d = r.int(2, 9), p = r.int(3, len - 2);
        const ds = Array.from({ length: len }, () => r.pick([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== d)));
        if (ds[0] === 0) ds[0] = d === 1 ? 2 : 1;
        ds[len - 1 - p] = d;
        const n = Number(ds.join("")), v = d * 10 ** p;
        return q(num(v - d, [[v, "pv-face-value"], [v + d, "pv-face-value"], [v * 10 - d, "pv-wrong-place"]]),
          `In ${b(inr(n))}, find: <b>place value of ${d} − face value of ${d}</b>.`,
          "Face value is just the digit itself.",
          `Place value of ${d} = ${inr(v)}. Face value = ${d}. ${inr(v)} − ${d} = ${b(inr(v - d))}.`);
      };
      if (level === 1) return run(r, [valueOfDigit, fromWords, expanded]);
      if (level === 2) return run(r, [valueOfDigit, fromWords, expanded, commas]);
      return run(r, [difference, fromWords, commas, convert]);
    },
  });

  /* =============================== compare numbers =============================== */
  GY.skill({
    id: "compare-numbers", title: "Comparing Numbers", strand: "Numbers", icon: "⚖️",
    learn: {
      idea: "A number with more digits is bigger; if digits are equal, compare from the left.",
      steps: [
        "Count the digits of both numbers first.",
        "Same number of digits? Compare the leftmost digits, then the next, until they differ.",
        "Ascending means small to big. Descending means big to small.",
      ],
      example: { q: "Which is greater: 45,309 or 45,390?", a: "Both have 5 digits. 4, 5 and 3 match. In the tens place 9 > 0, so 45,390 is greater." },
    },
    gen(r, level) {
      const len = level === 1 ? 4 : level === 2 ? r.int(5, 6) : r.int(7, 8);
      // Numbers that share their first digits, so children must look carefully.
      const close = (n) => {
        const head = String(r.int(10, 99));
        return distinct(r, n, () => Number(head + String(r.int(0, 10 ** (len - 2) - 1)).padStart(len - 2, "0")));
      };
      const sign = () => {
        let [x, y] = close(2);
        if (r.bool(0.35)) { x = r.int(8, 9) * 10 ** (len - 2) + r.int(0, 999); y = 10 ** (len - 1) + r.int(0, 999); if (r.bool()) [x, y] = [y, x]; }
        const right = x > y ? ">" : "<";
        const lengthTrap = String(x).length !== String(y).length;
        return q(mc(r, right, [[x > y ? "<" : ">", lengthTrap ? "cmp-first-digit" : "cmp-sign"], ["=", undefined]]),
          `Choose the correct sign:<br><b>${inr(x)} ☐ ${inr(y)}</b>`,
          "Count the digits first. The open side of the sign faces the bigger number.",
          lengthTrap
            ? `${inr(x)} has ${String(x).length} digits and ${inr(y)} has ${String(y).length} digits. More digits means bigger, so ${b(`${inr(x)} ${right} ${inr(y)}`)}.`
            : `Compare from the left until the digits differ: ${b(`${inr(x)} ${right} ${inr(y)}`)}.`);
      };
      const arrange = () => {
        const ns = close(level === 1 ? 4 : 5);
        const asc = r.bool();
        const sorted = ns.slice().sort((x, y) => (asc ? x - y : y - x));
        return q(order(r, sorted.map(inr), "cmp-order-reversed"),
          `Arrange in <b>${asc ? "ascending" : "descending"}</b> order.`,
          asc ? "Ascending: start with the smallest." : "Descending: start with the biggest.",
          `${asc ? "Smallest to biggest" : "Biggest to smallest"}: ${sorted.map(inr).join(asc ? " < " : " > ")}.`);
      };
      const makeNumber = () => {
        const size = level === 1 ? 4 : level === 2 ? 5 : 6;
        const ds = [0, ...r.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], size - 1)];
        const asc = ds.slice().sort((x, y) => x - y);
        const big = Number(asc.slice().reverse().join(""));
        const small = Number([asc[1], 0, ...asc.slice(2)].join(""));
        const wantBig = r.bool();
        const ans = wantBig ? big : small;
        const wrongs = wantBig
          ? [[small, "cmp-order-reversed"], [Number(ds.join("")), "cmp-order-reversed"]]
          : [[Number(asc.join("")), "cmp-leading-zero"], [big, "cmp-order-reversed"]];
        return q(num(ans, wrongs),
          `Make the <b>${wantBig ? "greatest" : "smallest"}</b> ${size}-digit number using each of these digits once:<br><b>${r.shuffle(ds).join(", ")}</b>`,
          wantBig ? "Put the biggest digit in the highest place." : "Smallest digits go first, but a number cannot start with 0.",
          wantBig ? `Write the digits from biggest to smallest: ${b(inr(ans))}.` : `0 cannot be first. Start with ${asc[1]}, then 0, then the rest in order: ${b(inr(ans))}.`);
      };
      const story = () => {
        const towns = r.sample(["Jaipur", "Kochi", "Indore", "Patna", "Mysuru", "Surat", "Nagpur", "Shimla"], 4);
        const vals = close(4);
        const [what, unit] = r.pick([["people visited the Dussehra fair", "visitors"], ["saplings were planted on Van Mahotsav", "saplings"], ["books were collected for libraries", "books"], ["people ran in the city marathon", "runners"]]);
        const most = r.bool();
        const target = most ? Math.max(...vals) : Math.min(...vals);
        const i = vals.indexOf(target);
        const flip = vals.indexOf(most ? Math.min(...vals) : Math.max(...vals));
        const back = vals.map((v) => Number([...String(v)].reverse().join("")));
        const fromRight = back.indexOf(most ? Math.max(...back) : Math.min(...back));
        const others = towns.map((t, k) => [t, k === flip ? "cmp-order-reversed" : k === fromRight ? "cmp-last-digit" : undefined]).filter((_, k) => k !== i);
        return q(mc(r, towns[i], others),
          `This is how many ${what}:<br>${towns.map((t, k) => `${t}: <b>${inr(vals[k])}</b>`).join("<br>")}<br>Which city had the <b>${most ? "most" : "fewest"}</b> ${unit}?`,
          "All have the same number of digits. Compare from the left.",
          `In order: ${vals.slice().sort((x, y) => y - x).map(inr).join(" > ")}. So the answer is ${b(towns[i])} with ${inr(target)}.`);
      };
      return run(r, [sign, arrange, makeNumber, story]);
    },
  });

  /* =============================== rounding =============================== */
  const roundTo = (n, base) => Math.floor((n + base / 2) / base) * base;
  GY.skill({
    id: "rounding", title: "Rounding and Estimation", strand: "Numbers", icon: "🎯",
    learn: {
      idea: "Rounding gives a nearby easy number.",
      steps: [
        "Find the place you are rounding to.",
        "Look at the digit just to its right.",
        "If it is 5 or more, go up. If it is 4 or less, stay.",
        "Change all digits to the right into zeros.",
      ],
      example: { q: "Round 6,748 to the nearest hundred.", a: "The hundreds digit is 7. The next digit is 4, so it stays. Answer: 6,700." },
    },
    gen(r, level) {
      const pickBase = () => (level === 1 ? r.pick([10, 100]) : level === 2 ? r.pick([100, 1000]) : r.pick([1000, 10000, 100000]));
      const pickN = (base) => {
        const n = level === 1 ? r.int(base + 1, base === 10 ? 999 : 9999) : level === 2 ? r.int(1001, 99999) : r.int(100001, 9999999);
        return n % base === 0 ? n + r.int(1, base - 1) : n;
      };
      const PN = { 10: "ten", 100: "hundred", 1000: "thousand", 10000: "ten thousand", 100000: "lakh" };
      const why = (n, base) => `${inr(n)} lies between ${inr(Math.floor(n / base) * base)} and ${inr(Math.floor(n / base) * base + base)}. The part left over is ${inr(n % base)}, which is ${n % base >= base / 2 ? "half or more, so round up" : "less than half, so round down"}: ${b(inr(roundTo(n, base)))}.`;
      const wrongs = (n, base) => {
        const low = Math.floor(n / base) * base, right = roundTo(n, base);
        return [[right === low ? low + base : low, "rnd-wrong-way"], [right + (n % (base / 10 || 1)), "rnd-keeps-digits"], [roundTo(n, base / 10), "rnd-wrong-place"], [roundTo(n, base * 10), "rnd-wrong-place"]];
      };
      const typed = () => {
        const base = pickBase(), n = pickN(base);
        return q(num(roundTo(n, base), wrongs(n, base)), `Round ${b(inr(n))} to the nearest <b>${PN[base]}</b>.`,
          "Look at the digit just to the right of that place.", why(n, base));
      };
      const line = () => {
        const base = pickBase();
        let n = pickN(base);
        n = roundTo(n, base / 10);
        if (n % base === 0) n += base / 10 * r.int(1, 9);
        const lo = Math.floor(n / base) * base, ans = roundTo(n, base);
        const other = ans === lo ? lo + base : lo;
        const visual = GY.svg.wrap(340, 62, `<line x1="20" y1="36" x2="320" y2="36" class="ink"/>` +
          Array.from({ length: 11 }, (_, i) => `<line x1="${20 + i * 30}" y1="30" x2="${20 + i * 30}" y2="42" class="ink"/>`).join("") +
          `<circle cx="${20 + ((n - lo) / base) * 300}" cy="36" r="6" class="fill"/>` +
          GY.svg.txt(30, 58, inr(lo)) + GY.svg.txt(300, 58, inr(lo + base)) + GY.svg.txt(20 + ((n - lo) / base) * 300, 20, inr(n)), "number line");
        return q({ type: "line", min: lo, max: lo + base, step: base / 10, answer: ans, labelEvery: 5, wrong: [{ value: other, tag: "rnd-wrong-way" }], tag: "rnd-wrong-way" },
          `Tap the nearest <b>${PN[base]}</b> to ${b(inr(n))} on the number line.`,
          "Which end is closer? Exactly in the middle goes up.", why(n, base), visual);
      };
      const estimate = () => {
        const base = level === 1 ? 10 : level === 2 ? 100 : 1000;
        const make = () => { const v = r.int(base * 2, base * 90); return v % base === 0 ? v + r.int(1, base - 1) : v; };
        const x = make(), y = make();
        const ans = roundTo(x, base) + roundTo(y, base);
        const [p, s] = r.pick([["a kurta", "a saree"], ["a cricket bat", "a kit bag"], ["sweets", "diyas"], ["a school bag", "shoes"]]);
        return q(num(ans, [[x + y, "rnd-exact"], [roundTo(x + y, base) === ans ? ans + base : roundTo(x + y, base), "rnd-exact"], [Math.floor(x / base) * base + Math.floor(y / base) * base, "rnd-wrong-way"]]),
          `${r.name()} buys ${p} for ₹${inr(x)} and ${s} for ₹${inr(y)}. <b>Estimate</b> the total: round each price to the nearest ₹${inr(base)}, then add.`,
          "Round first, then add.",
          `₹${inr(x)} ≈ ₹${inr(roundTo(x, base))} and ₹${inr(y)} ≈ ₹${inr(roundTo(y, base))}. Total ≈ ${b("₹" + inr(ans))}.`);
      };
      const reverse = () => {
        const base = pickBase(), t = r.int(11, 98) * base;
        const smallest = r.bool();
        const ans = smallest ? t - base / 2 : t + base / 2 - 1;
        const wr = smallest ? [[t - base / 2 + 1, "rnd-wrong-way"], [t - base + 1, "rnd-wrong-way"], [t, "rnd-wrong-place"]] : [[t + base / 2, "rnd-wrong-way"], [t + base - 1, "rnd-wrong-way"], [t, "rnd-wrong-place"]];
        return q(num(ans, wr),
          `What is the <b>${smallest ? "smallest" : "greatest"}</b> whole number that rounds to <b>${inr(t)}</b> (nearest ${PN[base]})?`,
          "Think about the halfway points on both sides.",
          `Numbers from ${inr(t - base / 2)} to ${inr(t + base / 2 - 1)} round to ${inr(t)}. The ${smallest ? "smallest" : "greatest"} is ${b(inr(ans))}.`);
      };
      return run(r, level === 3 ? [typed, estimate, reverse, line] : [typed, typed, line, estimate]);
    },
  });

  /* =============================== roman numerals =============================== */
  const ROMAN = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  const roman = (n) => ROMAN.reduce((s, [v, c]) => { while (n >= v) { s += c; n -= v; } return s; }, "");
  const SYM = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  const addAll = (s) => [...s].reduce((t, c) => t + SYM[c], 0);
  const romanSplit = (n) => ROMAN.reduce((out, [v, c]) => { let s = "", t = 0; while (n >= v) { s += c; t += v; n -= v; } if (s) out.push(`${s} = ${t}`); return out; }, []).join(", ");
  const fourTimes = (s) => s.replace("CM", "DCCCC").replace("CD", "CCCC").replace("XC", "LXXXX").replace("XL", "XXXX").replace("IX", "VIIII").replace("IV", "IIII");
  const flipped = (s) => s.replace(/CM|CD|XC|XL|IX|IV/, (p) => p[1] + p[0]);
  /** The tempting but not allowed short forms, such as IC for 99. */
  const illegal = (n) => {
    for (const [end, mod, low, high] of [[999, 1000, "I", "M"], [990, 1000, "X", "M"], [499, 500, "I", "D"], [490, 500, "X", "D"], [99, 100, "I", "C"], [95, 100, "V", "C"], [49, 50, "I", "L"], [45, 50, "V", "L"]])
      if (n % mod === end) return roman(n - end) + low + high;
    return null;
  };
  GY.skill({
    id: "roman-numerals", title: "Roman Numerals", strand: "Numbers", icon: "🏛️",
    learn: {
      idea: "Romans wrote numbers with letters: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.",
      steps: [
        "A smaller letter after a bigger one is added: VI = 6.",
        "A smaller letter before a bigger one is subtracted: IV = 4.",
        "I, X, C and M repeat at most 3 times. V, L and D never repeat.",
        "Only I before V or X, X before L or C, and C before D or M can be subtracted.",
      ],
      example: { q: "Write 49 in Roman numerals.", a: "49 = 40 + 9 = XL + IX = XLIX." },
    },
    gen(r, level) {
      const pickN = () => {
        const [lo, hi] = level === 1 ? [4, 39] : level === 2 ? [40, 399] : [400, 3999];
        if (r.bool(0.3)) { const special = [4, 9, 14, 19, 24, 29, 34, 39, 45, 49, 90, 95, 99, 149, 190, 249, 399, 449, 499, 949, 990, 999, 1999, 2499].filter((v) => v >= lo && v <= hi); return r.pick(special); }
        return r.int(lo, hi);
      };
      const read = () => {
        const n = pickN(), s = roman(n);
        return q(num(n, [[addAll(s), "rom-add-all"], [s.includes("L") ? n + 50 : s.includes("V") ? n + 5 : s.includes("D") ? n + 500 : n + 10, "rom-symbol"]]),
          `Write ${b(s)} as a number.`, "If a smaller letter comes before a bigger one, subtract it.", `${romanSplit(n)}. Total = ${b(n)}.`);
      };
      const write = () => {
        const n = pickN(), s = roman(n);
        const w = [];
        if (fourTimes(s) !== s) w.push([fourTimes(s), "rom-repeat-four"]);
        if (illegal(n)) w.push([illegal(n), "rom-illegal"]);
        if (flipped(s) !== s) w.push([flipped(s), "rom-order"]);
        for (const d of r.shuffle([1, -1, 10, -10, 5, 2])) if (n + d > 0 && n + d < 4000) w.push([roman(n + d), "rom-symbol"]);
        return q(mc(r, s, w), `Which is the correct Roman numeral for ${b(n)}?`, "Break the number into thousands, hundreds, tens and ones.", `${romanSplit(n)}. So ${n} = ${b(s)}.`);
      };
      const arrange = () => {
        const [lo, hi] = level === 1 ? [1, 39] : level === 2 ? [20, 300] : [300, 3000];
        const ns = distinct(r, 4, () => r.int(lo, hi)).sort((x, y) => x - y);
        return q(order(r, ns.map(roman), "rom-symbol"), "Arrange from <b>smallest to biggest</b>.", "Change each one into a number first.",
          ns.map((n) => `${roman(n)} = ${n}`).join(", ") + ".");
      };
      const sum = () => {
        const hi = level === 2 ? 90 : 900;
        const x = r.int(level === 2 ? 11 : 110, hi), y = r.int(4, level === 2 ? 49 : 400);
        const minus = r.bool() && x > y;
        const ans = minus ? x - y : x + y;
        const w = [[roman(minus ? x + y : Math.abs(x - y) || 1), "as-wrong-op"]];
        if (fourTimes(roman(ans)) !== roman(ans)) w.push([fourTimes(roman(ans)), "rom-repeat-four"]);
        for (const d of r.shuffle([1, -1, 10, -10, 5, 2])) if (ans + d > 0) w.push([roman(ans + d), "rom-symbol"]);
        return q(mc(r, roman(ans), w), `Find the answer in Roman numerals:<br><b>${roman(x)} ${minus ? "−" : "+"} ${roman(y)}</b>`,
          "Change both to numbers, work it out, then change back.", `${roman(x)} = ${x}, ${roman(y)} = ${y}. ${x} ${minus ? "−" : "+"} ${y} = ${ans} = ${b(roman(ans))}.`);
      };
      return run(r, level === 1 ? [read, write, arrange] : [read, write, arrange, sum]);
    },
  });

  /* =============================== add and subtract =============================== */
  /** Column addition with every carry forgotten. */
  const noCarry = (x, y) => {
    let out = 0;
    for (let p = 1; x || y; p *= 10, x = Math.floor(x / 10), y = Math.floor(y / 10)) out += ((x % 10 + y % 10) % 10) * p;
    return out;
  };
  /** Subtraction taking the smaller digit from the bigger one in every column. */
  const smallFromBig = (x, y) => {
    let out = 0;
    for (let p = 1; x || y; p *= 10, x = Math.floor(x / 10), y = Math.floor(y / 10)) out += Math.abs(x % 10 - y % 10) * p;
    return out;
  };
  /** Borrows 10 but never reduces the next digit. */
  const noReduce = (x, y) => {
    let out = 0;
    for (let p = 1; x || y; p *= 10, x = Math.floor(x / 10), y = Math.floor(y / 10)) out += ((x % 10 - y % 10 + 10) % 10) * p;
    return out;
  };
  GY.skill({
    id: "add-subtract", title: "Addition and Subtraction", strand: "Numbers", icon: "➕",
    learn: {
      idea: "Line up the places and work from the ones side.",
      steps: [
        "Write the numbers one below the other: ones under ones, tens under tens.",
        "In addition, carry 1 to the next place when a column makes 10 or more.",
        "In subtraction, borrow from the next place when the top digit is smaller.",
        "Check a subtraction by adding the answer to the number you took away.",
      ],
      example: { q: "5,003 − 1,476 = ?", a: "Borrow across the zeros: 5,003 − 1,476 = 3,527. Check: 3,527 + 1,476 = 5,003." },
    },
    gen(r, level) {
      const big = () => (level === 1 ? r.int(125, 999) : level === 2 ? r.int(1250, 49999) : r.int(50000, 499999));
      const pair = () => {
        let x = big(), y = big();
        if (x === y) x += 37;
        return x > y ? [x, y] : [y, x];
      };
      const add = () => {
        const x = big(), y = big();
        return q(num(x + y, [[noCarry(x, y), "as-no-carry"], [Math.abs(x - y), "as-wrong-op"]]),
          `${b(`${inr(x)} + ${inr(y)}`)} = ?`, "Start from the ones. Do not forget the carry.", `Adding column by column with carrying: ${inr(x)} + ${inr(y)} = ${b(inr(x + y))}.`);
      };
      const subtract = () => {
        let [x, y] = pair();
        if (level > 1 && r.bool(0.35)) { x = r.int(2, 9) * 10 ** (String(x).length - 1) + r.int(0, 9); if (y >= x) y = Math.floor(x / 3) + 7; }
        return q(num(x - y, [[smallFromBig(x, y), "as-small-from-big"], [noReduce(x, y), "as-borrow"], [x + y, "as-wrong-op"]]),
          `${b(`${inr(x)} − ${inr(y)}`)} = ?`, "If the top digit is smaller, borrow from the next place.",
          `${inr(x)} − ${inr(y)} = ${b(inr(x - y))}. Check: ${inr(x - y)} + ${inr(y)} = ${inr(x)}.`);
      };
      const missing = () => {
        const [x, y] = pair();
        const kind = r.int(0, 2);
        const [eq, ans, wrong, how] = kind === 0
          ? [`☐ + ${inr(y)} = ${inr(x)}`, x - y, x + y, `☐ = ${inr(x)} − ${inr(y)}`]
          : kind === 1
            ? [`☐ − ${inr(y)} = ${inr(x - y)}`, x, Math.abs(x - 2 * y), `☐ = ${inr(x - y)} + ${inr(y)}`]
            : [`${inr(x)} − ☐ = ${inr(y)}`, x - y, x + y, `☐ = ${inr(x)} − ${inr(y)}`];
        return q(num(ans, [[wrong, "as-wrong-op"]]), `Find the missing number:<br><b>${eq}</b>`, "Use the opposite operation to undo.", `${how} = ${b(inr(ans))}.`);
      };
      const story = () => {
        const [x, y] = pair();
        const s = r.pick([
          () => [`A cricket stadium has ${inr(x)} seats. ${inr(y)} seats are filled. How many seats are empty?`, false],
          () => [`A temple trust made ${inr(x)} laddoos for Ganesh Chaturthi and gave away ${inr(y)}. How many are left?`, false],
          () => [`A shop sold diyas worth ₹${inr(x)} on Monday and ₹${inr(y)} on Tuesday before Diwali. What was the total sale in rupees?`, true],
          () => [`A village has ${inr(x)} men and women in one ward and ${inr(y)} in another. How many people are there altogether?`, true],
          () => [`${r.name()}'s family saved ₹${inr(x)} and spent ₹${inr(y)} on a trip to Goa. How many rupees are left?`, false],
        ])();
        const [text, plus] = s;
        const ans = plus ? x + y : x - y;
        return q(num(ans, [[plus ? x - y : x + y, "as-wrong-op"], [plus ? noCarry(x, y) : smallFromBig(x, y), plus ? "as-no-carry" : "as-small-from-big"]]),
          text, "Are we putting together or taking away?", `${inr(x)} ${plus ? "+" : "−"} ${inr(y)} = ${b(inr(ans))}.`);
      };
      const twoStep = () => {
        const [x, y] = pair();
        const z = r.int(100, x - y > 200 ? x - y - 1 : 199);
        const total = x + y;
        const ans = total - z;
        return q(num(ans, [[total, "as-one-step"], [total + z, "as-wrong-op"], [x - y, "as-one-step"]]),
          `A mango farm packed ${inr(x)} mangoes on Saturday and ${inr(y)} on Sunday. It sent ${inr(z)} of them to the market. How many are still at the farm?`,
          "First find the total packed.", `Total = ${inr(x)} + ${inr(y)} = ${inr(total)}. Left = ${inr(total)} − ${inr(z)} = ${b(inr(ans))}.`);
      };
      return run(r, level === 1 ? [add, subtract, story, missing] : level === 2 ? [add, subtract, story, missing] : [subtract, missing, twoStep, twoStep, story]);
    },
  });

  /* =============================== multiplication =============================== */
  /** Each digit product keeps only its ones digit: the carry is forgotten. */
  const mulNoCarry = (x, d) => {
    let out = 0, p = 1;
    for (; x >= 10; x = Math.floor(x / 10), p *= 10) out += ((x % 10) * d % 10) * p;
    return out + x * d * p;
  };
  const areaModel = (x, y) => {
    const cols = [x - (x % 10), x % 10], rows = [y - (y % 10), y % 10];
    let s = "";
    rows.forEach((h, i) => cols.forEach((w, j) => {
      s += `<rect x="${40 + j * 130}" y="${28 + i * 45}" width="${j ? 80 : 130}" height="45" class="soft"/>` + GY.svg.txt(40 + j * 130 + (j ? 40 : 65), 55 + i * 45, `${w} × ${h}`);
    }));
    s += GY.svg.txt(105, 20, cols[0]) + GY.svg.txt(210, 20, cols[1]) + GY.svg.txt(20, 55, rows[0]) + GY.svg.txt(20, 100, rows[1]);
    return GY.svg.wrap(256, 122, s, "area model");
  };
  GY.skill({
    id: "multiplication", title: "Multiplication", strand: "Numbers", icon: "✖️",
    learn: {
      idea: "Multiplying is a quick way to add equal groups.",
      steps: [
        "Break a big number into parts: 23 = 20 + 3.",
        "Multiply each part and then add the answers.",
        "In long multiplication, put a 0 in the ones place of the tens row.",
        "To multiply by 10, 100 or 1000, shift the digits left by 1, 2 or 3 places.",
      ],
      example: { q: "23 × 14 = ?", a: "23 × 10 = 230 and 23 × 4 = 92. 230 + 92 = 322." },
    },
    gen(r, level) {
      const factors = () => {
        const notTen = (lo, hi) => { let v = r.int(lo, hi); if (v % 10 === 0) v += r.int(1, 9); return v; };
        if (level === 1) return [notTen(13, 99), r.int(3, 9)];
        if (level === 2) return r.bool() ? [notTen(13, 99), notTen(12, 39)] : [notTen(126, 999), r.int(4, 9)];
        return [notTen(126, 999), notTen(23, 98)];
      };
      const wrongs = (x, y) => {
        if (y < 10) return [[mulNoCarry(x, y), "mul-carry"], [x + y, "mul-add"], [x * (y + 1), "mul-table"]];
        const t = Math.floor(y / 10), o = y % 10;
        return [[x * t + x * o, "mul-shift"], [(x - (x % 10)) * (t * 10) + (x % 10) * o, "mul-partial"], [x + y, "mul-add"], [x * y - x, "mul-table"]];
      };
      const working = (x, y) => (y < 10
        ? `${x - (x % 10)} × ${y} = ${inr((x - (x % 10)) * y)} and ${x % 10} × ${y} = ${(x % 10) * y}. Add: ${b(inr(x * y))}.`
        : `${x} × ${y - (y % 10)} = ${inr(x * (y - (y % 10)))} and ${x} × ${y % 10} = ${inr(x * (y % 10))}. Add: ${b(inr(x * y))}.`);
      const direct = () => {
        const [x, y] = factors();
        return q(num(x * y, wrongs(x, y)), `${b(`${x} × ${y}`)} = ?`, `Split ${y < 10 ? x : y} into tens and ones.`, working(x, y));
      };
      const story = () => {
        const [x, y] = factors();
        const text = r.pick([
          `An auto rickshaw driver earns ₹${x} a day. How many rupees does the driver earn in ${y} days?`,
          `There are ${y} boxes of kaju katli with ${x} pieces in each box. How many pieces are there in all?`,
          `One cinema hall row has ${y} seats. How many seats are there in ${x} rows?`,
          `A train coach carries ${x} passengers. How many passengers can ${y} such coaches carry?`,
          `One cricket ticket costs ₹${x}. What is the cost of ${y} tickets in rupees?`,
        ]);
        return q(num(x * y, wrongs(x, y)), text, "Equal groups: multiply.", `${x} × ${y}: ${working(x, y)}`);
      };
      const dots = () => {
        const x = r.int(3, 8), y = r.int(6, 12);
        return q(num(x * y, [[x + y, "mul-add"], [x * (y - 1), "mul-table"], [x * (y + 1), "mul-table"]]),
          "How many diyas (dots) are there? Use rows × columns.", "Count the rows, then count the dots in one row.", `${x} rows × ${y} in each row = ${b(x * y)}.`, GY.svg.dots(x, y));
      };
      const zeros = () => {
        const x = level === 1 ? r.int(12, 99) : r.int(12, 99) * 10;
        const y = level === 1 ? r.pick([10, 100]) : r.int(2, 9) * r.pick(level === 2 ? [10, 100] : [100, 1000]);
        const a = x * y;
        return q(mc(r, inr(a), [[inr(a / 10), "mul-zeros"], [inr(a * 10), "mul-zeros"], [inr(x + y), "mul-add"]]),
          `${b(`${inr(x)} × ${inr(y)}`)} = ?`, "Multiply the non-zero parts, then put back all the zeros.", `Multiply without the zeros, then write all the zeros back: ${b(inr(a))}.`);
      };
      const split = () => {
        const x = r.int(2, 9) * 10 + r.int(1, 9), y = r.int(1, 3) * 10 + r.int(1, 9);
        const t = y - (y % 10), o = y % 10;
        const right = `${x} × ${t} + ${x} × ${o}`;
        return q(mc(r, right, [[`${x} × ${t / 10} + ${x} × ${o}`, "mul-shift"], [`${x - (x % 10)} × ${t} + ${x % 10} × ${o}`, "mul-partial"], [`${x} × ${t} + ${o}`, "mul-add"]]),
          `Which one is equal to ${b(`${x} × ${y}`)}?`, `Think of ${y} as ${t} + ${o}.`, `${y} = ${t} + ${o}, so ${x} × ${y} = ${right} = ${inr(x * y)}.`);
      };
      const model = () => {
        const x = r.int(2, 6) * 10 + r.int(1, 9), y = r.int(1, level === 2 ? 2 : 5) * 10 + r.int(1, 9);
        return q(num(x * y, wrongs(x, y)), `Use the area model to find ${b(`${x} × ${y}`)}.`, "Find all four boxes and add them.",
          `${(x - x % 10) * (y - y % 10)} + ${(x % 10) * (y - y % 10)} + ${(x - x % 10) * (y % 10)} + ${(x % 10) * (y % 10)} = ${b(inr(x * y))}.`, areaModel(x, y));
      };
      if (level === 1) return run(r, [direct, direct, story, dots, zeros]);
      if (level === 2) return run(r, [direct, story, zeros, split, model]);
      return run(r, [direct, direct, story, story, zeros]);
    },
  });

  /* =============================== division =============================== */
  GY.skill({
    id: "division", title: "Division", strand: "Numbers", icon: "➗",
    learn: {
      idea: "Dividing means sharing equally or making equal groups.",
      steps: [
        "Divide from the highest place, one digit at a time.",
        "If a digit is too small to divide, write 0 in the quotient and bring down the next digit.",
        "The remainder is always smaller than the divisor.",
        "Check: divisor × quotient + remainder = dividend.",
      ],
      example: { q: "617 ÷ 3 = ?", a: "Quotient 205, remainder 2. Check: 3 × 205 + 2 = 617." },
    },
    gen(r, level) {
      const exact = () => {
        const d = level === 3 ? r.int(12, 35) : r.int(3, 9);
        let k = level === 1 ? r.int(12, 99) : level === 2 ? r.int(102, 999) : r.int(105, 480);
        const zeroCase = level > 1 && r.bool(0.45);
        if (zeroCase) k = r.int(1, level === 2 ? 9 : 4) * 100 + r.int(1, 9);
        const n = d * k;
        const noZero = Number(String(k).replace(/0/g, ""));
        return q(num(k, [[noZero, "div-zero"], [k + 1, "div-table"], [k - 1, "div-table"]]),
          `${b(`${inr(n)} ÷ ${d}`)} = ?`, "Divide step by step from the left.", `${d} × ${k} = ${inr(n)}, so ${inr(n)} ÷ ${d} = ${b(k)}.`);
      };
      const parts = () => {
        const d = level === 1 ? r.int(3, 9) : level === 2 ? r.int(4, 9) : r.int(13, 45);
        const k = level === 1 ? r.int(6, 25) : level === 2 ? r.int(45, 600) : r.int(21, 220);
        const rem = r.int(1, d - 1), n = d * k + rem;
        return [d, k, rem, n];
      };
      const remainder = () => {
        const [d, k, rem, n] = parts();
        const askQ = r.bool();
        return q(num(askQ ? k : rem, askQ ? [[rem, "div-remainder-mix"], [k + 1, "div-table"], [Number(String(k).replace(/0/g, "")), "div-zero"]] : [[k, "div-remainder-mix"], [rem + d, "div-table"], [d - rem, "div-table"]]),
          `Divide ${b(`${inr(n)} ÷ ${d}`)}. What is the <b>${askQ ? "quotient" : "remainder"}</b>?`, "The remainder must be smaller than the divisor.",
          `${d} × ${k} = ${inr(d * k)} and ${inr(n)} − ${inr(d * k)} = ${rem}. Quotient ${k}, remainder ${rem}. Answer: ${b(askQ ? k : rem)}.`);
      };
      const story = () => {
        const [d, k, rem, n] = parts();
        const kind = r.int(0, 2);
        const up = r.pick([
          `${inr(n)} children are going on a picnic. One bus holds ${d} children. How many buses are needed so that every child gets a seat?`,
          `${inr(n)} mangoes must be packed. One basket holds ${d} mangoes. How many baskets are needed to pack all of them?`,
        ]);
        const down = r.pick([
          `A sweet shop has ${inr(n)} laddoos. Each box holds ${d} laddoos. How many boxes can be <b>completely</b> filled?`,
          `${r.name()} has ₹${inr(n)}. One ticket costs ₹${d}. What is the greatest number of tickets that can be bought?`,
        ]);
        const left = `${inr(n)} marigold flowers are made into garlands of ${d} flowers each. How many flowers are <b>left over</b>?`;
        const [text, ans, wrongs, end] = kind === 0
          ? [up, k + 1, [[k, "div-remainder-ignored"], [rem, "div-remainder-mix"]], `The ${rem} left over also need a place, so the answer is ${b(k + 1)}.`]
          : kind === 1
            ? [down, k, [[k + 1, "div-remainder-ignored"], [rem, "div-remainder-mix"]], `The extra ${rem} are not enough for one more, so the answer is ${b(k)}.`]
            : [left, rem, [[k, "div-remainder-mix"], [d - rem, "div-remainder-ignored"]], `The number left over is the remainder, ${b(rem)}.`];
        return q(num(ans, wrongs), text, "Divide, then think about what the remainder means.", `${inr(n)} ÷ ${d} = ${k} remainder ${rem}. ${end}`);
      };
      const share = () => {
        const d = level === 1 ? r.int(3, 9) : level === 2 ? r.int(4, 12) : r.int(12, 36);
        const k = level === 1 ? r.int(11, 60) : level === 2 ? r.int(105, 450) : r.int(150, 950);
        const n = d * k;
        return q(num(k, [[n - d, "as-wrong-op"], [Number(String(k).replace(/0/g, "")), "div-zero"], [k + 10, "div-table"]]),
          r.pick([`₹${inr(n)} is shared equally among ${d} friends. How many rupees does each friend get?`, `A school puts ${inr(n)} students into ${d} equal groups for Sports Day. How many students are in each group?`]),
          "Equal sharing means division.", `${inr(n)} ÷ ${d} = ${b(inr(k))}. Check: ${d} × ${inr(k)} = ${inr(n)}.`);
      };
      const check = () => {
        const [d, k, rem, n] = parts();
        return q(num(n, [[d * k, "div-check"], [(k + rem) * d, "div-check"], [d + k + rem, "div-check"]]),
          `A number divided by ${b(d)} gives quotient ${b(k)} and remainder ${b(rem)}. What is the number?`, "Work backwards: multiply, then add.",
          `${d} × ${k} + ${rem} = ${inr(d * k)} + ${rem} = ${b(inr(n))}.`);
      };
      return run(r, level === 1 ? [exact, remainder, share, story] : [exact, exact, remainder, story, share, check]);
    },
  });

  /* =============================== order of operations =============================== */
  GY.skill({
    id: "order-of-operations", title: "Order of Operations", strand: "Numbers", icon: "🪜",
    learn: {
      idea: "Everyone must solve a sum in the same order to get the same answer.",
      steps: [
        "First solve what is inside brackets.",
        "Then do × and ÷, from left to right.",
        "Last do + and −, from left to right.",
      ],
      example: { q: "20 − 3 × (2 + 2) = ?", a: "Bracket: 2 + 2 = 4. Multiply: 3 × 4 = 12. Subtract: 20 − 12 = 8." },
    },
    gen(r, level) {
      const out = (expr, ans, wrongs, steps) => q(num(ans, wrongs), `Find the value of ${b(expr)}.`, "Brackets first, then × and ÷, then + and −.", `${steps} = ${b(ans)}.`);
      const basic = () => {
        const x = r.int(2, 9), y = r.int(2, 9), z = r.int(2, 9);
        return run(r, [
          () => { const a = r.int(2, 30); return out(`${a} + ${x} × ${y}`, a + x * y, [[(a + x) * y, "ooo-left-to-right"]], `${a} + ${x * y}`); },
          () => { const a = x * y + r.int(1, 30); return out(`${a} − ${x} × ${y}`, a - x * y, [[(a - x) * y, "ooo-left-to-right"]], `${a} − ${x * y}`); },
          () => { const a = y * r.int(3, 9), c = y * z; return out(`${a} + ${c} ÷ ${y}`, a + z, [[(a + c) / y, "ooo-left-to-right"]], `${a} + ${z}`); },
          () => { const a = x + r.int(1, 20), c = r.int(2, 15); return out(`${a} − ${x} + ${c}`, a - x + c, [[a - x - c, "ooo-add-first"]], `${a - x} + ${c}`); },
        ]);
      };
      const medium = () => {
        const x = r.int(2, 9), y = r.int(2, 9), z = r.int(2, 9), w = r.int(2, 9);
        return run(r, [
          () => out(`(${x} + ${y}) × ${z}`, (x + y) * z, [[x + y * z, "ooo-bracket"]], `${x + y} × ${z}`),
          () => { const a = w * (y + z) + x * 3; return out(`${a} − (${y} + ${z}) × ${w}`, x * 3, [[(a - y - z) * w, "ooo-left-to-right"], [a - y + z * w, "ooo-bracket"]], `${a} − ${y + z} × ${w} = ${a} − ${(y + z) * w}`); },
          () => { const a = x * y, c = z * w; return out(`${a} ÷ ${x} + ${z} × ${w}`, y + c, [[(y + z) * w, "ooo-left-to-right"]], `${y} + ${c}`); },
          () => { const k = r.int(2, 6), a = y * z * k; return out(`${a} ÷ ${y} × ${z}`, k * z * z, [[k, "ooo-add-first"]], `${a / y} × ${z}`); },
          () => { const a = x * y + r.int(3, 20); return out(`${a} − ${x} × ${y} + ${z}`, a - x * y + z, [[a - x * y - z, "ooo-add-first"], [(a - x) * y + z, "ooo-left-to-right"]], `${a} − ${x * y} + ${z} = ${a - x * y} + ${z}`); },
        ]);
      };
      const bracketSub = () => {
        const y = r.int(2, 9), z = r.int(2, 9), w = r.int(2, 6), a = w * (y + z) + r.int(3, 40);
        return out(`${a} − ${w} × (${y} + ${z})`, a - w * (y + z), [[(a - w) * (y + z), "ooo-left-to-right"], [a - w * y + z, "ooo-bracket"]], `${a} − ${w} × ${y + z} = ${a} − ${w * (y + z)}`);
      };
      const nested = () => {
        const e = r.int(2, 6), y = r.int(2, 5), t = r.int(2, 6), d = r.int(1, 9), c = d + e * t, a = r.int(5, 40);
        const val = y * (c - d) / e;
        return out(`${a} + [${y} × (${c} − ${d})] ÷ ${e}`, a + val, [[y * (c - d) + Math.round(a / e), "ooo-bracket"], [(a + y * (c - d)) % e === 0 ? (a + y * (c - d)) / e : a + y * c - d, "ooo-left-to-right"]], `${a} + [${y} × ${c - d}] ÷ ${e} = ${a} + ${y * (c - d)} ÷ ${e} = ${a} + ${val}`);
      };
      const nestedTwo = () => {
        const x = r.int(2, 5), y = r.int(2, 6), z = r.int(2, 6), w = r.int(2, y + z - 1), a = x * (y + z - w) + r.int(4, 40);
        const inner = y + z - w;
        return out(`${a} − ${x} × {(${y} + ${z}) − ${w}}`, a - x * inner, [[(a - x) * inner, "ooo-left-to-right"], [a - x * (y + z) - w, "ooo-bracket"], [a - x * y + z - w, "ooo-bracket"]], `${a} − ${x} × {${y + z} − ${w}} = ${a} − ${x} × ${inner} = ${a} − ${x * inner}`);
      };
      const steps = () => {
        const e = r.int(2, 6), y = e * r.int(2, 4), c = r.int(8, 20), d = r.int(2, 6), a = r.int(5, 30);
        const s = ["Subtract inside the bracket", `Multiply by ${y}`, `Divide by ${e}`, `Add ${a}`];
        return q(order(r, level === 1 ? [s[0], s[1], `Add ${a}`] : s, "ooo-left-to-right"),
          `Put the steps in order to solve ${b(level === 1 ? `${a} + ${y} × (${c} − ${d})` : `${a} + ${y} × (${c} − ${d}) ÷ ${e}`)}.`,
          "Brackets come first.", level === 1
            ? `Bracket: ${c - d}. Then multiply: ${y * (c - d)}. Then add: ${b(a + y * (c - d))}.`
            : `Bracket: ${c - d}. Multiply: ${y * (c - d)}. Divide: ${y * (c - d) / e}. Add: ${b(a + y * (c - d) / e)}.`);
      };
      const story = () => {
        const n = r.int(2, 6), p = r.int(8, 30), m = r.int(2, 5), s = r.int(3, 12);
        const who = r.name();
        if (level === 1) {
          const note = n * p + r.int(10, 50);
          return q(mc(r, `${note} − ${n} × ${p}`, [[`(${note} − ${n}) × ${p}`, "ooo-expression"], [`${note} − ${n} + ${p}`, "ooo-expression"], [`${n} × ${p} − ${note}`, "ooo-expression"]]),
            `${who} has ₹${note} and buys ${n} vada pavs at ₹${p} each. Which expression shows the money left?`,
            "First find the total cost.", `Cost = ${n} × ${p}. Money left = ${b(`${note} − ${n} × ${p}`)} = ${note - n * p}.`);
        }
        return q(mc(r, `${n} × (${p} + ${s}) − ${m}`, [[`${n} × ${p} + ${s} − ${m}`, "ooo-bracket"], [`${n} × (${p} + ${s} − ${m})`, "ooo-bracket"], [`(${n} + ${p}) × ${s} − ${m}`, "ooo-expression"]]),
          `${who} buys ${n} plates of food. Each plate has a dosa for ₹${p} and a lassi for ₹${s}. Then a coupon takes ₹${m} off the whole bill. Which expression shows the bill?`,
          "What does one plate cost? Put that in brackets.", `One plate = ${p} + ${s}. So the bill is ${b(`${n} × (${p} + ${s}) − ${m}`)} = ${n * (p + s) - m}.`);
      };
      const bracketStory = () => {
        const y = r.int(2, 9), z = r.int(2, 9), x = r.int(2, 5);
        const a = x * (y + z) + r.int(2, 30);
        return q(num(a - x * (y + z), [[(a - x) * (y + z), "ooo-expression"], [a - x * y + z, "ooo-bracket"], [x * (y + z), "as-one-step"]]),
          `A teacher has ${a} pencils. She gives ${y} boys and ${z} girls ${x} pencils each. How many pencils are left?`,
          "Count the children first.", `${a} − ${x} × (${y} + ${z}) = ${a} − ${x * (y + z)} = ${b(a - x * (y + z))}.`);
      };
      if (level === 1) return run(r, [basic, basic, basic, story, steps]);
      if (level === 2) return run(r, [medium, medium, bracketSub, story, bracketStory, steps]);
      return run(r, [nested, nestedTwo, story, bracketStory, steps]);
    },
  });

  /* =============================== factors and multiples =============================== */
  const factorsOf = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
  const composite = (r, lo, hi, minFactors = 4) => { let n; do n = r.int(lo, hi); while (factorsOf(n).length < minFactors); return n; };
  GY.skill({
    id: "factors-multiples", title: "Factors and Multiples", strand: "Numbers", icon: "🧩",
    learn: {
      idea: "Factors divide a number exactly; multiples are the answers in its times table.",
      steps: [
        "Find factors in pairs: 1 × 12, 2 × 6, 3 × 4.",
        "1 and the number itself are always factors.",
        "Multiples of 5 are 5, 10, 15, 20 and so on. They never end.",
      ],
      example: { q: "List the factors of 18.", a: "1 × 18, 2 × 9, 3 × 6. So the factors are 1, 2, 3, 6, 9 and 18." },
    },
    gen(r, level) {
      const [lo, hi] = level === 1 ? [8, 30] : level === 2 ? [24, 72] : [60, 180];
      const pairsText = (n) => factorsOf(n).filter((d) => d * d <= n).map((d) => `${d} × ${n / d}`).join(", ");
      const isFactor = () => {
        const n = composite(r, lo, hi);
        const f = r.pick(factorsOf(n).filter((d) => d > 1 && d < n));
        const non = r.shuffle(Array.from({ length: Math.min(n, 30) }, (_, i) => i + 2).filter((d) => n % d !== 0));
        return q(mc(r, f, [[n * 2, "fm-mix-up"], [non[0], "fm-not-factor"], [non[1], "fm-not-factor"]]),
          `Which of these is a <b>factor</b> of ${b(n)}?`, "A factor divides the number with no remainder.", `${n} ÷ ${f} = ${n / f} with no remainder, so ${b(f)} is a factor.`);
      };
      const isMultiple = () => {
        const d = level === 1 ? r.int(3, 9) : level === 2 ? r.int(6, 15) : r.int(12, 25);
        const k = r.int(3, 12), m = d * k;
        const f = r.pick(factorsOf(d).filter((x) => x < d));
        return q(mc(r, m, [[f, "fm-mix-up"], [m + r.int(1, d - 1), "mul-table"], [m - r.int(1, d - 1), "mul-table"]]),
          `Which of these is a <b>multiple</b> of ${b(d)}?`, `Is it in the ${d} times table?`, `${d} × ${k} = ${m}, so ${b(m)} is a multiple of ${d}.`);
      };
      const nth = () => {
        const d = level === 1 ? r.int(3, 9) : level === 2 ? r.int(7, 19) : r.int(16, 45);
        const k = r.int(4, level === 1 ? 10 : 15);
        const nthWord = `${k}th`;
        return q(num(d * k, [[d + k, "fm-multiple-add"], [d * (k - 1), "np-off-by-one"], [d * (k + 1), "np-off-by-one"]]),
          `What is the <b>${nthWord} multiple</b> of ${b(d)}?`, `The 1st multiple is ${d} itself.`, `${nthWord} multiple = ${d} × ${k} = ${b(d * k)}.`);
      };
      const count = () => {
        const n = composite(r, lo, hi);
        const fs = factorsOf(n);
        return q(num(fs.length, [[fs.length - 2, "fm-one-self"], [fs.length - 1, "fm-one-self"], [fs.length / 2, "fm-not-factor"]]),
          `How many factors does ${b(n)} have?`, "Write them in pairs, starting with 1.", `${pairsText(n)}. Factors: ${fs.join(", ")}. That is ${b(fs.length)} factors.`);
      };
      const list = () => {
        const n = composite(r, lo, hi, 6);
        const fs = factorsOf(n);
        const right = fs.join(", ");
        return q(mc(r, right, [[fs.slice(1, -1).join(", "), "fm-one-self"], [[1, 2, 3, 4].map((k) => k * n).join(", "), "fm-mix-up"], [fs.filter((x, i) => i !== Math.floor(fs.length / 2)).join(", "), "fm-not-factor"]]),
          `Which list shows <b>all</b> the factors of ${b(n)}?`, "Do not miss 1 and the number itself.", `${pairsText(n)}. So the factors are ${b(right)}.`);
      };
      const rows = () => {
        const n = composite(r, lo, hi);
        const d = r.pick(factorsOf(n).filter((x) => x > 1 && x < n));
        return q(num(n / d, [[n - d, "as-wrong-op"], [n * d, "fm-mix-up"]]),
          `${n} plants are planted in equal rows. There are ${d} rows. How many plants are in each row?`, `${d} × ☐ = ${n}`, `${d} × ${n / d} = ${n}. So each row has ${b(n / d)} plants. ${d} and ${n / d} are a factor pair of ${n}.`);
      };
      const commonMultiple = () => {
        const [a, c] = r.pick([[3, 4], [3, 5], [4, 5], [4, 6], [3, 7], [5, 6], [6, 8], [6, 9], [4, 7], [5, 8], [8, 12], [4, 9]]);
        const L = lcm(a, c), m = L * r.int(1, 4);
        const onlyA = [], onlyC = [];
        for (let v = 2; v < m + 60; v++) { if (v % a === 0 && v % c !== 0) onlyA.push(v); if (v % c === 0 && v % a !== 0) onlyC.push(v); }
        return q(mc(r, m, [[r.pick(onlyA), "fm-not-factor"], [r.pick(onlyC), "fm-not-factor"], [a + c, "fm-multiple-add"]].filter(([v]) => v % a !== 0 || v % c !== 0)),
          `Which number is a multiple of <b>both</b> ${a} and ${c}?`, "Check it with both tables.", `${m} = ${a} × ${m / a} and ${c} × ${m / c}. So ${b(m)} is a common multiple.`);
      };
      return run(r, level === 1 ? [isFactor, isMultiple, nth, list, rows] : [isFactor, isMultiple, nth, count, list, rows, commonMultiple]);
    },
  });

  /* =============================== primes =============================== */
  const isPrime = (n) => n > 1 && factorsOf(n).length === 2;
  const primeFactors = (n) => { const out = []; for (let p = 2; n > 1; p++) while (n % p === 0) { out.push(p); n /= p; } return out; };
  const smallestFactor = (n) => primeFactors(n)[0];
  GY.skill({
    id: "primes", title: "Prime Numbers", strand: "Numbers", icon: "💎",
    learn: {
      idea: "A prime number has exactly two factors: 1 and itself.",
      steps: [
        "1 is not prime, because it has only one factor.",
        "2 is the only even prime number.",
        "To test a number, try dividing by 2, 3, 5 and 7.",
        "Every composite number can be written as a product of primes.",
      ],
      example: { q: "Write 60 as a product of primes.", a: "60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5." },
    },
    gen(r, level) {
      const [lo, hi] = level === 1 ? [3, 30] : level === 2 ? [20, 100] : [90, 150];
      const range = (a, c) => Array.from({ length: c - a + 1 }, (_, i) => a + i);
      const primes = range(2, 150).filter(isPrime);
      const oddComposites = range(9, hi).filter((n) => n % 2 === 1 && !isPrime(n) && n >= (level === 1 ? 9 : lo));
      const reason = (n) => `${n} = ${smallestFactor(n)} × ${n / smallestFactor(n)}`;
      const whichPrime = () => {
        const p = r.pick(primes.filter((v) => v >= lo && v <= hi));
        const [c1, c2] = r.sample(oddComposites, 2);
        const third = level === 1 && r.bool() ? [1, "pr-one"] : [r.pick(range(lo, hi).filter((n) => n % 2 === 0 && n > 2)), "pr-test"];
        return q(mc(r, p, [[c1, "pr-odd"], [c2, "pr-odd"], third]),
          "Which of these is a <b>prime</b> number?", "A prime has only two factors: 1 and itself.", `${b(p)} has only the factors 1 and ${p}. But ${reason(c1)} and ${reason(c2)}.`);
      };
      const whichNot = () => {
        const c = r.pick(oddComposites);
        const ps = r.sample(primes.filter((v) => v > 2 && v <= hi), 2);
        return q(mc(r, c, [[2, "pr-two"], [ps[0], "pr-test"], [ps[1], "pr-test"]]),
          "Which of these is <b>not</b> a prime number?", "Look for a number that has another factor.", `${reason(c)}, so ${b(c)} is composite. 2, ${ps[0]} and ${ps[1]} are prime.`);
      };
      const countRange = () => {
        const a = level === 1 ? r.int(1, 20) : level === 2 ? r.int(20, 80) : r.int(80, 120);
        const c = a + (level === 1 ? r.int(8, 14) : r.int(12, 22));
        const list = range(a, c).filter(isPrime);
        const odds = range(a, c).filter((n) => n % 2 === 1).length;
        const traps = [[odds, "pr-odd"], [list.length + 1, a === 1 ? "pr-one" : "pr-test"], [list.length - 1, a <= 2 ? "pr-two" : "pr-test"]];
        return q(num(list.length, traps),
          `How many prime numbers are there from ${b(a)} to ${b(c)} (counting both ends)?`, "Cross out multiples of 2, 3, 5 and 7 (but keep these four themselves).",
          `The primes are ${list.join(", ") || "none"}. That makes ${b(list.length)}.`);
      };
      const factorable = () => {
        const [min, max] = level === 1 ? [8, 30] : level === 2 ? [36, 100] : [120, 400];
        let n, f;
        do { n = r.int(min, max); f = primeFactors(n); } while (f.length < 3 || f[f.length - 1] > 13);
        return [n, f];
      };
      const missingFactor = () => {
        const [n, f] = factorable();
        const i = r.int(0, f.length - 1);
        const shown = f.map((v, k) => (k === i ? "☐" : v)).join(" × ");
        const rest = n / f[i];
        return q(num(f[i], [[n - rest, "pr-factorise"], [f[i] + 1, "pr-factorise"], [f[i] * 2, "pr-composite"]]),
          `Find the missing prime:<br><b>${n} = ${shown}</b>`, "Multiply the primes you can see, then divide.", `The others multiply to ${rest}. ${n} ÷ ${rest} = ${b(f[i])}.`);
      };
      const factorise = () => {
        const [n, f] = factorable();
        const right = f.join(" × ");
        const merged = [f[0] * f[1], ...f.slice(2)].join(" × ");
        return q(mc(r, right, [[merged, "pr-composite"], [f.slice(1).join(" × "), "pr-factorise"], [["1", ...f].join(" × "), "pr-one"], [[...f, f[0]].join(" × "), "pr-factorise"]]),
          `Which is the <b>prime factorisation</b> of ${b(n)}?`, "Every factor must be prime, and they must multiply back to the number.", `${n} = ${b(right)}.`);
      };
      const largest = () => {
        const [n, f] = factorable();
        const big = f[f.length - 1];
        const biggestFactor = n / f[0];
        return q(num(big, [[biggestFactor, "pr-composite"], [n, "pr-composite"], [f[0], "pr-factorise"]]),
          `What is the <b>largest prime factor</b> of ${b(n)}?`, "Break the number into primes first.", `${n} = ${f.join(" × ")}. The largest prime factor is ${b(big)}.`);
      };
      return run(r, level === 1 ? [whichPrime, whichNot, countRange, missingFactor] : [whichPrime, whichNot, countRange, missingFactor, factorise, largest]);
    },
  });

  /* =============================== HCF and LCM =============================== */
  GY.skill({
    id: "hcf-lcm", title: "HCF and LCM", strand: "Numbers", icon: "🔗",
    learn: {
      idea: "HCF is the biggest number that divides both; LCM is the smallest number both can divide.",
      steps: [
        "HCF: list the factors of each number and pick the biggest common one.",
        "LCM: list the multiples of each number and pick the first common one.",
        "Stories about cutting or sharing into the largest equal parts need HCF.",
        "Stories about things happening together again need LCM.",
      ],
      example: { q: "Find the HCF and LCM of 12 and 18.", a: "Common factors: 1, 2, 3, 6, so HCF = 6. Multiples of 18: 18, 36. 36 is also in the 12 table, so LCM = 36." },
    },
    gen(r, level) {
      const pair = () => {
        const g = level === 1 ? r.int(2, 5) : level === 2 ? r.int(3, 12) : r.int(6, 18);
        const max = level === 1 ? 5 : level === 2 ? 7 : 9;
        let m, n;
        do { m = r.int(2, max); n = r.int(2, max); } while (m === n || gcd(m, n) !== 1);
        return [g * m, g * n, g, g * m * n];
      };
      const lower = (g) => factorsOf(g).filter((d) => d > 1 && d < g).pop() || 1;
      const hcf = () => {
        const [x, y, g, L] = pair();
        return q(num(g, [[L, "hl-swap"], [lower(g), "hl-not-highest"], [1, "hl-not-highest"]]),
          `Find the <b>HCF</b> of ${b(x)} and ${b(y)}.`, "HCF = Highest Common Factor. It cannot be bigger than the smaller number.",
          `Factors of ${x}: ${factorsOf(x).join(", ")}. Factors of ${y}: ${factorsOf(y).join(", ")}. The highest common one is ${b(g)}.`);
      };
      const lcmQ = () => {
        const [x, y, g, L] = pair();
        return q(num(L, [[g, "hl-swap"], [x * y, "hl-not-lowest"], [L * 2, "hl-not-lowest"], [Math.max(x, y), "hl-not-lowest"]]),
          `Find the <b>LCM</b> of ${b(x)} and ${b(y)}.`, `LCM = Lowest Common Multiple. Count in ${Math.max(x, y)}s until ${Math.min(x, y)} also divides it.`,
          `Multiples of ${Math.max(x, y)}: ${Array.from({ length: L / Math.max(x, y) }, (_, i) => (i + 1) * Math.max(x, y)).join(", ")}. The first that ${Math.min(x, y)} divides is ${b(L)}.`);
      };
      const three = () => {
        const sets = level === 2
          ? [[4, 6, 8], [3, 4, 6], [6, 9, 12], [8, 12, 20], [5, 10, 15], [6, 8, 12], [9, 12, 18], [10, 15, 25], [12, 18, 24]]
          : [[12, 16, 24], [15, 20, 30], [18, 24, 36], [16, 24, 40], [24, 36, 60], [14, 21, 35], [20, 30, 50], [27, 36, 45], [32, 48, 80], [18, 30, 42]];
        const s = r.pick(sets);
        const g = s.reduce(gcd), L = s.reduce(lcm), wantH = r.bool();
        const ans = wantH ? g : L;
        return q(num(ans, wantH ? [[L, "hl-swap"], [lower(g), "hl-not-highest"]] : [[g, "hl-swap"], [s[0] * s[1] * s[2], "hl-not-lowest"], [lcm(s[0], s[1]), "hl-not-lowest"], [L * 2, "hl-not-lowest"]]),
          `Find the <b>${wantH ? "HCF" : "LCM"}</b> of ${b(s.join(", "))}.`, "Use prime factors of all three numbers.",
          `${s.map((v) => `${v} = ${primeFactors(v).join(" × ")}`).join("; ")}. ${wantH ? "HCF takes the primes common to all" : "LCM takes each prime the most times it appears"}: ${b(ans)}.`);
      };
      const storyHcf = () => {
        const [x, y, g, L] = pair();
        const text = r.pick([
          `Two ribbons are ${x} cm and ${y} cm long. They are cut into equal pieces with nothing left over. What is the <b>longest</b> possible piece, in cm?`,
          `A shopkeeper has ${x} laddoos and ${y} barfis. Each box must have only one kind of sweet, and all boxes must hold the same number. What is the <b>greatest</b> number that can go in one box?`,
          `${x} girls and ${y} boys form rows for the Republic Day parade. Each row has only girls or only boys, and all rows are the same size. What is the <b>biggest</b> possible row size?`,
        ]);
        return q(num(g, [[L, "hl-story"], [x + y, "hl-story"], [lower(g), "hl-not-highest"]]), text, "We are splitting into the largest equal parts.",
          `We need the HCF of ${x} and ${y}, which is ${b(g)}.`);
      };
      const storyLcm = () => {
        const [x, y, g, L] = pair();
        const text = r.pick([
          `One temple bell rings every ${x} minutes and another every ${y} minutes. They ring together now. After how many minutes will they ring together again?`,
          `${r.name()} visits the library every ${x} days and ${r.pick(["a cousin", "a neighbour"])} every ${y} days. They meet there today. After how many days will they next meet there?`,
          `Laddoo moulds come in packs of ${x} and paper cups in packs of ${y}. What is the <b>smallest</b> number of each you can buy so that both counts are equal?`,
        ]);
        return q(num(L, [[g, "hl-story"], [x + y, "hl-story"], [x * y, "hl-not-lowest"]]), text, "We need the first number that is in both tables.",
          `We need the LCM of ${x} and ${y}, which is ${b(L)}.`);
      };
      const product = () => {
        const [x, y, g, L] = pair();
        return q(num(y, [[g * L - x, "as-wrong-op"], [L / g, "hl-swap"], [L, "hl-swap"]]),
          `The HCF of two numbers is ${b(g)} and their LCM is ${b(L)}. One number is ${b(x)}. Find the other.`,
          "HCF × LCM = product of the two numbers.", `Other number = (${g} × ${L}) ÷ ${x} = ${g * L} ÷ ${x} = ${b(y)}.`);
      };
      return run(r, level === 1 ? [hcf, lcmQ, storyHcf, storyLcm] : level === 2 ? [hcf, lcmQ, storyHcf, storyLcm, three] : [three, storyHcf, storyLcm, product, lcmQ]);
    },
  });

  /* =============================== divisibility =============================== */
  const digitSum = (n) => [...String(n)].reduce((t, d) => t + +d, 0);
  const alt = (n) => [...String(n)].reverse().reduce((t, d, i) => t + (i % 2 ? -d : +d), 0);
  const RULE = {
    2: "the last digit is 0, 2, 4, 6 or 8",
    3: "the sum of the digits divides by 3",
    4: "the last two digits make a number that divides by 4",
    5: "the last digit is 0 or 5",
    6: "it passes the tests for both 2 and 3",
    8: "the last three digits make a number that divides by 8",
    9: "the sum of the digits divides by 9",
    10: "the last digit is 0",
    11: "the difference of the two alternate digit sums is 0 or divides by 11",
  };
  GY.skill({
    id: "divisibility", title: "Divisibility Tests", strand: "Numbers", icon: "🕵️",
    learn: {
      idea: "Quick tests tell you if a number divides exactly, without long division.",
      steps: [
        "2, 5, 10: look at the last digit.",
        "3 and 9: add all the digits.",
        "4: check the last two digits. 8: check the last three digits.",
        "6: the number must pass both the 2 test and the 3 test.",
        "11: find the difference of the sums of alternate digits.",
      ],
      example: { q: "Is 4,356 divisible by 9?", a: "4 + 3 + 5 + 6 = 18, and 18 divides by 9. So yes." },
    },
    gen(r, level) {
      const ds = level === 1 ? [2, 5, 10] : level === 2 ? [3, 4, 6, 9] : [4, 6, 8, 9, 11];
      const len = level === 1 ? r.int(3, 4) : level === 2 ? r.int(4, 5) : r.int(5, 6);
      const find = (test) => { let n; do n = digitsIn(r, len); while (!test(n)); return n; };
      const trap = (d) => {
        const no = (extra) => [find((n) => n % d !== 0 && extra(n))];
        if (d === 3 || d === 9) return [...no((n) => (n % 10) % 3 === 0 && n % 10 > 0).map((n) => [n, "dv-last-digit"]), ...(d === 9 ? no((n) => n % 3 === 0).map((n) => [n, "dv-three-nine"]) : no((n) => (n % 10) % 3 === 0).map((n) => [n, "dv-last-digit"]))];
        if (d === 4) return no((n) => n % 2 === 0).map((n) => [n, "dv-even-four"]).concat(no((n) => digitSum(n) % 4 === 0).map((n) => [n, "dv-even-four"]));
        if (d === 6) return no((n) => n % 2 === 0).map((n) => [n, "dv-one-test"]).concat(no((n) => n % 3 === 0).map((n) => [n, "dv-one-test"]));
        if (d === 8) return no((n) => n % 4 === 0).map((n) => [n, "dv-even-four"]).concat(no((n) => (n % 100) % 8 === 0).map((n) => [n, "dv-even-four"]));
        if (d === 11) return no((n) => digitSum(n) % 11 === 0).map((n) => [n, "dv-eleven"]).concat(no((n) => n % 10 === 1).map((n) => [n, "dv-eleven"]));
        return no((n) => n % 2 === 0 || n % 5 === 0).map((n) => [n, "dv-basic"]).concat(no((n) => String(n).slice(0, -1).includes("0")).map((n) => [n, "dv-basic"]));
      };
      const proof = (n, d) => {
        const s = String(n);
        if (d === 3 || d === 9) return `The digit sum of ${inr(n)} is ${digitSum(n)}, which divides by ${d}.`;
        if (d === 4) return `The last two digits are ${s.slice(-2)}, which divides by 4.`;
        if (d === 8) return `The last three digits are ${s.slice(-3)}, which divides by 8.`;
        if (d === 6) return `${inr(n)} is even and its digit sum ${digitSum(n)} divides by 3.`;
        if (d === 11) return `The alternate digit sums of ${inr(n)} differ by ${Math.abs(alt(n))}.`;
        return `The last digit of ${inr(n)} is ${n % 10}.`;
      };
      const which = () => {
        const d = r.pick(ds);
        const n = find((v) => v % d === 0);
        const wrongs = trap(d).map(([v, tag]) => [inr(v), tag]);
        wrongs.push([inr(find((v) => v % d !== 0)), wrongs[0][1]]);
        return q(mc(r, inr(n), wrongs), `Which number is divisible by ${b(d)}?`, `Test for ${d}: ${RULE[d]}.`, `${proof(n, d)} So ${b(inr(n))} is divisible by ${d}.`);
      };
      const whichDivisor = () => {
        const pool = level === 1 ? [2, 5, 10, 4] : [3, 4, 6, 8, 9, 11, 5];
        let n, yes, no;
        do {
          n = find(() => true);
          yes = pool.filter((d) => n % d === 0 && ds.includes(d));
          no = pool.filter((d) => n % d !== 0);
        } while (!yes.length || no.length < 2);
        const right = r.pick(yes);
        const tagFor = { 2: "dv-basic", 5: "dv-basic", 10: "dv-basic", 3: "dv-last-digit", 4: "dv-even-four", 6: "dv-one-test", 8: "dv-even-four", 9: "dv-three-nine", 11: "dv-eleven" };
        return q(mc(r, right, r.shuffle(no).map((d) => [d, tagFor[d]])), `${b(inr(n))} is divisible by which of these?`, "Test each choice with its rule.", `${proof(n, right)} So it is divisible by ${b(right)}.`);
      };
      const missingDigit = () => {
        const d = level === 2 ? r.pick([3, 9, 4, 6]) : r.pick([9, 11, 8, 6]);
        let s, i, ok;
        do {
          s = String(digitsIn(r, len)).split("");
          i = r.int(1, len - 1);
          if (d === 4) i = len - 2;
          if (d === 8) i = len - 3;
          ok = Array.from({ length: 10 }, (_, k) => k).filter((k) => { s[i] = k; return Number(s.join("")) % d === 0; });
        } while (!ok.length);
        const ans = ok[0];
        const shown = s.map((c, k) => (k === i ? "☐" : c)).join("");
        s[i] = ans;
        const n = Number(s.join(""));
        const tag = { 3: "dv-last-digit", 9: "dv-three-nine", 4: "dv-even-four", 6: "dv-one-test", 8: "dv-even-four", 11: "dv-eleven" }[d];
        const wrongs = ok.slice(1).map((k) => [k, "dv-smallest"]);
        for (let k = 0; k < 10; k++) if (!ok.includes(k) && ((d === 6 && (Number(shown.replace("☐", k)) % 2 === 0 || Number(shown.replace("☐", k)) % 3 === 0)) || (d === 9 && Number(shown.replace("☐", k)) % 3 === 0) || d === 3 || d === 4 || d === 8 || d === 11)) wrongs.push([k, tag]);
        return q(num(ans, wrongs), `What is the <b>smallest</b> digit for ☐ so that ${b(shown)} is divisible by ${b(d)}?`, `Test for ${d}: ${RULE[d]}.`, `Put ${ans}: ${proof(n, d)} So the digit is ${b(ans)}.`);
      };
      const addLeast = () => {
        const d = r.pick(ds);
        const n = find((v) => v % d !== 0);
        const k = d - (n % d);
        return q(num(k, [[n % d, "div-remainder-mix"], [k + d, "dv-smallest"]]),
          `What is the <b>smallest</b> number to add to ${b(inr(n))} to make it divisible by ${b(d)}?`, `Find the remainder when you divide by ${d}.`,
          `${inr(n)} ÷ ${d} leaves remainder ${n % d}. Add ${d} − ${n % d} = ${b(k)} to get ${inr(n + k)}.`);
      };
      return run(r, level === 1 ? [which, which, whichDivisor, addLeast] : [which, whichDivisor, missingDigit, missingDigit, addLeast]);
    },
  });

  /* =============================== number patterns =============================== */
  const matchsticks = (n) => {
    let s = `<line x1="10" y1="10" x2="10" y2="44" class="ink"/>`;
    for (let i = 0; i < n; i++) {
      const x = 10 + i * 34;
      s += `<line x1="${x + 2}" y1="10" x2="${x + 32}" y2="10" class="ink"/><line x1="${x + 2}" y1="44" x2="${x + 32}" y2="44" class="ink"/><line x1="${x + 34}" y1="10" x2="${x + 34}" y2="44" class="ink"/>`;
    }
    return GY.svg.wrap(n * 34 + 22, 54, s, "matchstick squares");
  };
  const triDots = (n) => {
    let s = "";
    for (let row = 0; row < n; row++) for (let c = 0; c <= row; c++) s += `<circle cx="${12 + c * 20}" cy="${12 + row * 20}" r="7" class="fill"/>`;
    return GY.svg.wrap(n * 20 + 4, n * 20 + 4, s, "triangle of dots");
  };
  GY.skill({
    id: "number-patterns", title: "Number Patterns", strand: "Numbers", icon: "🌀",
    learn: {
      idea: "A pattern follows a rule; find the rule and you can find any term.",
      steps: [
        "Look at how each number changes to the next one.",
        "Is something being added, subtracted or multiplied?",
        "If the gap changes, look for a pattern in the gaps.",
        "Check your rule on every number before using it.",
      ],
      example: { q: "What comes next: 2, 5, 10, 17, ...?", a: "The gaps are 3, 5, 7, so the next gap is 9. Next number: 17 + 9 = 26." },
    },
    gen(r, level) {
      const ask = (terms, ans, wrongs, rule) => q(num(ans, wrongs), `What comes next?<br><b>${terms.map(inr).join(", ")}, ☐</b>`, "Find how one number becomes the next.", `${rule} So the next number is ${b(inr(ans))}.`);
      const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
      const arithmetic = () => {
        const d = level === 1 ? r.int(2, 12) : r.int(13, 75), down = r.bool(0.4);
        const start = down ? r.int(d * 6, d * 6 + 100) : r.int(1, level === 1 ? 40 : 300);
        const t = seq(4, (i) => start + (down ? -i : i) * d);
        const ans = start + (down ? -4 : 4) * d;
        return ask(t, ans, [[ans + (down ? -d : d), "np-off-by-one"], [down ? t[3] + d : t[3] - d, "np-rule"]], `${down ? "Subtract" : "Add"} ${d} each time.`);
      };
      const geometric = () => {
        const k = r.int(2, level === 3 ? 5 : 3), s = r.int(1, level === 1 ? 5 : 8);
        if (r.bool(0.3) && level > 1) {
          const t = seq(4, (i) => s * k ** (4 - i));
          return ask(t, s, [[t[3] - (t[2] - t[3]), "np-add-multiply"]], `Divide by ${k} each time.`);
        }
        const t = seq(4, (i) => s * k ** i), ans = s * k ** 4;
        return ask(t, ans, [[t[3] + (t[3] - t[2]), "np-add-multiply"], [t[3] + k, "np-add-multiply"]], `Multiply by ${k} each time.`);
      };
      const growing = () => {
        const s = r.int(1, level === 2 ? 30 : 90), g = r.int(1, 6), h = r.int(1, level === 2 ? 3 : 8);
        const t = seq(5, (i) => s + g * i + h * (i * (i - 1)) / 2);
        const ans = s + g * 5 + h * 10;
        const last = t[4] - t[3];
        return ask(t, ans, [[t[4] + last, "np-same-gap"], [t[4] + (t[1] - t[0]), "np-same-gap"]], `The gaps are ${seq(4, (i) => g + h * i).join(", ")}. The gap grows by ${h}, so the next gap is ${g + 4 * h}.`);
      };
      const twoStep = () => {
        const k = r.int(2, 3), c = r.pick([-1, 1, 2, 3]), s = r.int(3, 9);
        const t = [s];
        while (t.length < 4) t.push(t[t.length - 1] * k + c);
        const ans = t[3] * k + c;
        return ask(t, ans, [[t[3] * k, "np-rule"], [t[3] + (t[3] - t[2]), "np-add-multiply"]], `Multiply by ${k}, then ${c < 0 ? "subtract 1" : "add " + c}.`);
      };
      const squares = () => {
        const s = r.int(1, level === 2 ? 8 : 14), c = level === 2 ? r.pick([0, 0, 1]) : r.pick([-1, 1, 2, 3]);
        const t = seq(4, (i) => (s + i) ** 2 + c), ans = (s + 4) ** 2 + c;
        return ask(t, ans, [[t[3] + (t[3] - t[2]), "np-same-gap"], [(s + 4) * 2 + c, "sq-double"]], `These are square numbers${c ? (c > 0 ? ` plus ${c}` : ` minus ${-c}`) : ""}: ${seq(4, (i) => `${s + i}²`).join(", ")}, then ${s + 4}².`);
      };
      const triangle = () => {
        const n = r.int(3, 5), m = n + r.int(2, level === 1 ? 3 : level === 2 ? 6 : 15);
        const T = (k) => (k * (k + 1)) / 2;
        return q(num(T(m), [[T(m - 1), "np-off-by-one"], [T(n) + (m - n) * n, "np-same-gap"], [m * m, "np-rule"]]),
          `This is picture number ${n} of a dot pattern: rows of 1, 2, 3, ... dots. How many dots will picture number ${b(m)} have?`,
          "Picture number 4 has 1 + 2 + 3 + 4 dots.", `Add 1 to ${m}: ${m} × ${m + 1} ÷ 2 = ${b(T(m))}.`, triDots(n));
      };
      const sticks = () => {
        const n = level === 1 ? r.int(4, 9) : level === 2 ? r.int(10, 30) : r.int(31, 100);
        const inverse = level === 3 && r.bool();
        const shown = r.int(2, 4);
        const vis = matchsticks(shown);
        if (inverse) return q(num(n, [[Math.floor((3 * n + 1) / 4), "np-rule"], [Math.floor((3 * n + 1) / 3) + 1, "np-off-by-one"]]),
          `Squares are made in a row with matchsticks, as shown. How many squares can be made with exactly ${b(3 * n + 1)} matchsticks?`,
          "The first stick is extra; each square then needs 3.", `(${3 * n + 1} − 1) ÷ 3 = ${b(n)} squares.`, vis);
        return q(num(3 * n + 1, [[4 * n, "np-rule"], [3 * n, "np-rule"], [3 * n + 4, "np-off-by-one"]]),
          `Squares are made in a row with matchsticks, as shown. How many matchsticks are needed for ${b(n)} squares?`,
          "The first square needs 4. How many more does each new square need?", `4 for the first, then 3 more each: 3 × ${n} + 1 = ${b(3 * n + 1)}.`, vis);
      };
      const arrange = () => {
        const d = r.int(level * 3, level * 12), s = r.int(1, 50 * level);
        const t = seq(5, (i) => s + i * d);
        return q(order(r, t.map(inr), "np-rule"), `Arrange these so that each number is <b>${inr(d)} more</b> than the one before.`, "Start with the smallest.", `${t.map(inr).join(" → ")}.`);
      };
      if (level === 1) return run(r, [arithmetic, arithmetic, geometric, sticks, triangle, arrange]);
      if (level === 2) return run(r, [arithmetic, geometric, growing, squares, sticks, triangle]);
      return run(r, [growing, twoStep, squares, sticks, triangle, geometric]);
    },
  });

  /* =============================== squares and square roots =============================== */
  const squareGrid = (n) => GY.svg.dots(n, n);
  GY.skill({
    id: "squares-roots", title: "Squares and Square Roots", strand: "Numbers", icon: "🟦",
    learn: {
      idea: "Squaring is multiplying a number by itself; the square root undoes it.",
      steps: [
        "7² means 7 × 7 = 49, not 7 × 2.",
        "√49 = 7 because 7 × 7 = 49.",
        "A perfect square can only end in 0, 1, 4, 5, 6 or 9.",
        "For big roots, pair up the prime factors.",
      ],
      example: { q: "Find √324.", a: "324 = 2 × 2 × 3 × 3 × 3 × 3. Take one from each pair: 2 × 3 × 3 = 18." },
    },
    gen(r, level) {
      const n = () => (level === 1 ? r.int(2, 12) : level === 2 ? r.int(11, 30) : r.int(31, 99));
      const square = () => {
        const k = n();
        return q(num(k * k, [[2 * k, "sq-double"], [k * k + k, "mul-table"], [(k - (k % 10)) ** 2 + (k % 10) ** 2, "mul-partial"]]),
          `${b(k + "²")} = ?`, "Multiply the number by itself.", `${k}² = ${k} × ${k} = ${b(inr(k * k))}.`);
      };
      const rootQ = () => {
        const k = n(), s = k * k;
        return q(num(k, [[s / 2, "sq-half"], [k + 2, "sq-root-slip"], [k % 10 === 5 ? k + 10 : k - (k % 10) + (10 - (k % 10)), "sq-root-slip"]]),
          `${b("√" + inr(s))} = ?`, "Which number times itself gives this?", `${k} × ${k} = ${inr(s)}, so √${inr(s)} = ${b(k)}.`);
      };
      const perfect = () => {
        const k = level === 1 ? r.int(3, 12) : n(), s = k * k;
        const isSq = (v) => Number.isInteger(Math.sqrt(v));
        const near = r.shuffle([s + 1, s - 1, s + 4, s + 5, s - 4, 2 * k, s + 10, s - 5, s + 9]).filter((v) => v > 1 && !isSq(v));
        return q(mc(r, s, [[near[0], "sq-perfect"], [near[1], "sq-perfect"], [near[2], "sq-perfect"]]),
          "Which of these is a <b>perfect square</b>?", "Is there a whole number that times itself gives it?", `${b(s)} = ${k} × ${k}. The others are not squares of any whole number.`);
      };
      const garden = () => {
        const k = level === 1 ? r.int(3, 12) : n(), s = k * k;
        const fence = level > 1 && r.bool();
        const ans = fence ? 4 * k : k;
        return q(num(ans, fence ? [[k, "as-one-step"], [s / 4, "sq-half"], [4 * s, "sq-double"]] : [[s / 4, "sq-half"], [s / 2, "sq-half"], [k + 2, "sq-root-slip"]]),
          `A square rangoli has an area of ${b(inr(s) + " sq cm")}. ${fence ? "A ribbon goes all around it. How long is the ribbon, in cm?" : "How long is one side, in cm?"}`,
          "Area of a square = side × side.", `Side = √${inr(s)} = ${k} cm.${fence ? ` Ribbon = 4 × ${k} = ${b(ans)} cm.` : ` So the side is ${b(k)} cm.`}`);
      };
      const grid = () => {
        const k = r.int(3, 9);
        return q(num(k * k, [[2 * k, "sq-double"], [4 * k - 4, "sq-perfect"]]),
          "These dots make a square. How many dots are there?", "Rows × dots in each row.", `${k} rows of ${k} = ${k}² = ${b(k * k)}.`, squareGrid(k));
      };
      const odd = () => {
        const k = level === 2 ? r.int(5, 12) : r.int(13, 40);
        return q(num(k * k, [[2 * k - 1, "np-rule"], [2 * k, "sq-double"], [(2 * k - 1) ** 2, "np-rule"]]),
          `Find the sum of the first ${b(k)} odd numbers: 1 + 3 + 5 + ... + ${2 * k - 1}.`, "Try 1, 1 + 3, 1 + 3 + 5. What do you notice?", `The sum of the first n odd numbers is n². So it is ${k}² = ${b(k * k)}.`);
      };
      const combine = () => {
        const [a, c, h] = r.pick(level === 1 ? [[3, 4, 5], [6, 8, 10]] : [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20], [20, 21, 29], [15, 20, 25], [10, 24, 26]]);
        return q(num(h, [[a + c, "sq-split-root"], [(a * a + c * c) / 2, "sq-half"]]),
          `${b(`√(${a * a} + ${c * c})`)} = ?`, "Add first, then take the square root.", `${a * a} + ${c * c} = ${h * h}, and √${h * h} = ${b(h)}.`);
      };
      const makeSquare = () => {
        const base = r.int(2, 12), extra = r.pick([2, 3, 5, 6, 7, 10].filter((v) => primeFactors(v).every((p, i, a) => a.indexOf(p) === i)));
        const s = base * base * extra;
        const divide = r.bool();
        return q(num(extra, [[s, "sq-pairing"], [extra * extra, "sq-pairing"], [primeFactors(extra)[0], "sq-pairing"], [base, "sq-pairing"]]),
          `What is the <b>smallest</b> number to ${divide ? "divide" : "multiply"} ${b(inr(s))} by to get a perfect square?`, "Write the prime factors and find the ones without a pair.",
          `${s} = ${primeFactors(s).join(" × ")}. The factors without a pair multiply to ${b(extra)}.`);
      };
      const between = () => {
        const k = level === 2 ? r.int(3, 12) : r.int(13, 30);
        const v = r.int(k * k + 1, (k + 1) ** 2 - 1);
        return q(mc(r, `${k} and ${k + 1}`, [[`${k - 1} and ${k}`, "sq-root-slip"], [`${k + 1} and ${k + 2}`, "sq-root-slip"], [`${Math.floor(v / 2)} and ${Math.floor(v / 2) + 1}`, "sq-half"]]),
          `${b("√" + v)} lies between which two whole numbers?`, "Find the squares just below and just above.", `${k}² = ${k * k} and ${k + 1}² = ${(k + 1) ** 2}. So √${v} is between ${b(`${k} and ${k + 1}`)}.`);
      };
      if (level === 1) return run(r, [square, rootQ, perfect, garden, grid]);
      if (level === 2) return run(r, [square, rootQ, perfect, garden, odd, combine, between]);
      return run(r, [square, rootQ, garden, makeSquare, makeSquare, between, odd, combine]);
    },
  });

  /* =============================== cubes and cube roots =============================== */
  GY.skill({
    id: "cubes-roots", title: "Cubes and Cube Roots", strand: "Numbers", icon: "🧊",
    learn: {
      idea: "A cube is a number multiplied by itself three times.",
      steps: [
        "4³ = 4 × 4 × 4 = 64, not 4 × 3.",
        "The cube root ∛64 = 4 undoes cubing.",
        "For big cube roots, group the prime factors in threes.",
      ],
      example: { q: "Find ∛1728.", a: "1728 = 2×2×2 × 2×2×2 × 3×3×3. Take one from each group: 2 × 2 × 3 = 12." },
    },
    gen(r, level) {
      const n = () => (level === 1 ? r.int(2, 10) : level === 2 ? r.int(6, 20) : r.int(14, 40));
      const cube = () => {
        const k = n(), c = k ** 3;
        return q(num(c, [[3 * k, "cu-triple"], [k * k, "cu-square"], [k * k * 3, "cu-triple"]]), `${b(k + "³")} = ?`, "Multiply the number by itself three times.", `${k}³ = ${k} × ${k} × ${k} = ${k * k} × ${k} = ${b(inr(c))}.`);
      };
      const rootQ = () => {
        const k = n(), c = k ** 3;
        return q(num(k, [[c / 3, "cu-third"], [Math.sqrt(c), "cu-square"], [k + 10, "cu-root-slip"], [k + 2, "cu-root-slip"]]),
          `${b("∛" + inr(c))} = ?`, "Which number used three times gives this?", `${k} × ${k} × ${k} = ${inr(c)}, so ∛${inr(c)} = ${b(k)}.`);
      };
      const perfect = () => {
        const k = level === 1 ? r.int(2, 6) : n(), c = k ** 3;
        const isCube = (v) => Math.round(Math.cbrt(v)) ** 3 === v;
        const sq = (k + 1) ** 2;
        const w = [[3 * k, "cu-triple"], [sq, "cu-square"], [c + k, "cu-root-slip"], [c + 1, "cu-root-slip"], [c - 1, "cu-root-slip"]].filter(([v]) => !isCube(v));
        return q(mc(r, inr(c), r.shuffle(w).map(([v, tag]) => [inr(v), tag])), "Which of these is a <b>perfect cube</b>?", "Can one whole number be used three times to make it?", `${b(inr(c))} = ${k} × ${k} × ${k}.`);
      };
      const tank = () => {
        const k = level === 1 ? r.int(2, 10) : n(), c = k ** 3;
        const back = r.bool();
        return q(num(back ? k : c, back ? [[c / 3, "cu-third"], [Math.sqrt(c), "cu-square"], [k + 2, "cu-root-slip"]] : [[3 * k, "cu-triple"], [k * k, "cu-square"], [6 * k * k, "cu-square"]]),
          back ? `A cube-shaped gift box holds ${b(inr(c) + " cubic cm")}. How long is each edge, in cm?` : `A cube-shaped water tank has edges of ${b(k + " m")}. What is its volume in cubic metres?`,
          "Volume of a cube = edge × edge × edge.", back ? `Edge = ∛${inr(c)} = ${b(k)} cm.` : `Volume = ${k} × ${k} × ${k} = ${b(inr(c))} cubic metres.`);
      };
      const makeCube = () => {
        const base = r.int(2, level === 2 ? 6 : 12), p = r.pick([2, 3, 5, 7]), e = r.pick([1, 2]);
        const v = base ** 3 * p ** e, ans = p ** (3 - e);
        const divide = r.bool();
        const res = divide ? p ** e : ans;
        return q(num(res, [[divide ? ans : p ** e, "cu-grouping"], [p ** 3, "cu-grouping"], [p * p * p * p, "cu-grouping"], [v, "cu-grouping"]]),
          `What is the <b>smallest</b> number to ${divide ? "divide" : "multiply"} ${b(inr(v))} by to get a perfect cube?`, "Group the prime factors in threes.",
          `${v} = ${primeFactors(v).join(" × ")}. ${divide ? `Remove the extra ${p ** e}` : `The ${p}s need ${3 - e} more`}: the answer is ${b(res)}.`);
      };
      const sum = () => {
        const x = r.int(2, level === 3 ? 12 : 6), y = r.int(1, x - 1);
        const minus = r.bool();
        const ans = minus ? x ** 3 - y ** 3 : x ** 3 + y ** 3;
        return q(num(ans, [[(minus ? x - y : x + y) ** 3, "cu-grouping"], [minus ? 3 * x - 3 * y : 3 * x + 3 * y, "cu-triple"], [minus ? x * x - y * y : x * x + y * y, "cu-square"]]),
          `${b(`${x}³ ${minus ? "−" : "+"} ${y}³`)} = ?`, "Find each cube first.", `${x ** 3} ${minus ? "−" : "+"} ${y ** 3} = ${b(inr(ans))}.`);
      };
      if (level === 1) return run(r, [cube, rootQ, perfect, tank]);
      return run(r, [cube, rootQ, perfect, tank, makeCube, sum]);
    },
  });

  /* =============================== exponents =============================== */
  GY.skill({
    id: "exponents", title: "Exponents and Powers", strand: "Numbers", icon: "🚀",
    learn: {
      idea: "An exponent tells how many times to multiply the base by itself.",
      steps: [
        "2⁵ = 2 × 2 × 2 × 2 × 2 = 32.",
        "Same base, multiply: add the exponents. Divide: subtract them.",
        "Power of a power: multiply the exponents.",
        "Any non-zero number to the power 0 is 1.",
        "A negative exponent means 1 divided by the power.",
      ],
      example: { q: "Simplify 3⁴ × 3² ÷ 3³.", a: "4 + 2 − 3 = 3, so the answer is 3³ = 27." },
    },
    gen(r, level) {
      const small = () => {
        const a = r.int(2, 10), e = a === 2 ? r.int(3, 8) : a <= 3 ? r.int(3, 5) : a <= 5 ? r.int(2, 4) : r.int(2, 3);
        return [a, e];
      };
      const value = () => {
        const [a, e] = small();
        return q(num(a ** e, [[a * e, "ex-times"], [e ** a, "ex-swap"], [a ** (e - 1), "np-off-by-one"]]),
          `${b(sup(a, e))} = ?`, `Write ${a} down ${e} times and multiply.`, `${sup(a, e)} = ${Array(e).fill(a).join(" × ")} = ${b(inr(a ** e))}.`);
      };
      const meaning = () => {
        const a = r.int(2, 12), e = r.int(3, 6);
        const long = Array(e).fill(a).join(" × ");
        return q(mc(r, sup(a, e), [[sup(e, a), "ex-swap"], [`${a} × ${e}`, "ex-times"], [sup(a, e - 1), "np-off-by-one"]]),
          `Write ${b(long)} using an exponent.`, "The base is the number being repeated.", `${a} is multiplied ${e} times, so it is ${b(sup(a, e))}.`);
      };
      const arrange = () => {
        const pool = r.sample([[2, 3], [3, 2], [2, 5], [5, 2], [3, 3], [2, 6], [4, 1], [10, 2], [7, 2], [2, 2], [3, 4], [5, 3], [2, 7], [11, 2]], 4).sort((x, y) => x[0] ** x[1] - y[0] ** y[1]);
        const vals = pool.map(([a, e]) => a ** e);
        const uniq = new Set(vals).size === vals.length;
        if (!uniq) return value();
        return q(order(r, pool.map(([a, e]) => sup(a, e)), "ex-times"), "Arrange from <b>smallest to biggest</b>.", "Work out each value first.", pool.map(([a, e]) => `${sup(a, e)} = ${a ** e}`).join(", ") + ".");
      };
      const law = () => {
        const a = r.pick([2, 3, 5, 7, 10, 11]);
        return run(r, [
          () => {
            const m = r.int(2, 7), n = m === 2 ? r.int(3, 7) : r.int(2, 7);
            return q(mc(r, sup(a, m + n), [[sup(a, m * n), "ex-product-law"], [sup(a * a, m + n), "ex-product-law"], [sup(a * a, m * n), "ex-product-law"]]),
              `Simplify ${b(`${sup(a, m)} × ${sup(a, n)}`)}.`, "Same base: what do we do with the exponents?", `Add the exponents: ${m} + ${n} = ${m + n}, so ${b(sup(a, m + n))}.`);
          },
          () => {
            const n = r.int(2, 4), m = n * r.int(2, 4);
            return q(mc(r, sup(a, m - n), [[sup(a, m / n), "ex-quotient-law"], [sup(a, m + n), "ex-quotient-law"], [sup(1, m - n), "ex-quotient-law"]]),
              `Simplify ${b(`${sup(a, m)} ÷ ${sup(a, n)}`)}.`, "Dividing removes some of the repeated factors.", `Subtract the exponents: ${m} − ${n} = ${m - n}, so ${b(sup(a, m - n))}.`);
          },
          () => {
            const m = r.int(2, 6), n = r.int(3, 5);
            return q(mc(r, sup(a, m * n), [[sup(a, m + n), "ex-power-law"], [sup(a, m ** n), "ex-power-law"], [sup(a * n, m), "ex-times"]]),
              `Simplify ${b(sup(`(${sup(a, m)})`, n))}.`, "It is a power of a power.", `Multiply the exponents: ${m} × ${n} = ${m * n}, so ${b(sup(a, m * n))}.`);
          },
        ]);
      };
      const missing = () => {
        const a = r.pick([2, 3, 5, 7]), m = r.int(2, 8), n = r.int(2, 8);
        const divide = r.bool();
        const total = divide ? m : m + n;
        const known = divide ? sup(a, m + n) : sup(a, m);
        return q(num(n, divide ? [[(m + n) * m, "ex-quotient-law"], [m + n + m, "ex-quotient-law"]] : [[total / m, "ex-product-law"], [total + m, "ex-product-law"]]),
          `Find the missing exponent:<br><b>${known} ${divide ? "÷" : "×"} ${a}<sup>☐</sup> = ${sup(a, total)}</b>`, divide ? "When dividing, exponents subtract." : "When multiplying, exponents add.",
          divide ? `${m + n} − ☐ = ${m}, so ☐ = ${b(n)}.` : `${m} + ☐ = ${m + n}, so ☐ = ${b(n)}.`);
      };
      const zero = () => {
        const a = r.int(2, 99), c = r.int(2, 9);
        const kind = r.int(0, 2);
        const [expr, ans, wr, how] = kind === 0
          ? [sup(a, 0), 1, [[0, "ex-zero"], [a, "ex-zero"]], `Any non-zero number to the power 0 is 1.`]
          : kind === 1
            ? [`${sup(a, 0)} + ${sup(c, 2)}`, 1 + c * c, [[c * c, "ex-zero"], [a + c * c, "ex-zero"], [1 + 2 * c, "ex-times"]], `${sup(a, 0)} = 1 and ${sup(c, 2)} = ${c * c}.`]
            : [`(${sup(c, 0)} + ${sup(a, 0)}) × ${c}`, 2 * c, [[0, "ex-zero"], [(c + a) * c, "ex-zero"]], `Each power of 0 is 1, so it is 2 × ${c}.`];
        return q(num(ans, wr), `${b(expr)} = ?`, "What is any number to the power 0?", `${how} Answer: ${b(ans)}.`);
      };
      const negative = () => {
        const a = r.int(2, 10), e = a <= 3 ? r.int(1, 4) : r.int(1, 3);
        const v = a ** e;
        return q(mc(r, `1/${v}`, [[`−${v}`, "ex-negative"], [`−${a * e}`, "ex-negative"], [`1/${e === 1 ? v + 1 : a * e}`, "ex-times"], [`${v}`, "ex-negative"]]),
          `${b(sup(a, -e))} = ?`, "A negative exponent flips the number to the bottom of a fraction.", `${sup(a, -e)} = 1 ÷ ${sup(a, e)} = ${b("1/" + v)}.`);
      };
      const sign = () => {
        const a = r.int(1, 6), e = a === 1 ? r.int(5, 99) : r.int(2, 4);
        const v = (-a) ** e;
        return q(num(v, [[-v, "ex-sign"], [-a * e, "ex-times"]]), `${b(sup(`(−${a})`, e))} = ?`, "Count how many negative signs are multiplied.",
          `The exponent ${e} is ${e % 2 ? "odd, so the answer is negative" : "even, so the answer is positive"}: ${b(sn(v))}.`);
      };
      const standard = () => {
        const d = r.int(11, 99), e = r.int(4, 9);
        const value = d * 10 ** (e - 1);
        const m = (d / 10).toFixed(1);
        const right = `${m} × ${sup(10, e)}`;
        const [what] = r.pick([["people live in a region"], ["rupees were raised for a relief fund"], ["litres of water flow past a dam"]]);
        return q(mc(r, right, [[`${m} × ${sup(10, e - 1)}`, "ex-standard"], [`${m} × ${sup(10, e + 1)}`, "ex-standard"], [`${d} × ${sup(10, e)}`, "ex-standard"]]),
          `${inr(value)} ${what}. Write this number in <b>standard form</b>.`, "Standard form has one non-zero digit before the decimal point.", `Move the decimal point ${e} places: ${inr(value)} = ${b(right)}.`);
      };
      const combined = () => {
        const a = r.pick([2, 3, 5]), m = r.int(2, 5), n = r.int(2, 5), k = r.int(1, a === 5 ? 3 : 4);
        const p = m + n - k;
        return q(num(a ** k, [[a * k, "ex-times"], [a ** p, "ex-quotient-law"], [a ** (m * n - p > 0 && m * n - p < 8 ? m * n - p : k + 1), "ex-product-law"], [a ** (k + 1), "ex-quotient-law"]]),
          `Find the value of ${b(`(${sup(a, m)} × ${sup(a, n)}) ÷ ${sup(a, p)}`)}.`, "Simplify the exponents first.", `${m} + ${n} − ${p} = ${k}, so it is ${sup(a, k)} = ${b(a ** k)}.`);
      };
      if (level === 1) return run(r, [value, value, meaning, arrange]);
      if (level === 2) return run(r, [value, law, law, missing, zero, sign]);
      return run(r, [law, missing, negative, sign, standard, combined]);
    },
  });

  /* =============================== integers: meaning and order =============================== */
  GY.skill({
    id: "integers-intro", title: "Meet the Integers", strand: "Numbers", icon: "🌡️",
    learn: {
      idea: "Integers include numbers below zero, like −3, along with 0 and 1, 2, 3.",
      steps: [
        "Below zero, loss and going down are shown with a minus sign.",
        "On a number line, numbers get bigger as you move right.",
        "So −2 is greater than −7.",
        "A number and its opposite are the same distance from 0.",
      ],
      example: { q: "Which is greater, −4 or −9?", a: "−4 is to the right of −9 on the number line, so −4 is greater." },
    },
    gen(r, level) {
      const R = level === 1 ? 10 : level === 2 ? 25 : 60;
      const context = () => {
        const k = r.int(1, R);
        const [text, neg] = r.pick([
          [`The temperature in Leh is ${k} °C <b>below</b> zero.`, true],
          [`A fruit seller made a <b>loss</b> of ₹${k}.`, true],
          [`A diver is ${k} m <b>below</b> sea level.`, true],
          [`The lift goes to ${k} floors <b>below</b> the ground floor.`, true],
          [`A shopkeeper made a <b>profit</b> of ₹${k}.`, false],
          [`A kite is flying ${k} m <b>above</b> the ground.`, false],
          [`${k} points are <b>taken away</b> from a zero score in a quiz.`, true],
        ]);
        const v = neg ? -k : k;
        return q(num(v, [[-v, "int-context"]]), `${text} Write this as an integer. (Ground, sea level or no change is 0.)`, "Below, loss and down mean negative.", `The answer is ${b(sn(v))}.`);
      };
      const locate = () => {
        const half = level === 1 ? 10 : 20;
        const shift = level === 3 ? r.int(-3, 3) * 5 : 0;
        const start = shift + r.int(-half / 2, half / 2);
        const move = level === 1 ? r.int(2, 5) : r.int(4, 10);
        const right = r.bool();
        const ans = start + (right ? move : -move);
        const plain = level === 1 && r.bool();
        if (plain) {
          const v = -r.int(1, half);
          return q({ type: "line", min: -half, max: half, step: 1, answer: v, labelEvery: 5, wrong: [{ value: -v, tag: "int-direction" }], tag: "int-direction" },
            `Tap ${b(sn(v))} on the number line.`, "Negative numbers are to the left of 0.", `${sn(v)} is ${-v} steps to the <b>left</b> of 0.`);
        }
        const min = shift - 20, max = shift + 20;
        const other = start + (right ? -move : move);
        return q({ type: "line", min, max, step: 1, answer: ans, labelEvery: 5, wrong: [{ value: other, tag: "int-direction" }], tag: "int-direction" },
          `Start at ${b(sn(start))}. Move ${b(move)} steps to the <b>${right ? "right" : "left"}</b>. Tap where you land.`, "Right makes numbers bigger. Left makes them smaller.",
          `From ${sn(start)}, ${move} steps ${right ? "right" : "left"} lands on ${b(sn(ans))}.`);
      };
      const arrange = () => {
        const ns = distinct(r, level === 1 ? 4 : 5, () => r.int(-R, R));
        const negs = ns.filter((v) => v < 0).length;
        if (negs < 2) { ns[0] = -R - 1; ns[1] = -R - r.int(2, 6); }
        const asc = level === 1 || r.bool();
        const sorted = ns.slice().sort((x, y) => (asc ? x - y : y - x));
        return q(order(r, sorted.map(sn), "int-compare"), `Arrange from <b>${asc ? "smallest to biggest" : "biggest to smallest"}</b>.`, "Think of a thermometer: −10 is colder than −2.", `${sorted.map(sn).join(asc ? " < " : " > ")}.`);
      };
      const greater = () => {
        const ns = distinct(r, 4, () => -r.int(1, R)).sort((x, y) => x - y);
        const warm = r.bool();
        const ans = warm ? ns[3] : ns[0];
        return q(mc(r, sn(ans), ns.filter((v) => v !== ans).map((v) => [sn(v), "int-compare"])),
          warm ? "Which temperature (in °C) is the <b>warmest</b>?" : "Which temperature (in °C) is the <b>coldest</b>?", "On a number line, further right is warmer.",
          `In order: ${ns.map(sn).join(" < ")}. So the answer is ${b(sn(ans))}.`);
      };
      const opposite = () => {
        const v = nz(r, 1, R);
        if (level > 1 && r.bool()) {
          return q(num(Math.abs(v), [[-Math.abs(v), "int-context"], [2 * Math.abs(v), "int-gap"]]), `How many steps is ${b(sn(v))} from 0 on the number line?`, "Distance is never negative.", `${sn(v)} is ${b(Math.abs(v))} steps from 0.`);
        }
        return q(num(-v, [[v, "int-context"], [0, "int-context"]]), `What is the <b>opposite</b> of ${b(sn(v))}?`, "Same distance from 0, on the other side.", `The opposite of ${sn(v)} is ${b(sn(-v))}.`);
      };
      const gap = () => {
        const lo = -r.int(2, Math.min(R, 30)), hi = r.int(1, Math.min(R, 30));
        const d = hi - lo;
        const [a, c] = r.sample(["Shimla", "Srinagar", "Leh", "Manali", "Gulmarg"], 2);
        return q(num(d, [[Math.abs(hi + lo), "int-gap"], [d - 1, "int-gap"], [d + 1, "int-gap"]]),
          `At night, ${a} is at ${b(sn(lo) + " °C")} and ${c} is at ${b(hi + " °C")}. How many degrees warmer is ${c}?`, "Count up to 0 first, then go on.",
          `From ${sn(lo)} to 0 is ${-lo}. From 0 to ${hi} is ${hi}. Total ${-lo} + ${hi} = ${b(d)} degrees.`);
      };
      const between = () => {
        const lo = -r.int(2, R), hi = r.int(1, R);
        const n = hi - lo - 1;
        return q(num(n, [[hi - lo, "int-gap"], [hi - lo + 1, "int-gap"], [n - 1, "int-gap"]]),
          `How many integers are there <b>between</b> ${b(sn(lo))} and ${b(hi)}? (Do not count these two.)`, "Do not forget 0.",
          `Negative ones: ${-lo - 1}. Zero: 1. Positive ones: ${hi - 1}. Total = ${b(n)}.`);
      };
      if (level === 1) return run(r, [context, locate, arrange, greater, opposite]);
      return run(r, [context, locate, arrange, greater, opposite, gap, between]);
    },
  });

  /* =============================== integer addition and subtraction =============================== */
  GY.skill({
    id: "integer-add", title: "Adding and Subtracting Integers", strand: "Numbers", icon: "↔️",
    learn: {
      idea: "Think of a number line: adding a positive moves right, adding a negative moves left.",
      steps: [
        "Same signs: add the digits and keep the sign.",
        "Different signs: subtract the smaller digits from the bigger, and take the sign of the bigger.",
        "To subtract an integer, add its opposite.",
        "So 5 − (−3) = 5 + 3 = 8.",
      ],
      example: { q: "−7 − (−12) = ?", a: "Change it to −7 + 12. Signs differ: 12 − 7 = 5, and 12 is bigger, so the answer is 5." },
    },
    gen(r, level) {
      const R = level === 1 ? 10 : level === 2 ? 40 : 150;
      const pair = () => {
        let a = nz(r, 1, R);
        const c = nz(r, 1, R);
        if (a > 0 && c > 0) a = -a;
        return [a, c];
      };
      const addWrongs = (a, c) => [[Math.abs(a) + Math.abs(c), "int-ignore-sign"], [-(a + c), "int-wrong-sign"], [-(Math.abs(a) + Math.abs(c)), "int-ignore-sign"], [a - c, "int-ignore-sign"]];
      const subWrongs = (a, c) => [[a + c, c < 0 ? "int-minus-negative" : "int-wrong-sign"], [c - a, "int-sub-order"], [-(a - c), "int-wrong-sign"], [Math.abs(a) - Math.abs(c), "int-ignore-sign"]];
      const typed = num;
      const addHow = (a, c) => (Math.sign(a) === Math.sign(c)
        ? `Same signs: ${Math.abs(a)} + ${Math.abs(c)} with the ${a < 0 ? "minus" : "plus"} sign`
        : a + c === 0 ? "Opposites cancel out" : `Different signs: ${Math.max(Math.abs(a), Math.abs(c))} − ${Math.min(Math.abs(a), Math.abs(c))} with the sign of the bigger one`);
      const add = () => {
        const [a, c] = pair();
        const vis = level === 1 ? GY.svg.numberLine(-20, 20, 1, [{ v: a, label: "start" }], 5) : null;
        return q(typed(a + c, addWrongs(a, c)), `${b(`${sn(a)} + ${par(c)}`)} = ?`, c < 0 ? "Adding a negative moves left." : "Adding a positive moves right.", `${addHow(a, c)}: ${b(sn(a + c))}.`, vis);
      };
      const subtract = () => {
        const a = nz(r, 1, R);
        let c = nz(r, 1, R);
        if (a > 0 && c > 0 && a >= c) c = -c;
        return q(typed(a - c, subWrongs(a, c)), `${b(`${sn(a)} − ${par(c)}`)} = ?`, "Add the opposite of the second number.", `${sn(a)} − ${par(c)} = ${sn(a)} + ${par(-c)} = ${b(sn(a - c))}.`);
      };
      const line = () => {
        const a = r.int(-9, 9), c = nz(r, 2, level === 1 ? 8 : 11);
        const minus = level > 1 && r.bool();
        const ans = minus ? a - c : a + c;
        const other = minus ? a + c : a - c;
        return q({ type: "line", min: -20, max: 20, step: 1, answer: ans, labelEvery: 5, wrong: [{ value: other, tag: minus && c < 0 ? "int-minus-negative" : "int-direction" }], tag: "int-direction" },
          `Show the answer on the number line: ${b(`${sn(a)} ${minus ? "−" : "+"} ${par(c)}`)}`, "Start at the first number and jump.",
          `Start at ${sn(a)} and move ${Math.abs(c)} steps ${(minus ? -c : c) > 0 ? "right" : "left"}: ${b(sn(ans))}.`);
      };
      const missing = () => {
        const [a, total] = pair();
        const ans = total - a;
        return q(typed(ans, [[total + a, "int-sub-order"], [a - total, "int-sub-order"], [Math.abs(total) - Math.abs(a), "int-ignore-sign"]]),
          `Find the missing number:<br><b>${sn(a)} + ☐ = ${sn(total)}</b>`, `How far, and which way, is ${sn(total)} from ${sn(a)}?`, `☐ = ${sn(total)} − ${par(a)} = ${b(sn(ans))}.`);
      };
      const story = () => {
        const lo = level === 1 ? 3 : 5;
        const x = r.int(lo, R), y = r.int(lo, R);
        const cold = r.int(lo, Math.min(R, 30)), rise = r.int(lo, Math.min(R, 35));
        return run(r, [
          () => q(typed(rise - cold, [[cold + rise, "int-ignore-sign"], [cold - rise, "int-wrong-sign"], [-(cold + rise), "int-context"]]), `The temperature in Leh was ${b(`−${cold} °C`)} at dawn. By noon it <b>rose</b> by ${rise} degrees. What was the temperature at noon (in °C)?`, "Rising means adding.", `−${cold} + ${rise} = ${b(sn(rise - cold))} °C.`),
          () => q(typed(x - y, [[x + y, "int-context"], [y - x, "int-wrong-sign"]]), `A drone is flying ${b(`${x} m`)} above the sea. A diving camera on it then goes straight down ${b(`${y} m`)}. At what height is the camera now? (Below sea level is negative.)`, "Going down means subtracting.", `${x} − ${y} = ${b(sn(x - y))} m.`),
          () => q(typed(-x - y, [[x + y, "int-wrong-sign"], [y - x, "int-context"], [x - y, "int-context"]]), `In a game, ${r.name()} has ${b(`−${x}`)} points and then <b>loses</b> ${y} more. What is the score now?`, "Losing points means moving left.", `−${x} − ${y} = ${b(sn(-x - y))}.`),
        ]);
      };
      const lift = () => {
        const start = -r.int(1, 4), up = r.int(3, 12), down = r.int(1, 9);
        const ans = start + up - down;
        return q(typed(ans, [[start + up, "as-one-step"], [-start + up - down, "int-ignore-sign"], [start + up + down, "int-context"]]),
          `A mall lift starts at floor ${b(sn(start))} (basement). It goes ${up} floors up and then ${down} floors down. Which floor is it on now? (Ground floor is 0.)`, "Up adds, down subtracts.",
          `${sn(start)} + ${up} − ${down} = ${b(sn(ans))}.`);
      };
      const three = () => {
        const a = -r.int(5, R), c = nz(r, 5, R), d = -r.int(5, R);
        const ans = a + c - d;
        return q(typed(ans, [[a + c + d, "int-minus-negative"], [Math.abs(a) + Math.abs(c) + Math.abs(d), "int-ignore-sign"], [-ans, "int-wrong-sign"]]),
          `${b(`${sn(a)} + ${par(c)} − ${par(d)}`)} = ?`, "Change the subtraction to addition first.", `= ${sn(a)} + ${par(c)} + ${-d} = ${sn(a + c)} + ${-d} = ${b(sn(ans))}.`);
      };
      if (level === 1) return run(r, [add, add, line, story, subtract]);
      if (level === 2) return run(r, [add, subtract, subtract, line, missing, story, lift]);
      return run(r, [subtract, three, three, missing, story, lift]);
    },
  });

  /* =============================== integer multiplication and division =============================== */
  GY.skill({
    id: "integer-multiply", title: "Multiplying and Dividing Integers", strand: "Numbers", icon: "✳️",
    learn: {
      idea: "Same signs give a positive answer; different signs give a negative answer.",
      steps: [
        "Multiply or divide the digits first.",
        "(+) with (+) or (−) with (−) gives +.",
        "(+) with (−) gives −.",
        "With many numbers: an even count of minus signs gives +, an odd count gives −.",
      ],
      example: { q: "(−6) × (−7) = ?", a: "6 × 7 = 42. Both are negative, so the answer is +42." },
    },
    gen(r, level) {
      const R = level === 1 ? 9 : level === 2 ? 15 : 25;
      const pair = () => {
        let a = nz(r, 2, R);
        const c = nz(r, 2, R);
        if (a > 0 && c > 0) a = -a;
        return [a, c];
      };
      const typed = num;
      const signTag = (ans) => (ans > 0 ? "int-neg-neg" : "int-pos-neg");
      const signText = (a, c) => (Math.sign(a) === Math.sign(c) ? "Same signs, so positive" : "Different signs, so negative");
      const multiply = () => {
        const [a, c] = pair();
        const ans = a * c;
        return q(typed(ans, [[-ans, signTag(ans)], [a + c, "int-add-not-multiply"]]), `${b(`${par(a)} × ${par(c)}`)} = ?`, "Multiply the digits, then decide the sign.", `${Math.abs(a)} × ${Math.abs(c)} = ${Math.abs(ans)}. ${signText(a, c)}: ${b(sn(ans))}.`);
      };
      const divide = () => {
        const [k, c] = pair();
        const a = k * c;
        return q(typed(k, [[-k, signTag(k)], [a - c, "int-add-not-multiply"], [a + c, "int-add-not-multiply"]]), `${b(`${par(a)} ÷ ${par(c)}`)} = ?`, "The sign rules are the same as for multiplication.", `${Math.abs(a)} ÷ ${Math.abs(c)} = ${Math.abs(k)}. ${signText(a, c)}: ${b(sn(k))}.`);
      };
      const missing = () => {
        const [k, c] = pair();
        const p = k * c;
        return q(typed(k, [[-k, signTag(k)], [p - c, "int-add-not-multiply"]]), `Find the missing number:<br><b>☐ × ${par(c)} = ${sn(p)}</b>`, "Divide to undo the multiplication.", `☐ = ${sn(p)} ÷ ${par(c)} = ${b(sn(k))}.`);
      };
      const signPick = () => {
        const [a, c] = pair();
        const ans = a * c;
        return q(mc(r, sn(ans), [[sn(-ans), signTag(ans)], [sn(a + c), "int-add-not-multiply"], [sn(a - c), "int-add-not-multiply"]]), `Choose the product ${b(`${par(a)} × ${par(c)}`)}.`, "Check the two signs.", `${signText(a, c)}: ${b(sn(ans))}.`);
      };
      const many = () => {
        const size = level === 2 ? 3 : 4;
        const ns = Array.from({ length: size }, () => nz(r, 2, level === 2 ? 6 : 5));
        if (ns.every((v) => v > 0)) ns[0] = -ns[0];
        const ans = ns.reduce((x, y) => x * y, 1);
        const negs = ns.filter((v) => v < 0).length;
        return q(typed(ans, [[-ans, signTag(ans)], [ns.reduce((x, y) => x + y, 0), "int-add-not-multiply"]]), `${b(ns.map(par).join(" × "))} = ?`, "Count the minus signs.", `There ${negs === 1 ? "is 1 minus sign" : `are ${negs} minus signs`} (${negs % 2 ? "odd, so negative" : "even, so positive"}): ${b(sn(ans))}.`);
      };
      const power = () => {
        const k = r.int(5, 99);
        const ans = k % 2 ? -1 : 1;
        return q(typed(ans, [[-ans, signTag(ans)], [-k, "int-add-not-multiply"]]), `What do you get when you multiply ${b("(−1)")} by itself so that it is used ${b(k)} times?`, "Pairs of −1 make +1.", `${k} is ${k % 2 ? "odd" : "even"}, so the product is ${b(sn(ans))}.`);
      };
      const marks = () => {
        const good = r.int(3, level === 1 ? 6 : 12), bad = r.int(2, 9), p = r.int(3, 5), m = r.int(1, level === 1 ? 2 : 3);
        const ans = good * p - bad * m;
        return q(typed(ans, [[good * p + bad * m, "int-neg-neg"], [good * p, "as-one-step"], [-ans, "int-wrong-sign"]]),
          `A quiz gives ${b("+" + p)} for each right answer and ${b("−" + m)} for each wrong one. ${r.name()} got ${good} right and ${bad} wrong. What is the score?`, "Find the two totals separately.",
          `${good} × ${p} = ${good * p}. ${bad} × (−${m}) = ${sn(-bad * m)}. Score = ${b(sn(ans))}.`);
      };
      const change = () => {
        const rate = r.int(2, level === 1 ? 5 : 9), t = r.int(3, level === 1 ? 6 : 15);
        const rev = level > 1 && r.bool();
        if (rev) {
          return q(typed(-rate, [[rate, "int-context"], [-rate * t - t, "int-add-not-multiply"]]), `A submarine's position changed by ${b(sn(-rate * t) + " m")} in ${t} minutes, going down steadily. What was the change each minute (in m)?`, "Divide the total change by the time.", `${sn(-rate * t)} ÷ ${t} = ${b(sn(-rate))} m each minute.`);
        }
        return q(typed(-rate * t, [[rate * t, "int-context"], [-rate - t, "int-add-not-multiply"]]), `The temperature in a cold store changes by ${b(`−${rate} °C`)} every hour. What is the total change after ${t} hours (in °C)?`, "The same change happens again and again.", `(−${rate}) × ${t} = ${b(sn(-rate * t))} °C.`);
      };
      const mixed = () => {
        const [a, c] = pair();
        const d = nz(r, 2, 9), k = nz(r, 2, 9);
        const top = k * d;
        const ans = a * c + k;
        return q(typed(ans, [[-(a * c) + k, signTag(a * c)], [a * c - k, signTag(k)], [-ans, "int-wrong-sign"]]), `${b(`${par(a)} × ${par(c)} + ${par(top)} ÷ ${par(d)}`)} = ?`, "Do × and ÷ first, then add.", `${par(a)} × ${par(c)} = ${sn(a * c)} and ${par(top)} ÷ ${par(d)} = ${sn(k)}. Sum = ${b(sn(ans))}.`);
      };
      if (level === 1) return run(r, [multiply, multiply, divide, signPick, marks, change]);
      if (level === 2) return run(r, [multiply, divide, missing, many, marks, change]);
      return run(r, [divide, missing, many, power, mixed, marks, change]);
    },
  });
})(typeof globalThis !== "undefined" ? globalThis : this);
