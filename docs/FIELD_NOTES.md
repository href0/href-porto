> Historical design notes for the previous branch. See [Beneath the Village](VILLAGE.md) for the current design.

# Field Notes — keputusan desain

Basis perubahan adalah branch redesign/portfolio-v3-almanac pada f4c4fcb. Tujuan utamanya sederhana. Dalam satu layar, pembaca bisa mengenali profesi Herman, melihat contoh pekerjaan, atau mengunduh CV. Pengunjung yang penasaran bisa menjelajahi desa.

[Desktop 1280 × 820](desktop.png) · [Mobile 390 × 820](mobile.png)

## Mengapa memakai satu halaman

Sebelumnya, pengunjung harus memilih bab dan mengenali istilah RPG. Sekarang Projects, Experience, Skills, dan Contact muncul sebagai tautan biasa. URL dengan fragmen bisa dibagikan dan tombol Back mengikuti riwayat browser. Parameter tab, job dan quest lama tetap dibaca untuk entri yang masih tersedia. Tautan ke studi kasus yang ditarik mengarah ke daftar proyek.

Konsekuensinya, halaman lebih panjang. Ringkasan proyek yang bisa dibuka satu per satu membantu pembaca memilih kedalaman informasi. Command palette, audio, kartu bolak-balik dan statistik karakter dilepas karena mengulang navigasi atau meminta perhatian sebelum pembaca melihat karya. Pengguna keyboard bisa melewati peta melalui Skip to projects.

## Pilihan editorial

- Pertanyaan tentang dua toko yang menjual barang terakhir memberi gambaran tentang cara berpikir seorang backend engineer. Contoh inventaris muncul pertama karena keputusan dan konsekuensinya bisa dijelaskan secara konkret.
- Setiap proyek menjawab tiga pertanyaan. Masalah siapa yang ditangani? Apa yang saya kerjakan? Apa konsekuensi keputusan tersebut? Repositori publik memberi pembaca cara memeriksa kode.
- Empat musim dan Rucksack mengingatkan pada Harvest Moon. Job tree memberi sentuhan Ragnarok. Siege drill meminjam gagasan pertahanan Stronghold untuk menjelaskan lonjakan permintaan. Posisi lima di Dota 2 menjadi catatan pribadi di akhir halaman. Pembaca bisa memahami seluruh navigasi tanpa mengenal permainan itu.
- Desa adalah ilustrasi edukatif. Pilih SQL lalu Siege drill untuk melihat dua toko memperebutkan stok terakhir. Tombol proyek membuka catatan inventaris terkait. Simulasi berbasis teks ini tidak mengukur beban, menjalankan server, atau mendokumentasikan arsitektur instansi.

## Mobile dan akses

Pada lebar hingga 940 px, identitas dan dua tindakan utama mendahului ilustrasi. Navigasi memiliki baris sendiri. Kontrol teks di luar SVG menghindari keharusan mengetuk detail gambar yang kecil. Pada 510 px ke bawah, Siege drill mendapat baris penuh. Warna musim bisa diganti tanpa mengubah isi. Animasi bisa dijeda dan menghormati preferensi reduced motion.

## Privasi dan operasi

Riwayat jabatan tetap mencantumkan instansi. Deskripsi dibatasi pada lingkup pekerjaan dan pendekatan umum. Nama perangkat internal, mekanisme autentikasi, topologi, kekurangan sistem lama, nomor telepon serta metrik tanpa bukti dihilangkan dari materi baru. Perubahan ini tidak membersihkan riwayat Git, branch lain, cache, PDF lama, atau situs produksi.

Form dan binding pengiriman email dilepas. Worker mengembalikan 410 untuk jalur API lama. Alamat email publik masih bisa dipanen dan mailto membutuhkan aplikasi email. LinkedIn menjadi alternatif. Jika form diperlukan lagi, sertakan pemeriksaan Origin yang ketat, validasi Turnstile di server dan pembatasan laju sebelum mengaktifkan pengiriman.

## Pemeriksaan sebelum rilis

1. Tinjau ulang jabatan, tanggal, kontribusi, preferensi game dan CV dengan pemilik. Pastikan uraian pekerjaan pemerintah diizinkan untuk publikasi. Jangan menganggap penghilangan detail sama dengan persetujuan instansi.
2. Jalankan pemeriksaan di README. Periksa HTML tanpa JavaScript, teks PDF dan bundle hasil build. Pastikan tidak ada lampiran lama di direktori publik.
3. Uji pada ponsel nyata, termasuk Safari, pembesaran teks, navigasi keyboard, perubahan musim, dan unduhan PDF. Tanyakan kepada pembaca baru apakah mereka bisa menemukan pengalaman dan CV tanpa petunjuk.
4. Verifikasi akun, nama Worker, pemetaan domain dan pengaturan CI sebelum deploy. Pertahankan nama preview dan tanpa rute produksi selama evaluasi. Hapus noindex hanya pada rilis publik yang disetujui.

## Cakupan pengujian lokal

Chromium dengan reduced motion, tinggi 820 px, lebar 320, 360, 390, 768, 950 dan 1280 px. Periksa lebar dokumen, posisi tombol CV, jalur SQL → Siege drill → proyek ERP, persistensi musim setelah reload dan tautan lama ke envx. Gambar di atas merupakan hasil render lokal. Pengujian ini belum mencakup perangkat fisik atau audit aksesibilitas lengkap.
