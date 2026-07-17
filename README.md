# Maisonry — Static Website

Pure HTML, CSS and JavaScript. No build step. No frameworks. Runs directly from your file system or any static host (Apache, Nginx, GitHub Pages, Netlify, or WordPress via a custom template).

## Run locally

Just open `index.html` in your browser.

For best results (needed for the shared header/footer include on some browsers), run a tiny local server:

```bash
# Python 3
python3 -m http.server 8000
# then open http://localhost:8000
```

or

```bash
npx serve .
```

## File structure

```
maisonry-static/
├── index.html         Homepage
├── shop.html          Category / product listing
├── product.html       Product detail page
├── quote.html         Free 3D design wizard
├── cart.html          Shopping cart
├── checkout.html      Checkout
├── css/styles.css     Design system + all page styles
├── js/main.js         Shared header/footer, sliders, wizard, cart logic
└── assets/            Kitchen photography
```

## Design tokens

- **Fonts**: Instrument Serif (headings) + Manrope (body) — loaded from Google Fonts
- **Palette**: warm white `#FBF9F4`, charcoal `#1F2937`, copper `#C67A3D`, beige `#F5F1EC`
- **Radius**: 1rem base, cards 1.25rem, pill buttons 999px
- **Shadows**: soft + luxe pair for hover lift

## Editing

- Change global colors in `:root { ... }` at the top of `css/styles.css`.
- The header and footer are injected by `js/main.js` (`header` and `footer` template strings) — edit once, applies to all pages.
- All pages contain `<div id="site-header"></div>` and `<div id="site-footer"></div>` placeholders.

## WordPress port

Each HTML page maps to a WordPress page template:
- `index.html` → `page-home.php`
- `shop.html` → WooCommerce `archive-product.php`
- `product.html` → WooCommerce `single-product.php`
- `quote.html` → `page-quote.php` (wire the wizard to Contact Form 7 or Gravity Forms)
- `cart.html` → WooCommerce `cart.php`
- `checkout.html` → WooCommerce `form-checkout.php`

Keep `css/styles.css` as the theme stylesheet and enqueue `js/main.js` in `functions.php`.
