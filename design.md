# Design Direction

## Design Inspiration URL
Apple-like premium minimal (pilihan fallback "Apple-like premium minimal") + permintaan Boss: smooth animation, pop cards, gradient orange→black.

## What We Borrow
- Ruang putih banyak (whitespace) dan tipografi besar berani
- Animasi lembut: fade-in + slide-up bila scroll (macam apple.com)
- Pop card: card yang "naik" (scale + shadow) bila hover/tap
- Navbar ringan sticky dengan blur

## What We Do Not Copy
- Logo, produk, imej, teks Apple
- Nama brand atau imej orang lain
- Testimonial / stats palsu

## Visual Mood
Premium, yakin, moden — techy tapi mesra. Bukan gamer, bukan kanak-2.

## Layout Rules
- 1 column flow: Hero → About → Skills → Projects → Contact
- Max-width content: 1100px, center
- Section spacing: 96px atas/bawah (desktop), 64px (mobile)

## Color / Contrast Rules
- Gradient utama: **orange (#ff7a18) → black (#0a0a0a)**
- Latar asas: black/charcoal (#0a0a0a)
- Teks utama: putih (#fafafa); sekunder: grey (#a3a3a3)
- Aksen: orange untuk CTA, hover, highlight
- Kontras minimum 4.5:1 untuk teks penting

## Typography Feel
- Font: system stack (-apple-system, Segoe UI, Roboto)
- Hero: 56–72px bold (mobile 40–48px)
- Section title: 32–40px
- Body: 16–18px, line-height 1.6

## Component Style
- Card: latar #141414, border-radius 16px, border 1px #262626
- Pop card hover: translateY(-8px) + scale(1.02) + shadow orange lembut, transition 0.3s ease
- CTA button: gradient orange, radius penuh (pill), teks gelap, hover glow
- Navbar: backdrop-filter blur, latar separa lutsinar

## Mobile Rules
- Hero text kecil, tiada overflow
- Cards stack 1 column, tap = pop (bukan hover)
- CTA besar (min 48px height), mudah ditekan
- Tiada horizontal scroll

## Accessibility Basics
- Semantic HTML (header, main, section, footer)
- Focus visible pada link/button
- Alt text untuk semua imej
- prefers-reduced-motion: matikan animasi

## Anti-Slop Rules
- Tiada fake logo / fake testimonial / fake stats
- Tiada lorem ipsum — content sebenar yang Boss sahkan
- Satu primary action sahaja ("Hubungi Saya" → GitHub)
- Boleh baca jelas di phone width

## Design Verification Checklist
- [ ] Gradient orange→black nampak di hero/CTA
- [ ] Animasi fade-in smooth bila scroll
- [ ] Card naik (pop) bila hover/tap
- [ ] Mobile 375px: tiada overflow, cards stack
- [ ] Tiada elemen copy dari Apple
- [ ] Content faktyal sahaja
