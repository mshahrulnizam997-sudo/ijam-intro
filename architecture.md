# Architecture

## Build Shape
Content-led site — single page.

## Stack Decision
- **HTML + CSS + Vanilla JS** (tiada framework, tiada build step)
- Sebab: simple, murah token, deploy terus ke Vercel, senang Boss maintain
- Font: system font stack (Apple feel: -apple-system, Segoe UI)

## Structure Overview
```
ijam-intro/
├── index.html      — satu page, semua section
├── style.css       — styling + animasi
├── script.js       — pop card + scroll animation + smooth scroll
├── project-brief.md
├── architecture.md
├── design.md
├── build-blueprint.md
├── build-status.md
└── work-cards/
```

## Component Map
| Komponen | Lokasi | Fungsi |
|---|---|---|
| Navbar | sticky top | logo "ijam." + nav link |
| Hero | section 1 | nama besar + tagline + CTA |
| About | section 2 | intro + minat |
| Skills | section 3 | pop cards grid |
| Projects | section 4 | pop cards grid (KDBM, RAC, WA Bot) |
| Contact/Footer | section 5 | CTA GitHub + social |

## Data / State Model
Static HTML sahaja. Tiada state. Tiada localStorage perlu.

## Storage Logic
Tiada — semua content dalam HTML.

## User Flow
Buka page → Hero (faham siapa ijam) → scroll → Skills/Projects cards → klik "Hubungi Saya" → GitHub profile.

## File Expectations
3 fail sahaja: index.html, style.css, script.js. Content faktyal yang Boss sahkan.

## Constraints
- Tiada backend/auth/database/API
- Tiada API key dalam code
- Tiada framework (kanji build mudah dijaga)

## Technical Non-Goals
- Multi-page site
- CMS
- Animasi berat (3D/WebGL)

## Verification Notes
- `npx serve` atau buka index.html terus — page mesti load tanpa error console
- Test mobile width 375px
- Test CTA link betul
