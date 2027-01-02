// Bilingual i18n module for HK EDB P3 Math Practice (繁中 | EN)

export const LANG_STORAGE_KEY = 'p3_math_lang';

function detectInitialLang() {
  if (typeof window !== 'undefined' && window.location && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const qLang = (params.get('lang') || '').toLowerCase();
    if (qLang === 'en' || qLang === 'zh') {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(LANG_STORAGE_KEY, qLang);
        }
      } catch (_) {}
      return qLang;
    }
  }
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    }
  } catch (_) {}
  return 'zh';
}

let currentLang = detectInitialLang();

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'zh';
  currentLang = next;
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    }
  } catch (_) {}
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next === 'en' ? 'en' : 'zh-Hant';
    document.title = UI_TEXT[next].pageTitle;
  }
  return next;
}

export const UI_TEXT = {
  zh: {
    pageTitle: '🔢 小三數學樂園 | 互動探險島・150 題題庫・遊樂場',
    brandTitle: '🔢 小三數學樂園',
    brandSub: '香港教育局小三數學課程・互動探險島 × 150 題題庫 × 數學遊樂場',
    starTitle: '累積星星',
    streakTitle: '連續答對',
    streakLabel: '連對',
    badgeTitle: '已解鎖徽章',
    sfxOn: '🔊 音效：開',
    sfxOff: '🔇 音效：關',
    navAria: '主要功能',
    navMap: '🗺️ 數學探險地圖',
    navDaily: '📅 每日 30 題',
    navBank: '📝 150 題題庫與列印',
    navPlayground: '🧮 自由數學遊樂場',
    navBadges: '🏅 我的徽章牆',
    navWrong: '📕 錯題重溫',

    mapHeroTitle: '🌟 選擇數學探險島開始冒險！',
    mapHeroDesc: '5 大主題島嶼結合「動手數學小遊戲」＋「圖示思考題」，每島答對 5 題以上即解鎖專屬徽章！',
    dailyBannerTitle: '📅 每日 30 題挑戰（無限出題）',
    dailyBannerDesc: '每次自動生成 30 條涵蓋數、度量、圖形與數據處理嘅全新小三題目，完成即自動打卡！',
    dailyDone: '✅ 今日已打卡',
    dailyPending: '📅 今日未打卡',
    dailyStreak: (n) => `🔥 累積打卡 ${n} 天`,
    dailyCtaAgain: '🔄 再挑戰全新 30 題 →',
    dailyCtaStart: '📅 開始今日 30 題挑戰 →',

    stageNum: (n, hasBadge) => `第 ${n} 島${hasBadge ? '・🏅已獲徽章' : ''}`,
    stageBestTitle: (best, total) => `最高紀錄 ${best}/${total}`,
    stageStartBtn: '開始闖關 →',

    badgesHeroTitle: '🏅 我的數學成就徽章牆',
    badgesHeroDesc: '完成 5 大數學探險島（每島答對 5 題或以上），收集全部 5 個專屬徽章成為「小三數學小博士」！',
    badgeUnlocked: '✅ 已解鎖！好犀利！',
    badgeLocked: (title) => `於「${title}」答對 5 題解鎖`,

    wrongEmptyTitle: '錯題本暫時清空！',
    wrongEmptyDesc: '表現非常好！無論係探險島定 150 題題庫都暫時冇錯題！',
    wrongEmptyBack: '🗺️ 返回數學探險地圖',
    wrongHubTitle: '📕 錯題重溫中心',
    wrongHubDesc: '答啱錯題後會自動從錯題本移除，仲會加 1 粒星！',
    wrongStageTitle: '探險島互動錯題',
    wrongBankTitle: '150 題題庫錯題',
    wrongCount: (n) => `${n} 題`,
    wrongStageBtn: '開始重溫探險島錯題 →',
    wrongBankBtn: '開始重溫題庫錯題 →',
    wrongClearedBtn: '✅ 已清空',

    stageWrongReviewLabel: '📕 探險島錯題重溫',
    stageWrongReviewTitle: '探險島錯題重溫',
    backToMap: '← 返回地圖',
    levelCounter: (cur, total) => `第 ${cur} / ${total} 關`,
    ttsBtn: '🔊 讀題',
    ttsTitle: '廣東話讀題',
    checkAnswerBtn: '檢查答案 ✨',
    nextLevelBtn: '下一關 →',
    viewRewardBtn: '查看過關獎勵 🏆',
    dialPlaces: ['萬位', '千位', '百位', '十位', '個位'],
    resetDialBtn: '🔄 重設轉輪',
    sortHint: '玩法：先撳上面一個項目，再撳下面要放入嘅分類箱！',
    resetSortBtn: '🔄 重新分類',
    undoEqBtn: '⌫ 退後一步',
    clearEqBtn: '🔄 清空算式',
    pizzaSelected: (cur, total) => `已揀選：${cur} / ${total}`,
    clearPizzaBtn: '🔄 清空重揀',
    clockStepMin: (n) => `${n > 0 ? '+' : ''}${n} 分`,
    clockStepHr: (n) => `${n > 0 ? '+' : ''}${n} 小時`,
    resetClockBtn: '🔄 重設時鐘',

    alertPickOption: '請先揀一個答案呀！',
    alertSortAll: (n) => `請將全部 ${n} 個項目都放入分類箱先！`,
    alertEqIncomplete: '仲未砌完算式呀！',
    alertEnterNumber: '請輸入數字答案！',
    alertEnterFraction: '請填寫分子同分母！',
    alertEnterDivRem: '請填寫商同餘數！',

    challengeCorrect: '🎉 太犀利喇！過關成功，加 1 粒星！',
    challengeWrong: '💡 差少少呀！睇下解題小貼士再加油！',
    newBadgeUnlocked: (name) => `🏅 恭喜解鎖新徽章：【${name}】！`,
    stageCompleteTitle: (title) => `${title} 完成！`,
    stageCompleteGreat: '你已經掌握晒呢個數學島嶼嘅秘訣！',
    stageCompleteTryAgain: '多玩一次或去錯題本重溫，答對 5 題就可以拎徽章！',
    backMapBtn: '🗺️ 返回探險地圖',
    replayBtn: '🔄 再玩一次',

    bankComprehensiveBtn: '📝 綜合 25 題練習',
    bankTopicBtn: '📚 按課題溫習（全部 150 題）',
    bankPrintBtn: '🖨️ 列印 A4 試卷',
    strandTabCount: (count) => `(${count} 題)`,
    strandNotesTitle: (icon, label) => `${icon} ${label}｜溫習重點小貼士`,
    scratchTitle: '✏️ 草稿紙／直式畫板',
    colorBlue: '藍色筆',
    colorRed: '紅色筆',
    colorBlack: '黑色筆',
    colorGreen: '綠色',
    colorPurple: '紫色',
    eraserBtn: '🧽 擦膠',
    clearCanvasBtn: '🧹 清除',
    canvasTip: '提示：可以用手指、Apple Pencil 或滑鼠喺格仔紙上寫直式計數！',

    qCounter: (cur, total) => `第 ${cur} / ${total} 題`,
    inputNumPlaceholder: '輸入答案',
    fracNumPlaceholder: '分子',
    fracDenPlaceholder: '分母',
    divQLabel: '商：',
    divQPlaceholder: '商',
    divRLabel: '…… 餘：',
    divRPlaceholder: '餘數',
    divRemFormat: (q, r) => `${q} 餘 ${r}`,
    submitBtn: '提交答案 ✓',
    nextQBtn: '下一題 →',
    finishReportBtn: '查看成績單 🏆',
    finishDailyBtn: '完成每日 30 題並打卡 🎉',
    praiseStreak: (n) => `🌟 好犀利！連對 ${n} 題，加 1 粒星！`,
    praiseNormal: '🎉 答啱喇！做得好好，加 1 粒星！',
    wrongPrefix: (ans) => `💡 差少少呀！正確答案係：${ans}`,
    stepsHeading: '解題步驟：',
    breakdownCorrect: (ok, total) => `${ok} / ${total} 題答對`,

    bankWrongEmptyTitle: '題庫錯題暫時清空！',
    bankWrongEmptyDesc: '暫時冇題庫錯題需要重溫，做得非常好！',
    bankBackToComp: '去做綜合 25 題練習',
    bankSummaryTitle: '練習完成！',
    bankSummaryMsgLow: '繼續努力，多溫習錯題一定會越做越好！💪',
    bankSummaryMsgMid: '表現好好！睇返答錯嘅題目就更完美！🌟',
    bankSummaryMsgHigh: '太出色喇！小三數學難唔到你！🏆',
    bankRetryBtn: '🔄 再做一次',
    bankGoWrongBtn: (n) => `📕 去錯題重溫 (${n})`,

    dailyTopTitle: '📅 每日 30 題挑戰',
    dailyRegenBtn: '🔄 重新抽 30 題',
    dailySummaryTitle: '每日 30 題挑戰完成！',
    dailyCheckinSuccess: (today, totalDays) => `✅ 今日（${today}）打卡成功！🔥 累積打卡 ${totalDays} 天`,
    dailySummaryMsgLow: '堅持每日練習，數學基礎會越嚟越穩固！💪',
    dailySummaryMsgMid: '表現非常出色！繼續保持每日打卡好習慣！🌟',
    dailySummaryMsgHigh: '超勁呀！今日 30 題幾乎滿分，小三數學大師！🏆',
    dailyReplayNewBtn: '🔄 再抽全新 30 題（無限出題）',

    pgHeroTitle: '🧮 自由數學遊樂場',
    pgHeroDesc: '動手切薄餅學分數、撥動時鐘學 12/24 小時制，仲有格仔直式畫板任你計數！',
    pgPizzaTitle: '🍕 自由薄餅分數機',
    pgPizzaDesc: '揀一個分母（將薄餅平均分成幾多份），再直接撳薄餅角睇下分數點變！',
    pgSlicePill: (n) => `${n} 份`,
    pgPizzaFillAll: '🍕 全選',
    pgPizzaClear: '🔄 清空',
    pgPizzaEmpty: '撳薄餅角試下砌分數！',
    pgPizzaFull: '剛剛好係 1 個完整薄餅！',
    pgPizzaSelected: (num, den) => `已選 ${num} 份，共 ${den} 份`,
    pgPizzaSimplified: (sn, sd) => `（約簡等於 ${sn}/${sd}）`,
    pgClockTitle: '⏰ 互動 12/24 小時時鐘實驗器',
    pgClockDesc: '撥動指針觀察 12 小時制（上午／下午）點樣轉換成 24 小時報時制！',
    pgAmBtn: '☀️ 上午 (AM)',
    pgPmBtn: '🌙 下午 (PM)',
    pgTime12Label: '12 小時制',
    pgTime24Label: '24 小時制',
    pgTime12Format: (isPm, h12, mStr) => `${isPm ? '下午' : '上午'} ${h12}:${mStr}`,
    pgBoardTitle: '✏️ 自由格仔直式畫板',
    pgBoardDesc: '喺格仔紙上對齊個位、十位、百位寫加減乘除直式，仲可以下載留念！',
    pgClearCanvasBtn: '🧹 清空畫板',
    pgSaveCanvasBtn: '💾 儲存直式圖',

    printModalTitle: '🖨️ 選擇列印 A4 試卷版本',
    printModalDesc: '會將「綜合 25 題練習」（連同所有圖表）排版成整齊嘅 A4 試卷。',
    printStudentBtn: '📄 純試題卷（學生做題用，留空答題位）',
    printTeacherBtn: '✅ 連答案及詳細解析卷（家長對答案用）',
    printCancelBtn: '取消',
    printPaperTitle: '香港小學三年級數學科綜合練習卷',
    printAnswerTitle: '香港小學三年級數學科綜合練習卷（參考答案及解析）',
    printMetaName: '姓名：____________',
    printMetaDate: '日期：____ 年 ____ 月 ____ 日',
    printMetaScore: (n) => `得分：______ / ${n}`,
    printBlankFrac: '答：_______ / _______',
    printBlankDivRem: '答：商 _________ …… 餘 _________',
    printBlankNum: (unit) => `答：____________________ ${unit || ''}`,
    printAnsLabel: (idx, ans) => `${idx}. 答案：${ans}`,
    printExpLabel: (steps) => `解析：${steps}`
  },
  en: {
    pageTitle: '🔢 P3 Maths Playground | HK EMI Interactive Islands, 150-Q Bank & Lab',
    brandTitle: '🔢 P3 Maths Playground',
    brandSub: 'HK EDB Primary 3 Maths (EMI) · 5 Adventure Islands × 150-Q Bank × Interactive Lab',
    starTitle: 'Total Stars',
    streakTitle: 'Current Streak',
    streakLabel: 'Streak',
    badgeTitle: 'Unlocked Badges',
    sfxOn: '🔊 Sound: ON',
    sfxOff: '🔇 Sound: OFF',
    navAria: 'Main Navigation',
    navMap: '🗺️ Adventure Map',
    navDaily: '📅 Daily 30',
    navBank: '📝 150-Q Bank & Print',
    navPlayground: '🧮 Maths Lab',
    navBadges: '🏅 My Badges',
    navWrong: '📕 Mistake Book',

    mapHeroTitle: '🌟 Choose a Maths Island to Start Your Adventure!',
    mapHeroDesc: '5 themed islands combining hands-on mini-games and visual reasoning puzzles. Score 5+ on each island to unlock its badge!',
    dailyBannerTitle: '📅 Daily 30 Challenge (Unlimited Questions)',
    dailyBannerDesc: 'Generates 30 fresh HK P3 questions covering Number, Measures, Shape & Space, and Data Handling every time. Finish to check in!',
    dailyDone: '✅ Checked In Today',
    dailyPending: '📅 Not Checked In Yet',
    dailyStreak: (n) => `🔥 ${n} ${n === 1 ? 'Day' : 'Days'} Checked In`,
    dailyCtaAgain: '🔄 Try a New Set of 30 →',
    dailyCtaStart: '📅 Start Today’s 30 Questions →',

    stageNum: (n, hasBadge) => `Island ${n}${hasBadge ? ' · 🏅 Badge Earned' : ''}`,
    stageBestTitle: (best, total) => `Best Score ${best}/${total}`,
    stageStartBtn: 'Play Now →',

    badgesHeroTitle: '🏅 My Maths Achievement Badges',
    badgesHeroDesc: 'Complete all 5 Maths Adventure Islands (score 5 or more on each) to collect all 5 badges and become a P3 Maths Master!',
    badgeUnlocked: '✅ Unlocked! Awesome job!',
    badgeLocked: (title) => `Score 5/6 in "${title}" to unlock`,

    wrongEmptyTitle: 'Your Mistake Book Is Empty!',
    wrongEmptyDesc: 'Fantastic work! You have no mistakes waiting for review in either the Adventure Islands or the 150-Question Bank.',
    wrongEmptyBack: '🗺️ Back to Adventure Map',
    wrongHubTitle: '📕 Mistake Review Hub',
    wrongHubDesc: 'Answer a missed question correctly to remove it from your Mistake Book and earn +1 star!',
    wrongStageTitle: 'Adventure Island Mistakes',
    wrongBankTitle: '150-Question Bank Mistakes',
    wrongCount: (n) => `${n} ${n === 1 ? 'question' : 'questions'}`,
    wrongStageBtn: 'Review Island Mistakes →',
    wrongBankBtn: 'Review Bank Mistakes →',
    wrongClearedBtn: '✅ All Cleared',

    stageWrongReviewLabel: '📕 Island Mistake Review',
    stageWrongReviewTitle: 'Island Mistake Review',
    backToMap: '← Back to Map',
    levelCounter: (cur, total) => `Level ${cur} / ${total}`,
    ttsBtn: '🔊 Read Aloud',
    ttsTitle: 'Read question aloud in English',
    checkAnswerBtn: 'Check Answer ✨',
    nextLevelBtn: 'Next Level →',
    viewRewardBtn: 'View Rewards 🏆',
    dialPlaces: ['10,000s', '1,000s', '100s', '10s', '1s'],
    resetDialBtn: '🔄 Reset Dials',
    sortHint: 'How to play: Tap an item above, then tap the matching box below!',
    resetSortBtn: '🔄 Reset Sorting',
    undoEqBtn: '⌫ Undo',
    clearEqBtn: '🔄 Clear',
    pizzaSelected: (cur, total) => `Selected: ${cur} / ${total}`,
    clearPizzaBtn: '🔄 Clear Slices',
    clockStepMin: (n) => `${n > 0 ? '+' : ''}${n} min`,
    clockStepHr: (n) => `${n > 0 ? '+' : ''}${n} hr`,
    resetClockBtn: '🔄 Reset Clock',

    alertPickOption: 'Please choose an answer first!',
    alertSortAll: (n) => `Please sort all ${n} items into the boxes first!`,
    alertEqIncomplete: 'Please complete the expression first!',
    alertEnterNumber: 'Please enter a number!',
    alertEnterFraction: 'Please enter both numerator and denominator!',
    alertEnterDivRem: 'Please enter both quotient and remainder!',

    challengeCorrect: '🎉 Brilliant! Level cleared, +1 star!',
    challengeWrong: '💡 Almost there! Check the explanation below and keep going!',
    newBadgeUnlocked: (name) => `🏅 New Badge Unlocked: [${name}]!`,
    stageCompleteTitle: (title) => `${title} Complete!`,
    stageCompleteGreat: 'You have mastered all the skills on this Maths Island!',
    stageCompleteTryAgain: 'Play again or review your mistakes — score 5/6 to unlock the badge!',
    backMapBtn: '🗺️ Back to Map',
    replayBtn: '🔄 Play Again',

    bankComprehensiveBtn: '📝 25-Q Mock Paper',
    bankTopicBtn: '📚 Practice by Strand (All 150 Qs)',
    bankPrintBtn: '🖨️ Print A4 Worksheet',
    strandTabCount: (count) => `(${count} Qs)`,
    strandNotesTitle: (icon, label) => `${icon} ${label} | Key Revision Notes`,
    scratchTitle: '✏️ Scratchpad / Column Work',
    colorBlue: 'Blue pen',
    colorRed: 'Red pen',
    colorBlack: 'Black pen',
    colorGreen: 'Green',
    colorPurple: 'Purple',
    eraserBtn: '🧽 Eraser',
    clearCanvasBtn: '🧹 Clear',
    canvasTip: 'Tip: Use your finger, Apple Pencil, or mouse to write vertical calculations on the grid!',

    qCounter: (cur, total) => `Question ${cur} / ${total}`,
    inputNumPlaceholder: 'Answer',
    fracNumPlaceholder: 'Num',
    fracDenPlaceholder: 'Den',
    divQLabel: 'Quotient:',
    divQPlaceholder: 'Q',
    divRLabel: '… Rem:',
    divRPlaceholder: 'R',
    divRemFormat: (q, r) => `${q} ... ${r}`,
    submitBtn: 'Submit ✓',
    nextQBtn: 'Next Question →',
    finishReportBtn: 'View Report 🏆',
    finishDailyBtn: 'Finish Daily 30 & Check In 🎉',
    praiseStreak: (n) => `🌟 Amazing! ${n} in a row, +1 star!`,
    praiseNormal: '🎉 Correct! Great job, +1 star!',
    wrongPrefix: (ans) => `💡 Not quite! The correct answer is: ${ans}`,
    stepsHeading: 'Step-by-Step Solution:',
    breakdownCorrect: (ok, total) => `${ok} / ${total} correct`,

    bankWrongEmptyTitle: 'No Bank Mistakes Left!',
    bankWrongEmptyDesc: 'You have cleared all mistakes from the 150-Question Bank. Great work!',
    bankBackToComp: 'Try the 25-Q Mock Paper',
    bankSummaryTitle: 'Practice Complete!',
    bankSummaryMsgLow: 'Keep practising — reviewing mistakes will make you stronger every day! 💪',
    bankSummaryMsgMid: 'Well done! Review any missed questions to reach perfection! 🌟',
    bankSummaryMsgHigh: 'Outstanding! You have mastered P3 Maths! 🏆',
    bankRetryBtn: '🔄 Try Again',
    bankGoWrongBtn: (n) => `📕 Review Mistakes (${n})`,

    dailyTopTitle: '📅 Daily 30 Challenge',
    dailyRegenBtn: '🔄 New Set of 30',
    dailySummaryTitle: 'Daily 30 Challenge Complete!',
    dailyCheckinSuccess: (today, totalDays) => `✅ Checked in for ${today}! 🔥 Total: ${totalDays} ${totalDays === 1 ? 'day' : 'days'}`,
    dailySummaryMsgLow: 'Daily practice builds rock-solid maths skills! Keep it up! 💪',
    dailySummaryMsgMid: 'Great job! Keep your daily check-in streak going! 🌟',
    dailySummaryMsgHigh: 'Incredible! Nearly a perfect score on today’s 30 questions! 🏆',
    dailyReplayNewBtn: '🔄 Generate Another 30 Questions',

    pgHeroTitle: '🧮 Interactive Maths Lab',
    pgHeroDesc: 'Slice pizzas to explore fractions, turn the clock to compare 12-hour and 24-hour time, and practise column work on the grid board!',
    pgPizzaTitle: '🍕 Fraction Pizza Maker',
    pgPizzaDesc: 'Pick a denominator (equal parts), then tap slices to see how the fraction changes!',
    pgSlicePill: (n) => `${n} parts`,
    pgPizzaFillAll: '🍕 Select All',
    pgPizzaClear: '🔄 Clear',
    pgPizzaEmpty: 'Tap pizza slices to build a fraction!',
    pgPizzaFull: 'Exactly 1 whole pizza!',
    pgPizzaSelected: (num, den) => `${num} out of ${den} parts selected`,
    pgPizzaSimplified: (sn, sd) => ` (simplifies to ${sn}/${sd})`,
    pgClockTitle: '⏰ 12-Hour / 24-Hour Clock Explorer',
    pgClockDesc: 'Adjust the hands to see how 12-hour time (a.m. / p.m.) converts to the 24-hour clock!',
    pgAmBtn: '☀️ Morning (a.m.)',
    pgPmBtn: '🌙 Afternoon / Night (p.m.)',
    pgTime12Label: '12-Hour Clock',
    pgTime24Label: '24-Hour Clock',
    pgTime12Format: (isPm, h12, mStr) => `${h12}:${mStr} ${isPm ? 'p.m.' : 'a.m.'}`,
    pgBoardTitle: '✏️ Grid Board for Column Work',
    pgBoardDesc: 'Line up units, tens, and hundreds on the grid for vertical +, −, ×, ÷ — and save your work as an image!',
    pgClearCanvasBtn: '🧹 Clear Board',
    pgSaveCanvasBtn: '💾 Save Image',

    printModalTitle: '🖨️ Choose A4 Worksheet Version',
    printModalDesc: 'Formats the 25-Question Mock Paper (with all diagrams) into a clean printable A4 worksheet.',
    printStudentBtn: '📄 Student Copy (Blank Answer Spaces)',
    printTeacherBtn: '✅ Parent / Teacher Copy (With Answers & Steps)',
    printCancelBtn: 'Cancel',
    printPaperTitle: 'Hong Kong Primary 3 Mathematics Mock Worksheet',
    printAnswerTitle: 'Hong Kong Primary 3 Mathematics Mock Worksheet (Answers & Solutions)',
    printMetaName: 'Name: ________________',
    printMetaDate: 'Date: ____ / ____ / ________',
    printMetaScore: (n) => `Score: ______ / ${n}`,
    printBlankFrac: 'Ans: _______ / _______',
    printBlankDivRem: 'Ans: Quotient _________ … Remainder _________',
    printBlankNum: (unit) => `Ans: ____________________ ${unit || ''}`,
    printAnsLabel: (idx, ans) => `${idx}. Answer: ${ans}`,
    printExpLabel: (steps) => `Solution: ${steps}`
  }
};

export function t(key, ...args) {
  const dict = UI_TEXT[currentLang] || UI_TEXT.zh;
  const val = dict[key];
  if (typeof val === 'function') return val(...args);
  return val !== undefined ? val : key;
}
