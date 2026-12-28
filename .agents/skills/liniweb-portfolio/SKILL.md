---
name: liniweb-portfolio
description: "Tampilkan karya asli untuk LiniWeb. Gunakan saat ada permintaan seperti 'Tampilkan portofolio VYREN'."
---

# Tampilkan karya asli
Masukan berupa entri cases dan aset sumber. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/image/SKILL.md, .agents/skills/video/SKILL.md, .agents/skills/social/SKILL.md dan referensi yang relevan.
3. Cocokkan gambar dengan cases, jelaskan yang terlihat, hindari klaim hubungan klien, render feed dan Reels per ID. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa PNG, MP4 dan caption karya. Jalankan `npm run render:all -- --id=ID` untuk setiap ID yang disiapkan. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] PNG, MP4 dan caption karya lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Tampilkan portofolio VYREN”. Contoh lanjutan “Tampilkan portofolio VYREN untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
