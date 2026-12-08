# PLAN v4 — "AM-INTRO: Bento Putih (Apple-esque)" — MULA FRESH

> Status: **LULUS BOSS (hero) — R1–R6 SIAP 10 Dis; audit 0 findings; menunggu keputusan R7 (implement)** (design v3 Bento Space Indigo TIDAK LULUS)
> Sumber art style: mockup `image.png` (AM-INTRO / Bento Grid / Apple-Esque / MOCKUP 3)
> Palette: Coolors `image-2.png` — Classic Crimson `#D7263D` · Tiger Flame `#F46036` · Space Indigo `#2E294E`
> Konsep: anggap FigCraft frame = browser — design ikut aliran scroll website sebenar

---

## 1. Design tokens (Bento Putih + aksen 3 warna)

```
Latar      #F6F5F1  (krem putih — macam mockup)
Kad        #FFFFFF  + shadow lembut + radius 20
Teks utama #1A1A1E  (hampir hitam)
Teks dim   #6E6A75
Aksen CTA  #D7263D  (Classic Crimson — butang utama, highlight)
Aksen 2    #F46036  (Tiger Flame — hover, gradient, eyebrow)
Aksen 3    #2E294E  (Space Indigo — teks bold, strip gelap, footer)
Gradient   #D7263D → #F46036 (depth — macam "gradient used on hover" mockup)
Font       Space Grotesk (display/UI) + JetBrains Mono (label/eyebrow)
Grid       1280 lebar, kandungan 1200, gutter 24, section gap ~96
```

## 2. Gambar — peraturan ketat

| Jenis | Benarkan? |
|---|---|
| Gambar chibi (semua pose) | ✅ SEMUA — gaya visual utama |
| 2 gambar projek Saga sahaja | ✅ UI APK (`screen_v3_final`) + player Android Auto berfungsi (`car_test_165655`) — dalam frame/mockup kemas |
| Foto sebenar lain, screenshot lain | ❌ DILARANG |
| Blob/decoration vector | ✅ secukupnya (gradient depth) |

## 3. FIRST PAGE — atas lipatan (1280 × 720, "sebelum scroll")

```
┌────────────────────────────────────────────────────────┐
│ >_ijam      TENTANG · SKILLS · PROJEK      [Contact me]│  header 64px
├────────────────────────────────────────────────────────┤
│  ijam_agent.md (mono, flame)                           │
│  SAYA SUKA BINA BENDA.        ┌──────────┐            │
│  (besar, hitam; "BINA BENDA"   │  chibi   │            │
│   gradient crimson→flame)      │ balcony  │            │
│                                └──────────┘            │
│  Networking, AI & automasi — dari Malaysia,            │
│  kerja dari mana-mana yang ada internet.               │
│                                                        │
│  [Jom borak →]  [Lihat projek]   ● Online — sedia borak│
└────────────────────────────────────────────────────────┘
```

**Jawapan kepada soalan Boss "gambar aku? explain pasal aku?":**
- Hero = **identiti ringkas sahaja**: chibi (gambar Boss gaya konsisten) + 1 ayat siapa + 1 ayat apa + CTA + status
- Penjelasan panjang (bio) TURUN BAWAH scroll — orang tak baca dinding teks atas fold
- Formula: **siapa (chibi) → apa (headline) → percaya (status) → tindakan (CTA) dalam 5 saat**

## 4. ALIRAN SCROLL (macam browse website betul)

| # | Scroll sampai | Kandungan | Sumber |
|---|---|---|---|
| 01 | Hero (atas fold) | identiti + CTA + status + chibi balcony | live v2 copy |
| 02 | Strip marquee nipis | `NETWORK ✦ AI ✦ AUTOMASI ✦ BOTS ✦ DOKUMENTASI` | live v2 Kad 11 (hook movement) |
| 03 | TENTANG | kad putih + chibi cafe + bio pendek 3 ayat | live v2 bio |
| 04 | SKILLS | 3 kad putih: Jaringan / AI & Automasi / Sistem + tag tech | live v2 skills |
| 05 | PROJEK — SAGA AUTOLINK (kad BESAR, fokus utama) | chibi kereta + cerita "adapter RM400 vs reverse engineering sendiri" + **2 gambar wajib**: UI APK + player AA berfungsi (dalam frame kemas) + chips spec | bukti saga_bridge |
| 06 | PROJEK — WhatsApp AI Bot | kad kecil — bot automation (projek sebenar!) | live v2 projek |
| 07 | PROJEK — Vibe 101 Journey | kad kecil — learning journey | live v2 projek |
| 08 | CARA KERJA | Plan → Build → Check → Ship + chibi diagnostic | v3 design |
| 09 | HUBUNGI | "Nak borak pasal projek?" + WhatsApp/Emel/GitHub + chibi melambai | live v2 contact |
| 10 | FOOTER (indigo gelap) | © 2026 ijam — dibina satu langkah satu masa · Vibe 101 @ KrackedDevs + social icons | live v2 footer |

## 5. Hook untuk tarik client (5 kekuatan)

1. **Chibi personality** — tiada portfolio lain ada watak — orang ingat lama
2. **"Online — sedia borak"** status hijau — urgensi + hidup
3. **Marquee strip bergerak** — page rasa alive
4. **Cerita Saga underdog** — "tak nak bayar adapter RM400 → reverse engineering sendiri" — client suka cerita masalah→penyelesaian
5. **2 gambar bukti Saga** — app UI + Android Auto jalan atas player sebenar — bukan cakap kosong

## 6. Detail dari website live v2 yang diambil

- Copy penuh: hero lead, bio, 3 skills, 3 projek, contact, footer
- Status "Online — sedia borak" pill
- Struktur nav anchor (Tentang / Apa saya buat / Projek) + butang WhatsApp header
- Pendekatan a11y (skip-link, reduced-motion) — untuk fasa implement (V6)
- Tagline "dibina satu langkah satu masa"

## 7. Fasa laksana (satu-satu, tunjuk setiap fasa)

| Fasa | Kerja | Semakan |
|---|---|---|
| **R1** | Page BAHARU dalam FigCraft (v3 kekal utuh untuk rujukan) + tokens + garisan penanda fold y=720 | — |
| **R2** | Header + hero atas fold penuh | **Screenshot → Boss SAHKAN dulu** (gate) |
| **R3** | Marquee + Tentang + Skills | Screenshot |
| **R4** | Projek: Saga besar (2 gambar wajib) + WA Bot + Vibe 101 | Screenshot |
| **R5** | Cara Kerja + Hubungi + Footer | Screenshot |
| **R6** | Audit design + screenshot penuh | Audit 0 high |
| **R7** | LULUS → implement HTML/CSS + deploy Vercel | Preview live |

## 8. Di luar skop

- Sentuh design v3 lama (kekal dalam page lain — rujukan)
- Deploy sebelum lulus
- Gambar bukan chibi selain 2 gambar Saga yang ditetapkan

## 9. Risiko

| Risiko | Mitigasi |
|---|---|
| Kontras flame/crimson atas putih rendah | Flame teks guna versi gelap (#C2410C-style) — audit WCAG setiap fasa R6 |
| Chibi frame speckled (putih) hilang atas latar putih | Beri ring/shadow atau latar kad krem dalam bulatan |
| 2 gambar Saga (screenshot/foto) pecah gaya chibi | Frame dalam mockup phone + border indigo konsisten |

---

## 10. STATUS LAKSANA (10 Dis 2026) — R1–R6 SIAP

> Frame baharu dalam `ijam-portfolio.figcraft` = **"AM-INTRO (1280)" id 1248**, x=2800 (page sama, sebelah design v3 — v3 Kekal utuh sebagai rujukan). Tinggi 3420.

| Fasa | Status |
|---|---|
| R1 Frame + tokens | ✅ — latar #F6F5F1, penanda fold y=720 (dipadam lepas lulus) |
| R2 Header + hero | ✅ — LULUS Boss. `>_ijam` + nav + Contact me (crimson) · SAYA SUKA (hitam)/BINA BENDA. (crimson) 76px · lead · CTA "Jom borak →" + "Lihat projek" · status `● Online — sedia borak` · chibi balcony 400px |
| R3 Marquee + Tentang + Skills | ✅ — marquee indigo mono · kad putih bio + chibi cafe 240px · 3 kad skill (Jaringan / AI & Automasi / Sistem + tag tech) |
| R4 Projek | ✅ — **Saga kad besar**: chibi kereta 300px + tag flame + cerita RM300-400 + chips · WA AI Bot + Vibe 101 kad kecil. **Gambar: CHIBI SAHAJA** — arahan Boss 10 Dis: 2 gambar UI APK + player AA **dibuang** dari kad Saga |
| R5 Cara Kerja + Hubungi + Footer | ✅ — Plan→Build→Check→Ship + chibi · kad indigo "WhatsApp pun boleh, emel pun boleh" + WA/Emel/GitHub + chibi melambai · footer indigo |
| R6 Audit | ✅ **0 findings** (high/medium/low semua 0) selepas fix kontras: flame teks #F46036→#C2410C, peach #FDBA74 atas indigo, hijau dot #16A34A→#15803D, caption #C9C4BC→#6F6A5E, label 10px→11px |
| **R6b Chibi swap (10 Dis)** | ✅ Boss tambah `Pictures\ijam\chibi 1/2/3.png` (bersih, 670px) — semua chibi di-upgrade: **hero = balcony, About = cafe, Cara Kerja = data center** (dulu foto diagnosis sebenar). **5/5 gambar dalam page = chibi sahaja** |
| R7 Implement + deploy | ⏳ menunggu izin Boss |

**Pengajaran sesi:** (1) `save_file` SAVE KE FRONT TAB — semak/tab-switch via `open_file` sebelum save; bila tersalah save ke fail salinan, restore dari git. (2) `layers.reparent` tinggalkan offset asal → sentiasa `set_properties x:0,y:0`. (3) id node BOLEH bergeser selepas edit — semak dengan `get_node` sebelum fix kod warna.
