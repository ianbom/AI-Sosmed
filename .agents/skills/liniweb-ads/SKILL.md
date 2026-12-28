---
name: liniweb-ads
description: "Rancang variasi iklan tanpa peluncuran untuk LiniWeb. Gunakan saat ada permintaan seperti 'Buat dua iklan konsultasi'."
---

# Rancang variasi iklan tanpa peluncuran
Masukan berupa segmen dan tujuan. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/ad-creative/SKILL.md, .agents/skills/ads/SKILL.md, .agents/skills/ab-testing/SKILL.md dan referensi yang relevan.
3. Bedakan satu variabel, tulis dua versi dan metrik keputusan, simpan draf tanpa mengaktifkan iklan. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa brief A/B dan dua kreatif. Jalankan `npm run render:feed -- --id=ID` untuk setiap ID yang disiapkan. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] brief A/B dan dua kreatif lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Buat dua iklan konsultasi”. Contoh lanjutan “Buat dua iklan konsultasi untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
