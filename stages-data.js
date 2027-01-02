// HK EDB P3 Mathematics: 5 Adventure Islands × 6 Levels = 30 Interactive & Visual Challenges (Bilingual ZH / EN)
import {
  drawBeaker,
  drawRulerPencil,
  drawFractionCircle,
  drawShape,
  drawCompassMap,
  drawBarChart
} from './svg-helpers.js';
import { getLang } from './i18n.js';

export const STAGES = [
  {
    id: 'stage1',
    num: 1,
    title: '五位數密碼島',
    subtitle: '數碼轉輪・位值讀寫・最大最小數',
    icon: '🔢',
    badgeName: '五位數密碼大師徽章',
    color: '#2563eb',
    bg: 'linear-gradient(135deg, #dbeafe, #e0f2fe)'
  },
  {
    id: 'stage2',
    num: 2,
    title: '乘除大冒險',
    subtitle: '整除餘數分類・四則次序・砌算式',
    icon: '⚡',
    badgeName: '乘除閃電俠徽章',
    color: '#d97706',
    bg: 'linear-gradient(135deg, #fef3c7, #ffedd5)'
  },
  {
    id: 'stage3',
    num: 3,
    title: '分數薄餅店',
    subtitle: '動手切薄餅・同分母分數加減',
    icon: '🍕',
    badgeName: '薄餅分數廚師徽章',
    color: '#ea580c',
    bg: 'linear-gradient(135deg, #ffedd5, #fee2e2)'
  },
  {
    id: 'stage4',
    num: 4,
    title: '度量實驗室',
    subtitle: '互動調校時鐘・直尺・量杯・貨幣',
    icon: '⏰',
    badgeName: '度量時間博士徽章',
    color: '#059669',
    bg: 'linear-gradient(135deg, #d1fae5, #cffafe)'
  },
  {
    id: 'stage5',
    num: 5,
    title: '幾何與統計城',
    subtitle: '角與圖形分類・方向地圖・棒形圖',
    icon: '📐',
    badgeName: '幾何統計建築師徽章',
    color: '#7c3aed',
    bg: 'linear-gradient(135deg, #ede9fe, #fce7f3)'
  }
];

const STAGES_EN = [
  {
    id: 'stage1',
    num: 1,
    title: '5-Digit Code Island',
    subtitle: 'Digit Dials · Place Value · Largest & Smallest',
    icon: '🔢',
    badgeName: '5-Digit Code Master Badge',
    color: '#2563eb',
    bg: 'linear-gradient(135deg, #dbeafe, #e0f2fe)'
  },
  {
    id: 'stage2',
    num: 2,
    title: 'Multiply & Divide Quest',
    subtitle: 'Remainders · Order of Operations · Expressions',
    icon: '⚡',
    badgeName: 'Multiplication & Division Hero Badge',
    color: '#d97706',
    bg: 'linear-gradient(135deg, #fef3c7, #ffedd5)'
  },
  {
    id: 'stage3',
    num: 3,
    title: 'Fraction Pizzeria',
    subtitle: 'Slice Pizzas · Adding & Subtracting Like Fractions',
    icon: '🍕',
    badgeName: 'Fraction Pizza Chef Badge',
    color: '#ea580c',
    bg: 'linear-gradient(135deg, #ffedd5, #fee2e2)'
  },
  {
    id: 'stage4',
    num: 4,
    title: 'Measures & Time Lab',
    subtitle: 'Interactive Clock · Ruler · Beaker · HK Money',
    icon: '⏰',
    badgeName: 'Measures & Time Explorer Badge',
    color: '#059669',
    bg: 'linear-gradient(135deg, #d1fae5, #cffafe)'
  },
  {
    id: 'stage5',
    num: 5,
    title: 'Geometry & Data City',
    subtitle: 'Angles & Shapes · Compass Map · Bar Charts',
    icon: '📐',
    badgeName: 'Geometry & Data Architect Badge',
    color: '#7c3aed',
    bg: 'linear-gradient(135deg, #ede9fe, #fce7f3)'
  }
];

function svgPlaceValue(digits, highlightIdx, lang = 'zh') {
  const isEn = lang === 'en';
  const labels = isEn
    ? ['10,000s', '1,000s', '100s', '10s', '1s']
    : ['萬位', '千位', '百位', '十位', '個位'];
  const cols = digits
    .map((d, i) => {
      const x = 14 + i * 54;
      const isHi = i === highlightIdx;
      return `
        <rect x="${x}" y="14" width="48" height="24" rx="6" fill="${isHi ? '#2563eb' : '#e2e8f0'}"/>
        <text x="${x + 24}" y="30" text-anchor="middle" font-size="${isEn ? 10 : 12}" font-weight="800" fill="${isHi ? '#fff' : '#334155'}">${labels[i]}</text>
        <rect x="${x}" y="42" width="48" height="44" rx="8" fill="${isHi ? '#dbeafe' : '#ffffff'}" stroke="${isHi ? '#2563eb' : '#cbd5e1'}" stroke-width="${isHi ? 2.5 : 1.5}"/>
        <text x="${x + 24}" y="72" text-anchor="middle" font-size="24" font-weight="900" fill="${isHi ? '#1d4ed8' : '#0f172a'}">${d}</text>
      `;
    })
    .join('');
  return `<svg viewBox="0 0 294 100" class="math-svg" style="max-width:320px">${cols}</svg>`;
}

function svgNumberCards(nums) {
  const cards = nums
    .map((n, i) => {
      const x = 10 + (i % 2) * 145;
      const y = 10 + Math.floor(i / 2) * 52;
      const colors = ['#eff6ff', '#fef3c7', '#ecfdf5', '#f5f3ff'];
      const borders = ['#93c5fd', '#fcd34d', '#6ee7b7', '#c4b5fd'];
      return `
        <rect x="${x}" y="${y}" width="132" height="40" rx="10" fill="${colors[i]}" stroke="${borders[i]}" stroke-width="2"/>
        <text x="${x + 66}" y="${y + 26}" text-anchor="middle" font-size="17" font-weight="900" fill="#0f172a">${n}</text>
      `;
    })
    .join('');
  return `<svg viewBox="0 0 300 114" class="math-svg" style="max-width:320px">${cards}</svg>`;
}

function svgFormulaBanner(expr, subtitle = '', accent = '#2563eb', bg = '#eff6ff', exprFontSize = 24) {
  return `
    <svg viewBox="0 0 300 96" class="math-svg" style="max-width:320px">
      <rect x="6" y="6" width="288" height="84" rx="14" fill="${bg}" stroke="${accent}" stroke-width="2.5"/>
      <text x="150" y="50" text-anchor="middle" font-size="${exprFontSize}" font-weight="900" fill="#0f172a">${expr}</text>
      ${subtitle ? `<text x="150" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="${accent}">${subtitle}</text>` : ''}
    </svg>
  `;
}

function svgFractionAdd(den, a, b, lang = 'zh') {
  const w = 260;
  const segW = w / den;
  let rects = '';
  for (let i = 0; i < den; i++) {
    const x = 20 + i * segW;
    let fill = '#f1f5f9';
    if (i < a) fill = '#38bdf8';
    else if (i < a + b) fill = '#fb923c';
    rects += `<rect x="${x}" y="28" width="${segW}" height="38" fill="${fill}" stroke="#334155" stroke-width="1.8"/>`;
  }
  const caption =
    lang === 'en'
      ? `Blue ${a}/${den} + Orange ${b}/${den}`
      : `藍色 ${a}/${den} ＋ 橙色 ${b}/${den}`;
  return `
    <svg viewBox="0 0 300 96" class="math-svg" style="max-width:320px">
      ${rects}
      <text x="150" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">${caption}</text>
    </svg>
  `;
}

function svgFractionSub(den, eaten, lang = 'zh') {
  const w = 260;
  const segW = w / den;
  let rects = '';
  for (let i = 0; i < den; i++) {
    const x = 20 + i * segW;
    const isEaten = i < eaten;
    rects += `<rect x="${x}" y="28" width="${segW}" height="38" fill="${isEaten ? '#fecaca' : '#86efac'}" stroke="#334155" stroke-width="1.8"/>`;
    if (isEaten) {
      rects += `<line x1="${x + 4}" y1="32" x2="${x + segW - 4}" y2="62" stroke="#dc2626" stroke-width="2"/>`;
    }
  }
  const caption =
    lang === 'en'
      ? `Red: ${eaten}/${den} eaten · Green: left over`
      : `紅色係食咗嘅 ${eaten}/${den}，綠色係剩低部分`;
  return `
    <svg viewBox="0 0 300 96" class="math-svg" style="max-width:320px">
      ${rects}
      <text x="150" y="84" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">${caption}</text>
    </svg>
  `;
}

function svgHKMoney(lang = 'zh') {
  const isEn = lang === 'en';
  const noteSub = isEn ? 'HK$20 Note' : '貳拾圓';
  const coin50 = isEn ? '50¢' : '5毫';
  return `
    <svg viewBox="0 0 320 115" class="math-svg" style="max-width:340px">
      <rect x="12" y="20" width="128" height="68" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>
      <rect x="20" y="28" width="112" height="52" rx="4" fill="none" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="4,2"/>
      <text x="76" y="54" text-anchor="middle" font-size="22" font-weight="900" fill="#1d4ed8">$20</text>
      <text x="76" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#1e40af">${noteSub}</text>
      <circle cx="176" cy="54" r="24" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>
      <text x="176" y="60" text-anchor="middle" font-size="16" font-weight="900" fill="#1e293b">$5</text>
      <circle cx="232" cy="54" r="21" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5,2"/>
      <text x="232" y="60" text-anchor="middle" font-size="15" font-weight="900" fill="#1e293b">$2</text>
      <circle cx="284" cy="54" r="18" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>
      <text x="284" y="59" text-anchor="middle" font-size="12" font-weight="900" fill="#854d0e">${coin50}</text>
    </svg>
  `;
}

export const CHALLENGES = [
  // ==================== STAGE 1: 🔢 五位數密碼島 (6關) ====================
  {
    id: 'm1',
    stageId: 'stage1',
    type: 'digit_dial',
    topic: '互動數碼鎖・讀寫五位數',
    prompt: '🔢 密碼鎖挑戰 1：請撳「＋ / －」撥動萬、千、百、十、個位轉輪，砌出「四萬零八百零五」！',
    targetNumber: 40805,
    initialDigits: [0, 0, 0, 0, 0],
    explanation: '「四萬零八百零五」即係 4 個萬、0 個千、8 個百、0 個十、5 個一，寫作 40 805！'
  },
  {
    id: 'm2',
    stageId: 'stage1',
    type: 'choice',
    topic: '位值概念',
    svg: () => svgPlaceValue([6, 3, 5, 0, 9], 1, 'zh'),
    prompt: '在五位數「63 509」中，數字「3」代表多少？',
    options: ['30', '300', '3000', '30 000'],
    answer: '3000',
    explanation: '由右至左數數位：9 係個位、0 係十位、5 係百位、3 係千位，所以「3」代表 3000！'
  },
  {
    id: 'm3',
    stageId: 'stage1',
    type: 'digit_dial',
    topic: '互動數碼鎖・最小五位數',
    prompt: '🔢 密碼鎖挑戰 2：用 0、1、2、5、8 五張數字卡，撥動轉輪砌出「最小」嘅五位數！（提示：萬位唔可以係 0）',
    targetNumber: 10258,
    initialDigits: [0, 0, 0, 0, 0],
    explanation: '組成最小五位數時，0 唔可以放喺萬位，所以萬位揀最細嘅非零數 1，千位放 0，之後由細到大排：10 258！'
  },
  {
    id: 'm4',
    stageId: 'stage1',
    type: 'choice',
    topic: '比較五位數大小',
    svg: () => svgNumberCards(['54 098', '54 809', '54 089', '54 908']),
    prompt: '以下四張數字卡中，哪一個五位數最大？',
    options: ['54 098', '54 809', '54 089', '54 908'],
    answer: '54 908',
    explanation: '四個數嘅萬位都係 5、千位都係 4，所以比較百位：9 > 8 > 0，最大嘅係 54 908！'
  },
  {
    id: 'm5',
    stageId: 'stage1',
    type: 'digit_dial',
    topic: '互動數碼鎖・最大五位數',
    prompt: '🔢 密碼鎖挑戰 3：用 0、2、4、6、9 五張數字卡，撥動轉輪砌出「最大」嘅五位數！',
    targetNumber: 96420,
    initialDigits: [0, 0, 0, 0, 0],
    explanation: '要砌最大五位數，由萬位到個位將數字由大到小排列：9 → 6 → 4 → 2 → 0，即 96 420！'
  },
  {
    id: 'm6',
    stageId: 'stage1',
    type: 'choice',
    topic: '數的組成',
    svg: () => svgFormulaBanner('7 個萬 ＋ 4 個百 ＋ 2 個一', '千位同十位要補 0 呀！', '#2563eb', '#eff6ff'),
    prompt: '由 7 個萬、4 個百和 2 個一組成的五位數是哪一個？',
    options: ['74 002', '70 402', '70 420', '74 200'],
    answer: '70 402',
    explanation: '70 000 + 400 + 2 = 70 402。沒有千位和十位時要寫 0 佔位！'
  },

  // ==================== STAGE 2: ⚡ 乘除大冒險 (6關) ====================
  {
    id: 'm7',
    stageId: 'stage2',
    type: 'sort_bins',
    topic: '互動分類・整除與餘數',
    prompt: '⚡ 除法分類站：請將下面 4 道除法算式，分類放入「✅ 餘數 = 0（整除）」同「📦 有餘數」！',
    bins: [
      { id: 'exact', label: '✅ 餘數 = 0（整除）' },
      { id: 'rem', label: '📦 有餘數' }
    ],
    items: [
      { id: 'd1', emoji: '➗', label: '24 ÷ 6', bin: 'exact' },
      { id: 'd2', emoji: '➗', label: '25 ÷ 4', bin: 'rem' },
      { id: 'd3', emoji: '➗', label: '35 ÷ 5', bin: 'exact' },
      { id: 'd4', emoji: '➗', label: '19 ÷ 3', bin: 'rem' }
    ],
    explanation: '24 ÷ 6 = 4、35 ÷ 5 = 7 都係整除（餘數 = 0）；25 ÷ 4 = 6 餘 1、19 ÷ 3 = 6 餘 1 都有餘數！'
  },
  {
    id: 'm8',
    stageId: 'stage2',
    type: 'choice',
    topic: '兩位數乘一位數',
    svg: () => svgFormulaBanner('24 × 3 = ?', '3 盒顏色筆，每盒 24 枝', '#d97706', '#fffbeb'),
    prompt: '每盒顏色筆有 24 枝，老師買了 3 盒，一共有顏色筆多少枝？',
    options: ['62 枝', '68 枝', '72 枝', '82 枝'],
    answer: '72 枝',
    explanation: '先計個位 4 × 3 = 12（寫 2 進 1），再計十位 20 × 3 = 60，60 + 12 = 72 枝！'
  },
  {
    id: 'm9',
    stageId: 'stage2',
    type: 'sort_bins',
    topic: '互動分類・四則運算次序',
    prompt: '⚡ 運算次序分類：睇清楚每道算式第一步應該點計，分類放入「⚡ 先計乘除」或「🎯 先計括號 ( )」！',
    bins: [
      { id: 'muldiv', label: '⚡ 先計乘除（× / ÷）' },
      { id: 'bracket', label: '🎯 先計括號 ( )' }
    ],
    items: [
      { id: 'op1', emoji: '🧮', label: '12 + 4 × 5', bin: 'muldiv' },
      { id: 'op2', emoji: '🧮', label: '(12 + 4) × 5', bin: 'bracket' },
      { id: 'op3', emoji: '🧮', label: '30 − 18 ÷ 3', bin: 'muldiv' },
      { id: 'op4', emoji: '🧮', label: '40 ÷ (2 + 6)', bin: 'bracket' }
    ],
    explanation: '四則混合運算口訣：「有括號先計括號，無括號就先乘除、後加減」！'
  },
  {
    id: 'm10',
    stageId: 'stage2',
    type: 'choice',
    topic: '有餘數的除法',
    svg: () => svgFormulaBanner('50 ÷ 6 = 8 …… ?', '餘數一定要細過除數 6', '#d97706', '#fffbeb'),
    prompt: '有 50 粒糖，平均分給 6 位同學，每位同學分到 8 粒，還剩下多少粒糖？',
    options: ['1 粒', '2 粒', '3 粒', '4 粒'],
    answer: '2 粒',
    explanation: '6 × 8 = 48（粒），50 − 48 = 2（粒），所以剩下 2 粒糖！'
  },
  {
    id: 'm11',
    stageId: 'stage2',
    type: 'equation_builder',
    topic: '互動砌算式・應用題',
    prompt: '🧩 互動砌算式：每盒蛋撻有 6 個，買咗 4 盒後食咗 5 個，剩低幾多個？請順次序撳積木砌出算式！',
    tiles: ['6', '×', '4', '−', '5', '+'],
    targetSequence: ['6', '×', '4', '−', '5'],
    acceptedSequences: [
      ['6', '×', '4', '−', '5'],
      ['4', '×', '6', '−', '5']
    ],
    explanation: '先乘出 4 盒蛋撻嘅總數：6 × 4 = 24（個），再減去食咗嘅 5 個：24 − 5 = 19（個）！'
  },
  {
    id: 'm12',
    stageId: 'stage2',
    type: 'choice',
    topic: '括號四則運算',
    svg: () => svgFormulaBanner('(15 + 9) ÷ 4 = ?', '先計括號入面！', '#d97706', '#fffbeb'),
    prompt: '計算 (15 + 9) ÷ 4，答案是多少？',
    options: ['4', '6', '8', '17'],
    answer: '6',
    explanation: '先計算括號內的 15 + 9 = 24，再計算 24 ÷ 4 = 6！'
  },

  // ==================== STAGE 3: 🍕 分數薄餅店 (6關) ====================
  {
    id: 'm13',
    stageId: 'stage3',
    type: 'pizza_fraction',
    topic: '互動切薄餅・認識分數',
    prompt: '🍕 薄餅訂單 1：客人點咗「3/8」個芝士薄餅！請撳下面嘅薄餅角，揀出啱啱好 3/8！',
    totalSlices: 8,
    targetNumerator: 3,
    explanation: '薄餅平均分成 8 份，揀出其中 3 份，就係 8 分之 3（3/8）！'
  },
  {
    id: 'm14',
    stageId: 'stage3',
    type: 'choice',
    topic: '看圖寫分數',
    svg: () => drawFractionCircle(8, 5),
    prompt: '右圖的圓形平均分成 8 份，藍色部分佔全圖的幾分之幾？',
    options: ['3/8', '5/8', '5/3', '6/8'],
    answer: '5/8',
    explanation: '分母係總份數 8，分子係填上藍色嘅 5 份，所以係 5/8！'
  },
  {
    id: 'm15',
    stageId: 'stage3',
    type: 'pizza_fraction',
    topic: '互動切薄餅・認識分數',
    prompt: '🍕 薄餅訂單 2：客人想要「5/6」個海鮮薄餅！請喺 6 份之中揀出 5/6！',
    totalSlices: 6,
    targetNumerator: 5,
    explanation: '薄餅平均分成 6 份，揀出其中 5 份就係 5/6，只係差 1/6 就成個薄餅！'
  },
  {
    id: 'm16',
    stageId: 'stage3',
    type: 'choice',
    topic: '同分母分數加法',
    svg: () => svgFractionAdd(7, 2, 3, 'zh'),
    prompt: '計算 2/7 + 3/7，答案是多少？',
    options: ['5/14', '5/7', '6/7', '1/7'],
    answer: '5/7',
    explanation: '同分母分數相加：分母 7 保持不變，分子相加 2 + 3 = 5，答案係 5/7！'
  },
  {
    id: 'm17',
    stageId: 'stage3',
    type: 'pizza_fraction',
    topic: '互動切薄餅・認識分數',
    prompt: '🍕 薄餅訂單 3：客人想要「2/5」個夏威夷薄餅！請喺 5 份之中揀出 2/5！',
    totalSlices: 5,
    targetNumerator: 2,
    explanation: '薄餅平均分成 5 份，揀出其中 2 份就代表 2/5！'
  },
  {
    id: 'm18',
    stageId: 'stage3',
    type: 'choice',
    topic: '同分母分數減法',
    svg: () => svgFractionSub(8, 3, 'zh'),
    prompt: '一個薄餅平均切成 8 份，吃了 3/8 個後，還剩下幾分之幾？',
    options: ['3/8', '4/8', '5/8', '6/8'],
    answer: '5/8',
    explanation: '1 個完整薄餅 = 8/8。8/8 − 3/8 = 5/8 個！'
  },

  // ==================== STAGE 4: ⏰ 度量實驗室 (6關) ====================
  {
    id: 'm19',
    stageId: 'stage4',
    type: 'clock_setter',
    topic: '互動調校時鐘',
    prompt: '⏰ 調校時鐘 1：小息喺 9 時 15 分開始！請撳下面按鈕，將時鐘調到「9:15」！',
    startHour: 9,
    startMin: 0,
    targetHour: 9,
    targetMin: 15,
    explanation: '由 9:00 加上 15 分鐘就係 9:15，此時分針指向數字 3！'
  },
  {
    id: 'm20',
    stageId: 'stage4',
    type: 'choice',
    topic: '長度量度（厘米與毫米）',
    svg: () => drawRulerPencil(56),
    prompt: '觀察圖中的直尺，這枝鉛筆有多長？',
    options: ['5 厘米 4 毫米', '5 厘米 6 毫米', '6 厘米 5 毫米', '56 厘米'],
    answer: '5 厘米 6 毫米',
    explanation: '鉛筆由 0 cm 開始，筆尖對準 5 cm 後多 6 小格，所以係 5 厘米 6 毫米（56 毫米）！'
  },
  {
    id: 'm21',
    stageId: 'stage4',
    type: 'clock_setter',
    topic: '互動調校時鐘',
    prompt: '⏰ 調校時鐘 2：放學時間係 3 時 45 分！請撳按鈕將時鐘調到「3:45」！',
    startHour: 3,
    startMin: 30,
    targetHour: 3,
    targetMin: 45,
    explanation: '由 3:30 加上 15 分鐘就係 3:45，此時分針指向數字 9（亦即差 15 分鐘 4 時）！'
  },
  {
    id: 'm22',
    stageId: 'stage4',
    type: 'choice',
    topic: '容量量度（毫升）',
    svg: () => drawBeaker(1000, 650, 100, 'zh'),
    prompt: '量杯內裝了多少毫升（mL）水？',
    options: ['600 mL', '650 mL', '700 mL', '750 mL'],
    answer: '650 mL',
    explanation: '水面正好喺 600 mL 同 700 mL 嘅正中間，所以係 650 mL！'
  },
  {
    id: 'm23',
    stageId: 'stage4',
    type: 'clock_setter',
    topic: '互動調校時鐘',
    prompt: '⏰ 調校時鐘 3：數學比賽喺 11 時 20 分舉行！請撳按鈕將時鐘調到「11:20」！',
    startHour: 11,
    startMin: 0,
    targetHour: 11,
    targetMin: 20,
    explanation: '由 11:00 按一次「+15分」再按一次「+5分」，就到達 11:20，分針指向數字 4！'
  },
  {
    id: 'm24',
    stageId: 'stage4',
    type: 'choice',
    topic: '香港貨幣計算',
    svg: () => svgHKMoney('zh'),
    prompt: '圖中的香港紙幣和硬幣合共有多少錢？',
    options: ['26 元 5 角', '27 元', '27 元 5 角', '28 元'],
    answer: '27 元 5 角',
    explanation: '20 元 + 5 元 + 2 元 = 27 元，再加 5 毫（5 角），合共 27 元 5 角！'
  },

  // ==================== STAGE 5: 📐 幾何與統計城 (6關) ====================
  {
    id: 'm25',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・銳角／直角／鈍角',
    prompt: '📐 角度分類員：請將下面 4 個角，分類放入「銳角」、「直角」同「鈍角」三個箱！',
    bins: [
      { id: 'acute', label: '📐 銳角（細過直角）' },
      { id: 'right', label: '🟦 直角（剛好 90°）' },
      { id: 'obtuse', label: '🪃 鈍角（大過直角）' }
    ],
    items: [
      { id: 'ang1', emoji: '🔺', label: '35° 尖角', bin: 'acute' },
      { id: 'ang2', emoji: '📘', label: '90° 課本角', bin: 'right' },
      { id: 'ang3', emoji: '🪭', label: '130° 張開嘅扇', bin: 'obtuse' },
      { id: 'ang4', emoji: '🍕', label: '60° 薄餅尖角', bin: 'acute' }
    ],
    explanation: '35° 同 60° 細過 90° 係銳角；90° 係直角；130° 大過 90°（細過 180°）係鈍角！'
  },
  {
    id: 'm26',
    stageId: 'stage5',
    type: 'choice',
    topic: '四個主要方向',
    svg: () => drawCompassMap('zh'),
    prompt: '根據社區地圖，由「學校」出發前往「公園」，應該向哪個方向走？',
    options: ['東面', '南面', '西面', '北面'],
    answer: '西面',
    explanation: '地圖上方係北面，所以左邊係西面。公園喺學校嘅左邊，即係西面！'
  },
  {
    id: 'm27',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・四邊形家族',
    prompt: '🔷 四邊形建築師：請將下面 4 種四邊形分類放入「平行四邊形（兩組對邊平行）」或「梯形（只有一組對邊平行）」！',
    bins: [
      { id: 'para', label: '🔷 平行四邊形家族' },
      { id: 'trap', label: '🔶 梯形家族' }
    ],
    items: [
      { id: 'q_sq', emoji: '🟦', label: '正方形', bin: 'para' },
      { id: 'q_rect', emoji: '▭', label: '長方形', bin: 'para' },
      { id: 'q_rt', emoji: '📐', label: '直角梯形', bin: 'trap' },
      { id: 'q_iso', emoji: '⏢', label: '等腰梯形', bin: 'trap' }
    ],
    explanation: '正方形同長方形都有兩組對邊平行，屬於平行四邊形家族；直角梯形同等腰梯形都只有一組對邊平行，屬於梯形！'
  },
  {
    id: 'm28',
    stageId: 'stage5',
    type: 'choice',
    topic: '棒形圖解讀',
    svg: () => drawBarChart('zh'),
    prompt: '根據 3A 班同學最喜歡的水果棒形圖，喜歡「蘋果」的同學比喜歡「橙」的多多少人？',
    options: ['4 人', '6 人', '8 人', '22 人'],
    answer: '6 人',
    explanation: '從棒形圖讀出：蘋果 14 人，橙 8 人。相差：14 − 8 = 6 人！'
  },
  {
    id: 'm29',
    stageId: 'stage5',
    type: 'sort_bins',
    topic: '互動分類・三角形',
    prompt: '🔺 三角形實驗室：根據三條邊嘅長度，將 4 個三角形分類放入「等邊三角形」或「等腰三角形」！',
    bins: [
      { id: 'equilateral', label: '🔺 等邊三角形（3 邊相等）' },
      { id: 'isosceles', label: '📐 等腰三角形（2 邊相等）' }
    ],
    items: [
      { id: 't1', emoji: '🔺', label: '5cm, 5cm, 5cm', bin: 'equilateral' },
      { id: 't2', emoji: '📐', label: '6cm, 6cm, 4cm', bin: 'isosceles' },
      { id: 't3', emoji: '🔺', label: '8cm, 8cm, 8cm', bin: 'equilateral' },
      { id: 't4', emoji: '📐', label: '7cm, 7cm, 10cm', bin: 'isosceles' }
    ],
    explanation: '三條邊一樣長（5,5,5 同 8,8,8）係等邊三角形；兩條邊一樣長（6,6,4 同 7,7,10）係等腰三角形！'
  },
  {
    id: 'm30',
    stageId: 'stage5',
    type: 'choice',
    topic: '認識四邊形',
    svg: () => drawShape('trapezium'),
    prompt: '圖中這個四邊形只有上下一組對邊平行，它的名稱是什麼？',
    options: ['平行四邊形', '長方形', '梯形', '正方形'],
    answer: '梯形',
    explanation: '只有一組對邊平行的四邊形叫做「梯形」！'
  }
];

const CHALLENGES_EN_MAP = {
  m1: {
    topic: 'Digit Lock · 5-Digit Numbers',
    prompt: '🔢 Lock Challenge 1: Tap "+ / −" on the place-value dials to build "forty thousand eight hundred and five"!',
    explanation: '"Forty thousand eight hundred and five" has 4 ten-thousands, 0 thousands, 8 hundreds, 0 tens, and 5 units — written as 40 805!'
  },
  m2: {
    topic: 'Place Value',
    svg: () => svgPlaceValue([6, 3, 5, 0, 9], 1, 'en'),
    prompt: 'In the 5-digit number "63 509", what is the value of the digit "3"?',
    options: ['30', '300', '3000', '30 000'],
    answer: '3000',
    explanation: 'Counting from right to left: 9 is in the units place, 0 in tens, 5 in hundreds, and 3 in the thousands place, so "3" stands for 3000!'
  },
  m3: {
    topic: 'Digit Lock · Smallest 5-Digit Number',
    prompt: '🔢 Lock Challenge 2: Use the five number cards 0, 1, 2, 5, 8 to build the SMALLEST 5-digit number! (Hint: 0 cannot be in the ten-thousands place.)',
    explanation: '0 cannot be the first digit, so put the smallest non-zero digit (1) in the ten-thousands place, then 0, 2, 5, 8 in ascending order: 10 258!'
  },
  m4: {
    topic: 'Comparing 5-Digit Numbers',
    prompt: 'Among the four number cards below, which 5-digit number is the LARGEST?',
    options: ['54 098', '54 809', '54 089', '54 908'],
    answer: '54 908',
    explanation: 'All four numbers start with 54 in the ten-thousands and thousands places. Comparing the hundreds digits: 9 > 8 > 0, so 54 908 is the largest!'
  },
  m5: {
    topic: 'Digit Lock · Largest 5-Digit Number',
    prompt: '🔢 Lock Challenge 3: Use the five number cards 0, 2, 4, 6, 9 to build the LARGEST 5-digit number!',
    explanation: 'To form the largest 5-digit number, arrange the digits from largest to smallest: 9 → 6 → 4 → 2 → 0, giving 96 420!'
  },
  m6: {
    topic: 'Composing Numbers',
    svg: () => svgFormulaBanner('7 × 10,000 + 4 × 100 + 2 × 1', 'Use 0 for empty thousands & tens!', '#2563eb', '#eff6ff', 17),
    prompt: 'Which 5-digit number is made up of 7 ten-thousands, 4 hundreds, and 2 units?',
    options: ['74 002', '70 402', '70 420', '74 200'],
    answer: '70 402',
    explanation: '70 000 + 400 + 2 = 70 402. Remember to put 0 as a placeholder in the thousands and tens places!'
  },
  m7: {
    topic: 'Sorting · Exact Division vs Remainder',
    prompt: '⚡ Division Station: Sort the 4 division expressions into "✅ Exact (Remainder = 0)" and "📦 With Remainder"!',
    bins: [
      { id: 'exact', label: '✅ Exact (Rem = 0)' },
      { id: 'rem', label: '📦 With Remainder' }
    ],
    items: [
      { id: 'd1', emoji: '➗', label: '24 ÷ 6', bin: 'exact' },
      { id: 'd2', emoji: '➗', label: '25 ÷ 4', bin: 'rem' },
      { id: 'd3', emoji: '➗', label: '35 ÷ 5', bin: 'exact' },
      { id: 'd4', emoji: '➗', label: '19 ÷ 3', bin: 'rem' }
    ],
    explanation: '24 ÷ 6 = 4 and 35 ÷ 5 = 7 have no remainder; 25 ÷ 4 = 6 ... 1 and 19 ÷ 3 = 6 ... 1 both have a remainder!'
  },
  m8: {
    topic: '2-Digit × 1-Digit Multiplication',
    svg: () => svgFormulaBanner('24 × 3 = ?', '3 boxes of colour pencils, 24 each', '#d97706', '#fffbeb'),
    prompt: 'Each box has 24 colour pencils. A teacher buys 3 boxes. How many colour pencils are there altogether?',
    options: ['62 pencils', '68 pencils', '72 pencils', '82 pencils'],
    answer: '72 pencils',
    explanation: 'Multiply the units first: 4 × 3 = 12 (write 2, carry 1). Then the tens: 20 × 3 = 60. 60 + 12 = 72 pencils!'
  },
  m9: {
    topic: 'Sorting · Order of Operations',
    prompt: '⚡ Order of Operations: Decide which step comes FIRST for each expression — "⚡ × or ÷ First" or "🎯 Brackets ( ) First"!',
    bins: [
      { id: 'muldiv', label: '⚡ × or ÷ First' },
      { id: 'bracket', label: '🎯 Brackets ( ) First' }
    ],
    items: [
      { id: 'op1', emoji: '🧮', label: '12 + 4 × 5', bin: 'muldiv' },
      { id: 'op2', emoji: '🧮', label: '(12 + 4) × 5', bin: 'bracket' },
      { id: 'op3', emoji: '🧮', label: '30 − 18 ÷ 3', bin: 'muldiv' },
      { id: 'op4', emoji: '🧮', label: '40 ÷ (2 + 6)', bin: 'bracket' }
    ],
    explanation: 'Order of operations rule: always calculate inside brackets ( ) first; otherwise do multiplication/division before addition/subtraction!'
  },
  m10: {
    topic: 'Division with Remainder',
    svg: () => svgFormulaBanner('50 ÷ 6 = 8 ... ?', 'Remainder must be less than 6', '#d97706', '#fffbeb'),
    prompt: '50 sweets are shared equally among 6 pupils. Each pupil gets 8 sweets. How many sweets are left over?',
    options: ['1 sweet', '2 sweets', '3 sweets', '4 sweets'],
    answer: '2 sweets',
    explanation: '6 × 8 = 48 sweets are given out, so 50 − 48 = 2 sweets are left over!'
  },
  m11: {
    topic: 'Expression Builder · Word Problem',
    prompt: '🧩 Build the Expression: There are 6 egg tarts in a box. Mum buys 4 boxes and eats 5 tarts. Tap the tiles in order to build the expression!',
    explanation: 'First multiply to find the total tarts in 4 boxes: 6 × 4 = 24, then subtract the 5 eaten: 24 − 5 = 19!'
  },
  m12: {
    topic: 'Mixed Operations with Brackets',
    svg: () => svgFormulaBanner('(15 + 9) ÷ 4 = ?', 'Calculate inside brackets first!', '#d97706', '#fffbeb'),
    prompt: 'Calculate (15 + 9) ÷ 4. What is the answer?',
    options: ['4', '6', '8', '17'],
    answer: '6',
    explanation: 'Calculate inside the brackets first: 15 + 9 = 24, then divide: 24 ÷ 4 = 6!'
  },
  m13: {
    topic: 'Pizza Maker · Fractions',
    prompt: '🍕 Pizza Order 1: A customer ordered "3/8" of a cheese pizza! Tap the slices below to select exactly 3/8!',
    explanation: 'The pizza is divided into 8 equal slices. Selecting 3 slices gives 3/8 (three-eighths)!'
  },
  m14: {
    topic: 'Reading Fractions',
    prompt: 'The circle is divided into 8 equal parts. What fraction of the whole circle is shaded blue?',
    options: ['3/8', '5/8', '5/3', '6/8'],
    answer: '5/8',
    explanation: 'The denominator is 8 (total equal parts) and the numerator is 5 (shaded blue parts), so the fraction is 5/8!'
  },
  m15: {
    topic: 'Pizza Maker · Fractions',
    prompt: '🍕 Pizza Order 2: A customer wants "5/6" of a seafood pizza! Tap 5/6 out of the 6 slices!',
    explanation: 'The pizza has 6 equal slices. Selecting 5 of them makes 5/6 — just 1/6 short of a whole pizza!'
  },
  m16: {
    topic: 'Adding Like Fractions',
    svg: () => svgFractionAdd(7, 2, 3, 'en'),
    prompt: 'Calculate 2/7 + 3/7. What is the answer?',
    options: ['5/14', '5/7', '6/7', '1/7'],
    answer: '5/7',
    explanation: 'When adding fractions with the same denominator, keep the denominator (7) unchanged and add the numerators: 2 + 3 = 5, giving 5/7!'
  },
  m17: {
    topic: 'Pizza Maker · Fractions',
    prompt: '🍕 Pizza Order 3: A customer wants "2/5" of a Hawaiian pizza! Tap 2/5 out of the 5 slices!',
    explanation: 'The pizza is cut into 5 equal slices. Selecting 2 slices represents 2/5!'
  },
  m18: {
    topic: 'Subtracting Like Fractions',
    svg: () => svgFractionSub(8, 3, 'en'),
    prompt: 'A pizza is cut into 8 equal slices. After eating 3/8 of the pizza, what fraction is left?',
    options: ['3/8', '4/8', '5/8', '6/8'],
    answer: '5/8',
    explanation: '1 whole pizza = 8/8. Subtracting 3/8 gives 8/8 − 3/8 = 5/8!'
  },
  m19: {
    topic: 'Interactive Clock',
    prompt: '⏰ Set the Clock 1: Recess starts at 9:15! Tap the buttons below to set the clock to "9:15"!',
    explanation: 'Adding 15 minutes to 9:00 gives 9:15, with the minute hand pointing at 3!'
  },
  m20: {
    topic: 'Length (cm and mm)',
    prompt: 'Look at the ruler in the diagram. How long is this pencil?',
    options: ['5 cm 4 mm', '5 cm 6 mm', '6 cm 5 mm', '56 cm'],
    answer: '5 cm 6 mm',
    explanation: 'The pencil starts at 0 cm and its tip reaches 6 small divisions past 5 cm, so it is 5 cm 6 mm (56 mm) long!'
  },
  m21: {
    topic: 'Interactive Clock',
    prompt: '⏰ Set the Clock 2: School finishes at 3:45! Tap the buttons to set the clock to "3:45"!',
    explanation: 'Adding 15 minutes to 3:30 gives 3:45, with the minute hand pointing at 9 (quarter to 4)!'
  },
  m22: {
    topic: 'Capacity (mL)',
    svg: () => drawBeaker(1000, 650, 100, 'en'),
    prompt: 'How many millilitres (mL) of water are in the measuring beaker?',
    options: ['600 mL', '650 mL', '700 mL', '750 mL'],
    answer: '650 mL',
    explanation: 'The water level is halfway between 600 mL and 700 mL, which is 650 mL!'
  },
  m23: {
    topic: 'Interactive Clock',
    prompt: '⏰ Set the Clock 3: The Maths Competition begins at 11:20! Tap the buttons to set the clock to "11:20"!',
    explanation: 'From 11:00, tap "+15 min" once and "+5 min" once to reach 11:20, with the minute hand pointing at 4!'
  },
  m24: {
    topic: 'Hong Kong Money',
    svg: () => svgHKMoney('en'),
    prompt: 'What is the total amount of the Hong Kong banknote and coins shown?',
    options: ['HK$26.50', 'HK$27.00', 'HK$27.50', 'HK$28.00'],
    answer: 'HK$27.50',
    explanation: 'HK$20 + HK$5 + HK$2 = HK$27, plus 50 cents (HK$0.50), making HK$27.50 altogether!'
  },
  m25: {
    topic: 'Sorting · Acute / Right / Obtuse Angles',
    prompt: '📐 Angle Sorter: Sort the 4 angles into "Acute Angle", "Right Angle", and "Obtuse Angle"!',
    bins: [
      { id: 'acute', label: '📐 Acute (< 90°)' },
      { id: 'right', label: '🟦 Right (= 90°)' },
      { id: 'obtuse', label: '🪃 Obtuse (> 90°)' }
    ],
    items: [
      { id: 'ang1', emoji: '🔺', label: '35° sharp tip', bin: 'acute' },
      { id: 'ang2', emoji: '📘', label: '90° book corner', bin: 'right' },
      { id: 'ang3', emoji: '🪭', label: '130° open fan', bin: 'obtuse' },
      { id: 'ang4', emoji: '🍕', label: '60° pizza tip', bin: 'acute' }
    ],
    explanation: '35° and 60° are smaller than 90° (acute); 90° is a right angle; 130° is greater than 90° and less than 180° (obtuse)!'
  },
  m26: {
    topic: 'Four Main Directions',
    svg: () => drawCompassMap('en'),
    prompt: 'According to the map, which direction should you walk from the School to reach the Park?',
    options: ['East', 'South', 'West', 'North'],
    answer: 'West',
    explanation: 'North is at the top of the map, so West is to the left. The Park is to the left of the School, which is West!'
  },
  m27: {
    topic: 'Sorting · Quadrilaterals',
    prompt: '🔷 Shape Architect: Sort the 4 quadrilaterals into "Parallelogram Family (2 pairs of parallel sides)" or "Trapezium Family (only 1 pair of parallel sides)"!',
    bins: [
      { id: 'para', label: '🔷 Parallelogram Family' },
      { id: 'trap', label: '🔶 Trapezium Family' }
    ],
    items: [
      { id: 'q_sq', emoji: '🟦', label: 'Square', bin: 'para' },
      { id: 'q_rect', emoji: '▭', label: 'Rectangle', bin: 'para' },
      { id: 'q_rt', emoji: '📐', label: 'Right-angled trapezium', bin: 'trap' },
      { id: 'q_iso', emoji: '⏢', label: 'Isosceles trapezium', bin: 'trap' }
    ],
    explanation: 'Squares and rectangles both have 2 pairs of parallel opposite sides (parallelogram family); right-angled and isosceles trapeziums have only 1 pair of parallel sides!'
  },
  m28: {
    topic: 'Reading Bar Charts',
    svg: () => drawBarChart('en'),
    prompt: 'From the bar chart of Class 3A’s favourite fruits, how many more pupils like Apple than Orange?',
    options: ['4 pupils', '6 pupils', '8 pupils', '22 pupils'],
    answer: '6 pupils',
    explanation: 'From the bar chart: Apple has 14 pupils and Orange has 8 pupils. Difference: 14 − 8 = 6 pupils!'
  },
  m29: {
    topic: 'Sorting · Triangles',
    prompt: '🔺 Triangle Lab: Sort the 4 triangles by their side lengths into "Equilateral Triangle" or "Isosceles Triangle"!',
    bins: [
      { id: 'equilateral', label: '🔺 Equilateral (3 equal sides)' },
      { id: 'isosceles', label: '📐 Isosceles (2 equal sides)' }
    ],
    items: [
      { id: 't1', emoji: '🔺', label: '5 cm, 5 cm, 5 cm', bin: 'equilateral' },
      { id: 't2', emoji: '📐', label: '6 cm, 6 cm, 4 cm', bin: 'isosceles' },
      { id: 't3', emoji: '🔺', label: '8 cm, 8 cm, 8 cm', bin: 'equilateral' },
      { id: 't4', emoji: '📐', label: '7 cm, 7 cm, 10 cm', bin: 'isosceles' }
    ],
    explanation: 'Triangles with 3 equal sides (5,5,5 and 8,8,8) are equilateral triangles; triangles with 2 equal sides (6,6,4 and 7,7,10) are isosceles triangles!'
  },
  m30: {
    topic: 'Quadrilaterals',
    prompt: 'This quadrilateral has only one pair of parallel opposite sides (top and bottom). What is it called?',
    options: ['Parallelogram', 'Rectangle', 'Trapezium', 'Square'],
    answer: 'Trapezium',
    explanation: 'A quadrilateral with only one pair of parallel opposite sides is called a trapezium!'
  }
};

export function getStages(lang = getLang()) {
  return lang === 'en' ? STAGES_EN : STAGES;
}

export function getChallenges(lang = getLang()) {
  if (lang !== 'en') return CHALLENGES;
  return CHALLENGES.map((c) => {
    const en = CHALLENGES_EN_MAP[c.id];
    if (!en) return c;
    return { ...c, ...en };
  });
}
