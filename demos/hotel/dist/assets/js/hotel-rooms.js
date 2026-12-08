(() => {
  const $ = (selector) => document.querySelector(selector);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const cards = [...document.querySelectorAll(".room-listing")];
  const rooms = Object.fromEntries(
    cards.map((card) => [
      card.id,
      {
        name: card.querySelector("h3").textContent,
        description: card.querySelector(".room-listing__body > p").textContent,
        image: card.querySelector("img").getAttribute("src"),
        alt: card.querySelector("img").alt,
        facts: card.querySelector(".room-facts").innerHTML,
        capacity: Number(card.dataset.capacity),
        price: Number(card.dataset.price),
      },
    ]),
  );
  const money = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  });
  let filter = "all";
  function updateRooms() {
    const guests = Number($("#room-guests").value);
    const sort = $("#room-sort").value;
    const sorted = [...cards].sort((a, b) =>
      sort === "price"
        ? a.dataset.price - b.dataset.price
        : sort === "space"
          ? b.dataset.area - a.dataset.area
          : a.dataset.order - b.dataset.order,
    );
    let count = 0;
    sorted.forEach((card) => {
      card.hidden =
        !(filter === "all" || card.dataset.kind === filter) ||
        Number(card.dataset.capacity) < guests;
      if (!card.hidden) count++;
      $("#room-list").append(card);
    });
    $("#room-empty").hidden = count > 0;
    $("#room-result-count").textContent =
      `${count} ${count === 1 ? "stay" : "stays"} to explore`;
    if (window.gsap && !reduced.matches)
      gsap.fromTo(
        sorted.filter((card) => !card.hidden),
        { y: 15 },
        { y: 0, duration: 0.4, stagger: 0.07, overwrite: true },
      );
    window.ScrollTrigger?.refresh();
  }
  document.querySelectorAll("[data-filter]").forEach((button) =>
    button.addEventListener("click", () => {
      filter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((b) => {
        b.classList.toggle("is-active", b === button);
        b.setAttribute("aria-pressed", String(b === button));
      });
      updateRooms();
    }),
  );
  $("#room-guests").addEventListener("change", updateRooms);
  $("#room-sort").addEventListener("change", updateRooms);
  $("#room-reset").addEventListener("click", () => {
    $("#room-guests").value = "1";
    $("#room-sort").value = "featured";
    $('[data-filter="all"]').click();
    $('[data-filter="all"]').focus();
  });

  const modalElement = $("#room-preview");
  const modal = window.bootstrap ? new bootstrap.Modal(modalElement) : null;
  let selected = "courtyard";
  let moveToPlanner = false;
  document.querySelectorAll("[data-preview]").forEach((button) =>
    button.addEventListener("click", () => {
      selected = button.dataset.preview;
      const room = rooms[selected];
      $("#preview-title").textContent = room.name;
      $("#preview-description").textContent = room.description;
      $("#preview-image").src = room.image;
      $("#preview-image").alt = room.alt;
      $("#preview-facts").innerHTML = room.facts;
      $("#preview-rate").textContent =
        `${money.format(room.price)} per night · illustrative rate and generated room imagery.`;
      if (modal) {
        modal.show();
        modalElement.addEventListener(
          "hidden.bs.modal",
          () => {
            if (!moveToPlanner) button.focus();
          },
          { once: true },
        );
      }
    }),
  );
  $("#choose-room").addEventListener("click", () => {
    $("#stay-room").value = selected;
    clearEstimate();
    moveToPlanner = true;
    modal?.hide();
  });
  modalElement.addEventListener("hidden.bs.modal", () => {
    if (!moveToPlanner) return;
    $("#plan-stay").scrollIntoView({
      behavior: reduced.matches ? "instant" : "smooth",
    });
    $("#stay-arrival").focus({ preventScroll: true });
    // Keep the flag set until all hidden listeners have finished.
    queueMicrotask(() => {
      moveToPlanner = false;
    });
  });

  function localDate(offset) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  const arrival = $("#stay-arrival"),
    departure = $("#stay-departure"),
    party = $("#stay-guests");
  arrival.min = localDate(0);
  arrival.value = localDate(1);
  departure.min = localDate(2);
  departure.value = localDate(3);
  function clearEstimate() {
    $("#stay-result").textContent = "";
    party.setCustomValidity("");
    departure.setCustomValidity("");
  }
  $("#stay-form").addEventListener("input", clearEstimate);
  $("#stay-room").addEventListener("change", clearEstimate);
  arrival.addEventListener("change", () => {
    if (!arrival.value) return;
    const next = new Date(`${arrival.value}T12:00:00`);
    next.setDate(next.getDate() + 1);
    departure.min = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}-${String(next.getDate()).padStart(2, "0")}`;
    if (!departure.value || departure.value < departure.min)
      departure.value = departure.min;
  });
  $("#stay-form").addEventListener("submit", (event) => {
    event.preventDefault();
    clearEstimate();
    const room = rooms[$("#stay-room").value];
    const nights =
      (Date.parse(departure.value) - Date.parse(arrival.value)) / 86400000;
    if (!Number.isFinite(nights) || nights < 1) {
      departure.setCustomValidity("Choose a check-out date after check-in.");
      departure.reportValidity();
      return;
    }
    if (Number(party.value) > room.capacity) {
      party.setCustomValidity(
        `This room accommodates up to ${room.capacity} guests. Choose the Residence Suite for a larger party.`,
      );
      party.reportValidity();
      return;
    }
    $("#stay-result").textContent =
      `${room.name} · ${nights} ${nights === 1 ? "night" : "nights"} · ${party.value} ${party.value === "1" ? "guest" : "guests"}. Example room subtotal: ${money.format(nights * room.price)}. This is an illustrative estimate, not an availability check or reservation. Extras and taxes are not calculated.`;
  });
  const requested = location.hash.slice(1);
  if (rooms[requested]) $("#stay-room").value = requested;

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".rooms-hero > img", {
      scale: 1.06,
      duration: 1.6,
      ease: "power2.out",
    });
    gsap.from(".hero-panel > *", {
      y: 18,
      stagger: 0.12,
      duration: 0.9,
      ease: "power3.out",
    });
    document
      .querySelectorAll("[data-room-reveal], .room-listing__body")
      .forEach((el) =>
        gsap.from(el, {
          y: 24,
          duration: 0.8,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        }),
      );
    document.querySelectorAll(".room-listing__photo img").forEach((el) =>
      gsap.from(el, {
        scale: 1.045,
        duration: 1.2,
        scrollTrigger: { trigger: el, start: "top 95%", once: true },
      }),
    );
    const refresh = () => ScrollTrigger.refresh();
    document.querySelectorAll(".accordion-collapse").forEach((el) => {
      el.addEventListener("shown.bs.collapse", refresh);
      el.addEventListener("hidden.bs.collapse", refresh);
    });
    addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh);
    return () => {
      removeEventListener("load", refresh);
      document.querySelectorAll(".accordion-collapse").forEach((el) => {
        el.removeEventListener("shown.bs.collapse", refresh);
        el.removeEventListener("hidden.bs.collapse", refresh);
      });
    };
  });
})();
