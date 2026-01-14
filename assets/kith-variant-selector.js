class KithVariantSelector {
  constructor() {
    this.variantOptions = document.querySelectorAll('.product__variant-option');
    this.form = document.querySelector('form[id*="ProductForm"]');
    this.addToCartButton = document.querySelector('.product__add-to-cart');

    if (this.variantOptions.length === 0) return;

    this.init();
  }

  init() {
    this.variantOptions.forEach((option) => {
      option.addEventListener('click', (e) => {
        e.preventDefault();
        this.selectOption(option);
      });
    });
  }

  selectOption(option) {
    const optionName = option.dataset.option;
    const optionValue = option.dataset.value;
    const optionGroup = option.parentElement;

    // Remove active class from all options in this group
    optionGroup.querySelectorAll('.product__variant-option').forEach((opt) => {
      opt.classList.remove('active');
    });

    // Add active class to selected option
    option.classList.add('active');

    // Update variant
    this.updateVariant();
  }

  updateVariant() {
    const selectedOptions = {};

    document.querySelectorAll('.product__variant-option.active').forEach((option) => {
      const optionName = option.dataset.option;
      const optionValue = option.dataset.value;
      selectedOptions[optionName] = optionValue;
    });

    // Emit custom event with selected variant
    const event = new CustomEvent('variant-change', { detail: selectedOptions });
    document.dispatchEvent(event);
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new KithVariantSelector();
  });
} else {
  new KithVariantSelector();
}
