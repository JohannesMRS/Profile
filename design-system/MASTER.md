# Workshop — Design System (Master)

Konsep: meja kerja 3D malam hari, diterangi satu lampu tungsten. Gelap, sinematik, hangat.

## Warna (semantic tokens)
| Token | Hex | Pakai untuk |
|---|---|---|
| --bg | #0B0A09 | Latar (hitam hangat, bukan slate) |
| --surface | #161412 | Panel/dialog |
| --line | #2A2622 | Garis/border |
| --fg | #EDE6DA | Teks utama (kontras ~16:1 di --bg) |
| --muted | #9A9086 | Teks sekunder (≥4.5:1 di --bg) |
| --lamp | #FFB547 | Satu-satunya aksen: cahaya lampu, focus ring, link aktif |
| --lamp-dim | #8A5A1C | Glow/bayangan aksen |
Aturan: tanpa gradien ungu/biru, satu aksen saja. Aksen dipakai hemat (<5% layar).

## Tipografi
- Display: **Newsreader** (serif, italic opsional), 400–600, clamp(3rem, 11vw, 10rem), tracking -0.03em, line-height 0.9.
- Teks & UI: **JetBrains Mono** 400/500, 15–16px, line-height 1.6. Label 12px uppercase +0.12em.
- Kontras peran: serif besar yang emosional vs mono kecil yang presisi = karakter "developer yang punya rasa".

## Spasi
Skala spasius: 8 / 16 / 24 / 48 / 96 / 160px. Section ≥ 100dvh (memberi ruang untuk kamera).

## Motion tokens
| Token | Nilai | Pakai |
|---|---|---|
| --ease-out | cubic-bezier(.16,1,.3,1) (expo.out) | Reveal, masuk |
| --ease-in-out | cubic-bezier(.65,0,.35,1) | Perpindahan kamera |
| --dur-micro | 180ms | Hover, press |
| --dur-reveal | 900ms | Mask/clip reveal teks |
| --dur-camera | scroll-scrubbed (lerp 0.08/frame) | Rail kamera |
| stagger | 60ms per baris | Split-line reveal |
- Parallax: canvas 3D (1.0, scrubbed) · tipografi raksasa (0.6x) · konten (1.0x).
- Hover magnetis: elastic.out(1,0.4), 400ms, offset ×0.3.
- `prefers-reduced-motion`: tanpa lerp/scrub, kamera snap per section, reveal jadi opacity 200ms.

## Efek
Grain overlay 4–6% opacity, vignette radial, bloom halus hanya pada bohlam lampu.
Sudut 2px (bukan rounded-xl generik). Ikon SVG (Lucide), tanpa emoji.

## Hindari
Card grid berulang, label "01 / Section", hero typing effect, glassmorphism, fade-up AOS generik.
