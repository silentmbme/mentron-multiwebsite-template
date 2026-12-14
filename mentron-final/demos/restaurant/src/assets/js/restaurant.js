(() => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const header = document.querySelector(".rd-header");
  const updateHeader = () =>
    header?.classList.toggle(
      "is-scrolled",
      window.scrollY > 36 || header.classList.contains("is-menu-open"),
    );
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  const restaurantNav = document.querySelector("#restaurantNav");
  const restaurantNavToggle = document.querySelector(
    '[data-bs-target="#restaurantNav"]',
  );
  restaurantNav?.addEventListener("shown.bs.collapse", () => {
    header?.classList.add("is-menu-open", "is-scrolled");
    restaurantNavToggle?.setAttribute("aria-label", "Close navigation");
  });
  restaurantNav?.addEventListener("hidden.bs.collapse", () => {
    header?.classList.remove("is-menu-open");
    restaurantNavToggle?.setAttribute("aria-label", "Open navigation");
    updateHeader();
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      restaurantNav?.classList.contains("show") &&
      window.bootstrap
    ) {
      window.bootstrap.Collapse.getOrCreateInstance(restaurantNav).hide();
      restaurantNavToggle?.focus();
    }
  });
  restaurantNav?.querySelectorAll("a[href]").forEach((link) => {
    link.addEventListener("click", () => {
      if (restaurantNav.classList.contains("show") && window.bootstrap)
        window.bootstrap.Collapse.getOrCreateInstance(restaurantNav).hide();
    });
  });

  const currentPage =
    window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
  if (currentPage !== "index.html") {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      const target = link.getAttribute("href").slice(1);
      if (target && !document.getElementById(target))
        link.setAttribute("href", `index.html#${target}`);
    });
  }
  if (currentPage === "reservation.html") {
    document
      .querySelectorAll("#restaurantNav .nav-link")
      .forEach((link) => link.classList.remove("is-active"));
    document
      .querySelector('#restaurantNav a[href="reservation.html"]')
      ?.classList.add("is-active");
  }
  if (currentPage === "private-dining.html") {
    document
      .querySelectorAll("#restaurantNav .nav-link")
      .forEach((link) => link.classList.remove("is-active"));
    document
      .querySelector('#restaurantNav a[href="private-dining.html"]')
      ?.classList.add("is-active");
  }
  if (currentPage === "contact.html") {
    document
      .querySelectorAll("#restaurantNav .nav-link")
      .forEach((link) => link.classList.remove("is-active"));
    document
      .querySelector('#restaurantNav a[href="contact.html"]')
      ?.classList.add("is-active");
  }
  if (currentPage === "team.html") {
    document
      .querySelectorAll("#restaurantNav .nav-link")
      .forEach((link) => link.classList.remove("is-active"));
    document
      .querySelector("#restaurantStoryToggle")
      ?.classList.add("is-active");
  }
  if (
    currentPage === "producers.html" ||
    currentPage === "press.html" ||
    currentPage === "gift-cards.html"
  ) {
    document
      .querySelectorAll("#restaurantNav .nav-link")
      .forEach((link) => link.classList.remove("is-active"));
    document
      .querySelector("#restaurantStoryToggle")
      ?.classList.add("is-active");
  }

  document.querySelectorAll("[data-gift-value]").forEach((button) => {
    button.addEventListener("click", () => {
      const amount = Number(button.dataset.giftValue);
      document.querySelectorAll("[data-gift-value]").forEach((option) => {
        const selected = option === button;
        option.classList.toggle("is-selected", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
      const preview = document.querySelector("[data-gift-amount-preview]");
      const order = document.querySelector("[data-gift-order]");
      if (preview) preview.textContent = `$${amount}`;
      if (order) {
        order.href = `mailto:events@mentrondining.example?subject=${encodeURIComponent(`Mentron gift card - $${amount}`)}`;
        order.innerHTML = `Request a $${amount} gift card <i class="ri-arrow-right-up-line" aria-hidden="true"></i>`;
      }
    });
  });

  const hero = document.querySelector("[data-rd-hero-swiper]");
  let heroSwiper;
  if (hero && window.Swiper) {
    heroSwiper = new Swiper(hero, {
      loop: true,
      speed: reducedMotion ? 250 : 850,
      autoplay: {
        delay: 6200,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
        waitForTransition: true,
      },
      pagination: { el: ".rd-hero__pagination", clickable: true },
      on: {
        init(swiper) {
          updateHeroCounter(swiper);
        },
        slideChangeTransitionStart(swiper) {
          updateHeroCounter(swiper);
        },
      },
    });
    hero
      .querySelectorAll("[data-rd-prev]")
      .forEach((button) =>
        button.addEventListener("click", () => heroSwiper.slidePrev()),
      );
    hero
      .querySelectorAll("[data-rd-next]")
      .forEach((button) =>
        button.addEventListener("click", () => heroSwiper.slideNext()),
      );
  }

  function updateHeroCounter(swiper) {
    const number = String((swiper.realIndex % 3) + 1).padStart(2, "0");
    document.querySelectorAll("[data-rd-slide-current]").forEach((item) => {
      item.textContent = number;
    });
  }

  const producerSwiper = document.querySelector("[data-rd-producers]");
  if (producerSwiper && window.Swiper) {
    const instance = new Swiper(producerSwiper, {
      slidesPerView: 1.15,
      spaceBetween: 18,
      speed: reducedMotion ? 250 : 700,
      loop: true,
      autoplay: {
        delay: 3600,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      },
      navigation: {
        nextEl: "[data-rd-producer-next]",
        prevEl: "[data-rd-producer-prev]",
      },
      breakpoints: {
        576: { slidesPerView: 2.1, spaceBetween: 20 },
        768: { slidesPerView: 3, spaceBetween: 24 },
        1100: { slidesPerView: 3.4, spaceBetween: 28 },
      },
    });
  }

  const reviewSwiper = document.querySelector("[data-rd-reviews]");
  if (reviewSwiper && window.Swiper) {
    new Swiper(reviewSwiper, {
      slidesPerView: 1,
      spaceBetween: 16,
      speed: reducedMotion ? 250 : 700,
      loop: true,
      autoplay: {
        delay: 4800,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      },
      navigation: {
        nextEl: "[data-rd-review-next]",
        prevEl: "[data-rd-review-prev]",
      },
      breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 18 },
        1100: { slidesPerView: 3, spaceBetween: 22 },
      },
    });
  }

  const quickForm = document.querySelector("[data-rd-quick-book]");
  const reservationForm = document.querySelector("[data-rd-reservation-form]");
  const dateInput = document.querySelector("#rd-date");
  const dateInputs = document.querySelectorAll('input[type="date"]');
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000,
  )
    .toISOString()
    .slice(0, 10);
  dateInputs.forEach((field) => {
    field.min = localToday;
  });

  quickForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(quickForm);
    if (dateInput && values.get("date")) dateInput.value = values.get("date");
    const guests = document.querySelector("#rd-guests");
    if (guests)
      guests.value = `${String(values.get("party")).split(" ")[0]} guests`;
    const time = document.querySelector("#rd-time");
    if (time && values.get("time")) time.value = values.get("time");
    document
      .querySelector("#reservation")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    window.setTimeout(
      () => dateInput?.focus({ preventScroll: true }),
      reducedMotion ? 0 : 450,
    );
  });

  reservationForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!reservationForm.reportValidity()) return;
    const status = reservationForm.querySelector("[data-rd-form-status]");
    if (status)
      status.textContent =
        "Thank you. Your table request is prepared for the Mentron reservations team.";
    reservationForm.classList.add("is-submitted");
  });

  const privateForm = document.querySelector("[data-rd-private-form]");
  privateForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!privateForm.reportValidity()) return;
    const values = new FormData(privateForm);
    const subject = `Private dining enquiry — ${values.get("occasion")}`;
    const body = [
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Occasion: ${values.get("occasion")}`,
      `Approximate guests: ${values.get("guests")}`,
      `Preferred date: ${values.get("date") || "Not specified"}`,
      `Details: ${values.get("notes") || "None provided"}`,
    ].join("\\n");
    const status = privateForm.querySelector("[data-rd-private-status]");
    if (status)
      status.textContent =
        "Your email draft is ready. Send it to complete your enquiry.";
    window.location.href = `mailto:events@mentrondining.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  const contactForm = document.querySelector("[data-rd-contact-form]");
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const values = new FormData(contactForm);
    const subject = `Mentron enquiry - ${values.get("topic")}`;
    const body = [
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Topic: ${values.get("topic")}`,
      "",
      String(values.get("message") || ""),
    ].join("\n");
    const status = contactForm.querySelector("[data-rd-contact-status]");
    if (status)
      status.textContent =
        "Your email draft is ready. Send it to complete your enquiry.";
    window.location.href = `mailto:hello@mentrondining.example?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  document.querySelectorAll('#restaurantNav a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const nav = document.querySelector("#restaurantNav");
      if (nav?.classList.contains("show") && window.bootstrap)
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      document
        .querySelectorAll("#restaurantNav .nav-link")
        .forEach((item) => item.classList.remove("is-active"));
      if (link.classList.contains("nav-link")) link.classList.add("is-active");
    });
  });

  if (window.bootstrap) {
    document.querySelectorAll(".rd-nav__menu").forEach((menuItem) => {
      const menuTrigger = menuItem.querySelector(".dropdown-toggle");
      if (!menuTrigger) return;
      const menuDropdown = window.bootstrap.Dropdown.getOrCreateInstance(
        menuTrigger,
        { autoClose: "outside" },
      );
      let closeTimer;
      menuItem.addEventListener("pointerenter", (event) => {
        if (
          event.pointerType !== "touch" &&
          window.matchMedia("(min-width: 992px)").matches
        ) {
          window.clearTimeout(closeTimer);
          menuDropdown.show();
        }
      });
      menuItem.addEventListener("pointerleave", (event) => {
        if (
          event.pointerType !== "touch" &&
          window.matchMedia("(min-width: 992px)").matches
        ) {
          window.clearTimeout(closeTimer);
          closeTimer = window.setTimeout(() => {
            if (!menuItem.matches(":hover") && !menuItem.contains(document.activeElement))
              menuDropdown.hide();
          }, 350);
        }
      });
      menuItem.addEventListener("focusin", () => menuDropdown.show());
      menuItem.addEventListener("focusout", () => {
        window.setTimeout(() => {
          if (!menuItem.contains(document.activeElement)) menuDropdown.hide();
        }, 100);
      });
    });
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (gsap && ScrollTrigger && !reducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    const activeSlide = hero?.querySelector(".swiper-slide-active");
    if (activeSlide) {
      gsap.from(
        activeSlide.querySelectorAll(
          ".rd-hero__topline, .rd-hero__course, h1, h2, .rd-hero__lead, .rd-hero__actions",
        ),
        {
          y: 24,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.18,
        },
      );
      heroSwiper?.on("slideChangeTransitionStart", (swiper) => {
        const content = swiper.slides[swiper.activeIndex]?.querySelectorAll(
          ".rd-hero__topline, .rd-hero__course, h1, h2, .rd-hero__lead, .rd-hero__actions",
        );
        if (content?.length)
          gsap.fromTo(
            content,
            { y: 22 },
            {
              y: 0,
              duration: 0.72,
              stagger: 0.075,
              ease: "power3.out",
              overwrite: true,
            },
          );
      });
    }
    gsap.utils.toArray("[data-rd-reveal]").forEach((element) => {
      gsap.from(element, {
        y: 26,
        duration: 0.85,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      });
    });
    gsap.utils
      .toArray(
        ".rd-space-card__image img, .rd-kitchen figure img, .rd-private__panel > img, .rd-private-page-hero > img, .rd-private-page-photo img, .rd-private-page-menu__image img, .rd-team-page-hero__photo img, .rd-team-person figure img, .rd-producers-page-hero > img, .rd-producer-profile figure img, .rd-contact-hero > img",
      )
      .forEach((image) => {
        gsap.to(image, {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: image,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      });
    gsap.utils.toArray(".rd-menu-card li").forEach((item, index) => {
      gsap.from(item, {
        x: 18,
        opacity: 0,
        duration: 0.5,
        delay: index * 0.045,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".rd-menu-card",
          start: "top 72%",
          once: true,
        },
      });
    });
  }

  if (window.matchMedia("(hover: hover)").matches && !reducedMotion) {
    document
      .querySelectorAll(".rd-button, .rd-space-card__image > i")
      .forEach((button) => {
        button.addEventListener("pointermove", (event) => {
          const rect = button.getBoundingClientRect();
          const x = (event.clientX - rect.left - rect.width / 2) * 0.08;
          const y = (event.clientY - rect.top - rect.height / 2) * 0.08;
          button.style.setProperty("--rd-hover-x", `${x}px`);
          button.style.setProperty("--rd-hover-y", `${y}px`);
        });
        button.addEventListener("pointerleave", () => {
          button.style.removeProperty("--rd-hover-x");
          button.style.removeProperty("--rd-hover-y");
        });
      });
  }
})();
