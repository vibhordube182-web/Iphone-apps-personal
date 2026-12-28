/* Draws any question type and calls done(given) once. Returns a function that marks the result. */
(function () {
  const GY = window.GY, ui = GY.ui;

  GY.renderQuestion = function (host, q, done) {
    let locked = false;
    const finish = (given) => { if (locked) return; locked = true; done(given); };
    host.innerHTML = `<div class="prompt">${q.prompt}</div>${q.visual || ""}<div class="answer-area"></div>`;
    const area = host.querySelector(".answer-area");
    const on = (sel, fn) => area.querySelectorAll(sel).forEach((el) => el.addEventListener("click", () => !locked && fn(el)));
    let keys = null, mark = () => {};
    const onKey = (e) => { if (!locked && keys && !e.metaKey && !e.ctrlKey && keys(e.key)) e.preventDefault(); };
    document.addEventListener("keydown", onKey);
    ui.onLeave(() => document.removeEventListener("keydown", onKey));

    if (q.type === "mcq") {
      const long = q.options.some((o) => o.label.replace(/<[^>]*>/g, "").length > 14);
      area.innerHTML = `<div class="options ${long ? "long" : ""}">${q.options.map((o, i) => `<button data-i="${i}">${o.label}</button>`).join("")}</div>`;
      on("[data-i]", (b) => finish(+b.dataset.i));
      keys = (k) => (q.options[+k - 1] ? (finish(+k - 1), true) : false);
      mark = (ok, given) => { area.querySelector(`[data-i="${given}"]`)?.classList.add(ok ? "right" : "wrong"); area.querySelector(`[data-i="${q.answer}"]`)?.classList.add("right"); };
    } else if (q.type === "num") {
      let v = "";
      area.innerHTML = `<div class="entry" aria-live="polite"></div><div class="keypad">${["7", "8", "9", "⌫", "4", "5", "6", "/", "1", "2", "3", ".", "−", "0", "✓"].map((k) => `<button data-k="${k}" ${k === "✓" ? 'class="primary" style="grid-column:span 2" aria-label="Check answer"' : k === "⌫" ? 'aria-label="Delete"' : ""}>${k}</button>`).join("")}</div>`;
      const entry = area.querySelector(".entry");
      const press = (k) => {
        if (k === "✓") { if (Number.isNaN(GY.parseNum(v))) return ui.toast("Type a number first 🙂"); return finish(v.replace("−", "-")); }
        if (k === "⌫") v = v.slice(0, -1);
        else if (k === "−") v = v.startsWith("−") ? v.slice(1) : "−" + v;
        else if (v.length < 14) v += k;
        entry.textContent = v;
      };
      on("[data-k]", (b) => press(b.dataset.k));
      keys = (k) => { const m = k === "Enter" ? "✓" : k === "Backspace" ? "⌫" : k === "-" ? "−" : /^[0-9./]$/.test(k) ? k : null; if (m) press(m); return !!m; };
      mark = (ok) => { entry.style.borderColor = ok ? "var(--good)" : "var(--bad)"; };
    } else if (q.type === "order") {
      const picked = [];
      const draw = () => {
        area.innerHTML = `<div class="slots">${picked.map((i) => `<button data-un="${i}">${q.items[i].label}</button>`).join("")}</div>
          <div class="chips">${q.items.map((it, i) => (picked.includes(i) ? "" : `<button data-add="${i}">${it.label}</button>`)).join("")}</div>
          <button class="primary big" data-go ${picked.length < q.items.length ? "disabled" : ""}>Check</button>`;
        on("[data-add]", (b) => { picked.push(+b.dataset.add); ui.sound("tap"); draw(); });
        on("[data-un]", (b) => { picked.splice(picked.indexOf(+b.dataset.un), 1); draw(); });
        on("[data-go]", () => finish(picked));
      };
      draw();
      mark = (ok) => { area.querySelector(".slots").style.borderColor = ok ? "var(--good)" : "var(--bad)"; };
    } else if (q.type === "line") {
      let v = null;
      const n = Math.round((q.max - q.min) / q.step), every = q.labelEvery || 1;
      const X = (val) => 20 + ((val - q.min) / (q.max - q.min)) * 320;
      area.innerHTML = `<div class="line-host"></div><div class="row" style="justify-content:center"><button data-mv="-1" aria-label="Move left">◀</button><button class="primary" data-go disabled>Check</button><button data-mv="1" aria-label="Move right">▶</button></div>`;
      const host2 = area.querySelector(".line-host"), go = area.querySelector("[data-go]");
      const draw = () => {
        const marks = v === null ? [] : [{ v, label: "📍" }];
        host2.innerHTML = GY.svg.numberLine(q.min, q.max, q.step, marks, every);
        const svg = host2.firstChild;
        for (let i = 0; i <= n; i++) {
          const val = GY.math.round(q.min + i * q.step), rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
          rect.setAttribute("x", X(val) - 160 / n); rect.setAttribute("y", 0); rect.setAttribute("width", 320 / n); rect.setAttribute("height", 66); rect.setAttribute("class", "hit");
          rect.addEventListener("click", () => { if (locked) return; v = val; go.disabled = false; draw(); });
          svg.appendChild(rect);
        }
      };
      const move = (d) => { v = v === null ? GY.math.round(q.min + Math.floor(n / 2) * q.step) : Math.min(q.max, Math.max(q.min, GY.math.round(v + d * q.step))); go.disabled = false; draw(); };
      draw();
      on("[data-mv]", (b) => move(+b.dataset.mv));
      on("[data-go]", () => finish(v));
      keys = (k) => { if (k === "ArrowLeft") move(-1); else if (k === "ArrowRight") move(1); else if (k === "Enter" && v !== null) finish(v); else return false; return true; };
    } else if (q.type === "shade") {
      const cols = q.parts <= 5 ? q.parts : q.parts % 4 === 0 && q.parts <= 16 ? 4 : q.parts % 5 === 0 ? 5 : 6;
      area.innerHTML = `<div class="cells" style="grid-template-columns:repeat(${cols},1fr)">${Array.from({ length: q.parts }, (_, i) => `<button data-c aria-pressed="false" aria-label="part ${i + 1}"></button>`).join("")}</div><button class="primary big" data-go>Check</button>`;
      on("[data-c]", (b) => { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); ui.sound("tap"); });
      on("[data-go]", () => { const c = area.querySelectorAll('[aria-pressed="true"]').length; if (!c) return ui.toast("Tap the parts to colour them 🎨"); finish(c); });
    }
    return mark;
  };

  GY.answerText = (q) =>
    q.type === "mcq" ? q.options[q.answer].label
    : q.type === "order" ? q.answer.map((i) => q.items[i].label).join(" → ")
    : q.type === "shade" ? `${q.answer} of ${q.parts} parts`
    : String(q.answer).replace("-", "−");
})();
