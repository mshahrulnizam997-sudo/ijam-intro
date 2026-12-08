# 5 DESIGN PORTFOLIO — SEBELAH-SEBELAH (10 Dis 2026)

> Arahan Boss: 5 design penuh (v6 + 4 baru), tiada bertindih, **palette Boss WAJIB**: `#102C40` Deep Space Blue · `#F7FAFC` Bright Snow · `#E16036` Spicy Paprika
> Semua dalam `ijam-portfolio.figcraft` page 1, jarak 1400px antara frame

| # | Frame | ID | x | Gaya | Keunikan |
|---|---|---|---|---|---|
| 1 | **PORTFOLIO v6 — BOLD** | 1447 | 4300 | Poster tipografi 190px, marquee 64px | Tipografi paling gergasi, panel projek gelap |
| 2 | **A — KERTAS KAJIAN** | 1581 | 5700 | Dokumen teknikal cream + grid halus + mono | Rasa "kertas kerja" — CASE 3.1/3.2/3.3, FIG captions, REV 01 |
| 3 | **B — RETRO TERMINAL** | 1670 | 7100 | CLI deep blue: `C:\IJAM>` command, [DIR], status bar | Rasa sistem hidup — skills = `ls`, projek = `cat projects.log` |
| 4 | **C — SWISS POSTER** | 2365 | 8500 | Grid antarabangsa, crosshair +, blok paprika, senarai bernombor | Rasa poster Swiss — paling bersih & berstruktur |
| 5 | **D — NEON NOIR** | 2428 | 9900 | Tipografi OUTLINE + glow paprika, panel gelap bercahaya | Paling dramatik — "dibina dalam gelap, bersinar masa deploy" |

**Audit semua: 0 high.** Kontras WCAG: teks paprika kecil atas cerah guna `#A83B14`, teks atas blok paprika guna `#102C40` (5.2:1), glow `#FF8A5C` atas gelap (6.3:1).

## Pautan Fasa 2 (animasi)

| Design | Animasi utama |
|---|---|
| v6 BOLD | Mask reveal 4 baris + marquee loop + panel scale-in |
| A Kertas | Garis grid "drawing" sendiri (SVG stroke) + teks taip seperti dokumen |
| B Terminal | **Typewriter command** + cursor blink + output stagger |
| C Swiss | Nombor besar slide + garis atas paprika "tarik" masuk (scaleX) |
| D Neon | Glow **pulse** (shadow radius animate) + outline teks "ignite" per huruf |

Semua CSS scroll-driven + fallback IntersectionObserver + `prefers-reduced-motion` (Modern Web Guidance).

## Nota

- Headline default: "SAYA SUKA BINA BENDA." (v6) · "DARI IDEA, JADI SISTEM" (A/C/D guna varian) · "ROSAK. BAIKI. CATAT." (varian DNA)
- Chibi: balcony (hero), saga-in-car (projek) — hash `b30c7b4...` / `cd4b451...`
- Konteks projek: SAGA AUTOLINK + PM RAC 3 TAPAK + REMOTE DWS (semua design)
- **DeepSeek error "too many URLs (max 64)"**: sebab banyak screenshot dalam context request — Boss dah tukar model ILMU. Agent kurangkan screenshot (guna komposit tunggal).
- Kedudukan final: 5 frame x = 4300, 5700, 7100, 8500, 9900 — semua y=0, tiada bertindih
