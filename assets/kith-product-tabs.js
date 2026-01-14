class KithProductTabs {
  constructor() {
    this.tabButtons = document.querySelectorAll('.product__tab-button');
    this.tabContents = document.querySelectorAll('.product__tab-content');

    if (this.tabButtons.length === 0) return;

    this.init();
  }

  init() {
    this.tabButtons.forEach((button, index) => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchTab(index);
      });

      // Set first tab as active by default
      if (index === 0) {
        button.classList.add('active');
        button.setAttribute('aria-selected', 'true');
      }
    });

    this.tabContents.forEach((content, index) => {
      if (index === 0) {
        content.classList.add('active');
      }
    });
  }

  switchTab(index) {
    // Remove active class from all buttons and contents
    this.tabButtons.forEach((btn) => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });
    this.tabContents.forEach((content) => content.classList.remove('active'));

    // Add active class to clicked button and corresponding content
    this.tabButtons[index].classList.add('active');
    this.tabButtons[index].setAttribute('aria-selected', 'true');
    this.tabContents[index].classList.add('active');
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new KithProductTabs();
  });
} else {
  new KithProductTabs();
}
