# PLAN BESAR — "The ijam Story": Mascot Journey + Proof of Work

> Status: **DRAF PLAN** — menunggu keputusan Boss
> Fail sumber: `ijam-portfolio.figcraft` (frame "BENTO — Space Indigo")
> Prinsip: gambar chibi Boss = **watak pemandu cerita**, bukan sekadar hiasan

---

## 1. Gambar yang DAH ada dalam FigCraft (Boss letak sendiri)

| # | Layer | Saiz | Lokasi | Chibi pose | Peranan sekarang |
|---|---|---|---|---|---|
| 1 | `Foto ijam` (1076) | 535×487 | Hero kanan | Duduk balcony, laraskan cermin mata | **Watak utama hero** — intro curious ✅ |
| 2 | `Foto ijam` (1143) | 267×246 | Antara hero & about (y=753) | Chibi data center | "Section divider" tersembunyi |
| 3 | `Foto ijam` (1144) | 535×487 | Kawasan About (y=1256) | Duduk bangku cafe + tablet, sign "MINIMALIST CAFE / PORTFOLIO HUB" | Visual About ✅ |
| 4 | Chibi Skills (atas heading) | ~sederhana | Kawasan Skills (y~1400+) | Lean depan server rack | Host Skills ✅ |
| 5 | `Ilustrasi saga` (1146) | 270×270 | Kad Saga AutoLink | Chibi dalam kereta + laptop sambung player | Visual projek ✅ |
| 6 | `Screenshot app` (1158) | 120×262 | Kad Saga AutoLink kanan | — (bukti app) | Proof projek ✅ |

> Setiap chibi ada frame speckled + quote + "featuring chaqrulneyzam" built-in — **satu bahasa visual unik, macam koleksi polaroid**. Kekalkan gaya ni.

## 2. Gambar dalam laptop (sedia, belum masuk FigCraft)

| Fail | Pose | Cadangan guna |
|---|---|---|
| `image_1796757455499599.png` | Chibi diagnostic kereta + laptop "SAGA NC2 READ UNIT" + alat + toolbox | **Kad "Cara Saya Kerja"** (ruang kosong 1191×504) — debugging nyata! |
| `image_1796756852070317.png` | Chibi foto data center (versi 2) | Backup/divider Skills |
| `image_1796755758499305.png` | FOTO SEBENAR Boss depan Saga merah | **PROOF section** — bukan chibi, bukti sebenar |
| `image_1796756145445285.png` | Chibi cafe versi 2 (tablet) | Hubungi |
| `ChatGPT Image Dec 9...` | Chibi dalam kereta (realistik, radio 92.90) | Backup kad Saga |
| **38 aset saga_bridge** | Foto kereta sebenar + screenshot app semua peringkat | **GALLERY Bukti Kerja** |

---

## 3. Konsep — "Mascot Journey"

Chibi Boss muncul di **setiap section dengan pose berbeza** — pengunjung scroll = ikut perjalanan watak:

```
HERO      chibi balcony — "Hai, saya ijam" (curious, pandang langit)
ABOUT     chibi cafe + tablet — belajar, baca nota (PORTFOLIO HUB)
SKILLS    chibi server rack — pakar network
PROJECTS  chibi dalam kereta — builder sebenar
CARA KERJA chibi diagnostic — debugging nyata (toolbox + alat ukur)
PROOF     FOTO SEBENAR + screenshot app — bukti bukan cakap kosong
HUBUNGI   chibi cafe melambai — "nak borak?"
```

**Aliran emosi:** curious → belajar → pakar → buat → bukti → jemputan. Ini cerita Vibe 101 Boss sebenar!

## 4. Fasa laksana (satu-satu, tunjuk setiap fasa)

| Fasa | Kerja | Detail |
|---|---|---|
| **V1** | Betulkan chibi divider (1143) | Sekarang terapung (y=753) — letak kemas sebagai divider dengan blob, atau masuk dalam kad About |
| **V2** | Chibi diagnostic → Kad Cara Saya Kerja | Ruang kosong 1191×504 sedia menunggu — place chibi + caption mono |
| **V3** | **Section PROOF baru** — "Bukti Kerja" | Grid 4-6 gambar: 2 foto kereta sebenar (car_test) + 2 skrin final + mic test + watchdog — bento kecil dengan caption `01_UJIAN`, `02_SKRIN`... |
| **V4** | Section HUBUNGI | Chibi cafe + CTA WhatsApp/emel (dalam website) |
| **V5** | Audit + save + screenshot penuh | Tunjuk Boss |
| **V6** | Implement website + deploy | Semua jadi HTML/CSS |

## 5. Idea tambahan (nice-to-have)

1. **Frame polaroid konsisten** — setiap chibi dalam kad speckled dengan caption mono bawah ("fig. 01 — first commit" style)
2. **Section "CAST"** — strip kecil semua pose chibi macam file credits (fun!)
3. **Foto Saga sebenar** sebagai hero kad Projects (bukan chibi) — kontras chibi vs realita
4. **Placeholder pixel avatar** (ijam-pixel.png) untuk favicon/og-image konsisten
5. **GIF/animasi reveal** — chibi muncul fade-in bila scroll (website nanti)

## 6. Risiko

| Risiko | Mitigasi |
|---|---|
| Terlalu banyak gambar → page berat | Website: lazy-load + compress WebP |
| Chibi bertabiar tak tersusun | Ikut plan fasa V1-V4, satu section satu peranan |
| Gambar besar 535px dalam hero | Scale ikut container, mobile 390px guna satu gambar sahaja |
