# PLAN — Cadangan 2: "Digital Craftsman" (design language penuh)

> Status: **PLAN DISAHKAN** — menunggu laksana
> Sumber idea: `image.png` (2 cadangan daripada Boss) → kita ambil **Cadangan 2 sahaja**
> Rujukan: `C:\Users\Administrator\Documents\Krackerdev\ijam-intro\`

---

## 1. Keputusan yang dah dikunci

| Perkara | Keputusan |
|---|---|
| Design language | **Cadangan 2 — Tech-Organik Minimal** (gelap, editorial, artisan) |
| Font display | **Playfair Display** (Regular/Medium/SemiBold/Bold/Black) — dah dipasang |
| Font body/UI | **Space Grotesk** (dah dipasang) |
| Font label/mono | **JetBrains Mono** (dah dipasang) |
| Tajuk hero | **DIGITAL CRAFTSMAN** |
| Struktur Portfolio | 4 kad: Vibe 101 Journey · WhatsApp AI Bot · Metodologi · Komuniti |
| Artwork | **Vector SVG** dilukis sendiri — boleh edit, tak blur |
| Copy dalam box | **Ditulis penuh** (bukan lorem ipsum, bukan `[TODO]`) |
| Skop | Design dalam FigCraft dahulu. Website live **TIDAK** disentuh. |

---

## 2. Design tokens

```
Latar      #0E0E11   (hitam kebiruan sikit)
Permukaan  #16161B   (panel)
Garisan    #2A2A32 / #3B2E1D (panel emas)
Emas utama #C8863C
Emas cerah #E0A96D   (hover/aksen)
Teks utama #F5F1EA   (putih susu, bukan #FFFFFF)
Teks dim   #9A958C
Skala radius: 8 / 16 / 22 / 999
Grid: max lebar 1160, gutter 24, section gap 96
```

---

## 3. Struktur halaman (1280 × ~2600)

| # | Seksyen | Kandungan | Tinggi anggaran |
|---|---|---|---|
| 01 | Navbar | `IJAM` serif · Halaman/Skills/Projek · CTA emas | 76 |
| 02 | Hero | Eyebrow + DIGITAL CRAFTSMAN + lead + 2 CTA + status | 560 |
| 03 | Skills panel | Panel bertindih kanan, 3 baris ikon + teks | 560 |
| 04 | Portfolio | Tajuk serif + 4 kad 2×2 (artwork + teks) | 640 |
| 05 | CTA band | Quote serif besar + butang | 260 |
| 06 | Footer | Garisan + copyright | 100 |

---

## 4. Kandungan penuh — Setiap box

### 02 · Hero

- **Eyebrow:** `DIGITAL CRAFTSMAN`
- **H1:** `BUILD.` / `SECURE.` / `AUTOMATE.`
  - Warna: `BUILD.SECURE.` putih susu, `AUTOMATE.` emas
- **Lead (2 baris):**
  > Hai, saya ijam — dari Malaysia. Saya bentuk network, sistem dan automasi yang tahan lasak, dibina satu langkah satu masa.
- **CTA utama:** `Hubungi Saya` (butang emas pejal)
- **CTA kedua:** `Lihat Projek` (outline emas)
- **Status pill:** `● SYS: ONLINE — Sedia terima projek`

### 03 · Skills panel (3 baris)

| # | Ikon | Tajuk | Deskripsi |
|---|---|---|---|
| 01 | Nod rangkaian | **NETWORKING** | Router, firewall, VPN dan capaian jauh. Konfigurasi, pantau, dan pulihkan tanpa perlu turun padang. |
| 02 | Bunga api AI | **AI & AUTOMATION** | Bot, aliran kerja dan skrip yang tukar kerja berulang berjam-jam jadi beberapa saat. |
| 03 | Perisai + gear | **SYSTEMS** | OS, penyelenggaraan dan operasi harian. Semua rekod dalam fail supaya senang disambung. |

### 04 · Portfolio (4 kad)

| Kad | Tajuk | Deskripsi | Artwork |
|---|---|---|---|
| A | **VIBE 101 JOURNEY** | Perjalanan belajar build dalam komuniti KrackedDevs — satu langkah satu masa, dari idea sampai sistem hidup. | Garisan berliku (jalan) + pin lokasi + bintang |
| B | **WHATSAPP AI BOT** | Bot automasi pintar untuk balas pantas, cari maklumat dan jalankan aliran kerja tanpa tunggu manusia. | Telefon + ikon WhatsApp + notifikasi syiling |
| C | **METODOLOGI** | Plan → Build → Check → Ship. Kaedah kerja yang sama setiap kali supaya hasil konsisten dan boleh diulang. | Bulatan proses (4 nod bersambung) |
| D | **KOMUNITI** | Belajar, kongsi dan pulangkan balik. Pengetahuan disimpan dalam fail supaya AI dan manusia dapat sambung kerja. | Tiga bulatan bertindih (orang) + garis sambung |

### 05 · CTA band

- **Serif besar:** `SAYA SUKA BUAT BENDA.`
- **Sub:** `Network · AI · Automasi — dari idea ke sistem sebenar.`
- **Butang:** `Hubungi Saya`

### 06 · Footer

> © 2026 ijam — Dibina dengan kopi & AI · Vibe 101 @ KrackedDevs

---

## 5. Artwork — kaedah

Semua artwork dilukis sebagai **SVG vector** (path), import ke FigCraft sebagai `vector` node:

| Artwork | Elemen | Gaya |
|---|---|---|
| Jalan berliku | `<path>` kurva + marker segi tiga | Garisan 1.5px emas, titik bulat |
| Pin lokasi | Path pin + bulatan dalam | Fill emas, drop shadow halus |
| Bintang | Polygon 5 mata | Fill emas 70% |
| Telefon | Rounded rect 9:16 + notch | Outline emas, isi `#1A1712` |
| Ikon WhatsApp | Path telefon penerima | Fill emas |
| Bulatan proses | 4 bulatan + garis penghubung | Outline 1.5px, nod bernombor |
| Bulatan komuniti | 3 bulatan bertindih + garis | Outline + fill 20% |

> Semua ikon disimpan sebagai satu **`icon.svg` set** dalam `assets/icons/`, diimport berasingan supaya boleh guna semula di website nanti.

---

## 6. Fasa laksana

| Fasa | Kerja | Semakan |
|---|---|---|
| **F1** | Design tokens + frame + navbar + hero | Screenshot → Boss sahkan |
| **F2** | Skills panel + 3 ikon SVG | Screenshot |
| **F3** | Portfolio 4 kad (tanpa artwork) | Screenshot |
| **F4** | Artwork SVG (jalan, telefon, proses, komuniti) | Screenshot |
| **F5** | CTA band + footer + audit design | Audit skor, tiada high |
| **F6** | Review Boss → pembetulan | Lulus |
| **F7** | *(selepas lulus)* implement ke `index.html` + `style.css` di branch baru | Preview local |

**Setiap fasa: berhenti, tunjuk, tunggu sah.**

---

## 7. Di luar skop (tidak dibuat tanpa izin)

- Menyentuh `main` branch website
- Push / deploy Vercel
- Mengganti color scheme Retro-Hardware sedia ada
- Versi mobile 390px *(boleh jadi fasa berasingan selepas F7)*

---

## 8. Risiko & mitigasi

| Risiko | Mitigasi |
|---|---|
| Serif besar kurang responsif di mobile | Rancang clamp() + reka susunan mobile berasingan |
| Kontras emas atas gelap boleh lulus, atas krim gagal | Guna `#9A7A0F` untuk teks emas atas latar cerah |
| Playfair variable font tak disokong GDI+ | Dah ekstrak 5 static instance — sahkan `text.usedFonts` |
| SVG artwork terlalu berat | Simpan path minimum, tiada filter blur |
