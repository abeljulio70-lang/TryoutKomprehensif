window.PAKET_5 = [
  {
    id: 'P5-01',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Operasi Perpindahan Massa dan Panas (OPMP), PPK',
    stemHtml: '<p>Dalam perancangan menara absorpsi gas–cair untuk menangani gas yang bersifat korosif dan membutuhkan penurunan tekanan (<em>pressure drop</em>) gas serendah mungkin pada kolom berdiameter relatif kecil (&lt; 0,8 m), jenis kolom kontak yang paling disarankan adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Packed Column</em> (kolom isian keramik/plastik tahan korosi)' },
      { id: 'opt2', html: '<em>Bubble-Cap Tray Column</em> berpelat baja karbon' },
      { id: 'opt3', html: '<em>Sieve Tray Column</em> berdiameter sangat besar dengan banyak <em>downcomer</em>' },
      { id: 'opt4', html: '<em>Rotary Kiln</em> horizontal' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Packed column unggul untuk diameter kecil (< 0,8 m), fluida korosif (packing keramik/plastik murah), cairan berbusa, serta operasi vakum/low ΔP.',
      steps: [
        'Tray column sulit difabrikasi/dipelihara di diameter kecil dan menimbulkan pressure drop lebih besar per stage.',
        'Packing terstruktur atau acak dari keramik/PP/PTFE jauh lebih ekonomis untuk gas korosif serta memberikan ΔP rendah.'
      ],
      tip: 'Packed column = diameter kecil, korosif, low ΔP/vakum, berbusa; Tray column = diameter besar, banyak side-stream, ada padatan/fouling!'
    }
  },
  {
    id: 'P5-02',
    category: 'Prinsip Peralatan',
    evalKey: 'Prinsip Peralatan',
    courses: 'Kelompok Unit Operation, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Di bagian atas (<em>vapor outlet</em>) sebuah bejana pemisah uap–cair (<em>Flash Drum / Knock-out Drum</em>), sering dipasang bantalan kawat anyam (<em>Demister Pad / Wire Mesh Mist Eliminator</em>). Fungsi utama komponen tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Menangkap butiran tetesan cairan (<em>entrained liquid droplets</em>) yang terbawa aliran uap agar uap keluar lebih bersih dan tidak merusak kompresor di hilir' },
      { id: 'opt2', html: 'Meningkatkan laju penguapan cairan dengan memanaskan aliran uap keluar menggunakan listrik' },
      { id: 'opt3', html: 'Menghentikan seluruh aliran uap ketika tekanan drum mencapai tekanan operasi normal' },
      { id: 'opt4', html: 'Mengaduk fasa cair di dasar drum agar terbentuk emulsi stabil dengan uap' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Demister pad bekerja dengan mekanisme impaksi inersia dan koalesensi: tetesan cairan mikro menabrak kawat anyam, bergabung menjadi tetes besar, lalu jatuh kembali ke dasar drum karena gravitasi.',
      steps: [
        'Melindungi peralatan hilir (terutama impeler kompresor atau katalis reaktor gas) dari kerusakan akibat liquid carryover.'
      ],
      tip: 'Demister pad di puncak separator/evaporator = penangkap kabut/tetes cairan (entrainment) agar uap keluar kering!'
    }
  },
  {
    id: 'P5-03',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Perpindahan Panas (Perpan), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah penukar kalor (<em>heat exchanger</em>) aliran berlawanan arah (<em>counter-current</em>) harus memindahkan panas sebesar <em>Q</em> = 200 kW dengan koefisien perpindahan panas menyeluruh <em>U</em> = 500 W/(m<sup>2</sup>·K). Jika beda suhu pada kedua ujung alat masing-masing adalah Δ<em>T</em><sub>1</sub> = 80°C dan Δ<em>T</em><sub>2</sub> = 20°C (diketahui ln 4 ≈ 1,386), luas perpindahan panas <em>A</em> yang dibutuhkan adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '9,24 m<sup>2</sup>' },
      { id: 'opt2', html: '8,00 m<sup>2</sup>' },
      { id: 'opt3', html: '11,55 m<sup>2</sup>' },
      { id: 'opt4', html: '5,00 m<sup>2</sup>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan desain penukar kalor: Q = U · A · ΔT_LMTD, dengan ΔT_LMTD = (ΔT₁ − ΔT₂) / ln(ΔT₁ / ΔT₂).',
      steps: [
        'ΔT_LMTD = (80 − 20) / ln(80 / 20) = 60 / ln(4) = 60 / 1,3863 = 43,28°C (K).',
        'Samakan satuan Q = 200 kW = 200.000 W.',
        'A = Q / (U · ΔT_LMTD) = 200.000 / (500 × 43,28) = 400 / 43,28 = 9,24 m².'
      ],
      tip: 'Jangan memakai rata-rata aritmetika (80+20)/2 = 50°C karena akan menghasilkan angka jebakan 8,00 m² (under-design)!'
    }
  },
  {
    id: 'P5-04',
    category: 'Perancangan (Kuantitatif)',
    evalKey: 'Perancangan (Kuantitatif)',
    courses: 'Pemrosesan Partikulat, Proses Transfer (PT)',
    stemHtml: '<p>Dua jenis partikel bulat berbahan sama (densitas sama) mengendap bebas di dalam fluida cair pada rezim laminer (Hukum Stokes, <em>Re<sub>p</sub></em> &lt; 0,1). Jika diameter partikel B adalah <strong>2 kali</strong> diameter partikel A, maka kecepatan pengendapan terminal partikel B dibandingkan partikel A adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '4 kali lebih cepat' },
      { id: 'opt2', html: '2 kali lebih cepat' },
      { id: 'opt3', html: '8 kali lebih cepat' },
      { id: 'opt4', html: '1,41 kali lebih cepat' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan kecepatan terminal Hukum Stokes: v_t = g D_p² (ρ_p − ρ_f) / (18 μ), sehingga v_t berbanding lurus dengan kuadrat diameter partikel (D_p²).',
      steps: [
        'v_tB / v_tA = (D_B / D_A)² = 2² = 4 kali.'
      ],
      tip: 'Di rezim Stokes (laminar), v_t ∝ D_p²; di rezim Newton (turbulen), v_t ∝ D_p^(1/2).'
    }
  },
  {
    id: 'P5-05',
    category: 'Engineering Judgement (Kualitatif)',
    evalKey: 'Engineering Judgement',
    courses: 'Perpindahan Panas (Perpan), PPK',
    stemHtml: '<p>Dalam perancangan alat penukar kalor (<em>Heat Exchanger</em>), konfigurasi aliran berlawanan arah (<em>counter-current</em>) hampir selalu lebih diutamakan daripada aliran searah (<em>co-current</em>) untuk beban panas yang sama. Alasan termodinamika dan desain yang paling tepat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Counter-current</em> memberikan Δ<em>T<sub>LMTD</sub></em> lebih besar (butuh luas permukaan lebih kecil) dan memungkinkan suhu keluar fluida dingin melampaui suhu keluar fluida panas (<em>temperature cross</em>)' },
      { id: 'opt2', html: '<em>Counter-current</em> menurunkan koefisien perpindahan panas menyeluruh (<em>U</em>) hingga nol di ujung penukar kalor' },
      { id: 'opt3', html: '<em>Co-current</em> tidak dapat memindahkan panas jika beda suhu masuk kedua fluida di bawah 100°C' },
      { id: 'opt4', html: '<em>Counter-current</em> selalu memiliki panjang pipa dua kali lebih panjang untuk diameter shell yang sama' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada aliran berlawanan arah, gradien suhu sepanjang penukar kalor lebih merata sehingga ΔT_LMTD selalu ≥ co-current dan memungkinkan pemulihan panas lebih tinggi.',
      steps: [
        'Pada co-current, suhu keluar fluida dingin tidak pernah bisa melampaui suhu keluar fluida panas (terbatas oleh suhu kesetimbangan campuran).',
        'Pada counter-current, fluida dingin keluar berkontak dengan fluida panas masuk yang bersuhu tertinggi sehingga bisa dipanaskan lebih tinggi (temperature cross).'
      ],
      tip: 'Counter-current menang di dua hal: ΔT_LMTD lebih besar (alat lebih kecil/murah) + bisa temperature cross!'
    }
  },
  {
    id: 'P5-06',
    category: 'Engineering Judgement (Kualitatif)',
    evalKey: 'Perancangan',
    courses: 'Operasi Pemisahan Bertingkat (OPB), Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Untuk memisahkan campuran fraksi berat minyak bumi atau senyawa organik bertitik didih tinggi (&gt; 300°C pada 1 atm) yang mudah mengalami perengkahan termal (<em>thermal cracking</em>) atau degradasi pada suhu tinggi, strategi operasi kolom distilasi yang paling tepat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Mengoperasikan kolom distilasi pada kondisi <strong>vakum</strong> (tekanan di bawah 1 atm) agar titik didih campuran turun jauh di bawah suhu degradasinya' },
      { id: 'opt2', html: 'Menaikkan tekanan operasi kolom menjadi 20 bar agar komponen berat mendidih pada suhu lebih rendah' },
      { id: 'opt3', html: 'Mengganti kolom distilasi dengan tangki pengaduk terbuka pada suhu 450°C' },
      { id: 'opt4', html: 'Menambahkan gas oksigen murni ke dasar reboiler untuk mencegah reaksi dekomposisi' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Menurunkan tekanan sistem menurunkan titik didih seluruh komponen karena cairan mendidih saat tekanan uapnya menyamai tekanan kolom.',
      steps: [
        'Pada distilasi vakum (misal 20–100 mmHg), komponen dengan titik didih normal > 350°C dapat diuapkan pada suhu aman di bawah ambang dekomposisi termal.',
        'Tambahan keuntungan: volatilitas relatif sering kali meningkat pada tekanan lebih rendah.'
      ],
      tip: 'Bahan sensitif panas / titik didih sangat tinggi → Distilasi Vakum (tekanan turun → titik didih turun).'
    }
  },
  {
    id: 'P5-07',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK), Kimia Umum',
    stemHtml: '<p>Reaksi sintesis amonia berjalan mengikuti persamaan stoikiometri:</p><p class="chem-eq">N<sub>2</sub> + 3 H<sub>2</sub> → 2 NH<sub>3</sub></p><p>Sebanyak 4 mol N<sub>2</sub> dan 9 mol H<sub>2</sub> dimasukkan ke dalam reaktor. Jika konversi <strong>reaktan pembatas</strong> (<em>limiting reactant</em>) mencapai 50%, jumlah mol NH<sub>3</sub> yang terbentuk adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '3,0 mol' },
      { id: 'opt2', html: '4,0 mol' },
      { id: 'opt3', html: '4,5 mol' },
      { id: 'opt4', html: '6,0 mol' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Reaktan pembatas ditentukan dengan membagi mol awal masing-masing reaktan dengan koefisien stoikiometrinya; nilai terkecil adalah reaktan pembatas.',
      steps: [
        'Uji rasio: N₂ = 4 / 1 = 4; H₂ = 9 / 3 = 3 ⇒ H₂ adalah reaktan pembatas (N₂ berlebih).',
        'H₂ yang bereaksi = 50% × 9 mol = 4,5 mol.',
        'NH₃ terbentuk = (2 / 3) × 4,5 mol = 3,0 mol.'
      ],
      tip: 'Jangan lupa membagi mol awal dengan koefisien reaksi sebelum menentukan reaktan pembatas!'
    }
  },
  {
    id: 'P5-08',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Massa',
    courses: 'Azas Teknik Kimia (ATK)',
    stemHtml: '<p>Sebanyak 1.000 kg larutan garam berair dengan kadar garam 30% berat didinginkan di dalam kristaliser hingga terbentuk kristal garam murni anhidrat dan larutan induk (<em>mother liquor</em>) jenuh berkadar garam 20% berat. Jika tidak ada air yang menguap, massa kristal garam murni yang dihasilkan adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '125 kg' },
      { id: 'opt2', html: '100 kg' },
      { id: 'opt3', html: '175 kg' },
      { id: 'opt4', html: '250 kg' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Air tidak menguap dan kristal bersifat anhidrat (bebas air), sehingga seluruh 700 kg air umpan keluar di mother liquor (sebagai 80% massanya).',
      steps: [
        'Dalam umpan 1.000 kg: Garam = 300 kg; Air = 700 kg.',
        'Karena mother liquor berkadar 20% garam dan 80% air, massa total mother liquor M = 700 / 0,80 = 875 kg.',
        'Garam yang tetap terlarut di mother liquor = 20% × 875 = 175 kg.',
        'Massa kristal anhidrat C = 300 − 175 = 125 kg (atau C = 1.000 − 875 = 125 kg).'
      ],
      tip: 'Pada kristalisasi tanpa penguapan, pakai AIR sebagai tie-component untuk langsung menemukan massa mother liquor!'
    }
  },
  {
    id: 'P5-09',
    category: 'Neraca Massa & Panas',
    evalKey: 'Neraca Panas',
    courses: 'Azas Teknik Kimia (ATK), Termodinamika',
    stemHtml: '<p>Diketahui data entalpi pembentukan standar (Δ<em>H°<sub>f</sub></em>) pada 25°C untuk CO<sub>(g)</sub> = −110,5 kJ/mol dan CO<sub>2(g)</sub> = −393,5 kJ/mol. Besarnya entalpi reaksi standar (Δ<em>H°<sub>rxn</sub></em>) untuk oksidasi karbon monoksida:</p><p class="chem-eq">CO<sub>(g)</sub> + ½ O<sub>2(g)</sub> → CO<sub>2(g)</sub></p><p>adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '−283,0 kJ/mol' },
      { id: 'opt2', html: '−504,0 kJ/mol' },
      { id: 'opt3', html: '+283,0 kJ/mol' },
      { id: 'opt4', html: '+504,0 kJ/mol' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Hukum Hess dari entalpi pembentukan standar: ΔH°_rxn = Σ ν_produk ΔH°_f(produk) − Σ ν_reaktan ΔH°_f(reaktan), dengan ΔH°_f unsur bebas (O₂) = 0.',
      steps: [
        'ΔH°_rxn = ΔH°_f(CO₂) − [ΔH°_f(CO) + ½ ΔH°_f(O₂)].',
        'ΔH°_rxn = (−393,5) − (−110,5 + 0) = −393,5 + 110,5 = −283,0 kJ/mol (eksotermis).'
      ],
      tip: 'Selalu hitung Produk MINUS Reaktan untuk ΔH°_f, dan perhatikan tanda minus ganda!'
    }
  },
  {
    id: 'P5-10',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Termodinamika, Kimia Umum',
    stemHtml: '<p>Unsur Argon (Ar) dan Helium (He) merupakan gas mulia monoatomik. Jika dianggap berperilaku sebagai gas ideal, nilai rasio kapasitas panas (<em>γ = C<sub>p</sub> / C<sub>v</sub></em>) untuk gas Argon adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '1,67 (5/3)' },
      { id: 'opt2', html: '1,40 (7/5)' },
      { id: 'opt3', html: '1,30' },
      { id: 'opt4', html: '1,00' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Menurut teori kinetik gas ideal, gas monoatomik hanya memiliki 3 derajat kebebasan translasi sehingga C_v = (3/2) R dan C_p = C_v + R = (5/2) R.',
      steps: [
        'γ = C_p / C_v = (5/2 R) / (3/2 R) = 5 / 3 = 1,667 ≈ 1,67.',
        '(Sebagai pembanding: gas diatomik seperti N₂/O₂/udara memiliki γ ≈ 7/5 = 1,40).'
      ],
      tip: 'Hafalkan cepat: Gas monoatomik (Ar, He) γ = 1,67; Gas diatomik (N₂, O₂, udara) γ = 1,40.'
    }
  },
  {
    id: 'P5-11',
    category: 'Sifat Bahan',
    evalKey: 'Sifat Bahan',
    courses: 'Operasi Pemisahan Bertingkat (OPB), Termodinamika',
    stemHtml: '<p>Dalam evaluasi kemudahan pemisahan campuran biner A–B menggunakan distilasi, besaran <strong>volatilitas relatif</strong> (<em>α<sub>AB</sub> = (y<sub>A</sub>/x<sub>A</sub>) / (y<sub>B</sub>/x<sub>B</sub>)</em>) sering digunakan. Apabila diketahui nilai <em>α<sub>AB</sub></em> = 1,00 pada suatu komposisi, arti fisis kondisi tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Komposisi uap dan cairan identik (<em>y<sub>A</sub> = x<sub>A</sub></em>, titik azeotrop) sehingga campuran tidak dapat dipisahkan lagi dengan distilasi sederhana' },
      { id: 'opt2', html: 'Komponen A sangat mudah dipisahkan sempurna dari B hanya dalam satu <em>stage</em> kesetimbangan' },
      { id: 'opt3', html: 'Komponen A tidak dapat menguap sama sekali pada suhu berapa pun' },
      { id: 'opt4', html: 'Reflux ratio minimum yang diperlukan bernilai nol' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Volatilitas relatif α_AB mengukur rasio kecenderungan menguap komponen lebih ringan (A) dibanding komponen lebih berat (B).',
      steps: [
        'Pada α_AB = 1, (y_A / x_A) = (y_B / x_B) ⇒ karena x_A + x_B = 1 dan y_A + y_B = 1, berakibat y_A = x_A.',
        'Artinya kurva kesetimbangan memotong garis diagonal y = x (azeotrop) sehingga pemisahan secara distilasi konvensional berhenti.'
      ],
      tip: 'Makin jauh α dari 1 (α >> 1), makin mudah dipisahkan; jika α = 1, terjadi azeotrop!'
    }
  },
  {
    id: 'P5-12',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Operasi Perpindahan Massa dan Panas (OPMP)',
    stemHtml: '<p>Sebuah lapisan tipis etanol cair (<em>ρ</em> = 0,79 g/cm<sup>3</sup>; BM = 46 g/mol) setebal 1 mm (= 0,1 cm) melapisi pelat datar berukuran panjang 20 cm dan lebar 10 cm. Lapisan tersebut dialiri udara sehingga etanol menguap ke aliran udara dengan fluks transfer massa rata-rata konstan <em>N<sub>A</sub></em> = 1,0 × 10<sup>−6</sup> gmol/(cm<sup>2</sup>·s). Waktu yang dibutuhkan agar seluruh etanol menguap habis adalah sekitar ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '28,6 menit' },
      { id: 'opt2', html: '14,3 menit' },
      { id: 'opt3', html: '57,2 menit' },
      { id: 'opt4', html: '5,7 menit' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Waktu pengeringan habis = Total mol etanol awal / (Fluks transfer massa N_A × Luas permukaan penguapan A).',
      steps: [
        'Luas permukaan A = 20 cm × 10 cm = 200 cm².',
        'Volume etanol awal V = A × tebal = 200 cm² × 0,1 cm = 20 cm³.',
        'Massa etanol = 20 cm³ × 0,79 g/cm³ = 15,8 g ⇒ Mol etanol n = 15,8 / 46 = 0,34348 gmol.',
        'Laju penguapan = N_A × A = (1,0 × 10⁻⁶) × 200 = 2,0 × 10⁻⁴ gmol/s.',
        'Waktu t = 0,34348 / (2,0 × 10⁻⁴) = 1.717,4 detik = 1.717,4 / 60 = 28,6 menit.'
      ],
      tip: 'Perhatikan tebal 1 mm = 0,1 cm sehingga seluruh satuan (cm, g, gmol, s) seragam tanpa konversi berbelit!'
    }
  },
  {
    id: 'P5-13',
    category: 'Proses Transfer',
    evalKey: 'Proses Transfer',
    courses: 'Perpindahan Panas (Perpan), Proses Transfer (PT)',
    stemHtml: '<p>Konsep <strong>jari-jari kritis insulasi</strong> (<em>critical radius of insulation</em>) pada pipa silinder dinyatakan sebagai <em>r<sub>c</sub> = k / h</em> (dengan <em>k</em> konduktivitas termal bahan insulasi dan <em>h</em> koefisien konveksi udara luar). Apabila pipa berjari-jari luar <em>r<sub>o</sub></em> lebih kecil daripada <em>r<sub>c</sub></em> (<em>r<sub>o</sub> &lt; r<sub>c</sub></em>) kemudian dibungkus lapisan tipis insulasi, fenomena yang terjadi adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Laju kehilangan panas dari pipa justru <strong>meningkat</strong> sampai jari-jari luar insulasi mencapai <em>r<sub>c</sub></em> karena peningkatan luas permukaan konveksi lebih dominan daripada tambahan tahanan konduksi' },
      { id: 'opt2', html: 'Laju kehilangan panas langsung turun drastis hingga mendekati nol meskipun ketebalan insulasi baru beberapa milimeter' },
      { id: 'opt3', html: 'Konduktivitas termal bahan insulasi otomatis menurun menjadi nol' },
      { id: 'opt4', html: 'Suhu permukaan luar insulasi menjadi lebih tinggi daripada suhu fluida panas di dalam pipa' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Pada geometri silinder, menambah insulasi memang menambah tahanan konduksi ln(r/r_o)/(2πkL), tetapi sekaligus memperbesar luas luar sehingga menurunkan tahanan konveksi 1/(2πrhL).',
      steps: [
        'Tahanan termal total R_tot(r) mencapai nilai MINIMUM (laju lepas panas MAKSIMUM) tepat saat r = r_c = k/h.',
        'Oleh karena itu, selama r < r_c, menambah ketebalan insulasi justru menaikkan heat loss (sering dimanfaatkan untuk mendinginkan kabel listrik, bukan untuk menahan panas pipa besar).'
      ],
      tip: 'Ingat r_c = k/h (silinder) atau 2k/h (bola): di bawah r_c, menambah insulasi malah mempercepat kehilangan panas!'
    }
  },
  {
    id: 'P5-14',
    category: 'Termodinamika',
    evalKey: 'Termodinamika',
    courses: 'Termodinamika',
    stemHtml: '<p>Suatu gas ideal dengan rasio kapasitas panas konstan (<em>γ = C<sub>p</sub> / C<sub>v</sub></em>) diekspansikan secara <strong>adiabatik reversibel (isentropik)</strong> dari kondisi (<em>P</em><sub>1</sub>, <em>T</em><sub>1</sub>) ke tekanan lebih rendah <em>P</em><sub>2</sub>. Hubungan yang tepat untuk memprediksi suhu akhir gas <em>T</em><sub>2</sub> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<span class="frac"><span class="num"><em>T</em><sub>2</sub></span><span class="den"><em>T</em><sub>1</sub></span></span> = <span class="paren">(</span><span class="frac"><span class="num"><em>P</em><sub>2</sub></span><span class="den"><em>P</em><sub>1</sub></span></span><span class="paren">)</span><sup>(<em>γ</em> − 1)/<em>γ</em></sup>' },
      { id: 'opt2', html: '<span class="frac"><span class="num"><em>T</em><sub>2</sub></span><span class="den"><em>T</em><sub>1</sub></span></span> = <span class="paren">(</span><span class="frac"><span class="num"><em>P</em><sub>2</sub></span><span class="den"><em>P</em><sub>1</sub></span></span><span class="paren">)</span><sup><em>γ</em>/(<em>γ</em> − 1)</sup>' },
      { id: 'opt3', html: '<span class="frac"><span class="num"><em>T</em><sub>2</sub></span><span class="den"><em>T</em><sub>1</sub></span></span> = <span class="paren">(</span><span class="frac"><span class="num"><em>P</em><sub>1</sub></span><span class="den"><em>P</em><sub>2</sub></span></span><span class="paren">)</span><sup>(<em>γ</em> − 1)/<em>γ</em></sup>' },
      { id: 'opt4', html: '<span class="frac"><span class="num"><em>T</em><sub>2</sub></span><span class="den"><em>T</em><sub>1</sub></span></span> = <span class="frac"><span class="num"><em>P</em><sub>2</sub></span><span class="den"><em>P</em><sub>1</sub></span></span>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Untuk proses isentropik gas ideal (P V^γ = konstan dan PV = nRT), substitusi V = nRT/P menghasilkan T₂/T₁ = (P₂/P₁)^((γ−1)/γ).',
      steps: [
        'P · (T / P)^γ = konstan ⇒ T^γ · P^(1−γ) = konstan.',
        'T₂ / T₁ = (P₂ / P₁)^((γ − 1)/γ). Karena saat ekspansi P₂ < P₁ dan (γ−1)/γ > 0, maka T₂ < T₁ (gas menjadi lebih dingin).'
      ],
      tip: 'Cek fisis cepat: untuk udara γ = 1,4 ⇒ pangkat = 0,4/1,4 = 0,286 < 1. Saat kompresi (P₂ > P₁), T₂ harus lebih tinggi dari T₁!'
    }
  },
  {
    id: 'P5-15',
    category: 'Termodinamika',
    evalKey: 'Termodinamika',
    courses: 'Termodinamika',
    stemHtml: '<p>Dalam termodinamika larutan dan kesetimbangan fasa, besaran <strong>fugasitas</strong> (<em>fugacity, f</em>) sering disebut sebagai "tekanan efektif" atau pengganti tekanan pada gas nyata. Pernyataan yang benar mengenai fugasitas dan koefisien fugasitas (<em>φ = f / P</em>) adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Untuk gas ideal, nilai koefisien fugasitas tepat sama dengan satu (<em>φ</em> = 1, sehingga <em>f = P</em>), dan dua fasa berada dalam kesetimbangan termodinamika apabila fugasitas tiap komponen di kedua fasa bernilai sama' },
      { id: 'opt2', html: 'Untuk gas ideal, nilai fugasitas selalu bernilai nol pada tekanan dan suhu berapa pun' },
      { id: 'opt3', html: 'Fugasitas memiliki satuan Kelvin per mol dan nilainya bisa negatif pada suhu tinggi' },
      { id: 'opt4', html: 'Pada kesetimbangan uap–cair, fugasitas komponen di fasa uap selalu harus dua kali lebih besar daripada di fasa cair' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Fugasitas didefinisikan dari potensial kimia: dG = RT d(ln f) pada T tetap, dengan syarat batas lim_{P→0} (f / P) = 1.',
      steps: [
        'Pada gas ideal, potensial kimia mengikuti tekanan persis sehingga f = P (φ = 1).',
        'Syarat kesetimbangan antar fasa (μ_i^α = μ_i^β) setara langsung dengan kesamaan fugasitas: f_i^α = f_i^β.'
      ],
      tip: 'Ingat dua sifat kunci fugasitas: (1) Gas ideal: f = P (φ = 1), (2) Kesetimbangan fasa: f_i^L = f_i^V.'
    }
  },
  {
    id: 'P5-16',
    category: 'Dalpros (Kuantitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses',
    stemHtml: '<p>Suatu proses industri memiliki fungsi transfer orde satu dengan waktu tunda transportasi (<em>dead time</em> / <em>time delay</em>, <em>θ</em>): <em>G<sub>p</sub></em>(<em>s</em>) = <em>K<sub>p</sub> e<sup>−θs</sup></em> / (<em>τs</em> + 1). Apabila nilai <em>dead time θ</em> bertambah besar (misal sensor dipindah makin jauh di hilir), dampak langsungnya terhadap kinerja sistem kendali <em>feedback</em> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Mengurangi <em>phase margin</em> sehingga sistem menjadi jauh lebih mudah berosilasi dan menurunkan batas penguatan proporsional maksimum (<em>K<sub>c,max</sub></em>) agar stabil' },
      { id: 'opt2', html: 'Meningkatkan kestabilan sistem dan memungkinkan pengendali memakai nilai <em>K<sub>c</sub></em> jauh lebih besar tanpa osilasi' },
      { id: 'opt3', html: 'Menghilangkan seluruh <em>steady-state offset</em> meskipun pengendali hanya menggunakan mode Proporsional (P)' },
      { id: 'opt4', html: 'Tidak memengaruhi sudut fase (<em>phase angle</em>) maupun batas kestabilan sistem pada frekuensi mana pun' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Elemen dead time e^(−θs) memiliki magnitude |e^(−jωθ)| = 1 tetapi menyumbang pergeseran sudut fase negatif sebesar −ωθ radian yang terus bertambah terhadap frekuensi.',
      steps: [
        'Pergeseran fase negatif tambahan membuat kurva sudut fase lebih cepat menyentuh −180° pada frekuensi crossover yang lebih rendah.',
        'Akibatnya phase margin & gain margin menyusut dan K_c,max turun drastis (dead time adalah musuh utama pengendalian feedback).'
      ],
      tip: 'Dead time membesar → phase lag bertambah → K_c maksimum agar stabil makin KECIL!'
    }
  },
  {
    id: 'P5-17',
    category: 'Dalpros (Kualitatif)',
    evalKey: 'Pengendalian Proses',
    courses: 'Pengendalian Proses, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Pada sebuah bejana pemisah cairan dengan laju alir umpan masuk berfluktuasi, dipasang sistem kendali level cairan menggunakan pelampung/transmitter level yang mengatur bukaan katup kontrol pada pipa aliran keluar dasar tangki. Dalam terminologi pengendalian proses, pasangan <strong>Controlled Variable (CV)</strong> dan <strong>Manipulated Variable (MV)</strong> yang tepat adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'CV = Level cairan di dalam tangki; MV = Laju alir keluar cairan melalui katup kontrol' },
      { id: 'opt2', html: 'CV = Laju alir keluar melalui katup; MV = Laju alir umpan masuk yang berfluktuasi' },
      { id: 'opt3', html: 'CV = Suhu udara lingkungan; MV = Tekanan uap di puncak tangki' },
      { id: 'opt4', html: 'CV = Bukaan katup kontrol; MV = Tinggi level cairan di dalam tangki' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'CV (Controlled Variable) adalah besaran proses yang ingin dijaga konstan pada setpoint; MV (Manipulated Variable) adalah variabel yang diubah-ubah oleh aktuator/katup kendali; Disturbance (DV) adalah gangguan bebas dari luar.',
      steps: [
        'Tujuan kontrol: menjaga Level tangki (CV).',
        'Variabel yang dimanipulasi katup: laju alir keluar cairan (MV).',
        'Variabel gangguan tak terkendali: fluktuasi aliran umpan masuk (Disturbance).'
      ],
      tip: 'Bedakan cepat: CV = yang diukur & ingin dipertahankan; MV = yang diputar katupnya; DV = gangguan luar.'
    }
  },
  {
    id: 'P5-18',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Dalam analisis reaksi katalitik heterogen pada pelet katalis berpori, nilai <strong>Modulus Thiele</strong> (<em>φ</em>) menunjukkan perbandingan antara laju reaksi intrinsik di permukaan pori terhadap laju difusi pori internal. Jika nilai Modulus Thiele sangat besar (<em>φ</em> ≫ 1), maka kondisi yang terjadi adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Difusi pori internal mengontrol laju reaksi (<em>strong pore diffusion resistance</em>), sehingga faktor efektivitas katalis (<em>η</em>) sangat kecil (<em>η ≈ 1/φ</em>) dan bagian inti pelet kurang terpakai' },
      { id: 'opt2', html: 'Reaksi permukaan intrinsik mengontrol sepenuhnya sehingga konsentrasi reaktan seragam di seluruh bagian dalam pelet (<em>η</em> ≈ 1)' },
      { id: 'opt3', html: 'Faktor efektivitas katalis menjadi lebih besar dari 10 pada kondisi isotermis' },
      { id: 'opt4', html: 'Memperkecil ukuran diameter pelet katalis tidak akan meningkatkan laju reaksi tampak per gram katalis' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Modulus Thiele φ = L √(k/D_eff) membandingkan kecepatan reaksi terhadap kecepatan difusi dalam pori.',
      steps: [
        'Jika φ << 1: difusi jauh lebih cepat daripada reaksi → seluruh permukaan pori dalam menerima konsentrasi reaktan penuh → η ≈ 1 (reaksi mengontrol).',
        'Jika φ >> 1: reaksi terlalu cepat dibanding difusi → reaktan habis di kulit luar pelet sebelum mencapai inti → difusi internal mengontrol, η ≈ 1/φ (atau 3/φ untuk bola) << 1.'
      ],
      tip: 'Thiele φ kecil → Reaksi mengontrol (η ≈ 1); Thiele φ besar → Difusi pori mengontrol (η kecil, solusinya perkecil ukuran pelet).'
    }
  },
  {
    id: 'P5-19',
    category: 'Kinetika dan Teknik Reaksi Kimia',
    evalKey: 'Kinetika',
    courses: 'Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Untuk reaksi fase cair berorde positif (misal orde satu <em>A → B</em>) dengan total volume reaktor <em>V<sub>total</sub></em> dan laju alir umpan yang sama, perbandingan konversi akhir yang dicapai antara sistem <strong>2 buah CSTR berukuran sama disusun seri</strong> (masing-masing ½ <em>V<sub>total</sub></em>) dibandingkan dengan <strong>1 buah CSTR tunggal</strong> bervolume <em>V<sub>total</sub></em> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '2 buah CSTR seri menghasilkan konversi lebih tinggi daripada 1 buah CSTR tunggal bervolume total sama' },
      { id: 'opt2', html: '1 buah CSTR tunggal selalu menghasilkan konversi lebih tinggi daripada 2 buah CSTR seri' },
      { id: 'opt3', html: 'Keduanya menghasilkan konversi yang persis sama persis karena total waktu tinggalnya sama' },
      { id: 'opt4', html: '2 buah CSTR seri menghasilkan konversi lebih rendah karena ada dua kali pencampuran' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Untuk reaksi berorde > 0, menyusun N buah CSTR secara seri mendekatkan perilaku distribusi waktu tinggal menuju PFR.',
      steps: [
        'Pada CSTR pertama, konsentrasi reaktan lebih tinggi daripada CSTR tunggal bervolume total sama sehingga laju reaksi di tahap awal lebih cepat.',
        'Secara matematis untuk orde-1: 1 − X_N = 1 / (1 + τ k / N)^N. Makin besar N (dengan τ_total tetap), makin kecil (1 − X_N) sehingga konversi X_N makin mendekati PFR (e^(−τk)).'
      ],
      tip: 'Untuk orde > 0 dengan total volume sama: 1 CSTR < 2 CSTR seri < N CSTR seri < PFR!'
    }
  },
  {
    id: 'P5-20',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Matematika, Matematika Teknik Kimia (MTK)',
    stemHtml: '<p>Penyelesaian eksak dari persamaan diferensial biasa orde satu berikut dengan kondisi awal <em>y</em>(0) = 10:</p><p class="math-block"><span class="frac"><span class="num"><em>dy</em></span><span class="den"><em>dt</em></span></span> + 2<em>y</em> = 0</p><p>adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>y</em>(<em>t</em>) = 10 <em>e</em><sup>−2<em>t</em></sup>' },
      { id: 'opt2', html: '<em>y</em>(<em>t</em>) = 10 <em>e</em><sup>2<em>t</em></sup>' },
      { id: 'opt3', html: '<em>y</em>(<em>t</em>) = 10 − 2<em>t</em>' },
      { id: 'opt4', html: '<em>y</em>(<em>t</em>) = 5 <em>e</em><sup>−2<em>t</em></sup> + 5' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Persamaan diferensial variabel terpisah: dy/y = −2 dt.',
      steps: [
        'Integrasikan kedua ruas: ln(y) = −2t + C ⇒ y(t) = A e^(−2t).',
        'Terapkan syarat awal y(0) = 10 ⇒ 10 = A e⁰ ⇒ A = 10.',
        'Maka solusi eksak adalah y(t) = 10 e^(−2t).'
      ],
      tip: 'Selalu cek dua hal: y(0) harus sama dengan 10, dan dy/dt + 2y harus nol saat disubstitusi!'
    }
  },
  {
    id: 'P5-21',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Matematika Teknik Kimia (MTK), Teknik Reaksi Kimia (TRK)',
    stemHtml: '<p>Dari data eksperimen kinetika reaksi diperoleh nilai konstanta laju reaksi (<em>k</em>) pada berbagai suhu mutlak (<em>T</em>, Kelvin). Apabila mengikuti persamaan Arrhenius <em>k = A e<sup>−E<sub>a</sub>/(RT)</sup></em>, maka untuk menentukan energi aktivasi <em>E<sub>a</sub></em> secara grafis melalui regresi linier, sumbu plot dan kemiringan (<em>slope</em>) garis lurus yang dihasilkan berturut-turut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Plot ln <em>k</em> terhadap 1/<em>T</em> dengan kemiringan garis (<em>slope</em>) = −<em>E<sub>a</sub> / R</em>' },
      { id: 'opt2', html: 'Plot <em>k</em> terhadap <em>T</em> dengan kemiringan garis = −<em>E<sub>a</sub> / R</em>' },
      { id: 'opt3', html: 'Plot ln <em>k</em> terhadap ln <em>T</em> dengan kemiringan garis = <em>E<sub>a</sub> · R</em>' },
      { id: 'opt4', html: 'Plot 1/<em>k</em> terhadap 1/<em>T</em> dengan kemiringan garis = −<em>E<sub>a</sub> / R</em>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Mengambil logaritma natural pada kedua ruas persamaan Arrhenius menghasilkan bentuk garis lurus Y = m X + c.',
      steps: [
        'ln k = ln A − (E_a / R) · (1 / T).',
        'Dengan memplot Y = ln k pada sumbu vertikal dan X = 1/T pada sumbu horizontal, diperoleh garis lurus berslope m = −E_a / R dan intersep ln A.'
      ],
      tip: 'Plot Arrhenius = ln k vs 1/T (slope negatif = −E_a/R).'
    }
  },
  {
    id: 'P5-22',
    category: 'Safety and Environment (SHE)',
    evalKey: 'SHE',
    courses: 'Keselamatan Proses Kimia',
    stemHtml: '<p>Pada simbol belah ketupat standar identifikasi bahaya bahan kimia <strong>NFPA 704</strong> (<em>NFPA Fire Diamond</em>), suatu bahan kimia diberi angka <strong>4 pada kuadran merah (atas)</strong> dan angka <strong>4 pada kuadran biru (kiri)</strong>. Arti dari kombinasi kode bahaya tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Tingkat bahaya kebakaran paling ekstrem (mudah menguap dan menyala di suhu ruang / <em>flash point</em> &lt; 22,8°C) dan tingkat bahaya kesehatan paling ekstrem (paparan singkat dapat menyebabkan kematian)' },
      { id: 'opt2', html: 'Bahan sepenuhnya stabil tidak mudah terbakar dan sama sekali tidak beracun bagi kesehatan manusia' },
      { id: 'opt3', html: 'Bahan bersifat radioaktif lemah dan bereaksi hebat hanya apabila dicampur dengan gas nitrogen' },
      { id: 'opt4', html: 'Kuadran merah menunjukkan bahaya kesehatan ringan dan kuadran biru menunjukkan titik didih di atas 200°C' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Diagram NFPA 704 menggunakan skala 0 (aman) hingga 4 (paling berbahaya): Biru (Kiri) = Kesehatan, Merah (Atas) = Kebakaran/Flammability, Kuning (Kanan) = Instabilitas/Reaktivitas, Putih (Bawah) = Bahaya Khusus (W/OX).',
      steps: [
        'Angka 4 di Merah = sangat mudah terbakar (Flash Point < 22,8°C dan Boiling Point < 37,8°C).',
        'Angka 4 di Biru = bahaya kesehatan mematikan bahkan pada paparan singkat.'
      ],
      tip: 'Ingat posisi NFPA 704 searah jarum jam dari atas: Merah (Api) – Kuning (Reaktif) – Putih (Khusus) – Biru (Kesehatan).'
    }
  },
  {
    id: 'P5-23',
    category: 'Safety and Environment (SHE)',
    evalKey: 'SHE',
    courses: 'Keselamatan Proses Kimia, Pengendalian Proses',
    stemHtml: '<p>Dalam kajian analisis lapisan proteksi (<em>Layer of Protection Analysis</em> / LOPA) pada pabrik kimia modern, <em>Safety Instrumented System</em> (SIS) wajib dirancang <strong>independen</strong> dan terpisah secara fisik (sensor, pengolah logika, serta katup penghenti darurat sendiri) dari <em>Basic Process Control System</em> (BPCS). Alasan utama pemisahan tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Mencegah kegagalan penyebab tunggal (<em>common-cause failure</em>) sehingga kegagalan sensor/katup pengendali proses normal tidak ikut melumpuhkan sistem pengaman darurat' },
      { id: 'opt2', html: 'Menghemat biaya pemasangan kabel dengan memakai satu sensor suhu yang sama untuk dua fungsi sekaligus' },
      { id: 'opt3', html: 'Membuat katup darurat SIS terus membuka dan menutup setiap detik selama operasi normal' },
      { id: 'opt4', html: 'Menghilangkan kebutuhan terhadap Relief Valve mekanis pada seluruh bejana bertekanan tinggi' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Agar sebuah Lapisan Proteksi Independen (IPL) layak dihitung dalam reduksi risiko LOPA, lapisan tersebut harus independen dari penyebab awal (initiating event) maupun IPL lainnya.',
      steps: [
        'Jika SIS berbagi sensor atau katup yang sama dengan BPCS, ketika sensor macet atau katup rusak (penyebab kejadian awal), SIS akan gagal pada saat yang bersamaan (common-cause failure).'
      ],
      tip: 'Syarat mutlak IPL di LOPA: Spesifik, Independen, Dapat Diandalkan, dan Dapat Diaudit (terpisah dari BPCS).'
    }
  },
  {
    id: 'P5-24',
    category: 'Ilmu Dasar (Kimia, Fisika)',
    evalKey: 'Ilmu Dasar (Kimia, Fisika)',
    courses: 'Kimia Analisis dan Instrumentasi (KAI)',
    stemHtml: '<p>Suatu larutan zat warna diukur absorbansinya dengan spektrofotometer UV-Vis pada panjang gelombang maksimum di dalam kuvet standar (tebal kuvet 1 cm) dan terbaca nilai absorbansi <em>A</em> = 0,60. Apabila 10 mL larutan tersebut diencerkan dengan pelarut murni hingga volume totalnya menjadi 30 mL lalu diukur kembali dalam kuvet yang sama, maka menurut Hukum Lambert–Beer nilai absorbansi yang terbaca adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '0,20' },
      { id: 'opt2', html: '0,30' },
      { id: 'opt3', html: '1,80' },
      { id: 'opt4', html: '0,10' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Hukum Lambert–Beer: A = ε · b · c, sehingga pada kuvet dan panjang gelombang yang sama, absorbansi A berbanding lurus dengan konsentrasi c.',
      steps: [
        'Pengenceran dari 10 mL menjadi 30 mL menurunkan konsentrasi sebesar faktor 10 / 30 = 1/3 kali.',
        'Maka A₂ = (1/3) × A₁ = (1/3) × 0,60 = 0,20.'
      ],
      tip: 'Lambert–Beer linier (A ∝ c): volume naik 3× berarti konsentrasi & absorbansi turun menjadi 1/3!'
    }
  },
  {
    id: 'P5-25',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Suatu proyek pembangunan pabrik kimia mempunyai pengeluaran modal awal (investasi) di tahun ke-0 dan menghasilkan arus kas masuk bersih positif yang seragam selama 10 tahun operasi. Apabila tingkat diskonto (<em>MARR / discount rate</em>) dinaikkan dari 10% menjadi 15%, dampak terhadap nilai <strong>Net Present Value (NPV)</strong> proyek adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'NPV menurun karena arus kas masuk di tahun-tahun mendatang didiskontokan dengan pembagi (1 + <em>i</em>)<sup><em>n</em></sup> yang lebih besar' },
      { id: 'opt2', html: 'NPV meningkat karena bunga pinjaman bank tidak memengaruhi arus kas masa depan' },
      { id: 'opt3', html: 'NPV tetap tidak berubah karena nilai investasi awal berada di tahun ke-0' },
      { id: 'opt4', html: 'IRR proyek otomatis meningkat mengikuti kenaikan tingkat diskonto MARR' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'NPV = −I₀ + Σ CF_t / (1 + i)^t. Semakin tinggi tingkat diskonto i, semakin kecil Present Value dari arus kas masuk masa depan.',
      steps: [
        'Untuk proyek konvensional (arus kas keluar di awal, masuk di tahun berikutnya), kurva NPV vs i selalu menurun monoton.',
        'IRR adalah sifat intrinsik arus kas proyek (titik potong saat NPV = 0), tidak berubah hanya karena MARR dinaikkan.'
      ],
      tip: 'MARR/discount rate naik → NPV turun! (Sedangkan IRR proyek sendiri tetap konstan).'
    }
  },
  {
    id: 'P5-26',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Dalam estimasi awal biaya pabrik kimia metode <strong>Lang Factor</strong>, total biaya pembelian peralatan utama yang terkirim di lokasi (<em>delivered equipment cost</em>) adalah $2.000.000. Untuk pabrik pemrosesan fluida–padatan (<em>solid-fluid processing plant</em>) dengan nilai faktor Lang <em>f<sub>Lang</sub></em> = 4,8 terhadap TCI, perkiraan <em>Total Capital Investment</em> (TCI) pabrik tersebut adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '$9.600.000' },
      { id: 'opt2', html: '$4.800.000' },
      { id: 'opt3', html: '$6.800.000' },
      { id: 'opt4', html: '$11.600.000' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Metode Faktor Lang memperkirakan modal investasi pabrik secara cepat dengan mengalikan biaya total peralatan terkirim dengan faktor pengali empiris: TCI = f_Lang × Σ C_eq,delivered.',
      steps: [
        'TCI = 4,8 × $2.000.000 = $9.600.000.'
      ],
      tip: 'Ingat nilai tipikal Lang Factor TCI (Peters-Timmerhaus): Solid plant ~4,0; Solid-fluid ~4,3–4,8; Fluid plant ~5,0–6,0.'
    }
  },
  {
    id: 'P5-27',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Sebuah pabrik memproduksi dan menjual 5.000 ton produk per tahun dengan harga jual Rp 8.000.000/ton. Total biaya produksi tahunan (<em>Total Production Cost</em>, sudah termasuk depresiasi dan beban umum) adalah Rp 30 miliar/tahun, dan tarif pajak penghasilan badan adalah 25%. Besarnya laba bersih setelah pajak (<em>Net Profit After Tax</em> / PAT) per tahun adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Rp 7,5 miliar/tahun' },
      { id: 'opt2', html: 'Rp 10,0 miliar/tahun' },
      { id: 'opt3', html: 'Rp 2,5 miliar/tahun' },
      { id: 'opt4', html: 'Rp 30,0 miliar/tahun' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Sales = Kapasitas × Harga; PBT = Sales − TPC; PAT = PBT × (1 − Tarif Pajak).',
      steps: [
        'Total penjualan (Sales) = 5.000 ton × Rp 8.000.000/ton = Rp 40 miliar/tahun.',
        'Laba sebelum pajak (PBT) = 40 miliar − 30 miliar = Rp 10 miliar/tahun.',
        'Laba setelah pajak (PAT) = 10 miliar × (1 − 0,25) = Rp 7,5 miliar/tahun.'
      ],
      tip: 'Perhatikan kalimat "TPC sudah termasuk depresiasi": cukup kurangkan TPC dari Sales lalu kali (1 − tax) untuk PAT!'
    }
  },
  {
    id: 'P5-28',
    category: 'Isu Kontemporer',
    evalKey: 'Isu Kontemporer',
    courses: 'Isu Terkini & Keberlanjutan Industri Kimia, PPK',
    stemHtml: '<p>Penggabungan unit reaksi kimia dan unit pemisahan distilasi ke dalam satu peralatan tunggal yang dikenal sebagai <strong>Reactive Distillation</strong> (seperti pada produksi metil asetat atau MTBE) merupakan contoh penerapan paradigma modern teknik kimia yang disebut ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '<em>Process Intensification</em> (Intensifikasi Proses)' },
      { id: 'opt2', html: '<em>Batch-to-Manual Scaling</em>' },
      { id: 'opt3', html: '<em>End-of-Pipe Dilution</em>' },
      { id: 'opt4', html: '<em>Thermal Cracking Recovery</em>' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Process Intensification (PI) merancang proses yang jauh lebih ringkas, hemat energi, lebih aman, dan berjejak ruang lebih kecil, antara lain melalui penggabungan fungsi operasi (hybrid equipment seperti Reactive Distillation atau Membrane Reactor).',
      steps: [
        'Pada reaksi reversibel (misal esterifikasi), pembuangan produk secara simultan di dalam kolom yang sama menggeser kesetimbangan ke kanan sehingga meningkatkan konversi, memotong biaya modal alat, dan memanfaatkan panas reaksi eksotermis untuk penguapan distilasi.'
      ],
      tip: 'Menggabungkan dua unit (reaktor + distilasi/membran) menjadi 1 alat kompak = Process Intensification!'
    }
  },
  {
    id: 'P5-29',
    category: 'Matematika / Komputasi',
    evalKey: 'Matematika/Komputasi',
    courses: 'Metode Numerik, Matematika Teknik Kimia (MTK)',
    stemHtml: '<p>Persamaan diferensial <em>dy/dx</em> = 2<em>x</em> dengan kondisi awal <em>y</em>(0) = 1 diselesaikan secara numerik menggunakan <strong>Metode Euler Eksplisit</strong> dengan ukuran langkah <em>h</em> = 0,5. Nilai hampiran <em>y</em>(1,0) setelah dua langkah iterasi adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: '1,5' },
      { id: 'opt2', html: '2,0' },
      { id: 'opt3', html: '2,5' },
      { id: 'opt4', html: '1,0' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Metode Euler Eksplisit: y_{i+1} = y_i + h · f(x_i, y_i), dievaluasi pada titik awal interval x_i.',
      steps: [
        'Langkah 1 (x₀ = 0, y₀ = 1): f(0, 1) = 2(0) = 0 ⇒ y₁ = y(0,5) = 1 + 0,5 × 0 = 1,0.',
        'Langkah 2 (x₁ = 0,5, y₁ = 1,0): f(0,5, 1,0) = 2(0,5) = 1,0 ⇒ y₂ = y(1,0) = 1,0 + 0,5 × 1,0 = 1,5.',
        '(Sebagai catatan, solusi eksak y = x² + 1 memberikan y(1) = 2,0; metode Euler mempunyai galat pemotongan O(h)).'
      ],
      tip: 'Hati-hati! Metode Euler memakai turunan di titik x_i (bukan x_{i+1}), sehingga langkah pertama memakai f(0) = 0.'
    }
  },
  {
    id: 'P5-30',
    category: 'Ekonomi',
    evalKey: 'Ekonomi',
    courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
    stemHtml: '<p>Dalam analisis keekonomian operasi pabrik saat pasar sedang lesu, perbedaan mendasar antara <strong>Break-Even Point (BEP)</strong> dan <strong>Shutdown Point (SDP)</strong> adalah ...</p>',
    diagramKey: null,
    options: [
      { id: 'opt1', html: 'Pada BEP pendapatan menutup seluruh biaya tetap dan variabel (laba = 0), sedangkan di bawah SDP pendapatan bahkan tidak cukup menutup biaya variabel langsung sehingga pabrik lebih baik menghentikan operasi sementara' },
      { id: 'opt2', html: 'SDP selalu berada pada kapasitas produksi yang jauh lebih tinggi daripada BEP' },
      { id: 'opt3', html: 'Pada BEP laba bersih mencapai nilai maksimum desain, sedangkan pada SDP utang bank telah lunas sepenuhnya' },
      { id: 'opt4', html: 'Pabrik wajib langsung ditutup permanen apabila produksi berada tepat di antara SDP dan BEP meskipun masih menutup seluruh biaya variabel' }
    ],
    correctId: 'opt1',
    explanation: {
      concept: 'Di antara SDP dan BEP, pabrik memang merugi secara akuntansi, tetapi pendapatan masih menutup biaya variabel dan sebagian biaya tetap (lebih kecil ruginya dibanding berhenti total yang tetap menanggung 100% biaya tetap).',
      steps: [
        'BEP: Pendapatan = Fixed Cost + Variable Cost.',
        'Jika beroperasi di bawah SDP (pendapatan < biaya variabel/shutdown cost), setiap unit yang diproduksi justru menambah kerugian melebihi biaya tetap jika pabrik dimatikan → harus shutdown.'
      ],
      tip: 'Urutan kapasitas: 0 < Shutdown Point (SDP) < Break-Even Point (BEP) < Kapasitas Penuh.'
    }
  }
];
