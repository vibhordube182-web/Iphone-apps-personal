(function () {
  const GY = window.GY, ui = GY.ui, esc = ui.esc;
  const api = (n, a) => GY.client.call(n, a);
  const title = (id) => GY.skills[id]?.title || id;
  const pct = (x) => (x == null ? "–" : Math.round(x * 100) + "%");
  const BANDS = { weak: ["✕", "Needs help"], mid: ["~", "Getting there"], strong: ["✓", "Strong"], new: ["…", "Just started"], none: ["", "Not tried"] };
  const legend = () => `<p class="row small">${["weak", "mid", "strong", "new"].map((b) => `<span class="key b-${b}">${BANDS[b][0]} ${BANDS[b][1]}</span>`).join("")}</p>`;
  const names = (list, n = 6) => list.slice(0, n).map((s) => `<button class="link" data-student="${s.id}">${esc(s.name)}</button>`).join(" ") + (list.length > n ? ` <span class="muted">+${list.length - n} more</span>` : "");
  const day = (d) => new Date(d + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
  const activity = (rows, key, what) => { const max = Math.max(1, ...rows.map((r) => r[key])); return `<div class="cols" role="img" aria-label="${what} for the last 14 days">${rows.map((r) => `<div style="height:${(r[key] / max) * 100}%" title="${day(r.day)}: ${r[key]} ${what}"></div>`).join("")}</div><div class="row between small muted"><span>${day(rows[0].day)}</span><span>most: ${max}</span><span>Today</span></div>`; };

  let report = null, tab = "Focus";

  function csv(r) {
    const cell = (v) => { let s = String(v ?? ""); if (/^[=+\-@\t]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
    const ids = r.skills.map((s) => s.id);
    const head = ["Roll", "Name", "Questions", "Accuracy %", "Minutes this week", "Skills mastered", "Whys explored", "Flags", ...ids.map((i) => title(i) + " (mastery %)")];
    const rows = r.students.map((s) => [s.roll, s.name, s.total, s.accuracy == null ? "" : Math.round(s.accuracy * 100), s.weekMin, s.mastered, s.learned.length, s.flags.join("; "), ...ids.map((i) => (s.skills[i] ? Math.round(s.skills[i].m * 100) : ""))]);
    return [head, ...rows].map((l) => l.map(cell).join(",")).join("\r\n");
  }

  const views = {
    Focus(r) {
      const focus = r.skills.filter((s) => s.tried >= 1 && s.weak.length).sort((a, b) => b.weak.length / b.tried - a.weak.length / a.tried || b.weak.length - a.weak.length).filter((s) => s.weak.length >= 2 || s.tried < 4).slice(0, 5);
      const flagged = r.students.filter((s) => s.flags.length).sort((a, b) => b.flags.length - a.flags.length);
      return `<h2>Where to teach again</h2>
        ${focus.length ? focus.map((s) => `<div class="card"><div class="row between"><h3>${esc(title(s.id))}</h3><span><b>${s.weak.length} of ${s.tried}</b> need help</span></div>
          <div class="stack" role="img" aria-label="${s.weak.length} need help, ${s.mid.length} getting there, ${s.strong} strong">${[["weak", s.weak.length, "bad"], ["mid", s.mid.length, "warn"], ["strong", s.strong, "good"]].filter((x) => x[1]).map(([, n, c]) => `<i style="flex:${n};background:var(--${c})" title="${n}"></i>`).join("")}</div>
          <p class="small">Need help: ${names(s.weak)}</p>
          ${(() => { const unread = s.weak.filter((w) => !r.students.find((x) => x.id === w.id).learned.includes(s.id)).length; return GY.lessons[s.id] ? `<p class="small muted">${unread ? `🔍 ${unread} of them have not opened the “why” lesson yet.` : "🔍 All of them have opened the “why” lesson, so try explaining it a different way in class."}</p>` : ""; })()}<button data-assign="${s.id}">📚 Set homework on this</button></div>`).join("") : `<div class="card muted">No class-wide weak spots yet. They appear once students have practised.</div>`}
        <h2>Common mistakes</h2>
        ${r.misconceptions.slice(0, 8).map((m) => `<div class="card"><h3>${esc(GY.tags[m.tag] || m.tag)}</h3><p class="small muted">${esc(title(m.skill))} · ${m.students.length} student${m.students.length > 1 ? "s" : ""} · ${m.times} times in the last 30 days</p><p class="small">${names(m.students)}</p></div>`).join("") || `<div class="card muted">No repeated mistakes yet.</div>`}
        <h2>Students who need attention</h2>
        <div class="card">${flagged.map((s) => `<div class="row between"><button class="link" data-student="${s.id}">${esc(s.avatar)} ${esc(s.name)}</button><span class="small grow" style="text-align:right">${esc(s.flags.join(" · "))}</span></div>`).join("") || '<p class="muted">Nobody right now.</p>'}</div>`;
    },
    Heatmap(r) {
      const cols = r.skills.filter((s) => r.students.some((x) => x.skills[s.id]));
      if (!cols.length) return `<div class="card muted">No practice yet.</div>`;
      return `<h2>Every student, every skill</h2>${legend()}<div class="card scroll"><table class="heat"><thead><tr><th class="who">Student</th>${cols.map((s) => `<th class="col" scope="col"><span>${esc(title(s.id))}</span></th>`).join("")}</tr></thead><tbody>
        ${r.students.map((s) => `<tr><th class="who" scope="row"><button class="link" data-student="${s.id}">${esc(s.roll)}. ${esc(s.name)}</button></th>${cols.map((c) => { const k = s.skills[c.id]; return k ? `<td class="b-${k.band}" title="${esc(s.name)} · ${esc(title(c.id))}: ${pct(k.m)} mastery, ${k.n} questions (${BANDS[k.band][1]})">${k.band === "new" ? "…" : Math.round(k.m * 100)}</td>` : `<td title="Not tried" style="background:transparent">·</td>`; }).join("")}</tr>`).join("")}
        </tbody></table></div><p class="small muted">Numbers are mastery out of 100. It weighs recent answers more, and harder questions count for more.</p>`;
    },
    Students(r) {
      return `<h2>Students</h2><div class="card scroll"><table><thead><tr><th>Roll</th><th>Name</th><th>This week</th><th>Accuracy</th><th>Mastered</th><th>Whys explored</th><th>Weak skills</th></tr></thead><tbody>
        ${r.students.map((s) => `<tr><td>${esc(s.roll)}</td><td><button class="link" data-student="${s.id}">${esc(s.name)}</button></td><td>${s.weekN} qs · ${s.weekMin} min</td><td>${pct(s.weekAcc)}</td><td>${s.mastered}</td><td>${s.learned.length}</td><td class="small">${esc(s.weak.map(title).join(", ") || "–")}</td></tr>`).join("") || `<tr><td colspan="7" class="muted">No students yet. Share the class code.</td></tr>`}
        </tbody></table></div><button data-csv>⬇️ Export to Excel (CSV)</button><div id="csv"></div>`;
    },
    Homework(r) {
      const weakest = new Set(r.skills.filter((s) => s.weak.length >= 2).map((s) => s.id));
      return `<h2>Set homework</h2><form class="card" data-new>
          <label for="hwt">Title</label><input id="hwt" maxlength="60" placeholder="e.g. Integers practice">
          <div class="row"><div class="grow"><label for="hwn">Correct answers needed per skill</label><input id="hwn" type="number" min="1" max="30" value="5"></div><div class="grow"><label for="hwd">Due date (optional)</label><input id="hwd" type="date"></div></div>
          <label>Skills (★ = many students need help)</label><div class="grid">${GY.syllabus[r.class.board][r.class.grade].map((ch) => `<div><b class="small">${esc(ch.title)}</b>${ch.skills.filter((id) => GY.skills[id]).map((id) => `<label class="check"><input type="checkbox" name="sk" value="${id}">${esc(title(id))}${weakest.has(id) ? " ★" : ""}</label>`).join("")}</div>`).join("")}</div>
          <button class="primary">Send to class</button></form>
        ${r.assignments.map((a) => { const done = a.progress.filter((p) => p.done >= p.total), not = a.progress.filter((p) => p.done < p.total); return `<div class="card"><div class="row between"><h3>${esc(a.title)}</h3><button data-del="${a.id}">Delete</button></div><p class="small muted">${esc(a.skills.map(title).join(", "))}${a.due ? " · due " + esc(a.due) : ""}</p>${ui.bar(done.length / (a.progress.length || 1), "good")}<p><b>${done.length}</b> of ${a.progress.length} finished</p>${not.length ? `<p class="small">Still to finish: ${names(not, 10)}</p>` : ""}</div>`; }).join("")}`;
    },
  };

  const T = (GY.teacher = {
    async home() {
      const data = await ui.attempt(() => api("classes"));
      if (!data) return;
      ui.show(
        `<div class="teach-head row between"><div><p class="eyebrow">Kyun? for teachers</p><h1>Welcome, ${esc(data.name)}</h1></div><button data-out>Sign out</button></div>
        <div class="grid">${data.classes.map((c) => `<button class="tile" data-class="${c.code}"><b>${esc(c.name)}</b><div class="small muted">Class ${c.grade} · ${c.board} · ${c.students} students</div><div class="small">Code: <b>${c.code}</b></div></button>`).join("")}</div>
        <form class="card" data-new><h3>Create a class</h3><label for="cn">Class name</label><input id="cn" placeholder="e.g. 6 – A" required maxlength="40">
          <div class="row"><div class="grow"><label for="cb">Board</label><select id="cb"><option>CBSE</option><option>ICSE</option></select></div><div class="grow"><label for="cg">Class</label><select id="cg">${[5, 6, 7, 8].map((g) => `<option>${g}</option>`).join("")}</select></div></div>
          <p></p><button class="primary">Create class</button></form>`,
        {
          "[data-out]": () => { GY.client.signOut(); GY.go.welcome(); },
          "[data-class]": (el) => { tab = "Focus"; T.open(el.dataset.class); },
          "form[data-new]": (f) => ui.attempt(async () => { const { code } = await api("createClass", { name: f.querySelector("#cn").value, board: f.querySelector("#cb").value, grade: f.querySelector("#cg").value }); tab = "Focus"; await T.open(code); }),
        },
        { wide: true }
      );
    },

    async open(code) {
      const r = await ui.attempt(() => api("classReport", { code }));
      if (r) { report = r; T.render(); }
    },

    render(preset) {
      const r = report, active = r.students.filter((s) => s.weekN > 0);
      const acc = active.length ? active.reduce((t, s) => t + s.weekAcc, 0) / active.length : null;
      ui.show(
        `<div class="row between"><button data-back>← Classes</button><button data-refresh>↻ Refresh</button></div>
        <div class="teach-head row between"><div><p class="eyebrow">Class ${r.class.grade} · ${r.class.board}</p><h1>${esc(r.class.name)}</h1></div><p class="join">Join code<br><span class="code">${r.class.code}</span></p></div>
        <div class="tiles"><div class="card"><span class="small muted">Students</span><b>${r.students.length}</b></div><div class="card"><span class="small muted">Practised this week</span><b>${active.length}</b></div><div class="card"><span class="small muted">Average accuracy this week</span><b>${pct(acc)}</b></div><div class="card"><span class="small muted">Questions this week</span><b>${r.students.reduce((t, s) => t + s.weekN, 0)}</b></div></div>
        <div class="card"><h3>Questions answered per day</h3>${activity(r.activity, "n", "questions")}</div>
        <div class="tabs" role="tablist">${Object.keys(views).map((t) => `<button role="tab" aria-selected="${t === tab}" data-tab="${t}">${t}</button>`).join("")}</div>
        <div id="view">${views[tab](r)}</div>`,
        {
          "[data-back]": () => T.home(),
          "[data-refresh]": () => T.open(r.class.code),
          "[data-tab]": (el) => { tab = el.dataset.tab; T.render(); },
          "[data-student]": (el) => T.student(el.dataset.student),
          "[data-assign]": (el) => { tab = "Homework"; T.render(el.dataset.assign); },
          "[data-del]": (el) => {
            // confirm() is blocked in some embedded viewers, so ask with a second tap.
            if (!el.dataset.sure) { el.dataset.sure = 1; el.textContent = "Tap again to delete"; return; }
            ui.attempt(async () => { await api("deleteAssignment", { id: el.dataset.del }); await T.open(r.class.code); });
          },
          "[data-csv]": () => {
            const text = "\ufeff" + csv(r);
            const host = ui.app.querySelector("#csv");
            // Some embedded viewers (window.claude) block downloads, so offer copy there.
            const canDownload = !window.claude;
            host.innerHTML = `<div class="card"><button data-get>${canDownload ? "Download the CSV file" : "Copy the CSV text"}</button><p class="small muted">You can also select the text below and paste it into Excel.</p><textarea rows="6" style="width:100%" readonly aria-label="CSV text"></textarea></div>`;
            const box = host.querySelector("textarea");
            box.value = text.slice(1);
            ui.wire(host, { "[data-get]": () => {
              if (!canDownload) return navigator.clipboard.writeText(box.value).then(() => ui.toast("Copied ✅"), () => { box.select(); ui.toast("Select the text and copy it"); });
              const a = document.createElement("a");
              a.href = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
              a.download = `class-${r.class.code}.csv`;
              a.click();
              setTimeout(() => URL.revokeObjectURL(a.href), 1000);
            } });
          },
          "form[data-new]": (f) => ui.attempt(async () => {
            await api("createAssignment", { code: r.class.code, title: f.querySelector("#hwt").value, target: f.querySelector("#hwn").value, due: f.querySelector("#hwd").value, skills: [...f.querySelectorAll("[name=sk]:checked")].map((x) => x.value) });
            ui.toast("Homework sent to the class ✅");
            await T.open(r.class.code);
          }),
        },
        { wide: true }
      );
      // Checkbox clicks must keep their default behaviour, so preset after wiring.
      if (preset) { const box = ui.app.querySelector(`[name=sk][value="${preset}"]`); if (box) { box.checked = true; ui.app.querySelector("#hwt").value = title(preset) + " practice"; box.scrollIntoView({ block: "center" }); } }
    },

    async student(id) {
      const s = await ui.attempt(() => api("studentReport", { id }));
      if (!s) return;
      const by = (b) => s.detail.filter((d) => d.band === b);
      ui.show(
        `<button data-back>← ${esc(report.class.name)}</button>
        <div class="row"><span class="avatar">${esc(s.avatar)}</span><div class="grow"><h1>${esc(s.name)}</h1><p class="muted">Roll ${esc(s.roll)} · last practised ${s.idleDays == null ? "never" : s.idleDays === 0 ? "today" : s.idleDays + " days ago"}</p></div></div>
        ${s.flags.length ? `<div class="card"><h3>⚠️ Watch</h3>${s.flags.map((f) => `<p>${esc(f)}</p>`).join("")}</div>` : ""}
        <div class="tiles"><div class="card"><span class="small muted">Questions (all time)</span><b>${s.total}</b></div><div class="card"><span class="small muted">Accuracy (all time)</span><b>${pct(s.accuracy)}</b></div><div class="card"><span class="small muted">Minutes this week</span><b>${s.weekMin}</b></div><div class="card"><span class="small muted">Skills mastered</span><b>${s.mastered}</b></div><div class="card"><span class="small muted">Whys explored</span><b>${s.learned.length}</b></div><div class="card"><span class="small muted">Real-life missions</span><b>${s.missions}</b></div></div>
        <div class="card"><h3>Questions per day</h3>${activity(s.days, "n", "questions")}</div>
        <div class="card"><h3>In short</h3><p><b>Strong at:</b> ${esc(by("strong").slice(-5).map((d) => title(d.id)).join(", ") || "nothing yet")}</p><p><b>Needs help with:</b> ${esc(by("weak").map((d) => title(d.id)).join(", ") || "nothing right now")}</p></div>
        <div class="card"><h3>Mistakes this child repeats</h3>${s.mistakes.filter((m) => m.n >= 2).map((m) => `<p>• ${esc(GY.tags[m.tag] || m.tag)} <span class="small muted">(${m.n}× in ${esc(title(m.skill))})</span></p>`).join("") || '<p class="muted">None yet.</p>'}</div>
        <div class="card scroll"><h3>All skills</h3>${legend()}<table><thead><tr><th>Skill</th><th>Mastery</th><th>Correct</th><th>Level</th></tr></thead><tbody>${s.detail.map((d) => `<tr><td>${esc(title(d.id))}</td><td><span class="key b-${d.band}">${BANDS[d.band][0]} ${pct(d.m)}</span></td><td>${d.c} of ${d.n}</td><td>${["Easy", "Medium", "Hard"][d.level - 1]}</td></tr>`).join("") || '<tr><td colspan="4" class="muted">Nothing yet.</td></tr>'}</tbody></table></div>
        ${s.homework.length ? `<div class="card"><h3>Homework</h3>${s.homework.map((h) => `<p>${esc(h.title)}: ${h.done} of ${h.total}</p>`).join("")}</div>` : ""}
        <div class="row"><button data-pin>Reset PIN</button><button data-remove>Remove from class</button></div><p id="pin" aria-live="polite"></p>`,
        {
          "[data-back]": () => T.render(),
          "[data-pin]": () => ui.attempt(async () => { const { pin } = await api("resetPin", { id }); ui.app.querySelector("#pin").innerHTML = `New PIN for ${esc(s.name)}: <span class="code">${pin}</span>`; }),
          "[data-remove]": (el) => {
            if (!el.dataset.sure) { el.dataset.sure = 1; el.textContent = "Tap again: deletes all their data"; return; }
            ui.attempt(async () => { await api("removeStudent", { id }); await T.open(report.class.code); });
          },
        },
        { wide: true }
      );
    },
  });
})();
