/* =========================================================
   PearPay — interações
   Tema claro/escuro persistente + revelação de seções no scroll
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "pearpay-theme";
  var media = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  var NAME_PREFIX = "pearpay-theme:";

  function readStoredTheme() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "dark" || stored === "light") {
        return stored;
      }
    } catch (error) {
      /* localStorage indisponível */
    }

    if (window.name && window.name.indexOf(NAME_PREFIX) === 0) {
      var fromName = window.name.slice(NAME_PREFIX.length);
      if (fromName === "dark" || fromName === "light") {
        return fromName;
      }
    }

    return null;
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* localStorage indisponível (ex.: file:// em alguns navegadores) */
    }

    /* Alternativa que funciona inclusive em file:// entre páginas */
    window.name = NAME_PREFIX + theme;
  }

  function updateThemeColor(theme) {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0b1016" : "#f7fafa");
    }
  }

  function updateToggleButtons(theme) {
    var isDark = theme === "dark";
    var buttons = document.querySelectorAll(".theme-toggle");

    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute(
        "title",
        isDark ? "Ativar modo claro" : "Ativar modo escuro"
      );
    });
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      storeTheme(theme);
    }
    updateThemeColor(theme);
    updateToggleButtons(theme);
  }

  /* Aplica o tema o mais cedo possível para evitar "flash" */
  var stored = readStoredTheme();
  var initialTheme =
    stored === "dark" || stored === "light"
      ? stored
      : media && media.matches
        ? "dark"
        : "light";

  applyTheme(initialTheme, false);

  function initTheme() {
    /* O botão só existe depois do parse do body: sincroniza rótulo e estado */
    applyTheme(root.getAttribute("data-theme") || "light", false);

    document.querySelectorAll(".theme-toggle").forEach(function (button) {
      button.addEventListener("click", function () {
        var next =
          root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next, true);
      });
    });

    if (media && media.addEventListener) {
      media.addEventListener("change", function (event) {
        if (!readStoredTheme()) {
          applyTheme(event.matches ? "dark" : "light", false);
        }
      });
    }
  }

  function initReveal() {
    var sections = document.querySelectorAll("main > section:not(.hero)");
    if (!sections.length) {
      return;
    }

    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    sections.forEach(function (section) {
      section.classList.add("reveal");
      observer.observe(section);
    });
  }

  function init() {
    initTheme();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
