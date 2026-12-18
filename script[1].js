/* ==========================================================================
   MINU CLOTHING — STOREFRONT & MULTI-STAGE ACCESS PORTAL
   Pure ES6+ Vanilla JavaScript • GitHub Pages Compatible
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CURATED PRODUCT CATALOG (INDIAN LUXURY & CONTEMPORARY FASHION)
     ------------------------------------------------------------------------ */
  const PRODUCTS = [
    {
      id: 'mc-01',
      name: 'Burgundy Zari Silk Bandhgala',
      category: "Men's Fashion",
      price: 6499,
      originalPrice: 8999,
      rating: 4.9,
      isNew: true,
      isBestSeller: true,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Deep Burgundy', 'Midnight Ink'],
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=800&q=80',
      description: 'Hand-tailored raw silk bandhgala jacket featuring subtle tonal zari piping, structured shoulders, and breathable Bemberg lining for evening celebrations.'
    },
    {
      id: 'mc-02',
      name: 'Crimson Mulmul Anarkali Ensemble',
      category: "Women's Fashion",
      price: 5299,
      originalPrice: 7499,
      rating: 4.9,
      isNew: true,
      isBestSeller: true,
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['Crimson', 'Dark Wine'],
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      description: 'Fluid 24-kali handwoven Mulmul cotton Anarkali paired with an organza dupatta finished with delicate gota border detailing.'
    },
    {
      id: 'mc-03',
      name: 'Handloom Linen Mandarin Shirt',
      category: 'Casual Wear',
      price: 2499,
      originalPrice: 3299,
      rating: 4.8,
      isNew: true,
      isBestSeller: false,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Light Blush', 'Ivory Sand'],
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
      description: 'Pure Bengal flax-linen shirt with a clean band collar, mother-of-pearl buttons, and enzyme-washed softness engineered for warm climates.'
    },
    {
      id: 'mc-04',
      name: 'Atelier Heavyweight Boxy Hoodie',
      category: 'Streetwear',
      price: 3199,
      originalPrice: 4499,
      rating: 4.8,
      isNew: false,
      isBestSeller: true,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Dark Wine', 'Charcoal'],
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
      description: '460 GSM combed French terry drop-shoulder silhouette with tonal raised puff embroidery and double-lined structured hood.'
    },
    {
      id: 'mc-05',
      name: 'Chanderi Silk Draped Saree Set',
      category: "Women's Fashion",
      price: 7899,
      originalPrice: 10999,
      rating: 5.0,
      isNew: true,
      isBestSeller: true,
      sizes: ['Free Size'],
      colors: ['Soft Pink', 'Crimson'],
      image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80',
      description: 'Luminous Chanderi silk-cotton saree with hand-knotted tassels and an unstitched raw silk blouse piece woven by master artisans.'
    },
    {
      id: 'mc-06',
      name: 'Tailored Pleated Wool-Blend Trousers',
      category: "Men's Fashion",
      price: 3499,
      originalPrice: 4799,
      rating: 4.7,
      isNew: false,
      isBestSeller: false,
      sizes: ['30', '32', '34', '36'],
      colors: ['Deep Burgundy', 'Espresso'],
      image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
      description: 'Single-pleat tapered trousers featuring an extended waistband tab, fluid drape, and wrinkle-resistant tropical weave.'
    },
    {
      id: 'mc-07',
      name: 'Suede & Brass Structured Tote',
      category: 'Accessories',
      price: 3899,
      originalPrice: 5499,
      rating: 4.9,
      isNew: false,
      isBestSeller: true,
      sizes: ['One Size'],
      colors: ['Dark Wine', 'Burgundy'],
      image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80',
      description: 'Architectural vegan suede and full-grain trim tote with brushed antique brass hardware and dedicated laptop sleeve.'
    },
    {
      id: 'mc-08',
      name: 'Parachute Cargo Utility Joggers',
      category: 'Streetwear',
      price: 2899,
      originalPrice: 3999,
      rating: 4.7,
      isNew: true,
      isBestSeller: false,
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Deep Burgundy', 'Obsidian'],
      image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=800&q=80',
      description: 'Crisp cotton-nylon ripstop utility trousers with articulated knees, toggle ankle cuffs, and concealed gusset pockets.'
    },
    {
      id: 'mc-09',
      name: 'Relaxed Cotton-Modal Lounge Co-ord',
      category: 'Casual Wear',
      price: 2799,
      originalPrice: 3699,
      rating: 4.8,
      isNew: false,
      isBestSeller: false,
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Light Blush', 'Soft Pink'],
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
      description: 'Butter-soft modal-cotton resort shirt and wide-leg trouser duo designed for effortless travel and elevated off-duty days.'
    },
    {
      id: 'mc-10',
      name: 'Hand-Printed Pashmina Modal Stole',
      category: 'Accessories',
      price: 1899,
      originalPrice: 2599,
      rating: 4.9,
      isNew: true,
      isBestSeller: false,
      sizes: ['One Size'],
      colors: ['Crimson', 'Blush Rose'],
      image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=800&q=80',
      description: 'Featherlight modal-cashmere blend stole featuring heritage botanical motifs and hand-rolled edges.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. 6-STAGE VERIFICATION CONFIGURATION (CASE-INSENSITIVE MATCHING)
     ------------------------------------------------------------------------ */
  const VERIFICATION_STAGES = [
    {
      stage: 1,
      badge: 'STAGE 1 VERIFICATION',
      title: '1. stage private password',
      desc: 'Enter your private password',
      placeholder: 'Enter private password',
      inputType: 'password',
      expected: 'minu 2009'
    },
    {
      stage: 2,
      badge: 'STAGE 2 VERIFICATION',
      title: 'Stage 2 secondary security PIN',
      desc: 'Enter your secondary security pin',
      placeholder: 'Enter secondary security pin',
      inputType: 'password',
      expected: '909182'
    },
    {
      stage: 3,
      badge: 'STAGE 3 VERIFICATION',
      title: 'Stage 3 custom secondary question',
      desc: 'Which is your favorite village?',
      placeholder: 'Enter your answer',
      inputType: 'text',
      expected: 'Delora'
    },
    {
      stage: 4,
      badge: 'STAGE 4 VERIFICATION',
      title: 'Stage 4 additional verification code',
      desc: 'Enter your additional verification code',
      placeholder: 'Enter additional verification code',
      inputType: 'password',
      expected: 'minudarkcode01'
    },
    {
      stage: 5,
      badge: 'STAGE 5 VERIFICATION',
      title: 'Stage 5 confirmation challenge',
      desc: 'Enter your confirmation verification link.www',
      placeholder: 'Enter confirmation verification link.www',
      inputType: 'text',
      expected: 'linkminuwww'
    },
    {
      stage: 6,
      badge: 'STAGE 6 VERIFICATION',
      title: 'Stage 6 Final access verification',
      desc: 'Enter your final verification code',
      placeholder: 'Enter your final verification code',
      inputType: 'password',
      expected: 'Launch-2009'
    }
  ];

  const DEFAULT_PORTAL_LINK = 'https://minuclothing-portal.example.com';

  /* ------------------------------------------------------------------------
     3. APPLICATION STATE & STORAGE KEYS
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    CART: 'minu_clothing_cart_v1',
    WISHLIST: 'minu_clothing_wishlist_v1',
    ACTIVE_PORTAL_LINK: 'minu_clothing_active_portal_link_v1',
    PORTAL_HISTORY: 'minu_clothing_portal_links_v1'
  };

  const state = {
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    cart: loadStorage(STORAGE_KEYS.CART, []),
    wishlist: loadStorage(STORAGE_KEYS.WISHLIST, []),
    activePortalLink: loadStringStorage(STORAGE_KEYS.ACTIVE_PORTAL_LINK, DEFAULT_PORTAL_LINK),
    portalHistory: loadStorage(STORAGE_KEYS.PORTAL_HISTORY, []),
    vaultStageIndex: 0,
    logoTapCount: 0,
    logoTapTimer: null
  };

  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function loadStringStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw && raw.trim() ? raw.trim() : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      if (typeof value === 'string') {
        localStorage.setItem(key, value);
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch {
      showToast('Local storage quota exceeded.', true);
    }
  }

  function formatINR(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function calcDiscount(price, original) {
    return Math.round(((original - price) / original) * 100);
  }

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = String(str);
    return div.innerHTML;
  }

  /* ------------------------------------------------------------------------
     4. TOAST NOTIFICATIONS
     ------------------------------------------------------------------------ */
  function showToast(message, isError = false) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast${isError ? ' error' : ''}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  /* ------------------------------------------------------------------------
     5. CATALOG RENDERING, FILTERING, SEARCH & SORTING
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();

    let list = PRODUCTS.filter((item) => {
      const matchesCategory =
        state.activeCategory === 'all' || item.category === state.activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (state.sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }

  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const resultsText = document.getElementById('resultsCountText');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const items = getFilteredProducts();

    resultsText.textContent = `Showing ${items.length} ${items.length === 1 ? 'piece' : 'pieces'}${
      state.activeCategory !== 'all' ? ` in ${state.activeCategory}` : ''
    }`;

    resetBtn.hidden = state.activeCategory === 'all' && !state.searchQuery.trim();

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="glass-panel" style="grid-column: 1 / -1; padding: 3rem; text-align: center;">
          <h3 style="font-family: var(--font-display); font-size: 1.75rem; margin-bottom: 0.5rem;">No Matching Pieces Found</h3>
          <p style="color: var(--soft-pink); margin-bottom: 1.25rem;">Try clearing your search term or switching to another curated category.</p>
          <button type="button" class="btn btn-primary" id="emptyResetBtn">View Full Collection</button>
        </div>
      `;
      const emptyReset = document.getElementById('emptyResetBtn');
      if (emptyReset) emptyReset.addEventListener('click', resetFilters);
      return;
    }

    grid.innerHTML = items
      .map((product) => {
        const discount = calcDiscount(product.price, product.originalPrice);
        const isWishlisted = state.wishlist.includes(product.id);
        return `
          <article class="product-card" data-id="${product.id}">
            <div class="product-media" data-open-product="${product.id}">
              <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
              <span class="discount-badge">-${discount}%</span>
              <button
                type="button"
                class="wishlist-card-btn ${isWishlisted ? 'active' : ''}"
                data-wishlist-id="${product.id}"
                aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>
            </div>
            <div class="product-body">
              <div class="product-meta-top">
                <span>${escapeHTML(product.category)}</span>
                <span class="product-rating">★ ${product.rating.toFixed(1)}</span>
              </div>
              <h3 class="product-title" data-open-product="${product.id}">${escapeHTML(product.name)}</h3>
              <div class="product-price-row">
                <span class="price-current">${formatINR(product.price)}</span>
                <span class="price-original">${formatINR(product.originalPrice)}</span>
              </div>
              <div class="product-card-actions">
                <button type="button" class="add-cart-btn" data-quick-add="${product.id}">Add to Bag</button>
                <button type="button" class="quick-view-btn" data-open-product="${product.id}">Details</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderHighlightBands() {
    const newArrivalsEl = document.getElementById('newArrivalsList');
    const bestSellersEl = document.getElementById('bestSellersList');

    const renderMiniCard = (item) => `
      <div class="mini-product-card">
        <img src="${item.image}" alt="${escapeHTML(item.name)}" loading="lazy" />
        <div class="mini-product-info">
          <h4>${escapeHTML(item.name)}</h4>
          <span>${escapeHTML(item.category)} • ★ ${item.rating.toFixed(1)}</span>
          <strong>${formatINR(item.price)}</strong>
        </div>
        <button type="button" class="btn btn-glass btn-sm" data-open-product="${item.id}">View</button>
      </div>
    `;

    newArrivalsEl.innerHTML = PRODUCTS.filter((p) => p.isNew)
      .slice(0, 3)
      .map(renderMiniCard)
      .join('');

    bestSellersEl.innerHTML = PRODUCTS.filter((p) => p.isBestSeller)
      .slice(0, 3)
      .map(renderMiniCard)
      .join('');
  }

  function setCategoryFilter(category) {
    state.activeCategory = category;
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.filter === category);
    });
    renderProducts();
  }

  function resetFilters() {
    state.activeCategory = 'all';
    state.searchQuery = '';
    state.sortBy = 'featured';
    document.getElementById('catalogSearchInput').value = '';
    document.getElementById('globalSearchInput').value = '';
    document.getElementById('sortSelect').value = 'featured';
    setCategoryFilter('all');
  }

  /* ------------------------------------------------------------------------
     6. PRODUCT DETAIL MODAL
     ------------------------------------------------------------------------ */
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    const backdrop = document.getElementById('productModalBackdrop');
    const body = document.getElementById('productModalBody');
    const discount = calcDiscount(product.price, product.originalPrice);

    let selectedSize = product.sizes[0];
    let selectedColor = product.colors[0];
    let quantity = 1;

    body.innerHTML = `
      <div>
        <img src="${product.image}" alt="${escapeHTML(product.name)}" class="modal-product-img" />
      </div>
      <div class="modal-details">
        <span class="section-tag">${escapeHTML(product.category)} • ★ ${product.rating.toFixed(1)}</span>
        <h2 id="modalProductTitle">${escapeHTML(product.name)}</h2>
        <div class="modal-price-box">
          <span class="price-current" style="font-size: 1.4rem;">${formatINR(product.price)}</span>
          <span class="price-original">${formatINR(product.originalPrice)}</span>
          <span class="discount-badge" style="position: static;">Save ${discount}%</span>
        </div>
        <p class="modal-desc">${escapeHTML(product.description)}</p>

        <div class="selector-group">
          <span class="selector-label">Select Size</span>
          <div class="option-chips" id="modalSizeChips">
            ${product.sizes
              .map(
                (sz, idx) =>
                  `<button type="button" class="option-chip ${idx === 0 ? 'active' : ''}" data-size="${escapeHTML(sz)}">${escapeHTML(sz)}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="selector-group">
          <span class="selector-label">Select Colorway</span>
          <div class="option-chips" id="modalColorChips">
            ${product.colors
              .map(
                (col, idx) =>
                  `<button type="button" class="option-chip ${idx === 0 ? 'active' : ''}" data-color="${escapeHTML(col)}">${escapeHTML(col)}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="selector-group">
          <span class="selector-label">Quantity</span>
          <div class="qty-stepper">
            <button type="button" id="modalQtyMinus" aria-label="Decrease quantity">−</button>
            <span id="modalQtyValue">1</span>
            <button type="button" id="modalQtyPlus" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <div class="modal-cta-row">
          <button type="button" class="btn btn-primary" id="modalAddToCartBtn">Add to Cart</button>
          <button type="button" class="btn btn-glass" id="modalBuyNowBtn">Buy Now</button>
        </div>
      </div>
    `;

    body.querySelectorAll('#modalSizeChips .option-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.size;
        body.querySelectorAll('#modalSizeChips .option-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    body.querySelectorAll('#modalColorChips .option-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.color;
        body.querySelectorAll('#modalColorChips .option-chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    const qtyDisplay = document.getElementById('modalQtyValue');
    document.getElementById('modalQtyMinus').addEventListener('click', () => {
      if (quantity > 1) {
        quantity -= 1;
        qtyDisplay.textContent = String(quantity);
      }
    });

    document.getElementById('modalQtyPlus').addEventListener('click', () => {
      if (quantity < 10) {
        quantity += 1;
        qtyDisplay.textContent = String(quantity);
      }
    });

    document.getElementById('modalAddToCartBtn').addEventListener('click', () => {
      addToCart(product.id, selectedSize, selectedColor, quantity);
      closeProductModal();
    });

    document.getElementById('modalBuyNowBtn').addEventListener('click', () => {
      addToCart(product.id, selectedSize, selectedColor, quantity);
      closeProductModal();
      openCartDrawer();
    });

    backdrop.hidden = false;
    modal.hidden = false;
  }

  function closeProductModal() {
    document.getElementById('productModalBackdrop').hidden = true;
    document.getElementById('productModal').hidden = true;
  }

  /* ------------------------------------------------------------------------
     7. SHOPPING CART & WISHLIST MANAGEMENT
     ------------------------------------------------------------------------ */
  function addToCart(productId, size, color, quantity = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const chosenSize = size || product.sizes[0];
    const chosenColor = color || product.colors[0];
    const key = `${product.id}__${chosenSize}__${chosenColor}`;

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.quantity += quantity;
    } else {
      state.cart.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: chosenSize,
        color: chosenColor,
        quantity
      });
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI(true);
    showToast(`Added "${product.name}" to your bag.`);
  }

  function updateCartQuantity(key, delta) {
    const index = state.cart.findIndex((item) => item.key === key);
    if (index === -1) return;

    state.cart[index].quantity += delta;
    if (state.cart[index].quantity <= 0) {
      state.cart.splice(index, 1);
    }

    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI(false);
  }

  function removeFromCart(key) {
    state.cart = state.cart.filter((item) => item.key !== key);
    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI(false);
    showToast('Item removed from shopping bag.');
  }

  function clearCart() {
    if (state.cart.length === 0) return;
    state.cart = [];
    saveStorage(STORAGE_KEYS.CART, state.cart);
    updateCartUI(false);
    showToast('Shopping bag cleared.');
  }

  function updateCartUI(animateBadge = false) {
    const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= 2999 ? 0 : 199;
    const total = subtotal + shipping;

    const badge = document.getElementById('cartCount');
    badge.textContent = String(totalCount);
    if (animateBadge) {
      badge.classList.remove('bump');
      void badge.offsetWidth;
      badge.classList.add('bump');
    }

    document.getElementById('cartDrawerSubtitle').textContent = `${totalCount} ${
      totalCount === 1 ? 'item' : 'items'
    } selected`;
    document.getElementById('cartSubtotal').textContent = formatINR(subtotal);
    document.getElementById('cartShipping').textContent =
      shipping === 0 ? 'Complimentary' : formatINR(shipping);
    document.getElementById('cartTotal').textContent = formatINR(total);

    const container = document.getElementById('cartItemsContainer');
    const footer = document.getElementById('cartFooter');

    if (state.cart.length === 0) {
      footer.hidden = true;
      container.innerHTML = `
        <div class="empty-state-box">
          <h4 style="font-family: var(--font-display); font-size: 1.5rem; color: var(--neutral-white); margin-bottom: 0.4rem;">Your Bag is Empty</h4>
          <p style="font-size: 0.88rem; margin-bottom: 1.25rem;">Explore our latest tailored silhouettes and artisanal weaves.</p>
          <button type="button" class="btn btn-primary" id="emptyCartShopBtn">Explore Collection</button>
        </div>
      `;
      const shopBtn = document.getElementById('emptyCartShopBtn');
      if (shopBtn) {
        shopBtn.addEventListener('click', () => {
          closeCartDrawer();
          document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        });
      }
      return;
    }

    footer.hidden = false;
    container.innerHTML = state.cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${escapeHTML(item.name)}" />
          <div class="cart-item-info">
            <h4>${escapeHTML(item.name)}</h4>
            <p class="cart-item-meta">Size: ${escapeHTML(item.size)} • ${escapeHTML(item.color)}</p>
            <strong>${formatINR(item.price * item.quantity)}</strong>
            <div class="cart-item-controls">
              <div class="mini-qty">
                <button type="button" data-cart-dec="${escapeHTML(item.key)}" aria-label="Decrease quantity">−</button>
                <span>${item.quantity}</span>
                <button type="button" data-cart-inc="${escapeHTML(item.key)}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="text-btn" data-cart-remove="${escapeHTML(item.key)}">Remove</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  function toggleWishlist(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const exists = state.wishlist.includes(productId);
    if (exists) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast(`Removed "${product.name}" from wishlist.`);
    } else {
      state.wishlist.push(productId);
      showToast(`Saved "${product.name}" to wishlist.`);
    }

    saveStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateWishlistBadge();
    renderProducts();
  }

  function updateWishlistBadge() {
    document.getElementById('wishlistCount').textContent = String(state.wishlist.length);
  }

  function openWishlistModal() {
    const listEl = document.getElementById('wishlistList');
    const savedProducts = PRODUCTS.filter((p) => state.wishlist.includes(p.id));

    if (savedProducts.length === 0) {
      listEl.innerHTML = `<p style="color: var(--soft-pink); padding: 1.5rem 0;">Your wishlist is currently empty. Tap the heart icon on any garment to save it for later.</p>`;
    } else {
      listEl.innerHTML = savedProducts
        .map(
          (item) => `
          <div class="mini-product-card">
            <img src="${item.image}" alt="${escapeHTML(item.name)}" />
            <div class="mini-product-info">
              <h4>${escapeHTML(item.name)}</h4>
              <span>${escapeHTML(item.category)} • ${formatINR(item.price)}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-wish-to-cart="${item.id}">Move to Bag</button>
            <button type="button" class="text-btn" data-wish-remove="${item.id}">Remove</button>
          </div>
        `
        )
        .join('');
    }

    document.getElementById('wishlistBackdrop').hidden = false;
    document.getElementById('wishlistModal').hidden = false;
  }

  function closeWishlistModal() {
    document.getElementById('wishlistBackdrop').hidden = true;
    document.getElementById('wishlistModal').hidden = true;
  }

  /* ------------------------------------------------------------------------
     8. NAVIGATION DRAWERS & SEARCH
     ------------------------------------------------------------------------ */
  function openMobileDrawer() {
    const drawer = document.getElementById('mobileDrawer');
    document.getElementById('mobileBackdrop').hidden = false;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById('mobileDrawer');
    document.getElementById('mobileBackdrop').hidden = true;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    document.getElementById('cartBackdrop').hidden = false;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    document.getElementById('cartBackdrop').hidden = true;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  /* ------------------------------------------------------------------------
     9. DISCREET HIDDEN ACTIVATION & 6-STAGE VERIFICATION
     ------------------------------------------------------------------------ */
  function initHiddenActivation() {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        openVaultVerification();
      }
      if (e.key === 'Escape') {
        closeProductModal();
        closeWishlistModal();
        closeCartDrawer();
        closeMobileDrawer();
      }
    });

    const logo = document.getElementById('brandLogo');
    if (!logo) return;

    logo.setAttribute('draggable', 'false');

    logo.addEventListener('dragstart', (e) => {
      e.preventDefault();
    });

    logo.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
    });

    logo.addEventListener('click', (e) => {
      e.preventDefault();
      state.logoTapCount += 1;
      clearTimeout(state.logoTapTimer);

      if (state.logoTapCount >= 5) {
        state.logoTapCount = 0;
        openVaultVerification();
        return;
      }

      state.logoTapTimer = setTimeout(() => {
        state.logoTapCount = 0;
      }, 1800);
    });
  }

  function openVaultVerification() {
    state.vaultStageIndex = 0;
    renderVaultStage();
    document.getElementById('vaultVerificationOverlay').hidden = false;
    document.getElementById('vaultStageInput').focus();
  }

  function closeVaultVerification() {
    document.getElementById('vaultVerificationOverlay').hidden = true;
    document.getElementById('vaultStageInput').value = '';
    document.getElementById('vaultErrorMsg').textContent = '';
  }

  function renderVaultStage() {
    const stageData = VERIFICATION_STAGES[state.vaultStageIndex];
    const input = document.getElementById('vaultStageInput');
    const toggleBtn = document.getElementById('toggleVaultVisBtn');

    document.getElementById('vaultStageTypeBadge').textContent = stageData.badge;
    document.getElementById('vaultStageTitle').textContent = stageData.title;
    document.getElementById('vaultStageDesc').textContent = stageData.desc;
    document.getElementById('vaultErrorMsg').textContent = '';
    document.getElementById('vaultProgressLabel').textContent = `Stage ${stageData.stage} of ${VERIFICATION_STAGES.length}`;

    input.value = '';
    input.type = stageData.inputType;
    input.placeholder = stageData.placeholder;
    toggleBtn.textContent = stageData.inputType === 'password' ? 'Show' : 'Hide';

    const dots = document.querySelectorAll('#vaultProgressSteps .step-dot');
    dots.forEach((dot, idx) => {
      dot.classList.remove('active', 'completed');
      if (idx < state.vaultStageIndex) dot.classList.add('completed');
      if (idx === state.vaultStageIndex) dot.classList.add('active');
    });
  }

  function handleVaultSubmit(e) {
    e.preventDefault();
    const stageData = VERIFICATION_STAGES[state.vaultStageIndex];
    const inputEl = document.getElementById('vaultStageInput');
    const errorEl = document.getElementById('vaultErrorMsg');

    const entered = inputEl.value.trim().toLowerCase();
    const expected = stageData.expected.trim().toLowerCase();

    if (!entered) {
      errorEl.textContent = 'Please enter the required value to continue.';
      return;
    }

    if (entered !== expected) {
      errorEl.textContent = `Stage ${stageData.stage} verification failed. Access to next stage denied.`;
      inputEl.value = '';
      inputEl.focus();
      return;
    }

    if (state.vaultStageIndex < VERIFICATION_STAGES.length - 1) {
      state.vaultStageIndex += 1;
      renderVaultStage();
      document.getElementById('vaultStageInput').focus();
    } else {
      closeVaultVerification();
      openPrivateDashboard();
      showToast('Access granted.');
    }
  }

  /* ------------------------------------------------------------------------
     10. PRIVATE ACCESS PORTAL — EDITABLE LINK & LAUNCH DARK WEB
     ------------------------------------------------------------------------ */
  function validateExternalUrl(rawInput) {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      return { valid: false, error: 'Please enter a valid website URL.' };
    }

    const lower = trimmed.toLowerCase();
    if (
      lower.startsWith('javascript:') ||
      lower.startsWith('data:') ||
      lower.startsWith('vbscript:') ||
      lower.startsWith('file:')
    ) {
      return { valid: false, error: 'Unsafe scheme rejected. Only HTTP and HTTPS URLs are allowed.' };
    }

    let parsed;
    try {
      parsed = new URL(trimmed);
    } catch {
      return { valid: false, error: 'Invalid URL format. Include https:// or http:// (e.g., https://example.com).' };
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { valid: false, error: 'Only HTTP and HTTPS links are supported.' };
    }

    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return { valid: false, error: 'Please enter a valid domain name.' };
    }

    return { valid: true, url: parsed.href };
  }

  function syncActivePortalUI() {
    const linkTextEl = document.getElementById('activePortalLinkText');
    const launchBtn = document.getElementById('launchDarkWebBtn');
    const editInput = document.getElementById('portalLinkInput');

    linkTextEl.textContent = state.activePortalLink;
    launchBtn.href = state.activePortalLink;
    editInput.value = state.activePortalLink;
  }

  function openPrivateDashboard() {
    syncActivePortalUI();
    renderPortalHistory();
    document.getElementById('privateDashboard').hidden = false;
  }

  function closePrivateDashboard() {
    document.getElementById('privateDashboard').hidden = true;
    document.getElementById('urlFormError').textContent = '';
  }

  function handleSaveEditedLink(e) {
    e.preventDefault();
    const editInput = document.getElementById('portalLinkInput');
    const errorEl = document.getElementById('urlFormError');
    const validation = validateExternalUrl(editInput.value);

    if (!validation.valid) {
      errorEl.textContent = validation.error;
      editInput.focus();
      showToast(validation.error, true);
      return;
    }

    errorEl.textContent = '';
    state.activePortalLink = validation.url;
    saveStorage(STORAGE_KEYS.ACTIVE_PORTAL_LINK, state.activePortalLink);

    const record = {
      id: 'portal-' + Date.now(),
      url: validation.url,
      updatedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
      })
    };

    state.portalHistory.unshift(record);
    saveStorage(STORAGE_KEYS.PORTAL_HISTORY, state.portalHistory);

    syncActivePortalUI();
    renderPortalHistory();
    showToast('Destination link updated.');
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('Link copied to clipboard.'))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast('Link copied to clipboard.');
    } catch {
      showToast('Unable to copy link automatically.', true);
    }
    temp.remove();
  }

  function renderPortalHistory() {
    const listEl = document.getElementById('linkHistoryList');
    if (state.portalHistory.length === 0) {
      listEl.innerHTML = `<p style="color: var(--soft-pink); font-size: 0.88rem; padding: 1rem 0;">No link updates recorded yet.</p>`;
      return;
    }

    listEl.innerHTML = state.portalHistory
      .map(
        (item) => `
        <div class="history-item">
          <div class="history-item-top">
            <strong>Saved Destination</strong>
            <span>${escapeHTML(item.updatedAt)}</span>
          </div>
          <p class="history-item-url">${escapeHTML(item.url)}</p>
          <div class="history-item-actions">
            <button type="button" class="btn btn-primary btn-sm" data-hist-use="${escapeHTML(item.url)}">Set Active</button>
            <button type="button" class="btn btn-glass btn-sm" data-hist-copy="${escapeHTML(item.url)}">Copy Link</button>
            <button type="button" class="btn btn-outline btn-sm" data-hist-del="${escapeHTML(item.id)}">Delete</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     11. SCROLL REVEAL & EVENT WIRING
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function bindEvents() {
    const searchToggle = document.getElementById('searchToggleBtn');
    const searchDrawer = document.getElementById('searchDrawer');
    const globalSearch = document.getElementById('globalSearchInput');
    const catalogSearch = document.getElementById('catalogSearchInput');

    searchToggle.addEventListener('click', () => {
      searchDrawer.hidden = !searchDrawer.hidden;
      if (!searchDrawer.hidden) globalSearch.focus();
    });

    document.getElementById('closeSearchBtn').addEventListener('click', () => {
      searchDrawer.hidden = true;
    });

    document.getElementById('clearSearchBtn').addEventListener('click', () => {
      state.searchQuery = '';
      globalSearch.value = '';
      catalogSearch.value = '';
      renderProducts();
    });

    const syncSearch = (val) => {
      state.searchQuery = val;
      globalSearch.value = val;
      catalogSearch.value = val;
      renderProducts();
    };

    globalSearch.addEventListener('input', (e) => {
      syncSearch(e.target.value);
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    catalogSearch.addEventListener('input', (e) => syncSearch(e.target.value));

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });

    document.getElementById('categoryFilterBar').addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (pill) setCategoryFilter(pill.dataset.filter);
    });

    document.getElementById('resetFiltersBtn').addEventListener('click', resetFilters);

    document.querySelectorAll('.category-card').forEach((card) => {
      card.addEventListener('click', () => {
        setCategoryFilter(card.dataset.category);
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.querySelectorAll('[data-nav], [data-footer-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        const cat = link.dataset.nav || link.dataset.footerCat;
        if (cat) setCategoryFilter(cat);
        closeMobileDrawer();
      });
    });

    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-product]');
      if (openBtn) {
        openProductModal(openBtn.dataset.openProduct);
        return;
      }

      const quickAddBtn = e.target.closest('[data-quick-add]');
      if (quickAddBtn) {
        addToCart(quickAddBtn.dataset.quickAdd);
        return;
      }

      const wishBtn = e.target.closest('[data-wishlist-id]');
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.wishlistId);
        return;
      }

      const cartInc = e.target.closest('[data-cart-inc]');
      if (cartInc) {
        updateCartQuantity(cartInc.dataset.cartInc, 1);
        return;
      }

      const cartDec = e.target.closest('[data-cart-dec]');
      if (cartDec) {
        updateCartQuantity(cartDec.dataset.cartDec, -1);
        return;
      }

      const cartRem = e.target.closest('[data-cart-remove]');
      if (cartRem) {
        removeFromCart(cartRem.dataset.cartRemove);
        return;
      }

      const wishMove = e.target.closest('[data-wish-to-cart]');
      if (wishMove) {
        addToCart(wishMove.dataset.wishToCart);
        closeWishlistModal();
        openCartDrawer();
        return;
      }

      const wishRem = e.target.closest('[data-wish-remove]');
      if (wishRem) {
        toggleWishlist(wishRem.dataset.wishRemove);
        openWishlistModal();
      }
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', openMobileDrawer);
    document.getElementById('mobileCloseBtn').addEventListener('click', closeMobileDrawer);
    document.getElementById('mobileBackdrop').addEventListener('click', closeMobileDrawer);

    document.getElementById('cartOpenBtn').addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
    document.getElementById('cartBackdrop').addEventListener('click', closeCartDrawer);
    document.getElementById('clearCartBtn').addEventListener('click', clearCart);
    document.getElementById('checkoutSummaryBtn').addEventListener('click', () => {
      showToast('Order summary verified. Live payment processing is disabled in this static storefront.');
    });

    document.getElementById('wishlistOpenBtn').addEventListener('click', openWishlistModal);
    document.getElementById('closeWishlistModal').addEventListener('click', closeWishlistModal);
    document.getElementById('wishlistBackdrop').addEventListener('click', closeWishlistModal);

    document.getElementById('closeProductModal').addEventListener('click', closeProductModal);
    document.getElementById('productModalBackdrop').addEventListener('click', closeProductModal);

    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      const feedback = document.getElementById('newsletterFeedback');
      const email = emailInput.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!isValid) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.style.color = 'var(--coral-red)';
        return;
      }

      feedback.textContent = 'Welcome to the MINU Private Client List. Use code MINU10 at launch.';
      feedback.style.color = 'var(--light-blush)';
      emailInput.value = '';
      showToast('Subscribed to MINU CLOTHING private dispatches.');
    });

    // Verification Modal Controls
    document.getElementById('vaultStageForm').addEventListener('submit', handleVaultSubmit);
    document.getElementById('closeVaultVerificationBtn').addEventListener('click', closeVaultVerification);
    document.getElementById('restartVaultBtn').addEventListener('click', () => {
      state.vaultStageIndex = 0;
      renderVaultStage();
      showToast('Verification sequence restarted.');
    });

    document.getElementById('toggleVaultVisBtn').addEventListener('click', () => {
      const input = document.getElementById('vaultStageInput');
      const btn = document.getElementById('toggleVaultVisBtn');
      if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = 'Hide';
      } else {
        input.type = 'password';
        btn.textContent = 'Show';
      }
    });

    // Private Dashboard Controls
    document.getElementById('lockDashboardBtn').addEventListener('click', () => {
      closePrivateDashboard();
      showToast('Portal locked.');
    });

    document.getElementById('editPortalLinkForm').addEventListener('submit', handleSaveEditedLink);

    document.getElementById('resetDefaultLinkBtn').addEventListener('click', () => {
      state.activePortalLink = DEFAULT_PORTAL_LINK;
      saveStorage(STORAGE_KEYS.ACTIVE_PORTAL_LINK, state.activePortalLink);
      document.getElementById('urlFormError').textContent = '';
      syncActivePortalUI();
      showToast('Active link reset to default.');
    });

    document.getElementById('copyActiveLinkBtn').addEventListener('click', () => {
      copyToClipboard(state.activePortalLink);
    });

    document.getElementById('openActiveLinkBtn').addEventListener('click', () => {
      window.open(state.activePortalLink, '_blank', 'noopener,noreferrer');
    });

    document.getElementById('clearAllHistoryBtn').addEventListener('click', () => {
      if (state.portalHistory.length === 0) return;
      if (window.confirm('Clear all saved link history?')) {
        state.portalHistory = [];
        saveStorage(STORAGE_KEYS.PORTAL_HISTORY, state.portalHistory);
        renderPortalHistory();
        showToast('Saved history cleared.');
      }
    });

    document.getElementById('linkHistoryList').addEventListener('click', (e) => {
      const useBtn = e.target.closest('[data-hist-use]');
      if (useBtn) {
        state.activePortalLink = useBtn.dataset.histUse;
        saveStorage(STORAGE_KEYS.ACTIVE_PORTAL_LINK, state.activePortalLink);
        syncActivePortalUI();
        showToast('Active link updated from history.');
        return;
      }

      const copyBtn = e.target.closest('[data-hist-copy]');
      if (copyBtn) {
        copyToClipboard(copyBtn.dataset.histCopy);
        return;
      }

      const delBtn = e.target.closest('[data-hist-del]');
      if (delBtn) {
        if (window.confirm('Delete this saved link from history?')) {
          const id = delBtn.dataset.histDel;
          state.portalHistory = state.portalHistory.filter((item) => item.id !== id);
          saveStorage(STORAGE_KEYS.PORTAL_HISTORY, state.portalHistory);
          renderPortalHistory();
          showToast('Saved link deleted.');
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. INITIALIZE APPLICATION
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('copyrightYear').textContent = String(new Date().getFullYear());
    renderProducts();
    renderHighlightBands();
    updateCartUI(false);
    updateWishlistBadge();
    syncActivePortalUI();
    bindEvents();
    initHiddenActivation();
    initScrollReveal();
  });
})();
