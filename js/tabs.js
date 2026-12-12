document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");
  if (!tabButtons.length || !panels.length) return;

  const validIds = Array.from(panels).map((p) => p.id);

  function activate(id) {
    tabButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === id));
    panels.forEach((p) => p.classList.toggle("active", p.id === id));
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      activate(btn.dataset.tab);
    });
  });

  const requested = window.location.hash.replace("#", "");
  activate(validIds.includes(requested) ? requested : validIds[0]);
});
