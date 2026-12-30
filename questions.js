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

export const STRAND_META = {
  number: {
    id: 'number',
    label: '數範疇',
    color: '#2563eb',
    bg: '#eff6ff',
    icon: '🔢',
    notes: [
      '五位數：由左至右分別係「萬位、千位、百位、十位、個位」。組成最小五位數時，0 唔可以放喺萬位！',
      '乘法／除法：列直式時要對齊數位；除法有餘數時，餘數一定要比除數細。',
      '四則運算：先乘除、後加減；有括號 `( )` 嘅部分一定要最先計！',
      '分數：分母係「總共平均分成幾多份」，分子係「取咗幾多份」。同分母分數加減：分母不變，分子相加減。'
    ]
  },
  measures: {
    id: 'measures',
    label: '度量範疇',
    color: '#059669',
    bg: '#ecfdf5',
    icon: '📏',
    notes: [
      '長度：1 公里 (km) = 1000 米 (m)；1 米 = 100 厘米 (cm)；1 厘米 = 10 毫米 (mm)。',
      '時間：1 分鐘 = 60 秒。24 小時報時制：下午時間要加 12 小時（例如下午 3:25 = 15:25）。',
      '容量與重量：1 升 (L) = 1000 毫升 (mL)；1 公斤 (kg) = 1000 克 (g)。',
      '貨幣：計算找續時，先將「元」和「角」分開計，1 元 = 10 角。'
    ]
  },
  shape: {
    id: 'shape',
    label: '圖形與空間',
    color: '#7c3aed',
    bg: '#f5f3ff',
    icon: '📐',
    notes: [
      '角：直角 = 90°；銳角比直角細；鈍角比直角大（但細過平角）。',
      '四邊形：梯形只有一組對邊平行；平行四邊形有兩組對邊平行。正方形係長方形嘅一種，長方形同正方形都係平行四邊形嘅一種！',
      '三角形：等腰三角形有兩條邊相等；等邊三角形三條邊都相等；一個三角形最多只有 1 個直角。',
      '方向：地圖通常上方為「北」，順時針依次係「北 → 東 → 南 → 西」。'
    ]
  },
  data: {
    id: 'data',
    label: '數據處理',
    color: '#d97706',
    bg: '#fffbeb',
    icon: '📊',
    notes: [
      '棒形圖：睇圖前要先睇清楚「縱軸」每一格代表幾多（例如每格代表 2 人，半格就代表 1 人）。',
      '解題技巧：求「共」用加法；求「相差／多幾多／少幾多」用減法。'
    ]
  }
};

export const QUESTIONS = [
  // ================= 數範疇 (9題綜合 + 3題額外) =================
  {
    id: 'q1',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '五位數',
    type: 'choice',
    inComprehensive: true,
    prompt: '在五位數「48 052」中，數字「8」代表多少？',
    options: ['80', '800', '8000', '80 000'],
    answer: '8000',
    steps: [
      '由右至左數數位：2 係個位、5 係十位、0 係百位、8 係千位、4 係萬位。',
      '因為「8」喺千位，所以代表 8 個千，即係 8000。'
    ]
  },
  {
    id: 'q2',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '五位數',
    type: 'number',
    inComprehensive: true,
    prompt: '用數字卡 2、0、8、5、1 組成一個「最小」的五位數，這個五位數是多少？',
    answer: 10258,
    unit: '',
    steps: [
      '要組成最小嘅五位數，最左邊（萬位）要放最細嘅非零數字，即係「1」（0 唔可以放喺萬位）。',
      '跟住由細到大依次排其餘數字：0、2、5、8。',
      '所以最小嘅五位數係 10258。'
    ]
  },
  {
    id: 'q3',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '乘法（一）',
    type: 'number',
    inComprehensive: true,
    prompt: '計算：64 × 7 = ？',
    answer: 448,
    unit: '',
    steps: [
      '先乘個位：4 × 7 = 28（寫 8，進 2 到十位）。',
      '再乘十位：6 × 7 = 42，加上進位 2 等於 44。',
      '合起來答案係 448。'
    ]
  },
  {
    id: 'q4',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '乘法（一）',
    type: 'number',
    inComprehensive: true,
    prompt: '計算：308 × 6 = ？',
    answer: 1848,
    unit: '',
    steps: [
      '個位：8 × 6 = 48（寫 8，進 4）。',
      '十位：0 × 6 = 0，加上進位 4 等於 4（寫 4）。',
      '百位：3 × 6 = 18（寫 18）。',
      '合起來答案係 1848。'
    ]
  },
  {
    id: 'q5',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '除法（一）',
    type: 'div_rem',
    inComprehensive: true,
    prompt: '計算：259 ÷ 4 = ？',
    answer: { q: 64, r: 3 },
    steps: [
      '百位「2」唔夠除以 4，睇前兩位「25」：4 × 6 = 24，商寫 6，餘 1。',
      '將餘數 1 同個位 9 合埋變「19」：4 × 4 = 16，商寫 4。',
      '19 − 16 = 3，所以商係 64，餘數係 3。'
    ]
  },
  {
    id: 'q6',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '四則運算（一）',
    type: 'number',
    inComprehensive: true,
    prompt: '計算：120 − 18 × 4 = ？',
    answer: 48,
    unit: '',
    steps: [
      '混合運算要「先乘除，後加減」，所以先計 18 × 4 = 72。',
      '再用 120 − 72 = 48。'
    ]
  },
  {
    id: 'q7',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '四則運算（一）',
    type: 'number',
    inComprehensive: true,
    prompt: '一盒蛋撻有 6 個，媽媽買了 4 盒，吃去 5 個後，還餘蛋撻多少個？',
    answer: 19,
    unit: '個',
    steps: [
      '先計媽媽買咗幾多個蛋撻：6 × 4 = 24（個）。',
      '再減去食咗嘅 5 個：24 − 5 = 19（個）。'
    ]
  },
  {
    id: 'q8',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '分數（一）',
    type: 'fraction',
    inComprehensive: true,
    svg: () => drawFractionCircle(8, 3),
    prompt: '觀察下圖，藍色陰影部分佔全圖的幾分之幾？',
    answer: { n: 3, d: 8 },
    steps: [
      '先數一數全個圓形平均分成幾多等份：共有 8 份，所以分母係 8。',
      '再數一數藍色陰影佔幾多份：共有 3 份，所以分子係 3。',
      '答案係 3/8。'
    ]
  },
  {
    id: 'q9',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '分數（一）',
    type: 'fraction',
    inComprehensive: true,
    prompt: '一塊薄餅平均分成 8 份，妹妹吃了 2/8 塊，哥哥吃了 3/8 塊，兩人共吃了這塊薄餅的幾分之幾？',
    answer: { n: 5, d: 8 },
    steps: [
      '求「共吃了多少」要用加法：2/8 + 3/8。',
      '同分母分數相加，分母 8 不變，分子相加：2 + 3 = 5。',
      '所以兩人共吃了 5/8 塊。'
    ]
  },

  // ================= 度量範疇 (7題綜合) =================
  {
    id: 'q10',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '長度和距離（四）',
    type: 'number',
    inComprehensive: true,
    prompt: '單位換算：3 公里 45 米 = ______ 米',
    answer: 3045,
    unit: '米',
    steps: [
      '記住：1 公里 = 1000 米。',
      '3 公里 = 3000 米。',
      '3000 米 + 45 米 = 3045 米（小心唔好寫漏中間個 0！）。'
    ]
  },
  {
    id: 'q11',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '長度和距離（四）',
    type: 'number',
    inComprehensive: true,
    svg: () => drawRulerPencil(65),
    prompt: '觀察下圖，這支鉛筆的長度是多少毫米 (mm)？',
    answer: 65,
    unit: '毫米',
    steps: [
      '鉛筆左端對準 0 刻度，筆尖對準 6 cm 多 5 小格（即 6 厘米 5 毫米）。',
      '因為 1 厘米 = 10 毫米，所以 6 厘米 = 60 毫米。',
      '60 毫米 + 5 毫米 = 65 毫米。'
    ]
  },
  {
    id: 'q12',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '時間（三）',
    type: 'choice',
    inComprehensive: true,
    prompt: '「下午 3 時 25 分」用 24 小時報時制表示，應寫作什麼？',
    options: ['03:25', '13:25', '15:25', '17:25'],
    answer: '15:25',
    steps: [
      '下午嘅時間轉成 24 小時報時制，要把「時」加 12。',
      '3 + 12 = 15，分鐘 25 不變，所以係 15:25。'
    ]
  },
  {
    id: 'q13',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '時間（四）',
    type: 'number',
    inComprehensive: true,
    svg: () => drawClock(9, 15),
    prompt: '右面鐘面顯示現在是上午 9 時 15 分，圖書館在上午 10 時正開門，小明還要等多少分鐘？',
    answer: 45,
    unit: '分鐘',
    steps: [
      '1 小時有 60 分鐘。',
      '由 9 時 15 分到 10 時正，經過嘅時間 = 60 − 15 = 45 分鐘。'
    ]
  },
  {
    id: 'q14',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '容量',
    type: 'number',
    inComprehensive: true,
    svg: () => drawBeaker(1000, 650, 100),
    prompt: '量杯裡現有 650 毫升水，要再倒入多少毫升水，才剛好湊成 1 升？',
    answer: 350,
    unit: '毫升',
    steps: [
      '1 升 = 1000 毫升。',
      '1000 − 650 = 350（毫升）。'
    ]
  },
  {
    id: 'q15',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '重量',
    type: 'number',
    inComprehensive: true,
    prompt: '一個西瓜重 2 公斤 350 克，一個蜜瓜重 1800 克，兩個瓜的重量相差多少克？',
    answer: 550,
    unit: '克',
    steps: [
      '先把西瓜重量化成克：2 公斤 350 克 = 2000 + 350 = 2350 克。',
      '求相差用減法：2350 − 1800 = 550（克）。'
    ]
  },
  {
    id: 'q16',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '貨幣（二）',
    type: 'choice',
    inComprehensive: true,
    prompt: '一本故事書售價 38 元 5 角，小美付了一張 50 元紙幣，應找回多少？',
    options: ['11 元 5 角', '12 元 5 角', '18 元 5 角', '21 元 5 角'],
    answer: '11 元 5 角',
    steps: [
      '把 50 元看成 49 元 10 角。',
      '先減角：10 角 − 5 角 = 5 角。',
      '再減元：49 元 − 38 元 = 11 元。',
      '所以應找回 11 元 5 角。'
    ]
  },

  // ================= 圖形與空間範疇 (6題綜合) =================
  {
    id: 'q17',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '角',
    type: 'choice',
    inComprehensive: true,
    svg: () => drawAngle('obtuse'),
    prompt: '觀察下圖的角，它是一個什麼角？',
    options: ['銳角', '直角', '鈍角', '平角'],
    answer: '鈍角',
    steps: [
      '用三角尺嘅直角比較：呢個角開口比直角（90°）大，但未拉成一條直線（180°）。',
      '比直角大嘅角叫做「鈍角」。'
    ]
  },
  {
    id: 'q18',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四邊形（二）',
    type: 'choice',
    inComprehensive: true,
    svg: () => drawShape('trapezium'),
    prompt: '下圖的四邊形只有一組對邊平行，它的名稱是什麼？',
    options: ['長方形', '正方形', '平行四邊形', '梯形'],
    answer: '梯形',
    steps: [
      '四邊形之中，「只有一組對邊平行」嘅圖形叫做梯形。',
      '平行四邊形、長方形同正方形都有兩組對邊平行。'
    ]
  },
  {
    id: 'q19',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四邊形（二）',
    type: 'choice',
    inComprehensive: true,
    prompt: '關於四邊形的性質，下列哪一句說法是「正確」的？',
    options: [
      '正方形是長方形的一種',
      '梯形是平行四邊形的一種',
      '所有四邊形都有四個直角',
      '長方形的四條邊一定相等'
    ],
    answer: '正方形是長方形的一種',
    steps: [
      '長方形只需要「兩組對邊平行＋四個直角」。',
      '正方形完全符合長方形嘅條件（仲額外四條邊相等），所以正方形係長方形嘅一種！'
    ]
  },
  {
    id: 'q20',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '三角形',
    type: 'choice',
    inComprehensive: true,
    svg: () => drawShape('isosceles'),
    prompt: '下圖是一個有兩條邊長度相等的三角形，它是什麼三角形？',
    options: ['等邊三角形', '等腰三角形', '直角三角形', '不等邊三角形'],
    answer: '等腰三角形',
    steps: [
      '有兩條邊長度相等嘅三角形叫做「等腰三角形」（呢兩條邊叫腰）。',
      '如果三條邊都相等，先叫做「等邊三角形」。'
    ]
  },
  {
    id: 'q21',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '三角形',
    type: 'choice',
    inComprehensive: true,
    prompt: '一個三角形最多可以有多少個直角？',
    options: ['0 個', '1 個', '2 個', '3 個'],
    answer: '1 個',
    steps: [
      '如果一個三角形有兩個直角，兩條邊就會一直平行，圍唔成三角形！',
      '所以一個三角形最多只可以有 1 個直角。'
    ]
  },
  {
    id: 'q22',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '方向和位置（二）',
    type: 'choice',
    inComprehensive: true,
    svg: () => drawCompassMap(),
    prompt: '觀察下圖，公園在學校的哪一個方向？',
    options: ['東', '南', '西', '北'],
    answer: '西',
    steps: [
      '睇右上角指南針：上方係「北」、下方係「南」、右面係「東」、左面係「西」。',
      '公園喺學校嘅左面，所以係「西」面。'
    ]
  },

  // ================= 數據處理範疇 (3題綜合) =================
  {
    id: 'q23',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖（一）',
    type: 'number',
    inComprehensive: true,
    svg: () => drawBarChart(),
    prompt: '根據「3A 班同學最喜歡的水果」棒形圖，喜歡「士多啤梨」的同學有多少人？',
    answer: 12,
    unit: '人',
    steps: [
      '喺橫軸搵出「士多啤梨」條棒，望向條棒頂部對齊左邊縱軸嘅數字。',
      '剛剛好對齊「12」，所以有 12 人。'
    ]
  },
  {
    id: 'q24',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖（一）',
    type: 'number',
    inComprehensive: true,
    svg: () => drawBarChart(),
    prompt: '承上題，最多同學喜歡的水果比最少同學喜歡的多多少人？',
    answer: 10,
    unit: '人',
    steps: [
      '最多人喜歡嘅水果係「蘋果」，有 14 人。',
      '最少人喜歡嘅水果係「提子」，有 4 人。',
      '相差：14 − 4 = 10（人）。'
    ]
  },
  {
    id: 'q25',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖（一）',
    type: 'number',
    inComprehensive: true,
    svg: () => drawBarChart(),
    prompt: '承上題，參加這次調查的 3A 班同學一共有多少人？',
    answer: 44,
    unit: '人',
    steps: [
      '將每種水果嘅人數加埋：士多啤梨 12 + 橙 8 + 蘋果 14 + 香蕉 6 + 提子 4。',
      '12 + 8 = 20；20 + 14 = 34；34 + 6 = 40；40 + 4 = 44（人）。'
    ]
  },

  // ================= 額外課題溫習題 (按課題練習時出現) =================
  {
    id: 'q26',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '除法（一）',
    type: 'div_rem',
    inComprehensive: false,
    prompt: '把 135 粒糖平均分給 6 個小朋友，每人可得多少粒？還餘多少粒？',
    answer: { q: 22, r: 3 },
    steps: [
      '列式：135 ÷ 6。',
      '十位：13 ÷ 6 = 2 餘 1。',
      '個位：15 ÷ 6 = 2 餘 3。',
      '每人可得 22 粒，還餘 3 粒。'
    ]
  },
  {
    id: 'q27',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '四則運算（一）',
    type: 'number',
    inComprehensive: false,
    prompt: '計算：(45 + 27) × 3 = ？',
    answer: 216,
    unit: '',
    steps: [
      '有括號要先計括號內：45 + 27 = 72。',
      '再乘 3：72 × 3 = 216。'
    ]
  },
  {
    id: 'q28',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '分數（一）',
    type: 'fraction',
    inComprehensive: false,
    prompt: '一條絲帶用去了全條的 4/9，還餘全條絲帶的幾分之幾？',
    answer: { n: 5, d: 9 },
    steps: [
      '全條絲帶可以看成「1」，即係 9/9。',
      '減去用咗嘅 4/9：9/9 − 4/9 = 5/9。'
    ]
  },
  {
    id: 'q29',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '時間（三）',
    type: 'number',
    inComprehensive: false,
    prompt: '志明跑完一圈用了 2 分 15 秒，即是多少秒？',
    answer: 135,
    unit: '秒',
    steps: [
      '1 分鐘 = 60 秒，2 分鐘 = 2 × 60 = 120 秒。',
      '120 秒 + 15 秒 = 135 秒。'
    ]
  },
  {
    id: 'q30',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '容量',
    type: 'number',
    inComprehensive: false,
    prompt: '爸爸買了一瓶 2 升的果汁，倒出 450 毫升後，瓶內還餘果汁多少毫升？',
    answer: 1550,
    unit: '毫升',
    steps: [
      '先把 2 升化成毫升：2 升 = 2000 毫升。',
      '2000 − 450 = 1550（毫升）。'
    ]
  },
  {
    id: 'q31',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四邊形（二）',
    type: 'choice',
    inComprehensive: false,
    svg: () => drawShape('parallelogram'),
    prompt: '下圖有兩組對邊分別平行且相等，但四個角都不是直角，這是什麼圖形？',
    options: ['梯形', '平行四邊形', '正方形', '長方形'],
    answer: '平行四邊形',
    steps: [
      '有兩組對邊分別平行嘅四邊形係「平行四邊形」。',
      '因為四個角唔係直角，所以唔係長方形或正方形。'
    ]
  },
  {
    id: 'q32',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '方向和位置（二）',
    type: 'choice',
    inComprehensive: false,
    svg: () => drawCompassMap(),
    prompt: '觀察方向圖，從「學校」向「北」面行，會到達哪個地方？',
    options: ['公園', '圖書館', '港鐵站', '超級市場'],
    answer: '圖書館',
    steps: [
      '「北」代表地圖上方。',
      '學校上方係「📚 圖書館」。'
    ]
  },
  {
    id: 'q33',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖（一）',
    type: 'number',
    inComprehensive: false,
    svg: () => drawBarChart(),
    prompt: '觀察「3A 班同學最喜歡的水果」棒形圖，喜歡「士多啤梨」和「橙」的同學共有多少人？',
    answer: 20,
    unit: '人',
    steps: [
      '喜歡士多啤梨有 12 人，喜歡橙有 8 人。',
      '12 + 8 = 20（人）。'
    ]
  },
  {
    id: 'q34',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '五位數',
    type: 'choice',
    inComprehensive: false,
    prompt: '下列哪一個數比「50 480」大？',
    options: ['50 408', '49 999', '50 501', '50 099'],
    answer: '50 501',
    steps: [
      '先比較萬位和千位，其中 49 999 萬位只有 4，比 50 480 小。',
      '其餘三個數萬位和千位都是「50」，再比較百位：50 501 的百位是 5，比 4 大，所以 50 501 > 50 480。'
    ]
  },
  {
    id: 'q35',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '五位數',
    type: 'number',
    inComprehensive: false,
    prompt: '用數字卡 4、9、0、2、6 組成一個「最大」的五位雙數（偶數），這個數是多少？',
    answer: 96420,
    unit: '',
    steps: [
      '要組成最大的五位數，把數字由大到小排列：9、6、4、2、0。',
      '個位是 0，本身就是雙數（偶數），所以答案是 96420。'
    ]
  },
  {
    id: 'q36',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '乘法（一）',
    type: 'number',
    inComprehensive: false,
    prompt: '每個書架可以放 125 本書，圖書館有 4 個這樣的書架，一共可以放書多少本？',
    answer: 500,
    unit: '本',
    steps: [
      '列式：125 × 4。',
      '個位：5 × 4 = 20（寫 0 進 2）；十位：2 × 4 + 2 = 10（寫 0 進 1）；百位：1 × 4 + 1 = 5。',
      '一共可以放書 500 本。'
    ]
  },
  {
    id: 'q37',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '除法（一）',
    type: 'div_rem',
    inComprehensive: false,
    prompt: '計算：407 ÷ 5 = ？',
    answer: { q: 81, r: 2 },
    steps: [
      '百位「4」不夠除以 5，看前兩位「40」：5 × 8 = 40，十位商寫 8。',
      '個位「7」除以 5：5 × 1 = 5，個位商寫 1，餘數 7 − 5 = 2。',
      '所以商是 81，餘數是 2。'
    ]
  },
  {
    id: 'q38',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '四則運算（一）',
    type: 'number',
    inComprehensive: false,
    prompt: '計算：28 + 16 × 5 = ？',
    answer: 108,
    unit: '',
    steps: [
      '混合運算要「先乘除，後加減」，先計 16 × 5 = 80。',
      '再計 28 + 80 = 108。'
    ]
  },
  {
    id: 'q39',
    strand: 'number',
    strandLabel: '數範疇',
    topic: '分數（一）',
    type: 'fraction',
    inComprehensive: false,
    prompt: '一盒朱古力有 10 粒，妹妹吃了 3 粒，弟弟吃了 4 粒，兩人共吃了這盒朱古力的幾分之幾？',
    answer: { n: 7, d: 10 },
    steps: [
      '妹妹吃了 3/10 盒，弟弟吃了 4/10 盒。',
      '同分母分數相加：3/10 + 4/10 = 7/10。'
    ]
  },
  {
    id: 'q40',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '長度和距離（四）',
    type: 'number',
    inComprehensive: false,
    prompt: '單位換算：4 厘米 8 毫米 = ______ 毫米',
    answer: 48,
    unit: '毫米',
    steps: [
      '1 厘米 = 10 毫米，所以 4 厘米 = 40 毫米。',
      '40 毫米 + 8 毫米 = 48 毫米。'
    ]
  },
  {
    id: 'q41',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '時間（三）',
    type: 'choice',
    inComprehensive: false,
    prompt: '24 小時報時制「20:10」用 12 小時報時制表示是甚麼時候？',
    options: ['上午 8 時 10 分', '下午 2 時 10 分', '晚上 8 時 10 分', '晚上 10 時 10 分'],
    answer: '晚上 8 時 10 分',
    steps: [
      '20 時大於 12 時，表示下午／晚上時段。',
      '20 − 12 = 8，所以是晚上 8 時 10 分。'
    ]
  },
  {
    id: 'q42',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '時間（四）',
    type: 'choice',
    inComprehensive: false,
    prompt: '電影在下午 2 時 30 分開始，片長 1 小時 25 分鐘，電影在什麼時候結束？',
    options: ['下午 3 時 45 分', '下午 3 時 55 分', '下午 4 時 05 分', '下午 4 時 55 分'],
    answer: '下午 3 時 55 分',
    steps: [
      '時數相加：2 時 + 1 小時 = 3 時。',
      '分鐘相加：30 分 + 25 分 = 55 分。',
      '所以結束時間是下午 3 時 55 分。'
    ]
  },
  {
    id: 'q43',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '重量',
    type: 'number',
    inComprehensive: false,
    prompt: '一袋米重 5 公斤，媽媽煮飯用去 1200 克，還餘米多少克？',
    answer: 3800,
    unit: '克',
    steps: [
      '先把 5 公斤化成克：5 公斤 = 5000 克。',
      '5000 − 1200 = 3800（克）。'
    ]
  },
  {
    id: 'q44',
    strand: 'measures',
    strandLabel: '度量範疇',
    topic: '貨幣（二）',
    type: 'number',
    inComprehensive: false,
    prompt: '2 枝原子筆共售 15 元，買 6 枝相同的原子筆需要多少元？',
    answer: 45,
    unit: '元',
    steps: [
      '6 枝原子筆是 2 枝的 3 倍（6 ÷ 2 = 3）。',
      '所以價錢也是 15 元的 3 倍：15 × 3 = 45（元）。'
    ]
  },
  {
    id: 'q45',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '角',
    type: 'choice',
    inComprehensive: false,
    prompt: '一個正方形共有多少個直角？',
    options: ['1 個', '2 個', '3 個', '4 個'],
    answer: '4 個',
    steps: [
      '正方形的四個內角都是 90° 的直角，所以共有 4 個直角。'
    ]
  },
  {
    id: 'q46',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '四邊形（二）',
    type: 'choice',
    inComprehensive: false,
    prompt: '下面哪一種四邊形「只有一組對邊平行」？',
    options: ['長方形', '正方形', '平行四邊形', '梯形'],
    answer: '梯形',
    steps: [
      '梯形只有一組對邊平行；長方形、正方形和平行四邊形都有兩組對邊平行。'
    ]
  },
  {
    id: 'q47',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '三角形',
    type: 'choice',
    inComprehensive: false,
    prompt: '一個三角形的三條邊分別長 5 厘米、5 厘米、5 厘米，它是什麼三角形？',
    options: ['等邊三角形', '直角三角形', '不等邊三角形', '鈍角三角形'],
    answer: '等邊三角形',
    steps: [
      '三條邊的長度完全相等（都是 5 厘米）的三角形叫做「等邊三角形」。'
    ]
  },
  {
    id: 'q48',
    strand: 'shape',
    strandLabel: '圖形與空間',
    topic: '方向和位置（二）',
    type: 'choice',
    inComprehensive: false,
    prompt: '小明面向「東」方站立，他向右轉一個直角後，現在面向哪一個方向？',
    options: ['北', '南', '西', '東'],
    answer: '南',
    steps: [
      '按順時針方向（向右轉）依次是：北 → 東 → 南 → 西。',
      '由「東」向右轉一個直角，就是面向「南」。'
    ]
  },
  {
    id: 'q49',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖（一）',
    type: 'number',
    inComprehensive: false,
    svg: () => drawBarChart(),
    prompt: '觀察「3A 班同學最喜歡的水果」棒形圖，喜歡「蘋果」的人數比喜歡「橙」的多多少人？',
    answer: 6,
    unit: '人',
    steps: [
      '喜歡蘋果有 14 人，喜歡橙有 8 人。',
      '14 − 8 = 6（人）。'
    ]
  },
  {
    id: 'q50',
    strand: 'data',
    strandLabel: '數據處理',
    topic: '棒形圖（一）',
    type: 'choice',
    inComprehensive: false,
    svg: () => drawBarChart(),
    prompt: '觀察「3A 班同學最喜歡的水果」棒形圖，把水果按喜歡人數「由多到少」排列，排在第三位的是哪種水果？',
    options: ['士多啤梨', '蘋果', '橙', '香蕉'],
    answer: '橙',
    steps: [
      '人數由多到少排列：蘋果 (14) > 士多啤梨 (12) > 橙 (8) > 香蕉 (6) > 提子 (4)。',
      '排在第三位的是「橙」。'
    ]
  },
  {
      "id": "q51",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "在五位數「37 649」中，數字「3」代表多少？",
      "options": [
          "300",
          "3000",
          "30 000",
          "30"
      ],
      "answer": "30 000",
      "steps": [
          "數字「3」在「萬位」上。",
          "所以它代表 30 000。"
      ]
  },
  {
      "id": "q52",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "在五位數「62 915」中，數字「9」代表多少？",
      "options": [
          "90",
          "900",
          "9000",
          "90 000"
      ],
      "answer": "900",
      "steps": [
          "數字「9」在「百位」上。",
          "所以它代表 900。"
      ]
  },
  {
      "id": "q53",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "在五位數「85 402」中，數字「5」代表多少？",
      "options": [
          "50",
          "500",
          "5000",
          "50 000"
      ],
      "answer": "5000",
      "steps": [
          "數字「5」在「千位」上。",
          "所以它代表 5000。"
      ]
  },
  {
      "id": "q54",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "在五位數「19 374」中，數字「7」代表多少？",
      "options": [
          "7",
          "70",
          "700",
          "7000"
      ],
      "answer": "70",
      "steps": [
          "數字「7」在「十位」上。",
          "所以它代表 70。"
      ]
  },
  {
      "id": "q55",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "number",
      "inComprehensive": false,
      "prompt": "用數字卡 3、0、5、8、2 組成一個「最大」的五位數，這個數是多少？",
      "answer": 85320,
      "unit": "",
      "steps": [
          "把數字由大到小排列：8、5、3、2、0，得 85320。"
      ]
  },
  {
      "id": "q56",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "number",
      "inComprehensive": false,
      "prompt": "用數字卡 7、1、0、4、9 組成一個「最小」的五位數，這個數是多少？",
      "answer": 10479,
      "unit": "",
      "steps": [
          "萬位放最小的非零數字 1，其餘由小到大排：0、4、7、9，得 10479。"
      ]
  },
  {
      "id": "q57",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "number",
      "inComprehensive": false,
      "prompt": "用數字卡 6、0、2、9、3 組成一個「最小」的五位數，這個數是多少？",
      "answer": 20369,
      "unit": "",
      "steps": [
          "萬位放最小的非零數字 2，其餘由小到大排：0、3、6、9，得 20369。"
      ]
  },
  {
      "id": "q58",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "number",
      "inComprehensive": false,
      "prompt": "用數字卡 5、4、1、8、0 組成一個「最大」的五位數，這個數是多少？",
      "answer": 85410,
      "unit": "",
      "steps": [
          "把數字由大到小排列：8、5、4、1、0，得 85410。"
      ]
  },
  {
      "id": "q59",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「四萬零八百零五」寫作阿拉伯數字是多少？",
      "options": [
          "40 850",
          "40 805",
          "48 005",
          "40 085"
      ],
      "answer": "40 805",
      "steps": [
          "萬位是 4，千位是 0，百位是 8，十位是 0，個位是 5，合起來是 40 805。"
      ]
  },
  {
      "id": "q60",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "五位數",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "下列哪一個數最接近 60 000？",
      "options": [
          "58 900",
          "59 950",
          "60 200",
          "61 000"
      ],
      "answer": "59 950",
      "steps": [
          "59 950 與 60 000 只相差 50，比其他選項更接近 60 000。"
      ]
  },
  {
      "id": "q61",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：48 × 6 = ？",
      "answer": 288,
      "unit": "",
      "steps": [
          "用直式把 48 乘以 6，留意個位及十位的進位。",
          "48 × 6 = 288。"
      ]
  },
  {
      "id": "q62",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：73 × 8 = ？",
      "answer": 584,
      "unit": "",
      "steps": [
          "用直式把 73 乘以 8，留意個位及十位的進位。",
          "73 × 8 = 584。"
      ]
  },
  {
      "id": "q63",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：89 × 5 = ？",
      "answer": 445,
      "unit": "",
      "steps": [
          "用直式把 89 乘以 5，留意個位及十位的進位。",
          "89 × 5 = 445。"
      ]
  },
  {
      "id": "q64",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：134 × 7 = ？",
      "answer": 938,
      "unit": "",
      "steps": [
          "用直式把 134 乘以 7，留意個位及十位的進位。",
          "134 × 7 = 938。"
      ]
  },
  {
      "id": "q65",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：206 × 9 = ？",
      "answer": 1854,
      "unit": "",
      "steps": [
          "用直式把 206 乘以 9，留意個位及十位的進位。",
          "206 × 9 = 1854。"
      ]
  },
  {
      "id": "q66",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：315 × 4 = ？",
      "answer": 1260,
      "unit": "",
      "steps": [
          "用直式把 315 乘以 4，留意個位及十位的進位。",
          "315 × 4 = 1260。"
      ]
  },
  {
      "id": "q67",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：428 × 3 = ？",
      "answer": 1284,
      "unit": "",
      "steps": [
          "用直式把 428 乘以 3，留意個位及十位的進位。",
          "428 × 3 = 1284。"
      ]
  },
  {
      "id": "q68",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：509 × 6 = ？",
      "answer": 3054,
      "unit": "",
      "steps": [
          "用直式把 509 乘以 6，留意個位及十位的進位。",
          "509 × 6 = 3054。"
      ]
  },
  {
      "id": "q69",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "一張戲票售 145 元，爸爸買了 5 張戲票，一共要付多少元？",
      "answer": 725,
      "unit": "元",
      "steps": [
          "列式：145 × 5 = 725（元）。"
      ]
  },
  {
      "id": "q70",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "乘法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "麵包店每天烤製 238 個菠蘿包，一星期（7 天）共烤製菠蘿包多少個？",
      "answer": 1666,
      "unit": "個",
      "steps": [
          "一星期有 7 天，列式：238 × 7 = 1666（個）。"
      ]
  },
  {
      "id": "q71",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "div_rem",
      "inComprehensive": false,
      "prompt": "計算：87 ÷ 4 = ？",
      "answer": {
          "q": 21,
          "r": 3
      },
      "steps": [
          "用直式計算 87 ÷ 4：4 × 21 = 84。",
          "餘數：87 − 84 = 3，所以商是 21，餘數是 3。"
      ]
  },
  {
      "id": "q72",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "div_rem",
      "inComprehensive": false,
      "prompt": "計算：95 ÷ 6 = ？",
      "answer": {
          "q": 15,
          "r": 5
      },
      "steps": [
          "用直式計算 95 ÷ 6：6 × 15 = 90。",
          "餘數：95 − 90 = 5，所以商是 15，餘數是 5。"
      ]
  },
  {
      "id": "q73",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "div_rem",
      "inComprehensive": false,
      "prompt": "計算：149 ÷ 3 = ？",
      "answer": {
          "q": 49,
          "r": 2
      },
      "steps": [
          "用直式計算 149 ÷ 3：3 × 49 = 147。",
          "餘數：149 − 147 = 2，所以商是 49，餘數是 2。"
      ]
  },
  {
      "id": "q74",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "div_rem",
      "inComprehensive": false,
      "prompt": "計算：275 ÷ 4 = ？",
      "answer": {
          "q": 68,
          "r": 3
      },
      "steps": [
          "用直式計算 275 ÷ 4：4 × 68 = 272。",
          "餘數：275 − 272 = 3，所以商是 68，餘數是 3。"
      ]
  },
  {
      "id": "q75",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "div_rem",
      "inComprehensive": false,
      "prompt": "計算：386 ÷ 7 = ？",
      "answer": {
          "q": 55,
          "r": 1
      },
      "steps": [
          "用直式計算 386 ÷ 7：7 × 55 = 385。",
          "餘數：386 − 385 = 1，所以商是 55，餘數是 1。"
      ]
  },
  {
      "id": "q76",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "div_rem",
      "inComprehensive": false,
      "prompt": "計算：419 ÷ 8 = ？",
      "answer": {
          "q": 52,
          "r": 3
      },
      "steps": [
          "用直式計算 419 ÷ 8：8 × 52 = 416。",
          "餘數：419 − 416 = 3，所以商是 52，餘數是 3。"
      ]
  },
  {
      "id": "q77",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "div_rem",
      "inComprehensive": false,
      "prompt": "計算：527 ÷ 9 = ？",
      "answer": {
          "q": 58,
          "r": 5
      },
      "steps": [
          "用直式計算 527 ÷ 9：9 × 58 = 522。",
          "餘數：527 − 522 = 5，所以商是 58，餘數是 5。"
      ]
  },
  {
      "id": "q78",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "div_rem",
      "inComprehensive": false,
      "prompt": "計算：614 ÷ 5 = ？",
      "answer": {
          "q": 122,
          "r": 4
      },
      "steps": [
          "用直式計算 614 ÷ 5：5 × 122 = 610。",
          "餘數：614 − 610 = 4，所以商是 122，餘數是 4。"
      ]
  },
  {
      "id": "q79",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "老師有 246 枝鉛筆，平均分給 6 組同學，每組可分得鉛筆多少枝？",
      "answer": 41,
      "unit": "枝",
      "steps": [
          "列式：246 ÷ 6 = 41（枝）。"
      ]
  },
  {
      "id": "q80",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "除法（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "把 185 個蘋果每 8 個裝成一盒，最多可以裝滿多少盒？",
      "answer": 23,
      "unit": "盒",
      "steps": [
          "185 ÷ 8 = 23 餘 1，餘下的 1 個不足一盒，所以最多可裝滿 23 盒。"
      ]
  },
  {
      "id": "q81",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "四則運算（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：150 − 24 × 5 = ？",
      "answer": 30,
      "unit": "",
      "steps": [
          "先乘除後加減：24 × 5 = 120。",
          "150 − 120 = 30。"
      ]
  },
  {
      "id": "q82",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "四則運算（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：(36 + 19) × 4 = ？",
      "answer": 220,
      "unit": "",
      "steps": [
          "先算括號內：36 + 19 = 55。",
          "55 × 4 = 220。"
      ]
  },
  {
      "id": "q83",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "四則運算（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：85 + 17 × 6 = ？",
      "answer": 187,
      "unit": "",
      "steps": [
          "先乘除後加減：17 × 6 = 102。",
          "85 + 102 = 187。"
      ]
  },
  {
      "id": "q84",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "四則運算（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：(100 − 28) × 3 = ？",
      "answer": 216,
      "unit": "",
      "steps": [
          "先算括號內：100 − 28 = 72。",
          "72 × 3 = 216。"
      ]
  },
  {
      "id": "q85",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "四則運算（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "計算：240 − 35 × 6 = ？",
      "answer": 30,
      "unit": "",
      "steps": [
          "先乘除後加減：35 × 6 = 210。",
          "240 − 210 = 30。"
      ]
  },
  {
      "id": "q86",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "四則運算（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "一包貼紙有 12 張，姐姐買了 5 包，送給妹妹 18 張後，還餘貼紙多少張？",
      "answer": 42,
      "unit": "張",
      "steps": [
          "先計共買了多少張：12 × 5 = 60（張）。",
          "減去送出的：60 − 18 = 42（張）。"
      ]
  },
  {
      svg: () => drawFractionCircle(6, 5),
      "id": "q87",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "分數（一）",
      "type": "fraction",
      "inComprehensive": false,
      "prompt": "觀察下圖，藍色陰影部分佔全圖的幾分之幾？",
      "answer": {
          "n": 5,
          "d": 6
      },
      "steps": [
          "全圖平均分成 6 份，藍色佔 5 份，所以是 5/6。"
      ]
  },
  {
      svg: () => drawFractionCircle(5, 2),
      "id": "q88",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "分數（一）",
      "type": "fraction",
      "inComprehensive": false,
      "prompt": "觀察下圖，藍色陰影部分佔全圖的幾分之幾？",
      "answer": {
          "n": 2,
          "d": 5
      },
      "steps": [
          "全圖平均分成 5 份，藍色佔 2 份，所以是 2/5。"
      ]
  },
  {
      "id": "q89",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "分數（一）",
      "type": "fraction",
      "inComprehensive": false,
      "prompt": "計算：3/7 + 2/7 = ？",
      "answer": {
          "n": 5,
          "d": 7
      },
      "steps": [
          "同分母分數相加，分母 7 不變，分子 3 + 2 = 5，答案是 5/7。"
      ]
  },
  {
      "id": "q90",
      "strand": "number",
      "strandLabel": "數範疇",
      "topic": "分數（一）",
      "type": "fraction",
      "inComprehensive": false,
      "prompt": "計算：11/12 − 4/12 = ？",
      "answer": {
          "n": 7,
          "d": 12
      },
      "steps": [
          "同分母分數相減，分母 12 不變，分子 11 − 4 = 7，答案是 7/12。"
      ]
  },
  {
      "id": "q91",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "長度和距離（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "單位換算：5 公里 200 米 = ______ 米",
      "answer": 5200,
      "unit": "米",
      "steps": [
          "1 公里 = 1000 米，5000 + 200 = 5200 米。"
      ]
  },
  {
      "id": "q92",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "長度和距離（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "單位換算：2 公里 8 米 = ______ 米",
      "answer": 2008,
      "unit": "米",
      "steps": [
          "2 公里 = 2000 米，2000 + 8 = 2008 米。"
      ]
  },
  {
      "id": "q93",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "長度和距離（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "單位換算：7 厘米 3 毫米 = ______ 毫米",
      "answer": 73,
      "unit": "毫米",
      "steps": [
          "7 厘米 = 70 毫米，70 + 3 = 73 毫米。"
      ]
  },
  {
      "id": "q94",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "長度和距離（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "單位換算：90 毫米 = ______ 厘米",
      "answer": 9,
      "unit": "厘米",
      "steps": [
          "10 毫米 = 1 厘米，90 ÷ 10 = 9 厘米。"
      ]
  },
  {
      svg: () => drawRulerPencil(48),
      "id": "q95",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "長度和距離（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察下圖，這支鉛筆的長度是多少毫米 (mm)？",
      "answer": 48,
      "unit": "毫米",
      "steps": [
          "筆尖對準 4 cm 多 8 小格，即 48 毫米。"
      ]
  },
  {
      svg: () => drawRulerPencil(72),
      "id": "q96",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "長度和距離（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察下圖，這支鉛筆的長度是多少毫米 (mm)？",
      "answer": 72,
      "unit": "毫米",
      "steps": [
          "筆尖對準 7 cm 多 2 小格，即 72 毫米。"
      ]
  },
  {
      svg: () => drawClock(8, 30),
      "id": "q97",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "時間（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "鐘面顯示現在是上午 8 時 30 分，距離上午 9 時正 還有多少分鐘？",
      "answer": 30,
      "unit": "分鐘",
      "steps": [
          "8 時 30 分到 9 時正經過 30 分鐘。"
      ]
  },
  {
      svg: () => drawClock(10, 40),
      "id": "q98",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "時間（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "鐘面顯示現在是上午 10 時 40 分，距離上午 11 時正 還有多少分鐘？",
      "answer": 20,
      "unit": "分鐘",
      "steps": [
          "60 − 40 = 20 分鐘。"
      ]
  },
  {
      svg: () => drawClock(3, 20),
      "id": "q99",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "時間（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "鐘面顯示現在是上午 3 時 20 分，距離上午 4 時正 還有多少分鐘？",
      "answer": 40,
      "unit": "分鐘",
      "steps": [
          "60 − 20 = 40 分鐘。"
      ]
  },
  {
      "id": "q100",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "時間（三）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "「晚上 9 時 05 分」用 24 小時報時制表示是甚麼？",
      "options": [
          "09:05",
          "19:05",
          "21:05",
          "21:50"
      ],
      "answer": "21:05",
      "steps": [
          "晚上 9 時 + 12 = 21 時，分鐘 05 不變，即 21:05。"
      ]
  },
  {
      "id": "q101",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "時間（三）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "24 小時報時制「14:40」是 12 小時報時制的甚麼時候？",
      "options": [
          "上午 2 時 40 分",
          "下午 2 時 40 分",
          "下午 4 時 40 分",
          "晚上 10 時 40 分"
      ],
      "answer": "下午 2 時 40 分",
      "steps": [
          "14 − 12 = 2，所以是下午 2 時 40 分。"
      ]
  },
  {
      "id": "q102",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "時間（三）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "單位換算：3 分 25 秒 = ______ 秒",
      "answer": 205,
      "unit": "秒",
      "steps": [
          "3 分鐘 = 180 秒，180 + 25 = 205 秒。"
      ]
  },
  {
      "id": "q103",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "時間（三）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "140 秒等於 2 分鐘多幾多秒？",
      "answer": 20,
      "unit": "秒",
      "steps": [
          "2 分鐘 = 120 秒，140 − 120 = 20 秒。"
      ]
  },
  {
      "id": "q104",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "時間（四）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "小息在上午 10 時 15 分開始，上午 10 時 35 分結束，小息長多少分鐘？",
      "answer": 20,
      "unit": "分鐘",
      "steps": [
          "35 − 15 = 20 分鐘。"
      ]
  },
  {
      svg: () => drawBeaker(1000, 400, 100),
      "id": "q105",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "容量",
      "type": "number",
      "inComprehensive": false,
      "prompt": "量杯裡現有 400 毫升水，要再倒入多少毫升水，才剛好湊成 1 升？",
      "answer": 600,
      "unit": "毫升",
      "steps": [
          "1 升 = 1000 毫升，1000 − 400 = 600（毫升）。"
      ]
  },
  {
      svg: () => drawBeaker(1000, 850, 100),
      "id": "q106",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "容量",
      "type": "number",
      "inComprehensive": false,
      "prompt": "量杯裡現有 850 毫升水，要再倒入多少毫升水，才剛好湊成 1 升？",
      "answer": 150,
      "unit": "毫升",
      "steps": [
          "1000 − 850 = 150（毫升）。"
      ]
  },
  {
      "id": "q107",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "容量",
      "type": "number",
      "inComprehensive": false,
      "prompt": "單位換算：3 升 70 毫升 = ______ 毫升",
      "answer": 3070,
      "unit": "毫升",
      "steps": [
          "3 升 = 3000 毫升，3000 + 70 = 3070 毫升。"
      ]
  },
  {
      "id": "q108",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "容量",
      "type": "number",
      "inComprehensive": false,
      "prompt": "一瓶牛奶有 250 毫升，4 瓶這樣的牛奶共有多少毫升？",
      "answer": 1000,
      "unit": "毫升",
      "steps": [
          "250 × 4 = 1000（毫升），剛好是 1 升。"
      ]
  },
  {
      "id": "q109",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "容量",
      "type": "number",
      "inComprehensive": false,
      "prompt": "水壺有 1 升 200 毫升水，喝去 500 毫升後，還餘水多少毫升？",
      "answer": 700,
      "unit": "毫升",
      "steps": [
          "1 升 200 毫升 = 1200 毫升，1200 − 500 = 700 毫升。"
      ]
  },
  {
      "id": "q110",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "重量",
      "type": "number",
      "inComprehensive": false,
      "prompt": "單位換算：4 公斤 60 克 = ______ 克",
      "answer": 4060,
      "unit": "克",
      "steps": [
          "4 公斤 = 4000 克，4000 + 60 = 4060 克。"
      ]
  },
  {
      "id": "q111",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "重量",
      "type": "number",
      "inComprehensive": false,
      "prompt": "一箱橙重 3 公斤 400 克，一箱蘋果重 2 公斤 900 克，兩箱水果共重多少克？",
      "answer": 6300,
      "unit": "克",
      "steps": [
          "3400 + 2900 = 6300（克）。"
      ]
  },
  {
      "id": "q112",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "重量",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "一個書包大約重多少？選擇最合理的單位。",
      "options": [
          "3 克",
          "30 克",
          "3 公斤",
          "300 公斤"
      ],
      "answer": "3 公斤",
      "steps": [
          "小學生書包連課本通常約重 2 至 4 公斤。"
      ]
  },
  {
      "id": "q113",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "重量",
      "type": "number",
      "inComprehensive": false,
      "prompt": "每個檸檬重 120 克，5 個檸檬共重多少克？",
      "answer": 600,
      "unit": "克",
      "steps": [
          "120 × 5 = 600（克）。"
      ]
  },
  {
      "id": "q114",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "重量",
      "type": "number",
      "inComprehensive": false,
      "prompt": "一隻小狗重 4 公斤，一隻小貓重 2500 克，小狗比小貓重多少克？",
      "answer": 1500,
      "unit": "克",
      "steps": [
          "4 公斤 = 4000 克，4000 − 2500 = 1500（克）。"
      ]
  },
  {
      "id": "q115",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "貨幣（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "一個漢堡包售 24 元 5 角，一杯汽水售 12 元 5 角，兩樣共需付多少？",
      "options": [
          "36 元",
          "37 元",
          "36 元 5 角",
          "38 元"
      ],
      "answer": "37 元",
      "steps": [
          "5 角 + 5 角 = 10 角 = 1 元。",
          "24 元 + 12 元 + 1 元 = 37 元。"
      ]
  },
  {
      "id": "q116",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "貨幣（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "買一盒顏色筆需 42 元 8 角，付一張 100 元紙幣，應找回多少？",
      "options": [
          "57 元 2 角",
          "58 元 2 角",
          "67 元 2 角",
          "57 元 8 角"
      ],
      "answer": "57 元 2 角",
      "steps": [
          "把 100 元看作 99 元 10 角，10 − 8 = 2 角，99 − 42 = 57 元。"
      ]
  },
  {
      "id": "q117",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "貨幣（二）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "每張貼紙售 8 元，買 15 張貼紙共需多少元？",
      "answer": 120,
      "unit": "元",
      "steps": [
          "15 × 8 = 120（元）。"
      ]
  },
  {
      "id": "q118",
      "strand": "measures",
      "strandLabel": "度量範疇",
      "topic": "貨幣（二）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "媽媽用 100 元買了 4 個相同的麵包，找回 52 元，每個麵包售多少元？",
      "answer": 12,
      "unit": "元",
      "steps": [
          "先計 4 個麵包總價：100 − 52 = 48（元）。",
          "每個麵包：48 ÷ 4 = 12（元）。"
      ]
  },
  {
      svg: () => drawAngle('acute'),
      "id": "q119",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "角",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "觀察下圖的角，它是一個什麼角？",
      "options": [
          "銳角",
          "直角",
          "鈍角",
          "平角"
      ],
      "answer": "銳角",
      "steps": [
          "這個角比直角小，所以是「銳角」。"
      ]
  },
  {
      svg: () => drawAngle('right'),
      "id": "q120",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "角",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "觀察下圖的角，它是一個什麼角？",
      "answer": "直角",
      "options": [
          "銳角",
          "直角",
          "鈍角",
          "周角"
      ],
      "steps": [
          "角上有直角符號（正方形標記），它是 90° 的「直角」。"
      ]
  },
  {
      "id": "q121",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "角",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "以下哪一個角「比直角大」？",
      "options": [
          "銳角",
          "直角",
          "鈍角",
          "以上皆非"
      ],
      "answer": "鈍角",
      "steps": [
          "鈍角比直角（90°）大，銳角比直角小。"
      ]
  },
  {
      "id": "q122",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "角",
      "type": "number",
      "inComprehensive": false,
      "prompt": "一個長方形有多少個直角？",
      "answer": 4,
      "unit": "個",
      "steps": [
          "長方形的四個內角都是直角，共有 4 個。"
      ]
  },
  {
      "id": "q123",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "角",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "在時鐘上，3 時正的時針和分針形成什麼角？",
      "options": [
          "銳角",
          "直角",
          "鈍角",
          "平角"
      ],
      "answer": "直角",
      "steps": [
          "3 時正時針指著 3，分針指著 12，剛好成 90° 直角。"
      ]
  },
  {
      "id": "q124",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "四邊形（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "關於「平行四邊形」和「長方形」，下列哪一句是正確的？",
      "options": [
          "長方形是平行四邊形的一種",
          "平行四邊形一定有四個直角",
          "梯形是平行四邊形的一種",
          "正方形不是平行四邊形"
      ],
      "answer": "長方形是平行四邊形的一種",
      "steps": [
          "長方形有兩組對邊平行，完全符合平行四邊形的定義，所以長方形是平行四邊形的一種。"
      ]
  },
  {
      "id": "q125",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "四邊形（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "以下哪種圖形「四條邊長度一定相等，而且有四個直角」？",
      "options": [
          "長方形",
          "平行四邊形",
          "正方形",
          "梯形"
      ],
      "answer": "正方形",
      "steps": [
          "正方形四邊相等且四角均為直角。"
      ]
  },
  {
      "id": "q126",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "四邊形（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "如果一個四邊形只有「一組」對邊平行，我們不可以把它歸類為以下哪一種？",
      "options": [
          "四邊形",
          "梯形",
          "平行四邊形",
          "多邊形"
      ],
      "answer": "平行四邊形",
      "steps": [
          "平行四邊形必須有「兩組」對邊平行。"
      ]
  },
  {
      "id": "q127",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "四邊形（二）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "一個長方形的長是 9 厘米，闊是 4 厘米，它的四條邊長度總和是多少厘米？",
      "answer": 26,
      "unit": "厘米",
      "steps": [
          "長方形對邊相等：9 + 4 + 9 + 4 = 26（厘米）。"
      ]
  },
  {
      "id": "q128",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "四邊形（二）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "一個正方形的邊長是 7 厘米，它的四條邊長度總和是多少厘米？",
      "answer": 28,
      "unit": "厘米",
      "steps": [
          "正方形四條邊相等：7 × 4 = 28（厘米）。"
      ]
  },
  {
      "id": "q129",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "三角形",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "一個三角形的三條邊分別長 6 厘米、6 厘米、8 厘米，它是什麼三角形？",
      "options": [
          "等邊三角形",
          "等腰三角形",
          "不等邊三角形",
          "正方形"
      ],
      "answer": "等腰三角形",
      "steps": [
          "有兩條邊長度相等（6 厘米），所以是等腰三角形。"
      ]
  },
  {
      "id": "q130",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "三角形",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "一個等邊三角形，它同時也是以下哪一種三角形？",
      "options": [
          "等腰三角形",
          "直角三角形",
          "鈍角三角形",
          "不等邊三角形"
      ],
      "answer": "等腰三角形",
      "steps": [
          "等邊三角形三條邊相等，當然也滿足「至少有兩條邊相等」，所以它也是等腰三角形的一種！"
      ]
  },
  {
      "id": "q131",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "三角形",
      "type": "number",
      "inComprehensive": false,
      "prompt": "一個等邊三角形的每條邊長 9 厘米，三條邊總長是多少厘米？",
      "answer": 27,
      "unit": "厘米",
      "steps": [
          "9 × 3 = 27（厘米）。"
      ]
  },
  {
      "id": "q132",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "三角形",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "一個三角形的三條邊分別長 3 厘米、4 厘米、5 厘米，且有一個直角，它是什麼三角形？",
      "options": [
          "等邊三角形",
          "等腰三角形",
          "直角三角形",
          "鈍角三角形"
      ],
      "answer": "直角三角形",
      "steps": [
          "有一個直角的三角形叫做「直角三角形」。"
      ]
  },
  {
      "id": "q133",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "三角形",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "用 3 根長度都是 8 厘米的小棒首尾相連，可以砌出什麼圖形？",
      "options": [
          "等腰直角三角形",
          "等邊三角形",
          "正方形",
          "不等邊三角形"
      ],
      "answer": "等邊三角形",
      "steps": [
          "三條邊一樣長，砌出等邊三角形。"
      ]
  },
  {
      svg: () => drawCompassMap(),
      "id": "q134",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "方向和位置（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "觀察方向圖，港鐵站在學校的哪一個方向？",
      "options": [
          "東",
          "南",
          "西",
          "北"
      ],
      "answer": "南",
      "steps": [
          "港鐵站在學校的正下方，對應指南針的「南」方。"
      ]
  },
  {
      svg: () => drawCompassMap(),
      "id": "q135",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "方向和位置（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "觀察方向圖，學校在公園的哪一個方向？",
      "options": [
          "東",
          "南",
          "西",
          "北"
      ],
      "answer": "東",
      "steps": [
          "學校在公園的右面，所以學校在公園的「東」面。"
      ]
  },
  {
      "id": "q136",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "方向和位置（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "小美面向「北」方站立，她向左轉一個直角後，會面向哪一個方向？",
      "options": [
          "東",
          "南",
          "西",
          "北"
      ],
      "answer": "西",
      "steps": [
          "面向北，左邊是「西」，右邊是「東」。"
      ]
  },
  {
      "id": "q137",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "方向和位置（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "志華面向「南」方站立，他向後轉（轉半個圈）後，會面向哪一個方向？",
      "options": [
          "東",
          "南",
          "西",
          "北"
      ],
      "answer": "北",
      "steps": [
          "「南」和「北」是相反方向，向後轉即面向「北」。"
      ]
  },
  {
      "id": "q138",
      "strand": "shape",
      "strandLabel": "圖形與空間",
      "topic": "方向和位置（二）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "太陽從東邊升起，早上你面向太陽站立時，你的背後是哪一個方向？",
      "options": [
          "東",
          "南",
          "西",
          "北"
      ],
      "answer": "西",
      "steps": [
          "面向東時，背後是相反方向「西」。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q139",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，喜歡「蘋果」的同學有多少人？",
      "answer": 14,
      "unit": "人",
      "steps": [
          "「蘋果」的棒形頂端對齊縱軸的 14，所以有 14 人。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q140",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，喜歡「橙」的同學有多少人？",
      "answer": 8,
      "unit": "人",
      "steps": [
          "「橙」的棒形頂端對齊縱軸的 8，所以有 8 人。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q141",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，喜歡「香蕉」的同學有多少人？",
      "answer": 6,
      "unit": "人",
      "steps": [
          "「香蕉」的棒形頂端對齊縱軸的 6，所以有 6 人。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q142",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，喜歡「提子」的同學有多少人？",
      "answer": 4,
      "unit": "人",
      "steps": [
          "「提子」的棒形頂端對齊縱軸的 4，所以有 4 人。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q143",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，喜歡「士多啤梨」的人數是喜歡「香蕉」的多少倍？",
      "answer": 2,
      "unit": "倍",
      "steps": [
          "士多啤梨有 12 人，香蕉有 6 人，12 ÷ 6 = 2（倍）。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q144",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，喜歡「橙」的人數是喜歡「提子」的多少倍？",
      "answer": 2,
      "unit": "倍",
      "steps": [
          "橙有 8 人，提子有 4 人，8 ÷ 4 = 2（倍）。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q145",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，喜歡「蘋果」和「提子」的同學相差多少人？",
      "answer": 10,
      "unit": "人",
      "steps": [
          "蘋果 14 人，提子 4 人，14 − 4 = 10（人）。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q146",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，喜歡「士多啤梨」和「提子」的同學共有多少人？",
      "answer": 16,
      "unit": "人",
      "steps": [
          "12 + 4 = 16（人）。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q147",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，喜歡「香蕉」和「提子」的同學共有多少人？",
      "answer": 10,
      "unit": "人",
      "steps": [
          "6 + 4 = 10（人）。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q148",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "觀察棒形圖，縱軸每一大格代表多少人？",
      "options": [
          "1 人",
          "2 人",
          "4 人",
          "5 人"
      ],
      "answer": "2 人",
      "steps": [
          "縱軸數字由 0、2、4、6……每次增加 2，所以每格代表 2 人。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q149",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "choice",
      "inComprehensive": false,
      "prompt": "如果 3A 班要為派對購買「兩種」最多人喜歡的水果，應該買哪兩種？",
      "options": [
          "蘋果和橙",
          "士多啤梨和橙",
          "蘋果和士多啤梨",
          "香蕉和提子"
      ],
      "answer": "蘋果和士多啤梨",
      "steps": [
          "蘋果（14 人）和士多啤梨（12 人）是人數最多的兩種水果。"
      ]
  },
  {
      svg: () => drawBarChart(),
      "id": "q150",
      "strand": "data",
      "strandLabel": "數據處理",
      "topic": "棒形圖（一）",
      "type": "number",
      "inComprehensive": false,
      "prompt": "如果多 2 位新同學加入 3A 班並都選擇「橙」，現在喜歡「橙」的同學有多少人？",
      "answer": 10,
      "unit": "人",
      "steps": [
          "原本喜歡橙有 8 人，加上 2 位新同學：8 + 2 = 10（人）。"
      ]
  }
];
