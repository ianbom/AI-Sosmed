# LiniWeb · Studio konten Instagram

Produksi lokal untuk @liniweb.id. Bahasa Indonesia, waktu Jakarta. Mulai dengan [contoh hasil](output/sample-campaign/contact-sheet.jpg), [kalender 1–30 Januari](content/calendar/30-day-calendar.md) dan [audit merek](docs/BRAND-AUDIT.md).

## Mulai
Gunakan Node.js 24, Chrome, FFmpeg dan FFprobe dari root proyek. Untuk salinan baru jalankan `npm ci` terlebih dahulu.

```sh
npm run setup
npm run preview
```

Buka alamat Studio yang tercetak. Gunakan terminal lain untuk render.

```sh
npm run brand:validate
npm run render:feed -- --id=feed-001
npm run render:carousel -- --id=carousel-001
npm run render:story -- --id=story-001
npm run render:reels -- --id=reels-001
npm run render:all
npm run validate
npm test
```

Tanpa ID, render memproses contoh saja. Hasil ada di [output/sample-campaign](output/sample-campaign/). Perintah validate memeriksa kalender dan sampel yang telah dirender. Jalankan `npm run brand:audit` saat memperbarui bukti situs. Audit memerlukan internet.

## Panduan
- [Instalasi](docs/INSTALLATION.md) · [Penggunaan dan Insights](docs/USAGE.md) · [Alur konten](docs/CONTENT-WORKFLOW.md)
- [Gambar](docs/IMAGE-RENDERING.md) · [Video](docs/VIDEO-RENDERING.md) · [Pemeriksaan](docs/QUALITY-ASSURANCE.md) · [Hasil](docs/BRAND-CONSISTENCY-REPORT.md)
- [Skill](docs/SKILLS-INVENTORY.md) · [Pembaruan](docs/UPDATING-SKILLS.md) · [Integrasi](docs/OPTIONAL-INTEGRATIONS.md) · [Masalah umum](docs/TROUBLESHOOTING.md)
- [Panduan merek](brand/BRAND-GUIDELINES.md) · [Strategi](strategy/INSTAGRAM-STRATEGY.md) · [Contoh perintah Codex](prompts/)

Seluruh materi adalah draf. Perlu persetujuan pemilik sebelum terbit. Tidak ada fungsi pengiriman pesan, pemasangan iklan, atau publikasi otomatis.
