# 🔢 小三數學樂園（Hong Kong EDB P3 Math Practice）

🌐 **立即線上試玩**：https://cyrustse.github.io/p3-math-practice/

專為香港小學三年級學生設計的互動數學學習與溫習網站，緊貼香港教育局《數學教育學習領域課程指引》小三課程，結合「探險島互動小遊戲」、「150 題完整題庫與 A4 列印」及「自由數學遊樂場」，免登入即開即用。

## ✨ 核心特色

### 🗺️ 5 大數學探險島（30 關互動挑戰）
1. **🔢 五位數密碼島**：互動「數位密碼輪」（調校萬／千／百／十／個位砌出目標五位數）＋ 位值與大小比較。
2. **⚡ 乘除大冒險**：整除／餘數分類、四則運算順序分類、互動算式砌積木。
3. **🍕 分數薄餅店**：互動薄餅切片遊戲（點擊薄餅塊砌出指定分數）＋ 同分母分數加減。
4. **⏰ 度量實驗室**：互動時鐘調較器（實時 SVG 鐘面）＋ 長度、容量、重量與貨幣應用。
5. **📐 幾何與統計城**：銳角／直角／鈍角、四邊形與三角形分類 ＋ 四方向地圖與棒形圖讀圖。

### 📝 150 題完整題庫與 A4 列印
- 內置 **150 題**香港小三數學題（含 **25 題**綜合練習卷及按四大範疇分類溫習）。
- 每題附清晰 **Step-by-Step 解題步驟**、廣東話（`zh-HK`）語音讀題及格仔草稿紙畫板。
- 支援一鍵列印 **A4 純試題卷** 或 **連答案及解析家長卷**。

### 🧮 自由數學遊樂場 & 遊戲化
- **自由薄餅分數機**、**互動 12/24 小時時鐘實驗器**、**格仔直式畫板（支援儲存 PNG）**。
- Web Audio 輕快音效（可靜音）、星星與連對 Combo、5 大主題徽章牆、錯題重溫本（`localStorage` 自動儲存）。

## 📁 檔案結構

- `index.html` — 主頁面與 A4 列印區
- `styles.css` — 響應式介面、互動遊戲與 A4 列印樣式
- `app.js` — 探險島、150 題庫練習、自由遊樂場與列印邏輯
- `stages-data.js` — 5 大數學探險島（30 個互動與 SVG 挑戰）
- `questions.js` — 150 題完整數學題庫與範疇溫習重點
- `svg-helpers.js` — 動態 SVG 鐘面、量杯、直尺、分數圓、幾何圖形與棒形圖
- `audio-engine.js` — Web Audio 合成音效與廣東話語音讀題
- `questionstandard.md` — 新增數學題目的標準格式說明

## 🚀 本地運行

```bash
python3 -m http.server 8000
# 然後在瀏覽器開啟 http://localhost:8000/
```

## 🌈 小三互動學習樂園系列
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
