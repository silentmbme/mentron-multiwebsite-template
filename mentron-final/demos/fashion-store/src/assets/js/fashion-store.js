(() => {
  "use strict";

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const bagKey = "mentron-atelier-bag";
  const savedKey = "mentron-atelier-saved";
  const products = [...document.querySelectorAll("[data-fs-product]")];
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
  const read = (key) => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  };
  let bag = read(bagKey);
  let saved = read(savedKey);
  let searchQuery = "";
  let maxPrice = Infinity;
  let toastTimer;
  const escapeHtml = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[character],
    );

  const notify = (message) => {
    const toast = document.querySelector("[data-fs-toast]");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(
      () => toast.classList.remove("is-visible"),
      2600,
    );
  };

  const updateCounters = () => {
    const total = bag.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll("[data-bag-count]").forEach((node) => {
      node.textContent = String(total);
    });
    document.querySelectorAll("[data-saved-count]").forEach((node) => {
      node.textContent = String(saved.length);
    });
    products.forEach((card) => {
      const button = card.querySelector("[data-fs-save]");
      const isSaved = saved.some((item) => item.id === card.dataset.fsId);
      if (button) {
        button.classList.toggle("is-saved", isSaved);
        button.setAttribute("aria-pressed", String(isSaved));
        const icon = button.querySelector("i");
        if (icon)
          icon.className = isSaved ? "ri-heart-3-fill" : "ri-heart-3-line";
      }
    });
    try {
      localStorage.setItem(bagKey, JSON.stringify(bag));
      localStorage.setItem(savedKey, JSON.stringify(saved));
    } catch {
      /* Keep storefront interactions usable when storage is unavailable. */
    }
  };

  const renderBag = () => {
    const list = document.querySelector("[data-bag-items]");
    const subtotal = document.querySelector("[data-bag-subtotal]");
    if (!list || !subtotal) return;
    if (!bag.length) {
      list.innerHTML =
        '<div class="fs-bag__empty"><i class="ri-shopping-bag-3-line" aria-hidden="true"></i><p>Your bag is ready for something considered.</p><a href="#best-dressed" data-bs-dismiss="offcanvas">Explore the edit <i class="ri-arrow-right-line" aria-hidden="true"></i></a></div>';
    } else {
      list.innerHTML = bag
        .map(
          (item) =>
            `<article class="fs-bag__item"><img src="../assets/images/${escapeHtml(item.image)}" alt="${escapeHtml(item.label)}"><div><small>${Number(item.qty) || 1} × ${money.format(Number(item.price) || 0)}</small><h3>${escapeHtml(item.name)}</h3><small>${item.size ? `Size ${escapeHtml(item.size)}` : "Sizes XS–XL"} · In stock</small></div><button type="button" data-fs-remove="${escapeHtml(item.id)}"${item.size ? ` data-fs-size="${escapeHtml(item.size)}"` : ""} aria-label="Remove ${escapeHtml(item.name)}${item.size ? `, size ${escapeHtml(item.size)}` : ""}">Remove</button></article>`,
        )
        .join("");
    }
    subtotal.textContent = money.format(
      bag.reduce((sum, item) => sum + item.price * item.qty, 0),
    );
    updateCounters();
    renderCheckout();
  };

  const renderCheckout = () => {
    const items = document.querySelector("[data-checkout-items]");
    const layout = document.querySelector("[data-checkout-layout]");
    if (!items || !layout) return;
    const empty = document.querySelector("[data-checkout-empty]");
    const subtotal = bag.reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1),
      0,
    );
    const shipping = subtotal === 0 || subtotal >= 250 ? 0 : 15;
    layout.hidden = bag.length === 0;
    if (empty) empty.hidden = bag.length !== 0;
    items.innerHTML = bag
      .map(
        (item) =>
          `<article class="fs-checkout-item"><a href="product.html?id=${encodeURIComponent(item.id)}"><img src="../assets/images/${escapeHtml(item.image)}" alt="${escapeHtml(item.label || item.name)}" loading="lazy"></a><div class="fs-checkout-item__info"><small>${escapeHtml(item.size ? `SIZE ${item.size}` : "MENTRON ATELIER")}</small><h3><a href="product.html?id=${encodeURIComponent(item.id)}">${escapeHtml(item.name)}</a></h3><div class="fs-checkout-item__controls"><div><button type="button" data-checkout-qty="-1" data-checkout-id="${escapeHtml(item.id)}" data-checkout-size="${escapeHtml(item.size || "")}" aria-label="Decrease ${escapeHtml(item.name)} quantity">−</button><span>${Number(item.qty) || 1}</span><button type="button" data-checkout-qty="1" data-checkout-id="${escapeHtml(item.id)}" data-checkout-size="${escapeHtml(item.size || "")}" aria-label="Increase ${escapeHtml(item.name)} quantity">+</button></div><button type="button" data-checkout-remove="${escapeHtml(item.id)}" data-checkout-size="${escapeHtml(item.size || "")}">Remove</button></div></div><strong>${money.format((Number(item.price) || 0) * (Number(item.qty) || 1))}</strong></article>`,
      )
      .join("");
    const subtotalNode = document.querySelector("[data-checkout-subtotal]");
    const shippingNode = document.querySelector("[data-checkout-shipping]");
    const shippingLabel = document.querySelector(
      "[data-checkout-shipping-label]",
    );
    const totalNode = document.querySelector("[data-checkout-total]");
    if (subtotalNode) subtotalNode.textContent = money.format(subtotal);
    if (shippingNode)
      shippingNode.textContent = shipping ? money.format(shipping) : "Free";
    if (shippingLabel)
      shippingLabel.textContent = shipping ? money.format(shipping) : "Free";
    if (totalNode) totalNode.textContent = money.format(subtotal + shipping);
  };

  const filterProducts = (category = "all", query = "", onlySaved = false) => {
    const normalized = query.trim().toLowerCase();
    let visible = 0;
    products.forEach((card) => {
      const matchCategory =
        category === "all" || card.dataset.fsCategory === category;
      const matchQuery =
        !normalized ||
        `${card.dataset.fsName} ${card.dataset.fsCategory} ${card.dataset.fsLabel}`
          .toLowerCase()
          .includes(normalized);
      const matchSaved =
        !onlySaved || saved.some((item) => item.id === card.dataset.fsId);
      const matchPrice = Number(card.dataset.fsPrice) <= maxPrice;
      const show = matchCategory && matchQuery && matchSaved && matchPrice;
      card.hidden = !show;
      if (show) visible += 1;
    });
    const count = document.querySelector("[data-fs-count]");
    if (count) count.textContent = String(visible).padStart(2, "0");
    const empty = document.querySelector("[data-fs-empty]");
    if (empty) empty.hidden = visible !== 0;
    return visible;
  };

  const activeFilter = () =>
    document.querySelector("[data-fs-filter].is-active")?.dataset.fsFilter ||
    "all";

  const addBagItem = (item, size = "") => {
    const found = bag.find(
      (entry) => entry.id === item.id && (entry.size || "") === size,
    );
    if (found) found.qty += 1;
    else bag.push({ ...item, size, qty: 1 });
    renderBag();
    notify(`${item.name} added to your bag${size ? ` in size ${size}` : ""}.`);
  };

  const sortProducts = (sort = "featured") => {
    const grid = document.querySelector("[data-fs-products]");
    if (!grid) return;
    const ordered = [...grid.querySelectorAll("[data-fs-product]")].sort(
      (a, b) => {
        if (sort === "price-low")
          return Number(a.dataset.fsPrice) - Number(b.dataset.fsPrice);
        if (sort === "price-high")
          return Number(b.dataset.fsPrice) - Number(a.dataset.fsPrice);
        if (sort === "name")
          return a.dataset.fsName.localeCompare(b.dataset.fsName);
        return Number(a.dataset.fs - order) - Number(b.dataset.fs - order);
      },
    );
    ordered.forEach((card) => grid.append(card));
  };

  products.forEach((card, index) => {
    card.dataset.fsOrder = String(index);
  });

  products.forEach((card) => {
    const image = card.querySelector(".fs-product__image");
    const name = card.dataset.fsName;
    const id = card.dataset.fsId;
    if (image && !image.querySelector(".fs-product__open")) {
      const open = document.createElement("a");
      open.className = "fs-product__open";
      open.href = `product.html?id=${encodeURIComponent(id)}`;
      open.setAttribute("aria-label", `View ${name}`);
      image.prepend(open);
    }
    const title = card.querySelector(".fs-product__info h3");
    if (title && !title.querySelector("a")) {
      const link = document.createElement("a");
      link.href = `product.html?id=${encodeURIComponent(id)}`;
      link.textContent = name;
      title.replaceChildren(link);
    }
  });

  document
    .querySelector("[data-fs-price]")
    ?.addEventListener("change", (event) => {
      maxPrice =
        event.currentTarget.value === "all"
          ? Infinity
          : Number(event.currentTarget.value);
      filterProducts(
        activeFilter(),
        searchQuery,
        document.body.dataset.showSaved === "true",
      );
    });

  document
    .querySelector("[data-fs-sort]")
    ?.addEventListener("change", (event) => {
      sortProducts(event.currentTarget.value);
    });

  document
    .querySelector("[data-fs-clear-filters]")
    ?.addEventListener("click", () => {
      searchQuery = "";
      maxPrice = Infinity;
      document.body.dataset.showSaved = "false";
      const price = document.querySelector("[data-fs-price]");
      const sort = document.querySelector("[data-fs-sort]");
      if (price) price.value = "all";
      if (sort) sort.value = "featured";
      sortProducts("featured");
      document.querySelectorAll("[data-fs-filter]").forEach((filter) => {
        const active = filter.dataset.fsFilter === "all";
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      filterProducts("all", "", false);
    });

  document.querySelectorAll("[data-fs-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-fs-filter]").forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      filterProducts(
        button.dataset.fsFilter,
        searchQuery,
        document.body.dataset.showSaved === "true",
      );
    });
  });

  products.forEach((card) => {
    card.querySelector("[data-fs-add]")?.addEventListener("click", () => {
      const id = card.dataset.fsId;
      addBagItem({
        id,
        name: card.dataset.fsName,
        price: Number(card.dataset.fsPrice),
        image: card.dataset.fsImage,
        label: card.dataset.fsLabel,
      });
    });
    card.querySelector("[data-fs-save]")?.addEventListener("click", (event) => {
      const button = event.currentTarget;
      const id = card.dataset.fsId;
      const index = saved.findIndex((item) => item.id === id);
      if (index >= 0) {
        saved.splice(index, 1);
        notify(`${card.dataset.fsName} removed from saved pieces.`);
      } else {
        saved.push({
          id,
          name: card.dataset.fsName,
          price: Number(card.dataset.fsPrice),
          image: card.dataset.fsImage,
          label: card.dataset.fsLabel,
        });
        notify(`${card.dataset.fsName} saved for later.`);
      }
      updateCounters();
      if (document.body.dataset.showSaved === "true")
        filterProducts(activeFilter(), "", true);
      button.blur();
    });
  });

  const renderWishlist = () => {
    const grid = document.querySelector("[data-wishlist-grid]");
    if (!grid) return;
    const empty = document.querySelector("[data-wishlist-empty]");
    const count = document.querySelector("[data-wishlist-count]");
    if (count) count.textContent = String(saved.length).padStart(2, "0");
    if (empty) empty.hidden = saved.length > 0;
    grid.hidden = saved.length === 0;
    grid.innerHTML = saved
      .map(
        (item) =>
          `<article class="fs-wishlist-item" data-wishlist-item="${escapeHtml(item.id)}"><a class="fs-wishlist-item__image" href="product.html?id=${encodeURIComponent(item.id)}"><img src="../assets/images/${escapeHtml(item.image)}" alt="${escapeHtml(item.label || item.name)}" loading="lazy"><span>KEPT FOR LATER</span></a><div class="fs-wishlist-item__info"><small>MENTRON ATELIER / FAVOURITE</small><h3><a href="product.html?id=${encodeURIComponent(item.id)}">${escapeHtml(item.name)}</a></h3><strong>${money.format(Number(item.price) || 0)}</strong><div class="fs-wishlist-item__actions"><a href="product.html?id=${encodeURIComponent(item.id)}">View piece <i class="ri-arrow-right-up-line" aria-hidden="true"></i></a><button type="button" data-wishlist-remove="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)} from wishlist"><i class="ri-heart-3-fill" aria-hidden="true"></i><span>Remove</span></button></div></div></article>`,
      )
      .join("");
    if (!reducedMotion && window.gsap)
      window.gsap.from(grid.querySelectorAll(".fs-wishlist-item"), {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
      });
  };

  document
    .querySelector("[data-wishlist-grid]")
    ?.addEventListener("click", (event) => {
      const remove = event.target.closest("[data-wishlist-remove]");
      if (!remove) return;
      const item = saved.find(
        (entry) => entry.id === remove.dataset.wishlistRemove,
      );
      saved = saved.filter(
        (entry) => entry.id !== remove.dataset.wishlistRemove,
      );
      updateCounters();
      renderWishlist();
      notify(
        item
          ? `${item.name} removed from your wishlist.`
          : "Piece removed from your wishlist.",
      );
    });

  document
    .querySelector("[data-bag-items]")
    ?.addEventListener("click", (event) => {
      const remove = event.target.closest("[data-fs-remove]");
      if (!remove) return;
      bag = bag.filter(
        (item) =>
          item.id !== remove.dataset.fsRemove ||
          (remove.dataset.fsSize && item.size !== remove.dataset.fsSize),
      );
      renderBag();
    });

  const detailPage = document.querySelector(".fs-product-page");
  if (detailPage) {
    const catalog = {
      "sunday-blazer": {
        name: "The Sunday Blazer",
        category: "TAILORING / SOFT IVORY",
        price: 285,
        image: "look-ivory.png",
        label: "The Sunday Blazer in warm ivory linen",
        subtitle: "Relaxed linen blend, softly structured.",
        color: "Soft ivory",
        material: "Responsibly sourced linen blend",
        description:
          "A thoughtful layer with an easy shoulder, a quiet shape and room to move. Cut to come out often and stay in your wardrobe for years.",
        long: "The Sunday Blazer brings a softer point of view to everyday tailoring. A gently shaped shoulder and an easy, considered length give it structure without asking too much of the rest of your wardrobe.",
      },
      "off-duty-jacket": {
        name: "The Off-Duty Jacket",
        category: "LAYERS / ESPRESSO",
        price: 340,
        image: "look-leather.png",
        label: "The Off-Duty Jacket in espresso leather",
        subtitle: "Soft leather. Considered in every seam.",
        color: "Espresso",
        material: "Soft responsibly sourced leather with cotton lining",
        description:
          "A relaxed layer that sits somewhere between shirt and jacket. Easy over a tee, polished enough to take you into the evening.",
        long: "The Off-Duty Jacket is built around a clean, generous shape. Thoughtful seams and an easy drape make it a repeat layer through changing seasons.",
      },
      "long-weekend-coat": {
        name: "The Long Weekend Coat",
        category: "OUTERWEAR / CHARCOAL",
        price: 420,
        image: "look-coat.png",
        label: "The Long Weekend Coat in charcoal wool",
        subtitle: "Warm, light and ready for the long way.",
        color: "Charcoal",
        material: "Recycled wool blend with a smooth cupro lining",
        description:
          "A quietly confident coat with room for a knit and a little extra time outside. Warm without feeling heavy.",
        long: "A considered outer layer with a clean collar, generous pockets and a relaxed shape. Designed to bring ease to cold mornings and longer walks home.",
      },
      "everyday-uniform": {
        name: "The Everyday Uniform",
        category: "LAYERS / DEEP BURGUNDY",
        price: 195,
        image: "hero-campaign.png",
        label: "The Everyday Uniform styled in warm afternoon light",
        subtitle: "The piece you reach for without thinking.",
        color: "Deep burgundy",
        material: "Soft cotton twill with natural corozo buttons",
        description:
          "A dependable, easy layer with a little structure and plenty of room to make it your own.",
        long: "The Everyday Uniform is designed around the pieces already in your wardrobe. Wear it open, buttoned or layered; the shape stays easy and the details stay thoughtful.",
      },
      "sunday-knit": {
        name: "The Sunday Knit",
        category: "KNITWEAR / NATURAL",
        price: 225,
        image: "look-ivory.png",
        label: "The Sunday Knit in soft natural ivory",
        subtitle: "A soft layer for slower mornings.",
        color: "Natural ivory",
        material: "Traceable merino wool and organic cotton",
        description:
          "Soft, breathable knitwear with a relaxed shape that works from a quiet morning through the rest of the day.",
        long: "The Sunday Knit balances a soft hand feel with a shape that holds its own. A considered neckline and easy sleeve make it a natural layer in every season.",
      },
      "weekend-trouser": {
        name: "The Open Weekend Trouser",
        category: "TAILORING / CHARCOAL",
        price: 245,
        image: "look-coat.png",
        label: "The Open Weekend Trouser in charcoal",
        subtitle: "A relaxed fit with a clean, easy drape.",
        color: "Charcoal",
        material: "Linen and organic cotton blend",
        description:
          "An easy trouser with a straight, relaxed leg and thoughtful tailoring that feels comfortable all day.",
        long: "The Open Weekend Trouser brings a little more ease to tailoring. A clean waist and relaxed drape make it just as suited to a long day out as a slow one at home.",
      },
      "city-leather-shirt": {
        name: "The City Leather Shirt",
        category: "LAYERS / CHOCOLATE",
        price: 310,
        image: "look-leather.png",
        label: "The City Leather Shirt in chocolate",
        subtitle: "A shirt-jacket that does both, beautifully.",
        color: "Chocolate",
        material: "Supple leather with a responsibly sourced cotton lining",
        description:
          "A versatile shirt-jacket with a soft hand and a little structure. Wear it as a layer or let it do the work on its own.",
        long: "The City Leather Shirt borrows the ease of a favourite overshirt and gives it a more considered finish. Clean lines and generous cuffs keep it comfortable and versatile.",
      },
      "sunday-wrap-coat": {
        name: "The Sunday Wrap Coat",
        category: "OUTERWEAR / BURGUNDY",
        price: 485,
        image: "hero-campaign.png",
        label: "The Sunday Wrap Coat in deep burgundy",
        subtitle: "Beautifully warm, without feeling too much.",
        color: "Deep burgundy",
        material: "Responsible wool blend with recycled satin lining",
        description:
          "An easy wrap silhouette with a soft structure and considered warmth for the days that start early and end late.",
        long: "The Sunday Wrap Coat is shaped to feel generous and refined at once. A clean wrap front and thoughtful length make a confident layer for the whole season.",
      },
    };
    const requestedId = new URLSearchParams(window.location.search).get("id");
    const detailId = catalog[requestedId] ? requestedId : "sunday-blazer";
    const item = catalog[detailId];
    const setText = (selector, value) => {
      const element = detailPage.querySelector(selector);
      if (element) element.textContent = value;
    };
    setText("[data-detail-title]", item.name);
    setText("[data-detail-breadcrumb]", item.name);
    setText("[data-detail-category]", item.category);
    setText("[data-detail-subtitle]", item.subtitle);
    setText("[data-detail-price]", money.format(item.price));
    setText("[data-detail-description]", item.description);
    setText("[data-detail-long-description]", item.long);
    setText("[data-detail-material]", item.material);
    setText("[data-detail-colour]", item.color);
    document.title = `${item.name} | Mentron Atelier`;
    const mainImage = detailPage.querySelector("[data-detail-main-image]");
    if (mainImage) {
      mainImage.src = `../assets/images/${item.image}`;
      mainImage.alt = item.label;
    }
    const thumbs = [...detailPage.querySelectorAll("[data-detail-image]")];
    if (thumbs[0]) {
      thumbs[0].dataset.detailImage = item.image;
      thumbs[0].querySelector("img").src = `../assets/images/${item.image}`;
    }
    thumbs.forEach((button) =>
      button.addEventListener("click", () => {
        if (mainImage) {
          mainImage.src = `../assets/images/${button.dataset.detailImage}`;
          mainImage.alt = `${item.name} product view`;
        }
        thumbs.forEach((thumb) =>
          thumb.classList.toggle("is-active", thumb === button),
        );
      }),
    );
    let selectedSize = "S";
    const sizeButtons = [...detailPage.querySelectorAll("[data-detail-size]")];
    sizeButtons.forEach((button) =>
      button.addEventListener("click", () => {
        selectedSize = button.dataset.detailSize;
        sizeButtons.forEach((size) => {
          size.classList.toggle("is-active", size === button);
          size.setAttribute("aria-pressed", String(size === button));
        });
        setText("[data-detail-size-status]", `Size ${selectedSize} selected`);
      }),
    );
    const detailSave = detailPage.querySelector("[data-detail-save]");
    const detailSaved = () => saved.some((entry) => entry.id === detailId);
    const updateDetailSave = () => {
      if (!detailSave) return;
      const isSaved = detailSaved();
      detailSave.setAttribute("aria-pressed", String(isSaved));
      detailSave.classList.toggle("is-saved", isSaved);
      const icon = detailSave.querySelector("i");
      if (icon)
        icon.className = isSaved ? "ri-heart-3-fill" : "ri-heart-3-line";
    };
    updateDetailSave();
    detailSave?.addEventListener("click", () => {
      const id = detailId;
      const index = saved.findIndex((entry) => entry.id === id);
      if (index >= 0) {
        saved.splice(index, 1);
        notify(`${item.name} removed from saved pieces.`);
      } else {
        saved.push({
          id,
          name: item.name,
          price: item.price,
          image: item.image,
          label: item.label,
        });
        notify(`${item.name} saved for later.`);
      }
      updateCounters();
      updateDetailSave();
    });
    detailPage
      .querySelector("[data-detail-add]")
      ?.addEventListener("click", () => {
        const id = detailId;
        addBagItem(
          {
            id,
            name: item.name,
            price: item.price,
            image: item.image,
            label: item.label,
          },
          selectedSize,
        );
      });
    detailPage
      .querySelectorAll("[data-detail-colour-option]")
      .forEach((button) =>
        button.addEventListener("click", () => {
          detailPage
            .querySelectorAll("[data-detail-colour-option]")
            .forEach((swatch) =>
              swatch.classList.toggle("is-active", swatch === button),
            );
          setText("[data-detail-colour]", button.dataset.detailColourOption);
          const colorImage = button.dataset.detailColourOption
            .toLowerCase()
            .includes("espresso")
            ? "look-leather.png"
            : button.dataset.detailColourOption
                  .toLowerCase()
                  .includes("charcoal")
              ? "look-coat.png"
              : item.image;
          if (mainImage) {
            mainImage.src = `../assets/images/${colorImage}`;
            mainImage.alt = `${item.name} in ${button.dataset.detailColourOption}`;
          }
          thumbs.forEach((thumb) =>
            thumb.classList.toggle(
              "is-active",
              thumb.dataset.detailImage === colorImage,
            ),
          );
        }),
      );
  }

  const searchInput = document.querySelector("#fsSearchInput");
  const runSearch = () => {
    searchQuery = searchInput?.value || "";
    document.body.dataset.showSaved = "false";
    if (
      document.body.classList.contains("fs-product-page") ||
      document.body.classList.contains("fs-journal-page") ||
      document.body.classList.contains("fs-wishlist-page") ||
      document.body.classList.contains("fs-contact-page") ||
      document.body.classList.contains("fs-approach-page") ||
      document.body.classList.contains("fs-checkout-page")
    ) {
      window.location.href = `shop.html?q=${encodeURIComponent(searchQuery)}`;
      return;
    }
    document.querySelectorAll("[data-fs-filter]").forEach((filter) => {
      const active = filter.dataset.fsFilter === "all";
      filter.classList.toggle("is-active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    const count = filterProducts("all", searchQuery, false);
    window.bootstrap?.Modal.getOrCreateInstance(
      document.querySelector("#fsSearch"),
    )?.hide();
    document
      .querySelector("#shop-edit, #best-dressed, #collection-products")
      ?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    notify(
      count
        ? `${count} ${count === 1 ? "piece" : "pieces"} found.`
        : "No pieces found. Try another search.",
    );
  };
  document
    .querySelector("[data-fs-search]")
    ?.addEventListener("click", runSearch);
  searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") runSearch();
  });
  document
    .querySelector("#fsSearch")
    ?.addEventListener("shown.bs.modal", () => searchInput?.focus());

  document
    .querySelector("[data-fs-newsletter]")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = event.currentTarget.querySelector('input[type="email"]');
      const status = event.currentTarget.querySelector(
        "[data-fs-newsletter-status]",
      );
      if (status)
        status.textContent =
          "Thanks for your interest. Newsletter signup is ready to connect.";
      if (input) input.value = "";
      notify("Thanks — newsletter signup is ready to connect.");
    });

  document
    .querySelector("[data-fs-contact]")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const name = form.elements.name.value.trim();
      const status = form.querySelector("[data-fs-contact-status]");
      if (status)
        status.textContent = `Thanks, ${name}. Your note is ready for the Mentron Atelier team.`;
      form.reset();
      notify("Your note is ready for the Mentron Atelier team.");
    });
  document.querySelectorAll("[data-contact-topic]").forEach((link) => {
    link.addEventListener("click", () => {
      const topic = document.querySelector(
        '[data-fs-contact] select[name="topic"]',
      );
      if (topic) topic.value = link.dataset.contactTopic;
    });
  });

  document
    .querySelector("[data-checkout-items]")
    ?.addEventListener("click", (event) => {
      const control = event.target.closest(
        "[data-checkout-qty], [data-checkout-remove]",
      );
      if (!control) return;
      const itemId =
        control.dataset.checkoutId || control.dataset.checkoutRemove;
      const itemSize = control.dataset.checkoutSize || "";
      if (control.hasAttribute("data-checkout-remove")) {
        bag = bag.filter(
          (item) => item.id !== itemId || (item.size || "") !== itemSize,
        );
      } else {
        const item = bag.find(
          (entry) => entry.id === itemId && (entry.size || "") === itemSize,
        );
        if (item)
          item.qty = Math.max(
            1,
            (Number(item.qty) || 1) + Number(control.dataset.checkoutQty),
          );
      }
      renderBag();
    });

  document
    .querySelector("[data-fs-checkout]")
    ?.addEventListener("click", () => {
      if (!bag.length) {
        notify("Your bag is empty for now.");
        return;
      }
      window.location.href = "checkout.html";
    });
  document
    .querySelector("[data-fs-checkout-form]")
    ?.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = event.currentTarget.querySelector(
        "[data-checkout-status]",
      );
      if (status)
        status.textContent =
          "Your details are ready. This demo does not submit an order or process payment.";
    });

  const hero = document.querySelector(".fs-hero__swiper");
  if (hero && window.Swiper) {
    const swiper = new window.Swiper(hero, {
      loop: true,
      effect: "fade",
      speed: reducedMotion ? 0 : 900,
      fadeEffect: { crossFade: true },
      autoplay: reducedMotion
        ? false
        : { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: ".fs-hero__pagination", clickable: true },
      navigation: { prevEl: "[data-fs-prev]", nextEl: "[data-fs-next]" },
      keyboard: { enabled: true },
      a11y: { enabled: true },
    });
    hero.addEventListener("mouseenter", () => swiper.autoplay?.pause());
    hero.addEventListener("mouseleave", () => swiper.autoplay?.resume());
  }

  if (!reducedMotion && window.gsap) {
    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.from(".fs-hero__copy > *", {
      y: 20,
      duration: 0.85,
      stagger: 0.09,
      ease: "power3.out",
      delay: 0.12,
    });
    window.gsap.utils.toArray("[data-fs-reveal]").forEach((element) => {
      window.gsap.from(element, {
        y: 28,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: window.ScrollTrigger
          ? { trigger: element, start: "top 88%", once: true }
          : undefined,
      });
    });
    window.gsap.utils.toArray(".fs-product").forEach((element, index) => {
      window.gsap.from(element, {
        y: 24,
        duration: 0.65,
        delay: (index % 4) * 0.07,
        ease: "power2.out",
        scrollTrigger: window.ScrollTrigger
          ? { trigger: element, start: "top 92%", once: true }
          : undefined,
      });
    });
    window.gsap.utils.toArray(".fs-category").forEach((element, index) => {
      window.gsap.from(element, {
        y: 30,
        duration: 0.75,
        delay: index * 0.1,
        ease: "power2.out",
        scrollTrigger: window.ScrollTrigger
          ? { trigger: element, start: "top 88%", once: true }
          : undefined,
      });
    });
  }

  const fashionNav = document.querySelector("#fashionNav");
  const fashionNavToggle = document.querySelector(
    '[data-bs-target="#fashionNav"]',
  );
  fashionNav?.addEventListener("shown.bs.collapse", () =>
    fashionNavToggle?.setAttribute("aria-label", "Close navigation"),
  );
  fashionNav?.addEventListener("hidden.bs.collapse", () =>
    fashionNavToggle?.setAttribute("aria-label", "Open navigation"),
  );
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      fashionNav?.classList.contains("show") &&
      window.bootstrap
    ) {
      window.bootstrap.Collapse.getOrCreateInstance(fashionNav).hide();
      fashionNavToggle?.focus();
    }
  });
  document.querySelectorAll("#fashionNav a[href]").forEach((link) => {
    link.addEventListener("click", () => {
      if (fashionNav?.classList.contains("show") && window.bootstrap)
        window.bootstrap.Collapse.getOrCreateInstance(fashionNav).hide();
    });
  });

  const page = document.body.classList.contains("fs-product-page")
    ? "product"
    : document.body.classList.contains("fs-shop-page")
      ? "shop"
      : document.body.classList.contains("fs-collections-page")
        ? "collections"
        : "home";
  const currentPage = document.body.classList.contains("fs-journal-page")
    ? "journal"
    : document.body.classList.contains("fs-wishlist-page")
      ? "wishlist"
      : document.body.classList.contains("fs-contact-page")
        ? "contact"
        : document.body.classList.contains("fs-approach-page")
          ? "approach"
          : page;
  if (page === "shop" || page === "product" || page === "collections") {
    document
      .querySelectorAll(".fs-nav__cta, .fs-promo a, .fs-bag__empty a")
      .forEach((link) => {
        link.setAttribute(
          "href",
          page === "shop"
            ? "#shop-edit"
            : page === "collections"
              ? "#collection-products"
              : "shop.html",
        );
      });
  }
  document.querySelectorAll("[data-nav-page]").forEach((link) => {
    const active =
      link.dataset.navPage === (page === "product" ? "shop" : currentPage);
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  document.querySelectorAll('a[href^="index.html#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (page !== "home") return;
      const target = document.querySelector(
        link.getAttribute("href").replace("index.html", ""),
      );
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
      const collapse = document.querySelector("#fashionNav.show");
      if (collapse && window.bootstrap)
        window.bootstrap.Collapse.getOrCreateInstance(collapse).hide();
    });
  });

  document.querySelectorAll("[data-collection-jump]").forEach((link) => {
    link.addEventListener("click", () => {
      document
        .querySelector(`[data-fs-filter="${link.dataset.collectionJump}"]`)
        ?.click();
    });
  });

  const journalArticles = [
    ...document.querySelectorAll("[data-journal-article]"),
  ];
  if (journalArticles.length) {
    let journalCategory = "all";
    const journalSearch = document.querySelector("[data-journal-search]");
    const journalEmpty = document.querySelector("[data-journal-empty]");
    const filterJournal = () => {
      const query = (journalSearch?.value || "").trim().toLowerCase();
      let visible = 0;
      journalArticles.forEach((article) => {
        const matchesCategory =
          journalCategory === "all" ||
          article.dataset.journalCategory === journalCategory;
        const matchesQuery =
          !query ||
          `${article.dataset.journalTitle} ${article.textContent}`
            .toLowerCase()
            .includes(query);
        const show = matchesCategory && matchesQuery;
        article.hidden = !show;
        if (show) visible += 1;
      });
      if (journalEmpty) journalEmpty.hidden = visible > 0;
    };
    document.querySelectorAll("[data-journal-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        journalCategory = button.dataset.journalFilter;
        document.querySelectorAll("[data-journal-filter]").forEach((filter) => {
          const active = filter === button;
          filter.classList.toggle("is-active", active);
          filter.setAttribute("aria-pressed", String(active));
        });
        filterJournal();
      });
    });
    journalSearch?.addEventListener("input", filterJournal);
    const linkedStory = window.location.hash
      ? document.getElementById(window.location.hash.slice(1))
      : null;
    if (linkedStory) linkedStory.open = true;
  }

  updateCounters();
  renderBag();
  renderWishlist();
  if (document.body.classList.contains("fs-shop-page")) {
    const params = new URLSearchParams(window.location.search);
    const query = params.get("q") || "";
    if (query) {
      searchQuery = query;
      if (searchInput) searchInput.value = query;
      filterProducts("all", query, false);
    }
    if (params.get("saved") === "1") {
      document.body.dataset.showSaved = "true";
      filterProducts("all", query, true);
    }
  }
  if (document.body.classList.contains("fs-collections-page")) {
    const category = new URLSearchParams(window.location.search).get(
      "category",
    );
    if (category)
      document.querySelector(`[data-fs-filter="${category}"]`)?.click();
  }
})();
