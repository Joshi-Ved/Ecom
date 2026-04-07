function getSession() {
  try {
    return JSON.parse(localStorage.getItem("finbridgeAuthSession") || "null");
  } catch {
    return null;
  }
}

const session = getSession();
if (!session || !session.email) {
  window.location.href = "/sign-in";
}
