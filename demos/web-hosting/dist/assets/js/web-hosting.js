(() => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const header = document.querySelector("[data-wh-header]");
  const menuToggle = document.querySelector("[data-wh-menu-toggle]");
  const nav = document.querySelector("[data-wh-nav]");

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  nav?.querySelectorAll("a").forEach((link) => {
    const target = new URL(link.href, window.location.href);
    if (target.pathname.split("/").pop() === currentPage && !target.hash)
      link.setAttribute("aria-current", "page");
  });

  const setNavigationOpen = (open) => {
    nav?.classList.toggle("is-open", open);
    menuToggle?.setAttribute("aria-expanded", String(open));
    menuToggle?.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation",
    );
    const icon = menuToggle?.querySelector("i");
    icon?.classList.toggle("ri-menu-3-line", !open);
    icon?.classList.toggle("ri-close-line", open);
  };

  const closeNavigation = () => setNavigationOpen(false);

  const setHeader = () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 32);
  setHeader();
  window.addEventListener("scroll", setHeader, { passive: true });

  menuToggle?.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    setNavigationOpen(open);
  });
  nav?.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", closeNavigation),
  );
  document.addEventListener("click", (event) => {
    const path = event.composedPath();
    if (nav?.classList.contains("is-open") && !path.includes(header))
      closeNavigation();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav?.classList.contains("is-open")) {
      closeNavigation();
      menuToggle?.focus();
    }
  });

  const regionName = document.querySelector("[data-wh-region-name]");
  const regionCount = document.querySelector("[data-wh-region-count]");
  const regionLatency = document.querySelector("[data-wh-region-latency]");
  document.querySelectorAll("[data-wh-region]").forEach((button) =>
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-wh-region]").forEach((region) => {
        const active = region === button;
        region.classList.toggle("is-active", active);
        region.setAttribute("aria-pressed", String(active));
      });
      if (regionName) regionName.textContent = button.dataset.whRegion;
      if (regionCount) regionCount.textContent = button.dataset.whPops;
      if (regionLatency)
        regionLatency.textContent = `${button.dataset.whLatency}ms`;
      if (window.gsap && !reduceMotion) {
        window.gsap.fromTo(
          [regionName, regionCount, regionLatency].filter(Boolean),
          { y: 5, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            duration: 0.28,
            stagger: 0.035,
            clearProps: "all",
          },
        );
      }
    }),
  );

  const tabContent = [
    [
      "ELASTIC BY DESIGN",
      "Give every release the room it needs. Resources scale with real demand, without guesswork or a replatforming project.",
    ],
    [
      "PROTECTED AT EVERY LAYER",
      "Practical security controls, active monitoring, and recovery plans are part of the operating model from day one.",
    ],
    [
      "REAL PEOPLE, REAL CONTEXT",
      "Talk directly with engineers who know your architecture and can help you make the next call with confidence.",
    ],
  ];
  const tabKicker = document.querySelector("[data-wh-platform-kicker]");
  const tabCopy = document.querySelector("[data-wh-platform-copy]");
  document.querySelectorAll("[data-wh-platform-tab]").forEach((button) =>
    button.addEventListener("click", () => {
      const selected = Number(button.dataset.whPlatformTab);
      document.querySelectorAll("[data-wh-platform-tab]").forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      if (window.gsap && !reduceMotion) {
        window.gsap.fromTo(
          [tabKicker, tabCopy],
          { y: 8, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.32,
            stagger: 0.06,
            clearProps: "all",
          },
        );
      }
      if (tabKicker) tabKicker.textContent = tabContent[selected][0];
      if (tabCopy) tabCopy.textContent = tabContent[selected][1];
    }),
  );

  if (window.Swiper) {
    const reviewCount = document.querySelector("[data-wh-review-count]");
    const reviewProgress = document.querySelector(".wh-review__progress span");
    const reviewSwiper = new window.Swiper(".wh-review-swiper", {
      slidesPerView: 1,
      speed: 850,
      effect: "fade",
      fadeEffect: { crossFade: true },
      loop: true,
      autoplay: reduceMotion
        ? false
        : { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: { nextEl: ".wh-review-next", prevEl: ".wh-review-prev" },
      on: {
        init(swiper) {
          if (reviewCount)
            reviewCount.innerHTML = `${String(swiper.realIndex + 1).padStart(2, "0")} <i>/ 03</i>`;
          if (reviewProgress)
            reviewProgress.style.width = `${((swiper.realIndex + 1) / 3) * 100}%`;
        },
        slideChange(swiper) {
          if (reviewCount)
            reviewCount.innerHTML = `${String(swiper.realIndex + 1).padStart(2, "0")} <i>/ 03</i>`;
          if (reviewProgress)
            reviewProgress.style.width = `${((swiper.realIndex + 1) / 3) * 100}%`;
        },
      },
    });
    if (reduceMotion) reviewSwiper?.autoplay?.stop();

    const storySwiper = new window.Swiper(".wh-story-swiper", {
      slidesPerView: 1.08,
      spaceBetween: 14,
      speed: 750,
      grabCursor: true,
      breakpoints: {
        640: { slidesPerView: 2, spaceBetween: 16 },
        1024: { slidesPerView: 3, spaceBetween: 18 },
      },
      navigation: { nextEl: ".wh-story-next", prevEl: ".wh-story-prev" },
      on: {
        slideChange(swiper) {
          const progress = document.querySelector(".wh-story-progress span");
          if (progress)
            progress.style.width = `${((swiper.realIndex + 1) / swiper.slides.length) * 100}%`;
        },
      },
    });
    if (storySwiper && !reduceMotion) storySwiper.autoplay?.start();
  }

  document.querySelectorAll("[data-wh-newsletter]").forEach((form) =>
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = document.querySelector("[data-wh-newsletter-status]");
      if (status)
        status.textContent =
          "Youâ€™re on the list. Look out for the next infrastructure note.";
      form.reset();
    }),
  );

  document.querySelectorAll("[data-wh-contact]").forEach((form) =>
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const fields = new FormData(form);
      const subject = `Mentron Cloud enquiry: ${fields.get("topic")}`;
      const body = [
        `Name: ${fields.get("name")}`,
        `Work email: ${fields.get("email")}`,
        `Company: ${fields.get("company") || "Not provided"}`,
        `Topic: ${fields.get("topic")}`,
        "",
        "Context:",
        fields.get("message"),
      ].join("\n");
      const status = form.querySelector("[data-wh-contact-status]");
      if (status)
        status.textContent =
          "Opening your email app with your note ready to send.";
      window.location.href = `mailto:hello@mentron.cloud?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }),
  );

  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const intro = window.gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(
        ".wh-hero__copy > *",
        { y: 32, opacity: 0, duration: 0.85, stagger: 0.11 },
        0.25,
      )
      .from(".wh-hero__dashboard", { y: 35, opacity: 0, duration: 1 }, 0.55)
      .from(".wh-hero__foot", { opacity: 0, duration: 0.6 }, 1.05)
      .to(
        ".wh-chart-line",
        { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" },
        0.7,
      );
    window.gsap.to(".wh-hero__image", {
      scale: 1.1,
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: ".wh-hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    window.gsap.to("[data-wh-float]", {
      y: -12,
      duration: 3.8,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
    window.gsap.utils.toArray("[data-wh-reveal]").forEach((element) =>
      window.gsap.to(element, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 87%", once: true },
      }),
    );
    window.gsap.utils.toArray("[data-wh-stagger]").forEach((element) =>
      window.gsap.from(element, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 83%", once: true },
      }),
    );
    window.gsap.utils.toArray("[data-wh-counter]").forEach((element) => {
      const value = Number(element.dataset.whCounter);
      window.gsap.fromTo(
        element,
        { textContent: 0 },
        {
          textContent: value,
          duration: 1.8,
          snap: { textContent: 1 },
          ease: "power1.out",
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
        },
      );
    });

    // Reveal any content cards that do not already opt into a custom reveal.
    window.gsap.utils
      .toArray(
        "#main-content section article:not([data-wh-reveal]):not(.wh-story)",
      )
      .forEach((element) => {
        window.gsap.fromTo(
          element,
          { y: 26, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.72,
            ease: "power2.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

    // Give repeated cards a small image/icon response without changing layout.
    const hoverCards = window.gsap.utils.toArray(
      ".wh-service-detail, .wh-plan, .wh-case, .wh-region-grid article, .wh-network-approach__grid > article, .wh-service-rail article, .wh-plan-journey article, .wh-story",
    );
    hoverCards.forEach((card) => {
      const image = card.querySelector("img");
      const icon = card.querySelector("i");
      const enter = () => {
        if (image)
          window.gsap.to(image, {
            scale: 1.045,
            duration: 0.55,
            ease: "power2.out",
            overwrite: true,
          });
        if (icon)
          window.gsap.to(icon, {
            y: -2,
            rotate: 5,
            duration: 0.28,
            ease: "power2.out",
            overwrite: true,
          });
      };
      const leave = () => {
        if (image)
          window.gsap.to(image, {
            scale: 1,
            duration: 0.65,
            ease: "power2.out",
            overwrite: true,
          });
        if (icon)
          window.gsap.to(icon, {
            y: 0,
            rotate: 0,
            duration: 0.32,
            ease: "power2.out",
            overwrite: true,
          });
      };
      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointerleave", leave);
      card.addEventListener("focusin", enter);
      card.addEventListener("focusout", leave);
    });

    // Nudge directional icons on links and buttons for clear interaction feedback.
    window.gsap.utils
      .toArray(
        ".wh-button, .wh-header-cta, .wh-text-link, .wh-footer__main a, .wh-story-controls button",
      )
      .forEach((control) => {
        const icon = control.querySelector("i");
        if (!icon) return;
        const nudge = () =>
          window.gsap.to(icon, {
            x: 3,
            y: -2,
            duration: 0.22,
            ease: "power2.out",
            overwrite: true,
          });
        const reset = () =>
          window.gsap.to(icon, {
            x: 0,
            y: 0,
            duration: 0.25,
            ease: "power2.out",
            overwrite: true,
          });
        control.addEventListener("pointerenter", nudge);
        control.addEventListener("pointerleave", reset);
        control.addEventListener("focusin", nudge);
        control.addEventListener("focusout", reset);
      });

    window.ScrollTrigger.refresh();
  } else {
    document.querySelectorAll("[data-wh-reveal]").forEach((element) => {
      element.style.opacity = 1;
      element.style.transform = "none";
    });
  }
})();
