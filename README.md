# Kwacha Cuban

An offline-first personal wallet and transaction tracker for Malawi kwacha.

## Features

- Track Cash, Airtel Money, and Mpamba wallet balances.
- Record income and expenses in MK 100 increments, set wallet balances, and edit or delete entries. Deleted transactions can be restored with Undo.
- Confirm expenses that would take a wallet below zero.
- Filter activity and period totals by date range, wallet, and transaction type.
- Open **Settings** to switch light, dark, or system theme; choose Charcoal & Cobalt, Teal & Coral, or Plum & Copper colors; toggle opt-in **Ambient waves** (Off, Gentle drift — Recommended, or Device tilt with automatic fallback); check for updates; install the app; download a full JSON backup; restore a backup; or export transaction history to CSV.
- Read the [Privacy Policy](./privacy.html) and [Terms of Use](./terms.html).

## Data and privacy

Balances, transactions, and appearance preferences are stored in browser local storage on the current device. They are not synced between devices. Download a JSON backup before clearing browser data or moving to another device. The app does not include analytics or advertising scripts.

## App files

- `index.html` — Application UI and client-side functionality.
- `sw.js` — Offline asset caching and service worker updates.
- `manifest.json` — Installable PWA metadata.
- `kwacha-coin.svg`, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png` — App icons.
- `privacy.html`, `terms.html` — In-app policy pages.

## Website

The published site is available at <https://cypress212.github.io/KwachaCuban/>.
