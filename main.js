/* -------------------------------------------------------------
 * TITAN V-40 - CORE WEB APP & BOUTIQUE INTERACTION ENGINE
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  
  // --- Constants and State ---
  const frameCount = 40;
  const imageFolder = './ezgif-3fb4d34ba323be51-jpg';
  
  const images = [];
  let loadedCount = 0;
  
  const state = {
    targetFrame: 0,       // Frame index mapped from scroll position (0 to 39)
    currentFrame: 0,      // Intermediary interpolated active frame (0 to 39)
    lerpFactor: 0.25      // Snappy responsiveness (instant feel, zero scroll delay)
  };

  // Boutique Active State
  const boutiqueState = {
    selectedSize: 'L',    // Default size is L (active button style pre-rendered)
    cart: [],
    isSearchOpen: false
  };

  // --- Element Selectors ---
  const preloader = document.getElementById('preloader');
  const loaderBar = document.getElementById('loader-progress-bar');
  const loaderCircle = document.getElementById('loader-progress-circle');
  const loaderPercentageText = document.getElementById('loader-percentage-text');
  const loaderStatusText = document.getElementById('loader-status-text');
  
  const canvas = document.getElementById('tank-canvas');
  const context = canvas.getContext('2d');
  
  const titleOverlay = document.getElementById('interactive-overlay');

  // Boutique Selectors
  const searchTrigger = document.getElementById('search-trigger');
  const searchInput = document.getElementById('search-input');
  
  const cartTrigger = document.getElementById('cart-trigger');
  const cartClose = document.getElementById('cart-close');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartBadge = document.getElementById('cart-badge');
  const cartContainer = document.getElementById('cart-items-container');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartEmptyMsg = document.getElementById('cart-empty-msg');
  const cartCheckoutBtn = document.getElementById('cart-checkout-btn');

  const sizeSelector = document.getElementById('size-selector');
  const btnAddSpecs = document.getElementById('btn-add-specs');
  const btnsAddDrop = document.querySelectorAll('.btn-add-drop');

  // --- 1. Asynchronous Frames Image Preloader ---
  function initPreloader() {
    loaderStatusText.textContent = "ESTABLISHING SCAN DATA BUFFER...";
    
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameIndexStr = i.toString().padStart(3, '0');
      img.src = `${imageFolder}/ezgif-frame-${frameIndexStr}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        handleImageLoadProgress();
      };
      
      img.onerror = () => {
        console.error(`Asset load error: Frame ${frameIndexStr}`);
        loadedCount++;
        handleImageLoadProgress();
      };
      
      images.push(img);
    }
  }

  function handleImageLoadProgress() {
    const percent = Math.round((loadedCount / frameCount) * 100);
    
    // Update preloader UI progress
    loaderBar.style.width = `${percent}%`;
    loaderPercentageText.textContent = `${percent}%`;
    
    // SVG circular progress dashoffset mapping (Length is 283)
    const dashoffset = 283 - (283 * (loadedCount / frameCount));
    loaderCircle.style.strokeDashoffset = dashoffset;

    if (percent < 40) {
      loaderStatusText.textContent = "DECOMPRESSING CRYOGENIC CORE SENSORS...";
    } else if (percent < 80) {
      loaderStatusText.textContent = "BUFFERING HIGH-RESOLUTION ROTATION PATHS...";
    } else {
      loaderStatusText.textContent = "ACTIVATING HIGH-DPI CANVAS RENDERER...";
    }

    if (loadedCount === frameCount) {
      setTimeout(completePreloadingSequence, 600);
    }
  }

  function completePreloadingSequence() {
    // Hide preloader
    preloader.style.opacity = '0';
    preloader.style.visibility = 'hidden';
    
    // Configure initial canvas bounds and retina pixel density ratios
    resizeCanvas();
    
    // Setup listeners for scroll coordinates and resize events
    setupScrollMapping();
    window.addEventListener('resize', resizeCanvas);
    
    // Setup boutique elements interactions
    setupBoutiqueListeners();
    
    // Fire up central high-performance animation frame loop
    requestAnimationFrame(renderLoop);
  }

  // --- 2. High-DPI Crisp Canvas Sizing ---
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    
    // Size the canvas drawing buffer to screen dims * pixel ratio
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    
    // Keep canvas layout dimensions matched to the CSS viewport
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    
    // Force direct redraw on resize to prevent visual stuttering
    drawActiveFrame();
  }

  // --- 3. Scroll Coordinates Tracker (Spacer-based) ---
  function setupScrollMapping() {
    const scrollTracker = () => {
      const spacer = document.querySelector('.scroll-spacer');
      if (!spacer) return;
      
      const rect = spacer.getBoundingClientRect();
      const spacerHeight = rect.height;
      const scrollYOffset = -rect.top;
      
      let scrollPercent = scrollYOffset / spacerHeight;
      scrollPercent = Math.max(0, Math.min(1, scrollPercent));
      
      // Map scroll progress specifically within this spacer [0 - 39]
      state.targetFrame = scrollPercent * (frameCount - 1);
      
      // Control title overlay opacity fade (complete fade out at 30% scroll)
      if (titleOverlay) {
        const fadeThreshold = 0.3;
        if (scrollPercent < fadeThreshold) {
          const opacity = 1 - (scrollPercent / fadeThreshold);
          titleOverlay.style.opacity = opacity;
          titleOverlay.style.visibility = 'visible';
        } else {
          titleOverlay.style.opacity = 0;
          titleOverlay.style.visibility = 'hidden';
        }
      }
    };

    window.addEventListener('scroll', scrollTracker);
    window.addEventListener('touchmove', scrollTracker, { passive: true });

    // Execute instant recalculation coordinate check
    scrollTracker();
  }

  // --- 4. Canvas Renderer & Frame Swapper Loop ---
  function drawActiveFrame() {
    const activeIndex = Math.min(frameCount - 1, Math.max(0, Math.round(state.currentFrame)));
    const img = images[activeIndex];
    
    if (!img || !img.complete) return;
    
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;
    
    let drawWidth, drawHeight, drawX, drawY;
    
    // COVER / FILL MATH: Scales the image so that the entire canvas is filled
    if (imgRatio > canvasRatio) {
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgRatio;
      drawX = (canvasWidth - drawWidth) / 2;
      drawY = 0;
    } else {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      drawX = 0;
      drawY = (canvasHeight - drawHeight) / 2;
    }
    
    context.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  }

  function renderLoop() {
    // Easing scroll physics interpolation (Lerping)
    state.currentFrame += (state.targetFrame - state.currentFrame) * state.lerpFactor;
    
    // Draw current interpolated frame
    drawActiveFrame();

    requestAnimationFrame(renderLoop);
  }

  // --- 5. Boutique Interactive Operations Logic ---
  function setupBoutiqueListeners() {
    
    // A. Search Bar Toggle Interaction
    if (searchTrigger && searchInput) {
      searchTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        boutiqueState.isSearchOpen = !boutiqueState.isSearchOpen;
        
        if (boutiqueState.isSearchOpen) {
          searchInput.classList.remove('w-0', 'opacity-0');
          searchInput.classList.add('w-40', 'opacity-100');
          searchInput.focus();
        } else {
          searchInput.classList.remove('w-40', 'opacity-100');
          searchInput.classList.add('w-0', 'opacity-0');
        }
      });
      
      // Close search input if clicked outside
      document.addEventListener('click', (e) => {
        if (boutiqueState.isSearchOpen && e.target !== searchInput && e.target !== searchTrigger) {
          boutiqueState.isSearchOpen = false;
          searchInput.classList.remove('w-40', 'opacity-100');
          searchInput.classList.add('w-0', 'opacity-0');
        }
      });
    }

    // B. Sizing Selection Active Highlighting ("Fixed Choice")
    if (sizeSelector) {
      const sizeButtons = sizeSelector.querySelectorAll('.size-btn');
      sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          // Remove active styles from all buttons
          sizeButtons.forEach(b => {
            b.classList.remove('bg-black', 'text-white', 'dark:bg-white', 'dark:text-black');
          });
          
          // Apply active styles to clicked size button
          btn.classList.add('bg-black', 'text-white', 'dark:bg-white', 'dark:text-black');
          
          // Update selected size state
          boutiqueState.selectedSize = btn.dataset.size;
        });
      });
    }

    // C. Cart Sidebar Drawer Triggers
    if (cartTrigger && cartSidebar && cartBackdrop && cartClose) {
      const openCart = () => {
        cartSidebar.classList.remove('translate-x-full');
        cartSidebar.classList.add('translate-x-0');
        cartBackdrop.classList.remove('hidden');
        cartBackdrop.classList.add('block');
      };

      const closeCart = () => {
        cartSidebar.classList.remove('translate-x-0');
        cartSidebar.classList.add('translate-x-full');
        cartBackdrop.classList.remove('block');
        cartBackdrop.classList.add('hidden');
      };

      cartTrigger.addEventListener('click', openCart);
      cartClose.addEventListener('click', closeCart);
      cartBackdrop.addEventListener('click', closeCart);
    }

    // D. Add to Cart Operations Binds
    // Spec Sheet Product Add Click
    if (btnAddSpecs) {
      btnAddSpecs.addEventListener('click', () => {
        const name = btnAddSpecs.dataset.name;
        const price = btnAddSpecs.dataset.price;
        const size = boutiqueState.selectedSize;
        
        addToCart(name, price, size);
      });
    }

    // Latest Drop Products Add Click
    btnsAddDrop.forEach(btn => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = btn.dataset.price;
        
        // Since there is no custom size selector on Latest Drop cards,
        // it adds the item with the active chosen size selected in Tech Specs,
        // or L as default.
        addToCart(name, price, boutiqueState.selectedSize);
      });
    });
  }

  // E. Central Add to Cart Handler
  function addToCart(name, priceStr, size) {
    const price = parseFloat(priceStr);
    
    // Check if item already exists in cart with matching size
    const existingIndex = boutiqueState.cart.findIndex(item => item.name === name && item.size === size);
    
    if (existingIndex > -1) {
      boutiqueState.cart[existingIndex].quantity += 1;
    } else {
      boutiqueState.cart.push({
        name,
        price,
        size,
        quantity: 1
      });
    }
    
    // Refresh cart interfaces
    renderCart();
    
    // Slide open cart drawer to provide direct user feedback
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartBackdrop = document.getElementById('cart-backdrop');
    if (cartSidebar && cartBackdrop) {
      cartSidebar.classList.remove('translate-x-full');
      cartSidebar.classList.add('translate-x-0');
      cartBackdrop.classList.remove('hidden');
      cartBackdrop.classList.add('block');
    }
  }

  // F. Re-render Cart Drawer List
  function renderCart() {
    // Clear container
    cartContainer.innerHTML = '';
    
    if (boutiqueState.cart.length === 0) {
      cartEmptyMsg.style.display = 'block';
      cartSubtotal.textContent = "$0.00";
      
      // Update badge
      cartBadge.textContent = "0";
      cartBadge.classList.add('scale-0');
      cartBadge.classList.remove('scale-100');
      return;
    }
    
    cartEmptyMsg.style.display = 'none';
    let total = 0;
    let totalItems = 0;
    
    boutiqueState.cart.forEach((item, index) => {
      total += item.price * item.quantity;
      totalItems += item.quantity;
      
      // Build cart product card element
      const cartItemEl = document.createElement('div');
      cartItemEl.className = "flex justify-between items-center border-b border-white/5 pb-4";
      cartItemEl.innerHTML = `
        <div class="space-y-1">
          <h4 class="font-display font-bold uppercase tracking-wider text-sm text-white">${item.name}</h4>
          <p class="text-xs text-neutral-400 font-bold uppercase">SIZE: ${item.size} | QTY: ${item.quantity}</p>
          <p class="text-xs text-neutral-400">$${(item.price * item.quantity).toFixed(2)}</p>
        </div>
        <div class="flex items-center gap-2">
          <!-- Adjust quantity buttons -->
          <button class="w-6 h-6 bg-neutral-900 border border-white/10 hover:bg-white hover:text-black flex items-center justify-center text-xs transition cart-qty-minus select-none" data-index="${index}">-</button>
          <button class="w-6 h-6 bg-neutral-900 border border-white/10 hover:bg-white hover:text-black flex items-center justify-center text-xs transition cart-qty-plus select-none" data-index="${index}">+</button>
          <span class="material-symbols-outlined text-neutral-500 hover:text-red-500 cursor-pointer text-sm ml-2 select-none cart-item-remove" data-index="${index}">delete</span>
        </div>
      `;
      
      cartContainer.appendChild(cartItemEl);
    });
    
    // Update subtotal
    cartSubtotal.textContent = `$${total.toFixed(2)}`;
    
    // Update cart badge text and trigger scale popup animation
    cartBadge.textContent = totalItems;
    cartBadge.classList.remove('scale-0');
    cartBadge.classList.add('scale-100');
    
    // Bump pop badge animation
    cartBadge.classList.add('scale-125');
    setTimeout(() => {
      cartBadge.classList.remove('scale-125');
    }, 200);

    // Bind quantity and remove click actions
    bindCartModifyListeners();
  }

  // G. Bind Cart Qty Manipulators & Deletion Binds
  function bindCartModifyListeners() {
    const plusButtons = cartContainer.querySelectorAll('.cart-qty-plus');
    const minusButtons = cartContainer.querySelectorAll('.cart-qty-minus');
    const removeButtons = cartContainer.querySelectorAll('.cart-item-remove');

    plusButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        boutiqueState.cart[idx].quantity += 1;
        renderCart();
      });
    });

    minusButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        if (boutiqueState.cart[idx].quantity > 1) {
          boutiqueState.cart[idx].quantity -= 1;
        } else {
          // Remove from cart
          boutiqueState.cart.splice(idx, 1);
        }
        renderCart();
      });
    });

    removeButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.index);
        boutiqueState.cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  // Checkout click callback
  if (cartCheckoutBtn) {
    cartCheckoutBtn.addEventListener('click', () => {
      alert("ORDER TRANSMISSION COMPLETE. SYSTEM REDIRECTING TO SECURE MERCHANDISE PAYOUT...");
      boutiqueState.cart = [];
      renderCart();
      
      // Close cart drawer
      const cartSidebar = document.getElementById('cart-sidebar');
      const cartBackdrop = document.getElementById('cart-backdrop');
      if (cartSidebar && cartBackdrop) {
        cartSidebar.classList.add('translate-x-full');
        cartBackdrop.classList.add('hidden');
      }
    });
  }

  // Start preloading core files
  initPreloader();
});
