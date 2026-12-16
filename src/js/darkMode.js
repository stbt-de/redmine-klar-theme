const STORAGE_KEY = "klar-theme-mode";

const ICON_SUN = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
const ICON_MOON = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

function getInitialMode() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "dark" || saved === "light") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyMode(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  const btn = document.getElementById("klar-theme-toggle");
  if (btn) {
    btn.innerHTML = mode === "dark" ? ICON_SUN : ICON_MOON;
    btn.title = mode === "dark" ? "Light mode" : "Dark mode";
  }
}

const initialMode = getInitialMode();
document.documentElement.setAttribute("data-theme", initialMode);

export function initDarkMode() {
  const topMenu = document.getElementById("top-menu");
  if (!topMenu || document.getElementById("klar-theme-toggle")) return;

  const btn = document.createElement("a");
  btn.id = "klar-theme-toggle";
  btn.href = "#";
  btn.setAttribute("role", "button");

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, next);
    applyMode(next);
  });

  const accountBlock = topMenu.querySelector("#account, .account-menu");
  (accountBlock || topMenu).appendChild(btn);
  applyMode(initialMode);
}
