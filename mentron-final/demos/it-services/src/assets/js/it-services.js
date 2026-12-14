(() => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const header = document.querySelector(".it-header");

  const syncHeader = () =>
    header?.classList.toggle("is-stuck", window.scrollY > 24);
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  const mobileNav = document.querySelector("#itServicesNav");
  const mobileNavQuery = window.matchMedia("(max-width: 991.98px)");
  const syncMobileNavigation = (open) => {
    const locked = mobileNavQuery.matches && open;
    header?.classList.toggle("is-menu-open", locked);
    document.documentElement.classList.toggle("it-nav-open", locked);
    document.body.classList.toggle("it-nav-open", locked);
  };

  mobileNav?.addEventListener("shown.bs.collapse", () =>
    syncMobileNavigation(true),
  );
  mobileNav?.addEventListener("hidden.bs.collapse", () =>
    syncMobileNavigation(false),
  );
  window.addEventListener(
    "resize",
    () => syncMobileNavigation(mobileNav?.classList.contains("show") || false),
    { passive: true },
  );

  document
    .querySelectorAll("#itServicesNav .nav-link:not(.dropdown-toggle)")
    .forEach((link) => {
      link.addEventListener("click", () => {
        const nav = document.querySelector("#itServicesNav");
        if (nav?.classList.contains("show") && window.bootstrap?.Collapse) {
          window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
        }
      });
    });

  const contactForm = document.querySelector("[data-it-contact-form]");
  if (contactForm) {
    const contactStatus = document.querySelector("[data-it-contact-status]");
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const fields = new FormData(contactForm);
      const subject = `Mentron IT enquiry - ${fields.get("service")}`;
      const body = [
        `Name: ${fields.get("name")}`,
        `Work email: ${fields.get("email")}`,
        `Company: ${fields.get("company") || "Not provided"}`,
        `Area of help: ${fields.get("service")}`,
        "",
        "How we can help:",
        fields.get("message"),
      ].join("\n");
      if (contactStatus)
        contactStatus.textContent =
          "Your email app should open with these details. Send the message there to complete your enquiry.";
      window.location.href = `mailto:hello@mentron.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }

  let heroSwiper;
  if (window.Swiper && document.querySelector(".it-hero__swiper")) {
    heroSwiper = new window.Swiper(".it-hero__swiper", {
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: reducedMotion ? 0 : 900,
      loop: true,
      allowTouchMove: true,
      autoplay: reducedMotion
        ? false
        : { delay: 5600, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: ".it-hero__pagination", clickable: true },
      on: {
        init(swiper) {
          updateSlideIndex(swiper);
        },
        slideChange(swiper) {
          updateSlideIndex(swiper);
        },
      },
    });
  }

  document
    .querySelector("[data-it-prev]")
    ?.addEventListener("click", () => heroSwiper?.slidePrev());
  document
    .querySelector("[data-it-next]")
    ?.addEventListener("click", () => heroSwiper?.slideNext());

  const insightFilters = document.querySelectorAll("[data-insight-filter]");
  const insightCards = document.querySelectorAll("[data-insight-card]");
  const insightEmpty = document.querySelector(".it-insight-empty");
  if (insightFilters.length && insightCards.length) {
    insightFilters.forEach((button) =>
      button.addEventListener("click", () => {
        const filter = button.dataset.insightFilter;
        insightFilters.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        let visibleCount = 0;
        insightCards.forEach((card) => {
          const visible =
            filter === "all" || card.dataset.insightCategory === filter;
          card.hidden = !visible;
          if (visible) visibleCount += 1;
        });
        if (insightEmpty) insightEmpty.hidden = visibleCount > 0;
      }),
    );
  }

  const readingProgress = document.querySelector(
    ".it-insight-reading-progress > span",
  );
  const articleContent = document.querySelector(".it-insight-article__content");
  if (readingProgress && articleContent) {
    let progressFrame = 0;
    const updateReadingProgress = () => {
      progressFrame = 0;
      const articleTop =
        articleContent.getBoundingClientRect().top + window.scrollY;
      const articleHeight =
        articleContent.offsetHeight - window.innerHeight * 0.55;
      const progress =
        articleHeight > 0
          ? Math.min(
              1,
              Math.max(
                0,
                (window.scrollY - articleTop + window.innerHeight * 0.35) /
                  articleHeight,
              ),
            )
          : 0;
      readingProgress.style.transform = `scaleX(${progress})`;
    };
    const scheduleProgressUpdate = () => {
      if (!progressFrame)
        progressFrame = window.requestAnimationFrame(updateReadingProgress);
    };
    updateReadingProgress();
    window.addEventListener("scroll", scheduleProgressUpdate, {
      passive: true,
    });
    window.addEventListener("resize", scheduleProgressUpdate, {
      passive: true,
    });
  }

  const reviewSwiperElement = document.querySelector(".it-testimonial-swiper");
  if (window.Swiper && reviewSwiperElement) {
    const reviewCounter = document.querySelector("[data-it-review-current]");
    const reviewSwiper = new window.Swiper(reviewSwiperElement, {
      slidesPerView: 1,
      spaceBetween: 16,
      loop: true,
      speed: reducedMotion ? 0 : 750,
      watchOverflow: true,
      autoplay: reducedMotion
        ? false
        : { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true },
      keyboard: { enabled: true, onlyInViewport: true },
      navigation: {
        prevEl: "[data-it-review-prev]",
        nextEl: "[data-it-review-next]",
      },
      pagination: {
        el: ".it-testimonial-progress",
        type: "progressbar",
      },
      on: {
        init(swiper) {
          updateReviewCounter(swiper);
        },
        slideChange(swiper) {
          updateReviewCounter(swiper);
        },
      },
    });
    function updateReviewCounter(swiper) {
      if (reviewCounter)
        reviewCounter.textContent = String(swiper.realIndex + 1).padStart(
          2,
          "0",
        );
    }
  }

  function updateSlideIndex(swiper) {
    const index = document.querySelector(".it-hero__note > span");
    if (index)
      index.innerHTML = `${String(swiper.realIndex + 1).padStart(2, "0")} <i></i> ${String(swiper.slides.length - (swiper.loopedSlides || 0) * 2).padStart(2, "0")}`;
  }

  if (!reducedMotion && window.gsap && window.ScrollTrigger) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".it-hero__copy > *, .it-hero__note", {
      y: 24,
      autoAlpha: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.12,
      immediateRender: false,
    });

    gsap.utils.toArray("[data-it-reveal]").forEach((element) => {
      gsap.from(element, {
        y: 28,
        autoAlpha: 0,
        duration: 0.78,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: element, start: "top 86%", once: true },
      });
    });

    gsap.utils.toArray("[data-it-count]").forEach((element) => {
      const target = Number(element.dataset.itCount);
      if (!Number.isFinite(target)) return;
      const decimals = (String(target).split(".")[1] || "").length;
      const counter = { value: 0 };
      gsap.to(counter, {
        value: target,
        duration: 1.7,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 90%", once: true },
        onUpdate() {
          const value = decimals
            ? counter.value.toFixed(decimals)
            : Math.round(counter.value).toLocaleString("en-GB");
          element.textContent = `${element.dataset.itPrefix || ""}${value}${element.dataset.itSuffix || ""}`;
        },
      });
    });

    const heroImage = document.querySelector(".it-hero__swiper img");
    if (heroImage) {
      gsap.to(heroImage, {
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: ".it-hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }
  }
})();
