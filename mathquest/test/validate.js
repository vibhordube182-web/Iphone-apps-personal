// Fuzzes every skill at every level. Usage: node test/validate.js [strandFile.js ...]
const fs = require("fs"), path = require("path"), assert = require("assert");
const js = path.join(__dirname, "../public/js");
require(path.join(js, "lib.js"));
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
console.log(`${Object.keys(GY.skills).length} skills checked, ${failures} failing, ${Object.keys(GY.tags).length} misconception tags`);
process.exitCode = failures ? 1 : 0;
