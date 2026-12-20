# Portix — Custom Shopify Sections

A set of hand-built Online Store 2.0 sections for **Portix**, a minimalist lighting and home-decor store I designed and built on Shopify's Dawn theme. The goal was a premium, editorial look with large type, quiet colours and lots of white space, without paying for a premium theme.

This repository is a **cleaned-up and reviewed** version of the code that ran on the store. After the store closed, I went back through every section, fixed the bugs I found, refactored the repeated parts and made the theme accessible. The [code review](#code-review-what-i-found-and-fixed) section below lists what changed and why.

> **Stack:** Shopify Liquid · HTML · CSS (custom properties, grid) · vanilla JavaScript (no dependencies) · Shopify Theme Check

## Preview

| Desktop | Mobile |
|---|---|
| ![Homepage on desktop](docs/preview-desktop.jpg) | ![Homepage on mobile](docs/preview-mobile.jpg) |

*Rendered from the real section CSS. Product and room images are placeholder illustrations, because the original product photos belong to the supplier.*

---

## What's inside

```
portix-theme/
├── assets/
│   ├── portix-base.css         # Design tokens, shared product card, reveal animation, a11y utilities
│   └── portix-base.js          # Scroll-reveal (progressive enhancement)
├── sections/
│   ├── portix-header.liquid    # Announcement bar, sticky nav, dropdowns, mobile drawer
│   ├── portix-hero.liquid      # Full-height slideshow with autoplay + progress bar
│   ├── portix-ticker.liquid    # Scrolling message strip
│   ├── portix-products.liquid  # Featured product grid
│   ├── portix-collections.liquid # Large collection cards
│   ├── portix-editorial.liquid # Image + story + specs
│   ├── portix-trust-badges.liquid
│   ├── portix-collection.liquid  # Collection page (sorting, pagination)
│   ├── portix-product.liquid     # Product page (gallery, variant picker, quantity)
│   └── portix-footer.liquid      # Menus, newsletter, payment icons
├── snippets/
│   ├── px-head.liquid          # Fonts + shared assets for <head>
│   ├── px-product-card.liquid  # One card used by the product grid and the collection page
│   └── px-icon.liquid          # Inline SVG icon set
└── templates/
    ├── index.json              # Homepage section order
    ├── collection.json
    └── product.json
```

Every section is editable in the Theme Editor: images, text, menus, colours, speeds and layout options are settings or blocks, not hard-coded values.

## Design system

| Token | Value | Use |
|---|---|---|
| `--px-ink` | `#1a1816` | Text, dark surfaces |
| `--px-cream` | `#f8f6f3` | Image backgrounds, hover states |
| `--px-accent` | `#8b6245` | Highlights, newsletter button |
| `--px-muted` | `#a09890` | Labels, secondary text |
| Display font | Cormorant (300/400, italic) | Headings, product names |
| Body font | DM Sans (300/400) | UI text, labels |

Labels use small uppercase text with wide letter-spacing; headings use a light serif. All colours and fonts live in `assets/portix-base.css` as CSS custom properties, so the look can be changed in one place.

## Highlights

- **Variant picker with a no-JavaScript fallback.** Options render as buttons. A small script matches the selected options to a variant and updates the price, availability, image and URL. Without JavaScript, a native `<select>` of all variants is shown instead, so customers can always buy.
- **Accessible navigation.** Dropdowns work with mouse, touch and keyboard (`Escape` closes them). On mobile, a drawer with the full menu replaces the desktop bar.
- **Slideshow that respects the user.** It pauses on hover, on keyboard focus and in hidden tabs. Arrow keys only work while the slideshow has focus. There is no autoplay for people who turn on *reduce motion*.
- **Better mobile crops.** Hero images use the focal point set in Shopify admin (`image.presentation.focal_point`), so the product stays in frame on phones without per-slide CSS.
- **Progressive enhancement.** Scroll-reveal animations only hide content once JavaScript has confirmed it can show it again. With JavaScript off or *reduce motion* on, everything is visible.
- **One product card.** The homepage grid and the collection page share `snippets/px-product-card.liquid`, with a working *Add to bag* form and responsive `srcset` images.

## Code review: what I found and fixed

I reviewed the original sections line by line. Shopify Theme Check reported 7 warnings in the original code (undefined objects, a hard-coded route). It now reports none, apart from the Google Fonts note below. Most of the bugs below are functional, so a linter can't catch them; they only show up when you think through how a customer uses the page.

| Area | Problem in the original | Fix |
|---|---|---|
| Product page | Choosing a colour only changed the button style. The cart always received the **first variant**, so a customer picking "Orange" would get "Black". | Variant picker that sets the real variant ID, plus a `<select>` fallback. |
| Product page | The **+ / −** buttons changed the number on screen but not the quantity sent to the cart. | Quantity input lives inside the form; the buttons update it directly. |
| Product & collection pages | No `{% schema %}`, so nothing on these pages could be configured in the Theme Editor. | Added schemas with settings and blocks. |
| Header | Below 768px the menu was hidden and there was **no menu button**, so mobile visitors could not navigate. | Mobile drawer with focus handling and `Escape` to close. |
| Header | Dropdowns only opened on mouse hover, not on touch or keyboard. | Dropdown toggles are `<button>`s with `aria-expanded`. |
| Header & footer | Links were typed into 20+ separate text fields. | Links come from Shopify menus (`link_list`), edited in one place. |
| Product grid | The title `"Featured *Objects*"` produced two opening `<em>` tags and no closing tag, because `*` was replaced before `**`. | Title is an `inline_richtext` setting. |
| Product grid & collection | *Add to bag* and the wishlist heart did nothing. Buttons were nested inside links, which is invalid HTML. | Real add-to-cart form; links and buttons are siblings. Wishlist removed (no backend). |
| Collection page | Used `paginate` without a `{% paginate %}` block, so pagination never appeared and the page stopped at 50 products. | Wrapped in `{% paginate %}` with a setting for products per page. |
| Collection page | Hero image URL was hard-coded to one store's CDN. | Image picker with fallback to the collection image and focal point. |
| Collection page | Filter buttons were rendered but did nothing. | Removed; sorting works through a standard `GET` form. |
| Hero | Arrow keys changed slides **anywhere on the page**, including while typing in a search box. | Keyboard handling scoped to the slideshow. |
| Hero | On phones, the slide arrows sat on top of the "View all" button, and the "Scroll" hint overlapped the heading. | Extra bottom space on mobile, centred scroll hint, and swipe support. |
| Hero | Every slide used an `<h1>` (up to six per page). Arrows and counter showed with only one slide. | Only the first slide is `<h1>`. Controls are hidden for a single slide. |
| Homepage | The hero and the collection cards both defined `.px-btn` with different sizes, so one section's CSS overwrote the other's. | Section-scoped class names (`.px-hero-btn`, `.px-coll__cta`). |
| Collections, editorial | Content started at `opacity: 0` and relied on JavaScript to appear. If the script failed, the cards stayed blank. | Content is only hidden once JavaScript adds `html.px-js`. |
| Collections, editorial, ticker, badges | Cards, specs and messages were copy-pasted (`title_1`, `title_2`…). | Converted to blocks: add, remove and reorder in the editor. |
| Editorial | A `richtext` heading put a `<p>` inside an `<h2>`, which is invalid HTML. | `inline_richtext` heading. |
| Ticker | Messages were hard-coded and duplicated by hand; screen readers read everything twice. | Blocks rendered twice, with the copy marked `aria-hidden`. |
| Footer | The newsletter form showed no success or error message. The email field had no label. | Status messages, `aria-invalid` and a visually hidden label. |
| Trust badges, ticker | Showed a "4.7+ Star Rating" with no review system installed. | Removed. Claims on a store should be backed by real data. |
| Everywhere | Theme Editor labels were in Portuguese. Several icons had Portuguese `aria-label`s on an English storefront. | Everything in English; icons hidden from screen readers with text alternatives. |

## Installation

1. Copy `assets/`, `sections/`, `snippets/` and `templates/` into a Dawn-based theme (or upload them in **Online Store → Themes → Edit code**).
2. In `layout/theme.liquid`, add this line inside `<head>`, before `{{ content_for_header }}`:
   ```liquid
   {% render 'px-head' %}
   ```
3. In the Theme Editor, add **Portix Header** to the header group and **Portix Footer** to the footer group, and hide Dawn's own header and footer.
4. Create the menus in **Online Store → Navigation** (`main-menu`, `footer`). In the main menu, nest links under a parent link to create a dropdown.
5. Set focal points on hero images (**Content → Files → image → Focal point**) to control mobile cropping.

**Known trade-off:** fonts load from Google Fonts, which Theme Check flags (`RemoteAsset`). Cormorant and DM Sans are both in Shopify's font library, so a next step would be `font_picker` settings served from Shopify's CDN.

## Checks

- `shopify theme check`: no errors; only the Google Fonts warning above.
- All `{% schema %}` blocks and template files validated as JSON.
- All inline scripts syntax-checked with Node.
- Homepage rendered at desktop (1440px) and mobile (390px) widths to check layout.

## About

Built by **Bruno Pedro**. I designed the store and wrote the sections myself, using Claude (Anthropic) as an AI pair-programmer for drafting, debugging and code review.

Released under the [MIT License](LICENSE).
