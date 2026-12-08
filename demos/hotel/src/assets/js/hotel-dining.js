(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".dining-hero > img", {
      scale: 1.06,
      duration: 1.5,
      ease: "power2.out",
    });
    gsap.from(".dining-hero .hero-panel > *", {
      y: 18,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
    });
    document.querySelectorAll("[data-dining-reveal]").forEach((element) => {
      gsap.from(element, {
        y: 24,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 92%", once: true },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const onMenuChange = (event) => {
      const panel = document.querySelector(event.target.dataset.bsTarget);
      gsap.fromTo(
        panel.querySelectorAll("li"),
        { y: 8 },
        {
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          overwrite: true,
        },
      );
      refresh();
    };
    const tabs = document.querySelector(".dining-tabs");
    const faq = document.querySelector("#dining-faq");
    tabs.addEventListener("shown.bs.tab", onMenuChange);
    faq.addEventListener("shown.bs.collapse", refresh);
    faq.addEventListener("hidden.bs.collapse", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      tabs.removeEventListener("shown.bs.tab", onMenuChange);
      faq.removeEventListener("shown.bs.collapse", refresh);
      faq.removeEventListener("hidden.bs.collapse", refresh);
    };
  });
})();
