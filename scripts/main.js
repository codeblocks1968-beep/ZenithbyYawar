document.addEventListener('DOMContentLoaded', () => {
  // 1. Header Scroll Effect
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Parallax Hero Effect
  const heroBg = document.getElementById('hero-bg');
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    if (scrollPos < window.innerHeight && heroBg) {
      heroBg.style.transform = `translateY(${scrollPos * 0.4}px) scale(1.05)`;
    }
  });

  // 3. Render Collections
  const collectionsGrid = document.getElementById('collections-grid');
  if (collectionsGrid) {
    COLLECTIONS.forEach(collection => {
      collectionsGrid.innerHTML += `
        <div class="glass-card" style="position: relative; height: 300px; display: flex; align-items: center; justify-content: center; overflow: hidden; cursor: pointer;">
          <img src="${collection.image}" alt="${collection.title}" style="position: absolute; top:0; left:0; width:100%; height:100%; object-fit: cover; filter: brightness(0.6); transition: transform 0.4s; z-index: -1" class="col-img">
          <div style="z-index: 1; text-align: center;">
            <h3 style="font-size: 2rem; margin-bottom: 10px; text-shadow: 0 0 10px var(--neon-purple)">${collection.title}</h3>
            <a href="${collection.link}" class="btn btn-outline">Explore</a>
          </div>
        </div>
      `;
    });
    
    // Add hover effect to images
    document.querySelectorAll('#collections-grid .glass-card').forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.querySelector('img').style.transform = 'scale(1.1)';
      });
      card.addEventListener('mouseleave', () => {
        card.querySelector('img').style.transform = 'scale(1)';
      });
    });
  }

  // 4. Render Products
  const flashSaleGrid = document.getElementById('flash-sale-grid');
  const mainProductGrid = document.getElementById('main-product-grid');

  function renderGrid(container, productsList) {
    if (!container) return;
    container.innerHTML = '';
    productsList.forEach(product => {
      container.innerHTML += createProductCard(product);
    });
  }

  // Flash Sale gets a random subset
  renderGrid(flashSaleGrid, PRODUCTS.slice(0, 2));
  
  // Main grid gets all
  renderGrid(mainProductGrid, PRODUCTS);

  // 5. Filtering & Sorting Logic
  const filterCat = document.getElementById('filter-category');
  const filterPrice = document.getElementById('filter-price');
  const sortBy = document.getElementById('sort-by');

  function applyFilters() {
    let filtered = [...PRODUCTS];
    
    // Category Filter
    if (filterCat.value !== 'All') {
      filtered = filtered.filter(p => p.category === filterCat.value);
    }
    
    // Price Filter
    if (filterPrice.value === 'Under50') filtered = filtered.filter(p => p.price < 50);
    else if (filterPrice.value === '50to100') filtered = filtered.filter(p => p.price >= 50 && p.price <= 100);
    else if (filterPrice.value === 'Over100') filtered = filtered.filter(p => p.price > 100);

    // Sorting
    if (sortBy.value === 'PriceLow') filtered.sort((a, b) => a.price - b.price);
    else if (sortBy.value === 'PriceHigh') filtered.sort((a, b) => b.price - a.price);
    else if (sortBy.value === 'Rating') filtered.sort((a, b) => b.rating - a.rating);

    renderGrid(mainProductGrid, filtered);
  }

  if (filterCat) filterCat.addEventListener('change', applyFilters);
  if (filterPrice) filterPrice.addEventListener('change', applyFilters);
  if (sortBy) sortBy.addEventListener('change', applyFilters);


  // 6. Smart Search
  const searchInput = document.getElementById('global-search');
  const searchSuggestions = document.getElementById('search-suggestions');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      if (query.length > 1) {
        const matches = PRODUCTS.filter(p => p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
        
        searchSuggestions.innerHTML = '';
        if (matches.length > 0) {
          matches.slice(0, 5).forEach(match => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.innerHTML = `
              <div style="display: flex; align-items: center; gap: 10px;">
                <img src="${match.image}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;">
                <div>
                  <div style="font-size: 0.9rem;">${match.title}</div>
                  <div style="font-size: 0.8rem; color: var(--neon-cyan);">$${match.price}</div>
                </div>
              </div>
            `;
            div.addEventListener('click', () => {
              showQuickView(match);
              searchSuggestions.style.display = 'none';
              searchInput.value = '';
            });
            searchSuggestions.appendChild(div);
          });
          searchSuggestions.style.display = 'block';
        } else {
          searchSuggestions.style.display = 'none';
        }
      } else {
        searchSuggestions.style.display = 'none';
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrapper')) {
        searchSuggestions.style.display = 'none';
      }
    });
  }


  // 7. Quick View Logic is handled in premium.js

  // 8. Countdown Timer Logic
  function updateCountdown() {
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const secsEl = document.getElementById('cd-secs');
    
    if(!hoursEl) return;

    let h = parseInt(hoursEl.innerText);
    let m = parseInt(minsEl.innerText);
    let s = parseInt(secsEl.innerText);

    s--;
    if (s < 0) {
      s = 59;
      m--;
      if (m < 0) {
        m = 59;
        h--;
        if (h < 0) {
          h = 24; // Reset for demo purposes
        }
      }
    }

    hoursEl.innerText = h.toString().padStart(2, '0');
    minsEl.innerText = m.toString().padStart(2, '0');
    secsEl.innerText = s.toString().padStart(2, '0');
  }

  setInterval(updateCountdown, 1000);

});

// Helper Function: Create Product Card HTML
function createProductCard(product) {
  let badgesHTML = '';
  product.badges.forEach(b => {
    badgesHTML += `<span class="prod-badge ${b === 'HOT' ? 'hot' : ''}">${b}</span>`;
  });

  // Assign 'Modle' (variant) classes based on category/badges
  let cardClass = 'glass-card';
  if (product.badges.includes('ULTRA RARE') || product.category === 'Posters') {
    cardClass += ' card-holographic';
  } else if (product.category === 'Apparel') {
    cardClass += ' card-cyber-glow';
  }

  return `
    <div class="${cardClass}" style="display: flex; flex-direction: column; height: 100%;">
      <div class="product-img-wrapper" style="flex-shrink: 0;">
        <div class="product-badges">
          ${badgesHTML}
        </div>
        <img src="${product.image}" alt="${product.title}">
        <div class="product-actions">
          <button class="action-btn" title="Add to Cart" onclick="addToCart(${product.id})"><i class="fas fa-cart-plus"></i></button>
          <button class="action-btn quick-view-btn" title="Quick View" onclick="showQuickView(${product.id})"><i class="fas fa-eye"></i></button>
          <button class="action-btn" title="Add to Wishlist" onclick="addToWishlist(${product.id})"><i class="fas fa-heart"></i></button>
        </div>
      </div>
      <div class="product-info" style="flex-grow: 1; display: flex; flex-direction: column;">
        <span class="product-category">${product.category}</span>
        <h4 class="product-title" title="${product.title}">${product.title}</h4>
        <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center;">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <div class="product-rating">
            <i class="fas fa-star"></i> ${product.rating}
          </div>
        </div>
      </div>
    </div>
  `;
}

// Cart & Profile Logic
let cart = JSON.parse(localStorage.getItem('zenith_cart')) || [];

function saveCart() {
  localStorage.setItem('zenith_cart', JSON.stringify(cart));
}

window.addToCart = function(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (product) {
    cart.push(product);
    saveCart();
    updateCartUI();
    
    // Flash animation on icon
    const cartIcon = document.getElementById('cart-toggle');
    if (cartIcon) {
      cartIcon.style.color = 'var(--neon-cyan)';
      cartIcon.style.transform = 'scale(1.2)';
      setTimeout(() => {
        cartIcon.style.color = '';
        cartIcon.style.transform = '';
      }, 300);
    }
  }
}

function updateCartUI() {
  document.getElementById('cart-count').innerText = cart.length;
  
  const container = document.getElementById('cart-items-container');
  const emptyMsg = document.getElementById('empty-cart-message');
  const totalSection = document.getElementById('cart-total-section');
  const totalPriceEl = document.getElementById('cart-total-price');
  
  if (cart.length === 0) {
    container.innerHTML = '';
    emptyMsg.style.display = 'block';
    totalSection.style.display = 'none';
  } else {
    emptyMsg.style.display = 'none';
    totalSection.style.display = 'block';
    
    container.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
      total += item.price;
      container.innerHTML += `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}">
          <div class="cart-item-details">
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          </div>
          <button class="action-btn" onclick="removeFromCart(${index})" style="width:30px; height:30px;"><i class="fas fa-trash" style="font-size:0.8rem;"></i></button>
        </div>
      `;
    });
    
    totalPriceEl.innerText = '$' + total.toFixed(2);
  }
}

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

// Ensure Cart UI is updated on load if elements exist
updateCartUI();

// Modal Toggles
document.addEventListener('DOMContentLoaded', () => {
  const cartModal = document.getElementById('cart-modal');
  const profileModal = document.getElementById('profile-modal');
  
  // Cart
  document.getElementById('cart-toggle')?.addEventListener('click', () => {
    document.getElementById('checkout-form-container').style.display = 'none';
    if(cart.length > 0) {
      document.getElementById('cart-items-container').style.display = 'block';
      document.getElementById('cart-total-section').style.display = 'block';
    }
    cartModal.style.display = 'flex';
  });
  
  document.getElementById('close-cart')?.addEventListener('click', () => {
    cartModal.style.display = 'none';
  });
  
  // Profile Logic with LocalStorage
  const currentUser = localStorage.getItem('zenith_user');
  
  document.getElementById('profile-toggle')?.addEventListener('click', () => {
    if (!currentUser) {
      window.location.href = 'login.html';
    } else {
      const usernameEl = document.getElementById('profile-username');
      if (usernameEl) usernameEl.innerText = currentUser.toUpperCase();
      if (profileModal) profileModal.style.display = 'flex';
    }
  });
  
  document.getElementById('close-profile')?.addEventListener('click', () => {
    if (profileModal) profileModal.style.display = 'none';
  });
  
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('zenith_user');
      window.location.reload();
    });
  }

  // Login Flow Logic (if on login.html)
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('username').value;
      const pass = document.getElementById('password').value;
      const errorMsg = document.getElementById('login-error');
      
      if ((user === 'user1' && pass === 'pass1') || (user === 'admin' && pass === 'adminpass')) {
        localStorage.setItem('zenith_user', user);
        window.location.href = 'index.html';
      } else {
        errorMsg.style.display = 'block';
      }
    });
  }
  
  // Checkout Flow
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    window.location.href = 'checkout.html';
  });
  
  // Dedicated Checkout Page Logic
  const checkoutItemsContainer = document.getElementById('checkout-items');
  if (checkoutItemsContainer) {
    let total = 0;
    if (cart.length === 0) {
      checkoutItemsContainer.innerHTML = '<p style="color: var(--text-secondary)">Your cart is empty.</p>';
    } else {
      cart.forEach(item => {
        total += item.price;
        checkoutItemsContainer.innerHTML += `
          <div class="summary-item">
            <div style="display: flex; gap: 15px; align-items: center;">
              <img src="${item.image}" alt="${item.title}">
              <div>
                <div style="font-weight: bold;">${item.title}</div>
                <div style="font-size: 0.9rem; color: var(--neon-cyan);">$${item.price.toFixed(2)}</div>
              </div>
            </div>
          </div>
        `;
      });
      const checkoutTotalEl = document.getElementById('checkout-total');
      if (checkoutTotalEl) checkoutTotalEl.innerText = '$' + total.toFixed(2);
    }
  }

  document.getElementById('standalone-checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if(cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert('Payment successful! Your gear is on the way.');
    cart = [];
    saveCart();
    window.location.href = 'index.html';
  });
  
  // Close modals on outside click
  window.addEventListener('click', (e) => {
    if (e.target === cartModal) cartModal.style.display = 'none';
    if (e.target === profileModal) profileModal.style.display = 'none';
  });
});
