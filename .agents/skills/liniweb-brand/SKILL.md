---
name: liniweb-brand
description: "Audit merek dari halaman resmi untuk LiniWeb. Gunakan saat ada permintaan seperti 'Audit ulang warna situs'."
---

# Audit merek dari halaman resmi
Masukan berupa URL dan perubahan aset. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/product-marketing/SKILL.md, .agents/skills/image/SKILL.md dan referensi yang relevan.
3. Pisahkan bukti situs dan Instagram, bandingkan SVG dan CSS, catat perbedaan. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa docs/BRAND-AUDIT.md. Jalankan `npm run brand:audit` untuk pemeriksaan terkait. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] docs/BRAND-AUDIT.md lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Audit ulang warna situs”. Contoh lanjutan “Audit ulang warna situs untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
