# Work Card 07 — Apple-style Hero Pop Out

## Goal
Buat "ijam." keluar macam Apple product reveal: zoom-in masa page load, kemudian membesar lagi bila scroll.

## Inputs
- design.md · build-status.md · permintaan Boss

## Files likely touched
- `index.html` (class hero-zoom)
- `style.css` (keyframes + transform origin)
- `script.js` (scroll-driven scale dengan rAF)

## Instructions for the coding agent
1. Load reveal: `@keyframes heroPop` — opacity 0→1, scale 0.72→1, blur 10px→0, 1.1s cubic-bezier(.2,.8,.2,1).
2. Scroll zoom: JS hitung progress scroll 0–360px, scale 1 → 1.3, fade sedikit di hujung; guna `requestAnimationFrame` supaya ringan.
3. Hormati `prefers-reduced-motion` — tiada transform, semua statik.
4. `will-change: transform` pada h1 sahaja (bukan seluruh page).
5. Tiada library baru.

## What not to do
- Jangan ubah content atau section lain
- Jangan animasi berat pada semua elemen
- Jangan langkau reduced-motion

## Done when
- Load: "ijam." pop dari kecil ke besar dengan blur hilang
- Scroll: "ijam." membesar smooth, tiada jank
- Reduced-motion: statik

## Verification steps
- Buka page → hero zoom-in nampak
- Scroll 0–300px → teks membesar smooth
- DevTools → emulate reduced motion → tiada animasi
- Design check: kekal Apple-minimal, gradient orange-black tak berubah (design.md Visual Mood + Color Rules).

## Localhost test before continuing
- Buka `ijam-intro.vercel.app` selepas redeploy
- Refresh → nampak pop reveal
- Scroll → zoom berlaku lembut, tiada patah-patah
- Phone → tak overflow, tak lag

## Stop condition
Kalau animasi buat page jank/berat di laptop, turunkan julat scroll dan skala.

## Status
Complete
