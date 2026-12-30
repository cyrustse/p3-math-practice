import { QUESTIONS, STRAND_META } from './questions.js';

const STORAGE_KEYS = {
  stars: 'ahho_p3_stars',
  streak: 'ahho_p3_streak',
  wrongIds: 'ahho_p3_wrong_ids'
};

const state = {
  mode: 'comprehensive', // 'comprehensive' | 'topic' | 'wrong'
  selectedStrand: 'number',
  stars: Number(localStorage.getItem(STORAGE_KEYS.stars) || 0),
  streak: Number(localStorage.getItem(STORAGE_KEYS.streak) || 0),
  wrongIds: JSON.parse(localStorage.getItem(STORAGE_KEYS.wrongIds) || '[]'),
  list: [],
  currentIndex: 0,
  answered: false,
  selectedChoice: null,
  sessionResults: [] // { id, strand, correct }
};

const el = {
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  wrongCountBadge: document.getElementById('wrongCountBadge'),
  navWrongBadge: document.getElementById('navWrongBadge'),
  topicPanel: document.getElementById('topicPanel'),
  strandTabs: document.getElementById('strandTabs'),
  strandNotesCard: document.getElementById('strandNotesCard'),
  questionArea: document.getElementById('questionArea'),
  printModal: document.getElementById('printModal'),
  printArea: document.getElementById('print-area'),
  canvas: document.getElementById('scratchCanvas')
};

function saveStats() {
  localStorage.setItem(STORAGE_KEYS.stars, String(state.stars));
  localStorage.setItem(STORAGE_KEYS.streak, String(state.streak));
  localStorage.setItem(STORAGE_KEYS.wrongIds, JSON.stringify(state.wrongIds));
  renderHeaderStats();
}

function renderHeaderStats() {
  el.starCount.textContent = state.stars;
  el.streakCount.textContent = state.streak;
  el.wrongCountBadge.textContent = state.wrongIds.length;
  el.navWrongBadge.textContent = state.wrongIds.length;
}

function buildQuestionList() {
  if (state.mode === 'comprehensive') {
    state.list = QUESTIONS.filter((q) => q.inComprehensive);
  } else if (state.mode === 'topic') {
    state.list = QUESTIONS.filter((q) => q.strand === state.selectedStrand);
  } else {
    state.list = QUESTIONS.filter((q) => state.wrongIds.includes(q.id));
  }
  state.currentIndex = 0;
  state.answered = false;
  state.selectedChoice = null;
  state.sessionResults = [];
}

function switchMode(mode) {
  state.mode = mode;
  document.querySelectorAll('.nav-btn[data-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  if (mode === 'topic') {
    el.topicPanel.classList.remove('hidden');
    renderTopicPanel();
  } else {
    el.topicPanel.classList.add('hidden');
  }

  buildQuestionList();
  renderCurrentQuestion();
}

function renderTopicPanel() {
  el.strandTabs.innerHTML = Object.values(STRAND_META)
    .map(
      (s) => `
      <button class="strand-btn ${s.id === state.selectedStrand ? 'active' : ''}" data-strand="${s.id}">
        ${s.icon} ${s.label}
      </button>
    `
    )
    .join('');

  el.strandTabs.querySelectorAll('.strand-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedStrand = btn.dataset.strand;
      renderTopicPanel();
      buildQuestionList();
      renderCurrentQuestion();
    });
  });

  const meta = STRAND_META[state.selectedStrand];
  el.strandNotesCard.innerHTML = `
    <h3>${meta.icon} ${meta.label}｜溫習重點小貼士</h3>
    <ul>
      ${meta.notes.map((n) => `<li>${n}</li>`).join('')}
    </ul>
  `;
}

function speakText(text) {
  if (!('speechSynthesis' in window)) {
    alert('你而家用緊嘅瀏覽器暫時未支援語音讀題功能。');
    return;
  }
  window.speechSynthesis.cancel();
  const clean = text.replace(/\//g, ' 分之 ').replace(/−/g, ' 減 ').replace(/×/g, ' 乘 ').replace(/÷/g, ' 除 ');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = 'zh-HK';
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

function formatAnswerText(q) {
  if (q.type === 'fraction') return `${q.answer.n}/${q.answer.d}`;
  if (q.type === 'div_rem') return `${q.answer.q} 餘 ${q.answer.r}`;
  if (q.type === 'number') return `${q.answer}${q.unit ? ' ' + q.unit : ''}`;
  return String(q.answer);
}

function renderCurrentQuestion() {
  if (state.list.length === 0) {
    if (state.mode === 'wrong') {
      el.questionArea.innerHTML = `
        <div class="summary-card">
          <div style="font-size:3rem">🎉</div>
          <h2>錯題重溫本暫時清空！</h2>
          <p style="color:#64748b;margin:10px 0 20px;">暫時冇錯題需要重溫，做得非常好！</p>
          <button class="btn-primary" id="backToCompBtn">去做綜合 25 題練習</button>
        </div>
      `;
      document.getElementById('backToCompBtn').addEventListener('click', () => switchMode('comprehensive'));
    }
    return;
  }

  if (state.currentIndex >= state.list.length) {
    renderSummary();
    return;
  }

  const q = state.list[state.currentIndex];
  const meta = STRAND_META[q.strand];
  const total = state.list.length;
  const pct = Math.round(((state.currentIndex + (state.answered ? 1 : 0)) / total) * 100);

  let inputHtml = '';
  if (q.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    inputHtml = `
      <div class="options-grid" id="optionsGrid">
        ${q.options
          .map(
            (opt, idx) => `
          <button class="option-btn" data-val="${opt}">
            <span class="opt-letter">${letters[idx]}</span>
            <span>${opt}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (q.type === 'number') {
    inputHtml = `
      <div class="input-row">
        <input type="number" inputmode="numeric" id="numInput" class="num-input" placeholder="輸入答案" />
        ${q.unit ? `<span class="unit-text">${q.unit}</span>` : ''}
      </div>
    `;
  } else if (q.type === 'fraction') {
    inputHtml = `
      <div class="input-row">
        <div class="fraction-input-wrap">
          <input type="number" inputmode="numeric" id="fracNum" class="frac-box" placeholder="分子" />
          <div class="fraction-bar"></div>
          <input type="number" inputmode="numeric" id="fracDen" class="frac-box" placeholder="分母" />
        </div>
      </div>
    `;
  } else if (q.type === 'div_rem') {
    inputHtml = `
      <div class="input-row">
        <span class="unit-text">商：</span>
        <input type="number" inputmode="numeric" id="divQ" class="num-input" style="width:110px" placeholder="商" />
        <span class="unit-text">…… 餘：</span>
        <input type="number" inputmode="numeric" id="divR" class="num-input" style="width:110px" placeholder="餘數" />
      </div>
    `;
  }

  el.questionArea.innerHTML = `
    <div class="q-top-bar">
      <div class="topic-badges">
        <span class="strand-badge" style="background:${meta.bg};color:${meta.color}">${meta.icon} ${q.strandLabel}</span>
        <span class="unit-badge">${q.topic}</span>
      </div>
      <div class="q-counter">第 ${state.currentIndex + 1} / ${total} 題</div>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="q-header-row">
      <div class="q-prompt">${q.prompt}</div>
      <button class="tts-btn" id="ttsBtn" title="廣東話讀題">🔊 讀題</button>
    </div>

    ${q.svg ? `<div class="svg-box">${q.svg()}</div>` : ''}

    ${inputHtml}

    <div class="action-row">
      <button class="btn-primary" id="submitBtn">提交答案 ✓</button>
      <button class="btn-secondary hidden" id="nextBtn">
        ${state.currentIndex + 1 < total ? '下一題 →' : '查看成績單 🏆'}
      </button>
    </div>

    <div id="feedbackBox" class="feedback-box hidden"></div>
  `;

  document.getElementById('ttsBtn').addEventListener('click', () => speakText(q.prompt));

  if (q.type === 'choice') {
    document.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.answered) return;
        state.selectedChoice = btn.dataset.val;
        document.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else {
    const firstInput = el.questionArea.querySelector('input');
    if (firstInput) firstInput.focus();
    el.questionArea.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !state.answered) handleSubmit();
      });
    });
  }

  document.getElementById('submitBtn').addEventListener('click', handleSubmit);
  document.getElementById('nextBtn').addEventListener('click', () => {
    state.currentIndex += 1;
    state.answered = false;
    state.selectedChoice = null;
    renderCurrentQuestion();
  });
}

function handleSubmit() {
  if (state.answered) return;
  const q = state.list[state.currentIndex];
  let isCorrect = false;

  if (q.type === 'choice') {
    if (!state.selectedChoice) {
      alert('請先揀一個答案呀！');
      return;
    }
    isCorrect = state.selectedChoice === q.answer;
    document.querySelectorAll('.option-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === q.answer) btn.classList.add('correct');
      else if (btn.dataset.val === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (q.type === 'number') {
    const val = document.getElementById('numInput').value.trim();
    if (val === '') {
      alert('請輸入數字答案！');
      return;
    }
    isCorrect = Number(val) === q.answer;
    document.getElementById('numInput').disabled = true;
  } else if (q.type === 'fraction') {
    const n = document.getElementById('fracNum').value.trim();
    const d = document.getElementById('fracDen').value.trim();
    if (n === '' || d === '') {
      alert('請填寫分子同分母！');
      return;
    }
    isCorrect = Number(n) === q.answer.n && Number(d) === q.answer.d;
    document.getElementById('fracNum').disabled = true;
    document.getElementById('fracDen').disabled = true;
  } else if (q.type === 'div_rem') {
    const qv = document.getElementById('divQ').value.trim();
    const rv = document.getElementById('divR').value.trim();
    if (qv === '' || rv === '') {
      alert('請填寫商同餘數！');
      return;
    }
    isCorrect = Number(qv) === q.answer.q && Number(rv) === q.answer.r;
    document.getElementById('divQ').disabled = true;
    document.getElementById('divR').disabled = true;
  }

  state.answered = true;
  state.sessionResults.push({ id: q.id, strand: q.strand, correct: isCorrect });

  if (isCorrect) {
    state.stars += 1;
    state.streak += 1;
    if (state.mode === 'wrong') {
      state.wrongIds = state.wrongIds.filter((id) => id !== q.id);
    }
  } else {
    state.streak = 0;
    if (!state.wrongIds.includes(q.id)) {
      state.wrongIds.push(q.id);
    }
  }
  saveStats();

  const fb = document.getElementById('feedbackBox');
  fb.classList.remove('hidden', 'ok', 'no');
  fb.classList.add(isCorrect ? 'ok' : 'no');
  const praise =
    state.streak >= 3
      ? `🌟 好犀利！連對 ${state.streak} 題，加 1 粒星！`
      : '🎉 答啱喇！做得好好，加 1 粒星！';

  fb.innerHTML = `
    <div class="feedback-title">${isCorrect ? praise : `💡 差少少呀！正確答案係：${formatAnswerText(q)}`}</div>
    <div><strong>解題步驟：</strong></div>
    <ol class="steps-list">
      ${q.steps.map((s) => `<li>${s}</li>`).join('')}
    </ol>
  `;

  document.getElementById('submitBtn').classList.add('hidden');
  document.getElementById('nextBtn').classList.remove('hidden');
}

function renderSummary() {
  const total = state.sessionResults.length;
  const correctCount = state.sessionResults.filter((r) => r.correct).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  let msg = '繼續努力，多溫習錯題一定會越做越好！💪';
  if (pct >= 90) msg = '太出色喇！小三數學難唔到你！🏆';
  else if (pct >= 75) msg = '表現好好！睇返答錯嘅題目就更完美！🌟';

  const breakdownHtml = Object.values(STRAND_META)
    .map((meta) => {
      const items = state.sessionResults.filter((r) => r.strand === meta.id);
      if (items.length === 0) return '';
      const ok = items.filter((r) => r.correct).length;
      return `
        <div class="breakdown-item">
          <div style="font-weight:800;color:${meta.color}">${meta.icon} ${meta.label}</div>
          <div style="font-size:1.1rem;font-weight:700;margin-top:4px">${ok} / ${items.length} 題答對</div>
        </div>
      `;
    })
    .join('');

  el.questionArea.innerHTML = `
    <div class="summary-card">
      <div style="font-size:3rem">${pct >= 80 ? '🏆' : '🌟'}</div>
      <h2>練習完成！</h2>
      <div class="summary-score">${correctCount} / ${total}</div>
      <p style="font-weight:700;color:#475569;margin-bottom:14px">${msg}</p>
      <div class="strand-breakdown">${breakdownHtml}</div>
      <div class="action-row" style="justify-content:center">
        <button class="btn-primary" id="retryBtn">🔄 再做一次</button>
        ${state.wrongIds.length > 0 ? `<button class="btn-secondary" id="goWrongBtn">📕 去錯題重溫本 (${state.wrongIds.length})</button>` : ''}
      </div>
    </div>
  `;

  document.getElementById('retryBtn').addEventListener('click', () => {
    buildQuestionList();
    renderCurrentQuestion();
  });
  const goWrongBtn = document.getElementById('goWrongBtn');
  if (goWrongBtn) {
    goWrongBtn.addEventListener('click', () => switchMode('wrong'));
  }
}

// ================= 草稿紙 / 直式畫板 =================
function initScratchpad() {
  const canvas = el.canvas;
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let penColor = '#1e3a8a';
  let isEraser = false;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const pos = getPos(e);
    ctx.strokeStyle = isEraser ? '#ffffff' : penColor;
    ctx.lineWidth = isEraser ? 18 : 3;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  });

  const stop = () => {
    drawing = false;
    ctx.closePath();
  };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);

  document.querySelectorAll('.color-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      isEraser = false;
      penColor = dot.dataset.color;
      document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      document.getElementById('eraserBtn').classList.remove('active');
    });
  });

  document.getElementById('eraserBtn').addEventListener('click', (e) => {
    isEraser = !isEraser;
    e.currentTarget.classList.toggle('active', isEraser);
  });

  document.getElementById('clearCanvasBtn').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });
}

// ================= A4 列印試卷 =================
function generatePrintSheet(withAnswers) {
  const compQuestions = QUESTIONS.filter((q) => q.inComprehensive);
  const letters = ['A', 'B', 'C', 'D'];

  const qHtml = compQuestions
    .map((q, idx) => {
      let body = '';
      if (q.type === 'choice') {
        body = `<div class="print-options">${q.options.map((o, i) => `<div>${letters[i]}. ${o}</div>`).join('')}</div>`;
      } else if (q.type === 'fraction') {
        body = `<div class="print-blank">答：_______ / _______</div>`;
      } else if (q.type === 'div_rem') {
        body = `<div class="print-blank">答：商 _________ …… 餘 _________</div>`;
      } else {
        body = `<div class="print-blank">答：____________________ ${q.unit || ''}</div>`;
      }
      return `
        <div class="print-q">
          <div class="print-q-title">${idx + 1}. [${q.topic}] ${q.prompt}</div>
          ${q.svg ? `<div class="print-svg">${q.svg()}</div>` : ''}
          ${body}
        </div>
      `;
    })
    .join('');

  let ansHtml = '';
  if (withAnswers) {
    ansHtml = `
      <div class="page-break"></div>
      <div class="print-header">
        <h1>香港小學三年級數學科綜合練習卷（參考答案及解析）</h1>
      </div>
      ${compQuestions
        .map(
          (q, idx) => `
        <div class="print-q">
          <div class="print-q-title">${idx + 1}. 答案：${formatAnswerText(q)}</div>
          <div style="font-size:10.5pt;color:#333;">解析：${q.steps.join(' ')}</div>
        </div>
      `
        )
        .join('')}
    `;
  }

  el.printArea.innerHTML = `
    <div class="print-header">
      <h1>香港小學三年級數學科綜合練習卷</h1>
      <div class="print-meta">
        <span>姓名：____________</span>
        <span>日期：____ 年 ____ 月 ____ 日</span>
        <span>得分：______ / ${compQuestions.length}</span>
      </div>
    </div>
    ${qHtml}
    ${ansHtml}
  `;

  el.printModal.classList.add('hidden');
  setTimeout(() => window.print(), 150);
}

// ================= 初始化 =================
document.querySelectorAll('.nav-btn[data-mode]').forEach((btn) => {
  btn.addEventListener('click', () => switchMode(btn.dataset.mode));
});

document.getElementById('openPrintModalBtn').addEventListener('click', () => {
  el.printModal.classList.remove('hidden');
});
document.getElementById('closePrintModalBtn').addEventListener('click', () => {
  el.printModal.classList.add('hidden');
});
document.getElementById('printStudentBtn').addEventListener('click', () => generatePrintSheet(false));
document.getElementById('printTeacherBtn').addEventListener('click', () => generatePrintSheet(true));

renderHeaderStats();
buildQuestionList();
renderCurrentQuestion();
initScratchpad();
