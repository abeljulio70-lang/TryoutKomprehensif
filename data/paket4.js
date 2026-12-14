window.PAKET_4 = [
  {
    id: 'P4-01',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Operasi Pemisahan Bertingkat (OPB), Kelompok Unit Operation',
    stemHtml: '<p>Pada menara distilasi fraksionasi kontinu, sebagian cairan hasil kondensasi di puncak kolom dikembalikan masuk ke <em>tray</em> paling atas sebagai aliran <strong>reflux</strong>. Fungsi utama aliran <em>reflux</em> tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Menyediakan fasa cair yang mengalir ke bawah untuk berkontak dengan uap yang naik sehingga terjadi transfer massa bertahap dan meningkatkan kemurnian distilat' },
      { id: 'opt2', html: 'Menguapkan produk bawah (<em>bottom</em>) agar tidak tercampur dengan air pendingin kondensor' },
      { id: 'opt3', html: 'Mencegah masuknya umpan segar ke bagian tengah kolom distilasi' },
      { id: 'opt4', html: 'Menurunkan jumlah <em>stage</em> kesetimbangan menjadi nol sehingga tidak memerlukan <em>tray</em> maupun <em>packing</em>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pemisahan distilasi bertingkat memerlukan kontak berlawanan arah antara uap naik (stripping/rectifying) dan cairan turun (reflux) di setiap tray/packing.',
      steps: [
        'Di seksi pengayaan (rectifying section, di atas feed), tanpa cairan reflux yang dikembalikan dari kondensor, tidak ada cairan yang berkontak dengan uap naik.',
        'Meningkatkan reflux ratio akan meningkatkan kemurnian produk atau mengurangi jumlah tray teoretis yang dibutuhkan (dengan konsekuensi kenaikan beban energi kondensor & reboiler).'
      ],
      tip: 'Reflux = penyedia fasa cair turun di seksi atas; Boil-up reboiler = penyedia fasa uap naik di seksi bawah.'
    }
  },
  {
    id: 'P4-02',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Pemrosesan Partikulat, Kelompok Unit Operation',
    stemHtml: '<p>Untuk memisahkan suspensi (<em>slurry</em>) berkonsentrasi padatan cukup tinggi secara <strong>kontinu</strong> lengkap dengan tahap pencucian kue filter (<em>cake washing</em>) dan pelepasan padatan otomatis, peralatan filtrasi yang paling tepat digunakan di industri adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Rotary Drum Vacuum Filter</em>' },
      { id: 'opt2', html: '<em>Plate and Frame Filter Press</em> manual' },
      { id: 'opt3', html: '<em>Batch Nutsche Filter</em>' },
      { id: 'opt4', html: '<em>Baghouse Dust Collector</em>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Rotary Drum Vacuum Filter berputar kontinu melewati zona pembentukan cake (filtrasi), zona pencucian (washing), zona pengeringan vakum (dewatering), hingga zona pengikisan cake oleh pisau (doctor blade).',
      steps: [
        'Plate-and-Frame Filter Press maupun Nutsche Filter pada dasarnya beroperasi secara batch/semi-batch (harus dibuka untuk mengosongkan cake).',
        'Baghouse adalah pemisah debu gas–padat, bukan filtrasi slurry cair–padat.'
      ],
      tip: 'Kata kunci "filtrasi slurry kontinu + cake washing" = Rotary Drum Vacuum Filter.'
    }
  },
  {
    id: 'P4-03',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Teknik Reaksi Kimia (TRK), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Suatu reaksi fase cair berorde satu <em>A → B</em> dengan konstanta laju reaksi <em>k</em> = 0,2 menit<sup>−1</sup> dijalankan secara isotermis dalam sebuah reaktor alir tangki berpengaduk (RATB / CSTR). Jika laju alir volumetrik umpan adalah <em>v</em><sub>0</sub> = 100 L/menit dan ditargetkan konversi sebesar 80%, maka volume reaktor efektif yang dibutuhkan adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '2.000 L (2,0 m<sup>3</sup>)' },
      { id: 'opt2', html: '805 L (0,805 m<sup>3</sup>)' },
      { id: 'opt3', html: '400 L (0,4 m<sup>3</sup>)' },
      { id: 'opt4', html: '500 L (0,5 m<sup>3</sup>)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan desain CSTR untuk reaksi orde-1 (densitas konstan): V = F_A0 · X / (−r_A) = v₀ · X / [k (1 − X)].',
      steps: [
        'Waktu tinggal τ = X / [k (1 − X)] = 0,80 / [0,2 × (1 − 0,80)] = 0,80 / 0,04 = 20 menit.',
        'Volume reaktor V = v₀ · τ = 100 L/menit × 20 menit = 2.000 L = 2,0 m³.'
      ],
      tip: 'Ingat cepat rasio X/(1−X): untuk X = 80%, X/(1−X) = 0,8/0,2 = 4; jadi τ = 4 / k.'
    }
  },
  {
    id: 'P4-04',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Transportasi dan Penyimpanan Bahan (TBP), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah pompa digunakan untuk mengalirkan air (<em>ρ</em> = 1.000 kg/m<sup>3</sup>) sebanyak 0,05 m<sup>3</sup>/s melawan beda <em>head</em> total sebesar 40 m. Jika efisiensi total pompa adalah 80% dan percepatan gravitasi <em>g</em> = 9,8 m/s<sup>2</sup>, maka daya masukan (<em>input power</em>) yang dibutuhkan pompa adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '24,5 kW' },
      { id: 'opt2', html: '19,6 kW' },
      { id: 'opt3', html: '15,7 kW' },
      { id: 'opt4', html: '30,6 kW' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Daya hidrolik fluida adalah P_hyd = ρ · g · Q · H, sedangkan daya poros/masukan yang dibutuhkan pompa dibagi dengan efisiensi: P_in = P_hyd / η.',
      steps: [
        'Daya hidrolik P_hyd = 1.000 × 9,8 × 0,05 × 40 = 19.600 W = 19,6 kW.',
        'Daya masukan P_in = 19,6 kW / 0,80 = 24,5 kW.'
      ],
      tip: 'Untuk pompa, daya masukan selalu LEBIH BESAR dari daya fluida (bagi dengan η, bukan dikali η)!'
    }
  },
  {
    id: 'P4-05',
    category: 'Engineering Judgement (Kualitatif)',
    evalKey: 'Engineering Judgement',
    courses: 'Teknik Reaksi Kimia (TRK), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Pada sintesis amonia (<em>N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub></em>) atau oksidasi SO<sub>2</sub> menjadi SO<sub>3</sub> yang bersifat <strong>eksotermis dan reversibel</strong>, reaktor unggun tetap (<em>fixed-bed</em>) di industri umumnya dirancang secara bertingkat (<em>multistage</em>) dengan pendinginan antar-tingkat (<em>interstage cooling</em>). Alasan teknik paling mendasar dari desain tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Menjaga laju reaksi awal cukup cepat pada suhu tinggi lalu menurunkan suhu antar-tingkat agar batas konversi kesetimbangan termodinamika bergeser lebih tinggi' },
      { id: 'opt2', html: 'Menurunkan tekanan operasi reaktor hingga di bawah vakum pada tiap tingkat' },
      { id: 'opt3', html: 'Mengubah reaksi eksotermis menjadi reaksi endotermis di dalam unggun katalis berikutnya' },
      { id: 'opt4', html: 'Mencegah katalis berinteraksi dengan gas reaktan di zona awal reaktor' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Reaksi eksotermis reversibel menghadapi dilema: suhu tinggi mempercepat laju kinetika namun menurunkan konversi kesetimbangan (Prinsip Le Chatelier).',
      steps: [
        'Pada bed adiabatik, suhu naik seiring konversi hingga mendekati kurva kesetimbangan (reaksi melambat/berhenti).',
        'Dengan mendinginkan gas keluar bed sebelum masuk bed berikutnya (interstage cooling), posisi operasi dijauhkan lagi dari batas kesetimbangan sehingga konversi total bisa mencapai tingkat tinggi.'
      ],
      tip: 'Eksotermis reversibel = butuh suhu tinggi di awal (kinetika), suhu rendah di akhir (termodinamika) → multistage + interstage cooling!'
    }
  },
  {
    id: 'P4-06',
    category: 'Engineering Judgement (Kualitatif)',
    evalKey: 'Perancangan',
    courses: 'Transportasi dan Penyimpanan Bahan (TBP), PPK',
    stemHtml: '<p>Gas hidrokarbon cair bertekanan tinggi dalam jumlah besar seperti LPG atau propana di fasilitas kilang dan terminal penyimpanan umumnya disimpan di dalam tangki berbentuk bola (<em>Hortonsphere</em>) daripada tangki silinder datar konvensional. Alasan mekanis dan ekonomi paling utama pemilihan bentuk bola adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Bentuk bola mendistribusikan tegangan tekanan internal secara seragam ke segala arah dan memiliki rasio luas permukaan terhadap volume terkecil sehingga ketebalan pelat lebih tipis dan hemat material' },
      { id: 'opt2', html: 'Tangki bola lebih mudah difabrikasi tanpa pengelasan di lokasi dibandingkan tangki silinder tegak beratap kerucut' },
      { id: 'opt3', html: 'Tangki bola beroperasi pada tekanan atmosferis murni sehingga tidak memerlukan katup pengaman (PRV)' },
      { id: 'opt4', html: 'Bentuk bola membuat massa jenis LPG cair berkurang setengahnya sehingga fondasi tidak menanggung beban' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Untuk tekanan internal yang sama P dan jari-jari R, tegangan membran bola σ_bola = P·R/(2t), hanya setengah dari tegangan melingkar (hoop stress) silinder σ_silinder = P·R/t.',
      steps: [
        'Karena tegangan hanya setengahnya, dinding tangki bola bisa dibuat jauh lebih tipis untuk kapasitas dan tekanan tinggi yang sama.',
        'Selain itu, secara geometri bola memiliki luas selimut minimum per satuan volume sehingga kebutuhan pelat baja dan insulasi juga minimum.'
      ],
      tip: 'Tangki bertekanan tinggi volume besar (LPG/NH₃) = Bola (Hortonsphere) karena tegangan dinding cuma ½ silinder.'
    }
  },
  {
    id: 'P4-07',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Untuk memperoleh 600 kg larutan asam sulfat (H<sub>2</sub>SO<sub>4</sub>) berkonsentrasi 40% berat, dilakukan pencampuran antara larutan H<sub>2</sub>SO<sub>4</sub> 20% berat dengan larutan H<sub>2</sub>SO<sub>4</sub> 80% berat. Massa masing-masing larutan yang harus dicampurkan secara berturut-turut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '400 kg larutan 20% dan 200 kg larutan 80%' },
      { id: 'opt2', html: '300 kg larutan 20% dan 300 kg larutan 80%' },
      { id: 'opt3', html: '200 kg larutan 20% dan 400 kg larutan 80%' },
      { id: 'opt4', html: '450 kg larutan 20% dan 150 kg larutan 80%' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Neraca massa total (m₂₀ + m₈₀ = 600) dan neraca komponen H₂SO₄ (0,20 m₂₀ + 0,80 m₈₀ = 0,40 × 600).',
      steps: [
        'Substitusi m₂₀ = 600 − m₈₀: 0,20 (600 − m₈₀) + 0,80 m₈₀ = 240.',
        '120 + 0,60 m₈₀ = 240 ⇒ 0,60 m₈₀ = 120 ⇒ m₈₀ = 200 kg.',
        'Maka m₂₀ = 600 − 200 = 400 kg.'
      ],
      tip: 'Aturan tuas (lever rule): jarak 40% ke 20% = 20, ke 80% = 40 ⇒ perbandingan massa 20% : 80% = 40 : 20 = 2 : 1.'
    }
  },
  {
    id: 'P4-08',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Panas',
    courses: 'Azas Teknik Kimia (ATK), Perpindahan Panas',
    stemHtml: '<p>Aliran minyak nabati sebanyak 2 kg/s (<em>Cp</em> = 2,5 kJ/(kg·K)) dipanaskan di dalam penukar kalor dari suhu 40°C menjadi 120°C menggunakan uap air jenuh (<em>saturated steam</em>) yang mengembun sempurna pada suhu tetap (<em>λ</em> = 2.000 kJ/kg). Laju alir massa <em>steam</em> yang dibutuhkan dalam satuan kg/jam adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '720 kg/jam' },
      { id: 'opt2', html: '200 kg/jam' },
      { id: 'opt3', html: '360 kg/jam' },
      { id: 'opt4', html: '1.440 kg/jam' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Neraca panas penukar kalor: laju panas sensibel minyak = laju panas laten kondensasi steam.',
      steps: [
        'Beban panas Q = m_minyak · Cp · ΔT = 2 × 2,5 × (120 − 40) = 5 × 80 = 400 kW (kJ/s).',
        'Laju massa steam per detik: m_steam = 400 / 2.000 = 0,20 kg/s.',
        'Konversi ke kg/jam: 0,20 × 3.600 = 720 kg/jam.'
      ],
      tip: 'Perhatikan satuan waktu akhir (kg/jam vs kg/s): 0,2 kg/s = 720 kg/jam!'
    }
  },
  {
    id: 'P4-09',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Bahan Konstruksi Teknik Kimia (BKTK), Kimia Fisis',
    stemHtml: '<p>Ketika pelat baja karbon (<em>carbon steel</em>) disambungkan secara langsung dengan baut <em>stainless steel</em> di dalam lingkungan air laut atau larutan elektrolit berair, fenomena korosi galvanik (<em>galvanic corrosion</em>) yang terjadi adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Baja karbon bertindak sebagai anoda (lebih aktif) sehingga mengalami korosi dipercepat, sedangkan <em>stainless steel</em> terlindungi sebagai katoda' },
      { id: 'opt2', html: '<em>Stainless steel</em> bertindak sebagai anoda dan larut habis lebih dahulu daripada baja karbon' },
      { id: 'opt3', html: 'Kedua logam menjadi sama-sama kebal terhadap korosi karena terbentuk arus searah penstabil' },
      { id: 'opt4', html: 'Korosi hanya terjadi apabila kedua logam dipisahkan oleh isolator karet atau teflon' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada deret galvanik dalam air laut, logam yang lebih aktif (potensial reduksi lebih negatif) menjadi anoda dan terkorosi lebih cepat daripada logam yang lebih mulia (katoda).',
      steps: [
        'Baja karbon jauh lebih aktif dibandingkan stainless steel pasif.',
        'Kontak listrik langsung di dalam elektrolit membentuk sel galvanik: baja karbon teroksidasi (anoda), sedangkan stainless steel menerima elektron (katoda).'
      ],
      tip: 'Dalam pasangan galvanik, pasang area anoda yang besar dan katoda yang kecil, atau gunakan gasket isolator di antara dua logam berbeda!'
    }
  },
  {
    id: 'P4-10',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Kimia Organik, Kimia Fisis',
    stemHtml: '<p>Bagaimana profil kelarutan senyawa amina organik lemah (seperti anilina atau etilamina rantai menengah, R–NH<sub>2</sub>) di dalam larutan air pada berbagai nilai pH?</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Kelarutan tinggi pada pH rendah (suasana asam) karena amina terprotonasi membentuk ion amonium (R–NH<sub>3</sub><sup>+</sup>) yang polar, lalu menurun tajam pada pH tinggi (basa)' },
      { id: 'opt2', html: 'Kelarutan sangat rendah pada pH asam dan meningkat tajam pada pH sangat basa (pH &gt; 12)' },
      { id: 'opt3', html: 'Kelarutan senyawa amina tidak dipengaruhi oleh pH larutan air sama sekali' },
      { id: 'opt4', html: 'Kelarutan maksimum terjadi tepat pada titik netral pH 7 dan menjadi nol pada pH asam maupun basa' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Amina bersifat basa lemah (memiliki pasangan elektron bebas pada N). Dalam asam, amina bereaksi membentuk garam kation R–NH₃⁺ yang larut sangat baik dalam air melalui interaksi ion–dipol.',
      steps: [
        'Pada pH < pKa: R–NH₂ + H⁺ ⇌ R–NH₃⁺ (bentuk ionik sangat larut dalam air).',
        'Pada pH > pKa (suasana basa): kesetimbangan bergeser ke bentuk netral R–NH₂ yang relatif hidrofobik sehingga kelarutan turun.'
      ],
      tip: 'Basa organik (Amina) larut di ASAM; Asam organik (Karboksilat/Fenol) larut di BASA!'
    }
  },
  {
    id: 'P4-11',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Proses Transfer (PT), Transportasi dan Penyimpanan Bahan (TBP)',
    stemHtml: '<p>Suatu fluida Newtonian mengalir secara <strong>laminer tunak</strong> (<em>Re</em> = 1.500) di dalam pipa silinder berpenampang lingkaran yang licin. Nilai faktor gesekan Fanning (<em>f</em>) serta rasio kecepatan maksimum di pusat pipa terhadap kecepatan rata-rata (<em>v<sub>max</sub> / v<sub>avg</sub></em>) berturut-turut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>f</em> = 16 / 1.500 (= 0,0107) dan <em>v<sub>max</sub> / v<sub>avg</sub></em> = 2,0' },
      { id: 'opt2', html: '<em>f</em> = 64 / 1.500 (= 0,0427) untuk Fanning dan <em>v<sub>max</sub> / v<sub>avg</sub></em> = 1,0' },
      { id: 'opt3', html: '<em>f</em> = 16 / 1.500 dan <em>v<sub>max</sub> / v<sub>avg</sub></em> = 1,22' },
      { id: 'opt4', html: '<em>f</em> = 0,079 / 1.500<sup>0,25</sup> dan <em>v<sub>max</sub> / v<sub>avg</sub></em> = 1,5' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada aliran laminer pipa lingkaran (Hagen–Poiseuille, Re < 2.100), profil kecepatan berbentuk parabola dengan v_max = 2 v_avg, dan faktor gesekan Fanning f = 16/Re (sedangkan Darcy f_D = 4 f_Fanning = 64/Re).',
      steps: [
        'f_Fanning = 16 / Re = 16 / 1.500 = 0,01067 ≈ 0,0107.',
        'Dari profil parabola v(r) = v_max [1 − (r/R)²], integrasi menghasilkan v_avg = 0,5 v_max ⇒ v_max / v_avg = 2,0.'
      ],
      tip: 'Hati-hati bedakan Fanning (16/Re) vs Darcy-Weisbach (64/Re)! Profil laminer pipa selalu punya v_max = 2 v_avg.'
    }
  },
  {
    id: 'P4-12',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Operasi Perpindahan Massa dan Panas (OPMP), Proses Transfer (PT)',
    stemHtml: '<p>Komponen A berdifusi secara molekuler tunak (<em>equimolar counter-diffusion</em> / larutan encer) melewati lapisan film cairan diam setebal <em>δ</em> = 2 mm. Jika koefisien difusi <em>D<sub>AB</sub></em> = 2,0 × 10<sup>−5</sup> m<sup>2</sup>/s dan beda konsentrasi A antara kedua sisi film adalah Δ<em>C<sub>A</sub></em> = 0,05 kmol/m<sup>3</sup>, maka besar fluks difusi molar <em>J<sub>A</sub></em> menurut Hukum Fick I adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '5,0 × 10<sup>−4</sup> kmol/(m<sup>2</sup>·s)' },
      { id: 'opt2', html: '2,0 × 10<sup>−7</sup> kmol/(m<sup>2</sup>·s)' },
      { id: 'opt3', html: '5,0 × 10<sup>−7</sup> kmol/(m<sup>2</sup>·s)' },
      { id: 'opt4', html: '2,5 × 10<sup>−3</sup> kmol/(m<sup>2</sup>·s)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Hukum Fick I untuk difusi tunak 1D melewati lapisan tipis setebal δ: J_A = D_AB · (ΔC_A / δ).',
      steps: [
        'Konversi tebal film ke meter: δ = 2 mm = 2 × 10⁻³ m.',
        'J_A = (2,0 × 10⁻⁵ m²/s) × (0,05 kmol/m³) / (2 × 10⁻³ m) = 1,0 × 10⁻⁶ / (2 × 10⁻³) = 5,0 × 10⁻⁴ kmol/(m²·s).'
      ],
      tip: 'Selalu konversi tebal lapisan mm → m (× 10⁻³) sebelum membagi D_AB yang bersatuan m²/s.'
    }
  },
  {
    id: 'P4-13',
    category: 'Termodinamika',
    evalKey: 'Termodinamika',
    courses: 'Termodinamika, Teknik Reaksi Kimia',
    stemHtml: '<p>Berdasarkan prinsip kesetimbangan fasa dan kesetimbangan kimia termodinamika, bagaimana dampak kenaikan tekanan sistem terhadap (1) titik didih suatu cairan murni dan (2) konversi kesetimbangan reaksi gas <em>N<sub>2(g)</sub> + 3H<sub>2(g)</sub> ⇌ 2NH<sub>3(g)</sub></em> pada suhu tetap?</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Titik didih cairan meningkat, dan konversi kesetimbangan NH<sub>3</sub> juga meningkat (bergeser ke jumlah mol gas lebih kecil)' },
      { id: 'opt2', html: 'Titik didih cairan menurun, sedangkan konversi kesetimbangan NH<sub>3</sub> meningkat' },
      { id: 'opt3', html: 'Titik didih cairan meningkat, namun konversi kesetimbangan NH<sub>3</sub> menurun drastis' },
      { id: 'opt4', html: 'Kenaikan tekanan tidak memengaruhi titik didih maupun kesetimbangan reaksi gas tersebut' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Cairan mendidih saat P_uap(T) = P_sistem, dan Prinsip Le Chatelier menyatakan kenaikan tekanan menggeser reaksi gas ke arah sisi dengan total mol gas lebih sedikit.',
      steps: [
        'Karena tekanan uap naik monoton terhadap suhu, menaikkan tekanan sistem membutuhkan suhu lebih tinggi agar cairan mendidih.',
        'Pada reaksi N₂ + 3H₂ (4 mol gas) ⇌ 2NH₃ (2 mol gas), Δn < 0 sehingga kenaikan tekanan mendorong kesetimbangan ke kanan (produk NH₃ bertambah).'
      ],
      tip: 'Ingat Le Chatelier: Tekanan naik → pilih mol gas terkecil; Tekanan naik pada cairan → makin susah menguap → titik didih naik.'
    }
  },
  {
    id: 'P4-14',
    category: 'Termodinamika',
    evalKey: 'Termodinamika',
    courses: 'Termodinamika',
    stemHtml: '<p>Sebuah mesin pendingin ideal (<em>Carnot refrigerator</em>) dirancang untuk menjaga ruang pendingin tetap bersuhu −23°C (= 250 K) dengan membuang kalor ke udara lingkungan bersuhu 27°C (= 300 K). Koefisien performa (<em>Coefficient of Performance</em> / COP) maksimum mesin pendingin tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '5,0' },
      { id: 'opt2', html: '6,0' },
      { id: 'opt3', html: '0,83' },
      { id: 'opt4', html: '4,0' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'COP refrigerator Carnot: COP_R = Q_L / W = T_L / (T_H − T_L), menggunakan suhu mutlak (Kelvin).',
      steps: [
        'T_L = −23 + 273 = 250 K; T_H = 27 + 273 = 300 K.',
        'COP_R = 250 / (300 − 250) = 250 / 50 = 5,0.'
      ],
      tip: 'Bedakan COP Refrigerator = T_L/(T_H − T_L) dengan COP Heat Pump = T_H/(T_H − T_L) = COP_R + 1!'
    }
  },
  {
    id: 'P4-15',
    category: 'Dalpros (Kuantitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses',
    stemHtml: '<p>Dalam analisis kestabilan sistem kendali <em>closed-loop</em> di domain frekuensi menggunakan diagram Bode (<em>Bode stability criterion</em>), kondisi yang menyatakan bahwa sistem masih berada dalam keadaan <strong>stabil</strong> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Gain Margin</em> (GM) &gt; 1 (atau &gt; 0 dB) dan <em>Phase Margin</em> (PM) &gt; 0°' },
      { id: 'opt2', html: '<em>Gain Margin</em> (GM) &lt; 1 dan <em>Phase Margin</em> (PM) &lt; 0°' },
      { id: 'opt3', html: '<em>Amplitude Ratio</em> (AR) pada frekuensi <em>phase crossover</em> (−180°) bernilai lebih besar dari 1' },
      { id: 'opt4', html: '<em>Phase Margin</em> bernilai tepat −180° pada saat <em>Amplitude Ratio</em> = 1' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Menurut kriteria Bode, sistem stabil apabila pada frekuensi saat sudut fase mencapai −180° (ω_co), nilai Amplitude Ratio open-loop masih < 1 (sehingga GM = 1/AR > 1), dan pada saat AR = 1 sudut fase masih di atas −180° (PM > 0°).',
      steps: [
        'GM = 1 / AR(ω_−180°) > 1 (semakin besar margin, sistem makin aman dari osilasi tak stabil).',
        'PM = 180° + φ(ω_AR=1) > 0° (di industri umumnya dirancang GM ≥ 1,7–2 dan PM ≥ 30°–45°).'
      ],
      tip: 'Sistem stabil jika GM > 1 (margin penguatan positif dalam dB) dan PM > 0°!'
    }
  },
  {
    id: 'P4-16',
    category: 'Dalpros (Kualitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah tangki pemanas air dikendalikan suhunya menggunakan katup <em>steam</em> bertipe <strong>Air-to-Open (Fail-Close)</strong>: makin besar sinyal keluaran pengendali, katup <em>steam</em> membuka makin lebar. Agar suhu air terjaga pada <em>setpoint</em> (bila suhu terukur naik melebihi <em>setpoint</em>, aliran <em>steam</em> harus dikurangi), maka aksi pengendali (<em>controller action</em>) yang harus dipilih adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Reverse Acting</em> (kenaikan sinyal pengukuran menurunkan keluaran pengendali)' },
      { id: 'opt2', html: '<em>Direct Acting</em> (kenaikan sinyal pengukuran menaikkan keluaran pengendali)' },
      { id: 'opt3', html: '<em>Manual Open-Loop</em> tanpa umpan balik sensor suhu' },
      { id: 'opt4', html: '<em>On-Off Bang-Bang</em> dengan <em>hysteresis</em> tak terhingga' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Penentuan Direct vs Reverse Acting harus menjaga tanda negatif pada keseluruhan umpan balik: jika PV naik, tindakan akhir harus melawan kenaikan tersebut.',
      steps: [
        'Jika suhu tangki (PV) NAIK → kita ingin mengurangi aliran steam → karena katup Air-to-Open, bukaan katup mengecil saat sinyal pengendali TURUN.',
        'PV naik ⇒ keluaran pengendali harus TURUN → inilah definisi Reverse Acting.'
      ],
      tip: 'Uji logika sederhana: jika PV naik menyebabkan sinyal controller harus turun = Reverse Acting; jika PV naik menyebabkan sinyal controller naik = Direct Acting.'
    }
  },
  {
    id: 'P4-17',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK), Kimia Fisis',
    stemHtml: '<p>Penambahan katalis padat yang sesuai ke dalam reaktor pada suatu reaksi reversibel eksotermis berlangsung pada suhu dan tekanan tetap. Pengaruh katalis terhadap parameter kinetika dan termodinamika reaksi adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Menurunkan energi aktivasi (<em>E<sub>a</sub></em>) jalur reaksi maju dan balik secara proporsional sehingga mempercepat tercapainya kesetimbangan, namun <strong>tidak mengubah</strong> konstanta kesetimbangan (<em>K<sub>eq</sub></em>)' },
      { id: 'opt2', html: 'Menaikkan nilai konstanta kesetimbangan (<em>K<sub>eq</sub></em>) agar konversi akhir melampaui batas termodinamika' },
      { id: 'opt3', html: 'Hanya mempercepat reaksi maju tanpa memengaruhi laju reaksi balik sama sekali' },
      { id: 'opt4', html: 'Mengubah entalpi reaksi standar (Δ<em>H<sub>rxn</sub></em>) menjadi lebih negatif sehingga reaksi melepas panas tambahan' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Katalis menyediakan mekanisme lintasan alternatif dengan energi aktivasi lebih rendah tanpa mengubah tingkat energi awal reaktan maupun tingkat energi akhir produk.',
      steps: [
        'Baik E_a maju maupun E_a balik turun sebesar nilai yang sama, sehingga k_maju dan k_balik meningkat dengan faktor pengali yang sama.',
        'Akibatnya K_eq = k_maju / k_balik dan ΔH_rxn tetap tidak berubah.'
      ],
      tip: 'Katalis mempercepat WAKTU menuju kesetimbangan, TIDAK pernah mengubah posisi kesetimbangan (K_eq) maupun ΔH_rxn.'
    }
  },
  {
    id: 'P4-18',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Reaksi bolak-balik (<em>reversible</em>) berorde satu dalam fasa cair <em>A ⇌ P</em> dijalankan dalam reaktor <em>batch</em> isotermis dari umpan murni A (<em>C<sub>P0</sub></em> = 0). Jika tetapan laju reaksi maju <em>k</em><sub>1</sub> = 0,3 menit<sup>−1</sup> dan tetapan laju reaksi balik <em>k</em><sub>2</sub> = 0,1 menit<sup>−1</sup>, maka konversi kesetimbangan maksimum (<em>X<sub>Ae</sub></em>) yang dapat dicapai adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '75%' },
      { id: 'opt2', html: '67%' },
      { id: 'opt3', html: '33%' },
      { id: 'opt4', html: '25%' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada kesetimbangan, laju reaksi bersih r_A = 0, artinya k₁ C_Ae = k₂ C_Pe.',
      steps: [
        'Dari stoikiometri C_P0 = 0: C_Ae = C_A0 (1 − X_Ae) dan C_Pe = C_A0 · X_Ae.',
        'k₁ (1 − X_Ae) = k₂ X_Ae ⇒ X_Ae = k₁ / (k₁ + k₂) = K_eq / (1 + K_eq).',
        'X_Ae = 0,3 / (0,3 + 0,1) = 0,3 / 0,4 = 0,75 = 75%.'
      ],
      tip: 'Untuk reaksi A ⇌ P dengan C_P0 = 0, konversi kesetimbangan X_Ae = k₁ / (k₁ + k₂)!'
    }
  },
  {
    id: 'P4-19',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Metode Numerik, Matematika Teknik Kimia (MTK)',
    stemHtml: '<p>Dalam penyelesaian akar persamaan nonlinier <em>f</em>(<em>x</em>) = 0 secara numerik, perbandingan sifat antara metode <strong>Bisection</strong> dan metode <strong>Newton–Raphson</strong> yang paling tepat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Bisection</em> dijamin konvergen jika akar terkurung (<em>f</em>(<em>a</em>)·<em>f</em>(<em>b</em>) &lt; 0) namun lambat (linier), sedangkan <em>Newton–Raphson</em> konvergen sangat cepat (kuadratik) tetapi berisiko divergen bila tebakan awal buruk atau <em>f\'</em>(<em>x</em>) ≈ 0' },
      { id: 'opt2', html: '<em>Newton–Raphson</em> selalu konvergen untuk tebakan awal mana pun tanpa memerlukan turunan fungsi <em>f\'</em>(<em>x</em>)' },
      { id: 'opt3', html: '<em>Bisection</em> memiliki orde konvergensi kuadratik yang jauh lebih cepat daripada <em>Newton–Raphson</em>' },
      { id: 'opt4', html: '<em>Bisection</em> mengharuskan penghitungan turunan pertama dan kedua fungsi di setiap iterasi' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Metode tertutup (bracketing seperti Bisection) aman dan pasti konvergen karena selalu mengecilkan selang akar menjadi setengahnya tiap iterasi; metode terbuka (Newton–Raphson) cepat tetapi membutuhkan turunan f\'(x) dan tebakan awal dekat akar.',
      steps: [
        'Bisection: syarat f(a)·f(b) < 0, konvergensi linier (pasti konvergen).',
        'Newton–Raphson: x_{i+1} = x_i − f(x_i)/f\'(x_i), konvergensi kuadratik (sangat cepat, namun gagal jika f\'(x) = 0 atau melompat menjauh).'
      ],
      tip: 'Bracketing (Bisection/Regula Falsi) = lambat tapi pasti; Open (Newton–Raphson/Secant) = cepat tapi bisa divergen.'
    }
  },
  {
    id: 'P4-20',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Matematika, Matematika Teknik Kimia (MTK), TBP',
    stemHtml: '<p>Sebuah tangki silinder tertutup (memiliki tutup atas dan alas bawah) dirancang untuk menampung volume tetap <em>V</em>. Untuk meminimalkan luas permukaan total pelat baja yang digunakan (<em>A</em> = 2π<em>r</em><sup>2</sup> + 2π<em>rh</em>), perbandingan tinggi terhadap diameter tangki (<em>H / D</em>) yang optimal adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>H / D</em> = 1,0 (tinggi tangki sama dengan diameternya)' },
      { id: 'opt2', html: '<em>H / D</em> = 0,5 (tinggi tangki setengah dari diameternya)' },
      { id: 'opt3', html: '<em>H / D</em> = 2,0 (tinggi tangki dua kali diameternya)' },
      { id: 'opt4', html: '<em>H / D</em> = π (tinggi tangki pi kali diameternya)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Optimasi dengan kalkulus diferensial: substitusi h = V/(πr²) ke dalam fungsi luas A(r) lalu cari titik stasioner dA/dr = 0.',
      steps: [
        'A(r) = 2πr² + 2πr · (V / πr²) = 2πr² + 2V / r.',
        'Turunkan terhadap r dan samakan nol: dA/dr = 4πr − 2V / r² = 0 ⇒ V = 2πr³.',
        'Substitusi V = πr²H ⇒ πr²H = 2πr³ ⇒ H = 2r = D ⇒ H / D = 1,0.'
      ],
      tip: 'Silinder tertutup volume tetap luas minimum = H/D = 1; sedangkan silinder terbuka atas (tanpa tutup) = H/D = 0,5!'
    }
  },
  {
    id: 'P4-21',
    category: 'Safety and Environment (SHE)',
    evalKey: 'SHE',
    courses: 'Keselamatan Proses Kimia',
    stemHtml: '<p>Dalam klasifikasi bahan kimia mudah terbakar pada Lembar Data Keselamatan Bahan (MSDS/SDS), definisi yang tepat untuk <strong>Flash Point</strong> (titik nyala) suatu cairan adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Suhu terendah di mana suatu cairan menghasilkan cukup uap di permukaannya sehingga mampu menyala sekejap bila didekati sumber penyalaan (<em>ignition source</em>)' },
      { id: 'opt2', html: 'Suhu terendah di mana cairan menyala dan terbakar terus-menerus secara spontan tanpa adanya percikan api atau sumber penyalaan luar' },
      { id: 'opt3', html: 'Suhu maksimum di mana bahan bakar berhenti menguap meskipun dipanaskan pada tekanan vakum' },
      { id: 'opt4', html: 'Suhu titik beku campuran cairan dengan gas nitrogen pada tekanan 10 bar' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Bedakan tiga suhu kunci kebakaran: Flash Point (butuh percikan luar, nyala sesaat), Fire Point (butuh percikan luar, terbakar terus), dan Autoignition Temperature / AIT (menyala sendiri tanpa percikan luar).',
      steps: [
        'Cairan dengan Flash Point lebih rendah dari suhu ruang (misal bensin ~−43°C, aseton ~−20°C) jauh lebih berisiko terbakar saat ada percikan statis daripada solar (~52–70°C).'
      ],
      tip: 'Flash point = butuh sumber api luar; Autoignition temperature = menyala spontan tanpa sumber api luar.'
    }
  },
  {
    id: 'P4-22',
    category: 'Safety and Environment (SHE)',
    evalKey: 'SHE',
    courses: 'Keselamatan Proses Kimia, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Pada peralatan proses yang menangani fluida sangat korosif atau mudah berpolimerisasi/menyumbat, sering dipasang sebuah <strong>Rupture Disk</strong> (cakram pecah) secara seri tepat di bawah (sisi <em>inlet</em>) <em>Pressure Relief Valve</em> (PRV). Tujuan utama konfigurasi seri tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Mengisolasi dan melindungi pegas serta dudukan PRV dari fluida korosif/lengket selama operasi normal, sekaligus menutup kembali jalur lewat PRV setelah tekanan berlebih mereda' },
      { id: 'opt2', html: 'Menggandakan tekanan desain tangki menjadi dua kali lipat tanpa mengubah ketebalan dinding' },
      { id: 'opt3', html: 'Meningkatkan laju aliran normal produk melalui jalur buang PRV ke flare' },
      { id: 'opt4', html: 'Menjaga agar tekanan tangki selalu berada di bawah tekanan atmosfer (vakum)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Rupture disk adalah segel membran sekali pecah (non-reclosing), sedangkan PRV adalah katup pengaman yang dapat menutup kembali (reclosing).',
      steps: [
        'Rupture disk di hulu PRV mencegah kontak langsung fluida korosif/polimerisasi dengan bagian mekanis PRV.',
        'Jika tekanan melebihi set pressure, rupture disk pecah lalu PRV membuka membuang tekanan berlebih dan menutup lagi setelah tekanan aman (ruang antar keduanya dilengkapi pressure gauge/tell-tale indicator untuk mendeteksi kebocoran disk).'
      ],
      tip: 'Rupture Disk + PRV seri = proteksi korosi/fouling + kemampuan menutup ulang setelah relief!'
    }
  },
  {
    id: 'P4-23',
    category: 'Ilmu Dasar (Kimia, Fisika)',
    evalKey: 'Ilmu Dasar (Kimia, Fisika)',
    courses: 'Dasar Bioproses',
    stemHtml: '<p>Pada kurva pertumbuhan sel mikroorganisme di dalam bioreaktor <em>batch</em>, fase di mana sel telah beradaptasi penuh dengan media dan membelah pada laju pertumbuhan spesifik konstan serta maksimum (<em>μ = μ<sub>max</sub></em>) disebut ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Fase eksponensial (<em>exponential / log phase</em>)' },
      { id: 'opt2', html: 'Fase adaptasi (<em>lag phase</em>)' },
      { id: 'opt3', html: 'Fase stasioner (<em>stationary phase</em>)' },
      { id: 'opt4', html: 'Fase kematian (<em>death phase</em>)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Urutan 4 fase pertumbuhan mikroba batch: Lag (adaptasi, μ ≈ 0) → Eksponensial/Log (pembelahan tercepat, dX/dt = μ_max X) → Stasioner (nutrien habis/inhibitor menumpuk, laju tumbuh = laju mati) → Kematian.',
      steps: [
        'Selama fase eksponensial, plot ln(X) terhadap waktu t berbentuk garis lurus dengan kemiringan μ_max.'
      ],
      tip: 'Lag = adaptasi; Log/Eksponensial = tumbuh paling cepat (μ = μ_max); Stasioner = datar; Death = menurun.'
    }
  },
  {
    id: 'P4-24',
    category: 'Ilmu Dasar (Kimia, Fisika)',
    evalKey: 'Ilmu Dasar (Kimia, Fisika)',
    courses: 'Kimia Umum, Fisika Dasar, Termodinamika',
    stemHtml: '<p>Sebanyak 2 mol gas ideal berada di dalam silinder berpenghisap pada tekanan awal 2,0 atm dan volume 10 L. Gas kemudian diekspansikan secara <strong>isotermis</strong> (suhu dijaga konstan) hingga volumenya menjadi 40 L. Tekanan akhir gas di dalam silinder adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '0,5 atm' },
      { id: 'opt2', html: '8,0 atm' },
      { id: 'opt3', html: '1,0 atm' },
      { id: 'opt4', html: '0,25 atm' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Hukum Boyle untuk gas ideal pada jumlah mol dan suhu tetap: P₁ · V₁ = P₂ · V₂.',
      steps: [
        '2,0 atm × 10 L = P₂ × 40 L.',
        'P₂ = 20 / 40 = 0,5 atm.'
      ],
      tip: 'Isotermis (T konstan) → volume naik 4 kali lipat otomatis membuat tekanan turun menjadi 1/4 kali semula.'
    }
  },
  {
    id: 'P4-25',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah mesin proses dibeli seharga Rp 500.000.000 dengan perkiraan umur ekonomis 8 tahun dan nilai sisa (<em>salvage value</em>) sebesar Rp 100.000.000. Jika perusahaan menggunakan metode depresiasi garis lurus (<em>straight-line depreciation</em>), nilai buku (<em>book value</em>) mesin tersebut tepat pada akhir tahun ke-3 adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Rp 350.000.000' },
      { id: 'opt2', html: 'Rp 150.000.000' },
      { id: 'opt3', html: 'Rp 312.500.000' },
      { id: 'opt4', html: 'Rp 400.000.000' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Depresiasi tahunan garis lurus D = (V₀ − V_s) / n, dan Nilai Buku tahun ke-k adalah BV_k = V₀ − k · D.',
      steps: [
        'Depresiasi per tahun: D = (500.000.000 − 100.000.000) / 8 = 400.000.000 / 8 = Rp 50.000.000/tahun.',
        'Akumulasi depresiasi selama 3 tahun = 3 × 50.000.000 = Rp 150.000.000.',
        'Nilai buku akhir tahun ke-3 = 500.000.000 − 150.000.000 = Rp 350.000.000.'
      ],
      tip: 'Jangan lupa kurangkan Salvage Value terlebih dahulu saat menghitung beban depresiasi, lalu kurangkan akumulasi depresiasi dari harga awal V₀!'
    }
  },
  {
    id: 'P4-26',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Ketika kapasitas produksi sebuah pabrik kimia yang sudah terbangun dinaikkan dari 60% menjadi 95% dari kapasitas desainnya (tetap di bawah batas desain maksimum), bagaimana dampak terhadap <strong>biaya tetap per satuan produk</strong> dan <strong>titik impas</strong>?</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Biaya tetap per satuan produk menurun karena total biaya tetap (<em>fixed cost</em>) dibagi dengan jumlah unit produksi yang lebih besar' },
      { id: 'opt2', html: 'Biaya tetap per satuan produk meningkat sebanding dengan kenaikan kapasitas produksi' },
      { id: 'opt3', html: 'Total biaya variabel tahunan turun menjadi nol saat kapasitas mendekati 100%' },
      { id: 'opt4', html: 'Biaya tetap total melonjak dua kali lipat secara otomatis tanpa adanya investasi alat baru' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Biaya tetap tahunan (depresiasi, asuransi, pajak properti, gaji manajemen tetap) nilainya konstan tidak bergantung pada jumlah output, sehingga biaya tetap per kg produk = FC / Q semakin kecil ketika Q bertambah.',
      steps: [
        'Biaya produksi per kg = (FC / Q) + VC_per_kg.',
        'Meningkatkan utilisasi pabrik menurunkan komponen (FC / Q) sehingga margin keuntungan per unit naik (economies of utilization).'
      ],
      tip: 'Fixed cost total tetap; Fixed cost per unit turun jika produksi naik!'
    }
  },
  {
    id: 'P4-27',
    category: 'Isu Kontemporer',
    evalKey: 'Isu Kontemporer',
    courses: 'Isu Terkini & Keberlanjutan Industri Kimia',
    stemHtml: '<p>Metode analisis kuantitatif standar (ISO 14040) yang mengevaluasi seluruh dampak lingkungan suatu produk kimia mulai dari ekstraksi bahan baku di alam, proses manufaktur, distribusi, penggunaan oleh konsumen, hingga pembuangan atau daur ulang akhir (<em>cradle-to-grave</em>) dikenal sebagai ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Life Cycle Assessment</em> (LCA)' },
      { id: 'opt2', html: '<em>Hazard and Operability Study</em> (HAZOP)' },
      { id: 'opt3', html: '<em>Pinch Analysis</em> jaringan penukar panas' },
      { id: 'opt4', html: '<em>Discounted Cash Flow Rate of Return</em> (DCFROR)' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Life Cycle Assessment (LCA) mengkuantifikasi jejak karbon, konsumsi energi, asidifikasi, dan dampak lingkungan sepanjang siklus hidup penuh produk (cradle-to-grave atau cradle-to-cradle).',
      steps: [
        '4 tahapan resmi LCA menurut ISO 14040: (1) Goal & Scope Definition, (2) Life Cycle Inventory (LCI), (3) Life Cycle Impact Assessment (LCIA), (4) Interpretation.'
      ],
      tip: 'Cradle-to-grave evaluasi dampak lingkungan produk = Life Cycle Assessment (LCA).'
    }
  },
  {
    id: 'P4-28',
    category: 'Isu Kontemporer',
    evalKey: 'Isu Kontemporer',
    courses: 'Isu Terkini & Keberlanjutan Industri Kimia, Kimia Organik',
    stemHtml: '<p>Dalam industri bahan bakar nabati (bioenergi), proses kimia utama yang mereaksikan minyak nabati (trigliserida) dengan metanol menggunakan katalis basa/asam untuk menghasilkan <strong>Biodiesel</strong> (<em>Fatty Acid Methyl Ester</em> / FAME) dan produk samping gliserol disebut reaksi ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Transesterifikasi' },
      { id: 'opt2', html: 'Saponifikasi total' },
      { id: 'opt3', html: 'Hidrogenasi sempurna alkena' },
      { id: 'opt4', html: 'Pirolisis anaerobik tanpa pelarut' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Transesterifikasi menukar gugus alkoksi ester trigliserida (gliserol) dengan gugus metoksi dari metanol (alkoholisis) menghasilkan 3 mol metil ester asam lemak (FAME = Biodiesel) + 1 mol gliserol.',
      steps: [
        'Trigliserida + 3 CH₃OH ⇌ 3 FAME (Biodiesel) + Gliserol.',
        'Reaksi dijalankan dengan metanol berlebih (umumnya rasio molar 6:1) dan katalis NaOH/KOH atau metoksida.'
      ],
      tip: 'Biodiesel (FAME) = Transesterifikasi trigliserida + metanol (hasil samping = gliserol).'
    }
  },
  {
    id: 'P4-29',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Pada suatu proses sintesis kimia dengan aliran daur ulang (<em>recycle loop</em>), umpan segar mengandung sejumlah kecil gas inert (misal argon atau metana) yang tidak ikut bereaksi dan tidak dapat dipisahkan oleh unit pemisah utama. Alasan wajib dipasangnya aliran buangan sebagian (<em>purge stream</em>) pada jalur <em>recycle</em> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Mencegah akumulasi gas inert terus-menerus di dalam <em>loop</em> proses sehingga neraca massa kondisi tunak dapat tercapai tanpa menurunkan tekanan parsial reaktan' },
      { id: 'opt2', html: 'Membuang seluruh produk utama yang sudah terbentuk agar tidak masuk kembali ke alat pemisah' },
      { id: 'opt3', html: 'Menaikkan konsentrasi gas inert di dalam reaktor hingga mencapai 100% agar katalis lebih awet' },
      { id: 'opt4', html: 'Menghilangkan kebutuhan akan kompresor pada jalur umpan segar' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada kondisi tunak (steady-state), setiap bahan non-reaktif yang masuk ke sistem harus mempunyai jalur keluar. Tanpa purge, inert terakumulasi tanpa batas di dalam loop recycle.',
      steps: [
        'Neraca massa inert sistem keseluruhan pada steady-state: Inert masuk (di fresh feed) = Inert keluar (di purge stream).'
      ],
      tip: 'Aturan emas recycle dengan inert: Input inert di fresh feed = Output inert di purge!'
    }
  },
  {
    id: 'P4-30',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah rencana pabrik kimia membutuhkan <em>Total Capital Investment</em> (TCI) sebesar Rp 50 miliar dan diperkirakan menghasilkan laba tahunan sebelum pajak (<em>Profit Before Tax</em>) rata-rata sebesar Rp 12,5 miliar/tahun. Besarnya <em>Return on Investment</em> (ROI) sebelum pajak pabrik tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '25%' },
      { id: 'opt2', html: '40%' },
      { id: 'opt3', html: '12,5%' },
      { id: 'opt4', html: '4,0%' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Return on Investment (ROI) mengukur rasio keuntungan tahunan terhadap total modal investasi: ROI = (Profit Tahunan / TCI) × 100%.',
      steps: [
        'ROI sebelum pajak = (12,5 miliar / 50 miliar) × 100% = 0,25 × 100% = 25%.'
      ],
      tip: 'Jangan terbalik antara ROI (Profit / Modal = 25%) dengan Payback Period (Modal / Cash Flow = 4 tahun)!'
    }
  }
];
