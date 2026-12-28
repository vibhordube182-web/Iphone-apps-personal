/* One API for both modes: a real server, or an in-browser demo when no server is present. */
(function () {
  const GY = window.GY;
  const mem = {};
  const store = (GY.store = {
    get(k) { try { return localStorage.getItem(k) ?? mem[k] ?? null; } catch { return mem[k] ?? null; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch {} },
    del(k) { delete mem[k]; try { localStorage.removeItem(k); } catch {} },
  });
  const server = !!window.GY_SERVER;
  let demo = null, clock = null, saveTimer = null;

  // Demo only. NOT secure hashing: the demo keeps fake data in one browser.
  const weakHash = (s, salt) => { let h = 2166136261; for (const c of salt + s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(16); };
  const rand = (n) => Array.from({ length: n }, () => "abcdefghijklmnopqrstuvwxyz234567"[Math.floor(Math.random() * 32)]).join("");

  function demoCore() {
    if (demo) return demo;
    let db = null;
    try { db = JSON.parse(store.get("gy_demo")); } catch {}
    const fresh = !db;
    demo = GY.createCore(db || GY.emptyDb(), { hash: weakHash, random: rand, now: () => clock ?? Date.now(), tzOffset: -new Date().getTimezoneOffset() });
    if (fresh) { GY.seedDemo(demo, (t) => (clock = t)); clock = null; persist(); }
    return demo;
  }
  const persist = () => store.set("gy_demo", JSON.stringify(demo.db));

  GY.client = {
    server,
    needsSchoolCode: !!window.GY_SERVER?.teacherCode,
    role: () => store.get("gy_role"),
    signedIn(role, token) { store.set("gy_role", role); store.set("gy_token", token); },
    signOut() {
      const token = store.get("gy_token");
      if (token) this.call("logout").catch(() => {});
      store.del("gy_role"); store.del("gy_token");
    },
    resetDemo() { store.del("gy_demo"); store.del("gy_role"); store.del("gy_token"); demo = null; },
    async call(name, args = {}) {
      const token = store.get("gy_token") || "";
      if (server) {
        let res;
        try { res = await fetch("api/" + name, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify(args) }); }
        catch { throw new Error("No internet connection. Please try again."); }
        const body = await res.json().catch(() => ({ error: "Server error." }));
        if (!res.ok) throw Object.assign(new Error(body.error), { status: res.status });
        return body;
      }
      const core = demoCore();
      const out = core.call(name, { ...args, token });
      if (core.writes.has(name)) { clearTimeout(saveTimer); saveTimer = setTimeout(persist, 300); }
      return JSON.parse(JSON.stringify(out));
    },
  };

  /** A believable class of 24 children with two weeks of practice, created through the real API. */
  GY.seedDemo = function (core, setClock) {
    const DAY = 86400000, now = Date.now(), r = GY.rng(20260105);
    setClock(now - 20 * DAY);
    const { token: teacher } = core.call("teacherSignup", { username: "demo", name: "Meenakshi Iyer", password: "demo1234" });
    const { code } = core.call("createClass", { token: teacher, name: "Class 6 – B", board: "CBSE", grade: 6 });
    const names = ["Aarav Sharma", "Diya Patel", "Kabir Singh", "Meera Nair", "Ishaan Gupta", "Anaya Reddy", "Rohan Das", "Saanvi Joshi", "Arjun Menon", "Zoya Khan", "Vivaan Rao", "Kiara Kapoor", "Farhan Ali", "Tara Bose", "Joseph Mathew", "Gurpreet Kaur", "Nikhil Verma", "Ananya Iyer", "Dev Malhotra", "Riya Sen", "Aditya Kulkarni", "Sara D’Souza", "Yash Chauhan", "Pooja Pillai"];
    const skills = GY.skillsFor("CBSE", 6);
    // Some topics are hard for the whole class, so the dashboard has a real story to show.
    const hardness = Object.fromEntries(skills.map((s) => [s, { "fraction-add": 0.38, "integer-add": 0.32, "equivalent-fractions": 0.18, "hcf-lcm": 0.25, "area-rect": 0.12 }[s] || 0]));
    const kids = names.map((name, i) => {
      const { token } = core.call("studentJoin", { classCode: code, name, roll: String(i + 1), pin: "1234", avatar: ["🐘", "🐯", "🦚", "🐵", "🦊", "🐼", "🦁", "🐸"][i % 8] });
      return { token, ability: i === 6 || i === 18 ? 0.45 : i === 2 ? 0.9 : 0.72 + r.next() * 0.26, stops: i === 11 ? 8 : 0, never: i === 22, keen: 0.35 + r.next() * 0.6 };
    });
    setClock(now - 12 * DAY);
    const { id: hw } = core.call("createAssignment", { token: teacher, code, title: "Fractions practice", skills: ["equivalent-fractions", "fraction-add"], target: 5 });
    const events = [];
    kids.forEach((k, i) => {
      if (k.never) return;
      for (let back = 13; back >= k.stops; back--) if (r.bool(back === 0 ? 0.3 : k.keen)) events.push({ i, at: now - back * DAY - (back ? r.int(0, 5) * 3600000 : 60000) });
    });
    events.sort((a, b) => a.at - b.at);
    const levels = {};
    for (const e of events) {
      const k = kids[e.i];
      const topic = r.sample(skills, 2);
      if (r.bool(0.55)) topic.push(r.pick(["fraction-add", "integer-add", "equivalent-fractions"]));
      let t = e.at - 600000;
      for (const skill of topic) for (let n = 0; n < 4; n++) {
        const level = levels[e.i + skill] || 1, seed = r.int(1, 2 ** 31), q = GY.skills[skill].gen(GY.rng(seed), level);
        const ok = r.bool(Math.max(0.08, k.ability - hardness[skill] - (level - 1) * 0.08));
        setClock((t += 20000));
        const res = core.call("submit", { token: k.token, skill, level, seed, given: answerFor(q, ok, r), ms: k.ability < 0.5 && r.bool(0.4) ? r.int(1200, 3000) : r.int(5000, 40000) });
        levels[e.i + skill] = res.level;
      }
    }
    const lessonIds = skills.filter((id) => GY.lessons[id]);
    kids.forEach((k, i) => {
      if (k.never) return;
      setClock(now - (k.stops + 1) * DAY);
      for (const skill of r.sample(lessonIds, Math.min(lessonIds.length, Math.round(k.keen * k.ability * 14)))) core.call("lessonDone", { token: k.token, skill });
      const m = Object.values(GY.missions).filter((m) => m.grades.includes(6));
      if (m.length && k.keen > 0.6) core.call("missionDone", { token: k.token, mission: m[i % m.length].id, right: 3 + (i % 3) });
    });
    setClock(now);
    return { code, hw };
  };

  function answerFor(q, ok, r) {
    if (q.type === "mcq") {
      if (ok) return q.answer;
      const others = q.options.map((_, i) => i).filter((i) => i !== q.answer);
      return r.pick(others.filter((i) => q.options[i].tag).length ? others.filter((i) => q.options[i].tag) : others);
    }
    if (q.type === "num") return ok ? q.answer : q.wrong?.length ? String(q.wrong[0].value) : "99999";
    if (q.type === "order") return ok ? q.answer : q.answer.slice().reverse();
    if (q.type === "line") return ok ? q.answer : q.wrong?.[0]?.value ?? (q.answer + q.step <= q.max ? q.answer + q.step : q.answer - q.step);
    return ok ? q.answer : q.answer === 1 ? 2 : q.answer - 1;
  }
})();
