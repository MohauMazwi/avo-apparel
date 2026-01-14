# Kith Product Page - CSS Classes Reference

## Layout Classes

### Container Structure
- `.kith-product-container` - Main product container (2-3 column layout)
- `.kith-product-gallery` - Gallery wrapper
- `.kith-product-info` - Product info wrapper

## Breadcrumb Classes
- `.breadcrumb` - Breadcrumb navigation container
- `.breadcrumb a` - Breadcrumb link

## Product Header Classes
- `.product__category` - Product type/category badge
- `.product__title-section` - Title and subtitle wrapper
- `.product__subtitle` - Product subtitle

## Pricing Classes
- `.product__pricing-section` - Price container
- `.product__price` - Price display
- `.product__price-original` - Original price (strikethrough)
- `.product__price-sale` - Sale price
- `.product__discount-badge` - Sale badge

## Status Classes
- `.product__status` - Status indicator
- `.product__status--in-stock` - In stock status
- `.product__status--sale` - Sale status
- `.product__status--limited` - Limited stock status
- `.product__status--preorder` - Pre-order status

## Variant Section Classes
- `.product__variant-section` - Variant group container
- `.product__variant-label` - Variant label (Color, Size, etc)
- `.product__variant-options` - Variant options wrapper
- `.product__variant-option` - Individual variant button
- `.product__variant-option.active` - Active variant
- `.product__variant-option--swatch` - Color swatch variant
- `.product__size-guide` - Size guide container
- `.product__size-guide-link` - Size guide link

## Quantity Section Classes
- `.product__quantity-section` - Quantity selector wrapper
- `.product__quantity-label` - Quantity label
- `.product__quantity-input` - Quantity input field

## Action Button Classes
- `.product__actions` - Action buttons container
- `.product__add-to-cart` - Add to cart button
- `.product__add-to-cart:disabled` - Disabled add to cart
- `.product__wishlist` - Wishlist button
- `.product__wishlist.added` - Added to wishlist state

## Info Section Classes
- `.product__shipping-info` - Shipping information box
- `.product__stock-warning` - Low stock warning
- `.product__availability` - Availability info
- `.product__availability.low-stock` - Low stock style
- `.product__availability.out-of-stock` - Out of stock style

## Details Tab Classes
- `.product__details-tabs` - Tab container
- `.product__tab-header` - Tab button container
- `.product__tab-button` - Tab button
- `.product__tab-button.active` - Active tab
- `.product__tab-content` - Tab content panel
- `.product__tab-content.active` - Active tab content

## Product Details Classes
- `.product__details-list` - Product details list
- `.product__detail-item` - Detail item (Style ID, Color, etc)
- `.product__detail-label` - Detail label
- `.product__detail-value` - Detail value

## Metadata Classes
- `.product__metadata` - Metadata container
- `.product__sku` - SKU/Style ID display
- `.product__color` - Color display
- `.product__material` - Material display
- `.product__fit` - Fit display

## Editor Note Classes
- `.product__editor-note` - Editor's note box
- `.product__editor-note-title` - Editor's note title
- `.product__editor-note-content` - Editor's note content

## Share Section Classes
- `.product__share-section` - Share buttons container
- `.product__share-label` - Share label
- `.product__share-buttons` - Share buttons wrapper
- `.product__share-button` - Individual share button

## Related Products Classes
- `.product__related-section` - Related products section
- `.product__related-title` - Related products title
- `.product__related-grid` - Related products grid

## Product Card Classes
- `.product-card` - Product card container
- `.product-card__image` - Card image wrapper
- `.product-card__info` - Card info wrapper
- `.product-card__info h3` - Card title
- `.product-card__price` - Card price
- `.product-card__link` - View product link

## Gallery Classes
- `.product__media-wrapper` - Media wrapper (left column at desktop)
- `.product__media-item` - Individual media item
- `.product__media-item.is-active` - Active media item
- `.product__media-list` - Thumbnail list
- `.slider-mobile-gutter` - Main image slider

## Size Chart Classes
- `.size-chart` - Size chart container
- `.size-chart table` - Size chart table
- `.size-chart th` - Size chart header
- `.size-chart td` - Size chart cell

## Responsive States

### Mobile (<750px)
- `.product__actions-sticky` - Sticky actions container
- Media queries reduce padding and font sizes
- Single column layout

### Tablet (750px - 989px)
- 2-column layout (image, info)
- Adjusted spacing

### Desktop (990px+)
- 3-column layout (thumbnails, main image, info)
- 100px thumbnail width
- Maximum spacing

## State Classes

### Interactive States
- `.active` - Active/selected state
- `.added` - Added to wishlist/cart
- `:hover` - Hover state
- `:disabled` - Disabled state
- `:focus` - Focus state

### Semantic Classes
- `.visually-hidden` - Accessible hidden text
- `.rte` - Rich text editor styling
- `.caption` - Caption text size
- `.uppercase` - Uppercase text
- `.letter-spacing` - Increased letter-spacing

## Utility Classes

### Text Styling
- Font sizes: 0.65rem - 1.5rem
- Font weights: 400, 500, 600, 700
- Letter-spacing: 0.03em - 0.12em
- Line-heights: 1.4 - 1.7

### Spacing
- Gaps: 0.5rem - 3rem
- Padding: 0.5rem - 2rem
- Margins: 0.5rem - 2rem

### Colors
- Primary text: `rgb(var(--color-foreground))`
- Secondary text: `rgba(var(--color-foreground), 0.6-0.8)`
- Backgrounds: `rgb(var(--color-background))`
- Accents: #d32f2f (red), #388e3c (green), #f57c00 (orange)

## Animation Classes

### Transitions
- All elements: `transition: all 0.3s ease`
- Color changes: `transition: color 0.3s ease`
- Transform: `transition: transform 0.3s ease`

### Hover Effects
- Scale: `scale(1.05)`
- Translate: `translateY(-2px)`
- Opacity: `opacity: 0.7-0.9`
- Shadow: `box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15)`

## Media Query Breakpoints
- Mobile: `@media screen and (max-width: 749px)`
- Tablet: `@media screen and (min-width: 750px) and (max-width: 989px)`
- Desktop: `@media screen and (min-width: 990px)`

## Accessibility Classes
- `role="button"` - Keyboard accessible
- `role="tab"` - Tab navigation
- `tabindex` - Tab order management
- `aria-label` - Screen reader text
- `aria-selected` - Tab state
- `aria-hidden` - Hidden from screen readers
