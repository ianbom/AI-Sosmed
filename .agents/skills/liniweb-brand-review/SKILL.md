---
name: liniweb-brand-review
description: "Periksa kesesuaian merek untuk LiniWeb. Gunakan saat ada permintaan seperti 'Review apakah desain ini sesuai branding LiniWeb'."
---

# Periksa kesesuaian merek
Masukan berupa ID atau berkas hasil. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/copy-editing/SKILL.md, .agents/skills/image/SKILL.md, .agents/skills/video/SKILL.md dan referensi yang relevan.
3. Bandingkan dengan referensi, ukur kontras dan area aman, catat cacat, render ulang bila diperbaiki. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa docs/BRAND-CONSISTENCY-REPORT.md. Jalankan `npm run brand:validate` untuk pemeriksaan terkait. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] docs/BRAND-CONSISTENCY-REPORT.md lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Review apakah desain ini sesuai branding LiniWeb”. Contoh lanjutan “Review apakah desain ini sesuai branding LiniWeb untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
