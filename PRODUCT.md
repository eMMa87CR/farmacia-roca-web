# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Anyone in Comodoro Rivadavia (Chubut) who needs a pharmacy, not only the immediate neighborhood. They arrive wanting to know, before leaving home, whether Farmacia Roca has a product, whether their obra social covers it, whether it can be delivered, and when the shop is open.

## Product Purpose

One-page site for Farmacia Roca, Avda. Polonia 324, Comodoro Rivadavia. Success is two actions:

1. The visitor writes on WhatsApp (0297 432-6435) with a query: availability, prescription, coverage, or delivery.
2. The visitor finds the shop and goes to the counter (address, map link, opening hours).

## Positioning

A neighborhood pharmacy you can ask before you go: the same people who serve at the counter answer on WhatsApp.

## Operating Context

- Queries are answered on WhatsApp during opening hours: Mon–Fri 9–12:30 and 15–20 hs, Sat 9:30–14 and 17–19 hs, Sundays closed (confirmed from Google Maps, Dec 2026). The pharmacy does not take duty shifts (farmacia de turno); the site links to the Colegio de Farmacéuticos del Chubut roster.
- Home delivery only to Pueyrredón, Roca and 9 de Julio.
- The blood pressure / glucose appointment section was removed from the site at the owner's request (2026-12-10). Do not add it back unless asked.
- Obras sociales: OSDE, Swiss Medical, Galeno, Medifé, OSDIPP, ADOS, SEROS. Coverage depends on plan and prescription.

## Capabilities and Constraints

- Static HTML, CSS and vanilla JS, no build step (`index.html`, `styles.css`, `main.js`). Hosting target: Hostinger/Apache (`.htaccess`) or GitHub Pages.
- Single source of pharmacy data: `lib/manifest.js` (`window.__BRAND__`).
- Forms send no data to a server; they open WhatsApp with prefilled text. Without JS the button opens the chat empty.
- Reserved placeholders `<!-- FORMULARIO -->`, `<!-- CALENDARIO -->`, `<!-- WHATSAPP -->`, `<!-- CHAT -->` must keep their text.
- Bump `?v=AAAAMMDD` in `index.html` when `styles.css` or `main.js` change.
- `anterior/` is the archived previous six-page site; it is not linked.
- The site must not give medical advice: treatment indication belongs to the doctor; dosage questions go to the pharmacist at the counter.
- Open: technical director name and license number (placeholder in footer), domain, hosting, Google Business Profile.

## Brand Commitments

- The current logo stays as is (`assets/img/logo.webp`, `assets/img/Logo Farmacia Azul.png`).
- Everything else visual (colors, type, layout) may change if it improves the result.
- Copy is in Argentine Spanish with voseo ("Escribinos", "Consultá").

## Evidence on Hand

- Real photos: shop front by day and night (`assets/img/frente-dia.webp`, `fachada-dia.webp`, `fachada-noche.webp`), delivery, hours and obras sociales graphics in `assets/img/`.
- Real contact data in `lib/manifest.js`.
- No testimonials, reviews, prices or customer counts exist. Do not invent them.

## Product Principles

1. Every section leads to WhatsApp or to the shop door.
2. Answer the practical question first: hours, coverage, delivery zone, address.
3. Honest and specific: only real services, zones and obras sociales.
4. No health advice beyond what a pharmacy may say online.
