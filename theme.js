(() => {
  const storageKey = "mufiz-theme";
  const system = matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let preference;
  let toggle;
  let logo;
  let lightLogo;

  function readPreference() {
    try {
      const value = localStorage.getItem(storageKey);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function applyTheme() {
    const theme = preference ?? (system.matches ? "dark" : "light");
    root.dataset.theme = theme;
    if (logo) logo.src = theme === "dark" ? logo.dataset.darkSrc : lightLogo;
    if (toggle) toggle.setAttribute("aria-pressed", String(theme === "dark"));
  }

  preference = readPreference();
  applyTheme();
  system.addEventListener("change", applyTheme);
  window.addEventListener("storage", event => {
    if (event.key === storageKey || event.key === null) {
      preference = readPreference();
      applyTheme();
    }
  });
  document.addEventListener("DOMContentLoaded", () => {
    logo = document.querySelector("#site-logo");
    lightLogo = logo?.getAttribute("src");
    toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // The toggle still works for this page when storage is unavailable.
      }
      applyTheme();
    });
    applyTheme();
    toggle.hidden = false;
  });
})();
