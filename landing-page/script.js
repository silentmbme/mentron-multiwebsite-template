(() => {
  const demos = [
    ["corporate", "Corporate", "Business", "A polished company website for teams, services, and stories."],
    ["ai-agency", "AI Agency", "AI & SaaS", "An intelligent consultancy built around practical AI transformation."],
    ["ai-support-agent", "AI Support Agent", "AI & SaaS", "A product experience for always-on customer support."],
    ["saas-analytics", "SaaS Analytics", "AI & SaaS", "A data-led platform for turning activity into clear decisions."],
    ["web-hosting", "Web Hosting", "AI & SaaS", "Cloud infrastructure and managed hosting for growing products."],
    ["it-services", "IT Services", "Business", "Technology services presented with a confident, modern edge."],
    ["logistics", "Logistics", "Business", "A connected freight and logistics experience for modern shipping."],
    ["construction", "Construction", "Business", "Project-led construction services with craft and clarity."],
    ["growth-consulting", "Growth Consulting", "Business", "A focused consulting experience for ambitious businesses."],
    ["marketing-agency", "Marketing Agency", "Creative", "A bold agency showcase for strategy, campaigns, and content."],
    ["creative-studio", "Creative Studio", "Creative", "A visual-first studio portfolio made to put ideas in motion."],
    ["furniture", "Furniture", "Commerce", "A considered storefront for furniture, interiors, and home living."],
    ["fashion-store", "Fashion Store", "Commerce", "A refined shopping experience for apparel and lifestyle."],
    ["grocery-store", "Grocery Store", "Commerce", "Fresh essentials, thoughtful categories, and easy everyday shopping."],
    ["medical-store", "Medical Store", "Commerce", "A trusted online pharmacy and wellness product storefront."],
    ["restaurant", "Restaurant", "Commerce", "A warm dining experience for menus, reservations, and discovery."],
    ["hotel", "Hotel", "Hospitality", "A destination-led hotel experience made for memorable stays."],
    ["travel", "Travel", "Hospitality", "A travel collection for discovering places and planning journeys."],
    ["skin-care", "Skin Care", "Wellness", "A calm, premium medspa experience centered on personalized care."],
    ["medical-clinic", "Medical Clinic", "Wellness", "A patient-first clinic experience for care, specialists, and visits."],
    ["fitness-center", "Fitness Center", "Wellness", "A motivating fitness experience for classes and memberships."],
    ["dance-studio", "Dance Studio", "Wellness", "A vibrant studio experience for movement, classes, and community."],
    ["course", "Course Platform", "Education", "An inviting course experience for discovering and learning new skills."],
    ["news", "Daily News", "Editorial", "An editorial platform for local reporting, culture, and ideas."],
  ];

  const filters = document.querySelector("#filters");
  const grid = document.querySelector("#demo-grid");
  const search = document.querySelector("#search");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-navigation");
  const resultCount = document.querySelector("#result-count");
  const emptyState = document.querySelector("#empty-state");
  const categories = ["All", ...new Set(demos.map((demo) => demo[2]))];
  let activeCategory = "All";

  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Close navigation" : "Open navigation");
    navigation.classList.toggle("is-open", expanded);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  const escapeHtml = (value) =>
    value.replace(/[&<>"']/g, (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character],
    );

  filters.innerHTML = categories.map((category, index) =>
    `<button class="filter" type="button" aria-pressed="${index === 0}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`,
  ).join("");

  grid.innerHTML = demos.map(([slug, title, category, description], index) => {
    const url = `../demos/${slug}/dist/html/index.html`;
    const searchTerms = `${title} ${category} ${description}`.toLowerCase();
    return `<article class="demo-card reveal" data-search="${escapeHtml(searchTerms)}" data-category="${escapeHtml(category)}">
      <div class="preview" data-preview="${url}">
        <span class="preview-empty">${escapeHtml(title)}</span>
        <a class="preview-link" href="${url}" target="_blank" rel="noopener" aria-label="Open ${escapeHtml(title)} demo"></a>
      </div>
      <div class="card-body">
        <div class="card-top"><span class="category">${escapeHtml(category)}</span><span class="card-number">${String(index + 1).padStart(2, "0")}</span></div>
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(description)}</p>
        <div class="card-actions"><a class="open-link" href="${url}" target="_blank" rel="noopener">Open live demo <i class="ri-arrow-right-up-line" aria-hidden="true"></i></a><span class="local-label">Built preview</span></div>
      </div>
    </article>`;
  }).join("") + '<div class="empty-state" id="empty-state">No demos match that search. Try a different term or category.</div>';

  const previewObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const box = entry.target;
      const frame = document.createElement("iframe");
      frame.className = "preview-frame";
      frame.src = box.dataset.preview;
      frame.title = `${box.closest(".demo-card").querySelector("h3").textContent} website preview`;
      frame.loading = "lazy";
      frame.setAttribute("tabindex", "-1");
      frame.setAttribute("aria-hidden", "true");
      box.append(frame);
      const resizeFrame = () => { frame.style.transform = `scale(${box.clientWidth / 1440})`; };
      resizeFrame();
      new ResizeObserver(resizeFrame).observe(box);
      observer.unobserve(box);
    });
  }, { rootMargin: "240px 0px" });
  document.querySelectorAll(".preview").forEach((preview) => previewObserver.observe(preview));

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = window.gsap && window.ScrollTrigger && !reduceMotion;
  const heroArt = document.querySelector(".hero-art");
  const screenStack = document.querySelector("#hero-screen-stack");
  const screens = [...document.querySelectorAll(".hero-screen")];
  const screenDots = [...document.querySelectorAll(".screen-dots button")];
  const screenTitle = document.querySelector("#screen-title");
  const screenCounter = document.querySelector("#screen-counter");
  const screenPlay = document.querySelector("#screen-play");
  const screenPositions = [
    { x: 18, y: 0, z: 80, rotation: 0, scale: 1, opacity: 1, zIndex: 5 },
    { x: -9, y: 13, z: 55, rotation: -7, scale: 0.92, opacity: 1, zIndex: 4 },
    { x: -37, y: 24, z: 30, rotation: -12, scale: 0.84, opacity: 1, zIndex: 3 },
    { x: -64, y: 34, z: 5, rotation: -17, scale: 0.76, opacity: 1, zIndex: 2 },
    { x: -88, y: 42, z: -20, rotation: -21, scale: 0.68, opacity: 1, zIndex: 1 },
  ];
  let activeScreen = 0;
  let rotationTimer;
  let rotationPaused = false;

  const loadScreen = (screen) => {
    const frame = screen?.querySelector("iframe[data-src]");
    if (frame) {
      frame.src = frame.dataset.src;
      delete frame.dataset.src;
    }
  };

  const positionScreen = (screen, position, animate) => {
    const values = { x: position.x, y: position.y, z: position.z, yPercent: -50, rotationY: -5, rotationZ: position.rotation, scale: position.scale, autoAlpha: position.opacity, zIndex: position.zIndex };
    if (hasGsap) {
      (animate ? window.gsap.to : window.gsap.set)(screen, animate ? { ...values, duration: 0.82, ease: "power3.inOut", overwrite: true } : values);
    } else {
      screen.style.zIndex = String(values.zIndex);
      screen.style.opacity = String(position.opacity);
      screen.style.transform = `translate3d(${position.x}px, calc(-50% + ${position.y}px), ${position.z}px) rotateY(-5deg) rotateZ(${position.rotation}deg) scale(${position.scale})`;
    }
  };

  const showScreen = (index, animate = true) => {
    if (!screens.length) return;
    activeScreen = (index + screens.length) % screens.length;
    screens.forEach((screen, screenIndex) => {
      const stackPosition = (screenIndex - activeScreen + screens.length) % screens.length;
      positionScreen(screen, screenPositions[stackPosition], animate);
      screen.classList.toggle("is-active", stackPosition === 0);
    });
    loadScreen(screens[activeScreen]);
    screenDots.forEach((dot, dotIndex) => dot.setAttribute("aria-pressed", String(dotIndex === activeScreen)));
    if (screenTitle) screenTitle.textContent = screens[activeScreen].dataset.screenTitle;
    if (screenCounter) screenCounter.textContent = `${String(activeScreen + 1).padStart(2, "0")} / ${String(screens.length).padStart(2, "0")}`;
  };

  const queueNextScreen = () => {
    window.clearTimeout(rotationTimer);
    if (reduceMotion || rotationPaused || document.hidden) return;
    const next = (activeScreen + 1) % screens.length;
    window.setTimeout(() => loadScreen(screens[next]), 900);
    rotationTimer = window.setTimeout(() => {
      showScreen(next);
      queueNextScreen();
    }, 4200);
  };

  if (screens.length) {
    showScreen(0, false);
    screenDots.forEach((dot, index) => dot.addEventListener("click", () => {
      showScreen(index);
      queueNextScreen();
    }));
    screenPlay?.addEventListener("click", () => {
      rotationPaused = !rotationPaused;
      screenPlay.setAttribute("aria-label", rotationPaused ? "Play preview rotation" : "Pause preview rotation");
      screenPlay.innerHTML = `<i class="${rotationPaused ? "ri-play-line" : "ri-pause-line"}" aria-hidden="true"></i>`;
      queueNextScreen();
    });
    document.addEventListener("visibilitychange", queueNextScreen);
    const resizeScreen = () => screens.forEach((screen) => {
      const frame = screen.querySelector("iframe");
      if (frame) frame.style.transform = `scale(${screen.clientWidth / 1440})`;
    });
    resizeScreen();
    if (window.ResizeObserver && screenStack) new ResizeObserver(resizeScreen).observe(screenStack);
    queueNextScreen();
  }

  if (hasGsap) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add("js-ready");

    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    intro
      .from(".hero .eyebrow", { y: 18, autoAlpha: 0, duration: 0.55 }, 0.1)
      .from(".hero h1 > span", { y: 58, autoAlpha: 0, duration: 0.82, stagger: 0.13 }, 0.18)
      .from(".hero-lede", { y: 22, autoAlpha: 0, duration: 0.65 }, 0.5)
      .from(".hero-actions .button", { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.09 }, 0.68)
      .from(".hero-art", { scale: 0.93, autoAlpha: 0, rotate: 2, duration: 1.05 }, 0.38)
      .from(".hero-meta", { autoAlpha: 0, x: 12, duration: 0.45 }, 0.9);

    const staggerGrids = [".feature-grid", ".technology-grid", ".element-grid", ".review-grid"];
    const groupedCards = new Set();
    staggerGrids.forEach((selector) => {
      document.querySelectorAll(`${selector} > .reveal`).forEach((card) => groupedCards.add(card));
      document.querySelectorAll(selector).forEach((group) => {
        gsap.fromTo(
          group.querySelectorAll(":scope > .reveal"),
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: { trigger: group, start: "top 84%", once: true },
          },
        );
      });
    });

    document.querySelectorAll(".reveal").forEach((element) => {
      if (groupedCards.has(element) || element.classList.contains("demo-card")) return;
      gsap.fromTo(
        element,
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.78,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        },
      );
    });

    gsap.utils.toArray(".section-heading h2, .intro-row h2, .faq-intro h2, .closing-cta h2").forEach((title) => {
      gsap.fromTo(
        title,
        { y: 24, autoAlpha: 0, filter: "blur(5px)" },
        {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 0.82,
          ease: "power3.out",
          scrollTrigger: { trigger: title, start: "top 87%", once: true },
        },
      );
    });

    ScrollTrigger.batch(".demo-card", {
      start: "top 91%",
      once: true,
      onEnter: (cards) =>
        gsap.fromTo(
          cards,
          { y: 28, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.075, ease: "power2.out", overwrite: true },
        ),
    });

    gsap.utils.toArray(".collection-stats strong").forEach((counter) => {
      const target = Number(counter.textContent);
      gsap.fromTo(
        counter,
        { textContent: 0 },
        {
          textContent: target,
          duration: 1.25,
          snap: { textContent: 1 },
          ease: "power1.out",
          scrollTrigger: { trigger: counter, start: "top 88%", once: true },
          onComplete: () => { counter.textContent = String(target).padStart(2, "0"); },
        },
      );
    });

    const hoverTargets = gsap.utils.toArray(
      ".demo-card, .feature-card, .technology-card, .element-card, .review-card",
    );
    hoverTargets.forEach((card) => {
      const icon = card.querySelector("i");
      card.addEventListener("pointerenter", () => {
        gsap.to(card, { y: -5, duration: 0.28, ease: "power2.out", overwrite: true });
        if (icon) gsap.to(icon, { rotate: 7, scale: 1.08, duration: 0.28, ease: "power2.out", overwrite: true });
      });
      card.addEventListener("pointerleave", () => {
        gsap.to(card, { y: 0, duration: 0.38, ease: "power2.out", overwrite: true });
        if (icon) gsap.to(icon, { rotate: 0, scale: 1, duration: 0.32, ease: "power2.out", overwrite: true });
      });
    });

    gsap.utils.toArray(".button i, .nav-cta i, .review-card a i, .open-link i, .footer a i").forEach((icon) => {
      const link = icon.closest("a");
      link?.addEventListener("pointerenter", () => gsap.to(icon, { x: 4, y: -2, duration: 0.2, overwrite: true }));
      link?.addEventListener("pointerleave", () => gsap.to(icon, { x: 0, y: 0, duration: 0.24, overwrite: true }));
    });

    if (screenStack && heroArt && window.matchMedia("(pointer: fine)").matches) {
      gsap.set(screenStack, { transformPerspective: 1100, transformStyle: "preserve-3d" });
      heroArt.addEventListener("pointermove", (event) => {
        const bounds = heroArt.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        gsap.to(screenStack, { rotateY: x * 3, rotateX: y * -2, x: x * 4, y: y * 3, duration: 0.5, ease: "power2.out", overwrite: true });
      });
      heroArt.addEventListener("pointerleave", () => {
        gsap.to(screenStack, { rotateX: 0, rotateY: 0, x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.65)", overwrite: true });
      });
    }

    ScrollTrigger.refresh();
  } else {
    document.documentElement.classList.add("no-gsap");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    document.documentElement.classList.add("js-ready");
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  }

  const updateResults = () => {
    let visible = 0;
    const query = search.value.trim().toLowerCase();
    document.querySelectorAll(".demo-card").forEach((card) => {
      const categoryMatches = activeCategory === "All" || card.dataset.category === activeCategory;
      const queryMatches = card.dataset.search.includes(query);
      const show = categoryMatches && queryMatches;
      card.hidden = !show;
      if (show) visible += 1;
    });
    resultCount.textContent = visible;
    emptyState.style.display = visible ? "none" : "block";
    if (hasGsap && visible) {
      window.gsap.fromTo(
        ".demo-card:not([hidden])",
        { y: 12, autoAlpha: 0.65 },
        { y: 0, autoAlpha: 1, duration: 0.32, stagger: 0.025, ease: "power2.out", overwrite: true },
      );
    }
  };

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    filters.querySelectorAll("button").forEach((filter) => {
      filter.setAttribute("aria-pressed", String(filter === button));
    });
    if (hasGsap) {
      window.gsap.fromTo(button, { scale: 0.94 }, { scale: 1, duration: 0.32, ease: "back.out(2.4)", overwrite: true });
    }
    updateResults();
  });
  search.addEventListener("input", updateResults);
})();
