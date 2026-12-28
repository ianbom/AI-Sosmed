# Pembaruan skill
Salinan resmi berada di .agents/skills/. Sumber dipisahkan di vendor/marketingskills. Jika belum ada, jalankan `git clone https://github.com/coreyhaines31/marketingskills.git vendor/marketingskills`. Untuk mereproduksi versi awal gunakan SHA di SKILLS-INVENTORY.md. Jangan menimpa direktori yang sudah ada.

1. Periksa `git -C vendor/marketingskills remote -v`, `git -C vendor/marketingskills rev-parse HEAD` dan `git -C vendor/marketingskills status --short`. Hentikan pembaruan vendor bila remote berbeda atau ada perubahan lokal.
2. Ambil referensi dengan `git -C vendor/marketingskills fetch origin`. Bandingkan `git -C vendor/marketingskills diff --stat HEAD FETCH_HEAD`. Baca perubahan README, AGENTS, lisensi, scripts, tools dan SKILL.md. Jangan menjalankan skrip pihak ketiga tanpa peninjauan.
3. Setelah menilai kompatibilitas, gunakan `git -C vendor/marketingskills merge --ff-only FETCH_HEAD` bila riwayat mendukung. Clone awal dangkal, gunakan fetch --unshallow jika perlu. Simpan salinan versi lama di luar jalur skill.
4. Ikuti opsi salin manual README. Identifikasi folder resmi dengan SKILL.md, bandingkan dengan salinan lama, ganti hanya folder resmi yang tidak dimodifikasi. Hindari benturan nama liniweb-*. Sertakan lisensi dan referensi. Jangan menghapus skill lama otomatis.
5. Perbarui inventaris, SHA, tanggal, pemicu dan referensi skill khusus. Jalankan `npm run brand:validate` dan `npm test`. Mulai sesi Codex baru. Pulihkan cadangan bila validasi gagal.
