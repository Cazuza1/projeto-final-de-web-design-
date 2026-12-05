/* =========================================================
   PearPay — interações
   Tema claro/escuro e reveal no scroll
   ========================================================= */
"use strict";

const root = document.documentElement;
const STORAGE_KEY = "pearpay-theme";
const NAME_PREFIX = "pearpay-theme:";
const media = window.matchMedia("(prefers-color-scheme: dark)");

/* ---------- Tema ---------- */
function isTheme(value) {
  return value === "dark" || value === "light";
}

function readStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isTheme(stored)) {
      return stored;
    }
  } catch (error) {
    /* localStorage indisponível */
  }

  const fromName = window.name.startsWith(NAME_PREFIX)
    ? window.name.slice(NAME_PREFIX.length)
    : null;
  return isTheme(fromName) ? fromName : null;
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

function applyTheme(theme) {
  const isDark = theme === "dark";
  root.setAttribute("data-theme", theme);

  /* A cor da barra do navegador vem da variável CSS do tema atual */
  document
    .querySelector('meta[name="theme-color"]')
    .setAttribute("content", getComputedStyle(root).getPropertyValue("--color-bg").trim());

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("title", isDark ? "Ativar modo claro" : "Ativar modo escuro");
  });
}

function initTheme() {
  applyTheme(readStoredTheme() || (media.matches ? "dark" : "light"));

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      storeTheme(next);
      applyTheme(next);
    });
  });

  media.addEventListener("change", (event) => {
    if (!readStoredTheme()) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });
}

/* ---------- Seções reveladas no scroll ---------- */
function initReveal() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -80px 0px" }
  );

  document.querySelectorAll("main > section:not(.hero)").forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });
}

initTheme();
initReveal();
