(function () {
  "use strict";

  const page = document.querySelector(".corporate-blog");
  if (!page) return;
  page.dataset.blogReady = "true";

  const cards = [...page.querySelectorAll("[data-blog-card]")];
  const filters = [...page.querySelectorAll("[data-blog-filter]")];
  const search = page.querySelector("[data-blog-search]");
  const emptyState = page.querySelector("[data-blog-empty]");
  let activeCategory = "all";

  function updateFeed() {
    const term = (search?.value || "").trim().toLowerCase();
    let visible = 0;
    cards.forEach((card) => {
      const categories = (card.dataset.blogCategory || "").split(" ");
      const categoryMatch =
        activeCategory === "all" || categories.includes(activeCategory);
      const textMatch = !term || card.textContent.toLowerCase().includes(term);
      const show = categoryMatch && textMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (emptyState) emptyState.hidden = visible !== 0;
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.blogFilter || "all";
      filters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      updateFeed();
    });
  });
  search?.addEventListener("input", updateFeed);

  page.querySelectorAll("[data-blog-newsletter]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      const status = form.querySelector("[data-blog-newsletter-status]");
      if (status)
        status.textContent =
          "You are on the list. Watch your inbox for the next briefing.";
      form.reset();
      form.classList.remove("was-validated");
    });
  });

  page.querySelectorAll("[data-copy-link]").forEach((button) => {
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        button.classList.add("is-copied");
        const label = button.querySelector("span");
        if (label) label.textContent = "Link copied";
      } catch {
        window.prompt("Copy this article link", window.location.href);
      }
    });
  });

  const progress = page.querySelector("[data-reading-progress]");
  const article = page.querySelector("[data-blog-article]");
  if (progress && article) {
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.fromTo(
        progress,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: article,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15,
          },
        },
      );
    } else {
      const updateProgress = () => {
        const rect = article.getBoundingClientRect();
        const distance = Math.max(1, article.offsetHeight - window.innerHeight);
        const value = Math.min(1, Math.max(0, -rect.top / distance));
        progress.style.transform = `scaleX(${value})`;
      };
      window.addEventListener("scroll", updateProgress, { passive: true });
      updateProgress();
    }
  }

  const commentForm = page.querySelector("[data-blog-comment-form]");
  commentForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!commentForm.checkValidity()) {
      commentForm.classList.add("was-validated");
      return;
    }
    const status = commentForm.querySelector("[data-blog-comment-status]");
    if (status)
      status.textContent =
        "Thanks. Your response has been received for review.";
    commentForm.reset();
    commentForm.classList.remove("was-validated");
  });
})();
