(() => {
  "use strict";

  const page = document.querySelector(".marketing-site");
  if (!page) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const header = document.querySelector("[data-m-header]");
  const navigation = document.getElementById("marketingNav");
  const updateHeader = () =>
    header?.classList.toggle("is-scrolled", window.scrollY > 28);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const scrollProgress = document.createElement("div");
  scrollProgress.className = "m-scroll-progress";
  scrollProgress.setAttribute("aria-hidden", "true");
  document.body.prepend(scrollProgress);
  const updateScrollProgress = () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress =
      scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
  };
  updateScrollProgress();
  window.addEventListener("scroll", updateScrollProgress, { passive: true });

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const sectionLinks = [
    ...document.querySelectorAll('.m-header .nav-link[href*="#"]'),
  ];
  const observedSections = [...document.querySelectorAll("main section[id]")];
  if (currentPage === "index.html" && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        sectionLinks.forEach((link) =>
          link.classList.toggle(
            "active",
            new URL(link.href, window.location.href).hash ===
              `#${visible.target.id}`,
          ),
        );
      },
      { rootMargin: "-28% 0px -60%", threshold: [0, 0.2, 0.55] },
    );
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  if (currentPage.startsWith("service-")) {
    document
      .querySelectorAll(".m-header .nav-link")
      .forEach((link) => link.classList.remove("active"));
    document.querySelector("[data-m-nav-services]")?.classList.add("active");
  }

  if (currentPage === "creators.html") {
    document
      .querySelectorAll(".m-header .nav-link")
      .forEach((link) => link.classList.remove("active"));
    document.querySelector("[data-m-nav-creators]")?.classList.add("active");
  }

  if (currentPage === "approach.html") {
    document
      .querySelectorAll(".m-header .nav-link")
      .forEach((link) => link.classList.remove("active"));
    document.querySelector("[data-m-nav-approach]")?.classList.add("active");
  }

  if (
    currentPage === "insights.html" ||
    currentPage === "insight-details.html"
  ) {
    document
      .querySelectorAll(".m-header .nav-link")
      .forEach((link) => link.classList.remove("active"));
    document.querySelector("[data-m-nav-insights]")?.classList.add("active");
  }

  if (
    currentPage === "work.html" ||
    currentPage === "work-details.html" ||
    currentPage === "outcomes.html"
  ) {
    document
      .querySelectorAll(".m-header .nav-link")
      .forEach((link) => link.classList.remove("active"));
    document.querySelector("[data-m-nav-work]")?.classList.add("active");
  }

  navigation?.querySelectorAll('a[href*="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (
        link.matches('[data-bs-toggle="dropdown"]') ||
        window.innerWidth >= 992 ||
        !window.bootstrap
      )
        return;
      window.bootstrap.Collapse.getInstance(navigation)?.hide();
    });
  });

  const services = [
    {
      number: "01",
      title: "Know what to say, where to show up and why it matters.",
      copy: "Turn audience behaviour, cultural signals and commercial goals into a practical channel plan your team can act on.",
      tags: ["Audience research", "Channel playbooks", "Measurement map"],
      badge: "#AudienceSignals",
      image: "../assets/images/marketing-home/strategy-studio.png",
      alt: "Creative strategy team arranging campaign ideas on a studio wall",
      url: "service-social-strategy.html",
    },
    {
      number: "02",
      title: "One strong idea, shaped into a repeatable content rhythm.",
      copy: "Move from concept to shoot to edit with formats designed for how each channel is actually watched.",
      tags: ["Creative platform", "Social production", "Content systems"],
      badge: "#MadeForMotion",
      image: "../assets/images/marketing-home/social-feed-grid.png",
      alt: "Four social campaign scenes featuring products and creators",
      url: "service-content-studio.html",
    },
    {
      number: "03",
      title: "Find the human voice that makes the brand feel believable.",
      copy: "Match creators by audience truth, creative instinct and values—then give them a brief with room to be useful.",
      tags: ["Creator casting", "UGC programmes", "Partnership care"],
      badge: "#RightVoice",
      image: "../assets/images/marketing-home/campaign-grid.png",
      alt: "Lifestyle campaign scenes with creators, beauty and travel",
      url: "service-creators-ugc.html",
    },
    {
      number: "04",
      title: "Use paid media to learn faster, not just spend faster.",
      copy: "Test hooks, audiences and formats in a shared creative loop that keeps performance and brand quality connected.",
      tags: ["Creative testing", "Media planning", "Optimisation"],
      badge: "#LearnInMarket",
      image: "../assets/images/marketing-home/social-feed-grid.png",
      alt: "Colourful social content concept grid",
      url: "service-paid-social.html",
    },
    {
      number: "05",
      title: "Turn discovery into a buying journey that still feels social.",
      copy: "Build creator-led product stories, shoppable formats and landing experiences around how people decide in the feed.",
      tags: ["Social storefronts", "Live concepts", "Conversion journeys"],
      badge: "#ShopTheStory",
      image: "../assets/images/marketing-home/campaign-grid.png",
      alt: "Campaign imagery for drinks, skincare, finance and travel",
      url: "service-social-commerce.html",
    },
    {
      number: "06",
      title: "Make every reply part of the brand experience.",
      copy: "Plan the voice, response patterns and escalation routes that turn daily conversation into useful audience intelligence.",
      tags: ["Community voice", "Response playbooks", "Signal reporting"],
      badge: "#InTheComments",
      image: "../assets/images/marketing-home/strategy-studio.png",
      alt: "Marketing team reviewing colourful audience and campaign signals",
      url: "service-community.html",
    },
  ];

  const serviceButtons = [...document.querySelectorAll("[data-m-service]")];
  const serviceStage = document.querySelector("[data-m-service-stage]");
  const serviceImage = document.querySelector("[data-m-service-image]");
  const serviceNumber = document.querySelector("[data-m-service-number]");
  const serviceTitle = document.querySelector("[data-m-service-title]");
  const serviceCopy = document.querySelector("[data-m-service-copy]");
  const serviceTags = document.querySelector("[data-m-service-tags]");
  const serviceBadge = document.querySelector("[data-m-service-badge]");
  const serviceLink = document.querySelector("[data-m-service-link]");

  const showService = (index) => {
    const service = services[index];
    if (!service || !serviceStage) return;
    serviceButtons.forEach((button, buttonIndex) => {
      const active = buttonIndex === index;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    serviceStage.classList.add("is-changing");
    window.setTimeout(
      () => {
        if (serviceImage) {
          serviceImage.src = service.image;
          serviceImage.alt = service.alt;
        }
        if (serviceNumber) serviceNumber.textContent = service.number;
        if (serviceTitle) serviceTitle.textContent = service.title;
        if (serviceCopy) serviceCopy.textContent = service.copy;
        if (serviceBadge) serviceBadge.textContent = service.badge;
        if (serviceLink) serviceLink.href = service.url;
        if (serviceTags)
          serviceTags.innerHTML = service.tags
            .map((tag) => `<span>${tag}</span>`)
            .join("");
        serviceStage.classList.remove("is-changing");
        if (window.gsap && !reducedMotion) {
          window.gsap.from(
            [serviceImage, serviceTitle, serviceCopy, serviceTags],
            {
              y: 18,
              opacity: 0,
              duration: 0.48,
              stagger: 0.06,
              ease: "power2.out",
            },
          );
        }
        window.ScrollTrigger?.refresh();
      },
      reducedMotion ? 0 : 220,
    );
  };

  serviceButtons.forEach((button, index) => {
    button.addEventListener("click", () => showService(index));
    button.addEventListener("keydown", (event) => {
      if (
        !["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)
      )
        return;
      event.preventDefault();
      const direction = ["ArrowDown", "ArrowRight"].includes(event.key)
        ? 1
        : -1;
      const nextIndex =
        (index + direction + serviceButtons.length) % serviceButtons.length;
      showService(nextIndex);
      serviceButtons[nextIndex].focus();
    });
  });

  const processCards = [...document.querySelectorAll("[data-m-process-card]")];
  const activateProcessCard = (index) =>
    processCards.forEach((card, cardIndex) => {
      const active = cardIndex === index;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-pressed", String(active));
    });
  processCards.forEach((card, index) => {
    card.addEventListener("click", () => activateProcessCard(index));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateProcessCard(index);
      }
      if (
        !["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)
      )
        return;
      event.preventDefault();
      const direction = ["ArrowRight", "ArrowDown"].includes(event.key)
        ? 1
        : -1;
      const nextIndex =
        (index + direction + processCards.length) % processCards.length;
      activateProcessCard(nextIndex);
      processCards[nextIndex].focus();
    });
  });

  if (window.Swiper && document.querySelector("[data-m-creator-slider]")) {
    new window.Swiper("[data-m-creator-slider]", {
      slidesPerView: "auto",
      spaceBetween: 16,
      speed: 850,
      loop: true,
      grabCursor: true,
      autoplay: reducedMotion
        ? false
        : { delay: 2600, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: ".m-creator-pagination", type: "progressbar" },
      navigation: { nextEl: ".m-creator-next", prevEl: ".m-creator-prev" },
      keyboard: { enabled: true },
    });
  }

  document
    .querySelector("[data-m-newsletter]")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = event.currentTarget.querySelector(
        "[data-m-newsletter-status]",
      );
      if (status)
        status.textContent = "Thanks — this demo form is ready to connect.";
      event.currentTarget.reset();
    });

  document
    .getElementById("searchModal")
    ?.addEventListener("shown.bs.modal", () => {
      document.getElementById("siteSearch")?.focus();
    });

  const creatorFilterButtons = [
    ...document.querySelectorAll("[data-creator-filter]"),
  ];
  const creatorProfiles = [
    ...document.querySelectorAll("[data-creator-profile]"),
  ];
  const creatorEmpty = document.querySelector("[data-creator-empty]");
  creatorFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.creatorFilter;
      creatorFilterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let visibleCount = 0;
      creatorProfiles.forEach((profile) => {
        const visible =
          filter === "all" || profile.dataset.creatorProfile === filter;
        profile.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      if (creatorEmpty) creatorEmpty.hidden = visibleCount > 0;
      if (window.gsap && !reducedMotion) {
        window.gsap.from(
          creatorProfiles.filter((profile) => !profile.hidden),
          {
            y: 20,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: "power2.out",
          },
        );
      }
      window.ScrollTrigger?.refresh();
    });
  });

  const workFilterButtons = [
    ...document.querySelectorAll("[data-work-filter]"),
  ];
  const workCards = [...document.querySelectorAll("[data-work-card]")];
  const workEmpty = document.querySelector("[data-work-empty]");
  workFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.workFilter;
      workFilterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      let visibleCount = 0;
      workCards.forEach((card) => {
        const categories = (card.dataset.workCard || "").split(" ");
        const visible = filter === "all" || categories.includes(filter);
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      if (workEmpty) workEmpty.hidden = visibleCount > 0;
      if (window.gsap && !reducedMotion) {
        window.gsap.from(
          workCards.filter((card) => !card.hidden),
          {
            y: 24,
            opacity: 0,
            duration: 0.48,
            stagger: 0.07,
            ease: "power2.out",
          },
        );
      }
      window.ScrollTrigger?.refresh();
    });
  });

  document
    .querySelectorAll('.m-outcomes-model__nav [data-bs-toggle="pill"]')
    .forEach((button) => {
      button.addEventListener("shown.bs.tab", (event) => {
        const target = document.querySelector(
          event.target.getAttribute("data-bs-target"),
        );
        if (!target || !window.gsap || reducedMotion) return;
        window.gsap.from(target.children, {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "all",
        });
      });
    });

  const insightFilterButtons = [
    ...document.querySelectorAll("[data-insight-filter]"),
  ];
  const insightCards = [...document.querySelectorAll("[data-insight-card]")];
  const insightEmpty = document.querySelector("[data-insight-empty]");
  insightFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.insightFilter;
      let visibleCount = 0;
      insightFilterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      insightCards.forEach((card) => {
        const visible =
          filter === "all" ||
          card.dataset.insightCard.split(" ").includes(filter);
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      if (insightEmpty) insightEmpty.hidden = visibleCount > 0;
      if (window.gsap && !reducedMotion)
        window.gsap.from(
          insightCards.filter((card) => !card.hidden),
          {
            y: 22,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: "power2.out",
          },
        );
      window.ScrollTrigger?.refresh();
    });
  });

  const insightStories = {
    hooks: {
      title: "The three-second rule is not about speed",
      before: "The three-second rule is ",
      highlight: "not about speed.",
      category: "Content · Opening frames",
      minutes: 4,
      summary:
        "The strongest opening frames help someone understand what they are watching and why it matters.",
      image: "m-source-feed m-crop-2",
      idea: "Give the first frame a clear job.",
      lead: "A short-form opening has very little time to orient a viewer. That does not mean every edit must be louder or faster. A useful hook makes the subject, tension and reason to stay clear at once.",
      sections: [
        [
          "Orientation first",
          "Make the subject legible",
          "A close-up, a direct question or a recognisable situation can tell viewers what they have found. Visual energy works best once the audience understands the promise.",
          "Try writing the answer a viewer should expect before planning the opening shot.",
        ],
        [
          "Choose a tension",
          "Show what is at stake",
          "The first moment should reveal a problem, useful comparison or surprising contrast. A vague tease asks for attention without giving people a reason to offer it.",
          "Build the opening around one audience question rather than a list of selling points.",
        ],
        [
          "Match the format",
          "Let the platform shape the first frame",
          "A demonstration, creator story and product comparison each need a different kind of opening. Keep the brand recognisable while allowing the format to feel native.",
          "Test an opening that shows the outcome and another that names the question.",
        ],
        [
          "Read retention",
          "Learn which promise held",
          "Look at the moment people leave, then compare it with the expectation set by the hook. The useful finding may be in the promise, the pacing or the proof that followed.",
          "Use the finding to rewrite the next opening, not simply to shorten the film.",
        ],
      ],
      takeaways: [
        "Write the viewer promise before the first shot.",
        "Give each opening one specific question or tension.",
        "Judge the hook by what happens after the first seconds.",
      ],
    },
    briefs: {
      title: "What better briefs ask creators",
      before: "What better briefs ",
      highlight: "ask creators.",
      category: "Creators · Better partnerships",
      minutes: 7,
      summary:
        "A useful creator brief protects the audience relationship while making the brand's job clear.",
      image: "m-source-strategy",
      idea: "Brief the job, leave room for the voice.",
      lead: "Creators bring an existing relationship with their audience. A strong brief gives that relationship enough room to work while clearly naming the brand's goal, product truth and practical boundaries.",
      sections: [
        [
          "Start with purpose",
          "Describe the change you need",
          "A request for three videos says little about the job. Explain what the audience should understand, feel or do differently after seeing the work.",
          "Name the intended audience decision before specifying deliverables.",
        ],
        [
          "Share useful context",
          "Give creators the truth behind the product",
          "The most valuable context includes real use cases, customer questions and claims that can be demonstrated. A polished brand manifesto alone rarely gives a creator enough to make something specific.",
          "Offer proof points and access to the product rather than a script to repeat.",
        ],
        [
          "Make room",
          "Protect the creator's judgment",
          "Creators know how to pace a story and speak to their communities. Agree on the non-negotiables, then leave space for their language, setting and point of view.",
          "Review concepts against the audience job, not personal taste.",
        ],
        [
          "Work together",
          "Set a clear feedback rhythm",
          "The partnership needs agreed usage, review windows and a route for questions. Clear decisions reduce late revisions and help the creative stay recognisable to the creator's audience.",
          "Keep feedback consolidated and explain the reason behind changes.",
        ],
      ],
      takeaways: [
        "Brief the audience job before listing assets.",
        "Share product truth a creator can show.",
        "Agree boundaries and feedback timing early.",
      ],
    },
    testing: {
      title: "Creative testing needs a sharper question",
      before: "Creative testing needs ",
      highlight: "a sharper question.",
      category: "Paid social · Creative learning",
      minutes: 5,
      summary:
        "A good creative test isolates a useful decision instead of changing everything at once.",
      image: "m-source-campaign m-crop-2",
      idea: "Test a decision, not a pile of assets.",
      lead: "More variants do not automatically create more learning. A test becomes useful when the team can say what changed, why it might matter and what they will do with the result.",
      sections: [
        [
          "Frame the question",
          "Choose the decision in advance",
          "Decide whether you are testing a hook, a proof point, a creator voice or a format. Each asks a different question and deserves its own success signal.",
          "Write down what each possible outcome would change.",
        ],
        [
          "Keep a control",
          "Change one meaningful variable",
          "When every detail changes, a stronger result is hard to interpret. Keep enough of the original creative stable to know which hypothesis earned a second look.",
          "Compare ideas within a consistent audience and delivery window.",
        ],
        [
          "Read the whole path",
          "Look beyond the winning click",
          "A hook may attract attention without helping people understand the product. Read viewing behaviour, response quality and downstream action together.",
          "Check whether the result fits the campaign's actual job.",
        ],
        [
          "Carry learning forward",
          "Turn the result into a new brief",
          "A test is complete when the finding changes a future creative choice. Record the context, the result and the next question while the team still remembers why it mattered.",
          "Use the answer to make fewer, sharper variants next time.",
        ],
      ],
      takeaways: [
        "State the decision before running the test.",
        "Change one meaningful variable at a time.",
        "Carry the result into the next creative brief.",
      ],
    },
    commerce: {
      title: "Make product proof feel native to the feed",
      before: "Make product proof feel ",
      highlight: "native to the feed.",
      category: "Commerce · Product discovery",
      minutes: 8,
      summary:
        "Demonstration works best when it answers a real audience question in a familiar format.",
      image: "m-source-campaign m-crop-1",
      idea: "Show the answer inside the moment.",
      lead: "A product claim becomes easier to judge when someone can see it in use. Social commerce content has the chance to make that proof feel immediate, practical and connected to a real buying question.",
      sections: [
        [
          "Find the barrier",
          "Start with what is uncertain",
          "People often need to understand fit, texture, scale, setup or outcome before they are ready to act. Those questions are stronger creative starting points than a broad promise.",
          "Choose one purchase barrier for each demonstration.",
        ],
        [
          "Show the use",
          "Let the product do the explaining",
          "A clear sequence of use can make abstract benefits concrete. Keep enough context in frame that a viewer can evaluate what happened and imagine it in their own routine.",
          "Show the product before, during and after the relevant moment.",
        ],
        [
          "Keep it credible",
          "Make proof easy to assess",
          "Creator familiarity, honest limitations and everyday settings can make a demonstration more believable. The audience should be able to see the evidence without decoding an elaborate production trick.",
          "Use specific claims that the format can actually support.",
        ],
        [
          "Connect the action",
          "Make the next step natural",
          "The path from demonstration to product information should be short and clear. A useful call to action tells people where to confirm details, compare choices or purchase.",
          "Align the landing experience with the question answered in the content.",
        ],
      ],
      takeaways: [
        "Pick one buyer uncertainty per format.",
        "Show the product in the context that matters.",
        "Keep the next step aligned with the demonstrated proof.",
      ],
    },
    community: {
      title: "The comments are part of the creative brief",
      before: "The comments are part of ",
      highlight: "the creative brief.",
      category: "Community · Audience language",
      minutes: 6,
      summary:
        "Audience questions can reveal the next hook, missing proof point or format worth making.",
      image: "m-source-feed m-crop-4",
      idea: "Listen where the audience already speaks.",
      lead: "Comments are more than a response to finished content. They can show how people describe a problem, which proof they still need and what the next piece of work should answer.",
      sections: [
        [
          "Listen for patterns",
          "Look beyond the loudest reply",
          "One striking comment can inspire an idea, but repeated questions are a stronger signal. Group language by barriers, surprises, comparisons and everyday use cases.",
          "Capture the exact wording before translating it into brand language.",
        ],
        [
          "Separate roles",
          "Know when to reply and when to create",
          "Some questions need a quick answer from the community team. Others reveal a gap that deserves a demonstration, creator story or clearer product page.",
          "Route recurring questions into the content plan.",
        ],
        [
          "Close the loop",
          "Show that the team heard the audience",
          "A follow-up piece can answer a question in public and give future viewers a useful reference. That makes the brand's listening visible without turning every comment into a campaign.",
          "Credit the audience question while protecting individual privacy.",
        ],
        [
          "Measure usefulness",
          "Watch what the answer unlocks",
          "See whether the new content reduces confusion, invites more specific questions or helps people take a next step. These signals may matter more than raw comment volume.",
          "Bring the learning back to strategy, production and service teams.",
        ],
      ],
      takeaways: [
        "Cluster repeated questions from the audience.",
        "Route each question to the right response format.",
        "Measure whether the answer helped people move forward.",
      ],
    },
  };

  const insightKey = new URLSearchParams(window.location.search).get("story");
  const selectedInsight = Object.prototype.hasOwnProperty.call(
    insightStories,
    insightKey,
  )
    ? insightStories[insightKey]
    : null;
  if (selectedInsight && currentPage === "insight-details.html") {
    document.body.classList.add("is-variant");
    const detailHero = document.querySelector(".m-insight-detail-hero");
    const detailProse = document.querySelector(".m-insight-detail-prose");
    document.title = `${selectedInsight.title} | Mentron Social`;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", selectedInsight.summary);
    detailHero
      ?.querySelector(".m-kicker")
      ?.replaceChildren(document.createTextNode(selectedInsight.category));
    const heading = detailHero?.querySelector("h1");
    if (heading) {
      const mark = document.createElement("mark");
      mark.textContent = selectedInsight.highlight;
      heading.replaceChildren(
        document.createTextNode(selectedInsight.before),
        mark,
      );
    }
    const summary = detailHero?.querySelector(".col-xl-4 > p");
    if (summary) summary.textContent = selectedInsight.summary;
    const readTime = detailHero?.querySelector(
      ".m-insight-detail-hero__meta span:first-child",
    );
    if (readTime)
      readTime.innerHTML = `<i class="ri-time-line"></i>${selectedInsight.minutes} min read`;
    const tags = detailHero?.querySelectorAll(
      ".m-insight-detail-hero__topics span",
    );
    if (tags)
      [
        selectedInsight.category.split(" · ")[0],
        "Editorial demo",
        "Social thinking",
      ].forEach((label, index) => {
        if (tags[index]) tags[index].textContent = label;
      });
    const coverImage = document.querySelector(
      ".m-insight-detail-cover__media > .m-crop",
    );
    if (coverImage) coverImage.className = `m-crop ${selectedInsight.image}`;
    const coverIdea = document.querySelector(
      ".m-insight-detail-cover__media > div strong",
    );
    if (coverIdea) coverIdea.textContent = selectedInsight.idea;
    const lead = detailProse?.querySelector(".m-insight-detail-prose__lead");
    if (lead) lead.textContent = selectedInsight.lead;
    const sections = detailProse?.querySelectorAll("section[id]") || [];
    const navLinks = document.querySelectorAll(
      '.m-insight-detail-tools nav a[href^="#"]',
    );
    selectedInsight.sections.forEach(
      ([label, title, body, takeaway], index) => {
        const section = sections[index];
        if (!section) return;
        const eyebrow = document.createElement("span");
        eyebrow.textContent = `${String(index + 1).padStart(2, "0")} · ${label}`;
        const titleElement = document.createElement("h2");
        titleElement.textContent = title;
        const paragraph = document.createElement("p");
        paragraph.textContent = body;
        const note = document.createElement("div");
        note.className = "m-insight-detail-section-note";
        note.textContent = takeaway;
        section.replaceChildren(eyebrow, titleElement, paragraph, note);
        if (navLinks[index])
          navLinks[index].textContent =
            `${String(index + 1).padStart(2, "0")} · ${label}`;
      },
    );
    document
      .querySelectorAll(".m-insight-detail-takeaways__list article p")
      .forEach((item, index) => {
        item.textContent = selectedInsight.takeaways[index];
      });
    const related = document.querySelectorAll(
      ".m-insight-detail-related__grid > a",
    );
    const relatedStory =
      selectedInsight === insightStories.hooks ? "commerce" : "hooks";
    if (related[0])
      related[0].href = `insight-details.html?story=${relatedStory}`;
    if (relatedStory === "commerce" && related[0]) {
      related[0].querySelector("h3").textContent =
        insightStories.commerce.title;
      related[0].querySelector("span").textContent = "Commerce · 8 min";
      related[0].querySelector(".m-crop").className =
        `m-crop ${insightStories.commerce.image}`;
    }
    if (related[1] && selectedInsight === insightStories.briefs) {
      related[1].href = "insight-details.html";
      related[1].querySelector("h3").textContent =
        "Social search is the new homepage";
      related[1].querySelector("span").textContent = "Strategy · 6 min";
      related[1].querySelector(".m-crop").className =
        "m-crop m-source-feed m-crop-3";
    }
  }

  const shareLinks = document.querySelectorAll(".m-insight-detail-share a");
  if (shareLinks.length === 2) {
    const shareUrl = encodeURIComponent(window.location.href);
    shareLinks[0].href = `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`;
    shareLinks[1].href = `https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURIComponent(document.title)}`;
    shareLinks.forEach((link) => {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });
  }

  document
    .querySelector("[data-m-copy-link]")
    ?.addEventListener("click", async () => {
      const status = document.querySelector("[data-m-copy-status]");
      try {
        await navigator.clipboard.writeText(window.location.href);
        if (status) status.textContent = "Link copied";
      } catch {
        if (status) status.textContent = "Copy unavailable";
      }
    });

  const detailSections = [
    ...document.querySelectorAll(".m-insight-detail-prose section[id]"),
  ];
  const detailLinks = [
    ...document.querySelectorAll('.m-insight-detail-tools nav a[href^="#"]'),
  ];
  if (detailSections.length && "IntersectionObserver" in window) {
    const detailObserver = new IntersectionObserver(
      (entries) => {
        const active = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!active) return;
        detailLinks.forEach((link) =>
          link.classList.toggle(
            "is-active",
            link.hash === `#${active.target.id}`,
          ),
        );
      },
      { rootMargin: "-25% 0px -62%", threshold: [0, 0.25, 0.6] },
    );
    detailSections.forEach((section) => detailObserver.observe(section));
  }

  if (!window.gsap || reducedMotion) {
    document.querySelectorAll("[data-m-count]").forEach((element) => {
      const value = Number(element.dataset.mCount || 0);
      element.textContent =
        value >= 1e9
          ? `${(value / 1e9).toFixed(1)}B`
          : value >= 1000
            ? `${Math.round(value / 1000)}K+`
            : value === 58
              ? "5.8x"
              : String(value);
    });
    return;
  }

  const { gsap } = window;
  gsap.registerPlugin(window.ScrollTrigger);

  if (document.querySelector(".m-service-detail-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".m-service-detail-hero .m-kicker", {
        y: 22,
        opacity: 0,
        duration: 0.5,
      })
      .from(
        ".m-service-detail-hero h1",
        { y: 55, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 0.9 },
        "-=.22",
      )
      .from(
        [
          ".m-service-detail-hero .col-xl-7 > p",
          ".m-service-detail-hero__actions",
        ],
        { y: 26, opacity: 0, duration: 0.62, stagger: 0.1 },
        "-=.5",
      )
      .from(
        ".m-service-detail-hero__visual",
        { x: 44, opacity: 0, scale: 0.96, duration: 0.82 },
        "-=.72",
      )
      .from(
        [".m-service-detail-hero__tag", ".m-service-detail-hero__note"],
        { scale: 0.75, opacity: 0, duration: 0.42, stagger: 0.1 },
        "-=.28",
      );
  } else if (document.querySelector(".m-insights-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".m-insights-hero .m-kicker", { y: 20, opacity: 0, duration: 0.5 })
      .from(
        ".m-insights-hero h1",
        { y: 65, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1 },
        "-=.2",
      )
      .from(
        [".m-insights-hero .col-xl-7 > p", ".m-insights-hero__actions"],
        { y: 28, opacity: 0, duration: 0.62, stagger: 0.1 },
        "-=.55",
      )
      .from(
        ".m-insights-hero__feature",
        { x: 42, opacity: 0, scale: 0.96, duration: 0.82 },
        "-=.72",
      )
      .from(
        [".m-insights-hero__eyebrow", ".m-insights-hero__feature-copy"],
        { y: 18, opacity: 0, duration: 0.45, stagger: 0.08 },
        "-=.4",
      );
  } else if (document.querySelector(".m-insight-detail-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".m-insight-detail-hero__back", {
        x: -18,
        opacity: 0,
        duration: 0.45,
      })
      .from(
        ".m-insight-detail-hero .m-kicker",
        { y: 18, opacity: 0, duration: 0.45 },
        "-=.2",
      )
      .from(
        ".m-insight-detail-hero h1",
        { y: 65, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1 },
        "-=.2",
      )
      .from(
        [".m-insight-detail-hero .col-xl-4", ".m-insight-detail-hero__author"],
        { y: 25, opacity: 0, duration: 0.62, stagger: 0.1 },
        "-=.5",
      );
  } else if (document.querySelector(".m-approach-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".m-approach-hero .m-kicker", { y: 20, opacity: 0, duration: 0.5 })
      .from(
        ".m-approach-hero h1",
        { y: 65, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1 },
        "-=.2",
      )
      .from(
        [
          ".m-approach-hero .col-xl-7 > p",
          ".m-approach-hero__actions",
          ".m-approach-hero__proof",
        ],
        { y: 28, opacity: 0, duration: 0.62, stagger: 0.1 },
        "-=.55",
      )
      .from(
        ".m-approach-hero__system",
        { x: 42, opacity: 0, scale: 0.96, duration: 0.82 },
        "-=.72",
      )
      .from(
        ".m-approach-hero__core",
        { scale: 0.55, opacity: 0, duration: 0.5 },
        "-=.4",
      )
      .from(
        ".m-approach-hero__node",
        { scale: 0.65, opacity: 0, duration: 0.42, stagger: 0.08 },
        "-=.35",
      );
  } else if (document.querySelector(".m-creator-page-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".m-creator-page-hero .m-kicker", {
        y: 20,
        opacity: 0,
        duration: 0.5,
      })
      .from(
        ".m-creator-page-hero h1",
        { y: 65, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1 },
        "-=.2",
      )
      .from(
        [
          ".m-creator-page-hero .col-xl-6 > p",
          ".m-creator-page-hero__actions",
          ".m-creator-page-hero__proof",
        ],
        { y: 30, opacity: 0, duration: 0.65, stagger: 0.1 },
        "-=.55",
      )
      .from(
        ".m-creator-page-hero__story",
        { y: 35, opacity: 0, scale: 0.94, duration: 0.72, stagger: 0.1 },
        "-=.68",
      )
      .from(
        [".m-creator-page-hero__signal", ".m-creator-page-hero__note"],
        { scale: 0.78, opacity: 0, duration: 0.45, stagger: 0.1 },
        "-=.35",
      );
  } else if (document.querySelector(".m-outcomes-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".m-outcomes-hero .m-kicker", { y: 20, opacity: 0, duration: 0.5 })
      .from(
        ".m-outcomes-hero h1",
        { y: 65, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1 },
        "-=.2",
      )
      .from(
        [
          ".m-outcomes-hero .col-xl-7 > p",
          ".m-outcomes-hero__actions",
          ".m-outcomes-hero .m-work-disclaimer",
        ],
        { y: 28, opacity: 0, duration: 0.62, stagger: 0.1 },
        "-=.55",
      )
      .from(
        ".m-outcomes-hero__board",
        { x: 42, opacity: 0, scale: 0.96, duration: 0.82 },
        "-=.72",
      )
      .from(
        ".m-outcomes-hero__bars i",
        { scaleY: 0, duration: 0.7, stagger: 0.035, transformOrigin: "bottom" },
        "-=.4",
      )
      .from(
        [".m-outcomes-hero__peak", ".m-outcomes-hero__metrics article"],
        { y: 16, opacity: 0, duration: 0.45, stagger: 0.055 },
        "-=.55",
      );
  } else if (document.querySelector(".m-work-page-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".m-work-page-hero .m-kicker", { y: 20, opacity: 0, duration: 0.5 })
      .from(
        ".m-work-page-hero h1",
        { y: 65, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1 },
        "-=.2",
      )
      .from(
        [
          ".m-work-page-hero .col-xl-7 > p",
          ".m-work-page-hero__actions",
          ".m-work-disclaimer",
        ],
        { y: 28, opacity: 0, duration: 0.62, stagger: 0.1 },
        "-=.55",
      )
      .from(
        ".m-work-page-hero__visual",
        { x: 42, opacity: 0, scale: 0.96, duration: 0.82 },
        "-=.7",
      )
      .from(
        [
          ".m-work-page-hero__badge",
          ".m-work-page-hero__signal",
          ".m-work-page-hero__tags",
        ],
        { scale: 0.78, opacity: 0, duration: 0.45, stagger: 0.08 },
        "-=.35",
      );
  } else if (document.querySelector(".m-work-detail-hero")) {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".m-work-detail-hero__back", { x: -18, opacity: 0, duration: 0.45 })
      .from(
        ".m-work-detail-hero .m-kicker",
        { y: 18, opacity: 0, duration: 0.45 },
        "-=.2",
      )
      .from(
        ".m-work-detail-hero h1",
        { y: 70, opacity: 0, clipPath: "inset(0 0 100% 0)", duration: 1 },
        "-=.2",
      )
      .from(
        [".m-work-detail-hero .col-xl-4 > p", ".m-work-detail-hero__meta"],
        { y: 28, opacity: 0, duration: 0.62, stagger: 0.1 },
        "-=.55",
      );
  } else {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".m-hero h1", {
        y: 72,
        opacity: 0,
        clipPath: "inset(0 0 100% 0)",
        duration: 1.05,
      })
      .from(
        "[data-m-hero]:not(h1)",
        { y: 44, opacity: 0, duration: 0.85, stagger: 0.12 },
        "-=.65",
      )
      .from(
        ".m-feed__card",
        { y: 36, opacity: 0, scale: 0.94, duration: 0.75, stagger: 0.1 },
        "-=.55",
      )
      .from(
        [".m-feed__comment", ".m-feed__result"],
        { scale: 0.6, opacity: 0, duration: 0.6, stagger: 0.12 },
        "-=.35",
      );
  }

  const feedMotion = gsap
    .timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } })
    .to(".m-feed__card--two", { y: -9, rotation: 0.8, duration: 2.2 }, 0)
    .to(".m-feed__card--three", { y: 8, rotation: -0.6, duration: 2.5 }, 0)
    .to(".m-feed__comment", { y: -7, rotation: -2, duration: 1.9 }, 0)
    .to(".m-feed__result", { y: 6, rotation: -3, duration: 2.3 }, 0);

  document
    .querySelector("[data-m-feed-toggle]")
    ?.addEventListener("click", (event) => {
      const feed = document.querySelector("[data-m-feed]");
      const paused = feed?.classList.toggle("is-paused");
      paused ? feedMotion.pause() : feedMotion.resume();
      event.currentTarget.innerHTML = paused
        ? '<i class="ri-play-fill"></i>'
        : '<i class="ri-pause-fill"></i>';
      event.currentTarget.setAttribute(
        "aria-label",
        paused ? "Resume hero motion" : "Pause hero motion",
      );
    });

  gsap.utils.toArray("[data-m-reveal]:not(h2)").forEach((element) => {
    if (element.closest(".m-process__steps")) return;
    gsap.from(element, {
      y: 42,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 88%", once: true },
    });
  });

  gsap.utils
    .toArray(".m-section-head h2,.m-process h2,.m-comments h2,.m-contact h2")
    .forEach((heading) => {
      gsap.from(heading, {
        y: 70,
        opacity: 0,
        clipPath: "inset(0 0 100% 0)",
        duration: 1,
        ease: "power4.out",
        scrollTrigger: { trigger: heading, start: "top 88%", once: true },
      });
    });

  gsap.to(".m-brand-strip span", {
    y: -7,
    duration: 1.25,
    repeat: -1,
    yoyo: true,
    stagger: { each: 0.16, from: "center" },
    ease: "sine.inOut",
  });
  gsap.to(".m-inline-crop", {
    y: -9,
    rotation: 8,
    duration: 1.6,
    repeat: -1,
    yoyo: true,
    stagger: 0.3,
    ease: "sine.inOut",
  });

  gsap.from("[data-m-split]", {
    opacity: 0.25,
    duration: 1.2,
    scrollTrigger: {
      trigger: "[data-m-split]",
      start: "top 78%",
      end: "bottom 45%",
      scrub: 0.6,
    },
  });

  gsap.to(".m-process__steps", {
    "--flow": 1,
    duration: 1.5,
    ease: "power2.inOut",
    scrollTrigger: {
      trigger: ".m-process__steps",
      start: "top 82%",
      once: true,
    },
  });
  gsap.from(".m-process__steps article", {
    y: 45,
    opacity: 0,
    duration: 0.75,
    stagger: 0.14,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".m-process__steps",
      start: "top 85%",
      once: true,
    },
  });

  gsap.utils.toArray("[data-m-case]").forEach((card, index) => {
    gsap.from(card, {
      y: 70 + index * 8,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 88%", once: true },
    });
  });

  document.querySelectorAll("[data-m-count]").forEach((element) => {
    const target = Number(element.dataset.mCount || 0);
    const state = { value: 0 };
    gsap.to(state, {
      value: target,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: { trigger: element, start: "top 90%", once: true },
      onUpdate: () => {
        const value = state.value;
        element.textContent =
          target >= 1e9
            ? `${(value / 1e9).toFixed(1)}B`
            : target >= 1000
              ? `${Math.round(value / 1000)}K+`
              : target === 58
                ? `${(value / 10).toFixed(1)}x`
                : String(Math.round(value));
      },
    });
  });

  gsap.to(".m-contact__note", {
    y: -12,
    rotation: -2,
    ease: "none",
    scrollTrigger: {
      trigger: ".m-contact",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
  gsap.to(".m-contact__like", {
    y: 14,
    rotation: 2,
    ease: "none",
    scrollTrigger: {
      trigger: ".m-contact",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const creatorBoard = document.querySelector("[data-m-creator-board]");
    creatorBoard?.addEventListener("pointermove", (event) => {
      const bounds = creatorBoard.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      gsap.to(creatorBoard.querySelectorAll(".m-creator-page-hero__story"), {
        x: x * 6,
        y: y * 6,
        duration: 0.5,
        stagger: 0.035,
        ease: "power2.out",
      });
    });
    creatorBoard?.addEventListener("pointerleave", () => {
      gsap.to(creatorBoard.querySelectorAll(".m-creator-page-hero__story"), {
        x: 0,
        y: 0,
        duration: 0.65,
        stagger: 0.035,
        ease: "power3.out",
      });
    });

    const workVisual = document.querySelector("[data-m-work-visual]");
    workVisual?.addEventListener("pointermove", (event) => {
      const bounds = workVisual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      gsap.to(
        workVisual.querySelectorAll(".m-work-page-hero__mosaic .m-crop"),
        {
          xPercent: x * 1.2,
          yPercent: y * 1.2,
          scale: 1.015,
          duration: 0.45,
          stagger: 0.025,
          ease: "power2.out",
        },
      );
    });
    workVisual?.addEventListener("pointerleave", () => {
      gsap.to(
        workVisual.querySelectorAll(".m-work-page-hero__mosaic .m-crop"),
        {
          xPercent: 0,
          yPercent: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.025,
          ease: "power3.out",
        },
      );
    });

    const serviceVisual = document.querySelector(
      ".m-service-detail-hero__visual",
    );
    const serviceVisualImage = serviceVisual?.querySelector(
      ".m-service-detail-hero__image",
    );
    serviceVisual?.addEventListener("pointermove", (event) => {
      const bounds = serviceVisual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      gsap.to(serviceVisualImage, {
        xPercent: x * 1.8,
        yPercent: y * 1.8,
        scale: 1.03,
        duration: 0.45,
        ease: "power2.out",
      });
    });
    serviceVisual?.addEventListener("pointerleave", () => {
      gsap.to(serviceVisualImage, {
        xPercent: 0,
        yPercent: 0,
        scale: 1,
        duration: 0.65,
        ease: "power3.out",
      });
    });

    document.querySelectorAll("[data-m-case]").forEach((card) => {
      const surface = card.querySelector("a");
      const image = card.querySelector(".m-crop");
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        surface?.style.setProperty("--pointer-x", `${x * 100}%`);
        surface?.style.setProperty("--pointer-y", `${y * 100}%`);
        if (image)
          gsap.to(image, {
            xPercent: (x - 0.5) * 1.5,
            yPercent: (y - 0.5) * 1.5,
            scale: 1.055,
            duration: 0.4,
            ease: "power2.out",
          });
      });
      card.addEventListener("pointerleave", () => {
        if (image)
          gsap.to(image, {
            xPercent: 0,
            yPercent: 0,
            scale: 1,
            duration: 0.6,
            ease: "power3.out",
          });
      });
    });

    const feed = document.querySelector("[data-m-feed]");
    feed?.addEventListener("pointermove", (event) => {
      const bounds = feed.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      gsap.to(feed, { x: x * 5, y: y * 5, duration: 0.45, ease: "power2.out" });
    });
    feed?.addEventListener("pointerleave", () =>
      gsap.to(feed, { x: 0, y: 0, duration: 0.6, ease: "power3.out" }),
    );

    document.querySelectorAll(".m-btn,.m-reel,.m-search").forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const bounds = button.getBoundingClientRect();
        gsap.to(button, {
          x: (event.clientX - bounds.left - bounds.width / 2) * 0.14,
          y: (event.clientY - bounds.top - bounds.height / 2) * 0.18,
          duration: 0.3,
          ease: "power2.out",
        });
      });
      button.addEventListener("pointerleave", () =>
        gsap.to(button, {
          x: 0,
          y: 0,
          duration: 0.55,
          ease: "elastic.out(1,.4)",
        }),
      );
    });
  }
})();
