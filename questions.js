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
  }
];
