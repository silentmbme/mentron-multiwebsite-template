(function () {
  "use strict";

  const page = document.querySelector(".corporate-home");
  if (!page) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navigationPage =
    {
      "career-details.html": "careers.html",
      "blog02.html": "blog01.html",
      "blog03.html": "blog01.html",
      "bloglist01.html": "blog01.html",
      "bloglist02.html": "blog01.html",
      "blog-details.html": "blog01.html",
    }[currentPage] || currentPage;
  document
    .querySelectorAll(".corporate-header .main-menu > .slide")
    .forEach((item) => {
      const link = item.querySelector(":scope > .side-menu__item");
      if (!link) return;
      const pageLinks = [
        link,
        ...item.querySelectorAll(
          ":scope > .slide-menu .corporate-mega__links > a[href], :scope > .slide-menu > .slide > a[href]",
        ),
      ];
      const pageMatch =
        pageLinks.some((candidate) => {
          const href = (candidate.getAttribute("href") || "").split("#")[0];
          return href === navigationPage;
        }) &&
        !(
          currentPage === "client-partnership.html" &&
          item.classList.contains("corporate-resources-menu")
        ) &&
        !(
          currentPage === "pricing.html" &&
          item.classList.contains("corporate-mega--expertise")
        );
      link.classList.toggle("active", pageMatch);
    });

  const headerMenuTriggers = document.querySelectorAll(
    ".corporate-header .has-sub > .side-menu__item[aria-haspopup='true']",
  );

  headerMenuTriggers.forEach((trigger) => {
    const menuItem = trigger.parentElement;
    const submenu = trigger.nextElementSibling;
    if (!menuItem || !submenu) return;

    const setExpanded = (expanded) => {
      trigger.setAttribute("aria-expanded", String(expanded));
      menuItem.classList.toggle("is-hover-open", expanded);
    };
    let closeTimer;
    const queueClose = () => {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => {
        if (!menuItem.matches(":hover") && !menuItem.contains(document.activeElement))
          setExpanded(false);
      }, 350);
    };

    menuItem.addEventListener("mouseenter", () => {
      if (window.innerWidth < 992) return;
      window.clearTimeout(closeTimer);
      setExpanded(true);
    });
    menuItem.addEventListener("mouseleave", () => {
      if (window.innerWidth >= 992) queueClose();
    });
    menuItem.addEventListener("focusin", () => {
      window.clearTimeout(closeTimer);
      setExpanded(true);
    });
    menuItem.addEventListener("focusout", (event) => {
      if (!menuItem.contains(event.relatedTarget)) queueClose();
    });
    trigger.addEventListener("click", () => {
      window.setTimeout(() => {
        setExpanded(
          menuItem.classList.contains("open") ||
            window.getComputedStyle(submenu).display !== "none",
        );
      }, 0);
    });
    trigger.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowDown") return;
      event.preventDefault();
      if (window.innerWidth < 992 && !menuItem.classList.contains("open"))
        trigger.click();
      window.setTimeout(
        () => submenu.querySelector("a")?.focus(),
        window.innerWidth < 992 ? 320 : 0,
      );
    });
  });

  const serviceData = {
    finance: {
      number: "01",
      title: "Direction & Finance",
      copy: "Turn ambition into a practical portfolio, operating plan and financial rhythm leaders can use.",
      points: [
        "Integrated planning and forecasting",
        "Portfolio, pricing and growth choices",
        "Capital allocation and performance reviews",
      ],
      result: "5 days",
      resultLabel: "illustrative faster decision cycle",
      image: "../assets/images/projects/corporate-finance.png",
      alt: "Finance specialists reviewing business performance",
    },
    people: {
      number: "02",
      title: "Organization & Change",
      copy: "Align roles, leadership routines and adoption activity so the organization can move with the strategy.",
      points: [
        "Organization and role design",
        "Leadership alignment and decision rights",
        "Change planning and capability transfer",
      ],
      result: "1 team",
      resultLabel: "aligned around the change",
      image: "../assets/images/projects/corporate-startup.png",
      alt: "A growing leadership team working together",
    },
    technology: {
      number: "03",
      title: "Technology & Data",
      copy: "Connect platform, data and AI choices to a clear business case and a realistic path to adoption.",
      points: [
        "Technology and data roadmaps",
        "Analytics and responsible AI",
        "Platform selection and delivery assurance",
      ],
      result: "1 roadmap",
      resultLabel: "from investment to adoption",
      image: "../assets/images/projects/corporate-enterprise.png",
      alt: "A technology team working in an enterprise office",
    },
    operations: {
      number: "04",
      title: "Operations",
      copy: "Build operating routines that improve customer experience, productivity and resilience together.",
      points: [
        "Operating model and process redesign",
        "Supply chain and service performance",
        "Management routines and measures",
      ],
      result: "4 stages",
      resultLabel: "diagnose, design, deliver, sustain",
      image: "../assets/images/projects/corporate-process.png",
      alt: "An operations team planning implementation",
    },
    risk: {
      number: "05",
      title: "Risk & Resilience",
      copy: "Make risk visible in everyday decisions without adding layers of reporting that slow the business down.",
      points: [
        "Controls and governance",
        "Operational resilience and continuity",
        "Risk reporting and accountability",
      ],
      result: "1 view",
      resultLabel: "of risk and performance",
      image: "../assets/images/projects/corporate-about.png",
      alt: "Senior leaders reviewing business risk",
    },
  };

  function setService(key) {
    const item = serviceData[key];
    if (!item) return;
    document.querySelectorAll("[data-service-tab]").forEach((button) => {
      const active = button.dataset.serviceTab === key;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });

    const image = document.querySelector("#corp-service-image");
    const panel = document.querySelector("#corp-service-panel");
    if (!image || !panel) return;

    const apply = () => {
      image.src = item.image;
      image.alt = item.alt;
      document.querySelector("#corp-service-number").textContent = item.number;
      document.querySelector("#corp-service-title").textContent = item.title;
      document.querySelector("#corp-service-copy").textContent = item.copy;
      document.querySelector("#corp-service-points").innerHTML = item.points
        .map((point) => `<li>${point}</li>`)
        .join("");
      document.querySelector("#corp-service-result").textContent = item.result;
      document.querySelector("#corp-service-result-label").textContent =
        item.resultLabel;
    };

    if (reduceMotion || typeof gsap === "undefined") {
      apply();
      return;
    }

    gsap.to([image, panel], {
      autoAlpha: 0,
      y: 8,
      duration: 0.18,
      onComplete: () => {
        apply();
        gsap.fromTo(
          [image, panel],
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.42, ease: "power2.out" },
        );
      },
    });
  }

  document.querySelectorAll("[data-service-tab]").forEach((button) => {
    button.addEventListener("click", () =>
      setService(button.dataset.serviceTab),
    );
  });

  document.querySelectorAll("[data-price-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      const mode = button.dataset.priceMode;
      document
        .querySelectorAll("[data-price-mode]")
        .forEach((item) => item.classList.toggle("is-active", item === button));
      document
        .querySelectorAll(".corp-price strong[data-monthly]")
        .forEach((price) => {
          const next = price.dataset[mode];
          if (reduceMotion || typeof gsap === "undefined") {
            price.textContent = next;
            return;
          }
          gsap.to(price, {
            y: -8,
            autoAlpha: 0,
            duration: 0.16,
            onComplete: () => {
              price.textContent = next;
              gsap.fromTo(
                price,
                { y: 8, autoAlpha: 0 },
                { y: 0, autoAlpha: 1, duration: 0.28 },
              );
            },
          });
        });
    });
  });

  const faqSearch = document.querySelector("#faq-search");
  if (faqSearch) {
    const faqGroups = [...document.querySelectorAll(".corp-faq-group")];
    const faqFilters = [...document.querySelectorAll("[data-faq-filter]")];
    const faqCount = document.querySelector("#faq-result-count");
    const faqEmpty = document.querySelector(".corp-faq-empty");
    let activeCategory = "all";

    const updateFaqResults = () => {
      const query = faqSearch.value.trim().toLowerCase();
      let visibleCount = 0;

      faqGroups.forEach((group) => {
        const categoryMatch =
          activeCategory === "all" ||
          group.dataset.faqCategory === activeCategory;
        let groupCount = 0;

        group.querySelectorAll(".corp-faq-item").forEach((item) => {
          const searchMatch =
            !query || item.textContent.toLowerCase().includes(query);
          const visible = categoryMatch && searchMatch;
          item.hidden = !visible;
          if (visible) groupCount += 1;
        });

        group.hidden = groupCount === 0;
        visibleCount += groupCount;
      });

      if (faqCount)
        faqCount.textContent = `${visibleCount} ${visibleCount === 1 ? "answer" : "answers"}`;
      if (faqEmpty) faqEmpty.hidden = visibleCount !== 0;
    };

    faqFilters.forEach((button) => {
      button.addEventListener("click", () => {
        activeCategory = button.dataset.faqFilter;
        faqFilters.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        updateFaqResults();
      });
    });

    faqSearch.addEventListener("input", updateFaqResults);
    document
      .querySelector("[data-faq-clear]")
      ?.addEventListener("click", () => {
        faqSearch.value = "";
        faqSearch.focus();
        updateFaqResults();
      });
    document
      .querySelector("[data-faq-reset]")
      ?.addEventListener("click", () => {
        activeCategory = "all";
        faqSearch.value = "";
        faqFilters.forEach((item) => {
          const active = item.dataset.faqFilter === "all";
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        updateFaqResults();
        faqSearch.focus();
      });
  }

  if (typeof Swiper !== "undefined") {
    const heroCurrent = document.querySelector("#corp-hero-current");
    const heroSlider = new Swiper(".corp-hero-slider", {
      effect: "fade",
      fadeEffect: { crossFade: true },
      loop: true,
      speed: 1200,
      autoplay: {
        delay: 6000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: { nextEl: ".corp-hero-next", prevEl: ".corp-hero-prev" },
      on: {
        init(swiper) {
          if (heroCurrent)
            heroCurrent.textContent = String(swiper.realIndex + 1).padStart(
              2,
              "0",
            );
        },
        slideChange(swiper) {
          if (heroCurrent)
            heroCurrent.textContent = String(swiper.realIndex + 1).padStart(
              2,
              "0",
            );
        },
      },
    });
    page.corporateHeroSwiper = heroSlider;

    const reviewSlider = new Swiper(".corp-review-slider", {
      slidesPerView: 1,
      spaceBetween: 18,
      loop: true,
      speed: 900,
      autoplay: {
        delay: 5200,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: { nextEl: ".corp-review-next", prevEl: ".corp-review-prev" },
      breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 20 },
        1200: { slidesPerView: 3, spaceBetween: 24 },
      },
    });
    page.corporateReviewSwiper = reviewSlider;

    const teamSliderElement = document.querySelector(".corp-team-slider");
    if (teamSliderElement) {
      const teamSlider = new Swiper(teamSliderElement, {
        slidesPerView: 1.08,
        spaceBetween: 18,
        speed: 850,
        grabCursor: true,
        watchOverflow: true,
        keyboard: { enabled: true, onlyInViewport: true },
        navigation: { nextEl: ".corp-team-next", prevEl: ".corp-team-prev" },
        breakpoints: {
          576: { slidesPerView: 1.55, spaceBetween: 20 },
          768: { slidesPerView: 2.15, spaceBetween: 22 },
          1200: { slidesPerView: 3.15, spaceBetween: 24 },
        },
      });
      page.corporateTeamSwiper = teamSlider;
    }

    const partnerSliderElement = document.querySelector(".corp-partner-slider");
    if (partnerSliderElement) {
      const partnerSlider = new Swiper(partnerSliderElement, {
        slidesPerView: 1,
        spaceBetween: 18,
        speed: 850,
        grabCursor: true,
        watchOverflow: true,
        keyboard: { enabled: true, onlyInViewport: true },
        navigation: {
          nextEl: ".corp-partner-next",
          prevEl: ".corp-partner-prev",
        },
        breakpoints: {
          768: { slidesPerView: 2, spaceBetween: 22 },
          1200: { slidesPerView: 3, spaceBetween: 24 },
        },
      });
      page.corporatePartnerSwiper = partnerSlider;
    }

    const testimonialsSliderElement = document.querySelector(
      ".corp-testimonials-slider",
    );
    if (testimonialsSliderElement) {
      const testimonialsSlider = new Swiper(testimonialsSliderElement, {
        slidesPerView: 1,
        spaceBetween: 18,
        speed: 900,
        grabCursor: true,
        watchOverflow: true,
        keyboard: { enabled: true, onlyInViewport: true },
        navigation: {
          nextEl: ".corp-testimonials-next",
          prevEl: ".corp-testimonials-prev",
        },
        pagination: {
          el: ".corp-testimonials-pagination",
          clickable: true,
        },
        breakpoints: {
          768: { slidesPerView: 1.55, spaceBetween: 22 },
          1200: { slidesPerView: 2, spaceBetween: 26 },
        },
      });
      page.corporateTestimonialsSwiper = testimonialsSlider;
    }
  }

  if (
    !reduceMotion &&
    typeof gsap !== "undefined" &&
    typeof ScrollTrigger !== "undefined"
  ) {
    gsap.registerPlugin(ScrollTrigger);

    if (typeof SplitText !== "undefined") {
      gsap.registerPlugin(SplitText);
      document
        .querySelectorAll(".corp-display.split-title")
        .forEach((title) => {
          const split = new SplitText(title, { type: "words, chars" });
          gsap.fromTo(
            split.chars,
            { clipPath: "inset(0 100% 0 0)", x: 22, autoAlpha: 0 },
            {
              clipPath: "inset(0 0% 0 0)",
              x: 0,
              autoAlpha: 1,
              duration: 0.68,
              stagger: 0.012,
              ease: "power3.out",
              immediateRender: false,
              scrollTrigger: { trigger: title, start: "top 86%", once: true },
              onComplete: () =>
                gsap.set(split.chars, {
                  clearProps: "clipPath,transform,opacity,visibility",
                }),
            },
          );
        });
    }

    const heroItems = gsap.utils.toArray(".corp-hero [data-corp-reveal]");
    gsap.from(heroItems, {
      y: 38,
      autoAlpha: 0,
      duration: 1,
      stagger: 0.12,
      delay: 0.18,
      ease: "power3.out",
      clearProps: "transform,opacity,visibility",
    });

    gsap.utils
      .toArray("[data-corp-reveal]")
      .filter((item) => !item.closest(".corp-hero"))
      .forEach((item) => {
        gsap.from(item, {
          y: 42,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 86%", once: true },
          clearProps: "transform,opacity,visibility",
        });
      });

    gsap.utils.toArray("[data-corp-stagger]").forEach((group) => {
      gsap.from(group.children, {
        y: 34,
        autoAlpha: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 84%", once: true },
        clearProps: "transform,opacity,visibility",
      });
    });

    gsap.from(".corp-story__image--float", {
      yPercent: 12,
      scrollTrigger: {
        trigger: ".corp-story",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });

    window.addEventListener("load", () => ScrollTrigger.refresh(), {
      once: true,
    });
  }
})();
