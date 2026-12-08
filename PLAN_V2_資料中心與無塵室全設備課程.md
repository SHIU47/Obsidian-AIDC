# V2 計畫：資料中心＋無塵室 全設備課程（原理 → 設計 → 施工 → 試車 → 維運）

> 狀態：使用者已確認（2026-12-07）：Q1 照清單、Q2 選 A（六分頁全寫）、Q3 可讀本機參考資料（機密不引用原文）。進度見 §8。
> 建立：2026-12-07（Claude Opus 5.5）。接手的 AI 先讀本檔、README.md、CLAUDE.md。

## 1. 目標
把本專案從「7 章空調原理互動教材」擴充成**資料中心與無塵室所有空調／液冷設備的完整工程資料庫**：
每一種設備都涵蓋 原理 → 設計選型 → 送審審查 → 施工安裝 → 測試試車 → 維運故障，
並且好查（全文搜尋、依階段篩選）、關係圖不亂（分層），最後發佈到 Claude 網頁版（雲端保存＋AI 即時問答）。

## 2. 現況檢查（2026-12-07）

| 項目 | 結果 |
|:--|:--|
| JS 語法（`node --check` 全部 js） | ✅ 通過 |
| 本機伺服器開啟、主控台、三分頁 | ✅ 正常（首頁、冰水機、測驗已截圖確認） |
| 已完成章節 | read、process、coil、mau、chiller、tower、pump（7 章、58 題），內容只到「原理＋操作」，**沒有施工／試車／送審** |
| 規劃中 | drycooler、adiabatic、hex、tank、watertreat、fwu、cdu（7 章，只有名稱） |
| ❌ 雙擊 index.html（file://） | 題庫用 `fetch` 讀 `quiz/*.md`，file:// 會被擋 → 測驗分頁無法用，違反「雙擊可用」原則 |
| ❌ 手機 390px | 內文、分頁列右側被裁切（橫向溢出），CLAUDE.md 檢查清單說要可用但實際沒過 |
| ❌ 關係圖 | 7 章＋24 觀念就已經文字重疊（見截圖）；擴到 40 章以上一定糊成一團 |
| ❌ 搜尋 | 只搜章節名稱與觀念名稱，搜不到內文 |
| ❌ 版本控制 | 不是 git repo |

## 3. 新的資訊架構（重點：好查、不亂）

### 3.1 三層分類（取代現在的 air / plant 兩組）
```
領域 domain：  dc 資料中心 ｜ cr 無塵室 ｜ common 共通
系統 system：  冷源 / 散熱 / 水系統 / 液冷 / 空氣側 / 潔淨與排氣 / 管路附件 / 控制 / 工程流程
設備 chapter： 冰水機、CDU、FFU …
```
- 側欄：領域 → 系統 → 設備（可收合）。
- 每章標 `domain:['dc','cr']`（共用設備兩邊都出現，不重複寫）。

### 3.2 每章固定六個分頁（同一套順序，查資料時知道去哪找）
| 分頁 | 內容 |
|:--|:--|
| 原理 | 現有的互動模擬、公式、性能曲線 |
| 設計選型 | 設計參數、選型計算、規格書重點、常見設計錯誤 |
| 送審審查 | 業主方審查清單：型錄/計算書/圖面要看什麼、常見缺漏 |
| 施工安裝 | 施工順序、基礎與避震、配管、檢查點（hold point）、常見施工缺失 |
| 測試試車 | 出廠測試 FAT、單機試車、TAB、L1–L5 commissioning 步驟、驗收標準與紀錄表 |
| 維運故障 | 保養週期、故障排查表、跳機原因 |
| ＋測驗、關聯 | 保留現有 |

內容沒寫的分頁顯示「尚未撰寫」，不隱藏，進度一目了然。

### 3.3 關係圖改成分層
- 預設只顯示**系統層**（約 9 個大節點）；點系統展開該系統的設備。
- 觀念節點預設關閉；篩選：領域（DC／無塵室）、系統。
- 每章「關聯」分頁只畫一跳鄰居（現在已是），加上「上游／下游」方向（例：冷卻水塔 → 冰水機 → CDU）。

### 3.4 全站搜尋
- 建置時（node 腳本）把所有章節分頁的文字抽成 `search_builtin.js`，搜尋結果直接跳到「章節＋分頁＋段落」。
- 可依階段篩選（例：只搜「測試試車」→ 查所有設備的試車注意事項）。
- 另做兩個橫向索引頁：**「全設備試車清單」**、**「全設備送審清單」**（從各章自動彙整）。

## 4. 章節清單（⚠ 待使用者增刪，§7-Q1）

**共通 common**
- 已有：read 空氣線圖、process 過程線、coil 盤管、chiller 冰水機、tower 冷卻水塔、pump 泵浦
- 新增：hex 板式熱交換器／自然冷卻、tank 蓄冷／緩衝水槽、watertreat 水處理、pressur 定壓補水／膨脹／脫氣、piping 管材閥件與保溫、vfd 變頻器與馬達、bms 控制（DDC/BMS/序控）

**資料中心 dc**
- drycooler 乾式冷卻器、adiabatic 絕熱冷卻器、fwu 風牆 FWU、crah CRAH/CRAC、inrow 列間空調、containment 冷熱通道封閉、cdu CDU、tcs 二次側液冷迴路（manifold、快接頭、冷板、PG25）、rdhx 背門熱交換器

**無塵室 cr**
- mau（已有）、ffu FFU 與 HEPA/ULPA、dcc 乾盤管、rcu 循環空調、pressure 壓差與氣流控制、exhaust 製程排氣（一般/酸/鹼/有機）、scrubber 洗滌塔與 VOC 處理、amc 化學濾網、pcw 製程冷卻水

**工程流程（橫向章節）**
- flow-submittal 送審流程、flow-construction 機電施工總流程（試壓、沖洗、保溫、界面）、flow-tab TAB 測試調整平衡、flow-cx Commissioning L1–L5、flow-crcert 無塵室驗證（ISO 14644）、flow-handover 交機與維運文件

合計約 **38 章**（現有 7 + 新增 31）。

## 5. 執行 Phase（每 Phase 一個 commit：`V2 Phase <N>: <說明>`）

| Phase | 內容 | 誰做 |
|:--|:--|:--|
| 0 | `git init`、本計畫入庫 | 我 |
| 1 | 架構改造：三層分類、六分頁框架、題庫改內嵌（node 腳本 `tools/build.js` 產生 `quiz_builtin.js`、`search_builtin.js`，md 仍是原始檔）→ 雙擊可用 | 我（主控，不分派） |
| 2 | UI 改版：版面、字級、表格、手機 390px 修正、分層關係圖、全站搜尋、章節模板（範本章：chiller 六分頁全部寫滿） | 我 |
| 3 | 內容擴充：既有 6 章補齊 設計/送審/施工/試車/維運 | 分 agent 平行（每 agent 1–2 章） |
| 4 | 新章節：DC 9 章 | 分 agent 平行 |
| 5 | 新章節：無塵室 9 章 | 分 agent 平行 |
| 6 | 共通＋工程流程 13 章、試車/送審彙整頁 | 分 agent 平行 |
| 7 | 全面檢查：語法、截圖（桌機＋390px）、題目計算驗證、交叉連結、出處檢查 | 我＋1 個檢查 agent |
| 8 | 發佈 Claude 網頁版（多檔上傳），加 AI 問答面板 | 我（**發佈前再問一次**） |

Phase 1、2 必須我自己先做完，定好模板與規則，agent 才能照同一格式平行寫，不會亂。

### agent 撰寫規則（寫進 CLAUDE.md）
- 一個 agent 只改自己的 `js/chapters/<id>.js`、`quiz/<id>.md`，不碰共用檔（避免衝突），新增觀念寫在回報裡由我合併。
- 數值必須附出處（ASHRAE、AHRI、CTI、ISO 14644、IEST、SEMI、原廠型錄…）；經驗值標「經驗值」；推測標「⚠ 推測」。不可編規範條號。
- 參考使用者本機資料夾（§7-Q3 同意後）：`Desktop\設備資訊`、`Desktop\高科場規範`、`Desktop\DSX 資料`。
- 完成後自查：`node --check`、`node tools/build.js`、計算題用 psychro.js 實算。

## 6. 驗證
- `node tools/check.js`：語法、每章六分頁存在、links/concepts id 都存在、題庫可解析、搜尋索引生成。
- Edge headless 截圖：每章桌機 1440 與手機 390 各一張（加 `--user-data-dir` 暫存資料夾）。
- file:// 雙擊實測。

## 7. 待使用者決定
- **Q1 章節清單**：§4 的 38 章是否要增刪？（例如是否要純水 UPW、CDA、廢水——這些不屬空調，建議先不做）
- **Q2 內容深度**：每章六分頁全寫（工作量大、品質高）／新章節先寫 原理＋施工＋試車，其餘後補？
- **Q3 參考資料**：可否讓 agent 讀 `設備資訊`、`高科場規範`、`DSX 資料`？⚠ 若內容會放上雲端，客戶/廠商機密（例如美光規範、NVIDIA BOD、竣工圖）不可直接引用原文，只寫一般性工程要點並註「依業主規範」。
- **Q4 雲端 AI 問答**：發佈到 Claude 網頁版後，頁面內嵌「問 Claude」面板（由 Claude 平台提供，用你的帳號額度）。發佈前我會再確認一次。

## 8. 進度（接手者從這裡看）

| Phase | 狀態 | commit |
|:--|:--|:--|
| 0 git init | ✅ | 111ea7c |
| 1 架構改造 | ✅ 題庫內嵌（雙擊可用）、系統分類、八分頁、搜尋、彙整頁、分層圖、tools/build·check·shot | 9e20e09 |
| 2 UI＋冰水機範本 | ✅ 冰水機六分頁全寫、15 題 | 3da4d12 |
| 3 既有 6 章補工程分頁 | ✅ read/process/tower/pump/coil/mau 六分頁全寫、各 14 題 | |
| 4 資料中心 9 章 | ✅ cdu/tcs/rdhx/drycooler/fwu/containment/inrow/adiabatic/crah 全寫、各 14 題 | |
| 5 無塵室 9 章 | ✅ mau（Phase 3）+ ffu/dcc/rcu/pressure/exhaust/scrubber/amc/pcw 全寫、各 14 題 | |
| 6 共通＋工程流程 13 章 | ✅ hex/tank/watertreat/pressur/piping/vfd/bms + flow* 6 章全寫、各 14 題 | |
| 7 全面檢查 | ✅ 37 章／84 JS 語法 0 誤、check.js 0 誤 0 提醒、機密／重複觀念 0 筆、桌機＋390px 截圖抽查完成 | |
| 7b 補強＋PG25 統一 | ✅ flowsub/flowcon/flowhand/tank/pump/process 補到每分頁 5–7 h3（14→15/16 題）；PG25 物性全站統一（CLAUDE.md §5）；新增 AI 問答面板 js/ask.js＋css/ask.css（僅雲端 sample 能力時顯示，本機隱藏） | |
| 8 發佈 Claude 網頁版 | ✅ 2026-12-08 發布（Haiku 全文審閱 8 組後修正，commit 314952a）；artifact slug a1ab5509-cf58-44ff-bc55-00f7aaca6d2c，宣告 sample 能力（AI 問答）；目前僅本人可見，分享由使用者在 claude.ai 設定。改版重發：publish_files 帶 slug＋base_version | 314952a |

### agent 分派（每組一個 agent；只改自己章節的三個檔）
- Phase 3：A1 tower+pump、A2 coil+mau、A3 read+process
- Phase 4：B1 cdu、B2 tcs、B3 rdhx+inrow、B4 fwu+crah、B5 containment、B6 drycooler+adiabatic
- Phase 5：C1 ffu、C2 dcc+rcu、C3 pressure、C4 exhaust、C5 scrubber+amc、C6 pcw
- Phase 6：D1 hex、D2 tank+pressur、D3 watertreat、D4 piping、D5 vfd+bms、D6 flowsub+flowhand、D7 flowcon、D8 flowtab、D9 flowcx、D10 flowcert

修正：§2 原寫「手機 390px 溢出」為誤判（headless 最小視窗寬度造成），真 390px 版面正常。
