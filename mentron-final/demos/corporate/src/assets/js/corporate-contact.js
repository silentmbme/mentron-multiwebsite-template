(function () {
  "use strict";

  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#contact-form-status");
  if (!form || !status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();
    form.classList.add("was-validated");
    status.hidden = true;
    if (!form.checkValidity()) {
      form.querySelector(":invalid")?.focus();
      return;
    }

    status.hidden = false;
    status.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "nearest",
    });
  });
})();
