(() => {
  const header = document.querySelector(".log-header");
  const syncStickyHeader = () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 48);
  syncStickyHeader();
  window.addEventListener("scroll", syncStickyHeader, { passive: true });

  const logNav = document.querySelector("#logNav");
  const logMobileQuery = window.matchMedia("(max-width: 991.98px)");
  const syncLogMobileMenu = (open) => {
    const locked = logMobileQuery.matches && open;
    header?.classList.toggle("is-menu-open", locked);
    document.documentElement.classList.toggle("log-nav-open", locked);
    document.body.classList.toggle("log-nav-open", locked);
  };
  logNav?.addEventListener("shown.bs.collapse", () => syncLogMobileMenu(true));
  logNav?.addEventListener("hidden.bs.collapse", () => syncLogMobileMenu(false));
  logNav?.addEventListener("click", (event) => {
    const link = event.target.closest("a:not(.dropdown-toggle)");
    if (!link || !logNav.classList.contains("show")) return;
    window.bootstrap?.Collapse.getOrCreateInstance(logNav).hide();
  });
  window.addEventListener(
    "resize",
    () => syncLogMobileMenu(logNav?.classList.contains("show") || false),
    { passive: true },
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const motionReady = !reducedMotion && window.gsap && window.ScrollTrigger;
  if (window.Swiper) {
    new Swiper(".log-services-swiper", {
      slidesPerView: 1,
      spaceBetween: 18,
      speed: 720,
      loop: true,
      autoplay: reducedMotion
        ? false
        : { delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: {
        nextEl: ".log-services-next",
        prevEl: ".log-services-prev",
      },
      pagination: { el: ".log-services-pagination", clickable: true },
      breakpoints: { 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } },
    });
    new Swiper(".log-reviews-swiper", {
      slidesPerView: 1.08,
      spaceBetween: 14,
      speed: 780,
      loop: true,
      autoplay: reducedMotion
        ? false
        : { delay: 4800, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: { nextEl: ".log-reviews-next", prevEl: ".log-reviews-prev" },
      pagination: { el: ".log-reviews-pagination", clickable: true },
      breakpoints: { 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } },
    });
  }
  if (motionReady) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".log-hero__content > *", {
      y: 25,
      autoAlpha: 0,
      duration: 0.75,
      stagger: 0.09,
      ease: "power3.out",
    });
    gsap.from(".log-hero__visual", {
      x: 35,
      autoAlpha: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.18,
    });
    gsap.from(".log-hero__route, .log-hero__alert", {
      y: 18,
      autoAlpha: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.55,
    });
    const reveal = (selector, trigger, options = {}) => {
      if (!document.querySelector(selector)) return;
      gsap.from(selector, {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger, start: "top 84%", once: true },
        ...options,
      });
    };
    reveal(
      ".log-service-hero__copy, .log-service-hero__visual",
      ".log-service-hero",
      { stagger: 0.14 },
    );
    reveal(
      ".log-detail-hero__copy, .log-detail-hero__visual",
      ".log-detail-hero",
      { stagger: 0.14 },
    );
    reveal(".log-service-tile", ".log-service-catalog", { stagger: 0.12 });
    reveal(".log-service-layer__panel", ".log-service-layer");
    reveal(
      ".log-detail-metrics article, .log-detail-capabilities article, .log-detail-step",
      ".log-detail-intro, .log-detail-capabilities, .log-detail-steps",
      { stagger: 0.1 },
    );
    reveal(
      ".log-feature-hero__copy, .log-feature-hero__visual",
      ".log-feature-hero",
      { stagger: 0.14 },
    );
    reveal(".log-pricing-page__plan", ".log-pricing-page__plans", {
      stagger: 0.12,
    });
    reveal(
      ".log-pricing-compare__row, .log-pricing-page__faq .accordion-item",
      ".log-pricing-compare, .log-pricing-page__faq",
      { stagger: 0.08 },
    );
    reveal(".log-contact-panel, .log-contact-form", ".log-contact-main", {
      stagger: 0.14,
    });
    reveal(".log-contact-map__visual", ".log-contact-map");
    reveal(".log-contact-next__steps article", ".log-contact-next", {
      stagger: 0.1,
    });
    reveal(
      ".log-about-story__visual, .log-about-story__copy",
      ".log-about-story",
      { stagger: 0.16 },
    );
    reveal(".log-about-stats > div", ".log-about-stats", { stagger: 0.1 });
    reveal(".log-about-principles__grid article", ".log-about-principles", {
      stagger: 0.12,
    });
    reveal(".log-about-cta__panel > *", ".log-about-cta", { stagger: 0.12 });
    reveal(".log-feature-pillars article", ".log-feature-pillars", {
      stagger: 0.12,
    });
    reveal(".log-feature-control__panel", ".log-feature-control");
    reveal(
      ".log-feature-automation__list span, .log-feature-automation__visual",
      ".log-feature-automation",
      { stagger: 0.1 },
    );
    reveal(".log-feature-insights__grid article", ".log-feature-insights", {
      stagger: 0.12,
    });
    reveal(".log-trust__track img", ".log-trust", { stagger: 0.08 });
    reveal(".log-service-card", ".log-services", { stagger: 0.12 });
    reveal(".log-statement__copy, .log-statement__visual", ".log-statement", {
      stagger: 0.16,
    });
    reveal(".log-dashboard", ".log-control");
    reveal(".log-solution-card, .log-solutions__visual", ".log-solutions", {
      stagger: 0.12,
    });
    reveal(
      ".log-transport__panel, .log-transport__status span",
      ".log-transport",
      { stagger: 0.12 },
    );
    reveal(
      ".log-partners__intro, .log-partners__stats span, .log-partners__grid b",
      ".log-partners",
      { stagger: 0.08 },
    );
    reveal(".log-feature-card", ".log-feature-grid", { stagger: 0.1 });
    reveal(".log-network__visual, .log-network__copy", ".log-network", {
      stagger: 0.16,
    });
    reveal(".log-workflow__grid article", ".log-workflow", { stagger: 0.12 });
    reveal(".log-app__visual, .log-app__stores", ".log-app", { stagger: 0.12 });
    reveal(".log-plan", ".log-pricing", { stagger: 0.12 });
    reveal(".log-review", ".log-reviews", { stagger: 0.12 });
    reveal(".log-accordion .accordion-item", ".log-faq", { stagger: 0.1 });
    document
      .querySelectorAll(
        ".log-service-card, .log-feature-card, .log-solution-card, .log-workflow__grid article, .log-plan, .log-review",
      )
      .forEach((card) => {
        card.addEventListener("pointerenter", () =>
          gsap.to(card, { y: -6, duration: 0.25, ease: "power2.out" }),
        );
        card.addEventListener("pointerleave", () =>
          gsap.to(card, { y: 0, duration: 0.25, ease: "power2.out" }),
        );
      });
    const heroImage = document.querySelector(".log-hero__visual img");
    if (heroImage)
      gsap.to(heroImage, {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: ".log-hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    const networkImage = document.querySelector(".log-network__visual img");
    if (networkImage)
      gsap.to(networkImage, {
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".log-network",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    document.querySelectorAll("[data-log-count]").forEach((counter) => {
      const target = Number(counter.dataset.logCount);
      const state = { value: 0 };
      gsap.to(state, {
        value: target,
        duration: 1.4,
        ease: "power2.out",
        scrollTrigger: { trigger: counter, start: "top 88%", once: true },
        onUpdate: () => {
          counter.textContent = Math.round(state.value);
        },
      });
    });
  }
  const links = [
    ...document.querySelectorAll(
      '.log-nav .nav-link[href*="#"], .log-nav .dropdown-menu a[href*="#"]',
    ),
  ];
  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        links.forEach((link) => {
          const active =
            link.getAttribute("href").split("#")[1] === visible.target.id;
          link.classList.toggle("is-active", active);
          const toggle = link
            .closest(".dropdown")
            ?.querySelector(".dropdown-toggle");
          if (toggle) toggle.classList.toggle("is-active", active);
        });
      },
      { rootMargin: "-24% 0px -60% 0px", threshold: [0.15, 0.45] },
    );
    sections.forEach((section) => observer.observe(section));
  }
  const currentPage = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".log-nav .nav-link").forEach((link) => {
    const targetPage = new URL(link.href, location.href).pathname
      .split("/")
      .pop();
    if (targetPage !== currentPage || link.hash) return;
    document.querySelectorAll(".log-nav .nav-link").forEach((item) => {
      item.classList.remove("is-active");
      item.removeAttribute("aria-current");
    });
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  });
  document.querySelectorAll(".log-nav .dropdown").forEach((dropdown) => {
    const currentChild = [
      ...dropdown.querySelectorAll(".dropdown-menu a"),
    ].some(
      (link) =>
        new URL(link.href, location.href).pathname.split("/").pop() ===
          currentPage && !link.hash,
    );
    if (currentChild)
      dropdown.querySelector(".dropdown-toggle")?.classList.add("is-active");
  });
  document.querySelectorAll("[data-billing]").forEach((button) => {
    button.addEventListener("click", () => {
      const annual = button.dataset.billing === "annual";
      document
        .querySelectorAll("[data-billing]")
        .forEach((item) =>
          item.setAttribute("aria-pressed", String(item === button)),
        );
      document
        .querySelectorAll("[data-monthly][data-annual]")
        .forEach((price) => {
          price.textContent = annual
            ? price.dataset.annual
            : price.dataset.monthly;
        });
      document
        .querySelectorAll(".log-pricing-page__billing-note")
        .forEach((note) => {
          note.textContent = annual ? "Billed annually" : "Billed monthly";
        });
      document.querySelectorAll(".log-plan__price small").forEach((period) => {
        if (period.textContent.includes("month"))
          period.textContent = annual ? "/ month, billed yearly" : "/ month";
      });
    });
  });
  const contactForm = document.querySelector("#logContactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const status = document.querySelector("#contactFormStatus");
      if (status)
        status.textContent =
          "Your inquiry is ready. Connect this demo form to your inbox to receive submissions.";
      contactForm.reset();
    });
  }
})();
