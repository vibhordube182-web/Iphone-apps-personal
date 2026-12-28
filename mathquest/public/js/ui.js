(function () {
  const GY = window.GY;
  const app = document.getElementById("app");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  let cleanups = [], toastTimer;

  const ui = (GY.ui = {
    app, esc,
    /** Replace the screen. `wire` is {selector: handler(element, event)} */
    show(html, wire = {}, { wide = false } = {}) {
      cleanups.forEach((f) => f()); cleanups = [];
      app.className = wide ? "wide" : "";
      app.innerHTML = html;
      ui.wire(app, wire);
      window.scrollTo(0, 0);
    },
    wire(root, wire) {
      for (const [sel, fn] of Object.entries(wire)) root.querySelectorAll(sel).forEach((el) => el.addEventListener(el.tagName === "FORM" ? "submit" : "click", (e) => { e.preventDefault(); fn(el, e); }));
    },
    onLeave(f) { cleanups.push(f); },
    toast(msg) {
      const t = document.getElementById("toast");
      t.textContent = msg; t.classList.add("show");
      clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
    },
    /** Run an async action and report failures to the user instead of swallowing them. */
    async attempt(fn) {
      try { return await fn(); }
      catch (e) {
        if (e.status === 401 && GY.client.role()) { GY.client.signOut(); GY.go.welcome(); }
        else if (!(e instanceof GY.ApiError) && !e.status) console.error(e);
        ui.toast(e.message || "Something went wrong.");
      }
    },
    bar: (v, cls = "") => `<div class="bar ${cls}" role="progressbar" aria-valuenow="${Math.round(v * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.min(100, Math.round(v * 100))}%"></i></div>`,
    stars(m, n) { const k = !n ? 0 : m >= 0.75 && n >= 6 ? 3 : m >= 0.55 ? 2 : m >= 0.3 ? 1 : 0; return `<span class="stars" aria-label="${k} of 3 stars">${"★".repeat(k)}<span class="off">${"★".repeat(3 - k)}</span></span>`; },
    confetti() {
      for (let i = 0; i < 36; i++) {
        const s = document.createElement("span");
        s.className = "confetti"; s.textContent = ["🎉", "⭐", "🌸", "🟡", "🔷"][i % 5];
        s.style.left = Math.random() * 100 + "vw"; s.style.animationDelay = Math.random() * 0.6 + "s";
        document.body.appendChild(s); setTimeout(() => s.remove(), 3200);
      }
    },
    soundOn: () => GY.store.get("gy_sound") !== "off",
    sound(kind) {
      if (!ui.soundOn()) return;
      try {
        ui.ac = ui.ac || new (window.AudioContext || window.webkitAudioContext)();
        const notes = { ok: [660, 880], no: [300, 220], win: [523, 659, 784, 1047], tap: [500] }[kind];
        notes.forEach((f, i) => {
          const o = ui.ac.createOscillator(), g = ui.ac.createGain(), t = ui.ac.currentTime + i * 0.11;
          o.frequency.value = f; o.type = "triangle";
          g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
          o.connect(g).connect(ui.ac.destination); o.start(t); o.stop(t + 0.2);
        });
      } catch {}
    },
    speak(html) {
      if (!window.speechSynthesis) return ui.toast("Read-aloud is not available on this device.");
      const d = document.createElement("div");
      d.innerHTML = html.replace(/<span class="frac"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, " $1 over $2 ");
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(d.textContent.replace(/−/g, " minus ").replace(/×/g, " times ").replace(/÷/g, " divided by "));
      u.lang = "en-IN"; u.rate = 0.92; speechSynthesis.speak(u);
    },
    /** Gajju the elephant, the app's guide. */
    mascot: (mood = "happy") => `<svg class="mascot" viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="24" cy="52" rx="22" ry="28" fill="#8d9be8"/><ellipse cx="96" cy="52" rx="22" ry="28" fill="#8d9be8"/>
      <ellipse cx="24" cy="54" rx="12" ry="18" fill="#f4b6cf"/><ellipse cx="96" cy="54" rx="12" ry="18" fill="#f4b6cf"/>
      <circle cx="60" cy="54" r="36" fill="#a9b4f2"/>
      <path d="M52 68 Q50 100 68 106 Q84 108 80 94 Q76 100 70 96 Q66 92 68 68Z" fill="#a9b4f2"/>
      <path d="M46 78 Q42 90 36 90 Q44 96 52 84Z M74 78 Q78 90 86 89 Q78 97 68 84Z" fill="#fff"/>
      ${mood === "sad" ? '<path d="M42 50 q5 -6 10 0 M68 50 q5 -6 10 0" stroke="#22204a" stroke-width="4" fill="none" stroke-linecap="round"/>'
        : mood === "wow" ? '<circle cx="47" cy="48" r="7" fill="#22204a"/><circle cx="73" cy="48" r="7" fill="#22204a"/><circle cx="49" cy="46" r="2.5" fill="#fff"/><circle cx="75" cy="46" r="2.5" fill="#fff"/>'
        : '<circle cx="47" cy="49" r="5" fill="#22204a"/><circle cx="73" cy="49" r="5" fill="#22204a"/><circle cx="49" cy="47" r="1.8" fill="#fff"/><circle cx="75" cy="47" r="1.8" fill="#fff"/>'}
      <circle cx="60" cy="30" r="5" fill="#ffb020"/></svg>`,
  });
})();
