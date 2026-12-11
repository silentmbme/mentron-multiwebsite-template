(() => {
  const syncActiveNavigation = () => {
    const file = window.location.pathname.split("/").pop() || "index.html";
    const hash = window.location.hash;
    let activeHref = "index.html#home";

    if (file === "about.html") activeHref = "about.html";
    else if (file === "contact.html") activeHref = "contact.html";
    else if (file === "projects.html" || file.startsWith("project-")) {
      activeHref = "projects.html";
    } else if (file === "services.html" || file.startsWith("service-")) {
      activeHref = "services.html";
    } else if (file === "index.html" && hash === "#process") {
      activeHref = "index.html#process";
    }

    document.querySelectorAll(".build-nav .nav-link").forEach((link) => {
      const active = link.getAttribute("href") === activeHref;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };
  syncActiveNavigation();
  window.addEventListener("hashchange", syncActiveNavigation);

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const motionReady = !reducedMotion && window.gsap && window.ScrollTrigger;
  document.querySelector(".build-hero")?.removeAttribute("id");
  const formatNumber = (value) => Number(value).toLocaleString("en-US");
  const runHeroStats = (slide) => {
    slide?.querySelectorAll("[data-count]").forEach((counter) => {
      const target = Number(counter.dataset.count || 0);
      const suffix = counter.dataset.suffix || "";
      if (reducedMotion) {
        counter.textContent = `${formatNumber(target)}${suffix}`;
        return;
      }
      const started = performance.now();
      const duration = 820;
      const tick = (now) => {
        const progress = Math.min((now - started) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = `${formatNumber(Math.round(target * eased))}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };
  const animateHeroSlide = (slide) => {
    if (!motionReady || !slide) return;
    const copy = slide.querySelector(".build-reference-hero__content");
    const image = slide.querySelector(".build-reference-hero__image");
    if (!copy || !image) return;
    gsap.killTweensOf([...copy.children, image]);
    gsap.fromTo(
      copy.children,
      { x: -24, autoAlpha: 0 },
      {
        x: 0,
        autoAlpha: 1,
        duration: 0.68,
        stagger: 0.09,
        ease: "power3.out",
        delay: 0.08,
      },
    );
    gsap.fromTo(
      image,
      { x: 35, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" },
    );
  };
  let heroSwiper;
  if (window.Swiper) {
    heroSwiper = new Swiper(".build-hero-swiper", {
      slidesPerView: 1,
      loop: true,
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: 1100,
      autoplay: reducedMotion
        ? false
        : { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: { nextEl: ".build-hero-next", prevEl: ".build-hero-prev" },
      on: {
        init(swiper) {
          runHeroStats(swiper.slides[swiper.activeIndex]);
        },
        slideChangeTransitionStart(swiper) {
          const slide = swiper.slides[swiper.activeIndex];
          const active = swiper.realIndex + 1;
          const current = document.querySelector(".build-hero-swiper__count b");
          if (current) current.textContent = String(active).padStart(2, "0");
          runHeroStats(slide);
          animateHeroSlide(slide);
        },
      },
    });
    new Swiper(".build-projects-swiper", {
      slidesPerView: 1,
      spaceBetween: 18,
      speed: 700,
      rewind: true,
      autoplay: reducedMotion
        ? false
        : { delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: {
        nextEl: ".build-projects-next",
        prevEl: ".build-projects-prev",
      },
      pagination: { el: ".build-projects-pagination", clickable: true },
      breakpoints: {
        768: { slidesPerView: 1.45 },
        1100: { slidesPerView: 2.15 },
      },
    });
  }
  if (motionReady) {
    gsap.registerPlugin(ScrollTrigger);
    const reveal = (selector, trigger, options = {}) => {
      if (!document.querySelector(selector)) return;
      gsap.from(selector, {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger, start: "top 86%", once: true },
        ...options,
      });
    };
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".build-nav", { y: -18, autoAlpha: 0, duration: 0.55 });
    animateHeroSlide(
      heroSwiper?.slides[heroSwiper.activeIndex] ||
        document.querySelector(".build-reference-hero .swiper-slide-active"),
    );
    reveal(".build-service", ".build-services");
    reveal(
      ".build-page-hero__content, .build-service-hero__image",
      ".build-page-hero",
      { stagger: 0.14 },
    );
    reveal(
      ".build-detail-intro h2, .build-detail-intro p, .build-detail-image",
      ".build-detail-intro",
      { stagger: 0.12 },
    );
    reveal(".build-detail-step", ".build-detail-steps", { stagger: 0.1 });
    reveal(
      ".build-about-story > .build-container > .row > *, .build-about-values__grid article, .build-about-numbers__grid article, .build-about-team__card",
      ".build-about-story, .build-about-values, .build-about-numbers, .build-about-team",
      { stagger: 0.1 },
    );
    reveal(".build-about__image, .build-about__copy", ".build-about");
    reveal(".build-benefit", ".build-benefits");
    reveal(
      ".build-project, .build-project-card",
      ".build-projects, .build-project-grid",
      { stagger: 0.1 },
    );
    reveal(
      ".build-projects-principles article, .build-project-detail-proof article",
      ".build-projects-principles, .build-project-detail-proof",
      { stagger: 0.1 },
    );
    reveal(".build-contact-page__steps article", ".build-contact-page__steps", {
      stagger: 0.1,
    });
    reveal(
      ".build-results__intro, .build-results__metrics article",
      ".build-results",
      { stagger: 0.11 },
    );
    reveal(".build-process__stage", ".build-process__stages");
    reveal(
      ".build-materials__visual, .build-materials__copy",
      ".build-materials",
      { stagger: 0.15 },
    );
    reveal(".build-review", ".build-reviews", { stagger: 0.16 });
    reveal(".build-contact__panel > *", ".build-contact__panel", {
      stagger: 0.14,
    });
    document
      .querySelectorAll(
        ".build-service, .build-benefit, .build-project, .build-project-card, .build-process__stage, .build-review, .build-projects-principles article, .build-project-detail-proof article",
      )
      .forEach((card) => {
        card.addEventListener("pointerenter", () =>
          gsap.to(card, { y: -6, duration: 0.25, ease: "power2.out" }),
        );
        card.addEventListener("pointerleave", () =>
          gsap.to(card, { y: 0, duration: 0.25, ease: "power2.out" }),
        );
      });
    document
      .querySelectorAll(".build-about__image img, .build-materials__visual img")
      .forEach((image) => {
        gsap.to(image, {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: image.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      });
    const progress = document.querySelector(".build-scroll-progress");
    if (progress)
      gsap.to(progress, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: () => ScrollTrigger.maxScroll(window),
          scrub: 0.25,
        },
      });
  }
  const projectFilters = [
    ...document.querySelectorAll("[data-project-filter]"),
  ];
  const projectCards = [...document.querySelectorAll("[data-project-card]")];
  projectFilters.forEach((filter) =>
    filter.addEventListener("click", () => {
      const value = filter.dataset.projectFilter;
      projectFilters.forEach((item) =>
        item.classList.toggle("is-active", item === filter),
      );
      projectCards.forEach((card) =>
        card.classList.toggle(
          "is-hidden",
          value !== "all" && card.dataset.projectCard !== value,
        ),
      );
    }),
  );
  const form = document.getElementById("buildContactForm");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const project = form.elements.project.value;
    const location = form.elements.location?.value.trim() || "";
    const message = form.elements.message?.value.trim() || "";
    const body = encodeURIComponent(
      `Hello Mentron,\n\nI would like to discuss a project.\n\nName: ${name}\nEmail: ${email}\nProject type: ${project}\nLocation: ${location}\n\nProject notes:\n${message}\n`,
    );
    document.getElementById("buildFormStatus").textContent =
      "Your email app should open with a draft. Please review it before sending.";
    window.location.href = `mailto:hello@mentron.example?subject=Project%20conversation&body=${body}`;
  });
  const pageName = window.location.pathname.split("/").pop() || "index.html";
  const pageLinks = [...document.querySelectorAll(".build-nav .nav-link")];
  if (pageName === "projects.html" || pageName.startsWith("project-")) {
    pageLinks.forEach((link) =>
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === "projects.html",
      ),
    );
  } else if (pageName.startsWith("service-") || pageName === "services.html") {
    pageLinks.forEach((link) =>
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === "services.html",
      ),
    );
  }
  const links = [
    ...document.querySelectorAll('.build-nav .nav-link[href*="#"]'),
  ];
  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        links.forEach((link) =>
          link.classList.toggle(
            "is-active",
            link.getAttribute("href").split("#")[1] === visible.target.id,
          ),
        );
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
  }
})();
