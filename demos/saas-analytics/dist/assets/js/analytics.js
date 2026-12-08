(() => {
  "use strict";

  const insightData = {
    activation: {
      tag: "ACTIVATION / LAST 30 DAYS",
      heading: "First value arrived earlier after the welcome flow changed.",
      summary:
        "The gain is strongest for teams that complete the shared setup checklist in their first session.",
      before: "4.1 days",
      after: "2.8 days",
      delta: "↓ 1.3 days",
      events: [
        "account_created",
        "checklist_completed",
        "first_project_shared",
      ],
      beforePath:
        "M0 132 C65 124 89 139 143 122 S226 123 289 108 S371 116 422 100 S520 110 640 96",
      afterPath:
        "M0 144 C60 139 93 131 144 126 S220 114 288 102 S368 89 421 72 S513 56 640 28",
    },
    retention: {
      tag: "RETENTION / WEEKLY COHORTS",
      heading: "Shared projects brought more teams back in week four.",
      summary:
        "The pattern appears after a teammate joins the workspace, which gives the team a specific moment to improve.",
      before: "37.8%",
      after: "43.6%",
      delta: "↑ 5.8 pts",
      events: ["teammate_invited", "project_shared", "week_four_return"],
      beforePath:
        "M0 121 C55 122 83 104 143 112 S218 106 288 109 S371 101 422 104 S528 103 640 101",
      afterPath:
        "M0 139 C60 130 104 141 143 120 S226 124 289 98 S366 90 420 72 S520 60 640 40",
    },
    release: {
      tag: "EXPERIMENT / NEW INVITE FLOW",
      heading: "A shorter invitation helped more people bring in a teammate.",
      summary:
        "The strongest response came from small teams. Larger teams still need a different permission path.",
      before: "32.4%",
      after: "39.1%",
      delta: "↑ 6.7 pts",
      events: ["invite_started", "invite_sent", "teammate_joined"],
      beforePath:
        "M0 129 C55 125 89 118 143 122 S230 118 289 116 S360 110 422 108 S520 111 640 105",
      afterPath:
        "M0 146 C55 145 93 143 143 141 S225 125 289 102 S369 88 421 70 S534 52 640 33",
    },
  };

  const insightFields = {
    tag: document.getElementById("insightTag"),
    heading: document.getElementById("insightHeading"),
    summary: document.getElementById("insightSummary"),
    before: document.getElementById("insightBefore"),
    after: document.getElementById("insightAfter"),
    delta: document.getElementById("insightDelta"),
    events: document.getElementById("insightEvents"),
    beforePath: document.getElementById("insightLineBefore"),
    afterPath: document.getElementById("insightLineAfter"),
  };

  document.querySelectorAll("[data-insight]").forEach((button) => {
    button.addEventListener("click", () => {
      const data = insightData[button.dataset.insight];
      if (!data) return;
      document.querySelectorAll("[data-insight]").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      ["tag", "heading", "summary", "before", "after", "delta"].forEach(
        (key) => {
          if (insightFields[key]) insightFields[key].textContent = data[key];
        },
      );
      if (insightFields.events) {
        insightFields.events.replaceChildren(
          ...data.events.map((event) => {
            const pill = document.createElement("b");
            pill.textContent = event;
            return pill;
          }),
        );
      }
      insightFields.beforePath?.setAttribute("d", data.beforePath);
      insightFields.afterPath?.setAttribute("d", data.afterPath);
      if (
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        window.gsap
      ) {
        gsap.fromTo(
          ".a-report__body > *",
          { opacity: 0.45, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.025,
            ease: "power2.out",
            overwrite: true,
            clearProps: "all",
          },
        );
      }
    });
  });

  const teamData = {
    product: {
      label: "PRODUCT VIEW",
      icon: "ri-layout-grid-line",
      title: "First value reached",
      copy: "Which early steps help new teams make progress?",
      value: "68%",
      delta: "↑ 7.4 pts",
    },
    growth: {
      label: "GROWTH VIEW",
      icon: "ri-line-chart-line",
      title: "Qualified activation",
      copy: "Follow the sources that lead to useful product habits.",
      value: "42%",
      delta: "↑ 5.2 pts",
    },
    data: {
      label: "DATA VIEW",
      icon: "ri-database-2-line",
      title: "Events with owners",
      copy: "Keep source and meaning close to every shared measure.",
      value: "96%",
      delta: "mapped",
    },
    engineering: {
      label: "ENGINEERING VIEW",
      icon: "ri-code-box-line",
      title: "Event delivery health",
      copy: "Find missing signals before they distort decisions.",
      value: "99.2%",
      delta: "stable",
    },
  };
  const teamIds = {
    label: "teamDisplayLabel",
    icon: "teamDisplayIcon",
    title: "teamDisplayTitle",
    copy: "teamDisplayCopy",
    value: "teamDisplayValue",
    delta: "teamDisplayDelta",
  };
  const teamNames = {
    product: "Product",
    growth: "Growth",
    data: "Data",
    engineering: "Engineering",
  };
  document.querySelectorAll("[data-team]").forEach((button) => {
    button.addEventListener("click", () => {
      const data = teamData[button.dataset.team];
      if (!data) return;
      document.querySelectorAll("[data-team]").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      Object.entries(teamIds).forEach(([key, id]) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (key === "icon") el.className = data[key];
        else el.textContent = data[key];
      });
      const teamLink = document.querySelector(".a-teams__display-foot");
      if (teamLink) {
        teamLink.href = `teams-${button.dataset.team}.html`;
        teamLink.firstChild.textContent = `Explore ${teamNames[button.dataset.team]} team `;
      }
      if (
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        window.gsap
      ) {
        gsap.fromTo(
          ".a-teams__metric-value, .a-teams__metric h3, .a-teams__metric p",
          { opacity: 0.45, y: 9 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.055,
            ease: "power2.out",
            overwrite: true,
            clearProps: "all",
          },
        );
      }
    });
  });

  document.querySelectorAll("[data-team-overview]").forEach((button) => {
    button.addEventListener("click", () => {
      const data = teamData[button.dataset.teamOverview];
      if (!data) return;
      document.querySelectorAll("[data-team-overview]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.getElementById("teamOverviewLabel").textContent = data.label;
      document.getElementById("teamOverviewTitle").textContent = data.title;
      document.getElementById("teamOverviewCopy").textContent = data.copy;
      document.getElementById("teamOverviewValue").textContent = data.value;
      document.getElementById("teamOverviewDelta").textContent = data.delta;
      const link = document.getElementById("teamOverviewLink");
      link.href = `teams-${button.dataset.teamOverview}.html`;
      link.firstChild.textContent = `Explore ${teamNames[button.dataset.teamOverview]} `;
      if (
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        window.gsap
      ) {
        gsap.fromTo(
          ".at-relay__display > *",
          { opacity: 0.5, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.045,
            overwrite: true,
            clearProps: "all",
          },
        );
      }
    });
  });

  document.querySelectorAll("[data-team-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("is-active")) return;
      document.querySelectorAll("[data-team-mode]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.getElementById("teamModeHeading").textContent =
        button.dataset.heading;
      document.getElementById("teamModeCopy").textContent = button.dataset.copy;
      document.getElementById("teamModeValue").textContent =
        button.dataset.value;
      button.dataset.bars.split(",").forEach((height, index) => {
        document
          .querySelectorAll(".at-perspective__bars i")
          [index]?.style.setProperty("--h", `${Number(height)}%`);
      });
      if (
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        window.gsap
      ) {
        gsap.fromTo(
          ".at-perspective__panel-body > *",
          { opacity: 0.5, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.045,
            overwrite: true,
            clearProps: "all",
          },
        );
      }
    });
  });

  const connectSources = {
    web: {
      name: "Web product",
      event: "project_shared",
      context: "A product action",
    },
    mobile: {
      name: "Mobile app",
      event: "onboarding_completed",
      context: "A mobile session",
    },
    server: {
      name: "Server events",
      event: "invoice_paid",
      context: "A server-side milestone",
    },
    feedback: {
      name: "Customer notes",
      event: "feedback_submitted",
      context: "A customer observation",
    },
  };
  const connectTargets = {
    boards: { name: "Team boards", purpose: "the shared team review" },
    warehouse: { name: "Warehouse", purpose: "trusted deeper analysis" },
    customer: {
      name: "Customer tools",
      purpose: "a useful customer follow-up",
    },
    alerts: { name: "Team alerts", purpose: "timely team attention" },
  };
  const connectSelection = { source: "web", target: "boards" };
  const connectElements = {
    source: document.getElementById("connectSourceName"),
    target: document.getElementById("connectTargetName"),
    description: document.getElementById("connectDescription"),
    event: document.getElementById("connectEvent"),
  };
  function updateConnectRoute() {
    const source = connectSources[connectSelection.source];
    const target = connectTargets[connectSelection.target];
    connectElements.source.textContent = source.name;
    connectElements.target.textContent = target.name;
    connectElements.description.textContent = `${source.context} reaches ${target.purpose} with its source and meaning intact.`;
    connectElements.event.textContent = source.event;
    if (
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      window.gsap
    ) {
      gsap.fromTo(
        ".a-connect__route-body, .a-connect__route-event",
        { opacity: 0.45, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          stagger: 0.06,
          ease: "power2.out",
          overwrite: true,
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".a-connect__core-mark",
        { scale: 0.9 },
        {
          scale: 1,
          duration: 0.5,
          ease: "back.out(2)",
          overwrite: true,
          clearProps: "transform",
        },
      );
    }
  }
  [
    ["source", connectSources],
    ["target", connectTargets],
  ].forEach(([kind, options]) => {
    document.querySelectorAll(`[data-connect-${kind}]`).forEach((button) => {
      button.addEventListener("click", () => {
        const key =
          button.dataset[`connect${kind[0].toUpperCase()}${kind.slice(1)}`];
        if (!options[key] || connectSelection[kind] === key) return;
        connectSelection[kind] = key;
        document.querySelectorAll(`[data-connect-${kind}]`).forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        updateConnectRoute();
      });
    });
  });

  document.querySelectorAll("[data-product-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("is-active")) return;
      document.querySelectorAll("[data-product-mode]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      document.getElementById("productModeHeading").textContent =
        button.dataset.heading;
      document.getElementById("productModeCopy").textContent =
        button.dataset.copy;
      document.getElementById("productModeValue").textContent =
        button.dataset.value;
      document.getElementById("productModeLabel").textContent =
        button.dataset.label.toUpperCase();
      button.dataset.bars.split(",").forEach((height, index) => {
        document
          .querySelectorAll(".ap-play__bars i")
          [index]?.style.setProperty("--h", `${Number(height)}%`);
      });
      if (
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        window.gsap
      ) {
        gsap.fromTo(
          ".ap-play__panel-body > span, .ap-play__panel-body > h3, .ap-play__panel-body > p, .ap-play__result",
          { opacity: 0.4, y: 9 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.05,
            ease: "power2.out",
            overwrite: true,
            clearProps: "all",
          },
        );
      }
    });
  });

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  if (currentPage.startsWith("product")) {
    document.getElementById("productMenu")?.classList.add("is-current");
    document.querySelectorAll("#productMega a").forEach((link) => {
      if (link.getAttribute("href") === currentPage) {
        link.classList.add("is-current");
        link.setAttribute("aria-current", "page");
      }
    });
  } else if (currentPage.startsWith("teams")) {
    document.getElementById("solutionsMenu")?.classList.add("is-current");
    document
      .querySelectorAll("#solutionsMega a, .at-role-nav a")
      .forEach((link) => {
        if (link.getAttribute("href") === currentPage) {
          link.classList.add("is-current");
          link.setAttribute("aria-current", "page");
        }
      });
  } else if (currentPage === "event-plan.html") {
    document.getElementById("resourcesMenu")?.classList.add("is-current");
    document
      .querySelectorAll('#resourcesMega a[href="event-plan.html"]')
      .forEach((link) => {
        link.classList.add("is-current");
        link.setAttribute("aria-current", "page");
      });
  } else if (currentPage === "trust.html") {
    document.getElementById("resourcesMenu")?.classList.add("is-current");
    document
      .querySelectorAll('#resourcesMega a[href="trust.html"]')
      .forEach((link) => {
        link.classList.add("is-current");
        link.setAttribute("aria-current", "page");
      });
  } else if (currentPage === "faq.html") {
    document.getElementById("resourcesMenu")?.classList.add("is-current");
    document
      .querySelectorAll('#resourcesMega a[href="faq.html"]')
      .forEach((link) => {
        link.classList.add("is-current");
        link.setAttribute("aria-current", "page");
      });
  } else if (currentPage === "contact.html") {
    const contactLink = document.querySelector(
      '.a-header a[href="contact.html"]',
    );
    contactLink?.classList.add("is-current");
    contactLink?.setAttribute("aria-current", "page");
  } else if (currentPage === "plans.html") {
    const plansLink = document.querySelector('.a-header a[href="plans.html"]');
    plansLink?.classList.add("is-current");
    plansLink?.setAttribute("aria-current", "page");
  } else if (currentPage === "index.html") {
    const homeLink = document.querySelector(
      '.a-header a[href="index.html"]:not(.a-brand)',
    );
    homeLink?.classList.add("is-current");
    homeLink?.setAttribute("aria-current", "page");
  }

  const billing = document.getElementById("billingToggle");
  billing?.addEventListener("click", () => {
    const annual = billing.getAttribute("aria-checked") !== "true";
    billing.setAttribute("aria-checked", String(annual));
    document.querySelectorAll("[data-price-monthly]").forEach((price) => {
      price.textContent = annual
        ? price.dataset.priceAnnual
        : price.dataset.priceMonthly;
    });
    const billingNote = document.getElementById("billingNote");
    if (billingNote)
      billingNote.textContent = annual
        ? "Studio shown at $47 per month, billed as an illustrative $564 per year. No payment is collected."
        : "Studio shown at an illustrative monthly rate. No payment is collected.";
  });

  const faqSearch = document.getElementById("faqSearch");
  const faqItems = [...document.querySelectorAll(".af-item")];
  let faqTopic = "all";
  function updateFaqResults() {
    if (!faqSearch) return;
    const query = faqSearch.value.trim().toLocaleLowerCase();
    let visible = 0;
    faqItems.forEach((item) => {
      const matchesTopic =
        faqTopic === "all" || item.dataset.faqTopic === faqTopic;
      const matchesSearch =
        !query || item.textContent.toLocaleLowerCase().includes(query);
      item.hidden = !(matchesTopic && matchesSearch);
      if (!item.hidden) visible += 1;
    });
    document.getElementById("faqResultCount").textContent =
      `${visible} ${visible === 1 ? "question" : "questions"}`;
    document.getElementById("faqEmpty").hidden = visible !== 0;
    document.getElementById("faqClear").hidden = !query;
  }
  faqSearch?.addEventListener("input", updateFaqResults);
  document.getElementById("faqClear")?.addEventListener("click", () => {
    faqSearch.value = "";
    faqSearch.focus();
    updateFaqResults();
  });
  document.querySelectorAll("[data-faq-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      faqTopic = button.dataset.faqFilter;
      document.querySelectorAll("[data-faq-filter]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      updateFaqResults();
    });
  });
  document.getElementById("faqReset")?.addEventListener("click", () => {
    faqSearch.value = "";
    document.querySelector('[data-faq-filter="all"]')?.click();
    faqSearch.focus();
  });

  const eventSearch = document.getElementById("eventSearch");
  const eventRows = [...document.querySelectorAll(".aep-event")];
  const eventDetail = document.getElementById("eventDetail");
  let eventStage = "all";
  function selectEvent(row, scroll = false) {
    if (!row || !eventDetail) return;
    eventRows.forEach((item) => {
      const active = item === row;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    const fields = {
      eventDetailStage: row.querySelector("span")?.textContent,
      eventDetailName: row.dataset.eventName,
      eventDetailSummary: row.querySelector("small")?.textContent,
      eventDetailTrigger: row.dataset.eventTrigger,
      eventDetailOwner: row.dataset.eventOwner,
      eventDetailProperties: row.dataset.eventProperties,
      eventDetailQuestion: row.dataset.eventQuestion,
    };
    Object.entries(fields).forEach(([id, value]) => {
      const target = document.getElementById(id);
      if (target) target.textContent = value || "";
    });
    if (scroll && window.matchMedia("(max-width: 991.98px)").matches) {
      eventDetail.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
    }
  }
  function updateEventResults() {
    if (!eventSearch) return;
    const query = eventSearch.value.trim().toLocaleLowerCase();
    const matches = eventRows.filter((row) => {
      const stageMatches =
        eventStage === "all" || row.dataset.eventStage === eventStage;
      const searchText =
        `${row.textContent} ${row.dataset.eventTrigger} ${row.dataset.eventOwner} ${row.dataset.eventQuestion} ${row.dataset.eventProperties}`.toLocaleLowerCase();
      row.hidden = !(stageMatches && (!query || searchText.includes(query)));
      return !row.hidden;
    });
    document.getElementById("eventCount").textContent =
      `${matches.length} sample ${matches.length === 1 ? "event" : "events"}`;
    document.getElementById("eventEmpty").hidden = matches.length !== 0;
    document.getElementById("eventClear").hidden = !query;
    eventDetail.hidden = matches.length === 0;
    if (
      matches.length &&
      !matches.some((row) => row.classList.contains("is-active"))
    )
      selectEvent(matches[0]);
  }
  eventRows.forEach((row) =>
    row.addEventListener("click", () => selectEvent(row, true)),
  );
  eventSearch?.addEventListener("input", updateEventResults);
  document.getElementById("eventClear")?.addEventListener("click", () => {
    eventSearch.value = "";
    eventSearch.focus();
    updateEventResults();
  });
  document.querySelectorAll("[data-event-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      eventStage = button.dataset.eventFilter;
      document.querySelectorAll("[data-event-filter]").forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      updateEventResults();
    });
  });
  document.querySelectorAll("[data-event-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      document
        .querySelector(`[data-event-filter="${link.dataset.eventJump}"]`)
        ?.click();
    });
  });
  document.getElementById("eventReset")?.addEventListener("click", () => {
    eventSearch.value = "";
    document.querySelector('[data-event-filter="all"]')?.click();
    eventSearch.focus();
  });

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (window.Swiper && document.querySelector(".a-stories__swiper")) {
    new Swiper(".a-stories__swiper", {
      slidesPerView: 1,
      spaceBetween: 16,
      loop: true,
      speed: 700,
      autoplay: reducedMotion
        ? false
        : { delay: 4600, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: { nextEl: ".a-stories__next", prevEl: ".a-stories__prev" },
      pagination: { el: ".a-stories__pagination", clickable: true },
      breakpoints: {
        600: { slidesPerView: 1.7, spaceBetween: 18 },
        992: { slidesPerView: 2.5, spaceBetween: 22 },
        1280: { slidesPerView: 3, spaceBetween: 24 },
      },
    });
  }

  if (!reducedMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils
      .toArray(
        ".a-section-head, .a-section > .container > .row, .a-rhythm__steps, .a-footer__lead",
      )
      .forEach((element) => {
        gsap.fromTo(
          element,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power2.out",
            clearProps: "all",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });
    if (document.querySelector(".a-hero__copy")) {
      gsap.fromTo(
        ".a-hero__copy > *",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.09,
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".a-hero__dashboard",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.25,
          ease: "power2.out",
          clearProps: "all",
        },
      );
    }
    if (document.querySelector(".ap-hero")) {
      gsap.fromTo(
        ".ap-hero__copy > *",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".ap-visual",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay: 0.18,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.utils
        .toArray(".ap-context__steps, .ap-play__panel, .ap-index__list")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: "power2.out",
              clearProps: "all",
              scrollTrigger: { trigger: element, start: "top 87%", once: true },
            },
          );
        });
    }
    if (document.querySelector(".at-hero")) {
      gsap.fromTo(
        ".at-hero__copy > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.68,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".at-board, .at-overview-board",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.82,
          delay: 0.15,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.utils
        .toArray(
          ".at-overview-views__grid, .at-relay__display, .at-perspective__panel, .at-rhythm__steps, .at-related__links",
        )
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power2.out",
              clearProps: "all",
              scrollTrigger: { trigger: element, start: "top 87%", once: true },
            },
          );
        });
    }
    if (document.querySelector(".al-hero")) {
      gsap.fromTo(
        ".al-hero__copy > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".al-path",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay: 0.15,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.utils
        .toArray(
          ".al-compare__scroll, .al-rollout__steps, .al-faq .a-faq__accordion",
        )
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power2.out",
              clearProps: "all",
              scrollTrigger: { trigger: element, start: "top 87%", once: true },
            },
          );
        });
    }
    if (document.querySelector(".ac-hero")) {
      gsap.fromTo(
        ".ac-hero__copy > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".ac-hero__media",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          delay: 0.15,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.utils
        .toArray(".ac-inquiry__aside, .ac-form-shell, .ac-next__links")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power2.out",
              clearProps: "all",
              scrollTrigger: { trigger: element, start: "top 87%", once: true },
            },
          );
        });
    }
    if (document.querySelector(".af-hero")) {
      gsap.fromTo(
        ".af-hero .col-lg-7 > *",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".af-hero__panel",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.15,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".af-answers__heading, .af-search, .af-list",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".af-answers",
            start: "top 84%",
            once: true,
          },
        },
      );
    }
    if (document.querySelector(".atr-hero")) {
      gsap.fromTo(
        ".atr-hero .col-lg-7 > *",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".atr-evidence",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.82,
          delay: 0.16,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.utils
        .toArray(
          ".atr-principles__content, .atr-path__flow, .atr-boundary__list",
        )
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power2.out",
              clearProps: "all",
              scrollTrigger: { trigger: element, start: "top 85%", once: true },
            },
          );
        });
    }
    if (document.querySelector(".aep-hero")) {
      gsap.fromTo(
        ".aep-hero .col-lg-7 > *",
        { y: 25, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.fromTo(
        ".aep-brief",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.82,
          delay: 0.15,
          ease: "power2.out",
          clearProps: "all",
        },
      );
      gsap.utils
        .toArray(
          ".aep-journey__track, .aep-dictionary__toolbar, .aep-event-list, .aep-detail, .aep-handoff__list",
        )
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: "power2.out",
              clearProps: "all",
              scrollTrigger: { trigger: element, start: "top 86%", once: true },
            },
          );
        });
    }
    if (document.querySelector(".a-connect__workbench")) {
      gsap.fromTo(
        ".a-connect__lane, .a-connect__core, .a-connect__route",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.11,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: {
            trigger: ".a-connect__workbench",
            start: "top 82%",
            once: true,
          },
        },
      );
    }
    [
      [".a-rhythm__steps > div", ".a-rhythm__steps"],
      [".a-connect__principles > div", ".a-connect__principles"],
      [".a-plans__grid > div", ".a-plans__grid"],
      [".a-trust__grid > div", ".a-trust__grid"],
    ].forEach(([items, trigger]) => {
      if (!document.querySelector(trigger)) return;
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "all",
          scrollTrigger: { trigger, start: "top 84%", once: true },
        },
      );
    });
  }

  document.querySelectorAll('#analyticsNav a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      const collapse = document.getElementById("analyticsNav");
      if (collapse?.classList.contains("show") && window.bootstrap?.Collapse) {
        bootstrap.Collapse.getOrCreateInstance(collapse).hide();
      }
    });
  });

  document
    .getElementById("walkthroughForm")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = document.getElementById("walkthroughEmail");
      if (!email?.checkValidity()) return email?.reportValidity();
      const subject = encodeURIComponent(
        "Mentron Analytics concept walkthrough",
      );
      const body = encodeURIComponent(
        `Hello Mentron,\n\nI would like a walkthrough of the Analytics concept.\n\nMy email: ${email.value.trim()}\n`,
      );
      window.location.href = `mailto:hello@mentron.example?subject=${subject}&body=${body}`;
    });

  document
    .getElementById("contactInquiryForm")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const fields = new FormData(form);
      const subject = encodeURIComponent("Mentron Analytics concept inquiry");
      const body = encodeURIComponent(
        [
          "Hello Mentron,",
          "",
          `Name: ${String(fields.get("name") || "").trim()}`,
          `Email: ${String(fields.get("email") || "").trim()}`,
          `Team: ${String(fields.get("team") || "Not specified")}`,
          `Focus: ${String(fields.get("focus") || "Not specified")}`,
          "",
          "Our question:",
          String(fields.get("message") || "").trim(),
        ].join("\n"),
      );
      window.location.href = `mailto:hello@mentron.example?subject=${subject}&body=${body}`;
    });
})();
