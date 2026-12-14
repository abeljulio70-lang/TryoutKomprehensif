window.PAKET_1 = [
  {
    id: 'P1-01',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Kelompok Unit Operation, Teknik Reaksi Kimia, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Jenis pompa yang paling tepat digunakan untuk memompa aliran air banjir dengan kapasitas (debit) sangat besar melewati tanggul setinggi 4 m (<em>head</em> rendah) adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Pompa Axial' },
      { id: 'opt2', html: 'Pompa Rotary (Gear/Screw)' },
      { id: 'opt3', html: 'Pompa Sentrifugal Radial' },
      { id: 'opt4', html: 'Pompa Reciprocating (Piston)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Klasifikasi pompa berdasarkan head dan debit: Pompa Axial memiliki specific speed (N_s) sangat tinggi sehingga optimal untuk debit sangat besar dengan head rendah (< 10 m).',
      steps: [
        'Banjir melewati tanggul 4 m menuntut debit fluida sangat besar (high capacity) dengan beda tinggi tekan (low head) sekitar 4 m.',
        'Pompa Axial mengalirkan fluida sejajar poros impeler sehingga menghasilkan debit sangat besar pada head rendah.',
        'Pompa Rotary dan Reciprocating (Positive Displacement) cocok untuk head tinggi dengan debit kecil-menengah dan fluida viskos; sedangkan Sentrifugal radial untuk rentang head dan debit menengah.'
      ],
      tip: 'Ingat kurva pemilihan pompa: Head rendah + debit sangat besar = Axial; Head tinggi + debit kecil = Positive Displacement.'
    }
  },
  {
    id: 'P1-02',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Kelompok Unit Operation, Pemrosesan Partikulat',
    stemHtml: '<p>Alat pengecil ukuran (<em>size reduction</em>) yang paling disarankan untuk mengecilkan ukuran butiran padatan dari sekitar 2 cm menjadi sekitar 0,2 cm (2 mm) adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Hammer mill' },
      { id: 'opt2', html: 'Blake-type jaw crusher' },
      { id: 'opt3', html: 'Dodge-type jaw crusher' },
      { id: 'opt4', html: 'Gyratory crusher' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Tahapan pengecilan ukuran: Primary crusher (umpan bongkahan besar → beberapa cm), Intermediate grinder (umpan cm → mm), Fine grinder (umpan mm → mikron).',
      steps: [
        'Rentang pengecilan dari 2 cm (20 mm) menjadi 0,2 cm (2 mm) termasuk kategori intermediate size reduction.',
        'Jaw crusher (Blake maupun Dodge) dan Gyratory crusher adalah primary crusher untuk bongkahan besar (umpan 20–100 cm menjadi produk sekitar 2–10 cm).',
        'Hammer mill bekerja dengan tumbukan berkecepatan tinggi dan dilengkapi saringan (screen) di bagian bawah, efektif menghasilkan produk 0,1–5 mm.'
      ],
      tip: 'Jaw & Gyratory = bongkahan besar; Hammer mill = kerikil cm → milimeter; Ball mill = serbuk halus (mikron).'
    }
  },
  {
    id: 'P1-03',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Operasi Pemisahan Bertingkat (OPB), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah menara distilasi memiliki jumlah <em>tray</em> sebanyak 30 buah dan diameter 1,8 m. Karena adanya kenaikan permintaan produk yang signifikan, diputuskan membangun menara distilasi baru yang serupa pada kondisi operasi yang sama persis (suhu, tekanan, komposisi umpan/distilat/bottom, dan <em>reflux ratio</em>), namun kapasitasnya dinaikkan menjadi 2 kali lipat. Spesifikasi menara distilasi baru yang paling tepat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Jumlah tray 30 buah, diameter 2,54 m' },
      { id: 'opt2', html: 'Jumlah tray 42 buah, diameter 2,54 m' },
      { id: 'opt3', html: 'Jumlah tray 42 buah, diameter 1,80 m' },
      { id: 'opt4', html: 'Jumlah tray 60 buah, diameter 3,60 m' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Jumlah stage/tray (N) ditentukan oleh tingkat pemisahan (komposisi & reflux ratio), sedangkan diameter kolom (D) ditentukan oleh laju alir uap-cair (luas penampang kolom A).',
      steps: [
        'Karena komposisi umpan, distilat, bottom, kondisi operasi, dan reflux ratio sama persis, maka jumlah stage ideal dan efisiensi tidak berubah: N₂ = N₁ = 30 tray.',
        'Untuk menjaga kecepatan uap (flooding velocity) tetap sama saat kapasitas naik 2 kali lipat, luas penampang kolom harus menjadi 2 kali lipat: A₂ = 2 A₁.',
        '(π/4) D₂² = 2 × (π/4) D₁² ⇒ D₂ = D₁ √2 = 1,8 × 1,4142 = 2,546 m ≈ 2,54 m.'
      ],
      tip: 'Ubah kemurnian/komposisi → ubah jumlah tray; ubah kapasitas/throughput → ubah diameter (D₂ = D₁ √(F₂/F₁)).'
    }
  },
  {
    id: 'P1-04',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Perpindahan Panas (Perpan), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah <em>double pipe heat exchanger</em> tersusun dari pipa dalam berdiameter dalam (ID) 2,067 in dan diameter luar (OD) 2,380 in, serta pipa luar berdiameter dalam (ID) 3,068 in dan diameter luar (OD) 3,500 in. Luas tampang aliran pada bagian anulus adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '0,0204 ft<sup>2</sup>' },
      { id: 'opt2', html: '0,0359 ft<sup>2</sup>' },
      { id: 'opt3', html: '0,0069 ft<sup>2</sup>' },
      { id: 'opt4', html: '0,0026 ft<sup>2</sup>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Aliran anulus berada di ruang antara dinding luar pipa dalam (OD₁) dan dinding dalam pipa luar (ID₂).',
      steps: [
        'Identifikasi diameter pembatas anulus: D_luar_pipa_dalam = 2,380 in dan D_dalam_pipa_luar = 3,068 in.',
        'Hitung luas anulus dalam in²: A = (π/4) × (3,068² − 2,380²) = 0,7854 × (9,4126 − 5,6644) = 0,7854 × 3,7482 = 2,9438 in².',
        'Konversi ke ft² (1 ft = 12 in ⇒ 1 ft² = 144 in²): A = 2,9438 / 144 = 0,02044 ft² ≈ 0,0204 ft².'
      ],
      tip: 'Hati-hati memilih pasangan diameter anulus: selalu pakai ID pipa luar dan OD pipa dalam, lalu bagi 144 untuk in² → ft².'
    }
  },
  {
    id: 'P1-05',
    category: 'Engineering Judgement (Kualitatif)',
    evalKey: 'Engineering Judgement',
    courses: 'Keselamatan Proses Kimia, TBP, PPK',
    stemHtml: '<p>Chlorine (Cl<sub>2</sub>) merupakan bahan kimia sangat reaktif dan berbahaya (<em>Oxidizing Gas Cat. 1</em>, <em>Acute Toxicity Cat. 2</em>, korosif, dan toksik bagi lingkungan akuatik). Kurva tekanan uap jenuh Cl<sub>2</sub> terhadap suhu disajikan pada grafik berikut.</p><p>Untuk menurunkan risiko dampak apabila terjadi kebocoran Cl<sub>2</sub> ke lingkungan, kondisi penyimpanan Cl<sub>2</sub> cair yang paling direkomendasikan secara keselamatan proses adalah ...</p>',
    diagramKey: 'chlorine_vp',
    options: [
      { id: 'opt1', html: 'Sebagai cairan pada suhu di bawah −30°C dan tekanan sekitar 1 bar' },
      { id: 'opt2', html: 'Sebagai cairan pada suhu kamar (25°C) dan tekanan di atas 10 bar' },
      { id: 'opt3', html: 'Sebagai cairan pada suhu di bawah −30°C dan tekanan di atas 10 bar' },
      { id: 'opt4', html: 'Sebagai cairan pada suhu kamar (25°C) dan tekanan atmosferis (1 bar)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Konsep Inherently Safer Design (Attenuation/Moderation): penyimpanan bahan berbahaya pada kondisi bertekanan atmosferis & dingin (refrigerated atmospheric storage) meminimalkan laju kebocoran dan fraksi penguapan seketika (flash fraction).',
      steps: [
        'Dari kurva tekanan uap, titik didih normal Cl₂ (pada P = 1 bar) adalah sekitar −34°C. Pada suhu kamar 25°C, Cl₂ membutuhkan tekanan tinggi (~7,8 bar) untuk tetap cair.',
        'Jika tangki bertekanan tinggi pada suhu kamar bocor, beda tekanan besar mendorong semburan cepat dan Cl₂ langsung mengalami flashing menjadi awan gas beracun.',
        'Jika disimpan sebagai cairan terdinginkan di bawah −30°C pada tekanan ~1 bar, laju kebocoran jauh lebih rendah dan penguapan terbatas oleh laju transfer panas dari lingkungan.'
      ],
      tip: 'Bahan gas toksik cair paling aman disimpan dingin pada ~1 bar (refrigerated storage) agar tidak terjadi flashing mendadak saat bocor.'
    }
  },
  {
    id: 'P1-06',
    category: 'Engineering Judgement (Kualitatif)',
    evalKey: 'Perancangan',
    courses: 'Perpindahan Panas (Perpan), PPK, TPPK',
    stemHtml: '<p>Dalam perancangan <em>Shell and Tube Heat Exchanger</em> yang mempertukarkan panas antara fluida proses yang bersifat sangat korosif serta mudah menimbulkan kerak (<em>fouling</em> tinggi) dengan air pendingin bersih, keputusan penempatan fluida yang paling tepat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Fluida korosif dan kotor ditempatkan di sisi <em>tube</em> (tube side)' },
      { id: 'opt2', html: 'Fluida korosif dan kotor ditempatkan di sisi <em>shell</em> (shell side)' },
      { id: 'opt3', html: 'Air pendingin bersih ditempatkan di sisi <em>tube</em> karena laju alirnya lebih kecil' },
      { id: 'opt4', html: 'Pemilihan sisi <em>shell</em> atau <em>tube</em> tidak memengaruhi biaya material maupun pembersihan' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Heuristik alokasi fluida pada Shell-and-Tube HE mempertimbangkan kemudahan pembersihan mekanis, biaya paduan tahan korosi, dan tekanan operasi.',
      steps: [
        'Fluida dengan kecenderungan fouling tinggi ditempatkan di dalam tube karena bagian dalam tube lurus mudah dibersihkan secara mekanis (hydrojetting/brushing), sedangkan sisi luar tube di dalam shell sulit dibersihkan.',
        'Fluida korosif ditempatkan di sisi tube agar material tahan korosi (misal Stainless Steel 316 atau Titanium) hanya dibutuhkan pada tube dan head/channel, sementara shell tetap dapat memakai carbon steel yang jauh lebih murah.'
      ],
      tip: 'Aturan emas STHE: Fluida kotor, korosif, dan bertekanan tinggi → masuk TUBE!'
    }
  },
  {
    id: 'P1-07',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Etanol dikonversi menjadi asam asetat di dalam reaktor fermentasi kontinu yang dialiri udara berlebih menurut reaksi:</p><p class="chem-eq">C<sub>2</sub>H<sub>5</sub>OH + O<sub>2</sub> → CH<sub>3</sub>COOH + H<sub>2</sub>O</p><p>Target produksi asam asetat adalah 2 kg/jam. Karena bakteri terimobilisasi hanya mampu menoleransi konsentrasi asam asetat maksimum sebesar 12% berat pada larutan keluar reaktor, maka konsentrasi larutan etanol maksimum (dalam % berat, campuran etanol–air) yang dapat diumpankan ke reaktor adalah ... (BM Etanol = 46; BM Asam Asetat = 60; BM Air = 18)</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '9,8%' },
      { id: 'opt2', html: '9,5%' },
      { id: 'opt3', html: '10,3%' },
      { id: 'opt4', html: '10,6%' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Neraca massa reaktif: stoikiometri reaksi menghasilkan 1 mol asam asetat dan 1 mol air dari setiap 1 mol etanol yang bereaksi.',
      steps: [
        'Massa larutan keluar total = 2 kg/jam / 0,12 = 16,667 kg/jam. Maka massa air di aliran keluar = 16,667 − 2 = 14,667 kg/jam.',
        'Mol CH₃COOH terbentuk = 2 / 60 = 1/30 kmol/jam. Berdasarkan stoikiometri, diperlukan etanol = 1/30 kmol/jam = (1/30) × 46 = 1,533 kg/jam.',
        'Reaksi juga menghasilkan air sebanyak 1/30 kmol/jam = (1/30) × 18 = 0,600 kg/jam.',
        'Air yang berasal dari umpan larutan etanol = 14,667 − 0,600 = 14,067 kg/jam.',
        'Total massa larutan umpan (etanol + air) = 1,533 + 14,067 = 15,600 kg/jam.',
        'Konsentrasi etanol dalam umpan = (1,533 / 15,600) × 100% = 9,83% ≈ 9,8%.'
      ],
      tip: 'Jangan lupa memperhitungkan air yang TERBENTUK dari reaksi saat menghitung neraca air masuk!'
    }
  },
  {
    id: 'P1-08',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Larutan NaOH dalam air berkadar 10% berat dipekatkan dalam sebuah evaporator sehingga dihasilkan larutan NaOH 40% berat sebanyak 10 ton/jam. Banyaknya air yang diuapkan di dalam evaporator adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '30 ton/jam' },
      { id: 'opt2', html: '25 ton/jam' },
      { id: 'opt3', html: '20 ton/jam' },
      { id: 'opt4', html: '35 ton/jam' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Neraca komponen tie-component (NaOH non-volatil tidak ikut menguap): massa NaOH masuk sama dengan massa NaOH keluar.',
      steps: [
        'Massa NaOH dalam produk pekat = 40% × 10 ton/jam = 4 ton/jam.',
        'Karena hanya air yang menguap, seluruh NaOH berasal dari umpan: 0,10 × F = 4 ton/jam ⇒ F = 40 ton/jam.',
        'Neraca massa total: F = V + P ⇒ V = F − P = 40 − 10 = 30 ton/jam.'
      ],
      tip: 'Cari komponen pengikat (tie component) yang tidak menguap/bereaksi, hitung laju umpan total F, lalu kurangkan produk P.'
    }
  },
  {
    id: 'P1-09',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Panas',
    courses: 'Azas Teknik Kimia (ATK), Termodinamika',
    stemHtml: '<p>Cairan murni A sebanyak 100 kg/menit pada suhu 140°C dan tekanan 8 atm diekspansikan secara adiabatik melalui keran (<em>throttling valve</em>) hingga tekanannya turun menjadi 1 atm sehingga sebagian cairan menguap. Diketahui titik didih normal cairan A = 90°C, kapasitas panas cairan A = 0,9 kal/(g·°C), kapasitas panas uap A = 0,4 kal/(g·°C), dan kalor laten penguapan A pada 90°C = 300 kal/g. Persen massa cairan A yang menguap adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '15%' },
      { id: 'opt2', html: '13%' },
      { id: 'opt3', html: '17%' },
      { id: 'opt4', html: '20%' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Proses throttling bersifat isentalpik (ΔH = 0): kelebihan panas sensibel cairan di atas titik didih pada tekanan akhir dipakai untuk menguapkan sebagian cairan.',
      steps: [
        'Pada tekanan akhir 1 atm, suhu kesetimbangan uap-cair adalah titik didih normalnya T_b = 90°C.',
        'Panas sensibel yang dilepas saat cairan turun dari 140°C ke 90°C: Q_sens = m_total × Cp_cair × (140 − 90) = 100 kg/menit × 0,9 kal/(g·°C) × 50°C = 4.500 kg·kal/(g·menit).',
        'Panas ini digunakan untuk menguapkan sebagian cairan: m_uap × λ = Q_sens ⇒ m_uap × 300 = 4.500 ⇒ m_uap = 15 kg/menit.',
        'Persen teruapkan = (15 / 100) × 100% = 15%.'
      ],
      tip: 'Untuk flash adiabatik sederhana: fraksi menguap ≈ Cp_cair × (T_awal − T_didih_akhir) / λ.'
    }
  },
  {
    id: 'P1-10',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Kimia Fisis, Termodinamika',
    stemHtml: '<p>Perhatikan tabel data sifat termofisika untuk zat murni P, Q, R, dan S berikut:</p><table class="q-table"><thead><tr><th>Zat</th><th>Cp Cair (J/mol·K)</th><th>Cp Uap (J/mol·K)</th><th>Panas Penguapan ΔH<sub>vap</sub> (J/mol)</th><th>Titik Didih Normal (K)</th></tr></thead><tbody><tr><td>P</td><td>10,5</td><td>15,0</td><td>6000</td><td>350</td></tr><tr><td>Q</td><td>11,0</td><td>14,0</td><td>7000</td><td>360</td></tr><tr><td>R</td><td>10,0</td><td>13,0</td><td>9000</td><td>340</td></tr><tr><td>S</td><td>9,5</td><td>12,5</td><td>7500</td><td>355</td></tr></tbody></table><p>Zat yang tekanan uap / titik didihnya paling sensitif dipengaruhi oleh perubahan suhu adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Zat R' },
      { id: 'opt2', html: 'Zat Q' },
      { id: 'opt3', html: 'Zat S' },
      { id: 'opt4', html: 'Zat P' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan Clausius–Clapeyron menyatakan hubungan perubahan tekanan uap jenuh (dan titik didih) terhadap suhu: d(ln P^sat)/d(1/T) = −ΔH_vap / R.',
      steps: [
        'Kemiringan (gradien) kurva ln P^sat terhadap 1/T sebanding langsung dengan besarnya panas penguapan (ΔH_vap).',
        'Semakin besar ΔH_vap, semakin curam perubahan tekanan uap terhadap perubahan suhu.',
        'Dari tabel, Zat R memiliki ΔH_vap terbesar (9000 J/mol), sehingga paling sensitif terhadap perubahan suhu.'
      ],
      tip: 'Ingat Clausius-Clapeyron: gradien tekanan uap terhadap suhu dikendalikan langsung oleh ΔH_vap.'
    }
  },
  {
    id: 'P1-11',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Kimia Organik, Kimia Fisis',
    stemHtml: '<p>Manakah urutan kenaikan titik didih normal (T<sub>bp</sub>) yang tepat pada tekanan 1 atm untuk senyawa aromatik berikut: benzena, toluena, dan o-xilena?</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Benzena < Toluena < o-Xilena' },
      { id: 'opt2', html: 'o-Xilena < Toluena < Benzena' },
      { id: 'opt3', html: 'Toluena < o-Xilena < Benzena' },
      { id: 'opt4', html: 'Benzena < o-Xilena < Toluena' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Untuk deret senyawa hidrokarbon homolog nonpolar dengan tipe gaya antarmolekul sama (gaya dispersi London), titik didih meningkat seiring bertambahnya massa molekul (Mr) dan luas permukaan kontak.',
      steps: [
        'Benzena (C₆H₆, Mr = 78 g/mol, T_bp ≈ 80,1°C).',
        'Toluena / metilbenzena (C₇H₈, Mr = 92 g/mol, T_bp ≈ 110,6°C).',
        'o-Xilena / 1,2-dimetilbenzena (C₈H₁₀, Mr = 106 g/mol, T_bp ≈ 144,4°C).',
        'Jadi urutan titik didih dari terendah ke tertinggi adalah Benzena < Toluena < o-Xilena.'
      ],
      tip: 'Jangan tertukar titik didih (dipengaruhi Mr & kepolaran) dengan titik leleh (sangat dipengaruhi simetri kristal, sehingga benzena meleleh lebih tinggi dari toluena).'
    }
  },
  {
    id: 'P1-12',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Proses Transfer (PT), Transportasi Bahan',
    stemHtml: '<p>Suatu fluida Newtonian mengalir di dalam pipa berdiameter 20 cm dengan profil kecepatan aksial sebagai fungsi posisi radial <em>r</em>:</p><p class="math-block"><em>v<sub>z</sub></em> = 10 <span class="paren">(</span>1 − <span class="frac"><span class="num"><em>r</em></span><span class="den"><em>R</em></span></span><sup>3/2</sup><span class="paren">)</span> m/s</p><p>dengan <em>R</em> adalah jari-jari dalam pipa. Debit volumetrik fluida di dalam pipa tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '0,043π m<sup>3</sup>/detik' },
      { id: 'opt2', html: '0,021π m<sup>3</sup>/detik' },
      { id: 'opt3', html: '0,210π m<sup>3</sup>/detik' },
      { id: 'opt4', html: '0,430π m<sup>3</sup>/detik' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Debit volumetrik diperoleh dari integral profil kecepatan terhadap elemen luas cincin pipa: Q = ∫₀ᴿ v_z(r) · 2πr dr.',
      steps: [
        'Diketahui D = 20 cm ⇒ R = 10 cm = 0,1 m.',
        'Q = ∫₀ᴿ 10 [1 − (r/R)^(3/2)] · 2πr dr = 20π ∫₀ᴿ [r − r^(5/2) / R^(3/2)] dr.',
        'Evaluasi integral: [r²/2 − (2/7) r^(7/2) / R^(3/2)]₀ᴿ = R² (1/2 − 2/7) = R² (3/14).',
        'Substitusi R = 0,1 m: Q = 20π × (0,01) × (3/14) = 0,2π × (3/14) = (0,6/14)π = 0,04286π ≈ 0,043π m³/detik.'
      ],
      tip: 'Selalu ubah diameter/jari-jari ke satuan meter (R = 0,1 m) sebelum mengintegralkan 2πr dr.'
    }
  },
  {
    id: 'P1-13',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Perpindahan Panas (Perpan), Proses Transfer',
    stemHtml: '<p>Pada sebuah <em>Shell and Tube Heat Exchanger</em> 1-1 yang masih baru (bersih), air pendingin (<em>Cp</em> = 4200 J/(kg·K)) bersuhu masuk 305 K sebanyak 0,8 kg/s dialirkan ke sisi <em>tube</em> dan gas panas (<em>Cp</em> = 1008 J/(kg·K)) bersuhu masuk 500 K sebanyak 0,5 kg/s dialirkan secara berlawanan arah (<em>counter-current</em>) di sisi <em>shell</em>. Teramati suhu keluar air = 320 K.</p><p>Selang beberapa bulan kemudian, dengan laju alir dan suhu masuk kedua fluida yang sama, suhu keluar air turun menjadi 318 K. Jika luas perpindahan panas konstan <em>A</em> = 1 m<sup>2</sup>, maka faktor pengotor (<em>fouling factor</em>, <em>R<sub>f</sub></em>) yang timbul adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '0,0006 m<sup>2</sup>·K/W' },
      { id: 'opt2', html: '0,0060 m<sup>2</sup>·K/W' },
      { id: 'opt3', html: '0,0003 m<sup>2</sup>·K/W' },
      { id: 'opt4', html: '0,0030 m<sup>2</sup>·K/W' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Fouling factor merupakan selisih tahanan perpindahan panas total kondisi kotor terhadap kondisi bersih: R_f = (1 / U_kotor) − (1 / U_bersih), dengan Q = U · A · ΔT_LMTD.',
      steps: [
        'Kondisi bersih: Q_c = 0,8 × 4200 × (320 − 305) = 50.400 W. Suhu keluar gas: T_h2 = 500 − 50.400 / (0,5 × 1008) = 400 K.',
        'Counter-current ΔT₁ = 500 − 320 = 180 K; ΔT₂ = 400 − 305 = 95 K ⇒ LMTD_c = (180 − 95)/ln(180/95) = 133,0 K ⇒ 1/U_c = A·LMTD_c / Q_c = 133,0 / 50.400 = 0,002639 m²·K/W.',
        'Kondisi kotor: Q_f = 0,8 × 4200 × (318 − 305) = 43.680 W. Suhu keluar gas: T_h2 = 500 − 43.680 / 504 = 413,33 K.',
        'ΔT₁ = 500 − 318 = 182 K; ΔT₂ = 413,33 − 305 = 108,33 K ⇒ LMTD_f = (182 − 108,33)/ln(182/108,33) = 142,0 K ⇒ 1/U_f = 142,0 / 43.680 = 0,003251 m²·K/W.',
        'R_f = 0,003251 − 0,002639 = 0,000612 ≈ 0,0006 m²·K/W.'
      ],
      tip: 'Perhatikan nilai m·Cp gas panas = 0,5 × 1008 = 504 W/K, sehingga setiap penurunan 1 K pada air menaikkan suhu keluar gas sebesar (3360/504) = 6,67 K.'
    }
  },
  {
    id: 'P1-14',
    category: 'Termodinamika',
    evalKey: 'Termodinamika',
    courses: 'Termodinamika',
    stemHtml: '<p>Uap air dengan laju alir 10 kg/detik pada tekanan 171,4 bar dan suhu 350°C dimasukkan ke dalam sebuah turbin adiabatik. Uap keluar turbin berada pada tekanan 1,0133 bar dan suhu 100°C. Jika efisiensi turbin adalah 80% dari kerja isentropiknya, berapakah daya sumbu (<em>shaft work</em>) yang dihasilkan oleh turbin?</p><p><strong>Data sifat uap:</strong><br>Uap masuk (171,4 bar; 350°C): <em>H</em> = 2542 kJ/kg; <em>S</em> = 5,1681 kJ/(kg·K)<br>Kondisi jenuh 1,0133 bar (100°C): <em>H<sub>v</sub></em> = 2675,7 kJ/kg; <em>H<sub>L</sub></em> = 419,06 kJ/kg; <em>S<sub>v</sub></em> = 7,3545 kJ/(kg·K); <em>S<sub>L</sub></em> = 1,30689 kJ/(kg·K)</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '5,457 MW' },
      { id: 'opt2', html: '4,556 MW' },
      { id: 'opt3', html: '4,565 MW' },
      { id: 'opt4', html: '6,545 MW' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Ekspansi isentropik pada turbin menjaga entropi konstan (S₂s = S₁). Bila S₂s berada di antara S_L dan S_v, uap keluar berupa campuran uap–cair dengan kualitas uap x_s.',
      steps: [
        'Cari kualitas uap isentropik x_s pada P₂ = 1,0133 bar: x_s = (S₁ − S_L) / (S_v − S_L) = (5,1681 − 1,30689) / (7,3545 − 1,30689) = 3,86121 / 6,04761 = 0,63847.',
        'Hitung entalpi isentropik keluar: H₂s = H_L + x_s (H_v − H_L) = 419,06 + 0,63847 × (2675,7 − 419,06) = 419,06 + 1440,80 = 1859,86 kJ/kg.',
        'Kerja isentropik per kg: ΔH_s = H₁ − H₂s = 2542 − 1859,86 = 682,14 kJ/kg.',
        'Daya aktual turbin = m · η · ΔH_s = 10 kg/s × 0,80 × 682,14 kJ/kg = 5457,1 kW ≈ 5,457 MW.'
      ],
      tip: 'Selalu cek apakah S₁ < S_v pada tekanan keluar; jika iya, pasti ada fase cair (campuran) sehingga harus mencari kualitas x terlebih dahulu.'
    }
  },
  {
    id: 'P1-15',
    category: 'Termodinamika',
    evalKey: 'Termodinamika',
    courses: 'Termodinamika',
    stemHtml: '<p>Suatu pembangkit listrik bekerja di antara reservoir panas bersuhu 400°C dan reservoir dingin bersuhu 35°C. Efisiensi termal siklus pembangkit tersebut adalah 80% dari efisiensi siklus Carnot yang bekerja pada suhu reservoir yang sama. Jika kalor yang dimasukkan di boiler adalah 120 kJ/detik, banyaknya panas yang terbuang ke reservoir dingin adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '68 kJ/s' },
      { id: 'opt2', html: '56 kJ/s' },
      { id: 'opt3', html: '75 kJ/s' },
      { id: 'opt4', html: '84 kJ/s' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Efisiensi Carnot menggunakan suhu mutlak (Kelvin): η_Carnot = 1 − T_C / T_H, sedangkan η_aktual = W / Q_H dan Q_C = Q_H − W.',
      steps: [
        'Konversi suhu ke Kelvin: T_H = 400 + 273,15 = 673,15 K; T_C = 35 + 273,15 = 308,15 K.',
        'Efisiensi Carnot: η_Carnot = 1 − (308,15 / 673,15) = 0,5422 (54,22%).',
        'Efisiensi aktual: η_akt = 0,80 × 0,5422 = 0,4338.',
        'Kerja dihasilkan W = 0,4338 × 120 = 52,05 kJ/s.',
        'Panas terbuang Q_C = Q_H − W = 120 − 52,05 = 67,95 kJ/s ≈ 68 kJ/s.'
      ],
      tip: 'Jebakan paling umum: lupa mengubah °C menjadi Kelvin pada rumus Carnot!'
    }
  },
  {
    id: 'P1-16',
    category: 'Dalpros (Kuantitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses',
    stemHtml: '<p>Suatu proses dengan sistem pengendalian <em>feedback</em> (<em>unity feedback</em>) mempunyai <em>open-loop transfer function</em>:</p><p class="math-block"><em>G<sub>OL</sub></em>(<em>s</em>) = <span class="frac"><span class="num">4<em>K<sub>c</sub></em></span><span class="den">(<em>s</em> + 1)(<em>s</em> + 2)(<em>s</em> + 3)</span></span></p><p>Batas nilai penguatan proporsional <em>K<sub>c</sub></em> (&gt; 0) agar sistem <em>closed-loop</em> dijamin berada dalam keadaan stabil adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>K<sub>c</sub></em> < 15' },
      { id: 'opt2', html: '<em>K<sub>c</sub></em> < 5' },
      { id: 'opt3', html: '<em>K<sub>c</sub></em> < 10' },
      { id: 'opt4', html: '<em>K<sub>c</sub></em> < 20' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Kestabilan sistem closed-loop diuji melalui akar persamaan karakteristik 1 + G_OL(s) = 0 menggunakan kriteria Routh–Hurwitz.',
      steps: [
        'Uraikan penyebut: (s + 1)(s + 2)(s + 3) = (s² + 3s + 2)(s + 3) = s³ + 6s² + 11s + 6.',
        'Persamaan karakteristik: 1 + G_OL(s) = 0 ⇒ s³ + 6s² + 11s + (6 + 4K_c) = 0.',
        'Untuk polinomial orde-3 a₃s³ + a₂s² + a₁s + a₀ = 0, syarat stabil Routh–Hurwitz (dengan semua koefisien > 0) adalah a₂·a₁ > a₃·a₀.',
        'Substitusi: 6 × 11 > 1 × (6 + 4K_c) ⇒ 66 > 6 + 4K_c ⇒ 4K_c < 60 ⇒ K_c < 15.'
      ],
      tip: 'Hafalkan rumus cepat Routh–Hurwitz orde-3 (s³ + a₂s² + a₁s + a₀ = 0): stabil jika semua koefisien > 0 dan a₂·a₁ > a₀.'
    }
  },
  {
    id: 'P1-17',
    category: 'Dalpros (Kualitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Pada sistem kendali proses industri, penggunaan pengendali Proporsional (P) saja sering kali meninggalkan penyimpangan tetap (<em>steady-state offset</em>) setelah terjadi perubahan <em>setpoint</em> atau gangguan berbentuk <em>step</em>. Mode pengendali yang harus ditambahkan agar <em>offset</em> tersebut dapat dihilangkan sepenuhnya adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Mode Integral (I)' },
      { id: 'opt2', html: 'Mode Derivatif (D)' },
      { id: 'opt3', html: 'Memperbesar nilai <em>proportional band</em>' },
      { id: 'opt4', html: 'Menambahkan <em>dead time</em> pada sensor' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pengendali Integral (I) mengakumulasi galat (error) terhadap waktu sehingga keluaran pengendali terus berubah selama error belum bernilai nol.',
      steps: [
        'Pengendali P hanya bereaksi proporsional terhadap galat saat ini; pada kondisi tunak dengan bukaan katup baru, galat tidak dapat nol (terjadi offset).',
        'Aksi Integral mengintegralkan error terhadap waktu: u(t) = K_c [e(t) + (1/τ_I) ∫ e(t) dt], sehingga proses hanya bisa mencapai kondisi tunak apabila e(∞) = 0 (offset hilang).'
      ],
      tip: 'Ingat peran PID: P = cepat merespons tapi ada offset; I = hapus offset (tapi lebih lambat/osilatif); D = antisipatif & meredam osilasi.'
    }
  },
  {
    id: 'P1-18',
    category: 'Dalpros (Kualitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah reaktor eksotermis beroperasi menggunakan jaket air pendingin yang laju alirnya diatur oleh katup kendali pneumatik (<em>pneumatic control valve</em>). Untuk menjamin keamanan apabila terjadi kegagalan pasokan udara instrumen (<em>instrument air failure</em>), posisi <em>fail-safe</em> katup air pendingin harus dirancang sebagai ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Air-to-Close</em> (<em>Fail-Open</em> / FO)' },
      { id: 'opt2', html: '<em>Air-to-Open</em> (<em>Fail-Close</em> / FC)' },
      { id: 'opt3', html: '<em>Fail-Last-Position</em> pada semua kondisi darurat' },
      { id: 'opt4', html: 'Katup pengaman manual tanpa pegas balik' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Penentuan posisi fail-safe (FO vs FC) didasarkan pada kondisi paling aman ketika sinyal udara instrumen atau listrik hilang.',
      steps: [
        'Pada reaktor eksotermis, bahaya utama adalah kenaikan suhu tak terkendali (thermal runaway) bila pendinginan terhenti.',
        'Saat udara instrumen mati (0 psig), katup air pendingin harus terbuka penuh (Fail-Open) agar pendinginan maksimal tetap berjalan.',
        'Secara mekanis, katup Fail-Open bekerja secara Air-to-Close (udara masuk mendorong katup menutup; bila udara hilang, pegas membuka katup).'
      ],
      tip: 'Reaktor eksotermis: Air pendingin = Fail-Open (Air-to-Close); Umpan reaktan / Steam pemanas = Fail-Close (Air-to-Open).'
    }
  },
  {
    id: 'P1-19',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Reaksi heterogen antara gas A dan butiran padatan B mengikuti reaksi <em>A<sub>(g)</sub> + B<sub>(s)</sub> → P<sub>(g)</sub></em> dengan model <em>shrinking core</em> (inti menyusut). Apabila tahap difusi gas A melalui lapisan abu mengontrol laju reaksi, konversi padatan B (<em>x</em>) setiap waktu (<em>t</em>) dinyatakan sebagai:</p><p class="math-block">1 − <span class="frac"><span class="num">2</span><span class="den">3</span></span><em>x</em> − (1 − <em>x</em>)<sup>2/3</sup> = <em>k</em> · <em>t</em></p><p>Pada persamaan tersebut, nilai tetapan <em>k</em> ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Berbanding terbalik terhadap kuadrat diameter partikel padat' },
      { id: 'opt2', html: 'Berbanding terbalik terhadap diameter partikel padat' },
      { id: 'opt3', html: 'Berbanding lurus terhadap kuadrat konsentrasi gas A' },
      { id: 'opt4', html: 'Berbanding terbalik terhadap difusivitas efektif A melalui lapisan abu' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada Shrinking Core Model (SCM) partikel sferis dengan difusi lapisan abu mengontrol, waktu konversi total τ = ρ_B R² / (6 b D_e C_Ag), dengan k = 1 / τ.',
      steps: [
        'Karena t / τ = 1 − (2/3)x − (1−x)^(2/3) = k · t, maka k = 1/τ = 6 b D_e C_Ag / (ρ_B R²).',
        'Terlihat bahwa k berbanding lurus terhadap D_e dan C_Ag (bukan kuadratnya), serta berbanding terbalik terhadap R² (kuadrat jari-jari atau kuadrat diameter partikel padat).'
      ],
      tip: 'Pada SCM: Film gas mengontrol → τ ∝ R¹·⁵–R²; Abu mengontrol → τ ∝ R² (k ∝ 1/D²); Reaksi kimia mengontrol → τ ∝ R (k ∝ 1/D).'
    }
  },
  {
    id: 'P1-20',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Reaksi orde 1 searah <em>A → B</em> dijalankan di dalam reaktor <em>batch</em> yang bekerja secara isotermis. Setelah reaksi berlangsung selama 20 menit, diperoleh konversi <em>X</em> = 0,4. Jika reaksi dibiarkan berlanjut sampai 50 menit, konversi yang diperoleh adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '0,721' },
      { id: 'opt2', html: '0,673' },
      { id: 'opt3', html: '0,764' },
      { id: 'opt4', html: '0,842' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan desain reaktor batch isotermis orde-1 (volume konstan): −ln(1 − X) = k · t.',
      steps: [
        'Pada t₁ = 20 menit, X₁ = 0,4 ⇒ −ln(1 − 0,4) = k · 20 ⇒ k = −ln(0,6) / 20 = 0,5108 / 20 = 0,02554 menit⁻¹.',
        'Pada t₂ = 50 menit: −ln(1 − X₂) = 0,02554 × 50 = 1,2771.',
        'Atau langsung pakai perbandingan: 1 − X₂ = (1 − 0,4)^(50/20) = 0,6^2,5 = 0,2789.',
        'Maka X₂ = 1 − 0,2789 = 0,7211 ≈ 0,721.'
      ],
      tip: 'Untuk reaksi orde-1 batch: (1 − X₂) = (1 − X₁)^(t₂/t₁) — sangat cepat dihitung tanpa mencari nilai k terlebih dahulu!'
    }
  },
  {
    id: 'P1-21',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Matematika, Matematika Teknik Kimia (MTK)',
    stemHtml: '<p>Penyelesaian umum dari persamaan diferensial orde dua berikut:</p><p class="math-block"><span class="frac"><span class="num"><em>d</em></span><span class="den"><em>dr</em></span></span><span class="paren">(</span><em>r</em> <span class="frac"><span class="num"><em>dT</em></span><span class="den"><em>dr</em></span></span><span class="paren">)</span> = −<span class="frac"><span class="num"><em>Q</em></span><span class="den"><em>k</em></span></span> <em>r</em></p><p>adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>T</em> = −<span class="frac"><span class="num"><em>Q</em></span><span class="den">4<em>k</em></span></span> <em>r</em><sup>2</sup> + <em>C</em><sub>1</sub> ln <em>r</em> + <em>C</em><sub>2</sub>' },
      { id: 'opt2', html: '<em>T</em> = −<span class="frac"><span class="num"><em>Q</em></span><span class="den">2<em>k</em></span></span> <em>r</em><sup>2</sup> + <em>C</em><sub>1</sub> ln <em>r</em><sup>2</sup> + <em>C</em><sub>2</sub>' },
      { id: 'opt3', html: '<em>T</em> = <span class="frac"><span class="num"><em>Q</em></span><span class="den">4<em>k</em></span></span> <em>r</em><sup>2</sup> + <em>C</em><sub>1</sub> ln <em>r</em> + <em>C</em><sub>2</sub>' },
      { id: 'opt4', html: '<em>T</em> = <span class="frac"><span class="num"><em>Q</em></span><span class="den">2<em>k</em></span></span> <em>r</em><sup>2</sup> + <em>C</em><sub>1</sub> ln <em>r</em><sup>2</sup> + <em>C</em><sub>2</sub>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Integrasikan persamaan diferensial secara bertahap terhadap variabel r dengan menyertakan konstanta integrasi C₁ dan C₂ pada setiap langkah.',
      steps: [
        'Integrasi pertama terhadap r: r (dT/dr) = −(Q/k) · (r²/2) + C₁.',
        'Bagi kedua ruas dengan r: dT/dr = −(Q / 2k) r + C₁ / r.',
        'Integrasi kedua terhadap r: T(r) = −(Q / 2k) · (r²/2) + C₁ ln r + C₂ = −(Q / 4k) r² + C₁ ln r + C₂.'
      ],
      tip: 'Selalu cek hasil dengan menurunkan kembali: d/dr(−Qr²/4k + C₁ ln r) = −Qr/2k + C₁/r; dikali r lalu diturunkan lagi menjadi −Qr/k.'
    }
  },
  {
    id: 'P1-22',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Metode Numerik, Matematika Teknik Kimia (MTK)',
    stemHtml: '<p>Metode Newton–Raphson digunakan untuk menghitung akar kuadrat suatu bilangan positif <em>R</em> dengan menyelesaikan persamaan nonlinier <em>f</em>(<em>x</em>) = <em>x</em><sup>2</sup> − <em>R</em> = 0. Formula iterasi yang tepat untuk metode tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>x</em><sub><em>i</em>+1</sub> = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="paren">(</span><em>x<sub>i</sub></em> + <span class="frac"><span class="num"><em>R</em></span><span class="den"><em>x<sub>i</sub></em></span></span><span class="paren">)</span>' },
      { id: 'opt2', html: '<em>x</em><sub><em>i</em>+1</sub> = <span class="frac"><span class="num">1</span><span class="den">2</span></span><span class="paren">(</span><em>x<sub>i</sub></em> − <span class="frac"><span class="num"><em>R</em></span><span class="den"><em>x<sub>i</sub></em></span></span><span class="paren">)</span>' },
      { id: 'opt3', html: '<em>x</em><sub><em>i</em>+1</sub> = <em>x<sub>i</sub></em> − <span class="frac"><span class="num"><em>x<sub>i</sub></em><sup>2</sup> + <em>R</em></span><span class="den">2<em>x<sub>i</sub></em></span></span>' },
      { id: 'opt4', html: '<em>x</em><sub><em>i</em>+1</sub> = <em>x<sub>i</sub></em> + <span class="frac"><span class="num"><em>x<sub>i</sub></em><sup>2</sup> − <em>R</em></span><span class="den">2<em>x<sub>i</sub></em></span></span>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Rumus iterasi Newton–Raphson untuk mencari akar f(x) = 0 adalah x_{i+1} = x_i − f(x_i) / f\'(x_i).',
      steps: [
        'Diketahui f(x) = x² − R, sehingga turunannya f\'(x) = 2x.',
        'Substitusikan ke rumus Newton–Raphson: x_{i+1} = x_i − (x_i² − R) / (2x_i).',
        'Samakan penyebut: x_{i+1} = (2x_i² − x_i² + R) / (2x_i) = (x_i² + R) / (2x_i) = 1/2 (x_i + R/x_i).'
      ],
      tip: 'Uji dengan nilai mudah R = 9 dan tebakan awal x₀ = 3: rumus yang benar harus menghasilkan x₁ = 3 (titik tetap).'
    }
  },
  {
    id: 'P1-23',
    category: 'Safety and Environment (SHE)',
    evalKey: 'SHE',
    courses: 'Keselamatan Proses Kimia, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Seorang teknisi akan memasuki tangki penyimpanan hidrokarbon cair atmosferis yang telah selesai beroperasi untuk keperluan inspeksi dan pembersihan di dalam tangki (<em>confined space entry</em>). Tindakan keselamatan wajib sebelum pekerja diizinkan masuk adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Isolasi energi & perpipaan (LOTO/blinding), pengosongan & purging gas inert, ventilasi udara, uji gas atmosfer (O<sub>2</sub> 19,5–23,5%, LEL, gas toksik), dan penerbitan izin masuk ruang terbatas' },
      { id: 'opt2', html: 'Membuka manhole atas lalu langsung memasang blower udara selama 15 menit tanpa perlu isolasi pipa ataupun uji gas' },
      { id: 'opt3', html: 'Mengalirkan nitrogen (N<sub>2</sub>) secara kontinu selama pekerja berada di dalam tangki agar tidak terjadi kebakaran' },
      { id: 'opt4', html: 'Mengisi tangki dengan air sampai setengah penuh lalu membiarkan pekerja masuk memakai masker debu biasa' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Keselamatan Confined Space Entry mencegah tiga bahaya utama: kekurangan oksigen (asfiksia), atmosfer mudah terbakar/meledak, serta paparan uap toksik atau pelepasan energi tak terduga.',
      steps: [
        'Langkah 1: Isolasi positif seluruh jalur proses/energi (Lockout/Tagout dan pemasangan blind/slip plate).',
        'Langkah 2: Pengosongan cairan, purging uap hidrokarbon dengan gas inert (N₂/steam), lalu ventilasi dengan udara segar (gas N₂ TIDAK boleh tetap dialirkan saat pekerja masuk karena menyebabkan mati lemas/asfiksia!).',
        'Langkah 3: Pengukuran atmosfer ruang terbatas (O₂ antara 19,5–23,5%, LEL di bawah ambang aman, dan bebas gas beracun seperti H₂S/benzena) serta penerbitan Confined Space Entry Permit dengan penjaga luar (standby person).'
      ],
      tip: 'Purging dengan N₂ dilakukan SEBELUM ventilasi udara, bukan saat pekerja berada di dalam tangki!'
    }
  },
  {
    id: 'P1-24',
    category: 'Safety and Environment (SHE)',
    evalKey: 'SHE',
    courses: 'Keselamatan Proses Kimia, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Dalam kajian <em>Hazard and Operability Study</em> (HAZOP) pada pipa suplai air pendingin menuju jaket reaktor eksotermis, kombinasi <em>guide word</em> <strong>"NO"</strong> dan <em>parameter</em> <strong>"FLOW"</strong> menghasilkan deviasi <em>"No Flow"</em>. Konsekuensi paling kritis serta lapisan pengaman (<em>safeguard</em>) yang tepat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Kenaikan suhu tak terkendali (<em>thermal runaway</em>) hingga <em>overpressure</em>; pengaman berupa alarm suhu tinggi, Safety Instrumented System (SIS) pemutus umpan reaktan, dan Pressure Relief Valve (PRV)' },
      { id: 'opt2', html: 'Pembekuan produk di dalam reaktor; pengaman berupa penambahan steam pemanas bertekanan tinggi' },
      { id: 'opt3', html: 'Terjadinya kavitasi ringan pada pipa keluar produk tanpa risiko termal pada reaktor' },
      { id: 'opt4', html: 'Penurunan laju reaksi disertai turunnya tekanan reaktor di bawah vakum' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Metodologi HAZOP memadukan Guide Word (NO, MORE, LESS, REVERSE, dll.) dengan Parameter Proses (FLOW, TEMPERATURE, PRESSURE, LEVEL) untuk mengidentifikasi skenario bahaya dan lapisan proteksi (IPL).',
      steps: [
        'Jika aliran air pendingin hilang (No Flow) sementara reaksi eksotermis terus berlangsung, panas reaksi terakumulasi di dalam reaktor.',
        'Akibatnya suhu naik eksponensial (thermal runaway), mempercepat laju reaksi, menguapkan cairan, dan menyebabkan tekanan berlebih (overpressure).',
        'Safeguard berlapis: BPCS alarm (TAHH), Safety Instrumented System (SIS) untuk trip umpan/emergency cooling, dan Pressure Relief Valve (PRV) sebagai proteksi mekanis terakhir.'
      ],
      tip: 'No Cooling Flow pada reaktor eksotermis = Runaway Reaction → butuh Alarm + SIS Trip + PRV.'
    }
  },
  {
    id: 'P1-25',
    category: 'Ilmu Dasar (Kimia, Fisika)',
    evalKey: 'Ilmu Dasar (Kimia, Fisika)',
    courses: 'Kimia Umum, Kimia Analisis dan Instrumentasi',
    stemHtml: '<p>Tersedia larutan HCl pekat dengan konsentrasi 12,1 M. Volume larutan HCl pekat yang dibutuhkan untuk membuat 1 L larutan HCl 0,1 M adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '8,26 mL' },
      { id: 'opt2', html: '0,826 mL' },
      { id: 'opt3', html: '82,6 mL' },
      { id: 'opt4', html: '1,21 mL' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Hukum kekekalan mol pada pengenceran larutan: M₁ · V₁ = M₂ · V₂.',
      steps: [
        'Diketahui M₁ = 12,1 M, M₂ = 0,1 M, dan V₂ = 1 L = 1000 mL.',
        '12,1 × V₁ = 0,1 × 1000 mL ⇒ V₁ = 100 / 12,1 = 8,264 mL ≈ 8,26 mL.'
      ],
      tip: 'Langsung ubah V₂ = 1 L menjadi 1000 mL agar hasil V₁ otomatis keluar dalam mL dan terhindar dari salah geser koma.'
    }
  },
  {
    id: 'P1-26',
    category: 'Ilmu Dasar (Kimia, Fisika)',
    evalKey: 'Ilmu Dasar (Kimia, Fisika)',
    courses: 'Kimia Fisis, Fisika Dasar, Proses Transfer',
    stemHtml: '<p>Agar gas hasil pembakaran dapat mengalir dengan baik ke udara luar melalui cerobong (<em>stack</em>), diperlukan daya hisap (<em>draft</em>) minimum sebesar 10 Pa (= 0,0001 atm). Suhu udara luar adalah 27°C dan suhu gas buang rata-rata di dalam cerobong adalah 77°C pada tekanan 1 atm. Jika berat molekul (BM) udara dan gas pembakaran dianggap sama yaitu 28,8 g/mol, <em>R</em> = 82 cm<sup>3</sup>·atm/(mol·K), dan percepatan gravitasi <em>g</em> = 10 m/s<sup>2</sup>, maka tinggi cerobong minimum yang dibutuhkan adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '5,98 m' },
      { id: 'opt2', html: '6,86 m' },
      { id: 'opt3', html: '5,08 m' },
      { id: 'opt4', html: '4,13 m' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Natural draft cerobong muncul akibat perbedaan tekanan hidrostatik kolom udara dingin di luar dan gas panas di dalam cerobong: ΔP = (ρ_udara − ρ_gas) · g · H.',
      steps: [
        'Hitung densitas dari hukum gas ideal ρ = (P · BM) / (R · T):',
        'T_udara = 27 + 273 = 300 K ⇒ ρ_udara = (1 × 28,8) / (82 × 300) = 0,0011707 g/cm³ = 1,1707 kg/m³.',
        'T_gas = 77 + 273 = 350 K ⇒ ρ_gas = (1 × 28,8) / (82 × 350) = 0,0010035 g/cm³ = 1,0035 kg/m³.',
        'Selisih densitas Δρ = 1,1707 − 1,0035 = 0,1672 kg/m³.',
        'Tinggi cerobong H = ΔP / (Δρ · g) = 10 / (0,1672 × 10) = 1 / 0,1672 = 5,98 m.'
      ],
      tip: 'Konversi g/cm³ ke kg/m³ cukup dikalikan 1000, lalu pakai satuan SI (Pa, kg/m³, m/s²) supaya hasilnya langsung dalam meter.'
    }
  },
  {
    id: 'P1-27',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah perusahaan menginvestasikan dana sebesar Rp 500.000.000,00 dengan tingkat suku bunga majemuk (<em>interest rate</em>) sebesar 8% per tahun. Pada akhir tahun ke-30, nilai masa depan (<em>future value</em>) investasi tersebut akan bernilai sekitar ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Rp 5.031.000.000,00' },
      { id: 'opt2', html: 'Rp 1.745.000.000,00' },
      { id: 'opt3', html: 'Rp 1.233.000.000,00' },
      { id: 'opt4', html: 'Rp 15.235.000.000,00' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Nilai uang masa depan dengan bunga majemuk (compound interest): F = P (1 + i)^n.',
      steps: [
        'Diketahui P = Rp 500.000.000, i = 0,08, dan n = 30 tahun.',
        'F = 500.000.000 × (1 + 0,08)³⁰ = 500.000.000 × 10,062657 = Rp 5.031.328.444 ≈ Rp 5.031.000.000,00.'
      ],
      tip: 'Pastikan memakai bunga majemuk (1 + i)^n, bukan bunga tunggal (1 + n·i) yang menghasilkan angka jebakan Rp 1,7 M.'
    }
  },
  {
    id: 'P1-28',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah tangki bervolume 1.000 gallon memiliki harga $16.000. Jika bentuk geometris tangki baru sebangun dan harga alat didominasi oleh biaya bahan pelat konstruksi (sebanding dengan luas permukaan tangki, <em>A</em> ∝ <em>V</em><sup>2/3</sup>), maka perkiraan harga untuk tangki bervolume 10.000 gallon adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '$74.265' },
      { id: 'opt2', html: '$63.697' },
      { id: 'opt3', html: '$80.910' },
      { id: 'opt4', html: '$89.975' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan scaling harga alat: C₂ = C₁ (Q₂ / Q₁)^n. Eksponen n umumnya 0,6 (six-tenths rule), namun bila dinyatakan harga didominasi luas permukaan dinding tangki sebangun, maka luas A ∝ L² ∝ (V^(1/3))² = V^(2/3), sehingga n = 2/3 ≈ 0,667.',
      steps: [
        'Karena geometri sebangun, rasio volume V₂/V₁ = 10.000 / 1.000 = 10.',
        'Rasio luas permukaan dinding tangki = (V₂/V₁)^(2/3) = 10^(2/3) = 4,64159.',
        'Harga tangki baru = $16.000 × 4,64159 = $74.265.'
      ],
      tip: 'Baca soal dengan teliti! Jika soal menyebut "harga dominan bahan & geometri sebangun", gunakan eksponen n = 2/3 (luas permukaan), bukan n = 0,6 ($63.697).'
    }
  },
  {
    id: 'P1-29',
    category: 'Isu Kontemporer',
    evalKey: 'Isu Kontemporer',
    courses: 'Isu Terkini & Keberlanjutan Industri Kimia',
    stemHtml: '<p>Dalam peta jalan transisi energi dan dekarbonisasi industri kimia menuju <em>Net Zero Emission</em>, perbedaan mendasar antara <strong>Green Hydrogen</strong> dan <strong>Blue Hydrogen</strong> terletak pada ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Green Hydrogen diproduksi melalui elektrolisis air berbasis energi terbarukan, sedangkan Blue Hydrogen diproduksi dari gas alam (<em>steam methane reforming</em>) yang dilengkapi penangkapan dan penyimpanan karbon (CCUS)' },
      { id: 'opt2', html: 'Green Hydrogen diproduksi dari gasifikasi batubara tanpa penangkapan karbon, sedangkan Blue Hydrogen diproduksi dari elektrolisis air laut memakai listrik PLTU' },
      { id: 'opt3', html: 'Green Hydrogen berwarna hijau karena mengandung klorin terlarut, sedangkan Blue Hydrogen merupakan hidrogen cair pada suhu kriogenik' },
      { id: 'opt4', html: 'Green Hydrogen hanya dihasilkan sebagai produk samping kilang minyak bumi, sedangkan Blue Hydrogen berasal dari fermentasi anaerob biomassa' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Kode warna hidrogen menggambarkan jalur produksi dan jejak emisi karbonnya (bukan warna fisik gas H₂).',
      steps: [
        'Grey Hydrogen: dari gas alam (SMR) dengan emisi CO₂ dilepas ke atmosfer.',
        'Blue Hydrogen: dari gas alam (SMR) namun CO₂ ditangkap dan disimpan/dimanfaatkan melalui teknologi CCUS (Carbon Capture, Utilization, and Storage).',
        'Green Hydrogen: elektrolisis air (2H₂O → 2H₂ + O₂) yang ditenagai listrik energi baru terbarukan (surya, angin, hidro, panas bumi).'
      ],
      tip: 'Ingat triad warna H₂: Grey = SMR tanpa CCS; Blue = SMR + CCUS; Green = Elektrolisis + Energi Terbarukan.'
    }
  },
  {
    id: 'P1-30',
    category: 'Isu Kontemporer',
    evalKey: 'Isu Kontemporer',
    courses: 'Isu Terkini & Keberlanjutan Industri Kimia, Kimia Hijau',
    stemHtml: '<p>Salah satu metrik utama dalam 12 Prinsip <em>Green Chemistry</em> untuk menilai efisiensi pemanfaatan massa atom reaktan menjadi produk adalah <strong>Atom Economy</strong>. Jika suatu sintesis kimia ideal berjalan melalui reaksi adisi sempurna <em>A + B → C</em> (dengan BM <em>A</em> = 44, BM <em>B</em> = 18, dan BM <em>C</em> = 62) tanpa produk samping, nilai <em>Atom Economy</em> reaksi tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '100%' },
      { id: 'opt2', html: '71%' },
      { id: 'opt3', html: '29%' },
      { id: 'opt4', html: '50%' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Atom Economy = (Massa molekul produk yang diinginkan / Total massa molekul seluruh reaktan) × 100%.',
      steps: [
        'Total BM reaktan = BM A + BM B = 44 + 18 = 62.',
        'BM produk diinginkan (C) = 62.',
        'Atom Economy = (62 / 62) × 100% = 100%. Reaksi adisi dan penataan ulang (rearrangement) secara stoikiometrik memiliki atom economy 100%, lebih hijau daripada reaksi substitusi/eliminasi yang menyisakan produk samping.'
      ],
      tip: 'Atom Economy berbeda dengan Yield: reaksi bisa ber-yield tinggi namun ber-Atom Economy rendah jika menghasilkan limbah produk samping bermassa besar.'
    }
  }
];
