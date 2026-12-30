/* Gerakan olahraga: peragaan animasi (rangka 2D) dan panduannya.
   Pose: p pinggul, t kemiringan badan (0 tegak), n leher, a [tangan dekat, jauh], k [kaki dekat, jauh], f sudut telapak. */
const P = (p, t, n, a, k, f = [0, 0]) => ({ p, t, n, a, k, f });
const tegak = P([160, 105], 0, 4, [[164, 102], [160, 102]], [[163, 187], [156, 187]]);
const merangkak = P([130, 146], 77, 8, [[188, 189], [184, 189]], [[88, 188], [90, 188]], [165, 165]);
const plankTinggi = P([160, 152], 71, 6, [[214, 189], [210, 189]], [[80, 180], [82, 180]], [95, 95]);
const telentang = P([150, 181], -90, 0, [[94, 127], [97, 127]], [[192, 140], [189, 142]], [-20, -20]);

const GERAK = {
  jalan: { nama: 'Jalan di tempat', area: 'Kardio', kunci: [
      [P([160, 105], 3, 3, [[146, 88], [194, 64]], [[194, 148], [158, 187]], [15, 0]), .4], [P([160, 105], 3, 3, [[170, 88], [170, 88]], [[163, 187], [156, 187]]), .3],
      [P([160, 105], 3, 3, [[194, 64], [146, 88]], [[163, 187], [192, 148]], [0, 15]), .4], [P([160, 105], 3, 3, [[170, 88], [170, 88]], [[163, 187], [156, 187]]), .3]],
    langkah: ['Berdiri tegak, perut sedikit dikencangkan.', 'Angkat lutut bergantian setinggi yang nyaman.', 'Ayunkan tangan berlawanan dengan kaki.'], tip: 'Mendaratlah pelan dengan telapak kaki penuh.', mudah: 'Angkat lutut lebih rendah.' },
  langkah: { nama: 'Langkah samping', area: 'Kardio', depan: 1, kunci: [
      [P([160, 105], 0, 0, [[188, 98], [132, 98]], [[169, 187], [151, 187]]), .5], [P([172, 108], 0, 0, [[206, 8], [138, 8]], [[208, 187], [151, 187]]), .5],
      [P([160, 105], 0, 0, [[188, 98], [132, 98]], [[169, 187], [151, 187]]), .5], [P([148, 108], 0, 0, [[182, 8], [114, 8]], [[169, 187], [112, 187]]), .5]],
    langkah: ['Berdiri dengan kaki rapat.', 'Langkahkan satu kaki ke samping sambil mengangkat kedua tangan.', 'Kembali ke tengah, lalu ganti sisi.'], tip: 'Tidak perlu melompat, cukup melangkah.', mudah: 'Angkat tangan hanya setinggi bahu.' },
  squat: { nama: 'Squat', area: 'Kaki', kunci: [
      [P([160, 105], 2, 3, [[190, 66], [188, 68]], [[164, 187], [156, 187]]), 1.1, .2], [P([130, 144], 36, -12, [[198, 92], [196, 94]], [[164, 187], [156, 187]]), 1.1, .3]],
    langkah: ['Buka kaki selebar bahu.', 'Dorong pinggul ke belakang seperti mau duduk di kursi.', 'Dorong tumit ke lantai untuk berdiri lagi.'], tip: 'Lutut searah ujung kaki, jangan menekuk ke dalam.', mudah: 'Duduk lalu berdiri dari kursi yang kokoh.' },
  denyut: { nama: 'Squat denyut', area: 'Kaki', kunci: [
      [P([136, 132], 28, -8, [[194, 82], [192, 84]], [[164, 187], [156, 187]]), .45], [P([130, 145], 36, -12, [[198, 92], [196, 94]], [[164, 187], [156, 187]]), .45]],
    langkah: ['Turun ke posisi squat.', 'Naik turun sedikit saja tanpa berdiri penuh.', 'Jaga dada tetap terbuka.'], tip: 'Jaga lutut supaya tidak menekuk ke dalam atau ke luar.', mudah: 'Turun lebih dangkal.' },
  jinjit: { nama: 'Jinjit', area: 'Kaki', kunci: [[tegak, .8, .2], [P([163, 93], 0, 4, [[167, 90], [163, 90]], [[163, 175], [156, 175]], [48, 48]), .8, .4]],
    langkah: ['Berdiri tegak, kaki selebar pinggul.', 'Angkat tumit setinggi mungkin.', 'Turunkan pelan.'], tip: 'Turunnya lebih pelan daripada naiknya.', mudah: 'Pegang dinding atau kursi.' },
  lunge: { nama: 'Lunge mundur', area: 'Kaki', kunci: [
      [P([178, 105], 2, 3, [[206, 68], [204, 70]], [[182, 187], [174, 187]]), 1, .2], [P([150, 142], 3, 3, [[180, 106], [178, 108]], [[182, 187], [92, 182]], [0, 65]), 1, .2],
      [P([178, 105], 2, 3, [[206, 68], [204, 70]], [[182, 187], [174, 187]]), 1, .2], [P([150, 142], 3, 3, [[180, 106], [178, 108]], [[92, 182], [182, 187]], [65, 0]), 1, .2]],
    langkah: ['Berdiri tegak.', 'Langkahkan satu kaki ke belakang dan turunkan badan.', 'Dorong tumit depan untuk kembali, lalu ganti kaki.'], tip: 'Lutut depan tetap di atas telapak kaki.', mudah: 'Pegang kursi dan turun setengah saja.' },
  samping: { nama: 'Angkat kaki samping', area: 'Bokong', depan: 1, kunci: [
      [P([160, 105], 0, 0, [[178, 94], [142, 94]], [[169, 187], [151, 187]]), .7, .1], [P([157, 105], -5, 4, [[173, 94], [137, 94]], [[222, 164], [151, 187]], [-20, 0]), .7, .2],
      [P([160, 105], 0, 0, [[178, 94], [142, 94]], [[169, 187], [151, 187]]), .7, .1], [P([163, 105], 5, -4, [[183, 94], [147, 94]], [[169, 187], [98, 164]], [0, 20]), .7, .2]],
    langkah: ['Berdiri tegak, tangan di pinggang.', 'Angkat satu kaki lurus ke samping.', 'Turunkan pelan, lalu ganti kaki.'], tip: 'Badan tetap tegak, jangan ikut miring.', mudah: 'Pegang dinding dan angkat lebih rendah.' },
  bridge: { nama: 'Angkat pinggul', area: 'Bokong', kunci: [
      [P([150, 182], -90, 0, [[146, 191], [146, 191]], [[198, 188], [194, 188]]), .9, .2], [P([142, 151], -122, 30, [[146, 191], [146, 191]], [[198, 188], [194, 188]]), .9, .6]],
    langkah: ['Berbaring, tekuk lutut, telapak kaki rata di lantai.', 'Angkat pinggul sampai lutut, pinggul, dan bahu lurus.', 'Tahan sebentar, lalu turunkan pelan.'], tip: 'Kencangkan bokong saat di atas, jangan melengkungkan pinggang.', mudah: 'Angkat setengah saja.' },
  donkey: { nama: 'Tendang belakang', area: 'Bokong', kunci: [
      [merangkak, .8, .1], [P([132, 146], 77, 8, [[188, 189], [184, 189]], [[86, 98], [90, 188]], [190, 165]), .8, .3], [merangkak, .8, .1], [P([132, 146], 77, 8, [[188, 189], [184, 189]], [[88, 188], [86, 98]], [165, 190]), .8, .3]],
    langkah: ['Posisi merangkak, tangan di bawah bahu.', 'Dorong satu tumit ke arah langit-langit, lutut tetap ditekuk.', 'Turunkan pelan, lalu ganti kaki.'], tip: 'Punggung tetap datar dan pinggul tidak berputar.', mudah: 'Alasi lutut dengan handuk tebal.' },
  plank: { nama: 'Plank', area: 'Perut', kunci: [[P([159, 163], 86, 4, [[241, 188], [238, 188]], [[75, 178], [77, 178]], [95, 95]), 1.4], [P([159, 160.5], 88, 4, [[241, 188], [238, 188]], [[75, 178], [77, 178]], [95, 95]), 1.4]],
    langkah: ['Tumpukan siku tepat di bawah bahu.', 'Luruskan badan dari kepala sampai tumit.', 'Tahan sambil terus bernapas.'], tip: 'Pinggul jangan turun dan jangan terlalu naik.', mudah: 'Tumpukan lutut di lantai.' },
  crunch: { nama: 'Crunch', area: 'Perut', kunci: [
      [P([146, 182], -90, 0, [[72, 174], [74, 174]], [[196, 188], [192, 188]]), .9, .1], [P([146, 182], -62, 12, [[80, 139], [82, 139]], [[196, 188], [192, 188]]), .9, .2]],
    langkah: ['Berbaring, tekuk lutut, tangan di samping kepala.', 'Angkat kepala dan bahu dengan otot perut.', 'Turunkan pelan.'], tip: 'Jangan menarik leher dengan tangan.', mudah: 'Letakkan tangan di dada.' },
  sepeda: { nama: 'Crunch sepeda', area: 'Perut', kunci: [
      [P([150, 180], -66, 12, [[79, 143], [81, 143]], [[230, 166], [186, 140]], [-40, -20]), .8, .1], [P([150, 180], -62, 12, [[82, 139], [84, 139]], [[186, 140], [230, 166]], [-20, -40]), .8, .1]],
    langkah: ['Berbaring, tangan di samping kepala, angkat kedua kaki.', 'Dekatkan satu lutut ke siku yang berlawanan.', 'Luruskan kaki itu sambil mengganti sisi.'], tip: 'Gerakkan pelan, jangan terburu-buru.', mudah: 'Letakkan kaki yang lurus di lantai.' },
  deadbug: { nama: 'Dead bug', area: 'Perut', kunci: [
      [telentang, .9, .1], [P([150, 181], -90, 0, [[94, 127], [42, 166]], [[232, 172], [189, 142]], [-40, -20]), .9, .2], [telentang, .9, .1], [P([150, 181], -90, 0, [[42, 166], [97, 127]], [[192, 140], [232, 172]], [-20, -40]), .9, .2]],
    langkah: ['Berbaring, tangan ke atas, lutut ditekuk 90 derajat.', 'Luruskan satu kaki dan tangan yang berlawanan.', 'Kembali ke tengah, lalu ganti sisi.'], tip: 'Pinggang tetap menempel di lantai.', mudah: 'Gerakkan kakinya saja.' },
  climber: { nama: 'Pendaki pelan', area: 'Kardio', kunci: [
      [plankTinggi, .4], [P([160, 150], 73, 6, [[214, 189], [210, 189]], [[168, 176], [82, 180]], [70, 95]), .4, .1], [plankTinggi, .4], [P([160, 150], 73, 6, [[214, 189], [210, 189]], [[80, 180], [166, 176]], [95, 70]), .4, .1]],
    langkah: ['Posisi push up, tangan di bawah bahu.', 'Tarik satu lutut ke arah dada.', 'Kembalikan, lalu ganti kaki.'], tip: 'Bahu tetap di atas tangan.', mudah: 'Tumpukan tangan di kursi atau meja yang kokoh.' },
  dinding: { nama: 'Push up dinding', area: 'Lengan', dinding: 210, kunci: [
      [P([142, 104], 8, 0, [[203, 58], [203, 54]], [[131, 187], [127, 187]]), 1, .2], [P([158, 108], 20, -6, [[203, 58], [203, 54]], [[131, 187], [127, 187]], [6, 6]), 1, .2]],
    langkah: ['Berdiri sekitar satu langkah dari dinding.', 'Tempelkan tangan setinggi bahu, tekuk siku mendekati dinding.', 'Dorong kembali sampai lengan lurus.'], tip: 'Badan lurus dari kepala sampai tumit.', mudah: 'Berdiri lebih dekat ke dinding.' },
  pushup: { nama: 'Push up lutut', area: 'Lengan', kunci: [
      [P([157, 165], 57, 8, [[206, 189], [202, 189]], [[82, 180], [84, 180]], [180, 180]), 1, .2], [P([163, 177], 76, 4, [[206, 189], [202, 189]], [[84, 182], [86, 182]], [180, 180]), 1, .2]],
    langkah: ['Tumpukan lutut dan kedua tangan di lantai.', 'Turunkan dada sampai siku menekuk.', 'Dorong lantai untuk naik lagi.'], tip: 'Pinggul ikut turun bersama badan.', mudah: 'Ganti dengan push up dinding.' },
  putar: { nama: 'Putar lengan', area: 'Lengan', depan: 1, kunci: [[226, 39], [230, 49], [226, 59], [223, 49]].map(([x, y]) => [P([160, 105], 0, 0, [[x, y], [320 - x, y]], [[172, 187], [148, 187]]), .28]),
    langkah: ['Rentangkan kedua tangan setinggi bahu.', 'Buat lingkaran kecil ke depan.', 'Di tengah waktu, ganti arah ke belakang.'], tip: 'Bahu tetap rileks, jangan terangkat ke telinga.', mudah: 'Turunkan tangan sebentar jika pegal.' },
  anak: { nama: 'Pose anak', area: 'Peregangan', kunci: [[merangkak, 2, .3], [P([112, 158], 98, 12, [[218, 189], [214, 189]], [[88, 188], [90, 188]], [165, 165]), 2, 2]],
    langkah: ['Mulai dari posisi merangkak.', 'Dudukkan bokong ke tumit dan julurkan tangan ke depan.', 'Tahan sambil bernapas dalam.'], tip: 'Buang napas panjang setiap kali turun.', mudah: 'Selipkan bantal di antara bokong dan tumit.' },
  raih: { nama: 'Raih ujung kaki', area: 'Peregangan', kunci: [[tegak, 2, .3], [P([142, 108], 124, 12, [[174, 180], [170, 180]], [[163, 187], [156, 187]]), 2, 2]],
    langkah: ['Berdiri tegak, kaki selebar pinggul.', 'Tekuk badan ke depan dari pinggul.', 'Tahan, lalu naik pelan.'], tip: 'Lutut boleh sedikit ditekuk. Jangan memantul.', mudah: 'Pegang tulang kering atau lutut.' },
  miring: { nama: 'Regang samping', area: 'Peregangan', depan: 1, kunci: [
      [P([160, 105], 0, 0, [[188, 98], [132, 98]], [[174, 187], [146, 187]]), 1.4, .2], [P([164, 105], -22, 0, [[108, 8], [130, 98]], [[174, 187], [146, 187]]), 1.4, 1.2],
      [P([160, 105], 0, 0, [[188, 98], [132, 98]], [[174, 187], [146, 187]]), 1.4, .2], [P([156, 105], 22, 0, [[190, 98], [212, 8]], [[174, 187], [146, 187]]), 1.4, 1.2]],
    langkah: ['Berdiri, buka kaki selebar bahu.', 'Angkat satu tangan dan condongkan badan ke samping.', 'Tahan, lalu ganti sisi.'], tip: 'Condong lurus ke samping, jangan ke depan.', mudah: 'Lakukan sambil duduk di kursi.' }
};
// Gerakan pertama (pemanasan) dan terakhir (penutup) dilakukan sekali; bagian tengah diulang sesuai putaran.
const PROGRAM = {
  full: { nama: 'Seluruh badan', warna: 'kuning', gambar: 'squat', putaran: 2, isi: ['jalan', 'squat', 'dinding', 'bridge', 'langkah', 'plank', 'donkey', 'anak'] },
  kardio: { nama: 'Bakar kalori', warna: 'ungu', gambar: 'langkah', putaran: 2, isi: ['jalan', 'langkah', 'squat', 'jalan', 'climber', 'denyut', 'raih'] },
  perut: { nama: 'Perut', warna: 'biru', gambar: 'sepeda', putaran: 2, isi: ['jalan', 'crunch', 'deadbug', 'sepeda', 'plank', 'climber', 'anak'] },
  bokong: { nama: 'Bokong', warna: 'hijau', gambar: 'donkey', putaran: 2, isi: ['jalan', 'bridge', 'donkey', 'samping', 'denyut', 'bridge', 'anak'] },
  kaki: { nama: 'Kaki', warna: 'pink', gambar: 'lunge', putaran: 2, isi: ['jalan', 'squat', 'lunge', 'jinjit', 'samping', 'denyut', 'raih'] },
  lengan: { nama: 'Lengan', warna: 'oranye', gambar: 'pushup', putaran: 2, isi: ['jalan', 'putar', 'dinding', 'pushup', 'putar', 'plank', 'anak'] },
  regang: { nama: 'Peregangan', warna: 'tosca', gambar: 'miring', putaran: 1, isi: ['jalan', 'miring', 'putar', 'raih', 'anak'] }
};
// Jadwal hari ke-1 sampai ke-7, sejajar dengan menu.
const JADWAL = ['full', 'perut', 'kaki', 'kardio', 'regang', 'bokong', 'lengan'];

const campur = (a, b, u) => Array.isArray(a) ? a.map((v, i) => campur(v, b[i], u)) : a + (b - a) * u;
// Tampak depan: tangan bergerak melingkar lewat samping badan, bukan memotong wajah.
const bahuDepan = (q, j) => { const r = q.t * Math.PI / 180, s = j ? -13 : 13; return [q.p[0] + Math.sin(r) * 56 + Math.cos(r) * s, q.p[1] - Math.cos(r) * 56 + Math.sin(r) * s]; };
function busur(a, b, q, j, u) {
  const m = j ? -1 : 1, kutub = x => { const [sx, sy] = bahuDepan(x, j), dx = (x.a[j][0] - sx) * m, dy = x.a[j][1] - sy; let w = Math.atan2(dx, dy); if (w < -Math.PI / 2) w += 2 * Math.PI; return [w, Math.hypot(dx, dy)]; };
  const [w, r] = campur(kutub(a), kutub(b), u), [sx, sy] = bahuDepan(q, j); return [sx + Math.sin(w) * r * m, sy + Math.cos(w) * r];
}
function poseDi(id, t) {
  const K = GERAK[id].kunci, lama = K.reduce((s, k) => s + k[1] + (k[2] || 0), 0); t %= lama;
  for (let i = 0; i < K.length; i++) {
    const [a, d, h = 0] = K[i], b = K[(i + 1) % K.length][0];
    if (t < h) return a; t -= h;
    if (t < d) { const u = (1 - Math.cos(Math.PI * t / d)) / 2; const q = Object.fromEntries(Object.keys(a).map(k => [k, campur(a[k], b[k], u)])); if (GERAK[id].depan) q.a = q.a.map((_, j) => busur(a, b, q, j, u)); return q; }
    t -= d;
  }
  return K[0][0];
}
// Sendi tengah (siku/lutut) dari dua ruas; sisi menentukan arah tekukannya.
function sendi([ax, ay], [bx, by], l1, l2, sisi) {
  let dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1; const m = l1 + l2 - .1;
  if (d > m) { dx *= m / d; dy *= m / d; d = m; }
  const p = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - p * p));
  return [[ax + dx / d * p - dy / d * h * sisi, ay + dy / d * p + dx / d * h * sisi], [ax + dx, ay + dy]];
}
function gambarPose(id, q) {
  const g = GERAK[id], rad = Math.PI / 180, n = v => v.toFixed(1), W = { kulit: '#f6b795', kulit2: '#e39f7c', baju: '#f0447a', baju2: '#cf2f63', celana: '#3f4047', celana2: '#2c2d33', rambut: '#5b2f28', sepatu: '#e8336a' };
  const garis = (pt, w, c) => `<polyline points="${pt.map(p => n(p[0]) + ',' + n(p[1])).join(' ')}" stroke="${c}" stroke-width="${w}"/>`;
  const arah = [Math.sin(q.t * rad), -Math.cos(q.t * rad)], bahu = [q.p[0] + arah[0] * 56, q.p[1] + arah[1] * 56];
  const kep = (q.t + q.n) * rad, u = [Math.sin(kep), -Math.cos(kep)], dp = [-u[1], u[0]], hd = [bahu[0] + u[0] * 26, bahu[1] + u[1] * 26];
  const lebar = g.depan ? [[1, 13, 9], [-1, -13, -9]] : [[0, 0, 0], [0, 0, 0]], tegaklurus = [-arah[1], arah[0]];
  const lengan = i => { const s = [bahu[0] + tegaklurus[0] * lebar[i][1], bahu[1] + tegaklurus[1] * lebar[i][1] + 4], [m, e] = sendi(s, q.a[i], 28, 27, g.depan ? -lebar[i][0] : 1), c = i ? W.kulit2 : W.kulit; return garis([s, m], 12, c) + garis([m, e], 10, c) + `<circle cx="${n(e[0])}" cy="${n(e[1])}" r="5.5" fill="${c}" stroke="none"/>`; };
  const kaki = i => { const s = [q.p[0] + lebar[i][2], q.p[1]], [m, e] = sendi(s, q.k[i], 42, 42, g.depan ? -lebar[i][0] : -1), c = i ? W.celana2 : W.celana; let r = q.f[i] * rad; const pj = g.depan ? 7 : 14, ax = g.depan ? lebar[i][0] * Math.cos(r) : Math.cos(r), ay = g.depan ? Math.sin(r) * lebar[i][0] + .3 : Math.sin(r);
    return garis([s, m], 21, c) + garis([m, e], 15, c) + garis([[e[0], e[1] + 1], [e[0] + ax * pj, e[1] + 2 + ay * pj]], 11, i ? W.baju2 : W.sepatu); };
  const badan = g.depan
    ? `<path d="M${[[bahu, 14], [q.p, 13]].map(([c, w]) => [-w, w].map(k => n(c[0] + tegaklurus[0] * k) + ' ' + n(c[1] + tegaklurus[1] * k))).flat().map((s, i, a) => a[[0, 1, 3, 2][i]]).join('L')}Z" fill="${W.baju}" stroke="${W.baju}" stroke-width="10"/>` + garis([[q.p[0] - 10, q.p[1]], [q.p[0] + 10, q.p[1]]], 21, W.celana)
    : garis([[bahu[0] - arah[0] * 5, bahu[1] - arah[1] * 5], q.p], 27, W.baju) + garis([[q.p[0] + arah[0] * 6, q.p[1] + arah[1] * 6], q.p], 27, W.celana);
  const titik = (a, b, r, c) => `<circle cx="${n(hd[0] + dp[0] * a + u[0] * b)}" cy="${n(hd[1] + dp[1] * a + u[1] * b)}" r="${r}" fill="${c}" stroke="none"/>`;
  const kepala = garis([bahu, hd], 9, W.kulit2) + (g.depan ? titik(0, 16, 6.5, W.rambut) + titik(0, 2, 14, W.rambut) + titik(0, -2, 11.5, W.kulit) : titik(-14, 7, 7, W.rambut) + titik(-1.5, 1.5, 14, W.rambut) + titik(3.5, -2, 10.5, W.kulit));
  return (g.dinding ? `<rect x="${g.dinding}" y="-6" width="14" height="200" rx="3" fill="#c9b8ae" stroke="none"/>` : '') + '<path d="M44 190h232l16 14H28z" fill="#bfeaf7" stroke="none"/>'
    + (g.depan ? kaki(1) + kaki(0) + kepala + badan + lengan(1) + lengan(0) : lengan(1) + kaki(1) + kepala + badan + kaki(0) + lengan(0));
}
// Bingkai diam yang paling mewakili gerakannya.
const pertengahan = id => { const K = GERAK[id].kunci; return K[0][1] + (K[0][2] || 0) + (K[1][2] || 0) / 2; };
const peraga = (id, kelas = '', gerak = true) => `<svg class="peraga ${kelas}" viewBox="20 -8 280 216" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Peragaan ${GERAK[id].nama}" ${gerak ? `data-g="${id}"` : ''}>${gambarPose(id, poseDi(id, pertengahan(id)))}</svg>`;
const kurangiGerak = matchMedia('(prefers-reduced-motion: reduce)').matches;
let laluMs = 0;
function putarPeraga(ms) {
  requestAnimationFrame(putarPeraga);
  if (ms - laluMs < 30) return;
  const dt = Math.min(.1, (ms - laluMs) / 1000); laluMs = ms;
  for (const s of document.querySelectorAll('svg[data-g]')) {
    if (s.dataset.henti || (kurangiGerak && !s.dataset.paksa)) continue;
    const r = s.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
    s._t = (s._t ?? pertengahan(s.dataset.g)) + dt * (+s.dataset.laju || 1); s.innerHTML = gambarPose(s.dataset.g, poseDi(s.dataset.g, s._t));
  }
}
requestAnimationFrame(putarPeraga);
