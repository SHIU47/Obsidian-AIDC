# HVAC 設備互動學習專案

依設備分章的冷凍空調互動學習資料。首頁是 Obsidian 風格的關係圖，每一章都有「學習 / 測驗 / 關聯」三個分頁。

## 資料夾結構

```
index.html              進入點：只負責載入 CSS 與 JS
README.md               本說明
CLAUDE.md               給 AI（Claude / Gemini）接手時的開發規則
css/
  tokens.css            顏色、字體、亮暗主題變數
  layout.css            側欄、主內容、章節分頁列
  components.css        控制項、結果卡、表格、空氣線圖樣式
  graph.css             關係圖
  quiz.css              測驗
js/
  core/
    registry.js         HV 註冊中心（章節、觀念、規劃中、題庫）
    psychro.js          濕空氣性質（ASHRAE Hyland-Wexler）
    chart.js            空氣線圖 SVG 引擎、結果卡 ro / kv
    graph.js            關係圖力導向引擎
    quiz.js             測驗引擎（讀 quiz/*.md）
  data/
    concepts.js         觀念節點
    planned.js          規劃中的章節
  pages/home.js         首頁：關係圖 + 進度
  chapters/*.js         每一種設備一個檔案
  app.js                外殼：側欄、分頁、路由、題庫載入
quiz/
  *.md                  每章題庫（檔名 = 章節 id），可直接在 Obsidian 編輯
```

## 現有章節

| id | 章節 | 分組 |
|---|---|---|
| read | 讀懂空氣線圖 | 空氣側 |
| process | 空氣處理過程線 | 空氣側 |
| coil | 盤管 SHF · ADP · BF | 空氣側 |
| mau | MAU 外氣空調箱 | 空氣側 |
| chiller | 冰水機 · 水溫 · 跳機 | 冷熱源與水側 |
| tower | 冷卻水塔（開放式 / 密閉式） | 冷熱源與水側 |
| pump | 泵浦與 NPSH | 冷熱源與水側 |

規劃中：drycooler、adiabatic、hex、tank、watertreat、fwu、cdu（見 `js/data/planned.js`）。

## 新增一個設備章節

1. 複製任一 `js/chapters/*.js`，改成新的 `id`。
2. 填 `links`（相關設備 id）與 `concepts`（觀念 id），關係圖與反向連結會自動產生。
3. 在 `index.html` 的「頁面與章節」區加一行 `<script src="js/chapters/新id.js"></script>`。
4. 新增 `quiz/新id.md` 題庫。
5. 若它原本在 `js/data/planned.js`，刪掉那行（id 沿用）。

## 題庫格式（quiz/*.md）

```markdown
---
title: 冷卻水塔
---

## 單選題題目？
- [ ] 錯誤選項
- [x] 正確選項
- [ ] 錯誤選項
> 解析，可用 **粗體**。

## 計算題：題目文字
answer: 5.0 ± 0.1 K
> 解析。
```

- `##` 開頭為一題；`- [x]` 為正確選項（選項會隨機排序）。
- 有 `answer:` 的是計算題，`±` 後為容許誤差（省略時為 ±2%），最後是單位。
- 成績只存在本機瀏覽器（localStorage），換瀏覽器會重新計算。

## 在本機開啟

題庫以 `fetch` 讀取，直接雙擊 `index.html`（file://）時瀏覽器會擋。請在資料夾內執行：

```
python -m http.server 8000
```

再開啟 http://localhost:8000 。發佈為 Claude 頁面時不受影響。
