# Diethenny

Aplikasi pemantau diet harian dengan menu Indonesia tanpa pisang dan olahraga di rumah tanpa alat. Web app statis, tanpa akun dan tanpa server.

- **Hari ini:** menu, sisa kalori, makanan lain, air, olahraga, dan berat badan
- **Menu:** menu sederhana 7 hari yang berulang tiap minggu, dengan porsi, cara masak, dan daftar belanja
- **Olahraga:** 20 gerakan dengan peragaan animasi, 7 program terpandu (waktu, istirahat, suara), dan jadwal mingguan
- **Berat:** grafik berat dibanding rencana, skala BMI, tahapan target, dan riwayat
- **Atur:** profil, tenggat, makanan yang dihindari, dan cadangan data

Pengaturan awal: perempuan 33 tahun, 160 cm, 80 kg ke 60 kg, mulai 6 Januari 2027, target 30 September 2027.

## Cara memakai

Buka https://diethenny.vercel.app di HP, lalu pilih **Tambahkan ke layar utama**.
Untuk mencoba di komputer, unduh repo ini lalu buka `index.html`.

Setiap perubahan di `main` otomatis di-deploy ke Vercel.

Catatan harian hanya tersimpan di browser perangkat, tidak dikirim ke mana pun.

## Perhitungan

Kebutuhan kalori memakai rumus Mifflin-St Jeor dikali tingkat aktivitas. Defisit mengikuti sisa
berat dan sisa hari, dibatasi 30% dari kebutuhan, dengan target minimum 1.200 kkal. Kalori makanan
adalah perkiraan. Aplikasi ini bukan pengganti nasihat dokter atau ahli gizi.

Menu dapat diubah di `menu.js`, gerakan dan jadwal di `gerak.js`, ilustrasi makanan di `gambar.js`.
Semua ilustrasi dibuat khusus untuk aplikasi ini. Font Rubik memakai lisensi SIL OFL (`font/LICENSE`).
