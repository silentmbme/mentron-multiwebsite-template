(() => {
  const style = document.querySelector("#class-style-filter");
  const level = document.querySelector("#class-level-filter");
  const status = document.querySelector("#class-list-status");
  const cards = [...document.querySelectorAll("[data-class-style]")];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function updateClasses() {
    const visible = cards.filter((card) => {
      card.hidden =
        style.value !== "all" && style.value !== card.dataset.classStyle;
      card.querySelectorAll("[data-class-level]").forEach((description) => {
        description.hidden = description.dataset.classLevel !== level.value;
      });
      const link = card.querySelector("[data-class-planner]");
      const target = new URL(link.href);
      target.searchParams.set("level", level.value);
      link.href = target.href;
      return !card.hidden;
    });
    const label = level.value === "open" ? "open-level" : "beginner";
    status.textContent = `${visible.length} ${label} ${visible.length === 1 ? "class" : "classes"}`;
    if (window.gsap && !reducedMotion.matches) {
      gsap.fromTo(
        visible.map((card) => card.querySelector(".studio-class-entry-copy")),
        { y: 8 },
        { y: 0, stagger: 0.05, duration: 0.3, overwrite: true },
      );
    }
    window.ScrollTrigger?.refresh();
  }
  style.addEventListener("change", updateClasses);
  level.addEventListener("change", updateClasses);
  document
    .querySelector(".studio-class-filters")
    .addEventListener("submit", (event) => event.preventDefault());
  document.querySelectorAll("[data-pick-level]").forEach((link) => {
    link.addEventListener("click", () => {
      style.value = "all";
      level.value = link.dataset.pickLevel;
      updateClasses();
    });
  });
  if (style.value !== "all" || level.value !== "beginner") updateClasses();
})();
