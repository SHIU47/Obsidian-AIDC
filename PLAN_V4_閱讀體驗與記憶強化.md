# PLAN V4 — 閱讀體驗與記憶強化：圖解優先、重點先行、主動回想、間隔複習

> 給接手的 AI（AGV／Claude／Gemini）：開工前先讀 `CLAUDE.md`、本檔、`git log --oneline -10`。
> 建立：2026-12-09（Claude Code 撰寫計畫，由 AGV 執行）。每完成一個 Phase，更新 §10 進度並 commit。
> 與 `PLAN_V3_測驗改版.md` 的關係見 §9（可並行，但有檔案順序限制）。

## 1. 問題與目標

使用者回饋：內容「太多文字、不好讀」，希望**閱讀更流暢、更有記憶點、記得更久**。

現況實測（2026-12-09，`js/eng/*.js` 去標籤後字數）：

| 指標 | 數值 |
|:--|:--|
| 每章工程分頁字數 | 15,500–34,600 字（中位數約 23,000 字）；以每分鐘 400–500 字計，**一章約 45–70 分鐘** |
| 每章 h3 小節 | 21–33 個 |
| 工程分頁 SVG | **全站僅 15 張**（piping 4、pump 3、flowcon 2，其餘 31 章幾乎為 0） |
| 原理分頁 SVG | 每章 1–4 張 |
| 每章表格 | 6–14 張 |

**目標**：不刪工程內容，而是改變「呈現方式」與「學習方式」。

1. **先看到重點，再決定要不要讀細節**：每小節一句結論，細節預設收合。
2. **圖解優先（dual coding）**：關鍵觀念都有一張圖；每章工程分頁 SVG 從約 0 張提高到 **≥ 10 張**。
3. **記憶鉤子**：每章固定的「關鍵數字卡」「口訣／類比」「現場踩雷卡」。
4. **主動回想（retrieval practice）**：讀完一小節就有一題翻卡自我檢查。
5. **間隔複習（spaced repetition）**：新增「每日複習」頁，自動排程複習重點卡與測驗錯題。

> 學習原理依據（公開研究，寫在畫面說明可用）：雙重編碼（Paivio）、提取練習效應（Roediger & Karpicke 2006）、間隔效應（Ebbinghaus；Cepeda et al. 2006）、Leitner 卡片盒。

## 2. 方案總覽（依效益排序）

| # | 做法 | 解決什麼 | 實作位置 | 優先 |
|:--|:--|:--|:--|:--|
| A | **重點先行＋細節收合**：每個 h3 下方第一段 `<p class="gist">` 一句結論（≤ 40 字）；長段落、次要表格放進 `<details class="more">` | 文字牆 | 元件（Phase 1）＋內容（Phase 2–4） | ★★★ |
| B | **圖解**：流程圖、✓/✕ 對比圖、剖面／配管示意、曲線、時序圖、決策樹；共用 SVG 模板 `HV.fig` 保持風格一致 | 難懂、難記 | `js/core/fig.js`（Phase 1）＋內容 | ★★★ |
| C | **章首「一張圖看懂」＋章末「一頁重點」**：每個工程分頁頂端 3–5 個重點卡；分頁底部「這頁要記住的 5 件事」 | 抓不到主線 | 元件＋內容 | ★★★ |
| D | **記憶鉤子卡**：`關鍵數字卡`（值＋單位＋為什麼是這個數）、`口訣／類比`、`踩雷卡`（錯誤 → 後果 → 正確做法，一句話） | 記不住數值 | 元件＋內容 | ★★ |
| E | **小節自我檢查翻卡**：小節結尾 `<div class="recall">`，點擊翻面看答案；不計分 | 讀完就忘 | 元件＋內容 | ★★ |
| F | **每日複習（間隔重複）**：重點卡＋測驗錯題進入複習盒，依 1/3/7/14/30 天排程；雲端同步 | 長期記憶 | `js/pages/review.js`、`cards/<id>.md`（Phase 5） | ★★★ |
| G | **閱讀輔助**：每分頁顯示預估閱讀時間、目錄標示已讀小節、段落寬度上限、關鍵數值自動醒目 | 流暢度 | `js/app.js`、`css/doc.css`（Phase 1） | ★ |

## 3. 元件規格（Phase 1：先做元件與樣板，不動其他章）

所有元件寫在 `css/doc.css`（或新增 `css/learn.css` 並由 `index.html` 載入），沿用 `css/tokens.css` 變數，亮暗主題都要看得清楚。在 `CLAUDE.md` §4 元件表補上以下各項。

| 元件 | HTML | 外觀與行為 |
|:--|:--|:--|
| 一句結論 | `<p class="gist">…</p>` | 緊接在 h3 後；粗一點、左側色條；全文搜尋與 AI 問答摘要優先用它 |
| 細節收合 | `<details class="more"><summary>展開：計算推導／完整表格</summary>…</details>` | 預設收合；summary 寫清楚裡面是什麼；列印時自動展開 |
| 重點卡列 | `<div class="keys"><div><b>標題</b>一句話</div>…</div>` | 3–5 張卡，桌面橫排、手機直排；放分頁最上方 |
| 關鍵數字卡 | `<div class="num"><b>4–6 K</b><span>冰水 ΔT 設計常見範圍</span><small>為什麼：…</small></div>` | 大字數值；可多張並排（`.nums` 容器） |
| 口訣／類比 | `<div class="call memo"><b>記法</b>…</div>` | 新增 `.call` 第五種樣式 `memo` |
| 踩雷卡 | `<div class="trap"><b>錯誤</b>…<b>後果</b>…<b>正確</b>…</div>` | 三欄（手機三列），紅→橘→綠 |
| 自我檢查 | `<div class="recall"><p>問題？</p><div>答案…</div></div>` | 點擊或 Enter 翻開答案；`aria-expanded`；答案預設隱藏 |
| 本頁要記住 | `<section class="recap"><h3>這頁要記住的 5 件事</h3><ol>…</ol></section>` | 分頁最後（`<p class="src">` 出處之前）；可一鍵「加入每日複習」 |
| 圖框 | `<figure class="fig"><svg …>…</svg><figcaption>圖：…</figcaption></figure>` | 置中、`max-width:100%`、點擊放大（lightbox，Esc 關閉） |

### 3.1 `js/core/fig.js`：SVG 圖解模板（統一風格、減少手刻）

提供以下函式（回傳 SVG 字串，內容用 `HV.fig.*(...)` 在 eng 檔的 template 字串中呼叫）。顏色只用 CSS 變數，文字 ≥ 12 px，全部 `viewBox` 自適應，含 `role="img"` 與 `aria-label`。

| 函式 | 用途 | 參數範例 |
|:--|:--|:--|
| `HV.fig.flow(steps,{dir})` | 流程圖（橫／直），可標 hold point | `[{t:'進場檢查'},{t:'試壓',hold:true},…]` |
| `HV.fig.compare(left,right)` | ✓ 正確 / ✕ 錯誤 左右對比框（內容可放子 SVG 或文字） | `{ok:true,title:'偏心頂平',body:'…'}` |
| `HV.fig.tree(node)` | 故障排查／選型決策樹 | `{q:'流量不足？',yes:{…},no:{…}}` |
| `HV.fig.timeline(items)` | 時序圖、施工里程碑、L1–L5 階段 | `[{t:'L1',d:'出廠'},…]` |
| `HV.fig.bars(rows,{unit})` | 簡單比較長條（方案比較、能耗占比） | `[['冰機',62],['泵',18]]` |
| `HV.fig.layers(items)` | 系統分層／界面圖（例：FWS → CDU → TCS → 冷板） | `[{t:'FWS',sub:'設施水'},…]` |

不適合模板的（配管剖面、曲線交點、設備剖視）照舊手繪 SVG，風格參考 `js/eng/piping.js`、`js/eng/pump.js`。圖上**不可**出現客戶、廠牌、案名。

### 3.2 閱讀輔助（`js/app.js`）

- 分頁標題旁顯示「約 N 分鐘」：去標籤字數 ÷ 450（收合內容不計）。
- 目錄（自動產生的 h3 清單）中，滾動經過的小節打勾；資料存 `hv-visited` 現有結構，**不新增 key**（如需小節層級紀錄，先問使用者再改 schema）。
- 內文段落 `max-width: 72ch`；`<span class="tag">經驗值</span>` 等既有標籤不改。
- 全文搜尋與 AI 問答（`HV.kbFind`）摘錄優先取 `.gist`。

### 3.3 Phase 1 樣板章

改寫 **chiller（冰水主機）** 一章五個工程分頁＋原理分頁，完整示範 A–E 全部元件與 ≥ 10 張圖。**內容不刪**：原文移入 `details.more`、改寫成表格／卡片，或轉成圖。完成後截圖（桌面、390 px、暗色）**交使用者確認風格，確認後才進 Phase 2**。

## 4. 每章改寫規範（Phase 2–4）

### 4.1 每章最低要求

| 項目 | 要求 |
|:--|:--|
| 一句結論 `.gist` | 每個 h3 都有（100%） |
| 工程分頁 SVG | 每章 ≥ 10 張（五個分頁各 ≥ 2）；原理分頁維持或增加 |
| 圖的類型 | 至少涵蓋：1 張流程圖、2 張 ✓/✕ 對比、1 張決策樹（維運故障排查）、1 張系統界面／分層圖 |
| 重點卡列 `.keys` | 每個工程分頁頂端 1 組 |
| 關鍵數字卡 | 每章 ≥ 6 張（數值須有出處或標 `經驗值`／`⚠ 推測`） |
| 口訣／類比 | 每章 ≥ 2 個 |
| 踩雷卡 | 每章 ≥ 4 張（優先放施工、試車分頁） |
| 自我檢查翻卡 | 每個工程分頁 ≥ 2 張 |
| 本頁要記住 `.recap` | 每個工程分頁 1 個（5 點） |
| 段落長度 | 單段 ≤ 120 字；超過就拆條列、表格或收合 |
| 首屏 | 不展開任何 `details` 時，每個分頁的可見字數降到原本 **≤ 40%** |

### 4.2 改寫原則

- **不刪內容、不改工程數值**：只調整呈現。發現原文錯誤，記在回報，經使用者同意再改（例外：明顯錯字可直接改）。
- 能畫就不要用文字解釋：配管順序、安裝方向、流體路徑、控制邏輯、階段流程，一律優先畫圖。
- 長表格（> 6 列）：保留在 `details.more`，前面放一句結論或 `HV.fig.bars` 摘要圖。
- `ul.chk` 檢查清單**不可放進 details**（「送審總表／試車總表」會彙整，見 `CLAUDE.md` §4）；可以縮短每項文字，補充說明放 `<small>`。
- 每個 h3 結構建議：`gist` → 圖或卡 → 3–6 條重點 → `details.more`（推導、完整表、細節）→ 必要時 `recall`。
- 機密與品牌規則照 `CLAUDE.md` §5：圖上與口訣也一樣，不可出現客戶、案名、廠牌。

### 4.3 每章交件檢查

```
node tools/build.js
node tools/check.js <id…>      ← 無錯誤；⚠ 逐條處理
node tools/shot.js <暫存資料夾> <id> <id>/design <id>/build <id>/ops <id>@390   ← 逐張看 SVG 有無溢出、暗色可讀
```

`tools/check.js` 新增（Phase 1 實作）：

| 檢查 | 等級 |
|:--|:--|
| SVG 缺 `viewBox`／`aria-label`、含 `<script>`／`on*=`／外部 href／固定寬高 | ❌ |
| `details.more` 裡出現 `ul.chk` | ❌ |
| `recall` 缺答案、`trap` 缺三段 | ❌ |
| 已改版章（含任一 `.gist`）：h3 無 gist、SVG < 10、數字卡 < 6、踩雷卡 < 4、分頁無 recap | ⚠ |
| 單段 `<p>` > 120 字（已改版章） | ⚠ |
| 首屏可見字數比（未展開 details）> 40% | ⚠（輸出每分頁比例） |

## 5. 每日複習（Phase 5，間隔重複）— ❌ 已取消，以下僅供參考

### 5.1 卡片來源

1. **重點卡檔** `cards/<id>.md`（新資料夾，由 `tools/build.js` 內嵌成 `js/data/cards_builtin.js` 的 `HV.cardsRaw`，與題庫同法，雙擊可用）：

   ```markdown
   ---
   title: 冰水主機
   ---
   ## 冰水主機 IPLV 權重 100/75/50/25 % 負載分別是？
   1 % / 42 % / 45 % / 12 %（AHRI 550/590）
   ref: #chiller/design/2

   ## 冷凝器 approach 變大，最常見原因？
   管側結垢或不凝氣體；先看水質紀錄與排氣。
   ref: #chiller/ops/3
   ```

   - `##` 正面（問題）；下一段背面（答案，≤ 60 字）；`ref:` 連回原小節（可選）。
   - 每章 15–25 張，取自該章 `.recap`、關鍵數字卡、踩雷卡；內容須與章節一致。
2. **測驗錯題**：章節測驗或模擬考答錯的題，自動加入複習盒（存題目識別碼即可，不複製題目內容）。
3. **本頁要記住**：`.recap` 旁「加入每日複習」按鈕，把該頁對應卡片加入。

### 5.2 排程（Leitner 五盒）

| 盒 | 下次複習 |
|:--|:--|
| 1 | 1 天 |
| 2 | 3 天 |
| 3 | 7 天 |
| 4 | 14 天 |
| 5 | 30 天（再答對 → 畢業，不再排入，可手動重設） |

- 翻卡後自評「記得／模糊／忘了」：記得 → 升一盒；模糊 → 留原盒；忘了 → 回盒 1。
- 錯題卡用作答判定（答對升盒、答錯回盒 1）。
- 新卡每天上限 20 張（可在頁面調整），避免一次湧入。

### 5.3 頁面與資料

- 新頁 `js/pages/review.js`：`HV.mod({id:'review',sys:'home',order:3,name:'每日複習',short:'每日複習',…})`，寫法參考 `js/pages/paths.js`。
- 首頁顯示「今天待複習 N 張」入口與連續天數（streak）。
- 紀錄：新 key `localStorage['hv-srs']` = `{v:1, cards:{<cardKey>:{box,due,seen,last}}, day:{<YYYY-MM-DD>:n}}`；`cardKey` = `c:<chapter>:<題目文字雜湊>` 或 `q:<chapter>:<題目文字雜湊>`（用題目文字做穩定雜湊，題目順序變動不影響）。
- `js/sync.js` 的 `SYNC` 正規式加入 `hv-srs$`；合併規則：同一張卡取 `last` 較新者，`day` 取聯集最大值（在 `mergeVal` 加一個分支）。
- **schema 已定案（使用者 2026-12-09 確認）**：照本節 hv-srs 格式、Leitner 1/3/7/14/30 天、第 5 盒答對畢業、新卡每日上限 20（可調）、同步合併規則如上。Phase 5 直接實作，不必再問。
- **順序**：V3 Phase 2–4 題庫完成後即可開始（V3 考試模式與模擬考已取消；錯題入盒只接練習模式）。

## 6. 實作檔案清單

| Phase | 檔案 |
|:--|:--|
| 1 | `css/doc.css` 或新 `css/learn.css`、`index.html`（如新增 css／fig.js）、`js/core/fig.js`、`js/app.js`（閱讀時間、目錄打勾、gist 搜尋）、`tools/check.js`、`CLAUDE.md` §4、`js/chapters/chiller.js`、`js/eng/chiller.js` |
| 2–4 | 各章 `js/eng/<id>.js`、`js/chapters/<id>.js`（只改負責章節） |
| 5 | `cards/*.md`（37 份）、`tools/build.js`、`js/data/cards_builtin.js`（產生）、`js/pages/review.js`、`js/core/quiz.js`（錯題入盒 hook）、`js/sync.js`、`js/pages/home.js`（入口） |

## 7. Phase 與分批

| Phase | 內容 | 章節 |
|:--|:--|:--|
| 1 | 元件、`HV.fig`、閱讀輔助、check 規則、chiller 樣板 → **截圖交使用者確認** | chiller |
| 2 | 冷源／水系統 12 章 | pump tower drycooler adiabatic hex tank piping watertreat pcw vfd pressur process |
| 3 | 液冷／空側 12 章 | cdu tcs rdhx inrow crah fwu containment rcu dcc coil mau bms |
| 4 | 無塵室／工程流程／讀圖 12 章 | ffu amc exhaust scrubber pressure read flowsub flowcon flowtab flowcx flowcert flowhand |
| 5 | 每日複習（先列 schema 給使用者確認）、37 章重點卡 | 全站 |
| 6 | 全站 check、Haiku 全文審閱（機密／品牌／數值一致）、發布 | 發布由 Claude Code 執行 |

- 每個 Phase 一個 commit，訊息：`V4 Phase <N>: <中文說明>`；Phase 2–4 每 3–4 章 commit 一次。
- 內文寫清楚：改了哪些章、SVG 張數變化、首屏字數比、發現但未修的原文問題。
- 不要 `git push`、不要動 `dist/`、不要自行發布。

## 8. 驗收

- 全站 `node tools/check.js` 無錯誤；已改版章 ⚠ = 0。
- 工程分頁 SVG：全站從 15 張 → ≥ 370 張（37 章 × 10）。
- 每個工程分頁首屏可見字數 ≤ 原本 40%，且展開全部 `details` 後**工程內容與改版前一致**（不刪內容；可用改版前後去標籤全文比對，差異只能是新增的卡片、圖說、gist）。
- 送審總表、試車總表（彙整 `ul.chk`）項目數與改版前相同。
- 本機雙擊可用；桌面、390 px、暗色主題截圖 SVG 清楚不溢出；列印時 details 自動展開。
- 每日複習：卡片排程、錯題入盒、雲端同步（兩台電腦模擬）可用。

## 9. 與 V3（測驗改版）的關係

- V3 Phase 2–4 只改 `quiz/*.md`，V4 Phase 2–4 只改 `js/eng/`、`js/chapters/`：**可以並行**。
- 共用檔案 **不可同時改**：`tools/check.js`、`tools/build.js`、`js/core/quiz.js`、`js/sync.js`、`css/*`、`CLAUDE.md`。順序：V3 Phase 1（已完成，722d54e）→ V4 Phase 1 → V3 Phase 2–4 題庫 → V4 Phase 5（V3 Phase 5 模擬考已取消）。
- 題庫題目若因 V4 改寫而與章節內容不一致，記在回報，交 V3 處理。

## 9b. Phase 1 審查結果與 Phase 2 前必修（Claude Code 檢查，2026-12-09）

**結論：樣板方向正確，核准進入 Phase 2；但下列 5 項先修好（樣板問題會被複製到 36 章）。**

已確認沒問題：check 無錯誤；29 個 h3 全有 gist；12 張圖（flow 3、compare 4、timeline 2、bars 2、tree 1）；數字卡 16、踩雷卡 7、翻卡 10、recap 5；原文逐句比對後，重點內容都還在（改寫或收進 details），出處段 5 段都保留；605 m³/h 等數值重算正確。

| # | 問題 | 要怎麼修 | 檔案 |
|:--|:--|:--|:--|
| 1 | **手機版 compare 圖字太小看不清**：390 px 寬時左右兩框仍並排縮小，文字約 5 px | compare 改成窄螢幕上下堆疊（建議改為兩個獨立 SVG 或 HTML 卡片放在 CSS grid，720 px 以下單欄）；其他模板也檢查 390 px 下文字 ≥ 11 px | `js/core/fig.js`、`css/learn.css` |
| 2 | **compare 被拿來做「A 與 B 比較」卻顯示 ✓/✕**：維運「蒸發器 vs 冷凝器 Approach」兩者都不是錯的，卻一綠一紅打勾打叉，會誤導 | compare 加中性模式（例如 `ok:null` → 灰框、無 ✓/✕）；✓/✕ 只用在「正確做法 vs 錯誤做法」；修正 chiller 該處 | `js/core/fig.js`、`js/eng/chiller.js` |
| 3 | **數字卡混入「數量」**：「7 大跳機」「5 週期」「8 步驟」不是要記的工程數值，稀釋記憶點 | 數字卡只放工程數值（溫度、流量、壓力、比例、時間、係數）；這 3 張改成重點卡或刪除，數字卡仍需 ≥ 6 | `js/eng/chiller.js`、規範 §4.1 |
| 4 | **數字卡缺來源、部分說法不精確** | 每張數字卡 `<small>` 結尾加來源標籤（規範名／`經驗值`／`依型錄`／`依案場`），check.js 沒有就 ⚠。另修：①「10 %/min VPF 流量變化上限」原文是「各廠不同」，要標 `依型錄` 並寫「常見值」；②「≤ 設計壓／管路試壓上限」語意不對，應為「主機承壓不得超過其設計工作壓力；管路試壓壓力較高時主機須隔離」，並刪除意義不明的「嚴禁超壓水箱」 | `js/eng/chiller.js`、`tools/check.js` |
| 5 | **口訣／類比只有 1 個**（規範要求 ≥ 2），check.js 也沒檢查 | chiller 補 1 個；check.js 已改版章 `call memo` < 2 → ⚠ | `js/eng/chiller.js`、`tools/check.js` |

修完執行 `node tools/build.js`、`node tools/check.js chiller`、`node tools/shot.js <暫存資料夾> chiller/design chiller/ops chiller/design@390`，確認手機版圖可讀後 commit `V4 Phase 1b: 樣板修正（compare 手機堆疊與中性模式、數字卡來源）`，然後**直接進 Phase 2**（不用再等使用者確認）。


## 10. 進度

| Phase | 狀態 | commit | 備註 |
|:--|:--|:--|:--|
| 1 | ✅ 完成 | e52438d | 元件、HV.fig、check、chiller 樣板 |
| 1b | ✅ 完成 | f66950b | §9b 五項修正 |
| 2 | ✅ 完成 | 6d446d6 | 冷源／水系統 12 章 |
| 3 | ✅ 完成（Claude Code 接手收尾） | 見 git log「V4 Phase 3」 | 液冷／空側 12 章；見 §10b |
| 4 | ✅ 完成 | V4 Phase 4 | ffu/amc/exhaust/scrubber/pressure/read/flowsub/flowcon/flowtab/flowcx/flowcert/flowhand 共 12 章，全站 0 錯誤 0 提醒 |
| 5 | ❌ 取消（使用者 2026-12-09 決定：不做每日複習、重點卡與 hv-srs；§5 保留僅供參考） | | |
| 6 | ✅ 已發布（1796796418-9a5c：V4 Phase 1–4；1796800875-f247：V3 題庫 37 章、取消考試模式）；Haiku 全文審閱完成 | | V4 改版結束 |

## 10b. Phase 3 接手紀錄與規則調整（2026-12-09，Claude Code）

AGV 寫完 Phase 3 初稿後額度用盡，由 Claude Code 收尾：

- 修 `js/eng/crah.js` design 分頁結尾多一個反引號（整頁語法錯誤）。
- 子代理為壓低「首屏字數比」，把 **56 張踩雷卡／翻卡收進 details**，違反設計目的 → 已用程式全部移回首屏。
- **`tools/check.js` 規則調整（Phase 4 照新規則做）**：
  1. 首屏字數比只算一般敘述：`ul.chk` 與記憶元件（gist、keys、num、trap、recall、call memo、recap、src）不計入。
  2. `trap`／`recall` 放進 details → ⚠。
  3. 數字卡的數值必須是工程數值（含數字、頻率、≤／∝ 等）；「7 大跳機」「5 步驟」這類數量、「背面充氬」這類非數值 → ⚠。已刪除既有 10 張此類卡片（各章數字卡仍 ≥ 6）。
- **`HV.fig.flow` 手機版**：4 步以上的橫式流程圖另附窄版直式圖，≤ 720 px 自動切換（原本 6 步橫式圖在 390 px 寬時字約 5 px）。
- 結果：全站 `node tools/check.js` 0 錯誤、0 提醒。
- 未處理（給 Phase 6 審閱）：tcs 出處提到「OCP UQD」（組織／規格名，非廠牌，暫保留）；containment 的 RCI／RTI 基準出自 Herrlin 文獻，未標頁碼。
