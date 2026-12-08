# PLAN BESAR — "The ijam Story": Mascot Journey + Proof of Work

> Status: **AKTIF — v2 PLAN "Client Journey" (lulus Boss 9 Dis 2026)** — rujuk §7 bawah
> Fail sumber: `ijam-portfolio.figcraft` (frame "BENTO — Space Indigo")
> Prinsip: gambar chibi Boss = **watak pemandu cerita**, bukan sekadar hiasan
> Prinsip v2: aliran client — **tarik perhatian → percaya → faham → act**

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

---

# §7 PLAN v2 — "Client Journey" (LULUS 9 Dis 2026)

> Keputusan selepas **client review** (OpenCode sebagai client): design kuat, tapi
> tiada CTA, tiada bukti, copy berulang/rojak. Flow disusun semula ikut client journey.

## Temuan review client (ringkas)

1. Tiada CTA/hubungi — client tak tahu nak buat apa selepas layan scroll
2. Tiada PROOF — 38 aset saga_bridge + kerja RAC tersembunyi
3. Kad "Android Auto Saga MC2" + "Saga AutoLink" = projek sama, cerita diulang 2 kali
4. Copy Skill 2 rojak ("Pandai setup remote manage by ai troubleshoot...")
5. Nav (NETWORKING/AI/AUTOMATION) tak padan section page
6. Tiada stat/angka, tiada status badge, "Learn more →" tiada destinasi

## Flow page AKHIR (selepas redesign Option A — 9 Dis, lulus Boss)

```
HERO       chibi balcony + CTA "Jom borak →" + badge "● SEDIA UNTUK PROJEK"
STAT STRIP 4 kad: 03 TAPAK PM · 38 ASET UJIAN · 04 EJEN AI · 100% NOTA DALAM FAIL
ABOUT      chibi cafe (1143, dalam kad kanan) + chibi data center (1144, kanan luar kad)
SKILLS     3 kad + tag tech
PROJECTS   Vibe 101 (full-width) + MEGA KAD SAGA AUTOLINK (case study)
           = chibi kereta + cerita + chips + screenshot app + 6 BUKTI POLAROID bulat
             (ring putih, caption 01_UJIAN KERETA … 06_LIVE, konsisten gaya chibi)
CARA KERJA chibi diagnostic + caption fig. 04
HUBUNGI    chibi cafe v2 + butang WhatsApp/GitHub
FOOTER     © 2026 IJAM
```

Frame 998: height 4250 (dari 4640 — pendek selepas merge).

## Fasa laksana v2 (satu-satu, tunjuk setiap fasa)

| Fasa | Kerja | Detail |
|---|---|---|
| **C1** ✅ | Copy fix + gabung kad | ✅ SIAP 9 Dis: Skill 2 rewrite ("AI, bot & automasi — pantau, analisis dan baiki sistem dari jauh. Hasil berfungsi, bukan eksperimen."); "Learn more →" x3 → tag tech (SRX·EX·TAILSCALE / OPENCODE·OLLAMA·MCP / KDBM·WORK CARDS); nav → HOME·TENTANG·SKILLS·PROJEK; Kad Android Auto (1104) dipadam; Kad Vibe 101 (1098) dilebarkan 1191 penuh |
| **C2** ✅ | Hero + stat strip | ✅ SIAP 9 Dis: CTA "Jom borak →" (flame, dalam hero text column id 1162); status badge "● SEDIA UNTUK PROJEK" hijau (id 1164, pin atas-kiri hero); stat strip 4 kad (id 1166-1175): `03 TAPAK PM DIJAGA` · `38 ASET UJIAN SAGA` · `04 EJEN AI DALAM KERJA` · `100% NOTA DALAM FAIL`; About block digeser +32px untuk ruang bernafas |
| **V1** ✅ | Kemas chibi divider (1143) | ✅ SIAP 9 Dis: chibi cafe (1143) dipindah ke (880,1002) dalam kad About kanan + `arrange.front` (sebelum ni tersorok di belakang kad). **Penemuan: id 1143 = pose cafe, id 1144 = pose data center** (plan lama tersalah label) |
| **V2** ✅ | Chibi diagnostic → Kad Cara Kerja | ✅ SIAP 9 Dis: ellipse id 1179 (380×380, image fill `image_1796757455499599.png`) di (735,2607) root-level atas kad; caption "fig. 04 — diagnostic nyata" id 1180. Sumber disalin ke `ArtCraft\Agents\FigCraft\chibi-diagnostic.png` (path luar tak boleh — hanya folder agent FigCraft dibenarkan) |
| **V3** ✅ (REDESIGN Option A) | Bukti → MEGA KAD SAGA (bukan section sendiri) | ✅ SIAP 9 Dis (revisi lepas review Boss): kad Saga 1145 dibesarkan 320→620; tag "BUKTI UJIAN" (1213) + intro "// ujian sebenar — bukan mockup" (1214); **6 bulatan polaroid** 160px ring putih (1215-1225) dengan caption `01_UJIAN KERETA` `02_UJIAN KERETA` `03_SKRIN AKHIR` `04_POPUP LIVE` `05_UJIAN MIC` `06_LIVE` — konsisten bahasa visual chibi (bulatan, bukan segi-empat). Section PROOF lama (heading+intro+6 tiles segi-empat) DIPADAM. Chibi data center 1144 fix: resize 395×360, pindah (820,1270), arrange.front (sebelum ni tersorok di belakang kad About). HUBUNGI + footer naik, frame 4640→4250. Punca redesign: review Boss — bukti segi-empat pecah bahasa visual polaroid; compare_design vs checkpoint asal = 25.6% drift |
| **V4** ✅ | Section HUBUNGI | ✅ SIAP 9 Dis: heading HUBUNGI (1202) + kad 1200×260 (1203): tag "KONTAK" + "Nak borak?" 32px + desc + butang **WhatsApp →** flame (1207) + **GitHub** outline #FFA470 (1209) + chibi cafe v2 ellipse 240×240 (1212, image `image_1796756145445285.png`). Footer digeser ke y=4560/4580; frame 998 height 3520→**4640**. ⚠️ Link WhatsApp masih placeholder — tunggu nombor sebenar Boss (guna GitHub dulu) |
| **V5** ✅ | Audit + save + screenshot penuh | ✅ SIAP 9 Dis: design.audit frame 998 → **high=0**, medium=25→14 selepas fix 11 teks 10px→11px (label stat + semua caption). Baki 14 medium: 13 off-grid 4px (kosmetik, dah ada sebelum ni) + 1 type.sizes (15 saiz font — keputusan design, diterima). Fail disimpan 28.5MB. Screenshot penuh semua section verified |
| **V6** | Implement website + deploy | HTML/CSS, lazy-load WebP, mobile 390px, deploy Vercel |

## Nota penting pelaksanaan

- Boss live-edit FigCraft — **`get_node` semak kedudukan semasa sebelum setiap tindak**
- Hero kad 1011 auto-layout — gambar letak di ROOT frame 998 atau reparent
- `image.place` = koordinat PAGE (frame 998 di x=1400)
- Placeholder WhatsApp/emel masih tunggu Boss bagi sebenar — CTA boleh guna GitHub dulu
- Jangan ubah kad/posisi yang Boss susun tanpa izin
