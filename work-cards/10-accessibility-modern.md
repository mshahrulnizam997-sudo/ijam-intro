# Work Card 10 — Aksesibiliti & Modernisasi (Modern Web Guidance)

## Goal
3 penambahbaikan dari analisis: CSS scroll-driven animation untuk hero zoom, butang jeda animasi, meta description + favicon + OG tags.

## Files likely touched
- `index.html` · `style.css` · `script.js`

## Instructions
1. **Scroll-driven zoom:** pindah hero zoom dari JS rAF ke CSS `animation-timeline: view()` dalam `@supports` — JS rAF kekal sebagai fallback bila browser tak support.
2. **Butang jeda:** pill kecil di hero "Jeda animasi" ↔ "Main animasi" (label berubah, jadi TANPA `aria-pressed`) — pause orbs + chips float.
3. **Meta:** description, og:title, og:description, og:type + favicon SVG inline (gradient orange "i.").

## What not to do
- Jangan buang fallback JS (browser lama masih perlukan)
- Jangan guna library
- Jangan set aria-pressed pada butang jeda (label berubah)

## Done when
- Browser moden: zoom jalan tanpa JS listener; browser lama: JS rAF fallback
- Butang jeda berfungsi + keyboard accessible
- Share preview (Discord/WA) tunjuk title + description

## Verification
- Chrome: scroll → hero zoom (tiada inline transform dari JS)
- Klik jeda → orbs/chips berhenti; klik semula → jalan
- View-source → meta + favicon ada

## Status
Complete
