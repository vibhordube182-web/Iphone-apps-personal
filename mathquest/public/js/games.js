(function () {
  const GY = window.GY, ui = GY.ui, esc = ui.esc;
  const api = (n, a) => GY.client.call(n, a);
  const quick = (q) => q.type === "mcq" || q.type === "num";

  /** Draw a question from one of the skills, preferring tap/type questions for timed games. */
  function draw(skills, levelOf) {
    for (let tries = 0; tries < 60; tries++) {
      const skill = skills[Math.floor(Math.random() * skills.length)], level = levelOf(skill), seed = GY.newSeed();
      const q = GY.skills[skill].gen(GY.rng(seed), level);
      if (quick(q) || tries > 40) return { skill, level, seed, q };
    }
  }

  /** Shared loop for the two answering games. `after(correct)` returns false to stop. */
  function loop(host, skills, levelOf, after, pause) {
    const turn = () => {
      if (!host.isConnected) return;
      const { skill, level, seed, q } = draw(skills, levelOf), started = Date.now();
      let mark;
      const answer = async (given) => {
        const res = await ui.attempt(() => api("submit", { skill, level, seed, given, ms: Date.now() - started }));
        if (!host.isConnected) return;
        if (!res) return setTimeout(turn, 800);
        mark(res.correct, given); ui.sound(res.correct ? "ok" : "no");
        if (!res.correct) ui.toast("Answer: " + GY.answerText(q).replace(/<[^>]*>/g, " "));
        if (after(res.correct) !== false) setTimeout(turn, res.correct ? 500 : pause);
      };
      mark = GY.renderQuestion(host, q, answer);
    };
    turn();
  }

  GY.games = {
    sprint(state) {
      const all = GY.skillsFor(state.class.board, state.class.grade).filter((id) => GY.skills[id]);
      const tried = all.filter((id) => state.student.skills[id]);
      const skills = tried.length >= 3 ? tried : all.slice(0, 6);
      let score = 0, left = 60;
      ui.show(`<div class="row between"><button data-quit aria-label="Close">✕</button><span class="pill">⏱️ <span id="time">60</span>s</span><span class="pill">🚀 <span id="score">0</span></span></div><div class="card"><div id="q"></div></div>`, { "[data-quit]": () => GY.student.home() });
      const host = ui.app.querySelector("#q");
      const timer = setInterval(() => {
        left--;
        ui.app.querySelector("#time").textContent = left;
        if (left > 0) return;
        const best = Math.max(score, +GY.store.get("gy_best") || 0);
        GY.store.set("gy_best", best);
        ui.confetti(); ui.sound("win");
        ui.show(`<div class="card center">${ui.mascot("wow")}<h1>Time's up!</h1><p style="font-size:2rem">🚀 <b>${score}</b> correct</p><p class="muted">Best on this device: ${best}</p></div><button class="primary big" data-again>Fly again</button><p></p><button class="big" data-done>Done</button>`,
          { "[data-again]": () => GY.games.sprint(state), "[data-done]": () => GY.student.home() });
      }, 1000);
      ui.onLeave(() => clearInterval(timer));
      loop(host, skills, () => 1, (ok) => { if (ok) ui.app.querySelector("#score").textContent = ++score; }, 1400);
    },

    boss(chapter, index, state) {
      const skills = chapter.skills.filter((id) => GY.skills[id]);
      const boss = ["👾", "🐲", "👹", "🦖", "🐙", "🤖"][index % 6], HP = 8;
      let hp = HP, lives = 3;
      ui.show(`<div class="row between"><button data-quit aria-label="Close">✕</button><span class="pill" id="lives">❤️❤️❤️</span></div>
        <div class="monster" id="boss">${boss}</div><div id="hp">${ui.bar(1)}</div><p class="center small muted">Boss of “${esc(chapter.title)}”. Every correct answer is a hit!</p><div class="card"><div id="q"></div></div>`,
        { "[data-quit]": () => GY.student.chapter(index) });
      const end = async (won) => {
        let extra = "";
        if (won) { const r = await ui.attempt(() => api("bossWin")); if (r) extra = `<p>+${r.coins} bonus coins</p>${r.badges.map((b) => `<p>${b.icon} New badge: <b>${esc(b.title)}</b></p>`).join("")}`; ui.confetti(); ui.sound("win"); }
        ui.show(`<div class="card center"><div class="monster">${won ? "🏆" : boss}</div><h1>${won ? "You beat the boss!" : "The boss got away…"}</h1>${won ? extra : "<p>Practise a little more, then challenge it again.</p>"}</div><button class="primary big" data-again>Battle again</button><p></p><button class="big" data-done>Back to chapter</button>`,
          { "[data-again]": () => GY.games.boss(chapter, index, state), "[data-done]": () => GY.student.chapter(index) });
      };
      loop(ui.app.querySelector("#q"), skills, (id) => state.student.skills[id]?.level || 1, (ok) => {
        if (ok) {
          hp--;
          ui.app.querySelector("#hp").innerHTML = ui.bar(hp / HP);
          const m = ui.app.querySelector("#boss"); m.classList.remove("hit"); void m.offsetWidth; m.classList.add("hit");
        } else { lives--; ui.app.querySelector("#lives").textContent = "❤️".repeat(lives) + "🤍".repeat(3 - lives); }
        if (!hp || !lives) { setTimeout(() => ui.app.querySelector("#boss") && end(!hp), 900); return false; }
      }, 2600);
    },

    memory() {
      const f = GY.math.frac;
      const SETS = {
        "Times tables": () => { const seen = new Set(), out = []; while (out.length < 6) { const a = 3 + Math.floor(Math.random() * 10), b = 3 + Math.floor(Math.random() * 10); if (!seen.has(a * b)) { seen.add(a * b); out.push([`${a} × ${b}`, String(a * b)]); } } return out; },
        "Fractions & decimals": () => [[f(1, 2), "0.5"], [f(1, 4), "0.25"], [f(3, 4), "0.75"], [f(1, 5), "0.2"], [f(2, 5), "0.4"], [f(1, 10), "0.1"], [f(1, 8), "0.125"], [f(3, 5), "0.6"]],
        "Percentages": () => [["50%", f(1, 2)], ["25%", f(1, 4)], ["75%", f(3, 4)], ["20%", f(1, 5)], ["10%", f(1, 10)], ["40%", f(2, 5)], ["5%", f(1, 20)], ["60%", f(3, 5)]],
        "Squares": () => [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 15].map((n) => [`${n}²`, String(n * n)]),
      };
      ui.show(`<button data-back>← Home</button><h1>🃏 Memory Match</h1><div class="grid">${Object.keys(SETS).map((k) => `<button class="tile" data-set="${esc(k)}"><b>${esc(k)}</b></button>`).join("")}</div>`,
        { "[data-back]": () => GY.student.home(), "[data-set]": (el) => start(el.dataset.set) });
      function start(name) {
        const pairs = SETS[name]().sort(() => Math.random() - 0.5).slice(0, 6);
        const cards = pairs.flatMap((p, i) => p.map((face) => ({ face, i }))).sort(() => Math.random() - 0.5);
        let open = [], done = 0, moves = 0;
        ui.show(`<div class="row between"><button data-back>← Games</button><span class="pill">Moves <span id="moves">0</span></span></div><h2>${esc(name)}</h2><div class="memory">${cards.map((_, i) => `<button data-card="${i}" aria-label="Hidden card">❓</button>`).join("")}</div><div id="end"></div>`, {
          "[data-back]": () => GY.games.memory(),
          "[data-card]": (el) => {
            const c = cards[+el.dataset.card];
            if (open.length === 2 || el.classList.contains("done") || open.some((o) => o.el === el)) return;
            el.innerHTML = c.face; el.removeAttribute("aria-label"); open.push({ el, c });
            if (open.length < 2) return ui.sound("tap");
            ui.app.querySelector("#moves").textContent = ++moves;
            if (open[0].c.i === open[1].c.i) {
              open.forEach((o) => o.el.classList.add("done")); open = []; ui.sound("ok");
              if (++done === pairs.length) {
                ui.confetti(); ui.sound("win");
                ui.app.querySelector("#end").innerHTML = `<div class="card center"><h2>All matched in ${moves} moves!</h2><button class="primary" data-again>Play again</button></div>`;
                ui.wire(ui.app.querySelector("#end"), { "[data-again]": () => start(name) });
              }
            } else setTimeout(() => { open.forEach((o) => { o.el.textContent = "❓"; o.el.setAttribute("aria-label", "Hidden card"); }); open = []; }, 900);
          },
        });
      }
    },
  };
})();
