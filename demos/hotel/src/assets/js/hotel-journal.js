(() => {
  const journalLink = document.querySelector(
    '#navigation a[href="journal.html"]',
  );
  if (!journalLink.hasAttribute("aria-current"))
    journalLink.setAttribute("aria-current", "location");

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".journal-hero .hero-panel > *, .journal-article-header h1", {
      y: 18,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
    });
    document.querySelectorAll("[data-journal-reveal]").forEach((element) => {
      gsap.from(element, {
        y: 22,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 92%", once: true },
      });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });
})();
