(() => {
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const catalogueSource = $("#health-checkout-catalogue")?.content ?? document;
  const catalogue = new Map(
    [...catalogueSource.querySelectorAll("[data-product]")].map((card) => [
      card.dataset.product,
      {
        card,
        name: card.querySelector("h3").textContent,
        text: [
          card.querySelector("h3").textContent,
          card.querySelector("small").textContent,
        ]
          .join(" ")
          .toLowerCase(),
        category: card.dataset.category,
        price: Number(card.dataset.price),
        offer: card.hasAttribute("data-offer"),
      },
    ]),
  );
  const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  const money = (cents) => currency.format(cents / 100);
  const storageKey = "mentron-health-store-v1";
  let saved = new Set();
  let cart = new Map();
  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey));
      saved = new Set(
        Array.isArray(data?.saved)
          ? data.saved.filter((id) => catalogue.has(id))
          : [],
      );
      cart = new Map(
        Object.entries(data?.cart ?? {}).filter(
          ([id, count]) =>
            catalogue.has(id) &&
            Number.isInteger(count) &&
            count > 0 &&
            count <= 99,
        ),
      );
    } catch {}
  }
  const query = $("#health-query");
  const shopResults = $("[data-result-count]");
  const wishlistGrid = $("[data-wishlist-grid]");
  const wishlistEmpty = $("[data-wishlist-empty]");
  const checkoutForm = $("#health-checkout-form");
  const deliveryFields = $("[data-delivery-fields]");
  const checkoutResult = $("[data-checkout-result]");
  const dialog = $(".health-panel");
  const panelItems = $("[data-panel-items]");
  const panelStatus = $("[data-panel-status]");
  const panelWishlist = $("[data-panel-wishlist]");
  const toast = $(".health-toast");
  let category = "all";
  let panel;
  let opener;
  let timer;

  function filterProducts() {
    const words = query.value.trim().toLowerCase().split(/\s+/);
    let count = 0;
    for (const product of catalogue.values()) {
      const inCategory =
        category === "all" ||
        category === product.category ||
        (category === "offers" && product.offer);
      product.card.hidden = !(
        inCategory && words.every((word) => product.text.includes(word))
      );
      if (!product.card.hidden) count++;
    }
    all(".health-filters [data-filter]").forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === category),
      ),
    );
    shopResults.textContent = `${count} ${count === 1 ? "product" : "products"}`;
    $("[data-search-empty]").hidden = count !== 0;
    window.ScrollTrigger?.refresh();
  }

  function drawCounts() {
    const quantity = [...cart.values()].reduce(
      (total, count) => total + count,
      0,
    );
    all("[data-saved-count]").forEach((counter) => {
      counter.textContent = saved.size;
    });
    all("[data-cart-count]").forEach((counter) => {
      counter.textContent = quantity;
    });
    all("[data-save]").forEach((button) => {
      const id = button.dataset.save;
      const selected = saved.has(id);
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute(
        "aria-label",
        `${selected ? "Remove from saved items:" : "Save"} ${catalogue.get(id).name}`,
      );
      button.firstElementChild.className = selected
        ? "ri-heart-fill"
        : "ri-heart-line";
    });
    if (wishlistGrid) {
      for (const [id, product] of catalogue)
        product.card.hidden = !saved.has(id);
      wishlistGrid.hidden = !saved.size;
      wishlistEmpty.hidden = Boolean(saved.size);
      $("[data-wishlist-total]").textContent =
        `${saved.size} ${saved.size === 1 ? "product" : "products"}`;
    }
    if (checkoutForm) drawCheckout();
  }

  function persist() {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ saved: [...saved], cart: Object.fromEntries(cart) }),
      );
    } catch {}
    drawCounts();
  }

  function announce(message) {
    if (dialog.open) {
      panelStatus.textContent = message;
      return;
    }
    clearTimeout(timer);
    toast.textContent = message;
    timer = setTimeout(() => {
      toast.textContent = "";
    }, 2400);
  }

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = content;
    return node;
  }

  function control(id, action, label, accessibleLabel = label) {
    const button = element("button", label);
    button.type = "button";
    button.dataset.panelAction = action;
    button.dataset.id = id;
    button.setAttribute(
      "aria-label",
      `${accessibleLabel} ${catalogue.get(id).name}`,
    );
    return button;
  }

  function subtotal() {
    return [...cart].reduce(
      (sum, [id, count]) => sum + catalogue.get(id).price * count,
      0,
    );
  }

  function itemRow(id, mode) {
    const product = catalogue.get(id);
    const row = element("article", "", "health-panel-row");
    const art = element("span", "", "health-product-art");
    art.dataset.art = id;
    art.setAttribute("aria-hidden", "true");
    const details = element("div", "", "health-line-details");
    details.append(element("h3", product.name));
    const actions = element("div", "", "health-panel-controls");
    if (mode === "saved") {
      details.append(element("p", money(product.price)));
      actions.append(
        control(id, "add", "Add to bag", "Add to bag:"),
        control(id, "save", "Remove"),
      );
    } else {
      const count = cart.get(id);
      details.append(
        element(
          "p",
          mode === "checkout"
            ? `Quantity ${count}`
            : `${money(product.price)} each`,
        ),
      );
      if (mode === "cart") {
        const increment = control(id, "add", "+", "Increase quantity of");
        increment.disabled = count >= 99;
        actions.append(
          control(id, "decrease", "−", "Decrease quantity of"),
          element("span", String(count)),
          increment,
          control(id, "remove-cart", "Remove"),
        );
      }
    }
    row.append(art, details);
    if (mode !== "checkout") row.append(actions);
    if (mode !== "saved")
      row.append(
        element(
          "strong",
          money(product.price * cart.get(id)),
          "health-line-total",
        ),
      );
    return row;
  }

  function drawPanel() {
    const isBag = panel === "cart";
    const ids = isBag ? [...cart.keys()] : [...saved];
    dialog.dataset.mode = panel;
    panelWishlist.hidden = isBag || Boolean(wishlistGrid);
    $("#health-panel-title").textContent = isBag
      ? "Shopping bag"
      : "Saved products";
    const count = $("[data-panel-count]");
    const quantity = [...cart.values()].reduce(
      (sum, amount) => sum + amount,
      0,
    );
    count.textContent = `${quantity} ${quantity === 1 ? "item" : "items"}`;
    count.hidden = !isBag;
    $("[data-panel-empty]").hidden = !isBag || ids.length > 0;
    panelItems.replaceChildren(...ids.map((id) => itemRow(id, panel)));
    if (!ids.length && !isBag)
      panelItems.append(
        element("p", "Save products with the heart button to see them here."),
      );
    $("[data-panel-summary]").hidden = !isBag || !ids.length;
    $("[data-panel-checkout]").hidden = Boolean(checkoutForm);
    $("[data-panel-total]").textContent = money(subtotal());
  }

  function updateFulfilment() {
    const pickup = checkoutForm.elements.method.value === "pickup";
    deliveryFields.hidden = pickup;
    deliveryFields.disabled = pickup;
    const method = pickup ? "Store pickup" : "Home delivery";
    $("[data-checkout-method]").textContent = method;
    checkoutResult.textContent = "";
    return method;
  }

  function drawCheckout() {
    checkoutForm.hidden = !cart.size;
    $("[data-checkout-empty]").hidden = Boolean(cart.size);
    $("[data-checkout-items]").replaceChildren(
      ...[...cart.keys()].map((id) => itemRow(id, "checkout")),
    );
    $("[data-checkout-subtotal]").textContent = money(subtotal());
    updateFulfilment();
  }

  function addProducts(ids, message) {
    if (ids.some((id) => (cart.get(id) ?? 0) >= 99)) {
      announce("Maximum quantity reached.");
      return;
    }
    for (const id of ids) cart.set(id, (cart.get(id) ?? 0) + 1);
    persist();
    announce(message);
  }

  function add(id) {
    addProducts([id], `${catalogue.get(id).name} added to your bag.`);
  }

  if (shopResults) {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("category");
    if (
      all(".health-filters [data-filter]").some(
        (button) => button.dataset.filter === requested,
      )
    )
      category = requested;
    query.value = params.get("q") ?? "";
    filterProducts();

    $(".health-search").addEventListener("submit", (event) => {
      event.preventDefault();
      category = "all";
      filterProducts();
      $("#products-title").focus({ preventScroll: true });
      $("#products").scrollIntoView();
    });
    query.addEventListener("input", () => {
      category = "all";
      filterProducts();
    });
    all("[data-browse], [data-filter]").forEach((button) =>
      button.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        if (button.hasAttribute("data-panel-shop")) dialog.close();
        category = button.dataset.browse ?? button.dataset.filter;
        query.value = "";
        filterProducts();
        if (button.dataset.browse) {
          event.preventDefault();
          $("#products-title").focus({ preventScroll: true });
          $("#products").scrollIntoView();
        } else if (button.matches("[data-search-empty] button")) {
          $('[data-filter="all"]').focus();
        }
      }),
    );
  }
  all("[data-add]").forEach((button) =>
    button.addEventListener("click", () => add(button.dataset.add)),
  );
  all("[data-kit]").forEach((button) => {
    const ids = [...new Set(button.dataset.kit.split(/\s+/))];
    if (!ids.every((id) => catalogue.has(id))) return;
    const total = ids.reduce((sum, id) => sum + catalogue.get(id).price, 0);
    button.parentElement.querySelector("[data-kit-price]").textContent =
      money(total);
    button.disabled = false;
    button.addEventListener("click", () =>
      addProducts(ids, "Care kit added to your bag."),
    );
  });
  all("[data-save]").forEach((button) =>
    button.addEventListener("click", () => {
      const id = button.dataset.save;
      const removed = saved.delete(id);
      if (!removed) saved.add(id);
      persist();
      if (removed && wishlistGrid) {
        const next = wishlistGrid.querySelector(
          "[data-product]:not([hidden]) [data-save]",
        );
        (next ?? wishlistEmpty.querySelector("a")).focus({
          preventScroll: true,
        });
      }
      announce(
        `${catalogue.get(id).name} ${removed ? "removed from saved items" : "saved"}.`,
      );
    }),
  );
  all("[data-product] > .health-product").forEach((card) => {
    const id = card.parentElement?.dataset.product;
    if (!id) return;
    card.tabIndex = 0;
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, a")) return;
      window.location.href = `product-details.html?product=${encodeURIComponent(id)}`;
    });
    card.addEventListener("keydown", (event) => {
      if (event.target.closest("button, a")) return;
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      window.location.href = `product-details.html?product=${encodeURIComponent(id)}`;
    });
  });

  all("[data-open-panel]").forEach((button) =>
    button.addEventListener("click", () => {
      opener = button;
      panel = button.dataset.openPanel;
      panelStatus.textContent = "";
      drawPanel();
      dialog.showModal();
    }),
  );
  checkoutForm?.addEventListener("input", (event) => {
    if (event.target.name === "method" || checkoutResult.textContent)
      updateFulfilment();
  });
  checkoutForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!cart.size) return;
    const method = updateFulfilment();
    const details = new FormData(checkoutForm);
    const name = details.get("name").trim();
    const address = ["street", "apartment", "city", "region", "postal"]
      .map((field) => details.get(field)?.trim())
      .filter(Boolean)
      .join(", ");
    checkoutResult.textContent = `${method} preview for ${name}. ${address ? `Delivery address: ${address}. ` : ""}Basket subtotal ${money(subtotal())}. No order was placed.`;
  });
  dialog.addEventListener("close", () => {
    if (document.activeElement !== $("#products-title")) opener?.focus();
  });
  panelItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-panel-action]");
    if (!button) return;
    const { id, panelAction: action } = button.dataset;
    if (action === "add") add(id);
    else {
      if (action === "save") saved.delete(id);
      else if (action === "remove-cart" || cart.get(id) === 1) cart.delete(id);
      else cart.set(id, cart.get(id) - 1);
      persist();
      announce(`${catalogue.get(id).name} updated.`);
    }
    drawPanel();
    const next = panelItems.querySelector(
      `[data-panel-action="${action}"][data-id="${id}"]:not(:disabled)`,
    );
    (
      next ??
      panelItems.querySelector("button:not(:disabled)") ??
      dialog.querySelector("form button")
    ).focus();
  });
  load();
  drawCounts();
  if (wishlistGrid)
    $("[data-wishlist-link]").setAttribute("aria-current", "page");
  function refreshShoppingState() {
    load();
    drawCounts();
    if (dialog.open) drawPanel();
  }
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) refreshShoppingState();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) refreshShoppingState();
  });

  // Product detail interactions share the same bag and saved-items state.
  const detailMainArt = $("[data-detail-art]");
  const detailQuantityOutput = $("[data-detail-quantity-value]");
  let detailQuantity = Number(detailQuantityOutput?.textContent || 1);
  if (detailQuantityOutput) detailQuantityOutput.textContent = String(detailQuantity);
  all("[data-detail-quantity]").forEach((control) =>
    control.addEventListener("click", () => {
      detailQuantity = Math.max(
        1,
        Math.min(99, detailQuantity + (control.dataset.detailQuantity === "plus" ? 1 : -1)),
      );
      if (detailQuantityOutput) detailQuantityOutput.textContent = String(detailQuantity);
    }),
  );
  const detailAddButton = $(".health-detail-add");
  detailAddButton?.addEventListener("click", () => {
    for (let index = 1; index < detailQuantity; index += 1) add(detailAddButton.dataset.add);
  });
  all("[data-detail-thumb]").forEach((thumb) =>
    thumb.addEventListener("click", () => {
      if (!detailMainArt) return;
      detailMainArt.dataset.art = thumb.dataset.detailThumb;
      all("[data-detail-thumb]").forEach((item) => {
        const active = item === thumb;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
    }),
  );
  $("[data-health-detail-zoom]")?.addEventListener("click", () => {
    $(".health-detail-main-art")?.classList.toggle("is-zoomed");
  });
  all("[data-detail-tab]").forEach((tab) =>
    tab.addEventListener("click", () => {
      const requested = tab.dataset.detailTab;
      all("[data-detail-tab]").forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      all("[data-detail-panel]").forEach((panel) => {
        const active = panel.dataset.detailPanel === requested;
        panel.hidden = !active;
      });
    }),
  );

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  $(".health-faq")?.addEventListener(
    "toggle",
    () => ScrollTrigger.refresh(),
    true,
  );
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    if ($(".health-hero"))
      gsap.from(".health-hero-copy > *, .health-hero-art img", {
        y: 18,
        duration: 0.68,
        stagger: 0.07,
        ease: "power2.out",
      });
    all("[data-reveal]").forEach((group) =>
      gsap.from(group.children, {
        y: 14,
        duration: 0.55,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: { trigger: group, start: "top 93%", once: true },
      }),
    );
  });
})();
