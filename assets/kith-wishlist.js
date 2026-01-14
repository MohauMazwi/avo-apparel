class KithWishlist {
  constructor() {
    this.wishlistButton = document.querySelector('.product__wishlist');
    this.productId = document.querySelector('[data-product-id]')?.dataset.productId;
    this.storageKey = 'kith-wishlist';

    if (!this.wishlistButton || !this.productId) return;

    this.init();
  }

  init() {
    this.checkWishlistStatus();
    this.wishlistButton.addEventListener('click', (e) => {
      e.preventDefault();
      this.toggleWishlist();
    });
  }

  checkWishlistStatus() {
    const wishlist = this.getWishlist();
    if (wishlist.includes(this.productId)) {
      this.wishlistButton.classList.add('added');
      this.wishlistButton.textContent = '♥ In Wishlist';
    }
  }

  getWishlist() {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  saveWishlist(wishlist) {
    localStorage.setItem(this.storageKey, JSON.stringify(wishlist));
  }

  toggleWishlist() {
    let wishlist = this.getWishlist();

    if (wishlist.includes(this.productId)) {
      wishlist = wishlist.filter((id) => id !== this.productId);
      this.wishlistButton.classList.remove('added');
      this.wishlistButton.textContent = '♡ Add to Wishlist';
      this.showNotification('Removed from Wishlist');
    } else {
      wishlist.push(this.productId);
      this.wishlistButton.classList.add('added');
      this.wishlistButton.textContent = '♥ In Wishlist';
      this.showNotification('Added to Wishlist');
    }

    this.saveWishlist(wishlist);
  }

  showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'wishlist-notification';
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: rgb(0, 0, 0);
      color: rgb(255, 255, 255);
      padding: 12px 20px;
      border-radius: 2px;
      z-index: 1000;
      font-size: 0.875rem;
      animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }
}

// Add animation styles
if (!document.getElementById('wishlist-animations')) {
  const style = document.createElement('style');
  style.id = 'wishlist-animations';
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(400px);
        opacity: 0;
      }
    }
    
    .product__wishlist.added {
      color: #d32f2f;
    }
  `;
  document.head.appendChild(style);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new KithWishlist();
  });
} else {
  new KithWishlist();
}
