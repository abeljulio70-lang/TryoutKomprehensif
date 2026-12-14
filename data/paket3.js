window.PAKET_3 = [
  {
    id: 'P3-01',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Kelompok Unit Operation, Transportasi dan Penyimpanan Bahan (TBP)',
    stemHtml: '<p>Dalam perancangan tangki pencampur berpengaduk (<em>agitated vessel</em>) untuk cairan berviskositas rendah hingga sedang, fungsi utama pemasangan sekat dinding (<em>baffles</em>) secara vertikal di sekeliling dinding dalam tangki adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Mencegah terbentuknya pusaran (<em>vortex</em>) dan mengubah aliran berputar (<em>swirling</em>) menjadi aliran aksial–radial sehingga pencampuran jauh lebih efektif' },
      { id: 'opt2', html: 'Menurunkan daya motor pengaduk hingga nol saat beroperasi pada kecepatan putar tinggi' },
      { id: 'opt3', html: 'Meningkatkan perpindahan panas konduksi langsung dari udara luar ke dalam tangki' },
      { id: 'opt4', html: 'Mengubah aliran turbulen di dalam tangki menjadi aliran laminer sejajar dinding' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Tanpa baffle pada cairan encer, impeler hanya memutar cairan secara melingkar (solid-body rotation) dan membentuk vortex dalam tanpa banyak pencampuran vertikal.',
      steps: [
        'Baffle (umumnya 4 buah selebar 1/10–1/12 diameter tangki) mematahkan aliran tangensial.',
        'Energi putar diubah menjadi sirkulasi atas–bawah (aksial) dan pusat–dinding (radial), mencegah udara terhisap lewat vortex serta meningkatkan efisiensi pencampuran.'
      ],
      tip: 'Cairan encer + impeler di tengah tangki = wajib pakai baffle agar tidak terjadi vortex!'
    }
  },
  {
    id: 'P3-02',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Pemrosesan Partikulat, Kelompok Unit Operation, PPK',
    stemHtml: '<p>Dalam unit pemisahan debu padat dari aliran gas buang industri, perbandingan kinerja antara <em>Cyclone Separator</em> dan <em>Baghouse Filter</em> (<em>Fabric Filter</em>) yang paling tepat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Cyclone</em> efektif untuk partikel kasar (&gt; 5–10 μm) dengan biaya rendah dan <em>pressure drop</em> kecil, sedangkan <em>Baghouse Filter</em> mampu menangkap partikel halus (&lt; 1–5 μm) hingga efisiensi &gt; 99%' },
      { id: 'opt2', html: '<em>Cyclone</em> hanya bisa menangkap partikel submikron (&lt; 0,1 μm), sedangkan <em>Baghouse Filter</em> hanya untuk bongkahan kerikil' },
      { id: 'opt3', html: '<em>Cyclone</em> memiliki efisiensi penangkapan partikel halus lebih tinggi daripada <em>Baghouse Filter</em> pada semua ukuran partikel' },
      { id: 'opt4', html: '<em>Baghouse Filter</em> dapat dioperasikan pada suhu gas buang 900°C tanpa pendinginan karena kain penyaring terbuat dari baja cair' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Cyclone mengandalkan gaya sentrifugal (efisiensi turun tajam di bawah ukuran cut-diameter ~5–10 μm), sedangkan Baghouse menyaring melalui media kain/kue filtrasi (cake) sehingga efektif hingga submikron.',
      steps: [
        'Cyclone sering dipakai sebagai pre-cleaner untuk partikel kasar dan suhu tinggi.',
        'Baghouse Filter dipakai sebagai unit pembersih akhir partikel halus (< 5 μm) dengan batasan suhu material kantong filter (umumnya < 260°C).'
      ],
      tip: 'Urutan efisiensi penangkapan debu halus: Gravity Settler < Cyclone < Wet Scrubber < Baghouse / ESP.'
    }
  },
  {
    id: 'P3-03',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Pemrosesan Partikulat, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah <em>gravity thickener</em> dirancang untuk mengentalkan 1.500 kg/jam padatan kering dalam suspensi air (<em>ρ<sub>air</sub></em> = 1.000 kg/m<sup>3</sup>). Rasio massa cairan terhadap padatan pada umpan adalah <em>F</em> = 5 kg air/kg padatan, dan pada <em>underflow</em> adalah <em>U</em> = 1,5 kg air/kg padatan. Jika kecepatan pengendapan kritis pada zona pengentalan tersebut adalah <em>v</em> = 0,25 m/jam, luas penampang minimum <em>thickener</em> yang dibutuhkan adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '21,0 m<sup>2</sup>' },
      { id: 'opt2', html: '30,0 m<sup>2</sup>' },
      { id: 'opt3', html: '15,0 m<sup>2</sup>' },
      { id: 'opt4', html: '9,0 m<sup>2</sup>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan Coe–Clevenger untuk luas minimum thickener: A = L_s (F − U) / (ρ_air · v), dengan L_s = laju massa padatan kering.',
      steps: [
        'Hitung selisih rasio air terhadap padatan: F − U = 5 − 1,5 = 3,5 kg air/kg padatan.',
        'Laju air yang harus naik ke overflow per jam = L_s (F − U) = 1.500 × 3,5 = 5.250 kg/jam (= 5,25 m³/jam pada ρ = 1.000 kg/m³).',
        'Luas minimum A = 5,25 m³/jam / 0,25 m/jam = 21,0 m².'
      ],
      tip: 'Inti rumus thickener: Laju volumetrik air yang dipisahkan (m³/jam) dibagi kecepatan pengendapan (m/jam) langsung menghasilkan luas (m²).'
    }
  },
  {
    id: 'P3-04',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Transportasi dan Penyimpanan Bahan (TBP), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah jalur pipa dirancang untuk mengalirkan air proses sebanyak 100 m<sup>3</sup>/jam dengan batas kecepatan aliran maksimum yang diizinkan sebesar 2,0 m/s agar tidak terjadi erosi berlebih. Diameter dalam pipa minimum yang memenuhi syarat tersebut adalah sekitar ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '13,3 cm' },
      { id: 'opt2', html: '6,7 cm' },
      { id: 'opt3', html: '26,6 cm' },
      { id: 'opt4', html: '4,2 cm' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Hubungan debit, kecepatan, dan luas penampang lingkaran: Q = v · A = v · (π/4) D².',
      steps: [
        'Konversi debit: Q = 100 m³/jam = 100 / 3.600 = 0,02778 m³/s.',
        'Luas penampang minimum: A = Q / v = 0,02778 / 2,0 = 0,01389 m².',
        'Diameter: D = √(4 A / π) = √(4 × 0,01389 / 3,1416) = √0,01768 = 0,1330 m = 13,3 cm.'
      ],
      tip: 'Jangan lupa membagi m³/jam dengan 3.600 sebelum membagi kecepatan dalam m/s!'
    }
  },
  {
    id: 'P3-05',
    category: 'Engineering Judgement (Kualitatif)',
    evalKey: 'Engineering Judgement',
    courses: 'Operasi Pemisahan Bertingkat (OPB), PPK, TPPK',
    stemHtml: '<p>Dalam menyusun urutan kolom distilasi untuk memisahkan campuran 4 komponen multikomponen (A, B, C, D) yang salah satu komponennya bersifat sangat korosif (atau jumlah fraksinya paling dominan di umpan), kaidah heuristik perancangan yang paling baik diterapkan pada kolom pertama adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Memisahkan komponen yang bersifat korosif atau komponen yang jumlahnya paling besar di awal urutan agar kolom berikutnya tidak perlu material mahal atau berukuran besar' },
      { id: 'opt2', html: 'Menyimpan komponen korosif hingga kolom paling akhir agar seluruh rangkaian kolom memakai bahan paduan tahan korosi' },
      { id: 'opt3', html: 'Selalu melakukan pemisahan tersulit (volatilitas relatif paling mendekati 1) di kolom paling pertama pada tekanan tertinggi' },
      { id: 'opt4', html: 'Menghindari penggunaan kondensor dan reboiler dengan menggabungkan seluruh komponen dalam satu menara tanpa tray' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Heuristik sintesis rangkaian pemisahan (Seider/Douglas): keluarkan komponen berbahaya/korosif dan komponen berfraksi terbesar lebih dulu, serta tunda pemisahan paling sulit ke tahap akhir saat laju alirnya sudah kecil.',
      steps: [
        'Membuang komponen korosif di kolom pertama membatasi penggunaan material tahan korosi (mahal) hanya pada satu kolom.',
        'Memisahkan komponen terbanyak di awal mengurangi beban volume (diameter dan energi reboiler) kolom-kolom hilir.'
      ],
      tip: '4 Heuristik klasik distilasi: (1) Buang komponen korosif/reaktif dulu, (2) Pisahkan komponen terbanyak dulu, (3) Pemisahan sulit di akhir, (4) Utamakan produk paling murni sebagai distilat.'
    }
  },
  {
    id: 'P3-06',
    category: 'Engineering Judgement (Kualitatif)',
    evalKey: 'Perancangan',
    courses: 'Transportasi dan Penyimpanan Bahan (TBP), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Pada tata letak pabrik kimia (<em>plant layout</em>), pompa sentrifugal hampir selalu dipasang pada elevasi serendah mungkin (lantai dasar) sedekat mungkin dengan tangki hisap (<em>suction tank</em>) menggunakan pipa hisap berdiameter cukup besar dengan sesedikit mungkin belokan. Pertimbangan utama dari keputusan ini adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Memaksimalkan <em>Net Positive Suction Head Available</em> (NPSH<sub>a</sub>) agar selalu lebih besar dari NPSH<sub>r</sub> sehingga mencegah terjadinya kavitasi' },
      { id: 'opt2', html: 'Memperkecil tekanan keluar (<em>discharge pressure</em>) pompa agar fluida mengalir lebih pelan' },
      { id: 'opt3', html: 'Mengurangi ukuran tangki penyimpan agar tidak memerlukan fondasi beton' },
      { id: 'opt4', html: 'Menaikkan suhu fluida di dalam pipa hisap supaya viskositasnya meningkat drastis' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Kavitasi terjadi apabila tekanan di sisi hisap (impeller eye) turun di bawah tekanan uap cairan (NPSH_a < NPSH_r), yang merusak impeler dan menjatuhkan head pompa.',
      steps: [
        'NPSH_a = (P_tangki − P_uap)/(ρg) + z_statis − h_f_suction.',
        'Meletakkan pompa rendah (z_statis besar) dan pipa hisap pendek–lebar (h_f_suction kecil) menjaga NPSH_a tetap aman di atas NPSH_r pompa.'
      ],
      tip: 'Ingat syarat wajib pompa sentrifugal: NPSH_available > NPSH_required (umumnya diberi margin keamanan ≥ 0,5–1 m).'
    }
  },
  {
    id: 'P3-07',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK), Operasi Pemisahan Bertingkat (OPB)',
    stemHtml: '<p>Sebuah kolom distilasi biner menerima umpan (<em>F</em>) sebanyak 100 kmol/jam yang mengandung 40% mol benzena (sisanya toluena). Produk atas (distilat, <em>D</em>) diharapkan memiliki kemurnian 95% mol benzena, sedangkan produk bawah (<em>bottom</em>, <em>W</em>) mengandung 5% mol benzena. Laju alir molar distilat (<em>D</em>) adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '38,9 kmol/jam' },
      { id: 'opt2', html: '61,1 kmol/jam' },
      { id: 'opt3', html: '42,1 kmol/jam' },
      { id: 'opt4', html: '35,0 kmol/jam' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Neraca massa total (F = D + W) dan neraca komponen benzena (F·z_F = D·x_D + W·x_W) pada kolom distilasi tunak tanpa reaksi.',
      steps: [
        'Substitusi W = F − D ke neraca komponen: F·z_F = D·x_D + (F − D)·x_W.',
        'D = F (z_F − x_W) / (x_D − x_W).',
        'D = 100 × (0,40 − 0,05) / (0,95 − 0,05) = 35 / 0,90 = 38,89 ≈ 38,9 kmol/jam.'
      ],
      tip: 'Hafalkan rumus cepat lever-arm distilasi biner: D / F = (z_F − x_W) / (x_D − x_W).'
    }
  },
  {
    id: 'P3-08',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Panas',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Air dingin bersuhu 25°C sebanyak 30 kg/menit dicampurkan secara langsung dan adiabatik dengan aliran air panas bersuhu 85°C di dalam pencampur (<em>mixer</em>) sehingga menghasilkan air hangat bersuhu 45°C. Jika kapasitas panas air dianggap konstan, laju alir massa air panas yang dibutuhkan adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '15 kg/menit' },
      { id: 'opt2', html: '20 kg/menit' },
      { id: 'opt3', html: '10 kg/menit' },
      { id: 'opt4', html: '30 kg/menit' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Neraca energi pencampuran adiabatik dua aliran berfasa sama dan Cp konstan: m_dingin · Cp · (T_camp − T_dingin) = m_panas · Cp · (T_panas − T_camp).',
      steps: [
        'Kenaikan suhu air dingin = 45 − 25 = 20°C.',
        'Penurunan suhu air panas = 85 − 45 = 40°C.',
        '30 × 20 = m_panas × 40 ⇒ m_panas = 600 / 40 = 15 kg/menit.'
      ],
      tip: 'Karena Cp sama, rasio massa berbanding terbalik langsung dengan perubahan suhu masing-masing aliran!'
    }
  },
  {
    id: 'P3-09',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Proses Transfer (PT), Transportasi dan Penyimpanan Bahan (TBP)',
    stemHtml: '<p>Larutan polimer atau cat tertentu berperilaku sebagai fluida non-Newtonian tipe <em>shear-thinning</em> (<em>pseudoplastic</em>). Apabila laju geser (<em>shear rate</em>) terhadap fluida tersebut dinaikkan, sifat reologinya menunjukkan bahwa ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Viskositas tampak (<em>apparent viscosity</em>) fluida menurun' },
      { id: 'opt2', html: 'Viskositas tampak fluida meningkat secara eksponensial' },
      { id: 'opt3', html: 'Viskositas fluida tetap konstan seperti fluida Newtonian' },
      { id: 'opt4', html: 'Fluida berubah seketika menjadi padatan elastis selama diaduk' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Model Power Law: τ = K · γ̇^n. Untuk pseudoplastic (shear-thinning), indeks perilaku aliran n < 1 sehingga μ_app = K · γ̇^(n−1) menurun ketika γ̇ naik.',
      steps: [
        'Shear-thinning (n < 1): makin cepat diaduk/dipompa, fluida terasa makin encer (contoh: cat, saus tomat, larutan polimer).',
        'Shear-thickening / dilatant (n > 1): makin besar shear rate, viskositas tampak justru naik (contoh: suspensi pati pekat).'
      ],
      tip: 'Ingat arti katanya secara harfiah: shear-thinning = makin digeser makin encer (thin), n < 1.'
    }
  },
  {
    id: 'P3-10',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Kimia Organik, Kimia Fisis',
    stemHtml: '<p>Ketiga isomer alkana berikut memiliki rumus molekul yang sama yaitu C<sub>5</sub>H<sub>12</sub> (Mr = 72 g/mol): <em>n</em>-pentana (rantai lurus), isopentana (2-metilbutana), dan neopentana (2,2-dimetilpropana). Urutan titik didih dari yang <strong>tertinggi ke terendah</strong> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>n</em>-pentana &gt; isopentana &gt; neopentana' },
      { id: 'opt2', html: 'neopentana &gt; isopentana &gt; <em>n</em>-pentana' },
      { id: 'opt3', html: 'isopentana &gt; <em>n</em>-pentana &gt; neopentana' },
      { id: 'opt4', html: 'Ketiganya memiliki titik didih persis sama karena massa molekulnya identik' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada isomer hidrokarbon dengan Mr sama, percabangan membuat bentuk molekul lebih bulat (sferis), sehingga luas permukaan kontak antar molekul berkurang dan gaya dispersi London melemah.',
      steps: [
        'n-pentana (tanpa cabang, memanjang) → gaya London terkuat → T_bp ≈ 36,1°C.',
        'isopentana (1 cabang) → T_bp ≈ 27,8°C.',
        'neopentana (2 cabang, hampir bulat) → gaya London terlemah → T_bp ≈ 9,5°C.'
      ],
      tip: 'Untuk isomer alkana: makin banyak cabang → molekul makin bulat → titik didih makin RENDAH.'
    }
  },
  {
    id: 'P3-11',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Proses Transfer (PT), Transportasi dan Penyimpanan Bahan (TBP)',
    stemHtml: '<p>Air (<em>ρ</em> = 1.000 kg/m<sup>3</sup>) mengalir dalam pipa horizontal melalui sebuah <em>Venturi meter</em> ideal (tanpa rugi gesekan) dengan diameter leher (<em>throat</em>) <em>D</em><sub>2</sub> = 0,5 <em>D</em><sub>1</sub>. Jika beda tekanan terukur antara pipa utama dan leher Venturi adalah Δ<em>P</em> = 75 kPa, maka kecepatan rata-rata aliran di pipa utama (<em>v</em><sub>1</sub>) adalah sekitar ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '3,16 m/s' },
      { id: 'opt2', html: '12,65 m/s' },
      { id: 'opt3', html: '6,32 m/s' },
      { id: 'opt4', html: '1,58 m/s' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan Bernoulli dan kontinuitas untuk Venturi horizontal: ΔP = ½ ρ (v₂² − v₁²), dengan v₂ = (D₁/D₂)² v₁.',
      steps: [
        'Karena D₂ = 0,5 D₁, rasio luas A₁/A₂ = (D₁/D₂)² = 4 ⇒ v₂ = 4 v₁.',
        'Substitusi ke Bernoulli: ΔP = ½ ρ (16 v₁² − v₁²) = 7,5 ρ v₁².',
        'v₁ = √(75.000 / (7,5 × 1.000)) = √10 = 3,162 ≈ 3,16 m/s.'
      ],
      tip: 'Untuk D₂ = 0,5 D₁, penyebut akar selalu memakai faktor (4² − 1) = 15 di dalam rumus √(2 ΔP / (15 ρ)).'
    }
  },
  {
    id: 'P3-12',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Perpindahan Panas (Perpan), Proses Transfer (PT)',
    stemHtml: '<p>Dalam analisis dimensi perpindahan panas konveksi, bilangan tak berdimensi <strong>Bilangan Nusselt</strong> (<em>Nu = h·L / k<sub>f</sub></em>) secara fisik merepresentasikan ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Rasio perpindahan panas secara konveksi terhadap konduksi murni melewati lapisan fluida' },
      { id: 'opt2', html: 'Rasio tahanan konduksi internal padatan terhadap tahanan konveksi eksternal di permukaan padatan' },
      { id: 'opt3', html: 'Rasio difusivitas momentum terhadap difusivitas termal fluida' },
      { id: 'opt4', html: 'Rasio gaya inersia terhadap gaya viskositas fluida' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Nusselt (Nu = hL/k_fluida) memakai konduktivitas termal FLUIDA (k_f), sedangkan Biot (Bi = hL/k_padat) memakai konduktivitas PADATAN (k_s).',
      steps: [
        'Nu = (h ΔT) / (k_f ΔT / L) = fluks panas konveksi / fluks panas konduksi pada lapisan fluida setebal L.',
        'Jangan tertukar dengan Bilangan Biot (untuk uji lumped capacitance), Prandtl (ν/α), maupun Reynolds (ρvD/μ).'
      ],
      tip: 'Nu = k_fluida (lapisan batas fluida); Bi = k_padatan (gradien suhu di dalam benda padat).'
    }
  },
  {
    id: 'P3-13',
    category: 'Termodinamika',
    evalKey: 'Termodinamika',
    courses: 'Termodinamika',
    stemHtml: '<p>Sebuah kompresor gas tiga tingkat (<em>3-stage compressor</em>) dilengkapi <em>intercooler</em> ideal di antara tiap tingkatan (mendinginkan gas kembali ke suhu masuk awal) digunakan untuk menaikkan tekanan gas dari 1 bar menjadi 27 bar dengan kerja total minimum. Rasio tekanan optimal per tingkat dan tekanan antar tingkat secara berturut-turut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Rasio tekanan 3 per tingkat; tekanan antar tingkat 3 bar dan 9 bar' },
      { id: 'opt2', html: 'Rasio tekanan 9 per tingkat; tekanan antar tingkat 9 bar dan 18 bar' },
      { id: 'opt3', html: 'Kenaikan tekanan tetap 8,67 bar per tingkat; tekanan antar tingkat 9,67 bar dan 18,33 bar' },
      { id: 'opt4', html: 'Rasio tekanan 3 per tingkat; tekanan antar tingkat 4 bar dan 16 bar' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Untuk kerja kompresi minimum pada kompresor N-tingkat dengan intercooling sempurna, rasio kompresi setiap tingkat harus sama: r_p = (P_keluar / P_masuk)^(1/N).',
      steps: [
        'r_p = (27 / 1)^(1/3) = 3.',
        'Tekanan keluar tingkat 1: P₁ = 1 × 3 = 3 bar.',
        'Tekanan keluar tingkat 2: P₂ = 3 × 3 = 9 bar.',
        'Tekanan keluar tingkat 3: P₃ = 9 × 3 = 27 bar.'
      ],
      tip: 'Pada kompresor multi-stage optimal, yang dibagi sama rata adalah RASIO tekanan (barisan geometri), bukan selisih tekanannya!'
    }
  },
  {
    id: 'P3-14',
    category: 'Termodinamika',
    evalKey: 'Termodinamika',
    courses: 'Termodinamika',
    stemHtml: '<p>Seorang insinyur mengklaim bahwa mesin kalor siklik buatannya mampu menghasilkan kerja sebesar 0,8 kJ dengan hanya menyerap 1,0 kJ panas dari reservoir panas bersuhu 600 K dan membuang sisanya ke reservoir dingin bersuhu 300 K. Penilaian yang paling tepat terhadap klaim tersebut berdasarkan Hukum Termodinamika adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Klaim tidak mungkin terwujud karena melanggar Hukum Termodinamika II (efisiensi Carnot maksimum antara 600 K dan 300 K hanya 50%)' },
      { id: 'opt2', html: 'Klaim dapat terwujud asalkan mesin dibuat dari bahan konduktor sempurna tanpa gesekan mekanis' },
      { id: 'opt3', html: 'Klaim melanggar Hukum Termodinamika I karena kerja yang dihasilkan lebih besar daripada kalor yang diserap' },
      { id: 'opt4', html: 'Klaim valid karena efisiensi termal mesin tersebut masih di bawah 100%' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Efisiensi maksimum teoretis mesin kalor antara T_H dan T_C dibatasi oleh siklus Carnot (Hukum II Termodinamika): η_max = 1 − T_C / T_H.',
      steps: [
        'Efisiensi yang diklaim: η_klaim = W / Q_H = 0,8 / 1,0 = 80%.',
        'Efisiensi Carnot maksimum: η_Carnot = 1 − 300 / 600 = 50% (kerja maksimum hanya 0,5 kJ).',
        'Meski memenuhi Hukum I (W < Q_H), mesin tersebut melanggar Hukum II Termodinamika sehingga mustahil dibangun.'
      ],
      tip: 'Selalu hitung η_Carnot = 1 − T_C/T_H saat mengevaluasi klaim mesin kalor atau pembangkit!'
    }
  },
  {
    id: 'P3-15',
    category: 'Dalpros (Kuantitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses',
    stemHtml: '<p>Suatu sistem proses orde dua mempunyai fungsi transfer berikut:</p><p class="math-block"><em>G</em>(<em>s</em>) = <span class="frac"><span class="num">3</span><span class="den">4<em>s</em><sup>2</sup> + 4<em>s</em> + 1</span></span></p><p>Nilai faktor redaman (<em>damping coefficient</em>, <em>ζ</em>) dan karakteristik respon dinamisnya adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>ζ</em> = 1,0 (<em>critically damped</em>, tidak berosilasi)' },
      { id: 'opt2', html: '<em>ζ</em> = 0,5 (<em>underdamped</em>, berosilasi)' },
      { id: 'opt3', html: '<em>ζ</em> = 2,0 (<em>overdamped</em>, respon sangat lambat)' },
      { id: 'opt4', html: '<em>ζ</em> = 0 (<em>undamped</em>, berosilasi terus-menerus)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Bentuk standar sistem orde-2 adalah G(s) = K / (τ²s² + 2ζτs + 1).',
      steps: [
        'Dari penyebut 4s² + 4s + 1: τ² = 4 ⇒ τ = 2.',
        'Koefisien s: 2 ζ τ = 4 ⇒ 2 × ζ × 2 = 4 ⇒ ζ = 1,0.',
        'Nilai ζ = 1 disebut critically damped (respon tercepat tanpa overshoot/osilasi).'
      ],
      tip: 'Ingat klasifikasi ζ: ζ < 1 (underdamped/osilasi), ζ = 1 (critically damped), ζ > 1 (overdamped).'
    }
  },
  {
    id: 'P3-16',
    category: 'Dalpros (Kualitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Dalam industri kimia, pengendalian <em>Feedforward</em> (umpan maju) sering dipadukan dengan pengendalian <em>Feedback</em> (umpan balik). Alasan utama mengapa <em>Feedforward Control</em> murni jarang digunakan berdiri sendiri tanpa <em>Feedback</em> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Feedforward</em> tidak mampu mengoreksi gangguan yang tidak terukur dan bergantung penuh pada keakuratan model proses sehingga tetap memerlukan <em>feedback</em> untuk menghilangkan galat akhir' },
      { id: 'opt2', html: '<em>Feedforward</em> selalu menunggu variabel terkendali menyimpang dari <em>setpoint</em> baru bertindak sehingga responnya sangat lambat' },
      { id: 'opt3', html: '<em>Feedforward</em> sering menyebabkan ketidakstabilan osilasi tak teredam meskipun pada proses orde satu' },
      { id: 'opt4', html: '<em>Feedforward</em> tidak memerlukan alat ukur (sensor) maupun katup kendali dalam operasinya' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Feedforward mengukur gangguan (disturbance) sebelum masuk proses dan langsung menyesuaikan MV berdasarkan model; kelemahannya adalah ketidaksesuaian model dan gangguan tak terukur.',
      steps: [
        'Keunggulan Feedforward: bertindak cepat sebelum variabel keluaran (CV) terganggu.',
        'Kelemahan: tidak melihat output CV sebenarnya, sehingga ketidaksempurnaan model atau gangguan lain meninggalkan offset jika tidak dibantu Feedback trim.'
      ],
      tip: 'Feedforward = cepat antisipasi gangguan terukur, tapi butuh Feedback untuk menuntaskan offset dari gangguan tak terukur.'
    }
  },
  {
    id: 'P3-17',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Suatu reaksi fase cair berorde dua <em>2A → Produk</em> dengan hukum laju <em>−r<sub>A</sub> = k C<sub>A</sub><sup>2</sup></em> berlangsung secara isotermis dalam reaktor <em>batch</em>. Jika konsentrasi awal <em>C<sub>A0</sub></em> = 2,0 mol/L dan konstanta laju reaksi <em>k</em> = 0,05 L/(mol·menit), maka waktu paruh reaksi (<em>t</em><sub>1/2</sub>, waktu saat konversi mencapai 50%) adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '10 menit' },
      { id: 'opt2', html: '20 menit' },
      { id: 'opt3', html: '5 menit' },
      { id: 'opt4', html: '40 menit' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Untuk reaksi orde-2 bentuk 1/C_A − 1/C_A0 = k·t, waktu paruh bergantung pada konsentrasi awal: t₁/₂ = 1 / (k · C_A0).',
      steps: [
        'Pada konversi 50%, C_A = 0,5 C_A0 = 1,0 mol/L.',
        't₁/₂ = 1 / (k · C_A0) = 1 / (0,05 × 2,0) = 1 / 0,10 = 10 menit.'
      ],
      tip: 'Bedakan t₁/₂: Orde-1 = ln(2)/k (bebas C_A0); Orde-2 = 1/(k·C_A0) (makin pekat makin cepat paruhnya).'
    }
  },
  {
    id: 'P3-18',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Reaksi seri fase cair berorde satu <em>A → B → C</em> dijalankan untuk memproduksi senyawa antara <strong>B</strong> sebagai produk utama yang diinginkan (<em>C</em> adalah produk samping yang tidak diinginkan). Jenis reaktor ideal yang memberikan perolehan dan selektivitas produk <strong>B</strong> maksimum pada konversi <em>A</em> yang sama adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Reaktor Alir Pipa (PFR / RAP) atau Reaktor <em>Batch</em> karena tidak ada pencampuran balik (<em>backmixing</em>) antar elemen fluida' },
      { id: 'opt2', html: 'Satu buah Reaktor Alir Tangki Berpengaduk (CSTR / RATB) berukuran sangat besar karena pencampuran sempurna menekan reaksi kedua' },
      { id: 'opt3', html: 'Dua buah CSTR berukuran besar yang dipasang paralel dengan waktu tinggal tak hingga' },
      { id: 'opt4', html: 'PFR dan CSTR memberikan selektivitas maksimum produk B yang persis sama untuk segala reaksi seri' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada reaksi seri A → B → C, backmixing pada CSTR mencampur produk B yang sudah terbentuk dengan umpan segar sehingga B lebih lama terpapar reaksi lanjutan menjadi C.',
      steps: [
        'PFR (atau Batch) memiliki distribusi waktu tinggal seragam tanpa backmixing, sehingga konsentrasi puncak B (C_B,max) lebih tinggi daripada di dalam CSTR.',
        'Waktu tinggal τ di PFR juga harus diatur tepat pada titik puncak C_B(t) sebelum B terkonversi lebih lanjut menjadi C.'
      ],
      tip: 'Reaksi seri A → B(target) → C: selalu pilih PFR/Batch (tanpa backmixing) agar B tidak keburu menjadi C!'
    }
  },
  {
    id: 'P3-19',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Metode Numerik, Matematika Teknik Kimia (MTK)',
    stemHtml: '<p>Integrasi numerik menggunakan <strong>Aturan Trapesium Majemuk</strong> (<em>Composite Trapezoidal Rule</em>) diterapkan untuk menghitung ∫<sub>0</sub><sup>4</sup> <em>f</em>(<em>x</em>) <em>dx</em> dari 3 titik data berikut: <em>f</em>(0) = 1, <em>f</em>(2) = 5, dan <em>f</em>(4) = 17. Hasil pendekatan integral tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '28' },
      { id: 'opt2', html: '23' },
      { id: 'opt3', html: '36' },
      { id: 'opt4', html: '25,3' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Aturan Trapesium majemuk dengan lebar langkah seragam h: I = (h/2) [f(x₀) + 2 Σ f(x_tengah) + f(x_n)].',
      steps: [
        'Lebar interval h = 2 − 0 = 2.',
        'I = (2 / 2) × [1 + 2(5) + 17] = 1 × [1 + 10 + 17] = 28.'
      ],
      tip: 'Pada Trapezoidal majemuk, titik ujung dikali 1 sedangkan semua titik dalam dikali 2, lalu dikali (h/2).'
    }
  },
  {
    id: 'P3-20',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Matematika Teknik Kimia (MTK), Pengendalian Proses',
    stemHtml: '<p>Diketahui fungsi step <em>f</em>(<em>t</em>) = 5 untuk <em>t</em> ≥ 0 dan fungsi <em>g</em>(<em>t</em>) dengan nilai awal <em>g</em>(0) = 0 dan transformasi Laplace <em>L</em>{<em>g</em>(<em>t</em>)} = <em>G</em>(<em>s</em>). Transformasi Laplace dari <em>f</em>(<em>t</em>) dan turunan pertama <em>dg/dt</em> secara berturut-turut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '5/<em>s</em> dan <em>s</em>·<em>G</em>(<em>s</em>)' },
      { id: 'opt2', html: '5 dan <em>G</em>(<em>s</em>)/<em>s</em>' },
      { id: 'opt3', html: '5/<em>s</em><sup>2</sup> dan <em>s</em><sup>2</sup>·<em>G</em>(<em>s</em>)' },
      { id: 'opt4', html: '5/<em>s</em> dan <em>G</em>(<em>s</em>)/<em>s</em>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Sifat dasar Transformasi Laplace: L{c} = c/s, dan L{dg/dt} = s·G(s) − g(0).',
      steps: [
        'Untuk konstanta (fungsi step) f(t) = 5 ⇒ L{5} = 5/s.',
        'Karena g(0) = 0, maka L{dg/dt} = s·G(s) − 0 = s·G(s).'
      ],
      tip: 'Ingat: turunan dikali s (s·G(s)), sedangkan integral dibagi s (G(s)/s).'
    }
  },
  {
    id: 'P3-21',
    category: 'Safety and Environment (SHE)',
    evalKey: 'SHE',
    courses: 'Keselamatan Proses Kimia, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Dalam prinsip pengendalian bahaya di industri kimia (<em>Hierarchy of Controls</em> NIOSH/OSHA), urutan hierarki strategi mitigasi bahaya dari yang <strong>paling efektif</strong> hingga yang <strong>paling akhir</strong> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Eliminasi → Substitusi → Rekayasa Teknik (<em>Engineering Controls</em>) → Pengendalian Administratif → Alat Pelindung Diri (APD/PPE)' },
      { id: 'opt2', html: 'Alat Pelindung Diri (APD) → Pengendalian Administratif → Rekayasa Teknik → Substitusi → Eliminasi' },
      { id: 'opt3', html: 'Rekayasa Teknik → Alat Pelindung Diri (APD) → Eliminasi → Pengendalian Administratif → Substitusi' },
      { id: 'opt4', html: 'Pengendalian Administratif → Eliminasi → Substitusi → APD → Rekayasa Teknik' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Hierarchy of Controls menempatkan penghilangan sumber bahaya di tingkat tertinggi dan perlindungan individual pekerja (APD) sebagai garis pertahanan terakhir.',
      steps: [
        '1. Eliminasi (menghilangkan bahaya secara fisik).',
        '2. Substitusi (mengganti bahan/proses berbahaya dengan yang lebih aman).',
        '3. Rekayasa Teknik (isolasi, ventilasi, interlock).',
        '4. Administratif (SOP, rotasi kerja, pelatihan).',
        '5. APD / PPE (masker, kacamata, helm — paling bergantung pada kepatuhan manusia).'
      ],
      tip: 'APD selalu berada di posisi PALING AKHIR dalam Hierarchy of Controls!'
    }
  },
  {
    id: 'P3-22',
    category: 'Safety and Environment (SHE)',
    evalKey: 'SHE',
    courses: 'Keselamatan Proses Kimia, Pengolahan Limbah Industri',
    stemHtml: '<p>Dalam karakterisasi kandungan bahan organik pada sampel air limbah industri yang sama, pernyataan yang benar mengenai hubungan antara nilai <strong>COD</strong> (<em>Chemical Oxygen Demand</em>) dan <strong>BOD<sub>5</sub></strong> (<em>Biochemical Oxygen Demand</em>) adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'COD selalu lebih besar atau sama dengan BOD<sub>5</sub> (COD ≥ BOD<sub>5</sub>) karena oksidator kimia mengoksidasi senyawa organik biodegradable maupun non-biodegradable' },
      { id: 'opt2', html: 'BOD<sub>5</sub> selalu jauh lebih besar daripada COD karena bakteri mengoksidasi seluruh logam berat' },
      { id: 'opt3', html: 'COD dan BOD<sub>5</sub> nilainya selalu sama persis untuk seluruh jenis air limbah kimia' },
      { id: 'opt4', html: 'Rasio BOD<sub>5</sub>/COD yang sangat kecil (&lt; 0,1) menandakan limbah sangat mudah diolah secara biologis lumpur aktif' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'COD mengukur kebutuhan oksigen untuk mengoksidasi secara kimia hampir seluruh zat organik (termasuk yang sulit terurai mikroba), sedangkan BOD₅ hanya mengukur fraksi yang terurai secara biologis dalam 5 hari.',
      steps: [
        'Karena zat biodegradable merupakan bagian dari total zat organik teroksidasi secara kimia, maka COD ≥ BOD₅.',
        'Rasio BOD₅/COD tinggi (> 0,4–0,5) menandakan limbah mudah diolah secara biologis; rasio rendah menunjukkan dominasi organik non-biodegradable.'
      ],
      tip: 'Ingat: COD mencakup semua (biodegradable + non-biodegradable), jadi COD ≥ BOD₅.'
    }
  },
  {
    id: 'P3-23',
    category: 'Ilmu Dasar (Kimia, Fisika)',
    evalKey: 'Ilmu Dasar (Kimia, Fisika)',
    courses: 'Kimia Organik',
    stemHtml: '<p>Alkena 2-metilpropena direaksikan dengan asam bromida (HBr) dengan adanya penambahan peroksida organik (ROOR). Produk utama yang mendominasi beserta mekanisme reaksinya adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '1-bromo-2-metilpropana melalui mekanisme adisi radikal bebas <em>Anti-Markovnikov</em>' },
      { id: 'opt2', html: '2-bromo-2-metilpropana melalui mekanisme adisi ionik <em>Markovnikov</em>' },
      { id: 'opt3', html: '2-metilpropana melalui reaksi reduksi sempurna ikatan rangkap' },
      { id: 'opt4', html: '2-metil-1,2-dibromopropana melalui reaksi substitusi nukleofilik' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Penambahan peroksida (ROOR) pada adisi HBr ke alkena memicu jalur radikal bebas (efek Kharasch) sehingga atom Br masuk ke karbon ikatan rangkap yang mengikat lebih banyak atom H (Anti-Markovnikov).',
      steps: [
        'Struktur 2-metilpropena: (CH₃)₂C=CH₂.',
        'Tanpa peroksida (Markovnikov): Br masuk ke C tengah → 2-bromo-2-metilpropana.',
        'Dengan peroksida (Anti-Markovnikov): Br masuk ke C ujung (=CH₂) menghasilkan radikal tersier yang lebih stabil sebagai zat antara → produk 1-bromo-2-metilpropana.'
      ],
      tip: 'HBr + Peroksida (ROOR) = sinyal wajib Anti-Markovnikov (Br masuk di ujung).'
    }
  },
  {
    id: 'P3-24',
    category: 'Ilmu Dasar (Kimia, Fisika)',
    evalKey: 'Ilmu Dasar (Kimia, Fisika)',
    courses: 'Kimia Umum, Kimia Analisis',
    stemHtml: '<p>Larutan asam sulfat (H<sub>2</sub>SO<sub>4</sub>) encer berkonsentrasi 0,005 M diasumsikan terionisasi sempurna membentuk 2 ion H<sup>+</sup> per molekul asam (<em>H<sub>2</sub>SO<sub>4</sub> → 2H<sup>+</sup> + SO<sub>4</sub><sup>2−</sup></em>). Nilai pH larutan tersebut pada 25°C adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '2,0' },
      { id: 'opt2', html: '2,3' },
      { id: 'opt3', html: '3,0' },
      { id: 'opt4', html: '1,7' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'pH = −log₁₀[H⁺], dengan memperhatikan valensi asam kuat diprotik (a = 2).',
      steps: [
        '[H⁺] = 2 × 0,005 M = 0,01 M = 10⁻² M.',
        'pH = −log₁₀(10⁻²) = 2,0.'
      ],
      tip: 'Untuk asam kuat bervalensi dua (H₂SO₄), jangan lupa mengalikan molaritas dengan 2 sebelum menghitung −log[H⁺].'
    }
  },
  {
    id: 'P3-25',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah kontrak proyek menjanjikan penerimaan dana sebesar Rp 146.410.000 pada akhir tahun ke-4. Jika tingkat diskonto (<em>discount rate</em>) yang berlaku adalah 10% per tahun, nilai sekarang (<em>Present Value</em>) dari penerimaan tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Rp 100.000.000' },
      { id: 'opt2', html: 'Rp 104.579.000' },
      { id: 'opt3', html: 'Rp 133.100.000' },
      { id: 'opt4', html: 'Rp 90.909.000' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Nilai sekarang (Present Value) dari aliran kas masa depan tunggal F pada tahun ke-n: P = F / (1 + i)^n.',
      steps: [
        'Hitung faktor majemuk (1 + 0,10)⁴ = 1,1⁴ = 1,4641.',
        'P = 146.410.000 / 1,4641 = Rp 100.000.000.'
      ],
      tip: 'Ingat pangkat 1,1 yang sering keluar: 1,1² = 1,21; 1,1³ = 1,331; 1,1⁴ = 1,4641.'
    }
  },
  {
    id: 'P3-26',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Dalam perhitungan Total Capital Investment (TCI = FCI + WC) suatu pabrik kimia, pernyataan yang paling tepat mengenai perbedaan antara <strong>Fixed Capital Investment (FCI)</strong> dan <strong>Working Capital (WC)</strong> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'FCI digunakan untuk pengadaan aset fisik tetap (peralatan, perpipaan, lahan/bangunan) yang terdepresiasi, sedangkan WC adalah dana lancar operasi (persediaan bahan baku, produk, piutang, kas) yang dapat kembali penuh di akhir umur pabrik' },
      { id: 'opt2', html: 'FCI hanya mencakup gaji operator bulanan, sedangkan WC digunakan untuk membeli reaktor dan kolom distilasi' },
      { id: 'opt3', html: 'Baik FCI maupun WC didepresiasi seluruhnya menjadi nol dalam laporan pajak tahunan' },
      { id: 'opt4', html: 'WC selalu bernilai jauh lebih besar (sekitar 85% dari TCI) dibandingkan FCI pada pabrik kimia' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Total Capital Investment (TCI) terdiri dari Fixed Capital Investment (~85% TCI untuk pembangunan fisik pabrik) dan Working Capital (~15% TCI untuk modal perputaran operasional).',
      steps: [
        'FCI dipakai untuk membeli alat proses, instrumen, perpipaan, konstruksi sipil (mengalami depresiasi, kecuali tanah).',
        'WC dipakai membiayai stok bahan baku, produk jadi, kas operasional selama 1–3 bulan awal, dan ditarik kembali utuh pada tahun penutupan pabrik (tidak didepresiasi).'
      ],
      tip: 'Working Capital TIDAK didepresiasi dan kembali 100% di akhir umur proyek bersama salvage value.'
    }
  },
  {
    id: 'P3-27',
    category: 'Isu Kontemporer',
    evalKey: 'Isu Kontemporer',
    courses: 'Isu Terkini & Keberlanjutan Industri Kimia',
    stemHtml: '<p>Dalam mendukung ekonomi sirkular untuk mengatasi limbah plastik campuran atau terkontaminasi yang sulit didaur ulang secara mekanis, keunggulan utama pendekatan <strong>Chemical Recycling</strong> (seperti pirolisis atau depolimerisasi) dibanding <em>Mechanical Recycling</em> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Mampu memecah rantai polimer kembali menjadi monomer atau bahan baku minyak/nafta (<em>feedstock</em>) untuk menghasilkan plastik berkualitas setara produk baru (<em>virgin-grade</em>)' },
      { id: 'opt2', html: 'Tidak membutuhkan energi pemanasan maupun katalis sama sekali karena hanya berupa pencacahan fisik' },
      { id: 'opt3', html: 'Selalu menghasilkan produk plastik dengan penurunan kekuatan mekanik drastis tiap kali siklus daur ulang' },
      { id: 'opt4', html: 'Hanya berlaku untuk limbah logam aluminium dan tidak dapat memproses polimer hidrokarbon' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Mechanical recycling melelehkan dan mencetak ulang plastik (terjadi degradasi kualitas/downcycling dan sensitif kontaminan), sedangkan chemical recycling memutus ikatan kimia polimer menjadi monomer/nafta murni.',
      steps: [
        'Pirolisis termal/katalitik mengubah poliolefin bekas menjadi minyak pirolisis pengganti nafta di steam cracker.',
        'Depolimerisasi (misal PET glikolisis/hidrolisis) menghasilkan monomer murni untuk membuat resin food-grade baru.'
      ],
      tip: 'Mechanical recycling = pencacahan + pelelehan ulang (kualitas menurun); Chemical recycling = kembali ke monomer/nafta (kualitas virgin).'
    }
  },
  {
    id: 'P3-28',
    category: 'Isu Kontemporer',
    evalKey: 'Isu Kontemporer',
    courses: 'Isu Terkini & Keberlanjutan Industri Kimia',
    stemHtml: '<p>Menurut standar akuntansi karbon global <em>GHG Protocol</em>, emisi gas rumah kaca yang berasal dari <strong>pembakaran bahan bakar langsung di boiler dan furnace milik pabrik sendiri</strong> diklasifikasikan sebagai ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Emisi Scope 1 (emisi langsung dari sumber yang dimiliki atau dikendalikan perusahaan)' },
      { id: 'opt2', html: 'Emisi Scope 2 (emisi tidak langsung dari pembelian listrik, uap, atau pendinginan eksternal)' },
      { id: 'opt3', html: 'Emisi Scope 3 (emisi tidak langsung di sepanjang rantai pasok hulu maupun hilir)' },
      { id: 'opt4', html: 'Emisi nol karbon (<em>carbon-negative</em>) karena terjadi di dalam batas area pabrik' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Klasifikasi GHG Protocol: Scope 1 = emisi langsung di lokasi milik perusahaan; Scope 2 = emisi tidak langsung dari energi listrik/steam yang dibeli; Scope 3 = emisi rantai pasok (bahan baku, transportasi pihak ketiga, penggunaan produk).',
      steps: [
        'Boiler/furnace milik pabrik membakar gas alam atau batubara secara langsung di cerobong pabrik → masuk Scope 1.',
        'Listrik yang dibeli dari jaringan PLN masuk Scope 2; bahan baku yang dibeli dari pemasok masuk Scope 3.'
      ],
      tip: 'Ingat mudah: Scope 1 = bakar sendiri; Scope 2 = beli listrik/steam; Scope 3 = rantai pasok hulu–hilir.'
    }
  },
  {
    id: 'P3-29',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Sebanyak 1.000 kg/jam padatan basah dengan kadar air 40% berat dimasukkan ke dalam <em>rotary dryer</em> hingga keluar sebagai padatan kering dengan kadar air 10% berat. Banyaknya air yang berhasil diuapkan di dalam pengering adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '333,3 kg/jam' },
      { id: 'opt2', html: '300,0 kg/jam' },
      { id: 'opt3', html: '666,7 kg/jam' },
      { id: 'opt4', html: '400,0 kg/jam' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Gunakan padatan kering mutlak (bone-dry solid) sebagai tie-component karena massanya tidak berubah selama pengeringan.',
      steps: [
        'Massa padatan kering masuk = (1 − 0,40) × 1.000 = 600 kg/jam.',
        'Pada produk keluar (kadar air 10%), padatan kering merupakan 90% dari massa produk: 0,90 × P = 600 ⇒ P = 600 / 0,90 = 666,67 kg/jam.',
        'Air teruapkan = F − P = 1.000 − 666,67 = 333,33 ≈ 333,3 kg/jam.'
      ],
      tip: 'Jebakan klasik: jangan langsung mengurangi 40% − 10% = 30% (300 kg/jam), karena basis persen produk berbeda dengan basis umpan!'
    }
  },
  {
    id: 'P3-30',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Dalam evaluasi kelayakan finansial suatu proyek pembangunan pabrik kimia menggunakan metode arus kas terdiskonto (<em>discounted cash flow</em>), proyek dinyatakan layak secara ekonomi apabila ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Net Present Value</em> (NPV) bernilai positif (&gt; 0) dan <em>Internal Rate of Return</em> (IRR) lebih besar daripada <em>Minimum Acceptable Rate of Return</em> (MARR)' },
      { id: 'opt2', html: '<em>Net Present Value</em> (NPV) bernilai negatif (&lt; 0) dan <em>Payback Period</em> lebih panjang dari umur ekonomis pabrik' },
      { id: 'opt3', html: '<em>Internal Rate of Return</em> (IRR) lebih kecil daripada tingkat bunga pinjaman bank' },
      { id: 'opt4', html: 'Total modal investasi awal lebih besar daripada seluruh akumulasi pendapatan kotor selama proyek berlangsung' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'NPV > 0 berarti nilai sekarang arus kas masuk melampaui nilai sekarang investasi pada tingkat diskonto MARR, yang ekuivalen dengan IRR > MARR untuk proyek konvensional.',
      steps: [
        'NPV dihitung dengan mendiskontokan seluruh cash flow pada tingkat MARR: jika NPV > 0, proyek menciptakan nilai tambah di atas imbal hasil minimum.',
        'IRR adalah tingkat diskonto saat NPV = 0; jika IRR > MARR, proyek layak dijalankan.'
      ],
      tip: 'Kriteria layak investasi DCF: NPV > 0, IRR > MARR, dan Profitability Index (PI) > 1.'
    }
  }
];
