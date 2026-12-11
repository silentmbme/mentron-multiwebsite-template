(() => {
  const growthNav = document.querySelector("#growthNav");
  const growthNavToggle = document.querySelector(
    '[data-bs-target="#growthNav"]',
  );
  growthNav?.addEventListener("shown.bs.collapse", () =>
    growthNavToggle?.setAttribute("aria-label", "Close navigation"),
  );
  growthNav?.addEventListener("hidden.bs.collapse", () =>
    growthNavToggle?.setAttribute("aria-label", "Open navigation"),
  );
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      growthNav?.classList.contains("show") &&
      window.bootstrap
    ) {
      window.bootstrap.Collapse.getOrCreateInstance(growthNav).hide();
      growthNavToggle?.focus();
    }
  });
  growthNav?.querySelectorAll("a[href]").forEach((link) =>
    link.addEventListener("click", () => {
      if (growthNav.classList.contains("show") && window.bootstrap)
        window.bootstrap.Collapse.getOrCreateInstance(growthNav).hide();
    }),
  );
  const levers = {
    pricing: {
      number: "LEVER 01 / 05",
      title: "Price for the value you create.",
      description:
        "See where margin is being left on the table, then give your team the evidence and confidence to capture it.",
      image: "../assets/images/finance.png",
      alt: "Team discussing a financial growth plan",
      points: [
        "Customer-tested packaging",
        "Clearer price architecture",
        "Discount discipline that sticks",
      ],
    },
    sales: {
      number: "LEVER 02 / 05",
      title: "Make winning easier to repeat.",
      description:
        "Turn scattered sales instincts into a shared method that helps more of your team win the right work.",
      image: "../assets/images/boardroom.png",
      alt: "Leaders analyzing sales performance",
      points: [
        "Deal review rhythm",
        "Stronger qualification",
        "Coaching that changes behavior",
      ],
    },
    market: {
      number: "LEVER 03 / 05",
      title: "Meet the market with a clear point of view.",
      description:
        "Find the customers and opportunities where your strengths matter most, and focus resources there.",
      image: "../assets/images/workshop.png",
      alt: "Team shaping a go-to-market strategy",
      points: [
        "Segment priorities",
        "Sharper commercial story",
        "Tested launch plans",
      ],
    },
    retention: {
      number: "LEVER 04 / 05",
      title: "Keep the customers you worked hard to win.",
      description:
        "Understand the moments that shape loyalty and build a customer experience that compounds value.",
      image: "../assets/images/startup.png",
      alt: "Business team working together",
      points: [
        "Health signals",
        "Better renewal conversations",
        "Customer value journeys",
      ],
    },
    marketing: {
      number: "LEVER 05 / 05",
      title: "Make every marketing dollar more useful.",
      description:
        "Connect positioning, demand creation and sales feedback so your pipeline grows with purpose.",
      image: "../assets/images/enterprise.png",
      alt: "Business team reviewing marketing plans",
      points: [
        "Clearer positioning",
        "Channel priorities",
        "Pipeline attribution",
      ],
    },
  };
  const signals = {
    pricing: {
      label: "PRICE REALIZATION",
      value: "+18%",
      bars: [30, 43, 39, 67, 86],
    },
    sales: {
      label: "SALES WIN RATE",
      value: "+27%",
      bars: [24, 34, 50, 63, 94],
    },
    retention: {
      label: "CUSTOMER CHURN",
      value: "−31%",
      bars: [86, 70, 66, 48, 30],
    },
  };
  const signalTabs = [...document.querySelectorAll("[data-growth-signal]")];
  const selectSignal = (tab, focus = false) => {
    const signal = signals[tab.dataset.growthSignal];
    if (!signal) return;
    signalTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelector("#growth-signal-label").textContent = signal.label;
    document.querySelector("#growth-signal-value").textContent = signal.value;
    document
      .querySelectorAll(".g-hero__bars i")
      .forEach((bar, index) =>
        bar.style.setProperty("--bar-height", signal.bars[index] + "%"),
      );
    if (focus) tab.focus();
  };
  signalTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectSignal(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const next =
        (index + (event.key === "ArrowRight" ? 1 : signalTabs.length - 1)) %
        signalTabs.length;
      selectSignal(signalTabs[next], true);
    });
  });
  const tabs = [...document.querySelectorAll("[data-lever]")];
  const panel = document.querySelector("#lever-panel");
  const selectLever = (tab, focus = false) => {
    const data = levers[tab.dataset.lever];
    if (!data || !panel) return;
    tabs.forEach((item) => {
      item.classList.toggle("is-active", item === tab);
      item.setAttribute("aria-selected", String(item === tab));
      item.tabIndex = item === tab ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tab.id);
    document.querySelector("#lever-number").textContent = data.number;
    document.querySelector("#lever-title").textContent = data.title;
    document.querySelector("#lever-description").textContent = data.description;
    const image = document.querySelector("#lever-image");
    image.src = data.image;
    image.alt = data.alt;
    document.querySelector("#lever-detail-link").href = {
      pricing: "service-pricing.html",
      sales: "service-sales.html",
      market: "service-market.html",
      retention: "service-retention.html",
      marketing: "service-marketing.html",
    }[tab.dataset.lever];
    document.querySelector("#lever-points").replaceChildren(
      ...data.points.map((point) => {
        const li = document.createElement("li");
        li.textContent = point;
        return li;
      }),
    );
    if (focus) tab.focus();
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectLever(tab));
    tab.addEventListener("keydown", (event) => {
      let next = index;
      if (event.key === "ArrowDown" || event.key === "ArrowRight")
        next = (index + 1) % tabs.length;
      else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
        next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      selectLever(tabs[next], true);
    });
  });
  if (tabs.length) selectLever(tabs[0]);
  if (document.body.classList.contains("g-inner-page")) {
    const homeLink = document.querySelector(".g-header .nav-link.is-current");
    homeLink?.classList.remove("is-current");
    homeLink?.removeAttribute("aria-current");
    const page = location.pathname.split("/").pop();
    if (page.startsWith("service"))
      document.querySelector("#servicesMenu")?.classList.add("is-current");
    if (page === "results.html") {
      const resultsLink = document.querySelector(
        '.g-header .nav-link[href="results.html"]',
      );
      resultsLink?.classList.add("is-current");
      resultsLink?.setAttribute("aria-current", "page");
    }
    if (page === "approach.html") {
      const approachLink = document.querySelector(
        '.g-header .nav-link[href="approach.html"]',
      );
      approachLink?.classList.add("is-current");
      approachLink?.setAttribute("aria-current", "page");
    }
    if (page === "pricing.html") {
      const pricingLink = document.querySelector(
        '.g-topline__feature[href="pricing.html"]',
      );
      pricingLink?.classList.add("is-current");
      pricingLink?.setAttribute("aria-current", "page");
    }
    if (
      page === "about.html" ||
      page === "team.html" ||
      page === "what-you-keep.html"
    ) {
      document.querySelector("#companyMenu")?.classList.add("is-current");
      document
        .querySelector(`.g-mega__links a[href="${page}"]`)
        ?.setAttribute("aria-current", "page");
    }
    if (page === "contact.html") {
      const contactLink = document.querySelector(
        '.g-header .nav-link[href="contact.html"]',
      );
      contactLink?.classList.add("is-current");
      contactLink?.setAttribute("aria-current", "page");
    }
  }
  document.querySelectorAll("#growthNav a[href^='#']").forEach((link) =>
    link.addEventListener("click", () => {
      if (link.dataset.selectLever) {
        const selected = tabs.find(
          (tab) => tab.dataset.lever === link.dataset.selectLever,
        );
        if (selected) selectLever(selected);
      }
      const dropdownToggle = link
        .closest(".g-nav-item--mega")
        ?.querySelector(".dropdown-toggle");
      if (dropdownToggle && window.bootstrap)
        window.bootstrap.Dropdown.getInstance(dropdownToggle)?.hide();
      link.blur();
      const menu = document.querySelector("#growthNav");
      if (menu?.classList.contains("show") && window.bootstrap)
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }),
  );
  document
    .querySelector("#growth-form")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const values = new FormData(form);
      const subject = "Growth conversation from " + values.get("company");
      const body = [
        "Name: " + values.get("name"),
        "Email: " + values.get("email"),
        "Company: " + values.get("company"),
      ];
      if (values.get("interest"))
        body.push("Where to start: " + values.get("interest"));
      if (values.get("timing")) body.push("Timing: " + values.get("timing"));
      body.push("", "What we're working through:", values.get("challenge"));
      window.location.href =
        "mailto:hello@mentron.example?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body.join("\n"));
    });
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.Swiper && document.querySelector(".g-testimonials__slider")) {
    new Swiper(".g-testimonials__slider", {
      slidesPerView: 1,
      spaceBetween: 18,
      speed: reducedMotion ? 0 : 650,
      loop: true,
      autoplay: reducedMotion
        ? false
        : { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true },
      keyboard: { enabled: true, onlyInViewport: true },
      navigation: {
        prevEl: ".g-testimonials__prev",
        nextEl: ".g-testimonials__next",
      },
      pagination: { el: ".g-testimonials__pagination", type: "fraction" },
      breakpoints: {
        768: { slidesPerView: 1.08 },
        1200: { slidesPerView: 1.12, spaceBetween: 22 },
      },
    });
  }
  if (window.gsap && window.ScrollTrigger && !reducedMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils
      .toArray(
        ".g-section h2, .g-results__metrics > div, .g-results-stat, .g-results-measure__step, .g-steps article, .g-approach-phases__timeline article, .g-approach-principles__grid article, .g-about-model__system > div, .g-about-beliefs__list article, .g-service-method article, .g-team__card, .g-team-page__card, .g-team-page__practice-list article, .g-keep-ownership__track article, .g-keep-use__list > div, .g-pricing__plan, .g-handoff__list article",
      )
      .forEach((element) => {
        gsap.from(element, {
          y: 35,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
        });
      });
  }
})();
