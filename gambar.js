/* Ilustrasi makanan. Tiap bahan digambar di sekitar titik (0,0) dengan jari-jari kira-kira 34. */
const ulang = (n, f) => [...Array(n)].map((_, i) => f(i)).join('');
const acak = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5; return x - Math.floor(x); };
const sebar = (n, r, f) => ulang(n, i => { const a = i * 2.4, d = r * Math.sqrt((i + .4) / n); return f((Math.cos(a) * d).toFixed(1), (Math.sin(a) * d).toFixed(1), Math.round(acak(i) * 360), i); });
const nasiB = (a, b, c) => `<circle r="33" fill="${b}"/><circle cy="-3" r="30" fill="${a}"/>` + sebar(34, 28, (x, y, r) => `<rect x="${x}" y="${y - 3}" width="6.5" height="3" rx="1.5" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`);
const telurB = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="14" ry="18" fill="#e9dfd2"/><ellipse cy="-1.5" rx="13.5" ry="17" fill="#fffdf8"/><circle r="7.5" cy="1" fill="#f9a71b"/><circle r="4" cx="-2" cy="-1" fill="#ffc648"/></g>`;
const daun = (a, b) => sebar(13, 25, (x, y, r, i) => `<path d="M0-13C9-6 9 7 0 13-9 7-9-6 0-13z" fill="${i % 2 ? a : b}" transform="translate(${x} ${y}) rotate(${r})"/><path d="M0-9V10" stroke="#ffffff66" transform="translate(${x} ${y}) rotate(${r})"/>`);
const potong = (n, r, f) => sebar(n, r, (x, y, d, i) => `<g transform="translate(${x} ${y}) rotate(${d})">${f(i)}</g>`);
const BAHAN = {
  nasi: () => nasiB('#fffefb', '#e8dfd2', '#efe7da'),
  nasgor: () => nasiB('#e6a65a', '#b9742e', '#f3c583') + potong(6, 24, i => `<rect x="-5" y="-2" width="10" height="4" rx="2" fill="${i % 2 ? '#7fb648' : '#fbd34d'}"/>`),
  dadar: () => '<path d="M-33 6C-30-24 26-30 34-2 36 20-30 28-33 6z" fill="#e59a17"/><path d="M-31 3C-28-24 24-29 32-4 32 14-28 22-31 3z" fill="#fcc537"/><path d="M-26 7C-8 14 16 10 28 0" stroke="#e59a17" stroke-width="2.5" fill="none"/>' + potong(9, 20, i => `<rect x="-3" y="-1.5" width="6" height="3" rx="1.5" fill="${i % 3 ? '#5b9b36' : '#d9822b'}"/>`),
  telur: () => telurB(-15, -7) + telurB(14, 7),
  telur1: () => telurB(0, 0),
  orak: () => potong(14, 24, i => `<path d="M-9 2C-10-8 6-11 10-2 9 8-6 10-9 2z" fill="${i % 2 ? '#fcc537' : '#ffe08a'}"/>`),
  balado: () => '<ellipse rx="33" ry="27" fill="#b91f12"/>' + [[-13, -4], [13, 5]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="14" ry="17" fill="#fff4e4"/><path d="M-13-4C-8-18 9-18 13-3 5 1-5-7-13-4z" fill="#dd3a22"/></g>`).join('') + potong(8, 26, () => '<circle r="2" fill="#ffb14a"/>'),
  roti: () => [[-10, -7, -12], [9, 7, 10]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-22-14C-24-26 24-26 22-14V20H-22z" fill="#c67a34"/><path d="M-18-12C-20-21 20-21 18-12V16H-18z" fill="#fbe3bd"/></g>`).join(''),
  ubi: () => [[-14, -12], [13, -9], [0, 13]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="17" ry="14" fill="#8a3b52"/><ellipse rx="14" ry="11" fill="#f7a13d"/><ellipse rx="7" ry="5" fill="#ffbf69"/></g>`).join(''),
  kentang: () => [[-14, -10], [14, -7], [0, 14]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="17" ry="13" fill="#b88746"/><ellipse rx="14" ry="10" fill="#f9dc8a"/></g>`).join(''),
  ayam: () => [[-12, -13, -20], [12, -3, -12], [-6, 14, -18]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-21" y="-9" width="42" height="18" rx="9" fill="#b9692b"/><rect x="-19" y="-8" width="38" height="13" rx="6.5" fill="#f0b673"/><path d="M-9-7l4 11M1-7l4 11M11-7l3 9" stroke="#a65a22" stroke-width="2.5"/></g>`).join(''),
  kecap: () => [[-12, -12], [12, -8], [-9, 11], [14, 12]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 40})"><rect x="-14" y="-10" width="28" height="20" rx="8" fill="#5f2a12"/><rect x="-12" y="-9" width="22" height="12" rx="6" fill="#a3521f"/></g>`).join(''),
  tempe: () => [[-13, -12, 8], [14, -6, -10], [-4, 13, 4]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-17" y="-11" width="34" height="22" rx="4" fill="#9a5a1e"/><rect x="-15" y="-10" width="30" height="17" rx="3" fill="#dba45a"/>${sebar(7, 11, (a, b) => `<ellipse cx="${a}" cy="${b * .6 - 1}" rx="3" ry="2" fill="#f6dcab"/>`)}</g>`).join(''),
  tahu: () => [[-14, -13], [12, -14], [-1, 6], [-19, 12], [19, 12]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 13 - 20})"><rect x="-11" y="-10" width="22" height="21" rx="4" fill="#dba750"/><rect x="-10" y="-10" width="20" height="16" rx="3" fill="#fff3d2"/></g>`).join(''),
  ikan: () => '<g transform="rotate(-14)"><path d="M22 0L40-14 37 0 40 14z" fill="#9c5a24"/><path d="M-38 0C-24-22 10-20 26 0 10 20-24 22-38 0z" fill="#b8702f"/><path d="M-34-2C-22-18 8-17 22-1 6 8-20 9-34-2z" fill="#e3a157"/><path d="M-12-12L-6 11M0-13L6 11M12-9L16 7" stroke="#7e4318" stroke-width="2.5"/><circle cx="-27" cy="-3" r="3" fill="#fff"/><circle cx="-27" cy="-3" r="1.5" fill="#222"/></g>',
  bayam: () => daun('#2f8f3e', '#4fb353'),
  kangkung: () => potong(9, 22, i => `<path d="M-16 4Q0-6 16 2" stroke="#7cbf52" stroke-width="4" fill="none"/>`) + daun('#23793a', '#3a9a45'),
  kol: () => potong(18, 26, i => `<path d="M-11 2Q0-8 11 1" stroke="${['#dff0b4', '#b9dc80', '#f3fadb'][i % 3]}" stroke-width="5" fill="none" stroke-linecap="round"/>`),
  wortel: () => potong(9, 24, () => '<circle r="8.5" fill="#d9600f"/><circle r="7" fill="#ff8a2a"/><circle r="3" fill="#ffb066"/>'),
  buncis: () => potong(13, 22, i => `<rect x="-15" y="-3" width="30" height="6" rx="3" fill="${i % 2 ? '#3f9a3c' : '#6bbd4b'}"/>`),
  timun: () => potong(7, 22, () => '<circle r="11" fill="#2f8a43"/><circle r="9" fill="#d7f0b0"/><circle r="4" fill="#b7dd84"/>'),
  tauge: () => potong(16, 25, () => '<path d="M-10 0Q0-9 9 1" stroke="#fbf6e6" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="9" cy="1" r="3.5" fill="#e6d36a"/>'),
  sawi: () => daun('#a9d86e', '#e4f4c0'),
  sambal: () => '<circle r="20" fill="#fff"/><circle r="16" fill="#c3200f"/>' + potong(8, 12, () => '<ellipse rx="3" ry="1.8" fill="#ff8b4d"/>'),
  apel: () => '<path d="M0-20C-14-32-34-20-31 4-28 28-10 34 0 27 10 34 28 28 31 4 34-20 14-32 0-20z" fill="#d6202b"/><path d="M-21-13C-27-4-25 10-20 16" stroke="#ff8d8d" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M0-18Q0-30 6-36" stroke="#6b3a1a" stroke-width="4" fill="none"/><path d="M4-28C12-40 26-38 28-34 22-24 10-24 4-28z" fill="#53a63c"/>',
  pepaya: () => '<g transform="rotate(-25)"><path d="M-36-8C-20 34 20 34 36-8z" fill="#e8942a"/><path d="M-32-8C-18 26 18 26 32-8z" fill="#ff7a3c"/><path d="M-17-8C-10 9 10 9 17-8z" fill="#ffb27a"/>' + ulang(7, i => `<circle cx="${i * 4.4 - 13}" cy="${-4 + (i % 2) * 4}" r="2.4" fill="#33251f"/>`) + '</g>',
  jeruk: () => '<circle r="30" fill="#f28a12"/><circle r="26" fill="#fff0d0"/>' + ulang(8, i => `<path d="M0-3L-7.5-21Q0-26 7.5-21z" fill="#ffa62b" transform="rotate(${i * 45})"/>`),
  semangka: () => '<g transform="rotate(12)"><path d="M-36-12A36 36 0 0 0 36-12z" fill="#2c8a45" /><path d="M-32-12A32 32 0 0 0 32-12z" fill="#e6f5c8"/><path d="M-28-12A28 28 0 0 0 28-12z" fill="#f0414e"/>' + [[-14, -4], [0, -4], [14, -4], [-7, 5], [7, 5]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.8" ry="3" fill="#2b1a1a"/>`).join('') + '</g>',
  susu: () => '<path d="M-19-32H19L14 32H-14z" fill="#d3e6f2"/><path d="M-16-20H16L12 29H-12z" fill="#fff"/><ellipse cy="-20" rx="16" ry="4" fill="#eef4f8"/><path d="M-11-12L-8 20" stroke="#dfeaf1" stroke-width="4" stroke-linecap="round"/>',
  kacang: () => potong(9, 23, () => '<path d="M-13 0C-13-9-3-8 0-5 3-8 14-9 14 0 14 9 3 8 0 5-3 8-13 9-13 0z" fill="#c98f4e"/><path d="M-8-3l3 5M5-3l3 5" stroke="#a06a30" stroke-width="1.5"/>')
};
const LETAK = { 1: [[0, 0, 1.5]], 2: [[-31, 0, 1], [32, 0, 1]], 3: [[-31, -14, 1], [31, -20, .9], [6, 36, .85]], 4: [[-32, -22, .92], [31, -26, .8], [-20, 37, .72], [33, 27, .76]] };
function piring(m, kelas = '') {
  const g = m.gambar, L = LETAK[g.length], isi = g.map((k, i) => `<g transform="translate(${L[i][0]} ${L[i][1]}) scale(${L[i][2]})">${BAHAN[k]()}</g>`).join('');
  const kuah = m.kuah ? `<circle r="76" fill="${m.kuah}"/><circle r="76" fill="none" stroke="#00000014" stroke-width="6"/>` : '<circle r="74" fill="#f1f4f6"/>';
  return `<svg class="piring ${kelas}" viewBox="-100 -100 200 200" role="img" aria-label="Ilustrasi ${m.nama}"><circle cy="5" r="93" fill="#0000001c"/><circle r="92" fill="${m.kuah ? '#5fa8c4' : '#fff'}"/>${kuah}<g transform="scale(1.14)">${isi}</g></svg>`;
}
