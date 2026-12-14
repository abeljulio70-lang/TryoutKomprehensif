(function () {
  'use strict';

  const STORAGE_ACTIVE = 'kompre_dtk_active_v2';
  const STORAGE_HISTORY = 'kompre_dtk_history_v2';
  const STORAGE_THEME = 'kompre_dtk_theme_v2';

  const LETTERS = ['a', 'b', 'c', 'd'];

  const META = window.KOMPRE_META;
  const ALL_QUESTIONS = [
    ...(window.PAKET_1 || []),
    ...(window.PAKET_2 || []),
    ...(window.PAKET_3 || []),
    ...(window.PAKET_4 || []),
    ...(window.PAKET_5 || [])
  ];
  const QUESTION_BY_ID = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));

  let activeAttempt = null;
  let currentReview = null;
  let timerHandle = null;
  let navFilter = 'all';
  let revStatusFilter = 'all';
  let revCategoryFilter = 'all';
  let confirmCallback = null;
  let selectedReceiptFile = null;
  let receiptPreviewUrl = null;

  // ==================== DOM HELPERS ====================
  const $ = (id) => document.getElementById(id);

  function showView(viewId) {
    ['view-home', 'view-exam', 'view-summary', 'view-review'].forEach((id) => {
      $(id).classList.toggle('hidden', id !== viewId);
    });
    const isExamFlow = viewId === 'view-exam' || viewId === 'view-summary';
    $('main-navbar').classList.toggle('hidden', isExamFlow);
    $('exam-header').classList.toggle('hidden', !isExamFlow);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return [h, m, r].map((v) => String(v).padStart(2, '0')).join(':');
  }

  function formatDateTime(ts) {
    const d = new Date(ts);
    return d.toLocaleString('id-ID', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function formatDurationLabel(sec) {
    const s = Math.max(0, Math.round(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h} jam ${m} menit ${r} detik`;
    return `${m} menit ${r} detik`;
  }

  function formatRupiah(num) {
    return 'Rp ' + Number(num || 0).toLocaleString('id-ID');
  }

  // Fisher-Yates (unbiased) shuffle returning a new array
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ==================== STORAGE ====================
  function loadActive() {
    try {
      const raw = localStorage.getItem(STORAGE_ACTIVE);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function saveActive() {
    if (!activeAttempt) {
      localStorage.removeItem(STORAGE_ACTIVE);
      return;
    }
    try {
      localStorage.setItem(STORAGE_ACTIVE, JSON.stringify(activeAttempt));
    } catch (e) {
      console.warn('Gagal menyimpan sesi aktif:', e);
    }
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      localStorage.setItem(STORAGE_HISTORY, JSON.stringify(list.slice(0, 30)));
    } catch (e) {
      console.warn('Gagal menyimpan riwayat:', e);
    }
  }

  function updateHistoryRecord(updatedRecord) {
    const history = loadHistory();
    const idx = history.findIndex((h) => h.id === updatedRecord.id);
    if (idx !== -1) {
      history[idx] = updatedRecord;
      saveHistory(history);
    }
  }

  // ==================== THEME (DEFAULT DARK) ====================
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME) || 'dark';
    applyTheme(saved);
    $('btn-toggle-theme').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(STORAGE_THEME, next);
    });
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      $('btn-toggle-theme').textContent = '☀️';
    } else {
      document.documentElement.removeAttribute('data-theme');
      $('btn-toggle-theme').textContent = '🌙';
    }
  }

  // ==================== MODALS ====================
  function openModal(id) {
    $(id).classList.remove('hidden');
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  function showConfirm(title, bodyHtml, onProceed) {
    $('modal-confirm-title').textContent = title;
    $('modal-confirm-body').innerHTML = bodyHtml;
    confirmCallback = onProceed;
    openModal('modal-confirm');
  }

  function setupModalHandlers() {
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.getAttribute('data-close-modal')));
    });

    $('btn-confirm-proceed').addEventListener('click', () => {
      closeModal('modal-confirm');
      if (typeof confirmCallback === 'function') {
        const cb = confirmCallback;
        confirmCallback = null;
        cb();
      }
    });

    $('btn-open-panduan').addEventListener('click', () => openModal('modal-panduan'));
    $('btn-exam-panduan').addEventListener('click', () => openModal('modal-panduan'));
    $('btn-open-history').addEventListener('click', () => {
      renderHistoryModal();
      openModal('modal-history');
    });
    $('btn-clear-history').addEventListener('click', () => {
      showConfirm(
        'Hapus Semua Riwayat?',
        '<p>Seluruh catatan skor dan status pembahasan riwayat tryout terdahulu akan dihapus permanen.</p>',
        () => {
          localStorage.removeItem(STORAGE_HISTORY);
          renderHomeExtras();
          renderHistoryModal();
        }
      );
    });
  }

  // ==================== HOME RENDERING ====================
  function renderHomeStatic() {
    // Eval chart bars
    const barsWrap = $('dosen-eval-bars');
    barsWrap.innerHTML = '';
    META.DOSEN_EVAL.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'eval-row';
      row.innerHTML = `
        <span class="eval-lbl" title="${item.key}">${item.key}</span>
        <div class="eval-track">
          <div class="eval-bar bar-${item.zone}" style="width: ${item.rate}%"></div>
        </div>
        <span class="eval-val">${item.rate.toFixed(1).replace('.', ',')}%</span>
      `;
      row.addEventListener('click', () => {
        barsWrap.querySelectorAll('.eval-row').forEach((r) => r.classList.remove('active'));
        row.classList.add('active');
        $('dosen-tip-detail').innerHTML = `
          <p><strong>${item.key} (${item.rate.toFixed(1).replace('.', ',')}%)</strong></p>
          <p class="muted" style="font-size:12.5px;margin-bottom:6px;">Mata kuliah: ${item.courses}</p>
          <p style="margin:0;">${item.tip}</p>
        `;
      });
      if (idx === META.DOSEN_EVAL.length - 1) {
        setTimeout(() => row.click(), 0);
      }
      barsWrap.appendChild(row);
    });

    // Comprehensive 4-Tier Study Strategy (100% categories)
    const tiersGrid = $('study-tiers-grid');
    tiersGrid.innerHTML = (META.STUDY_TIERS || [])
      .map(
        (t) => `
      <div class="tier-card tier-${t.tone}">
        <div class="tier-top">
          <span class="tier-title">${t.tier}</span>
          <span class="tier-share">${t.share}</span>
        </div>
        <p class="tier-summary">${t.summary}</p>
        <ul class="tier-list">
          ${t.categories.map((c) => `<li>${c}</li>`).join('')}
        </ul>
      </div>
    `
      )
      .join('');

    // Tabel 1 (15 Categories)
    const tbody = $('categories-table-body');
    tbody.innerHTML = META.CATEGORIES_15.map(
      (c) => `
      <tr>
        <td><strong>${c.no}</strong></td>
        <td><strong>${c.name}</strong></td>
        <td>${c.courses}</td>
      </tr>
    `
    ).join('');

    // Panduan Modal content
    const p = META.PANDUAN_DATA;
    $('modal-panduan-body').innerHTML = `
      <p><strong>${p.title}</strong></p>
      <h4>A. Karakteristik &amp; Penilaian Soal</h4>
      <ul>${p.karakteristik.map((x) => `<li>${x}</li>`).join('')}</ul>
      <h4>B. Aturan Pelaksanaan (CBT &amp; Safe Exam Browser)</h4>
      <ul>${p.pelaksanaan.map((x) => `<li>${x}</li>`).join('')}</ul>
      <div class="summary-alert" style="margin-top:12px;">
        💡 <strong>Tips Strategi Tryout:</strong> Jangan biarkan soal kosong! Karena <strong>tidak ada pengurangan nilai</strong> untuk jawaban salah, pastikan seluruh 30 soal terisi sebelum menekan <em>Kumpulkan Semua &amp; Selesai</em>. Gunakan fitur <strong>Flag</strong> untuk menandai soal hitungan panjang agar bisa dikerjakan di putaran kedua.
      </div>
    `;
  }

  function getWrongQuestionIdsFromHistory() {
    const history = loadHistory();
    const wrongSet = new Set();
    history.forEach((attempt) => {
      if (!attempt.unlocked) return; // Hanya ambil soal salah dari percobaan yang sudah dibuka kuncinya
      attempt.items.forEach((item) => {
        if (!item.isCorrect) wrongSet.add(item.questionId);
      });
    });
    return Array.from(wrongSet).filter((id) => Boolean(QUESTION_BY_ID[id]));
  }

  function renderHomeExtras() {
    const history = loadHistory();
    $('history-count-badge').textContent = String(history.length);

    // Retry wrong card visibility
    const wrongIds = getWrongQuestionIdsFromHistory();
    const retryCard = $('card-retry-wrong');
    if (wrongIds.length > 0) {
      retryCard.classList.remove('hidden');
      $('retry-wrong-count-meta').textContent = `🔁 ${wrongIds.length} Soal Tersimpan`;
    } else {
      retryCard.classList.add('hidden');
    }

    // Resume banner check
    const savedActive = loadActive();
    const banner = $('resume-banner');
    if (savedActive && Array.isArray(savedActive.items) && savedActive.items.length > 0) {
      const remSec = Math.ceil((savedActive.endTime - Date.now()) / 1000);
      if (remSec <= 0) {
        activeAttempt = savedActive;
        finalizeAttempt(true);
        return;
      }
      const answeredCount = savedActive.items.filter((it) => it.selectedId !== null).length;
      $('resume-meta-text').textContent = `${savedActive.modeTitle} · Terjawab ${answeredCount}/${savedActive.items.length} · Sisa waktu ${formatSeconds(remSec)}`;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  // ==================== START & BUILD ATTEMPT ====================
  function buildAttemptItems(questions) {
    return questions.map((q) => {
      const shuffledOptions = shuffleArray(q.options).map((opt, idx) => ({
        id: opt.id,
        letter: LETTERS[idx],
        html: opt.html
      }));
      return {
        questionId: q.id,
        shuffledOptions,
        selectedId: null,
        flagged: false,
        note: ''
      };
    });
  }

  function startMode(mode, customQuestionIds) {
    const existing = loadActive();
    if (existing && !customQuestionIds) {
      showConfirm(
        'Mulai Tryout Baru?',
        `<p>Anda masih memiliki sesi <strong>${existing.modeTitle}</strong> yang belum selesai. Memulai sesi baru akan menggantikan sesi tersebut.</p>`,
        () => launchNewAttempt(mode, customQuestionIds)
      );
      return;
    }
    launchNewAttempt(mode, customQuestionIds);
  }

  function launchNewAttempt(mode, customQuestionIds) {
    let selectedQuestions = [];
    let modeTitle = '';
    let durationSec = 180 * 60;

    const paketMap = {
      paket1: { title: 'Paket 1 · Fundamental & Seimbang', data: window.PAKET_1 || [] },
      paket2: { title: 'Paket 2 · Penguatan Zona Merah', data: window.PAKET_2 || [] },
      paket3: { title: 'Paket 3 · Desain & Operasi Proses', data: window.PAKET_3 || [] },
      paket4: { title: 'Paket 4 · Reaktor, Transfer & Utilitas', data: window.PAKET_4 || [] },
      paket5: { title: 'Paket 5 · Analisis Lanjut & Aplikasi', data: window.PAKET_5 || [] }
    };

    if (paketMap[mode]) {
      modeTitle = paketMap[mode].title;
      // Shuffle question order AND options for every paket
      selectedQuestions = shuffleArray(paketMap[mode].data);
      durationSec = 180 * 60;
    } else if (mode === 'random30') {
      modeTitle = 'Mode Acak · Campuran 150 Soal';
      selectedQuestions = shuffleArray(ALL_QUESTIONS).slice(0, 30);
      durationSec = 180 * 60;
    } else if (mode === 'redzone15') {
      modeTitle = 'Latihan Fokus Kategori Sulit (< 35%)';
      const redKeys = new Set([
        'Ekonomi',
        'Matematika/Komputasi',
        'Neraca Massa',
        'Prinsip Peralatan',
        'Proses Transfer',
        'Sifat Bahan'
      ]);
      const pool = ALL_QUESTIONS.filter((q) => redKeys.has(q.evalKey));
      selectedQuestions = shuffleArray(pool).slice(0, 15);
      durationSec = 90 * 60;
    } else if (mode === 'wrong_retry') {
      modeTitle = 'Ulangi Soal Salah';
      const ids = customQuestionIds || getWrongQuestionIdsFromHistory();
      selectedQuestions = shuffleArray(ids.map((id) => QUESTION_BY_ID[id]).filter(Boolean));
      durationSec = Math.max(15 * 60, selectedQuestions.length * 5 * 60);
    }

    if (selectedQuestions.length === 0) {
      alert('Tidak ada soal yang tersedia untuk mode ini.');
      return;
    }

    const now = Date.now();
    activeAttempt = {
      id: `ATT-${now}`,
      mode,
      modeTitle,
      startedAt: now,
      durationSec,
      endTime: now + durationSec * 1000,
      currentIndex: 0,
      hideCategory: $('chk-hide-category').checked,
      items: buildAttemptItems(selectedQuestions)
    };

    navFilter = 'all';
    document.querySelectorAll('.nav-filter-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === 'all');
    });

    saveActive();
    enterExamView();
  }

  function enterExamView() {
    if (!activeAttempt) return;
    $('exam-mode-label').textContent = activeAttempt.modeTitle;
    $('chk-hide-category').checked = Boolean(activeAttempt.hideCategory);
    showView('view-exam');
    renderCurrentQuestion();
    renderExamSidebar();
    startTimer();
  }

  // ==================== TIMER & AUTO-SUBMIT ====================
  function startTimer() {
    stopTimer();
    tickTimer();
    timerHandle = setInterval(tickTimer, 1000);
  }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function tickTimer() {
    if (!activeAttempt) {
      stopTimer();
      return;
    }
    const remSec = Math.ceil((activeAttempt.endTime - Date.now()) / 1000);
    const formatted = formatSeconds(remSec);
    $('exam-timer-text').textContent = formatted;
    $('summary-timer-pill').textContent = `Sisa Waktu: ${formatted}`;

    const box = $('exam-timer-box');
    box.classList.remove('timer-warn', 'timer-danger');
    if (remSec <= 600) {
      box.classList.add('timer-danger');
    } else if (remSec <= 1800) {
      box.classList.add('timer-warn');
    }

    if (remSec <= 0) {
      stopTimer();
      finalizeAttempt(true);
    }
  }

  // ==================== EXAM RENDERING ====================
  function renderCurrentQuestion() {
    const idx = activeAttempt.currentIndex;
    const item = activeAttempt.items[idx];
    const q = QUESTION_BY_ID[item.questionId];
    const total = activeAttempt.items.length;

    $('q-number-label').textContent = `Soal ${idx + 1} dari ${total}`;

    const catPill = $('q-category-label');
    if (activeAttempt.hideCategory) {
      catPill.classList.add('hidden');
    } else {
      catPill.textContent = q.category;
      catPill.classList.remove('hidden');
    }

    $('q-status-label').textContent = item.selectedId ? 'Sudah dijawab' : 'Belum dijawab';

    // Flag button
    const flagBtn = $('btn-toggle-flag');
    flagBtn.classList.toggle('flagged', item.flagged);
    flagBtn.setAttribute('aria-pressed', String(item.flagged));
    $('flag-btn-text').textContent = item.flagged ? 'Ditandai (Flag)' : 'Tandai (Flag)';

    // Stem & Diagram
    $('q-stem-container').innerHTML = q.stemHtml;
    const diagWrap = $('q-diagram-container');
    if (q.diagramKey && META.SVGS[q.diagramKey]) {
      diagWrap.innerHTML = META.SVGS[q.diagramKey];
      diagWrap.classList.remove('hidden');
    } else {
      diagWrap.innerHTML = '';
      diagWrap.classList.add('hidden');
    }

    // Options
    const optContainer = $('q-options-container');
    optContainer.innerHTML = '';
    item.shuffledOptions.forEach((opt) => {
      const isSelected = item.selectedId === opt.id;
      const card = document.createElement('div');
      card.className = `option-card${isSelected ? ' selected' : ''}`;
      card.setAttribute('role', 'radio');
      card.setAttribute('aria-checked', String(isSelected));
      card.setAttribute('tabindex', '0');
      card.innerHTML = `
        <div class="option-letter">${opt.letter}</div>
        <div class="option-body">${opt.html}</div>
      `;
      card.addEventListener('click', () => selectOption(opt.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectOption(opt.id);
        }
      });
      optContainer.appendChild(card);
    });

    $('btn-clear-choice').classList.toggle('hidden', !item.selectedId);

    // Scratchpad
    $('q-scratchpad').value = item.note || '';

    // Prev / Next buttons
    $('btn-prev-q').disabled = idx === 0;
    $('btn-next-q').textContent = idx === total - 1 ? 'Ke Ringkasan →' : 'Selanjutnya →';

    updateHeaderCounters();
  }

  function updateHeaderCounters() {
    if (!activeAttempt) return;
    const total = activeAttempt.items.length;
    const answered = activeAttempt.items.filter((it) => it.selectedId !== null).length;
    const flagged = activeAttempt.items.filter((it) => it.flagged).length;

    $('exam-answered-pill').textContent = `Terjawab: ${answered}/${total}`;
    $('exam-flagged-pill').textContent = `Flag: ${flagged}`;
    $('fab-answered-count').textContent = `${answered}/${total}`;
  }

  function renderExamSidebar() {
    if (!activeAttempt) return;
    const grid = $('exam-nav-grid');
    grid.innerHTML = '';

    let visibleCount = 0;
    activeAttempt.items.forEach((item, idx) => {
      if (navFilter === 'unanswered' && item.selectedId !== null) return;
      if (navFilter === 'flagged' && !item.flagged) return;
      visibleCount += 1;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-cell';
      if (item.selectedId !== null) btn.classList.add('answered');
      if (item.flagged) btn.classList.add('flagged');
      if (idx === activeAttempt.currentIndex) btn.classList.add('current');
      btn.innerHTML = `<span>${idx + 1}</span>`;
      btn.title = `Soal ${idx + 1}${item.selectedId ? ' (Terjawab)' : ' (Kosong)'}${item.flagged ? ' [Flag]' : ''}`;
      btn.addEventListener('click', () => {
        activeAttempt.currentIndex = idx;
        saveActive();
        renderCurrentQuestion();
        renderExamSidebar();
        $('exam-sidebar').classList.remove('open');
      });
      grid.appendChild(btn);
    });

    if (visibleCount === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;font-size:12.5px;color:var(--text-muted);text-align:center;padding:12px 0;">Tidak ada soal pada filter ini.</div>`;
    }
  }

  function selectOption(optionId) {
    if (!activeAttempt) return;
    const item = activeAttempt.items[activeAttempt.currentIndex];
    item.selectedId = optionId;
    saveActive();
    renderCurrentQuestion();
    renderExamSidebar();
  }

  function clearCurrentOption() {
    if (!activeAttempt) return;
    const item = activeAttempt.items[activeAttempt.currentIndex];
    item.selectedId = null;
    saveActive();
    renderCurrentQuestion();
    renderExamSidebar();
  }

  function toggleCurrentFlag() {
    if (!activeAttempt) return;
    const item = activeAttempt.items[activeAttempt.currentIndex];
    item.flagged = !item.flagged;
    saveActive();
    renderCurrentQuestion();
    renderExamSidebar();
  }

  // ==================== PRE-SUBMIT SUMMARY ====================
  function openSummaryView() {
    if (!activeAttempt) return;
    const total = activeAttempt.items.length;
    const answered = activeAttempt.items.filter((it) => it.selectedId !== null).length;
    const unanswered = total - answered;
    const flagged = activeAttempt.items.filter((it) => it.flagged).length;

    $('summary-mode-subtitle').textContent = `${activeAttempt.modeTitle} · Terjawab ${answered} dari ${total} soal (${flagged} ditandai Flag).`;

    const alertBox = $('summary-unanswered-alert');
    if (unanswered > 0) {
      alertBox.className = 'summary-alert warn';
      alertBox.innerHTML = `⚠️ Masih ada <strong>${unanswered} soal belum dijawab</strong>. Ingat: pada ujian komprehensif <strong>tidak ada pengurangan nilai</strong> untuk jawaban salah — sebaiknya isi seluruh soal sebelum mengumpulkan!`;
    } else {
      alertBox.className = 'summary-alert';
      alertBox.innerHTML = `✅ Seluruh <strong>${total} soal</strong> sudah terisi. Anda dapat meninjau ulang soal yang di-<em>flag</em> atau langsung mengumpulkan.`;
    }

    const tbody = $('summary-table-body');
    tbody.innerHTML = activeAttempt.items
      .map((item, idx) => {
        const chosenOpt = item.shuffledOptions.find((o) => o.id === item.selectedId);
        const statusHtml = chosenOpt
          ? `<span class="rev-status-badge st-correct">Terjawab (${chosenOpt.letter})</span>`
          : `<span class="rev-status-badge st-unanswered">Belum dijawab</span>`;
        const flagHtml = item.flagged
          ? `<span class="pill pill-flag">⚑ Ditandai</span>`
          : `<span style="color:var(--text-muted);font-size:12.5px;">—</span>`;
        return `
          <tr>
            <td><strong>Soal ${idx + 1}</strong></td>
            <td>${statusHtml}</td>
            <td>${flagHtml}</td>
            <td><button type="button" class="btn btn-ghost btn-sm jump-summary-btn" data-idx="${idx}">Buka Soal</button></td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('.jump-summary-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAttempt.currentIndex = Number(btn.dataset.idx);
        saveActive();
        enterExamView();
      });
    });

    showView('view-summary');
  }

  // ==================== FINALIZE & SCORING ====================
  function finalizeAttempt(autoSubmitted) {
    if (!activeAttempt) return;
    stopTimer();

    const completedAt = autoSubmitted ? Math.min(Date.now(), activeAttempt.endTime) : Date.now();
    const elapsedSec = Math.max(1, Math.min(activeAttempt.durationSec, Math.round((completedAt - activeAttempt.startedAt) / 1000)));

    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    const scoredItems = activeAttempt.items.map((item, idx) => {
      const q = QUESTION_BY_ID[item.questionId];
      const isUnanswered = item.selectedId === null;
      const isCorrect = !isUnanswered && item.selectedId === q.correctId;
      if (isUnanswered) unansweredCount += 1;
      else if (isCorrect) correctCount += 1;
      else wrongCount += 1;

      return {
        index: idx,
        questionId: item.questionId,
        category: q.category,
        evalKey: q.evalKey,
        shuffledOptions: item.shuffledOptions,
        selectedId: item.selectedId,
        correctId: q.correctId,
        flagged: item.flagged,
        note: item.note || '',
        isCorrect,
        isUnanswered
      };
    });

    const total = scoredItems.length;
    const grade = Number(((correctCount / total) * 100).toFixed(2));

    const resultRecord = {
      id: activeAttempt.id,
      mode: activeAttempt.mode,
      modeTitle: activeAttempt.modeTitle,
      startedAt: activeAttempt.startedAt,
      completedAt,
      elapsedSec,
      autoSubmitted: Boolean(autoSubmitted),
      total,
      correctCount,
      wrongCount,
      unansweredCount,
      grade,
      unlocked: false, // Pembahasan terkunci sampai donasi & bukti valid
      unlockMeta: null,
      items: scoredItems
    };

    const history = loadHistory();
    history.unshift(resultRecord);
    saveHistory(history);

    activeAttempt = null;
    saveActive();

    openReview(resultRecord);
  }

  // ==================== REVIEW, LOCK/UNLOCK & PEMBAHASAN ====================
  function openReview(record) {
    currentReview = record;
    revStatusFilter = 'all';
    revCategoryFilter = 'all';

    // Reset unlock form state
    selectedReceiptFile = null;
    if (receiptPreviewUrl) {
      URL.revokeObjectURL(receiptPreviewUrl);
      receiptPreviewUrl = null;
    }
    const form = $('unlock-payment-form');
    if (form) form.reset();
    $('receipt-preview-box').classList.add('hidden');
    $('receipt-preview-box').innerHTML = '';
    $('unlock-error-msg').classList.add('hidden');
    $('unlock-progress-msg').classList.add('hidden');

    $('review-autosubmit-banner').classList.toggle('hidden', !record.autoSubmitted);
    $('review-mode-kicker').textContent = record.modeTitle.toUpperCase();
    $('review-grade-big').textContent = record.grade.toFixed(1).replace('.', ',');
    $('rev-started').textContent = formatDateTime(record.startedAt);
    $('rev-state').textContent = record.autoSubmitted ? 'Selesai (Otomatis Waktu Habis)' : 'Selesai';
    $('rev-completed').textContent = formatDateTime(record.completedAt);
    $('rev-duration').textContent = formatDurationLabel(record.elapsedSec);
    $('rev-marks').textContent = `${record.correctCount}.00 / ${record.total}.00 (Tanpa Pengurangan Nilai)`;
    $('rev-breakdown').textContent = `${record.correctCount} Benar · ${record.wrongCount} Salah · ${record.unansweredCount} Kosong`;

    syncUnlockUI(record);
    if (record.unlocked) {
      renderReviewAnalytics(record);
      populateReviewCategoryDropdown(record);
      resetReviewFilterButtons();
      renderReviewNavAndCards();
    }

    showView('view-review');
  }

  function syncUnlockUI(record) {
    const unlocked = Boolean(record.unlocked);
    $('unlock-gate-card').classList.toggle('hidden', unlocked);
    $('review-locked-placeholder').classList.toggle('hidden', unlocked);
    $('unlocked-success-banner').classList.toggle('hidden', !unlocked);

    // Kunci bagian rincian benar/salah, analisis kategori, navigasi review, & ulangi soal salah
    $('review-analytics-card').classList.toggle('hidden', !unlocked);
    $('review-nav-card').classList.toggle('hidden', !unlocked);
    $('review-questions-list').classList.toggle('hidden', !unlocked);

    const wrongItems = record.items.filter((it) => !it.isCorrect);
    const retryBtn = $('btn-review-retry-wrong');
    if (unlocked && wrongItems.length > 0) {
      retryBtn.classList.remove('hidden');
      retryBtn.textContent = `🔁 Ulangi ${wrongItems.length} Soal Salah/Kosong`;
    } else {
      retryBtn.classList.add('hidden');
    }

    const printBtn = $('btn-print-review');
    if (unlocked) {
      printBtn.textContent = '🖨️ Unduh / Cetak PDF Pembahasan';
      const meta = record.unlockMeta || {};
      $('unlocked-status-info').textContent = meta.method
        ? `Bukti transaksi (${meta.method}, ${formatRupiah(meta.amount)}) terverifikasi. Rincian soal benar/salah, analisis kategori, pembahasan lengkap, dan unduh PDF kini terbuka.`
        : 'Review benar/salah dan pembahasan lengkap terbuka. Klik tombol di samping untuk mengunduh/menyimpan PDF.';
    } else {
      printBtn.textContent = '🔒 Buka Kunci untuk Unduh PDF';
      // Kosongkan DOM review saat terkunci agar status benar/salah per nomor tidak terbaca
      $('review-category-analytics').innerHTML = '';
      $('review-study-recommendations').innerHTML = '';
      $('review-nav-grid').innerHTML = '';
      $('review-questions-list').innerHTML = '';
    }
  }

  function renderReviewAnalytics(record) {
    const byEval = {};
    record.items.forEach((it) => {
      if (!byEval[it.evalKey]) {
        byEval[it.evalKey] = { total: 0, correct: 0 };
      }
      byEval[it.evalKey].total += 1;
      if (it.isCorrect) byEval[it.evalKey].correct += 1;
    });

    const benchMap = Object.fromEntries(META.DOSEN_EVAL.map((d) => [d.key, d]));
    const rows = Object.entries(byEval)
      .map(([evalKey, stat]) => {
        const userPct = (stat.correct / stat.total) * 100;
        const bench = benchMap[evalKey] || { rate: 40, courses: '-', tip: '' };
        return { evalKey, stat, userPct, bench };
      })
      .sort((a, b) => a.userPct - b.userPct);

    $('review-category-analytics').innerHTML = rows
      .map(
        (r) => `
      <div class="rev-cat-item">
        <div>
          <strong>${r.evalKey}</strong>
          <div style="font-size:11.5px;color:var(--text-muted);">${r.stat.correct}/${r.stat.total} benar</div>
        </div>
        <div class="rev-cat-bars">
          <div class="rev-bar-row" title="Skor Kamu: ${r.userPct.toFixed(0)}%">
            <div class="rev-bar-user" style="width:${r.userPct}%"></div>
          </div>
          <div class="rev-bar-row" title="Rata-rata Ketuntasan: ${r.bench.rate}%">
            <div class="rev-bar-bench" style="width:${r.bench.rate}%"></div>
          </div>
        </div>
        <div style="font-size:12px;text-align:right;font-variant-numeric:tabular-nums;">
          <div><strong style="color:var(--ugm-navy);">Kamu: ${r.userPct.toFixed(0)}%</strong></div>
          <div style="color:var(--text-muted);">Benchmark: ${r.bench.rate.toFixed(1).replace('.', ',')}%</div>
        </div>
      </div>
    `
      )
      .join('');

    const weak = rows.filter((r) => r.userPct < 60);
    const recoBox = $('review-study-recommendations');
    if (weak.length === 0) {
      recoBox.innerHTML = `<strong>🎉 Luar Biasa!</strong> Seluruh kategori pada percobaan ini sudah mencapai ketuntasan ≥ 60%. Pertahankan kecepatan pengerjaan ≤ 5 menit per soal.`;
    } else {
      recoBox.innerHTML = `
        <strong>📌 Rekomendasi Prioritas Belajar Menyeluruh (Semua Kategori &lt; 60%):</strong>
        <ul>
          ${weak
            .map(
              (w) =>
                `<li><strong>${w.evalKey}</strong> (${w.stat.correct}/${w.stat.total} benar) — Review mata kuliah: <em>${w.bench.courses}</em>. ${w.bench.tip}</li>`
            )
            .join('')}
        </ul>
      `;
    }
  }

  function populateReviewCategoryDropdown(record) {
    const sel = $('review-category-select');
    const cats = Array.from(new Set(record.items.map((it) => it.category)));
    sel.innerHTML = '<option value="all">Semua Kategori</option>' + cats.map((c) => `<option value="${c}">${c}</option>`).join('');
    sel.value = 'all';
  }

  function resetReviewFilterButtons() {
    document.querySelectorAll('.r-filter-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.rfilter === revStatusFilter);
    });
  }

  function itemMatchesReviewFilter(it) {
    if (revCategoryFilter !== 'all' && it.category !== revCategoryFilter) return false;
    if (revStatusFilter === 'correct') return it.isCorrect;
    if (revStatusFilter === 'wrong') return !it.isCorrect && !it.isUnanswered;
    if (revStatusFilter === 'unanswered') return it.isUnanswered;
    if (revStatusFilter === 'flagged') return it.flagged;
    return true;
  }

  function renderReviewNavAndCards() {
    if (!currentReview) return;
    const isUnlocked = Boolean(currentReview.unlocked);

    // Nav Grid
    const navGrid = $('review-nav-grid');
    navGrid.innerHTML = '';
    currentReview.items.forEach((it) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-cell';
      if (it.isCorrect) btn.classList.add('rev-correct');
      else if (it.isUnanswered) btn.classList.add('rev-unanswered');
      else btn.classList.add('rev-wrong');
      if (it.flagged) btn.classList.add('flagged');

      const visible = itemMatchesReviewFilter(it);
      if (!visible) btn.style.opacity = '0.32';

      btn.innerHTML = `<span>${it.index + 1}</span>`;
      btn.addEventListener('click', () => {
        if (!visible) {
          revStatusFilter = 'all';
          revCategoryFilter = 'all';
          $('review-category-select').value = 'all';
          resetReviewFilterButtons();
          renderReviewNavAndCards();
        }
        const target = $(`rev-card-${it.index}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      navGrid.appendChild(btn);
    });

    // Cards
    const listWrap = $('review-questions-list');
    const filtered = currentReview.items.filter(itemMatchesReviewFilter);

    if (filtered.length === 0) {
      listWrap.innerHTML = `<div class="panel-card" style="text-align:center;color:var(--text-muted);">Tidak ada soal yang cocok dengan filter yang dipilih.</div>`;
      return;
    }

    listWrap.innerHTML = filtered
      .map((it) => {
        const q = QUESTION_BY_ID[it.questionId];
        const statusClass = it.isCorrect ? 'is-correct' : it.isUnanswered ? 'is-unanswered' : 'is-wrong';
        const badgeClass = it.isCorrect ? 'st-correct' : it.isUnanswered ? 'st-unanswered' : 'st-wrong';
        const badgeLabel = it.isCorrect ? '✓ Benar (+1)' : it.isUnanswered ? '○ Tidak Dijawab (0)' : '✕ Salah (0)';

        const diagramHtml =
          q.diagramKey && META.SVGS[q.diagramKey]
            ? `<div class="q-diagram">${META.SVGS[q.diagramKey]}</div>`
            : '';

        const optionsHtml = it.shuffledOptions
          .map((opt) => {
            const isCorrectOpt = opt.id === it.correctId;
            const isUserOpt = opt.id === it.selectedId;
            let cls = 'rev-option';
            let tag = '';
            if (isUnlocked) {
              if (isCorrectOpt) {
                cls += ' opt-correct-ans';
                tag = isUserOpt ? '✓ Jawaban Kamu (Benar)' : '✓ Kunci Jawaban';
              } else if (isUserOpt && !isCorrectOpt) {
                cls += ' opt-user-wrong';
                tag = '✕ Pilihan Kamu';
              }
            } else {
              // Locked state: show what user picked without revealing correct answer if wrong
              if (isUserOpt && it.isCorrect) {
                cls += ' opt-correct-ans';
                tag = '✓ Jawaban Kamu (Benar)';
              } else if (isUserOpt && !it.isCorrect) {
                cls += ' opt-user-wrong';
                tag = '✕ Pilihan Kamu (Salah)';
              }
            }
            return `
              <div class="${cls}">
                <div class="option-letter">${opt.letter}</div>
                <div class="option-body">${opt.html}</div>
                ${tag ? `<span class="rev-opt-tag">${tag}</span>` : ''}
              </div>
            `;
          })
          .join('');

        const noteHtml = it.note
          ? `<div style="margin-top:8px;font-size:12.5px;color:var(--text-secondary);"><strong>Catatanmu:</strong> ${escapeHtml(it.note)}</div>`
          : '';

        const explanationAreaHtml = isUnlocked
          ? `
            <div class="explanation-box">
              <h4>Pembahasan (${q.id})</h4>
              <p style="margin:0 0 8px;"><strong>Konsep:</strong> ${q.explanation.concept}</p>
              <strong>Langkah Penyelesaian:</strong>
              <ol>${q.explanation.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
              <div class="exp-tip">⚡ <strong>Tips Cepat (&lt; 5 Menit):</strong> ${q.explanation.tip}</div>
            </div>
          `
          : `
            <div class="locked-explanation-box no-print">
              <span>🔒 <strong>Kunci Jawaban &amp; Pembahasan (${q.id}) Terkunci</strong> — Selesaikan donasi seikhlasnya &amp; unggah bukti transfer valid untuk membuka pembahasan lengkap.</span>
              <button type="button" class="btn btn-secondary btn-sm scroll-unlock-btn">Buka Kunci ↑</button>
            </div>
          `;

        return `
          <article class="rev-q-card ${statusClass}" id="rev-card-${it.index}">
            <div class="q-card-top">
              <div class="q-meta-left">
                <span class="q-number-badge">Soal ${it.index + 1}</span>
                <span class="q-category-pill">${q.category}</span>
                <span class="rev-status-badge ${badgeClass}">${badgeLabel}</span>
                ${it.flagged ? '<span class="pill pill-flag">⚑ Ditandai Flag</span>' : ''}
              </div>
              <span style="font-size:12px;color:var(--text-muted);">${q.courses}</span>
            </div>

            <div class="q-stem">${q.stemHtml}</div>
            ${diagramHtml}

            <div style="margin-top:10px;">${optionsHtml}</div>
            ${noteHtml}
            ${explanationAreaHtml}
          </article>
        `;
      })
      .join('');

    listWrap.querySelectorAll('.scroll-unlock-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('unlock-gate-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  // ==================== RECEIPT VALIDATION & UNLOCK ====================
  async function validateReceiptFile(file) {
    if (!file) return { ok: false, reason: 'Silakan unggah file bukti transaksi terlebih dahulu.' };
    if (file.size < 5120) {
      return { ok: false, reason: 'Ukuran file terlalu kecil (< 5 KB). Pastikan mengunggah gambar/PDF bukti transfer yang asli dan terbaca.' };
    }
    if (file.size > 5 * 1024 * 1024) {
      return { ok: false, reason: 'Ukuran file melebihi batas 5 MB.' };
    }

    const headerBuf = await file.slice(0, 12).arrayBuffer();
    const bytes = new Uint8Array(headerBuf);
    const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    const isPng = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
    const isPdf = bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46;
    const isRiff = bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46;
    const isWebp = isRiff && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50;

    if (!isJpeg && !isPng && !isWebp && !isPdf) {
      return { ok: false, reason: 'Format file tidak valid! Sistem mendeteksi file bukan gambar JPG/PNG/WEBP ataupun dokumen PDF asli.' };
    }

    if (isPdf) {
      return { ok: true, kind: 'PDF', summary: `${file.name} (${(file.size / 1024).toFixed(1)} KB)` };
    }

    // Check actual image decoding and minimum dimensions
    const dims = await new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve({ ok: true, w: img.naturalWidth, h: img.naturalHeight });
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve({ ok: false });
      };
      img.src = url;
    });

    if (!dims.ok) {
      return { ok: false, reason: 'File gambar bukti transfer rusak atau tidak dapat dibaca.' };
    }
    if (dims.w < 150 || dims.h < 150) {
      return { ok: false, reason: `Resolusi gambar (${dims.w}×${dims.h} px) terlalu kecil. Unggah tangkapan layar bukti transfer yang jelas (min. 150×150 px).` };
    }

    return {
      ok: true,
      kind: isJpeg ? 'JPG' : isPng ? 'PNG' : 'WEBP',
      summary: `${file.name} (${dims.w}×${dims.h} px, ${(file.size / 1024).toFixed(1)} KB)`
    };
  }

  function bindUnlockHandlers() {
    document.querySelectorAll('.copy-acc-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const val = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(val);
          const orig = btn.textContent;
          btn.textContent = 'Tersalin!';
          setTimeout(() => {
            btn.textContent = orig;
          }, 1500);
        } catch {
          alert(`Nomor tujuan: ${val}`);
        }
      });
    });

    document.querySelectorAll('.amt-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        $('inp-unlock-amount').value = chip.dataset.amt;
      });
    });

    $('inp-unlock-receipt').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      selectedReceiptFile = file || null;
      const preview = $('receipt-preview-box');
      $('unlock-error-msg').classList.add('hidden');

      if (receiptPreviewUrl) {
        URL.revokeObjectURL(receiptPreviewUrl);
        receiptPreviewUrl = null;
      }

      if (!file) {
        preview.classList.add('hidden');
        preview.innerHTML = '';
        return;
      }

      preview.classList.remove('hidden');
      if (file.type.startsWith('image/')) {
        receiptPreviewUrl = URL.createObjectURL(file);
        preview.innerHTML = `
          <img src="${receiptPreviewUrl}" alt="Pratinjau bukti transaksi" />
          <div>
            <strong>${escapeHtml(file.name)}</strong>
            <div style="font-size:12px;color:var(--text-muted);">${(file.size / 1024).toFixed(1)} KB</div>
          </div>
        `;
      } else {
        preview.innerHTML = `
          <div>📄</div>
          <div>
            <strong>${escapeHtml(file.name)}</strong>
            <div style="font-size:12px;color:var(--text-muted);">${(file.size / 1024).toFixed(1)} KB</div>
          </div>
        `;
      }
    });

    $('unlock-payment-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!currentReview) return;

      const errBox = $('unlock-error-msg');
      const progBox = $('unlock-progress-msg');
      const submitBtn = $('btn-submit-unlock');
      errBox.classList.add('hidden');
      progBox.classList.add('hidden');

      const method = $('inp-unlock-method').value;
      const amount = Number($('inp-unlock-amount').value || 0);

      if (!Number.isFinite(amount) || amount < 1000) {
        errBox.textContent = 'Mohon masukkan nominal donasi seikhlasnya (minimal Rp 1.000).';
        errBox.classList.remove('hidden');
        return;
      }

      submitBtn.disabled = true;
      progBox.textContent = '⏳ Memeriksa keaslian format dan header bukti transaksi...';
      progBox.classList.remove('hidden');

      const check = await validateReceiptFile(selectedReceiptFile);
      if (!check.ok) {
        submitBtn.disabled = false;
        progBox.classList.add('hidden');
        errBox.textContent = check.reason;
        errBox.classList.remove('hidden');
        return;
      }

      progBox.textContent = `⏳ Bukti ${check.kind} valid (${check.summary}). Membuka kunci review benar/salah & pembahasan lengkap...`;
      await new Promise((r) => setTimeout(r, 700));

      currentReview.unlocked = true;
      currentReview.unlockMeta = {
        method,
        amount,
        receiptSummary: check.summary,
        unlockedAt: Date.now()
      };
      updateHistoryRecord(currentReview);

      submitBtn.disabled = false;
      progBox.classList.add('hidden');
      syncUnlockUI(currentReview);
      renderReviewAnalytics(currentReview);
      populateReviewCategoryDropdown(currentReview);
      resetReviewFilterButtons();
      renderReviewNavAndCards();
    });

    $('btn-scroll-to-unlock').addEventListener('click', () => {
      $('unlock-gate-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ==================== HISTORY MODAL ====================
  function renderHistoryModal() {
    const history = loadHistory();
    const body = $('modal-history-body');
    if (history.length === 0) {
      body.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:24px 0;">Belum ada riwayat tryout yang tersimpan.</p>`;
      return;
    }

    body.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Mode Tryout</th>
              <th>Skor</th>
              <th>Nilai</th>
              <th>Pembahasan</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${history
              .map(
                (h, idx) => `
              <tr>
                <td>${formatDateTime(h.completedAt)}</td>
                <td>${h.modeTitle}${h.autoSubmitted ? ' <span class="pill pill-flag">Auto</span>' : ''}</td>
                <td>${h.correctCount}/${h.total}</td>
                <td><strong>${h.grade.toFixed(1).replace('.', ',')}</strong></td>
                <td>${h.unlocked ? '<span class="rev-status-badge st-correct">Terbuka</span>' : '<span class="rev-status-badge st-unanswered">Terkunci</span>'}</td>
                <td><button type="button" class="btn btn-primary btn-sm open-hist-btn" data-hidx="${idx}">Buka Review</button></td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    body.querySelectorAll('.open-hist-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rec = history[Number(btn.dataset.hidx)];
        closeModal('modal-history');
        if (rec) openReview(rec);
      });
    });
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    $('nav-brand-home').addEventListener('click', () => {
      showView('view-home');
      renderHomeExtras();
    });

    document.querySelectorAll('.start-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => startMode(btn.dataset.mode));
    });

    $('btn-resume-attempt').addEventListener('click', () => {
      const saved = loadActive();
      if (!saved) return;
      activeAttempt = saved;
      if (Math.ceil((activeAttempt.endTime - Date.now()) / 1000) <= 0) {
        finalizeAttempt(true);
      } else {
        enterExamView();
      }
    });

    $('btn-discard-attempt').addEventListener('click', () => {
      showConfirm(
        'Batalkan Sesi Tersimpan?',
        '<p>Progres jawaban dan sisa waktu pada sesi yang belum selesai akan dihapus.</p>',
        () => {
          activeAttempt = null;
          saveActive();
          renderHomeExtras();
        }
      );
    });

    // Exam controls
    $('chk-hide-category').addEventListener('change', (e) => {
      if (!activeAttempt) return;
      activeAttempt.hideCategory = e.target.checked;
      saveActive();
      renderCurrentQuestion();
    });

    $('btn-toggle-flag').addEventListener('click', toggleCurrentFlag);
    $('btn-clear-choice').addEventListener('click', clearCurrentOption);

    $('q-scratchpad').addEventListener('input', (e) => {
      if (!activeAttempt) return;
      activeAttempt.items[activeAttempt.currentIndex].note = e.target.value;
      saveActive();
    });

    $('btn-prev-q').addEventListener('click', () => {
      if (!activeAttempt || activeAttempt.currentIndex <= 0) return;
      activeAttempt.currentIndex -= 1;
      saveActive();
      renderCurrentQuestion();
      renderExamSidebar();
    });

    $('btn-next-q').addEventListener('click', () => {
      if (!activeAttempt) return;
      if (activeAttempt.currentIndex < activeAttempt.items.length - 1) {
        activeAttempt.currentIndex += 1;
        saveActive();
        renderCurrentQuestion();
        renderExamSidebar();
      } else {
        openSummaryView();
      }
    });

    document.querySelectorAll('.nav-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        navFilter = btn.dataset.filter;
        document.querySelectorAll('.nav-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderExamSidebar();
      });
    });

    $('btn-go-summary').addEventListener('click', openSummaryView);
    $('btn-exam-finish-early').addEventListener('click', openSummaryView);

    $('btn-back-to-exam').addEventListener('click', enterExamView);
    $('btn-submit-all-final').addEventListener('click', () => {
      if (!activeAttempt) return;
      const unanswered = activeAttempt.items.filter((it) => it.selectedId === null).length;
      const msg =
        unanswered > 0
          ? `<p>Masih terdapat <strong>${unanswered} soal belum dijawab</strong>. Tidak ada pengurangan nilai untuk jawaban salah. Yakin ingin mengumpulkan sekarang?</p>`
          : '<p>Seluruh soal sudah dijawab. Kumpulkan semua jawaban sekarang?</p>';
      showConfirm('Kumpulkan Jawaban Tryout?', msg, () => finalizeAttempt(false));
    });

    // Mobile drawer
    $('btn-open-nav-drawer').addEventListener('click', () => $('exam-sidebar').classList.add('open'));
    $('btn-close-nav-drawer').addEventListener('click', () => $('exam-sidebar').classList.remove('open'));

    // Review controls
    $('btn-review-home').addEventListener('click', () => {
      showView('view-home');
      renderHomeExtras();
    });

    $('btn-print-review').addEventListener('click', () => {
      if (!currentReview || !currentReview.unlocked) {
        $('unlock-gate-card').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      window.print();
    });

    $('btn-download-pdf-unlocked').addEventListener('click', () => {
      if (currentReview && currentReview.unlocked) window.print();
    });

    $('btn-review-retry-wrong').addEventListener('click', () => {
      if (!currentReview) return;
      const wrongIds = currentReview.items.filter((it) => !it.isCorrect).map((it) => it.questionId);
      if (wrongIds.length > 0) {
        startMode('wrong_retry', wrongIds);
      }
    });

    document.querySelectorAll('.r-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        revStatusFilter = btn.dataset.rfilter;
        resetReviewFilterButtons();
        renderReviewNavAndCards();
      });
    });

    $('review-category-select').addEventListener('change', (e) => {
      revCategoryFilter = e.target.value;
      renderReviewNavAndCards();
    });

    // Keyboard shortcuts during exam view
    document.addEventListener('keydown', (e) => {
      if ($('view-exam').classList.contains('hidden')) return;
      if (document.querySelector('.modal:not(.hidden)')) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;

      const k = e.key.toLowerCase();
      if (k === 'arrowleft') {
        e.preventDefault();
        $('btn-prev-q').click();
      } else if (k === 'arrowright') {
        e.preventDefault();
        $('btn-next-q').click();
      } else if (k === 'f') {
        e.preventDefault();
        toggleCurrentFlag();
      } else if (['a', 'b', 'c', 'd', '1', '2', '3', '4'].includes(k)) {
        const mapIdx = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 }[k];
        const opt = activeAttempt.items[activeAttempt.currentIndex].shuffledOptions[mapIdx];
        if (opt) selectOption(opt.id);
      }
    });
  }

  // ==================== BOOT ====================
  function init() {
    initTheme();
    setupModalHandlers();
    renderHomeStatic();
    bindEvents();
    bindUnlockHandlers();
    renderHomeExtras();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
