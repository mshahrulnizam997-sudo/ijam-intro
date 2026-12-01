# Work Card 08 — Hero Glow + Floating Chips

## Goal
Isi ruang kosong hero: glow orbs orange di belakang "ijam." + glass chips terapung (Networking, AI, Automation, Bots).

## Inputs
- design.md · permintaan Boss (A+B) · Kad 07 selesai

## Files likely touched
- `index.html` · `style.css` · `script.js`

## Instructions for the coding agent
1. Tambah `#hero` wrapper glow: 3 orb (radial gradient orange, blur besar, opacity rendah) — `position:absolute`, `pointer-events:none`.
2. Tambah 4 chip glass: label + SVG inline (network, spark, bot, gear). Latar `rgba(20,20,20,.6)` + border orange lembut + backdrop blur.
3. Desktop: chip terletak absolute sekeliling teks (kiri atas, kiri bawah, kanan atas, kanan bawah) dengan `float` animation berbeza delay.
4. Mobile (≤768px): chip jadi flex row wrap di bawah tagline (tak bertindih dengan teks).
5. Pop-in stagger masa load (0.15s setiap satu).
6. Animasi dipaksa ON (Boss pilih B) — tiada skip reduced-motion.

## What not to do
- Jangan guna library/imej luar
- Jangan ubah CTA atau content teks
- Jangan buat orb/chip sampai halang klik CTA (pointer-events:none pada orb)

## Done when
- Hero ada glow + 4 chip, nampak seimbang desktop & mobile
- Chip pop-in + terapung perlahan
- CTA masih boleh diklik

## Verification steps
- Buka page → chip muncul satu-satu, glow nampak lembut
- Hover/klik CTA → masih berfungsi
- Mobile 375px → chip susun bawah, tiada bertindih
- Design check: kekal orange-black premium, tiada elemen berlebihan (design.md Anti-Slop + Visual Mood)

## Localhost test before continuing
- Refresh live page → chip pop-in + float
- Scroll → zoom hero masih berfungsi, chip tak pecah layout
- Phone → semua muat

## Status
Complete
