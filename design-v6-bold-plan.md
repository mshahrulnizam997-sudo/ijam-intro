# DESIGN v6 — "BOLD POSTER" (ganti 4 idea kaku)

> Status: **SIAP DIBINA 10 Dis** — arahan Boss: 4 idea lama kaku, padam, bina lain
> Palet: `#102C40` Deep Space Blue · `#F7FAFC` Bright Snow · `#E16036` Spicy Paprika
> Frame: **"PORTFOLIO v6 — BOLD (1280)" id 1447**, x=4300, tinggi 3300

---

## 1. Apa yang berubah (kenapa v5 kaku)

| v5 (reject) | v6 BOLD |
|---|---|
| 4 idea = kotak kad kecil reputasi | **1 art direction berani** |
| Teks hero 92px | **Typography 190px** bertindih 4 baris |
| Chibi dalam kotak kecil | **Chibi 560px** bertindih orb gergasi |
| Marquee mono kecil | **Marquee 64px** gergasi melimpah tepi |
| Skills = 3 kad putih | **Skills = tipografi besar** + garis pemisah, tiada kotak |
| Projek = kad biasa | **Panel gelap** + nombor `/01 /02 /03` + chibi 420px bertindih |

## 2. Token warna (WCAG lulus)

```
Latar      #102C40
Orb/panel  #16374F · ring #1E4159
Aksen      #E16036 (butang, headline besar) — visual sahaja
Teks aksen #FF8A5C (warna paprika atas dark, 6.3:1)
Teks body  #B8CDD9
Teks meta  #8DA9BB · #A9C2D1
Butang pejal #C2481F + teks putih
Marquee    #4A7A96 (hiasan tonal, lulus 3:1)
```

## 3. Struktur frame (y)

| y | Elemen |
|---|---|
| 0–92 | Header: `>_ijam` + status ● ONLINE + nav kanan |
| 130–830 | **TYPOGRAPHY 190px**: SAYA / SUKA / BINA / BENDA. (putih/putih/paprika/paprika) |
| 200–800 | Orb gelap 900px + chibi balcony 560px bertindih |
| 900–1080 | Lead + butang "Lihat kerja saya" + ↓ scroll |
| 1120 | Garis pemisah |
| 1150 | **Marquee 64px** (berlari, fasa 2) |
| 1300–1430 | **SKILLS tipografi**: 01 JARINGAN / 02 AI & AUTO / 03 SISTEM + garis tegak |
| 1560–1850 | **PROJECTS heading**: "TIGA BENDA JADI." 130px |
| 1900–2380 | **Panel SAGA**: /01 + SAGA AUTOLINK 80px + chibi 420px + specs |
| 2420–2680 | Panel PM RAC + Panel DWS (separuh, bukan kad kecil) |
| 2760–3120 | **HUBUNGI**: "JOM KERJA SAMA-SAMA." 110px + WhatsApp |
| 3180–3300 | Footer + quote signature |

## 4. Gambar

Semua **chibi sahaja**: balcony (hero), saga-in-car (panel Saga). 2 bukti sebenar (UI APK + player AA) **tidak diletak** dalam v6 ini — boleh jadi galeri/modal dalam fasa implement.

## 5. Pautan Fasa 2 — ANIMATION

| Elemen | Animasi |
|---|---|
| 4 baris typography hero | **mask reveal** naik berperingkat (0/100/200/300ms) |
| Orb + chibi | parallax berlawanan arah (orb perlahan, chibi laju) |
| Marquee 64px | infinite loop CSS |
| Skill 01/02/03 | slide-in dari kiri, stagger |
| Panel projek | scale 0.96→1 + fade masuk viewport |
| Nombor /01 | count highlight |
| Butang | gradient shift + glow paprika |
| Scroll cue ↓ | bounce loop |

Semua guna CSS scroll-driven (`animation-timeline`, `animation-range`) + fallback IntersectionObserver, hormat `prefers-reduced-motion` — ikut **Modern Web Guidance**.

## 6. Fasa seterusnya

- **Lulus v6** → bina versi lengkap (About, Cara Kerja, hubungi penuh)
- **F2** animation spec + implement modal/galeri 2 bukti
- **F3** HTML/CSS → GitHub → Vercel
