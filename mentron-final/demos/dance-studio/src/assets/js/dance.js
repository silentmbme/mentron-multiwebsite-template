(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const track = document.querySelector("#class-track");
  const previous = document.querySelector('[data-shift="-1"]');
  const next = document.querySelector('[data-shift="1"]');
  const navigation = document.querySelector("#studio-nav");
  const dialog = document.querySelector("#studio-dialog");
  const content = document.querySelector("#studio-dialog-content");
  const galleryControls = document.querySelector("#studio-gallery-controls");
  const photoCount = document.querySelector("#studio-photo-count");
  const photoIds = [...document.querySelectorAll('template[id^="photo-"]')].map(
    (template) => template.id,
  );
  const sliderMeter = document.querySelector(".studio-slider-meter > span");
  const sliderCount = document.querySelector("#class-slider-count");
  const style = document.querySelector("#plan-style");
  const level = document.querySelector("#plan-level");
  const result = document.querySelector("#plan-result");

  function updateSlider() {
    const distance = track.scrollWidth - track.clientWidth;
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= distance - 2;
    sliderMeter.style.setProperty(
      "--position",
      distance > 0 ? Math.min(1, Math.max(0, track.scrollLeft / distance)) : 1,
    );
    if (sliderCount) {
      const viewport = track.getBoundingClientRect();
      const visible = [...track.children]
        .map((card, index) => {
          const cardBounds = card.getBoundingClientRect();
          const width =
            Math.min(cardBounds.right, viewport.right) -
            Math.max(cardBounds.left, viewport.left);
          return width >= cardBounds.width / 2 ? index + 1 : 0;
        })
        .filter(Boolean);
      const first = visible[0] ?? 1;
      const last = visible.at(-1) ?? first;
      sliderCount.textContent = `${first === last ? first : first + "–" + last} / ${track.children.length}`;
    }
  }

  if (track) {
    function moveSlider(direction) {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = track.firstElementChild.getBoundingClientRect().width + gap;
      track.scrollBy({
        left: step * direction,
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
    }
    [previous, next].forEach((button) => {
      button.addEventListener("click", () =>
        moveSlider(Number(button.dataset.shift)),
      );
    });
    track.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      moveSlider(event.key === "ArrowLeft" ? -1 : 1);
    });
    track.addEventListener("scroll", updateSlider, { passive: true });
    new ResizeObserver(updateSlider).observe(track);
    updateSlider();
  }

  let opener;
  let focusPlanner = false;
  let photoIndex = -1;
  function renderPanel(id) {
    const template = document.getElementById(id);
    content.replaceChildren(template.content.cloneNode(true));
    const classLevel = document.querySelector("#class-level-filter");
    const plannerLink = content.querySelector("[data-plan]");
    if (classLevel && plannerLink) {
      const target = new URL(plannerLink.href);
      target.searchParams.set("level", classLevel.value);
      plannerLink.href = target.href;
    }
    if (window.gsap && !reducedMotion.matches) {
      gsap.from(content.firstElementChild, {
        opacity: 0.6,
        duration: 0.35,
        ease: "power2.out",
      });
    }
  }

  function stepPhoto(direction) {
    photoIndex = (photoIndex + direction + photoIds.length) % photoIds.length;
    renderPanel(photoIds[photoIndex]);
    const title = content.querySelector("h2").textContent;
    photoCount.textContent = `${title} · ${photoIndex + 1} / ${photoIds.length}`;
  }

  document.querySelectorAll("[data-panel]").forEach((button) => {
    button.addEventListener("click", () => {
      photoIndex = photoIds.indexOf(button.dataset.panel);
      galleryControls.hidden = photoIndex < 0;
      if (photoIndex < 0) renderPanel(button.dataset.panel);
      else stepPhoto(0);
      opener = button;
      dialog.showModal();
    });
  });
  galleryControls.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () =>
      stepPhoto(Number(button.dataset.photoShift)),
    );
  });
  dialog.addEventListener("keydown", (event) => {
    if (photoIndex < 0 || !["ArrowLeft", "ArrowRight"].includes(event.key))
      return;
    event.preventDefault();
    stepPhoto(event.key === "ArrowLeft" ? -1 : 1);
  });
  content.addEventListener("click", (event) => {
    const link = event.target.closest("[data-plan]");
    if (
      !link ||
      !style ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    style.value = link.dataset.plan;
    const previewLevel = new URL(link.href).searchParams.get("level");
    if ([...level.options].some((option) => option.value === previewLevel))
      level.value = previewLevel;
    result.textContent = "";
    focusPlanner = true;
    dialog.close();
  });
  dialog.addEventListener("close", () => {
    content.replaceChildren();
    galleryControls.hidden = true;
    photoIndex = -1;
    if (focusPlanner) {
      focusPlanner = false;
      document.querySelector("#plan-a-class").scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
      });
      style.focus({ preventScroll: true });
    } else {
      opener?.focus({ preventScroll: true });
    }
  });

  const planner = document.querySelector("#class-planner");
  const requestedStyle = new URLSearchParams(location.search).get("style");
  if (
    style &&
    [...style.options].some((option) => option.value === requestedStyle)
  )
    style.value = requestedStyle;
  const requestedLevel = new URLSearchParams(location.search).get("level");
  if (
    level &&
    [...level.options].some((option) => option.value === requestedLevel)
  )
    level.value = requestedLevel;
  planner?.addEventListener("change", () => {
    result.textContent = "";
  });
  planner?.addEventListener("submit", (event) => {
    event.preventDefault();
    const label = style.selectedOptions[0].textContent;
    result.textContent =
      level.value === "beginner"
        ? `Suggested starting point: ${label}, beginner level. Ask your instructor about footwear before class.`
        : `Suggested starting point: ${label}, open level. Start with the warm-up and adapt the combinations to your pace.`;
  });
  const navigationLinks = [...navigation.querySelectorAll("a")];
  navigationLinks.forEach((link) => {
    if (track && link.getAttribute("href") === "index.html")
      link.setAttribute("href", "#top");
    link.addEventListener("click", () =>
      window.bootstrap?.Collapse.getInstance(navigation)?.hide(),
    );
  });

  function markCurrentSection() {
    const current = navigationLinks
      .filter(
        (link) =>
          link.getAttribute("href").startsWith("#") &&
          document.querySelector(link.hash).getBoundingClientRect().top <=
            innerHeight * 0.4,
      )
      .sort(
        (a, b) =>
          document.querySelector(b.hash).getBoundingClientRect().top -
          document.querySelector(a.hash).getBoundingClientRect().top,
      )[0];
    navigationLinks.forEach((link) => {
      if (link === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  let pending = false;
  addEventListener(
    "scroll",
    () => {
      if (!track || pending) return;
      pending = true;
      requestAnimationFrame(() => {
        markCurrentSection();
        pending = false;
      });
    },
    { passive: true },
  );
  if (track) markCurrentSection();
  else {
    const activePage = navigationLinks.find(
      (link) => new URL(link.href).pathname === location.pathname && !link.hash,
    );
    if (activePage) activePage.setAttribute("aria-current", "page");
    else if (document.querySelector(".studio-article-head"))
      navigation
        .querySelector('a[href="journal.html"]')
        ?.setAttribute("aria-current", "location");
  }

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    if (document.querySelector(".studio-hero-image")) {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".studio-hero-image", { scale: 1.07, duration: 1.6 })
        .from(
          ".studio-hero-main h1 b",
          { yPercent: 110, duration: 1, stagger: 0.12 },
          0.15,
        )
        .from(
          ".studio-hero-main .studio-button, .studio-hero-bottom > *",
          { y: 16, duration: 0.65, stagger: 0.1 },
          0.4,
        );
      gsap.to(".studio-hero-image", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".studio-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }
    if (document.querySelector(".studio-callout-image"))
      gsap.fromTo(
        ".studio-callout-image",
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: ".studio-callout",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );
    document.querySelectorAll("[data-dance-reveal]").forEach((element) => {
      gsap.from(element, {
        y: 26,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 94%", once: true },
      });
    });
    document.querySelectorAll("[data-dance-stagger]").forEach((group) => {
      gsap.from(group.children, {
        y: 22,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 94%", once: true },
      });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });
})();
