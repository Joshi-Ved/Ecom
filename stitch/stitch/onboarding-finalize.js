const submitButton = document.getElementById("submitFinalApplication");

if (submitButton) {
  submitButton.addEventListener("click", () => {
    try {
      const session = JSON.parse(localStorage.getItem("finbridgeAuthSession") || "null") || {};
      session.onboardingCompleted = true;
      localStorage.setItem("finbridgeAuthSession", JSON.stringify(session));
    } catch {
      // no-op for demo mode
    }

    window.location.href = "/home";
  });
}
