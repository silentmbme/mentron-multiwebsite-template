(() => {
  const header = document.querySelector(".tr-header");
  const syncStickyHeader = () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 48);
  syncStickyHeader();
  window.addEventListener("scroll", syncStickyHeader, { passive: true });

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const gsap = window.gsap;
  const scrollTrigger = window.ScrollTrigger;
  const pathLeaf =
    window.location.pathname.split("/").filter(Boolean).pop() || "";
  const currentFile = /\.html?$/i.test(pathLeaf) ? pathLeaf : "index.html";
  const navPageFiles = {
    home: ["index.html"],
    destinations: ["destinations.html"],
    packages: ["packages.html"],
    about: ["about.html"],
    approach: ["approach.html"],
    contact: ["contact.html"],
  };
  const syncTravelNav = () =>
    document.querySelectorAll("[data-travel-nav]").forEach((item) => {
      const page = item.dataset.travelNav;
      const active =
        page === "destinations"
          ? currentFile === "destinations.html" ||
            currentFile.startsWith("destination-")
          : page === "blog"
            ? currentFile === "blog.html" || currentFile.startsWith("blog-")
            : (navPageFiles[page] || []).includes(currentFile);
      item.classList.toggle("is-active", active);
      if (active && item.tagName === "A")
        item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
  syncTravelNav();
  window.addEventListener("hashchange", syncTravelNav);
  document.querySelectorAll("#travelDestinationsMenu a").forEach((link) => {
    const targetFile = new URL(link.href, window.location.href).pathname
      .split("/")
      .filter(Boolean)
      .pop();
    const active = targetFile === currentFile;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const revealItems = [...document.querySelectorAll("[data-tr-reveal]")];

  if (gsap && scrollTrigger && !reducedMotion) {
    gsap.registerPlugin(scrollTrigger);

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(".tr-hero__content .tr-eyebrow", {
        y: 18,
        autoAlpha: 0,
        duration: 0.55,
      })
      .from(".tr-hero h1", { y: 42, autoAlpha: 0, duration: 0.9 }, "-=0.28")
      .from(
        ".tr-hero__intro, .tr-hero__proof",
        { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.12 },
        "-=0.42",
      )
      .from(".tr-search", { y: 26, autoAlpha: 0, duration: 0.7 }, "-=0.18");

    scrollTrigger.batch(revealItems, {
      start: "top 88%",
      once: true,
      onEnter: (items) =>
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: "power2.out",
            overwrite: true,
          },
        ),
    });

    gsap.to(".tr-hero__image", {
      yPercent: 11,
      ease: "none",
      scrollTrigger: {
        trigger: ".tr-hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.7,
      },
    });

    const route = document.querySelector(".tr-map__route");
    if (route) {
      const routeLength = route.getTotalLength();
      gsap.set(route, {
        strokeDasharray: routeLength,
        strokeDashoffset: routeLength,
      });
      gsap.to(route, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".tr-map",
          start: "top 85%",
          end: "bottom 55%",
          scrub: 0.6,
        },
      });
    }

    gsap.to(".tr-map__label", {
      y: -5,
      duration: 1.8,
      stagger: 0.35,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.utils.toArray(".tr-gallery__strip img").forEach((image, index) => {
      gsap.fromTo(
        image,
        { y: index % 2 ? 12 : -12 },
        {
          y: index % 2 ? -12 : 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".tr-gallery__strip",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        },
      );
    });

    document
      .querySelectorAll(
        ".tr-destination, .tr-season, .tr-package-card, .tr-story",
      )
      .forEach((item) => {
        const image = item.querySelector("img");
        if (!image) return;
        item.addEventListener("pointermove", (event) => {
          if (event.pointerType !== "mouse") return;
          const bounds = item.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          gsap.to(image, {
            x: x * 7,
            y: y * 7,
            scale: 1.045,
            duration: 0.35,
            overwrite: true,
            ease: "power2.out",
          });
        });
        item.addEventListener("pointerleave", () =>
          gsap.to(image, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.55,
            overwrite: true,
            ease: "power3.out",
          }),
        );
      });
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const filterButtons = [...document.querySelectorAll("[data-trip-filter]")];
  const tripCards = [...document.querySelectorAll("[data-trip-card]")];
  const status = document.querySelector("[data-tr-trip-status]");
  const searchForm = document.querySelector("[data-tr-search]");
  const searchFields = searchForm
    ? {
        destination: searchForm.elements.destination,
        season: searchForm.elements.season,
        budget: searchForm.elements.budget,
      }
    : {};
  const destinationTiles = [
    ...document.querySelectorAll("[data-tr-destination]"),
  ];
  const tripDetails = new Map([
    [
      "santorini",
      {
        names: "santorini greece greek islands",
        seasons: "spring summer autumn",
        price: 2490,
      },
    ],
    [
      "morocco",
      {
        names: "morocco sahara desert",
        seasons: "autumn winter spring",
        price: 1590,
      },
    ],
    [
      "japan",
      { names: "japan kyoto fuji", seasons: "spring autumn", price: 3450 },
    ],
    [
      "maldives",
      {
        names: "maldives island indian ocean",
        seasons: "winter spring summer",
        price: 3190,
      },
    ],
    [
      "paris",
      {
        names: "paris france city",
        seasons: "spring summer autumn",
        price: 2150,
      },
    ],
    [
      "new york",
      {
        names: "new york united states city",
        seasons: "spring summer autumn winter",
        price: 2780,
      },
    ],
    [
      "lapland",
      { names: "lapland finland arctic", seasons: "winter", price: 2850 },
    ],
    [
      "bali",
      { names: "bali indonesia island", seasons: "spring summer", price: 2390 },
    ],
  ]);
  let activeKind = "all";

  const matchesBudget = (price, budget) => {
    if (budget === "under-1500") return price < 1500;
    if (budget === "1500-3000") return price >= 1500 && price <= 3000;
    if (budget === "over-3000") return price > 3000;
    return true;
  };

  const applyTripFilters = () => {
    const destination = (searchFields.destination?.value || "")
      .trim()
      .toLowerCase();
    const season = (searchFields.season?.value || "").toLowerCase();
    const budget = searchFields.budget?.value || "";
    let visibleCount = 0;

    tripCards.forEach((card) => {
      const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
      const detail = [...tripDetails.values()].find((trip) =>
        trip.names.split(" ").some((name) => title.includes(name)),
      );
      const names = detail?.names || title;
      const seasons = detail?.seasons || "";
      const price = detail?.price || 0;
      const visible =
        (activeKind === "all" || card.dataset.tripKind === activeKind) &&
        (!destination ||
          names.includes(destination) ||
          destination.split(/\s+/).every((word) => names.includes(word))) &&
        (!season || seasons.includes(season)) &&
        matchesBudget(price, budget);

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    if (status) {
      const hasCriteria =
        destination || season || budget || activeKind !== "all";
      status.textContent = visibleCount
        ? `${hasCriteria ? `${visibleCount} ${visibleCount === 1 ? "journey" : "journeys"} match your plans.` : "Showing all thoughtfully planned journeys."}`
        : "No exact match yet. Try another destination, season or budget.";
    }

    if (gsap && !reducedMotion) {
      gsap.fromTo(
        tripCards.filter((card) => !card.hidden),
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.06,
          ease: "power2.out",
          overwrite: true,
        },
      );
    }
  };

  filterButtons.forEach((button) =>
    button.addEventListener("click", () => {
      activeKind = button.dataset.tripFilter;
      filterButtons.forEach((candidate) => {
        const active = candidate === button;
        candidate.classList.toggle("is-active", active);
        candidate.setAttribute("aria-pressed", String(active));
      });
      if (searchFields.destination) searchFields.destination.value = "";
      if (searchFields.season) searchFields.season.value = "";
      if (searchFields.budget) searchFields.budget.value = "";
      applyTripFilters();
    }),
  );

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    activeKind = "all";
    filterButtons.forEach((button) => {
      const active = button.dataset.tripFilter === "all";
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const searchValue = (searchFields.destination?.value || "")
      .trim()
      .toLowerCase();
    const normalizedDestination = searchValue.replace(/\s+/g, "-");
    destinationTiles.forEach((tile) => {
      const exactMatch = tile.dataset.trDestination === normalizedDestination;
      const textMatch =
        searchValue && tile.textContent.toLowerCase().includes(searchValue);
      const matches = !searchValue || exactMatch || textMatch;
      tile.classList.toggle("is-match", Boolean(searchValue && matches));
      tile.classList.toggle("is-muted", Boolean(searchValue && !matches));
    });
    applyTripFilters();
    document
      .querySelector("#packages")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });

  document.querySelectorAll("[data-tr-season]").forEach((seasonCard) => {
    seasonCard.addEventListener("click", (event) => {
      if (!searchForm || !searchFields.season) return;
      event.preventDefault();
      searchFields.destination.value = "";
      searchFields.budget.value = "";
      searchFields.season.value = seasonCard.dataset.trSeason;
      searchForm.requestSubmit();
    });
  });

  document
    .querySelectorAll("[data-tr-destination]")
    .forEach((destinationLink) => {
      destinationLink.addEventListener("click", (event) => {
        if (destinationLink.getAttribute("href")?.startsWith("destination-"))
          return;
        const input = searchFields.destination;
        if (!input || !searchForm) return;
        event.preventDefault();
        const destination = destinationLink.dataset.trDestination;
        const aliases = {
          japan: "Japan",
          santorini: "Santorini",
          lapland: "Lapland",
          paris: "Paris",
          "new-york": "New York",
          bali: "Bali",
        };
        input.value = aliases[destination] || destination;
        searchForm.requestSubmit();
      });
    });

  const planForm = document.querySelector("[data-tr-plan-form]");
  document
    .querySelectorAll(".tr-package-card__image, .tr-package-card__foot a")
    .forEach((link) => {
      link.addEventListener("click", () => {
        const title =
          link
            .closest(".tr-package-card")
            ?.querySelector("h3")
            ?.textContent.toLowerCase() || "";
        const matchedTrip = [...tripDetails.entries()].find(([, detail]) =>
          detail.names.split(" ").some((name) => title.includes(name)),
        );
        const destinationInput = planForm?.elements.destination;
        if (matchedTrip && destinationInput)
          destinationInput.value = matchedTrip[0];
      });
    });
  planForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const destination = new FormData(planForm)
      .get("destination")
      ?.toString()
      .trim();
    const message = planForm.querySelector("[data-tr-plan-status]");
    if (message)
      message.textContent = `Lovely. A travel specialist can help shape your ${destination || "next"} escape.`;
    planForm.classList.add("is-submitted");
    if (gsap && !reducedMotion)
      gsap.fromTo(
        message,
        { autoAlpha: 0, y: 7 },
        { autoAlpha: 1, y: 0, duration: 0.35, clearProps: "all" },
      );
  });

  const newsletterForm = document.querySelector("[data-tr-newsletter]");
  newsletterForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = newsletterForm.querySelector("[data-tr-newsletter-status]");
    if (message)
      message.textContent =
        "You are on the list. Look out for a little inspiration soon.";
    newsletterForm.reset();
    if (gsap && !reducedMotion)
      gsap.fromTo(
        message,
        { autoAlpha: 0, y: 6 },
        { autoAlpha: 1, y: 0, duration: 0.35, clearProps: "all" },
      );
  });

  const contactForm = document.querySelector("[data-tr-contact-form]");
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = new FormData(contactForm);
    const message = contactForm.querySelector("[data-tr-contact-status]");
    const subject = `Travel enquiry${fields.get("destination") ? ` — ${fields.get("destination")}` : ""}`;
    const body = [
      `Name: ${fields.get("name") || ""}`,
      `Email: ${fields.get("email") || ""}`,
      `Destination: ${fields.get("destination") || "Not decided yet"}`,
      `Travel style: ${fields.get("style") || "Not decided yet"}`,
      "",
      "A little more about the trip:",
      fields.get("message") || "No additional details yet.",
    ].join("\n");
    if (message)
      message.textContent =
        "Your email app is opening with your trip note ready to send.";
    contactForm.classList.add("is-submitted");
    if (gsap && !reducedMotion && message)
      gsap.fromTo(
        message,
        { autoAlpha: 0, y: 7 },
        { autoAlpha: 1, y: 0, duration: 0.35, clearProps: "all" },
      );
    window.location.href = `mailto:hello@mentron.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  const contactMap = document.querySelector("[data-contact-map]");
  if (contactMap) {
    const current = contactMap.querySelector("[data-contact-map-current]");
    const hint = contactMap.querySelector("[data-contact-map-hint]");
    const exploreLink = contactMap.querySelector("[data-contact-map-link]");
    contactMap.querySelectorAll("[data-contact-pin]").forEach((pin) => {
      pin.addEventListener("click", () => {
        contactMap.querySelectorAll("[data-contact-pin]").forEach((item) => {
          const active = item === pin;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        if (current) current.textContent = pin.dataset.name || "";
        if (hint)
          hint.textContent = `${pin.dataset.name || "This destination"} is one of the places we can help you explore.`;
        if (exploreLink)
          exploreLink.href = pin.dataset.href || "destinations.html";
        if (gsap && !reducedMotion && hint)
          gsap.fromTo(
            hint,
            { autoAlpha: 0, y: 5 },
            { autoAlpha: 1, y: 0, duration: 0.28, clearProps: "all" },
          );
      });
    });
  }

  const approachSteps = document.querySelector("[data-approach-steps]");
  if (approachSteps) {
    const stepItems = [
      ...approachSteps.querySelectorAll("[data-approach-step]"),
    ];
    const image = document.querySelector("[data-approach-image]");
    const caption = document.querySelector("[data-approach-caption]");
    const quote = document.querySelector("[data-approach-quote]");
    stepItems.forEach((step) => {
      step.addEventListener("toggle", () => {
        if (!step.open) return;
        stepItems.forEach((other) => {
          if (other !== step) other.open = false;
        });
        if (image && step.dataset.image) {
          image.classList.add("is-changing");
          const nextImage = new Image();
          nextImage.onload = () => {
            image.src = step.dataset.image;
            image.alt = step.dataset.alt || "";
            requestAnimationFrame(() => image.classList.remove("is-changing"));
          };
          nextImage.onerror = () => image.classList.remove("is-changing");
          nextImage.src = step.dataset.image;
        }
        if (caption) caption.textContent = step.dataset.caption || "";
        if (quote) quote.textContent = step.dataset.quote || "";
        if (gsap && !reducedMotion && quote)
          gsap.fromTo(
            quote,
            { autoAlpha: 0, y: 8 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.35,
              ease: "power2.out",
              clearProps: "all",
            },
          );
      });
    });
    const route = document.querySelector("[data-approach-route]");
    if (route && gsap && scrollTrigger && !reducedMotion) {
      const length = route.getTotalLength();
      gsap.set(route, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(route, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".tr-approach-process",
          start: "top 82%",
          end: "bottom 45%",
          scrub: 0.7,
        },
      });
    }
  }

  const heroCarousel = document.querySelector("[data-tr-hero-swiper]");
  if (heroCarousel && window.Swiper) {
    const currentSlide = document.querySelector("[data-tr-hero-current]");
    const heroSwiper = new window.Swiper(heroCarousel, {
      loop: true,
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: 1100,
      slidesPerView: 1,
      allowTouchMove: true,
      watchSlidesProgress: true,
      keyboard: { enabled: true, onlyInViewport: true },
      autoplay: reducedMotion
        ? false
        : { delay: 6200, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: {
        prevEl: "[data-tr-hero-prev]",
        nextEl: "[data-tr-hero-next]",
      },
      a11y: {
        enabled: true,
        prevSlideMessage: "Previous destination image",
        nextSlideMessage: "Next destination image",
      },
      on: {
        init() {
          if (currentSlide)
            currentSlide.textContent = String(this.realIndex + 1).padStart(
              2,
              "0",
            );
        },
        slideChange() {
          if (currentSlide)
            currentSlide.textContent = String(this.realIndex + 1).padStart(
              2,
              "0",
            );
          if (gsap && !reducedMotion) {
            const activeImage =
              this.slides[this.activeIndex]?.querySelector(".tr-hero__image");
            if (activeImage)
              gsap.fromTo(
                activeImage,
                { scale: 1.08 },
                {
                  scale: 1.02,
                  duration: 1.5,
                  ease: "power2.out",
                  overwrite: true,
                },
              );
          }
        },
      },
    });
    heroCarousel.addEventListener("focusin", () => heroSwiper.autoplay?.stop());
    heroCarousel.addEventListener("focusout", (event) => {
      if (!heroCarousel.contains(event.relatedTarget) && !reducedMotion)
        heroSwiper.autoplay?.start();
    });
  }

  const reviewCarousel = document.querySelector("[data-tr-review-swiper]");
  if (reviewCarousel && window.Swiper) {
    const reviewSwiper = new window.Swiper(reviewCarousel, {
      loop: true,
      speed: 700,
      spaceBetween: 16,
      slidesPerView: 1,
      watchOverflow: true,
      keyboard: { enabled: true },
      autoplay: reducedMotion
        ? false
        : { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: {
        prevEl: "[data-tr-review-prev]",
        nextEl: "[data-tr-review-next]",
      },
      pagination: { el: "[data-tr-review-pagination]", type: "fraction" },
      breakpoints: {
        720: { slidesPerView: 2, spaceBetween: 16 },
        1100: { slidesPerView: 3, spaceBetween: 18 },
      },
      on: {
        slideChangeTransitionStart() {
          if (!gsap || reducedMotion) return;
          const activeSlide = this.slides[this.activeIndex];
          const parts = activeSlide?.querySelectorAll(
            ".tr-review__stars, blockquote, .tr-review__person",
          );
          if (parts?.length)
            gsap.fromTo(
              parts,
              { autoAlpha: 0, y: 10 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.35,
                stagger: 0.06,
                ease: "power2.out",
                overwrite: true,
              },
            );
        },
      },
    });
    reviewCarousel.addEventListener("focusin", () =>
      reviewSwiper.autoplay?.stop(),
    );
    reviewCarousel.addEventListener("focusout", (event) => {
      if (!reviewCarousel.contains(event.relatedTarget) && !reducedMotion)
        reviewSwiper.autoplay?.start();
    });
  }

  const beliefTabs = [...document.querySelectorAll("[data-belief-tab]")];
  const beliefImage = document.querySelector("[data-belief-image]");
  const beliefCaption = document.querySelector("[data-belief-caption]");
  const beliefCurrent = document.querySelector("[data-belief-current]");
  const activateBelief = (tab) => {
    const index = beliefTabs.indexOf(tab);
    beliefTabs.forEach((item, itemIndex) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
      item.tabIndex = active ? 0 : -1;
    });
    if (
      beliefImage &&
      beliefImage.getAttribute("src") !== tab.dataset.beliefImage
    ) {
      beliefImage.src = tab.dataset.beliefImage;
      beliefImage.alt = tab.dataset.beliefAlt || "";
      if (gsap && !reducedMotion)
        gsap.fromTo(
          beliefImage,
          { autoAlpha: 0.72, scale: 1.035 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.55,
            ease: "power2.out",
            overwrite: true,
          },
        );
    }
    if (beliefCaption) {
      beliefCaption.textContent = tab.dataset.beliefCaption || "";
      if (gsap && !reducedMotion)
        gsap.fromTo(
          beliefCaption,
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
          },
        );
    }
    if (beliefCurrent)
      beliefCurrent.textContent = String(index + 1).padStart(2, "0");
  };
  beliefTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateBelief(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;
      if (event.key === "ArrowDown" || event.key === "ArrowRight")
        nextIndex = (index + 1) % beliefTabs.length;
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
        nextIndex = (index - 1 + beliefTabs.length) % beliefTabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = beliefTabs.length - 1;
      else return;
      event.preventDefault();
      beliefTabs[nextIndex].focus();
      activateBelief(beliefTabs[nextIndex]);
    });
  });

  const destinationToggles = [
    ...document.querySelectorAll("[data-travel-dropdown-toggle]"),
  ];
  const closeDestinationDropdowns = (except = null) => {
    destinationToggles.forEach((toggle) => {
      const item = toggle.closest(".dropdown");
      if (!item || item === except) return;
      item.classList.remove("show");
      item.querySelector(".dropdown-menu")?.classList.remove("show");
      toggle.setAttribute("aria-expanded", "false");
    });
  };

  destinationToggles.forEach((toggle) => {
    const item = toggle.closest(".dropdown");
    const dropdownMenu = item?.querySelector(".dropdown-menu");
    if (!item || !dropdownMenu) return;
    let closeTimer;
    const setOpen = (open) => {
      window.clearTimeout(closeTimer);
      closeDestinationDropdowns(open ? item : null);
      item.classList.toggle("show", open);
      dropdownMenu.classList.toggle("show", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () =>
      setOpen(!item.classList.contains("show")),
    );
    item.addEventListener("pointerenter", (event) => {
      if (
        event.pointerType === "mouse" &&
        window.matchMedia("(min-width: 992px)").matches
      ) {
        window.clearTimeout(closeTimer);
        setOpen(true);
      }
    });
    item.addEventListener("pointerleave", (event) => {
      if (
        event.pointerType === "mouse" &&
        window.matchMedia("(min-width: 992px)").matches
      ) {
        window.clearTimeout(closeTimer);
        closeTimer = window.setTimeout(() => {
          if (!item.matches(":hover") && !item.contains(document.activeElement))
            setOpen(false);
        }, 350);
      }
    });
    dropdownMenu
      .querySelectorAll("a")
      .forEach((link) => link.addEventListener("click", () => setOpen(false)));
  });
  document.addEventListener("pointerdown", (event) => {
    if (!event.target.closest(".tr-nav__destination-menu"))
      closeDestinationDropdowns();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openToggle = destinationToggles.find(
      (toggle) => toggle.getAttribute("aria-expanded") === "true",
    );
    if (openToggle) {
      closeDestinationDropdowns();
      openToggle.focus();
    }
  });

  const menu = document.querySelector("#travelNav");
  menu?.querySelectorAll('a[href^="#"]').forEach((link) =>
    link.addEventListener("click", () => {
      if (window.bootstrap && menu.classList.contains("show"))
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }),
  );
})();
