# Work Card 04 — Mobile & Accessibility Polish

## Goal
Pastikan page sempurna di mobile 375px dan lulus asas accessibility. Polish terakhir.

## Inputs
- design.md (Mobile Rules + Accessibility Basics)

## Files likely touched
- `index.html`
- `style.css`

## Instructions for the coding agent
1. Media query ≤768px: hero text 40–48px, cards 1 column, section spacing 64px, CTA min-height 48px.
2. Semak tiada horizontal scroll di 375px.
3. Accessibility: `lang="ms"`, meta viewport, focus-visible style, alt text (kalau ada imej), semantic tag betul.
4. `prefers-reduced-motion` disemak berfungsi.
5. Polish kecil: konsisten spacing, hover state CTA glow ikut design.md.

## What not to do
- Jangan tambah feature baru
- Jangan ubah content yang sudah diluluskan

## Done when
- 375px: tiada overflow, semua boleh baca, CTA mudah ditekan
- Focus visible berfungsi (Tab keyboard)

## Verification steps
- DevTools responsive 375px — tiada scrollbar melintang
- Tab keyboard — focus nampak jelas pada link/button
- Design check: mobile stacking dan accessibility ikut design.md (Mobile Rules + Accessibility Basics).

## Localhost test before continuing
Boss patut test:
- Buka page di phone betul ATAU DevTools 375px
- Semua text, button, cards tak terpotong
- CTA senang ditekan dengan jari

Kalau lulus jawab `continue`, kalau tak jawab `fix` + perihal.

## Stop condition
Kalau layout bermasalah di mobile selepas 2 cubaan, berhenti dan minta arahan.

## Status
Not started
