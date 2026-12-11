(function () {
  try {
    var urlMode = null;
    try {
      var m = new URLSearchParams(window.location.search).get("mode");
      if (m === "dark" || m === "light") urlMode = m;
    } catch {
      // Ignore URL parsing errors.
    }
    var stored =
      urlMode ||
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
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      root.removeAttribute("data-tone-mode");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", mode === "dark" ? "#111110" : "#fdfdfc");
    }
  } catch {
    // Ignore storage or matchMedia access errors.
  }
})();
