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
    btn.addEventListener("click", () => {
      activate(btn.dataset.tab);
      history.replaceState(null, "", "#" + btn.dataset.tab);
      document.querySelector(".tabs-bar").scrollIntoView({ block: "start" });
    });
  });

  const requested = window.location.hash.replace("#", "");
  activate(validIds.includes(requested) ? requested : validIds[0]);
});
