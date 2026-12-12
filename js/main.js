// Shared behavior across all pages: mobile nav toggle + form-link wiring.

document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
      toggle.classList.toggle("open");
    });
  }

  // Highlight the current page in the nav.
  const here = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    if (a.getAttribute("href") === here) a.classList.add("active");
  });

  // Wire up any Google Form CTA buttons using js/config.js.
  // Expects elements like: <a class="form-cta" data-form="personalizedEmbroideryFormUrl">
  document.querySelectorAll("[data-form]").forEach((el) => {
    const key = el.getAttribute("data-form");
    const url = window.SETART_CONFIG && window.SETART_CONFIG[key];
    if (url) {
      el.href = url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      el.classList.remove("btn-disabled");
      el.textContent = el.dataset.readyLabel || el.textContent;
    } else {
      el.removeAttribute("href");
      el.classList.add("btn-disabled");
      el.setAttribute("aria-disabled", "true");
      el.textContent = "Coming Soon";
    }
  });
});

// Expose config on window for the wiring above (config.js defines a const, not a window property).
window.SETART_CONFIG = typeof SETART_CONFIG !== "undefined" ? SETART_CONFIG : {};
