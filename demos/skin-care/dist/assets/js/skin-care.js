(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const contactForm = document.querySelector("#skContactForm");
  if (contactForm) {
    const name = contactForm.querySelector("#contactName");
    const message = contactForm.querySelector("#contactMessage");
    const interest = contactForm.querySelector("#contactInterest");
    const status = contactForm.querySelector("#contactStatus");
    const selectedInterest = new URLSearchParams(location.search).get(
      "interest",
    );
    if (
      [...interest.options].some(
        (option) => option.value && option.value === selectedInterest,
      )
    )
      interest.value = selectedInterest;
    const validateText = () => {
      name.setCustomValidity(
        name.value.trim() ? "" : "Please enter your name.",
      );
      message.setCustomValidity(
        message.value.trim().length >= 10
          ? ""
          : "Please enter a message of at least 10 characters.",
      );
      contactForm.querySelector("#contactCharacterCount").textContent =
        `${message.value.length} / 2000`;
    };
    contactForm.addEventListener("input", () => {
      validateText();
      status.hidden = true;
    });
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      validateText();
      if (!contactForm.reportValidity()) return;
      status.textContent =
        "Your enquiry details have been checked. This demo has not sent your message, saved your details or booked an appointment.";
      status.hidden = false;
      status.focus({ preventScroll: true });
      status.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "nearest",
      });
    });
    contactForm.noValidate = true;
    contactForm.querySelector("#contactSubmit").disabled = false;
  }
  const careTabs = document.querySelector("#careTabs");
  if (careTabs && window.bootstrap?.Tab) {
    const buttons = [...careTabs.querySelectorAll('[data-bs-toggle="tab"]')];
    const selectLinkedTreatment = () => {
      const button = buttons.find(
        (item) => item.getAttribute("data-bs-target") === location.hash,
      );
      if (!button) return;
      bootstrap.Tab.getOrCreateInstance(button).show();
      requestAnimationFrame(() =>
        document
          .querySelector("#care-menu")
          .scrollIntoView({ behavior: "instant", block: "start" }),
      );
    };
    const layout = matchMedia("(max-width: 991px)");
    const updateOrientation = () =>
      careTabs.setAttribute(
        "aria-orientation",
        layout.matches ? "horizontal" : "vertical",
      );
    updateOrientation();
    layout.addEventListener("change", updateOrientation);
    buttons.forEach((button) =>
      button.addEventListener("shown.bs.tab", () => {
        history.replaceState(null, "", button.getAttribute("data-bs-target"));
        const panel = document.querySelector(
          button.getAttribute("data-bs-target"),
        );
        if (!reduced && window.gsap)
          gsap.fromTo(
            panel,
            { y: 12 },
            { y: 0, duration: 0.4, clearProps: "transform", overwrite: true },
          );
        window.ScrollTrigger?.refresh();
      }),
    );
    selectLinkedTreatment();
    addEventListener("hashchange", selectLinkedTreatment);
  }
  const menu = document.querySelector(".sk-menu");
  const nav = document.querySelector("#skNav");
  const closeMenu = () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Open menu");
    menu.innerHTML = '<i class="ri-menu-4-line" aria-hidden="true"></i>';
  };
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.innerHTML = open
      ? '<i class="ri-close-line" aria-hidden="true"></i>'
      : '<i class="ri-menu-4-line" aria-hidden="true"></i>';
  });
  nav
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
    }
  });
  document.querySelectorAll("[data-treatment]").forEach((button) =>
    button.addEventListener("click", () => {
      const card = button.closest("article");
      document.querySelector("#treatmentTitle").textContent =
        card.querySelector("h3").textContent;
      document.querySelector("#treatmentDescription").textContent =
        card.querySelector("p").textContent;
    }),
  );
  document.querySelector("#skBookTreatment")?.addEventListener("click", () => {
    document.querySelector("#treatmentModal").addEventListener(
      "hidden.bs.modal",
      () => {
        document
          .querySelector("#consultation")
          .scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        document.querySelector("#skEmail").focus({ preventScroll: true });
      },
      { once: true },
    );
  });
  const steps = [
    [
      "A conversation comes first.",
      "Tell us about your skin, your routine and what you would like to explore. There is always time for questions.",
    ],
    [
      "Care, shaped around you.",
      "Together, we explore your priorities and create a plan that feels right for your skin and your lifestyle.",
    ],
    [
      "A little time for yourself.",
      "Settle into the studio. Your comfort and understanding are part of every step of the experience.",
    ],
    [
      "Support beyond your visit.",
      "Keep the conversation going, review your routine and plan the next step when it feels right.",
    ],
  ];
  const tabs = [...document.querySelectorAll("[data-step]")];
  const selectStep = (i) => {
    tabs.forEach((t, n) => {
      t.classList.toggle("active", i === n);
      t.setAttribute("aria-selected", String(i === n));
      t.tabIndex = i === n ? 0 : -1;
    });
    const panel = document.querySelector("#stepPanel");
    panel.setAttribute("aria-labelledby", `step${i}`);
    panel.querySelector("h3").textContent = steps[i][0];
    panel.querySelector("p").textContent = steps[i][1];
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectStep(i));
    tab.addEventListener("keydown", (e) => {
      let n;
      if (e.key === "ArrowRight") n = (i + 1) % 4;
      if (e.key === "ArrowLeft") n = (i + 3) % 4;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = 3;
      if (n !== undefined) {
        e.preventDefault();
        selectStep(n);
        tabs[n].focus();
      }
    });
  });
  document
    .querySelectorAll(".sk-compare input")
    .forEach((input) =>
      input.addEventListener("input", () =>
        input
          .closest(".sk-compare")
          .style.setProperty("--position", input.value + "%"),
      ),
    );
  if (window.Swiper && document.querySelector(".sk-review-swiper")) {
    const review = document.querySelector(".sk-review-swiper");
    const progress = document.createElement("div");
    progress.className = "sk-review-progress";
    progress.setAttribute("aria-hidden", "true");
    progress.innerHTML = "<span></span>";
    review.append(progress);
    const pause = document.createElement("button");
    pause.type = "button";
    pause.className = "sk-review-pause";
    pause.setAttribute(
      "aria-label",
      reduced ? "Play reviews" : "Pause reviews",
    );
    pause.innerHTML = reduced
      ? '<i class="ri-play-fill"></i>'
      : '<i class="ri-pause-fill"></i>';
    review.querySelector(".sk-review-controls").prepend(pause);
    const slider = new Swiper(review, {
      loop: true,
      speed: 700,
      autoHeight: true,
      autoplay: {
        enabled: !reduced,
        delay: 6000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      navigation: { prevEl: ".sk-review-prev", nextEl: ".sk-review-next" },
      a11y: { enabled: true },
      on: {
        autoplayTimeLeft(s, time, remaining) {
          review.style.setProperty("--review-progress", 1 - remaining);
        },
      },
    });
    let paused = reduced;
    pause.addEventListener("click", () => {
      paused = !paused;
      if (paused) slider.autoplay.stop();
      else slider.autoplay.start();
      pause.setAttribute(
        "aria-label",
        paused ? "Play reviews" : "Pause reviews",
      );
      pause.innerHTML = paused
        ? '<i class="ri-play-fill"></i>'
        : '<i class="ri-pause-fill"></i>';
    });
    review.addEventListener("focusin", () => slider.autoplay.stop());
    review.addEventListener("focusout", (e) => {
      if (!review.contains(e.relatedTarget) && !paused) slider.autoplay.start();
    });
  }
  document.querySelector("#skConsultation")?.addEventListener("submit", (e) => {
    e.preventDefault();
    document.querySelector(".sk-form-note").textContent =
      "Thank you. Your email is valid. This demo has not sent your details or booked an appointment.";
  });
  if (window.gsap && window.ScrollTrigger && !reduced) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".sk-hero-inner > *", {
      y: 24,
      duration: 1,
      stagger: 0.15,
      ease: "power2.out",
      clearProps: "all",
    });
    document.querySelectorAll("[data-reveal]").forEach((el) =>
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
        y: 24,
        duration: 0.8,
        clearProps: "all",
      }),
    );
    if (document.querySelector(".sk-hero-word"))
      gsap.to(".sk-hero-word", {
        y: 35,
        ease: "none",
        scrollTrigger: {
          trigger: ".sk-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
  }
  const bar = document.createElement("div");
  bar.className = "sk-scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.append(bar);
  let scheduled = false;
  const updateProgress = () => {
    const total = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty(
      "--page-progress",
      total > 0 ? Math.min(1, scrollY / total) : 0,
    );
    scheduled = false;
  };
  addEventListener(
    "scroll",
    () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true },
  );
  addEventListener("resize", updateProgress);
  updateProgress();
  const currentPage = location.pathname.split("/").pop() || "index.html";
  const sections = [];
  nav.querySelectorAll("a").forEach((a) => {
    const url = new URL(a.href, location.href);
    const samePage =
      (url.pathname.split("/").pop() || "index.html") === currentPage;
    const active = samePage && (!url.hash || url.hash === "#home");
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
    if (samePage && url.hash) {
      const el = document.getElementById(url.hash.slice(1));
      if (el) sections.push({ a, el });
    }
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting)
            sections.forEach(({ a, el }) => {
              const active = el === entry.target;
              a.classList.toggle("active", active);
              if (active) a.setAttribute("aria-current", "location");
              else a.removeAttribute("aria-current");
            });
        });
      },
      { rootMargin: "-10% 0px -55% 0px" },
    );
    sections.forEach((x) => observer.observe(x.el));
  }
  if (!reduced && window.gsap) {
    const fine = matchMedia("(hover:hover) and (pointer:fine)");
    document.querySelectorAll(".sk-treatment").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        if (!fine.matches) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--pointer-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--pointer-y", `${e.clientY - rect.top}px`);
      });
    });
    tabs.forEach((tab) =>
      tab.addEventListener("click", () =>
        gsap.fromTo(
          "#stepPanel",
          { y: 12 },
          { y: 0, duration: 0.45, ease: "power2.out", overwrite: true },
        ),
      ),
    );
    document.querySelectorAll(".sk-faq details").forEach((item) =>
      item.addEventListener("toggle", () => {
        if (item.open)
          gsap.fromTo(
            item.querySelector("p"),
            { y: 8 },
            { y: 0, duration: 0.35, overwrite: true },
          );
      }),
    );
    if (window.ScrollTrigger) {
      if (document.querySelector(".sk-photo-strip img"))
        gsap.from(".sk-photo-strip img", {
          rotation: 0,
          y: 35,
          stagger: 0.12,
          duration: 1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".sk-photo-strip",
            start: "top 85%",
            once: true,
          },
        });
      if (document.querySelector(".sk-consultation-images img"))
        gsap.from(".sk-consultation-images img", {
          y: 35,
          stagger: 0.15,
          duration: 0.9,
          clearProps: "transform",
          scrollTrigger: {
            trigger: ".sk-consultation",
            start: "top 90%",
            once: true,
          },
        });
      gsap.matchMedia().add("(min-width: 992px)", () => {
        gsap.fromTo(
          ".sk-hero-image",
          { scale: 1.025 },
          {
            scale: 1.07,
            ease: "none",
            scrollTrigger: {
              trigger: ".sk-hero",
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );
      });
    }
  }
})();
