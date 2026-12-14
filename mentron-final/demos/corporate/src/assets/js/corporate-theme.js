(function () {
  "use strict";

  const html = document.documentElement;
  const page = document.querySelector(".corporate-home");
  if (!page) return;

  const storagePrefix = "MentronCorporateV2_";

  const defaults = {
    preset: "teal",
    heading: "jakarta",
    body: "dm",
    corners: "default",
    buttons: "rounded",
    container: "1200",
    spacing: "112",
  };

  const fontMap = {
    jakarta: '"Plus Jakarta Sans", sans-serif',
    dm: '"DM Sans", sans-serif',
    manrope: '"Manrope", sans-serif',
    outfit: '"Outfit", sans-serif',
    bricolage: '"Bricolage Grotesque", sans-serif',
    space: '"Space Grotesk", sans-serif',
    archivo: '"Archivo", sans-serif',
    unbounded: '"Unbounded", sans-serif',
  };

  const read = (key) =>
    localStorage.getItem(`${storagePrefix}${key}`) || defaults[key];
  const save = (key, value) =>
    localStorage.setItem(`${storagePrefix}${key}`, value);

  function applyPreset(value, persist = true) {
    html.setAttribute("data-corp-preset", value);
    document
      .querySelectorAll(".corporate-preset[data-corp-preset]")
      .forEach((button) => {
        button.classList.toggle(
          "is-active",
          button.dataset.corpPreset === value,
        );
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.corpPreset === value),
        );
      });
    if (persist) save("preset", value);
  }

  function applyTypography(heading, body, persist = true) {
    page.style.setProperty(
      "--corp-heading-font",
      fontMap[heading] || fontMap.jakarta,
    );
    page.style.setProperty("--corp-body-font", fontMap[body] || fontMap.dm);
    const headingSelect = document.querySelector("#corp-heading-font");
    const bodySelect = document.querySelector("#corp-body-font");
    if (headingSelect) headingSelect.value = heading;
    if (bodySelect) bodySelect.value = body;
    if (persist) {
      save("heading", heading);
      save("body", body);
    }
  }

  function applyChoice(name, value, persist = true) {
    html.setAttribute(`data-corp-${name}`, value);
    const input = document.querySelector(
      `input[name="corp-${name}"][value="${value}"]`,
    );
    if (input) input.checked = true;
    if (persist) save(name, value);
  }

  function applyRange(name, value, unit, persist = true) {
    page.style.setProperty(`--corp-${name}`, `${value}${unit}`);
    const input = document.querySelector(
      `#corp-${name.replace("section-", "section-").replace("container", "container")}`,
    );
    const output = document.querySelector(
      `#corp-${name === "container-width" ? "container" : "spacing"}-output`,
    );
    if (input) input.value = value;
    if (output) output.value = `${value}${unit}`;
    if (persist)
      save(name === "container-width" ? "container" : "spacing", value);
  }

  function applyStoredTheme() {
    applyPreset(read("preset"), false);
    applyTypography(read("heading"), read("body"), false);
    applyChoice("corners", read("corners"), false);
    applyChoice("buttons", read("buttons"), false);
    applyRange("container-width", read("container"), "px", false);
    applyRange("section-spacing", read("spacing"), "px", false);
  }

  document.querySelectorAll("[data-corp-preset]").forEach((button) => {
    button.addEventListener("click", () =>
      applyPreset(button.dataset.corpPreset),
    );
  });

  document
    .querySelector("#corp-heading-font")
    ?.addEventListener("change", (event) => {
      applyTypography(
        event.target.value,
        document.querySelector("#corp-body-font").value,
      );
    });
  document
    .querySelector("#corp-body-font")
    ?.addEventListener("change", (event) => {
      applyTypography(
        document.querySelector("#corp-heading-font").value,
        event.target.value,
      );
    });
  document
    .querySelectorAll('input[name="corp-corners"], input[name="corp-buttons"]')
    .forEach((input) => {
      input.addEventListener("change", () =>
        applyChoice(input.name.replace("corp-", ""), input.value),
      );
    });
  document
    .querySelector("#corp-container-width")
    ?.addEventListener("input", (event) =>
      applyRange("container-width", event.target.value, "px"),
    );
  document
    .querySelector("#corp-section-spacing")
    ?.addEventListener("input", (event) =>
      applyRange("section-spacing", event.target.value, "px"),
    );

  document.querySelector("#corp-reset-style")?.addEventListener("click", () => {
    Object.keys(defaults).forEach((key) => {
      localStorage.removeItem(`${storagePrefix}${key}`);
      localStorage.removeItem(`MentronCorporate_${key}`);
    });
    // Reset only appearance preferences. The shared reset clears all localStorage.
    [
      "Mentrondarktheme",
      "Mentronlighttheme",
      "bodyBgRGB",
      "MentronbgColor",
      "Mentronbgwhite",
    ].forEach((key) => localStorage.removeItem(key));
    html.setAttribute("data-theme-mode", "light");
    document.querySelector("#switcher-light-theme")?.click();
    applyPreset(defaults.preset, false);
    applyTypography(defaults.heading, defaults.body, false);
    applyChoice("corners", defaults.corners, false);
    applyChoice("buttons", defaults.buttons, false);
    applyRange("container-width", defaults.container, "px", false);
    applyRange("section-spacing", defaults.spacing, "px", false);
  });

  applyStoredTheme();
})();
