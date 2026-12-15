/* ==========================================================================
   RUKKYS TREATS — BUSINESS DATA, ORDER BAG & INTERACTIONS
   ========================================================================== */

/**
 * BUSINESS STATUS SWITCH
 * Set to `false` while orders are temporarily paused.
 * Change to `true` when Rukkys Treats resumes accepting orders.
 */
const IS_ORDERS_OPEN = false;

/**
 * VERIFIED BUSINESS CONTACT DETAILS
 */
const WHATSAPP_NUMBER = "2349168148337";

/**
 * VERIFIED MENU DATA (From Rukkys Treats Price List & Drinks Menu)
 */
const MENU_ITEMS = [
  {
    id: "pomegranate-drink",
    name: "Pomegranate Drink",
    category: "drinks",
    categoryLabel: "Fruit Drink",
    size: "35 cl",
    price: 1000,
    image: "images/Pomegranate_drink.jpg",
    alt: "Rukkys Treats Pomegranate Fruit Drink 35cl bottle",
    description:
      "Rich, ruby-red pomegranate fruit drink freshly made with natural ingredients and served chilled.",
    highlights: ["35 cl bottle", "100% Fresh Ingredients", "Chilled & Refreshing"]
  },
  {
    id: "berry-drink",
    name: "Mixed Berry Drink",
    category: "drinks",
    categoryLabel: "Fruit Drink",
    size: "35 cl",
    price: 1000,
    image: "images/berry_drink.jpg",
    alt: "Rukkys Treats Mixed Berry Fruit Drink 35cl bottle",
    description:
      "A vibrant blend of strawberries, blueberries, raspberries, and blackberries bottled fresh.",
    highlights: ["35 cl bottle", "100% Fresh Ingredients", "Safe & Hygienic"]
  },
  {
    id: "lemon-drink",
    name: "Lemon Drink",
    category: "drinks",
    categoryLabel: "Fruit Drink",
    size: "35 cl",
    price: 1000,
    image: "images/lemon_drink.jpg",
    alt: "Rukkys Treats Lemon Fruit Drink 35cl bottle",
    description:
      "Crisp, bright, citrus-packed lemon refreshment made fresh for sunny Kaduna afternoons.",
    highlights: ["35 cl bottle", "Purely Natural", "Chilled & Refreshing"]
  },
  {
    id: "orange-drink",
    name: "Orange Drink",
    category: "drinks",
    categoryLabel: "Fruit Drink",
    size: "35 cl",
    price: 1000,
    image: "images/orange_drink.jpg",
    alt: "Rukkys Treats Orange Fruit Drink 35cl bottle",
    description:
      "Smooth, naturally sweet orange fruit drink bursting with fresh citrus goodness.",
    highlights: ["35 cl bottle", "100% Fresh Ingredients", "Made with Love"]
  },
  {
    id: "puff-6",
    name: "Glazed Puff Puff (6 Pieces)",
    category: "treats",
    categoryLabel: "Glazed Puff Puff",
    size: "6 Pieces",
    price: 1500,
    image: "images/puff_puff_6.jpg",
    placeholderType: "puff",
    alt: "Pack of 6 glazed puff puff",
    description:
      "Golden, soft, freshly fried puff puff finished with our signature sweet glaze.",
    highlights: ["6 pieces per pack", "Made Fresh Everyday", "Made with Love"]
  },
  {
    id: "puff-10",
    name: "Glazed Puff Puff (10 Pieces)",
    category: "treats",
    categoryLabel: "Glazed Puff Puff",
    size: "10 Pieces",
    price: 2500,
    image: "images/puff_puff_10.jpg",
    placeholderType: "puff",
    alt: "Pack of 10 glazed puff puff",
    description:
      "Generous 10-piece pack of warm, pillowy glazed puff puff — ideal for sharing.",
    highlights: ["10 pieces per pack", "Made Fresh Everyday", "Made with Love"]
  },
  {
    id: "zobo-small",
    name: "Homemade Zobo (Small Bottle)",
    category: "drinks",
    categoryLabel: "Homemade Zobo",
    size: "Small Bottle",
    price: 600,
    image: "images/zobo_small.jpg",
    placeholderType: "zobo",
    alt: "Small bottle of homemade Zobo",
    description:
      "Refreshing, deeply brewed homemade Zobo drink made with natural hibiscus and spices.",
    highlights: ["Small bottle", "Purely Natural", "Energy Boosting"]
  },
  {
    id: "zobo-big",
    name: "Homemade Zobo (Big Bottle)",
    category: "drinks",
    categoryLabel: "Homemade Zobo",
    size: "Big Bottle",
    price: 1000,
    image: "images/zobo_small.jpg",
    placeholderType: "zobo",
    alt: "Big bottle of homemade Zobo",
    description:
      "Larger bottle of our signature chilled homemade Zobo for extra refreshment.",
    highlights: ["Big bottle", "Purely Natural", "Energy Boosting"]
  },
  {
    id: "milk-cake",
    name: "Milk Cake",
    category: "treats",
    categoryLabel: "Sweet Treat",
    size: "1 Portion",
    price: 4000,
    image: "images/milk_cake.jpg",
    placeholderType: "cake",
    alt: "Slice of Milk Cake",
    description:
      "Rich, tender, milky cake baked fresh and crafted for pure indulgence.",
    highlights: ["Made Fresh Everyday", "Made with Love"]
  }
];

/**
 * SIP & BITE BUNDLES
 */
const BUNDLES = [
  {
    id: "bundle-sip-bite-classic",
    name: "Sip & Bite Classic",
    tag: "Puff Puff + Fruit Drink",
    description: "6 Pieces Glazed Puff Puff (₦1,500) + Any 35cl Fruit Drink (₦1,000).",
    price: 2500,
    image: "images/bundle_classic.jpg",
    fallback: "images/Pomegranate_drink.jpg"
  },
  {
    id: "bundle-zobo-crave",
    name: "Sip & Bite Zobo Combo",
    tag: "Puff Puff + Big Zobo",
    description: "6 Pieces Glazed Puff Puff (₦1,500) + Big Bottle Homemade Zobo (₦1,000).",
    price: 2500,
    image: "images/bundle_zobo.jpg",
    fallback: "images/zobo_small.jpg"
  },
  {
    id: "bundle-share-pack",
    name: "Sip & Bite Share Pack",
    tag: "Milk Cake + Big Zobo",
    description: "1 Slice Milk Cake (₦4,000) + Big Bottle Homemade Zobo (₦1,000).",
    price: 3500,
    image: "images/bundle_share.jpg",
    fallback: "images/berry_drink.jpg"
  }
];

/**
 * FLAVOUR EXPLORER DATA
 */
const FLAVOURS = {
  pomegranate: {
    itemId: "pomegranate-drink",
    badge: "35CL FRUIT DRINK",
    name: "Pomegranate Drink",
    desc: "Bold, ruby-red pomegranate refreshment crafted from fresh fruit and served ice-cold.",
    size: "35 cl",
    price: 1000,
    image: "images/Pomegranate_drink.jpg",
    placeholderType: "zobo",
    accentBg: "#FFF5F7",
    accentBorder: "#D2406B"
  },
  berry: {
    itemId: "berry-drink",
    badge: "35CL FRUIT DRINK",
    name: "Mixed Berry Drink",
    desc: "Sweet-tart medley of ripe berries blended for a deep purple, refreshing sip.",
    size: "35 cl",
    price: 1000,
    image: "images/berry_drink.jpg",
    placeholderType: "zobo",
    accentBg: "#F9F3FC",
    accentBorder: "#7B2CBF"
  },
  lemon: {
    itemId: "lemon-drink",
    badge: "35CL FRUIT DRINK",
    name: "Lemon Drink",
    desc: "Zesty, crisp, and invigorating lemon drink made from 100% fresh ingredients.",
    size: "35 cl",
    price: 1000,
    image: "images/lemon_drink.jpg",
    placeholderType: "zobo",
    accentBg: "#FFFDF2",
    accentBorder: "#D9A441"
  },
  orange: {
    itemId: "orange-drink",
    badge: "35CL FRUIT DRINK",
    name: "Orange Drink",
    desc: "Sun-ripened orange flavour squeezed and chilled for bright everyday refreshment.",
    size: "35 cl",
    price: 1000,
    image: "images/orange_drink.jpg",
    placeholderType: "zobo",
    accentBg: "#FFF8F0",
    accentBorder: "#E87A24"
  },
  zobo: {
    itemId: "zobo-big",
    badge: "HOMEMADE CLASSIC",
    name: "Homemade Zobo (Big Bottle)",
    desc: "Traditional spiced hibiscus Zobo brewed fresh in Kaduna — naturally energy boosting.",
    size: "Big Bottle",
    price: 1000,
    image: "images/zobo_small.jpg",
    placeholderType: "zobo",
    accentBg: "#FDF2F5",
    accentBorder: "#B0244F"
  }
};

/* ==========================================================================
   STATE
   ========================================================================== */
const cart = new Map(); // id -> { id, name, price, qty }
const bundleQuantities = new Map(BUNDLES.map((b) => [b.id, 1]));

/* ==========================================================================
   HELPERS
   ========================================================================== */
function formatNaira(amount) {
  return `₦${Number(amount).toLocaleString("en-NG")}`;
}

function getIllustratedSVG(type) {
  const icons = {
    puff: `<svg viewBox="0 0 120 120" width="96" height="96" fill="none" aria-hidden="true">
      <circle cx="44" cy="70" r="24" fill="#D9A441"/>
      <circle cx="76" cy="70" r="24" fill="#C9912E"/>
      <circle cx="60" cy="46" r="26" fill="#E3AE49"/>
      <path d="M36 62c14-6 24 10 38 4s20-10 26-2" stroke="#FBF4E6" stroke-width="7" stroke-linecap="round"/>
    </svg>`,
    zobo: `<svg viewBox="0 0 120 120" width="96" height="96" fill="none" aria-hidden="true">
      <rect x="46" y="16" width="28" height="10" rx="3" fill="#4A0E2A"/>
      <rect x="38" y="28" width="44" height="76" rx="14" fill="#B0244F"/>
      <rect x="44" y="48" width="32" height="30" rx="4" fill="#FBF4E6"/>
    </svg>`,
    cake: `<svg viewBox="0 0 120 120" width="96" height="96" fill="none" aria-hidden="true">
      <path d="M24 66 60 36l36 30v26H24V66Z" fill="#FBF4E6" stroke="#D2406B" stroke-width="4"/>
      <path d="M24 66h72" stroke="#D9A441" stroke-width="6"/>
      <circle cx="60" cy="34" r="7" fill="#D2406B"/>
    </svg>`,
    milk: `<svg viewBox="0 0 120 120" width="96" height="96" fill="none" aria-hidden="true">
      <rect x="46" y="16" width="28" height="10" rx="3" fill="#D2406B"/>
      <rect x="38" y="28" width="44" height="76" rx="14" fill="#FFFFFF" stroke="#D2406B" stroke-width="3"/>
      <rect x="44" y="50" width="32" height="26" rx="4" fill="#FCE4EA"/>
    </svg>`
  };
  return icons[type] || icons.zobo;
}

function buildPlaceholderHTML(type, tagText = "Freshly Prepared", minHeight = "") {
  const style = minHeight ? `style="min-height:${minHeight};"` : "";
  return `<div class="illustrated-placeholder" ${style}>
    ${getIllustratedSVG(type)}
    <span class="illustrated-placeholder__tag">${tagText}</span>
  </div>`;
}

function handleImgError(imgEl) {
  const fallbackSrc = imgEl.dataset.fallbackSrc;
  if (fallbackSrc && !imgEl.dataset.triedFallback) {
    imgEl.dataset.triedFallback = "true";
    imgEl.src = fallbackSrc;
    return;
  }
  const type = imgEl.dataset.placeholderType || "zobo";
  const tag = imgEl.dataset.placeholderTag || "Freshly Prepared";
  const minHeight = imgEl.dataset.minHeight || "";
  imgEl.outerHTML = buildPlaceholderHTML(type, tag, minHeight);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

/* ==========================================================================
   BUSINESS STATUS INITIALIZATION
   ========================================================================== */
function applyBusinessStatus() {
  const banner = document.getElementById("status-banner");
  const bannerText = document.getElementById("status-banner-text");
  const inlineNote = document.getElementById("inline-order-status-note");
  const drawerNotice = document.getElementById("drawer-pause-notice");
  const submitBtn = document.getElementById("whatsapp-submit-btn");

  if (!banner || !submitBtn) return;

  if (IS_ORDERS_OPEN) {
    banner.classList.add("is-open");
    banner.querySelector(".status-pill").innerHTML =
      '<span class="status-dot" aria-hidden="true"></span> Now Open for Orders';
    bannerText.textContent =
      "Fresh batches available in Malali, Kaduna. Add items to your bag and send your order on WhatsApp!";
    inlineNote.textContent =
      "Orders are open! Review your bag and tap Send Order via WhatsApp.";
    drawerNotice.hidden = true;
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Order via WhatsApp";
  } else {
    drawerNotice.hidden = false;
    submitBtn.disabled = true;
    submitBtn.textContent = "Orders Temporarily Paused";
  }
}

/* ==========================================================================
   RENDER MENU PRODUCTS
   ========================================================================== */
function renderProducts(filter = "all") {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const filtered =
    filter === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === filter);

  grid.innerHTML = filtered
    .map((item) => {
      const isTreat = item.category === "treats";
      const mediaContent = item.image
        ? `<img
             src="${item.image}"
             alt="${item.alt}"
             loading="lazy"
             data-placeholder-type="${item.placeholderType || "zobo"}"
             data-placeholder-tag="Freshly Prepared"
             onerror="handleImgError(this)"
           />`
        : buildPlaceholderHTML(item.placeholderType, "Freshly Prepared");

      return `
        <article class="product-card ${isTreat ? "product-card--treat" : ""}">
          <div class="product-card__media" data-open-modal="${item.id}" role="button" tabindex="0" aria-label="View details for ${item.name}">
            ${mediaContent}
            <span class="product-card__cat">${item.categoryLabel}</span>
            <span class="product-card__size">${item.size}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${item.name}</h3>
            <p class="product-card__desc">${item.description}</p>
            <div class="product-card__footer">
              <span class="product-card__price">${formatNaira(item.price)}</span>
              <div class="product-card__actions">
                <button type="button" class="btn-detail" data-open-modal="${item.id}">Details</button>
                <button type="button" class="btn-add" data-add-item="${item.id}">+ Add</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/* ==========================================================================
   RENDER BUNDLES
   ========================================================================== */
function renderBundles() {
  const grid = document.getElementById("bundles-grid");
  if (!grid) return;

  grid.innerHTML = BUNDLES.map((bundle) => {
    const qty = bundleQuantities.get(bundle.id) || 1;
    return `
      <article class="bundle-card">
        <div class="bundle-card__top">
          <img
            src="${bundle.image}"
            alt="${bundle.name}"
            class="bundle-card__thumb"
            loading="lazy"
            data-fallback-src="${bundle.fallback || "Pomegranate_drink.jpg"}"
            onerror="handleImgError(this)"
          />
          <div>
            <span class="bundle-card__tag">${bundle.tag}</span>
            <h3>${bundle.name}</h3>
          </div>
        </div>
        <p>${bundle.description}</p>
        <div class="bundle-card__controls">
          <span class="bundle-card__price">${formatNaira(bundle.price)}</span>
          <div class="qty-stepper" aria-label="Bundle quantity">
            <button type="button" data-bundle-dec="${bundle.id}" aria-label="Decrease quantity">−</button>
            <span id="bundle-qty-${bundle.id}">${qty}</span>
            <button type="button" data-bundle-inc="${bundle.id}" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn-add" data-add-bundle="${bundle.id}">Add Combo</button>
        </div>
      </article>
    `;
  }).join("");
}

/* ==========================================================================
   FLAVOUR EXPLORER INTERACTION
   ========================================================================== */
function selectFlavour(key) {
  const data = FLAVOURS[key];
  if (!data) return;

  document.querySelectorAll(".flavour-pill").forEach((btn) => {
    const active = btn.dataset.flavour === key;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  const stage = document.getElementById("flavour-stage");
  const media = document.getElementById("flavour-stage-media");
  const badge = document.getElementById("flavour-badge");
  const name = document.getElementById("flavour-name");
  const desc = document.getElementById("flavour-desc");
  const size = document.getElementById("flavour-size");
  const price = document.getElementById("flavour-price");
  const addBtn = document.getElementById("flavour-add-btn");

  stage.style.background = data.accentBg;
  stage.style.borderColor = data.accentBorder;

  if (data.image) {
    media.innerHTML = `<img
      src="${data.image}"
      alt="${data.name} bottle"
      data-placeholder-type="${data.placeholderType || "zobo"}"
      data-placeholder-tag="${data.name}"
      data-min-height="260px"
      onerror="handleImgError(this)"
    />`;
  } else {
    media.innerHTML = buildPlaceholderHTML(data.placeholderType || "zobo", data.name, "260px");
  }

  badge.textContent = data.badge;
  name.textContent = data.name;
  desc.textContent = data.desc;
  size.textContent = data.size;
  price.textContent = formatNaira(data.price);
  addBtn.dataset.quickAdd = data.itemId;
  addBtn.textContent = `Add ${data.name} — ${formatNaira(data.price)}`;
}

/* ==========================================================================
   CART / ORDER BAG LOGIC
   ========================================================================== */
function addToBag(id, name, price, qty = 1) {
  const existing = cart.get(id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.set(id, { id, name, price, qty });
  }
  updateBagUI();
  showToast(`Added ${qty} × ${name} to your bag`);
}

function updateItemQty(id, delta) {
  const item = cart.get(id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart.delete(id);
  }
  updateBagUI();
}

function updateBagUI() {
  let totalCount = 0;
  let subtotal = 0;

  cart.forEach((item) => {
    totalCount += item.qty;
    subtotal += item.price * item.qty;
  });

  const orderBar = document.getElementById("order-bar");
  if (orderBar) {
    orderBar.hidden = totalCount === 0;
    const barCount = document.getElementById("order-bar-count");
    const barTotal = document.getElementById("order-bar-total");
    if (barCount) barCount.textContent = totalCount;
    if (barTotal) barTotal.textContent = formatNaira(subtotal);
  }

  const headerCount = document.getElementById("header-bag-count");
  const inlineCount = document.getElementById("inline-bag-count");
  const bagSubtotal = document.getElementById("bag-subtotal");
  if (headerCount) headerCount.textContent = totalCount;
  if (inlineCount) inlineCount.textContent = totalCount;
  if (bagSubtotal) bagSubtotal.textContent = formatNaira(subtotal);

  const container = document.getElementById("bag-items-container");
  const summary = document.getElementById("bag-summary");
  if (!container || !summary) return;

  if (cart.size === 0) {
    container.innerHTML = `
      <div class="bag-empty">
        <p><strong>Your order bag is empty</strong></p>
        <p>Browse our glazed puff puff, Zobo, and fruit drinks to add items.</p>
      </div>
    `;
    summary.hidden = true;
    return;
  }

  summary.hidden = false;
  container.innerHTML = Array.from(cart.values())
    .map(
      (item) => `
      <div class="bag-item">
        <div class="bag-item__info">
          <strong>${item.name}</strong>
          <span>${formatNaira(item.price * item.qty)}</span>
        </div>
        <div class="qty-stepper">
          <button type="button" data-bag-dec="${item.id}" aria-label="Remove one ${item.name}">−</button>
          <span>${item.qty}</span>
          <button type="button" data-bag-inc="${item.id}" aria-label="Add one ${item.name}">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

/* ==========================================================================
   MODAL & DRAWER CONTROLS
   ========================================================================== */
function openProductModal(itemId) {
  const item = MENU_ITEMS.find((entry) => entry.id === itemId);
  if (!item) return;

  const modal = document.getElementById("product-modal");
  const body = document.getElementById("modal-body");

  const mediaHTML = item.image
    ? `<img
         src="${item.image}"
         alt="${item.alt}"
         data-placeholder-type="${item.placeholderType || "zobo"}"
         data-placeholder-tag="${item.size}"
         data-min-height="250px"
         onerror="handleImgError(this)"
       />`
    : buildPlaceholderHTML(item.placeholderType, item.size, "250px");

  body.innerHTML = `
    <div class="modal-detail-grid">
      <div class="modal-detail-media">${mediaHTML}</div>
      <div>
        <span class="eyebrow">${item.categoryLabel} • ${item.size}</span>
        <h3 id="modal-title" style="font-family:var(--font-display);font-size:1.75rem;margin:0 0 .5rem;">${item.name}</h3>
        <p style="color:var(--ink-muted);margin:0 0 1rem;">${item.description}</p>
        <ul style="padding-left:1.1rem;margin:0 0 1.25rem;font-size:.9rem;">
          ${item.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;">
          <strong style="font-family:var(--font-display);font-size:1.6rem;color:var(--raspberry);">${formatNaira(item.price)}</strong>
          <button type="button" class="btn btn--primary" data-modal-add="${item.id}">Add to Order</button>
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  if (modal) modal.hidden = true;
}

function openOrderDrawer() {
  document.getElementById("drawer-backdrop").hidden = false;
  document.getElementById("order-drawer").hidden = false;
  document.getElementById("open-bag-btn").setAttribute("aria-expanded", "true");
}

function closeOrderDrawer() {
  document.getElementById("drawer-backdrop").hidden = true;
  document.getElementById("order-drawer").hidden = true;
  document.getElementById("open-bag-btn").setAttribute("aria-expanded", "false");
}

/* ==========================================================================
   WHATSAPP ORDER SUBMISSION
   ========================================================================== */
function handleOrderSubmit(event) {
  event.preventDefault();
  const errorEl = document.getElementById("form-error");
  errorEl.hidden = true;

  if (!IS_ORDERS_OPEN) {
    errorEl.textContent = "Orders are currently paused. Please check back when Rukkys Treats reopens.";
    errorEl.hidden = false;
    return;
  }

  if (cart.size === 0) {
    errorEl.textContent = "Please add at least one item to your order bag.";
    errorEl.hidden = false;
    return;
  }

  const name = document.getElementById("cust-name").value.trim();
  const phone = document.getElementById("cust-phone").value.trim();
  const address = document.getElementById("cust-address").value.trim();
  const note = document.getElementById("cust-note").value.trim();

  if (!name || !phone || !address) {
    errorEl.textContent = "Please enter your name, phone number, and Kaduna address.";
    errorEl.hidden = false;
    return;
  }

  const lines = ["*NEW ORDER — RUKKYS TREATS*", ""];
  let total = 0;

  cart.forEach((item) => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;
    lines.push(`• ${item.qty}x ${item.name} — ${formatNaira(lineTotal)}`);
  });

  lines.push("", `*Total: ${formatNaira(total)}*`, "");
  lines.push(`*Customer:* ${name}`);
  lines.push(`*Phone:* ${phone}`);
  lines.push(`*Location:* ${address}`);
  if (note) lines.push(`*Note:* ${note}`);

  const encodedMessage = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, "_blank", "noopener,noreferrer");
}

/* ==========================================================================
   EVENT DELEGATION & BOOTSTRAP
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  applyBusinessStatus();
  renderProducts("all");
  renderBundles();
  updateBagUI();

  // Sticky Header Shadow on Scroll
  const header = document.getElementById("site-header");
  if (header) {
    window.addEventListener(
      "scroll",
      () => {
        header.classList.toggle("is-scrolled", window.scrollY > 16);
      },
      { passive: true }
    );
  }

  // Mobile Menu Toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
      mobileBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Category Filtering
  document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderProducts(tab.dataset.filter);
    });
  });

  // Flavour Pills
  document.querySelectorAll(".flavour-pill").forEach((pill) => {
    pill.addEventListener("click", () => selectFlavour(pill.dataset.flavour));
  });

  // Drawer & Modal Triggers (Null-safe)
  document.getElementById("open-bag-btn")?.addEventListener("click", openOrderDrawer);
  document.getElementById("inline-open-bag-btn")?.addEventListener("click", openOrderDrawer);
  document.getElementById("close-bag-btn")?.addEventListener("click", closeOrderDrawer);
  document.getElementById("drawer-backdrop")?.addEventListener("click", closeOrderDrawer);
  document.getElementById("modal-close-btn")?.addEventListener("click", closeProductModal);
  document.getElementById("order-bar")?.addEventListener("click", openOrderDrawer);
  document.getElementById("product-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "product-modal") closeProductModal();
  });

  // Keyboard Accessibility (Escape & Card Enter/Space)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeOrderDrawer();
    }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-open-modal]")) {
      e.preventDefault();
      openProductModal(e.target.dataset.openModal);
    }
  });

  // Global Delegated Clicks (Add to bag, Bundles, Modal, Cart Stepper)
  document.addEventListener("click", (e) => {
    const addId = e.target.closest("[data-add-item]")?.dataset.addItem;
    if (addId) {
      const item = MENU_ITEMS.find((entry) => entry.id === addId);
      if (item) addToBag(item.id, item.name, item.price, 1);
      return;
    }

    const quickAddId = e.target.closest("[data-quick-add]")?.dataset.quickAdd;
    if (quickAddId) {
      const item = MENU_ITEMS.find((entry) => entry.id === quickAddId);
      if (item) addToBag(item.id, item.name, item.price, 1);
      return;
    }

    const modalAddId = e.target.closest("[data-modal-add]")?.dataset.modalAdd;
    if (modalAddId) {
      const item = MENU_ITEMS.find((entry) => entry.id === modalAddId);
      if (item) {
        addToBag(item.id, item.name, item.price, 1);
        closeProductModal();
      }
      return;
    }

    const openModalId = e.target.closest("[data-open-modal]")?.dataset.openModal;
    if (openModalId) {
      openProductModal(openModalId);
      return;
    }

    const incBundle = e.target.closest("[data-bundle-inc]")?.dataset.bundleInc;
    if (incBundle) {
      const next = (bundleQuantities.get(incBundle) || 1) + 1;
      bundleQuantities.set(incBundle, next);
      document.getElementById(`bundle-qty-${incBundle}`).textContent = next;
      return;
    }

    const decBundle = e.target.closest("[data-bundle-dec]")?.dataset.bundleDec;
    if (decBundle) {
      const next = Math.max(1, (bundleQuantities.get(decBundle) || 1) - 1);
      bundleQuantities.set(decBundle, next);
      document.getElementById(`bundle-qty-${decBundle}`).textContent = next;
      return;
    }

    const addBundleId = e.target.closest("[data-add-bundle]")?.dataset.addBundle;
    if (addBundleId) {
      const bundle = BUNDLES.find((b) => b.id === addBundleId);
      const qty = bundleQuantities.get(addBundleId) || 1;
      if (bundle) addToBag(bundle.id, bundle.name, bundle.price, qty);
      return;
    }

    const bagInc = e.target.closest("[data-bag-inc]")?.dataset.bagInc;
    if (bagInc) {
      updateItemQty(bagInc, 1);
      return;
    }

    const bagDec = e.target.closest("[data-bag-dec]")?.dataset.bagDec;
    if (bagDec) {
      updateItemQty(bagDec, -1);
    }
  });

  // WhatsApp Form Submit
  document.getElementById("whatsapp-order-form")?.addEventListener("submit", handleOrderSubmit);

  // Subtle IntersectionObserver Scroll Reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
});