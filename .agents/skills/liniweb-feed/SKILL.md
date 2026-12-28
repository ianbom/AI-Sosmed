---
name: liniweb-feed
description: "Buat poster feed untuk LiniWeb. Gunakan saat ada permintaan seperti 'Buatkan 3 konten feed Instagram'."
---

# Buat poster feed
Masukan berupa topik, audiens, jumlah. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/social/SKILL.md, .agents/skills/image/SKILL.md, .agents/skills/copywriting/SKILL.md dan referensi yang relevan.
3. Susun satu hook dan manfaat, pilih template feed, isi JSON, render per ID. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa PNG 1080×1350 dan caption. Jalankan `npm run render:feed -- --id=ID` untuk setiap ID yang disiapkan. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] PNG 1080×1350 dan caption lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Buatkan 3 konten feed Instagram”. Contoh lanjutan “Buatkan 3 konten feed Instagram untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
