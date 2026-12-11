(() => {
  "use strict";

  const page = document.querySelector(".ai-site");
  if (!page) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const header = document.querySelector("[data-ai-header]");
  const navigation = document.getElementById("aiPrimaryNav");

  const updateHeader = () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  navigation?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (link.matches('[data-bs-toggle="dropdown"]')) return;
      if (window.innerWidth >= 992 || !window.bootstrap) return;
      window.bootstrap.Collapse.getInstance(navigation)?.hide();
    });
  });

  if (window.bootstrap) {
    document
      .querySelectorAll(".neo-header .neo-mega-parent")
      .forEach((item) => {
        const toggle = item.querySelector(".dropdown-toggle");
        const menu = item.querySelector(".neo-mega");
        if (!toggle || !menu) return;
        const dropdown = window.bootstrap.Dropdown.getOrCreateInstance(toggle);
        let closeTimer;
        const openMenu = () => {
          if (window.innerWidth < 992) return;
          window.clearTimeout(closeTimer);
          dropdown.show();
        };
        const closeMenu = () => {
          if (window.innerWidth < 992) return;
          closeTimer = window.setTimeout(() => {
            if (
              !item.matches(":hover") &&
              !item.contains(document.activeElement)
            )
              dropdown.hide();
          }, 350);
        };
        item.addEventListener("mouseenter", openMenu);
        menu.addEventListener("mouseenter", () => window.clearTimeout(closeTimer));
        item.addEventListener("mouseleave", closeMenu);
        item.addEventListener("focusin", openMenu);
        item.addEventListener("focusout", closeMenu);
      });
  }

  document
    .querySelectorAll("#aiServiceAccordion .accordion-collapse")
    .forEach((panel) => {
      panel.addEventListener("show.bs.collapse", () =>
        panel.closest(".neo-service")?.classList.add("is-open"),
      );
      panel.addEventListener("hide.bs.collapse", () =>
        panel.closest(".neo-service")?.classList.remove("is-open"),
      );
    });

  document.querySelectorAll("[data-ai-project]").forEach((project) => {
    const details = project.querySelector(".neo-project__details");
    const toggle = project.querySelector(".neo-project__topbar button");
    const toggleLabel = toggle?.querySelector("span");

    details?.addEventListener("show.bs.collapse", () => {
      project.classList.add("is-expanded");
      if (toggleLabel) toggleLabel.textContent = "Hide system";
    });
    details?.addEventListener("hide.bs.collapse", () => {
      project.classList.remove("is-expanded");
      if (toggleLabel) toggleLabel.textContent = "View system";
    });

    if (reducedMotion) return;
    project.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const bounds = project.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      project.style.setProperty("--project-x", `${(x * 100).toFixed(1)}%`);
      project.style.setProperty("--project-y", `${(y * 100).toFixed(1)}%`);
      project.style.setProperty(
        "--project-pan-x",
        `${((x - 0.5) * -14).toFixed(1)}px`,
      );
      project.style.setProperty(
        "--project-pan-y",
        `${((y - 0.5) * -10).toFixed(1)}px`,
      );
    });
    project.addEventListener("pointerleave", () => {
      project.style.setProperty("--project-x", "50%");
      project.style.setProperty("--project-y", "50%");
      project.style.setProperty("--project-pan-x", "0px");
      project.style.setProperty("--project-pan-y", "0px");
    });
  });

  const testimonialSlider = document.querySelector(".neo-testimonial-slider");
  if (testimonialSlider && window.Swiper) {
    const counterCurrent = testimonialSlider.querySelector(
      ".neo-testimonial-counter strong",
    );
    const updateTestimonialCounter = (swiper) => {
      if (counterCurrent)
        counterCurrent.textContent = String(swiper.realIndex + 1).padStart(
          2,
          "0",
        );
    };
    const slider = new window.Swiper(testimonialSlider, {
      slidesPerView: "auto",
      spaceBetween: 16,
      centeredSlides: false,
      loop: true,
      grabCursor: !reducedMotion,
      speed: reducedMotion ? 0 : 850,
      keyboard: { enabled: true },
      autoplay: reducedMotion
        ? false
        : {
            delay: 3200,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          },
      navigation: {
        prevEl: ".neo-testimonial-prev",
        nextEl: ".neo-testimonial-next",
      },
      pagination: { el: ".neo-testimonial-pagination", clickable: true },
      breakpoints: { 768: { spaceBetween: 22 }, 1200: { spaceBetween: 28 } },
      on: {
        init: updateTestimonialCounter,
        slideChange: updateTestimonialCounter,
      },
    });
    page.aiTestimonialSwiper = slider;

    if (!reducedMotion && slider.autoplay) {
      const visibility = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !document.hidden) slider.autoplay.start();
          else slider.autoplay.stop();
        },
        { threshold: 0.15 },
      );
      visibility.observe(testimonialSlider);
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) slider.autoplay.stop();
        else if (
          testimonialSlider.getBoundingClientRect().top < window.innerHeight &&
          testimonialSlider.getBoundingClientRect().bottom > 0
        )
          slider.autoplay.start();
      });
    }
  }

  const filmButton = document.querySelector(".neo-film__grid button");
  filmButton?.addEventListener("click", () => {
    const film = filmButton.closest(".neo-film__grid");
    const active = film.classList.toggle("is-playing");
    filmButton.setAttribute(
      "aria-label",
      active
        ? "Pause Mentron vision image animation"
        : "Animate Mentron vision image",
    );
    filmButton.setAttribute("aria-pressed", String(active));
    filmButton.querySelector("i").className = active
      ? "ri-pause-fill"
      : "ri-play-fill";
  });

  const contactForm = document.querySelector("[data-ai-contact-form]");
  if (contactForm) {
    const success = contactForm.querySelector(".neo-contact-form__success");
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      contactForm.classList.add("was-validated");
      if (!contactForm.checkValidity()) {
        success?.classList.add("d-none");
        contactForm.querySelector(":invalid")?.focus();
        return;
      }
      success?.classList.remove("d-none");
      success?.focus();
    });
  }

  const contactTopic = document.getElementById("contactTopic");
  document.querySelectorAll("[data-contact-topic]").forEach((link) => {
    link.addEventListener("click", () => {
      if (!contactTopic) return;
      contactTopic.value = link.dataset.contactTopic || "";
      contactTopic.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });

  const insightFilters = document.querySelectorAll("[data-insight-filter]");
  const insightCards = document.querySelectorAll("[data-insight-topic]");
  const insightEmpty = document.querySelector("[data-insight-empty]");
  insightFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.insightFilter || "all";
      let visible = 0;
      insightFilters.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      insightCards.forEach((card) => {
        const show = filter === "all" || card.dataset.insightTopic === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (insightEmpty) insightEmpty.hidden = visible !== 0;
      window.ScrollTrigger?.refresh();
    });
  });

  const articleProgress = document.querySelector("[data-insight-progress]");
  const articleBody = document.querySelector("[data-insight-article]");
  if (articleProgress && articleBody) {
    const updateArticleProgress = () => {
      const bounds = articleBody.getBoundingClientRect();
      const distance = Math.max(
        1,
        articleBody.offsetHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, -bounds.top / distance));
      articleProgress.style.transform = `scaleX(${progress})`;
    };
    updateArticleProgress();
    window.addEventListener("scroll", updateArticleProgress, { passive: true });
    window.addEventListener("resize", updateArticleProgress);
  }

  const roiCalculator = document.querySelector("[data-roi-calculator]");
  if (roiCalculator) {
    const roiInputs = [...roiCalculator.querySelectorAll("[data-roi-key]")];
    const roiPresets = {
      conservative: { improvement: 15, adoption: 45, annualCost: 160000 },
      balanced: { improvement: 30, adoption: 65, annualCost: 140000 },
      ambitious: { improvement: 45, adoption: 80, annualCost: 220000 },
    };
    const roiDefaults = {
      teamSize: 40,
      hourlyCost: 65,
      hoursWeek: 12,
      ...roiPresets.balanced,
    };
    const money = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
    const integer = new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 0,
    });
    const getInput = (key) =>
      roiInputs.find((input) => input.dataset.roiKey === key);
    const getValue = (key) => Number(getInput(key)?.value || 0);
    const setText = (selector, value) => {
      const target = roiCalculator.querySelector(selector);
      if (target) target.textContent = value;
    };
    const updateRange = (input) => {
      const min = Number(input.min || 0);
      const max = Number(input.max || 100);
      const progress =
        ((Number(input.value) - min) / Math.max(1, max - min)) * 100;
      input.style.setProperty("--range-progress", `${progress}%`);
    };
    const updateInputOutputs = () => {
      const formats = {
        teamSize: (value) => `${integer.format(value)} people`,
        hourlyCost: (value) => `${money.format(value)} / hour`,
        hoursWeek: (value) => `${integer.format(value)} hours`,
        improvement: (value) => `${integer.format(value)}%`,
        adoption: (value) => `${integer.format(value)}%`,
        annualCost: (value) => money.format(value),
      };
      roiInputs.forEach((input) => {
        updateRange(input);
        setText(
          `[data-roi-output="${input.dataset.roiKey}"]`,
          formats[input.dataset.roiKey](Number(input.value)),
        );
      });
    };
    const calculateRoi = () => {
      const teamSize = getValue("teamSize");
      const hourlyCost = getValue("hourlyCost");
      const hoursWeek = getValue("hoursWeek");
      const improvement = getValue("improvement") / 100;
      const adoption = getValue("adoption") / 100;
      const annualCost = getValue("annualCost");
      const currentCost = teamSize * hourlyCost * hoursWeek * 48;
      const grossValue = currentCost * improvement * adoption;
      const netValue = grossValue - annualCost;
      const roiPercent = annualCost > 0 ? (netValue / annualCost) * 100 : 0;
      const payback = grossValue > 0 ? (annualCost / grossValue) * 12 : 0;
      const hoursReturned = teamSize * hoursWeek * 48 * improvement * adoption;

      setText('[data-roi-result="netValue"]', money.format(netValue));
      setText(
        '[data-roi-result="roiPercent"]',
        `${integer.format(roiPercent)}%`,
      );
      setText(
        '[data-roi-result="payback"]',
        grossValue > 0 ? `${payback.toFixed(1)} months` : "Not available",
      );
      setText(
        '[data-roi-result="hoursReturned"]',
        integer.format(hoursReturned),
      );
      setText('[data-roi-result="currentCost"]', money.format(currentCost));
      setText('[data-roi-result="grossValue"]', money.format(grossValue));
      setText('[data-roi-result="investment"]', money.format(annualCost));

      const status = roiCalculator.querySelector("[data-roi-status]");
      if (status) {
        status.textContent =
          roiPercent >= 100
            ? "Strong modeled return—validate the assumptions"
            : roiPercent >= 0
              ? "Positive modeled return—evidence is still required"
              : "Investment exceeds year-one capacity value";
        status.classList.toggle("is-negative", roiPercent < 0);
      }

      const barValues = {
        current: currentCost,
        gross: grossValue,
        investment: annualCost,
      };
      Object.entries(barValues).forEach(([key, value]) => {
        const bar = roiCalculator.querySelector(`[data-roi-bar="${key}"]`);
        if (bar)
          bar.style.width = `${Math.max(3, Math.min(100, (value / Math.max(1, currentCost)) * 100))}%`;
      });
      updateInputOutputs();
    };
    const applyRoiValues = (values) => {
      Object.entries(values).forEach(([key, value]) => {
        const input = getInput(key);
        if (input) input.value = String(value);
      });
      calculateRoi();
    };

    roiInputs.forEach((input) =>
      input.addEventListener("input", () => {
        roiCalculator
          .querySelectorAll("[data-roi-scenario]")
          .forEach((button) => button.classList.remove("is-active"));
        calculateRoi();
      }),
    );
    roiCalculator.querySelectorAll("[data-roi-scenario]").forEach((button) => {
      button.addEventListener("click", () => {
        roiCalculator
          .querySelectorAll("[data-roi-scenario]")
          .forEach((item) =>
            item.classList.toggle("is-active", item === button),
          );
        applyRoiValues(
          roiPresets[button.dataset.roiScenario] || roiPresets.balanced,
        );
      });
    });
    roiCalculator
      .querySelector("[data-roi-reset]")
      ?.addEventListener("click", () => {
        roiCalculator
          .querySelectorAll("[data-roi-scenario]")
          .forEach((button) =>
            button.classList.toggle(
              "is-active",
              button.dataset.roiScenario === "balanced",
            ),
          );
        applyRoiValues(roiDefaults);
      });
    calculateRoi();
  }

  const faqSearch = document.querySelector("[data-faq-search]");
  const faqItems = [...document.querySelectorAll("[data-faq-item]")];
  if (faqSearch && faqItems.length) {
    const faqFilters = [...document.querySelectorAll("[data-faq-filter]")];
    const faqCount = document.querySelector("[data-faq-count]");
    const faqEmpty = document.querySelector("[data-faq-empty]");
    let activeFaqFilter = "all";
    const updateFaq = () => {
      const query = faqSearch.value.trim().toLowerCase();
      let visible = 0;
      faqItems.forEach((item) => {
        const categoryMatch =
          activeFaqFilter === "all" ||
          item.dataset.faqCategory === activeFaqFilter;
        const searchMatch =
          !query || item.textContent.toLowerCase().includes(query);
        const show = categoryMatch && searchMatch;
        item.hidden = !show;
        if (show) visible += 1;
      });
      if (faqCount) faqCount.textContent = String(visible);
      if (faqEmpty) faqEmpty.hidden = visible !== 0;
      window.ScrollTrigger?.refresh();
    };
    const resetFaq = () => {
      activeFaqFilter = "all";
      faqSearch.value = "";
      faqFilters.forEach((button) => {
        const active = button.dataset.faqFilter === "all";
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      updateFaq();
    };
    faqSearch.addEventListener("input", updateFaq);
    document
      .querySelector("[data-faq-clear]")
      ?.addEventListener("click", () => {
        faqSearch.value = "";
        faqSearch.focus();
        updateFaq();
      });
    document
      .querySelector("[data-faq-empty-reset]")
      ?.addEventListener("click", resetFaq);
    faqFilters.forEach((button) =>
      button.addEventListener("click", () => {
        activeFaqFilter = button.dataset.faqFilter || "all";
        faqFilters.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        updateFaq();
      }),
    );
    document.querySelectorAll("[data-faq-jump]").forEach((link) =>
      link.addEventListener("click", () => {
        resetFaq();
        const target = document.querySelector(link.dataset.faqJump || "");
        if (target && window.bootstrap)
          window.bootstrap.Collapse.getOrCreateInstance(target).show();
      }),
    );
    updateFaq();
  }

  if (reducedMotion || !window.gsap) return;
  const { gsap } = window;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  gsap.from("[data-ai-hero]", {
    y: 35,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out",
    clearProps: "transform,opacity",
  });

  if (window.ScrollTrigger) {
    gsap.utils.toArray("[data-ai-reveal]").forEach((element) => {
      gsap.from(element, {
        y: 42,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: element, start: "top 86%", once: true },
      });
    });
    gsap.utils.toArray("[data-ai-stagger]").forEach((group) => {
      gsap.from(group.children, {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: group, start: "top 84%", once: true },
      });
    });
    const homeHeroMedia = document.querySelector(".neo-hero__media > img");
    const homeAboutMedia = document.querySelector(".neo-about__visual > img");
    if (homeHeroMedia)
      gsap.to(homeHeroMedia, {
        scale: 1.08,
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: ".neo-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    if (homeAboutMedia)
      gsap.to(homeAboutMedia, {
        yPercent: -4,
        ease: "none",
        scrollTrigger: {
          trigger: ".neo-about__visual",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    gsap.utils.toArray(".neo-project").forEach((project, index) => {
      const media = project.querySelector(".neo-project__media-wrap");
      if (media)
        gsap.fromTo(
          media,
          { yPercent: index % 2 ? -2 : 2 },
          {
            yPercent: index % 2 ? 4 : -4,
            ease: "none",
            scrollTrigger: {
              trigger: project,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
    });
  }

  window.addEventListener("load", () => window.ScrollTrigger?.refresh());
})();
