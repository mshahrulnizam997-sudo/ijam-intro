# Work Card 01 — Page Skeleton

## Goal
Bina rangka HTML lengkap (5 section) + CSS asas + warna tema gradient orange→black. Page mesti boleh dibuka tanpa error.

## Inputs
- build-blueprint.md · design.md · architecture.md · project-brief.md

## Files likely touched
- `index.html` (baru)
- `style.css` (baru)

## Instructions for the coding agent
1. Cipta `index.html` — semantic HTML: `header` (navbar), `main` dengan 5 `section` (hero, about, skills, projects, contact), `footer`.
2. Setiap section ada `id` untuk nav anchor: #hero #about #skills #projects #contact.
3. Isi hanya struktur + heading sementara (cth: "About", "Skills"). Content penuh datang di kad 02–03.
4. Cipta `style.css`: CSS reset ringan, CSS variables warna (orange #ff7a18, black #0a0a0a, card #141414, text #fafafa/#a3a3a3), font system stack, max-width 1100px, section spacing ikut design.md.
5. Navbar: sticky, blur backdrop, link anchor ke 5 section.

## What not to do
- Jangan isi content penuh (draf content perlu Boss sahkan dahulu di kad 02)
- Jangan buat animasi (kad 03)
- Jangan tambah framework/library/package
- Jangan buat fail lain selain yang tersenarai

## Done when
- index.html + style.css wujud, structure semantic betul
- 5 section + navbar + footer ada
- CSS variables tema orange-black digunakan

## Verification steps
- Buka index.html — tiada error console
- 5 section nampak dengan heading sementara
- Navbar sticky + anchor link berfungsi
- Design check: warna latar gelap + aksen orange ikut design.md Color Rules; spacing ikut Layout Rules.

## Localhost test before continuing
Selepas kad ini, Boss patut test:
- Buka index.html dalam browser — page load, tiada screen merah/error console
- Klik link navbar — page scroll ke section betul
- Latar gelap + tulisan putih nampak jelas

Kalau semua lulus, jawab `continue`.
Kalau gagal, jawab `fix` dan tampal error/perihal apa yang Boss nampak.

## Stop condition
Kalau HTML/CSS tak load atau structure bermasalah selepas 2 cubaan, berhenti dan minta arahan Boss.

## Status
Not started
