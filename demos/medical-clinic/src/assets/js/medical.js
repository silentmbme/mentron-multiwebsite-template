(() => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const motionReady =
    !reducedMotion && Boolean(window.gsap && window.ScrollTrigger);
  const swipers = [];

  const animateActiveSlide = (swiper, selector) => {
    if (!motionReady) return;
    const item = swiper.slides[swiper.activeIndex]?.querySelector(selector);
    if (!item) return;
    gsap.fromTo(
      item,
      { y: 14, opacity: 0.65 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
        onComplete: () => gsap.set(item, { clearProps: "transform,opacity" }),
      },
    );
  };

  if (window.Swiper) {
    if (document.querySelector(".mc-clinicians-swiper")) {
      swipers.push(
        new Swiper(".mc-clinicians-swiper", {
          slidesPerView: 1,
          spaceBetween: 14,
          rewind: true,
          speed: 700,
          autoplay: reducedMotion
            ? false
            : {
                delay: 4200,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              },
          navigation: {
            nextEl: ".mc-clinicians-next",
            prevEl: ".mc-clinicians-prev",
          },
          pagination: { el: ".mc-clinicians-pagination", clickable: true },
          breakpoints: {
            576: { slidesPerView: 1.6 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3, spaceBetween: 18 },
          },
          on: {
            slideChangeTransitionStart(swiper) {
              animateActiveSlide(swiper, ".mc-clinician > div");
            },
          },
        }),
      );
    }

    if (document.querySelector(".mc-stories-swiper")) {
      swipers.push(
        new Swiper(".mc-stories-swiper", {
          slidesPerView: 1,
          spaceBetween: 14,
          rewind: true,
          speed: 680,
          autoplay: reducedMotion
            ? false
            : {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              },
          navigation: {
            nextEl: ".mc-stories-next",
            prevEl: ".mc-stories-prev",
          },
          pagination: { el: ".mc-stories-pagination", clickable: true },
          breakpoints: {
            576: { slidesPerView: 1.55 },
            992: { slidesPerView: 2.3, spaceBetween: 18 },
          },
          on: {
            slideChangeTransitionStart(swiper) {
              animateActiveSlide(swiper, ".mc-quote p");
            },
          },
        }),
      );
    }

    if (!reducedMotion && "IntersectionObserver" in window) {
      const carouselObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            const swiper = swipers.find((item) => item.el === target);
            if (!swiper?.autoplay) return;
            if (isIntersecting) swiper.autoplay.start();
            else swiper.autoplay.stop();
          });
        },
        { threshold: 0.2 },
      );
      swipers.forEach((swiper) => carouselObserver.observe(swiper.el));
    }
  }

  if (motionReady) {
    gsap.registerPlugin(ScrollTrigger);
    const reveal = (targets, trigger, options = {}) => {
      if (!gsap.utils.toArray(targets).length) return;
      gsap.from(targets, {
        y: 28,
        opacity: 0.95,
        duration: 0.78,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger, start: "top 88%", once: true },
        ...options,
      });
    };

    if (document.querySelector(".mc-hero"))
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".mc-nav", { y: -18, autoAlpha: 0, duration: 0.55 })
        .from(
          ".mc-hero__eyebrow",
          { y: 16, autoAlpha: 0, duration: 0.5 },
          "-=.15",
        )
        .from(".mc-hero h1", { y: 28, autoAlpha: 0, duration: 0.8 }, "-=.3")
        .from(
          ".mc-hero__copy > p",
          { y: 20, autoAlpha: 0, duration: 0.65 },
          "-=.5",
        )
        .from(
          ".mc-hero__actions > *",
          { y: 18, autoAlpha: 0, duration: 0.55, stagger: 0.1 },
          "-=.45",
        )
        .from(
          ".mc-hero__trust",
          { y: 12, autoAlpha: 0, duration: 0.55 },
          "-=.35",
        )
        .from(".mc-hero__visual", { y: 42, autoAlpha: 0, duration: 1.05 }, 0.25)
        .from(
          ".mc-hero__note, .mc-hero__care",
          { y: 18, autoAlpha: 0, duration: 0.55, stagger: 0.1 },
          "-=.55",
        )
        .from(
          ".mc-hero__scroll",
          { y: 10, autoAlpha: 0, duration: 0.45 },
          "-=.35",
        );

    if (document.querySelector(".mc-about-hero")) {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".mc-nav", { y: -18, autoAlpha: 0, duration: 0.55 })
        .from(
          ".mc-about-hero__copy > .mc-kicker",
          { y: 14, autoAlpha: 0, duration: 0.45 },
          "-=.18",
        )
        .from(
          ".mc-about-hero h1",
          { y: 28, autoAlpha: 0, duration: 0.75 },
          "-=.26",
        )
        .from(
          ".mc-about-hero__copy > p",
          { y: 20, autoAlpha: 0, duration: 0.6 },
          "-=.45",
        )
        .from(
          ".mc-about-hero__actions > *",
          { y: 18, autoAlpha: 0, duration: 0.5, stagger: 0.08 },
          "-=.35",
        )
        .from(
          ".mc-about-hero__assurance",
          { y: 14, autoAlpha: 0, duration: 0.45 },
          "-=.3",
        )
        .from(
          ".mc-about-hero__visual",
          { y: 36, autoAlpha: 0, duration: 0.9 },
          0.22,
        )
        .from(
          ".mc-about-hero__floating",
          { x: 18, autoAlpha: 0, duration: 0.55 },
          "-=.45",
        );
    }

    if (document.querySelector(".mc-care-hero")) {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".mc-nav", { y: -18, autoAlpha: 0, duration: 0.55 })
        .from(
          ".mc-care-hero__copy > .mc-kicker",
          { y: 14, autoAlpha: 0, duration: 0.45 },
          "-=.18",
        )
        .from(
          ".mc-care-hero h1",
          { y: 28, autoAlpha: 0, duration: 0.75 },
          "-=.25",
        )
        .from(
          ".mc-care-hero__copy > p",
          { y: 18, autoAlpha: 0, duration: 0.6 },
          "-=.4",
        )
        .from(
          ".mc-care-hero__actions > *",
          { y: 15, autoAlpha: 0, duration: 0.5, stagger: 0.08 },
          "-=.32",
        )
        .from(
          ".mc-care-hero__visual",
          { y: 32, autoAlpha: 0, duration: 0.85 },
          0.2,
        );
    }
    if (document.querySelector(".mc-detail-hero")) {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".mc-nav", { y: -18, autoAlpha: 0, duration: 0.55 })
        .from(
          ".mc-detail-hero__copy > .mc-kicker",
          { y: 14, autoAlpha: 0, duration: 0.45 },
          "-=.18",
        )
        .from(
          ".mc-detail-hero h1",
          { y: 26, autoAlpha: 0, duration: 0.72 },
          "-=.25",
        )
        .from(
          ".mc-detail-hero__copy > p",
          { y: 18, autoAlpha: 0, duration: 0.55 },
          "-=.4",
        )
        .from(
          ".mc-detail-hero__actions > *",
          { y: 15, autoAlpha: 0, duration: 0.45, stagger: 0.08 },
          "-=.3",
        )
        .from(
          ".mc-detail-hero__visual",
          { y: 30, autoAlpha: 0, duration: 0.8 },
          0.2,
        );
    }
    if (document.querySelector(".mc-contact-hero")) {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".mc-nav", { y: -18, autoAlpha: 0, duration: 0.55 })
        .from(
          ".mc-contact-hero__copy > .mc-kicker",
          { y: 14, autoAlpha: 0, duration: 0.45 },
          "-=.18",
        )
        .from(
          ".mc-contact-hero h1",
          { y: 26, autoAlpha: 0, duration: 0.72 },
          "-=.25",
        )
        .from(
          ".mc-contact-hero__copy > p",
          { y: 18, autoAlpha: 0, duration: 0.55 },
          "-=.4",
        )
        .from(
          ".mc-contact-hero__note",
          { x: 22, autoAlpha: 0, duration: 0.6 },
          "-=.3",
        );
    }

    document.querySelectorAll(".mc-section-head").forEach((head) => {
      reveal(head.children, head, { stagger: 0.14 });
    });
    document.querySelectorAll(".mc-service").forEach((card, index) => {
      reveal(card, card, { delay: (index % 3) * 0.07 });
    });
    reveal(".mc-about__panel .row > div", ".mc-about__panel", {
      stagger: 0.16,
    });
    reveal(".mc-about__values span", ".mc-about__values", {
      y: 16,
      stagger: 0.09,
    });
    reveal(".mc-clinicians-swiper", ".mc-clinicians-swiper");
    reveal(".mc-journey__heading", ".mc-journey");
    document.querySelectorAll(".mc-step").forEach((step, index) => {
      reveal(step, step, { delay: index * 0.1 });
    });
    reveal(".mc-stories-swiper", ".mc-stories-swiper");
    reveal(".mc-appointment__panel > div", ".mc-appointment__panel", {
      stagger: 0.16,
    });
    document
      .querySelectorAll(".mc-about-page [data-mc-reveal]")
      .forEach((item, index) => {
        reveal(item, item, { delay: (index % 3) * 0.07 });
      });
    document
      .querySelectorAll(
        ".mc-services-page [data-mc-reveal], .mc-service-detail-page [data-mc-reveal]",
      )
      .forEach((item, index) => {
        reveal(item, item, { delay: (index % 3) * 0.07 });
      });
    reveal(".mc-care-options__heading > div", ".mc-care-options__heading", {
      stagger: 0.12,
    });
    reveal(".mc-care-path > .mc-container > .row > div", ".mc-care-path", {
      stagger: 0.12,
    });
    reveal(".mc-care-next__panel > *", ".mc-care-next__panel", {
      stagger: 0.1,
    });
    reveal(".mc-detail-section-head > div", ".mc-detail-section-head", {
      stagger: 0.12,
    });
    reveal(".mc-detail-intro .row > div", ".mc-detail-intro", {
      stagger: 0.12,
    });
    reveal(".mc-detail-steps .row > div", ".mc-detail-steps", {
      stagger: 0.12,
    });
    reveal(".mc-detail-faq .row > div", ".mc-detail-faq", { stagger: 0.12 });
    reveal(".mc-detail-related__panel > *", ".mc-detail-related__panel", {
      stagger: 0.12,
    });
    reveal(".mc-contact-form-panel, .mc-contact-side", ".mc-contact-main", {
      stagger: 0.12,
    });
    reveal(".mc-contact-location .row > div", ".mc-contact-location", {
      stagger: 0.12,
    });
    reveal(".mc-contact-promise__panel > *", ".mc-contact-promise__panel", {
      stagger: 0.12,
    });
    reveal(".mc-clinicians-page [data-mc-reveal]", ".mc-clinicians-practice", {
      stagger: 0.1,
    });
    reveal(".mc-directory-card__body > *", ".mc-clinicians-directory__swiper", {
      stagger: 0.06,
    });
    reveal(".mc-care-timeline [data-mc-reveal]", ".mc-care-timeline__track", {
      stagger: 0.1,
    });
    reveal(
      ".mc-care-experience [data-mc-reveal]",
      ".mc-care-experience__cards",
      { stagger: 0.1 },
    );
    reveal(
      ".mc-perspectives-notes [data-mc-reveal]",
      ".mc-perspectives-notes__grid",
      { stagger: 0.1 },
    );
    reveal(
      ".mc-perspectives-feature__quote",
      ".mc-perspectives-feature__panel",
    );
    reveal(
      ".mc-about-principles__heading > div",
      ".mc-about-principles__heading",
      { stagger: 0.12 },
    );
    reveal(".mc-about-people__heading > div", ".mc-about-people__heading", {
      stagger: 0.12,
    });
    reveal(".mc-about-next__panel > .row > div", ".mc-about-next__panel", {
      stagger: 0.12,
    });

    if (document.querySelector(".mc-clinicians-hero")) {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(
          ".mc-clinicians-hero__copy > .mc-kicker",
          { y: 14, autoAlpha: 0, duration: 0.45 },
          "-=.18",
        )
        .from(
          ".mc-clinicians-hero h1",
          { y: 28, autoAlpha: 0, duration: 0.75 },
          "-=.25",
        )
        .from(
          ".mc-clinicians-hero__copy > p",
          { y: 18, autoAlpha: 0, duration: 0.55 },
          "-=.4",
        )
        .from(
          ".mc-clinicians-hero__actions > *",
          { y: 15, autoAlpha: 0, duration: 0.5, stagger: 0.08 },
          "-=.3",
        )
        .from(
          ".mc-clinicians-hero__proof",
          { y: 14, autoAlpha: 0, duration: 0.5 },
          "-=.25",
        )
        .from(
          ".mc-clinicians-hero__visual",
          { y: 32, autoAlpha: 0, duration: 0.85 },
          0.15,
        )
        .from(
          ".mc-clinicians-hero__badge",
          { x: 18, autoAlpha: 0, duration: 0.55, stagger: 0.1 },
          "-=.42",
        );
    }

    const progress = document.querySelector(".mc-scroll-progress");
    if (progress) {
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

    if (
      document.querySelector(".mc-hero") &&
      window.matchMedia("(min-width: 992px) and (pointer: fine)").matches
    ) {
      const hero = document.querySelector(".mc-hero");
      const doctorX = gsap.quickTo(".mc-hero__doctor", "x", {
        duration: 0.7,
        ease: "power3.out",
      });
      const noteX = gsap.quickTo(".mc-hero__note", "x", {
        duration: 0.7,
        ease: "power3.out",
      });
      const noteY = gsap.quickTo(".mc-hero__note", "y", {
        duration: 0.7,
        ease: "power3.out",
      });
      hero.addEventListener("pointermove", (event) => {
        const bounds = hero.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        doctorX(x * 20);
        noteX(-x * 14);
        noteY(-y * 10);
      });
      hero.addEventListener("pointerleave", () => {
        doctorX(0);
        noteX(0);
        noteY(0);
      });
      document.querySelectorAll(".mc-service").forEach((card) => {
        const icon = card.querySelector(".mc-service__top > span");
        card.addEventListener("pointerenter", () =>
          gsap.to(icon, {
            scale: 1.1,
            rotate: -7,
            duration: 0.28,
            ease: "power2.out",
          }),
        );
        card.addEventListener("pointerleave", () =>
          gsap.to(icon, {
            scale: 1,
            rotate: 0,
            duration: 0.28,
            ease: "power2.out",
          }),
        );
      });
    }

    window.addEventListener("load", () => ScrollTrigger.refresh(), {
      once: true,
    });
  }

  const careSelect = document.getElementById("mcCare");
  const formStatus = document.getElementById("mcFormStatus");
  const queryCare = new URLSearchParams(window.location.search).get("care");
  if (
    careSelect &&
    queryCare &&
    [...careSelect.options].some((option) => option.value === queryCare)
  ) {
    careSelect.value = queryCare;
    careSelect.classList.add("is-prefilled");
  }
  document.querySelectorAll("[data-mc-care]").forEach((link) => {
    link.addEventListener("click", () => {
      const selected = link.dataset.mcCare;
      if (
        !careSelect ||
        ![...careSelect.options].some((option) => option.value === selected)
      )
        return;
      careSelect.value = selected;
      careSelect.classList.add("is-prefilled");
      careSelect.dispatchEvent(new Event("change", { bubbles: true }));
      formStatus.textContent = `${selected} selected. Please avoid sharing private medical details here.`;
      if (motionReady)
        gsap.fromTo(
          careSelect,
          { scale: 1.03 },
          { scale: 1, duration: 0.35, ease: "power2.out" },
        );
    });
  });
  careSelect?.addEventListener("change", () =>
    careSelect.classList.toggle("is-prefilled", Boolean(careSelect.value)),
  );

  const serviceFilters = document.querySelectorAll("[data-mc-service-filter]");
  const serviceItems = document.querySelectorAll("[data-mc-service-category]");
  const serviceCount = document.getElementById("mcServiceCount");
  serviceFilters.forEach((filter) =>
    filter.addEventListener("click", () => {
      const selected = filter.dataset.mcServiceFilter;
      let visible = 0;
      serviceFilters.forEach((item) => {
        const active = item === filter;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      serviceItems.forEach((item) => {
        const show =
          selected === "all" ||
          item.dataset.mcServiceCategory.split(" ").includes(selected);
        item.hidden = !show;
        if (show) visible += 1;
        if (motionReady && show)
          gsap.fromTo(
            item,
            { y: 12, opacity: 0.35 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              ease: "power2.out",
              overwrite: true,
            },
          );
      });
      if (serviceCount)
        serviceCount.textContent = `Showing ${visible} service${visible === 1 ? "" : "s"}`;
    }),
  );

  const navigation = document.getElementById("medicalNav");
  navigation?.querySelectorAll('a[href*="#"]').forEach((link) =>
    link.addEventListener("click", () => {
      const collapse = window.bootstrap?.Collapse?.getInstance(navigation);
      collapse?.hide();
    }),
  );

  const servicesToggle = document.getElementById("medicalServicesToggle");
  const servicesItem = servicesToggle?.closest(".mc-nav__services");
  if (servicesToggle && servicesItem && window.bootstrap?.Dropdown) {
    const dropdown =
      window.bootstrap.Dropdown.getOrCreateInstance(servicesToggle);
    const hoverEnabled = window.matchMedia(
      "(min-width: 992px) and (hover: hover) and (pointer: fine)",
    );
    let closeTimer;
    const servicesMenu = servicesItem.querySelector(".mc-services-menu");
    servicesItem.addEventListener("pointerenter", () => {
      if (!hoverEnabled.matches) return;
      clearTimeout(closeTimer);
      dropdown.show();
    });
    servicesItem.addEventListener("pointerleave", () => {
      if (!hoverEnabled.matches) return;
      closeTimer = setTimeout(() => {
        if (!servicesItem.matches(":hover") && !servicesItem.contains(document.activeElement))
          dropdown.hide();
      }, 350);
    });
    servicesMenu?.addEventListener("pointerenter", () => clearTimeout(closeTimer));
    servicesItem.addEventListener("focusout", (event) => {
      if (!servicesItem.contains(event.relatedTarget)) dropdown.hide();
    });
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [
    ...document.querySelectorAll(
      '.mc-nav .nav-link[href*="#"], .mc-nav .nav-link[data-mc-section]',
    ),
  ];
  const isAboutPage = document.body.classList.contains("mc-about-page");
  const isServicesPage =
    document.body.classList.contains("mc-services-page") ||
    document.body.classList.contains("mc-service-detail-page");
  const isContactPage = document.body.classList.contains("mc-contact-page");
  const isCliniciansPage =
    document.body.classList.contains("mc-clinicians-page");
  const isCarePage = document.body.classList.contains("mc-care-page");
  const isPerspectivesPage = document.body.classList.contains(
    "mc-perspectives-page",
  );
  if (
    isAboutPage ||
    isServicesPage ||
    isContactPage ||
    isCliniciansPage ||
    isCarePage ||
    isPerspectivesPage
  ) {
    document
      .querySelectorAll(".mc-nav .nav-link")
      .forEach((link) => link.classList.remove("is-active"));
    if (isAboutPage)
      document
        .querySelector('.mc-nav .nav-link[href="about.html"]')
        ?.classList.add("is-active");
    if (isServicesPage)
      document
        .querySelector("#medicalServicesToggle")
        ?.classList.add("is-active");
    if (isContactPage)
      document
        .querySelector('.mc-nav .nav-link[href="contact.html"]')
        ?.classList.add("is-active");
    if (isCliniciansPage)
      document
        .querySelector('.mc-nav .nav-link[href="clinicians.html"]')
        ?.classList.add("is-active");
    if (isCarePage)
      document
        .querySelector('.mc-nav .nav-link[href="how-care-works.html"]')
        ?.classList.add("is-active");
    if (isPerspectivesPage)
      document
        .querySelector('.mc-nav .nav-link[href="perspectives.html"]')
        ?.classList.add("is-active");
  }
  if (
    !isAboutPage &&
    !isServicesPage &&
    !isContactPage &&
    !isCliniciansPage &&
    !isCarePage &&
    !isPerspectivesPage &&
    "IntersectionObserver" in window
  ) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        links.forEach((link) =>
          link.classList.toggle(
            "is-active",
            (link.dataset.mcSection ||
              `#${link.getAttribute("href").split("#")[1]}`) ===
              `#${visible.target.id}`,
          ),
        );
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
  }

  const form = document.getElementById("mcAppointmentForm");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.namedItem("name").value.trim();
    const email = form.elements.namedItem("email").value.trim();
    const care = form.elements.namedItem("care").value;
    const visit = form.elements.namedItem("visit").value;
    const subject = encodeURIComponent("Mentron Care appointment request");
    const body = encodeURIComponent(
      `Hello Mentron Care,\n\nI would like to request an appointment.\n\nName: ${name}\nEmail: ${email}\nCare interest: ${care}\nPreferred visit: ${visit}\n\nPlease contact me about the next available step.\n`,
    );
    document.getElementById("mcFormStatus").textContent =
      "Your email app should open with a draft. Please review it before sending.";
    window.location.href = `mailto:care@mentron.example?subject=${subject}&body=${body}`;
  });
})();
