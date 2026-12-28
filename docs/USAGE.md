# Penggunaan

## Konten baru
1. Pilih item serupa dari content/calendar/30-day-calendar.json. Salin ke array JSON dalam content/campaigns/nama-kampanye.json. Jangan mengedit sample.json kecuali hendak mengubah daftar enam ID contoh yang juga digunakan Studio.
2. Ganti id, outputPath (output/format/id), tanggal ISO berakhiran +07:00, judul, audiens, tujuan, isi, sumber, CTA, tagar, template dan aset. Gunakan draft dan pending. Untuk format yang berbeda lihat src/schema.ts dan src/templates.json. Aset relatif terhadap brand/assets/. Tulis teks dengan huruf biasa, tanpa HTML.
3. Jalankan `npm run render:all -- --id=ID` dengan ID baru, lalu tinjau hasil, berkas caption dan pratinjau grid. Untuk ID kalender di luar sampel, contoh `npm run render:feed -- --id=feed-003`. Studio menampilkan kalender. Item kampanye tambahan tersedia lewat CLI.
4. Berkas JSON di sebelah hasil mencatat status aktual. Kolom renderStatus pada bahan awal tetap sebagai status masukan. ID contoh dialihkan ke output/sample-campaign/. Persetujuan draf terpisah dari status render.

## Pembaruan
- Kalender Januari merupakan sumber JSON. Setelah mengedit jalankan `npm run setup` untuk menurunkan Markdown dan CSV. Simpan bulan baru di content/campaigns/ dengan ID berbeda agar kalender awal tetap dapat direproduksi.
- Untuk audit ulang jalankan `npm run brand:audit`. Bandingkan folder bertanggal di brand/references/website/ dengan audit sebelumnya. Konfirmasi fakta dari halaman resmi. Perbarui business-facts.json, tanggal, konteks produk, harga dalam konten, lalu ekspor ulang. Jangan menyalin promo tanpa syarat dan masa berlaku.
- Verifikasi asal, lisensi, proporsi, dan fungsi aset pengganti. Simpan sumber dan SHA-256 di brand/assets/sources.json. Gunakan `Get-FileHash -Algorithm SHA256 -LiteralPath brand/assets/logos/navigation.svg` untuk memeriksa berkas. Pakai hex huruf kecil. Sesuaikan brand/design-tokens.json dan cerminkan variabel CSS di brand/brand.css. Jalankan `npm run brand:validate` dan tinjau ulang hasil.

## Insights
Ekspor data melalui akun resmi milik Anda. Petakan ID Instagram ke ID kalender lokal. Buat salinan CSV UTF-8 berkoma, satu baris per ID untuk periode yang sama. Header yang didukung:

```csv
id,reach,saves,shares,profile_visits,clicks,chats,qualified
```

Masukkan bilangan bulat tanpa pemisah ribuan. Kolom kosong berarti belum diketahui. Obrolan dan prospek berasal dari catatan bisnis bila tersedia. Hilangkan seluruh data pribadi. Simpan misalnya analytics/januari.csv lalu jalankan `python analytics/insights.py analytics/januari.csv`. Berkas januari.metrics.json terpisah dan tidak ditimpa. Gunakan liniweb-analytics untuk menggabungkan berdasarkan ID dan membandingkan simpan/jangkauan serta prospek/percakapan ketika penyebut positif. Tanpa ekspor, jangan mengarang hasil.
