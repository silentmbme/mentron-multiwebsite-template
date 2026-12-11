(() => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const nav = document.querySelector("[data-nw-nav]");
  const menuToggle = document.querySelector("[data-nw-menu-toggle]");
  const sectionsDropdown = document.querySelector("[data-nw-sections-dropdown]");
  const sectionsToggle = document.querySelector("[data-nw-sections-toggle]");
  const sectionsMenu = document.querySelector("[data-nw-sections-menu]");
  const searchToggle = document.querySelector("[data-nw-search-toggle]");
  const searchForm = document.querySelector("[data-nw-search-form]");
  const searchInput = document.querySelector("#nwSearch");
  const storyItems = [...document.querySelectorAll("[data-nw-story]")];
  const resultStatus = document.querySelector("[data-nw-results]");
  const loadStatus = document.querySelector("[data-nw-load-status]");
  const filterButtons = [...document.querySelectorAll("[data-nw-filter]")];
  let activeTopic = "All";
  let query = "";

  const updateStories = () => {
    let visible = 0;
    storyItems.forEach((story) => {
      const topicMatch =
        activeTopic === "All" || story.dataset.category === activeTopic;
      const textMatch =
        !query || story.textContent.toLowerCase().includes(query);
      const extraHidden =
        story.classList.contains("nw-article-card--extra") &&
        !story.classList.contains("is-visible");
      const show = topicMatch && textMatch && !extraHidden;
      story.classList.toggle("is-filtered", !show);
      if (show) visible += 1;
    });
    if (resultStatus)
      resultStatus.textContent = query
        ? `${visible} matching ${visible === 1 ? "story" : "stories"}`
        : activeTopic === "All"
          ? "Showing all stories"
          : `${visible} ${activeTopic.toLowerCase()} ${visible === 1 ? "story" : "stories"}`;
    if (loadStatus)
      loadStatus.textContent = `${visible} ${visible === 1 ? "story" : "stories"} selected by the newsroom`;
  };

  const setTopic = (topic) => {
    activeTopic = topic || "All";
    filterButtons.forEach((button) => {
      const active = button.dataset.nwFilter === activeTopic;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    nav
      ?.querySelectorAll("[data-nw-topic]")
      .forEach((link) =>
        link.classList.toggle(
          "is-active",
          link.dataset.nwTopic === activeTopic ||
            (activeTopic === "All" && link.dataset.nwTopic === "All"),
        ),
      );
    updateStories();
  };

  const setPrimaryNavOpen = (open) => {
    nav?.classList.toggle("is-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
    menuToggle?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    const icon = menuToggle?.querySelector("i");
    icon?.classList.toggle("ri-menu-3-line", !open);
    icon?.classList.toggle("ri-close-line", open);
  };

  const closePrimaryNav = () => setPrimaryNavOpen(false);

  filterButtons.forEach((button) =>
    button.addEventListener("click", () => setTopic(button.dataset.nwFilter)),
  );
  nav?.querySelectorAll("[data-nw-topic]").forEach((link) =>
    link.addEventListener("click", () => {
      setTopic(link.dataset.nwTopic);
      closePrimaryNav();
    }),
  );

  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    setPrimaryNavOpen(open);
  });

  const closeSections = () => {
    sectionsDropdown?.classList.remove("is-open");
    sectionsToggle?.setAttribute("aria-expanded", "false");
    if (sectionsMenu) sectionsMenu.hidden = true;
  };

  sectionsToggle?.addEventListener("click", () => {
    const open = sectionsToggle.getAttribute("aria-expanded") !== "true";
    sectionsToggle.setAttribute("aria-expanded", String(open));
    sectionsDropdown?.classList.toggle("is-open", open);
    if (sectionsMenu) sectionsMenu.hidden = !open;
  });

  sectionsMenu?.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      closeSections();
      closePrimaryNav();
    }),
  );

  document.addEventListener("click", (event) => {
    if (sectionsDropdown && !sectionsDropdown.contains(event.target)) closeSections();
  });
  document.addEventListener("click", (event) => {
    const path = event.composedPath();
    const clickedToggle = menuToggle && path.includes(menuToggle);
    if (
      nav?.classList.contains("is-open") &&
      !path.includes(nav) &&
      !clickedToggle
    ) closePrimaryNav();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (sectionsToggle?.getAttribute("aria-expanded") === "true") {
      closeSections();
      sectionsToggle.focus();
    }
    if (nav?.classList.contains("is-open")) {
      closePrimaryNav();
      menuToggle?.focus();
    }
  });

  searchToggle?.addEventListener("click", () => {
    const open = searchToggle.getAttribute("aria-expanded") !== "true";
    searchToggle.setAttribute("aria-expanded", String(open));
    searchToggle.setAttribute(
      "aria-label",
      open ? "Close search" : "Open search",
    );
    searchToggle.innerHTML = open
      ? '<i class="ri-close-line"></i>'
      : '<i class="ri-search-line"></i>';
    searchForm?.classList.toggle("is-open", open);
    if (open) searchInput?.focus();
  });
  searchInput?.addEventListener("input", () => {
    query = searchInput.value.trim().toLowerCase();
    updateStories();
  });
  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    window.location.href = `search.html?q=${encodeURIComponent(searchInput?.value.trim() || "")}`;
  });

  document
    .querySelector("[data-nw-load-more]")
    ?.addEventListener("click", (event) => {
      const button = event.currentTarget;
      document
        .querySelectorAll(".nw-article-card--extra")
        .forEach((card) => card.classList.add("is-visible"));
      button.setAttribute("disabled", "true");
      button.innerHTML = 'You\'re all caught up <i class="ri-check-line"></i>';
      updateStories();
      if (window.gsap && !reduceMotion)
        window.gsap.from(".nw-article-card--extra.is-visible", {
          y: 20,
          opacity: 0,
          stagger: 0.08,
          duration: 0.45,
          clearProps: "all",
        });
    });

  document.querySelectorAll("[data-nw-newsletter]").forEach((form) =>
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = form.parentElement.querySelector(
        "[data-nw-footer-status]",
      );
      if (status) status.textContent = "Thanks for joining the preview list.";
      form.reset();
      const button = form.querySelector("button");
      if (button) button.innerHTML = 'You\'re in <i class="ri-check-line"></i>';
    }),
  );

  const heroProgress = document.querySelector(".nw-hero__progress span");
  const heroCount = document.querySelector("[data-nw-hero-current]");
  const animateHeroCopy = (swiper) => {
    if (!window.gsap || reduceMotion) return;
    const activeCopy = swiper.slides[swiper.activeIndex]?.querySelectorAll(
      ".nw-hero-slide__copy > *",
    );
    if (!activeCopy?.length) return;
    window.gsap.killTweensOf(activeCopy);
    window.gsap.fromTo(
      activeCopy,
      { y: 18, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.55,
        stagger: 0.08,
        delay: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
      },
    );
  };
  if (window.Swiper && document.querySelector(".nw-hero-swiper")) {
    const heroSwiper = new window.Swiper(".nw-hero-swiper", {
      loop: true,
      speed: 850,
      effect: "fade",
      fadeEffect: { crossFade: true },
      autoplay: reduceMotion
        ? false
        : { delay: 6200, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: { nextEl: ".nw-hero-next", prevEl: ".nw-hero-prev" },
      on: {
        init(swiper) {
          const index = (swiper.realIndex || 0) + 1;
          if (heroCount) heroCount.textContent = String(index).padStart(2, "0");
          if (heroProgress) heroProgress.style.width = `${(index / 3) * 100}%`;
          animateHeroCopy(swiper);
        },
        slideChange(swiper) {
          const index = (swiper.realIndex || 0) + 1;
          if (heroCount) heroCount.textContent = String(index).padStart(2, "0");
          if (heroProgress) heroProgress.style.width = `${(index / 3) * 100}%`;
        },
        slideChangeTransitionStart(swiper) {
          animateHeroCopy(swiper);
        },
      },
    });
    if (reduceMotion) heroSwiper.autoplay?.stop();
  }

  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.from(".nw-utility, .nw-masthead, .nw-nav", {
      y: -14,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: "power2.out",
    });
    window.gsap.utils.toArray("[data-nw-reveal]").forEach((element) =>
      window.gsap.to(element, {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      }),
    );
    const lead = document.querySelector(".nw-mentron .fr-lead");
    if (lead) {
      window.gsap.fromTo(lead.querySelectorAll(".fr-latest, .fr-feature, .fr-rail"),
        { y: 26, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.75, stagger: 0.12, ease: "power3.out", delay: 0.18 },
      );
      const leadImage = lead.querySelector(".fr-feature > img");
      if (leadImage) window.gsap.fromTo(leadImage, { scale: 1.06 }, { scale: 1, duration: 1.25, ease: "power2.out", delay: 0.25 });
    }
    document.querySelectorAll(".nw-mentron .fr-feature, .nw-mentron .fr-big-card, .nw-mentron .fr-mini-story, .nw-mentron .fr-duo-story, .nw-mentron .fr-video-media").forEach((card) => {
      const image = card.querySelector("img");
      card.addEventListener("mouseenter", () => {
        window.gsap.to(card, { y: -4, duration: 0.24, ease: "power2.out" });
        if (image) window.gsap.to(image, { scale: 1.035, duration: 0.42, ease: "power2.out" });
      });
      card.addEventListener("mouseleave", () => {
        window.gsap.to(card, { y: 0, duration: 0.3, ease: "power2.out" });
        if (image) window.gsap.to(image, { scale: 1, duration: 0.5, ease: "power2.out" });
      });
    });
    document.querySelectorAll(".nw-mentron main section:not(.fr-breaking)").forEach((section) => {
      const copy = section.querySelectorAll(":scope > .fr-wrap > .fr-section-head h2, :scope > .fr-wrap > .fr-section-head nav, :scope > .fr-wrap > .fr-section-head .fr-more, .fr-feature h1, .fr-feature > p, .fr-big-card h3, .fr-big-card p, .fr-video h3, .fr-video p, .fr-opinion-grid h3, .fr-opinion-grid p, .fr-climate h3, .fr-climate p, .fr-culture h3, .fr-culture p, .fr-newsletter h2, .fr-newsletter p, .fr-membership h2, .fr-membership p");
      if (!copy.length) return;
      window.gsap.fromTo(copy,
        { y: 22, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.62, stagger: 0.075, ease: "power2.out", clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: section, start: "top 82%", once: true } },
      );
    });
    document.querySelectorAll('.nw-mentron a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    document.querySelectorAll(".nw-mentron .fr-big-card, .nw-mentron .fr-mini-story, .nw-mentron .fr-duo-story, .nw-mentron .fr-video-list a, .nw-mentron .fr-opinion-list a").forEach((card, index) => {
      window.gsap.fromTo(card,
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.58, delay: (index % 3) * 0.06, ease: "power2.out", clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: card, start: "top 91%", once: true } },
      );
      const image = card.querySelector("img");
      if (image) window.gsap.fromTo(image,
        { yPercent: 4, scale: 1.025 },
        { yPercent: 0, scale: 1, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.6 } },
      );
    });
  } else {
    document.querySelectorAll("[data-nw-reveal]").forEach((element) => {
      element.style.opacity = "1";
      element.style.transform = "none";
    });
  }
})();

(() => {
  const file = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nw-nav] a").forEach((link) => {
    const target = link.getAttribute("href");
    const active = target === file || file === "article-" + target;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const input = document.querySelector("#storyQuery");
  if (input) {
    input.value = new URLSearchParams(location.search).get("q") || "";
    const filter = () => {
      const query = input.value.trim().toLowerCase();
      let count = 0;
      document.querySelectorAll(".nw-page-card").forEach((card) => {
        const match = card.textContent.toLowerCase().includes(query);
        card.classList.toggle("is-filtered", !match);
        if (match) count++;
      });
      document.querySelector("[data-nw-results]").textContent = count
        ? `${count} stories found`
        : "No stories match. Try another subject or section.";
    };
    input.addEventListener("input", filter);
    filter();
  }
  document.querySelectorAll("[data-nw-demo-form]").forEach((form) =>
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      form.querySelector("[data-nw-form-status]").textContent =
        "Your details are valid. This preview has not sent or stored your information.";
    }),
  );
  document
    .querySelector(".nw-copy-link")
    ?.addEventListener("click", async (event) => {
      const button = event.currentTarget;
      try {
        await navigator.clipboard.writeText(location.href);
        button.textContent = "Link copied";
      } catch {
        button.textContent = "Copy the address from your browser";
      }
    });
})();
