(() => {
  const form = document.querySelector("#dance-enquiry-form");
  const name = document.querySelector("#enquiry-name");
  const email = document.querySelector("#enquiry-email");
  const topic = document.querySelector("#enquiry-topic");
  const message = document.querySelector("#enquiry-message");
  const panel = document.querySelector("#dance-draft-panel");
  const draft = document.querySelector("#dance-draft");
  const status = document.querySelector("#dance-enquiry-status");

  function clearDraft() {
    panel.hidden = true;
    draft.value = "";
    status.textContent = "";
  }

  form.addEventListener("input", (event) => {
    event.target.setCustomValidity?.("");
    clearDraft();
  });
  document.querySelectorAll("[data-enquiry-topic]").forEach((link) => {
    link.addEventListener("click", () => {
      topic.value = link.dataset.enquiryTopic;
      clearDraft();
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
    panel.hidden = false;
    status.textContent = "Your draft is ready to copy.";
    draft.focus();
    window.ScrollTrigger?.refresh();
  });
  document
    .querySelector("#copy-dance-draft")
    .addEventListener("click", async () => {
      const text = draft.value;
      try {
        await navigator.clipboard.writeText(text);
        if (draft.value === text) status.textContent = "Draft copied.";
      } catch {
        if (draft.value !== text) return;
        draft.focus();
        draft.select();
        status.textContent = "Draft selected. Use your device’s copy command.";
      }
    });
  document.querySelector("#preview-message").disabled = false;
})();
