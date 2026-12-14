(() => {
  const currentPage = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#navigation a").forEach((a) => {
    const target = new URL(a.href, location.href);
    if (target.pathname === location.pathname && target.hash)
      a.setAttribute("href", target.hash);
    if (!target.hash && target.pathname.split("/").pop() === currentPage)
      a.setAttribute("aria-current", "page");
    a.addEventListener("click", () => {
      if (window.bootstrap)
        bootstrap.Collapse.getInstance(
          document.querySelector("#navigation"),
        )?.hide();
    });
  });
  if (!document.querySelector("#booking")) return;
  const $ = (s) => document.querySelector(s);
  const arrival = $("#arrival"),
    departure = $("#departure");
  const date = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  arrival.min = date(0);
  arrival.value = date(1);
  departure.min = date(2);
  departure.value = date(3);
  arrival.addEventListener("change", () => {
    const d = new Date(arrival.value + "T12:00:00");
    d.setDate(d.getDate() + 1);
    const min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    departure.min = min;
    if (departure.value < min) departure.value = min;
  });
  $("#booking").addEventListener("submit", (e) => {
    e.preventDefault();
    if (departure.value <= arrival.value) {
      departure.setCustomValidity("Choose a departure after your arrival.");
      departure.reportValidity();
      return;
    }
    departure.setCustomValidity("");
    $("#booking-status").textContent =
      `Explore the rooms below for your ${$("#adults").value}-adult stay. This preview does not check live availability or make reservations.`;
    $("#rooms").scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  });
  departure.addEventListener("input", () => departure.setCustomValidity(""));
  const modal = new bootstrap.Modal($("#detail-modal"));
  function show(title, image, copy) {
    $("#modal-title").textContent = title;
    $("#modal-image").src = "../assets/images/" + image;
    $("#modal-copy").textContent = copy;
    modal.show();
  }
  document
    .querySelectorAll("[data-room]")
    .forEach((b) =>
      b.addEventListener("click", () =>
        show(
          b.dataset.room,
          "lounge.jpg",
          "A considered retreat with soft textures, comfortable seating and space to settle in. Room imagery and descriptions are illustrative; this is a hotel template preview.",
        ),
      ),
    );
  $("#gallery-open").addEventListener("click", () =>
    show(
      "A look inside Mentron",
      "dining.png",
      "Warm light, natural materials and space for good company. Discover our dining room concept.",
    ),
  );
  $("#modal-book").addEventListener("click", () => modal.hide());
  $(".newsletter").addEventListener("submit", (e) => {
    e.preventDefault();
    $(".newsletter [role=status]").textContent =
      "Thank you. This demo does not store your email or subscribe you to a mailing list.";
  });
  document
    .querySelectorAll("#navigation a")
    .forEach((a) =>
      a.addEventListener("click", () =>
        bootstrap.Collapse.getInstance($("#navigation"))?.hide(),
      ),
    );
})();
