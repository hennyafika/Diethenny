/* Data menu. Format bahan: "nama|jumlah|satuan|kkal". Karbo: [nama, kkal per gram];
   gramnya dihitung otomatis dari target kalori. Kalori adalah perkiraan. */
const NASI = ['Nasi putih matang', 1.3], MERAH = ['Nasi merah matang', 1.1], KENTANG = ['Kentang rebus', 0.87],
  UBI = ['Ubi rebus', 0.86], ROTI = ['Roti gandum', 2.5], OAT = ['Oatmeal kering', 3.8], JAGUNG = ['Jagung rebus', 0.96],
  BIHUN = ['Bihun matang', 1.1], LONTONG = ['Lontong', 1.3];

const MENU = {
  sarapan: [
    { id: 's1', nama: 'Oatmeal susu & pepaya', karbo: OAT, bahan: ['Susu rendah lemak|200|ml|90', 'Pepaya|150|g|65', 'Telur|1|butir|75'], cara: 'Masak oatmeal dengan susu 3–5 menit, beri potongan pepaya. Telurnya direbus.' },
    { id: 's2', nama: 'Nasi telur dadar sayur', karbo: NASI, bahan: ['Telur|2|butir|150', 'Bayam|75|g|17', 'Minyak|1|sdt|40'], cara: 'Kocok telur dengan bayam iris, dadar dengan 1 sdt minyak.' },
    { id: 's3', nama: 'Roti gandum telur & tomat', karbo: ROTI, bahan: ['Telur|2|butir|150', 'Tomat|100|g|18', 'Mentimun|100|g|15'], cara: 'Panggang roti, isi dengan telur rebus, tomat, dan mentimun.' },
    { id: 's4', nama: 'Ubi rebus, telur & edamame', karbo: UBI, bahan: ['Telur|1|butir|75', 'Edamame kupas|80|g|97'], cara: 'Rebus ubi dan telur, sajikan dengan edamame.' },
    { id: 's5', nama: 'Bubur ayam rumahan', karbo: NASI, bahan: ['Dada ayam|75|g|124', 'Telur|1|butir|75', 'Daun bawang|10|g|3'], cara: 'Masak nasi dengan air kaldu sampai jadi bubur, beri suwiran ayam. Tanpa kerupuk dan cakwe.' },
    { id: 's6', nama: 'Lontong sayur ringan', karbo: LONTONG, bahan: ['Labu siam|100|g|20', 'Telur|1|butir|75', 'Tahu|75|g|60', 'Santan encer|50|ml|50'], cara: 'Rebus labu siam dan tahu dengan bumbu kuning dan santan encer.' },
    { id: 's7', nama: 'Kentang rebus & orak-arik telur', karbo: KENTANG, bahan: ['Telur|2|butir|150', 'Wortel|50|g|20', 'Minyak|1|sdt|40'], cara: 'Orak-arik telur dengan wortel serut, sajikan dengan kentang rebus.' },
    { id: 's8', nama: 'Oatmeal gurih ayam jamur', karbo: OAT, bahan: ['Dada ayam|75|g|124', 'Jamur|50|g|14', 'Bayam|50|g|12'], cara: 'Tumis ayam dan jamur tanpa minyak, masukkan air dan oatmeal, terakhir bayam.' }
  ],
  siang: [
    { id: 'l1', nama: 'Ayam bakar kecap & lalapan', karbo: NASI, bahan: ['Dada ayam|120|g|198', 'Kecap manis|1|sdm|45', 'Mentimun|100|g|15', 'Kol|50|g|12'], cara: 'Lumuri ayam dengan bawang putih dan kecap, panggang di teflon sampai matang.' },
    { id: 'l2', nama: 'Pepes ikan & sayur asem', karbo: MERAH, bahan: ['Ikan kembung|100|g|167', 'Kacang panjang|50|g|24', 'Labu siam|75|g|15', 'Jagung manis|50|g|48'], cara: 'Bumbui ikan, bungkus aluminium foil, kukus 25 menit. Rebus sayur dengan asam jawa.' },
    { id: 'l3', nama: 'Gado-gado telur tahu', karbo: LONTONG, bahan: ['Telur|1|butir|75', 'Tahu|75|g|60', 'Kacang panjang|50|g|24', 'Tauge|50|g|15', 'Kol|50|g|12', 'Bumbu kacang|25|g|120'], cara: 'Rebus semua sayur. Siram bumbu kacang secukupnya, tanpa kerupuk.' },
    { id: 'l4', nama: 'Tumis daging sapi brokoli', karbo: NASI, bahan: ['Daging sapi tanpa lemak|100|g|200', 'Brokoli|150|g|51', 'Minyak|1|sdt|40'], cara: 'Tumis bawang putih dan daging, masukkan brokoli, bumbui saus tiram sedikit.' },
    { id: 'l5', nama: 'Soto ayam bening', karbo: NASI, bahan: ['Dada ayam|120|g|198', 'Telur|½|butir|38', 'Tauge|50|g|15', 'Kol|50|g|12'], cara: 'Rebus ayam dengan kunyit, serai, dan bawang. Suwir, siram kuah bening.' },
    { id: 'l6', nama: 'Tuna balado & tumis buncis', karbo: MERAH, bahan: ['Tuna|120|g|158', 'Buncis|100|g|31', 'Cabai & tomat|75|g|20', 'Minyak|2|sdt|80'], cara: 'Panggang tuna, siram balado. Tumis buncis dengan bawang putih.' },
    { id: 'l7', nama: 'Pecel sayur & tempe bacem', karbo: NASI, bahan: ['Tempe|75|g|145', 'Bayam|75|g|17', 'Tauge|50|g|15', 'Kacang panjang|50|g|24', 'Bumbu kacang|20|g|96'], cara: 'Rebus sayur sebentar. Panggang tempe di teflon, bukan digoreng.' },
    { id: 'l8', nama: 'Sup ayam kentang wortel', karbo: KENTANG, bahan: ['Dada ayam|130|g|214', 'Wortel|75|g|30', 'Kol|50|g|12', 'Buncis|50|g|15'], cara: 'Rebus ayam sampai empuk, masukkan sayuran, bumbui bawang putih dan pala.' },
    { id: 'l9', nama: 'Nila bakar & cah kangkung', karbo: NASI, bahan: ['Ikan nila|150|g|192', 'Kangkung|150|g|29', 'Minyak|1|sdt|40', 'Sambal|1|sdm|20'], cara: 'Bakar nila dengan jeruk nipis dan bumbu kuning. Tumis kangkung cepat dengan api besar.' }
  ],
  malam: [
    { id: 'm1', nama: 'Sup tahu, telur & sayur', karbo: NASI, bahan: ['Tahu|150|g|120', 'Telur|1|butir|75', 'Sawi putih|100|g|16', 'Wortel|50|g|20'], cara: 'Rebus kaldu dan sayur, masukkan tahu, terakhir telur kocok.' },
    { id: 'm2', nama: 'Capcay ayam', karbo: MERAH, bahan: ['Dada ayam|100|g|165', 'Brokoli|75|g|26', 'Wortel|50|g|20', 'Kembang kol|75|g|19', 'Minyak|1|sdt|40'], cara: 'Tumis ayam, masukkan semua sayur dan sedikit air, masak sampai matang tapi renyah.' },
    { id: 'm3', nama: 'Ikan kukus jahe & pakcoy', karbo: NASI, bahan: ['Ikan dori|150|g|135', 'Pakcoy|150|g|20', 'Minyak wijen|1|sdt|40', 'Kecap asin|1|sdt|4'], cara: 'Kukus ikan dengan jahe 12 menit, siram kecap asin dan minyak wijen.' },
    { id: 'm4', nama: 'Bihun kuah ayam sawi', karbo: BIHUN, bahan: ['Dada ayam|120|g|198', 'Sawi hijau|100|g|20', 'Tauge|50|g|15'], cara: 'Rebus ayam jadi kaldu, masukkan bihun dan sawi, bumbui bawang putih.' },
    { id: 'm5', nama: 'Orek tempe & sayur bening', karbo: NASI, bahan: ['Tempe|100|g|193', 'Bayam|100|g|23', 'Kecap manis|½|sdm|23', 'Minyak|½|sdt|20'], cara: 'Tumis tempe dengan kecap. Rebus bayam dengan bawang merah dan temu kunci.' },
    { id: 'm6', nama: 'Salad ayam panggang & kentang', karbo: KENTANG, bahan: ['Dada ayam|120|g|198', 'Selada|75|g|11', 'Tomat|75|g|14', 'Minyak zaitun|1|sdt|40'], cara: 'Panggang ayam dan iris. Campur sayur dengan minyak zaitun dan jeruk nipis.' },
    { id: 'm7', nama: 'Udang tumis jagung muda', karbo: MERAH, bahan: ['Udang kupas|150|g|149', 'Jagung muda|75|g|20', 'Buncis|75|g|23', 'Minyak|1|sdt|40'], cara: 'Tumis bawang putih, udang, lalu sayur. Masak 5 menit saja supaya udang tidak alot.' },
    { id: 'm8', nama: 'Sup ikan kuah kuning & jagung', karbo: JAGUNG, bahan: ['Ikan kakap|150|g|150', 'Tomat|75|g|14', 'Kemangi|20|g|5', 'Minyak|1|sdt|40'], cara: 'Tumis bumbu kuning, beri air, masukkan ikan dan tomat, terakhir kemangi.' },
    { id: 'm9', nama: 'Tumis tahu buncis ayam cincang', karbo: NASI, bahan: ['Tahu|100|g|80', 'Ayam cincang|75|g|110', 'Buncis|100|g|31', 'Minyak|1|sdt|40'], cara: 'Tumis ayam cincang, masukkan buncis dan tahu, bumbui saus tiram sedikit.' }
  ],
  camilan: [
    { id: 'c1', nama: 'Apel & kacang almond', bahan: ['Apel|150|g|78', 'Almond|12|g|70'], cara: 'Potong apel, makan dengan sekitar 10 butir almond.' },
    { id: 'c2', nama: 'Yogurt plain & stroberi', bahan: ['Yogurt plain|150|g|92', 'Stroberi|120|g|38'], cara: 'Pilih yogurt tanpa gula tambahan.' },
    { id: 'c3', nama: 'Pepaya & telur rebus', bahan: ['Pepaya|180|g|77', 'Telur|1|butir|75'], cara: 'Sajikan pepaya dingin.' },
    { id: 'c4', nama: 'Edamame rebus', bahan: ['Edamame kupas|120|g|145'], cara: 'Rebus 5 menit, beri sedikit garam.' },
    { id: 'c5', nama: 'Jeruk & kacang rebus', bahan: ['Jeruk|150|g|71', 'Kacang tanah rebus|25|g|80'], cara: 'Kacangnya direbus, bukan digoreng.' },
    { id: 'c6', nama: 'Alpukat susu tanpa gula', bahan: ['Alpukat|60|g|96', 'Susu rendah lemak|125|ml|56'], cara: 'Blender dengan es batu, tanpa gula dan susu kental manis.' },
    { id: 'c7', nama: 'Semangka & keju', bahan: ['Semangka|250|g|75', 'Keju cheddar|20|g|80'], cara: 'Sajikan dingin.' }
  ]
};
const SLOT = { sarapan: 'Sarapan', siang: 'Makan siang', camilan: 'Camilan', malam: 'Makan malam' };
const PORSI = { sarapan: 0.28, siang: 0.38, malam: 0.34 };
if (typeof module !== 'undefined') module.exports = { MENU, SLOT, PORSI };
