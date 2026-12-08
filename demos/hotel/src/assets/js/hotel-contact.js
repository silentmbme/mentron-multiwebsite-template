(() => {
  const form = document.querySelector("#hotel-enquiry");
  const name = document.querySelector("#enquiry-name");
  const email = document.querySelector("#enquiry-email");
  const topic = document.querySelector("#enquiry-topic");
  const message = document.querySelector("#enquiry-message");
  const preview = document.querySelector("#enquiry-preview");
  const draft = document.querySelector("#enquiry-draft");
  const status = document.querySelector("#enquiry-status");
  const copy = document.querySelector("#copy-enquiry");

  function clearPreview() {
    preview.hidden = true;
    draft.value = "";
    status.textContent = "";
  }

  form.addEventListener("input", (event) => {
    event.target.setCustomValidity?.("");
    clearPreview();
  });

  document.querySelectorAll("[data-contact-topic]").forEach((link) => {
    link.addEventListener("click", () => {
      topic.value = link.dataset.contactTopic;
      clearPreview();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
    message.setCustomValidity(message.value.trim() ? "" : "Enter a message.");
    if (!form.reportValidity()) return;

    draft.value = [
      `Subject: ${topic.selectedOptions[0].textContent}`,
      `From: ${name.value.trim()} <${email.value.trim()}>`,
      "",
      message.value.trim(),
    ].join("\n");
    preview.hidden = false;
    status.textContent = "Your draft is ready to copy.";
    draft.focus();
  });

  copy.addEventListener("click", async () => {
    const content = draft.value;
    try {
      await navigator.clipboard.writeText(content);
      if (draft.value === content) status.textContent = "Draft copied.";
    } catch {
      if (draft.value !== content) return;
      draft.focus();
      draft.select();
      status.textContent =
        "The draft is selected. Use your device’s copy command.";
    }
  });
  document.querySelector("#prepare-enquiry").disabled = false;

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".hotel-contact-hero .hero-panel > *", {
      y: 18,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out",
    });
    document.querySelectorAll("[data-contact-reveal]").forEach((element) => {
      gsap.from(element, {
        y: 22,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 92%", once: true },
      });
    });
  });
})();
