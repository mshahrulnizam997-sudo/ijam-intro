# Work Card 03 — Skills & Projects Cards + Animasi

## Goal
Bina pop cards untuk Skills dan Projects, dan semua animasi (fade-in scroll, smooth scroll, pop hover/tap).

## Inputs
- design.md · build-blueprint.md · content yang Boss sahkan

## Files likely touched
- `index.html`
- `style.css`
- `script.js` (baru)

## Instructions for the coding agent
1. **DULU:** kemukakan draf senarai Skills (4–6 card) dan Projects (3 card: KDBM, RAC, WhatsApp AI Bot — tajuk + 1 ayat deskripsi) — tunggu Boss sahkan.
2. Skills: grid cards (3 column desktop, 1 column mobile), setiap card = tajuk + 1 ayat.
3. Projects: 3 cards sama format.
4. Pop card ikut design.md: latar #141414, radius 16px, border #262626; hover = translateY(-8px) + scale(1.02) + shadow orange lembut, transition 0.3s ease; mobile = tap activate.
5. Cipta `script.js`:
   - IntersectionObserver → fade-in + slide-up bila section/card masuk viewport
   - Smooth scroll untuk anchor nav
   - `prefers-reduced-motion` → matikan animasi (accessibility)

## What not to do
- Jangan reka skill/projek yang Boss tak sahkan
- Jangan guna library animasi (AOS, GSAP) — vanilla JS sahaja
- Jangan sentuh Contact section (dah siap di kad 02)

## Done when
- Skills + Projects cards ada, content diluluskan
- Animasi fade-in berfungsi, smooth scroll berfungsi
- Pop effect nampak di hover (desktop) dan tap (mobile)

## Verification steps
- Scroll page — section fade-in satu-satu
- Hover card desktop — card naik + shadow
- Design check: card style, pop transition, dan motion rules ikut design.md (Component Style + Accessibility Basics).

## Localhost test before continuing
Boss patut test:
- Scroll perlahan — animasi muncul lembut, tak patah-patah
- Hover card — card "pop" naik
- Resize ke lebar phone — cards stack 1 column

Kalau lulus jawab `continue`, kalau tak jawab `fix` + perihal.

## Stop condition
Kalau animasi jank/berat atau JS error, berhenti dan laporkan.

## Status
Not started
