# Kwacha Cuban PWA (Replacement Bundle)

This folder replaces the older `sw.js`, `manifest.json`, and `index_patches.js` files.

## Files Included

- `sw.js` — Service worker (`commander-cache-v51`) replacing the older `sw.js` / `sw_2.js`
- `manifest.json` — PWA manifest replacing the older `manifest.json` / `manifest_2.json`
- `index_patches.js` — Updated `ACCENT_PRESETS` and wallet reconciliation functions for `index.html`
- `README.md` — Replacement notes

## Still Required Before GitHub Push

- Place your patched `index.html` (removing `index_2.html`) in the repo root.
- Place cropped full-bleed `icon-192.png` and `icon-512.png` (without the outer grey frame) in the repo root.
