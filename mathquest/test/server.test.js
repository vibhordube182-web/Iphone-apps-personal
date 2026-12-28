// End-to-end API test against a real server on a random port. Usage: node --test test/
const test = require("node:test"), assert = require("node:assert"), fs = require("fs"), os = require("os"), path = require("path");
const { createServer } = require("../server.js");
const GY = globalThis.GY;

test("teacher and student flow, permissions, persistence", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "gy-")), dataFile = path.join(dir, "data.json");
  const server = createServer({ dataFile, teacherCode: "school-1" });
  await new Promise((r) => server.listen(0, r));
  t.after(() => { server.close(); fs.rmSync(dir, { recursive: true, force: true }); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const call = async (name, args, token = "") => {
    const res = await fetch(`${base}/api/${name}`, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify(args || {}) });
    return { status: res.status, ...(await res.json()) };
  };

  assert.equal((await call("teacherSignup", { username: "asha", name: "Asha", password: "longpassword" })).status, 403, "needs school code");
  const teacher = (await call("teacherSignup", { username: "asha", name: "Asha", password: "longpassword", code: "school-1" })).token;
  const other = (await call("teacherSignup", { username: "ravi", name: "Ravi", password: "longpassword", code: "school-1" })).token;
  const { code } = await call("createClass", { name: "6 A", board: "CBSE", grade: 6 }, teacher);
  const kid = (await call("studentJoin", { classCode: code, name: "<b>Mia</b>", roll: "7", pin: "4321" })).token;
  assert.equal((await call("studentJoin", { classCode: code, name: "Copy", roll: "7", pin: "1111" })).status, 400);
  assert.equal((await call("studentLogin", { classCode: code, roll: "7", pin: "0000" })).status, 401);
  assert.equal((await call("studentLogin", { classCode: code, roll: "7", pin: "4321" })).status, 200);

  const skill = GY.skillsFor("CBSE", 6)[0];
  await call("createAssignment", { code, title: "HW", skills: [skill], target: 1 }, teacher);
  const q = GY.skills[skill].gen(GY.rng(99), 1);
  const given = q.type === "mcq" || q.type === "order" || q.type === "line" || q.type === "shade" ? q.answer : String(q.answer);
  const res = await call("submit", { skill, level: 1, seed: 99, given, ms: 5000 }, kid);
  assert.equal(res.correct, true);
  assert.equal((await call("submit", { skill, level: 1, seed: 99, given, ms: 5000 }, kid)).status, 409, "no replaying a solved question");
  assert.equal((await call("me", {}, kid)).homework[0].done, 1);

  const report = await call("classReport", { code }, teacher);
  assert.equal(report.students[0].name, "bMia/b", "angle brackets stripped");
  assert.equal(report.students[0].total, 1);
  assert.equal(report.assignments[0].progress[0].done, 1);
  const id = report.students[0].id;
  assert.equal((await call("classReport", { code }, other)).status, 404, "other teachers cannot see the class");
  assert.equal((await call("studentReport", { id }, other)).status, 404);
  assert.equal((await call("classReport", { code }, kid)).status, 401, "students cannot use teacher actions");
  assert.equal((await call("constructor", {})).status, 404);

  const lesson = Object.keys(GY.lessons)[0];
  assert.equal((await call("lessonDone", { skill: lesson }, kid)).xp, 25);
  assert.equal((await call("lessonDone", { skill: lesson }, kid)).xp, 0, "a lesson is rewarded once");
  const mission = Object.values(GY.missions)[0];
  assert.ok((await call("missionDone", { mission: mission.id, right: 999 }, kid)).xp <= 20 + mission.scenes.length * 10, "score is capped");
  assert.equal((await call("lessonDone", { skill: "constructor" }, kid)).status, 400);
  assert.deepEqual((await call("studentReport", { id }, teacher)).learned, [lesson]);

  const { pin } = await call("resetPin", { id }, teacher);
  assert.equal((await call("studentLogin", { classCode: code, roll: "7", pin })).status, 200);

  assert.equal((await fetch(base + "/..%2fserver.js")).status, 404, "no path traversal");
  assert.equal((await fetch(base + "/")).status, 200);
  server.flush();
  const saved = fs.readFileSync(dataFile, "utf8");
  assert.ok(!saved.includes("longpassword") && !saved.includes('"4321"'), "secrets are hashed");
});

test("demo seed produces a teacher story", () => {
  require("../public/js/core.js");
  global.window = globalThis; global.localStorage = undefined;
  require("../public/js/client.js");
  let clock = null;
  const core = GY.createCore(GY.emptyDb(), { hash: (s, salt) => s + salt, random: (n) => Math.random().toString(36).slice(2).padEnd(n, "x").slice(0, n), now: () => clock ?? Date.now() });
  const { code } = GY.seedDemo(core, (v) => (clock = v));
  const { token } = core.call("teacherLogin", { username: "demo", password: "demo1234" });
  const r = core.call("classReport", { token, code });
  assert.equal(r.students.length, 24);
  assert.ok(r.misconceptions.length >= 5);
  assert.ok(r.skills.some((s) => s.weak.length >= 4), "some class-wide weak spots");
  assert.ok(r.students.some((s) => s.flags.length));
});
