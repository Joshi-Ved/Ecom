function getAuthSession() {
  try {
    return JSON.parse(localStorage.getItem("finbridgeAuthSession") || "null");
  } catch {
    return null;
  }
}

function clearAuthSession() {
  localStorage.removeItem("finbridgeAuthSession");
}

function firstNameFromSession(session) {
  const fullName = String(session?.fullName || "").trim();
  if (fullName) {
    return fullName.split(" ")[0];
  }
  const email = String(session?.email || "").trim();
  return email ? email.split("@")[0] : "Profile";
}

function attachLogoutHandler(element) {
  element.addEventListener("click", (event) => {
    event.preventDefault();
    clearAuthSession();
    window.location.href = "/sign-in";
  });
}

function ensureSignInLinks() {
  const links = document.querySelectorAll('a[href="/sign-in"]');
  if (links.length) {
    return true;
  }

  const nav = document.querySelector("nav.fixed.top-0, header.fixed.top-0");
  if (!nav) {
    return false;
  }

  const rightContainer = nav.querySelector("div:last-child");
  if (!rightContainer) {
    return false;
  }

  const signIn = document.createElement("a");
  signIn.href = "/sign-in";
  signIn.className = "px-4 py-2 rounded-md text-sm font-semibold bg-slate-900 text-white";
  signIn.textContent = "Sign In";
  rightContainer.appendChild(signIn);
  return true;
}

function enhanceSignInLinks(session) {
  const links = document.querySelectorAll('a[href="/sign-in"]');
  if (!links.length) {
    return false;
  }

  links.forEach((link) => {
    if (link.dataset.sessionEnhanced === "true") {
      return;
    }

    link.dataset.sessionEnhanced = "true";
    link.textContent = firstNameFromSession(session);
    link.href = "/profile";

    const logoutLink = link.cloneNode(true);
    logoutLink.textContent = "Logout";
    logoutLink.href = "#";
    logoutLink.dataset.sessionEnhanced = "true";
    attachLogoutHandler(logoutLink);

    link.insertAdjacentElement("afterend", logoutLink);
  });

  return true;
}

function injectSessionControls(session) {
  const nav = document.querySelector("nav.fixed.top-0, header.fixed.top-0");
  if (!nav) {
    return;
  }

  const rightContainer = nav.querySelector("div:last-child");
  if (!rightContainer) {
    return;
  }

  if (!rightContainer.querySelector("[data-session-chip]")) {
    const chip = document.createElement("span");
    chip.dataset.sessionChip = "true";
    chip.className = "hidden md:inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700";
    chip.textContent = `${firstNameFromSession(session)} (${session.role || "User"})`;
    rightContainer.prepend(chip);
  }

  if (!rightContainer.querySelector("[data-session-logout]")) {
    const logoutButton = document.createElement("button");
    logoutButton.dataset.sessionLogout = "true";
    logoutButton.className = "px-4 py-2 rounded-md text-sm font-semibold bg-slate-900 text-white";
    logoutButton.textContent = "Logout";
    attachLogoutHandler(logoutButton);
    rightContainer.appendChild(logoutButton);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const session = getAuthSession();
  if (!session || !session.email) {
    ensureSignInLinks();
    return;
  }

  ensureSignInLinks();
  const hasSignInLinks = enhanceSignInLinks(session);
  if (!hasSignInLinks) {
    injectSessionControls(session);
  }
});
