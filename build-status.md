# Build Status

## Project
- Name: ijam-intro
- Build shape: Content-led site
- Shape confirmation: Confirmed
- Current Master Guide stage: Shipped
- Current phase: **REDESIGN v2 LIVE** — "Hai, saya ijam." (portfolio perkenalan diri)
- Current work card: `design-portfolio-intro-plan.md` (siap + deploy)

## Redesign v2 (2026-12-09) — commit `9879359`
- Reka dalam FigCraft dulu (frame "PORTFOLIO — Hai, saya ijam. (1280)", id 814) — audit high = 0
- Design language: gelap #0E0E11 + emas #C8863C, Playfair Display (display) + Space Grotesk (UI) + JetBrains Mono (label)
- Ikon: Lucide inline SVG (ISC license) — network, bot, terminal, map, message-circle, git-branch, mail
- Struktur: Navbar · Hero · Tentang Saya · Apa Saya Buat (3) · Projek (3 kad) · Hubungi · Footer
- Deploy: push branch `feat/portfolio-intro` → merge main → Vercel auto-deploy — LIVE di https://ijam-intro.vercel.app/ (disahkan 2026-12-09)
- A11y: skip-link, focus-visible, prefers-reduced-motion opt-in (reveal statik bila reduce)
- **TODO**: pautan WhatsApp & Emel masih placeholder (`https://wa.me/` / `mailto:`) — tunggu Boss bagi nombor/emel sebenar
- Branch `upgrade/retro-hardware` masih wujud (3 commits unpushed, sudah tidak dipakai design)

## Completed work cards
- [x] 01 Page Skeleton
- [x] 02 Hero & About
- [x] 03 Cards & Animations
- [x] 04 Mobile Polish
- [x] 05 Review & Fix
- [x] 06 GitHub + Vercel Proof

## In progress
- Menunggu Boss test Work Card 01 → jawab `continue` untuk Kad 02
- (v2) Menunggu Boss bagi nombor WhatsApp + emel untuk pautan hubungi

## Blockers
- Tiada

## Decisions made
- Tujuan: demo Vibe 101 @ KrackedDevs
- Build shape: Content-led site ✅
- Content: lengkap (intro + skills + projek + kontak) ✅
- Design: Apple-like minimal + smooth animasi + pop cards + gradient orange→black ✅
- CTA: "Hubungi Saya" → https://github.com/mshahrulnizam997-sudo ✅
- (v2) Reka visual dalam FigCraft dahulu, ikut design language "Tech-Organik" gelap+emas ✅
- (v2) Konsep: portfolio perkenalan diri — BUKAN company profile ✅
- (v2) Ikon: Lucide free (ISC) — tiada lukisan custom ✅
- Stack: HTML + CSS + Vanilla JS, tiada build step
- Deploy: GitHub + Vercel

## Last verified state
- Folder projek dibuat: C:\Users\Administrator\Documents\Krackerdev\ijam-intro
- Planning files: project-brief.md ✅ architecture.md ✅ design.md ✅ build-blueprint.md ✅
- Code: index.html ✅ style.css ✅ script.js ✅ (Kad 01–05) · review PASS + 1 fix
- Localhost: sedia — buka index.html terus dalam browser

## Review Mirror Result (Kad 05)
- Status: **PASS**
- Isu: heading section tertutup navbar sticky bila klik anchor
- Fix terkecil: `scroll-margin-top: 90px` (desktop) / `130px` (mobile) — ✅ dilaksanakan

## Proof (Kad 06)
- GitHub: https://github.com/mshahrulnizam997-sudo/ijam-intro (public)
- Live: https://ijam-intro.vercel.app/
- Deploy: Vercel Production, commit `build: ijam intro site`
- Screenshot proof: `proof-live.png`
- Live test: Hero ✅ About ✅ Skills ✅ Projects ✅ CTA GitHub ✅ tiada error

## Kad 07 — Hero Pop Out (Apple style)
- Load reveal: `@keyframes heroPop` (scale 0.72→1, blur→0, 1.1s) ✅
- Scroll zoom: 0–360px scroll → scale 1→1.3, fade 0.65, guna rAF ✅
- Reduced-motion: animasi dimatikan ✅
- Commit: `82aa155` → auto-deploy Vercel ✅
- ⚠️ Nota: Chrome Boss dikesan `prefers-reduced-motion: reduce` (Windows Animation Effects off) — jadi animasi sengaja tidak dipaparkan

## Kad 09 — Reveal Boleh Main Semula
- Tukar IntersectionObserver: tambah kelas `visible` bila masuk viewport, **buang bila keluar** (sebelum ini `unobserve` = main sekali sahaja)
- Hasil ujian live: scroll bawah → card hilang kelas → scroll naik → card animate semula ✅
- Commit: `0f9aa24` → auto-deploy ✅

## Kad 10 — Aksesibiliti & Modernisasi (Modern Web Guidance)
- Analisis legacy-scan: 1 finding (`:nth-child` stagger) → dibetulkan dengan `sibling-index()` + fallback (`2ceb330`) → re-scan 0 findings
- Hero zoom: CSS `animation-timeline: view()` (browser moden) + JS rAF fallback (`f0b2788`)
- Butang jeda animasi di hero (WCAG 2.2.2) — label berubah, tanpa aria-pressed
- Meta description + OG tags + favicon SVG inline "i." gradient orange
- Ujian live: toggle jeda ✅ · SDA aktif tanpa inline JS ✅ · meta/favicon ✅

## Kad 11 — BikeBear Energy + Polpharma Motion
- A1 Marquee strip (NETWORK ✦ AI ✦ AUTOMATION ✦ BOTS ✦ TROUBLESHOOTING ✦ DOCUMENTATION) — seamless loop, pause ikut butang jeda ✅
- A2 Pill hero "HELLO, SAYA IJAM" (pop-in delay) ✅
- A3 CTA band "SAYA SUKA BUAT BENDA." gradient orange + CTA hitam ✅
- P1 Parallax orbs — CSS `animation-timeline: scroll(root)` ✅
- P2 Heading line-reveal (h2 + span.line, mask translateY) ✅
- P3 Lenis smooth scroll — vendored `lenis.min.js` local (CDN blocked) ✅ aktif `lenis lenis-smooth`
- P4 Card clip-path wipe reveal ✅
- Commit: `8e31da7` + `53d1f5a` (vendor lenis) → deploy ✅
- Nota: semakan `typeof Lenis` mesti guna world "main" (isolated world tak nampak global page)

## Kad 12 — Fasa 2A + 2B (Fun + Character)
- 2A: tagline berputar (5 variasi random) ✅ · status badge "⚡ Sedia untuk projek menarik" (dot hijau pulse) ✅ · footer "Dibina dengan kopi & AI" ✅ (commit `365b36e`)
- 2B: avatar pixel — `ijam brand.jpg` di-crop band tengah (buang teks quote) → downsample 96px → upscale nearest 480px (`ijam-pixel.png`) ✅
  - Hero: avatar atop, pop-in + float, border orange, `image-rendering: pixelated` ✅
  - Favicon: tukar ke `ijam-pixel.png` ✅
  - OG/Twitter card: `og-image.png` 1200x630 (bg gradient + avatar + teks) ✅
  - `.gitignore`: `ijam-brand.jpg` + `ijam.png` di-exclude dari repo public ✅
  - Commit: `a962c7f` · Ujian live: avatar load ✅ favicon 200 ✅ og 200 ✅ tagline random ✅

## Next instruction for AI
Tinggal Fasa 2C (easter egg konfeti klik nama 5x + custom cursor dot) dan 2D (content detail — perlukan fakta dari Boss). Menunggu arahan.
