(() => {
  const $ = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const catalogueTemplate = $("#market-catalogue-data")?.content;
  const productCards = catalogueTemplate
    ? [...catalogueTemplate.querySelectorAll("[data-product]")]
    : all("[data-product]");
  const products = new Map(
    productCards.map((card) => [
      card.dataset.product,
      {
        card,
        name: card.querySelector("h3").textContent,
        price: Number(card.dataset.cents),
        unit: card.dataset.unit,
        category: card.dataset.category,
        sale: card.hasAttribute("data-sale"),
        image: card.querySelector("img").getAttribute("src"),
      },
    ]),
  );
  const price = (cents) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(cents / 100);
  const key = "mentron-market-v1";
  let wishlist = new Set();
  let cart = new Map();
  function restoreBasket() {
    let stored;
    try {
      stored = JSON.parse(localStorage.getItem(key));
    } catch {
      return;
    }
    wishlist = new Set(
      Array.isArray(stored?.wishlist)
        ? stored.wishlist.filter((id) => products.has(id))
        : [],
    );
    cart = new Map(
      Object.entries(stored?.cart ?? {}).filter(
        ([id, qty]) =>
          products.has(id) && Number.isInteger(qty) && qty > 0 && qty <= 99,
      ),
    );
  }
  restoreBasket();
  const search = $("#grocery-search");
  const toast = $("#market-toast");
  const dialog = $("#market-dialog");
  const items = $("#market-dialog-items");
  const summary = $("#market-dialog-summary");
  const dialogStatus = $("#market-dialog-status");
  const basket = $("[data-market-basket]");
  const basketItems = $("[data-basket-items]");
  const checkoutForm = $("#market-checkout-form");
  const checkoutResult = $("#market-checkout-result");
  const sort = $("#market-sort");
  const priceLimit = $("#market-price-limit");
  const saleOnly = $("#market-sale-only");
  const catalogue = [...products.values()];
  const maxPrice =
    Math.ceil(Math.max(0, ...catalogue.map((product) => product.price)) / 100) *
    100;
  const priceValue = $("#market-price-value");
  if (catalogueTemplate) {
    const page = window.location?.pathname.split("/").pop();
    $(
      `.market-nav a[href="${page}"], .market-header-actions a[href="${page}"]`,
    )?.setAttribute("aria-current", "page");
    all("[data-category-total]").forEach((label) => {
      const category = label.dataset.categoryTotal;
      const count = catalogue.filter((product) =>
        category === "deals" ? product.sale : product.category === category,
      ).length;
      label.textContent = `${count} ${count === 1 ? "product" : "products"}`;
    });
  }
  let filter = "all";
  if (sort) {
    const browseParams = new URLSearchParams(location.search);
    const requestedCategory = browseParams.get("category");
    const categories = new Set([
      "all",
      "deals",
      ...Array.from(products.values(), (product) => product.category),
    ]);
    search.value = browseParams.get("q") ?? "";
    if (requestedCategory === "deals" && saleOnly) saleOnly.checked = true;
    else if (categories.has(requestedCategory)) filter = requestedCategory;
    $('.market-nav a[href="shop.html"]').setAttribute("aria-current", "page");
  }
  if (priceLimit) {
    priceLimit.max = maxPrice;
    priceLimit.value = maxPrice;
    const filterCard = $(".market-filter-card");
    if (matchMedia("(max-width: 767px)").matches) filterCard.open = false;
    filterCard.addEventListener("toggle", () =>
      window.ScrollTrigger?.refresh(),
    );
    all(".market-filter-group [data-market-filter]").forEach((control) => {
      const category = control.dataset.marketFilter;
      control.querySelector("[data-department-count]").textContent =
        catalogue.filter(
          (product) => category === "all" || category === product.category,
        ).length;
    });
  }
  let panel;
  let opener;
  let timer;

  function syncBasket(persist = true) {
    const wishBadge = $("#wish-count");
    const cartBadge = $("#cart-count");
    wishBadge.textContent = wishlist.size;
    const cartCount = [...cart.values()].reduce((sum, count) => sum + count, 0);
    cartBadge.textContent = cartCount;
    const itemLabel = `${cartCount} ${cartCount === 1 ? "item" : "items"}`;
    const savedLabel = `${wishlist.size} saved`;
    wishBadge.parentElement?.setAttribute(
      "aria-label",
      `Wishlist, ${savedLabel}`,
    );
    cartBadge.parentElement?.setAttribute("aria-label", `Cart, ${itemLabel}`);
    ["#help-cart-count", "#week-cart-count"].forEach((selector) => {
      const counter = $(selector);
      if (counter) counter.textContent = itemLabel;
    });
    ["#help-wish-count", "#week-wish-count"].forEach((selector) => {
      const counter = $(selector);
      if (counter) counter.textContent = savedLabel;
    });
    all("[data-wish]").forEach((button) => {
      const selected = wishlist.has(button.dataset.wish);
      button.setAttribute("aria-pressed", String(selected));
      button.setAttribute(
        "aria-label",
        `${selected ? "Remove" : "Save"} ${products.get(button.dataset.wish).name} ${selected ? "from" : "to"} wishlist`,
      );
    });
    if (persist) {
      try {
        localStorage.setItem(
          key,
          JSON.stringify({
            wishlist: [...wishlist],
            cart: Object.fromEntries(cart),
          }),
        );
      } catch {}
    }
    if (basket) renderBasket();
  }
  function announce(message) {
    if (dialog.open) {
      dialogStatus.textContent = message;
      return;
    }
    clearTimeout(timer);
    toast.textContent = message;
    timer = setTimeout(() => {
      toast.textContent = "";
    }, 2800);
  }
  function renderProducts() {
    const words = search.value.trim().toLowerCase().split(/\s+/);
    const budget = priceLimit ? Number(priceLimit.value) : Infinity;
    if (priceValue) {
      priceValue.textContent =
        budget === maxPrice ? "Any price" : price(budget);
      priceLimit.setAttribute("aria-valuetext", priceValue.textContent);
    }
    let count = 0;
    products.forEach((product) => {
      const matchesFilter =
        filter === "all" ||
        filter === product.category ||
        (filter === "deals" && product.sale);
      const text =
        `${product.name} ${product.category} ${product.unit}`.toLowerCase();
      product.card.hidden = !(
        matchesFilter &&
        (!saleOnly?.checked || product.sale) &&
        product.price <= budget &&
        words.every((word) => text.includes(word))
      );
      if (!product.card.hidden) count++;
    });
    all("button[data-market-filter]").forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.marketFilter === filter),
      ),
    );
    $("#product-count").textContent =
      `${count} ${count === 1 ? "product" : "products"}`;
    $("#market-empty").hidden = count > 0;
    window.ScrollTrigger?.refresh();
  }
  function sortProducts() {
    const ordered = [...products.values()];
    if (sort.value === "price-low") ordered.sort((a, b) => a.price - b.price);
    if (sort.value === "price-high") ordered.sort((a, b) => b.price - a.price);
    if (sort.value === "name")
      ordered.sort((a, b) => a.name.localeCompare(b.name));
    $(".market-products").append(...ordered.map((product) => product.card));
    window.ScrollTrigger?.refresh();
  }
  sort?.addEventListener("change", sortProducts);
  priceLimit?.addEventListener("input", renderProducts);
  saleOnly?.addEventListener("change", renderProducts);
  function chooseFilter(value, clearSearch = true) {
    if (value === "deals" && saleOnly) {
      filter = "all";
      saleOnly.checked = true;
      priceLimit.value = maxPrice;
    } else filter = value;
    if (clearSearch) search.value = "";
    renderProducts();
  }
  all("[data-market-filter]").forEach((control) =>
    control.addEventListener("click", () => {
      chooseFilter(
        control.dataset.marketFilter,
        !sort || control.tagName === "A",
      );
    }),
  );
  search.addEventListener("input", () => {
    if (catalogueTemplate) return;
    if (!sort) filter = "all";
    renderProducts();
  });
  $("#market-search").addEventListener("submit", (event) => {
    if (!sort) return;
    event.preventDefault();
    renderProducts();
    $("#shop-title").focus({ preventScroll: true });
    $("#shop").scrollIntoView();
  });
  function resetFilters() {
    if (saleOnly) saleOnly.checked = false;
    if (priceLimit) priceLimit.value = maxPrice;
    chooseFilter("all");
    if (sort) {
      sort.value = "featured";
      sortProducts();
    }
  }
  $("#market-clear-filters")?.addEventListener("click", resetFilters);
  $("#reset-groceries")?.addEventListener("click", () => {
    resetFilters();
    const filterCard = $(".market-filter-card");
    if (filterCard) {
      filterCard.open = true;
      filterCard.querySelector('button[data-market-filter="all"]').focus();
    } else $('button[data-market-filter="all"]').focus();
  });

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function button(label, action, id) {
    const node = element("button", label, "market-add");
    node.type = "button";
    node.dataset.cartAction = action;
    node.dataset.item = id;
    if (id)
      node.setAttribute("aria-label", `${label} · ${products.get(id).name}`);
    return node;
  }
  function renderRows(target, mode) {
    const isCart = mode !== "wishlist";
    const ids = isCart ? [...cart.keys()] : [...wishlist];
    target.replaceChildren();
    ids.forEach((id) => {
      const product = products.get(id);
      const row = element("article", "", "market-panel-row");
      const image = element("img");
      image.src = product.image;
      image.alt = "";
      const details = element("div");
      details.append(
        element("h3", product.name),
        element("p", `${price(product.price)} · ${product.unit}`),
      );
      const controls = element("div", "", "market-panel-controls");
      if (mode === "checkout") {
        controls.append(element("span", `Qty ${cart.get(id)}`));
      } else if (isCart) {
        controls.append(
          button("−", "minus", id),
          element("span", String(cart.get(id))),
          button("+", "add", id),
        );
        controls.firstChild.setAttribute(
          "aria-label",
          `Decrease quantity of ${product.name}`,
        );
        controls.lastChild.setAttribute(
          "aria-label",
          `Increase quantity of ${product.name}`,
        );
        controls.lastChild.disabled = cart.get(id) >= 99;
      } else {
        controls.append(
          button("Add to cart", "add", id),
          button("Remove", "remove", id),
        );
      }
      row.append(image, details, controls);
      if (isCart && target === basketItems) {
        const amount = element("div", "", "market-basket-line-total");
        amount.append(element("strong", price(product.price * cart.get(id))));
        if (mode === "cart") amount.append(button("Remove", "remove-cart", id));
        row.append(amount);
      }
      target.append(row);
    });
    return ids.length;
  }
  function subtotal() {
    return [...cart].reduce(
      (sum, [id, qty]) => sum + products.get(id).price * qty,
      0,
    );
  }
  function renderBasket() {
    const mode = basket.dataset.marketBasket;
    const hasItems = renderRows(basketItems, mode) > 0;
    const count =
      mode === "wishlist"
        ? wishlist.size
        : [...cart.values()].reduce((sum, qty) => sum + qty, 0);
    all("[data-basket-count]").forEach((node) => {
      node.textContent = `${count} ${count === 1 ? "item" : "items"}`;
    });
    all("[data-basket-total]").forEach((node) => {
      node.textContent = price(subtotal());
    });
    $("[data-basket-empty]").hidden = hasItems;
    const basketSummary = $("[data-basket-summary]");
    if (basketSummary) basketSummary.hidden = !hasItems;
    if (checkoutForm) {
      checkoutForm.hidden = !hasItems;
      updateCheckout();
    }
  }
  function renderPanel() {
    const isCart = panel === "cart";
    $("#market-dialog-title").textContent = isCart
      ? "Your cart"
      : "Your wishlist";
    summary.replaceChildren();
    if (!renderRows(items, panel)) {
      items.append(
        element(
          "p",
          isCart
            ? "Your cart is empty."
            : "Save groceries with the heart button to find them here.",
          "market-panel-empty",
        ),
      );
    }
    if (isCart) {
      const total = subtotal();
      summary.append(
        element("p", `Subtotal ${price(total)}`, "market-subtotal"),
        element(
          "p",
          "Demo basket · no payment or delivery orders.",
          "market-panel-note",
        ),
      );
    }
    const link = element(
      "a",
      isCart ? "Open cart page" : "Open wishlist page",
      "market-about-link",
    );
    link.href = isCart ? "cart.html" : "wishlist.html";
    summary.append(link);
  }
  function addItem(id) {
    if ((cart.get(id) ?? 0) >= 99) {
      announce("Maximum quantity reached.");
      return;
    }
    cart.set(id, (cart.get(id) ?? 0) + 1);
    syncBasket();
    announce(`${products.get(id).name} added to cart.`);
  }
  all("[data-add]").forEach((control) =>
    control.addEventListener("click", () => addItem(control.dataset.add)),
  );
  all("[data-bundle]").forEach((control) => {
    const ids = [...new Set(control.dataset.bundle.split(/\s+/))];
    if (!ids.every((id) => products.has(id))) return;
    const total = ids.reduce((sum, id) => sum + products.get(id).price, 0);
    control.parentElement.querySelector("[data-bundle-total]").textContent =
      price(total);
    control.disabled = false;
    control.addEventListener("click", () => {
      if (ids.some((id) => (cart.get(id) ?? 0) >= 99)) {
        announce("One or more ingredients have reached the maximum quantity.");
        return;
      }
      ids.forEach((id) => cart.set(id, (cart.get(id) ?? 0) + 1));
      syncBasket();
      announce(`${ids.length} ingredients added to your cart.`);
    });
  });
  all("[data-wish]").forEach((control) =>
    control.addEventListener("click", () => {
      const id = control.dataset.wish;
      const removed = wishlist.delete(id);
      if (!removed) wishlist.add(id);
      syncBasket();
      announce(
        `${products.get(id).name} ${removed ? "removed from" : "saved to"} wishlist.`,
      );
    }),
  );
  all(".market-product[data-product]").forEach((card) => {
    card.tabIndex = 0;
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, a")) return;
      location.href = `product-details.html?product=${encodeURIComponent(card.dataset.product)}`;
    });
    card.addEventListener("keydown", (event) => {
      if (event.target.closest("button, a")) return;
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      location.href = `product-details.html?product=${encodeURIComponent(card.dataset.product)}`;
    });
  });
  all("[data-market-panel]").forEach((control) =>
    control.addEventListener("click", () => {
      panel = control.dataset.marketPanel;
      opener = control;
      dialogStatus.textContent = "";
      renderPanel();
      dialog.showModal();
    }),
  );
  dialog.addEventListener("close", () => opener?.focus());
  function handleBasketAction(event) {
    const target = event.currentTarget;
    const control = event.target.closest("[data-cart-action]");
    if (!control) return;
    const { cartAction: action, item: id } = control.dataset;
    if (action === "add") addItem(id);
    else if (action === "minus") {
      const quantity = cart.get(id) - 1;
      if (quantity > 0) cart.set(id, quantity);
      else cart.delete(id);
      syncBasket();
      announce(
        quantity
          ? `Quantity updated to ${quantity}.`
          : `${products.get(id).name} removed from cart.`,
      );
    } else if (action === "remove-cart") {
      cart.delete(id);
      syncBasket();
      announce(`${products.get(id).name} removed from cart.`);
    } else {
      wishlist.delete(id);
      syncBasket();
      announce(`${products.get(id).name} removed from wishlist.`);
    }
    if (target === items) renderPanel();
    const sameControl = target.querySelector(
      `[data-item="${id}"][data-cart-action="${action}"]:not(:disabled)`,
    );
    const fallback =
      target === items
        ? dialog.querySelector("form button")
        : $("#market-basket-title");
    (
      sameControl ??
      target.querySelector("button:not(:disabled)") ??
      fallback
    ).focus({ preventScroll: true });
  }
  items.addEventListener("click", handleBasketAction);
  basketItems?.addEventListener("click", handleBasketAction);
  function updateCheckout(showPreview = false) {
    const pickup = checkoutForm.elements.fulfilment.value === "Pickup";
    const method = pickup ? "Store pickup" : "Home delivery";
    const deliveryFields = $("#market-delivery-fields");
    deliveryFields.hidden = pickup;
    deliveryFields.disabled = pickup;
    $("[data-checkout-method]").textContent = method;
    const fulfilmentStep = $("#market-checkout-step");
    const previewStep = $("#market-preview-step");
    (showPreview ? fulfilmentStep : previewStep).removeAttribute(
      "aria-current",
    );
    (showPreview ? previewStep : fulfilmentStep).setAttribute(
      "aria-current",
      "step",
    );
    checkoutResult.textContent = "";
    if (!showPreview) return;
    const details = new FormData(checkoutForm);
    const name = details.get("fullName").trim();
    const address = [
      details.get("address"),
      details.get("unit"),
      details.get("city"),
      details.get("region"),
      details.get("postal"),
    ]
      .map((part) => part?.trim())
      .filter(Boolean)
      .join(", ");
    checkoutResult.textContent = `${method} preview for ${name}. ${pickup ? "" : `Delivery address: ${address}. `}Basket subtotal ${price(subtotal())}.`;
  }
  checkoutForm?.addEventListener("input", (event) => {
    if (event.target.name === "fulfilment" || checkoutResult.textContent)
      updateCheckout();
  });
  checkoutForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!cart.size) return;
    updateCheckout(true);
  });
  function refreshBasket() {
    restoreBasket();
    syncBasket(false);
    if (dialog.open) renderPanel();
  }
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) refreshBasket();
  });
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) refreshBasket();
  });
  syncBasket(false);
  if (!catalogueTemplate) renderProducts();
  if (sort && sort.value !== "featured") sortProducts();

  // Product detail interactions stay in this shared module so the basket,
  // wishlist and toast behave consistently across every grocery page.
  const productMainImage = $("#product-main-image");
  const productGalleryMain = $(".gm-product-gallery-main");
  const productQuantityOutput = $("[data-product-quantity-value]");
  let productQuantity = Number(productQuantityOutput?.value || productQuantityOutput?.textContent || 1);
  if (productQuantityOutput) productQuantityOutput.textContent = String(productQuantity);
  all("[data-product-quantity]").forEach((control) =>
    control.addEventListener("click", () => {
      productQuantity = Math.max(
        1,
        Math.min(99, productQuantity + (control.dataset.productQuantity === "plus" ? 1 : -1)),
      );
      if (productQuantityOutput) productQuantityOutput.textContent = String(productQuantity);
    }),
  );
  const detailAddButton = $(".gm-add-button");
  detailAddButton?.addEventListener("click", () => {
    for (let index = 1; index < productQuantity; index += 1) addItem(detailAddButton.dataset.add);
  });
  all("[data-product-thumb]").forEach((thumb) =>
    thumb.addEventListener("click", () => {
      if (!productMainImage) return;
      productMainImage.src = thumb.dataset.productThumb;
      productMainImage.alt = thumb.dataset.productAlt || "Product image";
      all("[data-product-thumb]").forEach((item) => {
        const active = item === thumb;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
    }),
  );
  $("[data-product-zoom]")?.addEventListener("click", () => {
    productGalleryMain?.classList.toggle("is-zoomed");
  });
  all("[data-product-tab]").forEach((tab) =>
    tab.addEventListener("click", () => {
      const requested = tab.dataset.productTab;
      all("[data-product-tab]").forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
      });
      all("[data-product-panel]").forEach((panel) => {
        const active = panel.dataset.productPanel === requested;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
    }),
  );

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  $("#help")?.addEventListener("toggle", () => ScrollTrigger.refresh(), true);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    const hero = all(
      ".market-courier, .market-hero-copy, .market-hero-feature, .market-shop-banner > *",
    );
    if (hero.length)
      gsap.from(hero, {
        y: 24,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
      });
    all("[data-market-reveal]").forEach((group) =>
      gsap.from(group.children, {
        y: 18,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: { trigger: group, start: "top 94%", once: true },
      }),
    );
  });
})();
