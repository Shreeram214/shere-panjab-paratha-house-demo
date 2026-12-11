# New Shere Panjab Paratha House — Sample Homepage

**Live demo:** https://shere-panjab-demo.pages.dev

A responsive, single-page sample website for **New Shere Panjab Paratha House**, a pure-veg Punjabi paratha house at Mahalaxmi Chowk, Vishrambhag, Sangli.

Plain HTML, CSS and vanilla JavaScript: no build step. Open `index.html` or serve the folder (`python -m http.server`).

## Sources
- **Menu, prices, phone numbers, taglines:** the restaurant's printed menu card (supplied photo, not published on the site).
- **Logo:** the Sardarji emblem, cut out from the menu card (`assets/img/logo-*.webp`). A vector version from the restaurant would be sharper.
- **Address, map location, phone 83293 86263:** the restaurant's Google Maps listing (https://maps.app.goo.gl/v1F7KPFYjaewiH2M8).
- **Food photos:** Wikimedia Commons (CC BY-SA 4.0 / CC BY 4.0), credited in the page footer. They are representative, not photos of the restaurant's own dishes.

## To confirm with the client
- **Plain Maggi ₹60:** a mark partly covers this price on the menu photo; it is flagged on the page.
- **Opening hours:** not on the menu or the Maps listing; a labelled placeholder is shown.
- **Pincode:** the Maps listing shows both 416416 and 416415, so the page leaves it out.
- Prices that look unusual but are clearly printed: Salted Masala Lassi ₹50 vs Sweet Lassi ₹100, Boondhi Raita ₹120.

## Automatic shutoff
The demo switches itself off at **18 Dec 2026, 00:00 IST**. `functions/_middleware.js` runs on Cloudflare Pages and, after that time, answers every URL with a "This demo has ended" page (HTTP 410). To extend it, change `EXPIRES_AT` and push; to end it early, set a past date.

## Structure
```
index.html        page markup, menu content, JSON-LD
css/styles.css    mobile-first styles, breakpoints at 480 / 640 / 768 / 960 / 1400px
functions/        Cloudflare Pages middleware (auto shutoff date)
js/main.js        nav drawer, active link, scroll reveal, accessible menu tabs
assets/           favicon, logo, optimised WebP images, OG image
```
