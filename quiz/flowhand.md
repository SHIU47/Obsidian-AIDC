---
title: 交機與維運文件
---

## [原理] 依 ASHRAE Guideline 0 與 Guideline 4，除了單機設備原廠手冊（IOM）外，針對整個系統的跨設備啟停序控、設計意圖（OPR/BOD）與緊急操作應編製哪一份核心文件？
level: 1
- [ ] 施工日誌（Daily Construction Log）
- [x] 系統操作手冊（Systems Manual）
- [ ] 工程估價單（BOQ）
- [ ] 混凝土抗壓養護報告
> **正解 B**：Systems Manual 整合設計意圖（OPR/BOD）、跨系統控制邏輯（SOO）、系統單線圖與正常／緊急應變程序，是維運團隊跨系統調度與搶修的關鍵依據。
> 施工日誌、估價單與混凝土報告皆非系統操作維護知識庫（A、C、D 錯）。
> 出處：ASHRAE Guideline 0；ASHRAE Guideline 4。

## [原理] 關於竣工圖（As-Built / Record Drawings）的編製原則，下列何者正確？
level: 1
- [ ] 直接把原設計圖的圖框文字改成「竣工圖」即可交差
- [x] 必須彙整施工期間所有的設計變更（RFI/DCN）與現場紅線圖（Red-line），真實反映現場最終管路、閥位與設備配置
- [ ] 只需要交付掃描成圖片格式的不可編輯 PDF，不需交付可編輯檔案
- [ ] 隱蔽在天花板或管道間內的關斷閥門不需標示在竣工圖上
> **正解 B**：竣工圖的核心價值在於「與現場 100% 一致」，尤其是隱蔽區管路高程、檢修門位置與關斷閥編號，並應交付 DWG/RVT/IFC 等可編輯檔與可搜尋 PDF 供日後改建與緊急隔離使用。
> A、C、D 皆為實務上常見的爛尾交機唬弄手法。
> 出處：ASHRAE Guideline 4；NBIMS-US（COBie）。

## [原理] 下圖為設備與系統交機移交的四階段生命週期流程圖。圖中「階段 1（竣工前預審）」要求承包商於實質完工前 30–60 天提出文件目錄與初稿，其最主要目的為何？
level: 2
```svg
<svg viewBox="0 0 640 170" role="img" aria-label="交機移交四階段生命週期流程圖">
  <rect x="0" y="0" width="640" height="170" fill="var(--bg)"/>
  <rect x="18" y="42" width="132" height="68" rx="8" fill="var(--panel)" stroke="var(--brand)" stroke-width="2.2"/>
  <text x="84" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">1. 竣工前預審</text>
  <text x="84" y="90" text-anchor="middle" font-size="12" fill="var(--mute)">完工前 30–60 天</text>
  <line x1="150" y1="76" x2="174" y2="76" stroke="var(--mute)" stroke-width="2"/>

  <rect x="174" y="42" width="132" height="68" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="240" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">2. 實質完工</text>
  <text x="240" y="90" text-anchor="middle" font-size="12" fill="var(--mute)">Critical 缺失清零</text>
  <line x1="306" y1="76" x2="330" y2="76" stroke="var(--mute)" stroke-width="2"/>

  <rect x="330" y="42" width="132" height="68" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="396" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">3. 試車與移交</text>
  <text x="396" y="90" text-anchor="middle" font-size="12" fill="var(--mute)">Cx / 訓練 / 簽 TOC</text>
  <line x1="462" y1="76" x2="486" y2="76" stroke="var(--mute)" stroke-width="2"/>

  <rect x="486" y="42" width="136" height="68" rx="8" fill="var(--panel)" stroke="var(--warn)" stroke-width="2"/>
  <text x="554" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">4. 保固與維運</text>
  <text x="554" y="90" text-anchor="middle" font-size="12" fill="var(--mute)">CMMS / 期滿總檢</text>

  <text x="320" y="144" text-anchor="middle" font-size="12" fill="var(--mute)">原則：無文件不驗收、無訓練不接管、無簽認不起算保固</text>
</svg>
```
- [ ] 為了讓監造人員提前於完工前兩個月核發全部工程尾款
- [x] 預留充足時間進行格式與缺漏審查修正，避免完工當天一次補件延誤正式移交與保固起算
- [ ] 讓承包商在完工前 60 天即可停止更新現場紅線圖
- [ ] 作為取代 L4/L5 現場試車報告的替代文件
> **正解 B**：實務上最常因完工當天交出一箱散裝缺漏文件而卡關。提前在實質完工前 30–60 天預審目錄與初稿，才能在移交前完成補正。
> 預審不代表提前放行尾款（A 錯）；施工變更持續至完工前皆須更新紅線圖（C 錯）；文件預審不能取代 L4/L5 試車（D 錯）。
> 出處：本系統交機移交四階段生命週期。

## [原理] 為何合約中強制要求「竣工圖、O&M 手冊封面、設備清冊與 BMS 點表」四處的設備資產編號（Asset ID）必須 100% 一致？
level: 1
- [ ] 僅為了讓紙本報告的封面排版看起來比較整齊
- [x] 確保現場掛牌、緊急搶修對圖、BMS 警報判讀與 CMMS 資產履歷匯入無縫對接，避免名稱錯亂誤操作
- [ ] 為了減少設備原廠銘牌上的中文字數
- [ ] 因為檔案總管不允許資料夾內出現不同的編號格式
> **正解 B**：若設備編號各自編碼，值班人員看到 BMS 警報時將無法對應竣工圖與現場閥門，且移交後匯入 CMMS 需耗費大量人工對表。
> A、C、D 皆非四方編碼一致的核心工程目的。
> 出處：NBIMS-US（COBie）；本系統交機文件合約防呆四鐵律。

## [設計] 設計與招標階段訂定設備「保固起算日」與保固涵蓋範圍條款時，對業主最有利且合理的約定方式為？
level: 2
- [ ] 自設備運抵工地現場卸貨日起算，且保固僅含零件不含工資
- [x] 自全系統整合測試（L5）合格並簽發正式移交證書（TOC）日起算，且涵蓋零件、工資、差旅與冷媒補充
- [ ] 自施工廠商向設備原廠下訂採購單日起算
- [ ] 自設計圖說核准發包日起算
> **正解 B**：大型專案從設備進場到正式營運常耗時數月甚至逾年，若自到貨日起算，上線不久保固即過期；且應明訂涵蓋零件、工資、差旅與冷媒，避免原廠只保零件卻收取高額到場工資。
> A、C、D 皆會嚴重損害業主保固權益。
> 出處：ASHRAE Guideline 0；本系統交機保固條款設計。

## [設計] 計算題：某機房共安裝 40 台同規格水泵，合約規定關鍵備品「機械軸封」須按總安裝台數的 10%（無條件進位）提供，且至少 2 組。承包商應點交幾組機械軸封備品？
level: 2
answer: 4 ± 0 組
> **正解**：依合約計算：40 台 × 10% = 4 組（無條件進位仍為 4 組，且已大於最低 2 組要求），故承包商應點交 **4 組**機械軸封備品。
> 出處：本系統交機備品清冊設計（長交期關鍵核心件 5–10%）。

## [設計] 合約規格書中只寫「附兩年份備品」有何重大漏洞，設計階段應如何精準定義？
level: 2
- [ ] 沒有任何漏洞，廠商自然會自動附上所有昂貴核心備品
- [x] 模糊寫法會讓廠商只交廉價濾網充數；應明確切分「消耗性備品（1–2 年用量、效期 ≥ 80%）」與「長交期關鍵核心件（依台數 5–10%）」
- [ ] 應改為只要求附送「兩年份空壓機潤滑油」即可
- [ ] 應要求所有備品皆在保固期滿當天再一次進場點交
> **正解 B**：未切分耗材與長交期核心件（如機械軸封、VFD 主板、PLC 模組、專用工具與通訊線），將導致單點故障時因無關鍵備品而長期停機；另耗材須規定交機時剩餘效期 ≥ 80% 以防交付即過期庫存品。
> A、C、D 均無法保障系統備援維修能力。
> 出處：本系統關鍵備品分類設計；機電工程採購實務。

## [送審] 業主審查承包商提送的交機「O&M 操作維護手冊」與「Systems Manual」時，下列哪些情形應退回補正？（複選）
level: 3
- [x] O&M 直接塞入原廠包含 10 種機型的英文總型錄，未刪除無關頁次或標示本案實際型號與選配
- [x] 交機電子檔為無法搜尋文字的純掃描圖片 PDF，且缺少書籤與超連結總目錄
- [x] Systems Manual 缺少繁體中文「停電復電、漏水隔離、跳機切換、冷媒/化學洩漏」四大緊急應變 SOP
- [ ] 保養週期表依日/週/月/季/年條列原廠料號與潤滑油脂牌號
- [x] 控制軟體僅交付編譯後之執行檔，未交付 PLC/DDC 原始程式與管理員密碼清冊
> **正解 A、B、C、E**：夾雜多餘型號易誤判保養零件（A 應退）；無 OCR 書籤違反電子檔交付門檻（B 應退）；缺繁中四大緊急 SOP 無法張貼機房應變（C 應退）；未交 PLC/DDC 原始碼將導致日後被原包商綁架（E 應退）。
> 條列完整保養週期與料號屬於合格標準項目（D 正確）。
> 出處：ASHRAE Guideline 4；本系統 O&M 手冊與交機審查對照。

## [送審] 審查交機文件時，業主方快速抽查文件真實性與一致性（防止廠商複製貼上假文件）的最有效作法是？
level: 2
- [ ] 只檢查整套交機文件列印出來是否超過 500 頁
- [x] 隨機抽查核心設備，比對「設備清冊序號」、「現場銘牌照片」、「O&M 手冊型號」與「L3/L4 Cx 報告序號」四方是否 100% 吻合
- [ ] 只檢查資料夾封面裝訂顏色是否符合公司標準色
- [ ] 要求廠商將所有設備出廠年份改為同一天
> **正解 B**：四方交叉比對（清冊、現場銘牌、O&M、Cx 報告）並核對最終設定值表是否已回寫試車調機值，能迅速揪出未依現場更新或拿別案複製貼上的假文件。
> A、C、D 皆無法驗證文件真實性。
> 出處：本系統四方一致性抽查實務。

## [送審] 業主審查竣工圖（As-Built）時，採「現場紅線圖抽驗法」隨機抽查機房 10 顆閥門與 5 處隱蔽管線。下圖為某次現場抽驗比對紀錄，請問業主應做出何種審查判定？
level: 3
```svg
<svg viewBox="0 0 620 220" role="img" aria-label="業主方竣工圖現場紅線圖抽驗結果比對示意圖">
  <rect x="0" y="0" width="620" height="220" fill="var(--bg)"/>
  <text x="310" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">竣工圖現場抽驗紀錄（共抽 10 閥門 ＋ 5 隱蔽管線）</text>
  <!-- 表頭 -->
  <rect x="24" y="44" width="572" height="32" fill="var(--panel)" stroke="var(--line)"/>
  <text x="115" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">抽驗項目</text>
  <text x="275" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">竣工圖標示</text>
  <text x="440" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">現場實地比對</text>
  <text x="550" y="65" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">結果</text>
  <!-- 列1 -->
  <rect x="24" y="76" width="572" height="34" fill="none" stroke="var(--line)"/>
  <text x="115" y="98" text-anchor="middle" font-size="12" fill="var(--ink)">閥門 #1–#7</text>
  <text x="275" y="98" text-anchor="middle" font-size="12" fill="var(--mute)">位置、閥號與 NO/NC</text>
  <text x="440" y="98" text-anchor="middle" font-size="12" fill="var(--ok)">現場與圖面吻合</text>
  <text x="550" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">合格</text>
  <!-- 列2 -->
  <rect x="24" y="110" width="572" height="34" fill="none" stroke="var(--line)"/>
  <text x="115" y="132" text-anchor="middle" font-size="12" fill="var(--ink)">閥門 #8–#10</text>
  <text x="275" y="132" text-anchor="middle" font-size="12" fill="var(--mute)">B1 冰水幹管 3 處蝶閥</text>
  <text x="440" y="132" text-anchor="middle" font-size="12" fill="var(--hot)">現場改為球閥且缺 1 顆</text>
  <text x="550" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">不符</text>
  <!-- 列3 -->
  <rect x="24" y="144" width="572" height="34" fill="none" stroke="var(--line)"/>
  <text x="115" y="166" text-anchor="middle" font-size="12" fill="var(--ink)">隱蔽管線 #1–#5</text>
  <text x="275" y="166" text-anchor="middle" font-size="12" fill="var(--mute)">高程與檢修口位置</text>
  <text x="440" y="166" text-anchor="middle" font-size="12" fill="var(--hot)">2 處天花板高程與位置錯</text>
  <text x="550" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">不符</text>
  <text x="310" y="204" text-anchor="middle" font-size="12" fill="var(--mute)">實務抽驗容許門檻：錯誤超過 1–2 處即代表未真實更新</text>
</svg>
```
- [ ] 僅要求承包商手寫塗改該 5 處不符項目即可通過竣工圖審查
- [x] 錯誤共 5 處已遠超過 1–2 處容許門檻，應整套退回要求全面複核現場後重繪竣工圖
- [ ] 只要 7 顆閥門合格（達 70%）即可核可竣工圖
- [ ] 改以設備銘牌照片取代全套竣工圖
> **正解 B**：實務上抽驗 10 閥門與 5 處隱蔽管線時，若找不到、閥型不符或編號錯誤超過 1–2 處，代表該套竣工圖未依紅線圖真實更新，隱藏大量錯誤風險，應整套退回全面複核重繪。
> 僅局部塗改或以 70% 放水會使維運團隊日後在緊急漏水時找不到正確隔離閥（A、C 錯）；銘牌照片無法取代管路路由圖（D 錯）。
> 出處：本系統業主方竣工圖現場紅線圖抽驗方法。

## [施工] 施工期間落實「現場紅線圖（Red-line Drawings）」與「隱蔽工程拍照」管理的最主要目的為何？
level: 1
- [ ] 為了裝飾工務所會議室牆面與增加施工照片數量
- [x] 在施工當下與封板前即時記錄管線高程、改道與閥門增減，作為日後編製準確竣工圖的依據
- [ ] 用於取代正式的結構計算書與消防審查圖說
- [ ] 為了減少施工人員配戴安全帽的稽核次數
> **正解 B**：現場變更若未當週標註紅線圖並於封板前拍照留證，完工後天花板與管溝封閉即無從追查；實務上應將「隱蔽照片＋紅線圖更新」列為月度估驗請款附件。
> A、C、D 皆非過程文件管理之工程目的。
> 出處：本系統施工期間交機文件同步累積機制。

## [施工] 實質完工查驗 Hold Point 前，施工現場必須完成的實體標示與盤點項目包含下列哪些？（複選）
level: 3
- [x] 所有主設備固定永久性金屬或耐候銘牌（標示 Asset ID、服務區域與電源盤號）
- [x] 耐蝕閥門吊牌（Valve Tag）標示閥號、NO/NC 狀態，天花板內閥門於下方牆面或 T-bar 貼設位置指示標貼
- [x] 資料中心核心共管上「帶載運轉期間禁止關閉」之閥門，以紅色標籤或鎖固標示「帶載禁關」
- [ ] 將備品清冊內的消耗性濾網直接拆封丟棄於高架地板下方節省庫房空間
- [x] Cx 簽認當下導出最新 PLC/DDC 控制程式備份並交付業主代表
> **正解 A、B、C、E**：實質完工前須完成永久銘牌（A 對）、不鏽鋼閥牌與隱蔽指示貼紙（B 對）、帶載禁關紅標籤（C 對），並於 Cx 簽認當下備份最新程式（E 對），否則無法現場點交與實機訓練。
> 消耗性濾網須依合約數量點交並離地架高防潮入庫，不可拆封丟棄（D 錯）。
> 出處：本系統設備銘牌、閥門吊牌與現場盤點實務。

## [施工] 核心電子備品（如 PLC 模組、變頻器主板）與機械軸封進場點交盤點時，下列哪一項儲放與核對做法最為正確？
level: 2
- [ ] 直接照合約舊料號進貨後堆放於工地走廊淋雨處，不需核對現場銘牌
- [x] 依現場設備實際銘牌序號向原廠核對相容料號；電子備品維持防靜電袋存於溫濕度受控乾燥庫房，機械軸封直立防震存放
- [ ] 為了方便盤點，先將所有 PLC 主板拆出防靜電袋並通電測試一週後裸露疊放
- [ ] 將所有藥劑與電子備品混放於高溫鍋爐房內
> **正解 B**：施工期間設備可能改版換料號，必須依「現場銘牌序號」核對相容料號；電子備品須維持防靜電袋密封並存於乾燥溫濕受控庫房，機械軸封須直立防震妥善存放，並貼業主條碼入帳。
> A、C、D 皆會造成備品受潮、靜電損毀或料號不相容。
> 出處：本系統關鍵備品進場盤點與儲放管理。

# 題組：某資料中心實質完工與移交驗收（以下 4 題共用此情境）
某資料中心完成 L1–L5 試車與維運團隊實作考核，進入實質完工查驗與正式移交（Handover）階段。業主與 CxA 依下圖「缺失清單（Punch List）三級控管機制」審查剩餘缺失與交機文件齊備度，並評估部分區域先行帶載的風險。
```svg
<svg viewBox="0 0 620 190" role="img" aria-label="交機缺失清單三級控管與移交判定示意圖">
  <rect x="0" y="0" width="620" height="190" fill="var(--bg)"/>
  <rect x="20" y="24" width="180" height="142" rx="8" fill="var(--panel)" stroke="var(--hot)" stroke-width="2.2"/>
  <text x="110" y="52" text-anchor="middle" font-size="14" font-weight="700" fill="var(--hot)">Critical（關鍵）</text>
  <text x="110" y="78" text-anchor="middle" font-size="12" fill="var(--ink)">影響安全 / 無法運轉</text>
  <text x="110" y="98" text-anchor="middle" font-size="12" fill="var(--ink)">核心文件 / 性能不達標</text>
  <text x="110" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">移交前須 100% 清零</text>
  <text x="110" y="150" text-anchor="middle" font-size="12" fill="var(--mute)">未清零絕不簽 TOC</text>

  <rect x="220" y="24" width="180" height="142" rx="8" fill="var(--panel)" stroke="var(--warn)" stroke-width="2"/>
  <text x="310" y="52" text-anchor="middle" font-size="14" font-weight="700" fill="var(--warn)">Major（重要）</text>
  <text x="310" y="78" text-anchor="middle" font-size="12" fill="var(--ink)">影響備援切換或監控</text>
  <text x="310" y="98" text-anchor="middle" font-size="12" fill="var(--ink)">原則移交前完成</text>
  <text x="310" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn)">特准延後須扣保留款</text>
  <text x="310" y="150" text-anchor="middle" font-size="12" fill="var(--mute)">扣 1.5–2 倍重置成本</text>

  <rect x="420" y="24" width="180" height="142" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="510" y="52" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ok)">Minor（一般）</text>
  <text x="510" y="78" text-anchor="middle" font-size="12" fill="var(--ink)">不影響安全與性能</text>
  <text x="510" y="98" text-anchor="middle" font-size="12" fill="var(--ink)">如油漆補漆、標籤歪斜</text>
  <text x="510" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">限期 14–30 天改善</text>
  <text x="510" y="150" text-anchor="middle" font-size="12" fill="var(--mute)">扣留對應尾款至複驗</text>
</svg>
```

## [試車] 依上圖 Punch List 三級控管機制，若驗收當天現場已無 Critical 缺失，但尚有 1 項「CDU 備援泵自動切換失敗」與 2 處「管路保溫標籤歪斜」，業主應如何判定？
level: 2
- [ ] 兩者皆屬外觀問題，無條件簽發 TOC 並退還全部保留款
- [x] 「備援切換失敗」屬 Major 缺失（原則移交前完成，特准延後須扣 1.5–2 倍保留款）；「標籤歪斜」屬 Minor 缺失（限期 14–30 天改善）
- [ ] 「備援切換失敗」屬 Minor 缺失，可忽略不計
- [ ] 因有標籤歪斜屬於 Critical 缺失，必須全廠拆除重做
> **正解 B**：備援自動切換失敗影響系統冗餘可靠性，屬於 Major 缺失，原則應於移交前改善；標籤歪斜不影響安全性能，列 Minor 缺失限期改善並扣尾款。
> A、C 低估備援切換風險；D 過度認定 Minor 缺失為 Critical。
> 出處：本系統 Punch List 三級控管與扣款實務。

## [試車] 計算題：該案交機文件檢核清單共計 25 項，目前已審查通過 22 項（且所有關鍵 Hold Point 項目皆已通過），請問目前文件齊備率為多少 %？
level: 2
answer: 88 ± 0.5 %
> **正解**：文件齊備率 = (已通過項數 / 總項數) × 100% = (22 / 25) × 100% = **88%**。尚餘 3 項非關鍵一般項可評估列為 Punch List 限期補件。
> 出處：本系統交機文件包互動檢核清單判定邏輯。

## [試車] 計算題：承上，實質完工移交時尚有 1 項 Major 缺失未改善（經業主特准延後），預估重置修繕費用為 8 萬元。若合約規定暫扣「預估修繕費 1.5 倍」作為保留款，業主應暫扣多少萬元？
level: 2
answer: 12 ± 0.1 萬元
> **正解**：暫扣保留款 = 預估修繕費用 × 合約倍數 = 8 萬元 × 1.5 = **12 萬元**，待承包商改善複驗合格關閉該缺失後再行請領。
> 出處：本系統 Major 缺失保留款扣留實務（1.5–2 倍重置成本）。

## [試車] 業主因業務時程壓力，在正式簽發 TOC 前先讓部分冷卻系統帶載（暫行運轉 / Beneficial Occupancy），下列哪一項作法最為正確？
level: 3
- [ ] 帶載後剩餘的所有 L4/L5 斷電測試一律免做，以免影響 IT 設備
- [x] 帶載前先完成無法於帶載後執行的關鍵斷電與備援測試，並書面約定操作權限、耗材保養、保固起算及延後測試台帳
- [ ] 帶載當天起保固即自動視為已期滿
- [ ] 由承包商繼續全權操作所有設備，業主維運人員不需先受訓考核
> **正解 B**：進入暫行運轉帶載後，全廠斷電與重大管路切換幾乎無法再排程；因此帶載前必須先完成關鍵斷電/備援測試，並以書面切分操作、保養、損壞舉證與保固起算，未測項目列入延後測試台帳。
> A、C、D 皆會造成極限韌性未驗證與後續責任推諉爭議。
> 出處：本系統暫行運轉（Beneficial Occupancy）責任切分與延後測試。

# /題組

## [維運] 正式移交後，業主維運團隊將交機文件與試車基準數據（如新機泵浦電流、換熱器 Approach）匯入 CMMS 系統的主要目的為何？
level: 1
- [ ] 方便用來計算建築物外觀玻璃總面積
- [x] 自動產生預防保養（PM）工單，並建立設備性能黃金基準（Baseline）供日後判斷結垢、磨損與效率衰退
- [ ] 用於向消防局申報年度消防安檢費用
- [ ] 作為總務部門採購辦公家具的數量依據
> **正解 B**：將清冊與保養週期匯入 CMMS 並封存 TAB 與 L4/L5 數據為黃金 Baseline，才能讓交機文件轉化為長期預防保養與性能衰退預警（如結垢、軸承劣化）的客觀比對依據。
> A、C、D 皆與 CMMS 及設備基準線無關。
> 出處：ASHRAE/ACCA Standard 180；本系統交機文件匯入 CMMS 實務。

## [維運] 計算題：某資料中心交機時點交 60 顆關鍵過濾器濾芯作為消耗性備品，其原廠出廠保存期限為 24 個月。依合約「交機時耗材剩餘效期須 ≥ 80%」之規定，該批濾芯在點交當天，距離過期至少還須剩餘多少個月？
level: 3
answer: 19.2 ± 0.2 個月
> **正解**：耗材最低剩餘有效期間 = 原廠保存期限 × 規定剩餘效期比例 = 24 個月 × 80% = **19.2 個月**，避免承包商交付即將過期的庫存品。
> 出處：本系統交機耗材剩餘效期規格（≥ 80%）。

## [維運] 關於保固期（DLP）內的維運管理與「保固期滿前總檢驗（End-of-Warranty Inspection）」，下列敘述何者錯誤？
level: 2
- [ ] 保固期間業主須依 O&M 手冊執行日常保養並於 CMMS 留存紀錄與耗材更換證明，以免產生保固爭議
- [ ] 同一設備或零件重複故障 ≥ 2 次時，應要求廠商提出書面根因分析（RCA）與永久改善對策
- [ ] 保固期滿前 1–2 個月應召集總檢驗，確認全年趨勢、性能對比 Baseline 與延後測試全數合格後始退還保固保留款
- [x] 保固期內只要設備發生異常，業主維運人員應立即自行拆解主機並大幅修改控制保護參數，無需通知原廠
> **正解 D**：保固期內非緊急狀況下擅自拆解設備或大幅修改核心保護參數，且未通知原廠會同與執行變更管理（MOC），極易導致原廠主張人為因素而拒絕保固（拒保）。
> A、B、C 均為保固期內與期滿前總檢驗之正確維運管理作法。
> 出處：ASHRAE Guideline 0；本系統保固期管理與 End-of-Warranty Inspection 實務。
