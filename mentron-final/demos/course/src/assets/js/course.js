(() => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const header = document.querySelector(".cn-header");
  const updateHeader = () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 25);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const nav = document.querySelector("#courseNav");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  nav?.querySelectorAll(".nav-link").forEach((link) => {
    const targetPage = link.getAttribute("href")?.split("#")[0] || "index.html";
    const active =
      currentPage === "index.html"
        ? targetPage === "index.html" && link.textContent.trim() === "Home"
        : targetPage === currentPage;
    link.classList.toggle("is-active", active);
  });
  nav?.querySelectorAll('a[href^="#"]').forEach((link) =>
    link.addEventListener("click", () => {
      if (window.bootstrap && nav.classList.contains("show"))
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      nav
        .querySelectorAll(".nav-link")
        .forEach((item) => item.classList.remove("is-active"));
      if (link.classList.contains("nav-link")) link.classList.add("is-active");
    }),
  );

  const storySlider = document.querySelector("[data-cn-stories]");
  if (storySlider && window.Swiper) {
    const storySwiper = new Swiper(storySlider, {
      slidesPerView: 1.08,
      spaceBetween: 14,
      speed: reducedMotion ? 250 : 720,
      loop: true,
      autoplay: reducedMotion
        ? false
        : { delay: 4300, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: ".cn-story-pagination", type: "progressbar" },
      navigation: {
        nextEl: "[data-cn-story-next]",
        prevEl: "[data-cn-story-prev]",
      },
      breakpoints: {
        576: { slidesPerView: 1.5, spaceBetween: 16 },
        768: { slidesPerView: 2.2, spaceBetween: 18 },
        1100: { slidesPerView: 3, spaceBetween: 20 },
      },
    });
    storySlider.addEventListener("mouseenter", () =>
      storySwiper.autoplay?.stop(),
    );
    storySlider.addEventListener("mouseleave", () =>
      storySwiper.autoplay?.start(),
    );
  }

  const filterButtons = [...document.querySelectorAll("[data-cn-filter]")];
  const courseCards = [...document.querySelectorAll("[data-cn-course-card]")];
  const count = document.querySelector("[data-cn-course-count]");
  const applyFilter = (filter, query = "") => {
    let visible = 0;
    courseCards.forEach((card) => {
      const matchesCategory =
        filter === "all" || card.dataset.courseCategory === filter;
      const matchesQuery =
        !query ||
        `${card.dataset.courseTitle} ${card.dataset.courseCategory}`
          .toLowerCase()
          .includes(query.toLowerCase());
      const show = matchesCategory && matchesQuery;
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });
    if (count)
      count.textContent = `Showing ${visible} course${visible === 1 ? "" : "s"}`;
  };
  filterButtons.forEach((button) =>
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      applyFilter(
        button.dataset.cnFilter,
        document.querySelector("#cn-course-search")?.value.trim() || "",
      );
    }),
  );
  document.querySelectorAll("[data-cn-category-link]").forEach((link) =>
    link.addEventListener("click", () => {
      const category = link.dataset.cnCategoryLink;
      const matchingFilter = filterButtons.find(
        (button) => button.dataset.cnFilter === category,
      );
      if (matchingFilter) matchingFilter.click();
      else {
        filterButtons.forEach((button) => {
          button.classList.toggle(
            "is-active",
            button.dataset.cnFilter === "all",
          );
          button.setAttribute(
            "aria-pressed",
            String(button.dataset.cnFilter === "all"),
          );
        });
        applyFilter("all");
      }
    }),
  );

  const postFilterButtons = [
    ...document.querySelectorAll("[data-cn-post-filter]"),
  ];
  const postCards = [...document.querySelectorAll("[data-cn-post-card]")];
  const postCount = document.querySelector("[data-cn-post-count]");
  const postEmpty = document.querySelector("[data-cn-post-empty]");
  const applyPostFilter = (category) => {
    let visible = 0;
    postCards.forEach((card) => {
      const show = category === "all" || card.dataset.postCategory === category;
      card.classList.toggle("is-hidden", !show);
      if (show) visible += 1;
    });
    if (postCount)
      postCount.textContent = `Showing ${visible} note${visible === 1 ? "" : "s"}`;
    if (postEmpty) postEmpty.hidden = visible > 0;
  };
  postFilterButtons.forEach((button) =>
    button.addEventListener("click", () => {
      postFilterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      applyPostFilter(button.dataset.cnPostFilter);
    }),
  );

  const enrollmentForm = document.querySelector("[data-cn-enroll-form]");
  if (enrollmentForm) {
    const courseSelect = enrollmentForm.querySelector("[data-cn-enroll-course]");
    const options = [...courseSelect.options];
    const summary = document.querySelector("[data-cn-enroll-summary]");
    const couponInput = document.querySelector("#cn-enroll-coupon");
    const couponStatus = document.querySelector("[data-cn-coupon-status]");
    const discountRow = document.querySelector("[data-cn-discount-row]");
    const status = document.querySelector("[data-cn-enroll-status]");
    let couponApplied = false;

    const updateEnrollmentSummary = () => {
      const option = courseSelect.selectedOptions[0];
      const price = Number(option.dataset.price || 0);
      const discount = couponApplied ? price * 0.1 : 0;
      summary.querySelector("[data-cn-enroll-title]").textContent = option.dataset.title;
      summary.querySelector("[data-cn-enroll-category]").textContent = option.dataset.category;
      summary.querySelector("[data-cn-enroll-instructor]").textContent = option.dataset.instructor;
      summary.querySelector("[data-cn-enroll-lessons]").textContent = option.dataset.lessons;
      const image = summary.querySelector("[data-cn-enroll-image]");
      image.src = `../assets/images/${option.dataset.image}`;
      image.alt = `${option.dataset.title} course preview`;
      document.querySelector("[data-cn-enroll-price]").textContent = `$${price.toFixed(2)}`;
      document.querySelector("[data-cn-enroll-discount]").textContent = `−$${discount.toFixed(2)}`;
      document.querySelector("[data-cn-enroll-total]").textContent = `$${(price - discount).toFixed(2)}`;
      discountRow.hidden = !couponApplied;
    };

    const requestedCourse = new URLSearchParams(window.location.search).get("course");
    if (requestedCourse && options.some((option) => option.value === requestedCourse)) {
      courseSelect.value = requestedCourse;
    }
    updateEnrollmentSummary();
    courseSelect.addEventListener("change", updateEnrollmentSummary);

    document.querySelector("[data-cn-apply-coupon]").addEventListener("click", () => {
      couponApplied = couponInput.value.trim().toUpperCase() === "FIRST10";
      couponStatus.textContent = couponApplied
        ? "FIRST10 applied — 10% has been taken off your course."
        : "That code wasn’t recognized. Try FIRST10.";
      couponStatus.classList.toggle("is-success", couponApplied);
      couponStatus.classList.toggle("is-error", !couponApplied);
      updateEnrollmentSummary();
    });

    enrollmentForm.querySelectorAll('input[name="payment"]').forEach((input) => {
      input.addEventListener("change", () => {
        enrollmentForm.querySelectorAll(".cn-enroll-payment").forEach((item) => {
          item.classList.toggle("is-selected", item.contains(input));
        });
      });
    });

    enrollmentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!enrollmentForm.reportValidity()) return;
      status.textContent = "Your enrollment details are ready. Connect a checkout provider to complete payment; this demo will not charge you.";
      status.classList.add("is-success");
    });
  }
  const contactForm = document.querySelector("[data-cn-contact-form]");
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const status = document.querySelector("[data-cn-contact-status]");
    if (status)
      status.textContent =
        "Thanks for your note. This demo form does not send messages yet; email hello@mentronlearn.example to reach the team.";
    contactForm.reset();
  });

  const searchForm = document.querySelector("[data-cn-search]");
  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const query =
      document.querySelector("#cn-course-search")?.value.trim() || "";
    filterButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.cnFilter === "all");
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.cnFilter === "all"),
      );
    });
    applyFilter("all", query);
    document
      .querySelector("#courses")
      ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  });

  const newsletter = document.querySelector("[data-cn-newsletter]");
  newsletter?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!newsletter.reportValidity()) return;
    const status = document.querySelector("[data-cn-newsletter-status]");
    if (status)
      status.textContent =
        "Thanks for joining us. Watch your inbox for the next learning note.";
    newsletter.reset();
  });

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (gsap && ScrollTrigger && !reducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    const heroTargets = document.querySelectorAll("[data-cn-hero-copy] > *");
    gsap.from(heroTargets, {
      y: 30,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      delay: 0.12,
    });
    gsap.from(".cn-hero__student", {
      y: 45,
      opacity: 0,
      scale: 0.97,
      duration: 1.1,
      ease: "power3.out",
      delay: 0.25,
    });
    gsap.utils.toArray("[data-cn-reveal]").forEach((element) =>
      gsap.from(element, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      }),
    );
    gsap.utils
      .toArray(
        ".cn-category-card__image img, .cn-course-card__image img, .cn-mentors__photo img",
      )
      .forEach((image) =>
        gsap.to(image, {
          yPercent: -4,
          ease: "none",
          scrollTrigger: {
            trigger: image,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }),
      );
    gsap.to(".cn-hero__orbit--two", {
      scale: 1.035,
      duration: 3.5,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
    gsap.to(".cn-hero__book-motif--open", {
      y: -9,
      rotate: -3,
      duration: 2.8,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
    gsap.to(".cn-hero__book-motif--notes", {
      y: 8,
      rotate: 4,
      duration: 3.2,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      delay: 0.35,
    });
    gsap.to(".cn-hero__book-motif--practice", {
      y: -6,
      rotate: 2,
      duration: 2.5,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      delay: 0.7,
    });
  }

  if (window.matchMedia("(hover: hover)").matches && !reducedMotion) {
    document
      .querySelectorAll(".cn-button, .cn-course-card, .cn-category-card")
      .forEach((element) => {
        element.addEventListener("pointermove", (event) => {
          const rect = element.getBoundingClientRect();
          element.style.setProperty(
            "--cn-pointer-x",
            `${((event.clientX - rect.left) / rect.width) * 100}%`,
          );
          element.style.setProperty(
            "--cn-pointer-y",
            `${((event.clientY - rect.top) / rect.height) * 100}%`,
          );
        });
        element.addEventListener("pointerleave", () => {
          element.style.removeProperty("--cn-pointer-x");
          element.style.removeProperty("--cn-pointer-y");
        });
      });
  }
})();
