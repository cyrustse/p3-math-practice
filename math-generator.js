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
import { getLang } from './i18n.js';

// ================= Shared Random Helpers =================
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

// ================= 1. Number Strand (10 Qs) =================

// 1.1 5-Digit Place Value (choice)
function genPlaceValue(lang) {
  const isEn = lang === 'en';
  const first = randInt(1, 9);
  const pool = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => d !== first));
  const digits = [first, pool[0], pool[1], pool[2], pool[3]];
  const num = Number(digits.join(''));

  const nonZeroIndices = digits
    .map((d, i) => (d !== 0 ? i : -1))
    .filter((i) => i !== -1);
  const posIdx = pick(nonZeroIndices);
  const digit = digits[posIdx];
  const placeNames = isEn
    ? ['ten-thousands place', 'thousands place', 'hundreds place', 'tens place', 'units place']
    : ['萬位', '千位', '百位', '十位', '個位'];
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
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? '5-Digit Numbers' : '五位數',
    type: 'choice',
    prompt: isEn
      ? `In the 5-digit number "${formatFiveDigit(num)}", what is the value of the digit "${digit}"?`
      : `在五位數「${formatFiveDigit(num)}」中，數字「${digit}」代表多少？`,
    options,
    answer,
    steps: isEn
      ? [
          `From right to left: ${digits[4]} (units), ${digits[3]} (tens), ${digits[2]} (hundreds), ${digits[1]} (thousands), ${digits[0]} (ten-thousands).`,
          `Since "${digit}" is in the ${placeNames[posIdx]}, its value is ${digit} × ${multipliers[posIdx]} = ${answer}.`
        ]
      : [
          `由右至左數數位：${digits[4]} 係個位、${digits[3]} 係十位、${digits[2]} 係百位、${digits[1]} 係千位、${digits[0]} 係萬位。`,
          `因為數字「${digit}」喺${placeNames[posIdx]}，所以代表 ${digit} × ${multipliers[posIdx]} = ${answer}。`
        ]
  };
}

// 1.2 Comparing 5-Digit Numbers (choice)
function genFiveDigitCompare(lang) {
  const isEn = lang === 'en';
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
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? 'Comparing 5-Digit Numbers' : '五位數比較',
    type: 'choice',
    prompt: isEn
      ? `Which of the following 5-digit numbers is the ${askMax ? 'LARGEST' : 'SMALLEST'}?`
      : `以下哪一個五位數「${askMax ? '最大' : '最小'}」？`,
    options,
    answer,
    steps: isEn
      ? [
          'Compare 5-digit numbers from the leftmost digit (ten-thousands) to the right: thousands, hundreds, tens, then units.',
          `Ordered from ${askMax ? 'largest to smallest' : 'smallest to largest'}: ${sorted.map(formatFiveDigit).join(askMax ? ' > ' : ' < ')}.`,
          `Therefore, the ${askMax ? 'largest' : 'smallest'} number is ${answer}.`
        ]
      : [
          '比較五位數大小時，由最左邊（萬位）開始逐個數位比較，相同就再比千位、百位、十位、個位。',
          `由${askMax ? '大至小' : '小至大'}排列：${sorted.map(formatFiveDigit).join(askMax ? ' > ' : ' < ')}。`,
          `所以${askMax ? '最大' : '最小'}嘅五位數係 ${answer}。`
        ]
  };
}

// 1.3 2-Digit × 1-Digit (number)
function genMul2x1(lang) {
  const isEn = lang === 'en';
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
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? 'Multiplication (I)' : '乘法（一）',
    type: 'number',
    prompt: isEn ? `Calculate: ${a} × ${b} = ?` : `計算：${a} × ${b} = ？`,
    answer: ans,
    unit: '',
    steps: isEn
      ? [
          `Multiply the units first: ${ones} × ${b} = ${onesProd}${carry > 0 ? ` (write ${onesDigit}, carry ${carry} to the tens)` : ''}.`,
          `Multiply the tens: ${tens} × ${b} = ${tens * b}${carry > 0 ? `, plus carry ${carry} equals ${tensProd}` : ''}.`,
          `The answer is ${ans}.`
        ]
      : [
          `先乘個位：${ones} × ${b} = ${onesProd}${carry > 0 ? `（寫 ${onesDigit}，進 ${carry} 到十位）` : ''}。`,
          `再乘十位：${tens} × ${b} = ${tens * b}${carry > 0 ? `，加上進位 ${carry} 等於 ${tensProd}` : ''}。`,
          `合起來答案係 ${ans}。`
        ]
  };
}

// 1.4 3-Digit × 1-Digit (number)
function genMul3x1(lang) {
  const isEn = lang === 'en';
  const a = randInt(112, 898);
  const b = randInt(2, 9);
  const ans = a * b;
  const h = Math.floor(a / 100);
  const t = Math.floor((a % 100) / 10);
  const o = a % 10;

  return {
    id: nextId('m31'),
    strand: 'number',
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? 'Multiplication (II)' : '乘法（二）',
    type: 'number',
    prompt: isEn ? `Calculate: ${a} × ${b} = ?` : `計算：${a} × ${b} = ？`,
    answer: ans,
    unit: '',
    steps: isEn
      ? [
          `Break into place values: ${h * 100} × ${b} = ${h * 100 * b}, ${t * 10} × ${b} = ${t * 10 * b}, ${o} × ${b} = ${o * b}.`,
          `Add the partial products: ${h * 100 * b} + ${t * 10 * b} + ${o * b} = ${ans}.`
        ]
      : [
          `拆開數位分步乘：${h * 100} × ${b} = ${h * 100 * b}，${t * 10} × ${b} = ${t * 10 * b}，${o} × ${b} = ${o * b}。`,
          `將三個積加起來：${h * 100 * b} + ${t * 10 * b} + ${o * b} = ${ans}。`
        ]
  };
}

// 1.5 2-Digit ÷ 1-Digit with Remainder (div_rem)
function genDiv2x1Rem(lang) {
  const isEn = lang === 'en';
  const d = randInt(3, 9);
  const minQ = Math.max(2, Math.ceil(12 / d));
  const maxQ = Math.floor(98 / d);
  const q = randInt(minQ, maxQ);
  const r = randInt(1, d - 1);
  const dividend = d * q + r;

  return {
    id: nextId('d21'),
    strand: 'number',
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? 'Division (I)' : '除法（一）',
    type: 'div_rem',
    prompt: isEn ? `Calculate: ${dividend} ÷ ${d} = ?` : `計算：${dividend} ÷ ${d} = ？`,
    answer: { q, r },
    steps: isEn
      ? [
          `Using long division, ${dividend} ÷ ${d} gives a quotient of ${q}.`,
          `Check: ${d} × ${q} = ${d * q}, and remainder = ${dividend} − ${d * q} = ${r} (remainder ${r} < divisor ${d}).`,
          `So the answer is ${q} ... ${r}.`
        ]
      : [
          `用直式除法計算 ${dividend} ÷ ${d}，商係 ${q}。`,
          `驗算：${d} × ${q} = ${d * q}，餘數 = ${dividend} − ${d * q} = ${r}（餘數 ${r} 比除數 ${d} 細）。`,
          `所以答案係 ${q} 餘 ${r}。`
        ]
  };
}

// 1.6 3-Digit ÷ 1-Digit with Remainder (div_rem)
function genDiv3x1Rem(lang) {
  const isEn = lang === 'en';
  const d = randInt(3, 9);
  const minQ = Math.ceil(105 / d);
  const maxQ = Math.floor(990 / d);
  const q = randInt(minQ, maxQ);
  const r = randInt(1, d - 1);
  const dividend = d * q + r;

  return {
    id: nextId('d31'),
    strand: 'number',
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? 'Division (II)' : '除法（二）',
    type: 'div_rem',
    prompt: isEn ? `Calculate: ${dividend} ÷ ${d} = ?` : `計算：${dividend} ÷ ${d} = ？`,
    answer: { q, r },
    steps: isEn
      ? [
          `Divide from the highest place value: ${dividend} ÷ ${d} gives quotient ${q}.`,
          `Check: ${d} × ${q} = ${d * q}, remainder = ${dividend} − ${d * q} = ${r} (${r} < ${d}).`,
          `So the answer is ${q} ... ${r}.`
        ]
      : [
          `用直式由高位除起：${dividend} ÷ ${d} 得商 ${q}。`,
          `驗算：${d} × ${q} = ${d * q}，餘數 = ${dividend} − ${d * q} = ${r}（餘數 ${r} < ${d}）。`,
          `所以答案係 ${q} 餘 ${r}。`
        ]
  };
}

// 1.7 Mixed Operations: a + b × c (number)
function genMixedAddMul(lang) {
  const isEn = lang === 'en';
  const a = randInt(12, 85);
  const b = randInt(3, 12);
  const c = randInt(2, 9);
  const prod = b * c;
  const ans = a + prod;

  return {
    id: nextId('mix1'),
    strand: 'number',
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? 'Mixed Operations' : '四則混合運算',
    type: 'number',
    prompt: isEn ? `Calculate: ${a} + ${b} × ${c} = ?` : `計算：${a} + ${b} × ${c} = ？`,
    answer: ans,
    unit: '',
    steps: isEn
      ? [
          'Follow the order of operations: multiply before adding.',
          `First multiply: ${b} × ${c} = ${prod}.`,
          `Then add: ${a} + ${prod} = ${ans}.`
        ]
      : [
          '根據「先乘除、後加減」法則，先計乘法部分。',
          `先算：${b} × ${c} = ${prod}。`,
          `再算加法：${a} + ${prod} = ${ans}。`
        ]
  };
}

// 1.8 Mixed Operations: a − b × c or (a + b) × c (number)
function genMixedSubOrBracket(lang) {
  const isEn = lang === 'en';
  if (Math.random() < 0.5) {
    const b = randInt(3, 12);
    const c = randInt(2, 9);
    const prod = b * c;
    const ans = randInt(10, 75);
    const a = prod + ans;
    return {
      id: nextId('mix2'),
      strand: 'number',
      strandLabel: isEn ? 'Number' : '數範疇',
      topic: isEn ? 'Mixed Operations' : '四則混合運算',
      type: 'number',
      prompt: isEn ? `Calculate: ${a} − ${b} × ${c} = ?` : `計算：${a} − ${b} × ${c} = ？`,
      answer: ans,
      unit: '',
      steps: isEn
        ? [
            'Follow the order of operations: multiply before subtracting.',
            `First multiply: ${b} × ${c} = ${prod}.`,
            `Then subtract: ${a} − ${prod} = ${ans}.`
          ]
        : [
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
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? 'Mixed Operations' : '四則混合運算',
    type: 'number',
    prompt: isEn ? `Calculate: (${a} + ${b}) × ${c} = ?` : `計算：(${a} + ${b}) × ${c} = ？`,
    answer: ans,
    unit: '',
    steps: isEn
      ? [
          'Always calculate inside brackets ( ) first.',
          `Inside the brackets: ${a} + ${b} = ${sum}.`,
          `Then multiply: ${sum} × ${c} = ${ans}.`
        ]
      : [
          '有括號 `( )` 嘅算式，一定要最先計算括號入面嘅部分。',
          `先算括號內：${a} + ${b} = ${sum}。`,
          `再算乘法：${sum} × ${c} = ${ans}。`
        ]
  };
}

// 1.9 Visual Fraction (fraction + drawFractionCircle)
function genFractionVisual(lang) {
  const isEn = lang === 'en';
  const den = pick([3, 4, 5, 6, 8, 10, 12]);
  const num = randInt(1, den - 1);

  return {
    id: nextId('fvis'),
    strand: 'number',
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? 'Fractions' : '分數認識',
    type: 'fraction',
    prompt: isEn
      ? `The circle below is divided into ${den} equal parts. What fraction of the whole is shaded blue? (Use denominator ${den}; no need to simplify.)`
      : `下圖的圓形平均分成 ${den} 份，著色部分佔全圖的幾分之幾？（分母填 ${den}，不用約簡）`,
    answer: { n: num, d: den },
    svg: () => drawFractionCircle(den, num),
    steps: isEn
      ? [
          `The circle is divided into ${den} equal parts, so the denominator is ${den}.`,
          `There are ${num} shaded blue ${num === 1 ? 'part' : 'parts'}, so the numerator is ${num}.`,
          `Therefore, the shaded fraction is ${num}/${den}.`
        ]
      : [
          `整個圓形平均分成 ${den} 份，所以分母係 ${den}。`,
          `著咗藍色嘅部分有 ${num} 份，所以分子係 ${num}。`,
          `因此著色部分佔全圖的 ${num}/${den}。`
        ]
  };
}

// 1.10 Like Fraction Addition / Subtraction (fraction)
function genFractionAddSub(lang) {
  const isEn = lang === 'en';
  const isAdd = Math.random() < 0.5;
  const den = pick([5, 6, 7, 8, 9, 10, 12]);
  let a, b, res;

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
    strandLabel: isEn ? 'Number' : '數範疇',
    topic: isEn ? 'Adding & Subtracting Fractions' : '同分母分數加減',
    type: 'fraction',
    prompt: isEn
      ? `Calculate: ${a}/${den} ${isAdd ? '+' : '−'} ${b}/${den} = ? (Keep the denominator as ${den}.)`
      : `計算：${a}/${den} ${isAdd ? '+' : '−'} ${b}/${den} = ？（分母保持 ${den} 不變）`,
    answer: { n: res, d: den },
    steps: isEn
      ? [
          `When ${isAdd ? 'adding' : 'subtracting'} fractions with the same denominator, keep the denominator (${den}) unchanged.`,
          `${isAdd ? 'Add' : 'Subtract'} the numerators: ${a} ${isAdd ? '+' : '−'} ${b} = ${res}.`,
          `So the answer is ${res}/${den}.`
        ]
      : [
          `同分母分數${isAdd ? '相加' : '相減'}時，分母保持不變（仍然係 ${den}）。`,
          `將分子${isAdd ? '相加' : '相減'}：${a} ${isAdd ? '+' : '−'} ${b} = ${res}。`,
          `所以答案係 ${res}/${den}。`
        ]
  };
}

// ================= 2. Measures Strand (8 Qs) =================

// 2.1 km and m conversion (number)
function genKmM(lang) {
  const isEn = lang === 'en';
  const km = randInt(1, 9);
  const m = pick([40, 85, 120, 250, 305, 460, 500, 675, 780, 809, 950]);
  const ans = km * 1000 + m;

  return {
    id: nextId('kmm'),
    strand: 'measures',
    strandLabel: isEn ? 'Measures' : '度量範疇',
    topic: isEn ? 'Length (km & m)' : '長度（公里與米）',
    type: 'number',
    prompt: isEn ? `Convert: ${km} km ${m} m = ? m` : `換算：${km} 公里 ${m} 米 = ？米`,
    answer: ans,
    unit: isEn ? 'm' : '米',
    steps: isEn
      ? [
          `Remember: 1 km = 1000 m, so ${km} km = ${km * 1000} m.`,
          `Add ${m} m: ${km * 1000} + ${m} = ${ans} m.`
        ]
      : [
          `記住：1 公里 (km) = 1000 米 (m)，所以 ${km} 公里 = ${km * 1000} 米。`,
          `再加上 ${m} 米：${km * 1000} + ${m} = ${ans} 米。`
        ]
  };
}

// 2.2 cm and mm conversion (number)
function genCmMm(lang) {
  const isEn = lang === 'en';
  const cm = randInt(2, 18);
  const mm = randInt(1, 9);
  const ans = cm * 10 + mm;

  return {
    id: nextId('cmmm'),
    strand: 'measures',
    strandLabel: isEn ? 'Measures' : '度量範疇',
    topic: isEn ? 'Length (cm & mm)' : '長度（毫米）',
    type: 'number',
    prompt: isEn ? `Convert: ${cm} cm ${mm} mm = ? mm` : `換算：${cm} 厘米 ${mm} 毫米 = ？毫米`,
    answer: ans,
    unit: isEn ? 'mm' : '毫米',
    steps: isEn
      ? [
          `Remember: 1 cm = 10 mm, so ${cm} cm = ${cm * 10} mm.`,
          `Add ${mm} mm: ${cm * 10} + ${mm} = ${ans} mm.`
        ]
      : [
          `記住：1 厘米 (cm) = 10 毫米 (mm)，所以 ${cm} 厘米 = ${cm * 10} 毫米。`,
          `再加上 ${mm} 毫米：${cm * 10} + ${mm} = ${ans} 毫米。`
        ]
  };
}

// 2.3 Ruler Reading (number + drawRulerPencil)
function genRulerReading(lang) {
  const isEn = lang === 'en';
  const lengthMm = randInt(24, 76);
  const cmPart = Math.floor(lengthMm / 10);
  const mmPart = lengthMm % 10;

  return {
    id: nextId('ruler'),
    strand: 'measures',
    strandLabel: isEn ? 'Measures' : '度量範疇',
    topic: isEn ? 'Measuring Length (mm)' : '直尺量度（毫米）',
    type: 'number',
    prompt: isEn
      ? 'Measure the pencil in the diagram below. What is its length in millimetres (mm)?'
      : '量一量下圖鉛筆的長度是多少毫米 (mm)？',
    answer: lengthMm,
    unit: 'mm',
    svg: () => drawRulerPencil(lengthMm),
    steps: isEn
      ? [
          `The end of the pencil is aligned with 0 cm, and the tip reaches ${cmPart} cm ${mmPart} mm.`,
          `Since 1 cm = 10 mm, ${cmPart} cm ${mmPart} mm = ${lengthMm} mm.`
        ]
      : [
          '鉛筆尾端對齊 0 厘米刻度，筆尖指著的刻度係 ' + `${cmPart} 厘米 ${mmPart} 毫米。`,
          `因為 1 厘米 = 10 毫米，所以 ${cmPart} 厘米 ${mmPart} 毫米 = ${lengthMm} 毫米 (mm)。`
        ]
  };
}

// 2.4 12-Hour <-> 24-Hour Time (choice)
function genTime12_24(lang) {
  const isEn = lang === 'en';
  const to24 = Math.random() < 0.5;
  const h12 = randInt(1, 11);
  const m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
  const mStr = String(m).padStart(2, '0');
  const h24 = h12 + 12;

  if (to24) {
    const answer = `${String(h24).padStart(2, '0')}:${mStr}`;
    const candidates = [
      `${String(h12).padStart(2, '0')}:${mStr}`,
      `${String(h24 === 23 ? 22 : h24 + 1).padStart(2, '0')}:${mStr}`,
      `${String(h12 + 10).padStart(2, '0')}:${mStr}`,
      `${String(h24 === 13 ? 15 : h24 - 1).padStart(2, '0')}:${mStr}`
    ];
    const options = makeUniqueOptions(answer, candidates, (k) => `${String((h24 + k) % 24).padStart(2, '0')}:${mStr}`);
    return {
      id: nextId('t24'),
      strand: 'measures',
      strandLabel: isEn ? 'Measures' : '度量範疇',
      topic: isEn ? '24-Hour Clock' : '24 小時報時制',
      type: 'choice',
      prompt: isEn
        ? `How is "${h12}:${mStr} p.m." written in the 24-hour clock?`
        : `「下午 ${h12}:${mStr}」用 24 小時報時制表示，應該寫成甚麼？`,
      options,
      answer,
      steps: isEn
        ? [
            'To convert a p.m. time (1:00 p.m. to 11:59 p.m.) to the 24-hour clock, add 12 to the hour and keep the minutes unchanged.',
            `${h12} + 12 = ${h24}, so the time is ${answer}.`
          ]
        : [
            '將下午的 12 小時制轉成 24 小時制時，小時部分要加 12，分鐘保持不變。',
            `${h12} + 12 = ${h24}，所以係 ${answer}。`
          ]
    };
  }

  const answer = isEn ? `${h12}:${mStr} p.m.` : `下午 ${h12}:${mStr}`;
  const candidates = isEn
    ? [
        `${h12}:${mStr} a.m.`,
        `${h12 === 11 ? 10 : h12 + 1}:${mStr} p.m.`,
        `${h12 === 1 ? 3 : h12 - 1}:${mStr} p.m.`,
        `${h12 === 11 ? 9 : h12 + 1}:${mStr} a.m.`
      ]
    : [
        `上午 ${h12}:${mStr}`,
        `下午 ${h12 === 11 ? 10 : h12 + 1}:${mStr}`,
        `下午 ${h12 === 1 ? 3 : h12 - 1}:${mStr}`,
        `上午 ${h12 === 11 ? 9 : h12 + 1}:${mStr}`
      ];
  const options = makeUniqueOptions(
    answer,
    candidates,
    (k) => (isEn ? `${((h12 + k) % 11) + 1}:${mStr} p.m.` : `下午 ${((h12 + k) % 11) + 1}:${mStr}`)
  );
  return {
    id: nextId('t12'),
    strand: 'measures',
    strandLabel: isEn ? 'Measures' : '度量範疇',
    topic: isEn ? '24-Hour Clock' : '24 小時報時制',
    type: 'choice',
    prompt: isEn
      ? `How is "${String(h24).padStart(2, '0')}:${mStr}" (24-hour clock) written in the 12-hour clock?`
      : `24 小時報時制的「${String(h24).padStart(2, '0')}:${mStr}」，用 12 小時制表示是甚麼時間？`,
    options,
    answer,
    steps: isEn
      ? [
          `Since ${h24} is greater than 12, it is a p.m. time.`,
          `Subtract 12 from the hour: ${h24} − 12 = ${h12}, keeping the minutes unchanged, giving ${answer}.`
        ]
      : [
          `因為 ${h24} 大於 12，所以係「下午」時間。`,
          `小時減 12：${h24} − 12 = ${h12}，分鐘不變，即係「${answer}」。`
        ]
  };
}

// 2.5 Clock Elapsed Time to Next Hour (number + drawClock)
function genClockElapsed(lang) {
  const isEn = lang === 'en';
  const h = randInt(1, 11);
  const m = pick([10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
  const nextH = h + 1;
  const ans = 60 - m;

  return {
    id: nextId('clk'),
    strand: 'measures',
    strandLabel: isEn ? 'Measures' : '度量範疇',
    topic: isEn ? 'Time Intervals' : '時間計算',
    type: 'number',
    prompt: isEn
      ? `The clock below shows the current time. How many more minutes until ${nextH}:00?`
      : `下圖鐘面顯示現在的時間。再過多少分鐘便是 ${nextH} 時正？`,
    answer: ans,
    unit: isEn ? 'min' : '分鐘',
    svg: () => drawClock(h, m),
    steps: isEn
      ? [
          `Read the clock: the hour hand is past ${h} and the minute hand points to ${m / 5} (${m} minutes), so the time is ${h}:${String(m).padStart(2, '0')}.`,
          `From ${h}:${String(m).padStart(2, '0')} to ${nextH}:00 (60 minutes), there are 60 − ${m} = ${ans} minutes left.`
        ]
      : [
          `先讀出鐘面時間：時針過咗 ${h}，分針指著 ${m / 5}（即 ${m} 分），現在係 ${h} 時 ${m} 分。`,
          `由 ${h} 時 ${m} 分到 ${nextH} 時正（即 ${h} 時 60 分），還差 60 − ${m} = ${ans} 分鐘。`
        ]
  };
}

// 2.6 Beaker Capacity to 1 L (number + drawBeaker)
function genBeakerTo1L(lang) {
  const isEn = lang === 'en';
  const currentMl = pick([100, 200, 300, 400, 500, 600, 700, 800, 900]);
  const ans = 1000 - currentMl;

  return {
    id: nextId('bkr'),
    strand: 'measures',
    strandLabel: isEn ? 'Measures' : '度量範疇',
    topic: isEn ? 'Capacity (L & mL)' : '容量（升與毫升）',
    type: 'number',
    prompt: isEn
      ? 'The beaker below contains some water. How many more millilitres (mL) of water are needed to make exactly 1 L (1000 mL)?'
      : '量杯內現有水如下圖所示。要再倒入多少毫升 (mL) 的水，才剛好到達 1 升 (1000 mL)？',
    answer: ans,
    unit: 'mL',
    svg: () => drawBeaker(1000, currentMl, 100, lang),
    steps: isEn
      ? [
          `From the beaker scale, there is currently ${currentMl} mL of water.`,
          'Remember: 1 L = 1000 mL.',
          `Amount needed: 1000 − ${currentMl} = ${ans} mL.`
        ]
      : [
          `從量杯刻度讀出，現有水量係 ${currentMl} mL。`,
          `記住 1 升 (L) = 1000 毫升 (mL)。`,
          `還需要加入：1000 − ${currentMl} = ${ans} mL。`
        ]
  };
}

// 2.7 Weight kg / g (number)
function genWeightKgG(lang) {
  const isEn = lang === 'en';
  const kg = randInt(1, 8);
  const g = pick([50, 125, 250, 308, 450, 500, 640, 750, 820, 905]);
  const ans = kg * 1000 + g;

  return {
    id: nextId('wgt'),
    strand: 'measures',
    strandLabel: isEn ? 'Measures' : '度量範疇',
    topic: isEn ? 'Weight (kg & g)' : '重量（公斤與克）',
    type: 'number',
    prompt: isEn
      ? `A watermelon weighs ${kg} kg ${g} g. How many grams (g) does it weigh?`
      : `一個西瓜重 ${kg} 公斤 ${g} 克，即是多少克 (g)？`,
    answer: ans,
    unit: isEn ? 'g' : '克',
    steps: isEn
      ? [
          `Remember: 1 kg = 1000 g, so ${kg} kg = ${kg * 1000} g.`,
          `Add ${g} g: ${kg * 1000} + ${g} = ${ans} g.`
        ]
      : [
          `記住：1 公斤 (kg) = 1000 克 (g)，所以 ${kg} 公斤 = ${kg * 1000} 克。`,
          `再加上 ${g} 克：${kg * 1000} + ${g} = ${ans} 克。`
        ]
  };
}

// 2.8 HKD Change (choice) - integer-scaled arithmetic, zero float bugs
function genHkdChange(lang) {
  const isEn = lang === 'en';
  const pay = pick([50, 100]);
  const itemPair = pick([
    { zh: '故事書', en: 'storybook' },
    { zh: '文具盒', en: 'pencil case' },
    { zh: '水樽', en: 'water bottle' },
    { zh: '顏色筆', en: 'set of colour pencils' },
    { zh: '積木玩具', en: 'building block set' },
    { zh: '運動襪', en: 'pair of sports socks' }
  ]);
  const priceDollars = pay === 50 ? randInt(12, 42) : randInt(25, 86);
  const priceDimes = pick([2, 4, 5, 6, 8]); // 20c, 40c, 50c, 60c, 80c
  const changeDollars = pay - priceDollars - 1;
  const changeDimes = 10 - priceDimes;

  const fmt = (d, dm) => {
    if (isEn) return `HK$${d}.${dm}0`;
    return dm === 0 ? `${d} 元` : `${d} 元 ${dm} 角`;
  };
  const answer = fmt(changeDollars, changeDimes);
  const candidates = [
    fmt(changeDollars + 1, changeDimes),
    fmt(changeDollars, priceDimes),
    fmt(Math.max(1, changeDollars - 1), changeDimes),
    fmt(changeDollars + 1, priceDimes)
  ];
  const options = makeUniqueOptions(answer, candidates, (k) => fmt(changeDollars + k + 1, changeDimes));

  return {
    id: nextId('hkd'),
    strand: 'measures',
    strandLabel: isEn ? 'Measures' : '度量範疇',
    topic: isEn ? 'Hong Kong Money & Change' : '貨幣與找續',
    type: 'choice',
    prompt: isEn
      ? `A ${itemPair.en} costs HK$${priceDollars}.${priceDimes}0. If you pay with a HK$${pay} note, how much change should you get?`
      : `買一件售 ${priceDollars} 元 ${priceDimes} 角的${itemPair.zh}，付出一張 ${pay} 元紙幣，應找回多少？`,
    options,
    answer,
    steps: isEn
      ? [
          `Rewrite HK$${pay}.00 as ${pay - 1} dollars and 100 cents so we can subtract the cents easily.`,
          `Dollars: ${pay - 1} − ${priceDollars} = ${changeDollars}; Cents: 100 − ${priceDimes * 10} = ${changeDimes * 10} cents.`,
          `So the change is ${answer}.`
        ]
      : [
          `將 ${pay} 元拆成 ${pay - 1} 元 10 角，方便減去角位。`,
          `元位：${pay - 1} − ${priceDollars} = ${changeDollars} 元；角位：10 − ${priceDimes} = ${changeDimes} 角。`,
          `所以應找回 ${answer}。`
        ]
  };
}

// ================= 3. Shape & Space Strand (6 Qs) =================

// 3.1 Angles (choice + drawAngle)
function genAngleQuestion(lang) {
  const isEn = lang === 'en';
  const kind = pick(['right', 'acute', 'obtuse']);
  const map = isEn
    ? {
        right: {
          ans: 'Right angle',
          desc: 'The square symbol marks an angle of exactly 90°, which is a right angle.'
        },
        acute: {
          ans: 'Acute angle',
          desc: 'This angle is smaller than a right angle (90°), so it is an acute angle.'
        },
        obtuse: {
          ans: 'Obtuse angle',
          desc: 'This angle is larger than a right angle (90°) and smaller than a straight angle, so it is an obtuse angle.'
        }
      }
    : {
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
  const options = shuffle(
    isEn ? ['Right angle', 'Acute angle', 'Obtuse angle', 'Straight angle'] : ['直角', '銳角', '鈍角', '平角']
  );

  return {
    id: nextId('ang'),
    strand: 'shape',
    strandLabel: isEn ? 'Shape & Space' : '圖形與空間',
    topic: isEn ? 'Angles' : '角與直角',
    type: 'choice',
    prompt: isEn ? 'Look at the angle shown below. What type of angle is it?' : '觀察下圖標示的角，它是甚麼角？',
    options,
    answer: info.ans,
    svg: () => drawAngle(kind),
    steps: isEn
      ? ['Right angle = 90°; acute angle < 90°; obtuse angle > 90° (and < 180°).', info.desc]
      : ['直角 = 90°；銳角比直角細；鈍角比直角大。', info.desc]
  };
}

// 3.2 Quadrilaterals Visual (choice + drawShape)
function genQuadVisual(lang) {
  const isEn = lang === 'en';
  const kind = pick(['trapezium', 'parallelogram']);
  if (kind === 'trapezium') {
    return {
      id: nextId('qvis'),
      strand: 'shape',
      strandLabel: isEn ? 'Shape & Space' : '圖形與空間',
      topic: isEn ? 'Quadrilaterals' : '四邊形',
      type: 'choice',
      prompt: isEn
        ? 'The quadrilateral below has only one pair of parallel opposite sides. What shape is it?'
        : '下圖的四邊形只有一組對邊平行，它是甚麼圖形？',
      options: shuffle(isEn ? ['Trapezium', 'Parallelogram', 'Square', 'Rectangle'] : ['梯形', '平行四邊形', '正方形', '長方形']),
      answer: isEn ? 'Trapezium' : '梯形',
      svg: () => drawShape('trapezium'),
      steps: isEn
        ? [
            'A trapezium is defined as a quadrilateral with only one pair of parallel opposite sides.',
            'Here the top and bottom sides are parallel while the left and right sides are not, so it is a trapezium.'
          ]
        : [
            '梯形的特徵是「只有一組對邊平行」。',
            '圖中上下兩條邊平行，左右兩條邊不平行，所以係梯形。'
          ]
    };
  }
  return {
    id: nextId('qvis'),
    strand: 'shape',
    strandLabel: isEn ? 'Shape & Space' : '圖形與空間',
    topic: isEn ? 'Quadrilaterals' : '四邊形',
    type: 'choice',
    prompt: isEn
      ? 'The quadrilateral below has two pairs of parallel and equal opposite sides, with no right angles. What shape is it?'
      : '下圖的四邊形有兩組對邊平行且相等，但沒有直角，它是甚麼圖形？',
    options: shuffle(isEn ? ['Parallelogram', 'Trapezium', 'Square', 'Rectangle'] : ['平行四邊形', '梯形', '正方形', '長方形']),
    answer: isEn ? 'Parallelogram' : '平行四邊形',
    svg: () => drawShape('parallelogram'),
    steps: isEn
      ? [
          'A parallelogram has two pairs of parallel and equal opposite sides.',
          'Since it has no right angles, it is not a rectangle or a square — it is a parallelogram.'
        ]
      : [
          '平行四邊形有兩組對邊分別平行而且長度相等。',
          '因為它沒有直角，所以不是長方形或正方形，正確答案係平行四邊形。'
        ]
  };
}

// 3.3 Quadrilateral Properties (choice)
function genQuadConcept(lang) {
  const isEn = lang === 'en';
  const bank = isEn
    ? [
        {
          prompt: 'Which quadrilateral has ONLY ONE pair of parallel opposite sides?',
          options: ['Trapezium', 'Rectangle', 'Square', 'Parallelogram'],
          answer: 'Trapezium',
          steps: [
            'Rectangles, squares, and parallelograms all have two pairs of parallel opposite sides.',
            'Only a trapezium has just one pair of parallel opposite sides.'
          ]
        },
        {
          prompt: 'Which statement about a SQUARE is correct?',
          options: [
            'All 4 sides are equal and all 4 angles are right angles',
            'Only 2 sides are equal and it has 2 right angles',
            'All 4 sides are equal but it has no right angles',
            'It has only 1 pair of parallel opposite sides'
          ],
          answer: 'All 4 sides are equal and all 4 angles are right angles',
          steps: [
            'A square has 4 equal sides and 4 right angles (90° each).',
            'A square is also a special type of rectangle and parallelogram.'
          ]
        },
        {
          prompt: 'What do a rectangle and a parallelogram have in common?',
          options: [
            'Both have 2 pairs of parallel and equal opposite sides',
            'Both must have 4 right angles',
            'All 4 sides must be equal in length',
            'Both have only 1 pair of parallel sides'
          ],
          answer: 'Both have 2 pairs of parallel and equal opposite sides',
          steps: [
            'A rectangle is a type of parallelogram, so both have 2 pairs of parallel and equal opposite sides.',
            'A general parallelogram does not need to have right angles or 4 equal sides.'
          ]
        }
      ]
    : [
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
    strandLabel: isEn ? 'Shape & Space' : '圖形與空間',
    topic: isEn ? 'Properties of Quadrilaterals' : '四邊形性質',
    type: 'choice',
    prompt: item.prompt,
    options: shuffle(item.options),
    answer: item.answer,
    steps: item.steps
  };
}

// 3.4 Triangles (choice)
function genTriangleQuestion(lang) {
  const isEn = lang === 'en';
  const variant = randInt(0, 2);
  if (variant === 0) {
    return {
      id: nextId('tri'),
      strand: 'shape',
      strandLabel: isEn ? 'Shape & Space' : '圖形與空間',
      topic: isEn ? 'Triangles' : '三角形',
      type: 'choice',
      prompt: isEn
        ? 'The triangle below has two sides of equal length. What type of triangle is it?'
        : '下圖三角形有兩條邊長度相等，它是甚麼三角形？',
      options: shuffle(
        isEn
          ? ['Isosceles triangle', 'Equilateral triangle', 'Right-angled triangle', 'Scalene triangle']
          : ['等腰三角形', '等邊三角形', '直角三角形', '不等邊三角形']
      ),
      answer: isEn ? 'Isosceles triangle' : '等腰三角形',
      svg: () => drawShape('isosceles'),
      steps: isEn
        ? [
            'The tick marks on the left and right sides show that those two sides have equal length.',
            'A triangle with two equal sides is called an isosceles triangle.'
          ]
        : [
            '圖中左右兩條邊有相同嘅等長記號，代表有兩條邊長度相等。',
            '有兩條邊相等的三角形叫做「等腰三角形」。'
          ]
    };
  }
  if (variant === 1) {
    return {
      id: nextId('tri'),
      strand: 'shape',
      strandLabel: isEn ? 'Shape & Space' : '圖形與空間',
      topic: isEn ? 'Triangles' : '三角形',
      type: 'choice',
      prompt: isEn
        ? 'All three sides of a triangle are 7 cm long. What type of triangle is it?'
        : '一個三角形的三條邊長度都是 7 cm，它是甚麼三角形？',
      options: shuffle(
        isEn
          ? ['Equilateral triangle', 'Right-angled triangle', 'Scalene triangle', 'Obtuse-angled triangle']
          : ['等邊三角形', '直角三角形', '不等邊三角形', '鈍角三角形']
      ),
      answer: isEn ? 'Equilateral triangle' : '等邊三角形',
      steps: isEn
        ? [
            'All three sides are 7 cm, so all three sides are equal in length.',
            'A triangle with three equal sides is called an equilateral triangle.'
          ]
        : [
            '三條邊都係 7 cm，代表三條邊長度全部相等。',
            '三條邊長度相等的三角形稱為「等邊三角形」。'
          ]
    };
  }
  return {
    id: nextId('tri'),
    strand: 'shape',
    strandLabel: isEn ? 'Shape & Space' : '圖形與空間',
    topic: isEn ? 'Triangles' : '三角形',
    type: 'choice',
    prompt: isEn
      ? 'At most how many right angles can a triangle have?'
      : '一個三角形「最多」可以有多少個直角？',
    options: shuffle(isEn ? ['1', '2', '3', '0'] : ['1 個', '2 個', '3 個', '0 個']),
    answer: isEn ? '1' : '1 個',
    steps: isEn
      ? [
          'The three interior angles of a triangle always add up to 180° (two right angles).',
          'Two right angles already make 180°, leaving no room for a third angle, so a triangle can have at most 1 right angle.'
        ]
      : [
          '三角形三個內角加起來等於 180°（兩個直角）。',
          '如果有兩個直角就已經 180°，無法構成第三個角，所以一個三角形最多只有 1 個直角。'
        ]
  };
}

// 3.5 Compass Turn (choice)
function genCompassTurn(lang) {
  const isEn = lang === 'en';
  const dirs = isEn ? ['North', 'East', 'South', 'West'] : ['北', '東', '南', '西'];
  const startIdx = randInt(0, 3);
  const clockwise = Math.random() < 0.5;
  const turns = pick([1, 2]);
  const delta = clockwise ? turns : -turns;
  const endIdx = (startIdx + delta + 4) % 4;
  const turnTextZh = turns === 1 ? '轉 1 個直角（90°）' : '向後轉（180°）';
  const dirTextZh = clockwise ? '順時針' : '逆時針';
  const dirTextEn = clockwise ? 'clockwise' : 'anti-clockwise';

  return {
    id: nextId('dir1'),
    strand: 'shape',
    strandLabel: isEn ? 'Shape & Space' : '圖形與空間',
    topic: isEn ? 'Directions' : '方向',
    type: 'choice',
    prompt: isEn
      ? `You are facing ${dirs[startIdx]}. After ${turns === 1 ? `turning 1 right angle (90°) ${dirTextEn}` : 'turning around 180°'}, which direction are you facing now?`
      : `面向「${dirs[startIdx]}」方，${turns === 1 ? `向${dirTextZh}${turnTextZh}` : '向後轉 180°'}後，現在面向哪一方？`,
    options: shuffle(dirs),
    answer: dirs[endIdx],
    steps: isEn
      ? [
          'Remember the clockwise order of the 4 main directions: North → East → South → West.',
          turns === 1
            ? `Turning 1 right angle ${dirTextEn} from ${dirs[startIdx]} brings you to ${dirs[endIdx]}.`
            : `Turning 180° faces the opposite direction. The opposite of ${dirs[startIdx]} is ${dirs[endIdx]}.`
        ]
      : [
          '記住四個主要方向順時針順序係：北 → 東 → 南 → 西。',
          turns === 1
            ? `由「${dirs[startIdx]}」${dirTextZh}轉 1 個直角（一格），就會面向「${dirs[endIdx]}」方。`
            : `向後轉 180° 即係轉去相反方向，「${dirs[startIdx]}」的相反方向係「${dirs[endIdx]}」方。`
        ]
  };
}

// 3.6 Compass Map (choice + drawCompassMap)
function genCompassMapQuestion(lang) {
  const isEn = lang === 'en';
  const qs = isEn
    ? [
        {
          prompt: 'According to the map below, in which direction is the Park from the School?',
          answer: 'West',
          steps: [
            'Check the compass rose: North is up, South is down, West is left, and East is right.',
            'The Park is to the left of the School, so it is to the West of the School.'
          ]
        },
        {
          prompt: 'According to the map below, in which direction is the Library from the School?',
          answer: 'North',
          steps: [
            'Check the compass rose: North is up, South is down, West is left, and East is right.',
            'The Library is directly above the School, so it is to the North of the School.'
          ]
        },
        {
          prompt: 'According to the map below, in which direction is the MTR station from the School?',
          answer: 'South',
          steps: [
            'Check the compass rose: North is up, South is down, West is left, and East is right.',
            'The MTR station is directly below the School, so it is to the South of the School.'
          ]
        },
        {
          prompt: 'According to the map below, in which direction is the School from the Park?',
          answer: 'East',
          steps: [
            'The Park is to the West (left) of the School, so the School is to the right of the Park.',
            'Right on the compass is East, so the School is to the East of the Park.'
          ]
        }
      ]
    : [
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
    strandLabel: isEn ? 'Shape & Space' : '圖形與空間',
    topic: isEn ? 'Directions & Maps' : '方向與地圖',
    type: 'choice',
    prompt: item.prompt,
    options: shuffle(isEn ? ['East', 'South', 'West', 'North'] : ['東面', '南面', '西面', '北面']),
    answer: item.answer,
    svg: () => drawCompassMap(lang),
    steps: item.steps
  };
}

// ================= 4. Data Handling Strand (6 Qs with drawBarChart) =================
const BAR_DATA = [
  { zh: '士多啤梨', en: 'Strawberry', value: 12 },
  { zh: '橙', en: 'Orange', value: 8 },
  { zh: '蘋果', en: 'Apple', value: 14 },
  { zh: '香蕉', en: 'Banana', value: 6 },
  { zh: '提子', en: 'Grape', value: 4 }
];

function genDataQuestions(lang) {
  const isEn = lang === 'en';
  const lbl = (d) => (isEn ? d.en : d.zh);
  const results = [];

  // 4.1 Direct reading (number)
  const fRead = pick(BAR_DATA);
  results.push({
    id: nextId('dat1'),
    strand: 'data',
    strandLabel: isEn ? 'Data Handling' : '數據處理',
    topic: isEn ? 'Reading Bar Charts' : '棒形圖讀數',
    type: 'number',
    prompt: isEn
      ? `According to the bar chart below, how many pupils like "${lbl(fRead)}" best?`
      : `根據下圖棒形圖，最喜歡「${lbl(fRead)}」的同學有多少人？`,
    answer: fRead.value,
    unit: isEn ? 'pupils' : '人',
    svg: () => drawBarChart(lang),
    steps: isEn
      ? [
          `Find "${lbl(fRead)}" on the horizontal axis and read across to the vertical axis.`,
          `Each division represents 2 pupils. "${lbl(fRead)}" reaches ${fRead.value}, so there are ${fRead.value} pupils.`
        ]
      : [
          `先找出橫軸上「${lbl(fRead)}」的棒條，再對齊左邊縱軸刻度。`,
          `縱軸每格代表 2 人，「${lbl(fRead)}」對齊刻度 ${fRead.value}，所以係 ${fRead.value} 人。`
        ]
  });

  // 4.2 Difference (number)
  const pairDiff = shuffle(BAR_DATA).slice(0, 2).sort((a, b) => b.value - a.value);
  const diffAns = pairDiff[0].value - pairDiff[1].value;
  results.push({
    id: nextId('dat2'),
    strand: 'data',
    strandLabel: isEn ? 'Data Handling' : '數據處理',
    topic: isEn ? 'Comparing Bar Charts' : '棒形圖比較',
    type: 'number',
    prompt: isEn
      ? `From the bar chart, how many more pupils like "${lbl(pairDiff[0])}" than "${lbl(pairDiff[1])}"?`
      : `根據棒形圖，最喜歡「${lbl(pairDiff[0])}」的同學比最喜歡「${lbl(pairDiff[1])}」的多多少人？`,
    answer: diffAns,
    unit: isEn ? 'pupils' : '人',
    svg: () => drawBarChart(lang),
    steps: isEn
      ? [
          `"${lbl(pairDiff[0])}" has ${pairDiff[0].value} pupils and "${lbl(pairDiff[1])}" has ${pairDiff[1].value} pupils.`,
          `Subtract to find the difference: ${pairDiff[0].value} − ${pairDiff[1].value} = ${diffAns} pupils.`
        ]
      : [
          `最喜歡「${lbl(pairDiff[0])}」有 ${pairDiff[0].value} 人，最喜歡「${lbl(pairDiff[1])}」有 ${pairDiff[1].value} 人。`,
          `求相差用減法：${pairDiff[0].value} − ${pairDiff[1].value} = ${diffAns} 人。`
        ]
  });

  // 4.3 Sum of two (number)
  const pairSum = shuffle(BAR_DATA).slice(0, 2);
  const sumAns = pairSum[0].value + pairSum[1].value;
  results.push({
    id: nextId('dat3'),
    strand: 'data',
    strandLabel: isEn ? 'Data Handling' : '數據處理',
    topic: isEn ? 'Bar Chart Calculations' : '棒形圖計算',
    type: 'number',
    prompt: isEn
      ? `From the bar chart, how many pupils like "${lbl(pairSum[0])}" and "${lbl(pairSum[1])}" altogether?`
      : `根據棒形圖，最喜歡「${lbl(pairSum[0])}」和「${lbl(pairSum[1])}」的同學共有多少人？`,
    answer: sumAns,
    unit: isEn ? 'pupils' : '人',
    svg: () => drawBarChart(lang),
    steps: isEn
      ? [
          `"${lbl(pairSum[0])}" has ${pairSum[0].value} pupils and "${lbl(pairSum[1])}" has ${pairSum[1].value} pupils.`,
          `Add them together: ${pairSum[0].value} + ${pairSum[1].value} = ${sumAns} pupils.`
        ]
      : [
          `「${lbl(pairSum[0])}」有 ${pairSum[0].value} 人，「${lbl(pairSum[1])}」有 ${pairSum[1].value} 人。`,
          `求總和用加法：${pairSum[0].value} + ${pairSum[1].value} = ${sumAns} 人。`
        ]
  });

  // 4.4 Most / Least popular (choice)
  const askMost = Math.random() < 0.5;
  const extremeItem = askMost ? BAR_DATA[2] : BAR_DATA[4];
  const extremeAns = lbl(extremeItem);
  const otherLabels = BAR_DATA.filter((d) => d !== extremeItem).map(lbl);
  const opts4 = makeUniqueOptions(extremeAns, otherLabels, () => (isEn ? 'Orange' : '橙'));
  results.push({
    id: nextId('dat4'),
    strand: 'data',
    strandLabel: isEn ? 'Data Handling' : '數據處理',
    topic: isEn ? 'Bar Chart Analysis' : '棒形圖分析',
    type: 'choice',
    prompt: isEn
      ? `From the bar chart, which fruit is the ${askMost ? 'MOST' : 'LEAST'} popular among Class 3A pupils?`
      : `根據棒形圖，${askMost ? '最多' : '最少'}同學喜歡的水果是哪一種？`,
    options: opts4,
    answer: extremeAns,
    svg: () => drawBarChart(lang),
    steps: isEn
      ? [
          askMost
            ? 'The tallest bar shows the most popular fruit: Apple has 14 pupils.'
            : 'The shortest bar shows the least popular fruit: Grape has only 4 pupils.',
          `Therefore, the answer is ${extremeAns}.`
        ]
      : [
          askMost
            ? '最高嘅棒條代表人數最多，圖中「蘋果」有 14 人，係最高嘅一條。'
            : '最矮嘅棒條代表人數最少，圖中「提子」只有 4 人，係最矮嘅一條。',
          `所以答案係「${extremeAns}」。`
        ]
  });

  // 4.5 Total or multiple (number)
  if (Math.random() < 0.5) {
    const total = BAR_DATA.reduce((acc, d) => acc + d.value, 0);
    results.push({
      id: nextId('dat5'),
      strand: 'data',
      strandLabel: isEn ? 'Data Handling' : '數據處理',
      topic: isEn ? 'Bar Chart Total' : '棒形圖總數',
      type: 'number',
      prompt: isEn
        ? 'From the bar chart, how many pupils in Class 3A took part in the survey altogether?'
        : '根據棒形圖，3A 班全班共有多少位同學參與投票？',
      answer: total,
      unit: isEn ? 'pupils' : '人',
      svg: () => drawBarChart(lang),
      steps: isEn
        ? [
            'Add the number of pupils for all 5 fruits: 12 + 8 + 14 + 6 + 4.',
            `12 + 8 = 20; 20 + 14 = 34; 34 + 6 = 40; 40 + 4 = ${total} pupils.`
          ]
        : [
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
      strandLabel: isEn ? 'Data Handling' : '數據處理',
      topic: isEn ? 'Bar Chart Multiples' : '棒形圖倍數',
      type: 'number',
      prompt: isEn
        ? `From the bar chart, how many times as many pupils like "${lbl(rp.big)}" as "${lbl(rp.small)}"?`
        : `根據棒形圖，最喜歡「${lbl(rp.big)}」的人數是最喜歡「${lbl(rp.small)}」的多少倍？`,
      answer: mult,
      unit: isEn ? 'times' : '倍',
      svg: () => drawBarChart(lang),
      steps: isEn
        ? [
            `"${lbl(rp.big)}" has ${rp.big.value} pupils and "${lbl(rp.small)}" has ${rp.small.value} pupils.`,
            `Divide to find the multiple: ${rp.big.value} ÷ ${rp.small.value} = ${mult} times.`
          ]
        : [
            `「${lbl(rp.big)}」有 ${rp.big.value} 人，「${lbl(rp.small)}」有 ${rp.small.value} 人。`,
            `計算倍數：${rp.big.value} ÷ ${rp.small.value} = ${mult} 倍。`
          ]
    });
  }

  // 4.6 Scale / Trio sum / Threshold count (number)
  const v6 = randInt(0, 2);
  if (v6 === 0) {
    const trio = shuffle(BAR_DATA).slice(0, 3);
    const trioSum = trio[0].value + trio[1].value + trio[2].value;
    results.push({
      id: nextId('dat6'),
      strand: 'data',
      strandLabel: isEn ? 'Data Handling' : '數據處理',
      topic: isEn ? 'Bar Chart Calculations' : '棒形圖計算',
      type: 'number',
      prompt: isEn
        ? `From the bar chart, how many pupils like "${lbl(trio[0])}", "${lbl(trio[1])}", and "${lbl(trio[2])}" altogether?`
        : `根據棒形圖，最喜歡「${lbl(trio[0])}」、「${lbl(trio[1])}」和「${lbl(trio[2])}」的同學共有多少人？`,
      answer: trioSum,
      unit: isEn ? 'pupils' : '人',
      svg: () => drawBarChart(lang),
      steps: isEn
        ? [
            `Read each bar: ${trio[0].value}, ${trio[1].value}, and ${trio[2].value} pupils.`,
            `Add them up: ${trio[0].value} + ${trio[1].value} + ${trio[2].value} = ${trioSum} pupils.`
          ]
        : [
            `分別讀出人數：${trio[0].value} 人、${trio[1].value} 人、${trio[2].value} 人。`,
            `相加：${trio[0].value} + ${trio[1].value} + ${trio[2].value} = ${trioSum} 人。`
          ]
    });
  } else if (v6 === 1) {
    results.push({
      id: nextId('dat6'),
      strand: 'data',
      strandLabel: isEn ? 'Data Handling' : '數據處理',
      topic: isEn ? 'Bar Chart Scale' : '棒形圖刻度',
      type: 'number',
      prompt: isEn
        ? 'Look at the vertical axis of the bar chart below. How many pupils does each division represent?'
        : '觀察下圖棒形圖的縱軸，每一大格代表多少人？',
      answer: 2,
      unit: isEn ? 'pupils' : '人',
      svg: () => drawBarChart(lang),
      steps: isEn
        ? [
            'The vertical axis labels go 0, 2, 4, 6, 8, 10, 12, 14, 16.',
            'Each step increases by 2, so each division represents 2 pupils.'
          ]
        : [
            '睇左邊縱軸刻度：0、2、4、6、8、10、12、14、16。',
            '每往上一格增加 2，所以每一格代表 2 人。'
          ]
    });
  } else {
    const threshold = pick([8, 10]);
    const count = BAR_DATA.filter((d) => d.value >= threshold).length;
    const matched = BAR_DATA.filter((d) => d.value >= threshold).map((d) =>
      isEn ? `${lbl(d)} (${d.value})` : `${lbl(d)}(${d.value}人)`
    );
    results.push({
      id: nextId('dat6'),
      strand: 'data',
      strandLabel: isEn ? 'Data Handling' : '數據處理',
      topic: isEn ? 'Bar Chart Counting' : '棒形圖統計',
      type: 'number',
      prompt: isEn
        ? `From the bar chart, how many types of fruit are liked by ${threshold} or more pupils?`
        : `根據棒形圖，有多少種水果獲得 ${threshold} 人或以上喜歡？`,
      answer: count,
      unit: isEn ? 'types' : '種',
      svg: () => drawBarChart(lang),
      steps: isEn
        ? [
            `Fruits with ${threshold} or more pupils: ${matched.join(', ')}.`,
            `Counting them gives ${count} types of fruit.`
          ]
        : [
            `找出人數大於或等於 ${threshold} 人的水果：${matched.join('、')}。`,
            `數一數，共有 ${count} 種水果。`
          ]
    });
  }

  return results;
}

// ================= Main Export: Daily 30 Unlimited Generator =================
export function generateDaily30Math(lang = getLang()) {
  const numberQs = [
    genPlaceValue(lang),
    genFiveDigitCompare(lang),
    genMul2x1(lang),
    genMul3x1(lang),
    genDiv2x1Rem(lang),
    genDiv3x1Rem(lang),
    genMixedAddMul(lang),
    genMixedSubOrBracket(lang),
    genFractionVisual(lang),
    genFractionAddSub(lang)
  ];

  const measuresQs = [
    genKmM(lang),
    genCmMm(lang),
    genRulerReading(lang),
    genTime12_24(lang),
    genClockElapsed(lang),
    genBeakerTo1L(lang),
    genWeightKgG(lang),
    genHkdChange(lang)
  ];

  const shapeQs = [
    genAngleQuestion(lang),
    genQuadVisual(lang),
    genQuadConcept(lang),
    genTriangleQuestion(lang),
    genCompassTurn(lang),
    genCompassMapQuestion(lang)
  ];

  const dataQs = genDataQuestions(lang);

  return shuffle([...numberQs, ...measuresQs, ...shapeQs, ...dataQs]);
}
