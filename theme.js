(function () {
  var storageKey = "portfolio-theme";
  var root = document.documentElement;

  function getStoredTheme() {
    try {
      return localStorage.getItem(storageKey);
    } catch (error) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(storageKey, theme);
    } catch (error) {
      return;
    }
  }

  function getPreferredTheme() {
    var storedTheme = getStoredTheme();
    if (storedTheme === "dark" || storedTheme === "light") {
      return storedTheme;
    }

    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }

    return "light";
  }

  function setTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;

    if (persist) {
      saveTheme(theme);
    }

    var buttons = document.querySelectorAll("[data-theme-toggle]");
    buttons.forEach(function (button) {
      var label = button.querySelector(".theme-toggle-text");
      var nextMode = theme === "dark" ? "Light mode" : "Dark mode";
      button.setAttribute("aria-label", "Switch to " + nextMode.toLowerCase());

      if (label) {
        label.textContent = nextMode;
      }
    });
  }

  setTheme(getPreferredTheme(), false);

  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll("[data-theme-toggle]");

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var currentTheme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
        var nextTheme = currentTheme === "dark" ? "light" : "dark";
        setTheme(nextTheme, true);
      });
    });
  });
})();
