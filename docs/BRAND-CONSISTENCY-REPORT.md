# Laporan konsistensi LiniWeb · 28 Desember 2026

**Status** — Draf berhasil dirender dan ditinjau lokal. Tidak dipublikasikan.

[Semua contoh](../output/sample-campaign/contact-sheet.jpg) · [Audit dan bukti](BRAND-AUDIT.md) · [Inventaris](SKILLS-INVENTORY.md) · [Penggunaan](USAGE.md)

## Ringkasan
- 53 skill resmi pada commit 52e78c716af775e50b80f72025413872aa0b09b5 disalin sesuai petunjuk manual. 12 skill LiniWeb lolos quick_validate.py. Komponen visual memakai React, TypeScript, Playwright, Remotion dan FFmpeg lokal.
- 58 item Januari 2027 dalam JSON, CSV dan Markdown. 8 feed, 8 carousel, 12 Reels, 30 konsep Story. Pemeriksaan mencocokkan ID, caption, slide, adegan dan referensi antara ekspor. Seluruh waktu terjadwal merupakan eksperimen WIB.
- Website memakai Manrope, ink #1A1A1A, brand #FF620A dan permukaan #F5F4F6. Canvas dan objek metalik asli dipakai untuk latar serta ornamen. Instrument Sans dan Great Vibes tersimpan beserta OFL. Foto profil LW dan logo navigasi berbeda. Contoh memakai simbol navigasi di kotak gelap dengan nama merek sebagai teks pendamping.
- Harga awal situs saat audit, Landing Page mulai dari Rp1.000.000, Company Profile mulai dari Rp1.500.000, E-Commerce mulai dari Rp2.500.000. Harga merupakan estimasi awal dan dapat berubah sesuai kebutuhan fitur serta kompleksitas proyek. Custom Website sesuai kebutuhan.

## Hasil kampanye contoh

|Bahan|Berkas|Pemeriksaan|
|---|---|---|
|Instagram dan website|[feed-001](../output/sample-campaign/feed-001.png)|1080×1350, fokus pada peran tiap kanal|
|Lima tanda|[slide pembuka](../output/sample-campaign/carousel-001-01.png) hingga slide 07|7 PNG 1080×1350, nomor dan ajakan diperiksa|
|Story|[bagian pertama](../output/sample-campaign/story-001-01.png) sampai 03|3 PNG 1080×1920, kontras bagian kedua diperbaiki|
|Reels edukasi|[video](../output/sample-campaign/reels-001.mp4) dan [sampul](../output/sample-campaign/reels-001-cover.png)|25 detik, 750 frame, 6 adegan|
|VYREN|[feed](../output/sample-campaign/feed-002.png), [video](../output/sample-campaign/reels-002.mp4), [sampul](../output/sample-campaign/reels-002-cover.png)|Gambar resmi tanpa pewarnaan ulang. 25 detik, 750 frame, 6 adegan|

Total 14 PNG termasuk dua sampul dan 2 MP4 H.264 1080×1920 30 fps yuv420p. Caption, SRT, storyboard, narasi, manifest status dan 12 frame pemeriksaan ada di folder yang sama. Video tanpa audio. Sampul VYREN disertakan agar konsisten dengan keluaran Reels lainnya.

## Hasil pengujian
- Empat kelompok uji Node dan pemeriksaan TypeScript lulus. Kasus negatif mencakup ID, kolom wajib, aset, format, harga, tanggal, durasi, luapan dan jalur yang tidak valid.
- Pemeriksaan kalender dilakukan di Chromium. Semua 40 pilihan template termasuk sampul diperiksa. Untuk video, 72 pratinjau adegan dari 12 entri kalender ditinjau selama produksi. Render MP4 penuh terbatas pada dua contoh. Tidak ada segmen hitam yang terdeteksi pada keduanya.
- Perbaikan meliputi kontras Story, pewarnaan objek melalui aset lokal, ruang template showcase, variasi langkah, arah gulir, serta konversi rentang warna yuvj420p ke yuv420p. Setelah revisi, lembar tinjauan dibuat ulang.
- Impor Insights diuji dengan masukan sintetis. Kinerja nyata belum tersedia. Promo, testimoni, relasi komersial VYREN, caption lengkap Instagram dan interaksi pengguna belum dikonfirmasi. Tidak ada layanan berbayar atau akses akun yang diaktifkan. Penggunaan Remotion mengikuti keterangan pemilik tentang lisensi yang sudah ada.

## Penggunaan berikutnya
Buka README.md, pilih salah satu prompt, render per ID dan jalankan prosedur QUALITY-ASSURANCE.md. Periksa ulang aturan lisensi, penawaran dan persetujuan pemilik sebelum publikasi.
