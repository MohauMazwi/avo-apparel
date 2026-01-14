/**
 * KITH Hero Carousel - Handles pagination dots and arrow navigation
 */

class KithHeroCarousel {
  constructor(sectionId) {
    this.section = document.querySelector(`[data-section-id="${sectionId}"]`) || 
                   document.querySelector('.kith-hero');
    
    if (!this.section) return;

    this.currentSlide = 0;
    this.slides = this.section.querySelectorAll('[data-slide]') || [1];
    this.totalSlides = Math.max(
      this.section.querySelectorAll('.kith-pagination-dot').length || 1,
      1
    );

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.updateUI();
  }

  setupEventListeners() {
    // Left arrow
    const leftArrow = this.section.querySelector('.kith-nav-arrow-left');
    if (leftArrow) {
      leftArrow.addEventListener('click', () => this.previousSlide());
    }

    // Right arrow
    const rightArrow = this.section.querySelector('.kith-nav-arrow-right');
    if (rightArrow) {
      rightArrow.addEventListener('click', () => this.nextSlide());
    }

    // Pagination dots
    const dots = this.section.querySelectorAll('.kith-pagination-dot');
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goToSlide(index));
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => this.handleKeyPress(e));
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    this.updateUI();
  }

  previousSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.updateUI();
  }

  goToSlide(index) {
    this.currentSlide = index;
    this.updateUI();
  }

  updateUI() {
    // Update pagination dots
    const dots = this.section.querySelectorAll('.kith-pagination-dot');
    dots.forEach((dot, index) => {
      if (index === this.currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    // You can add slide transition logic here
    // For example, update background image or featured image
    this.transitionToSlide();
  }

  transitionToSlide() {
    // Override this method if you want to add custom transition effects
    // Example: fade out/fade in featured image, change background, etc.
  }

  handleKeyPress(e) {
    if (e.key === 'ArrowLeft') this.previousSlide();
    if (e.key === 'ArrowRight') this.nextSlide();
  }
}

// Initialize carousel when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const heroElement = document.querySelector('.kith-hero');
  if (heroElement) {
    new KithHeroCarousel();
  }
});

// Support for Shopify theme editor
if (window.Shopify && window.Shopify.designMode) {
  document.addEventListener('shopify:section:load', (e) => {
    if (e.detail.sectionId) {
      new KithHeroCarousel(e.detail.sectionId);
    }
  });
}
