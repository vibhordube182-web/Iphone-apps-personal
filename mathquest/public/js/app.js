(function () {
  const GY = window.GY, ui = GY.ui;
  const api = (n, a) => GY.client.call(n, a);
  const val = (f, id) => f.querySelector("#" + id).value;
  const field = (id, label, extra = "") => `<label for="${id}">${label}</label><input id="${id}" required ${extra}>`;

  const go = (GY.go = {
    welcome() {
      const demo = !GY.client.server;
      ui.show(
        `<div class="welcome"><p class="brand">Kyun<span>?</span></p><h1>Maths that answers<br>“but why?”</h1><p>For Classes 5 to 8 · CBSE and ICSE</p>
          <div class="bubbles" aria-hidden="true"><span>Why learn fractions?</span><span>Who even uses x?</span><span>Why is − × − = + ?</span></div>${ui.mascot("wow")}</div>
        ${demo ? `<div class="card"><h3>👀 Demo mode</h3><p class="small">A sample class with made-up students. Everything stays in this browser.</p>
          <button class="sun big" data-demo-s>🎒 Play as a student</button><p></p><button class="primary big" data-demo-t>🧑‍🏫 See the teacher dashboard</button>
          <p class="center"><button class="link" data-reset>Reset demo</button></p></div>` : ""}
        <h2>${demo ? "Or try signing up (demo only)" : "Who are you?"}</h2>
        <div class="grid"><button class="tile" data-join><div class="icon">✨</div><b>I'm new here</b><div class="small muted">Join with your class code</div></button>
          <button class="tile" data-login><div class="icon">🎒</div><b>Student sign in</b><div class="small muted">Roll number and PIN</div></button>
          <button class="tile" data-teacher><div class="icon">🧑‍🏫</div><b>Teacher</b><div class="small muted">Classes and reports</div></button></div>`,
        {
          "[data-demo-s]": () => ui.attempt(async () => {
            const t = await api("teacherLogin", { username: "demo", password: "demo1234" });
            GY.client.signedIn("teacher", t.token);
            const code = (await api("classes")).classes[0].code;
            const s = await api("studentLogin", { classCode: code, roll: "3", pin: "1234" });
            GY.client.signedIn("student", s.token);
            await GY.student.home();
          }),
          "[data-demo-t]": () => ui.attempt(async () => {
            const t = await api("teacherLogin", { username: "demo", password: "demo1234" });
            GY.client.signedIn("teacher", t.token);
            await GY.teacher.home();
          }),
          "[data-reset]": () => { GY.client.resetDemo(); ui.toast("Demo reset"); },
          "[data-join]": () => go.join(),
          "[data-login]": () => go.studentLogin(),
          "[data-teacher]": () => go.teacherLogin(),
        }
      );
    },

    join() {
      let avatar = "🐘";
      ui.show(
        `<button data-back>← Back</button><h1>Join your class</h1><form class="card">
        ${field("cc", "Class code (your teacher has it)", 'autocapitalize="characters" autocomplete="off" maxlength="6"')}
        ${field("nm", "Your name", 'maxlength="30" autocomplete="off"')}
        ${field("rl", "Roll number", 'maxlength="8" autocomplete="off"')}
        ${field("pn", "Make a 4-digit secret PIN", 'type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="new-password"')}
        <label>Pick your buddy</label><div class="row">${["🐘", "🐯", "🦚", "🐵", "🦊", "🐼", "🦁", "🐸"].map((a) => `<button type="button" data-av="${a}" class="${a === avatar ? "right" : ""}"><span class="icon">${a}</span></button>`).join("")}</div>
        <p></p><button class="primary big">Start exploring</button></form>`,
        {
          "[data-back]": () => go.welcome(),
          "[data-av]": (el) => { avatar = el.dataset.av; ui.app.querySelectorAll("[data-av]").forEach((b) => b.classList.toggle("right", b === el)); },
          form: (f) => ui.attempt(async () => {
            const { token } = await api("studentJoin", { classCode: val(f, "cc"), name: val(f, "nm"), roll: val(f, "rl"), pin: val(f, "pn"), avatar });
            GY.client.signedIn("student", token);
            await GY.student.home();
          }),
        }
      );
    },

    studentLogin() {
      ui.show(
        `<button data-back>← Back</button><h1>Welcome back!</h1><form class="card">
        ${field("cc", "Class code", 'autocapitalize="characters" autocomplete="off" maxlength="6"')}
        ${field("rl", "Roll number", 'maxlength="8" autocomplete="off"')}
        ${field("pn", "Your PIN", 'type="password" inputmode="numeric" maxlength="4" autocomplete="current-password"')}
        <p></p><button class="primary big">Sign in</button><p class="small muted">Forgot your PIN? Your teacher can make a new one.</p></form>`,
        {
          "[data-back]": () => go.welcome(),
          form: (f) => ui.attempt(async () => {
            const { token } = await api("studentLogin", { classCode: val(f, "cc"), roll: val(f, "rl"), pin: val(f, "pn") });
            GY.client.signedIn("student", token);
            await GY.student.home();
          }),
        }
      );
    },

    teacherLogin(signup) {
      ui.show(
        `<button data-back>← Back</button><h1>${signup ? "Create a teacher account" : "Teacher sign in"}</h1><form class="card">
        ${signup ? field("nm", "Your name", 'maxlength="40"') : ""}
        ${field("un", "Username or email", 'autocomplete="username" autocapitalize="none" maxlength="40"')}
        ${field("pw", "Password" + (signup ? " (8 or more characters)" : ""), `type="password" autocomplete="${signup ? "new-password" : "current-password"}"`)}
        ${signup && GY.client.needsSchoolCode ? field("sc", "School code", 'autocomplete="off"') : ""}
        <p></p><button class="primary big">${signup ? "Create account" : "Sign in"}</button></form>
        <p class="center"><button class="link" data-swap>${signup ? "I already have an account" : "New teacher? Create an account"}</button></p>`,
        {
          "[data-back]": () => go.welcome(),
          "[data-swap]": () => go.teacherLogin(!signup),
          form: (f) => ui.attempt(async () => {
            const args = { username: val(f, "un"), password: val(f, "pw") };
            if (signup) { args.name = val(f, "nm"); args.code = f.querySelector("#sc")?.value; }
            const { token } = await api(signup ? "teacherSignup" : "teacherLogin", args);
            GY.client.signedIn("teacher", token);
            await GY.teacher.home();
          }),
        }
      );
    },
  });

  const role = GY.client.role();
  if (role === "student") ui.attempt(() => GY.student.home()).then(() => ui.app.querySelector(".boot") && go.welcome());
  else if (role === "teacher") GY.teacher.home().then(() => ui.app.querySelector(".boot") && go.welcome());
  else go.welcome();
})();
