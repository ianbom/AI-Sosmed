# Gambar
React dirakit esbuild dalam memori. Playwright memuat aset lokal, menunggu font dan gambar, memeriksa batas elemen, kemudian menyimpan PNG. Pemanggilan tanpa ID menggunakan sampel terkait.

```sh
npm run render:feed -- --id=feed-002
npm run render:carousel -- --id=carousel-001
npm run render:story -- --id=story-001
```

Feed dan carousel 1080×1350, Story dan sampul Reels 1080×1920. Gunakan square bernilai true untuk feed 1080×1080. slides berisi pasangan judul dan isi. emphasis menyorot akhiran judul yang cocok. Aset karya berasal dari portfolio/ dan kolom portfolioLabel. Batasi foto dan tangkapan layar pada yang berizin.

Nama template per format ada di src/templates.json. Ubah template pada item dahulu. Untuk geometri baru sesuaikan layouts dan tampilan di src/Poster.tsx serta komponen src/Brand.tsx. Gunakan token visual yang sama. safe adalah array piksel atas, kanan, bawah, kiri, mengikuti design-tokens.json bila kosong. output/previews/ berisi potongan tengah 3:4 untuk memeriksa grid. Potongan ini simulasi dan bisa berbeda dari aplikasi Instagram.
