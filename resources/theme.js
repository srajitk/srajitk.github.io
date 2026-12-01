// =========================================================================
// UNIVERSAL SITE CONFIG
// Change `theme` to switch stylesheets across every page ("clean", "dark", etc.)
// =========================================================================
// window.SITE_CONFIG = {
  // theme: "clean",
  // siteUrl: "https://srajitk.github.io/",
  // showQuotes: true,       // Set to false to hide the quote bar cleanly
  // showStatus: true,       // Set to false to hide the live status pill
  // statusText: "Currently hunting 4-player card games · Drilling salsa turns"
// };

// (function loadSiteTheme() {
  // const override = new URLSearchParams(window.location.search).get("theme");
  // const activeTheme = override || window.SITE_CONFIG.theme;
  // const isSubfolder = window.location.pathname.includes("/games/");
  // const prefix = isSubfolder ? "../resources/" : "./resources/";

  // const link = document.createElement("link");
  // link.rel = "stylesheet";
  // link.id = "site-theme-css";
  // link.href = `${prefix}${activeTheme}.css`;
  // document.head.appendChild(link);
// })();

// =========================================================================
// UNIVERSAL SITE CONFIG & TIME-OF-DAY THEME LOADER
// =========================================================================
window.SITE_CONFIG = {
  theme: "calvinhobbes",  // Switch to "clean" anytime to swap the whole site
  siteUrl: "https://srajitk.github.io/",
  showQuotes: true,       // Set to false to hide the quote bar cleanly
  showStatus: true,       // Set to false to hide the live status pill
  statusText: "Hunting 4-player card games · Drilling salsa turns"
};

(function initSiteTheme() {
  // 1. Load active CSS file (supports ?theme=clean URL preview)
  const override = new URLSearchParams(window.location.search).get("theme");
  const activeTheme = override || window.SITE_CONFIG.theme;
  // const isSubfolder = window.location.pathname.includes("/games/");
  const isSubfolder = /\/(games|tools)\//.test(window.location.pathname);
  const prefix = isSubfolder ? "../resources/" : "./resources/";

  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.id = "site-theme-css";
  link.href = `${prefix}${activeTheme}.css`;
  document.head.appendChild(link);

  // 2. Determine Day vs Night mode (6 PM – 6 AM = night, else day)
  const savedMode = sessionStorage.getItem("spiffTimeMode");
  const hour = new Date().getHours();
  const initialMode = savedMode || ((hour >= 18 || hour < 6) ? "night" : "day");

  document.documentElement.setAttribute("data-mode", initialMode);

  // 3. Global toggle function for the Spaceman Spiff Mode button
  window.toggleSpiffMode = function () {
    const current = document.documentElement.getAttribute("data-mode");
    const next = current === "night" ? "day" : "night";
    document.documentElement.setAttribute("data-mode", next);
    sessionStorage.setItem("spiffTimeMode", next);
    window.syncSpiffButton();
  };

  window.syncSpiffButton = function () {
    const btn = document.getElementById("themeToggleBtn");
    if (!btn) return;
    const isNight = document.documentElement.getAttribute("data-mode") === "night";
    btn.textContent = isNight ? "☀️ Sunny Day Mode" : "🚀 Spaceman Spiff Mode";
  };

  document.addEventListener("DOMContentLoaded", window.syncSpiffButton);
})();