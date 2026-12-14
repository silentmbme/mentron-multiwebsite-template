(() => {
  const form = document.querySelector("#experience-form");
  const result = document.querySelector("#experience-result");
  const suggestions = {
    slow: [
      "A slow morning",
      "Leave some time free to enjoy a comfortable corner and your morning coffee.",
    ],
    table: [
      "Time around the table",
      "Explore the dining spaces and discuss your preferences before a live booking.",
    ],
    city: [
      "A little discovery",
      "Keep an afternoon open for a neighbourhood walk and an unexpected favourite.",
    ],
    together: [
      "An occasion together",
      "Think about your party size and the atmosphere you would like for your gathering.",
    ],
  };
  form.addEventListener("change", () => {
    result.replaceChildren();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = [...form.querySelectorAll("input:checked")];
    result.replaceChildren();
    if (!selected.length) {
      result.textContent =
        "Choose at least one moment to build your inspiration list.";
      form.querySelector("input").focus();
      return;
    }
    const heading = document.createElement("h3");
    heading.textContent = "Your stay, imagined.";
    const list = document.createElement("ul");
    selected.forEach((input) => {
      const [title, copy] = suggestions[input.value];
      const item = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = title;
      item.append(strong, document.createTextNode(` — ${copy}`));
      list.append(item);
    });
    const link = document.createElement("a");
    link.className = "text-button";
    link.href = "rooms.html";
    link.textContent = "Find a room for your stay";
    result.append(heading, list, link);
    window.ScrollTrigger?.refresh();
  });
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".services-hero > img", {
      scale: 1.06,
      duration: 1.6,
      ease: "power2.out",
    });
    gsap.from(".hero-panel > *", {
      y: 22,
      duration: 0.85,
      stagger: 0.12,
      ease: "power3.out",
    });
    document.querySelectorAll("[data-service-reveal]").forEach((el) =>
      gsap.from(el, {
        y: 25,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      }),
    );
    const refresh = () => ScrollTrigger.refresh();
    const onTab = (event) => {
      const panel = document.querySelector(event.target.dataset.bsTarget);
      gsap.fromTo(
        panel.querySelector(".service-panel-copy").children,
        { y: 12 },
        { y: 0, duration: 0.45, stagger: 0.06, overwrite: true },
      );
      refresh();
    };
    const tabs = document.querySelectorAll(".service-tabs button");
    tabs.forEach((tab) => tab.addEventListener("shown.bs.tab", onTab));
    const answers = document.querySelectorAll(".accordion-collapse");
    answers.forEach((el) => {
      el.addEventListener("shown.bs.collapse", refresh);
      el.addEventListener("hidden.bs.collapse", refresh);
    });
    addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    return () => {
      removeEventListener("load", refresh);
      tabs.forEach((tab) => tab.removeEventListener("shown.bs.tab", onTab));
      answers.forEach((el) => {
        el.removeEventListener("shown.bs.collapse", refresh);
        el.removeEventListener("hidden.bs.collapse", refresh);
      });
    };
  });
})();
