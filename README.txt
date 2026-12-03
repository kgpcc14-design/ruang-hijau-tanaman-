RUANG HIJAU — WEBSITE 6 QR CODE TANAMAN

ISI PROYEK
- index.html       Halaman utama dan detail tanaman
- style.css        Desain modern, responsif, dan animasi
- app.js           Data tanaman, navigasi, dan QR Code dinamis
- assets/          Foto tanaman yang dikirim

CARA MENJALANKAN
1. Ekstrak file ZIP.
2. Buka folder proyek.
3. Jalankan index.html melalui browser untuk melihat tampilan.
   Untuk pengujian terbaik, gunakan server lokal atau unggah ke hosting.

CARA MENDAPATKAN QR CODE YANG BISA DIPINDAI
1. Unggah seluruh isi folder proyek ke hosting statis (misalnya Netlify).
2. Buka URL website yang sudah online.
3. Pilih kartu tanaman, lalu QR Code khusus tanaman akan dibuat otomatis.
4. Klik "Unduh QR Code" untuk menyimpan gambar QR.
5. Cetak QR Code dan pasang pada tanaman yang sesuai.

PENTING
- QR Code memakai alamat website yang sedang dibuka. Karena itu QR Code final baru benar-benar mengarah ke alamat publik setelah website di-hosting.
- QR Code dibuat menggunakan pustaka QRCode.js dari CDN, sehingga pembuatan QR memerlukan koneksi internet.
- Enam halaman memakai parameter URL ?plant=... agar setiap QR langsung membuka tanaman yang sesuai.
- "Pangkas Kuning" masih memakai nama lokal. Nama ilmiah dan manfaat khusus sengaja ditandai belum terkonfirmasi agar tidak memberi informasi botani yang keliru.
- Foto kumis kucing, kastuba, lidah buaya, krisan, Lili Paris, dan foto tanaman yang disebut Pangkas Kuning menggunakan foto yang dikirim di percakapan.
