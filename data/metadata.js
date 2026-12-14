window.KOMPRE_META = (function () {
  'use strict';

  const CATEGORIES_15 = [
    {
      no: 1,
      name: 'Prinsip Peralatan',
      courses: 'Kelompok Unit Operation, Teknik Reaksi Kimia, Perancangan Pabrik Kimia (PPK)',
      evalKey: 'Prinsip Peralatan'
    },
    {
      no: 2,
      name: 'Perancangan (Kuantitatif)',
      courses: 'Perpindahan Panas (Perpan), Operasi Pemisahan Bertingkat (OPB), Operasi Perpindahan Massa dan Panas (OPMP), Transportasi dan Penyimpanan Bahan (TBP), Teknik Reaksi Kimia (TRK), Perancangan Pabrik Kimia (PPK), Tugas Perancangan Pabrik Kimia (TPPK)',
      evalKey: 'Perancangan (Kuantitatif)'
    },
    {
      no: 3,
      name: 'Engineering Judgement (Kualitatif)',
      courses: 'Lintas Mata Kuliah / Pengalaman Perancangan',
      evalKey: 'Engineering Judgement'
    },
    {
      no: 4,
      name: 'Neraca Massa & Panas',
      courses: 'Azas Teknik Kimia (ATK)',
      evalKey: 'Neraca Massa'
    },
    {
      no: 5,
      name: 'Sifat Bahan',
      courses: 'Kimia Umum, Kimia Organik, Kimia Fisis, Termodinamika, Bahan Konstruksi Teknik Kimia (BKTK)',
      evalKey: 'Sifat Bahan'
    },
    {
      no: 6,
      name: 'Proses Transfer',
      courses: 'Proses Transfer (PT), Perpindahan Panas (Perpan), Operasi Perpindahan Massa dan Panas (OPMP)',
      evalKey: 'Proses Transfer'
    },
    {
      no: 7,
      name: 'Termodinamika',
      courses: 'Termodinamika',
      evalKey: 'Termodinamika'
    },
    {
      no: 8,
      name: 'Dalpros (Kuantitatif)',
      courses: 'Pengendalian Proses',
      evalKey: 'Pengendalian Proses'
    },
    {
      no: 9,
      name: 'Dalpros (Kualitatif)',
      courses: 'Pengendalian Proses, Perancangan Pabrik Kimia (PPK)',
      evalKey: 'Pengendalian Proses'
    },
    {
      no: 10,
      name: 'Kinetika dan Teknik Reaksi Kimia',
      courses: 'Teknik Reaksi Kimia (TRK)',
      evalKey: 'Kinetika'
    },
    {
      no: 11,
      name: 'Matematika / Komputasi',
      courses: 'Matematika, Matematika Teknik Kimia (MTK), Metode Numerik',
      evalKey: 'Matematika/Komputasi'
    },
    {
      no: 12,
      name: 'Safety and Environment (SHE)',
      courses: 'Keselamatan Proses Kimia, Perancangan Pabrik Kimia (PPK)',
      evalKey: 'SHE'
    },
    {
      no: 13,
      name: 'Ilmu Dasar (Kimia, Fisika)',
      courses: 'Kimia Umum, Kimia Organik, Kimia Analisis dan Instrumentasi, Kimia Fisis, Dasar Bioproses',
      evalKey: 'Ilmu Dasar (Kimia, Fisika)'
    },
    {
      no: 14,
      name: 'Ekonomi',
      courses: 'Ekonomi Teknik, Perancangan Pabrik Kimia (PPK)',
      evalKey: 'Ekonomi'
    },
    {
      no: 15,
      name: 'Isu Kontemporer',
      courses: 'Isu Terkini & Keberlanjutan Industri Kimia',
      evalKey: 'Isu Kontemporer'
    }
  ];

  const DOSEN_EVAL = [
    {
      key: 'Engineering Judgement',
      rate: 89.1,
      zone: 'green',
      courses: 'Lintas Mata Kuliah / Pengalaman Perancangan',
      tip: 'Pertahankan intuisi teknik proses (pemilihan kondisi operasi aman, penempatan fluida shell vs tube, skala prioritas desain).'
    },
    {
      key: 'Neraca Panas',
      rate: 63.5,
      zone: 'green',
      courses: 'Azas Teknik Kimia (ATK)',
      tip: 'Teliti basis massa/mol, perubahan fasa (kalor laten vs sensibel), dan tanda konvensi Q_in = Q_out pada flash atau HE.'
    },
    {
      key: 'Perancangan',
      rate: 60.3,
      zone: 'green',
      courses: 'PPK, TPPK, OPB, Perpan, TBP',
      tip: 'Pahami pengaruh kenaikan kapasitas terhadap diameter vs jumlah tray, serta pertimbangan praktis tata letak alat.'
    },
    {
      key: 'Termodinamika',
      rate: 49.1,
      zone: 'blue',
      courses: 'Termodinamika',
      tip: 'Latih pembacaan steam table (interpolasi kualitas uap isentropik x_s), efisiensi Carnot vs aktual, dan kurva tekanan uap refrigeran.'
    },
    {
      key: 'SHE',
      rate: 44.6,
      zone: 'blue',
      courses: 'Keselamatan Proses Kimia, PPK',
      tip: 'Kuasai prosedur LOTO & Confined Space Entry, studi HAZOP (guide word + parameter), konsep inerting (LOC), dan penyimpanan B3.'
    },
    {
      key: 'Isu Kontemporer',
      rate: 36.5,
      zone: 'blue',
      courses: 'Isu Terkini & Keberlanjutan Industri Kimia',
      tip: 'Pahami transisi energi (Green vs Blue Hydrogen, CCUS, NZE 2060) dan metrik Green Chemistry seperti Atom Economy.'
    },
    {
      key: 'Kinetika',
      rate: 36.3,
      zone: 'blue',
      courses: 'Teknik Reaksi Kimia (TRK)',
      tip: 'Kuasai persamaan konversi reaktor batch orde-1/orde-2, rasio volume CSTR vs PFR, Arrhenius, dan Shrinking Core Model.'
    },
    {
      key: 'Perancangan (Kuantitatif)',
      rate: 35.3,
      zone: 'blue',
      courses: 'Perpan, OPB, OPMP, TBP, TRK, PPK, TPPK',
      tip: 'Perhatikan konversi satuan (inch ke ft, bar ke kPa, L/menit ke m³/s) pada perhitungan luas anulus, tebal vessel ASME, dan turbin.'
    },
    {
      key: 'Ilmu Dasar (Kimia, Fisika)',
      rate: 35.3,
      zone: 'blue',
      courses: 'Kimia Umum, Kimia Organik, KAI, Kimia Fisis, Dasar Bioproses',
      tip: 'Review pengenceran molaritas, hukum gas ideal/hidrostatika (draft cerobong), mekanisme adisi organik, dan instrumen analisis (AAS/UV-Vis).'
    },
    {
      key: 'Pengendalian Proses',
      rate: 35.3,
      zone: 'blue',
      courses: 'Pengendalian Proses, PPK',
      tip: 'Latih kriteria kestabilan Routh-Hurwitz untuk batas Kc, respon orde-1 (gain & time constant), offset mode I, fail-safe valve, dan cascade control.'
    },
    {
      key: 'Sifat Bahan',
      rate: 34.6,
      zone: 'blue',
      courses: 'Kimia Umum, Kimia Organik, Kimia Fisis, Termodinamika, BKTK',
      tip: 'Pahami hubungan ΔH_vap dengan sensitivitas tekanan uap (Clausius-Clapeyron), titik didih deret aromatik, densitas kristal FCC/BCC, dan Hukum Raoult.'
    },
    {
      key: 'Proses Transfer',
      rate: 33.1,
      zone: 'blue',
      courses: 'Proses Transfer (PT), Perpan, OPMP',
      tip: 'Hafalkan integrasi profil kecepatan pipa untuk debit Q, fouling factor HE (1/U_foul - 1/U_clean), hindered settling, dan lumped capacitance.'
    },
    {
      key: 'Prinsip Peralatan',
      rate: 29.1,
      zone: 'blue',
      courses: 'Kelompok Unit Operation, TRK, PPK',
      tip: 'Bedakan karakteristik pompa (axial vs sentrifugal vs PD), size reduction (hammer mill vs jaw crusher vs ball mill), dan jenis evaporator.'
    },
    {
      key: 'Neraca Massa',
      rate: 28.8,
      zone: 'red',
      courses: 'Azas Teknik Kimia (ATK)',
      tip: 'ZONA MERAH: Selalu gambar diagram alir & tentukan basis (misal 100 mol atau laju produk). Hati-hati pada sistem recycle, purging, dan perubahan mol reaksi gas.'
    },
    {
      key: 'Matematika/Komputasi',
      rate: 28.2,
      zone: 'red',
      courses: 'Matematika, MTK, Metode Numerik',
      tip: 'ZONA MERAH: Kuasai PDB orde-2 koordinat silinder (1/r) vs bola (2/r), integrasi PDB sederhana, linierisasi persamaan VLE, Newton-Raphson, dan aturan trapesium.'
    },
    {
      key: 'Ekonomi',
      rate: 25.0,
      zone: 'red',
      courses: 'Ekonomi Teknik, PPK',
      tip: 'ZONA MERAH: Kuasai rumus compound interest (F = P(1+i)^n), scaling kapasitas & indeks CEPCI, Annual Cash Flow (PAT + Depresiasi), BEP, dan Payback Period.'
    }
  ];

  const STUDY_TIERS = [
    {
      tier: 'Prioritas 1 · Zona Merah (< 30%)',
      share: '~40% Waktu Belajar',
      tone: 'red',
      summary: 'Kelompok soal penyumbang kegagalan terbanyak karena jebakan satuan, neraca recycle/purge, persamaan diferensial, dan rumus ekonomi teknik.',
      categories: [
        'Ekonomi (25,0%) — Compound interest, CEPCI + six-tenths rule, Annual Cash Flow, BEP, Payback Period, NPV/IRR.',
        'Matematika/Komputasi (28,2%) — PDB orde-2 silinder (1/r) vs bola (2/r), elemen volume dV, Newton-Raphson, linierisasi VLE, Trapesium, Euler.',
        'Neraca Massa (28,8%) — Diagram alir recycle/purge, stoikiometri reaksi gas, excess air, distilasi biner, pengeringan & kristalisasi.',
        'Prinsip Peralatan (29,1%) — Pompa axial/sentrifugal/PD, size reduction, evaporator, filter, packed vs tray column.'
      ]
    },
    {
      tier: 'Prioritas 2 · Zona Waspada (30%–40%)',
      share: '~35% Waktu Belajar',
      tone: 'amber',
      summary: 'Porsi soal paling banyak dalam ujian (7 kategori). Penguasaan kategori ini mendongkrak skor total secara signifikan menuju batas aman lulus.',
      categories: [
        'Proses Transfer (33,1%) — Integral profil kecepatan, fouling factor HE, hindered settling, lumped capacitance, Fick, kritik insulasi.',
        'Sifat Bahan (34,6%) — Clausius-Clapeyron, titik didih isomer/aromatik, sel kristal FCC/BCC, Hukum Raoult, fluida non-Newtonian.',
        'Pengendalian Proses (35,3%) — Routh-Hurwitz batas Kc, orde-1 & orde-2, Bode GM/PM, mode P/I/D, fail-safe valve, cascade & feedforward.',
        'Ilmu Dasar Kimia & Fisika (35,3%) — Pengenceran, draft cerobong, pH asam kuat, adisi Markovnikov/anti-Markovnikov, AAS, Lambert-Beer.',
        'Perancangan Kuantitatif (35,3%) — Diameter menara distilasi, anulus double-pipe HE, tebal vessel ASME, daya pompa & turbin, ukuran thickener.',
        'Kinetika & TRK (36,3%) — Orde-1/2 batch, waktu paruh, CSTR vs PFR, reaksi seri/reversibel, Arrhenius, Shrinking Core Model, Thiele modulus.',
        'Isu Kontemporer (36,5%) — Green vs Blue Hydrogen, CCUS, Atom Economy, Scope 1/2/3 GHG, LCA, biodiesel, process intensification.'
      ]
    },
    {
      tier: 'Prioritas 3 · Zona Penguatan (40%–59%)',
      share: '~15% Waktu Belajar',
      tone: 'blue',
      summary: 'Tingkat kelulusan menengah — latihan terarah cukup untuk mengamankan poin penuh pada soal-soal standar.',
      categories: [
        'Safety & Environment / SHE (44,6%) — LOTO & confined space, HAZOP, inerting (LOC), hierarchy of controls, BOD vs COD, NFPA 704, LOPA.',
        'Termodinamika (49,1%) — Turbin uap isentropik, siklus Carnot & COP refrigerasi, kurva tekanan uap, rasio kompresor bertingkat, fugacity.'
      ]
    },
    {
      tier: 'Prioritas 4 · Zona Pertahankan (≥ 60%)',
      share: '~10% Waktu Belajar',
      tone: 'green',
      summary: 'Area kekuatan utama — pertahankan ketelitian agar tidak kehilangan poin mudah karena salah baca soal.',
      categories: [
        'Perancangan Kualitatif (60,3%) — Alokasi fluida shell vs tube, pemecahan azeotrop, mencegah kavitasi NPSH, distilasi vakum, Tangki Hortonsphere.',
        'Neraca Panas (63,5%) — Flash adiabatik, beban kondensor/pemanas steam, pencampuran adiabatik, entalpi reaksi standar.',
        'Engineering Judgement (89,1%) — Penyimpanan aman bahan reaktif/toksik, heuristik urutan distilasi, keunggulan aliran counter-current.'
      ]
    }
  ];

  const PAYMENT_INFO = {
    accountName: 'ABEL JULIO',
    methods: [
      { id: 'mandiri', label: 'Bank Mandiri', number: '1800012505279' },
      { id: 'gopay', label: 'GoPay', number: '085172333324' }
    ]
  };

  const PANDUAN_DATA = {
    title: 'Panduan Pelaksanaan Ujian Komprehensif DTK FT UGM',
    karakteristik: [
      'Jumlah soal: 30 butir pilihan ganda (A–D) yang mencakup materi lintas semester 1 hingga semester 7.',
      'Durasi pengerjaan: 180 menit (rata-rata dirancang dapat diselesaikan dalam waktu ≤ 5 menit per soal).',
      'Sifat soal: General dan fundamental keteknikkimiaan (bukan penurunan panjang seperti UTS/UAS), plus isu kontemporer.',
      'Sistem penilaian: Setiap jawaban benar bernilai +1; jawaban salah atau tidak dijawab bernilai 0 (tidak ada pengurangan nilai / sistem minus).',
      'Pengumpulan otomatis: Saat waktu 180 menit habis, seluruh jawaban yang sudah terisi otomatis terkumpul oleh sistem.'
    ],
    pelaksanaan: [
      'Ujian diselenggarakan berbasis komputer (Computer Based Test / CBT) resmi departemen menggunakan Safe Exam Browser (SEB) versi 3.0.',
      'Sifat ujian buku tertutup (closed book) dan dikerjakan secara mandiri.',
      'Peserta diperbolehkan mempersiapkan kalkulator, alat tulis, dan kertas kosong untuk coretan.',
      'Peserta wajib berpakaian rapi dan bersepatu, datang tepat waktu, serta dilarang mendokumentasikan/screenshot soal atau bekerja sama dengan peserta lain.'
    ]
  };

  function buildVaporPressureSvg({ title, formula, points, critPoint, highlightText }) {
    // T from -150 to +150 C (width 450px: x = 70 + ((T + 150) / 300) * 450)
    // P log10 from 0.001 (-3) to 1000 (+3) (height 240px: y = 280 - ((log10P + 3) / 6) * 240)
    const xOfT = (t) => 70 + ((t + 150) / 300) * 450;
    const yOfP = (p) => 280 - ((Math.log10(p) + 3) / 6) * 240;

    let vGrid = '';
    for (let t = -150; t <= 150; t += 25) {
      const x = xOfT(t).toFixed(1);
      const isMajor = t % 50 === 0 || t === -25 || t === 25;
      vGrid += `<line x1="${x}" y1="40" x2="${x}" y2="280" stroke="${isMajor ? '#cbd5e1' : '#e2e8f0'}" stroke-width="${isMajor ? '1' : '0.6'}"/>`;
      vGrid += `<text x="${x}" y="296" text-anchor="middle" font-size="10" fill="#475569">${t}</text>`;
      vGrid += `<text x="${x}" y="31" text-anchor="middle" font-size="9.5" fill="#64748b">${Math.round(t + 273)}</text>`;
    }

    let hGrid = '';
    const decades = [0.001, 0.01, 0.1, 1, 10, 100, 1000];
    decades.forEach((p) => {
      const y = yOfP(p).toFixed(1);
      const isRef1 = p === 1;
      hGrid += `<line x1="70" y1="${y}" x2="520" y2="${y}" stroke="${isRef1 ? '#94a3b8' : '#cbd5e1'}" stroke-width="${isRef1 ? '1.3' : '0.9'}" ${isRef1 ? 'stroke-dasharray="4 3"' : ''}/>`;
      hGrid += `<text x="63" y="${Number(y) + 3}" text-anchor="end" font-size="10" fill="#475569">${p}</text>`;
      [2, 3, 4, 5, 6, 7, 8, 9].forEach((m) => {
        if (p < 1000) {
          const ym = yOfP(p * m).toFixed(1);
          hGrid += `<line x1="70" y1="${ym}" x2="520" y2="${ym}" stroke="#f1f5f9" stroke-width="0.6"/>`;
        }
      });
    });

    const pathD = points
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xOfT(pt[0]).toFixed(1)} ${yOfP(pt[1]).toFixed(1)}`)
      .join(' ');

    const cx = xOfT(critPoint[0]).toFixed(1);
    const cy = yOfP(critPoint[1]).toFixed(1);

    let markers = '';
    if (highlightText) {
      markers = `<text x="515" y="272" text-anchor="end" font-size="10" font-weight="600" fill="#1e3a8a">${highlightText}</text>`;
    }

    return `
      <svg viewBox="0 0 560 330" class="diagram-svg" role="img" aria-label="${title}">
        <rect x="0" y="0" width="560" height="330" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
        <text x="295" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">${title} — Suhu [K]</text>
        ${vGrid}
        ${hGrid}
        <rect x="70" y="40" width="450" height="240" fill="none" stroke="#64748b" stroke-width="1.2"/>
        <path d="${pathD}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${cx}" cy="${cy}" r="4.5" fill="#ffffff" stroke="#2563eb" stroke-width="2.2"/>
        <text x="${Number(cx) - 8}" y="${Number(cy) - 8}" text-anchor="end" font-size="10" font-weight="600" fill="#1e40af">Critical Point (${critPoint[0]}°C; ${critPoint[1]} bar)</text>
        <text x="295" y="316" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Temperature [°C]</text>
        <text x="18" y="160" text-anchor="middle" font-size="11" font-weight="600" fill="#334155" transform="rotate(-90 18 160)">Pressure [bar(a)]</text>
        <text x="80" y="57" font-size="11" font-weight="700" fill="#1d4ed8">${formula}</text>
        ${markers}
      </svg>
    `;
  }

  // Chlorine Antoine/Clausius curve: Tb(-34.0°C)=1.013 bar, 0°C=3.69 bar, 25°C=7.78 bar, 50°C=14.3 bar, 100°C=38.8 bar, Tc=143.8°C Pc=77.1 bar
  const chlorineSvg = buildVaporPressureSvg({
    title: 'Kurva Tekanan Uap Jenuh Chlorine (Cl₂)',
    formula: 'Cl₂ (Titik didih normal ≈ -34°C)',
    points: [
      [-125, 0.0012],
      [-101, 0.012],
      [-75, 0.088],
      [-50, 0.45],
      [-34, 1.01],
      [-25, 1.52],
      [0, 3.69],
      [25, 7.78],
      [50, 14.3],
      [75, 24.4],
      [100, 38.8],
      [125, 58.2],
      [143.8, 77.1]
    ],
    critPoint: [143.8, 77.1],
    highlightText: 'P(-34°C) ≈ 1 bar | P(25°C) ≈ 7,8 bar'
  });

  // Ammonia curve: -100°C=0.002 bar, -75°C=0.075 bar, -50°C=0.41 bar, -33.3°C=1.01 bar, -25°C=1.51 bar, 0°C=4.29 bar, 25°C=10.0 bar, 35°C=13.5 bar, 50°C=20.3 bar, 100°C=62.5 bar, Tc=132.4°C Pc=113 bar
  const ammoniaSvg = buildVaporPressureSvg({
    title: 'Kurva Tekanan Uap Jenuh Amoniak (NH₃)',
    formula: 'NH₃ (Refrigerant R-717)',
    points: [
      [-105, 0.0014],
      [-100, 0.0025],
      [-75, 0.075],
      [-50, 0.41],
      [-33.3, 1.01],
      [-25, 1.51],
      [0, 4.29],
      [25, 10.03],
      [35, 13.51],
      [50, 20.33],
      [75, 37.1],
      [100, 62.5],
      [132.4, 113.0]
    ],
    critPoint: [132.4, 113.0],
    highlightText: 'P(-25°C) ≈ 1,5 bar | P(35°C) ≈ 13,5 bar'
  });

  const conicalTankSvg = `
    <svg viewBox="0 0 380 250" class="diagram-svg diagram-svg-compact" role="img" aria-label="Diagram tangki kerucut terbalik">
      <rect x="0" y="0" width="380" height="250" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
      <!-- Cone body -->
      <polygon points="75,35 235,35 155,215" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <!-- Liquid fill up to h -->
      <polygon points="107,107 203,107 155,215" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
      <!-- Top dashed ellipse / centerline -->
      <line x1="155" y1="25" x2="155" y2="225" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
      <!-- R label -->
      <line x1="155" y1="35" x2="235" y2="35" stroke="#0f172a" stroke-width="2"/>
      <text x="195" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">R</text>
      <!-- r label -->
      <line x1="155" y1="107" x2="203" y2="107" stroke="#1d4ed8" stroke-width="2"/>
      <text x="179" y="100" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">r</text>
      <!-- H dimension -->
      <line x1="275" y1="35" x2="275" y2="215" stroke="#334155" stroke-width="1.4"/>
      <line x1="269" y1="35" x2="281" y2="35" stroke="#334155" stroke-width="1.4"/>
      <line x1="269" y1="215" x2="281" y2="215" stroke="#334155" stroke-width="1.4"/>
      <text x="290" y="129" font-size="13" font-weight="700" fill="#0f172a">H</text>
      <!-- h dimension -->
      <line x1="242" y1="107" x2="242" y2="215" stroke="#1d4ed8" stroke-width="1.4"/>
      <line x1="236" y1="107" x2="248" y2="107" stroke="#1d4ed8" stroke-width="1.4"/>
      <line x1="236" y1="215" x2="248" y2="215" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="255" y="165" font-size="13" font-weight="700" fill="#1d4ed8">h</text>
      <text x="155" y="238" text-anchor="middle" font-size="11" fill="#475569">Tangki Kerucut Terbalik (Tinggi Total H, Jari-jari Atas R)</text>
    </svg>
  `;

  const compositeWallSvg = `
    <svg viewBox="0 0 440 210" class="diagram-svg diagram-svg-compact" role="img" aria-label="Dinding komposit dua lapis seri">
      <rect x="0" y="0" width="440" height="210" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
      <!-- Hot side -->
      <rect x="20" y="35" width="90" height="130" fill="#fee2e2" stroke="none"/>
      <text x="65" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">Sisi Panas</text>
      <text x="65" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">T₁ = 500°C</text>
      <!-- Layer 1 -->
      <rect x="110" y="35" width="130" height="130" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
      <text x="175" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Lapisan 1</text>
      <text x="175" y="106" text-anchor="middle" font-size="11" fill="#334155">L₁ = 0,2 m</text>
      <text x="175" y="122" text-anchor="middle" font-size="11" fill="#334155">k₁ = 1,0 W/(m·K)</text>
      <!-- Layer 2 -->
      <rect x="240" y="35" width="90" height="130" fill="#fef3c7" stroke="#334155" stroke-width="1.8"/>
      <text x="285" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Lapisan 2</text>
      <text x="285" y="106" text-anchor="middle" font-size="11" fill="#334155">L₂ = 0,1 m</text>
      <text x="285" y="122" text-anchor="middle" font-size="11" fill="#334155">k₂ = 0,25 W/(m·K)</text>
      <!-- Cold side -->
      <rect x="330" y="35" width="90" height="130" fill="#dbeafe" stroke="none"/>
      <text x="375" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">Sisi Dingin</text>
      <text x="375" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">T₂ = 50°C</text>
      <!-- Heat flux arrow -->
      <line x1="90" y1="185" x2="345" y2="185" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="345,180 357,185 345,190" fill="#dc2626"/>
      <text x="220" y="179" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">Arah Fluks Panas (q'')</text>
    </svg>
  `;

  return {
    CATEGORIES_15,
    DOSEN_EVAL,
    STUDY_TIERS,
    PAYMENT_INFO,
    PANDUAN_DATA,
    SVGS: {
      chlorine_vp: chlorineSvg,
      ammonia_vp: ammoniaSvg,
      conical_tank: conicalTankSvg,
      composite_wall: compositeWallSvg
    }
  };
})();
