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

## 🌐 複製到自己的 GitHub 並發佈專屬網站（GitHub Pages 教學）

如果你想擁有自己的專屬網址，或者想按小朋友的進度自行修改題目，可以免費把這個網站發佈到你自己的 GitHub Pages：

### 方法一：一鍵 Fork（最簡單，不需安裝任何軟件）
1. 登入你的 GitHub 帳號，點擊本頁右上角的 **「Fork」** 按鈕，把專案複製到你的帳號下。
2. 進入你帳號下的 `p3-math-practice` 專案頁面，點擊上方 **「Settings」** → 左側選單 **「Pages」**。
3. 在 **Build and deployment → Branch** 下拉選單選擇 `main` 及 `/ (root)`，然後按 **「Save」**。
4. 等待約 1–2 分鐘，你的專屬互動網站便會上線：
   `https://<你的GitHub用戶名>.github.io/p3-math-practice/`
5. 之後隨時可以直接在 GitHub 網頁編輯 `stages-data.js` 或 `questions.js` 新增或修改題目，儲存後約 1 分鐘自動更新！

### 方法二：使用 Git Clone 複製到你的新 Repo
```bash
# 1. 下載本專案到電腦
git clone https://github.com/cyrustse/p3-math-practice.git
cd p3-math-practice

# 2. 先在你的 GitHub 帳號建立一個空白新 repo（名稱例如 p3-math-practice）
# 3. 將遠端位址改為你自己的 repo 並推送
git remote set-url origin https://github.com/<你的GitHub用戶名>/p3-math-practice.git
git push -u origin main
```
推送完成後，同樣前往該 repo 的 **Settings → Pages**，將 Branch 設為 `main`（`/ (root)`）並按 **Save**，等待 1–2 分鐘即可在線上遊玩！

## 🌈 小三互動學習樂園系列
- 🔢 [小三數學樂園](https://cyrustse.github.io/p3-math-practice/)
- 📚 [小三中文樂園](https://cyrustse.github.io/p3-chinese-practice/)
- 🔤 [P3 English Practice](https://cyrustse.github.io/p3-english-practice/)
- 🎨 [小三藝術樂園](https://cyrustse.github.io/p3-arts-practice/)
- 🔬 [小三科學樂園](https://cyrustse.github.io/p3-science-practice/)
- 🌏 [小三人文樂園](https://cyrustse.github.io/p3-pshe-practice/)
- 💻 [小三科技樂園](https://cyrustse.github.io/p3-tech-practice/)
