# Build Blueprint

## Source Files
- project-brief.md · architecture.md · design.md

## Project Identity
ijam-intro — website introduction peribadi ijam untuk Vibe 101 @ KrackedDevs.

## Build Shape
Content-led site — single page, static HTML/CSS/JS.

## Version-One Promise
Satu page premium orange-black yang buat orang faham siapa ijam dalam 30 saat dan boleh klik ke GitHub.

## Scope Lock

### Now
- 5 section: Hero, About, Skills, Projects, Contact
- Smooth scroll animations + pop cards
- CTA "Hubungi Saya" → github.com/mshahrulnizam997-sudo

### Later
- Blog, English version, gambar sendiri

### Never
- Backend, auth, database, payment, live API, secrets dalam code

## Architecture Summary
3 fail (index.html, style.css, script.js), static, deploy Vercel tanpa build step.

## Data / State / Storage Rules
Tiada state, tiada storage. Semua content statik dalam HTML.

## Design Direction Summary
Apple-like minimal: whitespace, tipografi besar, fade-in slide-up, pop card hover. Gradient orange→black. Tidak copy brand Apple.

## Implementation Rules
- Satu work card satu masa
- Ikut design.md — kalau tak pasti, tanya
- Tiada framework/package
- Tiada secrets
- Content faktyal yang disahkan sahaja

## File and Folder Expectations
Lihat architecture.md → Structure Overview.

## Work Card Plan
1. `01-page-skeleton.md` — HTML struktur + semua section kosong + CSS asas
2. `02-hero-about.md` — Hero gradient + About + navbar
3. `03-cards-animations.md` — Skills/Projects pop cards + scroll animasi + CTA
4. `04-polish-mobile.md` — mobile check + accessibility + polish
5. `05-review-fix.md` — Review Mirror + fix terkecil
6. `06-github-vercel-proof.md` — push GitHub + deploy Vercel

## Review Mirror
Selepas semua kad: semak ikut design.md checklist + tiada rekaan + CTA berfungsi.

## Proof Ladder
Kuat: Vercel URL + GitHub URL. Baik: GitHub + screenshot localhost. Minimum: screenshot localhost.

## 60-Second Explanation Template
"Website ni perkenalkan ijam — hero gradient orange-black, section pasal dia, skills dan projek dia dalam pop cards, dan satu CTA ke GitHub. Dibina dengan HTML/CSS/JS tanpa framework, deploy di Vercel, ikut kaedah Master Guide (plan → kad kecil → test)."

## Guardrails for the Coding Agent
- Baca build-status.md + blueprint + work card semasa sebelum edit
- Implement work card semasa SAHAJA
- Berhenti selepas verification
- Kemaskini build-status.md selepas setiap kad
- Tiada backend/auth/database/API/secrets
- Tiada rekaan fakta/logo/testimonial
- Ikut design.md; kalau design.md kabur, berhenti tanya
