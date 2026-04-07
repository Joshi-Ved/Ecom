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

const DEMO_EMAIL = "blankstar1233@gmail.com";
const DEMO_PASSWORD = "Demo@123";
const EXISTING_USER_EMAIL = "test@gmail.com";
const EXISTING_USER_PASSWORD = "test@1";

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function getVerifiedEmails() {
  try {
    return JSON.parse(localStorage.getItem("finbridgeVerifiedEmails") || "[]");
  } catch {
    return [];
  }
}

function markEmailVerified(email) {
  const normalized = normalizeEmail(email);
  if (!normalized) return;

  const verified = getVerifiedEmails();
  if (!verified.includes(normalized)) {
    verified.push(normalized);
    localStorage.setItem("finbridgeVerifiedEmails", JSON.stringify(verified));
  }
}

function isEmailVerified(email) {
  return getVerifiedEmails().includes(normalizeEmail(email));
}

function createSession(email, mode, onboardingCompleted = false) {
  const session = {
    email: normalizeEmail(email),
    mode,
    onboardingCompleted,
    signedInAt: new Date().toISOString(),
  };
  localStorage.setItem("finbridgeAuthSession", JSON.stringify(session));
}

function redirectToOnboarding() {
  window.location.href = "/onboarding/identity";
}

function redirectToHome() {
  window.location.href = "/home";
}

function setMessage(id, text, ok) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.className = `text-xs mt-2 ${ok ? "text-emerald-700" : "text-red-700"}`;
}

async function loadClerkStatus() {
  const el = document.getElementById("clerkStatus");
  if (!el) return;

  try {
    const status = await fetchJson("/api/clerk-status");
    if (status.publishableConfigured && status.secretConfigured) {
      el.textContent = `Clerk keys loaded (${status.publishableKeyPreview}).`;
      el.className = "text-[10px] text-emerald-700 uppercase tracking-wider font-bold";
    } else {
      el.textContent = "Clerk keys are missing from env config.";
      el.className = "text-[10px] text-red-700 uppercase tracking-wider font-bold";
    }
  } catch (error) {
    el.textContent = "Could not load Clerk status.";
    el.className = "text-[10px] text-red-700 uppercase tracking-wider font-bold";
  }
}

function bindEmailVerification() {
  const sendBtn = document.getElementById("sendVerificationBtn");
  const verifyBtn = document.getElementById("verifyCodeBtn");

  if (sendBtn) {
    sendBtn.addEventListener("click", async () => {
      const email = document.getElementById("verificationEmail")?.value?.trim();
      if (!email) {
        setMessage("verificationMessage", "Enter an email first.", false);
        return;
      }

      try {
        const result = await fetchJson("/api/send-verification", {
          method: "POST",
          body: JSON.stringify({ email }),
        });

        setMessage("verificationMessage", result.message, true);
      } catch (error) {
        setMessage("verificationMessage", error.message, false);
      }
    });
  }

  if (verifyBtn) {
    verifyBtn.addEventListener("click", async () => {
      const email = document.getElementById("verificationEmail")?.value?.trim();
      const code = document.getElementById("verificationCode")?.value?.trim();

      try {
        const result = await fetchJson("/api/verify-code", {
          method: "POST",
          body: JSON.stringify({ email, code }),
        });

        markEmailVerified(email);
        const loginEmail = document.getElementById("loginEmail");
        if (loginEmail && !loginEmail.value.trim()) {
          loginEmail.value = normalizeEmail(email);
        }
        setMessage("verificationMessage", result.message, true);
      } catch (error) {
        setMessage("verificationMessage", error.message, false);
      }
    });
  }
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

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      createSession(email, "demo");
      setMessage("loginMessage", "Demo login successful. Redirecting to onboarding...", true);
      setTimeout(redirectToOnboarding, 450);
      return;
    }

    if (email === EXISTING_USER_EMAIL && password === EXISTING_USER_PASSWORD) {
      createSession(email, "existing", true);
      setMessage("loginMessage", "Welcome back. Redirecting to your dashboard...", true);
      setTimeout(redirectToHome, 450);
      return;
    }

    if (isEmailVerified(email)) {
      createSession(email, "verified");
      setMessage("loginMessage", "Verification recognized. Redirecting to onboarding...", true);
      setTimeout(redirectToOnboarding, 450);
      return;
    }

    setMessage(
      "loginMessage",
      "Email not verified. Verify first, or use demo account blankstar1233@gmail.com / Demo@123, or existing account test@gmail.com / test@1.",
      false
    );
  });
}

function bindDemoQuickAccess() {
  const demoBtn = document.getElementById("demoLoginBtn");
  if (!demoBtn) return;

  demoBtn.addEventListener("click", () => {
    const loginEmail = document.getElementById("loginEmail");
    const loginPassword = document.getElementById("loginPassword");

    if (loginEmail) loginEmail.value = DEMO_EMAIL;
    if (loginPassword) loginPassword.value = DEMO_PASSWORD;

    createSession(DEMO_EMAIL, "demo");
    setMessage("loginMessage", "Demo account loaded. Redirecting to onboarding...", true);
    setTimeout(redirectToOnboarding, 450);
  });
}

function bindExistingUserQuickAccess() {
  const existingBtn = document.getElementById("existingUserLoginBtn");
  if (!existingBtn) return;

  existingBtn.addEventListener("click", () => {
    const loginEmail = document.getElementById("loginEmail");
    const loginPassword = document.getElementById("loginPassword");

    if (loginEmail) loginEmail.value = EXISTING_USER_EMAIL;
    if (loginPassword) loginPassword.value = EXISTING_USER_PASSWORD;

    createSession(EXISTING_USER_EMAIL, "existing", true);
    setMessage("loginMessage", "Existing user loaded. Redirecting to dashboard...", true);
    setTimeout(redirectToHome, 450);
  });
}

window.addEventListener("DOMContentLoaded", () => {
  loadClerkStatus();
  bindEmailVerification();
  bindLoginForm();
  bindDemoQuickAccess();
  bindExistingUserQuickAccess();
});
