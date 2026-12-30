# 小三練習題庫編寫標準（`questionstandard.md`）

本文件說明如何為 **《小三數學樂園》** 及 **《小三中文樂園》** 在 `questions.js` 中新增、修改及驗證題目。

---

## 1. 基本規則

1. **檔案位置**：所有題目均存放在專案根目錄的 `questions.js` 內的 `QUESTIONS` 陣列中。
2. **唯一編號 (`id`)**：每題必須有不重複的 `id`（例如數學用 `'q34'`、中文用 `'c34'`）。
3. **範疇分類 (`strand` 與 `strandLabel`)**：
   - **數學科**：
     - `'number'` → `'數範疇'`
     - `'measures'` → `'度量範疇'`
     - `'shape'` → `'圖形與空間'`
     - `'data'` → `'數據處理'`
   - **中文科**：
     - `'vocab'` → `'字詞與語基'`
     - `'grammar'` → `'標點與句式'`
     - `'paragraph'` → `'段落與書面語'`
     - `'reading'` → `'閱讀理解'`
4. **納入綜合試卷與列印 (`inComprehensive`)**：
   - `true`：會出現於「綜合 25 題練習」及「列印 A4 試卷」。
   - `false`：只出現於「按課題溫習」模式（作額外加強練習）。
5. **必須提供解析 (`steps`)**：每題必須有 `steps` 陣列（至少 1 句），方便學生答錯時即時學習，亦會用於 A4 家長版答案卷。

---

## 2. 題型格式範例

### A. 選擇題（`type: 'choice'`，中文／數學通用）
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

### B. 中文短答／填充題（`type: 'text'`）
> 支援多個可接受的正確答案，放在 `answers` 陣列中（系統會自動去除前後空白再比對）。

```js
{
  id: 'c35',
  strand: 'vocab',
  strandLabel: '字詞與語基',
  topic: '量詞填充',
  type: 'text',
  inComprehensive: true,
  prompt: '在橫線上填上合適的量詞：「妹妹畫了一＿＿＿美麗的風景畫。」（只需填寫 1 個字）',
  answers: ['幅', '張'],
  placeholder: '輸入量詞',
  steps: [
    '形容圖畫、地圖等平面作品，最常用量詞「幅」（一幅風景畫），亦可接受「張」。'
  ]
}
```

---

### C. 數學數字題（`type: 'number'`）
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

### D. 數學分數題（`type: 'fraction'`）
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

### E. 數學有餘數除法題（`type: 'div_rem'`）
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

## 3. 進階功能：SVG 圖表與閱讀文章

### A. 數學題加上視覺圖表（`svg`）
在數學版 `questions.js` 內引入 `svg-helpers.js` 的函式，並於題目加上 `svg` 屬性：
```js
svg: () => drawClock(9, 15)
```
常用繪圖函式包括：`drawClock`、`drawBeaker`、`drawRulerPencil`、`drawFractionCircle`、`drawAngle`、`drawShape`、`drawCompassMap`、`drawBarChart`。

### B. 新增中文閱讀理解文章（`PASSAGES`）
1. 在中文版 `questions.js` 的 `PASSAGES` 物件內新增文章：
```js
p3: {
  id: 'p3',
  title: '《文章標題》',
  tag: '體裁・主題',
  paragraphs: [
    '第一段內容……',
    '第二段內容……'
  ]
}
```
2. 在對應的題目物件內加上 `passageId: 'p3'`，系統便會自動於題目上方顯示文章及「🔊 朗讀文章」按鈕，列印時亦會自動附上文章。

---

## 4. 新增後檢查與部署

1. **語法與題庫檢查**（於專案目錄執行）：
   ```bash
   node -e "import('./questions.js').then(m => console.log('題目總數:', m.QUESTIONS.length))"
   ```
2. **推送上 GitHub Pages**：
   ```bash
   git add .
   git commit -m "feat: add new practice questions"
   git push origin main
   ```
   推送後約 1 分鐘，GitHub Pages 便會自動更新。
