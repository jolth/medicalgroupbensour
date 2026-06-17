/*
 * Ellemed - Plastic Surgery and Cosmetology Premium Theme JS
 * Author: Antigravity AI
 * Interactive features, shopping cart, before/after slider, and form managers.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all components
  initHeader();
  initHeroSlider();
  initBeforeAfterSlider();
  initServicesFilter();
  initAccordion();
  initTestimonialsSlider();
  initAppointmentForm();
  initShopAndCart();
  initVideoModal();
  initSearchOverlay();
  initNewsletterForm();
});

/* ==========================================
   1. HEADER SCROLL & MOBILE TOGGLE
   ========================================== */
function initHeader() {
  const header = document.querySelector('.header');
  const mobileToggle = document.querySelector('.header__mobile-toggle');
  const nav = document.querySelector('.header__nav');
  const navLinksWithDropdown = document.querySelectorAll('.header__nav-item > .header__nav-link');

  // Sticky header class on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', () => {
      nav.classList.toggle('header__nav--open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });
  }

  // Mobile dropdown navigation handler
  navLinksWithDropdown.forEach(link => {
    link.addEventListener('click', (e) => {
      // Only execute this on mobile viewports
      if (window.innerWidth <= 991) {
        e.preventDefault();
        const parent = link.parentElement;
        parent.classList.toggle('header__nav-item--active-dropdown');
      }
    });
  });
}

/* ==========================================
   2. HERO SLIDER
   ========================================== */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero__slide');
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  const slideInterval = 6000; // 6 seconds

  function nextSlide() {
    slides[currentSlide].classList.remove('hero__slide--active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('hero__slide--active');
  }

  // Start auto play
  setInterval(nextSlide, slideInterval);
}

/* ==========================================
   3. BEFORE / AFTER IMAGE SLIDER
   ========================================== */
function initBeforeAfterSlider() {
  const slider = document.querySelector('.ba-slider');
  if (!slider) return;

  const beforeImage = slider.querySelector('.ba-slider__image--before');
  const handle = slider.querySelector('.ba-slider__handle');
  let isDragging = false;

  function setSliderPosition(x) {
    // Calculate percentage relative to container width
    const rect = slider.getBoundingClientRect();
    let position = ((x - rect.left) / rect.width) * 100;
    
    // Bounds check between 0% and 100%
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    
    // Update widths and styles
    beforeImage.style.width = `${position}%`;
    handle.style.left = `${position}%`;
  }

  // Mouse events
  slider.addEventListener('mousedown', (e) => {
    isDragging = true;
    setSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    setSliderPosition(e.clientX);
  });

  // Touch events for mobile compatibility
  slider.addEventListener('touchstart', (e) => {
    isDragging = true;
    setSliderPosition(e.touches[0].clientX);
  });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    setSliderPosition(e.touches[0].clientX);
  });
}

/* ==========================================
   4. SERVICES INTERACTIVE TABS FILTER
   ========================================== */
function initServicesFilter() {
  const tabBtns = document.querySelectorAll('.services__tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');
  if (tabBtns.length === 0 || serviceCards.length === 0) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active tab button style
      tabBtns.forEach(b => b.classList.remove('services__tab-btn--active'));
      btn.classList.add('services__tab-btn--active');

      const filterValue = btn.getAttribute('data-filter');

      // Filter service cards with elegant fade animations
      serviceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ==========================================
   5. ACCORDION (Highlights & FAQ)
   ========================================== */
function initAccordion() {
  const accordions = document.querySelectorAll('.accordion__header');
  if (accordions.length === 0) return;

  accordions.forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.parentElement;
      const isActive = parent.classList.contains('accordion__item--active');
      
      // Close other accordion items in the same container
      const container = parent.parentElement;
      const items = container.querySelectorAll('.accordion__item');
      items.forEach(item => item.classList.remove('accordion__item--active'));

      // Toggle current
      if (!isActive) {
        parent.classList.add('accordion__item--active');
      }
    });
  });
}

/* ==========================================
   6. TESTIMONIALS SLIDER
   ========================================== */
function initTestimonialsSlider() {
  const slides = document.querySelectorAll('.testimonials__slide');
  const prevBtn = document.querySelector('.testimonials-slider .testimonials__arrow--prev');
  const nextBtn = document.querySelector('.testimonials-slider .testimonials__arrow--next');
  const dotsContainer = document.querySelector('.testimonials-slider .testimonials__dots');
  if (slides.length === 0) return;

  let currentIdx = 0;

  // Generate pagination dots
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('testimonials__dot');
    if (i === 0) dot.classList.add('testimonials__dot--active');
    dot.addEventListener('click', () => showSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.testimonials-slider .testimonials__dot');

  function showSlide(index) {
    slides[currentIdx].classList.remove('testimonials__slide--active');
    dots[currentIdx].classList.remove('testimonials__dot--active');
    
    currentIdx = (index + slides.length) % slides.length;
    
    slides[currentIdx].classList.add('testimonials__slide--active');
    dots[currentIdx].classList.add('testimonials__dot--active');
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => showSlide(currentIdx - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => showSlide(currentIdx + 1));
  }
  
  // Initialize first slide
  slides[currentIdx].classList.add('testimonials__slide--active');
}

/* ==========================================
   7. APPOINTMENT FORM STEPPER & SUBMISSION
   ========================================== */
function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple custom alert dialog for success
    const nameInput = document.getElementById('apptName');
    const selectedProcedure = document.getElementById('apptProcedure');
    
    const name = nameInput ? nameInput.value : 'Customer';
    const procedure = selectedProcedure ? selectedProcedure.options[selectedProcedure.selectedIndex].text : 'Consultation';

    // Show custom modal notice or simple styled alert
    showNotification(`Thank you, ${name}! Your request for ${procedure} has been received. Our clinical coordinator will call you back within 15 minutes.`, 'success');
    
    form.reset();
  });
}

/* ==========================================
   8. COSMETIC SHOP & CART SYSTEM
   ========================================== */
let cart = [];

function initShopAndCart() {
  const cartToggleBtn = document.getElementById('cartToggleBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const addCartBtns = document.querySelectorAll('.add-to-cart-btn');
  const cartItemsContainer = document.querySelector('.cart-drawer__body');
  const cartBadge = document.querySelector('.header__cart-badge');
  const cartSubtotalEl = document.querySelector('.cart-drawer__subtotal-price');
  const checkoutBtn = document.getElementById('checkoutBtn');

  // Load cart from localStorage
  if (localStorage.getItem('ellemed_cart')) {
    try {
      cart = JSON.parse(localStorage.getItem('ellemed_cart'));
      updateCartUI();
    } catch(e) {
      cart = [];
    }
  }

  // Toggle Cart Drawer open/close
  if (cartToggleBtn && cartDrawer) {
    cartToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openCart();
    });
  }

  if (cartCloseBtn && cartDrawer) {
    cartCloseBtn.addEventListener('click', closeCart);
  }

  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', closeCart);
  }

  function openCart() {
    cartDrawer.classList.add('cart-drawer--open');
    if (drawerOverlay) drawerOverlay.classList.add('drawer-overlay--open');
  }

  function closeCart() {
    cartDrawer.classList.remove('cart-drawer--open');
    if (drawerOverlay) drawerOverlay.classList.remove('drawer-overlay--open');
  }

  // Shop item logic - Bind Click to Add to Cart
  addCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const id = btn.getAttribute('data-id');
      const title = btn.getAttribute('data-title');
      const price = parseFloat(btn.getAttribute('data-price'));
      const img = btn.getAttribute('data-img');
      
      addToCart({ id, title, price, img });
      openCart();
    });
  });

  function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    showNotification(`"${product.title}" has been added to your shopping cart!`, 'info');
  }

  function saveCart() {
    localStorage.setItem('ellemed_cart', JSON.stringify(cart));
  }

  function updateCartUI() {
    // Update Badge Counter
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartBadge) {
      cartBadge.textContent = totalItems;
      cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    // Populate drawer body
    if (!cartItemsContainer) return;
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="cart-drawer__empty-message">
          <i class="fas fa-shopping-bag"></i>
          <p>Your shopping cart is currently empty.</p>
        </div>
      `;
      if (cartSubtotalEl) cartSubtotalEl.textContent = '$0.00';
      if (checkoutBtn) checkoutBtn.style.display = 'none';
      return;
    }

    if (checkoutBtn) checkoutBtn.style.display = 'block';

    let subtotal = 0;

    cart.forEach(item => {
      const itemSub = item.price * item.quantity;
      subtotal += itemSub;

      const itemHtml = document.createElement('div');
      itemHtml.classList.add('cart-drawer__item');
      itemHtml.innerHTML = `
        <img class="cart-drawer__item-img" src="${item.img}" alt="${item.title}">
        <div class="cart-drawer__item-details">
          <h4 class="cart-drawer__item-title">${item.title}</h4>
          <p class="cart-drawer__item-price-qty">${item.quantity} × <span class="cart-drawer__item-price">$${item.price.toFixed(2)}</span></p>
        </div>
        <div class="cart-drawer__item-remove" data-id="${item.id}">
          <i class="fas fa-times"></i>
        </div>
      `;

      // Remove from cart binder
      const removeBtn = itemHtml.querySelector('.cart-drawer__item-remove');
      removeBtn.addEventListener('click', () => {
        removeFromCart(item.id);
      });

      cartItemsContainer.appendChild(itemHtml);
    });

    if (cartSubtotalEl) {
      cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    }
  }

  function removeFromCart(id) {
    const itemIdx = cart.findIndex(item => item.id === id);
    if (itemIdx > -1) {
      const item = cart[itemIdx];
      cart.splice(itemIdx, 1);
      saveCart();
      updateCartUI();
      showNotification(`"${item.title}" removed from cart.`, 'info');
    }
  }

  // Simulated Checkout action
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      showNotification('Simulating secure checkout... Thank you for purchasing from Ellemed Cosmetics!', 'success');
      cart = [];
      saveCart();
      updateCartUI();
      closeCart();
    });
  }
}

/* ==========================================
   9. VIDEO MODAL POPUP
   ========================================== */
function initVideoModal() {
  const openBtns = document.querySelectorAll('.hero__play-video-btn');
  const modal = document.querySelector('.video-modal');
  const closeBtn = document.querySelector('.video-modal__close');
  const iframe = modal ? modal.querySelector('iframe') : null;
  if (!modal || !closeBtn || !iframe) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const videoSrc = btn.getAttribute('data-video');
      iframe.setAttribute('src', videoSrc + "?autoplay=1");
      modal.classList.add('video-modal--open');
    });
  });

  closeBtn.addEventListener('click', () => {
    modal.classList.remove('video-modal--open');
    iframe.setAttribute('src', '');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('video-modal--open');
      iframe.setAttribute('src', '');
    }
  });
}

/* ==========================================
   10. SEARCH OVERLAY
   ========================================== */
function initSearchOverlay() {
  const openBtn = document.getElementById('searchToggleBtn');
  const overlay = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('searchOverlayClose');
  const searchForm = document.getElementById('searchOverlayForm');
  const searchInput = document.getElementById('searchOverlayInput');
  if (!overlay || !openBtn || !closeBtn) return;

  openBtn.addEventListener('click', (e) => {
    e.preventDefault();
    overlay.classList.add('search-overlay--open');
    setTimeout(() => searchInput.focus(), 300);
  });

  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('search-overlay--open');
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('search-overlay--open');
    }
  });

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();
      if (query) {
        showNotification(`Simulated search for: "${query}". (Result: 0 pages found. This is a static theme replica.)`, 'info');
        overlay.classList.remove('search-overlay--open');
        searchInput.value = '';
      }
    });
  }
}

/* ==========================================
   11. NEWSLETTER SUBSCRIPTION
   ========================================== */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = form.querySelector('.footer__newsletter-input');
    const agreeCheck = document.getElementById('newsletterAgree');
    
    if (!agreeCheck || !agreeCheck.checked) {
      showNotification('Please agree to our terms and conditions before subscribing.', 'warning');
      return;
    }

    if (emailInput && emailInput.value) {
      showNotification(`Thank you! Your email (${emailInput.value}) has been subscribed to the Ellemed premium newsletter.`, 'success');
      form.reset();
    }
  });
}

/* ==========================================
   12. HELPER UTILITY: FLOATING NOTIFICATIONS
   ========================================== */
function showNotification(message, type = 'info') {
  // Check if container exists, else create it
  let container = document.getElementById('notificationContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'notificationContainer';
    container.style.position = 'fixed';
    container.style.bottom = '30px';
    container.style.right = '30px';
    container.style.zIndex = '9999';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '10px';
    container.style.maxWidth = '380px';
    document.body.appendChild(container);
  }

  // Create toast notification card
  const toast = document.createElement('div');
  toast.style.padding = '18px 24px';
  toast.style.borderRadius = '4px';
  toast.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
  toast.style.fontFamily = "'Jost', sans-serif";
  toast.style.fontSize = '0.9rem';
  toast.style.fontWeight = '500';
  toast.style.color = '#ffffff';
  toast.style.display = 'flex';
  toast.style.alignItems = 'center';
  toast.style.gap = '12px';
  toast.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  toast.style.transform = 'translateX(100px)';
  toast.style.opacity = '0';
  
  // Set icons & colors based on types
  let icon = 'fa-info-circle';
  let bgColor = '#4d6758'; // Default sage green

  if (type === 'success') {
    bgColor = '#0d968b'; // Teal Green
    icon = 'fa-check-circle';
  } else if (type === 'warning') {
    bgColor = '#e2c13e'; // Gold Yellow
    icon = 'fa-exclamation-triangle';
  } else if (type === 'error') {
    bgColor = '#ed4511'; // Terracotta Red
    icon = 'fa-exclamation-circle';
  } else if (type === 'info') {
    bgColor = '#d55436'; // Terracotta main
    icon = 'fa-info-circle';
  }

  toast.style.backgroundColor = bgColor;
  toast.innerHTML = `<i class="fas ${icon}" style="font-size: 1.1rem;"></i> <span>${message}</span>`;
  container.appendChild(toast);

  // Trigger entering animation
  setTimeout(() => {
    toast.style.transform = 'translateX(0)';
    toast.style.opacity = '1';
  }, 50);

  // Auto remove after 5 seconds
  setTimeout(() => {
    toast.style.transform = 'translateX(100px)';
    toast.style.opacity = '0';
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 5000);
}
