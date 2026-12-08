# PLAN FASA 1 — PORTFOLIO ijam v5 "Deep Space Blue" (IDEA BARU SEPENUHNYA)

> Status: **FASA 1 — 4 IDEA DESIGN dibina dalam FigCraft untuk pilihan Boss**
> Task: KrackerDevs — buat website portfolio perkenalan
> Kod → GitHub → publish Vercel (gantikan website sedia ada)
> Sumber gambar: `C:\Users\Administrator\Pictures\ijam\folder website\`
> **Fasa ini WAJIB bersambung ke FASA 2 = ANIMATION** (setiap layout direka untuk bergerak)

---

## 1. Design tokens (WAJIB — dari palette Boss)

```
#102C40  Deep Space Blue   — latar utama (dark sections, footer, hero variant B/C)
#F7FAFC  Bright Snow       — latar cerah, teks atas dark
#E16036  Spicy Paprika     — AKSEN UTAMA: butang, ring, garis highlight, angka
#1E4159  (turunan)         — permukaan kad atas #102C40
#123349  (turunan)         — sempadan halus atas #102C40
Aksen contra:
  #FFB48A  Peach hangat    — hover aksen atas dark (kontras tinggi)
  #79C7FF  Ice Blue        — aksen kedua atas dark (info/link)
  #0A1F2E  Navy lebih gelap— shadow/kantan
Font: Space Grotesk (display/UI) + JetBrains Mono (label/angka/eyebrow)
Skala: 12 / 14 / 16 / 20 / 28 / 40 / 64 / 96    |   Radius: 12 / 20 / 28 / 999
Grid: 1280 lebar, kandungan 1200, gutter 24, section gap 96–120
```

## 2. Semua gambar yang DIBENARKAN (chibi + projek sebenar)

| Fail | Guna untuk |
|---|---|
| `chibi 1.png` (data center) | Skills / About section |
| `chibi 2.png` (balcony) | Hero / About (hero di Idea B & D) |
| `chibi 3.png` (cafe tablet) | About / Contact |
| `image_1796758330758481.png` (SAGA IN CAR — chibi) | Projek Saga kad utama (semua idea) |
| `car_test_165709.jpg` (player AA live) | Bukti projek Saga (idea 3: frame phone) |
| `no_usb_screen.png` (UI Saga AutoLink APK) | Bukti projek Saga (idea 3: frame phone) |
| `color palate.png` | RUJUKAN SAHAJA — tidak diletak dalam design |

> **Peraturan:** chibi = visual identity utama. Gambar sebenar (car_test + no_usb_screen) hanya dalam **frame phone/mockup** yang direka — bukan tampal mentah.

## 3. Kandungan tetap (copy dari website live — sudah lulus Boss sebelum ini)

- **Nama/identiti:** `>_ijam` · "ijam" · *"aja man who used to sacrifice anything for everything"* (quote signature)
- **Headline:** SAYA SUKA BINA BENDA (boleh diadaptasi per idea)
- **Lead:** Networking, AI & automasi — dari Malaysia, kerja dari mana-mana yang ada internet.
- **Status:** ● Online — sedia borak
- **About:** Aku bukan graduan CS atau orang korporat... (bio 4 ayat)
- **Skills:** Jaringan (SRX·EX·TAILSCALE) · AI & Automasi (OPENCODE·OLLAMA·MCP) · Sistem (KDBM·WORK CARDS)
- **Projek (3 — arahan Boss):**
  1. **SAGA AUTOLINK** — Android Auto bridge, Clarion MC2, reverse engineering (RM300–400 vs bina sendiri). Bukti: UI APK + player AA live.
  2. **PM RAC 3 Tapak** — Preventive Maintenance report: PUWT Kelantan, PUWS Melaka, PUWU Penang (SRX340, EX4000, P520, UPS). Dokumen ikut standard BKK.
  3. **Remote Troubleshoot DWS** — Direct Web Shell: masuk firewall/switch/IPPBX dari jauh — configure, PM, bukti screenshot.
- **Cara Kerja:** Plan → Build → Check → Ship
- **Hubungi:** WhatsApp · Emel · GitHub
- **Footer:** © 2026 ijam — dibina satu langkah satu masa · Vibe 101 @ KrackedDevs

## 4. EMPAT IDEA DESIGN (acuan top-tier)

### IDEA 1 — "SPLIT HERO" (acuan: awwwards Baptiste Bouault / Playmaker Studio)
- Hero TERBELAH: kiri teks besar + kanan chibi balcony (kad besar gradasi #102C40→#1E4159)
- Navbar atas lutsinar, CTA paprika.
- **Hook:** headline letter-spacing ketat gergasi + chibi berkelip (fasa 2: mask reveal baris teks)
- **Fasa 2 anchor:** `[data-hero-lines]` pecahan 2 baris untuk animasi mask naik.

### IDEA 2 — "DEV TERMINAL" (acuan: developer portfolio gelap bergaya Linear/Vercel)
- Latar PENUH #102C40. Chibi kecil dalam kad terminal.
- Terminal window: `$ whoami` → `ijam` · `$ skills --list` → Jaringan/AI/Sistem · `$ projects --shipped 3`
- **Hook:** terminal menaip live (fasa 2: typewriter + cursor blip). Client rasa "developer betul".
- **Fasa 2 anchor:** `.terminal-line` baris berasingan = stagger animation.

### IDEA 3 — "BENTO PROOF" (acuan: Apple → bento modern, ada sample gallery)
- Latar Bright Snow #F7FAFC + kad putih. Bento grid: kad besar Saga (chibi kereta + 2 frame phone: UI APK + player AA), kad PM RAC, kad DWS, kad skill kecil.
- **Hook:** grid bento asimetrik — mata lompat dari kad besar ke kad kecil. Angka besar paprika (03 tapak PM, etc).
- **Fasa 2 anchor:** setiap `.bento-card` = `data-reveal` untuk scale+fade berperingkat.

### IDEA 4 — "EDITORIAL STORY" (acuan: Duo Studio / storytelling portfolio)
- Latar #F7FAFC, tipografi editorial gergasi (96px), garis nipis paprika.
- Susunan cerita: HERO (nama besar) → "kenapa" → kerja (Saga/PM/DWS sebagai 3 bab) → chibi di antara bab
- **Hook:** nombor bab gergasi + shift warna section (cream → dark) masa scroll.
- **Fasa 2 anchor:** `[data-chapter]` dengan scroll-driven background color shift + parallax chibi.

## 5. Struktur standar (semua idea)

1. Header (logo >_ijam + nav + CTA)
2. Hero (atas lipatan — hook utama)
3. Marquee/skill strip (fasa 2: infinit rolling)
4. About (+ chibi)
5. Skills (3/6 kad)
6. Projek: Saga (besar, 2 bukti) + PM RAC + Remote DWS
7. Cara Kerja (Plan→Build→Check→Ship)
8. Hubungi (chibi + WA/Emel/GitHub)
9. Footer

## 6. PAUTAN FASA 2 (WAJIB — bukan tambahan)

| Elemen fasa 1 | Animasi fasa 2 (CSS scroll-driven, fallback IntersectionObserver) |
|---|---|
| Teks hero baris | Mask reveal naik (translateY 100%→0) |
| Chibi | Float lembut + parallax ikut scroll |
| Marquee | Infinite loop tanpa jeda |
| Kad projek | Stagger reveal (fade+scale) bila masuk viewport |
| Angka/stat | Count-up |
| Section editorial | Background color shift (scroll-timeline) |
| Butang | Hover: gradient + shadow glow paprika |

Rujukan: **Modern Web Guidance** — `scroll-entry-exit-effects`, `parallax-scroll-effects`, `motion` (feature-detect `animation-timeline: view()` + fallback, hormati `prefers-reduced-motion`).

## 6b. STATUS F1.2 — 4 IDEA DAH SIAP DIBINA (10 Dis 2026)

Frame dalam `ijam-portfolio.figcraft` page 1:

| Idea | Frame | ID | Posisi | Ciri & hook |
|---|---|---|---|---|
| **1 SPLIT HERO** | "IDEA 1 — SPLIT HERO (1280)" | 1336 | x=4300 | Hero split: teks 92px ganda warna + chibi balcony dalam kad indigo + glow ring. Marquee indigo. Hook: kontras tipografi ekstrem |
| **2 DEV TERMINAL** | "IDEA 2 — DEV TERMINAL (1280)" | 1357 | x=4300 y=2700 | Full dark #102C40. Terminal window zsh: `$ whoami`→ijam, `$ skills --list`, `$ projects --shipped` (3 projek ✓). Chibi kecil. Hook: client rasa "developer sebenar" |
| **3 BENTO PROOF** | "IDEA 3 — BENTO PROOF (1280)" | 1380 | x=5580 | Bright + kad putih bento. Kad besar Saga + **2 frame phone**: UI APK (`no_usb_screen.png`) + player AA live (`car_test_165709.jpg`). Angka 03/03 paprika (56px). Kesan "wow" paling kuat |
| **4 EDITORIAL STORY** | "IDEA 4 — EDITORIAL STORY (1280)" | 1419 | x=6900 | Cream→Dark band. Nama gergasi 168px, chibi cafe besar 460px + caption FIG. 01. Bab projek bernombor. Hook: rasa majalah/brand premium |

**Audit semua: 0 findings** (high/medium/low). Token teks yang diuji WCAG:
- atas cerah: paprika teks `#A83B14` (5.0:1) · greyblue `#4E6675` (5.6:1)
- atas dark: peach `#FF8A5C` (6:1+) · ice `#A9C2D1` (7:1+)
- butang: `#A83B14` + teks putih

Gambar dipakai: chibi balcony (idea 1), chibi balcony kecil (idea 2), chibi saga + 2 bukti phone (idea 3), chibi cafe (idea 4).

## 7. Fasa laksana

| Fasa | Kerja |
|---|---|
| **F1.1** | Tulis plan ni + salin aset gambar ke folder FigCraft |
| **F1.2** | Bina 4 frame idea dalam FigCraft (hero + 2–3 section inti setiap satu) — cukup untuk Boss nilai "wow" |
| **F1.3** | Screenshot 4 idea + audit → tunjuk Boss |
| **F1.4** | Lulus 1 idea → bina semua section penuh |
| **F2** | Animation spec + implement CSS scroll-driven |
| **F3** | Implement HTML/CSS + GitHub + Vercel deploy |

## 8. Peraturan tetap

- Jangan sentuh branch/main website live sampai F3.
- Tiada background process (laptop i3 8GB).
- Read-first, confirm-before-act. Boss live-edit FigCraft — semak `get_node` dulu.
