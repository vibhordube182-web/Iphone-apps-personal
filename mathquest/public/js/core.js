/* Kyun? data core: accounts, grading, progress and teacher analytics.
   Runs unchanged in Node (server.js) and in the browser (demo mode). */
(function (root) {
  const GY = (root.GY = root.GY || {});
  const DAY = 86400000;
  const AVATARS = ["🐘", "🐯", "🦚", "🐵", "🦊", "🐼", "🦁", "🐸"];
  const SHOP = [
    { id: "🦄", cost: 100 }, { id: "🐉", cost: 200 }, { id: "🚀", cost: 300 }, { id: "🤖", cost: 400 },
    { id: "🦖", cost: 500 }, { id: "🧙", cost: 700 }, { id: "🥷", cost: 900 }, { id: "👑", cost: 1500 },
  ];
  const BADGES = [
    { id: "first", icon: "🌱", title: "First Step", desc: "Answer your first question", test: (s) => s.total >= 1 },
    { id: "c100", icon: "💯", title: "Century", desc: "100 correct answers", test: (s) => s.right >= 100 },
    { id: "c500", icon: "🏏", title: "Double Ton", desc: "500 correct answers", test: (s) => s.right >= 500 },
    { id: "combo10", icon: "🔥", title: "On Fire", desc: "10 correct in a row", test: (s) => s.bestRow >= 10 },
    { id: "streak3", icon: "📅", title: "Regular", desc: "Practise 3 days in a row", test: (s) => s.streak >= 3 },
    { id: "streak7", icon: "🗓️", title: "Full Week", desc: "Practise 7 days in a row", test: (s) => s.streak >= 7 },
    { id: "master1", icon: "⭐", title: "Skill Master", desc: "Master one skill", test: (s) => masteredCount(s) >= 1 },
    { id: "master10", icon: "🏆", title: "Champion", desc: "Master 10 skills", test: (s) => masteredCount(s) >= 10 },
    { id: "curious", icon: "🔍", title: "Curious Mind", desc: "Discover why for 5 topics", test: (s) => Object.keys(s.learned || {}).length >= 5 },
    { id: "why20", icon: "🦉", title: "Why Wizard", desc: "Discover why for 20 topics", test: (s) => Object.keys(s.learned || {}).length >= 20 },
    { id: "hero", icon: "🦸", title: "Real-world Hero", desc: "Finish a real-life mission", test: (s) => Object.keys(s.missions || {}).length >= 1 },
    { id: "boss", icon: "⚔️", title: "Boss Beater", desc: "Win a boss battle", test: (s) => s.bosses >= 1 },
    { id: "comeback", icon: "💪", title: "Never Give Up", desc: "Turn a weak skill into a strong one", test: (s) => Object.values(s.skills).some((k) => k.wasWeak && k.m >= 0.7) },
  ];
  const isMastered = (k) => k.n >= 6 && k.m >= 0.75;
  const masteredCount = (s) => Object.values(s.skills).filter(isMastered).length;
  const band = (k) => (!k || !k.n ? "none" : k.n < 3 ? "new" : k.m < 0.4 ? "weak" : k.m < 0.7 ? "mid" : "strong");

  class ApiError extends Error { constructor(msg, status = 400) { super(msg); this.status = status; } }
  const need = (cond, msg, status) => { if (!cond) throw new ApiError(msg, status); };
  const clean = (v, max = 40) => String(v ?? "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, max);
  const emptyDb = () => ({ teachers: {}, classes: {}, students: {}, assignments: {}, sessions: {} });

  /** env: {hash(secret, salt) -> string, random(nChars) -> string, now() -> ms, tzOffset minutes, teacherCode?} */
  function createCore(db, env) {
    for (const k of Object.keys(emptyDb())) db[k] = db[k] || {};
    const dayKey = (t) => new Date(t + (env.tzOffset ?? 330) * 60000).toISOString().slice(0, 10); // IST by default
    const secret = (s) => { const salt = env.random(16); return { salt, hash: env.hash(s, salt) }; };
    const matches = (rec, s) => env.hash(s, rec.salt) === rec.hash;
    const session = (role, id) => { const token = env.random(32); db.sessions[token] = { role, id, exp: env.now() + 30 * DAY }; return token; };

    const locks = {};
    const guard = (key, ok) => {
      const l = (locks[key] = locks[key] || { n: 0, until: 0 });
      need(env.now() >= l.until, "Too many wrong tries. Please wait 5 minutes.", 429);
      if (ok()) { delete locks[key]; return; }
      if (++l.n >= 6) { l.until = env.now() + 5 * 60000; l.n = 0; }
      throw new ApiError("Those details do not match. Please try again.", 401);
    };

    const who = (token, role) => {
      const s = db.sessions[token];
      need(s && s.exp > env.now() && s.role === role, "Please sign in again.", 401);
      const rec = (role === "teacher" ? db.teachers : db.students)[s.id];
      need(rec, "Please sign in again.", 401);
      return rec;
    };
    const ownClass = (t, code) => { const c = db.classes[code]; need(c && c.teacherId === t.id, "Class not found.", 404); return c; };
    const ownStudent = (t, id) => { const s = db.students[id]; need(s, "Student not found.", 404); ownClass(t, s.classCode); return s; };
    const classmates = (code) => Object.values(db.students).filter((s) => s.classCode === code);
    const assignmentsOf = (code) => Object.values(db.assignments).filter((a) => a.classCode === code).sort((a, b) => b.created - a.created);

    const streakNow = (s) => (s.lastDay === dayKey(env.now()) || s.lastDay === dayKey(env.now() - DAY) ? s.streak : 0);
    const weekXp = (s) => Array.from({ length: 7 }, (_, i) => s.days[dayKey(env.now() - i * DAY)]?.xp || 0).reduce((a, b) => a + b, 0);
    const lastDays = (s, n) => Array.from({ length: n }, (_, i) => { const d = dayKey(env.now() - (n - 1 - i) * DAY); const v = s.days[d] || {}; return { day: d, n: v.n || 0, c: v.c || 0, ms: v.ms || 0 }; });

    const award = (s) => {
      const won = BADGES.filter((b) => !s.badges.includes(b.id) && b.test(s));
      s.badges.push(...won.map((b) => b.id));
      return won.map(({ icon, title }) => ({ icon, title }));
    };
    const publicStudent = (s) => ({
      learned: Object.keys(s.learned || {}), missions: s.missions || {},
      id: s.id, name: s.name, roll: s.roll, avatar: s.avatar, owned: s.owned, xp: s.xp, coins: s.coins, streak: streakNow(s),
      total: s.total, right: s.right, badges: s.badges,
      today: s.days[dayKey(env.now())] || { n: 0, c: 0, ms: 0, xp: 0 },
      skills: Object.fromEntries(Object.entries(s.skills).map(([id, k]) => [id, { n: k.n, c: k.c, m: k.m, level: k.level, mastered: isMastered(k) }])),
    });
    const hwProgress = (a, s) => {
      const done = a.skills.reduce((t, id) => t + Math.min(a.target, s.hw[a.id]?.[id] || 0), 0);
      return { done, total: a.skills.length * a.target };
    };

    function studentSummary(s) {
      const week = lastDays(s, 7), n = week.reduce((t, d) => t + d.n, 0), c = week.reduce((t, d) => t + d.c, 0);
      const skills = Object.entries(s.skills).filter(([, k]) => k.n >= 3);
      const weak = skills.filter(([, k]) => k.m < 0.4).map(([id]) => id);
      const mastery = skills.length ? skills.reduce((t, [, k]) => t + k.m, 0) / skills.length : null;
      const idleDays = s.lastActive ? Math.floor((env.now() - s.lastActive) / DAY) : null;
      const fast = s.recent.slice(-30).filter((a) => !a.ok && a.ms < 3500).length;
      const last = s.recent.slice(-20), prev = s.recent.slice(-60, -20);
      const acc = (l) => l.filter((a) => a.ok).length / l.length;
      const flags = [];
      if (idleDays === null) flags.push("Has not started yet");
      else if (idleDays >= 5) flags.push(`No practice for ${idleDays} days`);
      if (last.length >= 15 && acc(last) < 0.45) flags.push("Getting most recent answers wrong");
      else if (last.length >= 15 && prev.length >= 20 && acc(prev) - acc(last) > 0.25) flags.push("Accuracy has dropped recently");
      if (fast >= 8) flags.push("Many very quick wrong answers (may be guessing)");
      if (weak.length >= 4) flags.push(`Struggling in ${weak.length} skills`);
      return {
        id: s.id, name: s.name, roll: s.roll, avatar: s.avatar, total: s.total, accuracy: s.total ? s.right / s.total : null,
        weekN: n, weekAcc: n ? c / n : null, weekMin: Math.round(week.reduce((t, d) => t + d.ms, 0) / 60000),
        mastery, mastered: masteredCount(s), weak, learned: Object.keys(s.learned || {}), missions: Object.keys(s.missions || {}).length, idleDays, streak: streakNow(s), flags,
        skills: Object.fromEntries(Object.entries(s.skills).map(([id, k]) => [id, { n: k.n, m: k.m, band: band(k) }])),
      };
    }

    const api = {
      teacherSignup({ username, name, password, code }) {
        username = clean(username).toLowerCase(); name = clean(name);
        need(!env.teacherCode || code === env.teacherCode, "Wrong school code. Ask your school administrator.", 403);
        need(/^[a-z0-9._@-]{3,40}$/.test(username), "Username: 3 or more letters or numbers, no spaces.");
        need(name, "Please enter your name.");
        need(String(password || "").length >= 8, "Password must be at least 8 characters.");
        need(!Object.values(db.teachers).some((t) => t.username === username), "That username is taken.");
        const id = "t_" + env.random(10);
        db.teachers[id] = { id, username, name, pass: secret(String(password)) };
        return { token: session("teacher", id), name };
      },
      teacherLogin({ username, password }) {
        username = clean(username).toLowerCase();
        const t = Object.values(db.teachers).find((t) => t.username === username);
        guard("t:" + username, () => t && matches(t.pass, String(password)));
        return { token: session("teacher", t.id), name: t.name };
      },
      studentJoin({ classCode, name, roll, pin, avatar }) {
        const code = clean(classCode).toUpperCase(), c = db.classes[code];
        need(c, "No class found with that code. Check with your teacher.", 404);
        name = clean(name, 30); roll = clean(roll, 8);
        need(name && roll, "Please enter your name and roll number.");
        need(/^\d{4}$/.test(pin), "Choose a 4-digit secret PIN.");
        const all = classmates(code);
        need(all.length < 120, "This class is full.");
        need(!all.some((s) => s.roll === roll), "That roll number has already joined. Use “Sign in”, or ask your teacher.");
        const id = "s_" + env.random(10);
        db.students[id] = {
          id, classCode: code, name, roll, pin: secret(pin), avatar: AVATARS.includes(avatar) ? avatar : AVATARS[0], owned: [],
          joined: env.now(), lastActive: 0, lastDay: "", streak: 0, xp: 0, coins: 0, total: 0, right: 0, row: 0, bestRow: 0, bosses: 0,
          skills: {}, tags: {}, days: {}, learned: {}, missions: {}, recent: [], seeds: [], badges: [], hw: {},
        };
        return { token: session("student", id) };
      },
      studentLogin({ classCode, roll, pin }) {
        const code = clean(classCode).toUpperCase();
        roll = clean(roll, 8);
        const s = classmates(code).find((s) => s.roll === roll);
        guard(`s:${code}:${roll}`, () => s && matches(s.pin, String(pin)));
        return { token: session("student", s.id) };
      },
      logout({ token }) { delete db.sessions[token]; return {}; },

      me({ token }) {
        const s = who(token, "student"), c = db.classes[s.classCode];
        const mates = classmates(s.classCode).map((m) => ({ name: m.name, avatar: m.avatar, xp: weekXp(m), me: m.id === s.id })).sort((a, b) => b.xp - a.xp);
        return {
          student: publicStudent(s), class: { code: c.code, name: c.name, board: c.board, grade: c.grade },
          homework: assignmentsOf(c.code).map((a) => ({ id: a.id, title: a.title, skills: a.skills, target: a.target, due: a.due, ...hwProgress(a, s), perSkill: s.hw[a.id] || {} })),
          leaders: mates.filter((m) => m.xp > 0).slice(0, 5),
          classGoal: { have: classmates(c.code).reduce((t, m) => t + lastDays(m, 7).reduce((u, d) => u + d.c, 0), 0), want: Math.max(100, mates.length * 40) },
          badges: BADGES.map(({ id, icon, title, desc }) => ({ id, icon, title, desc })), shop: SHOP, starters: AVATARS,
        };
      },

      /** The question is rebuilt from (skill, level, seed) so scores cannot be faked by the client. */
      submit({ token, skill, level, seed, given, ms, hinted }) {
        const s = who(token, "student"), def = GY.skills[skill];
        level = Number(level); seed = Number(seed) >>> 0;
        need(def && [1, 2, 3].includes(level), "Unknown question.");
        const key = `${skill}:${level}:${seed}`;
        need(!s.seeds.includes(key), "Already answered.", 409);
        s.seeds.push(key); if (s.seeds.length > 300) s.seeds.shift();
        const res = GY.check(def.gen(GY.rng(seed), level), given);
        const ok = res.correct, now = env.now(), day = dayKey(now);
        ms = Math.min(Math.max(Number(ms) || 0, 0), 180000);

        const k = (s.skills[skill] = s.skills[skill] || { n: 0, c: 0, m: 0, level: 1, run: 0, miss: 0, wasWeak: false, last: 0 });
        const target = ok ? (hinted ? 0.5 : [0.7, 0.85, 1][level - 1]) : 0;
        k.m += (target - k.m) * Math.max(0.2, 1 / (k.n + 1));
        k.n++; if (ok) k.c++; k.last = now;
        if (k.n >= 4 && k.m < 0.4) k.wasWeak = true;
        // Adaptive difficulty: three right moves up, two wrong moves down.
        if (ok && !hinted) { k.miss = 0; if (++k.run >= 3 && k.level < 3) { k.level++; k.run = 0; } }
        else if (!ok) { k.run = 0; if (++k.miss >= 2 && k.level > 1) { k.level--; k.miss = 0; } }

        const xp = ok ? (hinted ? 5 : 10 * level) : 1;
        const coins = ok && !hinted ? level : 0;
        s.xp += xp; s.coins += coins; s.total++; s.lastActive = now;
        if (ok) { s.right++; s.row++; s.bestRow = Math.max(s.bestRow, s.row); } else s.row = 0;
        if (s.lastDay !== day) { s.streak = s.lastDay === dayKey(now - DAY) ? s.streak + 1 : 1; s.lastDay = day; }
        const d = (s.days[day] = s.days[day] || { n: 0, c: 0, ms: 0, xp: 0 });
        d.n++; if (ok) d.c++; d.ms += ms; d.xp += xp;
        const oldDays = Object.keys(s.days).sort().slice(0, -60); for (const o of oldDays) delete s.days[o];
        if (res.tag) { const t = (s.tags[res.tag] = s.tags[res.tag] || { n: 0, last: 0, skill }); t.n++; t.last = now; t.skill = skill; }
        s.recent.push({ t: now, s: skill, l: level, ok, ms, tag: res.tag || undefined }); if (s.recent.length > 150) s.recent.shift();
        if (ok) for (const a of assignmentsOf(s.classCode)) if (a.skills.includes(skill)) { const p = (s.hw[a.id] = s.hw[a.id] || {}); p[skill] = (p[skill] || 0) + 1; }

        return { correct: ok, note: res.note, xp, coins, level: k.level, mastery: k.m, mastered: isMastered(k), badges: award(s) };
      },

      bossWin({ token }) {
        const s = who(token, "student");
        need(s.recent.slice(-12).filter((a) => a.ok).length >= 8, "Keep practising!");
        s.bosses++; s.coins += 20;
        return { coins: 20, badges: award(s) };
      },
      /** A finished "why" lesson. Rewarded once, so reading is worth as much as quizzing. */
      lessonDone({ token, skill }) {
        const s = who(token, "student");
        need(Object.prototype.hasOwnProperty.call(GY.lessons, skill), "Unknown lesson.");
        s.learned = s.learned || {};
        const first = !s.learned[skill];
        s.lastActive = env.now();
        if (first) { s.learned[skill] = env.now(); s.xp += 25; s.coins += 5; }
        return { xp: first ? 25 : 0, coins: first ? 5 : 0, badges: award(s) };
      },
      missionDone({ token, mission, right }) {
        const s = who(token, "student"), m = GY.missions[mission];
        need(m && Object.prototype.hasOwnProperty.call(GY.missions, mission), "Unknown mission.");
        right = Math.min(Math.max(Math.round(Number(right)) || 0, 0), m.scenes.length);
        s.missions = s.missions || {};
        const first = !(mission in s.missions);
        s.missions[mission] = Math.max(s.missions[mission] || 0, right);
        s.lastActive = env.now();
        const xp = first ? 20 + right * 10 : 0, coins = first ? 5 + right * 2 : 0;
        s.xp += xp; s.coins += coins;
        return { xp, coins, badges: award(s) };
      },
      avatar({ token, avatar }) {
        const s = who(token, "student"), item = SHOP.find((i) => i.id === avatar);
        need(AVATARS.includes(avatar) || item, "Unknown avatar.");
        if (item && !s.owned.includes(avatar)) { need(s.coins >= item.cost, "Not enough coins yet."); s.coins -= item.cost; s.owned.push(avatar); }
        s.avatar = avatar;
        return {};
      },

      createClass({ token, name, board, grade }) {
        const t = who(token, "teacher");
        grade = Number(grade); name = clean(name);
        need(name, "Give the class a name.");
        need(GY.syllabus[board] && GY.syllabus[board][grade], "Choose a board and class.");
        let code;
        do code = env.random(6).toUpperCase().replace(/[O0I1L]/g, "X"); while (db.classes[code]);
        db.classes[code] = { code, name, board, grade, teacherId: t.id };
        return { code };
      },
      classes({ token }) {
        const t = who(token, "teacher");
        return { name: t.name, classes: Object.values(db.classes).filter((c) => c.teacherId === t.id).map((c) => ({ code: c.code, name: c.name, board: c.board, grade: c.grade, students: classmates(c.code).length })) };
      },
      classReport({ token, code }) {
        const t = who(token, "teacher"), c = ownClass(t, code), list = classmates(code);
        const students = list.map(studentSummary).sort((a, b) => a.roll.localeCompare(b.roll, undefined, { numeric: true }));
        const skillIds = [...new Set([...GY.skillsFor(c.board, c.grade), ...list.flatMap((s) => Object.keys(s.skills))])];
        const skills = skillIds.map((id) => {
          const tried = students.filter((s) => s.skills[id] && s.skills[id].n >= 3);
          const of = (b) => tried.filter((s) => s.skills[id].band === b).map((s) => ({ id: s.id, name: s.name }));
          return { id, tried: tried.length, avg: tried.length ? tried.reduce((a, s) => a + s.skills[id].m, 0) / tried.length : null, weak: of("weak"), mid: of("mid"), strong: of("strong").length };
        });
        const tags = {};
        for (const s of list) for (const [tag, v] of Object.entries(s.tags)) {
          if (env.now() - v.last > 30 * DAY || v.n < 2) continue; // a single slip is not a pattern
          const e = (tags[tag] = tags[tag] || { tag, skill: v.skill, times: 0, students: [] });
          e.times += v.n; e.students.push({ id: s.id, name: s.name, n: v.n });
        }
        const activity = Array.from({ length: 14 }, (_, i) => {
          const d = dayKey(env.now() - (13 - i) * DAY);
          return { day: d, active: list.filter((s) => s.days[d]).length, n: list.reduce((a, s) => a + (s.days[d]?.n || 0), 0) };
        });
        return {
          class: { code: c.code, name: c.name, board: c.board, grade: c.grade }, students, skills, activity,
          misconceptions: Object.values(tags).sort((a, b) => b.students.length - a.students.length || b.times - a.times),
          assignments: assignmentsOf(code).map((a) => ({ ...a, progress: list.map((s) => ({ id: s.id, name: s.name, ...hwProgress(a, s) })) })),
        };
      },
      studentReport({ token, id }) {
        const t = who(token, "teacher"), s = ownStudent(t, id);
        return {
          ...studentSummary(s), classCode: s.classCode, joined: s.joined, xp: s.xp, days: lastDays(s, 14),
          detail: Object.entries(s.skills).map(([sid, k]) => ({ id: sid, n: k.n, c: k.c, m: k.m, level: k.level, band: band(k), last: k.last })).sort((a, b) => a.m - b.m),
          mistakes: Object.entries(s.tags).map(([tag, v]) => ({ tag, n: v.n, skill: v.skill, last: v.last })).sort((a, b) => b.n - a.n).slice(0, 12),
          homework: assignmentsOf(s.classCode).map((a) => ({ title: a.title, ...hwProgress(a, s) })),
        };
      },
      createAssignment({ token, code, title, skills, target, due }) {
        const t = who(token, "teacher"); ownClass(t, code);
        skills = [...new Set(Array.isArray(skills) ? skills : [])].filter((id) => GY.skills[id]).slice(0, 12);
        need(skills.length, "Pick at least one skill.");
        const id = "a_" + env.random(10);
        db.assignments[id] = { id, classCode: code, title: clean(title, 60) || "Homework", skills, target: Math.min(Math.max(Math.round(Number(target)) || 5, 1), 30), due: /^\d{4}-\d\d-\d\d$/.test(due) ? due : "", created: env.now() };
        return { id };
      },
      deleteAssignment({ token, id }) {
        const t = who(token, "teacher"), a = db.assignments[id];
        need(a, "Not found.", 404); ownClass(t, a.classCode); delete db.assignments[id];
        for (const s of classmates(a.classCode)) delete s.hw[id];
        return {};
      },
      resetPin({ token, id }) {
        const t = who(token, "teacher"), s = ownStudent(t, id);
        const pin = String(1000 + (parseInt(env.random(8), 36) % 9000));
        s.pin = secret(pin); delete locks[`s:${s.classCode}:${s.roll}`];
        return { pin };
      },
      removeStudent({ token, id }) {
        const t = who(token, "teacher"); ownStudent(t, id);
        delete db.students[id];
        for (const [k, v] of Object.entries(db.sessions)) if (v.id === id) delete db.sessions[k];
        return {};
      },
    };
    const WRITES = new Set(["teacherSignup", "teacherLogin", "studentJoin", "studentLogin", "logout", "submit", "bossWin", "lessonDone", "missionDone", "avatar", "createClass", "createAssignment", "deleteAssignment", "resetPin", "removeStudent"]);
    return {
      db, writes: WRITES,
      call(name, args) {
        need(Object.prototype.hasOwnProperty.call(api, name), "Unknown action.", 404);
        return api[name](args || {});
      },
    };
  }

  GY.createCore = createCore;
  GY.emptyDb = emptyDb;
  GY.ApiError = ApiError;
})(typeof globalThis !== "undefined" ? globalThis : this);
