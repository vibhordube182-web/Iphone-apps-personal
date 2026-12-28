(function () {
  const GY = window.GY, ui = GY.ui, esc = ui.esc;
  const api = (n, a) => GY.client.call(n, a);
  const newSeed = () => 1 + Math.floor(Math.random() * 2147483646);
  let state = null; // last /me response

  const load = async () => (state = await api("me"));
  const syllabus = () => GY.syllabus[state.class.board][state.class.grade];
  const stat = (id) => state.student.skills[id];
  const chapterProgress = (ch) => {
    const list = ch.skills.filter((id) => GY.skills[id]);
    return list.reduce((t, id) => t + (stat(id) ? (stat(id).mastered ? 1 : Math.min(0.9, stat(id).m)) : 0), 0) / (list.length || 1);
  };
  const topbar = (back, title) => `<div class="row between"><button data-back aria-label="Back">← ${esc(back)}</button><div class="row"><span class="pill">🪙 <span id="coins">${state.student.coins}</span></span><span class="pill">🔥 ${state.student.streak}</span></div></div>${title ? `<h1>${title}</h1>` : ""}`;

  /** Daily mission: unfinished weak skills first, then new ones from the syllabus. */
  function dailySkills() {
    const all = GY.skillsFor(state.class.board, state.class.grade).filter((id) => GY.skills[id]);
    const weak = all.filter((id) => stat(id) && !stat(id).mastered).sort((a, b) => stat(a).m - stat(b).m).slice(0, 3);
    const fresh = all.filter((id) => !stat(id)).slice(0, 2);
    const pool = [...weak, ...fresh];
    for (const id of all) if (pool.length < 5 && !pool.includes(id)) pool.push(id);
    return pool;
  }

  const S = (GY.student = {
    async home() {
      await load();
      const s = state.student, c = state.class, lvl = Math.floor(s.xp / 250) + 1;
      const hello = s.today.n === 0 ? "Ready for today's adventure?" : s.today.n < 10 ? "Great start! Keep going." : "Wow, you are on fire today!";
      const hw = state.homework.filter((h) => h.done < h.total);
      const ch = syllabus();
      ui.show(
        `<div class="card hero"><div class="row">${ui.mascot(s.today.n >= 10 ? "wow" : "happy")}<div class="grow"><h1>Namaste, ${esc(s.name.split(" ")[0])}!</h1><p class="muted">${hello}</p></div></div>
          <div class="row"><span class="pill">🪙 ${s.coins}</span><span class="pill">🔥 ${s.streak} day${s.streak === 1 ? "" : "s"}</span><span class="pill">⭐ Level ${lvl}</span></div>
          <p class="small muted">${250 - (s.xp % 250)} XP to level ${lvl + 1}</p>${ui.bar((s.xp % 250) / 250)}</div>
        <button class="sun big" data-daily>🎯 Today's Mission · ${s.today.n >= 10 ? "play again" : "10 questions"}</button>
        ${hw.map((h) => `<div class="card"><div class="row"><h3 class="grow">📚 ${esc(h.title)}</h3><button class="primary" data-hw="${h.id}">Do it</button></div>${ui.bar(h.done / h.total, "good")}<p class="small muted">${h.done} of ${h.total} done${h.due ? " · due " + esc(h.due) : ""}</p></div>`).join("")}
        <h2>🎮 Game zone</h2>
        <div class="grid">
          <button class="tile" data-sprint><div class="icon">🚀</div><b>Rocket Sprint</b><div class="small muted">60 seconds. How many can you solve?</div></button>
          <button class="tile" data-memory><div class="icon">🃏</div><b>Memory Match</b><div class="small muted">Find the matching pairs</div></button>
          <button class="tile" data-me><div class="icon">${esc(s.avatar)}</div><b>My Room</b><div class="small muted">Badges, avatars and progress</div></button>
        </div>
        <h2>🗺️ Your Yatra · Class ${c.grade} ${esc(c.board)}</h2>
        <div class="path">${ch.map((x, i) => { const p = chapterProgress(x); return `<button class="tile card island" data-ch="${i}"><div class="row"><span class="num">${GY.skills[x.skills[0]]?.icon || "📘"}</span><div class="grow"><b>${i + 1}. ${esc(x.title)}</b>${ui.bar(p, p >= 0.75 ? "good" : "")}</div><span aria-hidden="true">${p >= 0.99 ? "🏆" : p > 0 ? "🚶" : "›"}</span></div></button>`; }).join("")}</div>
        <div class="card"><h3>🤝 Class team goal this week</h3>${ui.bar(state.classGoal.have / state.classGoal.want, "good")}<p class="small muted">${state.classGoal.have} of ${state.classGoal.want} correct answers, together</p>
        ${state.leaders.length ? `<h3>🌟 Stars of the week</h3>${state.leaders.map((l, i) => `<div class="row between"><span>${["🥇", "🥈", "🥉", "4.", "5."][i]} ${esc(l.avatar)} ${esc(l.name)}${l.me ? " (you)" : ""}</span><b>${l.xp} XP</b></div>`).join("")}` : ""}</div>
        <p class="center"><button class="link" data-out>Sign out</button></p>`,
        {
          "[data-daily]": () => S.play({ title: "Today's Mission", skills: dailySkills(), count: 10 }),
          "[data-hw]": (el) => {
            const h = state.homework.find((h) => h.id === el.dataset.hw);
            const left = h.skills.flatMap((id) => Array(Math.max(0, h.target - (h.perSkill[id] || 0))).fill(id)).filter((id) => GY.skills[id]);
            if (left.length) S.play({ title: h.title, skills: left, count: Math.min(10, left.length) });
          },
          "[data-sprint]": () => GY.games.sprint(state),
          "[data-memory]": () => GY.games.memory(),
          "[data-me]": () => S.room(),
          "[data-ch]": (el) => S.chapter(+el.dataset.ch),
          "[data-out]": () => { GY.client.signOut(); GY.go.welcome(); },
        }
      );
    },

    async chapter(i) {
      await load();
      const ch = syllabus()[i];
      ui.show(
        `${topbar("Map", esc(ch.title))}
        ${ch.skills.filter((id) => GY.skills[id]).map((id) => { const d = GY.skills[id], k = stat(id); return `<div class="card"><div class="row"><span class="icon">${d.icon}</span><div class="grow"><h3>${esc(d.title)}</h3>${ui.stars(k?.m, k?.n)} <span class="small muted">${k ? (k.mastered ? "Mastered!" : `Level ${k.level}`) : "Not started"}</span></div></div><div class="row"><button data-learn="${id}">📖 Learn</button><button class="primary grow" data-practise="${id}">▶ Practise</button></div></div>`; }).join("")}
        <button class="sun big" data-boss>⚔️ Boss Battle</button>`,
        {
          "[data-back]": () => S.home(),
          "[data-learn]": (el) => S.learn(el.dataset.learn, i),
          "[data-practise]": (el) => S.play({ title: GY.skills[el.dataset.practise].title, skills: [el.dataset.practise], count: 8, chapter: i }),
          "[data-boss]": () => GY.games.boss(ch, i, state),
        }
      );
    },

    learn(id, chapter) {
      const d = GY.skills[id], l = d.learn;
      let step = 0;
      const draw = () => {
        ui.show(
          `${topbar("Back", `${d.icon} ${esc(d.title)}`)}
          <div class="card"><div class="row">${ui.mascot()}<p class="grow"><b>${l.idea}</b></p></div><button data-say>🔊 Read aloud</button></div>
          ${l.steps.slice(0, step).map((s, n) => `<div class="card row"><span class="pill">${n + 1}</span><span class="grow">${s}</span></div>`).join("")}
          ${step < l.steps.length ? `<button class="primary big" data-next>Show step ${step + 1}</button>`
            : `<div class="card"><h3>✏️ Example</h3><p>${l.example.q}</p><p class="hint">${l.example.a}</p></div><button class="sun big" data-try>Now you try! ▶</button>`}`,
          {
            "[data-back]": () => S.chapter(chapter),
            "[data-say]": () => ui.speak([l.idea, ...l.steps.slice(0, step), step === l.steps.length ? l.example.q + ". " + l.example.a : ""].join(". ")),
            "[data-next]": () => { step++; draw(); window.scrollTo(0, document.body.scrollHeight); },
            "[data-try]": () => S.play({ title: d.title, skills: [id], count: 8, chapter }),
          }
        );
      };
      draw();
    },

    /** A round of questions. */
    play({ title, skills, count, chapter }) {
      let n = 0, right = 0, combo = 0, xp = 0, coins = 0;
      const badges = [];
      const order = Array.from({ length: count }, (_, i) => skills[i % skills.length]);
      const exit = () => (chapter === undefined ? S.home() : S.chapter(chapter));

      const next = () => {
        if (n === count) return summary();
        const skill = order[n], level = stat(skill)?.level || 1, seed = newSeed();
        const q = GY.skills[skill].gen(GY.rng(seed), level);
        const started = Date.now();
        let hinted = false;
        ui.show(
          `<div class="row between"><button data-quit aria-label="Close">✕</button><div class="grow">${ui.bar(n / count)}</div><span class="pill">${combo >= 2 ? "🔥 " + combo : "🪙 " + state.student.coins}</span></div>
          <p class="small muted center">${esc(title)} · ${esc(GY.skills[skill].title)} · ${["Easy", "Medium", "Hard"][level - 1]}</p>
          <div class="card"><div id="q"></div></div>
          <div class="row between"><button data-hint>💡 Hint</button><button data-say>🔊 Read</button></div>
          <div id="below" aria-live="polite"></div>`,
          {
            "[data-quit]": () => exit(),
            "[data-hint]": (el) => { hinted = true; el.disabled = true; ui.app.querySelector("#below").innerHTML = `<div class="hint">💡 ${q.hint}</div>`; },
            "[data-say]": () => ui.speak(q.prompt),
          }
        );
        let mark;
        const below = ui.app.querySelector("#below");
        const answer = async (given) => {
          const res = await ui.attempt(() => api("submit", { skill, level, seed, given, hinted, ms: Date.now() - started }));
          if (!res) { if (below.isConnected) mark = GY.renderQuestion(ui.app.querySelector("#q"), q, answer); return; }
          if (!below.isConnected) return;
          n++; xp += res.xp; coins += res.coins; badges.push(...res.badges);
          state.student.coins += res.coins;
          state.student.skills[skill] = { ...stat(skill), n: (stat(skill)?.n || 0) + 1, m: res.mastery, level: res.level, mastered: res.mastered };
          if (res.correct) { right++; combo++; } else combo = 0;
          mark(res.correct, given);
          ui.sound(res.correct ? "ok" : "no");
          res.badges.forEach((b) => ui.toast(`${b.icon} New badge: ${b.title}!`));
          ui.app.querySelector("[data-hint]").disabled = true;
          const praise = ["Shabash!", "Brilliant!", "Superb!", "You got it!", "Fantastic!"][n % 5];
          below.innerHTML = `<div class="feedback ${res.correct ? "ok" : "no"}"><div class="row">${ui.mascot(res.correct ? "wow" : "sad")}<div class="grow"><h3>${res.correct ? `${praise} +${res.xp} XP` : esc(res.note || "Not quite. Let’s see why.")}</h3>${res.correct ? "" : `<p>Answer: <b>${GY.answerText(q)}</b></p><p>${q.explain}</p>`}</div></div><button class="primary big" data-next>${n === count ? "See results" : "Next"} →</button></div>`;
          const btn = below.querySelector("[data-next]");
          btn.addEventListener("click", next);
          btn.focus({ preventScroll: true });
          below.scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
        mark = GY.renderQuestion(ui.app.querySelector("#q"), q, answer);
      };

      const summary = () => {
        const stars = right >= count * 0.9 ? 3 : right >= count * 0.6 ? 2 : right >= count * 0.3 ? 1 : 0;
        if (stars >= 2) { ui.confetti(); ui.sound("win"); }
        ui.show(
          `<div class="card center">${ui.mascot(stars >= 2 ? "wow" : "happy")}<h1>${["Every try makes you stronger!", "Good effort!", "Great work!", "Outstanding!"][stars]}</h1>
          <p class="stars" style="font-size:2.4rem">${"★".repeat(stars)}<span class="off">${"★".repeat(3 - stars)}</span></p>
          <p><b>${right} of ${count}</b> correct · +${xp} XP · +${coins} coins</p>
          ${badges.map((b) => `<p>${b.icon} New badge: <b>${esc(b.title)}</b></p>`).join("")}</div>
          <button class="primary big" data-again>Play again</button><p></p><button class="big" data-done>Done</button>`,
          { "[data-again]": () => S.play({ title, skills, count, chapter }), "[data-done]": () => exit() }
        );
      };
      next();
    },

    async room() {
      await load();
      const s = state.student;
      const mastered = Object.values(s.skills).filter((k) => k.mastered).length;
      const items = [...state.starters.map((id) => ({ id, cost: 0 })), ...state.shop];
      ui.show(
        `${topbar("Map", "My Room")}
        <div class="card row"><span class="avatar">${esc(s.avatar)}</span><div class="grow"><h3>${esc(s.name)}</h3><p class="small muted">${esc(state.class.name)} · Roll ${esc(s.roll)}</p></div></div>
        <div class="tiles"><div class="card"><span class="small muted">Questions solved</span><b>${s.total}</b></div><div class="card"><span class="small muted">Correct</span><b>${s.total ? Math.round((s.right / s.total) * 100) : 0}%</b></div><div class="card"><span class="small muted">Skills mastered</span><b>${mastered}</b></div></div>
        <h2>Badges</h2><div class="grid">${state.badges.map((b) => { const got = s.badges.includes(b.id); return `<div class="card center" style="opacity:${got ? 1 : 0.45}"><div class="icon">${got ? b.icon : "🔒"}</div><b>${esc(b.title)}</b><div class="small muted">${esc(b.desc)}</div></div>`; }).join("")}</div>
        <h2>Avatars</h2><div class="row">${items.map((it) => { const have = !it.cost || s.owned.includes(it.id); return `<button data-av="${it.id}" class="${s.avatar === it.id ? "right" : ""}" ${!have && s.coins < it.cost ? "disabled" : ""}><span class="icon">${it.id}</span><div class="small">${have ? (s.avatar === it.id ? "Using" : "Use") : "🪙 " + it.cost}</div></button>`; }).join("")}</div>
        <h2>Settings</h2><button data-sound>${ui.soundOn() ? "🔊 Sound on" : "🔇 Sound off"}</button>`,
        {
          "[data-back]": () => S.home(),
          "[data-av]": (el) => ui.attempt(async () => { await api("avatar", { avatar: el.dataset.av }); await S.room(); }),
          "[data-sound]": () => { GY.store.set("gy_sound", ui.soundOn() ? "off" : "on"); S.room(); },
        }
      );
    },
  });
  GY.newSeed = newSeed;
})();
