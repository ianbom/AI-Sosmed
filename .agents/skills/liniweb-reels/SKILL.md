---
name: liniweb-reels
description: "Produksi Reels untuk LiniWeb. Gunakan saat ada permintaan seperti 'Buatkan Reels promosi landing page'."
---

# Produksi Reels
Masukan berupa tema, durasi, aset. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/video/SKILL.md, .agents/skills/social/SKILL.md dan referensi yang relevan.
3. Bagi cerita ke adegan, sinkronkan naskah dan subtitle, render Remotion dan cek FFprobe. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa MP4 H.264, sampul, SRT, naskah. Jalankan `npm run render:reels -- --id=ID` untuk setiap ID yang disiapkan. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] MP4 H.264, sampul, SRT, naskah lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Buatkan Reels promosi landing page”. Contoh lanjutan “Buatkan Reels promosi landing page untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
