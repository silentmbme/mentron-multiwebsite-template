/* Hotel motion is isolated from booking and Bootstrap modal behaviour. */
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const progress = document.createElement("div");
  progress.className = "hotel-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);

  const links = [...document.querySelectorAll('#navigation a[href^="#"]')];
  const sections = links
    .map((a) => document.querySelector(a.hash))
    .filter(Boolean);
  let pending = false;
  function updatePosition() {
    const length = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${length > 0 ? scrollY / length : 0})`;
    let current;
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= innerHeight * 0.4)
        current = section.id;
    });
    links.forEach((link) => {
      if (link.hash === `#${current}`)
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    pending = false;
  }
  addEventListener(
    "scroll",
    () => {
      if (!pending) {
        pending = true;
        requestAnimationFrame(updatePosition);
      }
    },
    { passive: true },
  );
  addEventListener("resize", updatePosition);
  updatePosition();

  // Turn the existing gallery modal into a keyboard-accessible photo tour.
  const modal = document.querySelector("#detail-modal");
  const opener = document.querySelector("#gallery-open");
  if (!modal || !opener) return;
  const gallery = [
    [
      "dining.png",
      "The gathering places",
      "Warm light and a table set for good company.",
    ],
    [
      "interior.png",
      "An intimate evening",
      "Considered interiors, natural textures and a quieter pace.",
    ],
    [
      "lounge.jpg",
      "Your favourite corner",
      "Comfortable spaces for a day with no particular plans.",
    ],
  ];
  let index = 0;
  const controls = document.createElement("div");
  controls.className = "hotel-gallery-controls";
  controls.hidden = true;
  controls.innerHTML =
    '<button type="button" aria-label="Previous photo"><i class="ri-arrow-left-line" aria-hidden="true"></i></button><span role="status" aria-live="polite"></span><button type="button" aria-label="Next photo"><i class="ri-arrow-right-line" aria-hidden="true"></i></button>';
  modal.querySelector(".modal-content").append(controls);
  function renderPhoto() {
    const [file, title, copy] = gallery[index];
    const image = modal.querySelector("#modal-image");
    image.src = `../assets/images/${file}`;
    image.alt = title;
    modal.querySelector("#modal-title").textContent = title;
    modal.querySelector("#modal-copy").textContent = copy;
    controls.querySelector("span").textContent =
      `${index + 1} / ${gallery.length}`;
    if (window.gsap && !reduced.matches)
      gsap.fromTo(
        image,
        { opacity: 0.5 },
        { opacity: 1, duration: 0.35, overwrite: true },
      );
  }
  function step(direction) {
    index = (index + direction + gallery.length) % gallery.length;
    renderPhoto();
  }
  controls
    .querySelectorAll("button")
    .forEach((button, i) =>
      button.addEventListener("click", () => step(i ? 1 : -1)),
    );
  opener.addEventListener("click", () => {
    index = 0;
    controls.hidden = false;
    renderPhoto();
  });
  modal.addEventListener("hidden.bs.modal", () => {
    controls.hidden = true;
  });
  modal.addEventListener("keydown", (event) => {
    if (controls.hidden || !["ArrowLeft", "ArrowRight"].includes(event.key))
      return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
  });

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    gsap
      .timeline({ defaults: { ease: "power3.out" } })
      .from(".hero > img", { scale: 1.07, duration: 1.8 })
      .from(".hero-panel", { y: 24, duration: 1 }, 0.15)
      .from(
        ".hero-panel > *",
        { y: 15, opacity: 0, stagger: 0.12, duration: 0.7 },
        0.3,
      )
      .from(".booking", { y: 20, duration: 0.8 }, 0.6);

    document
      .querySelectorAll(".section-title, #about h2, #newsletter h2")
      .forEach((el) => {
        gsap.from(el, {
          y: 25,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 94%", once: true },
        });
      });
    document
      .querySelectorAll("#rooms .row, #facilities .row, #journal .row")
      .forEach((row) => {
        gsap.from(row.children, {
          y: 36,
          stagger: 0.13,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 88%", once: true },
        });
      });
    document
      .querySelectorAll(".experience, .review, .wellness .row")
      .forEach((el) => {
        gsap.from(el.children, {
          y: 25,
          stagger: 0.12,
          duration: 0.85,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    document
      .querySelectorAll(".collage > img, .gallery-preview")
      .forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(10% 0 10% 0)",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    gsap.fromTo(
      ".hero > img",
      { yPercent: 0 },
      {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      },
    );
    gsap.fromTo(
      ".collage .inset",
      { y: 12 },
      {
        y: -12,
        ease: "none",
        scrollTrigger: {
          trigger: ".collage",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      },
    );
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  });
})();
