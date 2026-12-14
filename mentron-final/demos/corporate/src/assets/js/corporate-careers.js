(function () {
  "use strict";

  const careerPage = document.querySelector(
    ".corporate-careers, .corporate-career-detail",
  );
  if (!careerPage) return;

  const filters = document.querySelectorAll("[data-career-filter]");
  const roles = document.querySelectorAll("[data-career-role]");
  const emptyState = document.querySelector("[data-career-empty]");

  filters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const selected = filter.dataset.careerFilter;
      let visible = 0;

      filters.forEach((item) => {
        const active = item === filter;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      roles.forEach((role) => {
        const show = selected === "all" || role.dataset.careerRole === selected;
        role.hidden = !show;
        if (show) visible += 1;
      });

      if (emptyState) emptyState.hidden = visible > 0;
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    });
  });

  const roleProfiles = {
    transformation: {
      title: "Transformation Manager",
      family: "Integrated delivery",
      location: "Hybrid",
      level: "Manager",
      summary:
        "Connect executive decisions, multidisciplinary workstreams and the delivery rhythm that turns intent into owned momentum.",
    },
    finance: {
      title: "Senior Advisory Consultant",
      family: "Direction & Finance",
      location: "Hybrid",
      level: "Senior",
      summary:
        "Help leadership teams turn strategy, portfolio and performance choices into a practical operating and financial rhythm.",
    },
    people: {
      title: "Change & Organization Consultant",
      family: "Organization & Change",
      location: "Hybrid",
      level: "Consultant",
      summary:
        "Align roles, leadership routines and adoption activity so people can move with the strategy and sustain the change.",
    },
    technology: {
      title: "Technology & Data Lead",
      family: "Technology & Data",
      location: "Flexible",
      level: "Lead",
      summary:
        "Connect platform, data and responsible AI decisions to business value, delivery confidence and real adoption.",
    },
    operations: {
      title: "Operations Consultant",
      family: "Operations & Resilience",
      location: "Hybrid",
      level: "Consultant",
      summary:
        "Design operating routines that improve customer outcomes, productivity and resilience without adding unnecessary complexity.",
    },
  };

  const requestedRole =
    new URLSearchParams(window.location.search).get("role") || "transformation";
  const profile = roleProfiles[requestedRole] || roleProfiles.transformation;
  const applyText = (selector, value) =>
    document.querySelectorAll(selector).forEach((item) => {
      item.textContent = value;
    });

  if (document.querySelector(".corporate-career-detail")) {
    applyText("[data-career-title]", profile.title);
    applyText("[data-career-family]", profile.family);
    applyText("[data-career-location]", profile.location);
    applyText("[data-career-level]", profile.level);
    applyText("[data-career-summary]", profile.summary);
    document.querySelectorAll("[data-career-form-role]").forEach((input) => {
      input.value = profile.title;
    });
    document.title = `${profile.title} — Careers at Mentron`;
  }

  const form = document.querySelector("#career-application-form");
  const formStatus = document.querySelector("#career-application-status");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
      form.classList.add("was-validated");
      if (!form.checkValidity()) return;
      if (formStatus) formStatus.hidden = false;
      formStatus?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  const copyButton = document.querySelector("[data-copy-career-link]");
  const copyStatus = document.querySelector("[data-copy-career-status]");
  copyButton?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      if (copyStatus) copyStatus.textContent = "Role link copied.";
    } catch (_) {
      if (copyStatus)
        copyStatus.textContent =
          "Copy the URL from your browser to share this role.";
    }
  });
})();
