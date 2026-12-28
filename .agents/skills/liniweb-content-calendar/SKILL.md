---
name: liniweb-content-calendar
description: "Jadwalkan konten Instagram untuk LiniWeb. Gunakan saat ada permintaan seperti 'Buatkan kalender bulan depan'."
---

# Jadwalkan konten Instagram
Masukan berupa rentang tanggal dan frekuensi. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/social/SKILL.md, .agents/skills/content-strategy/SKILL.md dan referensi yang relevan.
3. Susun matriks topik dan funnel, isi setiap item lengkap dalam WIB, ekspor ulang MD dan CSV. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa content/calendar/30-day-calendar.json. Jalankan `npm run validate` untuk pemeriksaan terkait. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] content/calendar/30-day-calendar.json lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Buatkan kalender bulan depan”. Contoh lanjutan “Buatkan kalender bulan depan untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
