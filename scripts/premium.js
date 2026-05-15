document.addEventListener('DOMContentLoaded', () => {
  // 1. Loading Screen
  const loadingScreen = document.getElementById('loading-screen');
  setTimeout(() => {
    loadingScreen.classList.add('hidden');
    // Once loaded, trigger hero animation manually or let CSS handle it
  }, 1500); // 1.5s artificial delay for effect

  // 2. Custom Cursor
  const cursor = document.getElementById('custom-cursor');
  const cursorTrail = document.getElementById('custom-cursor-trail');
  
  if (cursor && cursorTrail && matchMedia('(pointer:fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      
      // Trail effect with slight delay
      setTimeout(() => {
        cursorTrail.style.left = e.clientX + 'px';
        cursorTrail.style.top = e.clientY + 'px';
      }, 50);
    });

    // Hover effects on clickable elements
    const clickables = document.querySelectorAll('a, button, input, select');
    clickables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursor.style.backgroundColor = 'rgba(0, 243, 255, 0.2)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.backgroundColor = 'transparent';
      });
    });
  } else {
    // Disable if on mobile
    if(cursor) cursor.style.display = 'none';
    if(cursorTrail) cursorTrail.style.display = 'none';
  }

  // 3. Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle?.addEventListener('change', (e) => {
    if (e.target.checked) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  });

  // 4. Background Music Toggle
  const bgmToggle = document.getElementById('bgm-toggle');
  const bgmAudio = document.getElementById('bgm-audio');
  let isPlaying = false;
  
  bgmToggle?.addEventListener('click', () => {
    if (isPlaying) {
      bgmAudio.pause();
      bgmToggle.style.color = '#fff';
      bgmToggle.style.textShadow = 'none';
    } else {
      bgmAudio.volume = 0.3; // Keep it low
      bgmAudio.play().catch(e => console.log('Audio play failed:', e));
      bgmToggle.style.color = 'var(--neon-pink)';
      bgmToggle.style.textShadow = 'var(--glow-pink)';
    }
    isPlaying = !isPlaying;
  });

  // 5. Mascot & Chatbot Logic
  const mascotToggle = document.getElementById('mascot-toggle');
  const chatBubble = document.getElementById('chat-bubble');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatMessages = document.getElementById('chat-messages');

  mascotToggle?.addEventListener('click', () => {
    if (chatBubble.style.display === 'block') {
      chatBubble.style.display = 'none';
    } else {
      chatBubble.style.display = 'block';
    }
  });

  function handleChat() {
    const text = chatInput.value.trim();
    if (text) {
      // User message
      chatMessages.innerHTML += `<div style="text-align: right; color: var(--neon-cyan); margin: 5px 0;">You: ${text}</div>`;
      chatInput.value = '';
      
      // AI Reply
      setTimeout(() => {
        const replies = [
          "Processing your request...",
          "I recommend checking our Trending section!",
          "That sounds like a great choice, senpai!",
          "My database indicates that's a top-tier item."
        ];
        const reply = replies[Math.floor(Math.random() * replies.length)];
        chatMessages.innerHTML += `<div style="text-align: left; color: var(--neon-purple); margin: 5px 0;">AI: ${reply}</div>`;
        // Auto scroll to bottom
        chatBubble.scrollTop = chatBubble.scrollHeight;
      }, 1000);
    }
  }

  chatSend?.addEventListener('click', handleChat);
  chatInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleChat();
  });

  // 6. Spin Wheel Logic
  const spinModal = document.getElementById('spin-wheel-modal');
  const closeWheel = document.getElementById('close-wheel');
  const spinWheel = document.getElementById('spin-wheel');
  const spinBtn = document.getElementById('spin-btn');
  const spinResult = document.getElementById('spin-result');
  
  let hasSpun = false;

  // Show spin wheel randomly on load (e.g. 50% chance) or manually triggering it
  // For demo, we show it after 3 seconds if they haven't spun
  setTimeout(() => {
    if(!hasSpun) {
      spinModal.style.display = 'flex';
    }
  }, 5000);

  closeWheel?.addEventListener('click', () => {
    spinModal.style.display = 'none';
  });

  spinBtn?.addEventListener('click', () => {
    if (hasSpun) return;
    hasSpun = true;
    
    // Random degrees to spin (between 3 to 6 full rotations)
    const randomDeg = Math.floor(Math.random() * 360) + (360 * 5);
    spinWheel.style.transform = `rotate(${randomDeg}deg)`;
    
    setTimeout(() => {
      const prizes = ["10% OFF Code: NEO10", "50 Loyalty Points!", "Free Shipping", "Try again tomorrow"];
      const prize = prizes[Math.floor(Math.random() * prizes.length)];
      spinResult.innerText = `You won: ${prize}`;
      spinResult.style.display = 'block';
    }, 3000); // Wait for transition to finish
  });

  // 7. Wishlist Sidebar Logic
  const wishlistSidebar = document.getElementById('wishlist-sidebar');
  const closeWishlist = document.getElementById('close-wishlist');
  const wishlistContainer = document.getElementById('wishlist-items-container');
  let wishlist = [];

  window.toggleWishlist = (show) => {
    if (show) wishlistSidebar.classList.add('active');
    else wishlistSidebar.classList.remove('active');
  };

  closeWishlist?.addEventListener('click', () => toggleWishlist(false));

  window.addToWishlist = (id) => {
    const product = PRODUCTS.find(p => p.id === id);
    if (product && !wishlist.find(p => p.id === id)) {
      wishlist.push(product);
      updateWishlistUI();
      toggleWishlist(true);
    }
  };

  function updateWishlistUI() {
    if (wishlist.length === 0) {
      wishlistContainer.innerHTML = '<p style="color: var(--text-secondary); text-align: center; margin-top: 40px;">Your dream collection is empty.</p>';
      return;
    }

    wishlistContainer.innerHTML = wishlist.map(item => `
      <div class="glass-card" style="display: flex; gap: 15px; padding: 10px; margin-bottom: 15px; border-color: var(--neon-cyan); background: rgba(0,0,0,0.3);">
        <img src="${item.image}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px;">
        <div style="flex: 1;">
          <div style="font-weight: bold; font-size: 0.8rem;">${item.title}</div>
          <div style="color: var(--neon-cyan);">$${item.price}</div>
        </div>
        <button onclick="removeFromWishlist(${item.id})" style="background: none; border: none; color: var(--neon-pink); cursor: pointer;"><i class="fas fa-trash"></i></button>
      </div>
    `).join('');
  }

  window.removeFromWishlist = (id) => {
    wishlist = wishlist.filter(p => p.id !== id);
    updateWishlistUI();
  };

  // 8. Character Sheet Quick View Enhancement
  window.showQuickView = (id) => {
    const product = PRODUCTS.find(p => p.id === id);
    const modal = document.getElementById('quick-view-modal');
    const body = document.getElementById('quick-view-body');
    
    if (product && modal && body) {
      // Mock stats for 'Character Sheet' feel
      const stats = [
        { label: 'Rarity', val: product.badges.includes('ULTRA RARE') ? 100 : 75 },
        { label: 'Aesthetic', val: 90 },
        { label: 'Durability', val: 85 },
        { label: 'Power Level', val: Math.floor(Math.random() * 40) + 60 }
      ];

      body.innerHTML = `
        <div class="character-image-box" style="background-image: url('${product.image}')">
          <div class="product-badges">
            ${product.badges.map(b => `<span class="prod-badge">${b}</span>`).join('')}
          </div>
        </div>
        <div class="character-stats">
          <h1 style="color: var(--neon-cyan); margin-bottom: 10px;">${product.title}</h1>
          <p style="color: var(--text-secondary); margin-bottom: 20px;">${product.description}</p>
          
          <div style="margin-bottom: 25px;">
            ${stats.map(s => `
              <div class="stat-bar-wrapper" style="margin-bottom: 12px;">
                <div class="stat-label">
                  <span>${s.label}</span>
                  <span>${s.val}%</span>
                </div>
                <div class="stat-bar-bg">
                  <div class="stat-bar-fill" style="width: 0%;" data-val="${s.val}"></div>
                </div>
              </div>
            `).join('')}
          </div>
          
          <div style="display: flex; gap: 15px; margin-top: auto;">
            <button class="btn btn-primary" onclick="addToCart(${product.id})" style="flex: 1;">Deploy to Cart</button>
            <button class="btn btn-outline" onclick="addToWishlist(${product.id})"><i class="fas fa-heart"></i></button>
          </div>
        </div>
      `;
      
      modal.style.display = 'flex';
      
      // Animate bars after a short delay
      setTimeout(() => {
        document.querySelectorAll('.stat-bar-fill').forEach(bar => {
          bar.style.width = bar.dataset.val + '%';
        });
      }, 300);
    }
  };

  // Close Modals
  document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if(modal) modal.style.display = 'none';
    });
  });

});
