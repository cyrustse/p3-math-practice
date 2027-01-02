import { getLocalizedQuestions, getLocalizedStrandMeta } from './questions-en.js';
import { getStages, getChallenges } from './stages-data.js';
import { drawClock } from './svg-helpers.js';
import { generateDaily30Math } from './math-generator.js';
import {
  playSfx,
  setSfxEnabled,
  isSfxEnabled,
  speakText
} from './audio-engine.js';
import { getLang, setLang, t } from './i18n.js';

const STORAGE = {
  stars: 'p3_math_stars',
  streak: 'p3_math_streak',
  badges: 'p3_math_badges',
  stageScores: 'p3_math_stage_scores',
  stageWrongIds: 'p3_math_stage_wrong_ids',
  bankWrongIds: 'p3_math_bank_wrong_ids',
  dailyDates: 'p3_math_daily_dates'
};

function getTodayDateStr() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const state = {
  view: 'map',
  stars: Number(localStorage.getItem(STORAGE.stars) || 0),
  streak: Number(localStorage.getItem(STORAGE.streak) || 0),
  badges: JSON.parse(localStorage.getItem(STORAGE.badges) || '[]'),
  stageScores: JSON.parse(localStorage.getItem(STORAGE.stageScores) || '{}'),
  stageWrongIds: JSON.parse(localStorage.getItem(STORAGE.stageWrongIds) || '[]'),
  bankWrongIds: JSON.parse(localStorage.getItem(STORAGE.bankWrongIds) || '[]'),
  dailyDates: JSON.parse(localStorage.getItem(STORAGE.dailyDates) || '[]'),

  // Adventure Island state
  activeStage: null, // stage object or null (stage wrong review)
  stageList: [],
  stageIdx: 0,
  stageAnswered: false,
  stageSessionCorrect: 0,

  // Per-challenge interactive states
  selectedChoice: null,
  dialDigits: [0, 0, 0, 0, 0],
  sortSelectedItem: null,
  sortPlacements: {},
  eqInput: [],
  eqUsedIndices: [],
  pizzaSelected: new Set(),
  clockTotalMin: 540, // minutes from 0:00 (0..719 on 12h clock)

  // 150-Question Bank state
  bankMode: 'comprehensive', // 'comprehensive' | 'topic' | 'bank_wrong'
  selectedStrand: 'number',
  bankList: [],
  bankIdx: 0,
  bankAnswered: false,
  bankSelectedChoice: null,
  bankSessionResults: [],

  // Daily 30-Question Challenge state
  dailyList: [],
  dailyIdx: 0,
  dailyAnswered: false,
  dailySelectedChoice: null,
  dailySessionResults: []
};

const el = {
  starCount: document.getElementById('starCount'),
  streakCount: document.getElementById('streakCount'),
  badgeCount: document.getElementById('badgeCount'),
  wrongBadge: document.getElementById('wrongBadge'),
  sfxToggleBtn: document.getElementById('sfxToggleBtn'),
  langToggle: document.getElementById('langToggle'),

  viewMap: document.getElementById('view-map'),
  viewDaily: document.getElementById('view-daily'),
  viewPlay: document.getElementById('view-play'),
  viewBank: document.getElementById('view-bank'),
  viewPlayground: document.getElementById('view-playground'),
  viewBadges: document.getElementById('view-badges'),
  viewWrong: document.getElementById('view-wrong'),

  dailyMapBanner: document.getElementById('dailyMapBanner'),
  dailyTopBar: document.getElementById('dailyTopBar'),
  dailyQuestionArea: document.getElementById('dailyQuestionArea'),
  stagesGrid: document.getElementById('stagesGrid'),
  arenaCard: document.getElementById('arenaCard'),
  badgesGrid: document.getElementById('badgesGrid'),
  wrongHubCard: document.getElementById('wrongHubCard'),

  topicPanel: document.getElementById('topicPanel'),
  strandTabs: document.getElementById('strandTabs'),
  strandNotesCard: document.getElementById('strandNotesCard'),
  questionArea: document.getElementById('questionArea'),
  printModal: document.getElementById('printModal'),
  printArea: document.getElementById('print-area'),
  scratchCanvas: document.getElementById('scratchCanvas'),
  playgroundCanvas: document.getElementById('playgroundCanvas')
};

// Dynamic playground refresh hooks (assigned by initPlayground)
let refreshPgPizza = () => {};
let refreshPgClock = () => {};

function curQuestions() {
  return getLocalizedQuestions(getLang());
}

function curStrandMeta() {
  return getLocalizedStrandMeta(getLang());
}

function curStages() {
  return getStages(getLang());
}

function curChallenges() {
  return getChallenges(getLang());
}

function updateLangToggleUI() {
  const lang = getLang();
  el.langToggle.querySelectorAll('.lang-opt').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function applyStaticTranslations() {
  const setText = (id, text) => {
    const node = document.getElementById(id);
    if (node) node.textContent = text;
  };

  setText('brandTitle', t('brandTitle'));
  setText('brandSub', t('brandSub'));
  setText('streakLabel', t('streakLabel'));
  document.getElementById('starPill').title = t('starTitle');
  document.getElementById('streakPill').title = t('streakTitle');
  document.getElementById('badgePill').title = t('badgeTitle');
  el.sfxToggleBtn.textContent = isSfxEnabled() ? t('sfxOn') : t('sfxOff');

  document.getElementById('mainNav').setAttribute('aria-label', t('navAria'));
  setText('navMapBtn', t('navMap'));
  setText('navDailyBtn', t('navDaily'));
  setText('navBankBtn', t('navBank'));
  setText('navPlaygroundBtn', t('navPlayground'));
  setText('navBadgesBtn', t('navBadges'));
  setText('navWrongText', t('navWrong'));

  setText('mapHeroTitle', t('mapHeroTitle'));
  setText('mapHeroDesc', t('mapHeroDesc'));

  setText('bankCompBtn', t('bankComprehensiveBtn'));
  setText('bankTopicBtn', t('bankTopicBtn'));
  setText('openPrintModalBtn', t('bankPrintBtn'));

  setText('scratchTitle', t('scratchTitle'));
  setText('eraserBtn', t('eraserBtn'));
  setText('clearCanvasBtn', t('clearCanvasBtn'));
  setText('canvasTip', t('canvasTip'));
  const dotColors = [t('colorBlue'), t('colorRed'), t('colorBlack')];
  document.querySelectorAll('.scratch-tools .color-dot').forEach((dot, i) => {
    if (dotColors[i]) dot.title = dotColors[i];
  });

  setText('pgHeroTitle', t('pgHeroTitle'));
  setText('pgHeroDesc', t('pgHeroDesc'));
  setText('pgPizzaTitle', t('pgPizzaTitle'));
  setText('pgPizzaDesc', t('pgPizzaDesc'));
  document.querySelectorAll('#pgDenomPills .pill-btn').forEach((btn) => {
    btn.textContent = t('pgSlicePill', Number(btn.dataset.den));
  });
  setText('pgPizzaFillAll', t('pgPizzaFillAll'));
  setText('pgPizzaClear', t('pgPizzaClear'));

  setText('pgClockTitle', t('pgClockTitle'));
  setText('pgClockDesc', t('pgClockDesc'));
  setText('pgAmBtn', t('pgAmBtn'));
  setText('pgPmBtn', t('pgPmBtn'));
  setText('pgTime12Label', t('pgTime12Label'));
  setText('pgTime24Label', t('pgTime24Label'));
  document.querySelectorAll('#view-playground .clock-step-btn').forEach((btn) => {
    const delta = Number(btn.dataset.delta);
    btn.textContent = Math.abs(delta) === 60 ? t('clockStepHr', delta / 60) : t('clockStepMin', delta);
  });

  setText('pgBoardTitle', t('pgBoardTitle'));
  setText('pgBoardDesc', t('pgBoardDesc'));
  setText('pgEraserBtn', t('eraserBtn'));
  setText('pgClearCanvasBtn', t('pgClearCanvasBtn'));
  setText('pgSaveCanvasBtn', t('pgSaveCanvasBtn'));
  const pgSwatchTitles = [t('colorBlue'), t('colorRed'), t('colorGreen'), t('colorPurple'), t('colorBlack')];
  document.querySelectorAll('.swatch[data-pg-color]').forEach((sw, i) => {
    if (pgSwatchTitles[i]) sw.title = pgSwatchTitles[i];
  });

  setText('badgesHeroTitle', t('badgesHeroTitle'));
  setText('badgesHeroDesc', t('badgesHeroDesc'));

  setText('printModalTitle', t('printModalTitle'));
  setText('printModalDesc', t('printModalDesc'));
  setText('printStudentBtn', t('printStudentBtn'));
  setText('printTeacherBtn', t('printTeacherBtn'));
  setText('closePrintModalBtn', t('printCancelBtn'));

  updateLangToggleUI();
}

function switchLanguage(nextLang) {
  if (nextLang === getLang()) return;
  setLang(nextLang);
  applyStaticTranslations();

  // Re-localize active stage & challenge list by ID
  const stages = curStages();
  const challenges = curChallenges();
  if (state.activeStage) {
    state.activeStage = stages.find((s) => s.id === state.activeStage.id) || null;
  }
  if (state.stageList.length > 0) {
    state.stageList = state.stageList.map((item) => challenges.find((c) => c.id === item.id) || item);
  }

  // Re-localize 150-question bank list by ID
  const questions = curQuestions();
  if (state.bankList.length > 0) {
    state.bankList = state.bankList.map((item) => questions.find((q) => q.id === item.id) || item);
    state.bankSelectedChoice = null;
  }

  // Daily 30: regenerate in new language if active, otherwise clear so next visit generates fresh
  if (state.view === 'daily') {
    startDailyChallenge();
  } else {
    state.dailyList = [];
  }

  // Refresh Playground dynamic readouts
  refreshPgPizza();
  refreshPgClock();

  // Re-render current active view
  if (state.view === 'map') renderMap();
  else if (state.view === 'play') renderChallenge();
  else if (state.view === 'bank') {
    if (state.bankMode === 'topic') renderTopicPanel();
    renderBankQuestion();
  } else if (state.view === 'badges') renderBadges();
  else if (state.view === 'wrong') renderWrongHub();
}

function saveState() {
  localStorage.setItem(STORAGE.stars, String(state.stars));
  localStorage.setItem(STORAGE.streak, String(state.streak));
  localStorage.setItem(STORAGE.badges, JSON.stringify(state.badges));
  localStorage.setItem(STORAGE.stageScores, JSON.stringify(state.stageScores));
  localStorage.setItem(STORAGE.stageWrongIds, JSON.stringify(state.stageWrongIds));
  localStorage.setItem(STORAGE.bankWrongIds, JSON.stringify(state.bankWrongIds));
  localStorage.setItem(STORAGE.dailyDates, JSON.stringify(state.dailyDates));
  renderHUD();
}

function isTodayCheckedIn() {
  return state.dailyDates.includes(getTodayDateStr());
}

function recordTodayCheckIn() {
  const today = getTodayDateStr();
  if (!state.dailyDates.includes(today)) {
    state.dailyDates.push(today);
    saveState();
  }
}

function renderHUD() {
  el.starCount.textContent = state.stars;
  el.streakCount.textContent = state.streak;
  el.badgeCount.textContent = state.badges.length;
  el.wrongBadge.textContent = state.stageWrongIds.length + state.bankWrongIds.length;
}

function switchView(view) {
  state.view = view;
  document.querySelectorAll('.nav-btn[data-view]').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === view);
  });

  el.viewMap.classList.toggle('hidden', view !== 'map');
  el.viewDaily.classList.toggle('hidden', view !== 'daily');
  el.viewPlay.classList.toggle('hidden', view !== 'play');
  el.viewBank.classList.toggle('hidden', view !== 'bank');
  el.viewPlayground.classList.toggle('hidden', view !== 'playground');
  el.viewBadges.classList.toggle('hidden', view !== 'badges');
  el.viewWrong.classList.toggle('hidden', view !== 'wrong');

  if (view === 'map') renderMap();
  if (view === 'daily') {
    if (state.dailyList.length === 0) {
      startDailyChallenge();
    } else {
      renderDailyTopBar();
      renderDailyQuestion();
    }
  }
  if (view === 'badges') renderBadges();
  if (view === 'wrong') renderWrongHub();
  if (view === 'bank') {
    requestAnimationFrame(() => resizeCanvasClean(el.scratchCanvas));
    if (state.bankList.length === 0) {
      buildBankList();
      renderBankQuestion();
    }
  }
  if (view === 'playground') {
    requestAnimationFrame(() => resizeCanvasClean(el.playgroundCanvas));
  }
}

// ================= 1. Adventure Map =================
function renderDailyMapBanner() {
  const checked = isTodayCheckedIn();
  const totalDays = state.dailyDates.length;
  el.dailyMapBanner.classList.toggle('checked', checked);
  el.dailyMapBanner.innerHTML = `
    <div class="daily-banner-info">
      <h2>${t('dailyBannerTitle')}</h2>
      <p>${t('dailyBannerDesc')}</p>
      <div class="daily-status-row">
        <span class="daily-pill ${checked ? 'done' : 'pending'}">
          ${checked ? t('dailyDone') : t('dailyPending')}
        </span>
        <span class="daily-pill streak">${t('dailyStreak', totalDays)}</span>
      </div>
    </div>
    <button class="daily-cta-btn" id="startDailyFromMapBtn">
      ${checked ? t('dailyCtaAgain') : t('dailyCtaStart')}
    </button>
  `;

  document.getElementById('startDailyFromMapBtn').addEventListener('click', () => {
    playSfx('click');
    switchView('daily');
  });
}

function renderMap() {
  renderDailyMapBanner();
  const stages = curStages();
  const challenges = curChallenges();

  el.stagesGrid.innerHTML = stages.map((st) => {
    const best = state.stageScores[st.id] || 0;
    const total = challenges.filter((c) => c.stageId === st.id).length;
    const starsEarned = best >= total ? 3 : best >= 5 ? 2 : best >= 3 ? 1 : 0;
    const starStr = '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned);
    const hasBadge = state.badges.includes(st.id);

    return `
      <div class="stage-card" style="background:${st.bg}" data-stage="${st.id}">
        <div class="stage-top">
          <div class="stage-icon">${st.icon}</div>
          <div>
            <div class="stage-num" style="color:${st.color}">${t('stageNum', st.num, hasBadge)}</div>
            <div class="stage-title">${st.title}</div>
            <div class="stage-sub">${st.subtitle}</div>
          </div>
        </div>
        <div class="stage-footer">
          <div class="stage-stars" title="${t('stageBestTitle', best, total)}">${starStr} <span style="font-size:0.8rem;color:#475569;font-weight:700">(${best}/${total})</span></div>
          <span class="play-pill">${t('stageStartBtn')}</span>
        </div>
      </div>
    `;
  }).join('');

  el.stagesGrid.querySelectorAll('.stage-card').forEach((card) => {
    card.addEventListener('click', () => {
      playSfx('click');
      startStage(card.dataset.stage);
    });
  });
}

// ================= 2. Badges Wall =================
function renderBadges() {
  const stages = curStages();
  el.badgesGrid.innerHTML = stages.map((st) => {
    const unlocked = state.badges.includes(st.id);
    return `
      <div class="badge-card ${unlocked ? '' : 'locked'}">
        <div class="badge-emoji">${st.icon}</div>
        <div style="font-weight:900;font-size:1.05rem;">${st.badgeName}</div>
        <div style="font-size:0.84rem;color:#64748b;margin-top:4px;">
          ${unlocked ? t('badgeUnlocked') : t('badgeLocked', st.title)}
        </div>
      </div>
    `;
  }).join('');
}

// ================= 3. Mistake Review Hub =================
function renderWrongHub() {
  const sCount = state.stageWrongIds.length;
  const bCount = state.bankWrongIds.length;

  if (sCount === 0 && bCount === 0) {
    el.wrongHubCard.innerHTML = `
      <div style="text-align:center;padding:30px 10px;">
        <div style="font-size:3.2rem">🎉</div>
        <h2 style="margin:10px 0">${t('wrongEmptyTitle')}</h2>
        <p style="color:#64748b;margin-bottom:18px;">${t('wrongEmptyDesc')}</p>
        <button class="btn-primary" id="wrongEmptyBackBtn">${t('wrongEmptyBack')}</button>
      </div>
    `;
    document.getElementById('wrongEmptyBackBtn').addEventListener('click', () => switchView('map'));
    return;
  }

  el.wrongHubCard.innerHTML = `
    <div style="text-align:center;">
      <h2 style="font-size:1.45rem;color:#1d4ed8;">${t('wrongHubTitle')}</h2>
      <p style="color:#64748b;margin-top:4px;">${t('wrongHubDesc')}</p>
    </div>
    <div class="wrong-hub-grid">
      <div class="wrong-bucket-card">
        <div style="font-size:2.2rem;">🗺️</div>
        <div style="font-weight:900;font-size:1.1rem;margin-top:4px;">${t('wrongStageTitle')}</div>
        <div class="wrong-bucket-num">${t('wrongCount', sCount)}</div>
        <button class="btn-primary" id="reviewStageWrongBtn" ${sCount === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed"' : ''}>
          ${sCount > 0 ? t('wrongStageBtn') : t('wrongClearedBtn')}
        </button>
      </div>
      <div class="wrong-bucket-card">
        <div style="font-size:2.2rem;">📝</div>
        <div style="font-weight:900;font-size:1.1rem;margin-top:4px;">${t('wrongBankTitle')}</div>
        <div class="wrong-bucket-num">${t('wrongCount', bCount)}</div>
        <button class="btn-primary" id="reviewBankWrongBtn" ${bCount === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed"' : ''}>
          ${bCount > 0 ? t('wrongBankBtn') : t('wrongClearedBtn')}
        </button>
      </div>
    </div>
  `;

  const sBtn = document.getElementById('reviewStageWrongBtn');
  if (sBtn && sCount > 0) sBtn.addEventListener('click', startStageWrongReview);

  const bBtn = document.getElementById('reviewBankWrongBtn');
  if (bBtn && bCount > 0) {
    bBtn.addEventListener('click', () => {
      switchView('bank');
      switchBankMode('bank_wrong');
    });
  }
}

// ================= 4. Adventure Island Engine =================
function startStage(stageId) {
  state.activeStage = curStages().find((s) => s.id === stageId);
  state.stageList = curChallenges().filter((c) => c.stageId === stageId);
  state.stageIdx = 0;
  state.stageSessionCorrect = 0;
  showPlayArena();
  renderChallenge();
}

function startStageWrongReview() {
  state.activeStage = null;
  state.stageList = curChallenges().filter((c) => state.stageWrongIds.includes(c.id));
  state.stageIdx = 0;
  state.stageSessionCorrect = 0;
  showPlayArena();
  renderChallenge();
}

function showPlayArena() {
  state.view = 'play';
  el.viewMap.classList.add('hidden');
  el.viewDaily.classList.add('hidden');
  el.viewBank.classList.add('hidden');
  el.viewPlayground.classList.add('hidden');
  el.viewBadges.classList.add('hidden');
  el.viewWrong.classList.add('hidden');
  el.viewPlay.classList.remove('hidden');
}

function buildInteractivePizzaSvg(totalSlices, selectedSet, interactiveClass = 'pizza-slice') {
  const cx = 110, cy = 110, r = 90;
  let slices = '';
  for (let i = 0; i < totalSlices; i++) {
    const a1 = ((i * 360) / totalSlices - 90) * (Math.PI / 180);
    const a2 = (((i + 1) * 360) / totalSlices - 90) * (Math.PI / 180);
    const mid = (((i + 0.5) * 360) / totalSlices - 90) * (Math.PI / 180);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = 360 / totalSlices > 180 ? 1 : 0;
    const isSel = selectedSet.has(i);
    const fill = isSel ? '#fbbf24' : '#f8fafc';
    const px = cx + r * 0.55 * Math.cos(mid);
    const py = cy + r * 0.55 * Math.sin(mid);
    const px2 = cx + r * 0.34 * Math.cos(mid + 0.14);
    const py2 = cy + r * 0.34 * Math.sin(mid + 0.14);

    slices += `
      <g class="${interactiveClass}" data-slice="${i}">
        <path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z"
              fill="${fill}" stroke="#9a3412" stroke-width="2.5"/>
        ${isSel ? `<circle cx="${px}" cy="${py}" r="7.5" fill="#dc2626" opacity="0.9"/>
                   <circle cx="${px2}" cy="${py2}" r="4.5" fill="#16a34a" opacity="0.85"/>` : ''}
      </g>
    `;
  }
  return `
    <svg viewBox="0 0 220 220" class="pizza-svg">
      <circle cx="${cx}" cy="${cy}" r="${r + 9}" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
      ${slices}
      <circle cx="${cx}" cy="${cy}" r="5" fill="#9a3412"/>
    </svg>
  `;
}

function format12HourClock(totalMin) {
  const norm = ((totalMin % 720) + 720) % 720;
  let h = Math.floor(norm / 60);
  const m = norm % 60;
  if (h === 0) h = 12;
  return { h, m, text: `${h}:${String(m).padStart(2, '0')}` };
}

function resetPerChallengeState(c) {
  state.stageAnswered = false;
  state.selectedChoice = null;
  state.dialDigits = c.initialDigits ? [...c.initialDigits] : [0, 0, 0, 0, 0];
  state.sortSelectedItem = null;
  state.sortPlacements = {};
  state.eqInput = [];
  state.eqUsedIndices = [];
  state.pizzaSelected = new Set();
  if (c.type === 'clock_setter') {
    state.clockTotalMin = (c.startHour % 12) * 60 + c.startMin;
  }
}

function renderChallenge() {
  if (state.stageIdx >= state.stageList.length) {
    renderStageComplete();
    return;
  }

  const c = state.stageList[state.stageIdx];
  resetPerChallengeState(c);
  const total = state.stageList.length;
  const pct = Math.round((state.stageIdx / total) * 100);
  const stageLabel = state.activeStage
    ? `${state.activeStage.icon} ${state.activeStage.title}`
    : t('stageWrongReviewLabel');

  let interactiveHtml = '';

  if (c.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    interactiveHtml = `
      ${c.svg ? `<div class="svg-wrap">${c.svg()}</div>` : ''}
      <div class="options-grid">
        ${c.options
          .map(
            (opt, i) => `
          <button class="opt-btn" data-val="${opt}">
            <span class="opt-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;
  } else if (c.type === 'digit_dial') {
    const places = t('dialPlaces');
    interactiveHtml = `
      <div class="dial-board">
        <div class="dial-wheels">
          ${places
            .map(
              (pl, i) => `
            <div class="dial-col">
              <div class="dial-place">${pl}</div>
              <button class="dial-btn plus" data-idx="${i}" data-delta="1">＋</button>
              <div class="dial-val" id="dial-val-${i}">${state.dialDigits[i]}</div>
              <button class="dial-btn minus" data-idx="${i}" data-delta="-1">－</button>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="dial-preview" id="dialPreview">00 000</div>
        <button class="btn-secondary" id="resetDialBtn">${t('resetDialBtn')}</button>
      </div>
    `;
  } else if (c.type === 'sort_bins') {
    interactiveHtml = `
      <p class="sort-hint">${t('sortHint')}</p>
      <div class="sort-items" id="sortItems">
        ${c.items
          .map(
            (it) => `
          <button class="sort-chip" data-item="${it.id}">
            <span>${it.emoji}</span><span>${it.label}</span>
          </button>
        `
          )
          .join('')}
      </div>
      <div class="bins-grid" id="binsGrid">
        ${c.bins
          .map(
            (b) => `
          <div class="bin-box" data-bin="${b.id}">
            <div class="bin-title">${b.label}</div>
            <div class="bin-contents" id="bin-content-${b.id}"></div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;">
        <button class="btn-secondary" id="resetSortBtn">${t('resetSortBtn')}</button>
      </div>
    `;
  } else if (c.type === 'equation_builder') {
    interactiveHtml = `
      <div class="seq-slots" id="eqSlots">
        ${c.targetSequence.map((_, i) => `<div class="seq-slot" id="eq-slot-${i}">?</div>`).join('')}
      </div>
      <div class="eq-tiles" id="eqTiles">
        ${c.tiles
          .map(
            (tile, i) => `
          <button class="eq-tile-btn" data-tidx="${i}" data-val="${tile}">${tile}</button>
        `
          )
          .join('')}
      </div>
      <div style="text-align:center;margin-bottom:14px;display:flex;gap:8px;justify-content:center;">
        <button class="btn-secondary" id="undoEqBtn">${t('undoEqBtn')}</button>
        <button class="btn-secondary" id="clearEqBtn">${t('clearEqBtn')}</button>
      </div>
    `;
  } else if (c.type === 'pizza_fraction') {
    interactiveHtml = `
      <div class="pizza-lab">
        <div id="challengePizzaWrap">${buildInteractivePizzaSvg(c.totalSlices, state.pizzaSelected)}</div>
        <div class="pizza-counter" id="pizzaCounter">${t('pizzaSelected', 0, c.totalSlices)}</div>
        <button class="btn-secondary" id="clearPizzaBtn">${t('clearPizzaBtn')}</button>
      </div>
    `;
  } else if (c.type === 'clock_setter') {
    const clk = format12HourClock(state.clockTotalMin);
    interactiveHtml = `
      <div class="clock-lab">
        <div id="challengeClockWrap">${drawClock(clk.h, clk.m)}</div>
        <div class="clock-readout-pill" id="challengeClockReadout">${clk.text}</div>
        <div class="clock-controls">
          <button class="clock-step-btn" data-step="-15">${t('clockStepMin', -15)}</button>
          <button class="clock-step-btn" data-step="-5">${t('clockStepMin', -5)}</button>
          <button class="clock-step-btn" data-step="5">${t('clockStepMin', 5)}</button>
          <button class="clock-step-btn" data-step="15">${t('clockStepMin', 15)}</button>
        </div>
        <button class="btn-secondary" id="resetClockBtn">${t('resetClockBtn')}</button>
      </div>
    `;
  }

  el.arenaCard.innerHTML = `
    <div class="arena-top">
      <button class="back-btn" id="backMapBtn">${t('backToMap')}</button>
      <span style="font-weight:900;color:#1d4ed8">${stageLabel} ・ ${c.topic}</span>
      <span style="font-weight:800;color:#64748b">${t('levelCounter', state.stageIdx + 1, total)}</span>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="prompt-row">
      <div class="prompt-text">${c.prompt}</div>
      <button class="tts-btn" id="ttsPromptBtn" title="${t('ttsTitle')}">${t('ttsBtn')}</button>
    </div>

    ${interactiveHtml}

    <div class="action-row">
      <button class="btn-primary" id="submitChallengeBtn">${t('checkAnswerBtn')}</button>
      <button class="btn-primary hidden" id="nextChallengeBtn">
        ${state.stageIdx + 1 < total ? t('nextLevelBtn') : t('viewRewardBtn')}
      </button>
    </div>

    <div id="challengeFeedback" class="feedback-box hidden"></div>
  `;

  document.getElementById('backMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('ttsPromptBtn').addEventListener('click', () => speakText(c.prompt, getLang()));
  document.getElementById('submitChallengeBtn').addEventListener('click', () => handleChallengeSubmit(c));
  document.getElementById('nextChallengeBtn').addEventListener('click', () => {
    state.stageIdx += 1;
    renderChallenge();
  });

  bindChallengeEvents(c);
}

function bindChallengeEvents(c) {
  if (c.type === 'choice') {
    document.querySelectorAll('#arenaCard .opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.stageAnswered) return;
        playSfx('click');
        state.selectedChoice = btn.dataset.val;
        document.querySelectorAll('#arenaCard .opt-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else if (c.type === 'digit_dial') {
    const updateDialUI = () => {
      state.dialDigits.forEach((d, i) => {
        document.getElementById(`dial-val-${i}`).textContent = d;
      });
      const str = `${state.dialDigits[0]}${state.dialDigits[1]} ${state.dialDigits[2]}${state.dialDigits[3]}${state.dialDigits[4]}`;
      document.getElementById('dialPreview').textContent = str;
    };
    document.querySelectorAll('.dial-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.stageAnswered) return;
        const idx = Number(btn.dataset.idx);
        const delta = Number(btn.dataset.delta);
        state.dialDigits[idx] = (state.dialDigits[idx] + delta + 10) % 10;
        playSfx('pop');
        updateDialUI();
      });
    });
    document.getElementById('resetDialBtn').addEventListener('click', () => {
      if (state.stageAnswered) return;
      state.dialDigits = [0, 0, 0, 0, 0];
      playSfx('click');
      updateDialUI();
    });
  } else if (c.type === 'sort_bins') {
    const renderBins = () => {
      c.bins.forEach((b) => {
        const box = document.getElementById(`bin-content-${b.id}`);
        const placed = c.items.filter((it) => state.sortPlacements[it.id] === b.id);
        box.innerHTML = placed.map((it) => `<span class="bin-pill">${it.emoji} ${it.label}</span>`).join('');
      });
      document.querySelectorAll('.sort-chip').forEach((ch) => {
        const id = ch.dataset.item;
        ch.classList.toggle('active', state.sortSelectedItem === id);
        ch.classList.toggle('placed', Boolean(state.sortPlacements[id]));
      });
    };
    document.querySelectorAll('.sort-chip').forEach((ch) => {
      ch.addEventListener('click', () => {
        if (state.stageAnswered) return;
        playSfx('click');
        state.sortSelectedItem = ch.dataset.item;
        renderBins();
      });
    });
    document.querySelectorAll('.bin-box').forEach((bin) => {
      bin.addEventListener('click', () => {
        if (state.stageAnswered || !state.sortSelectedItem) return;
        state.sortPlacements[state.sortSelectedItem] = bin.dataset.bin;
        state.sortSelectedItem = null;
        playSfx('splash');
        renderBins();
      });
    });
    document.getElementById('resetSortBtn').addEventListener('click', () => {
      if (state.stageAnswered) return;
      state.sortPlacements = {};
      state.sortSelectedItem = null;
      playSfx('click');
      renderBins();
    });
  } else if (c.type === 'equation_builder') {
    const renderEq = () => {
      c.targetSequence.forEach((_, i) => {
        const slot = document.getElementById(`eq-slot-${i}`);
        if (state.eqInput[i] !== undefined) {
          slot.textContent = state.eqInput[i];
          slot.classList.add('filled');
        } else {
          slot.textContent = '?';
          slot.classList.remove('filled');
        }
      });
      document.querySelectorAll('.eq-tile-btn').forEach((btn) => {
        const tidx = Number(btn.dataset.tidx);
        btn.disabled = state.eqUsedIndices.includes(tidx);
      });
    };
    document.querySelectorAll('.eq-tile-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.stageAnswered) return;
        if (state.eqInput.length >= c.targetSequence.length) return;
        const tidx = Number(btn.dataset.tidx);
        if (state.eqUsedIndices.includes(tidx)) return;
        state.eqUsedIndices.push(tidx);
        state.eqInput.push(btn.dataset.val);
        playSfx('pop');
        renderEq();
      });
    });
    document.getElementById('undoEqBtn').addEventListener('click', () => {
      if (state.stageAnswered || state.eqInput.length === 0) return;
      state.eqInput.pop();
      state.eqUsedIndices.pop();
      playSfx('click');
      renderEq();
    });
    document.getElementById('clearEqBtn').addEventListener('click', () => {
      if (state.stageAnswered) return;
      state.eqInput = [];
      state.eqUsedIndices = [];
      playSfx('click');
      renderEq();
    });
  } else if (c.type === 'pizza_fraction') {
    const refreshPizza = () => {
      const wrap = document.getElementById('challengePizzaWrap');
      wrap.innerHTML = buildInteractivePizzaSvg(c.totalSlices, state.pizzaSelected);
      document.getElementById('pizzaCounter').textContent = t('pizzaSelected', state.pizzaSelected.size, c.totalSlices);
      wrap.querySelectorAll('.pizza-slice').forEach((g) => {
        g.addEventListener('click', () => {
          if (state.stageAnswered) return;
          const idx = Number(g.dataset.slice);
          if (state.pizzaSelected.has(idx)) state.pizzaSelected.delete(idx);
          else state.pizzaSelected.add(idx);
          playSfx('pop');
          refreshPizza();
        });
      });
    };
    refreshPizza();
    document.getElementById('clearPizzaBtn').addEventListener('click', () => {
      if (state.stageAnswered) return;
      state.pizzaSelected.clear();
      playSfx('click');
      refreshPizza();
    });
  } else if (c.type === 'clock_setter') {
    const refreshClock = () => {
      const clk = format12HourClock(state.clockTotalMin);
      document.getElementById('challengeClockWrap').innerHTML = drawClock(clk.h, clk.m);
      document.getElementById('challengeClockReadout').textContent = clk.text;
    };
    document.querySelectorAll('#arenaCard .clock-step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.stageAnswered) return;
        state.clockTotalMin = (state.clockTotalMin + Number(btn.dataset.step) + 720) % 720;
        playSfx('click');
        refreshClock();
      });
    });
    document.getElementById('resetClockBtn').addEventListener('click', () => {
      if (state.stageAnswered) return;
      state.clockTotalMin = (c.startHour % 12) * 60 + c.startMin;
      playSfx('click');
      refreshClock();
    });
  }
}

function handleChallengeSubmit(c) {
  if (state.stageAnswered) return;
  let isCorrect = false;

  if (c.type === 'choice') {
    if (!state.selectedChoice) return alert(t('alertPickOption'));
    isCorrect = state.selectedChoice === c.answer;
    document.querySelectorAll('#arenaCard .opt-btn').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.val === c.answer) btn.classList.add('correct');
      else if (btn.dataset.val === state.selectedChoice && !isCorrect) btn.classList.add('wrong');
    });
  } else if (c.type === 'digit_dial') {
    const val = Number(state.dialDigits.join(''));
    isCorrect = val === c.targetNumber;
  } else if (c.type === 'sort_bins') {
    if (Object.keys(state.sortPlacements).length < c.items.length) {
      return alert(t('alertSortAll', c.items.length));
    }
    isCorrect = c.items.every((it) => state.sortPlacements[it.id] === it.bin);
  } else if (c.type === 'equation_builder') {
    if (state.eqInput.length < c.targetSequence.length) {
      return alert(t('alertEqIncomplete'));
    }
    const accepted = c.acceptedSequences || [c.targetSequence];
    isCorrect = accepted.some((seq) => seq.every((v, i) => state.eqInput[i] === v));
  } else if (c.type === 'pizza_fraction') {
    isCorrect = state.pizzaSelected.size === c.targetNumerator;
  } else if (c.type === 'clock_setter') {
    const cur = format12HourClock(state.clockTotalMin);
    const targetH = c.targetHour % 12 === 0 ? 12 : c.targetHour % 12;
    isCorrect = cur.h === targetH && cur.m === c.targetMin;
  }

  state.stageAnswered = true;
  if (isCorrect) {
    state.stageSessionCorrect += 1;
    state.stars += 1;
    state.streak += 1;
    if (!state.activeStage) {
      state.stageWrongIds = state.stageWrongIds.filter((id) => id !== c.id);
    }
    playSfx('correct');
  } else {
    state.streak = 0;
    if (!state.stageWrongIds.includes(c.id)) state.stageWrongIds.push(c.id);
    playSfx('wrong');
  }
  saveState();

  const fb = document.getElementById('challengeFeedback');
  fb.classList.remove('hidden', 'ok', 'no');
  fb.classList.add(isCorrect ? 'ok' : 'no');
  fb.innerHTML = `
    <div class="feedback-title">
      ${isCorrect ? t('challengeCorrect') : t('challengeWrong')}
    </div>
    <div>${c.explanation}</div>
  `;

  document.getElementById('submitChallengeBtn').classList.add('hidden');
  document.getElementById('nextChallengeBtn').classList.remove('hidden');
}

function renderStageComplete() {
  const total = state.stageList.length;
  const ok = state.stageSessionCorrect;
  let newBadgeMsg = '';

  if (state.activeStage) {
    const prev = state.stageScores[state.activeStage.id] || 0;
    if (ok > prev) state.stageScores[state.activeStage.id] = ok;
    if (ok >= 5 && !state.badges.includes(state.activeStage.id)) {
      state.badges.push(state.activeStage.id);
      newBadgeMsg = `<div style="margin:12px 0;padding:12px;background:#fef3c7;border-radius:14px;font-weight:900;color:#92400e;">${t('newBadgeUnlocked', state.activeStage.badgeName)}</div>`;
    }
    saveState();
  }
  playSfx('win');

  const stageTitle = state.activeStage ? state.activeStage.title : t('stageWrongReviewTitle');
  el.arenaCard.innerHTML = `
    <div style="text-align:center;padding:24px 10px;">
      <div style="font-size:3.5rem">${ok >= 5 ? '🏆' : '🌟'}</div>
      <h2 style="font-size:1.6rem;margin:8px 0;">${t('stageCompleteTitle', stageTitle)}</h2>
      <div style="font-size:2.6rem;font-weight:900;color:#2563eb;margin:8px 0;">${ok} / ${total}</div>
      ${newBadgeMsg}
      <p style="color:#64748b;margin-bottom:20px;">
        ${ok >= 5 ? t('stageCompleteGreat') : t('stageCompleteTryAgain')}
      </p>
      <div class="action-row">
        <button class="btn-primary" id="doneMapBtn">${t('backMapBtn')}</button>
        <button class="btn-secondary" id="replayStageBtn">${t('replayBtn')}</button>
      </div>
    </div>
  `;

  document.getElementById('doneMapBtn').addEventListener('click', () => switchView('map'));
  document.getElementById('replayStageBtn').addEventListener('click', () => {
    if (state.activeStage) startStage(state.activeStage.id);
    else startStageWrongReview();
  });
}

// ================= 5. 150-Question Bank & A4 Print =================
function buildBankList() {
  const questions = curQuestions();
  if (state.bankMode === 'comprehensive') {
    state.bankList = questions.filter((q) => q.inComprehensive);
  } else if (state.bankMode === 'topic') {
    state.bankList = questions.filter((q) => q.strand === state.selectedStrand);
  } else {
    state.bankList = questions.filter((q) => state.bankWrongIds.includes(q.id));
  }
  state.bankIdx = 0;
  state.bankAnswered = false;
  state.bankSelectedChoice = null;
  state.bankSessionResults = [];
}

function switchBankMode(mode) {
  state.bankMode = mode;
  document.querySelectorAll('.sub-nav-btn[data-bank-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.bankMode === mode);
  });

  if (mode === 'topic') {
    el.topicPanel.classList.remove('hidden');
    renderTopicPanel();
  } else {
    el.topicPanel.classList.add('hidden');
  }

  buildBankList();
  renderBankQuestion();
}

function renderTopicPanel() {
  const strandMeta = curStrandMeta();
  const questions = curQuestions();

  el.strandTabs.innerHTML = Object.values(strandMeta)
    .map((s) => {
      const count = questions.filter((q) => q.strand === s.id).length;
      return `
        <button class="strand-btn ${s.id === state.selectedStrand ? 'active' : ''}" data-strand="${s.id}">
          ${s.icon} ${s.label} ${t('strandTabCount', count)}
        </button>
      `;
    })
    .join('');

  el.strandTabs.querySelectorAll('.strand-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playSfx('click');
      state.selectedStrand = btn.dataset.strand;
      renderTopicPanel();
      buildBankList();
      renderBankQuestion();
    });
  });

  const meta = strandMeta[state.selectedStrand];
  el.strandNotesCard.innerHTML = `
    <h3>${t('strandNotesTitle', meta.icon, meta.label)}</h3>
    <ul>
      ${meta.notes.map((n) => `<li>${n}</li>`).join('')}
    </ul>
  `;
}

function formatBankAnswerText(q) {
  if (q.type === 'fraction') return `${q.answer.n}/${q.answer.d}`;
  if (q.type === 'div_rem') return t('divRemFormat', q.answer.q, q.answer.r);
  if (q.type === 'number') return `${q.answer}${q.unit ? ' ' + q.unit : ''}`;
  return String(q.answer);
}

function buildStrandBreakdownHtml(results) {
  const strandMeta = curStrandMeta();
  return Object.values(strandMeta)
    .map((meta) => {
      const items = results.filter((r) => r.strand === meta.id);
      if (items.length === 0) return '';
      const ok = items.filter((r) => r.correct).length;
      return `
        <div class="breakdown-item">
          <div style="font-weight:800;color:${meta.color}">${meta.icon} ${meta.label}</div>
          <div style="font-size:1.1rem;font-weight:700;margin-top:4px">${t('breakdownCorrect', ok, items.length)}</div>
        </div>
      `;
    })
    .join('');
}

// Shared interactive question renderer (150-Question Bank + Daily 30 Challenge)
function renderInteractiveQuestion({
  container,
  prefix,
  q,
  idx,
  total,
  isAnswered,
  getSelectedChoice,
  setSelectedChoice,
  onSubmitResult,
  onNext,
  finishLabel = t('finishReportBtn')
}) {
  const meta = curStrandMeta()[q.strand];
  const pct = Math.round(((idx + (isAnswered() ? 1 : 0)) / total) * 100);

  let inputHtml = '';
  if (q.type === 'choice') {
    const letters = ['A', 'B', 'C', 'D'];
    inputHtml = `
      <div class="options-grid" id="${prefix}OptionsGrid">
        ${q.options
          .map(
            (opt, i) => `
          <button class="option-btn" data-val="${opt}">
            <span class="opt-letter">${letters[i]}</span>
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
        <input type="number" inputmode="numeric" id="${prefix}NumInput" class="num-input" placeholder="${t('inputNumPlaceholder')}" />
        ${q.unit ? `<span class="unit-text">${q.unit}</span>` : ''}
      </div>
    `;
  } else if (q.type === 'fraction') {
    inputHtml = `
      <div class="input-row">
        <div class="fraction-input-wrap">
          <input type="number" inputmode="numeric" id="${prefix}FracNum" class="frac-box" placeholder="${t('fracNumPlaceholder')}" />
          <div class="fraction-bar"></div>
          <input type="number" inputmode="numeric" id="${prefix}FracDen" class="frac-box" placeholder="${t('fracDenPlaceholder')}" />
        </div>
      </div>
    `;
  } else if (q.type === 'div_rem') {
    inputHtml = `
      <div class="input-row">
        <span class="unit-text">${t('divQLabel')}</span>
        <input type="number" inputmode="numeric" id="${prefix}DivQ" class="num-input" style="width:110px" placeholder="${t('divQPlaceholder')}" />
        <span class="unit-text">${t('divRLabel')}</span>
        <input type="number" inputmode="numeric" id="${prefix}DivR" class="num-input" style="width:110px" placeholder="${t('divRPlaceholder')}" />
      </div>
    `;
  }

  container.innerHTML = `
    <div class="q-top-bar">
      <div class="topic-badges">
        <span class="strand-badge" style="background:${meta.bg};color:${meta.color}">${meta.icon} ${q.strandLabel}</span>
        <span class="unit-badge">${q.topic}</span>
      </div>
      <div class="q-counter">${t('qCounter', idx + 1, total)}</div>
    </div>
    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="q-header-row">
      <div class="q-prompt">${q.prompt}</div>
      <button class="tts-btn" id="${prefix}TtsBtn" title="${t('ttsTitle')}">${t('ttsBtn')}</button>
    </div>

    ${q.svg ? `<div class="svg-box">${q.svg()}</div>` : ''}

    ${inputHtml}

    <div class="action-row" style="justify-content:flex-start;">
      <button class="btn-primary" id="${prefix}SubmitBtn">${t('submitBtn')}</button>
      <button class="btn-secondary hidden" id="${prefix}NextBtn">
        ${idx + 1 < total ? t('nextQBtn') : finishLabel}
      </button>
    </div>

    <div id="${prefix}FeedbackBox" class="feedback-box hidden"></div>
  `;

  const handleSubmit = () => {
    if (isAnswered()) return;
    let isCorrect = false;

    if (q.type === 'choice') {
      const sel = getSelectedChoice();
      if (!sel) return alert(t('alertPickOption'));
      isCorrect = sel === q.answer;
      container.querySelectorAll('.option-btn').forEach((btn) => {
        btn.disabled = true;
        if (btn.dataset.val === q.answer) btn.classList.add('correct');
        else if (btn.dataset.val === sel && !isCorrect) btn.classList.add('wrong');
      });
    } else if (q.type === 'number') {
      const inp = document.getElementById(`${prefix}NumInput`);
      const val = inp.value.trim();
      if (val === '') return alert(t('alertEnterNumber'));
      isCorrect = Number(val) === q.answer;
      inp.disabled = true;
    } else if (q.type === 'fraction') {
      const nEl = document.getElementById(`${prefix}FracNum`);
      const dEl = document.getElementById(`${prefix}FracDen`);
      const n = nEl.value.trim();
      const d = dEl.value.trim();
      if (n === '' || d === '') return alert(t('alertEnterFraction'));
      isCorrect = Number(n) === q.answer.n && Number(d) === q.answer.d;
      nEl.disabled = true;
      dEl.disabled = true;
    } else if (q.type === 'div_rem') {
      const qEl = document.getElementById(`${prefix}DivQ`);
      const rEl = document.getElementById(`${prefix}DivR`);
      const qv = qEl.value.trim();
      const rv = rEl.value.trim();
      if (qv === '' || rv === '') return alert(t('alertEnterDivRem'));
      isCorrect = Number(qv) === q.answer.q && Number(rv) === q.answer.r;
      qEl.disabled = true;
      rEl.disabled = true;
    }

    onSubmitResult(isCorrect);

    if (isCorrect) {
      state.stars += 1;
      state.streak += 1;
      playSfx('correct');
    } else {
      state.streak = 0;
      playSfx('wrong');
    }
    saveState();

    const fb = document.getElementById(`${prefix}FeedbackBox`);
    fb.classList.remove('hidden', 'ok', 'no');
    fb.classList.add(isCorrect ? 'ok' : 'no');
    const praise = state.streak >= 3 ? t('praiseStreak', state.streak) : t('praiseNormal');

    fb.innerHTML = `
      <div class="feedback-title">${isCorrect ? praise : t('wrongPrefix', formatBankAnswerText(q))}</div>
      <div><strong>${t('stepsHeading')}</strong></div>
      <ol class="steps-list">
        ${q.steps.map((s) => `<li>${s}</li>`).join('')}
      </ol>
    `;

    document.getElementById(`${prefix}SubmitBtn`).classList.add('hidden');
    document.getElementById(`${prefix}NextBtn`).classList.remove('hidden');
  };

  document.getElementById(`${prefix}TtsBtn`).addEventListener('click', () => speakText(q.prompt, getLang()));

  if (q.type === 'choice') {
    container.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (isAnswered()) return;
        playSfx('click');
        setSelectedChoice(btn.dataset.val);
        container.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  } else {
    container.querySelectorAll('input').forEach((inp) => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !isAnswered()) handleSubmit();
      });
    });
  }

  document.getElementById(`${prefix}SubmitBtn`).addEventListener('click', handleSubmit);
  document.getElementById(`${prefix}NextBtn`).addEventListener('click', onNext);
}

function renderBankQuestion() {
  if (state.bankList.length === 0) {
    el.questionArea.innerHTML = `
      <div class="summary-card">
        <div style="font-size:3rem">🎉</div>
        <h2>${t('bankWrongEmptyTitle')}</h2>
        <p style="color:#64748b;margin:10px 0 20px;">${t('bankWrongEmptyDesc')}</p>
        <button class="btn-primary" id="backToCompBtn">${t('bankBackToComp')}</button>
      </div>
    `;
    document.getElementById('backToCompBtn').addEventListener('click', () => switchBankMode('comprehensive'));
    return;
  }

  if (state.bankIdx >= state.bankList.length) {
    renderBankSummary();
    return;
  }

  const q = state.bankList[state.bankIdx];
  renderInteractiveQuestion({
    container: el.questionArea,
    prefix: 'bank',
    q,
    idx: state.bankIdx,
    total: state.bankList.length,
    isAnswered: () => state.bankAnswered,
    getSelectedChoice: () => state.bankSelectedChoice,
    setSelectedChoice: (v) => {
      state.bankSelectedChoice = v;
    },
    onSubmitResult: (isCorrect) => {
      state.bankAnswered = true;
      state.bankSessionResults.push({ id: q.id, strand: q.strand, correct: isCorrect });
      if (isCorrect) {
        if (state.bankMode === 'bank_wrong') {
          state.bankWrongIds = state.bankWrongIds.filter((id) => id !== q.id);
        }
      } else {
        if (!state.bankWrongIds.includes(q.id)) state.bankWrongIds.push(q.id);
      }
    },
    onNext: () => {
      state.bankIdx += 1;
      state.bankAnswered = false;
      state.bankSelectedChoice = null;
      renderBankQuestion();
    },
    finishLabel: t('finishReportBtn')
  });
}

function renderBankSummary() {
  const total = state.bankSessionResults.length;
  const correctCount = state.bankSessionResults.filter((r) => r.correct).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  playSfx('win');

  let msg = t('bankSummaryMsgLow');
  if (pct >= 90) msg = t('bankSummaryMsgHigh');
  else if (pct >= 75) msg = t('bankSummaryMsgMid');

  el.questionArea.innerHTML = `
    <div class="summary-card">
      <div style="font-size:3rem">${pct >= 80 ? '🏆' : '🌟'}</div>
      <h2>${t('bankSummaryTitle')}</h2>
      <div class="summary-score">${correctCount} / ${total}</div>
      <p style="font-weight:700;color:#475569;margin-bottom:14px">${msg}</p>
      <div class="strand-breakdown">${buildStrandBreakdownHtml(state.bankSessionResults)}</div>
      <div class="action-row">
        <button class="btn-primary" id="bankRetryBtn">${t('bankRetryBtn')}</button>
        ${state.bankWrongIds.length > 0 ? `<button class="btn-secondary" id="bankGoWrongBtn">${t('bankGoWrongBtn', state.bankWrongIds.length)}</button>` : ''}
      </div>
    </div>
  `;

  document.getElementById('bankRetryBtn').addEventListener('click', () => {
    buildBankList();
    renderBankQuestion();
  });
  const goWrongBtn = document.getElementById('bankGoWrongBtn');
  if (goWrongBtn) {
    goWrongBtn.addEventListener('click', () => switchBankMode('bank_wrong'));
  }
}

// ================= 5.5 Daily 30 Challenge =================
function renderDailyTopBar() {
  const checked = isTodayCheckedIn();
  const totalDays = state.dailyDates.length;
  el.dailyTopBar.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
      <strong style="color:#1d4ed8;font-size:1.05rem;">${t('dailyTopTitle')}</strong>
      <span class="daily-pill ${checked ? 'done' : 'pending'}">
        ${checked ? t('dailyDone') : t('dailyPending')}
      </span>
      <span class="daily-pill streak">${t('dailyStreak', totalDays)}</span>
    </div>
    <button class="btn-secondary" id="dailyRegenBtn" style="padding:7px 14px;font-size:0.86rem;">
      ${t('dailyRegenBtn')}
    </button>
  `;

  document.getElementById('dailyRegenBtn').addEventListener('click', () => {
    playSfx('click');
    startDailyChallenge();
  });
}

function startDailyChallenge() {
  state.dailyList = generateDaily30Math(getLang());
  state.dailyIdx = 0;
  state.dailyAnswered = false;
  state.dailySelectedChoice = null;
  state.dailySessionResults = [];
  renderDailyTopBar();
  renderDailyQuestion();
}

function renderDailyQuestion() {
  if (state.dailyIdx >= state.dailyList.length) {
    renderDailySummary();
    return;
  }

  const q = state.dailyList[state.dailyIdx];
  renderInteractiveQuestion({
    container: el.dailyQuestionArea,
    prefix: 'daily',
    q,
    idx: state.dailyIdx,
    total: state.dailyList.length,
    isAnswered: () => state.dailyAnswered,
    getSelectedChoice: () => state.dailySelectedChoice,
    setSelectedChoice: (v) => {
      state.dailySelectedChoice = v;
    },
    onSubmitResult: (isCorrect) => {
      state.dailyAnswered = true;
      state.dailySessionResults.push({ id: q.id, strand: q.strand, correct: isCorrect });
    },
    onNext: () => {
      state.dailyIdx += 1;
      state.dailyAnswered = false;
      state.dailySelectedChoice = null;
      renderDailyQuestion();
    },
    finishLabel: t('finishDailyBtn')
  });
}

function renderDailySummary() {
  recordTodayCheckIn();
  renderDailyTopBar();
  playSfx('win');

  const total = state.dailySessionResults.length;
  const correctCount = state.dailySessionResults.filter((r) => r.correct).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const today = getTodayDateStr();
  const totalDays = state.dailyDates.length;

  let msg = t('dailySummaryMsgLow');
  if (pct >= 90) msg = t('dailySummaryMsgHigh');
  else if (pct >= 75) msg = t('dailySummaryMsgMid');

  el.dailyQuestionArea.innerHTML = `
    <div class="summary-card">
      <div style="font-size:3.4rem">${pct >= 80 ? '🏆' : '🎉'}</div>
      <h2>${t('dailySummaryTitle')}</h2>
      <div class="summary-score">${correctCount} / ${total}</div>
      <div class="daily-checkin-banner">
        ${t('dailyCheckinSuccess', today, totalDays)}
      </div>
      <p style="font-weight:700;color:#475569;margin-bottom:16px">${msg}</p>
      <div class="strand-breakdown">${buildStrandBreakdownHtml(state.dailySessionResults)}</div>
      <div class="action-row">
        <button class="btn-primary" id="dailyReplayNewBtn">${t('dailyReplayNewBtn')}</button>
        <button class="btn-secondary" id="dailyBackMapBtn">${t('backMapBtn')}</button>
      </div>
    </div>
  `;

  document.getElementById('dailyReplayNewBtn').addEventListener('click', () => {
    playSfx('click');
    startDailyChallenge();
  });
  document.getElementById('dailyBackMapBtn').addEventListener('click', () => {
    playSfx('click');
    switchView('map');
  });
}

// ================= A4 Printable Worksheet =================
function generatePrintSheet(withAnswers) {
  const compQuestions = curQuestions().filter((q) => q.inComprehensive);
  const letters = ['A', 'B', 'C', 'D'];

  const qHtml = compQuestions
    .map((q, idx) => {
      let body = '';
      if (q.type === 'choice') {
        body = `<div class="print-options">${q.options.map((o, i) => `<div>${letters[i]}. ${o}</div>`).join('')}</div>`;
      } else if (q.type === 'fraction') {
        body = `<div class="print-blank">${t('printBlankFrac')}</div>`;
      } else if (q.type === 'div_rem') {
        body = `<div class="print-blank">${t('printBlankDivRem')}</div>`;
      } else {
        body = `<div class="print-blank">${t('printBlankNum', q.unit)}</div>`;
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
        <h1>${t('printAnswerTitle')}</h1>
      </div>
      ${compQuestions
        .map(
          (q, idx) => `
        <div class="print-q">
          <div class="print-q-title">${t('printAnsLabel', idx + 1, formatBankAnswerText(q))}</div>
          <div style="font-size:10.5pt;color:#333;">${t('printExpLabel', q.steps.join(' '))}</div>
        </div>
      `
        )
        .join('')}
    `;
  }

  el.printArea.innerHTML = `
    <div class="print-header">
      <h1>${t('printPaperTitle')}</h1>
      <div class="print-meta">
        <span>${t('printMetaName')}</span>
        <span>${t('printMetaDate')}</span>
        <span>${t('printMetaScore', compQuestions.length)}</span>
      </div>
    </div>
    ${qHtml}
    ${ansHtml}
  `;

  el.printModal.classList.add('hidden');
  setTimeout(() => window.print(), 150);
}

// ================= 6. Interactive Maths Playground =================
function initPlayground() {
  // (A) Fraction Pizza Maker
  let pgDen = 8;
  const pgSelected = new Set([0, 1, 2]);

  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

  const renderPgPizza = () => {
    const wrap = document.getElementById('pgPizzaSvg');
    wrap.innerHTML = buildInteractivePizzaSvg(pgDen, pgSelected, 'pizza-slice');
    const num = pgSelected.size;
    document.getElementById('pgFracText').textContent = `${num} / ${pgDen}`;
    let caption = t('pgPizzaSelected', num, pgDen);
    if (num === 0) caption = t('pgPizzaEmpty');
    else if (num === pgDen) caption = t('pgPizzaFull');
    else {
      const g = gcd(num, pgDen);
      if (g > 1) caption += t('pgPizzaSimplified', num / g, pgDen / g);
    }
    document.getElementById('pgFracCaption').textContent = caption;

    wrap.querySelectorAll('.pizza-slice').forEach((sl) => {
      sl.addEventListener('click', () => {
        const idx = Number(sl.dataset.slice);
        if (pgSelected.has(idx)) pgSelected.delete(idx);
        else pgSelected.add(idx);
        playSfx('pop');
        renderPgPizza();
      });
    });
  };
  refreshPgPizza = renderPgPizza;

  document.querySelectorAll('#pgDenomPills .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      pgDen = Number(btn.dataset.den);
      pgSelected.clear();
      document.querySelectorAll('#pgDenomPills .pill-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      playSfx('click');
      renderPgPizza();
    });
  });

  document.getElementById('pgPizzaFillAll').addEventListener('click', () => {
    for (let i = 0; i < pgDen; i++) pgSelected.add(i);
    playSfx('splash');
    renderPgPizza();
  });

  document.getElementById('pgPizzaClear').addEventListener('click', () => {
    pgSelected.clear();
    playSfx('click');
    renderPgPizza();
  });

  renderPgPizza();

  // (B) 12/24-Hour Clock Explorer
  let pgMinutes24 = 9 * 60; // 0..1439 (09:00)

  const renderPgClock = () => {
    const norm = ((pgMinutes24 % 1440) + 1440) % 1440;
    const h24 = Math.floor(norm / 60);
    const m = norm % 60;
    const isPm = h24 >= 12;
    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;
    const mStr = String(m).padStart(2, '0');

    document.getElementById('pgClockSvg').innerHTML = drawClock(h12, m);
    document.getElementById('pgTime12').textContent = t('pgTime12Format', isPm, h12, mStr);
    document.getElementById('pgTime24').textContent = `${String(h24).padStart(2, '0')}:${mStr}`;
    document.getElementById('pgAmBtn').classList.toggle('active', !isPm);
    document.getElementById('pgPmBtn').classList.toggle('active', isPm);
  };
  refreshPgClock = renderPgClock;

  document.getElementById('pgAmBtn').addEventListener('click', () => {
    if (pgMinutes24 >= 720) pgMinutes24 -= 720;
    playSfx('click');
    renderPgClock();
  });

  document.getElementById('pgPmBtn').addEventListener('click', () => {
    if (pgMinutes24 < 720) pgMinutes24 += 720;
    playSfx('click');
    renderPgClock();
  });

  document.querySelectorAll('#view-playground .clock-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      pgMinutes24 = (pgMinutes24 + Number(btn.dataset.delta) + 1440) % 1440;
      playSfx('click');
      renderPgClock();
    });
  });

  renderPgClock();
}

// ================= Shared Drawing Canvas Helper =================
function resizeCanvasClean(canvas) {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = window.devicePixelRatio || 1;
  if (canvas.width === Math.round(rect.width * dpr) && canvas.height === Math.round(rect.height * dpr)) return;
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
}

function attachDrawingCanvas(canvas, config) {
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let penColor = config.defaultColor;
  let isEraser = false;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  canvas.addEventListener('pointerdown', (e) => {
    resizeCanvasClean(canvas);
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const pos = getPos(e);
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = penColor;
    ctx.lineWidth = isEraser ? 20 : 3.2;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  });

  const stop = () => {
    drawing = false;
    ctx.closePath();
    ctx.globalCompositeOperation = 'source-over';
  };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);

  document.querySelectorAll(config.colorSelector).forEach((dot) => {
    dot.addEventListener('click', () => {
      isEraser = false;
      penColor = dot.dataset[config.colorAttr];
      document.querySelectorAll(config.colorSelector).forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      document.getElementById(config.eraserBtnId).classList.remove('active');
    });
  });

  document.getElementById(config.eraserBtnId).addEventListener('click', (e) => {
    isEraser = !isEraser;
    e.currentTarget.classList.toggle('active', isEraser);
  });

  document.getElementById(config.clearBtnId).addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    playSfx('click');
  });
}

// ================= Initialization =================
document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    playSfx('click');
    switchView(btn.dataset.view);
  });
});

document.querySelectorAll('.sub-nav-btn[data-bank-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    playSfx('click');
    switchBankMode(btn.dataset.bankMode);
  });
});

el.sfxToggleBtn.addEventListener('click', () => {
  const next = !isSfxEnabled();
  setSfxEnabled(next);
  el.sfxToggleBtn.textContent = next ? t('sfxOn') : t('sfxOff');
  if (next) playSfx('click');
});

el.langToggle.querySelectorAll('.lang-opt').forEach((btn) => {
  btn.addEventListener('click', () => {
    playSfx('click');
    switchLanguage(btn.dataset.lang);
  });
});

document.getElementById('openPrintModalBtn').addEventListener('click', () => {
  el.printModal.classList.remove('hidden');
});
document.getElementById('closePrintModalBtn').addEventListener('click', () => {
  el.printModal.classList.add('hidden');
});
document.getElementById('printStudentBtn').addEventListener('click', () => generatePrintSheet(false));
document.getElementById('printTeacherBtn').addEventListener('click', () => generatePrintSheet(true));

document.getElementById('pgSaveCanvasBtn').addEventListener('click', () => {
  const link = document.createElement('a');
  link.download = 'p3-math-vertical-work.png';
  link.href = el.playgroundCanvas.toDataURL('image/png');
  link.click();
  playSfx('splash');
});

attachDrawingCanvas(el.scratchCanvas, {
  defaultColor: '#1e3a8a',
  colorSelector: '.color-dot',
  colorAttr: 'color',
  eraserBtnId: 'eraserBtn',
  clearBtnId: 'clearCanvasBtn'
});

attachDrawingCanvas(el.playgroundCanvas, {
  defaultColor: '#1e3a8a',
  colorSelector: '.swatch[data-pg-color]',
  colorAttr: 'pgColor',
  eraserBtnId: 'pgEraserBtn',
  clearBtnId: 'pgClearCanvasBtn'
});

window.addEventListener('resize', () => {
  if (state.view === 'bank') resizeCanvasClean(el.scratchCanvas);
  if (state.view === 'playground') resizeCanvasClean(el.playgroundCanvas);
});

// Apply initial language (including ?lang=en / ?lang=zh or localStorage)
setLang(getLang());
applyStaticTranslations();
renderHUD();
renderMap();
initPlayground();
