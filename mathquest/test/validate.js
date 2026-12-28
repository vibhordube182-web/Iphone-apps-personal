// Fuzzes every skill at every level. Usage: node test/validate.js [strandFile.js ...]
const fs = require("fs"), path = require("path"), assert = require("assert");
const js = path.join(__dirname, "../public/js");
require(path.join(js, "lib.js"));
require(path.join(js, "labs.js"));
const only = process.argv.slice(2);
for (const f of fs.readdirSync(path.join(js, "skills")).sort()) if (!only.length || only.includes(f)) require(path.join(js, "skills", f));
const GY = globalThis.GY;
const RUNS = Number(process.env.RUNS || 400);
const BAD = /undefined|NaN|\[object|Infinity|\bnull\b/;
let failures = 0;
for (const s of Object.values(GY.skills)) {
  try {
    assert(s.title && s.strand && s.learn && s.learn.idea, "needs title, strand, learn.idea");
    assert(Array.isArray(s.learn.steps) && s.learn.steps.length >= 2, "needs learn.steps");
    assert(s.learn.example && s.learn.example.q && s.learn.example.a, "needs learn.example {q,a}");
    assert(!BAD.test(JSON.stringify(s.learn)), "bad text in learn");
    for (const level of [1, 2, 3]) {
      const prompts = new Set();
      for (let i = 0; i < RUNS; i++) {
        const seed = i * 7919 + level;
        const q = s.gen(GY.rng(seed), level);
        const where = `level ${level} seed ${seed}: ${JSON.stringify(q).slice(0, 500)}`;
        assert(q.prompt && q.hint && q.explain, "needs prompt, hint, explain " + where);
        assert(!BAD.test(JSON.stringify(q)), "bad text " + where);
        for (const w of [...(q.wrong || []), ...(q.options || [])]) if (w.tag) assert(GY.tags[w.tag], `unregistered tag ${w.tag}`);
        if (q.tag) assert(GY.tags[q.tag], `unregistered tag ${q.tag}`);
        if (q.type === "mcq") {
          assert(q.options.length >= 2 && q.options.length <= 4, "2-4 options " + where);
          assert(q.options[q.answer], "answer index " + where);
          assert.strictEqual(new Set(q.options.map((o) => o.label)).size, q.options.length, "duplicate options " + where);
          assert(GY.check(q, q.answer).correct);
        } else if (q.type === "num") {
          assert(typeof q.answer === "string" && /^-?\d+(\.\d+)?$|^-?\d+\/\d+$/.test(q.answer), "num answer must be a plain number or a/b " + where);
          assert(GY.check(q, q.answer).correct, "answer fails own check " + where);
          for (const w of q.wrong || []) assert(GY.parseNum(w.value) !== GY.parseNum(q.answer), "wrong equals answer " + where);
        } else if (q.type === "order") {
          assert(q.items.length >= 3 && q.items.length <= 6 && q.answer.length === q.items.length, "order shape " + where);
          assert.deepStrictEqual([...q.answer].sort((a, b) => a - b), q.items.map((_, k) => k), "order indices " + where);
        } else if (q.type === "line") {
          const n = (q.answer - q.min) / q.step;
          assert(q.answer >= q.min && q.answer <= q.max && Math.abs(n - Math.round(n)) < 1e-6, "line answer off the ticks " + where);
          assert((q.max - q.min) / q.step <= 40, "too many ticks " + where);
        } else if (q.type === "shade") {
          assert(q.parts >= 2 && q.parts <= 24 && q.answer >= 1 && q.answer <= q.parts, "shade shape " + where);
        } else assert.fail("unknown type " + q.type);
        prompts.add(q.prompt + (q.visual || "") + JSON.stringify(q.items || q.options || q.answer));
      }
      assert(prompts.size >= 8, `level ${level}: only ${prompts.size} distinct questions`);
    }
  } catch (e) { failures++; console.error(`✗ ${s.id}: ${e.message.slice(0, 700)}`); }
}
// Lessons ("why") and missions.
const lessonDir = path.join(js, "lessons");
const onlyLessons = only.filter((f) => f.startsWith("lessons/")).map((f) => f.slice(8));
for (const f of fs.readdirSync(lessonDir).sort()) if (!only.length || onlyLessons.includes(f)) require(path.join(lessonDir, f));
const str = (v, what, min = 8) => assert(typeof v === "string" && v.trim().length >= min, `${what} missing or too short`);
const quiz = (t, where) => {
  str(t.q, where + ".q"); str(t.explain, where + ".explain");
  assert(Array.isArray(t.options) && t.options.length >= 2 && t.options.length <= 4, where + " needs 2-4 options");
  assert.strictEqual(new Set(t.options).size, t.options.length, where + " duplicate options");
  assert(Number.isInteger(t.answer) && t.options[t.answer] !== undefined, where + " answer must be an option index");
};
for (const [id, l] of Object.entries(GY.lessons)) {
  try {
    assert(!BAD.test(JSON.stringify(l)), "bad text");
    str(l.why.hook, "why.hook"); str(l.why.story, "why.story", 60); str(l.why.calculator, "why.calculator", 30);
    assert(l.why.uses.length === 3, "why.uses needs 3");
    for (const u of l.why.uses) { str(u.icon, "uses.icon", 1); str(u.who, "uses.who", 3); str(u.how, "uses.how"); }
    quiz(l.think, "think");
    str(l.because.title, "because.title"); assert(l.because.points.length >= 2, "because.points needs 2+");
    assert(GY.labTypes.includes(l.lab.type), "unknown lab type " + l.lab.type);
    assert(Array.isArray(l.lab.tryThis) && l.lab.tryThis.length >= 2, "lab.tryThis needs 2+");
    const m = GY.labModel(l.lab), values = Object.fromEntries(m.controls.map((c) => [c.id, c.value]));
    const out = m.render(values, JSON.parse(JSON.stringify(m.init || {})));
    assert(!BAD.test(out.view + out.say), "lab renders bad text");
    for (const c of m.controls) for (const end of [c.min, c.max]) { const o = m.render({ ...values, [c.id]: end }, JSON.parse(JSON.stringify(m.init || {}))); assert(!BAD.test(o.view + o.say), `lab bad at ${c.id}=${end}`); }
  } catch (e) { failures++; console.error(`✗ lesson ${id}: ${e.message.slice(0, 300)}`); }
}
for (const [id, m] of Object.entries(GY.missions)) {
  try {
    assert(!BAD.test(JSON.stringify(m)), "bad text");
    str(m.title, "title", 3); str(m.blurb, "blurb", 20); str(m.icon, "icon", 1);
    assert(m.grades.length && m.grades.every((g) => [5, 6, 7, 8].includes(g)), "grades");
    assert(m.skills.length && m.skills.every((s) => typeof s === "string"), "skills");
    assert(m.scenes.length >= 4 && m.scenes.length <= 6, "4-6 scenes");
    m.scenes.forEach((s, i) => { str(s.text, `scene ${i} text`, 20); quiz(s, `scene ${i}`); });
  } catch (e) { failures++; console.error(`✗ mission ${id}: ${e.message.slice(0, 300)}`); }
}
if (!only.length) for (const id of Object.keys(GY.skills)) if (!GY.lessons[id]) { failures++; console.error("✗ no lesson for " + id); }
console.log(`${Object.keys(GY.lessons).length} lessons, ${Object.keys(GY.missions).length} missions`);
console.log(`${Object.keys(GY.skills).length} skills checked, ${failures} failing, ${Object.keys(GY.tags).length} misconception tags`);
process.exitCode = failures ? 1 : 0;
