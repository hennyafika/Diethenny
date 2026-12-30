/* Menu 7 hari yang berulang tiap minggu. Urutan di tiap daftar = hari ke-1 sampai ke-7,
   hari ke-1 jatuh pada MENU_MULAI. Format bahan: "nama|jumlah|satuan|kkal".
   Karbo: [nama, kkal per gram]; gramnya dihitung otomatis dari target kalori. Kalori adalah perkiraan. */
const MENU_MULAI = '2027-01-06';
const NASI = ['Nasi putih matang', 1.3], ROTI = ['Roti tawar', 2.65], UBI = ['Ubi rebus', 0.86], KENTANG = ['Kentang rebus', 0.87];

const MENU = {
  sarapan: [
    { id: 'a1', gambar: ['nasi', 'dadar'], nama: 'Nasi telur dadar', karbo: NASI, bahan: ['Telur|2|butir|150', 'Minyak|1|sdt|40'], cara: 'Kocok telur dengan sedikit garam, lalu dadar.' },
    { id: 'a2', gambar: ['roti', 'telur', 'timun'], nama: 'Roti isi telur rebus', karbo: ROTI, bahan: ['Telur|2|butir|150', 'Mentimun|50|g|8'], cara: 'Rebus telur 10 menit. Iris, lalu selipkan di roti dengan mentimun.' },
    { id: 'a3', gambar: ['ubi', 'telur'], nama: 'Ubi dan telur rebus', karbo: UBI, bahan: ['Telur|2|butir|150'], cara: 'Rebus ubi 20 menit. Masukkan telur di 10 menit terakhir.' },
    { id: 'a4', gambar: ['nasgor', 'telur1'], nama: 'Nasi goreng telur', karbo: NASI, bahan: ['Telur|1|butir|75', 'Kol|50|g|12', 'Minyak|1|sdt|40'], cara: 'Tumis bawang dan telur, masukkan kol dan nasi, beri garam.' },
    { id: 'a5', gambar: ['nasi', 'orak', 'tahu'], nama: 'Nasi orak-arik tahu telur', karbo: NASI, bahan: ['Tahu|75|g|60', 'Telur|1|butir|75', 'Minyak|1|sdt|40'], cara: 'Hancurkan tahu, masak bersama telur sampai kering.' },
    { id: 'a6', gambar: ['roti', 'telur1', 'susu'], nama: 'Roti, telur rebus, dan susu', karbo: ROTI, bahan: ['Telur|1|butir|75', 'Susu rendah lemak|200|ml|90'], cara: 'Rebus telur 10 menit. Makan dengan roti dan susu tanpa gula.' },
    { id: 'a7', gambar: ['kentang', 'telur'], nama: 'Kentang dan telur rebus', karbo: KENTANG, bahan: ['Telur|2|butir|150'], cara: 'Rebus kentang 20 menit. Masukkan telur di 10 menit terakhir.' }
  ],
  siang: [
    { id: 'b1', gambar: ['nasi', 'ayam', 'wortel', 'kol'], kuah: '#fbe6a8', nama: 'Sup ayam wortel kol', karbo: NASI, bahan: ['Dada ayam|120|g|198', 'Wortel|75|g|30', 'Kol|50|g|12'], cara: 'Rebus ayam 15 menit, masukkan sayur, beri bawang putih dan garam.' },
    { id: 'b2', gambar: ['nasi', 'tempe', 'bayam'], nama: 'Tempe kecap dan bayam rebus', karbo: NASI, bahan: ['Tempe|100|g|193', 'Bayam|100|g|23', 'Kecap manis|1|sdm|45', 'Minyak|1|sdt|40'], cara: 'Tumis tempe dengan bawang dan kecap. Rebus bayam 2 menit.' },
    { id: 'b3', gambar: ['nasi', 'kecap', 'timun'], nama: 'Ayam kecap dan mentimun', karbo: NASI, bahan: ['Dada ayam|120|g|198', 'Mentimun|100|g|15', 'Kecap manis|1|sdm|45', 'Minyak|1|sdt|40'], cara: 'Tumis bawang dan ayam, beri kecap dan sedikit air, masak sampai meresap.' },
    { id: 'b4', gambar: ['nasi', 'balado', 'kangkung'], nama: 'Telur balado dan tumis kangkung', karbo: NASI, bahan: ['Telur|2|butir|150', 'Kangkung|100|g|19', 'Cabai dan tomat|75|g|20', 'Minyak|2|sdt|80'], cara: 'Tumis cabai dan tomat, masukkan telur rebus. Tumis kangkung dengan bawang putih.' },
    { id: 'b5', gambar: ['nasi', 'ikan', 'timun', 'sambal'], nama: 'Ikan nila panggang dan mentimun', karbo: NASI, bahan: ['Ikan nila|150|g|192', 'Mentimun|100|g|15', 'Sambal|1|sdm|20', 'Minyak|1|sdt|40'], cara: 'Bumbui ikan dengan garam dan jeruk nipis, panggang di teflon. Boleh diganti lele.' },
    { id: 'b6', gambar: ['nasi', 'ayam', 'tauge', 'kol'], kuah: '#f8d265', nama: 'Soto ayam bening', karbo: NASI, bahan: ['Dada ayam|120|g|198', 'Tauge|50|g|15', 'Kol|50|g|12'], cara: 'Rebus ayam dengan bumbu soto siap pakai, suwir, tambahkan tauge dan kol.' },
    { id: 'b7', gambar: ['nasi', 'ayam', 'buncis'], nama: 'Tumis ayam buncis', karbo: NASI, bahan: ['Dada ayam|120|g|198', 'Buncis|100|g|31', 'Minyak|1|sdt|40'], cara: 'Tumis bawang dan ayam, masukkan buncis, beri garam dan sedikit air.' }
  ],
  malam: [
    { id: 'd1', gambar: ['nasi', 'tahu', 'wortel', 'kol'], nama: 'Tumis tahu wortel kol', karbo: NASI, bahan: ['Tahu|150|g|120', 'Telur|1|butir|75', 'Wortel|50|g|20', 'Kol|50|g|12', 'Minyak|1|sdt|40'], cara: 'Orak-arik telur, masukkan tahu dan sayur sisa siang, beri garam.' },
    { id: 'd2', gambar: ['nasi', 'dadar', 'bayam'], nama: 'Sayur bening bayam dan telur dadar', karbo: NASI, bahan: ['Telur|2|butir|150', 'Bayam|100|g|23', 'Minyak|1|sdt|40'], cara: 'Rebus bayam dengan bawang merah 2 menit. Dadar telurnya.' },
    { id: 'd3', gambar: ['nasi', 'tempe', 'kol', 'wortel'], nama: 'Tempe panggang dan tumis kol', karbo: NASI, bahan: ['Tempe|100|g|193', 'Kol|75|g|18', 'Wortel|50|g|20', 'Minyak|1|sdt|40'], cara: 'Bumbui tempe dengan garam dan bawang putih, panggang di teflon. Tumis sayurnya.' },
    { id: 'd4', gambar: ['nasi', 'ayam', 'kangkung'], nama: 'Ayam panggang dan tumis kangkung', karbo: NASI, bahan: ['Dada ayam|120|g|198', 'Kangkung|100|g|19', 'Minyak|1|sdt|40'], cara: 'Bumbui ayam dengan garam dan bawang putih, panggang di teflon. Kangkungnya masak sekalian saat siang.' },
    { id: 'd5', gambar: ['nasi', 'tahu', 'sawi', 'telur1'], kuah: '#f7ecc4', nama: 'Sup tahu sawi telur', karbo: NASI, bahan: ['Tahu|150|g|120', 'Telur|1|butir|75', 'Sawi putih|100|g|16'], cara: 'Rebus tahu dan sawi 5 menit, tuang telur kocok, beri garam.' },
    { id: 'd6', gambar: ['nasi', 'tahu', 'tauge', 'orak'], nama: 'Tumis tahu tauge', karbo: NASI, bahan: ['Tahu|150|g|120', 'Telur|1|butir|75', 'Tauge|100|g|30', 'Minyak|1|sdt|40'], cara: 'Orak-arik telur, masukkan tahu dan tauge, masak 3 menit.' },
    { id: 'd7', gambar: ['nasi', 'ayam', 'buncis', 'wortel'], kuah: '#fbe6a8', nama: 'Sup ayam buncis wortel', karbo: NASI, bahan: ['Dada ayam|120|g|198', 'Buncis|50|g|15', 'Wortel|50|g|20'], cara: 'Rebus ayam 15 menit, masukkan sayur, beri bawang putih dan garam.' }
  ],
  camilan: [
    { id: 'e1', gambar: ['apel', 'susu'], nama: 'Apel dan susu', bahan: ['Apel|150|g|78', 'Susu rendah lemak|150|ml|67'], cara: 'Pilih susu tanpa gula.' },
    { id: 'e2', gambar: ['pepaya', 'kacang'], nama: 'Pepaya dan kacang rebus', bahan: ['Pepaya|150|g|65', 'Kacang tanah rebus|25|g|80'], cara: 'Kacangnya direbus, bukan digoreng.' },
    { id: 'e3', gambar: ['jeruk', 'susu'], nama: 'Jeruk dan susu', bahan: ['Jeruk|150|g|71', 'Susu rendah lemak|150|ml|67'], cara: 'Makan jeruknya utuh, bukan dijus.' },
    { id: 'e4', gambar: ['semangka', 'kacang'], nama: 'Semangka dan kacang rebus', bahan: ['Semangka|200|g|60', 'Kacang tanah rebus|25|g|80'], cara: 'Kacangnya direbus, bukan digoreng.' },
    { id: 'e5', gambar: ['pepaya', 'susu'], nama: 'Pepaya dan susu', bahan: ['Pepaya|150|g|65', 'Susu rendah lemak|150|ml|67'], cara: 'Pilih susu tanpa gula.' },
    { id: 'e6', gambar: ['apel', 'kacang'], nama: 'Apel dan kacang rebus', bahan: ['Apel|150|g|78', 'Kacang tanah rebus|25|g|80'], cara: 'Kacangnya direbus, bukan digoreng.' },
    { id: 'e7', gambar: ['jeruk', 'kacang'], nama: 'Jeruk dan kacang rebus', bahan: ['Jeruk|150|g|71', 'Kacang tanah rebus|25|g|80'], cara: 'Kacangnya direbus, bukan digoreng.' }
  ]
};
const SLOT = { sarapan: 'Sarapan', siang: 'Makan siang', camilan: 'Camilan', malam: 'Makan malam' };
const PORSI = { sarapan: 0.28, siang: 0.38, malam: 0.34 };
