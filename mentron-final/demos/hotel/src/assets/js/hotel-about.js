(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll("[data-photo]").forEach((tab) => {
    tab.addEventListener("shown.bs.tab", () => {
      const image = document.querySelector("#day-image");
      image.src = `../assets/images/${tab.dataset.photo}`;
      image.alt = tab.dataset.alt;
      if (window.gsap && !reduced.matches) {
        gsap.fromTo(
          image,
          { opacity: 0.6 },
          { opacity: 1, duration: 0.4, overwrite: true },
        );
        gsap.fromTo(
          document.querySelector(tab.dataset.bsTarget).children,
          { y: 10 },
          { y: 0, duration: 0.45, stagger: 0.06, overwrite: true },
        );
      }
    });
  });
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".about-hero > img", {
      scale: 1.06,
      duration: 1.5,
      ease: "power2.out",
    });
    gsap.from(".hero-panel > *", {
      y: 18,
      duration: 0.85,
      stagger: 0.12,
      ease: "power3.out",
    });
    document.querySelectorAll("[data-reveal]").forEach((el) =>
      gsap.from(el, {
        y: 28,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 91%", once: true },
      }),
    );
    gsap.from(".about-story__note", {
      y: 20,
      scrollTrigger: {
        trigger: ".about-story",
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
    const refresh = () => ScrollTrigger.refresh();
    document.querySelectorAll(".accordion-collapse").forEach((el) => {
      el.addEventListener("shown.bs.collapse", refresh);
      el.addEventListener("hidden.bs.collapse", refresh);
    });
    document.fonts?.ready.then(refresh);
    addEventListener("load", refresh, { once: true });
    return () => {
      removeEventListener("load", refresh);
      document.querySelectorAll(".accordion-collapse").forEach((el) => {
        el.removeEventListener("shown.bs.collapse", refresh);
        el.removeEventListener("hidden.bs.collapse", refresh);
      });
    };
  });
})();
