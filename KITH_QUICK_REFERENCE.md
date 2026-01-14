# Kith Product Page - Quick Reference Guide

## Files Overview

| File | Purpose | Type |
|------|---------|------|
| `section-main-product.css` | Main product layout & grid | CSS |
| `kith-product-page.css` | Kith styling & components | CSS |
| `kith-product-components.css` | Product cards & UI elements | CSS |
| `kith-product-tabs.js` | Tab navigation | JavaScript |
| `kith-product-gallery.js` | Image gallery control | JavaScript |
| `kith-variant-selector.js` | Variant selection | JavaScript |
| `kith-wishlist.js` | Wishlist functionality | JavaScript |
| `main-product.liquid` | Primary product section | Liquid |
| `kith-product-page.liquid` | Alternative Kith section | Liquid |
| `product-metadata.liquid` | Product details snippet | Liquid |

## Layout Dimensions

### Desktop (990px+)
- Thumbnail width: 100px
- Thumbnail height: 100px
- Gap between columns: 2-3rem
- Main column width: ~55% of container
- Info column width: ~45% of container

### Tablet (750px - 989px)
- 2 columns (image | info)
- 50% | 50% split

### Mobile (<750px)
- Single column
- Full width
- Sticky bottom add-to-cart

## CSS Variables Used

```css
--color-foreground        /* Text & border color */
--color-background        /* Background color */
--color-button           /* Button color */
--color-button-text      /* Button text color */
--grid-desktop-horizontal-spacing
--font-body-scale
--duration-short
--duration-default
```

## Key Class Names

**Layout:**
- `.kith-product-container`
- `.kith-product-gallery`
- `.kith-product-info`

**Components:**
- `.product__title-section`
- `.product__pricing-section`
- `.product__variant-section`
- `.product__details-tabs`
- `.product__share-section`

**Interactive:**
- `.product__add-to-cart`
- `.product__wishlist`
- `.product__tab-button`
- `.product__variant-option`

## JavaScript Events

### Tab Navigation
```javascript
// Fired when tab changes
new KithProductTabs();
```

### Gallery
```javascript
// Fired when image selected
new KithProductGallery();
```

### Wishlist
```javascript
// Saved to localStorage['kith-wishlist']
new KithWishlist();
```

### Variant Selection
```javascript
// Custom event: 'variant-change'
// Detail: { 'Color': 'Black', 'Size': 'M' }
new KithVariantSelector();
```

## Mobile Breakpoint Strategy

| Breakpoint | Layout | Changes |
|------------|--------|---------|
| < 750px | Mobile | Single column, sticky CTA |
| 750px - 989px | Tablet | 2 columns, normal spacing |
| 990px+ | Desktop | 3 columns, max spacing |

## Responsive Font Sizes

| Element | Mobile | Tablet | Desktop |
|---------|--------|--------|---------|
| Title | 1.25rem | 1.375rem | 1.5rem |
| Heading | 0.8rem | 0.875rem | 0.95rem |
| Body | 0.8rem | 0.875rem | 0.875rem |
| Caption | 0.7rem | 0.75rem | 0.75rem |

## Color Coding

| Status | Color | Hex |
|--------|-------|-----|
| Sale | Red | #d32f2f |
| In Stock | Green | #388e3c |
| Warning | Orange | #f57c00 |
| Info | Blue | #1976d2 |
| Normal | Gray | #666 / #999 |

## Spacing Scale

```
xs: 0.25rem (4px)
sm: 0.5rem (8px)
md: 0.75rem (12px)
lg: 1rem (16px)
xl: 1.5rem (24px)
2xl: 2rem (32px)
3xl: 3rem (48px)
```

## Typography Scale

```
xs: 0.65rem (uppercase)
sm: 0.75rem (uppercase/labels)
base: 0.875rem (body)
lg: 0.95rem (headings)
xl: 1rem (section titles)
2xl: 1.25rem (subtitle)
3xl: 1.5rem (main title)
```

## Accessibility Checklist

- [ ] All buttons have `aria-label`
- [ ] Tab navigation uses `aria-selected`
- [ ] Images have alt text
- [ ] Color is not the only indicator
- [ ] Focus states visible
- [ ] Keyboard navigation works
- [ ] Heading hierarchy correct
- [ ] Contrast ratio ≥ 4.5:1

## Performance Optimization Tips

1. **Lazy load images**
   ```html
   <img loading="lazy" src="..." />
   ```

2. **Defer scripts**
   ```html
   <script defer src="..."></script>
   ```

3. **Minify CSS/JS** in production

4. **Use CSS Grid** for layout (already implemented)

5. **Optimize images** before uploading

## Common Customizations

### Change Button Colors
```css
/* Add to Bag button */
.product__add-to-cart {
  background: #your-color;
}

/* Wishlist button */
.product__wishlist {
  border-color: #your-color;
}
.product__wishlist:hover {
  background: #your-color;
}
```

### Adjust Tab Styling
```css
.product__tab-button {
  font-size: 0.8rem;  /* Adjust size */
  letter-spacing: 0.1em;  /* Adjust spacing */
}

.product__tab-button.active {
  border-bottom-color: #your-color;
}
```

### Modify Thumbnail Size
```css
.product__media-item {
  width: 120px;  /* Change thumbnail width */
  height: 120px;  /* Change thumbnail height */
}
```

### Change Price Styling
```css
.product__price {
  font-size: 1.1rem;  /* Increase size */
  font-weight: 700;   /* Make bolder */
}
```

## Browser DevTools Tips

### Check Layout Issues
1. Open DevTools (F12)
2. Inspect element with grid
3. Look for `.kith-product-container`
4. Verify `grid-template-columns` values

### Debug JavaScript
1. Check Console tab for errors
2. Check `kith-*.js` files loaded
3. Look for LocalStorage in Application tab
4. Check network tab for CSS loading

### Test Responsiveness
1. Use Device Toolbar (Ctrl+Shift+M)
2. Test breakpoints: 375px, 768px, 1024px
3. Check layout switches at breakpoints

## Performance Metrics

- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **Cumulative Layout Shift**: <0.1
- **Time to Interactive**: <3.5s

## Future Enhancement Ideas

- [ ] Quick view modal
- [ ] Size chart modal popup
- [ ] Color swatch with product images
- [ ] Video gallery support
- [ ] Product reviews section
- [ ] Frequently bought together
- [ ] Inventory countdown
- [ ] Pre-order functionality
- [ ] Gift with purchase
- [ ] Notification bell for restocks

## Documentation Links

- Full Setup: `KITH_PRODUCT_PAGE_SETUP.md`
- CSS Classes: `KITH_CSS_CLASSES.md`
- Implementation: `KITH_IMPLEMENTATION_COMPLETE.md`
- Quick Ref: This file

## Support

For issues or questions, check:
1. Browser console for errors
2. Network tab for failed assets
3. LocalStorage in Application tab
4. Documentation files above

---

**Last Updated:** January 12, 2026
**Version:** 1.0
