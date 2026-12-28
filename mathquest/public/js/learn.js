/* The heart of the app: Why → Think → Play → Because → Practise, and real-life missions. */
(function () {
  const GY = window.GY, ui = GY.ui, esc = ui.esc;
  const api = (n, a) => GY.client.call(n, a);
  const STAGES = [["why", "Why?"], ["think", "You decide"], ["play", "Play"], ["because", "Reason"], ["ready", "Go"]];

  /** A one-off choice with explanation. No score pressure: a wrong pick can be tried again. */
  function choice(host, t, done) {
    let tries = 0;
    host.innerHTML = `<p class="prompt">${t.q}</p><div class="options one">${t.options.map((o, i) => `<button data-i="${i}">${o}</button>`).join("")}</div><div aria-live="polite"></div>`;
    const out = host.lastElementChild;
    host.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => {
      const ok = +b.dataset.i === t.answer;
      tries++;
      b.classList.add(ok ? "right" : "wrong");
      ui.sound(ok ? "ok" : "no");
      if (!ok) { b.disabled = true; out.innerHTML = `<div class="hint">Hmm, think about it once more. 🤔</div>`; return; }
      host.querySelectorAll("[data-i]").forEach((x) => (x.disabled = true));
      out.innerHTML = `<div class="feedback ok"><b>${tries === 1 ? "Yes! Good thinking." : "Got it."}</b><p>${t.explain}</p></div>`;
      done(tries === 1);
    }));
  }

  GY.learn = {
    /** ctx: {back(), practise()} */
    lesson(id, ctx) {
      const d = GY.skills[id], l = GY.lessons[id];
      if (!l) return ctx.practise();
      let at = 0, rewarded = false;
      const draw = () => {
        const [stage] = STAGES[at];
        const body = {
          why: () => `<div class="story strand-${GY.tone(d)}"><span class="story-icon">${d.icon}</span><h1>${l.why.hook}</h1></div>
            <div class="card lead"><p>${l.why.story}</p></div>
            <h2>Who uses this?</h2><div class="uses">${l.why.uses.map((u) => `<div class="card use"><span class="icon">${u.icon}</span><div><b>${u.who}</b><p>${u.how}</p></div></div>`).join("")}</div>
            <div class="card calc"><h3>🧮 “But I have a calculator!”</h3><p>${l.why.calculator}</p></div>`,
          think: () => `<h1>Your turn to decide</h1><p class="muted">A calculator can’t pick for you.</p><div class="card" id="think"></div>`,
          play: () => `<h1>Play with it</h1><div class="card lab" id="lab"></div><div class="card"><h3>🔭 Can you discover this?</h3>${l.lab.tryThis.map((t, i) => `<label class="check" for="try${i}"><input type="checkbox" id="try${i}"><span>${t}</span></label>`).join("")}</div>`,
          because: () => `<h1>${l.because.title}</h1>${l.because.visual ? `<div class="card">${l.because.visual}</div>` : ""}
            <ol class="steps">${l.because.points.map((p) => `<li class="card">${p}</li>`).join("")}</ol>
            <div class="card"><h3>✏️ Worked example</h3><p>${d.learn.example.q}</p><p class="hint">${d.learn.example.a}</p></div>`,
          ready: () => `<div class="card center">${ui.mascot("wow")}<h1>Now you know why.</h1><p class="lead">${d.learn.idea}</p><ul class="recap">${d.learn.steps.map((s) => `<li>${s}</li>`).join("")}</ul><p id="reward" class="pill" hidden></p></div>
            <button class="sun big" data-practise>Try it yourself →</button>`,
        }[stage]();
        ui.show(
          `<div class="row between"><button data-back>← Back</button><button data-say aria-label="Read this page aloud">🔊 Read</button></div>
          <nav class="rail" aria-label="Lesson steps">${STAGES.map(([, n], i) => `<button data-go="${i}" class="${i === at ? "now" : i < at ? "done" : ""}" ${i > at ? "disabled" : ""} ${i === at ? 'aria-current="step"' : ""}><i></i><span>${n}</span></button>`).join("")}</nav>
          <p class="eyebrow">${esc(d.title)}</p>${body}
          ${stage !== "ready" ? `<button class="primary big" data-next>${["Let me decide →", "Now let me play →", "But why does it work? →", "I get it →"][at]}</button>` : ""}`,
          {
            "[data-back]": () => (at ? (at--, draw()) : ctx.back()),
            "[data-go]": (el) => { at = +el.dataset.go; draw(); },
            "[data-next]": () => { at++; draw(); },
            "[data-say]": () => ui.speak([...ui.app.querySelectorAll("h1, h2, h3, p, li, .check span, .use b")].map((e) => e.innerHTML).join(". ")),
            "[data-practise]": () => ctx.practise(),
          }
        );
        if (stage === "think") choice(ui.app.querySelector("#think"), l.think, () => {});
        if (stage === "play") GY.renderLab(ui.app.querySelector("#lab"), l.lab);
        if (stage === "ready" && !rewarded) {
          rewarded = true;
          ui.attempt(() => api("lessonDone", { skill: id })).then((r) => {
            const el = ui.app.querySelector("#reward");
            if (r && r.xp && el) { el.hidden = false; el.textContent = `+${r.xp} XP · +${r.coins} coins for exploring`; ui.confetti(); ui.sound("win"); }
            r?.badges.forEach((b) => ui.toast(`${b.icon} New badge: ${b.title}!`));
          });
        }
      };
      draw();
    },

    missions(state, back) {
      const list = Object.values(GY.missions).filter((m) => m.grades.includes(state.class.grade));
      ui.show(
        `<button data-back>← Home</button><h1>Real-life missions</h1><p class="muted">No marks here. Use maths to get something done.</p>
        <div class="grid">${list.map((m) => `<button class="tile mission" data-m="${m.id}"><span class="story-icon">${m.icon}</span><b>${m.title}</b><span class="small muted">${m.blurb}</span><span class="pill">${m.id in state.student.missions ? `Done · ${state.student.missions[m.id]}/${m.scenes.length}` : "New"}</span></button>`).join("")}</div>`,
        { "[data-back]": back, "[data-m]": (el) => GY.learn.mission(GY.missions[el.dataset.m], () => GY.student.missions()) }
      );
    },

    mission(m, back) {
      let i = 0, right = 0;
      const draw = () => {
        const s = m.scenes[i];
        ui.show(
          `<div class="row between"><button data-back aria-label="Leave mission">✕</button><div class="grow">${ui.bar(i / m.scenes.length, "good")}</div><span class="pill">${m.icon} ${i + 1}/${m.scenes.length}</span></div>
          <p class="eyebrow">${m.title}</p><div class="card lead"><p>${s.text}</p>${s.visual || ""}</div><div class="card" id="q"></div><div id="next"></div>`,
          { "[data-back]": back }
        );
        choice(ui.app.querySelector("#q"), s, (first) => {
          if (first) right++;
          const host = ui.app.querySelector("#next");
          host.innerHTML = `<button class="primary big">${i + 1 < m.scenes.length ? "What happens next? →" : "Finish mission →"}</button>`;
          host.firstChild.addEventListener("click", () => { i++; i < m.scenes.length ? draw() : end(); });
          host.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
      };
      const end = async () => {
        const r = await ui.attempt(() => api("missionDone", { mission: m.id, right }));
        ui.confetti(); ui.sound("win");
        ui.show(
          `<div class="card center"><div class="monster">${m.icon}</div><h1>Mission complete!</h1><p>You got ${right} of ${m.scenes.length} decisions right first time.</p>${r && r.xp ? `<p class="pill">+${r.xp} XP · +${r.coins} coins</p>` : ""}${(r?.badges || []).map((b) => `<p>${b.icon} New badge: <b>${esc(b.title)}</b></p>`).join("")}</div>
          <button class="primary big" data-done>More missions</button>`,
          { "[data-done]": back }
        );
      };
      draw();
    },
  };

  /** Colour family for a skill. */
  GY.tone = (d) => ({ Geometry: "geo", Algebra: "alg", Data: "data", Measurement: "meas", Numbers: "num", "Number System": "num" })[d?.strand] || "frac";
})();
