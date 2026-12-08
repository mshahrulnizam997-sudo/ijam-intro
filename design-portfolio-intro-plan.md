# PLAN v2 — Portfolio Perkenalan Diri "Hai, saya ijam."

> Status: **PLAN DISAHKAN** — menunggu lulus sebelum laksana
> Ganti: `design-cadangan-2-plan.md` (v1 terlalu "company profile")
> Skop: Design FigCraft sahaja. Website live TIDAK disentuh.

---

## Keputusan dikunci

| Perkara | Keputusan |
|---|---|
| Konsep | **Perkenalan diri** — bukan company profile |
| Gaya bio | **Santai seperenggan** (3-4 ayat macam borak) |
| Kad projek | Vibe 101 Journey · WhatsApp AI Bot · **Metodologi kerja saya** (3 kad) |
| Ikon | **Lucide Icons** (ISC license, free) — path data SVG terus ke FigCraft, tiada lukisan manual |
| Kekal | Tema gelap + emas `#C8863C` · Playfair Display · Space Grotesk · JetBrains Mono |
| Buang | Panel "SKILLS / 04" · copy agensi · artwork custom berat |

---

## Struktur halaman (1280 × ~2000)

| # | Seksyen | Tinggi |
|---|---|---|
| 01 | Navbar minimal — `ijam` + link + CTA WhatsApp | 72 |
| 02 | Hero — **"Hai, saya ijam."** besar + 1 ayat + status | ~460 |
| 03 | Tentang Saya — 1 perenggan santai | ~200 |
| 04 | Apa Saya Buat — 3 baris ringkas + ikon Lucide | ~380 |
| 05 | Projek — 3 kad dengan ikon Lucide | ~700 |
| 06 | Hubungi — WhatsApp + emel, gaya "borak je" | ~200 |
| 07 | Footer | ~80 |

---

## Copy penuh

### 02 · Hero
- **H1:** `Hai, saya ijam.` (Playfair, besar, putih susu)
- **Sub:** `Saya suka bina benda — network, bot, automasi. Belajar sambil buat, satu langkah satu masa.`
- **Status:** `● Online — sedia borak`

### 03 · Tentang Saya (santai)
> Aku bukan graduan CS atau orang korporat. Aku budak yang suka korek — router apa pasal slow, script apa pasal gagal, bot apa pasal reply lambat. Cara aku belajar: buat dulu, rosak, baiki, catat. Semua nota aku simpan dalam fail supaya esok aku (atau AI aku) boleh sambung kerja. Dari Malaysia,kerja dari mana-mana yang ada internet.

### 04 · Apa Saya Buat (3 baris)
| Ikon Lucide | Tajuk | Ayat |
|---|---|---|
| `network` | **Jaringan** | Setup router, firewall, VPN — pasti semua boleh connect. |
| `bot` | **AI & Automasi** | Bot WhatsApp dan script yang buat kerja berulang untuk aku. |
| `terminal` | **Sistem** | Simpan, backup, dokumentasi — semua kemas dalam fail. |

### 05 · Projek (3 kad)
| Ikon Lucide | Kad | Ayat |
|---|---|---|
| `map` | **Vibe 101 Journey** | Perjalanan belajar build dalam komuniti KrackedDevs — dari idea sampai sistem hidup. |
| `message-circle` | **WhatsApp AI Bot** | Bot yang balas, cari maklumat dan jalankan aliran kerja tanpa tunggu manusia. |
| `git-branch` | **Cara Saya Kerja** | Plan → Build → Check → Ship. Setiap kali sama supaya hasil boleh diulang. |

### 06 · Hubungi
- **H2:** `Nak borak pasal projek?`
- **Sub:** `WhatsApp pun boleh, emel pun boleh.`
- Butang: `WhatsApp Saya` (hijau WhatsApp `#25D366`) + `Emel` (outline)

---

## Ikon Lucide — kaedah

1. Fetch SVG dari `unpkg.com/lucide-static@latest/icons/{nama}.svg`
2. Ekstrak path `d` dari fail
3. Masuk FigCraft guna `vector.create` — stroke emas 1.5px
4. Senarai: `network`, `bot`, `terminal`, `map`, `message-circle`, `git-branch`, `mail`, `phone`, `arrow-right`

> License ISC — free komersial, boleh guna terus dalam website nanti. FigCraft design = website 1:1.

---

## Fasa laksana

| Fasa | Kerja | Semakan |
|---|---|---|
| F1 | Fetch + uji 2-3 ikon Lucide | Screenshot |
| F2 | Frame baru + navbar + hero + tentang | Screenshot → Boss sahkan |
| F3 | Apa Saya Buat + ikon Lucide | Screenshot |
| F4 | 3 kad projek + Hubungi + footer | Screenshot |
| F5 | Audit + save | Tiada high |

**Berhenti & tunjuk setiap fasa.**
