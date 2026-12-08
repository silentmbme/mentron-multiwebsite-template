(() => {
  const article = document.querySelector(".studio-guide");
  const meter = document.querySelector(".studio-reading-progress > span");
  const chapters = [...article.querySelectorAll("aside nav a")].map((link) => ({
    link,
    section: document.querySelector(link.hash),
  }));
  const checklist = article.querySelector(".studio-practice-list");
  const steps = [...checklist.querySelectorAll("input")];
  const status = article.querySelector(".studio-practice-status");

  function updatePractice() {
    const completed = steps.filter((step) => step.checked).length;
    status.textContent = `${completed} of ${steps.length} steps complete`;
  }
  checklist.addEventListener("change", updatePractice);
  updatePractice();

  let frame = 0;
  function updateReading() {
    frame = 0;
    const bounds = article.getBoundingClientRect();
    const progress = (innerHeight - bounds.top) / Math.max(1, bounds.height);
    meter.style.transform = `scaleX(${Math.max(0, Math.min(1, progress))})`;

    let current = null;
    chapters.forEach((chapter) => {
      if (chapter.section.getBoundingClientRect().top <= innerHeight * 0.32)
        current = chapter;
    });
    chapters.forEach((chapter) => {
      if (chapter === current)
        chapter.link.setAttribute("aria-current", "location");
      else chapter.link.removeAttribute("aria-current");
    });
  }

  function scheduleReading() {
    if (!frame) frame = requestAnimationFrame(updateReading);
  }
  addEventListener("scroll", scheduleReading, { passive: true });
  addEventListener("resize", scheduleReading);
  article.querySelector("details").addEventListener("toggle", scheduleReading);
  updateReading();
})();
