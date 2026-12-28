---
name: liniweb-analytics
description: "Analisis kinerja Instagram untuk LiniWeb. Gunakan saat ada permintaan seperti 'Analisis performa konten Instagram minggu ini'."
---

# Analisis kinerja Instagram
Masukan berupa ekspor Insights dan tanggal. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/analytics/SKILL.md, .agents/skills/attribution/SKILL.md dan referensi yang relevan.
3. Ikuti docs/USAGE.md dan gunakan python analytics/insights.py pada CSV agregat yang sudah dipetakan. Petakan ID, periksa periode, hitung rasio hanya jika penyebut tersedia, bedakan klik dari prospek. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa laporan analytics dengan rekomendasi. Jalankan `npm run validate` untuk pemeriksaan terkait. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] laporan analytics dengan rekomendasi lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Analisis performa konten Instagram minggu ini”. Contoh lanjutan “Analisis performa konten Instagram minggu ini untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
