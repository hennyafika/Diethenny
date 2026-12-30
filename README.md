# Diethenny

Aplikasi pemantau diet harian dengan menu Indonesia tanpa pisang. Web app statis, tanpa akun dan tanpa server.

- **Hari ini:** menu, sisa kalori, makanan lain, air, olahraga, dan berat badan
- **Menu:** rencana 7 hari dengan porsi, cara masak, dan daftar belanja
- **Progres:** grafik berat dibanding rencana, tahapan target, dan riwayat
- **Pengaturan:** profil, tenggat, makanan yang dihindari, dan cadangan data

Pengaturan awal: perempuan 33 tahun, 80 kg ke 60 kg, tenggat 31 Desember 2027.

## Cara memakai

Unduh repo ini lalu buka `index.html`. Untuk dipakai di HP, deploy ke Vercel (tanpa build) atau aktifkan GitHub Pages di
**Settings → Pages → Deploy from a branch → main / (root)**, buka alamatnya, lalu pilih
**Tambahkan ke layar utama**.

Catatan harian hanya tersimpan di browser perangkat, tidak dikirim ke mana pun.

## Perhitungan

Kebutuhan kalori memakai rumus Mifflin-St Jeor dikali tingkat aktivitas. Defisit mengikuti sisa
berat dan sisa hari, dibatasi 25% dari kebutuhan, dengan target minimum 1.200 kkal. Kalori makanan
adalah perkiraan. Aplikasi ini bukan pengganti nasihat dokter atau ahli gizi.

Menu dapat diubah di `menu.js`.
