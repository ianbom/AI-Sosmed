# Pemeriksaan sebelum penyerahan

1. Jalankan `npm run brand:validate`. Periksa hash aset lokal, nama skill, konteks, dan variabel warna. Cocokkan ulang harga langsung di situs. Hash tidak membuktikan izin penggunaan.
2. Jalankan `npm test`. TypeScript, data kalender, input rusak, 40 pilihan template termasuk sampul, persegi dan kegagalan teks panjang diuji. Pemeriksaan berkas contoh aktif setelah render.
3. Jalankan `npm run render:all` lalu `npm run validate`. Untuk materi baru di luar enam contoh, gunakan opsi `--id=ID`. Gunakan `--force` setelah mengganti browser atau bila hasil lokal rusak. Pantau ruang disk dan periksa log kesalahan.
4. Buka [lembar tinjauan](../output/sample-campaign/contact-sheet.jpg), gambar penuh dan output/previews/. Pastikan pesan utama jelas, satu ajakan cukup, kontras terjaga, logo proporsional, harga terkualifikasi dan sumber tercatat. Baca pada lebar ponsel. Periksa secara manual area stiker dan simulasi grid.
5. Periksa [frame contoh](../output/sample-campaign/frames/) dan kedua MP4. FFprobe memeriksa codec, laju, dimensi, durasi, jumlah frame dan keberadaan audio. FFmpeg memeriksa bagian hitam setidaknya 0,1 detik. Tinjau juga peralihan, kedipan, kelancaran, kejelasan subtitle dan volume bila ada audio. Uji manual dibutuhkan untuk area yang tertutup antarmuka Instagram.
6. Cocokkan hasil dengan data, tulis temuan, perbaiki lalu ulangi pemeriksaan. Jangan menyatakan proses berhasil hanya dari status JSON. Minta persetujuan pemilik terpisah sebelum publikasi.

## Batas pemeriksaan
Playwright menunggu font dan gambar lalu memeriksa persegi pembatas blok dan luapan teks. Pemeriksaan ini belum menggantikan penilaian visual. Pemeriksaan harga mencakup pola Rp dan paket yang tercatat. Kebenaran klaim lain, tanggal promo, hak penggunaan dan kesesuaian audiens tetap ditinjau manusia. Kualitas audio belum diuji karena contoh tanpa audio.
