# 空調液冷工程知識庫（資料中心 · 無塵室）

資料中心與無塵室空調、液冷設備的工程知識庫。每一章固定八個分頁：原理、設計選型、送審審查、施工安裝、測試試車、維運故障、測驗、關聯。
首頁有系統地圖與分層關係圖；側欄可切換「資料中心 / 無塵室」、全文搜尋（按 /）；「試車總表」「送審總表」自動彙整各章檢查清單。

**直接雙擊 index.html 即可使用**（不需要伺服器）。進度與計畫見 `PLAN_V2_資料中心與無塵室全設備課程.md`，撰寫規則見 `CLAUDE.md`。

## 資料夾結構

```
index.html              進入點（章節 script 清單由 tools/build.js 自動產生）
CLAUDE.md               給 AI 的開發與撰寫規則
css/                    tokens 主題、layout 版面、components 元件、doc 長文排版、graph、quiz
js/core/                registry 註冊中心、psychro 濕空氣、chart 線圖、graph 關係圖、quiz 測驗
js/data/                concepts 觀念、planned 系統分類與規劃章節、quiz_builtin（自動產生）
js/pages/home.js        總覽首頁
js/chapters/<id>.js     章節：資訊 + 原理分頁 + 互動
js/eng/<id>.js          章節：設計 / 送審 / 施工 / 試車 / 維運五個工程分頁
quiz/<id>.md            題庫（可在 Obsidian 編輯）
tools/build.js          重建 script 清單與內嵌題庫
tools/check.js          檢查（語法、欄位、連結、HTML、題庫、完成度）
tools/shot.js           Edge headless 截圖
```

## 新增或修改章節

見 CLAUDE.md。改完執行：

```
node tools/build.js
node tools/check.js
```

## 題庫格式（quiz/*.md）

```markdown
---
title: 冷卻水塔
---

## [設計] 單選題題目？
level: 2
- [ ] 錯誤選項
- [x] 正確選項
- [ ] 錯誤選項
- [ ] 錯誤選項
> **正解 B**：理由……
> A 錯：……；C 錯：……；D 錯：……
> 出處：CTI STD-201。

## [試車] 多選題：下列哪些為必要條件？（複選）
- [x] 正確 1
- [x] 正確 2
- [ ] 錯誤
- [ ] 錯誤

## [設計] 看圖題：依下圖計算操作點流量？
```svg
<svg viewBox="0 0 480 260" role="img" aria-label="曲線圖">…</svg>
```
answer: 5.0 ± 0.1 K
> 解析。

# 題組：某案設備送審審查（以下 2 題共用此情境）
情境敘述一段（可附 ```svg 圖）。

## [送審] 題組第 1 題？
- [x] …
> …

# /題組
```

- `## [類別] 題目`：`原理` / `設計` / `送審` / `施工` / `試車` / `維運`；`level: 1/2/3` 選填。
- 多個 `- [x]` 自動判定為**多選題**；有 `answer:` 的是計算題（`±` 後為容許誤差）。
- 支援**練習模式**（即時看解析）與**考試模式**（計時、交卷計分、六大類診斷）。

## 在本機開啟

直接雙擊 `index.html`。成績、學習紀錄與領域／主題設定存在本機 `localStorage`（雲端版支援跨裝置同步）。
