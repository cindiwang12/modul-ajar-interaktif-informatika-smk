window.addEventListener("load", () => {
  document.body.classList.remove("loading");
  document.querySelector(".loader").style.display = "none";
});

const pertemuanData = [{ title: "Pertemuan 1 – Dasar Python & perencanaan proyek", badge: "badge-blue", phases: [{ cls: "phase-blue", title: "Pendahuluan (10 menit)", desc: "Buka kelas dengan ice-breaking: tayangkan video struk digital. Ajukan pertanyaan pemantik: 'Bagaimana kasir menghitung otomatis?' Sampaikan tujuan 4 pertemuan ke depan." }, { cls: "phase-green", title: "Fase PjBL 1 – Pertanyaan mendasar (25 menit)", desc: "Demo program kasir jadi → siswa identifikasi input & output → eksplorasi variabel, tipe data str/int/float, input(), print(), f-string, operator aritmetika." }, { cls: "phase-amber", title: "Fase PjBL 2 – Desain proyek (25 menit)", desc: "Bagi kelompok 3–4 orang. Isi Lembar Perencanaan: nama aplikasi, daftar fitur minimal, pembagian tugas anggota. Guru berkeliling membimbing." }, { cls: "phase-purple", title: "Penutup & refleksi (10 menit)", desc: "2 kelompok presentasi rencana singkat (2 menit). Isi exit ticket: 'Hal baru hari ini...' Tugas: pelajari if-elif-else & while di W3Schools." }] }, { title: "Pertemuan 2 – Kontrol alur & fungsi", badge: "badge-green", phases: [{ cls: "phase-blue", title: "Pendahuluan (10 menit)", desc: "Review P-1 dengan kuis lisan 5 soal cepat. Skenario: 'Bagaimana kasir terus tambah item tanpa restart?' → bangun kebutuhan while." }, { cls: "phase-green", title: "Fase PjBL 3 – Coding bersama (30 menit)", desc: "Live coding if-elif-else (fitur diskon bertingkat) dan while True + break (input berulang). Siswa ikuti di laptop masing-masing." }, { cls: "phase-amber", title: "Fase PjBL 3 – Workshop kelompok (30 menit)", desc: "Bangun modul: fungsi hitung_diskon(), tambah_item(), dan loop utama program. Guru berkeliling, catat kelompok perlu bantuan." }, { cls: "phase-coral", title: "Penutup (10 menit)", desc: "Tiap kelompok tampilkan progress kode (screenshot/live mini). Guru beri umpan balik formative. Siswa catat perbaikan." }] }, { title: "Pertemuan 3 – Integrasi & pengembangan", badge: "badge-amber", phases: [{ cls: "phase-blue", title: "Pendahuluan (10 menit)", desc: "Tampilkan hasil P-2. Diskusi: error/tantangan yang ditemukan dan solusinya. Bahas teknik debugging Python." }, { cls: "phase-green", title: "Integrasi kode (40 menit)", desc: "Gabungkan main(), cetak_struk(), hitung_diskon() menjadi program utuh. Program harus berjalan penuh tanpa error sebelum lanjut." }, { cls: "phase-amber", title: "Pengembangan fitur (20 menit)", desc: "Tambah ≥1 fitur: [Dasar] validasi input; [Menengah] riwayat transaksi; [Lanjutan] menu interaktif. Buat flowchart di Draw.io." }, { cls: "phase-purple", title: "Penutup (10 menit)", desc: "Persiapan presentasi P-4: susun slide/demo. Pastikan program berjalan sempurna di berbagai skenario transaksi." }] }, { title: "Pertemuan 4 – Presentasi, evaluasi & refleksi", badge: "badge-purple", phases: [{ cls: "phase-blue", title: "Pendahuluan (5 menit)", desc: "Mekanisme presentasi: 5 menit demo + 3 menit tanya jawab per kelompok. Siswa lain berperan sebagai 'investor/penguji'." }, { cls: "phase-green", title: "Presentasi kelompok (60 menit)", desc: "Demo program kasir nyata. Jelaskan kode: fungsi, logika, fitur unggulan. Ceritakan tantangan dan cara mengatasinya." }, { cls: "phase-amber", title: "Asesmen sumatif individu (15 menit)", desc: "Siswa kerjakan soal evaluasi (10 PG + 2 esai) via Google Forms atau tertulis. Dilarang buka kode atau berdiskusi." }, { cls: "phase-purple", title: "Refleksi & penutup (10 menit)", desc: "Guru apresiasi semua kelompok. Siswa isi lembar refleksi. Koneksi ke dunia kerja: sistem POS, ERP, kasir digital." }] }];

const materiData = [{
  title: "Variabel & Input/Output", kode: `# Variabel dalam konteks kasir
nama_produk = 'Mie Goreng'        # str
harga        = 3500               # int
diskon       = 0.10               # float
tersedia     = True               # bool

# Input dari pengguna
nama_kasir = input('Nama kasir: ')
jumlah     = int(input('Jumlah beli: '))

# Output terformat (f-string)
total = harga * jumlah
print(f'Produk : {nama_produk}')
print(f'Total  : Rp{total:,}')   # → Rp7.000`, penjelasan: "Variabel menyimpan data. Python menentukan tipe otomatis (dynamic typing). f-string memudahkan format output dengan tanda : untuk pemformatan angka."
}, {
  title: "Percabangan if-elif-else", kode: `def hitung_diskon(total):
    if total >= 500_000:
        return total * 0.15    # 15%
    elif total >= 200_000:
        return total * 0.10    # 10%
    elif total >= 100_000:
        return total * 0.05    # 5%
    else:
        return 0               # tanpa diskon

# Uji fungsi
print(hitung_diskon(50_000))    # → 0
print(hitung_diskon(250_000))   # → 25000.0
print(hitung_diskon(600_000))   # → 90000.0`, penjelasan: "if-elif-else memeriksa kondisi secara berurutan. Python menjalankan blok pertama yang kondisinya True, lalu melewati sisanya."
}, {
  title: "Fungsi dengan def", kode: `def tambah_item():
    nama  = input('Nama produk: ')
    harga = int(input('Harga: Rp'))
    qty   = int(input('Jumlah: '))
    return {'nama': nama,
            'harga': harga,
            'qty': qty}

def total_keranjang(keranjang):
    return sum(p['harga'] * p['qty']
               for p in keranjang)

# Perulangan untuk input berulang
keranjang = []
while True:
    item = tambah_item()
    keranjang.append(item)
    lagi = input('Lagi? (y/n): ')
    if lagi.lower() == 'n':
        break`, penjelasan: "def membuat fungsi yang bisa dipanggil berkali-kali. Return mengembalikan nilai. Dictionary {} menyimpan data berlabel (key-value)."
}, {
  title: "Program kasir lengkap", kode: `def hitung_diskon(total):
    if total>=500_000: return total*0.15
    elif total>=200_000: return total*0.10
    elif total>=100_000: return total*0.05
    else: return 0

def cetak_struk(keranjang, kasir):
    total = sum(p['harga']*p['qty']
                for p in keranjang)
    disc  = hitung_diskon(total)
    bayar = total - disc
    print('='*40)
    print(f"       KASIR: {kasir}")
    print('='*40)
    for p in keranjang:
        sub = p['harga']*p['qty']
        print(f"{p['nama']:<18}Rp{sub:>8,}")
    print(f"{'Total':<22}Rp{total:>8,}")
    print(f"{'Diskon':<22}Rp{disc:>8,.0f}")
    print(f"{'Bayar':<22}Rp{bayar:>8,.0f}")
    tunai = int(input('Tunai: Rp'))
    print(f"{'Kembali':<22}Rp{(tunai-bayar):>8,}")

def main():
    kasir = input('Nama Kasir: ')
    k = []
    while True:
        nm=input('Produk (SELESAI=bayar): ')
        if nm.upper()=='SELESAI': break
        hr=int(input('Harga: Rp'))
        qt=int(input('Qty: '))
        k.append({'nama':nm,'harga':hr,'qty':qt})
    if k: cetak_struk(k, kasir)

if __name__=='__main__': main()`, penjelasan: "Program utuh mengintegrasikan semua konsep: fungsi, loop, dictionary, f-string, dan logika diskon bertingkat."
}];

const quizData = [{ q: "Apa tipe data dari hasil int(input('Harga: '))?", opts: ["str", "float", "int", "bool"], correct: 2 }, { q: "Operator manakah yang memberikan sisa bagi (modulus)?", opts: ["/", "//", "%", "**"], correct: 2 }, { q: "Kapan while True berhenti?", opts: ["Saat nilai True berubah", "Saat mencapai akhir file", "Saat pernyataan break dieksekusi", "Tidak pernah berhenti"], correct: 2 }, { q: "Cara mengakses nilai 'nama' dari dict produk = {'nama':'Roti','harga':5000}?", opts: ["produk[0]", "produk.nama", "produk('nama')", "produk['nama']"], correct: 3 }, { q: "Fungsi sum([3000*2, 5000*1]) menghasilkan?", opts: ["8000", "11000", "6000", "15000"], correct: 1 }];

const rubrikData = [["Fungsionalitas", "Berjalan sempurna, semua fitur", "1-2 bug minor", "Bug pengaruhi output", "Error fatal"], ["Logika algoritma", "if/while/fungsi tepat & efisien", "Sedikit redundansi", "1 kesalahan konsep", "Logika tidak tepat"], ["Kualitas kode", "Bersih, terstruktur, ada komentar", "Cukup bersih", "Berantakan, minim komentar", "Tidak terstruktur"], ["Fitur tambahan", ">1 fitur berjalan sempurna", "1 fitur berjalan baik", "Mencoba belum berfungsi", "Tidak ada fitur tambahan"]];

let items = [];
let selectedAnswers = {};
let quizChecked = false;

function fmt(n) { return new Intl.NumberFormat('id-ID').format(Math.round(n)) }

function show(section, el) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'))
  document.getElementById('s-' + section).classList.add('active')

  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'))
  el.classList.add('active')

  // ✅ TAMBAHKAN INI (PENTING!)
  if (section === 'pertemuan') renderPertemuan(0);
  if (section === 'materi') renderMateri(0);
  if (section === 'simulator') renderSim();
  if (section === 'quiz') renderQuiz();
  if (section === 'rubrik') renderRubrik();
}

function setP(i) {
  const items = document.querySelectorAll('.step-item');
  items.forEach((s, j) => { s.classList.toggle('active', j === i); s.classList.toggle('done', j < i) });
  renderPertemuan(i);
}

function renderPertemuan(i) {
  const d = pertemuanData[i];
  const el = document.getElementById('p-content');
  el.innerHTML = `<div class="card"><h2>${d.title}</h2>${d.phases.map(p => `<div class="pjbl-phase ${p.cls}"><div class="phase-title">${p.title}</div><div class="phase-desc">${p.desc}</div></div>`).join('')}<div style="display:flex;gap:8px;margin-top:12px">${i > 0 ? `<button class="toggle-btn" onclick="setP(${i - 1})">← Sebelumnya</button>` : ''}${i < 3 ? `<button class="toggle-btn on" onclick="setP(${i + 1})">Berikutnya →</button>` : ''}</div></div>`;
}

function setMateri(i, btn) {
  document.querySelectorAll('#materi-tabs .toggle-btn').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderMateri(i);
}

function renderMateri(i) {
  const d = materiData[i];
  document.getElementById('materi-content').innerHTML = `<div class="card"><h2>${d.title}</h2><p style="margin-bottom:0.75rem">${d.penjelasan}</p><div class="code-block"><code>${escCode(d.kode)}</code></div></div>`;
}

function escCode(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderSim() {
  renderItems();
  const rows = [["< Rp100.000", "0%"], ["Rp100.000 – Rp199.999", "5%"], ["Rp200.000 – Rp499.999", "10%"], ["≥ Rp500.000", "15%"]];
  document.getElementById('diskon-table').innerHTML = `<table style="width:100%;font-size:13px;border-collapse:collapse">${rows.map((r, i) => `<tr style="background:${i % 2 ? 'var(--color-background-secondary)' : 'transparent'}"><td style="padding:6px 8px;color:var(--color-text-secondary)">${r[0]}</td><td style="padding:6px 8px;font-weight:500;color:var(--color-text-primary);text-align:right">${r[1]}</td></tr>`).join('')}</table>`;
}

function renderItems() {
  const el = document.getElementById('sim-items');
  if (!items.length) { el.innerHTML = '<p style="color:var(--color-text-secondary);font-size:13px;margin-bottom:1rem;font-style:italic">Belum ada item. Tambahkan produk di bawah.</p>'; return; }
  el.innerHTML = `<table style="width:100%;font-size:13px;border-collapse:collapse;margin-bottom:1rem"><thead><tr style="background:var(--color-background-secondary)">${['Produk', 'Harga', 'Qty', 'Subtotal', ''].map(h => `<th style="padding:6px 8px;text-align:left;font-weight:500;color:var(--color-text-secondary)">${h}</th>`).join('')}</tr></thead><tbody>${items.map((it, i) => `<tr style="border-bottom:0.5px solid var(--color-border-tertiary)"><td style="padding:6px 8px;color:var(--color-text-primary)">${it.nama}</td><td style="padding:6px 8px">Rp${fmt(it.harga)}</td><td style="padding:6px 8px">${it.qty}</td><td style="padding:6px 8px;font-weight:500">Rp${fmt(it.harga * it.qty)}</td><td style="padding:6px 8px"><button onclick="removeItem(${i})" style="background:none;border:none;cursor:pointer;color:#A32D2D;font-size:13px">hapus</button></td></tr>`).join('')}</tbody></table>`;
}

function addItem() {
  const nama = document.getElementById('s-nama').value.trim();
  const harga = parseInt(document.getElementById('s-harga').value) || 0;
  const qty = parseInt(document.getElementById('s-qty').value) || 1;
  if (!nama || !harga) { alert('Isi nama dan harga produk!'); return; }
  items.push({ nama, harga, qty });
  document.getElementById('s-nama').value = '';
  document.getElementById('s-harga').value = '';
  document.getElementById('s-qty').value = '1';
  renderItems();
  document.getElementById('struk-output').innerHTML = '';
}

function removeItem(i) { items.splice(i, 1); renderItems(); document.getElementById('struk-output').innerHTML = ''; }

function hitungDiskon(total) {
  if (total >= 500000) return total * 0.15;
  if (total >= 200000) return total * 0.10;
  if (total >= 100000) return total * 0.05;
  return 0;
}

function cetakStruk() {
  if (!items.length) { alert('Tambahkan item terlebih dahulu!'); return; }
  const total = items.reduce((s, p) => s + p.harga * p.qty, 0);
  const disc = hitungDiskon(total);
  const bayar = total - disc;
  const baris = items.map(p => `${p.nama.padEnd(16, ' ')} x${p.qty}  Rp${fmt(p.harga * p.qty)}`).join('\n');
  const discPct = disc > 0 ? ` (${Math.round(disc / total * 100)}%)` : '';
  document.getElementById('struk-output').innerHTML = `<div class="struk">================================\n       KASIR SMK INFORMATIKA\n================================\n${baris}\n--------------------------------\nTotal         Rp${fmt(total)}\nDiskon${discPct.padEnd(9, ' ')}  Rp${fmt(disc)}\nBayar         Rp${fmt(bayar)}\n================================\n   Terima kasih, sampai jumpa!\n================================</div>`;
}

function renderQuiz() {
  quizChecked = false;
  document.getElementById('quiz-score-badge').textContent = '0 / 5 benar';
  document.getElementById('quiz-result').innerHTML = '';
  document.getElementById('quiz-content').innerHTML = quizData.map((q, qi) => `<div style="margin-bottom:1.25rem"><p style="font-size:14px;font-weight:500;color:var(--color-text-primary);margin-bottom:8px">${qi + 1}. ${q.q}</p>${q.opts.map((o, oi) => `<div class="quiz-opt" id="qo-${qi}-${oi}" onclick="selectOpt(${qi},${oi})"><div class="quiz-dot" id="qd-${qi}-${oi}">${String.fromCharCode(65 + oi)}</div><span>${o}</span></div>`).join('')}</div>`).join('');
}

function selectOpt(qi, oi) {
  if (quizChecked) return;
  selectedAnswers[qi] = oi;
  [0, 1, 2, 3].forEach(j => {
    const el = document.getElementById(`qo-${qi}-${j}`);
    if (el) { el.classList.remove('correct', 'wrong'); el.style.borderColor = ''; el.style.background = ''; }
  });
  const sel = document.getElementById(`qo-${qi}-${oi}`);
  sel.style.background = 'var(--color-background-info)';
  sel.style.borderColor = 'var(--color-border-info)';
}

function checkQuiz() {
  if (Object.keys(selectedAnswers).length < quizData.length) { alert('Jawab semua soal terlebih dahulu!'); return; }
  quizChecked = true;
  let score = 0;
  quizData.forEach((q, qi) => {
    const ans = selectedAnswers[qi];
    const correct = document.getElementById(`qo-${qi}-${q.correct}`);
    const chosen = document.getElementById(`qo-${qi}-${ans}`);
    if (ans === q.correct) { score++; correct.classList.add('correct'); }
    else { chosen.classList.add('wrong'); correct.classList.add('correct'); }
  });
  document.getElementById('quiz-score-badge').textContent = `${score} / 5 benar`;
  const pct = score / 5 * 100;
  const warna = pct >= 80 ? '#3B6D11' : pct >= 60 ? '#854F0B' : '#A32D2D';
  document.getElementById('quiz-result').innerHTML = `<div style="background:var(--color-background-secondary);border-radius:var(--border-radius-md);padding:1rem;text-align:center"><p style="font-size:22px;font-weight:500;color:${warna};margin-bottom:4px">${score}/5</p><p style="font-size:13px;color:var(--color-text-secondary)">${score === 5 ? 'Sempurna! Kamu siap melanjutkan ke proyek.' : score >= 3 ? 'Bagus! Ulangi materi yang masih kurang.' : 'Semangat! Pelajari kembali konsep dasarnya.'}</p></div>`;
}

function resetQuiz() { selectedAnswers = {}; quizChecked = false; renderQuiz(); }

function renderRubrik() {
  const heads = ['Kriteria', 'Mahir (90–100)', 'Kompeten (75–89)', 'Berkembang (60–74)', 'Perlu bimbingan'];
  const clss = ['rubrik-head', 'rubrik-4', 'rubrik-3', 'rubrik-2', 'rubrik-1'];
  document.getElementById('rubrik-content').innerHTML = `<div><div class="rubrik-row">${heads.map((h, i) => `<div class="rubrik-cell rubrik-head">${h}</div>`).join('')}</div>${rubrikData.map(r => `<div class="rubrik-row"><div class="rubrik-cell rubrik-label">${r[0]}</div>${r.slice(1).map((c, i) => `<div class="rubrik-cell ${clss[i + 1]}">${c}</div>`).join('')}</div>`).join('')}</div>`;

  const komponen = [{ label: 'Proyek kode', bobot: 40 }, { label: 'Presentasi', bobot: 25 }, { label: 'Tes individu', bobot: 25 }, { label: 'Sikap & partisipasi', bobot: 10 }];
  document.getElementById('nilai-calc').innerHTML = komponen.map(k => `<div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><label style="font-size:13px;color:var(--color-text-secondary);min-width:130px">${k.label} (${k.bobot}%)</label><input type="number" min="0" max="100" value="0" data-bobot="${k.bobot}" class="nilai-input" oninput="calcNilai()" style="width:70px;padding:5px 8px;border-radius:var(--border-radius-md);border:0.5px solid var(--color-border-secondary);background:var(--color-background-primary);color:var(--color-text-primary);font-size:13px"><span style="font-size:12px;color:var(--color-text-secondary)">/ 100</span></div>`).join('');
}

function calcNilai() {
  let na = 0;
  document.querySelectorAll('.nilai-input').forEach(inp => {
    const v = Math.min(100, Math.max(0, parseFloat(inp.value) || 0));
    const b = parseFloat(inp.dataset.bobot);
    na += v * b / 100;
  });
  na = Math.round(na);
  document.getElementById('nilai-akhir').textContent = na;
  document.getElementById('nilai-bar').style.width = na + '%';
  const p = na >= 90 ? 'A – Sangat memuaskan' : na >= 80 ? 'B – Memuaskan' : na >= 70 ? 'C – Cukup' : na >= 60 ? 'D – Perlu perbaikan' : 'E – Remidial diperlukan';
  const c = na >= 80 ? '#3B6D11' : na >= 70 ? '#854F0B' : '#A32D2D';
  document.getElementById('predikat').innerHTML = `<span style="color:${c};font-weight:500">${p}</span>`;
}


renderPertemuan(0);
renderMateri(0);
