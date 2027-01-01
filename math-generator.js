import {
  drawClock,
  drawBeaker,
  drawRulerPencil,
  drawFractionCircle,
  drawAngle,
  drawShape,
  drawCompassMap,
  drawBarChart
} from './svg-helpers.js';

// ================= 共用隨機工具 =================
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function formatFiveDigit(n) {
  const s = String(n);
  return s.length === 5 ? `${s.slice(0, 2)} ${s.slice(2)}` : s;
}

function formatPlaceValue(val) {
  return val >= 10000 ? formatFiveDigit(val) : String(val);
}

function makeUniqueOptions(answerStr, candidates, fallbackFn) {
  const set = new Set([answerStr]);
  for (const c of shuffle(candidates)) {
    if (set.size >= 4) break;
    if (c !== undefined && c !== null && String(c) !== '') {
      set.add(String(c));
    }
  }
  let guard = 0;
  while (set.size < 4 && guard < 100) {
    guard += 1;
    const extra = String(fallbackFn(guard));
    if (extra !== '') set.add(extra);
  }
  return shuffle([...set]);
}

let genSeq = 0;
function nextId(prefix) {
  genSeq += 1;
  return `gen_${prefix}_${Date.now().toString(36)}_${genSeq}`;
}

// ================= 1. 數範疇 (10 題) =================

// 1.1 五位數數位值 (choice)
function genPlaceValue() {
  // 選出 5 個互不相同的數字，萬位不為 0
  const first = randInt(1, 9);
  const pool = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => d !== first));
  const digits = [first, pool[0], pool[1], pool[2], pool[3]];
  const num = Number(digits.join(''));

  // 從非零數位選一個提問
  const nonZeroIndices = digits
    .map((d, i) => (d !== 0 ? i : -1))
    .filter((i) => i !== -1);
  const posIdx = pick(nonZeroIndices);
  const digit = digits[posIdx];
  const placeNames = ['萬位', '千位', '百位', '十位', '個位'];
  const multipliers = [10000, 1000, 100, 10, 1];
  const trueVal = digit * multipliers[posIdx];
  const answer = formatPlaceValue(trueVal);

  const candidates = multipliers
    .filter((_, i) => i !== posIdx)
    .map((m) => formatPlaceValue(digit * m));

  const options = makeUniqueOptions(answer, candidates, (k) => String(trueVal + k * 10));

  return {
    id: nextId('pv'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '五位數',
    type: 'choice',
    prompt: `在五位數「${formatFiveDigit(num)}」中，數字「${digit}」代表多少？`,
    options,
    answer,
    steps: [
      `由右至左數數位：${digits[4]} 係個位、${digits[3]} 係十位、${digits[2]} 係百位、${digits[1]} 係千位、${digits[0]} 係萬位。`,
      `因為數字「${digit}」喺${placeNames[posIdx]}，所以代表 ${digit} × ${multipliers[posIdx]} = ${answer}。`
    ]
  };
}

// 1.2 五位數比較大小 (choice)
function genFiveDigitCompare() {
  const baseTenK = randInt(2, 8);
  const nums = new Set();
  while (nums.size < 4) {
    const tk = Math.random() < 0.7 ? baseTenK : randInt(1, 9);
    const rest = randInt(100, 9999);
    nums.add(tk * 10000 + rest);
  }
  const arr = [...nums];
  const askMax = Math.random() < 0.5;
  const target = askMax ? Math.max(...arr) : Math.min(...arr);
  const sorted = [...arr].sort((a, b) => (askMax ? b - a : a - b));
  const options = shuffle(arr.map((n) => formatFiveDigit(n)));
  const answer = formatFiveDigit(target);

  return {
    id: nextId('cmp'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '五位數比較',
    type: 'choice',
    prompt: `以下哪一個五位數「${askMax ? '最大' : '最小'}」？`,
    options,
    answer,
    steps: [
      '比較五位數大小時，由最左邊（萬位）開始逐個數位比較，相同就再比千位、百位、十位、個位。',
      `由${askMax ? '大至小' : '小至大'}排列：${sorted.map(formatFiveDigit).join(askMax ? ' > ' : ' < ')}。`,
      `所以${askMax ? '最大' : '最小'}嘅五位數係 ${answer}。`
    ]
  };
}

// 1.3 兩位數 × 一位數 (number)
function genMul2x1() {
  const a = randInt(13, 98);
  const b = randInt(2, 9);
  const ans = a * b;
  const tens = Math.floor(a / 10);
  const ones = a % 10;
  const onesProd = ones * b;
  const carry = Math.floor(onesProd / 10);
  const onesDigit = onesProd % 10;
  const tensProd = tens * b + carry;

  return {
    id: nextId('m21'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '乘法（一）',
    type: 'number',
    prompt: `計算：${a} × ${b} = ？`,
    answer: ans,
    unit: '',
    steps: [
      `先乘個位：${ones} × ${b} = ${onesProd}${carry > 0 ? `（寫 ${onesDigit}，進 ${carry} 到十位）` : ''}。`,
      `再乘十位：${tens} × ${b} = ${tens * b}${carry > 0 ? `，加上進位 ${carry} 等於 ${tensProd}` : ''}。`,
      `合起來答案係 ${ans}。`
    ]
  };
}

// 1.4 三位數 × 一位數 (number)
function genMul3x1() {
  const a = randInt(112, 898);
  const b = randInt(2, 9);
  const ans = a * b;
  const h = Math.floor(a / 100);
  const t = Math.floor((a % 100) / 10);
  const o = a % 10;

  return {
    id: nextId('m31'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '乘法（二）',
    type: 'number',
    prompt: `計算：${a} × ${b} = ？`,
    answer: ans,
    unit: '',
    steps: [
      `拆開數位分步乘：${h * 100} × ${b} = ${h * 100 * b}，${t * 10} × ${b} = ${t * 10 * b}，${o} × ${b} = ${o * b}。`,
      `將三個積加起來：${h * 100 * b} + ${t * 10 * b} + ${o * b} = ${ans}。`
    ]
  };
}

// 1.5 兩位數 ÷ 一位數（有餘數）(div_rem)
function genDiv2x1Rem() {
  const d = randInt(3, 9);
  const minQ = Math.max(2, Math.ceil(12 / d));
  const maxQ = Math.floor(98 / d);
  const q = randInt(minQ, maxQ);
  const r = randInt(1, d - 1);
  const dividend = d * q + r;

  return {
    id: nextId('d21'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '除法（一）',
    type: 'div_rem',
    prompt: `計算：${dividend} ÷ ${d} = ？`,
    answer: { q, r },
    steps: [
      `用直式除法計算 ${dividend} ÷ ${d}，商係 ${q}。`,
      `驗算：${d} × ${q} = ${d * q}，餘數 = ${dividend} − ${d * q} = ${r}（餘數 ${r} 比除數 ${d} 細）。`,
      `所以答案係 ${q} 餘 ${r}。`
    ]
  };
}

// 1.6 三位數 ÷ 一位數（有餘數）(div_rem)
function genDiv3x1Rem() {
  const d = randInt(3, 9);
  const minQ = Math.ceil(105 / d);
  const maxQ = Math.floor(990 / d);
  const q = randInt(minQ, maxQ);
  const r = randInt(1, d - 1);
  const dividend = d * q + r;

  return {
    id: nextId('d31'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '除法（二）',
    type: 'div_rem',
    prompt: `計算：${dividend} ÷ ${d} = ？`,
    answer: { q, r },
    steps: [
      `用直式由高位除起：${dividend} ÷ ${d} 得商 ${q}。`,
      `驗算：${d} × ${q} = ${d * q}，餘數 = ${dividend} − ${d * q} = ${r}（餘數 ${r} < ${d}）。`,
      `所以答案係 ${q} 餘 ${r}。`
    ]
  };
}

// 1.7 四則混合運算：a + b × c (number)
function genMixedAddMul() {
  const a = randInt(12, 85);
  const b = randInt(3, 12);
  const c = randInt(2, 9);
  const prod = b * c;
  const ans = a + prod;

  return {
    id: nextId('mix1'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '四則混合運算',
    type: 'number',
    prompt: `計算：${a} + ${b} × ${c} = ？`,
    answer: ans,
    unit: '',
    steps: [
      '根據「先乘除、後加減」法則，先計乘法部分。',
      `先算：${b} × ${c} = ${prod}。`,
      `再算加法：${a} + ${prod} = ${ans}。`
    ]
  };
}

// 1.8 四則混合運算：a − b × c 或 (a + b) × c (number)
function genMixedSubOrBracket() {
  if (Math.random() < 0.5) {
    const b = randInt(3, 12);
    const c = randInt(2, 9);
    const prod = b * c;
    const ans = randInt(10, 75);
    const a = prod + ans;
    return {
      id: nextId('mix2'),
      strand: 'number',
      strandLabel: '數範疇',
      topic: '四則混合運算',
      type: 'number',
      prompt: `計算：${a} − ${b} × ${c} = ？`,
      answer: ans,
      unit: '',
      steps: [
        '根據「先乘除、後加減」法則，先計乘法部分。',
        `先算：${b} × ${c} = ${prod}。`,
        `再算減法：${a} − ${prod} = ${ans}。`
      ]
    };
  }
  const a = randInt(6, 28);
  const b = randInt(4, 22);
  const c = randInt(2, 9);
  const sum = a + b;
  const ans = sum * c;
  return {
    id: nextId('mix3'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '四則混合運算',
    type: 'number',
    prompt: `計算：(${a} + ${b}) × ${c} = ？`,
    answer: ans,
    unit: '',
    steps: [
      '有括號 `( )` 嘅算式，一定要最先計算括號入面嘅部分。',
      `先算括號內：${a} + ${b} = ${sum}。`,
      `再算乘法：${sum} × ${c} = ${ans}。`
    ]
  };
}

// 1.9 分數圖像認識 (fraction + drawFractionCircle)
function genFractionVisual() {
  const den = pick([3, 4, 5, 6, 8, 10, 12]);
  const num = randInt(1, den - 1);

  return {
    id: nextId('fvis'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '分數認識',
    type: 'fraction',
    prompt: `下圖的圓形平均分成 ${den} 份，著色部分佔全圖的幾分之幾？（分母填 ${den}，不用約簡）`,
    answer: { n: num, d: den },
    svg: () => drawFractionCircle(den, num),
    steps: [
      `整個圓形平均分成 ${den} 份，所以分母係 ${den}。`,
      `著咗藍色嘅部分有 ${num} 份，所以分子係 ${num}。`,
      `因此著色部分佔全圖的 ${num}/${den}。`
    ]
  };
}

// 1.10 同分母分數加減 (fraction)
function genFractionAddSub() {
  const isAdd = Math.random() < 0.5;
  const den = pick([5, 6, 7, 8, 9, 10, 12]);
  let a, b, res;

  // 優先揀選最簡分數結果，避免學生困惑是否需要約簡
  let tries = 0;
  do {
    tries += 1;
    if (isAdd) {
      a = randInt(1, den - 2);
      b = randInt(1, den - 1 - a);
      res = a + b;
    } else {
      a = randInt(2, den - 1);
      b = randInt(1, a - 1);
      res = a - b;
    }
  } while (gcd(res, den) !== 1 && tries < 30);

  return {
    id: nextId('fop'),
    strand: 'number',
    strandLabel: '數範疇',
    topic: '同分母分數加減',
    type: 'fraction',
    prompt: `計算：${a}/${den} ${isAdd ? '+' : '−'} ${b}/${den} = ？（分母保持 ${den} 不變）`,
    answer: { n: res, d: den },
    steps: [
      `同分母分數${isAdd ? '相加' : '相減'}時，分母保持不變（仍然係 ${den}）。`,
      `將分子${isAdd ? '相加' : '相減'}：${a} ${isAdd ? '+' : '−'} ${b} = ${res}。`,
      `所以答案係 ${res}/${den}。`
    ]
  };
}

// ================= 2. 度量範疇 (8 題) =================

// 2.1 公里與米換算 (number)
function genKmM() {
  const km = randInt(1, 9);
  const m = pick([40, 85, 120, 250, 305, 460, 500, 675, 780, 809, 950]);
  const ans = km * 1000 + m;

  return {
    id: nextId('kmm'),
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '長度（公里與米）',
    type: 'number',
    prompt: `換算：${km} 公里 ${m} 米 = ？米`,
    answer: ans,
    unit: '米',
    steps: [
      `記住：1 公里 (km) = 1000 米 (m)，所以 ${km} 公里 = ${km * 1000} 米。`,
      `再加上 ${m} 米：${km * 1000} + ${m} = ${ans} 米。`
    ]
  };
}

// 2.2 厘米與毫米換算 (number)
function genCmMm() {
  const cm = randInt(2, 18);
  const mm = randInt(1, 9);
  const ans = cm * 10 + mm;

  return {
    id: nextId('cmmm'),
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '長度（毫米）',
    type: 'number',
    prompt: `換算：${cm} 厘米 ${mm} 毫米 = ？毫米`,
    answer: ans,
    unit: '毫米',
    steps: [
      `記住：1 厘米 (cm) = 10 毫米 (mm)，所以 ${cm} 厘米 = ${cm * 10} 毫米。`,
      `再加上 ${mm} 毫米：${cm * 10} + ${mm} = ${ans} 毫米。`
    ]
  };
}

// 2.3 直尺量度讀數 (number + drawRulerPencil)
function genRulerReading() {
  const lengthMm = randInt(24, 76);
  const cmPart = Math.floor(lengthMm / 10);
  const mmPart = lengthMm % 10;

  return {
    id: nextId('ruler'),
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '直尺量度（毫米）',
    type: 'number',
    prompt: '量一量下圖鉛筆的長度是多少毫米 (mm)？',
    answer: lengthMm,
    unit: 'mm',
    svg: () => drawRulerPencil(lengthMm),
    steps: [
      '鉛筆尾端對齊 0 厘米刻度，筆尖指著的刻度係 ' + `${cmPart} 厘米 ${mmPart} 毫米。`,
      `因為 1 厘米 = 10 毫米，所以 ${cmPart} 厘米 ${mmPart} 毫米 = ${lengthMm} 毫米 (mm)。`
    ]
  };
}

// 2.4 12 小時制 ↔ 24 小時制 (choice)
function genTime12_24() {
  const to24 = Math.random() < 0.5;
  const h12 = randInt(1, 11);
  const m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
  const mStr = String(m).padStart(2, '0');
  const h24 = h12 + 12; // 下午時間最能考核 +12 / -12 轉換

  if (to24) {
    const answer = `${String(h24).padStart(2, '0')}:${mStr}`;
    const candidates = [
      `${String(h12).padStart(2, '0')}:${mStr}`,
      `${String(h24 === 23 ? 22 : h24 + 1).padStart(2, '0')}:${mStr}`,
      `${String(h12 + 10).padStart(2, '0')}:${mStr}`,
      `${String(h24 === 13 ? 15 : h24 - 1).padStart(2, '0')}:${mStr}`
    ];
    const options = makeUniqueOptions(answer, candidates, (k) => `${String(((h24 + k) % 24)).padStart(2, '0')}:${mStr}`);
    return {
      id: nextId('t24'),
      strand: 'measures',
      strandLabel: '度量範疇',
      topic: '24 小時報時制',
      type: 'choice',
      prompt: `「下午 ${h12}:${mStr}」用 24 小時報時制表示，應該寫成甚麼？`,
      options,
      answer,
      steps: [
        '將下午的 12 小時制轉成 24 小時制時，小時部分要加 12，分鐘保持不變。',
        `${h12} + 12 = ${h24}，所以係 ${answer}。`
      ]
    };
  }

  const answer = `下午 ${h12}:${mStr}`;
  const candidates = [
    `上午 ${h12}:${mStr}`,
    `下午 ${h12 === 11 ? 10 : h12 + 1}:${mStr}`,
    `下午 ${h12 === 1 ? 3 : h12 - 1}:${mStr}`,
    `上午 ${h12 === 11 ? 9 : h12 + 1}:${mStr}`
  ];
  const options = makeUniqueOptions(answer, candidates, (k) => `下午 ${((h12 + k) % 11) + 1}:${mStr}`);
  return {
    id: nextId('t12'),
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '24 小時報時制',
    type: 'choice',
    prompt: `24 小時報時制的「${String(h24).padStart(2, '0')}:${mStr}」，用 12 小時制表示是甚麼時間？`,
    options,
    answer,
    steps: [
      `因為 ${h24} 大於 12，所以係「下午」時間。`,
      `小時減 12：${h24} − 12 = ${h12}，分鐘不變，即係「${answer}」。`
    ]
  };
}

// 2.5 鐘面經過時間至下一個整點 (number + drawClock)
function genClockElapsed() {
  const h = randInt(1, 11);
  const m = pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
  const nextH = h + 1;
  const ans = 60 - m;

  return {
    id: nextId('clk'),
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '時間計算',
    type: 'number',
    prompt: `下圖鐘面顯示現在的時間。再過多少分鐘便是 ${nextH} 時正？`,
    answer: ans,
    unit: '分鐘',
    svg: () => drawClock(h, m),
    steps: [
      `先讀出鐘面時間：時針過咗 ${h}，分針指著 ${m / 5}（即 ${m} 分），現在係 ${h} 時 ${m} 分。`,
      `由 ${h} 時 ${m} 分到 ${nextH} 時正（即 ${h} 時 60 分），還差 60 − ${m} = ${ans} 分鐘。`
    ]
  };
}

// 2.6 量杯容量補至 1 升 (number + drawBeaker)
function genBeakerTo1L() {
  const currentMl = pick([100, 200, 300, 400, 500, 600, 700, 800, 900]);
  const ans = 1000 - currentMl;

  return {
    id: nextId('bkr'),
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '容量（升與毫升）',
    type: 'number',
    prompt: '量杯內現有水如下圖所示。要再倒入多少毫升 (mL) 的水，才剛好到達 1 升 (1000 mL)？',
    answer: ans,
    unit: 'mL',
    svg: () => drawBeaker(1000, currentMl, 100),
    steps: [
      `從量杯刻度讀出，現有水量係 ${currentMl} mL。`,
      `記住 1 升 (L) = 1000 毫升 (mL)。`,
      `還需要加入：1000 − ${currentMl} = ${ans} mL。`
    ]
  };
}

// 2.7 重量換算 kg / g (number)
function genWeightKgG() {
  const kg = randInt(1, 8);
  const g = pick([50, 125, 250, 308, 450, 500, 640, 750, 820, 905]);
  const ans = kg * 1000 + g;

  return {
    id: nextId('wgt'),
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '重量（公斤與克）',
    type: 'number',
    prompt: `一個西瓜重 ${kg} 公斤 ${g} 克，即是多少克 (g)？`,
    answer: ans,
    unit: '克',
    steps: [
      `記住：1 公斤 (kg) = 1000 克 (g)，所以 ${kg} 公斤 = ${kg * 1000} 克。`,
      `再加上 ${g} 克：${kg * 1000} + ${g} = ${ans} 克。`
    ]
  };
}

// 2.8 港幣找續 (choice)
function genHkdChange() {
  const pay = pick([50, 100]);
  const item = pick(['故事書', '文具盒', '水樽', '顏色筆', '積木玩具', '運動襪']);
  const priceDollars = pay === 50 ? randInt(12, 42) : randInt(25, 86);
  const priceCents = pick([2, 4, 5, 6, 8]); // 角 (0.2 ~ 0.8)
  const changeDollars = pay - priceDollars - 1;
  const changeCents = 10 - priceCents;

  const fmt = (d, c) => (c === 0 ? `${d} 元` : `${d} 元 ${c} 角`);
  const answer = fmt(changeDollars, changeCents);
  const candidates = [
    fmt(changeDollars + 1, changeCents),
    fmt(changeDollars, priceCents),
    fmt(Math.max(1, changeDollars - 1), changeCents),
    fmt(changeDollars + 1, priceCents)
  ];
  const options = makeUniqueOptions(answer, candidates, (k) => fmt(changeDollars + k + 1, changeCents));

  return {
    id: nextId('hkd'),
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '貨幣與找續',
    type: 'choice',
    prompt: `買一件售 ${priceDollars} 元 ${priceCents} 角的${item}，付出一張 ${pay} 元紙幣，應找回多少？`,
    options,
    answer,
    steps: [
      `將 ${pay} 元拆成 ${pay - 1} 元 10 角，方便減去角位。`,
      `元位：${pay - 1} − ${priceDollars} = ${changeDollars} 元；角位：10 − ${priceCents} = ${changeCents} 角。`,
      `所以應找回 ${answer}。`
    ]
  };
}

// ================= 3. 圖形與空間 (6 題) =================

// 3.1 角的認識 (choice + drawAngle)
function genAngleQuestion() {
  const kind = pick(['right', 'acute', 'obtuse']);
  const map = {
    right: {
      ans: '直角',
      desc: '角上有直角符號，大小剛好等於 90°，所以係直角。'
    },
    acute: {
      ans: '銳角',
      desc: '這個角開口比直角（90°）細，所以係銳角。'
    },
    obtuse: {
      ans: '鈍角',
      desc: '這個角開口比直角（90°）大，但比平角細，所以係鈍角。'
    }
  };
  const info = map[kind];
  const options = shuffle(['直角', '銳角', '鈍角', '平角']);

  return {
    id: nextId('ang'),
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '角與直角',
    type: 'choice',
    prompt: '觀察下圖標示的角，它是甚麼角？',
    options,
    answer: info.ans,
    svg: () => drawAngle(kind),
    steps: [
      '直角 = 90°；銳角比直角細；鈍角比直角大。',
      info.desc
    ]
  };
}

// 3.2 四邊形圖像辨識 (choice + drawShape)
function genQuadVisual() {
  const kind = pick(['trapezium', 'parallelogram']);
  if (kind === 'trapezium') {
    return {
      id: nextId('qvis'),
      strand: 'shape',
      strandLabel: '圖形與空間',
      topic: '四邊形',
      type: 'choice',
      prompt: '下圖的四邊形只有一組對邊平行，它是甚麼圖形？',
      options: shuffle(['梯形', '平行四邊形', '正方形', '長方形']),
      answer: '梯形',
      svg: () => drawShape('trapezium'),
      steps: [
        '梯形的特徵是「只有一組對邊平行」。',
        '圖中上下兩條邊平行，左右兩條邊不平行，所以係梯形。'
      ]
    };
  }
  return {
    id: nextId('qvis'),
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四邊形',
    type: 'choice',
    prompt: '下圖的四邊形有兩組對邊平行且相等，但沒有直角，它是甚麼圖形？',
    options: shuffle(['平行四邊形', '梯形', '正方形', '長方形']),
    answer: '平行四邊形',
    svg: () => drawShape('parallelogram'),
    steps: [
      '平行四邊形有兩組對邊分別平行而且長度相等。',
      '因為它沒有直角，所以不是長方形或正方形，正確答案係平行四邊形。'
    ]
  };
}

// 3.3 四邊形性質概念 (choice)
function genQuadConcept() {
  const bank = [
    {
      prompt: '以下哪一種四邊形「只有一組」對邊平行？',
      options: ['梯形', '長方形', '正方形', '平行四邊形'],
      answer: '梯形',
      steps: [
        '長方形、正方形和平行四邊形都有兩組對邊平行。',
        '只有梯形係「只有一組對邊平行」。'
      ]
    },
    {
      prompt: '以下哪一項關於「正方形」的描述是正確的？',
      options: [
        '四條邊相等，且四個角都是直角',
        '只有兩條邊相等，有兩個直角',
        '四條邊相等，但沒有直角',
        '只有一組對邊平行'
      ],
      answer: '四條邊相等，且四個角都是直角',
      steps: [
        '正方形四條邊長度全部相等，而且四個角都係 90° 直角。',
        '同時正方形亦係特殊的長方形和平行四邊形。'
      ]
    },
    {
      prompt: '長方形和平行四邊形的共同點是甚麼？',
      options: [
        '都有兩組對邊平行且相等',
        '都有四個直角',
        '四條邊一定全部相等',
        '只有一組對邊平行'
      ],
      answer: '都有兩組對邊平行且相等',
      steps: [
        '長方形係平行四邊形嘅一種，兩者都有兩組對邊分別平行且相等。',
        '但普通平行四邊形未必有直角，四條邊亦未必全部相等。'
      ]
    }
  ];
  const item = pick(bank);
  return {
    id: nextId('qcon'),
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四邊形性質',
    type: 'choice',
    prompt: item.prompt,
    options: shuffle(item.options),
    answer: item.answer,
    steps: item.steps
  };
}

// 3.4 三角形 (choice)
function genTriangleQuestion() {
  const variant = randInt(0, 2);
  if (variant === 0) {
    return {
      id: nextId('tri'),
      strand: 'shape',
      strandLabel: '圖形與空間',
      topic: '三角形',
      type: 'choice',
      prompt: '下圖三角形有兩條邊長度相等，它是甚麼三角形？',
      options: shuffle(['等腰三角形', '等邊三角形', '直角三角形', '不等邊三角形']),
      answer: '等腰三角形',
      svg: () => drawShape('isosceles'),
      steps: [
        '圖中左右兩條邊有相同嘅等長記號，代表有兩條邊長度相等。',
        '有兩條邊相等的三角形叫做「等腰三角形」。'
      ]
    };
  }
  if (variant === 1) {
    return {
      id: nextId('tri'),
      strand: 'shape',
      strandLabel: '圖形與空間',
      topic: '三角形',
      type: 'choice',
      prompt: '一個三角形的三條邊長度都是 7 cm，它是甚麼三角形？',
      options: shuffle(['等邊三角形', '直角三角形', '不等邊三角形', '鈍角三角形']),
      answer: '等邊三角形',
      steps: [
        '三條邊都係 7 cm，代表三條邊長度全部相等。',
        '三條邊長度相等的三角形稱為「等邊三角形」。'
      ]
    };
  }
  return {
    id: nextId('tri'),
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '三角形',
    type: 'choice',
    prompt: '一個三角形「最多」可以有多少個直角？',
    options: shuffle(['1 個', '2 個', '3 個', '0 個']),
    answer: '1 個',
    steps: [
      '三角形三個內角加起來等於 180°（兩個直角）。',
      '如果有兩個直角就已經 180°，無法構成第三個角，所以一個三角形最多只有 1 個直角。'
    ]
  };
}

// 3.5 方向轉向 (choice)
function genCompassTurn() {
  const dirs = ['北', '東', '南', '西'];
  const startIdx = randInt(0, 3);
  const clockwise = Math.random() < 0.5;
  const turns = pick([1, 2]); // 1 個直角 (90°) 或 2 個直角 (180°)
  const delta = clockwise ? turns : -turns;
  const endIdx = (startIdx + delta + 4) % 4;
  const turnText = turns === 1 ? '轉 1 個直角（90°）' : '向後轉（180°）';
  const dirText = clockwise ? '順時針' : '逆時針';

  return {
    id: nextId('dir1'),
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '方向',
    type: 'choice',
    prompt: `面向「${dirs[startIdx]}」方，${turns === 1 ? `向${dirText}${turnText}` : '向後轉 180°'}後，現在面向哪一方？`,
    options: shuffle(dirs),
    answer: dirs[endIdx],
    steps: [
      '記住四個主要方向順時針順序係：北 → 東 → 南 → 西。',
      turns === 1
        ? `由「${dirs[startIdx]}」${dirText}轉 1 個直角（一格），就會面向「${dirs[endIdx]}」方。`
        : `向後轉 180° 即係轉去相反方向，「${dirs[startIdx]}」的相反方向係「${dirs[endIdx]}」方。`
    ]
  };
}

// 3.6 地圖方位 (choice + drawCompassMap)
function genCompassMapQuestion() {
  const qs = [
    {
      prompt: '根據下圖，公園在學校的哪一面？',
      answer: '西面',
      steps: [
        '睇右上角指南針：上方為北、下方為南、左方為西、右方為東。',
        '公園喺學校嘅左邊，所以公園在學校的「西面」。'
      ]
    },
    {
      prompt: '根據下圖，圖書館在學校的哪一面？',
      answer: '北面',
      steps: [
        '睇右上角指南針：上方為北、下方為南、左方為西、右方為東。',
        '圖書館喺學校嘅正上方，所以圖書館在學校的「北面」。'
      ]
    },
    {
      prompt: '根據下圖，港鐵站在學校的哪一面？',
      answer: '南面',
      steps: [
        '睇右上角指南針：上方為北、下方為南、左方為西、右方為東。',
        '港鐵站喺學校嘅正下方，所以港鐵站在學校的「南面」。'
      ]
    },
    {
      prompt: '根據下圖，學校在公園的哪一面？',
      answer: '東面',
      steps: [
        '公園喺學校嘅西面（左邊），反過來學校就喺公園嘅右邊。',
        '指南針右方為東，所以學校在公園的「東面」。'
      ]
    }
  ];
  const item = pick(qs);
  return {
    id: nextId('dir2'),
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '方向與地圖',
    type: 'choice',
    prompt: item.prompt,
    options: shuffle(['東面', '南面', '西面', '北面']),
    answer: item.answer,
    svg: () => drawCompassMap(),
    steps: item.steps
  };
}

// ================= 4. 數據處理 (6 題，全部搭配 drawBarChart) =================
const BAR_DATA = [
  { label: '士多啤梨', value: 12 },
  { label: '橙', value: 8 },
  { label: '蘋果', value: 14 },
  { label: '香蕉', value: 6 },
  { label: '提子', value: 4 }
];

function genDataQuestions() {
  const results = [];

  // 4.1 直接讀數 (number)
  const fRead = pick(BAR_DATA);
  results.push({
    id: nextId('dat1'),
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖讀數',
    type: 'number',
    prompt: `根據下圖棒形圖，最喜歡「${fRead.label}」的同學有多少人？`,
    answer: fRead.value,
    unit: '人',
    svg: () => drawBarChart(),
    steps: [
      `先找出橫軸上「${fRead.label}」的棒條，再對齊左邊縱軸刻度。`,
      `縱軸每格代表 2 人，「${fRead.label}」對齊刻度 ${fRead.value}，所以係 ${fRead.value} 人。`
    ]
  });

  // 4.2 兩項相差 (number)
  const pairDiff = shuffle(BAR_DATA).slice(0, 2).sort((a, b) => b.value - a.value);
  const diffAns = pairDiff[0].value - pairDiff[1].value;
  results.push({
    id: nextId('dat2'),
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖比較',
    type: 'number',
    prompt: `根據棒形圖，最喜歡「${pairDiff[0].label}」的同學比最喜歡「${pairDiff[1].label}」的多多少人？`,
    answer: diffAns,
    unit: '人',
    svg: () => drawBarChart(),
    steps: [
      `最喜歡「${pairDiff[0].label}」有 ${pairDiff[0].value} 人，最喜歡「${pairDiff[1].label}」有 ${pairDiff[1].value} 人。`,
      `求相差用減法：${pairDiff[0].value} − ${pairDiff[1].value} = ${diffAns} 人。`
    ]
  });

  // 4.3 兩項合計 (number)
  const pairSum = shuffle(BAR_DATA).slice(0, 2);
  const sumAns = pairSum[0].value + pairSum[1].value;
  results.push({
    id: nextId('dat3'),
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖計算',
    type: 'number',
    prompt: `根據棒形圖，最喜歡「${pairSum[0].label}」和「${pairSum[1].label}」的同學共有多少人？`,
    answer: sumAns,
    unit: '人',
    svg: () => drawBarChart(),
    steps: [
      `「${pairSum[0].label}」有 ${pairSum[0].value} 人，「${pairSum[1].label}」有 ${pairSum[1].value} 人。`,
      `求總和用加法：${pairSum[0].value} + ${pairSum[1].value} = ${sumAns} 人。`
    ]
  });

  // 4.4 最多 / 最少選擇 (choice)
  const askMost = Math.random() < 0.5;
  const extremeAns = askMost ? '蘋果' : '提子';
  const otherLabels = BAR_DATA.filter((d) => d.label !== extremeAns).map((d) => d.label);
  const opts4 = makeUniqueOptions(extremeAns, otherLabels, () => '橙');
  results.push({
    id: nextId('dat4'),
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖分析',
    type: 'choice',
    prompt: `根據棒形圖，${askMost ? '最多' : '最少'}同學喜歡的水果是哪一種？`,
    options: opts4,
    answer: extremeAns,
    svg: () => drawBarChart(),
    steps: [
      askMost
        ? '最高嘅棒條代表人數最多，圖中「蘋果」有 14 人，係最高嘅一條。'
        : '最矮嘅棒條代表人數最少，圖中「提子」只有 4 人，係最矮嘅一條。',
      `所以答案係「${extremeAns}」。`
    ]
  });

  // 4.5 總人數或倍數比較 (number)
  if (Math.random() < 0.5) {
    const total = BAR_DATA.reduce((acc, d) => acc + d.value, 0);
    results.push({
      id: nextId('dat5'),
      strand: 'data',
      strandLabel: '數據處理',
      topic: '棒形圖總數',
      type: 'number',
      prompt: '根據棒形圖，3A 班全班共有多少位同學參與投票？',
      answer: total,
      unit: '人',
      svg: () => drawBarChart(),
      steps: [
        '將 5 種水果嘅人數全部加起來：12 + 8 + 14 + 6 + 4。',
        `12 + 8 = 20，20 + 14 = 34，34 + 6 = 40，40 + 4 = ${total} 人。`
      ]
    });
  } else {
    const ratioPairs = [
      { big: BAR_DATA[0], small: BAR_DATA[3] }, // 12 / 6 = 2
      { big: BAR_DATA[0], small: BAR_DATA[4] }, // 12 / 4 = 3
      { big: BAR_DATA[1], small: BAR_DATA[4] }  // 8 / 4 = 2
    ];
    const rp = pick(ratioPairs);
    const mult = rp.big.value / rp.small.value;
    results.push({
      id: nextId('dat5'),
      strand: 'data',
      strandLabel: '數據處理',
      topic: '棒形圖倍數',
      type: 'number',
      prompt: `根據棒形圖，最喜歡「${rp.big.label}」的人數是最喜歡「${rp.small.label}」的多少倍？`,
      answer: mult,
      unit: '倍',
      svg: () => drawBarChart(),
      steps: [
        `「${rp.big.label}」有 ${rp.big.value} 人，「${rp.small.label}」有 ${rp.small.value} 人。`,
        `計算倍數：${rp.big.value} ÷ ${rp.small.value} = ${mult} 倍。`
      ]
    });
  }

  // 4.6 刻度 / 三項合計 / 門檻計數 (number)
  const v6 = randInt(0, 2);
  if (v6 === 0) {
    const trio = shuffle(BAR_DATA).slice(0, 3);
    const trioSum = trio[0].value + trio[1].value + trio[2].value;
    results.push({
      id: nextId('dat6'),
      strand: 'data',
      strandLabel: '數據處理',
      topic: '棒形圖計算',
      type: 'number',
      prompt: `根據棒形圖，最喜歡「${trio[0].label}」、「${trio[1].label}」和「${trio[2].label}」的同學共有多少人？`,
      answer: trioSum,
      unit: '人',
      svg: () => drawBarChart(),
      steps: [
        `分別讀出人數：${trio[0].value} 人、${trio[1].value} 人、${trio[2].value} 人。`,
        `相加：${trio[0].value} + ${trio[1].value} + ${trio[2].value} = ${trioSum} 人。`
      ]
    });
  } else if (v6 === 1) {
    results.push({
      id: nextId('dat6'),
      strand: 'data',
      strandLabel: '數據處理',
      topic: '棒形圖刻度',
      type: 'number',
      prompt: '觀察下圖棒形圖的縱軸，每一大格代表多少人？',
      answer: 2,
      unit: '人',
      svg: () => drawBarChart(),
      steps: [
        '睇左邊縱軸刻度：0、2、4、6、8、10、12、14、16。',
        '每往上一格增加 2，所以每一格代表 2 人。'
      ]
    });
  } else {
    const threshold = pick([8, 10]);
    const count = BAR_DATA.filter((d) => d.value >= threshold).length;
    const matched = BAR_DATA.filter((d) => d.value >= threshold).map((d) => `${d.label}(${d.value}人)`);
    results.push({
      id: nextId('dat6'),
      strand: 'data',
      strandLabel: '數據處理',
      topic: '棒形圖統計',
      type: 'number',
      prompt: `根據棒形圖，有多少種水果獲得 ${threshold} 人或以上喜歡？`,
      answer: count,
      unit: '種',
      svg: () => drawBarChart(),
      steps: [
        `找出人數大於或等於 ${threshold} 人的水果：${matched.join('、')}。`,
        `數一數，共有 ${count} 種水果。`
      ]
    });
  }

  return results;
}

// ================= 主匯出：每日 30 題無限出題器 =================
export function generateDaily30Math() {
  const numberQs = [
    genPlaceValue(),
    genFiveDigitCompare(),
    genMul2x1(),
    genMul3x1(),
    genDiv2x1Rem(),
    genDiv3x1Rem(),
    genMixedAddMul(),
    genMixedSubOrBracket(),
    genFractionVisual(),
    genFractionAddSub()
  ];

  const measuresQs = [
    genKmM(),
    genCmMm(),
    genRulerReading(),
    genTime12_24(),
    genClockElapsed(),
    genBeakerTo1L(),
    genWeightKgG(),
    genHkdChange()
  ];

  const shapeQs = [
    genAngleQuestion(),
    genQuadVisual(),
    genQuadConcept(),
    genTriangleQuestion(),
    genCompassTurn(),
    genCompassMapQuestion()
  ];

  const dataQs = genDataQuestions();

  return shuffle([...numberQs, ...measuresQs, ...shapeQs, ...dataQs]);
}
