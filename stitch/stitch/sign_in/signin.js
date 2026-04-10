async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || "Request failed");
  }
  return payload;
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function createSession(user) {
  const session = {
    email: normalizeEmail(user.email),
    fullName: user.fullName,
    role: user.role,
    mode: "static",
    onboardingCompleted: Boolean(user.onboardingCompleted),
    stats: user.stats || {},
    signedInAt: new Date().toISOString(),
  };
  localStorage.setItem("finbridgeAuthSession", JSON.stringify(session));
}

function setMessage(id, text, ok) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = `text-xs mt-2 ${ok ? "text-emerald-700" : "text-red-700"}`;
}

function bindLoginForm() {
  const loginForm = document.getElementById("institutionLoginForm");
  if (!loginForm) return;

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = normalizeEmail(document.getElementById("loginEmail")?.value);
    const password = String(document.getElementById("loginPassword")?.value || "");

    if (!email || !password) {
      setMessage("loginMessage", "Enter email and password to continue.", false);
      return;
    }

    fetchJson("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
      .then((result) => {
        createSession(result.user);
        if (result.user.role === 'Admin') {
          sessionStorage.setItem('finbridgeAdmin', 'true');
        }
        setMessage("loginMessage", `Welcome ${result.user.fullName}. Redirecting...`, true);
        setTimeout(() => {
          window.location.href = result.user.defaultRoute || "/home";
        }, 450);
      })
      .catch((error) => {
        setMessage("loginMessage", error.message || "Login failed.", false);
      });
  });
}

function bindQuickFillButtons() {
  const quickButtons = document.querySelectorAll("[data-user-email][data-user-password]");
  if (!quickButtons.length) return;

  quickButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const loginEmail = document.getElementById("loginEmail");
      const loginPassword = document.getElementById("loginPassword");
      if (loginEmail) loginEmail.value = button.getAttribute("data-user-email") || "";
      if (loginPassword) loginPassword.value = button.getAttribute("data-user-password") || "";
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  bindLoginForm();
  bindQuickFillButtons();
});
