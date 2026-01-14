class KithProductGallery {
  constructor() {
    this.thumbnails = document.querySelectorAll('.product__media-item');
    this.mainSlider = document.querySelector('.slider-mobile-gutter');
    this.currentIndex = 0;

    if (this.thumbnails.length === 0) return;

    this.init();
  }

  init() {
    // Set first thumbnail as active
    if (this.thumbnails.length > 0) {
      this.thumbnails[0].classList.add('is-active');
    }

    // Add click handlers to thumbnails
    this.thumbnails.forEach((thumbnail, index) => {
      thumbnail.addEventListener('click', (e) => {
        e.preventDefault();
        this.selectThumbnail(index);
      });

      // Add keyboard support
      thumbnail.setAttribute('role', 'button');
      thumbnail.setAttribute('tabindex', index === 0 ? '0' : '-1');
      thumbnail.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.selectThumbnail(index);
        }

        // Arrow key navigation
        if (e.key === 'ArrowDown' && index < this.thumbnails.length - 1) {
          e.preventDefault();
          this.selectThumbnail(index + 1);
        } else if (e.key === 'ArrowUp' && index > 0) {
          e.preventDefault();
          this.selectThumbnail(index - 1);
        }
      });
    });
  }

  selectThumbnail(index) {
    // Remove active class from all thumbnails
    this.thumbnails.forEach((thumb) => {
      thumb.classList.remove('is-active');
      thumb.setAttribute('tabindex', '-1');
    });

    // Add active class to clicked thumbnail
    this.thumbnails[index].classList.add('is-active');
    this.thumbnails[index].setAttribute('tabindex', '0');
    this.thumbnails[index].focus();
    this.currentIndex = index;

    // Update main image
    this.updateMainImage(index);
  }

  updateMainImage(index) {
    if (!this.mainSlider) return;

    const slides = this.mainSlider.querySelectorAll('.product__media-item, .slider__slide');
    if (slides[index]) {
      slides.forEach((slide) => slide.classList.remove('is-active'));
      slides[index].classList.add('is-active');

      // Scroll to the selected slide
      if (slides[index].scrollIntoView) {
        slides[index].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new KithProductGallery();
  });
} else {
  new KithProductGallery();
}
