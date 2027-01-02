// SVG visual diagram helpers for HK Primary 3 Mathematics (Bilingual ZH / EN)
import { getLang } from './i18n.js';

export function drawClock(hours, minutes) {
  const cx = 100, cy = 100, r = 82;
  const hourAngle = ((hours % 12) + minutes / 60) * 30 - 90;
  const minAngle = minutes * 6 - 90;

  const hx = cx + 44 * Math.cos((hourAngle * Math.PI) / 180);
  const hy = cy + 44 * Math.sin((hourAngle * Math.PI) / 180);
  const mx = cx + 64 * Math.cos((minAngle * Math.PI) / 180);
  const my = cy + 64 * Math.sin((minAngle * Math.PI) / 180);

  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const a = (i * 6 - 90) * (Math.PI / 180);
    const isHour = i % 5 === 0;
    const r1 = isHour ? r - 10 : r - 5;
    const x1 = cx + r1 * Math.cos(a);
    const y1 = cy + r1 * Math.sin(a);
    const x2 = cx + r * Math.cos(a);
    const y2 = cy + r * Math.sin(a);
    ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isHour ? '#334155' : '#94a3b8'}" stroke-width="${isHour ? 2.5 : 1}" />`;
  }

  let nums = '';
  for (let n = 1; n <= 12; n++) {
    const a = (n * 30 - 90) * (Math.PI / 180);
    const nx = cx + 62 * Math.cos(a);
    const ny = cy + 62 * Math.sin(a) + 5;
    nums += `<text x="${nx}" y="${ny}" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${n}</text>`;
  }

  return `
    <svg viewBox="0 0 200 200" class="math-svg" style="max-width:190px">
      <circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#fef3c7" stroke="#f59e0b" stroke-width="4"/>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      ${ticks}
      ${nums}
      <line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#3b82f6" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="5" fill="#ef4444"/>
    </svg>
  `;
}

export function drawBeaker(maxMl, currentMl, stepMl = 100, lang = getLang()) {
  const topY = 25, bottomY = 175, height = bottomY - topY;
  const fillRatio = Math.min(1, Math.max(0, currentMl / maxMl));
  const fillH = height * fillRatio;
  const fillY = bottomY - fillH;
  const unitLabel = lang === 'en' ? 'mL' : 'mL (毫升)';

  let ticks = '';
  for (let v = stepMl; v <= maxMl; v += stepMl) {
    const y = bottomY - (v / maxMl) * height;
    const isMajor = v % (stepMl * 2) === 0 || v === maxMl;
    ticks += `
      <line x1="65" y1="${y}" x2="${isMajor ? 92 : 80}" y2="${y}" stroke="#334155" stroke-width="${isMajor ? 2 : 1.2}"/>
      ${isMajor ? `<text x="58" y="${y + 4}" text-anchor="end" font-size="11" font-weight="600" fill="#334155">${v}</text>` : ''}
    `;
  }

  return `
    <svg viewBox="0 0 210 200" class="math-svg" style="max-width:210px">
      <text x="56" y="18" text-anchor="end" font-size="11" font-weight="700" fill="#0284c7">${unitLabel}</text>
      <rect x="65" y="${fillY}" width="95" height="${fillH}" fill="#bae6fd" opacity="0.85"/>
      <path d="M 65 ${fillY} Q 112 ${fillY - 4} 160 ${fillY}" fill="none" stroke="#0284c7" stroke-width="2"/>
      <path d="M 60 22 L 65 25 L 65 175 Q 65 182 72 182 L 153 182 Q 160 182 160 175 L 160 25 L 166 22"
            fill="none" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
      ${ticks}
    </svg>
  `;
}

export function drawRulerPencil(lengthMm) {
  // 0 to 80 mm (8 cm), 1 mm = 3.2 px
  const startX = 25;
  const scale = 3.2;
  let ticks = '';
  for (let mm = 0; mm <= 80; mm++) {
    const x = startX + mm * scale;
    const isCm = mm % 10 === 0;
    const isHalf = mm % 5 === 0 && !isCm;
    const h = isCm ? 22 : isHalf ? 15 : 9;
    ticks += `<line x1="${x}" y1="80" x2="${x}" y2="${80 + h}" stroke="#1e293b" stroke-width="${isCm ? 1.8 : 1}"/>`;
    if (isCm) {
      ticks += `<text x="${x}" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${mm / 10}</text>`;
    }
  }
  const endX = startX + lengthMm * scale;
  return `
    <svg viewBox="0 0 320 135" class="math-svg" style="max-width:340px">
      <rect x="${startX}" y="35" width="${lengthMm * scale - 16}" height="20" rx="2" fill="#fbbf24" stroke="#b45309" stroke-width="1.5"/>
      <polygon points="${endX - 16},35 ${endX},45 ${endX - 16},55" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>
      <polygon points="${endX - 5},41.8 ${endX},45 ${endX - 5},48.2" fill="#1e293b"/>
      <rect x="${startX - 10}" y="35" width="10" height="20" rx="2" fill="#f472b6" stroke="#be185d" stroke-width="1.5"/>
      <line x1="${startX}" y1="58" x2="${startX}" y2="79" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3,2"/>
      <line x1="${endX}" y1="48" x2="${endX}" y2="79" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="3,2"/>
      <rect x="12" y="80" width="290" height="44" rx="4" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
      ${ticks}
      <text x="292" y="116" font-size="11" font-weight="700" fill="#854d0e">cm</text>
    </svg>
  `;
}

export function drawFractionCircle(totalParts, shadedParts) {
  const cx = 90, cy = 90, r = 72;
  let slices = '';
  for (let i = 0; i < totalParts; i++) {
    const a1 = ((i * 360) / totalParts - 90) * (Math.PI / 180);
    const a2 = (((i + 1) * 360) / totalParts - 90) * (Math.PI / 180);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = 360 / totalParts > 180 ? 1 : 0;
    const fill = i < shadedParts ? '#38bdf8' : '#f1f5f9';
    slices += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z" fill="${fill}" stroke="#334155" stroke-width="2"/>`;
  }
  return `<svg viewBox="0 0 180 180" class="math-svg" style="max-width:170px">${slices}</svg>`;
}

export function drawAngle(kind) {
  // kind: 'right' | 'acute' | 'obtuse'
  if (kind === 'obtuse') {
    return `
      <svg viewBox="0 0 220 140" class="math-svg" style="max-width:220px">
        <line x1="100" y1="110" x2="200" y2="110" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <line x1="100" y1="110" x2="35" y2="35" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <path d="M 135 110 A 35 35 0 0 0 77 83" fill="rgba(249, 115, 22, 0.25)" stroke="#f97316" stroke-width="2.5"/>
        <circle cx="100" cy="110" r="4" fill="#ef4444"/>
      </svg>
    `;
  }
  if (kind === 'acute') {
    return `
      <svg viewBox="0 0 200 140" class="math-svg" style="max-width:200px">
        <line x1="40" y1="110" x2="175" y2="110" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <line x1="40" y1="110" x2="135" y2="30" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <path d="M 80 110 A 40 40 0 0 0 70 84" fill="rgba(34, 197, 94, 0.25)" stroke="#16a34a" stroke-width="2.5"/>
        <circle cx="40" cy="110" r="4" fill="#ef4444"/>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 180 140" class="math-svg" style="max-width:180px">
      <line x1="45" y1="110" x2="155" y2="110" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <line x1="45" y1="110" x2="45" y2="25" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <rect x="45" y="90" width="20" height="20" fill="rgba(59, 130, 246, 0.2)" stroke="#3b82f6" stroke-width="2"/>
      <circle cx="45" cy="110" r="4" fill="#ef4444"/>
    </svg>
  `;
}

export function drawShape(shape) {
  if (shape === 'trapezium') {
    return `
      <svg viewBox="0 0 220 130" class="math-svg" style="max-width:220px">
        <polygon points="65,25 155,25 190,105 30,105" fill="#fde68a" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
        <polyline points="105,20 113,25 105,30" fill="none" stroke="#dc2626" stroke-width="2"/>
        <polyline points="105,100 113,105 105,110" fill="none" stroke="#dc2626" stroke-width="2"/>
      </svg>
    `;
  }
  if (shape === 'isosceles') {
    return `
      <svg viewBox="0 0 180 150" class="math-svg" style="max-width:180px">
        <polygon points="90,20 30,130 150,130" fill="#bbf7d0" stroke="#15803d" stroke-width="3" stroke-linejoin="round"/>
        <line x1="54" y1="72" x2="66" y2="78" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="126" y1="72" x2="114" y2="78" stroke="#dc2626" stroke-width="2.5"/>
      </svg>
    `;
  }
  if (shape === 'parallelogram') {
    return `
      <svg viewBox="0 0 220 130" class="math-svg" style="max-width:220px">
        <polygon points="65,25 190,25 155,105 30,105" fill="#ddd6fe" stroke="#6d28d9" stroke-width="3" stroke-linejoin="round"/>
      </svg>
    `;
  }
  return '';
}

export function drawCompassMap(lang = getLang()) {
  const isEn = lang === 'en';
  const dirN = isEn ? 'N' : '北';
  const dirS = isEn ? 'S' : '南';
  const dirW = isEn ? 'W' : '西';
  const dirE = isEn ? 'E' : '東';
  const lblSchool = isEn ? '🏫 School' : '🏫 學校';
  const lblPark = isEn ? '🌳 Park' : '🌳 公園';
  const lblLib = isEn ? '📚 Library' : '📚 圖書館';
  const lblMtr = isEn ? '🚇 MTR' : '🚇 港鐵站';

  return `
    <svg viewBox="0 0 280 200" class="math-svg" style="max-width:280px">
      <g transform="translate(235,40)">
        <circle cx="0" cy="0" r="24" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="0" y1="-15" x2="0" y2="15" stroke="#334155" stroke-width="2"/>
        <line x1="-15" y1="0" x2="15" y2="0" stroke="#334155" stroke-width="2"/>
        <polygon points="0,-19 -4,-10 4,-10" fill="#ef4444"/>
        <text x="0" y="-26" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">${dirN}</text>
        <text x="0" y="34" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">${dirS}</text>
        <text x="-29" y="4" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">${dirW}</text>
        <text x="29" y="4" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">${dirE}</text>
      </g>
      <line x1="125" y1="25" x2="125" y2="175" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="5,4"/>
      <line x1="35" y1="100" x2="215" y2="100" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="5,4"/>
      <rect x="88" y="82" width="74" height="36" rx="8" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <text x="125" y="105" text-anchor="middle" font-size="${isEn ? 11.5 : 13}" font-weight="700" fill="#713f12">${lblSchool}</text>
      <rect x="6" y="82" width="66" height="36" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="2"/>
      <text x="39" y="105" text-anchor="middle" font-size="${isEn ? 11.5 : 12}" font-weight="700" fill="#14532d">${lblPark}</text>
      <rect x="84" y="12" width="82" height="32" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
      <text x="125" y="33" text-anchor="middle" font-size="${isEn ? 11.5 : 12}" font-weight="700" fill="#0c4a6e">${lblLib}</text>
      <rect x="88" y="154" width="74" height="32" rx="8" fill="#fecaca" stroke="#dc2626" stroke-width="2"/>
      <text x="125" y="175" text-anchor="middle" font-size="${isEn ? 11.5 : 12}" font-weight="700" fill="#7f1d1d">${lblMtr}</text>
    </svg>
  `;
}

export function drawBarChart(lang = getLang()) {
  const isEn = lang === 'en';
  const data = isEn
    ? [
        { label: 'Strawberry', value: 12, color: '#fb7185' },
        { label: 'Orange', value: 8, color: '#fb923c' },
        { label: 'Apple', value: 14, color: '#4ade80' },
        { label: 'Banana', value: 6, color: '#facc15' },
        { label: 'Grape', value: 4, color: '#a78bfa' }
      ]
    : [
        { label: '士多啤梨', value: 12, color: '#fb7185' },
        { label: '橙', value: 8, color: '#fb923c' },
        { label: '蘋果', value: 14, color: '#4ade80' },
        { label: '香蕉', value: 6, color: '#facc15' },
        { label: '提子', value: 4, color: '#a78bfa' }
      ];
  const chartLeft = 45, chartBottom = 175, chartHeight = 135, maxVal = 16;
  const barW = 32, gap = 20;

  let grid = '';
  for (let v = 0; v <= maxVal; v += 2) {
    const y = chartBottom - (v / maxVal) * chartHeight;
    grid += `
      <line x1="${chartLeft}" y1="${y}" x2="322" y2="${y}" stroke="${v === 0 ? '#334155' : '#e2e8f0'}" stroke-width="${v === 0 ? 2 : 1}"/>
      <text x="${chartLeft - 8}" y="${y + 4}" text-anchor="end" font-size="10" font-weight="600" fill="#475569">${v}</text>
    `;
  }

  let bars = '';
  data.forEach((d, idx) => {
    const x = chartLeft + 16 + idx * (barW + gap);
    const h = (d.value / maxVal) * chartHeight;
    const y = chartBottom - h;
    bars += `
      <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" fill="${d.color}" stroke="#334155" stroke-width="1"/>
      <text x="${x + barW / 2}" y="${chartBottom + 16}" text-anchor="middle" font-size="${isEn ? 9.5 : 11}" font-weight="700" fill="#1e293b">${d.label}</text>
    `;
  });

  const title = isEn ? 'Favourite Fruits of Class 3A' : '3A 班同學最喜歡的水果';
  const yLabel = isEn ? 'No. of Pupils' : '人數（人）';

  return `
    <svg viewBox="0 0 335 205" class="math-svg" style="max-width:350px">
      <text x="180" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">${title}</text>
      <text x="15" y="105" text-anchor="middle" font-size="10" font-weight="600" fill="#475569" transform="rotate(-90 15 105)">${yLabel}</text>
      ${grid}
      <line x1="${chartLeft}" y1="35" x2="${chartLeft}" y2="${chartBottom}" stroke="#334155" stroke-width="2"/>
      ${bars}
    </svg>
  `;
}
