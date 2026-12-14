(() => {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const wishlistStorageKey = "mentron-living-wishlist";
  const readWishlist = () => {
    try {
      const saved = JSON.parse(
        window.localStorage.getItem(wishlistStorageKey) || "[]",
      );
      return Array.isArray(saved)
        ? saved.filter((item) => item && item.id && item.name)
        : [];
    } catch {
      return [];
    }
  };
  let wishlistItems = readWishlist();
  const saveWishlist = () => {
    try {
      window.localStorage.setItem(
        wishlistStorageKey,
        JSON.stringify(wishlistItems),
      );
    } catch {
      /* Keep this session usable when storage is unavailable. */
    }
    document.querySelectorAll("[data-wishlist-count]").forEach((node) => {
      node.textContent = String(wishlistItems.length);
    });
    document.querySelectorAll("[data-wishlist-total]").forEach((node) => {
      node.textContent = String(wishlistItems.length).padStart(2, "0");
    });
  };
  const toggleWishlistItem = (item) => {
    const existing = wishlistItems.findIndex((saved) => saved.id === item.id);
    if (existing >= 0) wishlistItems.splice(existing, 1);
    else wishlistItems.push(item);
    saveWishlist();
    renderWishlist();
    return existing < 0;
  };
  const getWishlistItem = (button) => {
    const card = button.closest("[data-product]");
    if (card) {
      const visual = card.querySelector(".f-product__visual");
      const priceText =
        card.querySelector(".f-product__details strong")?.textContent || "";
      const price = Number(
        card.dataset.price ||
          visual?.querySelector("[data-product-price]")?.dataset.productPrice ||
          priceText.match(/[\d,]+/)?.[0]?.replaceAll(",", "") ||
          0,
      );
      const titleLink = card.querySelector(".f-product__details h3 a");
      return {
        id: card.dataset.name.toLowerCase().includes("hollis")
          ? "hollis-sofa"
          : card.dataset.name
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, ""),
        name: card.dataset.name,
        category:
          card.querySelector(".f-product__details > small")?.textContent ||
          card.dataset.category ||
          "Furniture",
        price,
        visualClass:
          [...(visual?.classList || [])].find((name) =>
            name.startsWith("f-product__visual--"),
          ) || "f-product__visual--sofa",
        imageLabel: visual?.getAttribute("aria-label") || card.dataset.name,
        href:
          titleLink?.getAttribute("href") ||
          (card.dataset.name.toLowerCase().includes("hollis")
            ? "product-hollis-sofa.html"
            : "shop.html"),
      };
    }
    const title =
      document.querySelector("#f-detail-title")?.textContent?.trim() ||
      "Hollis 2-Seater Sofa";
    const priceText =
      document.querySelector("[data-detail-price]")?.textContent || "$2,140";
    return {
      id: "hollis-sofa",
      name: title,
      category: "Sofas / Hollis collection",
      price: Number(priceText.replace(/[^\d]/g, "")),
      visualClass: "f-product__visual--sofa",
      imageLabel: "Hollis sofa in natural boucle upholstery",
      href: "product-hollis-sofa.html",
    };
  };
  const renderWishlist = () => {
    const grid = document.querySelector("[data-wishlist-grid]");
    if (!grid) return;
    grid.replaceChildren();
    wishlistItems.forEach((item) => {
      const card = document.createElement("article");
      card.className = "f-product f-wishlist-card";
      const visual = document.createElement("div");
      visual.className = `f-product__visual ${item.visualClass || "f-product__visual--sofa"}`;
      visual.setAttribute("role", "img");
      visual.setAttribute("aria-label", item.imageLabel || item.name);
      const remove = document.createElement("button");
      remove.className = "f-product__wish";
      remove.type = "button";
      remove.setAttribute("aria-label", `Remove ${item.name} from wishlist`);
      remove.setAttribute("aria-pressed", "true");
      remove.dataset.wishlistRemove = item.id;
      remove.innerHTML = '<i class="ri-heart-3-fill" aria-hidden="true"></i>';
      const quick = document.createElement("button");
      quick.className = "f-product__quick";
      quick.type = "button";
      quick.dataset.addToBag = "";
      quick.dataset.productName = item.name;
      quick.dataset.productPrice = String(item.price);
      quick.innerHTML =
        'Add to bag <i class="ri-add-line" aria-hidden="true"></i>';
      visual.append(remove, quick);
      const details = document.createElement("div");
      details.className = "f-product__details";
      const category = document.createElement("small");
      category.textContent = item.category;
      const heading = document.createElement("h3");
      const link = document.createElement("a");
      link.href = item.href || "shop.html";
      link.textContent = item.name;
      heading.append(link);
      const price = document.createElement("strong");
      price.textContent = currency(item.price);
      details.append(category, heading, price);
      card.append(visual, details);
      grid.append(card);
    });
    const isEmpty = wishlistItems.length === 0;
    const empty = document.querySelector("[data-wishlist-empty]");
    const end = document.querySelector("[data-wishlist-end]");
    if (empty) empty.hidden = !isEmpty;
    if (end) end.hidden = isEmpty;
  };
  saveWishlist();

  if (window.Swiper && document.querySelector(".f-reviews-swiper")) {
    new Swiper(".f-reviews-swiper", {
      slidesPerView: 1.08,
      spaceBetween: 14,
      speed: 760,
      loop: true,
      grabCursor: true,
      autoplay: reducedMotion
        ? false
        : { delay: 4800, disableOnInteraction: false, pauseOnMouseEnter: true },
      navigation: { nextEl: ".f-review-next", prevEl: ".f-review-prev" },
      pagination: { el: ".f-review-pagination", clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1120: { slidesPerView: 3, spaceBetween: 17 },
      },
    });
  }

  if (window.Swiper && document.querySelector(".f-hero-swiper")) {
    new Swiper(".f-hero-swiper", {
      effect: "fade",
      fadeEffect: { crossFade: true },
      speed: reducedMotion ? 0 : 1050,
      loop: true,
      autoplay: reducedMotion
        ? false
        : { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: ".f-hero__slide-nav", clickable: true },
      allowTouchMove: true,
      keyboard: { enabled: true, onlyInViewport: true },
    });
  }

  if (!reducedMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".f-hero__copy > *, .f-hero__stats > span", {
      y: 24,
      autoAlpha: 0,
      duration: 0.8,
      stagger: 0.09,
      ease: "power3.out",
      delay: 0.12,
    });
    gsap.from(".f-hero__image", {
      scale: 1.055,
      duration: 1.5,
      ease: "power2.out",
    });
    const reveal = (selector, trigger, stagger = 0.09) => {
      const nodes = gsap.utils.toArray(selector);
      const triggerElement = document.querySelector(trigger);
      if (!nodes.length || !triggerElement) return;
      gsap.from(nodes, {
        y: 28,
        autoAlpha: 0,
        duration: 0.72,
        stagger,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger, start: "top 84%", once: true },
      });
    };
    reveal(
      ".f-shop-intro__main, .f-shop-catalog__heading",
      ".f-shop-intro",
      0.1,
    );
    reveal(".f-shop-grid .f-product", ".f-shop-catalog", 0.06);
    reveal(".f-shop-note .f-container > *", ".f-shop-note", 0.08);
    reveal(".f-detail-gallery, .f-detail-info", ".f-product-detail", 0.12);
    reveal(
      ".f-detail-reviews__head, .f-review-summary, .f-detail-review-grid article",
      ".f-detail-reviews",
      0.08,
    );
    reveal(".f-related-product", ".f-detail-related", 0.07);
    reveal(
      ".f-contact-hero__layout, .f-contact-main__layout > *",
      ".f-contact-hero",
      0.12,
    );
    reveal(".f-contact-studio__layout > *", ".f-contact-studio", 0.12);
    reveal(".f-contact-care__grid > *", ".f-contact-care", 0.08);
    reveal(
      ".f-journal-hero__layout, .f-journal-feature__image, .f-journal-feature__copy",
      ".f-journal-hero",
      0.12,
    );
    reveal(".f-journal-list__head, .f-journal-card", ".f-journal-list", 0.07);
    reveal(".f-journal-signoff .f-container > *", ".f-journal-signoff", 0.08);
    reveal(
      ".f-story-hero__layout > *, .f-story-origin__layout > *",
      ".f-story-hero",
      0.12,
    );
    reveal(".f-story-craft__layout > *", ".f-story-craft", 0.12);
    reveal(".f-story-values__grid article", ".f-story-values", 0.08);
    reveal(
      ".f-collection-hero__copy > *, .f-collection-hero__visual",
      ".f-collection-hero",
      0.11,
    );
    reveal(
      ".f-collection-rooms .f-section-head, .f-collection-room-grid .f-category",
      ".f-collection-rooms",
      0.08,
    );
    reveal(
      ".f-collection-feature__image, .f-collection-feature__copy > *",
      ".f-collection-feature",
      0.1,
    );
    reveal(
      ".f-collection-signoff .f-container > *",
      ".f-collection-signoff",
      0.1,
    );
    reveal(".f-room-hero__copy > *, .f-room-hero__image", ".f-room-hero", 0.1);
    reveal(
      ".f-room-products .f-section-head, .f-room-product-grid .f-product",
      ".f-room-products",
      0.06,
    );
    reveal(".f-account-hero__heading > *", ".f-account-hero", 0.1);
    reveal(".f-account-card, .f-account-aside", ".f-account-main", 0.12);
    reveal(".f-section-head, .f-category", ".f-collections", 0.08);
    reveal(
      ".f-material-strip__group:first-child > *",
      ".f-material-strip",
      0.06,
    );
    reveal(".f-product-toolbar", ".f-bestsellers", 0.06);
    reveal(".f-product", ".f-bestsellers", 0.075);
    reveal(".f-story__images, .f-story__copy", ".f-story", 0.15);
    reveal(".f-review", ".f-reviews", 0.1);
    reveal(".f-values__grid article", ".f-values", 0.08);
    reveal(".f-newsletter__inner > *", ".f-newsletter", 0.13);
    const heroImage = document.querySelector(".f-hero__image");
    if (heroImage)
      gsap.to(heroImage, {
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: ".f-hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
  }

  document.querySelectorAll("#furnitureNav .nav-link").forEach((link) =>
    link.addEventListener("click", () => {
      const nav = document.querySelector("#furnitureNav");
      if (nav?.classList.contains("show") && window.bootstrap)
        bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }),
  );
  const currentPath = window.location.pathname;
  const currentNavPage = currentPath.endsWith("/contact.html")
    ? "contact"
    : currentPath.endsWith("/journal.html")
      ? "journal"
      : currentPath.endsWith("/story.html")
        ? "story"
        : currentPath.endsWith("/collections.html")
          ? "collections"
          : currentPath.endsWith("/shop.html") ||
              currentPath.endsWith("/category.html") ||
              currentPath.includes("/product-")
            ? "shop"
            : "home";
  document.querySelectorAll("[data-nav-page]").forEach((link) => {
    const active = link.dataset.navPage === currentNavPage;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  const products = [...document.querySelectorAll("[data-product]")];
  const filterButtons = [...document.querySelectorAll("[data-product-filter]")];
  const resultCount = document.querySelector("[data-product-count]");
  const categoryPage = document.querySelector("[data-category-page]");
  const roomDefinitions = {
    living: {
      title: "Living room",
      kicker: "Furniture for gathering",
      copy: "A softer place to land, a table to bring everyone around and details that make the room feel like yours.",
      image: "one",
      label: "Warm, considered furniture in a light-filled living room",
    },
    bedroom: {
      title: "Bedroom",
      kicker: "Made for slower mornings",
      copy: "Create a restful corner with tactile materials, gentle light and useful pieces that make the everyday feel easier.",
      image: "two",
      label: "Natural linen and warm wood in a restful bedroom",
    },
    dining: {
      title: "Dining room",
      kicker: "For meals that become memories",
      copy: "Bring people together around enduring forms, natural finishes and the kind of comfort that invites one more conversation.",
      image: "three",
      label: "A natural oak dining table in a bright, welcoming room",
    },
    workspace: {
      title: "Work & study",
      kicker: "Thoughtful pieces for focus",
      copy: "Make space for good ideas with considered desks, comfortable seating and calm details that help you settle in.",
      image: "four",
      label: "A calm home workspace with a walnut desk and natural light",
    },
  };
  const requestedRoom =
    new URLSearchParams(window.location.search).get("room") || "living";
  const activeRoom = categoryPage
    ? roomDefinitions[requestedRoom]
      ? requestedRoom
      : "living"
    : null;
  let activeCategory = "all";
  let searchTerm = "";

  if (categoryPage && activeRoom) {
    const room = roomDefinitions[activeRoom];
    document
      .querySelectorAll("[data-room-title], [data-room-breadcrumb]")
      .forEach((node) => {
        node.textContent = room.title;
      });
    const kicker = document.querySelector("[data-room-kicker]");
    const copy = document.querySelector("[data-room-copy]");
    const image = document.querySelector("[data-room-image]");
    if (kicker) kicker.textContent = room.kicker;
    if (copy) copy.textContent = room.copy;
    if (image) {
      image.className = `f-room-hero__image f-room-hero__image--${room.image}`;
      image.setAttribute("aria-label", room.label);
    }
    document.title = `${room.title} Furniture | Mentron Living`;
  }

  const applyProductFilters = () => {
    let visibleCount = 0;
    products.forEach((product) => {
      const matchesCategory =
        activeCategory === "all" || product.dataset.category === activeCategory;
      const matchesRoom =
        !activeRoom ||
        (product.dataset.rooms || "").split(",").includes(activeRoom);
      const matchesText =
        !searchTerm || product.dataset.name.toLowerCase().includes(searchTerm);
      const visible = matchesCategory && matchesRoom && matchesText;
      product.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (resultCount)
      resultCount.textContent = String(visibleCount).padStart(2, "0");
    const roomCount = document.querySelector("[data-room-count]");
    if (roomCount)
      roomCount.textContent = `${String(visibleCount).padStart(2, "0")} considered pieces`;
    const emptyState = document.querySelector("[data-shop-empty]");
    if (emptyState) emptyState.hidden = visibleCount > 0;
  };

  if (categoryPage) applyProductFilters();

  filterButtons.forEach((button) =>
    button.addEventListener("click", () => {
      activeCategory = button.dataset.productFilter;
      searchTerm = "";
      if (searchInput) searchInput.value = "";
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      applyProductFilters();
    }),
  );

  document
    .querySelector("[data-filter-toggle]")
    ?.addEventListener("click", (event) => {
      const button = event.currentTarget;
      const filters = document.querySelector("#fShopFilters");
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      filters?.classList.toggle("is-collapsed", expanded);
    });

  const productGrid = document.querySelector("#fProductGrid");
  const initialProductOrder = [...products];
  document.querySelector("#fShopSort")?.addEventListener("change", (event) => {
    const mode = event.currentTarget.value;
    const sorted = [...products];
    if (mode === "price-low")
      sorted.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
    if (mode === "price-high")
      sorted.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
    if (mode === "name")
      sorted.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
    if (mode === "featured")
      sorted.splice(0, sorted.length, ...initialProductOrder);
    sorted.forEach((product) => productGrid?.append(product));
  });
  document.querySelectorAll("[data-shop-view]").forEach((button) =>
    button.addEventListener("click", () => {
      const listMode = button.dataset.shopView === "list";
      productGrid?.classList.toggle("is-list", listMode);
      document.querySelectorAll("[data-shop-view]").forEach((view) => {
        const active = view === button;
        view.classList.toggle("is-active", active);
        view.setAttribute("aria-pressed", String(active));
      });
    }),
  );

  const sofaMain = document.querySelector("[data-sofa-main]");
  document.querySelectorAll("[data-sofa-view]").forEach((button) =>
    button.addEventListener("click", () => {
      if (sofaMain) sofaMain.style.backgroundPosition = button.dataset.sofaView;
      document.querySelectorAll("[data-sofa-view]").forEach((view) => {
        const active = view === button;
        view.classList.toggle("is-active", active);
        view.setAttribute("aria-pressed", String(active));
      });
    }),
  );

  document.querySelectorAll("[data-color-label]").forEach((button) =>
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-color-label]").forEach((swatch) => {
        const active = swatch === button;
        swatch.classList.toggle("is-active", active);
        swatch.setAttribute("aria-pressed", String(active));
      });
      const label = document.querySelector("[data-sofa-color-label]");
      if (label) label.textContent = button.dataset.colorLabel;
    }),
  );

  document.querySelectorAll("[data-sofa-size]").forEach((button) =>
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-sofa-size]").forEach((size) => {
        const active = size === button;
        size.classList.toggle("is-active", active);
        size.setAttribute("aria-pressed", String(active));
      });
      const price = Number(button.dataset.price);
      const name = `Hollis ${button.dataset.sizeLabel} Sofa`;
      const priceNode = document.querySelector("[data-detail-price]");
      const addButton = document.querySelector(".f-detail-add");
      const title = document.querySelector("#f-detail-title");
      if (priceNode) priceNode.textContent = currency(price);
      if (addButton) {
        addButton.dataset.productPrice = String(price);
        addButton.dataset.productName = name;
      }
      if (title) title.textContent = name;
    }),
  );

  document.querySelectorAll("[data-quantity-step]").forEach((button) =>
    button.addEventListener("click", () => {
      const output = document.querySelector("[data-quantity]");
      if (!output) return;
      const quantity = Math.max(
        1,
        Number(output.textContent) + Number(button.dataset.quantityStep),
      );
      output.textContent = String(quantity);
    }),
  );

  document
    .querySelector("[data-detail-wish]")
    ?.addEventListener("click", (event) => {
      const button = event.currentTarget;
      const selected = toggleWishlistItem(getWishlistItem(button));
      button.setAttribute("aria-pressed", String(selected));
      const icon = button.querySelector("i");
      icon?.classList.toggle("ri-heart-3-fill", selected);
      icon?.classList.toggle("ri-heart-3-line", !selected);
      button.lastChild.textContent = selected
        ? " Saved to wishlist"
        : " Add to wishlist";
    });
  const detailWishButton = document.querySelector("[data-detail-wish]");
  if (detailWishButton) {
    const saved = wishlistItems.some((item) => item.id === "hollis-sofa");
    detailWishButton.setAttribute("aria-pressed", String(saved));
    detailWishButton
      .querySelector("i")
      ?.classList.toggle("ri-heart-3-fill", saved);
    detailWishButton
      .querySelector("i")
      ?.classList.toggle("ri-heart-3-line", !saved);
    detailWishButton.lastChild.textContent = saved
      ? " Saved to wishlist"
      : " Add to wishlist";
  }

  document.querySelectorAll("[data-filter-link]").forEach((link) =>
    link.addEventListener("click", () => {
      const requested = link.dataset.filterLink;
      const matchingButton = filterButtons.find(
        (button) => button.dataset.productFilter === requested,
      );
      (matchingButton || filterButtons[0])?.click();
    }),
  );

  const journalCards = [...document.querySelectorAll("[data-journal-card]")];
  const journalCount = document.querySelector("[data-journal-count]");
  const journalEmpty = document.querySelector("[data-journal-empty]");
  document.querySelectorAll("[data-journal-filter]").forEach((button) =>
    button.addEventListener("click", () => {
      const category = button.dataset.journalFilter;
      let visible = 0;
      document.querySelectorAll("[data-journal-filter]").forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      journalCards.forEach((card) => {
        const show =
          category === "all" || card.dataset.journalCategory === category;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (journalCount)
        journalCount.textContent = String(visible).padStart(2, "0");
      if (journalEmpty) journalEmpty.hidden = visible > 0;
    }),
  );

  const searchInput = document.querySelector("#fSearchInput");
  const runSearch = () => {
    searchTerm = (searchInput?.value || "").trim().toLowerCase();
    activeCategory = "all";
    filterButtons.forEach((button, index) => {
      const active = index === 0;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    applyProductFilters();
    bootstrap.Modal.getOrCreateInstance(
      document.querySelector("#fSearch"),
    ).hide();
    (
      document.querySelector("#best-sellers") ||
      document.querySelector("#f-shop-title")
    )?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    searchInput?.blur();
  };
  document
    .querySelector("[data-search-submit]")
    ?.addEventListener("click", runSearch);
  searchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      runSearch();
    }
  });
  document
    .querySelector("#fSearch")
    ?.addEventListener("shown.bs.modal", () => searchInput?.focus());

  const wishButtons = [...document.querySelectorAll(".f-product__wish")];
  wishButtons.forEach((button) => {
    const saved = wishlistItems.some(
      (item) => item.id === getWishlistItem(button).id,
    );
    button.setAttribute("aria-pressed", String(saved));
    button.querySelector("i")?.classList.toggle("ri-heart-3-fill", saved);
    button.querySelector("i")?.classList.toggle("ri-heart-3-line", !saved);
    button.addEventListener("click", () => {
      const selected = toggleWishlistItem(getWishlistItem(button));
      button.setAttribute("aria-pressed", String(selected));
      button.querySelector("i")?.classList.toggle("ri-heart-3-fill", selected);
      button.querySelector("i")?.classList.toggle("ri-heart-3-line", !selected);
    });
  });

  const cart = new Map();
  const bagItems = document.querySelector("#fBagItems");
  const bagTotal = document.querySelector("#fBagSubtotal");
  const currency = (value) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);
  const paintBag = () => {
    const count = [...cart.values()].reduce(
      (sum, item) => sum + item.quantity,
      0,
    );
    const subtotal = [...cart.values()].reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    document.querySelectorAll("[data-cart-count]").forEach((node) => {
      node.textContent = String(count);
    });
    if (bagTotal) bagTotal.textContent = currency(subtotal);
    if (!bagItems) return;
    const empty = bagItems.querySelector(".f-bag__empty");
    if (empty) empty.hidden = count > 0;
    bagItems.querySelectorAll(".f-bag__item").forEach((node) => node.remove());
    cart.forEach((item) => {
      const row = document.createElement("div");
      row.className = "f-bag__item";
      const info = document.createElement("span");
      const title = document.createElement("b");
      title.textContent = item.name;
      const quantity = document.createElement("small");
      quantity.textContent = `Quantity ${item.quantity}`;
      info.append(title, quantity);
      const price = document.createElement("strong");
      price.textContent = currency(item.price * item.quantity);
      row.append(info, price);
      bagItems.append(row);
    });
  };

  renderWishlist();
  document
    .querySelector("[data-wishlist-grid]")
    ?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-wishlist-remove]");
      if (!button) return;
      const id = button.dataset.wishlistRemove;
      wishlistItems = wishlistItems.filter((item) => item.id !== id);
      saveWishlist();
      renderWishlist();
    });

  document.querySelectorAll("[data-add-to-bag]").forEach((button) =>
    button.addEventListener("click", () => {
      const name = button.dataset.productName;
      const price = Number(button.dataset.productPrice);
      const item = cart.get(name) || { name, price, quantity: 0 };
      const quantityOutput = document.querySelector("[data-quantity]");
      item.quantity += quantityOutput
        ? Math.max(1, Number(quantityOutput.textContent))
        : 1;
      cart.set(name, item);
      paintBag();
      const toast = document.querySelector("#fToast");
      const toastMessage = document.querySelector("[data-toast-message]");
      if (toastMessage) toastMessage.textContent = `${name} added to your bag.`;
      if (toast && window.bootstrap)
        bootstrap.Toast.getOrCreateInstance(toast, { delay: 2400 }).show();
    }),
  );

  document.querySelector("[data-checkout]")?.addEventListener("click", () => {
    const toast = document.querySelector("#fToast");
    const toastMessage = document.querySelector("[data-toast-message]");
    if (toastMessage)
      toastMessage.textContent =
        "Checkout is a storefront preview and is not connected yet.";
    if (toast && window.bootstrap)
      bootstrap.Toast.getOrCreateInstance(toast, { delay: 3200 }).show();
  });

  const newsletter = document.querySelector("#fNewsletter");
  newsletter?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!newsletter.reportValidity()) return;
    const status = document.querySelector("#fNewsletterStatus");
    if (status)
      status.textContent =
        "Thank you — you’re on the list. (Preview form; no email was sent.)";
    newsletter.reset();
  });

  const contactForm = document.querySelector("#fContactForm");
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const status = document.querySelector("#fContactStatus");
    if (status)
      status.textContent =
        "Thanks for your note. This preview form does not send messages yet.";
    contactForm.reset();
  });

  const accountForms = [...document.querySelectorAll("[data-account-form]")];
  document.querySelectorAll("[data-account-mode]").forEach((tab) =>
    tab.addEventListener("click", () => {
      const mode = tab.dataset.accountMode;
      document.querySelectorAll("[data-account-mode]").forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
      });
      accountForms.forEach((form) => {
        form.hidden = form.dataset.accountForm !== mode;
      });
    }),
  );
  document.querySelectorAll("[data-password-toggle]").forEach((button) =>
    button.addEventListener("click", () => {
      const input = button
        .closest(".f-account-password")
        ?.querySelector("input");
      if (!input) return;
      const showing = input.type === "password";
      input.type = showing ? "text" : "password";
      button.setAttribute(
        "aria-label",
        showing ? "Hide password" : "Show password",
      );
      const icon = button.querySelector("i");
      icon?.classList.toggle("ri-eye-line", !showing);
      icon?.classList.toggle("ri-eye-off-line", showing);
    }),
  );
  accountForms.forEach((form) =>
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = form.querySelector("[data-account-status]");
      if (status)
        status.textContent =
          "This storefront preview does not connect to an account service yet.";
      form.reset();
      form.querySelectorAll("[data-password-toggle]").forEach((button) => {
        const input = button
          .closest(".f-account-password")
          ?.querySelector("input");
        if (input) input.type = "password";
        button.setAttribute("aria-label", "Show password");
        button
          .querySelector("i")
          ?.classList.replace("ri-eye-off-line", "ri-eye-line");
      });
    }),
  );
})();
