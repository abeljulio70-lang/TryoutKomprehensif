window.PAKET_2 = [
  {
    id: 'P2-01',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah pabrik etanol beroperasi dengan data keekonomian tahunan sebagai berikut: Penjualan (<em>Sales</em>) = Rp 170.000.000/tahun, Biaya Produksi (<em>Manufacturing Cost</em>, belum termasuk depresiasi) = Rp 50.000.000/tahun, Pengeluaran Umum (<em>General Expenses</em>) = Rp 30.000.000/tahun, Pajak Penghasilan = 35%, dan Modal Tetap (<em>Fixed Capital Investment</em>) = Rp 900.000.000 dengan umur ekonomis 10 tahun (metode depresiasi garis lurus tanpa nilai sisa). Nilai <em>Annual Cash Flow</em> (arus kas tahunan setelah pajak) pabrik tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Rp 148.500.000/tahun' },
      { id: 'opt2', html: 'Rp 58.500.000/tahun' },
      { id: 'opt3', html: 'Rp 90.000.000/tahun' },
      { id: 'opt4', html: 'Rp 117.000.000/tahun' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Annual Cash Flow (ACF) adalah laba bersih setelah pajak ditambah biaya non-tunai berupa depresiasi: ACF = PAT + Depresiasi.',
      steps: [
        'Profit Before Tax (PBT) = Sales − Manufacturing Cost − General Expenses = 170 − 50 − 30 = Rp 90.000.000/tahun.',
        'Profit After Tax (PAT) = PBT × (1 − 0,35) = 90.000.000 × 0,65 = Rp 58.500.000/tahun.',
        'Depresiasi garis lurus = (FCI − Salvage Value) / Umur = (900.000.000 − 0) / 10 = Rp 90.000.000/tahun.',
        'Annual Cash Flow = PAT + Depresiasi = 58.500.000 + 90.000.000 = Rp 148.500.000/tahun.'
      ],
      tip: 'Ingat! Depresiasi adalah biaya non-kas (non-cash expense) sehingga harus ditambahkan kembali ke Profit After Tax untuk memperoleh Annual Cash Flow.'
    }
  },
  {
    id: 'P2-02',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Diketahui dari katalog historis, harga sebuah tangki penyimpan berkapasitas 2.000 L pada tahun 2015 (indeks biaya CEPCI = 556) adalah $20.000. Apabila digunakan aturan pangkat enam persepuluh (<em>six-tenths rule</em>, <em>n</em> = 0,6) dan indeks CEPCI tahun 2024 adalah 800, perkiraan harga tangki serupa berkapasitas 6.000 L pada tahun 2024 adalah sekitar ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '$55.631' },
      { id: 'opt2', html: '$38.663' },
      { id: 'opt3', html: '$86.331' },
      { id: 'opt4', html: '$28.777' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Estimasi biaya alat lintas kapasitas dan lintas waktu menggabungkan faktor indeks biaya (CEPCI) dan faktor kapasitas: C₂ = C₁ × (I₂ / I₁) × (Q₂ / Q₁)^n.',
      steps: [
        'Rasio indeks inflasi alat: I₂ / I₁ = 800 / 556 = 1,43885.',
        'Rasio skala kapasitas: (Q₂ / Q₁)^0,6 = (6.000 / 2.000)^0,6 = 3^0,6 = 1,93318.',
        'Perkiraan harga tahun 2024 = $20.000 × 1,43885 × 1,93318 = $55.631.'
      ],
      tip: 'Selalu kalikan DUA faktor: rasio CEPCI (koreksi inflasi tahun) dan rasio kapasitas berpangkat n (koreksi ukuran).'
    }
  },
  {
    id: 'P2-03',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah pabrik bahan kimia memiliki biaya tetap tahunan (<em>Fixed Cost</em>) sebesar Rp 4.000.000.000/tahun, biaya variabel (<em>Variable Cost</em>) sebesar Rp 6.000.000/ton produk, dan harga jual produk sebesar Rp 10.000.000/ton. Kapasitas produksi tahunan pada titik impas (<em>Break-Even Point</em> / BEP) adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '1.000 ton/tahun' },
      { id: 'opt2', html: '400 ton/tahun' },
      { id: 'opt3', html: '667 ton/tahun' },
      { id: 'opt4', html: '250 ton/tahun' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Titik impas (BEP) terjadi saat Total Pendapatan = Total Biaya (Fixed Cost + Variable Cost × Q).',
      steps: [
        'P · Q = FC + VC · Q ⇒ Q_BEP = FC / (P − VC).',
        'Margin kontribusi per ton = 10.000.000 − 6.000.000 = Rp 4.000.000/ton.',
        'Q_BEP = 4.000.000.000 / 4.000.000 = 1.000 ton/tahun.'
      ],
      tip: 'BEP = Fixed Cost / (Harga Jual per unit − Variable Cost per unit).'
    }
  },
  {
    id: 'P2-04',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Suatu proyek modifikasi unit proses memerlukan investasi modal tetap (<em>Fixed Capital Investment</em>) sebesar Rp 1.200.000.000 dan menghasilkan tambahan arus kas bersih tahunan (<em>Annual Cash Flow</em>) yang seragam sebesar Rp 300.000.000/tahun. Waktu pengembalian modal sederhana (<em>Payback Period</em> / <em>Pay Out Time</em>) untuk proyek tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '4,0 tahun' },
      { id: 'opt2', html: '2,5 tahun' },
      { id: 'opt3', html: '3,0 tahun' },
      { id: 'opt4', html: '5,0 tahun' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pay Out Time (POT) atau Payback Period sederhana mengukur berapa tahun modal investasi kembali dari arus kas tahunan: POT = FCI / Annual Cash Flow.',
      steps: [
        'Diketahui FCI = Rp 1.200.000.000 dan ACF = Rp 300.000.000/tahun.',
        'POT = 1.200.000.000 / 300.000.000 = 4,0 tahun.'
      ],
      tip: 'Pastikan penyebut POT menggunakan Annual Cash Flow (atau Net Profit + Depresiasi), sedangkan ROI menggunakan Net Profit / TCI.'
    }
  },
  {
    id: 'P2-05',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Matematika Teknik Kimia (MTK), Perpindahan Panas',
    stemHtml: '<p>Sebutir bola logam berjejari <em>R</em> bersuhu awal seragam <em>T<sub>s</sub></em> dicelupkan ke dalam aliran air bersuhu <em>T<sub>u</sub></em>. Konduktivitas termal bola adalah <em>k</em>, koefisien perpindahan panas konveksi permukaan adalah <em>h</em>, dan difusivitas termal adalah <em>α</em> = <em>k</em> / (<em>ρ</em>·<em>C<sub>p</sub></em>). Persamaan diferensial parsial yang tepat untuk distribusi suhu <em>T</em>(<em>r</em>, <em>t</em>) di dalam bola logam tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<span class="frac"><span class="num">∂<sup>2</sup><em>T</em></span><span class="den">∂<em>r</em><sup>2</sup></span></span> + <span class="frac"><span class="num">2</span><span class="den"><em>r</em></span></span> <span class="frac"><span class="num">∂<em>T</em></span><span class="den">∂<em>r</em></span></span> = <span class="frac"><span class="num">1</span><span class="den"><em>α</em></span></span> <span class="frac"><span class="num">∂<em>T</em></span><span class="den">∂<em>t</em></span></span>' },
      { id: 'opt2', html: '<span class="frac"><span class="num">∂<sup>2</sup><em>T</em></span><span class="den">∂<em>r</em><sup>2</sup></span></span> + <span class="frac"><span class="num">1</span><span class="den"><em>r</em></span></span> <span class="frac"><span class="num">∂<em>T</em></span><span class="den">∂<em>r</em></span></span> = <span class="frac"><span class="num">1</span><span class="den"><em>α</em></span></span> <span class="frac"><span class="num">∂<em>T</em></span><span class="den">∂<em>t</em></span></span>' },
      { id: 'opt3', html: '<span class="frac"><span class="num">∂<sup>2</sup><em>T</em></span><span class="den">∂<em>r</em><sup>2</sup></span></span> + <span class="frac"><span class="num">2</span><span class="den"><em>r</em></span></span> <span class="frac"><span class="num">∂<em>T</em></span><span class="den">∂<em>r</em></span></span> + <em>h</em>(<em>T</em> − <em>T<sub>u</sub></em>) = <span class="frac"><span class="num">1</span><span class="den"><em>α</em></span></span> <span class="frac"><span class="num">∂<em>T</em></span><span class="den">∂<em>t</em></span></span>' },
      { id: 'opt4', html: '<span class="frac"><span class="num">∂<sup>2</sup><em>T</em></span><span class="den">∂<em>r</em><sup>2</sup></span></span> + <span class="frac"><span class="num">1</span><span class="den"><em>r</em></span></span> <span class="frac"><span class="num">∂<em>T</em></span><span class="den">∂<em>r</em></span></span> + <em>h</em>(<em>T</em> − <em>T<sub>u</sub></em>) = <span class="frac"><span class="num">1</span><span class="den"><em>α</em></span></span> <span class="frac"><span class="num">∂<em>T</em></span><span class="den">∂<em>t</em></span></span>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan konduksi panas transien 1D arah radial tanpa pembangkitan panas pada koordinat bola (sferis) memiliki operator Laplacian (1/r²) ∂/∂r(r² ∂T/∂r) = ∂²T/∂r² + (2/r) ∂T/∂r.',
      steps: [
        'Pada bagian dalam (interior) bola padat, mekanisme perpindahan panas hanyalah konduksi dan akumulasi energi: tidak ada suku konveksi h(T − T_u) di dalam PDE.',
        'Perpindahan panas konveksi di permukaan (r = R) masuk sebagai syarat batas (Boundary Condition): −k (∂T/∂r)|_R = h (T|_R − T_u).',
        'Bentuk PDE yang benar untuk bola adalah koefisien 2/r (sedangkan silinder menggunakan 1/r).'
      ],
      tip: 'Ingat cepat: Bola = 2/r, Silinder = 1/r, Pelat datar = 0; dan konveksi permukaan tidak pernah masuk ke dalam PDE interior (selalu di Boundary Condition)!'
    }
  },
  {
    id: 'P2-06',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Matematika, Matematika Teknik Kimia (MTK)',
    stemHtml: '<p>Sebuah tangki berbentuk kerucut terbalik memiliki jari-jari atas <em>R</em> dan tinggi total <em>H</em>. Apabila tinggi permukaan cairan di dalam tangki pada suatu saat adalah <em>h</em> dengan jari-jari permukaan cairan <em>r</em> seperti pada gambar, maka elemen volume cairan <em>dV</em> pada ketinggian <em>h</em> untuk penyusunan neraca massa transien tangki adalah ...</p>',
    diagramKey: 'conical_tank',
    options: [
      { id: 'opt1', html: '<em>dV</em> = π <span class="frac"><span class="num"><em>R</em><sup>2</sup></span><span class="den"><em>H</em><sup>2</sup></span></span> <em>h</em><sup>2</sup> <em>dh</em>' },
      { id: 'opt2', html: '<em>dV</em> = <span class="frac"><span class="num">1</span><span class="den">3</span></span> π <span class="frac"><span class="num"><em>R</em><sup>2</sup></span><span class="den"><em>H</em><sup>2</sup></span></span> <em>h</em><sup>2</sup> <em>dh</em>' },
      { id: 'opt3', html: '<em>dV</em> = π <span class="frac"><span class="num"><em>r</em><sup>2</sup></span><span class="den"><em>H</em><sup>2</sup></span></span> <em>h</em><sup>3</sup> <em>dh</em>' },
      { id: 'opt4', html: '<em>dV</em> = 2π <span class="frac"><span class="num"><em>R</em></span><span class="den"><em>H</em></span></span> <em>h</em> <em>dh</em>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Elemen volume cakram tipis pada ketinggian h adalah dV = A(h) · dh = π r² dh, dengan kesebangunan segitiga r / h = R / H.',
      steps: [
        'Dari kesebangunan segitiga kerucut: r / h = R / H ⇒ r = (R / H) h.',
        'Luas penampang permukaan cairan pada ketinggian h: A(h) = π r² = π (R² / H²) h².',
        'Elemen volume diferensial: dV = A(h) dh = π (R² / H²) h² dh. (Jika diintegralkan dari 0 ke h, hasilnya V = (1/3) π (R²/H²) h³).'
      ],
      tip: 'Cek dimensi dan koefisien: dV/dh harus berupa luas penampang A(h) = πr², jadi TIDAK ada faktor 1/3 di dalam dV!'
    }
  },
  {
    id: 'P2-07',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Matematika, Metode Numerik, OPB',
    stemHtml: '<p>Korelasi fraksi mol A di fasa cair (<em>x</em>) dan di fasa uap (<em>y</em>) pada kesetimbangan uap–cair sistem biner A–B dengan volatilitas relatif (<em>α</em>) konstan mengikuti persamaan:</p><p class="math-block"><em>y</em> = <span class="frac"><span class="num"><em>α</em> · <em>x</em></span><span class="den">1 + (<em>α</em> − 1)<em>x</em></span></span></p><p>Untuk menentukan nilai <em>α</em> dari data eksperimen melalui regresi linier grafik garis lurus, pasangan sumbu koordinat yang harus diplot adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '1/<em>y</em> terhadap 1/<em>x</em>' },
      { id: 'opt2', html: 'ln <em>y</em> terhadap ln <em>x</em>' },
      { id: 'opt3', html: '1/<em>y</em> terhadap <em>x</em>' },
      { id: 'opt4', html: 'ln <em>y</em> terhadap <em>x</em>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Linierisasi persamaan pecahan rasional berbentuk y = a·x / (1 + b·x) dilakukan dengan membalik kedua ruas (inversi) menjadi bentuk 1/y = m(1/x) + c.',
      steps: [
        'Ambil kebalikan (resiprokal) kedua ruas: 1/y = [1 + (α − 1)x] / (α x).',
        'Pecah pembilang: 1/y = (1 / α) · (1/x) + (α − 1) / α.',
        'Persamaan ini berbentuk garis lurus Y = m X + c dengan Y = 1/y dan X = 1/x.'
      ],
      tip: 'Bentuk kurva Michaelis-Menten / Langmuir / VLE α konstan selalu dilinierkan dengan plot 1/Y vs 1/X (Lineweaver–Burk).'
    }
  },
  {
    id: 'P2-08',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Dehidrogenasi propana menjadi propilena dijalankan dalam reaktor berkatalis dengan reaksi: <em>C<sub>3</sub>H<sub>8</sub> → C<sub>3</sub>H<sub>6</sub> + H<sub>2</sub></em>. Arus keluar reaktor masuk ke alat pemisah menghasilkan 2 arus: (1) arus produk berisi seluruh C<sub>3</sub>H<sub>6</sub>, H<sub>2</sub>, serta <strong>0,555%</strong> dari propana yang meninggalkan reaktor; dan (2) arus <em>recycle</em> berisi sisa propana beserta 5% propilena yang meninggalkan reaktor. Jika kecepatan molar propana murni dalam <em>fresh feed</em> adalah 1.000 gmol/jam dan laju propana dalam arus produk adalah 50 gmol/jam, maka kecepatan molar propana yang masuk ke dalam reaktor adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '9.959 gmol/jam' },
      { id: 'opt2', html: '8.959 gmol/jam' },
      { id: 'opt3', html: '9.009 gmol/jam' },
      { id: 'opt4', html: '8.009 gmol/jam' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Neraca massa titik pencampuran (mixing point) sebelum reaktor: Propana masuk reaktor = Propana fresh feed + Propana arus recycle.',
      steps: [
        'Diketahui propana di produk = 50 gmol/jam, dan ini merupakan 0,555% (= 0,00555) dari propana yang keluar reaktor.',
        'Propana keluar reaktor = 50 / 0,00555 = 9.009,01 gmol/jam.',
        'Sisa propana dialirkan ke arus recycle: Propana recycle = 9.009,01 − 50 = 8.959,01 gmol/jam.',
        'Propana masuk reaktor = Fresh feed + Recycle = 1.000 + 8.959,01 = 9.959 gmol/jam.'
      ],
      tip: 'Awas jebakan angka! 9.009 adalah propana keluar reaktor, 8.959 adalah recycle, dan 9.959 adalah propana masuk reaktor (1.000 + 8.959).'
    }
  },
  {
    id: 'P2-09',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Campuran gas dalam bejana tertutup (volume dan suhu konstan) sebelum reaksi memiliki komposisi molar: SO<sub>2</sub> = 50%, O<sub>2</sub> = 40%, dan SO<sub>3</sub> = 10%. Reaksi berlangsung menurut persamaan:</p><p class="chem-eq">2 SO<sub>2</sub> + O<sub>2</sub> → 2 SO<sub>3</sub></p><p>Apabila tekanan total setelah reaksi menjadi 0,9 kali tekanan semula, maka komposisi molar gas (SO<sub>2</sub> ; O<sub>2</sub> ; SO<sub>3</sub>) sesudah reaksi adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '33,3% SO<sub>2</sub> ; 33,3% O<sub>2</sub> ; 33,3% SO<sub>3</sub>' },
      { id: 'opt2', html: '30,0% SO<sub>2</sub> ; 30,0% O<sub>2</sub> ; 40,0% SO<sub>3</sub>' },
      { id: 'opt3', html: '40,0% SO<sub>2</sub> ; 30,0% O<sub>2</sub> ; 30,0% SO<sub>3</sub>' },
      { id: 'opt4', html: '25,0% SO<sub>2</sub> ; 35,0% O<sub>2</sub> ; 40,0% SO<sub>3</sub>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada V dan T konstan (gas ideal), perbandingan tekanan P₂/P₁ sama dengan perbandingan jumlah mol total n₂/n₁.',
      steps: [
        'Ambil basis awal n₁ = 100 mol: SO₂ = 50 mol, O₂ = 40 mol, SO₃ = 10 mol.',
        'Karena P₂ = 0,9 P₁, maka n₂ = 0,9 × 100 = 90 mol (berkurang Δn = −10 mol).',
        'Dari stoikiometri 2 SO₂ + O₂ → 2 SO₃, setiap 1 mol O₂ yang bereaksi (ξ) mengurangi total mol gas sebesar (2 − 2 − 1) = −1 mol.',
        'Jadi Δn = −ξ = −10 mol ⇒ ξ = 10 mol O₂ bereaksi.',
        'Mol akhir: SO₂ = 50 − 2(10) = 30 mol; O₂ = 40 − 10 = 30 mol; SO₃ = 10 + 2(10) = 30 mol (total = 90 mol).',
        'Komposisi akhir masing-masing = 30 / 90 = 33,3%.'
      ],
      tip: 'Gunakan variabel extent of reaction (ξ) dan manfaatkan hubungan n_total ∝ P pada V, T konstan!'
    }
  },
  {
    id: 'P2-10',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Gas metana (CH<sub>4</sub>) sebanyak 100 kmol/jam dibakar sempurna di dalam furnace dengan suplai udara kering (komposisi 21% mol O<sub>2</sub> dan 79% mol N<sub>2</sub>) berlebih sebesar 20% (<em>20% excess air</em>) menurut reaksi:</p><p class="chem-eq">CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O</p><p>Laju alir molar udara kering total yang disuplai ke dalam furnace adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '1.142,9 kmol/jam' },
      { id: 'opt2', html: '952,4 kmol/jam' },
      { id: 'opt3', html: '240,0 kmol/jam' },
      { id: 'opt4', html: '1.333,3 kmol/jam' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Kebutuhan udara berlebih (excess air) dihitung dari oksigen stoikiometrik untuk pembakaran sempurna dikali faktor (1 + %excess), lalu dibagi fraksi mol O₂ dalam udara (0,21).',
      steps: [
        'O₂ stoikiometrik untuk 100 kmol/jam CH₄ = 2 × 100 = 200 kmol/jam.',
        'Dengan 20% excess, O₂ disuplai = 200 × 1,20 = 240 kmol/jam.',
        'Laju molar udara kering total = 240 / 0,21 = 1.142,86 ≈ 1.142,9 kmol/jam.'
      ],
      tip: 'Ingat: excess air% = excess O₂%. Jadi hitung O₂ stoikiometrik × (1 + excess) terlebih dahulu, baru bagi 0,21!'
    }
  },
  {
    id: 'P2-11',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Kelompok Unit Operation, TBP, PPK',
    stemHtml: '<p>Dalam suatu proses kimia, perlu dipompakan fluida cair dengan viskositas sangat tinggi (seperti resin kental atau sirup pekat) pada laju alir yang harus terjaga presisi dan konstan meskipun tekanan <em>discharge</em> berfluktuasi. Jenis pompa yang paling tepat dipilih adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Pompa <em>Positive Displacement</em> (Gear / Screw / Reciprocating)' },
      { id: 'opt2', html: 'Pompa Sentrifugal Radial satu tingkat' },
      { id: 'opt3', html: 'Pompa Axial berkecepatan tinggi' },
      { id: 'opt4', html: 'Pompa Jet Ejektor' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pompa Positive Displacement memindahkan volume fluida tertentu secara mekanis tiap putaran/langkah sehingga laju alirnya hampir tidak tergantung pada tekanan discharge dan mampu menangani viskositas tinggi.',
      steps: [
        'Kinerja pompa sentrifugal maupun axial menurun drastis (kehilangan head dan efisiensi) pada fluida berviskositas tinggi, serta debitnya sangat dipengaruhi perubahan tekanan discharge.',
        'Pompa Positive Displacement (rotary gear/screw atau reciprocating metering pump) menghasilkan aliran konstan pada berbagai tekanan discharge dan unggul untuk fluida kental.'
      ],
      tip: 'Kata kunci "viskositas tinggi" + "debit presisi/konstan terhadap perubahan head" selalu mengarah ke Positive Displacement Pump.'
    }
  },
  {
    id: 'P2-12',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Kelompok Unit Operation, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Dalam industri pengolahan susu atau ekstrak bahan alami yang sangat sensitif terhadap panas (<em>heat-sensitive material</em>), jenis evaporator yang paling banyak digunakan karena memiliki waktu tinggal (<em>residence time</em>) sangat singkat dan koefisien perpindahan panas tinggi adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Falling Film Evaporator</em>' },
      { id: 'opt2', html: '<em>Horizontal Tube Natural Circulation Evaporator</em>' },
      { id: 'opt3', html: '<em>Open Pan Kettle Evaporator</em>' },
      { id: 'opt4', html: '<em>Standard Basket Short-Tube Evaporator</em>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Bahan sensitif panas membutuhkan waktu kontak sesingkat mungkin dengan permukaan pemanas serta tidak ada efek hydrostatic head yang menaikkan titik didih cairan.',
      steps: [
        'Pada Falling Film Evaporator, cairan masuk dari puncak tube dan mengalir turun sebagai lapisan film tipis akibat gravitasi sehingga waktu tinggal hanya beberapa detik.',
        'Tidak terjadi kenaikan titik didih akibat tinggi kolom cairan (hydrostatic head), serta koefisien transfer panasnya sangat tinggi pada ΔT kecil (cocok untuk operasi vakum pada industri susu/pangan).'
      ],
      tip: 'Susu/jus/farmasi sensitif panas = Falling Film Evaporator (film tipis turun cepat, waktu tinggal detik).'
    }
  },
  {
    id: 'P2-13',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Transportasi dan Penyimpanan Bahan (TBP), Proses Transfer',
    stemHtml: '<p>Instrumen pengukur aliran yang dirancang khusus untuk mengukur <strong>kecepatan lokal</strong> (pada satu titik posisi radial tertentu) aliran fluida di dalam pipa atau saluran terbuka adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Pitot tube</em>' },
      { id: 'opt2', html: '<em>Orifice meter</em>' },
      { id: 'opt3', html: '<em>Venturi meter</em>' },
      { id: 'opt4', html: '<em>Rotameter</em>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Orifice, Venturi, dan Rotameter mengukur laju alir total/kecepatan rata-rata penampang pipa, sedangkan Pitot tube mengukur tekanan stagnasi dan tekanan statis pada satu titik untuk memperoleh kecepatan lokal v(r).',
      steps: [
        'Pitot tube mengukur selisih tekanan stagnasi (P₀) dan tekanan statis (P) di ujung probe titik pengukuran: v_lokal = √[2(P₀ − P)/ρ].',
        'Dengan menggeser posisi radial probe Pitot tube melintasi diameter pipa, dapat dipetakan profil kecepatan aliran.'
      ],
      tip: 'Ingat bedanya: Orifice/Venturi = debit total pipa; Pitot tube = kecepatan lokal pada satu titik!'
    }
  },
  {
    id: 'P2-14',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Proses Transfer (PT), Pemrosesan Partikulat',
    stemHtml: '<p>Partikel kuarsa berbentuk bulat berdiameter 0,127 mm dan <em>specific gravity</em> (SG) 2,65 dimasukkan ke dalam air pada suhu 293,2 K. Pada suhu ini, viskositas air adalah 1,005 × 10<sup>−3</sup> Pa·s dan densitas air 998 kg/m<sup>3</sup>. Jika fraksi volum partikel dalam <em>slurry</em> adalah 0,25 (<em>ε</em> = 0,75) dan digunakan koreksi Steinour untuk pengendapan terhalang (<em>hindered settling</em>), maka kecepatan pengendapan terhalang (<em>hindered settling velocity</em>) partikel kuarsa tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '2,85 × 10<sup>−3</sup> m/s' },
      { id: 'opt2', html: '2,85 × 10<sup>−6</sup> m/s' },
      { id: 'opt3', html: '8,52 × 10<sup>−2</sup> m/s' },
      { id: 'opt4', html: '0,285 m/s' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Kecepatan terminal Hukum Stokes (laminar) dikalikan faktor koreksi Steinour (Geankoplis): v_H = v_t · ε² · 10^[−1,82(1 − ε)], dengan ε = fraksi kosong cairan.',
      steps: [
        'Kecepatan terminal Stokes: v_t = g D_p² (ρ_p − ρ_f) / (18 μ) = 9,81 × (0,127×10⁻³)² × (2650 − 998) / (18 × 1,005×10⁻³) = 0,01444 m/s.',
        'Fraksi volum cairan ε = 1 − 0,25 = 0,75.',
        'Faktor koreksi Steinour: ψ = (0,75)² × 10^(−1,82 × 0,25) = 0,5625 × 10^(−0,455) = 0,5625 × 0,3508 = 0,1973.',
        'Hindered settling velocity: v_H = 0,01444 × 0,1973 = 0,00285 m/s = 2,85 × 10⁻³ m/s.'
      ],
      tip: 'Cek cepat: kecepatan pengendapan pasir halus/kuarsa di air berkisar milimeter per detik (~10⁻³ m/s), bukan mikrometer maupun puluhan cm/s.'
    }
  },
  {
    id: 'P2-15',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Perpindahan Panas (Perpan), Proses Transfer',
    stemHtml: '<p>Sebuah bola logam berukuran relatif kecil dengan konduktivitas termal sangat besar (<em>lumped capacitance system</em>) mula-mula bersuhu 300°C ditempatkan di udara terbuka bersuhu tetap 30°C. Setelah proses pendinginan berlangsung selama 20 menit, suhu bola menjadi 200°C. Suhu bola logam setelah berada selama 40 menit di udara tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '137°C' },
      { id: 'opt2', html: '128°C' },
      { id: 'opt3', html: '141°C' },
      { id: 'opt4', html: '100°C' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pendinginan sistem lumped capacitance (Bi < 0,1) mengikuti peluruhan eksponensial beda suhu terhadap lingkungan: (T − T_∞) / (T₀ − T_∞) = exp(−t / τ).',
      steps: [
        'Pada t₁ = 20 menit: rasio beda suhu = (200 − 30) / (300 − 30) = 170 / 270 = 0,62963.',
        'Pada t₂ = 40 menit (= 2 × t₁): rasio beda suhu menjadi kuadrat dari rasio pada 20 menit: (T₂ − 30) / 270 = (170 / 270)² = 0,39643.',
        'T₂ − 30 = 270 × 0,39643 = 107,04°C ⇒ T₂ = 137,04°C ≈ 137°C.'
      ],
      tip: 'Trik tanpa kalkulator logaritma: untuk selang waktu kelipatan dua (20 → 40 menit), rasio suhu berdimensi θ(40) = [θ(20)]²!'
    }
  },
  {
    id: 'P2-16',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Perpindahan Panas (Perpan), Proses Transfer',
    stemHtml: '<p>Sebuah dinding datar komposit tersusun seri dari dua lapisan seperti pada gambar di bawah. Lapisan 1 memiliki tebal <em>L</em><sub>1</sub> = 0,2 m dan konduktivitas termal <em>k</em><sub>1</sub> = 1,0 W/(m·K), sedangkan Lapisan 2 memiliki tebal <em>L</em><sub>2</sub> = 0,1 m dan konduktivitas termal <em>k</em><sub>2</sub> = 0,25 W/(m·K). Apabila suhu permukaan dalam adalah 500°C dan suhu permukaan luar adalah 50°C pada kondisi tunak (<em>steady-state</em>), besarnya fluks panas (<em>q″</em>) menembus dinding adalah ...</p>',
    diagramKey: 'composite_wall',
    options: [
      { id: 'opt1', html: '750 W/m<sup>2</sup>' },
      { id: 'opt2', html: '1.125 W/m<sup>2</sup>' },
      { id: 'opt3', html: '562,5 W/m<sup>2</sup>' },
      { id: 'opt4', html: '2.250 W/m<sup>2</sup>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Analogi rangkaian listrik seri pada konduksi dinding datar komposit: q″ = ΔT_total / Σ(L_i / k_i).',
      steps: [
        'Tahanan termal Lapisan 1: R₁" = L₁ / k₁ = 0,2 / 1,0 = 0,2 m²·K/W.',
        'Tahanan termal Lapisan 2: R₂" = L₂ / k₂ = 0,1 / 0,25 = 0,4 m²·K/W.',
        'Tahanan termal total seri: R_tot" = 0,2 + 0,4 = 0,6 m²·K/W.',
        'Fluks panas q" = (500 − 50) / 0,6 = 450 / 0,6 = 750 W/m².'
      ],
      tip: 'Untuk lapisan seri, jumlahkan tahanan termal (L/k), JANGAN menjumlahkan konduktansi (k/L).'
    }
  },
  {
    id: 'P2-17',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Bahan Konstruksi Teknik Kimia (BKTK), Kimia Umum',
    stemHtml: '<p>Logam tembaga (Cu, Ar = 63,55 g/mol) memiliki struktur kristal <em>Face-Centered Cubic</em> (FCC) dengan jumlah atom per sel satuan <em>n</em> = 4. Jika jari-jari atom tembaga adalah 0,128 nm (= 0,128 × 10<sup>−7</sup> cm) dan bilangan Avogadro <em>N<sub>A</sub></em> = 6,022 × 10<sup>23</sup> mol<sup>−1</sup>, maka densitas teoretis logam tembaga adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '8,89 g/cm<sup>3</sup>' },
      { id: 'opt2', html: '4,45 g/cm<sup>3</sup>' },
      { id: 'opt3', html: '6,29 g/cm<sup>3</sup>' },
      { id: 'opt4', html: '11,2 g/cm<sup>3</sup>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Densitas teoretis kristal kubik: ρ = (n · Ar) / (N_A · a³). Pada struktur FCC, diagonal bidang kubus menyentuh 4 jari-jari atom: a √2 = 4 r ⇒ a = 2√2 r.',
      steps: [
        'Hitung rusuk sel satuan kubik FCC: a = 2√2 × (0,128 × 10⁻⁷ cm) = 0,36204 × 10⁻⁷ cm.',
        'Volume sel satuan: a³ = (0,36204 × 10⁻⁷)³ = 4,745 × 10⁻²³ cm³.',
        'Massa atom dalam 1 sel satuan: (4 × 63,55) / (6,022 × 10²³) = 4,221 × 10⁻²² g.',
        'ρ = 4,221 × 10⁻²² / 4,745 × 10⁻²³ = 8,89 g/cm³.'
      ],
      tip: 'Ingat hubungan sel kubik: Simple Cubic a = 2r (n=1); BCC a = 4r/√3 (n=2); FCC a = 2√2 r (n=4).'
    }
  },
  {
    id: 'P2-18',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Kimia Fisis, Termodinamika',
    stemHtml: '<p>Pelarut volatil A murni memiliki tekanan uap jenuh <em>P<sub>A</sub><sup>sat</sup></em> = 100 kPa pada suhu 60°C. Apabila ke dalam 4 mol pelarut A dilarutkan 1 mol zat terlarut B yang bersifat non-volatil dan membentuk larutan ideal (mengikuti Hukum Raoult), maka tekanan uap larutan pada suhu yang sama adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '80 kPa' },
      { id: 'opt2', html: '20 kPa' },
      { id: 'opt3', html: '75 kPa' },
      { id: 'opt4', html: '25 kPa' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Menurut Hukum Raoult untuk zat terlarut non-volatil, tekanan uap larutan sama dengan tekanan parsial pelarut volatil: P = x_A · P_A^sat.',
      steps: [
        'Total mol larutan = 4 mol A + 1 mol B = 5 mol.',
        'Fraksi mol pelarut A: x_A = 4 / 5 = 0,8.',
        'Tekanan uap larutan: P = 0,8 × 100 kPa = 80 kPa. (Penurunan tekanan uap ΔP = 20 kPa).'
      ],
      tip: 'Bedakan antara "tekanan uap larutan" (x_pelarut × P^sat = 80 kPa) dan "penurunan tekanan uap" (x_terlarut × P^sat = 20 kPa)!'
    }
  },
  {
    id: 'P2-19',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Transportasi dan Penyimpanan Bahan (TBP), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah tangki bejana silinder bertekanan (<em>pressure vessel</em>) memiliki jari-jari dalam <em>R<sub>i</sub></em> = 40 in, tekanan desain internal <em>P</em> = 150 psi, tegangan izin material <em>f</em> = 18.500 psi, efisiensi pengelasan <em>E</em> = 0,85, dan faktor korosi <em>C</em> = 0,125 in. Berdasarkan standar ASME untuk silinder berdinding tipis: <em>t</em> = (<em>P · R<sub>i</sub></em>) / (<em>f · E</em> − 0,6<em>P</em>) + <em>C</em>, maka ketebalan dinding tangki minimum yang dibutuhkan adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '0,509 in' },
      { id: 'opt2', html: '0,384 in' },
      { id: 'opt3', html: '0,634 in' },
      { id: 'opt4', html: '0,254 in' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan tebal dinding shell silinder ASME Section VIII Div. 1 memperhitungkan tegangan melingkar (hoop stress), efisiensi sambungan las E, dan corrosion allowance C.',
      steps: [
        'Pembilang: P · R_i = 150 × 40 = 6.000 psi·in.',
        'Penyebut: f · E − 0,6 P = (18.500 × 0,85) − (0,6 × 150) = 15.725 − 90 = 15.635 psi.',
        'Tebal nominal tanpa korosi = 6.000 / 15.635 = 0,3838 in.',
        'Tambahkan corrosion allowance C = 0,125 in ⇒ t = 0,3838 + 0,125 = 0,5088 ≈ 0,509 in.'
      ],
      tip: 'Jangan lupa menambahkan corrosion allowance C (0,125 in = 1/8 in) setelah membagi P·R_i / (f·E − 0,6P).'
    }
  },
  {
    id: 'P2-20',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Termodinamika, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Di dalam sebuah pabrik, limbah cair non-volatil (<em>incompressible</em>) berkecepatan alir 300 L/menit pada suhu 30°C dan tekanan 20 bar diturunkan tekanannya menjadi 1 atm (= 101,33 kPa) menggunakan turbin pemulihan energi sebagai pengganti <em>expansion valve</em>. Daya mekanik maksimum teoretis yang dapat dihasilkan oleh turbin cairan tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '9,5 kW' },
      { id: 'opt2', html: '98,7 kW' },
      { id: 'opt3', html: '333,3 kW' },
      { id: 'opt4', html: '1.500,3 kW' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Untuk fluida cair tak termampatkan (incompressible), daya poros maksimum (isentropik) turbin hanyalah hasil kali debit volumetrik dengan penurunan tekanan: W = Q · ΔP.',
      steps: [
        'Konversi debit Q = 300 L/menit = 5 L/detik = 5 × 10⁻³ m³/s.',
        'Konversi beda tekanan: P₁ = 20 bar = 2.000 kPa; P₂ = 101,33 kPa ⇒ ΔP = 2.000 − 101,33 = 1.898,67 kPa.',
        'Daya maksimum W = Q · ΔP = (5 × 10⁻³ m³/s) × (1.898,67 kPa) = 9,493 kW ≈ 9,5 kW.'
      ],
      tip: 'Perhatikan fasa fluida! Jika cair (incompressible), daya = Q · ΔP; jauh lebih kecil daripada ekspansi gas yang mengalami pemuaian volumetrik besar.'
    }
  },
  {
    id: 'P2-21',
    category: 'Dalpros (Kuantitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses',
    stemHtml: '<p>Suatu sistem proses orde satu mempunyai fungsi transfer (dalam satuan waktu menit):</p><p class="math-block"><em>G</em>(<em>s</em>) = <span class="frac"><span class="num"><em>Y</em>(<em>s</em>)</span><span class="den"><em>U</em>(<em>s</em>)</span></span> = <span class="frac"><span class="num">4</span><span class="den">5<em>s</em> + 1</span></span></p><p>Jika masukan <em>u</em>(<em>t</em>) diberi perubahan tipe <em>step</em> sebesar <em>M</em> = 2 dari keadaan tunak awal <em>y</em>(0) = 0, maka nilai keluaran akhir pada keadaan tunak baru <em>y</em>(∞) dan konstanta waktu proses (<em>τ</em>) berturut-turut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>y</em>(∞) = 8 dan <em>τ</em> = 5 menit' },
      { id: 'opt2', html: '<em>y</em>(∞) = 4 dan <em>τ</em> = 5 menit' },
      { id: 'opt3', html: '<em>y</em>(∞) = 8 dan <em>τ</em> = 0,2 menit' },
      { id: 'opt4', html: '<em>y</em>(∞) = 2 dan <em>τ</em> = 4 menit' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Bentuk standar fungsi transfer orde-1 adalah G(s) = K_p / (τs + 1), dengan K_p = process gain dan τ = time constant. Untuk input step M, y(∞) = K_p · M.',
      steps: [
        'Bandingkan G(s) = 4 / (5s + 1) dengan bentuk standar K_p / (τs + 1): diperoleh K_p = 4 dan τ = 5 menit.',
        'Berdasarkan Final Value Theorem dengan U(s) = 2/s: y(∞) = lim_{s→0} s · [4/(5s+1)] · (2/s) = 4 × 2 = 8.'
      ],
      tip: 'Pastikan konstanta di penyebut sudah bernilai 1 (bentuk τs + 1) sebelum membaca nilai gain K_p dan time constant τ.'
    }
  },
  {
    id: 'P2-22',
    category: 'Dalpros (Kualitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Pengendalian suhu sebuah reaktor eksotermis berjaket pendingin sering dirancang menggunakan strategi <strong>Cascade Control</strong> daripada <em>Single-Loop Feedback Control</em> biasa. Keuntungan utama penerapan <em>Cascade Control</em> pada sistem tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Gangguan pada aliran atau suhu suplai air pendingin segera dikoreksi oleh <em>inner loop</em> sebelum sempat memengaruhi suhu di dalam reaktor' },
      { id: 'opt2', html: 'Menghilangkan kebutuhan akan sensor suhu (<em>thermocouple</em>) di dalam tangki reaktor' },
      { id: 'opt3', html: 'Mengubah respon sistem orde tinggi menjadi tidak memiliki waktu mati (<em>dead time</em>) sama sekali' },
      { id: 'opt4', html: 'Menghilangkan kebutuhan akan katup kendali (<em>control valve</em>) pada pipa air pendingin' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Cascade control memiliki dua loop bersarang: Primary (outer) loop mengendalikan variabel utama (suhu reaktor) dan mengirimkan setpoint ke Secondary (inner) loop (suhu/laju alir jaket) yang merespons lebih cepat.',
      steps: [
        'Jika tekanan header air pendingin tiba-tiba turun, laju alir air pendingin ikut turun.',
        'Pada single-loop biasa, pengendali baru bertindak setelah suhu reaktor yang berkapasitas termal besar telanjur naik.',
        'Pada cascade control, secondary controller langsung mendeteksi penurunan aliran/suhu jaket dan mengoreksi bukaan katup dengan cepat sebelum suhu reaktor menyimpang jauh.'
      ],
      tip: 'Prinsip Cascade: Inner loop harus lebih cepat daripada outer loop, dan gangguan utama harus masuk ke inner loop.'
    }
  },
  {
    id: 'P2-23',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Suatu reaksi fase cair berorde satu isotermis (<em>A → Produk</em>) akan dijalankan hingga mencapai konversi <em>X</em> = 50% pada laju alir volumetrik dan konsentrasi umpan yang sama. Rasio perbandingan volume reaktor alir tangki berpengaduk (RATB / CSTR) terhadap reaktor alir pipa (RAP / PFR), yakni <em>V<sub>CSTR</sub> / V<sub>PFR</sub></em>, adalah sekitar ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '1,44 (volume CSTR 44% lebih besar daripada PFR)' },
      { id: 'opt2', html: '0,69 (volume CSTR lebih kecil daripada PFR)' },
      { id: 'opt3', html: '2,00 (volume CSTR dua kali lipat PFR)' },
      { id: 'opt4', html: '1,00 (volume CSTR sama dengan PFR)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Untuk reaksi orde positif (> 0), laju reaksi turun seiring naiknya konversi. Karena CSTR beroperasi pada konsentrasi keluar (terendah), volume CSTR selalu lebih besar dari PFR untuk konversi yang sama.',
      steps: [
        'CSTR orde-1: τ_CSTR · k = X / (1 − X) = 0,5 / (1 − 0,5) = 1,0.',
        'PFR orde-1: τ_PFR · k = −ln(1 − X) = −ln(0,5) = 0,6931.',
        'Karena laju alir v₀ sama, V_CSTR / V_PFR = τ_CSTR / τ_PFR = 1,0 / 0,6931 = 1,443 ≈ 1,44.'
      ],
      tip: 'Untuk reaksi orde > 0 (isotermis), V_CSTR > V_PFR selalu berlaku; makin tinggi konversi, rasio V_CSTR/V_PFR makin besar.'
    }
  },
  {
    id: 'P2-24',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Suatu reaksi kimia memiliki energi aktivasi <em>E<sub>a</sub></em> = 83,14 kJ/mol. Apabila suhu reaksi dinaikkan dari 300 K menjadi 310 K (<em>R</em> = 8,314 J/(mol·K)), faktor kenaikan konstanta laju reaksi (<em>k</em><sub>2</sub> / <em>k</em><sub>1</sub>) menurut persamaan Arrhenius adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '2,93 kali' },
      { id: 'opt2', html: '1,08 kali' },
      { id: 'opt3', html: '4,50 kali' },
      { id: 'opt4', html: '1,55 kali' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Bentuk dua-titik persamaan Arrhenius: ln(k₂ / k₁) = (E_a / R) · (1/T₁ − 1/T₂).',
      steps: [
        'Samakan satuan E_a dan R: E_a = 83.140 J/mol, sehingga E_a / R = 83.140 / 8,314 = 10.000 K.',
        'Hitung beda resiprokal suhu: 1/300 − 1/310 = 10 / (300 × 310) = 1 / 9.300 K⁻¹.',
        'ln(k₂ / k₁) = 10.000 / 9.300 = 1,0753 ⇒ k₂ / k₁ = e^(1,0753) = 2,93 kali.'
      ],
      tip: 'Selalu ubah E_a dari kJ/mol ke J/mol agar cocok dengan R = 8,314 J/(mol·K), dan suhu wajib dalam Kelvin.'
    }
  },
  {
    id: 'P2-25',
    category: 'Termodinamika',
    evalKey: 'Termodinamika',
    courses: 'Termodinamika',
    stemHtml: '<p>Suatu sistem refrigerasi kompresi uap menggunakan refrigeran amoniak (NH<sub>3</sub>) untuk mempertahankan suhu evaporator pada −25°C. Kondensor didinginkan menggunakan air pendingin bersuhu 30°C dengan pendekatan suhu sehingga refrigeran keluar kondensor bersuhu 5°C di atas suhu air pendingin. Berdasarkan kurva tekanan uap amoniak pada gambar di bawah, kondisi tekanan kerja sistem yang paling sesuai adalah ...</p>',
    diagramKey: 'ammonia_vp',
    options: [
      { id: 'opt1', html: 'Tekanan evaporator sekitar 1,5 bar dan tekanan kondensor sekitar 13,5 bar' },
      { id: 'opt2', html: 'Tekanan evaporator sekitar 13,5 bar dan tekanan kondensor sekitar 1,5 bar' },
      { id: 'opt3', html: 'Tekanan evaporator sekitar 1,1 bar dan tekanan kondensor sekitar 11,7 bar' },
      { id: 'opt4', html: 'Tekanan evaporator sekitar 11,7 bar dan tekanan kondensor sekitar 1,1 bar' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Dalam siklus refrigerasi, refrigeran menguap pada suhu rendah & tekanan rendah di evaporator, lalu dikompresi ke tekanan tinggi agar dapat mengembun pada suhu lingkungan/air pendingin di kondensor.',
      steps: [
        'Suhu evaporator = −25°C. Dari kurva tekanan uap NH₃ pada T = −25°C, dibaca P_evap ≈ 1,5 bar.',
        'Suhu kondensasi di kondensor = T_air + ΔT = 30°C + 5°C = 35°C.',
        'Dari kurva tekanan uap NH₃ pada T = 35°C, dibaca P_kond ≈ 13,5 bar.'
      ],
      tip: 'Prinsip dasar refrigerasi: Evaporator = suhu rendah, tekanan RENDAH; Kondensor = suhu tinggi, tekanan TINGGI.'
    }
  },
  {
    id: 'P2-26',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Panas',
    courses: 'Azas Teknik Kimia (ATK), Perpindahan Panas',
    stemHtml: '<p>Sebuah kondensor bertugas mengembunkan uap air jenuh pada suhu 100°C (kalor laten pengembunan <em>λ</em> = 2.257 kJ/kg) sebanyak 100 kg/jam menjadi kondensat cair jenuh pada suhu 100°C. Jika air pendingin (<em>Cp</em> = 4,2 kJ/(kg·K)) masuk pada suhu 30°C dan diizinkan keluar pada suhu maksimum 50°C, laju alir massa air pendingin yang dibutuhkan adalah sekitar ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '2.687 kg/jam' },
      { id: 'opt2', html: '5.374 kg/jam' },
      { id: 'opt3', html: '1.343 kg/jam' },
      { id: 'opt4', html: '4.200 kg/jam' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Neraca panas adiabatik pada penukar kalor: Panas laten dilepas uap = Panas sensibel diterima air pendingin (m_uap · λ = m_air · Cp_air · ΔT_air).',
      steps: [
        'Beban panas kondensasi: Q = 100 kg/jam × 2.257 kJ/kg = 225.700 kJ/jam.',
        'Kenaikan suhu air pendingin: ΔT_air = 50 − 30 = 20°C = 20 K.',
        'm_air = Q / (Cp_air · ΔT_air) = 225.700 / (4,2 × 20) = 225.700 / 84 = 2.686,9 ≈ 2.687 kg/jam.'
      ],
      tip: 'Karena uap hanya mengalami perubahan fasa (100°C uap → 100°C cair), cukup gunakan kalor laten λ tanpa suku sensibel.'
    }
  },
  {
    id: 'P2-27',
    category: 'Safety and Environment (SHE)',
    evalKey: 'SHE',
    courses: 'Keselamatan Proses Kimia, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Tangki penyimpanan pelarut mudah terbakar (seperti metanol atau heksana) di industri kimia sering dilengkapi sistem <em>blanketing / inerting</em> menggunakan gas nitrogen (N<sub>2</sub>). Tujuan utama dari <em>inerting</em> tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Menurunkan konsentrasi oksigen di ruang uap tangki hingga di bawah <em>Limiting Oxygen Concentration</em> (LOC) sehingga campuran uap tidak dapat menyala pada konsentrasi bahan bakar berapa pun' },
      { id: 'opt2', html: 'Menurunkan tekanan uap jenuh pelarut organik agar tidak terjadi penguapan sama sekali' },
      { id: 'opt3', html: 'Bereaksi secara kimia dengan uap hidrokarbon membentuk senyawa inert yang tidak mudah terbakar' },
      { id: 'opt4', html: 'Meningkatkan batas atas ledakan (UFL) di atas 100% agar api cepat padam' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Berdasarkan segitiga api (Bahan Bakar + Oksidator/O₂ + Sumber Penyalaan), inerting memutus sisi oksidator dengan mengencerkan O₂ di bawah ambang batas LOC (umumnya ~10–12% O₂).',
      steps: [
        'Di ruang uap tangki pelarut volatil, konsentrasi uap bahan bakar hampir selalu berada di rentang mudah menyala saat ada udara.',
        'Dengan menjaga tekanan positif kecil menggunakan N₂, udara luar dicegah masuk dan kadar O₂ dijaga jauh di bawah LOC sehingga penyalaan/ledakan tidak mungkin terjadi.'
      ],
      tip: 'Inerting bekerja pada sisi OKSIGEN (menjaga [O₂] < LOC), bukan menghilangkan sumber panas maupun mengubah tekanan uap pelarut.'
    }
  },
  {
    id: 'P2-28',
    category: 'Ilmu Dasar (Kimia, Fisika)',
    evalKey: 'Ilmu Dasar (Kimia, Fisika)',
    courses: 'Kimia Analisis dan Instrumentasi (KAI)',
    stemHtml: '<p>Untuk menganalisis secara kuantitatif kadar cemaran logam berat (seperti Pb, Cd, Cr, dan Hg) pada konsentrasi sangat rendah (ppm hingga ppb) dalam sampel air danau, instrumen analisis laboratorium yang paling spesifik dan akurat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Atomic Absorption Spectroscopy</em> (AAS)' },
      { id: 'opt2', html: '<em>Fourier Transform Infrared Spectroscopy</em> (FTIR)' },
      { id: 'opt3', html: '<em>High-Performance Liquid Chromatography</em> (HPLC)' },
      { id: 'opt4', html: '<em>Gas Chromatography</em> (GC-FID)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Spektroskopi Serapan Atom (AAS) mengatomisasi sampel dalam nyala/tungku grafit lalu mengukur serapan cahaya spesifik oleh atom bebas unsur logam target.',
      steps: [
        'AAS (atau ICP-OES/ICP-MS) dirancang khusus untuk analisis kuantitatif unsur logam/metaloid dengan selektivitas tinggi hingga level ppm–ppb.',
        'FTIR mengidentifikasi gugus fungsi ikatan kovalen senyawa organik; HPLC memisahkan senyawa organik non-volatil/polar dalam larutan; GC menganalisis campuran senyawa organik volatil.'
      ],
      tip: 'Padankan instrumen KAI: Logam berat = AAS / ICP; Gugus fungsi organik = FTIR; Senyawa volatil = GC; Senyawa organik non-volatil = HPLC.'
    }
  },
  {
    id: 'P2-29',
    category: 'Engineering Judgement (Kualitatif)',
    evalKey: 'Engineering Judgement',
    courses: 'Operasi Pemisahan Bertingkat (OPB), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Campuran etanol–air membentuk azeotrop minimum pada sekitar 95,6% berat etanol pada tekanan 1 atm, sehingga tidak dapat dimurnikan menjadi etanol anhidrat (99,5% berat) dengan satu kolom distilasi fraksionasi biasa pada tekanan atmosfer. Strategi perancangan pemisahan yang paling tepat secara teknik untuk memperoleh etanol anhidrat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Menggunakan distilasi ekstraktif/azeotropik (penambahan <em>entrainer</em>/glikol) atau adsorpsi ayakan molekuler (<em>molecular sieve</em>)' },
      { id: 'opt2', html: 'Menambah jumlah tray pada kolom distilasi atmosferis biasa hingga 200 tray' },
      { id: 'opt3', html: 'Menaikkan <em>reflux ratio</em> kolom distilasi atmosferis biasa mendekati tak hingga (<em>total reflux</em>)' },
      { id: 'opt4', html: 'Menaikkan diameter menara distilasi atmosferis menjadi dua kali lipat' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada titik azeotrop, komposisi uap sama dengan komposisi cair (y = x, volatilitas relatif α = 1), sehingga batas keseimbangan tidak bisa ditembus hanya dengan menambah tray atau reflux ratio pada kolom konvensional.',
      steps: [
        'Menambah tray (bahkan tak hingga) ataupun menaikkan reflux ratio maupun diameter kolom tetap mentok pada komposisi azeotrop (~95,6% berat).',
        'Untuk melampaui titik azeotrop diperlukan perubahan perilaku kesetimbangan (penambahan entrainer pada distilasi azeotropik/ekstraktif atau pressure-swing distillation) atau metode non-VLE seperti molecular sieve / pervaporasi.'
      ],
      tip: 'Azeotrop (y = x) tidak bisa dipecah dengan menambah tray atau reflux; harus mengubah kesetimbangan (entrainer/tekanan) atau pakai adsorpsi!'
    }
  },
  {
    id: 'P2-30',
    category: 'Isu Kontemporer',
    evalKey: 'Isu Kontemporer',
    courses: 'Isu Terkini & Keberlanjutan Industri Kimia, OPMP',
    stemHtml: '<p>Dalam teknologi <em>Carbon Capture, Utilization, and Storage</em> (CCUS) pasca-pembakaran (<em>post-combustion capture</em>) untuk menangkap gas CO<sub>2</sub> berkonsentrasi rendah dari gas buang pembangkit listrik atau pabrik semen, metode separasi yang saat ini paling matang secara komersial di industri adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Absorpsi kimia menggunakan larutan amina (seperti <em>Monoethanolamine</em> / MEA) diikuti desorpsi termal di <em>stripper</em>' },
      { id: 'opt2', html: 'Filtrasi mekanis menggunakan saringan pasir cepat (<em>sand filter</em>)' },
      { id: 'opt3', html: 'Elektrolisis langsung gas buang kering pada suhu kamar tanpa pelarut' },
      { id: 'opt4', html: 'Distilasi atmosferis gas buang pada suhu 100°C' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Post-combustion CO₂ capture memisahkan CO₂ yang bertekanan parsial rendah (4–15% mol) dari gas buang dominan N₂ menggunakan reaksi reversibel asam-basa dengan pelarut amina.',
      steps: [
        'Pada kolom absorber bersuhu ~40°C, CO₂ (gas asam) bereaksi secara kimia dengan larutan basa lemah amina (MEA/MDEA) membentuk karbamat/bikarbonat.',
        'Larutan kaya CO₂ dipanaskan di kolom stripper (~110–120°C) untuk membalikkan reaksi sehingga dihasilkan aliran CO₂ murni siap kompresi & injeksi, sementara pelarut amina disirkulasikan kembali.'
      ],
      tip: 'Absorpsi kimia dengan amina (MEA) + regenerasi termal di stripper adalah teknologi standar industri untuk post-combustion CO₂ capture.'
    }
  }
];
