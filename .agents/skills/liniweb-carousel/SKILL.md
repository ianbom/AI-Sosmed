---
name: liniweb-carousel
description: "Rancang carousel edukasi untuk LiniWeb. Gunakan saat ada permintaan seperti 'Buatkan carousel edukasi mengenai website'."
---

# Rancang carousel edukasi
Masukan berupa masalah dan urutan ide. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/social/SKILL.md, .agents/skills/copywriting/SKILL.md dan referensi yang relevan.
3. Buka dengan pertanyaan, satu poin tiap slide, tutup CTA, periksa nomor dan geser. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa PNG 1080×1350 berurutan dan caption. Jalankan `npm run render:carousel -- --id=ID` untuk setiap ID yang disiapkan. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] PNG 1080×1350 berurutan dan caption lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Buatkan carousel edukasi mengenai website”. Contoh lanjutan “Buatkan carousel edukasi mengenai website untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
