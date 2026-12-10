# LOOP — pre-loved better days

A mobile-first marketplace for pre-loved fashion, built from the LOOP design: lavender and lime brand, a **Thrift Drop** hero, category tiles, a "Just dropped" rail, and a bottom tab bar.

Built with **Next.js 15 (App Router)** and exported as a fully static site, so it runs on GitHub Pages with no server.

## What works

- **Home** — LOOP wordmark, greeting header with bell + wishlist, search, Thrift Drop 04 hero with the circular Shop-the-drop button, five category tiles, the "Just dropped" rail with EGP prices and condition tags, bottom tab bar.
- **Shop** — every category chip filters the catalogue live (Bags / Caps / Jewelry / Shades / Belts), plus search by name, category, condition or tag. Chips and search work together.
- **Product detail** — one page per piece with price, condition tags, description, size / era / seller / pickup, delivery and buyer-cover rows, wishlist toggle and add to cart.
- **Cart** — quantity steppers, remove, subtotal, delivery and total in EGP, and a demo checkout that confirms the order.
- **Wishlist** — hearts on every card and on the product page, collected on `/wishlist`.
- **Sell** — a listing form that runs through to a review confirmation.
- **Profile** — counts for cart and saved pieces, plus menu rows.

Cart and wishlist persist in `localStorage`, so they survive a reload.

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build the static site

```bash
NEXT_PUBLIC_BASE_PATH=/loop npm run build   # output in ./out
```

`NEXT_PUBLIC_BASE_PATH` sets the sub-path used by GitHub Pages project sites (`/loop`). Omit it for a root deploy.

## Deploy to GitHub Pages

The live site is served from the `gh-pages` branch, which holds the contents of `out/` (plus `.nojekyll`). Source lives on `main`.

## Structure

```
app/            routes: home, shop, product/[slug], cart, wishlist, sell, profile
components/     StoreProvider (cart + wishlist), BottomNav, ProductCard, SearchField, ProductDetail, Icons
lib/products.js the catalogue: 8 pieces, EGP prices, condition + tag data
public/assets/  product photography and the hero art
public/fonts/   self-hosted Poppins
```

Prices are in EGP. Checkout is a demo: no payment provider is connected and nothing is charged.
