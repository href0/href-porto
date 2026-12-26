# Beneath the Realm

Portfolio ini memakai empat kota fantasi orisinal. Kota bisa diganti dari deretan tujuan di bawah ilustrasi. Crownmarket menjadi tampilan pertama karena bangunan guild di pusat ibu kota memberi titik awal yang jelas. Pilihan terakhir disimpan di browser jika penyimpanan lokal tersedia.

![Crownmarket](realm-desktop.jpg)

![Perbandingan empat kota pada layar 390 px](towns.jpg)

[Starwell di mobile](realm-mobile.jpg) · [Simulasi inventaris](realm-market.png) · [Versi desa sebelumnya](VILLAGE.md)

| Tujuan | Ciri visual | Simulasi |
| --- | --- | --- |
| [Crownmarket](../public/crownmarket.webp) | Kota kerajaan, menara dan panji biru | The Last Sack · Orkestrasi transaksi |
| [Starwell](../public/starwell.webp) | Kota penyihir, atap ungu dan kristal | Portal Check · Validasi otomatis |
| [Tidewick](../public/tidewick.webp) | Pelabuhan dagang dan gudang | Lost Receipt · Pengiriman ulang |
| [Pinebough](../public/pinebough.webp) | Pegunungan, balai kayu dan pemanah | Silent Watch · Observabilitas |

## Keputusan desain

Ragnarok Online menjadi referensi untuk membedakan fungsi kota. Nama, ilustrasi dan cerita merupakan interpretasi baru. Empat ilustrasi statis dibuat dengan generator gambar dan dikonversi ke WebP. Aplikasi hanya meminta latar tujuan aktif. Tidak ada musik atau aset yang diambil dari game.

Bangunan guild, stok dan ruang kristal di bawah kota berada di sumbu yang sama. Ponsel mempertahankan komposisi ini meski sisi panorama terpotong. Penanda misi punya tautan alternatif Play di dekat pemilih kota. Pengunjung tetap bisa langsung membuka proyek, pengalaman, skill, kontak, dan CV.

## Empat simulasi lokal

![Empat simulasi mobile](quests.png)

- **Crownmarket** — Bandingkan penjualan tanpa dan dengan reservasi bersyarat. Setelah Try the fix dan dua pesanan, pembayaran pertama gagal. Pilih pelepasan stok atau ulangi pembayaran. Tindakan kompensasi mengembalikan ketersediaan.
- **Starwell** — Masukkan nomor port lalu jalankan preflight. Nilai bawaan gagal. Uji 8080 untuk melewati pemeriksaan. Simulasi hanya memeriksa format dan rentang.
- **Tidewick** — Kirim ulang pesan TW-07 setelah konfirmasi hilang. Bandingkan jumlah pengiriman sebelum dan sesudah pemeriksaan ID.
- **Pinebough** — Periksa arus masuk dan kapasitas pekerja. Majukan waktu saat pekerja mati, mulai ulang, dan amati antrean terkuras dua pesan per menit.

Semua contoh berjalan di browser. Tautan proyek menunjukkan pekerjaan terkait dan tidak menyatakan bahwa simulasi mereproduksi sistem produksi.
 Berpindah kota mengulang simulasi. Studi kasus, data pekerjaan dan CV tetap sama di mana pun.

## Verifikasi

Jalankan perintah di README. Pilih empat kota, muat ulang, periksa gambar dan label aktif. Buka penanda lewat keyboard, coba dua alur penjualan dan tautan ERP, lalu uji CV di layar kecil. Periksa perubahan tampilan saat penyimpanan lokal dinonaktifkan. Preview memakai byhref-realms-preview dengan noindex.
