> Arsip desain sebelumnya. Lihat [Beneath the Realm](REALM.md) untuk versi aktif.

# Beneath the Village

Versi pertama ini menguji satu gagasan. Bisakah orang memahami kerja seorang backend engineer dengan mencoba membeli karung beras terakhir?

![Desa di desktop](village-desktop.jpg)

[Mobile](village-mobile.jpg) · [Hasil simulasi](market.png) · [Desain sebelumnya](FIELD_NOTES.md)

## Perubahan dari Field Notes

- Pada versi sebelumnya, ilustrasi bisa dilepas tanpa mengubah cara membaca halaman. Kini lumbung di tengah desa menjadi pintu masuk ke persoalan inventaris. Pipa dan katrol di bawah tanah mengantar pembaca ke simulasi. Judul dan akses CV berada di langit, sehingga ruang untuk ilustrasi tidak terpotong oleh kolom teks.
- Ilustrasi baru dibuat dengan generator gambar untuk proyek ini dan dikonversi ke WebP. Sawah bertingkat, atap genteng dan lumbung dipilih untuk memberi karakter lokal. Aset statis ini menampilkan satu suasana. Tidak ada pergantian musim, kamera otomatis, NPC bergerak atau simulasi beban.
- Di ponsel, fokus gambar dipusatkan pada lumbung dan penanda. Navigasi mendapat baris tersendiri. Tautan Play The Last Sack menduplikasi aksi penanda agar detail kecil pada gambar tidak menghambat akses. Animasi penanda berhenti setelah dua siklus dan menghormati reduced motion.
- Pengunjung bisa langsung memilih Projects, Experience, Skills, Contact atau Download CV. Jurnal profesional tetap memakai struktur Field Notes untuk memudahkan pembacaan dan menjaga tautan lama. Tidak perlu memenangkan permainan untuk membuka proyek.

## Model The Last Sack

Dua toko membaca stok awal yang sama. Toko roti memesan lebih dahulu. Dalam skenario pertama, penginapan memakai pembacaan yang sudah usang. Kedua penulis menyimpan nol, tetapi dua tanda terima telah terbit untuk satu karung. Try the fix mengulang urutan yang sama dengan syarat stok masih ada pada saat reservasi.

Model di src/market.ts menghitung ulang keadaan dari tahap dan mode. Ini ilustrasi satu urutan operasi di browser. Tidak ada transaksi database sungguhan, informasi produksi atau klaim bahwa proyek ERP memakai algoritme ini. Tautan ke proyek ERP menunjukkan pengalaman inventaris yang relevan. Reset mengembalikan keadaan awal.

## Verifikasi dan rilis

Ikuti README untuk build dan pengujian. Di Chromium, periksa lebar 320, 360, 390, 768, 950 dan 1280 px. Tekan Enter pada penanda, jalankan kedua skenario, reset, buka proyek ERP, dan periksa tautan lama ke envx. Uji sentuhan dan unduhan PDF juga dilakukan pada emulasi 375 × 667. Uji perangkat fisik dan Safari masih diperlukan.

Jaga nama Worker byhref-village-preview dan noindex selama tahap pratinjau. Pastikan tujuan deployment dan izin publikasi materi profesional sebelum rilis. Tidak ada perubahan pada CV dan kebijakan kontak dari versi Field Notes.
