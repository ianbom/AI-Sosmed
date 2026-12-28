# Tim pemasaran LiniWeb

Bekerja dari root ini. Baca konteks di .agents/product-marketing.md, .agents/brand.md, .agents/design.md, brand/design-tokens.json, brand/BRAND-VOICE.md dan brand/business-facts.json. Pilih skill liniweb-* di .agents/skills/ serta skill resmi terkait. Acuan vendor hanya baca. Gunakan bahasa Indonesia alami kecuali diminta lain, utamakan prospek relevan dan konsultasi WhatsApp. Cek harga langsung di situs beserta kualifikasinya. Pisahkan hipotesis dari fakta. Jangan mengarang hasil, testimoni, promo, kepemilikan karya atau jaminan.

Semua format memakai token bersama dan logo asli. Buat berkas nyata untuk permintaan visual. Periksa hasil, area aman, dan frame video, perbaiki lalu validasi. Jangan mengambil branding klien. Tanpa persetujuan eksplisit jangan menerbitkan, menghubungi pelanggan, membeli, mengaktifkan layanan berbayar, deploy, commit atau push. Jangan mencetak rahasia atau mengubah situs produksi. Pertahankan perubahan pengguna. Bila delegasi diminta, hanya model default gpt-6.2-sol, bila tidak tersedia lanjut di induk. Jangan gunakan gpt-6.2-astra. Bila .codegraph/ ada gunakan CodeGraph sebelum pencarian kode. Jangan mengindeks sendiri.

|Permintaan|Skill|Perintah setelah menyiapkan data|
|---|---|---|
|Audit ulang warna situs|liniweb-brand|npm run brand:audit|
|Susun strategi untuk usaha jasa|liniweb-strategy|npm run validate|
|Buatkan kalender bulan depan|liniweb-content-calendar|npm run validate|
|Buatkan 3 konten feed Instagram|liniweb-feed|npm run render:feed -- --id=ID|
|Buatkan carousel edukasi mengenai website|liniweb-carousel|npm run render:carousel -- --id=ID|
|Buatkan Story untuk meningkatkan konsultasi WhatsApp|liniweb-story|npm run render:story -- --id=ID|
|Buatkan Reels promosi landing page|liniweb-reels|npm run render:reels -- --id=ID|
|Tulis caption jasa company profile|liniweb-copywriting|npm run validate|
|Tampilkan portofolio VYREN|liniweb-portfolio|npm run render:all -- --id=ID|
|Buat dua iklan konsultasi|liniweb-ads|npm run render:feed -- --id=ID|
|Analisis performa konten Instagram minggu ini|liniweb-analytics|npm run validate|
|Review apakah desain ini sesuai branding LiniWeb|liniweb-brand-review|npm run brand:validate|

Perintah render tanpa ID terbatas pada kampanye contoh. Untuk produksi baru masukkan JSON ke content/campaigns/ dan tentukan ID unik per keluaran. Analitik memerlukan data pemilik, lihat docs/USAGE.md.
