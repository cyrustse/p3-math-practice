# 《小三數學樂園》題庫編寫標準（`questionstandard.md`）

本文件說明如何在 `questions.js` 中為 **《小三數學樂園》** 新增、修改及驗證題目。

---

## 1. 基本規則

1. **檔案位置**：所有題目均存放在 [questions.js](questions.js) 內的 `QUESTIONS` 陣列中。
2. **唯一編號 (`id`)**：每題必須有不重複的 `id`（例如 `'q34'`）。
3. **範疇分類 (`strand` 與 `strandLabel`)**：
   - `'number'` → `'數範疇'`
   - `'measures'` → `'度量範疇'`
   - `'shape'` → `'圖形與空間'`
   - `'data'` → `'數據處理'`
4. **納入綜合試卷與列印 (`inComprehensive`)**：
   - `true`：會出現於「綜合 25 題練習」及「列印 A4 試卷」。
   - `false`：只出現於「按課題溫習」模式（作額外加強練習）。
5. **必須提供解題步驟 (`steps`)**：每題必須有 `steps` 陣列（至少 1 句），方便學生答錯時即時學習，亦會用於 A4 家長版答案卷。

---

## 2. 題型格式範例

### A. 選擇題（`type: 'choice'`）
> 注意：`answer` 的文字**必須**與 `options` 陣列內其中一項完全相同。

```js
{
  id: 'q34',
  strand: 'number',
  strandLabel: '數範疇',
  topic: '五位數',
  type: 'choice',
  inComprehensive: true,
  prompt: '在五位數「48 052」中，數字「8」代表多少？',
  options: ['80', '800', '8000', '80 000'],
  answer: '8000',
  steps: [
    '由右至左數數位：2 是個位、5 是十位、0 是百位、8 是千位、4 是萬位。',
    '因為「8」在千位，所以代表 8000。'
  ]
}
```

---

### B. 數字輸入題（`type: 'number'`）
> `answer` 必須為純數字（Number），`unit` 為顯示在輸入框旁的單位（如不需要可留空 `''`）。

```js
{
  id: 'q35',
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
    '再乘十位：6 × 7 = 42，加上進位 2 等於 44，答案是 448。'
  ]
}
```

---

### C. 分數題（`type: 'fraction'`）
> 介面會自動顯示「分子 / 分母」上下兩格輸入框；`answer` 格式為 `{ n: 分子, d: 分母 }`。

```js
{
  id: 'q36',
  strand: 'number',
  strandLabel: '數範疇',
  topic: '分數（一）',
  type: 'fraction',
  inComprehensive: true,
  prompt: '一塊薄餅平均分成 8 份，妹妹吃了 2/8 塊，哥哥吃了 3/8 塊，兩人共吃了幾分之幾？',
  answer: { n: 5, d: 8 },
  steps: [
    '同分母分數相加，分母 8 不變，分子相加：2 + 3 = 5。',
    '所以兩人共吃了 5/8 塊。'
  ]
}
```

---

### D. 有餘數除法題（`type: 'div_rem'`）
> 介面會自動顯示「商 …… 餘」兩個輸入框；`answer` 格式為 `{ q: 商, r: 餘數 }`。

```js
{
  id: 'q37',
  strand: 'number',
  strandLabel: '數範疇',
  topic: '除法（一）',
  type: 'div_rem',
  inComprehensive: true,
  prompt: '計算：259 ÷ 4 = ？',
  answer: { q: 64, r: 3 },
  steps: [
    '4 × 64 = 256，259 − 256 = 3。',
    '所以商是 64，餘數是 3。'
  ]
}
```

---

## 3. 加上 SVG 視覺圖表（`svg`）

在 `questions.js` 內引入 [svg-helpers.js](svg-helpers.js) 的繪圖函式，並於題目加上 `svg` 屬性：

```js
svg: () => drawClock(9, 15)
```

常用繪圖函式包括：
- `drawClock(hours, minutes)`（鐘面）
- `drawBeaker(maxMl, currentMl, stepMl)`（量杯）
- `drawRulerPencil(lengthMm)`（直尺量度）
- `drawFractionCircle(totalParts, shadedParts)`（分數圓餅）
- `drawAngle(kind)`（直角／銳角／鈍角）
- `drawShape(shape)`（梯形／平行四邊形／等腰三角形）
- `drawCompassMap()`（四方向地圖）
- `drawBarChart()`（棒形圖）

---

## 4. 新增後檢查與部署

1. **語法與題庫檢查**（於專案目錄執行）：
   ```bash
   node -e "import('./questions.js').then(m => console.log('題目總數:', m.QUESTIONS.length))"
   ```
2. **推送上 GitHub Pages**：
   ```bash
   git add .
   git commit -m "feat: add new math practice questions"
   git push origin main
   ```
   推送後約 1 分鐘，GitHub Pages 便會自動更新。
