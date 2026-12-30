'use strict';
const KEY = 'diethenny-v1';
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => iso(new Date());
// Tanggal dihitung sebagai nomor hari UTC supaya tidak tergeser zona waktu.
const dayNo = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
const fromNo = n => new Date(n * 864e5).toISOString().slice(0, 10);
const addDays = (s, n) => fromNo(dayNo(s) + n);
const tgl = (s, o = { weekday: 'long', day: 'numeric', month: 'long' }) => new Date(dayNo(s) * 864e5).toLocaleDateString('id-ID', { ...o, timeZone: 'UTC' });
const f1 = n => n.toLocaleString('id-ID', { maximumFractionDigits: 1 });
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const validDate = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(Date.parse(s));

const defaults = () => ({
  profil: { usia: 33, tinggi: 160, awal: 80, target: 60, mulai: MENU_MULAI, tenggat: '2027-09-30', aktivitas: 1.375, hindari: 'pisang' },
  versi: 2, berat: {}, hari: {}, belanja: {}
});
function normal(x) {
  const d = defaults();
  if (!x || typeof x !== 'object' || !x.profil) return d;
  const p = { ...d.profil, ...x.profil };
  // Data lama yang tingginya belum pernah diisi masih memakai perkiraan 158 cm.
  if (p.tinggiDiisi === false) p.tinggi = d.profil.tinggi;
  delete p.tinggiDiisi;
  // Versi 2: program dimulai 6 Januari 2027 dengan target akhir September 2027.
  if (!(x.versi >= 2)) { if (p.mulai < MENU_MULAI) p.mulai = MENU_MULAI; if (p.tenggat === '2027-12-31') p.tenggat = d.profil.tenggat; }
  for (const k of ['usia', 'tinggi', 'awal', 'target', 'aktivitas']) if (!(p[k] > 0)) p[k] = d.profil[k]; else p[k] = +p[k];
  if (!validDate(p.mulai)) p.mulai = d.profil.mulai;
  if (!validDate(p.tenggat)) p.tenggat = d.profil.tenggat;
  p.hindari = String(p.hindari);
  if (!menuCukup(p.hindari)) p.hindari = 'pisang';
  const berat = Object.fromEntries(Object.entries(x.berat || {}).filter(([k, v]) => validDate(k) && +v >= 30 && +v <= 250).map(([k, v]) => [k, +v]));
  const hari = {};
  for (const [k, h] of Object.entries(x.hari || {})) if (validDate(k) && h) hari[k] = {
    makan: Object.fromEntries(Object.entries(h.makan || {}).filter(([s, m]) => SLOT[s] && m && m.kkal >= 0)),
    ganti: h.ganti || {}, ekstra: (Array.isArray(h.ekstra) ? h.ekstra : []).filter(e => e && e.kkal > 0), air: clamp(+h.air || 0, 0, 8), gerak: !!h.gerak
  };
  return { versi: 2, profil: p, berat, hari, belanja: x.belanja || {} };
}
let db;
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { toast('Data gagal disimpan. Penyimpanan browser penuh atau diblokir.'); } }

let tab = 'hari', tgPilih = today(), lastToday = today();
const hari = t => db.hari[t] || { makan: {}, ganti: {}, ekstra: [], air: 0, gerak: false };
const ubahHari = t => db.hari[t] || (db.hari[t] = hari(t));

/* ---------- Perhitungan ---------- */
function beratPada(t) {
  const k = Object.keys(db.berat).filter(x => x <= t).sort().pop();
  return k ? db.berat[k] : db.profil.awal;
}
// BMR Mifflin-St Jeor (perempuan). Defisit mengikuti tenggat, dibatasi 30% kebutuhan harian, minimum 1.200 kkal.
function hitung(t) {
  const p = db.profil, b = beratPada(t);
  const butuh = (10 * b + 6.25 * p.tinggi - 5 * p.usia - 161) * p.aktivitas;
  const sisa = Math.max(0, b - p.target), sisaHari = Math.max(1, dayNo(p.tenggat) - Math.max(dayNo(t), dayNo(p.mulai)));
  const perlu = sisa * 7700 / sisaHari;
  const kkal = Math.max(1200, Math.round((butuh - Math.min(perlu, butuh * 0.3)) / 50) * 50);
  return { b, butuh, sisa, sisaHari, kkal, perMinggu: sisa / sisaHari * 7, terlaluCepat: sisa > 0 && butuh - perlu < Math.min(1200, kkal) - 25 || perlu > butuh * 0.3 };
}
const kataHindari = s => s.toLowerCase().split(',').map(x => x.trim()).filter(Boolean);
const aman = (m, kata) => { const s = [m.nama, m.cara, m.karbo ? m.karbo[0] : '', ...m.bahan].join(' ').toLowerCase(); return !kata.some(k => s.includes(k)); };
function menuCukup(s) { const k = kataHindari(s); return Object.values(MENU).every(p => p.some(m => aman(m, k))); }
const pool = slot => { const k = kataHindari(db.profil.hindari); return MENU[slot].filter(m => aman(m, k)); };
const bahanObj = m => m.bahan.map(b => { const [n, q, u, k] = b.split('|'); return { n, q, u, kkal: +k }; });
function pilih(t, slot) { const p = pool(slot), langkah = p.length % 5 ? 5 : 4, n = dayNo(t) - dayNo(MENU_MULAI) + (+hari(t).ganti[slot] || 0) * langkah; return p[((n % p.length) + p.length) % p.length]; }
// Target tinggi memperbesar bahan yang ditimbang juga, bukan hanya karbohidratnya.
function takar(m, kkal) {
  const f = clamp(kkal / 1500, 1, 1.5);
  return bahanObj(m).map(b => { if (b.u !== 'g' && b.u !== 'ml') return b; const q = Math.round(b.q * f / 5) * 5 || +b.q; return f === 1 ? b : { ...b, q: String(q), kkal: Math.round(b.kkal * q / b.q) }; });
}
function racik(t, slot) {
  const target = hitung(t).kkal, m = pilih(t, slot), items = takar(m, target), tetap = items.reduce((a, b) => a + b.kkal, 0);
  if (!m.karbo) return { ...m, items, kkal: tetap };
  const camilan = takar(pilih(t, 'camilan'), target).reduce((a, b) => a + b.kkal, 0);
  const jatah = (target - camilan) * PORSI[slot], [n, k] = m.karbo;
  const g = clamp(Math.round((jatah - tetap) / k / 10) * 10, Math.max(10, Math.ceil(60 / k / 10) * 10), Math.min(400, Math.floor(480 / k / 10) * 10));
  const kk = Math.round(g * k);
  return { ...m, items: [{ n, q: String(g), u: 'g', kkal: kk }, ...items], kkal: tetap + kk };
}
const total = t => { const h = hari(t); return Object.values(h.makan).reduce((a, m) => a + m.kkal, 0) + h.ekstra.reduce((a, e) => a + e.kkal, 0); };

/* ---------- Tampilan ---------- */
const kepala = (j, s) => `<h1>${j}</h1><p class="soft">${s}</p>`;
const rincian = m => `<ul class="bahan">${m.items.map(b => `<li><span>${esc(b.n)}</span><span class="soft num">${b.q} ${b.u}</span></li>`).join('')}</ul><p class="soft">${esc(m.cara)}</p>`;

function vHari() {
  const t = tgPilih, h = hari(t), c = hitung(t), tot = total(t), sisa = c.kkal - tot, now = today();
  const nama = t === now ? 'Hari ini' : t === addDays(now, -1) ? 'Kemarin' : tgl(t, { weekday: 'long' });
  return `<div class="row"><button data-act="geser" data-n="-1" aria-label="Hari sebelumnya">‹</button><div style="text-align:center"><h1>${nama}</h1><p class="soft">${tgl(t, { day: 'numeric', month: 'long', year: 'numeric' })}</p></div><button data-act="geser" data-n="1" aria-label="Hari berikutnya" ${t >= now ? 'disabled' : ''}>›</button></div>
  ${now < db.profil.mulai ? `<section class="card"><h3>Mulai ${tgl(db.profil.mulai)}</h3><p class="soft">Lihat menu dan daftar belanjanya di tab Menu. Sebelum itu, halaman ini boleh dipakai untuk mencoba.</p></section>` : ''}
  <section class="card"><p class="soft">${sisa >= 0 ? 'Sisa kalori' : 'Lewat dari target'}</p><div class="big num">${f1(Math.abs(sisa))} <span style="font-size:1rem">kkal</span></div>
    <div class="bar ${sisa < 0 ? 'over' : ''}"><i style="width:${clamp(tot / c.kkal * 100, 0, 100)}%"></i></div><p class="soft num">${f1(tot)} dari ${f1(c.kkal)} kkal</p></section>
  <h2>Menu</h2><section class="card" style="margin:0">${Object.keys(SLOT).map(s => {
    const mk = h.makan[s], m = racik(t, s);
    const lama = mk && (mk.id !== m.id || mk.kkal !== m.kkal);
    return `<div class="meal"><button class="tick" id="tick-${s}" data-act="makan" data-s="${s}" aria-pressed="${!!mk}" aria-label="${SLOT[s]} sudah dimakan">✓</button><div class="grow"><p class="soft num">${SLOT[s]} · ${f1(mk ? mk.kkal : m.kkal)} kkal</p><h3>${esc(mk ? mk.nama : m.nama)}</h3>${lama ? '' : `<details><summary>Bahan dan cara</summary>${rincian(m)}</details>`}</div>${mk ? '' : `<button class="link" id="ganti-${s}" data-act="ganti" data-s="${s}" aria-label="Ganti menu ${SLOT[s].toLowerCase()}">Ganti</button>`}</div>`;
  }).join('')}</section>
  <h2>Makanan lain</h2><section class="card" style="margin:0"><p class="soft">Catat yang dimakan di luar menu.</p>
    <form class="inline" data-form="ekstra"><label>Nama<input id="en" name="nama" maxlength="60" required></label><label class="small">Kkal<input name="kkal" type="number" inputmode="numeric" min="1" max="5000" required></label><button class="main">Catat</button></form>
    <ul class="list" style="margin-top:8px">${h.ekstra.map((e, i) => `<li><span class="grow">${esc(e.nama)}</span><span class="num">${f1(e.kkal)} kkal</span><button class="link" data-act="hapusEkstra" data-i="${i}" aria-label="Hapus ${esc(e.nama)}">Hapus</button></li>`).join('')}</ul></section>
  <h2>Air dan gerak</h2><section class="card" style="margin:0"><div class="row"><h3>Air putih</h3><span class="soft num">${h.air} dari 8 gelas</span></div>
    <div class="glasses">${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<button id="air-${n}" data-act="air" data-n="${n}" class="${n <= h.air ? 'on' : ''}" aria-label="${n} gelas" aria-pressed="${n <= h.air}"></button>`).join('')}</div>
    <label class="check" style="margin-top:12px"><input type="checkbox" id="gerak" data-act="gerak" ${h.gerak ? 'checked' : ''}><span>Jalan kaki atau olahraga 30 menit</span></label></section>
  <h2>Berat badan</h2><section class="card" style="margin:0"><p class="soft">Timbang seminggu sekali, pagi hari sebelum sarapan. ${db.berat[t] ? `Tercatat ${f1(db.berat[t])} kg.` : `Terakhir ${f1(c.b)} kg.`}</p>
    <form class="inline" data-form="berat"><label>Berat (kg)<input id="bb" name="berat" type="number" inputmode="decimal" step="0.1" min="30" max="250" required></label><button class="main">Simpan</button></form></section>`;
}

function vMenu() {
  const m0 = today() < db.profil.mulai ? db.profil.mulai : today(), hr = [...Array(7)].map((_, i) => addDays(m0, i)), agg = new Map();
  for (const t of hr) for (const s of Object.keys(SLOT)) for (const b of racik(t, s).items) {
    const k = b.n + '|' + b.u; agg.set(k, (agg.get(k) || 0) + (b.q === '½' ? 0.5 : +b.q));
  }
  const beli = [...agg].sort((a, b) => a[0].localeCompare(b[0], 'id'));
  return `${kepala('Menu 7 hari', `Porsi disesuaikan ke sekitar ${f1(hitung(m0).kkal)} kkal per hari. Tanpa ${esc(kataHindari(db.profil.hindari).join(', ') || 'pantangan')}.`)}
  ${hr.map((t, i) => { const r = Object.keys(SLOT).map(s => [s, racik(t, s)]);
    return `<section class="card"><div class="row"><h3>${t === today() ? 'Hari ini' : tgl(t)}</h3><span class="soft num">${f1(r.reduce((a, x) => a + x[1].kkal, 0))} kkal</span></div>${r.map(([s, m]) => `<details><summary><span class="soft">${SLOT[s]}:</span> ${esc(m.nama)}</summary>${rincian(m)}</details>`).join('')}</section>`; }).join('')}
  <h2>Daftar belanja 7 hari</h2><section class="card" style="margin:0"><p class="soft">Untuk 1 orang. Nasi dihitung dalam berat matang. Bumbu dapur tidak termasuk.</p>
  <ul class="list">${beli.map(([k, q], i) => { const [n, u] = k.split('|'); return `<li><label class="check"><input type="checkbox" id="b-${i}" data-act="belanja" data-k="${esc(k)}" ${db.belanja[k] ? 'checked' : ''}><span class="grow">${esc(n)}</span></label><span class="soft num">${f1(q)} ${u}</span></li>`; }).join('')}</ul>
  <button data-act="resetBelanja" style="margin-top:8px">Kosongkan centang</button></section>`;
}

const titik = () => { const p = db.profil, o = { ...db.berat }; if (!(p.mulai in o) && (p.mulai <= today() || !Object.keys(o).length)) o[p.mulai] = p.awal; return Object.entries(o).sort((a, b) => a[0] < b[0] ? -1 : 1).map(([t, b]) => ({ t, x: dayNo(t), b })); };
let geo;
function grafik() {
  const p = db.profil, d = titik(), W = 340, H = 220, L = 34, R = 12, T = 14, B = 26;
  const x0 = Math.min(dayNo(p.mulai), d[0].x), x1 = Math.max(dayNo(p.tenggat), d[d.length - 1].x, x0 + 1);
  const ys = [...d.map(q => q.b), p.awal, p.target], y0 = Math.floor((Math.min(...ys) - 1) / 5) * 5, y1 = Math.ceil((Math.max(...ys) + 1) / 5) * 5;
  const X = x => L + (x - x0) / (x1 - x0) * (W - L - R), Y = y => T + (y1 - y) / (y1 - y0) * (H - T - B);
  geo = { d, X, W };
  const st = y1 - y0 > 40 ? 10 : 5; let g = '';
  for (let y = y0; y <= y1; y += st) g += `<line x1="${L}" x2="${W - R}" y1="${Y(y)}" y2="${Y(y)}" stroke="var(--line)"/><text x="${L - 6}" y="${Y(y) + 4}" text-anchor="end">${y}</text>`;
  for (let i = 0; i <= 3; i++) { const x = x0 + (x1 - x0) * i / 3; g += `<text x="${X(x)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : i === 3 ? 'end' : 'middle'}">${tgl(fromNo(Math.round(x)), { month: 'short', year: '2-digit' })}</text>`; }
  return `<div class="legend"><span><i></i>Beratmu (kg)</span><span><i class="p"></i>Rencana</span></div><div class="chart" id="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik berat badan dari ${f1(d[0].b)} kg ke ${f1(d[d.length - 1].b)} kg, target ${f1(p.target)} kg">${g}
  <line x1="${X(dayNo(p.mulai))}" y1="${Y(p.awal)}" x2="${X(dayNo(p.tenggat))}" y2="${Y(p.target)}" stroke="var(--plan)" stroke-width="2" stroke-dasharray="5 5"/>
  <polyline points="${d.map(q => `${X(q.x)},${Y(q.b)}`).join(' ')}" fill="none" stroke="var(--data)" stroke-width="2" stroke-linejoin="round"/>
  ${(d.length > 40 ? [d[d.length - 1]] : d).map(q => `<circle cx="${X(q.x)}" cy="${Y(q.b)}" r="4.5" fill="var(--data)" stroke="var(--card)" stroke-width="2"/>`).join('')}<line id="cross" y1="${T}" y2="${H - B}" stroke="var(--soft)" visibility="hidden"/></svg><div class="tip" id="tip" hidden></div></div>`;
}
function vProgres() {
  const p = db.profil, c = hitung(today()), d = titik(), turun = p.awal - c.b, jarak = p.awal - p.target;
  const min = Math.min(p.awal, ...d.map(q => q.b)), bmi = c.b / (p.tinggi / 100) ** 2;
  const last = d[d.length - 1], span = last.x - d[0].x, laju = span >= 14 ? (d[0].b - last.b) / span * 7 : null;
  const tahap = [1, 2, 3, 4].map(i => p.awal - jarak * i / 4);
  const m7 = [...Array(7)].map((_, i) => addDays(today(), -i)).filter(t => total(t) > 0), rata = m7.length ? m7.reduce((a, t) => a + total(t), 0) / m7.length : 0;
  return `${kepala('Progres', c.sisa > 0 ? `${f1(c.sisa)} kg lagi menuju ${f1(p.target)} kg` : 'Target tercapai. Kalori sekarang untuk menjaga berat.')}
  <section class="card"><div class="stats num"><div><span class="soft">Sekarang</span><b>${f1(c.b)} kg</b></div><div><span class="soft">${turun >= 0 ? 'Turun' : 'Naik'}</span><b>${f1(Math.abs(turun))} kg</b></div><div><span class="soft">BMI</span><b>${f1(bmi)}</b></div></div>
  <div class="bar"><i style="width:${jarak > 0 ? clamp(turun / jarak * 100, 0, 100) : 100}%"></i></div>
  <div class="steps num">${tahap.map(x => `<div class="${min <= x ? 'on' : ''}">${f1(x)}<small>${min <= x ? '✓ kg' : 'kg'}</small></div>`).join('')}</div></section>
  <h2>Grafik berat</h2><section class="card" style="margin:0">${grafik()}</section>
  <section class="card"><p>${c.sisa > 0 ? `Supaya sampai pada ${tgl(p.tenggat, { day: 'numeric', month: 'long', year: 'numeric' })}, kamu perlu turun sekitar <b>${c.perMinggu.toLocaleString('id-ID', { maximumFractionDigits: 2 })} kg per minggu</b>.` : 'Pertahankan kebiasaan yang sudah berjalan.'} ${laju === null ? 'Lajumu akan tampil setelah ada catatan berat selama 2 minggu.' : `Rata-rata sejauh ini: ${laju >= 0 ? 'turun' : 'naik'} ${f1(Math.abs(laju))} kg per minggu.`}</p>${m7.length ? `<p class="soft" style="margin-top:8px">Rata-rata makan ${f1(Math.round(rata))} kkal dari ${m7.length} hari yang tercatat minggu ini.</p>` : ''}<p class="soft" style="margin-top:8px">Berat bisa naik 1–2 kg menjelang haid karena cairan. Lihat arah grafiknya, bukan satu angka.</p></section>
  <h2>Riwayat berat</h2><section class="card" style="margin:0"><ul class="list">${[...d].reverse().map(q => `<li><span class="grow">${tgl(q.t, { day: 'numeric', month: 'long', year: 'numeric' })}</span><b class="num">${f1(q.b)} kg</b>${q.t in db.berat ? `<button class="link" data-act="hapusBerat" data-t="${q.t}" aria-label="Hapus catatan ${tgl(q.t)}">Hapus</button>` : '<span class="soft">Awal</span>'}</li>`).join('')}</ul></section>`;
}

function vAtur() {
  const p = db.profil, c = hitung(today()), bmiT = p.target / (p.tinggi / 100) ** 2;
  const num = (k, l, a, b, s = 1) => `<label>${l}<input name="${k}" type="number" inputmode="decimal" min="${a}" max="${b}" step="${s}" value="${p[k]}" required></label>`;
  return `${kepala('Pengaturan', `Target harian sekarang ${f1(c.kkal)} kkal. Kebutuhan harianmu sekitar ${f1(Math.round(c.butuh / 50) * 50)} kkal.`)}
  ${c.terlaluCepat ? '<section class="card warn"><p>Tenggat ini terlalu cepat untuk berat targetmu. Kalori dibatasi di angka yang lebih aman, jadi targetnya mungkin tercapai lebih lambat. Coba mundurkan tanggalnya.</p></section>' : ''}
  ${bmiT < 18.5 ? '<section class="card warn"><p>Berat target ini tergolong kurang untuk tinggi badanmu (BMI di bawah 18,5). Pilih target yang lebih tinggi.</p></section>' : ''}
  <form class="card" data-form="profil"><div class="grid">${num('awal', 'Berat awal (kg)', 30, 250, 0.1)}${num('target', 'Berat target (kg)', 30, 250, 0.1)}${num('tinggi', 'Tinggi (cm)', 130, 210)}${num('usia', 'Usia (tahun)', 18, 90)}
  <label>Mulai<input type="date" name="mulai" value="${p.mulai}" required></label><label>Tenggat<input type="date" name="tenggat" value="${p.tenggat}" min="${addDays(today(), 1)}" required></label>
  <label class="full">Aktivitas harian<select name="aktivitas">${[[1.2, 'Lebih banyak duduk'], [1.375, 'Ringan: jalan kaki, olahraga 1–3 kali seminggu'], [1.55, 'Sedang: olahraga 3–5 kali seminggu'], [1.725, 'Berat: olahraga hampir tiap hari']].map(([v, l]) => `<option value="${v}" ${p.aktivitas === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
  <label class="full">Makanan yang dihindari, pisahkan dengan koma<input name="hindari" value="${esc(p.hindari)}" maxlength="200"></label></div><button class="main" style="margin-top:16px;width:100%">Simpan pengaturan</button></form>
  <h2>Cadangan data</h2><section class="card" style="margin:0"><p class="soft">Catatanmu hanya tersimpan di browser perangkat ini. Unduh cadangan sesekali supaya tidak hilang.</p><div class="row" style="margin-top:12px;justify-content:flex-start;flex-wrap:wrap"><button data-act="ekspor">Unduh cadangan</button><button data-act="impor">Pulihkan</button><button class="link" style="color:var(--warn)" data-act="hapusSemua">Hapus semua</button></div><input type="file" id="berkas" accept="application/json,.json" hidden></section>
  <section class="card"><h3>Perlu diketahui</h3><p class="soft">Kalori di sini adalah perkiraan, bukan nasihat medis. Konsultasi ke dokter atau ahli gizi dulu jika kamu hamil, menyusui, punya diabetes, sakit ginjal, maag, atau minum obat rutin. Hentikan dan periksa jika sering pusing, lemas, atau haid tidak teratur.</p></section>`;
}

function render(atas) {
  const f = document.activeElement && document.activeElement.id;
  const buka = atas ? [] : [...document.querySelectorAll('details')].map(d => d.open);
  $('#app').innerHTML = { hari: vHari, menu: vMenu, progres: vProgres, atur: vAtur }[tab]();
  document.querySelectorAll('nav button').forEach(b => b.dataset.tab === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  const ds = document.querySelectorAll('details'); if (ds.length === buka.length) ds.forEach((d, i) => d.open = buka[i]);
  if (atas) scrollTo(0, 0); else if (f && document.getElementById(f)) document.getElementById(f).focus({ preventScroll: true });
}
let tt; function toast(s) { const e = $('#toast'); e.textContent = s; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 3500); }

/* ---------- Aksi ---------- */
const aksi = {
  geser(d) { const t = addDays(tgPilih, +d.n); if (t <= today()) { tgPilih = t; render(true); } return true; },
  makan(d) { const h = ubahHari(tgPilih); if (h.makan[d.s]) delete h.makan[d.s]; else { const m = racik(tgPilih, d.s); h.makan[d.s] = { id: m.id, nama: m.nama, kkal: m.kkal }; } },
  ganti(d) { const h = ubahHari(tgPilih); h.ganti[d.s] = (+h.ganti[d.s] || 0) + 1; },
  hapusEkstra(d) { ubahHari(tgPilih).ekstra.splice(+d.i, 1); },
  air(d) { const h = ubahHari(tgPilih), n = +d.n; h.air = h.air === n ? n - 1 : n; },
  gerak(d, e) { ubahHari(tgPilih).gerak = e.checked; },
  belanja(d, e) { if (e.checked) db.belanja[d.k] = 1; else delete db.belanja[d.k]; },
  resetBelanja() { db.belanja = {}; },
  hapusBerat(d) { if (!confirm('Hapus catatan berat ini?')) return true; delete db.berat[d.t]; },
  ekspor() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' })); a.download = `diethenny-${today()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); return true; },
  impor() { $('#berkas').click(); return true; },
  hapusSemua() { if (!confirm('Hapus semua catatan dan pengaturan di perangkat ini? Ini tidak bisa dibatalkan.')) return true; db = defaults(); toast('Semua data dihapus.'); }
};
document.addEventListener('click', e => {
  const n = e.target.closest('[data-tab]'); if (n) { tab = n.dataset.tab; if (tab === 'hari') tgPilih = today(); return render(true); }
  const b = e.target.closest('[data-act]'); if (!b) return;
  if (aksi[b.dataset.act](b.dataset, b)) return;
  save(); render();
});
document.addEventListener('submit', e => {
  e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)), p = db.profil;
  switch (e.target.dataset.form) {
    case 'ekstra': {
      const nama = v.nama.trim(); if (!nama) return;
      ubahHari(tgPilih).ekstra.push({ nama, kkal: Math.round(+v.kkal) });
      const k = kataHindari(p.hindari).find(x => nama.toLowerCase().includes(x)); toast(k ? `Tercatat. Ingat, ${k} ada di daftar yang kamu hindari.` : 'Tercatat.'); break;
    }
    case 'berat': db.berat[tgPilih] = +v.berat; toast('Berat tersimpan.'); break;
    case 'profil': {
      if (+v.target >= +v.awal) return toast('Berat target harus lebih rendah dari berat awal.');
      if (v.tenggat <= v.mulai) return toast('Tenggat harus setelah tanggal mulai.');
      if (!menuCukup(v.hindari)) return toast('Pantangan terlalu banyak sehingga ada waktu makan tanpa menu. Kurangi satu atau dua.');
      Object.assign(p, { awal: +v.awal, target: +v.target, tinggi: +v.tinggi, usia: +v.usia, aktivitas: +v.aktivitas, mulai: v.mulai, tenggat: v.tenggat, hindari: v.hindari.trim() });
      toast('Pengaturan tersimpan.');
    }
  }
  save(); render();
});
document.addEventListener('change', async e => {
  if (e.target.id !== 'berkas' || !e.target.files[0]) return;
  try {
    const x = JSON.parse(await e.target.files[0].text()); if (!x || !x.profil) throw 0;
    if (confirm('Ganti data di perangkat ini dengan isi cadangan?')) { db = normal(x); save(); toast('Cadangan dipulihkan.'); }
  } catch { toast('Berkas ini bukan cadangan Diethenny.'); }
  render();
});
function sorot(e) {
  const c = e.target.closest && e.target.closest('#chart'), tip = $('#tip'), cr = $('#cross'); if (!tip) return;
  if (!c) { tip.hidden = true; cr.setAttribute('visibility', 'hidden'); return; }
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * geo.W;
  const q = geo.d.reduce((a, b) => Math.abs(geo.X(b.x) - x) < Math.abs(geo.X(a.x) - x) ? b : a), px = geo.X(q.x);
  cr.setAttribute('x1', px); cr.setAttribute('x2', px); cr.setAttribute('visibility', 'visible');
  tip.textContent = `${tgl(q.t, { day: 'numeric', month: 'short', year: 'numeric' })}: ${f1(q.b)} kg`; tip.hidden = false;
  const w = tip.offsetWidth / 2; tip.style.left = clamp(px / geo.W * r.width, w, r.width - w) + 'px';
}
document.addEventListener('pointermove', sorot); document.addEventListener('pointerdown', sorot);
document.addEventListener('visibilitychange', () => { if (!document.hidden && today() !== lastToday) { if (tgPilih === lastToday) tgPilih = today(); lastToday = today(); render(); } });

// Dimuat paling akhir karena normal() memakai fungsi menu di atas.
try { db = normal(JSON.parse(localStorage.getItem(KEY))); } catch (e) { console.error(e); db = defaults(); }
save(); render(true);
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
