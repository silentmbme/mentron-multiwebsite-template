(() => {
  "use strict";
  const page = document.querySelector(".cs-site");
  if (!page) return;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const header = document.querySelector("[data-cs-header]");
  const updateHeader = () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 80);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  const nav = document.querySelector("#creativeNav");
  const navToggle = document.querySelector(".cs-nav-toggle");
  nav?.addEventListener("show.bs.collapse", () => header?.classList.add("is-nav-open"));
  nav?.addEventListener("hide.bs.collapse", () => header?.classList.remove("is-nav-open"));
  nav?.addEventListener("shown.bs.collapse", () => navToggle?.setAttribute("aria-label", "Close navigation"));
  nav?.addEventListener("hidden.bs.collapse", () => navToggle?.setAttribute("aria-label", "Open navigation"));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav?.classList.contains("show") && window.bootstrap) {
      window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      navToggle?.focus();
    }
  });
  nav?.querySelectorAll("a[href]").forEach((link) =>
    link.addEventListener("click", () => {
      if (window.bootstrap && nav.classList.contains("show"))
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }),
  );
  if (window.bootstrap && window.matchMedia("(min-width: 992px)").matches) {
    nav?.querySelectorAll(".cs-nav-dropdown").forEach((item) => {
      const toggle = item.querySelector('[data-bs-toggle="dropdown"]');
      if (!toggle) return;
      const dropdown = window.bootstrap.Dropdown.getOrCreateInstance(toggle);
      const menu = item.querySelector(".dropdown-menu");
      let closeTimer;
      const queueClose = () => {
        window.clearTimeout(closeTimer);
        closeTimer = window.setTimeout(() => {
          if (!item.matches(":hover") && !item.contains(document.activeElement))
            dropdown.hide();
        }, 350);
      };
      item.addEventListener("mouseenter", () => {
        window.clearTimeout(closeTimer);
        dropdown.show();
      });
      item.addEventListener("mouseleave", queueClose);
      item.addEventListener("focusin", () => {
        window.clearTimeout(closeTimer);
        dropdown.show();
      });
      item.addEventListener("focusout", queueClose);
      menu?.addEventListener("mouseenter", () => window.clearTimeout(closeTimer));
    });
  }

  document.querySelectorAll("[data-cs-service] > button").forEach((button) =>
    button.addEventListener("click", () => {
      const row = button.closest("[data-cs-service]");
      const wasOpen = row.classList.contains("is-open");
      document.querySelectorAll("[data-cs-service]").forEach((item) => {
        item.classList.remove("is-open");
        item.querySelector("button")?.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        row.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    }),
  );

  document.querySelectorAll("[data-cs-contact-form]").forEach((form) =>
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const fields = new FormData(form);
      const subject = `Project enquiry from ${fields.get("name")}`;
      const body = [
        `Name: ${fields.get("name")}`,
        `Email: ${fields.get("email")}`,
        `Company: ${fields.get("company") || "Not provided"}`,
        `Project: ${fields.get("project")}`,
        "",
        String(fields.get("message") || ""),
      ].join("\n");
      const status = form.querySelector("[data-cs-contact-status]");
      if (status)
        status.textContent =
          "Your email app should open with the enquiry ready to send. If it does not, email hello@mentron.example.";
      window.location.href = `mailto:hello@mentron.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }),
  );

  const processStages = [
    {
      number: "01",
      kicker: "01 / Discovery & strategy",
      title: "Discovery &<br>Strategy",
      copy: "Choose the plan that will help you accelerate your growth foundation to fully optimise the opportunity.",
      image: "process-workshop.png",
      alt: "Creative partners exploring an early idea",
    },
    {
      number: "02",
      kicker: "02 / Direction & definition",
      title: "Direction &<br>Definition",
      copy: "We make the important choices together: what to say, who it is for, and how it should feel.",
      image: "process-workshop.png",
      alt: "Designers shaping a clear creative direction",
    },
    {
      number: "03",
      kicker: "03 / Design & making",
      title: "Design &<br>Making",
      copy: "The chosen direction becomes a flexible identity and a digital experience built to be used.",
      image: "process-workshop.png",
      alt: "Colorful creative work taking shape",
    },
    {
      number: "04",
      kicker: "04 / Launch & learning",
      title: "Launch &<br>Learning",
      copy: "We help bring the work into the world, learn from its response, and make the next move sharper.",
      image: "process-workshop.png",
      alt: "A bold campaign ready to launch",
    },
  ];
  const stageButtons = [...document.querySelectorAll("[data-cs-process]")];
  stageButtons.forEach((button) =>
    button.addEventListener("click", () => {
      const stage = processStages[Number(button.dataset.csProcess)];
      if (!stage) return;
      stageButtons.forEach((item) => {
        item.classList.toggle("is-active", item === button);
        item.setAttribute("aria-selected", String(item === button));
      });
      const image = document.querySelector(".cs-process__photo img");
      const update = () => {
        document.querySelector("[data-cs-process-number]").textContent =
          stage.number;
        document.querySelector("[data-cs-process-kicker]").textContent =
          stage.kicker;
        document.querySelector("[data-cs-process-title]").innerHTML =
          stage.title;
        document.querySelector("[data-cs-process-copy]").textContent =
          stage.copy;
        image.src = `../assets/images/studio/${stage.image}`;
        image.alt = stage.alt;
      };
      if (window.gsap && !reducedMotion)
        window.gsap.to(".cs-process__card", {
          opacity: 0,
          y: 10,
          duration: 0.18,
          onComplete: () => {
            update();
            window.gsap.fromTo(
              ".cs-process__card",
              { opacity: 0, y: 10 },
              { opacity: 1, y: 0, duration: 0.38, ease: "power2.out" },
            );
          },
        });
      else update();
    }),
  );

  if (window.Swiper && document.querySelector("[data-cs-testimonials]"))
    new window.Swiper("[data-cs-testimonials]", {
      slidesPerView: 1,
      loop: true,
      speed: 750,
      autoplay: reducedMotion
        ? false
        : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: {
        nextEl: "[data-cs-testimonial-next]",
        prevEl: "[data-cs-testimonial-prev]",
      },
    });

  if (!window.gsap || reducedMotion) return;
  const { gsap } = window;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .from(".cs-header", { y: -18, opacity: 0, duration: 0.6 })
    .from(".cs-hero__side", { x: -22, opacity: 0, duration: 0.65 }, "-=.2")
    .from(
      ".cs-hero__message > *",
      { y: 30, opacity: 0, stagger: 0.12, duration: 0.65 },
      "-=.45",
    )
    .from(
      ".cs-hero__title",
      { yPercent: 35, opacity: 0, duration: 1.05, ease: "power4.out" },
      "-=.35",
    );
  if (document.querySelector(".cs-inner-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".cs-inner-hero__eyebrow", { y: 16, opacity: 0, duration: 0.45 })
      .from(".cs-inner-hero h1", { y: 34, opacity: 0, duration: 0.75 }, "-=.18")
      .from(
        ".cs-inner-hero__bottom > *",
        { y: 18, opacity: 0, stagger: 0.1, duration: 0.5 },
        "-=.3",
      );
  }
  if (document.querySelector(".cs-case-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".cs-case-back", { x: -16, opacity: 0, duration: 0.45 })
      .from(
        ".cs-case-hero .cs-inner-hero__eyebrow",
        { y: 14, opacity: 0, duration: 0.4 },
        "-=.12",
      )
      .from(".cs-case-hero h1", { y: 40, opacity: 0, duration: 0.8 }, "-=.12")
      .from(
        ".cs-case-hero__bottom > *",
        { y: 16, opacity: 0, stagger: 0.1, duration: 0.45 },
        "-=.25",
      );
  }
  gsap.utils.toArray("[data-cs-heading]").forEach((heading) =>
    gsap.from(heading, {
      y: 40,
      opacity: 0,
      clipPath: "inset(0 0 100% 0)",
      duration: 0.85,
      ease: "power4.out",
      clearProps: "all",
      scrollTrigger: { trigger: heading, start: "top 86%", once: true },
    }),
  );
  gsap.utils.toArray("[data-cs-count]").forEach((counter) => {
    const target = Number(counter.dataset.csCount);
    const ticker = { value: 0 };
    gsap.to(ticker, {
      value: target,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: counter, start: "top 88%", once: true },
      onUpdate: () => {
        counter.firstChild.nodeValue = Math.round(ticker.value).toString();
      },
    });
  });
  gsap.utils
    .toArray(
      ".cs-about__image,.cs-principles article,.cs-feature,.cs-service,.cs-service-card,.cs-work-card,.cs-case-visual,.cs-case-meta span,.cs-case-story__principles article,.cs-case-results__stats article,.cs-case-next__links a,.cs-detail-includes__grid article,.cs-detail-flow .cs-service-steps__grid article,.cs-award-list>div,.cs-stats article,.cs-testimonials__portrait,.cs-client-grid span,.cs-approach-stage,.cs-approach-deliverables__grid article,.cs-approach-partnership__visual,.cs-story-card,.cs-stories-quotes article,.cs-stories-principles__grid article",
    )
    .forEach((element, index) =>
      gsap.from(element, {
        y: 22,
        opacity: 0,
        duration: 0.55,
        delay: Math.min(index % 4, 3) * 0.06,
        ease: "power3.out",
        clearProps: "all",
        scrollTrigger: { trigger: element, start: "top 91%", once: true },
      }),
    );
  gsap.from(".cs-process__feature", {
    x: 65,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".cs-process__feature",
      start: "top 82%",
      once: true,
    },
  });
  gsap.from(".cs-cta__content", {
    x: 55,
    opacity: 0,
    duration: 0.85,
    ease: "power3.out",
    scrollTrigger: { trigger: ".cs-cta", start: "top 78%", once: true },
  });
  gsap.to(".cs-hero__photo", {
    yPercent: 8,
    ease: "none",
    scrollTrigger: {
      trigger: ".cs-hero",
      start: "top top",
      end: "bottom top",
      scrub: 0.8,
    },
  });
  document
    .querySelectorAll(".cs-feature,.cs-about__image,.cs-process__feature")
    .forEach((card) => {
      const image = card.querySelector("img");
      card.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse" || !image) return;
        const box = card.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        gsap.to(image, {
          x: x * 6,
          y: y * 6,
          duration: 0.45,
          ease: "power2.out",
        });
      });
      card.addEventListener(
        "pointerleave",
        () =>
          image &&
          gsap.to(image, { x: 0, y: 0, duration: 0.6, ease: "power3.out" }),
      );
    });
})();
