(() => {
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const newsletter = $("[data-newsletter]");
  if (newsletter) {
    const status = $("[data-newsletter-status]");
    newsletter.querySelector("button").disabled = false;
    newsletter.addEventListener("input", () => {
      status.textContent = "";
    });
    newsletter.addEventListener("submit", (event) => {
      event.preventDefault();
      newsletter.reset();
      status.textContent = "Signup preview complete. No email was sent.";
    });
  }
  const contactForm = $("[data-contact-form]");
  if (contactForm) {
    const status = $("[data-contact-status]");
    contactForm.addEventListener("input", () => {
      status.textContent = "";
    });
    contactForm.addEventListener("change", () => {
      status.textContent = "";
    });
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = contactForm.elements.name.value.trim();
      contactForm.reset();
      status.textContent = `Thanks${name ? `, ${name}` : ""}. Your message preview is ready. No message was sent.`;
    });
  }
  const days = all("[data-day]");
  const rows = all("[data-session-day]");
  days.forEach((button) =>
    button.addEventListener("click", () => {
      const filter = button.dataset.day;
      days.forEach((day) =>
        day.setAttribute("aria-pressed", String(day === button)),
      );
      rows.forEach((row) => {
        row.hidden = filter !== "all" && row.dataset.sessionDay !== filter;
      });
      $("[data-schedule-count]").textContent =
        `${rows.filter((row) => !row.hidden).length} sessions shown.`;
      window.ScrollTrigger?.refresh();
    }),
  );

  const reviewTrack = $("#fit-review-track");
  if (reviewTrack) {
    const reviews = $("#reviews");
    const previous = $("[data-review-prev]");
    const next = $("[data-review-next]");
    const controls = $("[data-review-controls]");
    const playback = $("[data-review-playback]");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cards = [...reviewTrack.children];
    const interval = 5000;
    let nextAdvance = Date.now() + interval;
    let paused = false;
    let hovered = false;

    function delayReview() {
      nextAdvance = Date.now() + interval;
    }

    function updateReviewControls() {
      const maximum = reviewTrack.scrollWidth - reviewTrack.clientWidth;
      controls.hidden = maximum <= 1;
      previous.disabled = reviewTrack.scrollLeft <= 1;
      next.disabled = reviewTrack.scrollLeft >= maximum - 1;
      playback.hidden = motion.matches;
    }
    function scrollReview(direction) {
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      reviewTrack.scrollBy({
        left: direction * step,
        behavior: motion.matches ? "instant" : "smooth",
      });
    }
    previous.addEventListener("click", () => scrollReview(-1));
    next.addEventListener("click", () => scrollReview(1));
    playback.addEventListener("click", () => {
      paused = !paused;
      playback.setAttribute(
        "aria-label",
        paused ? "Resume automatic reviews" : "Pause automatic reviews",
      );
      playback.firstElementChild.className = paused
        ? "ri-play-line"
        : "ri-pause-line";
      delayReview();
    });
    reviews.addEventListener("pointerenter", (event) => {
      hovered = event.pointerType === "mouse";
    });
    reviews.addEventListener("pointerleave", () => {
      hovered = false;
      delayReview();
    });
    reviews.addEventListener("focusout", delayReview);
    reviewTrack.addEventListener(
      "scroll",
      () => {
        delayReview();
        updateReviewControls();
      },
      { passive: true },
    );
    motion.addEventListener("change", () => {
      delayReview();
      updateReviewControls();
    });
    window.addEventListener("resize", updateReviewControls);
    updateReviewControls();

    window.setInterval(() => {
      const { top, bottom } = reviewTrack.getBoundingClientRect();
      const visible = bottom > 0 && top < window.innerHeight;
      if (
        !visible ||
        paused ||
        hovered ||
        motion.matches ||
        controls.hidden ||
        document.hidden ||
        reviews.contains(document.activeElement)
      ) {
        delayReview();
        return;
      }
      if (Date.now() < nextAdvance) return;
      delayReview();
      if (next.disabled) reviewTrack.scrollTo({ left: 0, behavior: "smooth" });
      else scrollReview(1);
    }, 500);
  }

  const form = $("[data-class-form]");
  if (form) {
    const classes = new Map([
      [
        "strength",
        {
          title: "Strength",
          description:
            "Work through barbell and dumbbell movements with a coach who helps you find a starting load and build from there.",
          alt: "Athlete beside a barbell rack",
          sessions: ["Monday · 7:00 am", "Wednesday · 6:00 pm"],
        },
      ],
      [
        "conditioning",
        {
          title: "Conditioning",
          description:
            "Alternate coached intervals and recovery periods using equipment such as the air bike. Your coach helps you pace each round.",
          alt: "Athlete beside an air bike",
          sessions: ["Monday · 6:00 pm"],
        },
      ],
      [
        "mobility",
        {
          title: "Mobility",
          description:
            "Move through a slower session built around controlled movements and range of motion.",
          alt: "Athlete stretching on the studio floor",
          sessions: ["Wednesday · 12:15 pm", "Saturday · 10:15 am"],
        },
      ],
      [
        "team",
        {
          title: "Team training",
          description:
            "Rotate through small-group stations with shared timing and space to adjust the work to your level.",
          alt: "Two athletes training in the studio",
          sessions: ["Saturday · 9:00 am"],
        },
      ],
    ]);
    const params = new URLSearchParams(location.search);
    const requested = params.get("class");
    const id = classes.has(requested) ? requested : "strength";
    const entry = classes.get(id);
    const hero = $("[data-class-image]");
    hero.src = `../assets/images/${id}.jpg`;
    hero.alt = entry.alt;
    $("[data-class-title]").textContent = entry.title;
    $("[data-class-crumb]").textContent = entry.title;
    $("[data-class-description]").textContent = entry.description;
    document.title = `${entry.title} | Mentron Fitness`;

    const select = $("#fit-session");
    const status = $("[data-booking-status]");
    select.replaceChildren(
      ...entry.sessions.map((session) => new Option(session)),
    );
    const session = params.get("session");
    if (entry.sessions.includes(session)) select.value = session;
    select.addEventListener("change", () => {
      status.textContent = "";
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      status.textContent = `${entry.title} · ${select.value}. This is a booking preview.`;
    });
  }

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  $(".fit-faq")?.addEventListener(
    "toggle",
    () => ScrollTrigger.refresh(),
    true,
  );
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    all("[data-reveal]").forEach((group) =>
      gsap.from(group.children, {
        y: 15,
        duration: 0.62,
        stagger: 0.065,
        ease: "power2.out",
        scrollTrigger: { trigger: group, start: "top 94%", once: true },
      }),
    );
  });
})();
