# Work Card 11 — BikeBear Energy + Polpharma Motion

## Goal
Gabung 7 penambahbaikan: marquee strip, pill hero, CTA band, parallax orbs, heading line-reveal, Lenis smooth scroll, clip-path card reveal.

## Sumber ilham (translate, bukan copy)
- bikebear.com.my → struktur: marquee, pill, CTA band
- polpharmabiologics.com → motion: parallax, line-reveal, Lenis

## Files
- `index.html` · `style.css` · `script.js`

## Instructions
1. **A1 Marquee:** band menatal `NETWORK ✦ AI ✦ AUTOMATION ✦ BOTS ✦ TROUBLESHOOTING ✦ DOCUMENTATION` selepas hero. CSS infinite loop, seamless (kandungan duplicate). Pause ikut butang jeda.
2. **A2 Pill hero:** label "HELLO, SAYA IJAM" pill outline atas nama, pop-in delay.
3. **A3 CTA band:** section penuh gradient orange sebelum Contact — teks besar "SAYA SUKA BUAT BENDA." + CTA hitam "Hubungi Saya".
4. **P1 Parallax orbs:** `.hero-glow` bergerak ikut scroll (rate lambat) guna CSS `animation-timeline: scroll()` dalam `@supports`.
5. **P2 Line reveal:** h2 dibalut `<span class="line">`, mask overflow, translateY 115% → 0 bila visible.
6. **P3 Lenis:** CDN lenis 1.0.23 + init guard (satu-satunya library, diluluskan Boss).
7. **P4 Clip-path cards:** card masuk dengan `clip-path: inset(...)` wipe + transform sedia ada.

## What not to do
- Jangan copy brand/warna/mascot mana-mana site
- Jangan guna GSAP (Lenis sahaja yang diluluskan)
- Jangan rosak fallback browser lama

## Done when
- Marquee menatal seamless, pause berfungsi
- Parallax orbs jalan (browser moden) tanpa JS
- Heading reveal line-demi-line
- Lenis aktif (scroll rasa lembut)
- Card reveal wipe + rise

## Verification
- Scroll page: semua motion berlaku berperingkat
- Butang jeda: marquee + orbs berhenti
- Mobile 375px: tiada overflow
- Tiada error console

## Status
Complete
