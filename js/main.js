/* =========================================================
   PearPay — interações
   Tema claro/escuro, reveal no scroll, dropdown e formulário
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

/* ---------- Dropdown do menu ---------- */
function initDropdown() {
  const toggle = document.querySelector(".dropdown-toggle");
  const menu = document.querySelector(".dropdown-menu");

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => {
    setOpen(!menu.classList.contains("is-open"));
  });

  /* Fecha ao clicar fora */
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".dropdown")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* ---------- Formulário de cadastro ---------- */

/* Cada regra devolve a mensagem de erro, ou "" quando o campo é válido */
const rules = {
  name: (value) => (value.length < 3 ? "Digite seu nome com pelo menos 3 letras." : ""),
  email: (value, field) =>
    !value.includes("@") || !field.validity.valid ? "Digite um e-mail válido, com @." : "",
  password: (value) =>
    value.trim().length < 8 ? "A senha precisa de pelo menos 8 caracteres." : "",
  "password-confirm": (value, field) =>
    value === "" || value !== field.form.elements.password.value ? "As senhas não são iguais." : "",
  document: (value, field) =>
    value === "" || field.validity.patternMismatch ? "Digite um CPF ou CNPJ válido." : "",
  company: () => "",
  phone: (value, field) =>
    field.validity.patternMismatch ? "Digite o telefone com DDD." : "",
  segment: (value) => (value === "" ? "Selecione um segmento." : ""),
  integration: (value) => (value === "" ? "Escolha uma forma de integração." : ""),
  message: (value) =>
    value !== "" && value.length < 10 ? "Escreva pelo menos 10 caracteres." : "",
  terms: (value, field) => (field.checked ? "" : "É preciso aceitar os termos."),
};

/* Mostra o erro perto do campo e destaca o campo inválido */
function setError(form, name, message) {
  form.querySelector(`#${name}-error`).textContent = message;
  form.querySelectorAll(`[name="${name}"]`).forEach((field) => {
    field.classList.toggle("is-invalid", message !== "");
    field.setAttribute("aria-invalid", String(message !== ""));
  });
}

function validateField(form, name) {
  const field = form.elements[name];
  /* Remove espaços nas pontas (exceto em senhas) */
  if (field.matches?.('input:not([type="checkbox"], [type="password"]), textarea')) {
    field.value = field.value.trim();
  }

  const message = rules[name](field.value, field);
  setError(form, name, message);
  return message === "";
}

function clearErrors(form) {
  Object.keys(rules).forEach((name) => setError(form, name, ""));
}

function initForm() {
  const form = document.querySelector("#signup-form");
  if (!form) {
    return;
  }

  const success = form.querySelector(".success");

  /* Troca os balões do navegador pelas mensagens na tela */
  form.noValidate = true;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    success.textContent = "";

    const invalid = Object.keys(rules).filter((name) => !validateField(form, name));
    if (invalid.length) {
      form.querySelector(".is-invalid").focus();
      return;
    }

    form.reset();
    success.textContent = "Cadastro validado com sucesso! Este é um site demonstrativo, nenhum dado foi enviado.";
  });

  /* Confirma antes de limpar */
  form.querySelector('[type="reset"]').addEventListener("click", (event) => {
    if (!window.confirm("Deseja limpar todos os campos do formulário?")) {
      event.preventDefault();
    }
  });

  form.addEventListener("reset", () => {
    clearErrors(form);
    success.textContent = "";
  });

  form.addEventListener("input", (event) => {
    if (rules[event.target.name]) {
      setError(form, event.target.name, "");
    }
    success.textContent = "";
  });
}

initTheme();
initReveal();
initDropdown();
initForm();
