# DESIGN WOW — 4 ARAH BERANI (10 Dis 2026)

> Arahan Boss: padam Bento + AM-INTRO, tukar headline catchy, bagi 4 design WOW (bukan kaku)
> Palette: `#102C40` · `#F7FAFC` · `#E16036` · teks paprika atas dark `#FF8A5C` · butang `#C2481F`

## Headline — "catchy" (bukan CLI)

`HELLO WORLD.json` ditolak sebab rasa CLI. 6 kandidat diberi, Boss pilih arah sastera/klien.
Default dipakai dalam design: **"DARI IDEA, JADI SISTEM."**
Varian untuk section lain: **"ROSAK. BAIKI. CATAT."** (DNA bio) · **"HELLO WORLD."** (WOW 4, dalam band filem).

---

## 4 WOW (semua 800px tinggi, hero + hook)

| # | Frame | ID | x/y | Konsep | Hook |
|---|---|---|---|---|---|
| 1 | **WOW 1 — SPLIT DIAGONAL** | 1508 | 4300/3700 | Cream kiri + orb navy kanan gergasi, chibi 540px terkeluar, tipografi 128px | Baki ruang kosong = fokus pada 4 perkataan. Client terus faham "idea→sistem" |
| 2 | **WOW 2 — MAGAZINE SPREAD** | 1521 | 4300/4600 | Kiri editorial cream, kanan panel dark 45%, angka 01 gergasi di belakang, chibi saga 480px | Rasa majalah / brand premium. Stat 03/03 sebagai bukti |
| 3 | **WOW 3 — GLASS ORBIT** | 1537 | 4300/5500 | Full dark #0A1F2E, 3 lapis orbit, chibi tengah, chip kod terapung (angular) | Rasa "sistem hidup". Chip = stack Boss dalam bentuk natural |
| 4 | **WOW 4 — CINEMA STRIP** | 1562 | 4300/6400 | Band filem 1060×540 full-bleed chibi + overlay, "HELLO WORLD." 92px, 3 ACT bawah | Rasa filem. "Portfolio in three acts" — projek jadi cerita |

**Audit semua: 0 high.** (medium sedikit = pelbagai saiz font, memang gaya.)

## Gambar
- WOW 1 & 3: chibi balcony (hash `b30c7b4...`)
- WOW 2 & 4: chibi saga (hash `cd4b451...`)

## Pautan Fasa 2 (animasi per WOW)

| WOW | Animasi utama |
|---|---|
| 1 Split Diagonal | Orb scale 0.9→1 & chibi masuk dari kanan; teks mask reveal |
| 2 Magazine | Nama "ijam" fade-slide; angka 01 drift (parallax); stat count-up |
| 3 Glass Orbit | 3 lapis orbit **berputar** (rotate infinite, kelajuan berbeza); chip float |
| 4 Cinema | Band clip-path wipe; title letter-spacing kinetik (92→86px); ACT line stagger |

Semua guna CSS scroll-driven + fallback IntersectionObserver + `prefers-reduced-motion`.
