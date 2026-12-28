---
name: liniweb-story
description: "Buat Story interaktif untuk LiniWeb. Gunakan saat ada permintaan seperti 'Buatkan Story untuk meningkatkan konsultasi WhatsApp'."
---

# Buat Story interaktif
Masukan berupa tujuan dan bentuk interaksi. Baca dari root proyek sebelum bekerja.

1. Periksa .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md, brand/business-facts.json. Cocokkan fakta dengan sumber bertanggal.
2. Baca .agents/skills/social/SKILL.md, .agents/skills/community-marketing/SKILL.md dan referensi yang relevan.
3. Susun masalah, wawasan dan aksi, sisakan ruang stiker, cek posisi teks. Gunakan bahasa Indonesia, logo asli, token bersama dan ajakan yang sesuai tujuan. Jangan mengarang bukti.
4. Hasil wajib berupa PNG 1080×1920 dan instruksi stiker. Jalankan `npm run render:story -- --id=ID` untuk setiap ID yang disiapkan. Validasi manual bagian yang tidak dicakup perintah.

## Pemeriksaan
- [ ] Sasaran jelas, sumber dan kualifikasi harga benar, data yang belum ada ditandai.
- [ ] PNG 1080×1920 dan instruksi stiker lengkap. Tinjau visual pada ukuran ponsel, cek tidak ada teks terpotong, uji tautan tanpa mengirim pesan.
- [ ] Simpan draf. Laporkan jalur, pemeriksaan dan batasan. Jangan menerbitkan.

Contoh penggunaan “Buatkan Story untuk meningkatkan konsultasi WhatsApp”. Contoh lanjutan “Buatkan Story untuk meningkatkan konsultasi WhatsApp untuk UMKM di Surabaya dengan tujuan konsultasi WhatsApp, sertakan sumber dan hasil pemeriksaan.”
