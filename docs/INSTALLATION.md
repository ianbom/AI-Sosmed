# Instalasi

1. Gunakan Node.js 24 dengan npm, Git, Google Chrome dan FFmpeg beserta FFprobe yang mendukung libx264. Python 3.11 diperlukan hanya untuk utilitas Insights. Pastikan `node -v`, `git --version`, `ffmpeg -version` dan `ffprobe -version` berhasil.
2. Jalankan `npm ci` dari root untuk mencocokkan package-lock.json pada salinan baru. Gunakan `npm.cmd` di PowerShell jika skrip .ps1 dibatasi. Jangan menghapus cache atau proyek lain untuk membuat ruang.
3. Jalankan `npm run setup`. Ini memeriksa browser Playwright, FFmpeg, aset, dan skill, menyiapkan browser Remotion serta mengekspor kalender. Remotion memerlukan koneksi saat pengunduhan pertama. Periksa lisensi sesuai pemakaian bisnis. Tidak ada pembelian.
4. Jalankan `npm test`, `npm run render:all`, lalu `npm run validate`. Aset dan font tersimpan lokal. Simpan folder tersembunyi .agents saat menyalin proyek. Untuk memulihkan vendor lihat UPDATING-SKILLS.md.
5. Buka sesi Codex dari root setelah instalasi agar skill lokal ditemukan. Studio berjalan lewat `npm run preview`. Tutup dengan Ctrl+C di terminal Studio.

Diuji pada Windows 11 x64, Node 24.22.0, npm 11.19.1, FFmpeg 8.0.1 dan Remotion 4.0.551. Bila Chrome tidak berada di lokasi standar, tetapkan variabel CHROME_PATH ke executable tepercaya untuk Playwright. Tidak diperlukan kunci API.
