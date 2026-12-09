(function () {
  try {
    var stored =
      window.localStorage.getItem("tone-ui-color-mode") ||
      window.localStorage.getItem("tonenote-color-mode");
    var mode =
      stored === "dark" || stored === "light"
        ? stored
        : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    var root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
      root.setAttribute("data-tone-mode", "dark");
      root.style.colorScheme = "dark";
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      root.removeAttribute("data-tone-mode");
      root.style.colorScheme = "light";
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", mode === "dark" ? "#111110" : "#fdfdfc");
    }
    if (window.sessionStorage && window.sessionStorage.getItem("tone-entered")) {
      root.setAttribute("data-entered", "");
    }
  } catch {
    // Ignore storage or matchMedia access errors.
  }
})();
