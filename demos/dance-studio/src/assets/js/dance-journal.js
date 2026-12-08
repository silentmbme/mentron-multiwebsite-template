(() => {
  const browse = document.querySelector(".studio-journal-browse");
  const topics = [...browse.querySelectorAll("[data-topic]")];
  const status = document.querySelector("#journal-count");
  const cards = [...document.querySelectorAll("[data-journal-topic]")];
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  function filterArticles(selected) {
    const topic = selected.dataset.topic;
    topics.forEach((button) =>
      button.setAttribute("aria-pressed", String(button === selected)),
    );
    const visible = cards.filter((card) => {
      card.hidden = Boolean(topic) && card.dataset.journalTopic !== topic;
      return !card.hidden;
    });
    const count = visible.length;
    status.textContent = `${count} ${count === 1 ? "article" : "articles"}${topic ? " · " + topic : ""}`;
    window.ScrollTrigger?.refresh();
    if (window.gsap && !motion.matches) {
      gsap.fromTo(
        visible.map((card) => card.querySelector("a")),
        { y: 8 },
        {
          y: 0,
          duration: 0.35,
          stagger: 0.04,
          ease: "power2.out",
          overwrite: true,
        },
      );
    }
  }
  topics.forEach((button) =>
    button.addEventListener("click", () => filterArticles(button)),
  );
  browse.hidden = false;
})();
