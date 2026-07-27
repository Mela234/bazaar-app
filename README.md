# Bazaar

An Instacart-style pickup app for ethnic and specialty markets, built with React Native + Expo.

Design system (colors, type) is taken directly from the "Ethnos Market Style" tile:
- Primary: `#D35400` (terracotta)
- Secondary: `#2E5A27` (deep green)
- Tertiary: `#F4D03F` (gold)
- Neutral: `#2C2C2C`
- Headline font: Be Vietnam Pro
- Body/label font: Work Sans

## What's included

- **Explore** — pickup location header, search, culture categories, Quick Pickup, Featured Markets, nearby market grid, "Explore Nearby Markets" banner (matches the Stitch home screens)
- **Checkout** — order summary, pickup map card, pickup instructions, pickup time selector, payment method, sticky confirm bar (matches the Stitch checkout screens)
- **Cart** — lists items currently in the cart, feeds into Checkout
- **Orders** — order history list
- **Profile** — account menu
- **Market Detail** — placeholder screen wired up from every market/category tap, ready for you to fill in product listings

All product/market imagery currently points to placeholder images (picsum.photos) — swap the URLs in `src/data/mockData.js` for real photos, or wire that file up to a real API/backend.

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npx expo start
   ```
3. Scan the QR code with the **Expo Go** app (iOS/Android), or press `i` / `a` in the terminal to launch a simulator.

## Project structure

```
App.js                      — entry point, loads fonts, wraps navigation
src/
  theme/                    — colors.js, typography.js, spacing.js (design tokens)
  navigation/
    RootNavigator.js        — bottom tabs + nested stacks
    CartContext.js          — shared cart state across screens
  screens/                  — one file per screen
  components/                — reusable UI pieces (cards, headers, selectors, etc.)
  data/mockData.js          — mock markets, categories, cart items, pickup times
```

## Next steps to make this production-ready

- Replace `mockData.js` with real API calls (React Query or RTK Query recommended)
- Add authentication (e.g. Firebase Auth, Clerk, or your own backend)
- Wire the search bar up to a real search/filter
- Add a real payment integration (Stripe React Native SDK works well with Apple Pay / Google Pay)
- Add app icon and splash image assets in `app.json` under `assets/`
