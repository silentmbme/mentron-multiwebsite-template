(() => {
  const motion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.gsap && window.ScrollTrigger && motion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      ".hero-copy > *",
      { y: 20, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.09, ease: "power3.out" },
    );
    gsap.fromTo(
      ".hero-assurance span",
      { y: 10, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.45,
        stagger: 0.1,
        delay: 0.3,
        ease: "power2.out",
      },
    );
    gsap.fromTo(
      ".workspace",
      { y: 30, autoAlpha: 0, scale: 0.975 },
      {
        y: 0,
        autoAlpha: 1,
        scale: 1,
        duration: 0.9,
        delay: 0.16,
        ease: "power3.out",
      },
    );
    gsap.fromTo(
      ".login-top > *, .login-story__copy > *, .login-story__visual > *, .login-card > *",
      { y: 18, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.62,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: ".login-main", start: "top 95%", once: true },
      },
    );
    gsap.to(".login-visual-orbit--outer", {
      rotation: 360,
      duration: 28,
      repeat: -1,
      ease: "none",
    });
    gsap.to(".login-visual-orbit--inner", {
      rotation: -360,
      duration: 20,
      repeat: -1,
      ease: "none",
    });

    gsap.utils
      .toArray("main .section-kicker, main .section-title")
      .forEach((item) => {
        gsap.fromTo(
          item,
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.58,
            ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 88%", once: true },
          },
        );
      });
    [
      [".benefit-card", 0.09],
      [".setup-step", 0.12],
      [".trust-strip__meta", 0],
      [".channel-tabs button", 0.06],
      [".metric-item", 0.1],
      [".plan", 0.12],
      [".review", 0.1],
      [".help-list details", 0.08],
    ].forEach(([selector, stagger]) => {
      gsap.utils.toArray(selector).forEach((item, index) => {
        gsap.fromTo(
          item,
          { y: 22, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.58,
            delay: index * stagger,
            ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 92%", once: true },
          },
        );
      });
    });
    gsap.fromTo(
      ".trust-marquee",
      { clipPath: "inset(0 50% 0 50%)" },
      {
        clipPath: "inset(0 0% 0 0%)",
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".trust-strip",
          start: "top 78%",
          once: true,
        },
      },
    );
    gsap.fromTo(
      ".flow-stage",
      { x: 26, autoAlpha: 0 },
      {
        x: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".walkthrough",
          start: "top 78%",
          once: true,
        },
      },
    );
    gsap.fromTo(
      ".footer-invite",
      { y: 24, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.65,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".site-footer",
          start: "top 90%",
          once: true,
        },
      },
    );
    gsap.fromTo(
      ".as-about-hero__copy > *, .as-about-hero__visual > *",
      { y: 22, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".as-about-hero",
          start: "top 92%",
          once: true,
        },
      },
    );
    gsap.utils.toArray(".about-reveal").forEach((item, index) => {
      gsap.fromTo(
        item,
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.62,
          delay: (index % 3) * 0.07,
          ease: "power2.out",
          scrollTrigger: { trigger: item, start: "top 90%", once: true },
        },
      );
    });
    gsap.fromTo(
      ".as-about-orbit",
      { scale: 0.88, autoAlpha: 0 },
      {
        scale: 1,
        autoAlpha: 1,
        duration: 1.15,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".as-about-hero__visual",
          start: "top 90%",
          once: true,
        },
      },
    );
    gsap.fromTo(
      ".contact-hero__copy > *, .contact-hero__visual > *",
      { y: 20, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.68,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".contact-hero",
          start: "top 94%",
          once: true,
        },
      },
    );
    gsap.utils.toArray(".contact-reveal").forEach((item, index) => {
      gsap.fromTo(
        item,
        { y: 22, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.58,
          delay: (index % 3) * 0.07,
          ease: "power2.out",
          scrollTrigger: { trigger: item, start: "top 91%", once: true },
        },
      );
    });
    gsap.utils
      .toArray(".contact-next__steps article")
      .forEach((item, index) => {
        gsap.fromTo(
          item,
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 91%", once: true },
          },
        );
      });
    gsap.fromTo(
      ".product-hero__copy > *, .product-hero__visual > *",
      { y: 20, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.68,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".product-hero",
          start: "top 94%",
          once: true,
        },
      },
    );
    [
      ".product-capability",
      ".product-proof__item",
      ".product-step",
      ".product-module",
      ".product-flow__track article",
      ".product-scenario",
      ".knowledge-workflow__steps article",
      ".inbox-routing__stages article",
      ".insight-topic",
      ".insight-loop__principles span",
    ].forEach((selector) => {
      gsap.utils.toArray(selector).forEach((item, index) => {
        gsap.fromTo(
          item,
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.56,
            delay: (index % 4) * 0.07,
            ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 91%", once: true },
          },
        );
      });
    });
    gsap.fromTo(
      ".insight-topic > div i",
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".insight-loop__board",
          start: "top 82%",
          once: true,
        },
      },
    );
    gsap.fromTo(
      ".service-hero__copy > *, .service-hero__visual > *",
      { y: 20, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.68,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".service-hero",
          start: "top 94%",
          once: true,
        },
      },
    );
    [
      ".service-card",
      ".service-journey__steps article",
      ".service-detail-benefits article",
      ".service-detail-split__copy > *",
      ".service-next__card",
    ].forEach((selector) => {
      gsap.utils.toArray(selector).forEach((item, index) => {
        gsap.fromTo(
          item,
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.58,
            delay: (index % 3) * 0.07,
            ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 91%", once: true },
          },
        );
      });
    });
    gsap.fromTo(
      ".pricing-hero__copy > *, .pricing-hero__visual > *",
      { y: 22, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        stagger: 0.075,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".pricing-hero",
          start: "top 94%",
          once: true,
        },
      },
    );
    [
      ".pricing-included__grid article",
      ".pricing-compare__row",
      ".pricing-faq__list details",
    ].forEach((selector) => {
      gsap.utils.toArray(selector).forEach((item, index) => {
        gsap.fromTo(
          item,
          { y: 18, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.52,
            delay: (index % 4) * 0.055,
            ease: "power2.out",
            scrollTrigger: { trigger: item, start: "top 92%", once: true },
          },
        );
      });
    });
    gsap.fromTo(
      ".pricing-page-cta > *",
      { y: 18, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".pricing-page-cta",
          start: "top 92%",
          once: true,
        },
      },
    );
  }

  const animate = motion && window.gsap;
  const aboutTabs = [...document.querySelectorAll("[data-about-tab]")];
  const activateAboutTab = (tab) => {
    const key = tab.dataset.aboutTab;
    aboutTabs.forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    document.querySelectorAll("[data-about-panel]").forEach((panel) => {
      const selected = panel.dataset.aboutPanel === key;
      panel.hidden = !selected;
      panel.classList.toggle("is-active", selected);
      if (selected && animate)
        gsap.fromTo(
          panel,
          { y: 12, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.34,
            ease: "power2.out",
            overwrite: true,
          },
        );
    });
  };
  aboutTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateAboutTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key))
        return;
      event.preventDefault();
      const nextIndex =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? aboutTabs.length - 1
            : (index +
                (event.key === "ArrowRight" ? 1 : -1) +
                aboutTabs.length) %
              aboutTabs.length;
      aboutTabs[nextIndex].focus();
      activateAboutTab(aboutTabs[nextIndex]);
    });
  });
  const steps = document.querySelectorAll("[data-step]");
  steps.forEach((step) => {
    step.addEventListener("click", () => {
      if (step.getAttribute("aria-pressed") === "true") return;
      steps.forEach((option) => {
        const selected = option === step;
        option.setAttribute("aria-pressed", String(selected));
        const scene = document.getElementById(
          option.getAttribute("aria-controls"),
        );
        scene.hidden = !selected;
        if (selected && animate) {
          gsap.fromTo(
            scene,
            { x: 12, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.32, overwrite: true },
          );
        }
      });
    });
  });
  const channelTabs = [...document.querySelectorAll("[data-channel]")];
  const channelPanel = document.querySelector("#channel-panel");
  if (channelTabs.length && channelPanel) {
    const channelBenefits = {
      chat: [
        "Answers in seconds, day or night",
        "Shares order links and useful actions",
        "Hands over without starting again",
      ],
      email: [
        "Keeps threads and order details together",
        "Drafts clear replies from approved policies",
        "Escalates with the full conversation",
      ],
      voice: [
        "Answers routine calls around the clock",
        "Understands intent and account context",
        "Routes complex calls to the right teammate",
      ],
      whatsapp: [
        "Meets customers in familiar channels",
        "Shares live updates and helpful links",
        "Keeps every reply aligned to your policies",
      ],
    };
    const activateChannel = (tab) => {
      channelTabs.forEach((item) => {
        const active = item === tab;
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
        item.classList.toggle("is-active", active);
      });
      channelPanel.setAttribute("aria-labelledby", tab.id);
      document.querySelector("[data-channel-label]").textContent =
        tab.dataset.label;
      document.querySelector("[data-channel-title]").textContent =
        tab.dataset.title;
      document.querySelector("[data-channel-question]").textContent =
        tab.dataset.question;
      document.querySelector("[data-channel-answer]").textContent =
        tab.dataset.answer;
      document.querySelector("[data-channel-proof]").textContent =
        tab.dataset.proof;
      document
        .querySelectorAll(".channel-benefits li")
        .forEach((item, index) => {
          item.lastChild.textContent = ` ${channelBenefits[tab.dataset.channel][index]}`;
        });
      if (animate) {
        gsap.fromTo(
          [".channel-copy", ".channel-chat-card"],
          { y: 10, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.05,
            ease: "power2.out",
            overwrite: true,
          },
        );
      }
    };
    channelTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateChannel(tab));
      tab.addEventListener("keydown", (event) => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key))
          return;
        event.preventDefault();
        const nextIndex =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? channelTabs.length - 1
              : (index +
                  (event.key === "ArrowRight" ? 1 : -1) +
                  channelTabs.length) %
                channelTabs.length;
        channelTabs[nextIndex].focus();
        activateChannel(channelTabs[nextIndex]);
      });
    });
  }
  if (animate) {
    document
      .querySelectorAll(
        ".benefit-card, .setup-step, .plan, .review, .trust-strip__meta",
      )
      .forEach((card) => {
        const icon = card.querySelector(
          ".benefit-icon, .setup-node, .plan-icon, .review em, .trust-strip__meta > i",
        );
        if (!icon) return;
        card.addEventListener("mouseenter", () =>
          gsap.to(icon, {
            scale: 1.12,
            rotate: -7,
            duration: 0.24,
            ease: "power2.out",
            overwrite: "auto",
          }),
        );
        card.addEventListener("mouseleave", () =>
          gsap.to(icon, {
            scale: 1,
            rotate: 0,
            duration: 0.28,
            ease: "power2.out",
            overwrite: "auto",
          }),
        );
      });
  }
  document.querySelectorAll(".help-list details").forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open && animate)
        gsap.fromTo(
          item.querySelector("p"),
          { y: -5, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.22, overwrite: true },
        );
    });
  });
  const input = document.querySelector("#chatMessage");
  const thread = document.querySelector("#chatThread");
  function sendMessage(message) {
    if (!input || !thread || !message.trim()) return;
    let reply =
      "I can help with sample orders, subscriptions and product questions. Which would you like to explore?";
    if (/order|parcel|deliver/i.test(message))
      reply =
        "Your sample order is on its way. The delivery window is tomorrow between 10 am and 2 pm.";
    else if (/plan|subscription/i.test(message))
      reply =
        "You can switch between monthly and yearly billing. In this demo, compare the plans in the pricing section.";
    else if (/product|choose/i.test(message))
      reply =
        "Start with the Starter plan for one support agent. Growth adds more agents and custom knowledge sources.";
    [message, reply].forEach((text, index) => {
      const bubble = document.createElement("div");
      bubble.className = index
        ? "as-chat-message as-chat-message--reply"
        : "as-chat-message";
      bubble.textContent = text;
      thread.append(bubble);
      if (animate)
        gsap.from(bubble, { y: 6, duration: 0.24, delay: index * 0.08 });
    });
    thread.scrollTop = thread.scrollHeight;
    input.value = "";
  }
  document.querySelectorAll("[data-chat-prompt]").forEach((button) => {
    button.addEventListener("click", () =>
      sendMessage(button.dataset.chatPrompt),
    );
  });
  const chatForm = document.querySelector("#chatForm");
  if (chatForm && input && thread)
    chatForm.addEventListener("submit", (event) => {
      event.preventDefault();
      sendMessage(input.value);
    });
  const newChat = document.querySelector("#newChat");
  if (newChat && input && thread)
    newChat.addEventListener("click", () => {
      thread.replaceChildren();
      input.value = "";
      input.focus();
    });

  if (window.Swiper && document.querySelector(".as-review-swiper")) {
    const slider = new Swiper(".as-review-swiper", {
      slidesPerView: 1.08,
      spaceBetween: 15,
      speed: motion ? 450 : 0,
      rewind: true,
      autoplay: motion ? { delay: 6000, pauseOnMouseEnter: true } : false,
      breakpoints: {
        680: { slidesPerView: 2.1 },
        1024: { slidesPerView: 2.85 },
      },
    });
    const reviewPrev = document.querySelector("[data-review-prev]");
    const reviewNext = document.querySelector("[data-review-next]");
    if (reviewPrev) reviewPrev.onclick = () => slider.slidePrev();
    if (reviewNext) reviewNext.onclick = () => slider.slideNext();
  }
  document.querySelectorAll("[data-billing]").forEach((button) => {
    button.onclick = () => {
      const period = button.dataset.billing;
      document.querySelectorAll("[data-billing]").forEach((item) => {
        item.classList.toggle("is-active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });
      const amount = document.querySelector("[data-monthly]");
      amount.textContent = amount.dataset[period];
      document.querySelector("#period").textContent =
        period === "yearly" ? "/ month, billed yearly" : "/ month";
      document.querySelector("#planBillingNote").textContent =
        period === "yearly"
          ? "Billed yearly · save $120 annually"
          : "Billed monthly · cancel anytime";
      document.querySelector("#billingSave").innerHTML =
        period === "yearly"
          ? '<i class="ri-price-tag-3-line" aria-hidden="true"></i> Annual billing selected'
          : '<i class="ri-price-tag-3-line" aria-hidden="true"></i> Save 20% yearly';
      if (animate)
        gsap.fromTo(
          amount,
          { y: 5, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            duration: 0.28,
            ease: "power2.out",
            clearProps: "transform,opacity",
          },
        );
    };
  });
  const dialog = document.querySelector("#entryDialog");
  document.querySelectorAll("[data-entry]").forEach((button) => {
    button.onclick = () => {
      document.querySelector("#entryTitle").textContent = button.dataset.entry;
      dialog.showModal();
    };
  });
  if (dialog) {
    const closeDialog = dialog.querySelector(".close-dialog");
    const launchDemo = dialog.querySelector("[data-launch]");
    if (closeDialog) closeDialog.onclick = () => dialog.close();
    if (launchDemo)
      launchDemo.onclick = () => {
        dialog.close();
        if (input) input.focus();
      };
  }
  const navDropdowns = [...document.querySelectorAll(".nav-dropdown")];
  navDropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector(".nav-dropdown__toggle");
    const menu = dropdown.querySelector(".nav-dropdown__menu");
    if (!toggle || !menu) return;
    const setMenu = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      menu.hidden = !open;
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      navDropdowns.forEach((item) =>
        item
          .querySelector(".nav-dropdown__toggle")
          ?.setAttribute("aria-expanded", "false"),
      );
      navDropdowns.forEach((item) => {
        const itemMenu = item.querySelector(".nav-dropdown__menu");
        if (itemMenu) itemMenu.hidden = true;
      });
      setMenu(open);
    });
    toggle.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setMenu(true);
        menu.querySelector("a")?.focus();
      }
    });
    menu
      .querySelectorAll("a")
      .forEach((link) => link.addEventListener("click", () => setMenu(false)));
  });
  document.addEventListener("pointerdown", (event) =>
    navDropdowns.forEach((dropdown) => {
      if (!dropdown.contains(event.target)) {
        const toggle = dropdown.querySelector(".nav-dropdown__toggle");
        const menu = dropdown.querySelector(".nav-dropdown__menu");
        if (toggle && menu) {
          toggle.setAttribute("aria-expanded", "false");
          menu.hidden = true;
        }
      }
    }),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    navDropdowns.forEach((dropdown) => {
      const toggle = dropdown.querySelector(".nav-dropdown__toggle");
      const menu = dropdown.querySelector(".nav-dropdown__menu");
      if (toggle?.getAttribute("aria-expanded") === "true") {
        toggle.setAttribute("aria-expanded", "false");
        if (menu) menu.hidden = true;
        toggle.focus();
      }
    });
  });
  const contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      const success = contactForm.querySelector("[data-contact-success]");
      if (success) {
        success.hidden = false;
        if (animate)
          gsap.fromTo(
            success,
            { y: 8, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.35, ease: "power2.out" },
          );
        success.scrollIntoView({
          behavior: motion ? "smooth" : "auto",
          block: "nearest",
        });
      }
    });
  }
  const loginForm = document.querySelector("[data-login-form]");
  if (loginForm) {
    const loginSuccess = loginForm.querySelector("[data-login-success]");
    const password = loginForm.querySelector("#loginPassword");
    const passwordToggle = loginForm.querySelector("[data-password-toggle]");
    passwordToggle?.addEventListener("click", () => {
      const visible = password.type === "text";
      password.type = visible ? "password" : "text";
      passwordToggle.textContent = visible ? "Show" : "Hide";
      passwordToggle.setAttribute(
        "aria-label",
        visible ? "Show password" : "Hide password",
      );
    });
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!loginForm.reportValidity()) return;
      if (loginSuccess) {
        loginSuccess.textContent =
          "Demo sign-in complete. Opening your workspace next...";
        loginSuccess.hidden = false;
        if (animate)
          gsap.fromTo(
            loginSuccess,
            { y: 7, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.34, ease: "power2.out" },
          );
      }
    });
    document.querySelectorAll("[data-login-provider]").forEach((provider) => {
      provider.addEventListener("click", () => {
        if (!loginSuccess) return;
        loginSuccess.textContent = `${provider.dataset.loginProvider} sign-in is available in the full product. This preview keeps you in the demo.`;
        loginSuccess.hidden = false;
        if (animate)
          gsap.fromTo(
            loginSuccess,
            { y: 7, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.34, ease: "power2.out" },
          );
      });
    });
  }
  function markNav() {
    document.querySelectorAll(".nav-pill a").forEach((link) => {
      const target = new URL(link.href, location.href);
      const samePage = target.pathname === location.pathname;
      const active =
        samePage &&
        (!target.hash ||
          target.hash === location.hash ||
          (!location.hash && target.hash === "#home"));
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    navDropdowns.forEach((dropdown) => {
      const toggle = dropdown.querySelector(".nav-dropdown__toggle");
      const isCurrent =
        dropdown.querySelector(".nav-dropdown__menu")?.id === "servicesMenu"
          ? location.pathname.includes("service")
          : location.pathname.includes("product") ||
            location.pathname === "/products.html";
      if (toggle) {
        if (isCurrent) toggle.setAttribute("aria-current", "location");
        else toggle.removeAttribute("aria-current");
      }
    });
    const contactLink = document.querySelector(
      '.account a[href="contact.html"]',
    );
    if (contactLink) {
      if (location.pathname.endsWith("/contact.html"))
        contactLink.setAttribute("aria-current", "page");
      else contactLink.removeAttribute("aria-current");
    }
    const loginLink = document.querySelector('.account a[href="login.html"]');
    if (loginLink) {
      if (location.pathname.endsWith("/login.html"))
        loginLink.setAttribute("aria-current", "page");
      else loginLink.removeAttribute("aria-current");
    }
  }
  markNav();
  window.addEventListener("hashchange", markNav);

  /*
      if (live) live.textContent = `${presetNames[state.preset] || "Custom"} · ${resolvedMode(state.mode)} mode`;
*/
})();
