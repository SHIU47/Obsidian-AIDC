# CLAUDE.md — 開發與撰寫規則（給接手的 AI：Claude、Gemini、子 agent）

先讀：`PLAN_V2_資料中心與無塵室全設備課程.md`（計畫與進度）、本檔。範本章節：**冰水機**（`js/chapters/chiller.js` + `js/eng/chiller.js` + `quiz/chiller.md`）。

## 1. 架構原則

- 無建置框架：純 HTML + CSS + 原生 JS，classic script 共用全域（`HV`、`$`、`ro`、`kv`、`mkChart`…），**不要改成 ES module**。
- 必須**雙擊 `index.html` 就能用**（file://）：不可用 `fetch`、不可讀本機 JSON。題庫由 `tools/build.js` 內嵌。
- 使用者語言：繁體中文（台灣用語），工程術語保留英文（MAU、ADP、COP、NPSH、TAB…）。讀者是資料中心機電工程師（業主方），**不寫入門基礎**，直接講工程細節。

## 2. 檔案配置（一個章節 = 三個檔）

| 檔案 | 內容 |
|:--|:--|
| `js/chapters/<id>.js` | `HV.mod({...})`：章節資訊 + **原理**分頁（說明＋互動）+ `init()` |
| `js/eng/<id>.js` | `HV.eng('<id>',{design,review,build,test,ops})`：五個工程分頁 |
| `quiz/<id>.md` | 題庫 |

- **agent 只能新增 / 修改自己負責章節的這三個檔**。不要改 `index.html`、`js/app.js`、`js/core/*`、`css/*`、`js/data/*`、其他章節的檔。
- `index.html` 的 script 清單與 `js/data/quiz_builtin.js` 由 `node tools/build.js` 自動產生。
- 章節 id 沿用 `js/data/planned.js` 裡的規劃 id；`sys`、`dom` 照 planned.js 填。正式章節存在後，planned 項目自動隱藏，**不用刪 planned.js**。

## 3. 章節模組介面（js/chapters/<id>.js）

```js
HV.mod({
  id:'cdu',                 // 英文小寫+數字，不可含 "-"
  sys:'liquid',             // 系統：basic reject source water liquid air clean mep flow（見 planned.js）
  dom:['dc'],               // 'dc' 資料中心、'cr' 無塵室；兩者都有 = 共通
  order:10,                 // 系統內排序
  name:'CDU 液冷分配單元',   // 完整標題
  short:'CDU',              // 側欄與關係圖名稱（短）
  desc:'一句話說明',
  links:['pump','hex'],     // 相關章節或規劃中 id（單向寫即可）
  concepts:['approach'],    // 觀念 id（js/data/concepts.js 或本檔用 HV.concept 新增）
  html:`<div class="band"><div class="intro"><div><h2>…</h2><p>…</p></div><div class="key">…</div></div> … </div>`,
  init(){ … }               // 互動邏輯；元素 id 一律加章節前綴（例如 cdu-flow）避免衝突
});
// 新觀念（先確認 concepts.js 與其他章節沒有同 id）：
HV.concept({id:'lmtd',name:'LMTD 對數平均溫差',home:'hex',desc:'一句話'});
```

**原理分頁**：工作原理、關鍵公式、性能曲線、與其他設備的關係，並且**至少一個互動元件**（滑桿計算器、示意模擬、可切換的比較圖）。工程流程章節（flow*）可用互動流程圖 / 步驟切換代替。可用元件：`.band .intro .work .chartbox .card .grp .sl .lc .grid3 .alert.ok/.mid/.bad .steps .seg .chip`、`ro([[標籤,值,單位]])`、`kv([...])`、`out(id,text)`、`f(x,digits)`；濕空氣 `stRH(t,rh)`、`Wtwb`、`H`、`ps`…；線圖 `mkChart`。SVG 自己畫即可，寬度用 viewBox 自適應。參考 chiller.js / tower.js / pump.js 的寫法。

## 4. 工程分頁（js/eng/<id>.js）

五個 key：`design` 設計選型、`review` 送審審查、`build` 施工安裝、`test` 測試試車、`ops` 維運故障。內容是 HTML 片段（外層 band、目錄由程式自動包），結構：

```html
<section><h3>小節標題</h3> … </section>     ← 每個小節一個 h3（目錄、全文搜尋、跳轉都靠它）
```

| 元件 | 用途 |
|:--|:--|
| `<h4>`、`<p>`、`<ul>`、`<ol>` | 一般內容 |
| `<div class="scroll"><table class="stack">…</table></div>` | 表格（手機自動直排） |
| `<ul class="chk"><li>項目<small>補充</small></li></ul>` | **檢查清單**：送審、試車分頁必用，會被「送審總表 / 試車總表」彙整 |
| `<ol class="flow"><li><b>步驟</b>說明</li></ol>` | 流程步驟 |
| `<div class="call tip"><b>標題</b>內容</div>`（tip / warn / hold / std） | 提示 / 注意 / 檢查點（hold point）/ 規範依據 |
| `<dl class="spec"><dt>項目</dt><dd>值</dd></dl>` | 規格、設計條件 |
| `<span class="tag">經驗值</span>`、`<span class="tag est">⚠ 推測</span>` | 數值來源標記 |
| `<p class="src">出處：…</p>` | **每個分頁最後一定要有出處** |
| `<a href="#<章節id>">`、`<a href="#<id>/<分頁>">` | 交叉連結（可連規劃中章節） |
| `<p class="gist">…</p>` | V4 一句結論（緊接在 h3 後，≤ 40 字） |
| `<details class="more"><summary>…</summary>…</details>` | V4 細節收合（不可包入 `ul.chk`） |
| `<div class="keys"><div><b>標題</b>一句話</div>…</div>` | V4 分頁頂端 3–5 張重點卡 |
| `<div class="nums"><div class="num"><b>數值</b><span>說明</span><small>為什麼</small></div>…</div>` | V4 關鍵數字卡 |
| `<div class="call memo"><b>記法</b>…</div>` | V4 口訣／類比 |
| `<div class="trap"><div><b>錯誤</b>…</div><div><b>後果</b>…</div><div><b>正確</b>…</div></div>` | V4 踩雷卡（三欄） |
| `<div class="recall"><p>問題？</p><div>答案…</div></div>` | V4 自我檢查翻卡 |
| `<section class="recap"><h3>這頁要記住的 5 件事</h3><ol>…</ol></section>` | V4 分頁結尾總結（置於 `.src` 前） |
| `<figure class="fig">${HV.fig.*(...)}<figcaption>…</figcaption></figure>` | V4 SVG 圖框（支援點擊放大，`js/core/fig.js`） |

各分頁應涵蓋（依設備調整，不適用的寫明原因）：

- **設計選型**：設計條件與參數、選型計算（附公式與算例）、機型 / 方案比較表、規格書重點、與上下游設備的界面、常見設計錯誤（錯誤 / 後果 / 正確做法）。
- **送審審查**（業主方）：送審文件清單（chk）、選型報告 / 計算書逐項核對（chk）、圖面與界面檢查（chk）、常見缺漏與意見範例（業主口吻：「請貴公司…」「未見…」「請依…辦理」）。電氣、消防、弱電寫「請相關專業另行審查」。
- **施工安裝**：施工順序（flow）、進場檢查、安裝要點、hold point（call hold）、試壓 / 沖洗 / 清潔等要求、常見施工缺失與後果。
- **測試試車**：對應 L1–L5 的測試階段表、出廠測試（FAT）、試車前條件（chk）、單機試車步驟（flow）與紀錄項目、系統功能測試（chk）、驗收標準。
- **維運故障**：日常紀錄與趨勢指標、保養週期表、故障排查表（現象 / 可能原因 / 先檢查）、季節與長期停機操作。

篇幅參考：冰水機每個分頁 5–7 個 h3 小節。寧可具體也不要空泛（「依規範辦理」這種話要寫出是哪個規範、看什麼）。

## 5. 內容正確性（最重要）

- **不可以編**：工程數值、規範條號、設備型號與規格、廠商名稱。不確定就不要寫，或標 `⚠ 推測` 並寫依據。
- 數值要標性質：規範值寫出處；業界常見值標 `經驗值`；依各廠不同的標 `依型錄`；依案場的標 `依案場`。
- 規範引用寫到標準名稱即可（例：ISO 14644-3、ASHRAE Guideline 0、AHRI 550/590、CTI ATC-105、SEMI S2、IEST-RP-CC006），**沒把握的條號不要寫**。台灣法規同樣原則。
- 單位：SI 為主，必要時附 I-P。換算：1 RT = 3.517 kW、Q[kW] = 1.163 × V[m³/h] × ΔT[K]。乙二醇溶液不可用水的物性。
- **PG25 全站統一物性**（40 °C 附近，ASHRAE 丙二醇表 25% 估讀，標 `⚠ 推測`）：ρ ≈ 1,012 kg/m³、cp ≈ 3.93 kJ/kg·K、μ ≈ 1.3 mPa·s、冰點約 −10 °C；隨溫度變化時用 `js/chapters/tcs.js` 的 PGT 物性表（20–60 °C）。與去離子水比，同熱量同 ΔT 體積流量約多 4%。
- **機密**：可參考使用者本機資料夾 `Desktop\設備資訊`、`Desktop\高科場規範`、`Desktop\DSX 資料`（PDF 用 Git Bash 的 `pdftotext -enc UTF-8`）。但成品會放上雲端：**不可寫出客戶 / 業主公司名、案名、人名、廠商內部文件原文、只出現在機密文件中的特定數值**；只寫一般性工程要點，必要時寫「依業主規範」。出處只列公開標準與公開手冊。
- 安全裕度只在一處套用，寫清楚是哪一層。

## 6. 題庫（quiz/<id>.md，V3 考試化規格）

- 每章 **20 題**（下限 18、上限 24）：類別分布 原理 ≥ 4、設計 ≥ 3、送審 ≥ 3、施工 ≥ 3、試車 ≥ 3、維運 ≥ 3。
- 題型分布：計算 ≥ 4、看圖題 ≥ 3（` ```svg ... ``` `）、多選題 ≥ 2（多個 `- [x]`）、情境題組 1 組（`# 題組：標題` … `# /題組`，含 2–4 題）。難度 `level: 1/2/3` 約 5 / 10 / 5 題。
- 單選題 4 個選項、錯誤選項要是常見誤解（不用「以上皆是／皆非」）。
- 解析：第一行「**正解 X**：理由」；接著逐一說明各錯誤選項錯在哪（計算題列公式、代入、結果與單位）；最後一行「出處：公開標準名稱」；長度 ≥ 60 字。
- 計算題答案先用 node 實算（濕空氣題用 `js/core/psychro.js`），再寫 `answer: 值 ± 容許 單位`。
- SVG 規則：必須有 `viewBox`、`role="img"`、`aria-label`；不可設固定像素 `width`/`height`、不可含 `<script>`/`on*`/`<image>`/`<foreignObject>`/外部連結；顏色只用 CSS 變數（`var(--ink)` 等），字體 `font-size` ≥ 12，不可把答案直接標在圖上。
- 格式見 `README.md` 與 `PLAN_V3_測驗改版.md` §4、§6。

## 7. 交件檢查（每個 agent 必做）

```
node tools/build.js
node tools/check.js <你的章節id…>      ← 必須「無錯誤」；⚠ 提醒要逐條處理
node tools/shot.js <暫存資料夾> <id> <id>/design <id>/test <id>@390   ← 看截圖確認版面
```
- 截圖用 Edge headless 並自動使用暫存 user-data-dir；不要模擬滑鼠、不要截全螢幕。
- 不要 git commit（由主控 AI 每個 Phase 統一 commit）。
- 回報：建立了哪些檔、每個分頁幾個小節、題數、新增的觀念 id、引用的標準清單、所有 `⚠ 推測` 項目、讀過哪些本機參考資料。
