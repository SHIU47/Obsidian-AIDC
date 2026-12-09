---
title: 泵浦與 NPSH
---

## [原理] 離心泵在管路系統中實際運轉的操作點是由下列何者決定？
level: 1
- [ ] 原廠型錄標示的最高效率點（BEP）
- [x] 泵浦 H-Q 性能曲線與管路系統曲線的交點
- [ ] 泵浦出口閥門全關時的關斷揚程點
- [ ] 馬達銘牌額定電流對應的轉速點
> **正解 B**：離心泵在管路中只能同時滿足泵浦供水能力（H-Q 曲線）與管路所需克服的阻力及高差（系統曲線），因此實際流量與揚程必然落在兩條曲線的交點。
> A 錯：BEP 是選型時希望操作點盡量靠近的理想目標，並非泵浦啟動後自動鎖定的點；C 錯：關斷揚程僅在流量為零（出口閥全關）時發生；D 錯：馬達銘牌僅為額定電氣限制，不決定系統水力平衡交點。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Centrifugal Pumps」。

## [原理] 某密閉式冰水系統（靜揚程 Hs = 0），泵浦在額定轉速 1,450 rpm（50 Hz）時流量為 180 m³/h、揚程 32 m、軸功率 19.6 kW。若以變頻器降頻至 40 Hz（80% 轉速）運轉且假設泵浦效率不變，理論軸功率約為多少 kW？
level: 2
answer: 10.0 ± 0.3 kW
> **正解 10.0 kW**：密閉迴路無靜揚程（Hs = 0），系統曲線通過原點，操作點沿相似拋物線移動，適用相似定律 `P ∝ N³`。
> 計算：`N₂ / N₁ = 40 / 50 = 0.8`，`P₂ = 19.6 × 0.8³ = 19.6 × 0.512 ≈ 10.04 kW`。常見錯誤為誤用二次方（`19.6 × 0.64 = 12.5 kW`）或一次方（`19.6 × 0.8 = 15.7 kW`）估算，忽略了流量與揚程同時隨轉速下降的乘積效應。
> 出處：ANSI/HI 1.4；ASHRAE Handbook—HVAC Systems and Equipment「Centrifugal Pumps」。

## [原理] 某 CDU 二次側迴路採用 PG25 丙二醇水溶液（40 °C 時比重 SG = 1.012），設計流量 160 m³/h、設計揚程 28 m，該操作點泵浦效率 η = 78%。試計算此操作點所需泵浦軸功率約為多少 kW？
level: 2
answer: 15.8 ± 0.3 kW
> **正解 15.8 kW**：軸功率公式為 `P [kW] = Q [m³/h] × H [m] × SG / (367 × η)`。
> 代入數值：`P = 160 × 28 × 1.012 / (367 × 0.78) = 4,533.76 / 286.26 ≈ 15.84 kW`。若忽略 PG25 比重直接以純水（SG = 1.0）計算，結果為 15.65 kW；在較高濃度或低溫高比重工況下，忽略比重與黏度修正將導致馬達選型餘裕不足。
> 出處：ASHRAE Handbook—Fundamentals（二元醇水溶液物性）；ANSI/HI 9.6.7。

## [原理] 關於系統存在靜揚程（例如開放式冷卻水塔）時，離心泵變頻降速與並聯運轉的水力特性，下列敘述哪些正確？（複選）
level: 3
- [x] 變頻降速時因須克服固定靜揚程，實際省電幅度小於轉速三次方（P ∝ N³）關係
- [x] 兩台同型泵浦並聯時，同揚程下流量相加，但因系統阻力隨 Q² 上升，總流量通常僅約單台的 1.6–1.8 倍
- [x] 當 VFD 頻率降至過低使關斷揚程低於系統靜揚程時，泵浦將無流量輸出且水在泵殼內循環升溫
- [ ] 管路系統曲線越陡峭，兩台泵浦並聯後的總流量增量越接近單台的 2 倍
- [ ] 只要使用變頻器，不論系統靜揚程大小，軸功率皆嚴格遵守 P ∝ N³ 關係
> **正解 A、B、C**：存在靜揚程時系統曲線不通過原點，降速後操作點效率與揚程比例偏離相似拋物線，故省電幅度小於三次方（A 正確、E 錯誤）；並聯運轉時系統曲線隨總流量平方上升，交點揚程提高使單台出力減少，總流量必小於 2 倍（B 正確）；D 錯：系統曲線越陡，揚程攀升越快，並聯流量增量反而越小。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Centrifugal Pumps」；經驗值。

## [設計] 依下圖泵浦 H-Q 性能曲線與管路系統曲線，此系統之設計操作點流量約為多少 m³/h？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="泵浦 H-Q 曲線與系統曲線交點圖">
  <rect x="0" y="0" width="560" height="320" fill="none"/>
  <line x1="70" y1="226" x2="500" y2="226" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="182" x2="500" y2="182" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="138" x2="500" y2="138" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="94" x2="500" y2="94" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="50" x2="500" y2="50" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="141.7" y1="50" x2="141.7" y2="270" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="213.3" y1="50" x2="213.3" y2="270" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="285" y1="50" x2="285" y2="270" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="356.7" y1="50" x2="356.7" y2="270" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="428.3" y1="50" x2="428.3" y2="270" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="500" y1="50" x2="500" y2="270" stroke="var(--grid2)" stroke-width="1"/>
  <path d="M70 50 V270 H500" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="70" y="290" text-anchor="middle" font-size="12" fill="var(--mute)">0</text>
  <text x="141.7" y="290" text-anchor="middle" font-size="12" fill="var(--mute)">40</text>
  <text x="213.3" y="290" text-anchor="middle" font-size="12" fill="var(--mute)">80</text>
  <text x="285" y="290" text-anchor="middle" font-size="12" fill="var(--mute)">120</text>
  <text x="356.7" y="290" text-anchor="middle" font-size="12" fill="var(--mute)">160</text>
  <text x="428.3" y="290" text-anchor="middle" font-size="12" fill="var(--mute)">200</text>
  <text x="500" y="290" text-anchor="middle" font-size="12" fill="var(--mute)">240</text>
  <text x="285" y="312" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">流量 Q (m³/h)</text>
  <text x="60" y="274" text-anchor="end" font-size="12" fill="var(--mute)">0</text>
  <text x="60" y="230" text-anchor="end" font-size="12" fill="var(--mute)">10</text>
  <text x="60" y="186" text-anchor="end" font-size="12" fill="var(--mute)">20</text>
  <text x="60" y="142" text-anchor="end" font-size="12" fill="var(--mute)">30</text>
  <text x="60" y="98" text-anchor="end" font-size="12" fill="var(--mute)">40</text>
  <text x="60" y="54" text-anchor="end" font-size="12" fill="var(--mute)">50</text>
  <text x="20" y="160" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" transform="rotate(-90 20 160)">揚程 H (m)</text>
  <path d="M70,76.4 L105.8,77.5 L141.7,80.8 L177.5,86.3 L213.3,94 L249.2,103.9 L285,116 L320.8,130.3 L356.7,146.8 L392.5,165.5 L428.3,186.4 L464.2,209.5 L500,234.8" fill="none" stroke="var(--cold)" stroke-width="3"/>
  <path d="M70,252.4 L105.8,250.8 L141.7,245.8 L177.5,237.6 L213.3,226 L249.2,211.2 L285,193 L320.8,171.6 L356.7,146.8 L392.5,118.8 L428.3,87.4" fill="none" stroke="var(--hot)" stroke-width="3"/>
  <circle cx="356.7" cy="146.8" r="5" fill="var(--brand)" stroke="var(--bg)" stroke-width="1.5"/>
  <line x1="356.7" y1="146.8" x2="356.7" y2="270" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <rect x="330" y="18" width="215" height="44" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <line x1="344" y1="33" x2="372" y2="33" stroke="var(--cold)" stroke-width="3"/><text x="380" y="37" font-size="12" fill="var(--ink)">泵浦 H-Q 曲線</text>
  <line x1="344" y1="51" x2="372" y2="51" stroke="var(--hot)" stroke-width="3"/><text x="380" y="55" font-size="12" fill="var(--ink)">系統阻力曲線</text>
</svg>
```
answer: 160 ± 5 m³/h
> **正解 160 m³/h**：泵浦操作點為藍色泵浦 H-Q 曲線與紅色系統曲線的交點。沿圖上交點垂直向下對齊橫軸格線，對應流量為 `160 m³/h`（此時操作點揚程為 `28 m`，系統靜揚程為 `4 m`）。
> 讀圖時切勿誤讀泵浦關斷點（Q = 0, H = 44 m）或系統曲線極限端點（Q = 200 m³/h）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Centrifugal Pumps」。

## [設計] 設計密閉式冰水系統時，定壓膨脹水箱的接管點應設於何處？
level: 1
- [ ] 冰水泵吐出口止回閥正後方
- [x] 冰水泵吸入口側（作為系統零壓參考點）
- [ ] 最高層末端盤管的回水集管處
- [ ] 冰水機蒸發器的冰水出口處
> **正解 B**：膨脹水箱接點在系統運轉時壓力幾乎固定（零壓變化點），接在泵浦吸入口側時，泵浦啟動瞬間只會將吐出側加壓，不會將吸入口拉成負壓，確保不發生氣蝕且全系統維持正壓。
> A 錯：若接在泵浦吐出口，泵浦運轉時會使吸入口壓力大幅下降，導致氣蝕與空氣滲入；C 錯：最高層僅需考量靜壓與自動排氣，非定壓點首選；D 錯：蒸發器出口為泵浦吸入前段或吐出後段視配置而定，未直接定義於泵吸入口將產生壓降風險。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Centrifugal Pumps」。

## [設計] 某資料中心冰水泵採兩台並聯設計（單台設計點 200 m³/h），若系統僅剩單台運轉（另一台故障隔離），操作點將沿系統曲線右移至 265 m³/h（達 BEP 流量的 122%）。為避免單台運轉時跳機或嚴重氣蝕，設計階段應採行何種做法？
level: 3
- [ ] 依並聯單台設計點 200 m³/h 的軸功率選配剛好相等的馬達，不需另留裕度
- [x] 檢核單台 run-out 運轉點是否在容許運轉區間（AOR）內，且馬達額定功率須滿足全曲線不過載（non-overloading）並檢核該點 NPSHr
- [ ] 選用關斷點至大流量區極為平坦的 H-Q 曲線，以穩定並聯水壓
- [ ] 直接縮小單台泵浦吐出側管徑，利用局部壓損強迫限制最大流量
> **正解 B**：並聯泵在單台運轉時阻力降低，流量會向右滑至較大流量區（run-out），此時軸功率與 NPSHr 皆顯著上升；設計階段必須檢核單台最大運轉點仍在 AOR 內、NPSHa 充足，且馬達須達全曲線不過載。
> A 錯：僅依設計點選馬達在單台右偏時極易過電流跳機；C 錯：平坦型曲線在並聯時極易搶水不均，且單台切換時流量暴衝更嚴重；D 錯：刻意縮管增加壓損會浪費全時運轉泵浦能耗。
> 出處：ANSI/HI 9.6.3（Operating Region）；ANSI/HI 9.6.1。

# 題組：某廠區冷卻水泵 NPSH 與並聯運轉檢核
某資料中心採用開放式冷卻水塔搭配 N+1（兩用一備）離心式冷卻水泵。單台額定流量 240 m³/h、揚程 28 m，兩台並聯總設計流量 480 m³/h；當僅單台運轉且系統阻力最低（run-out）時流量達 310 m³/h，原廠曲線對應 `NPSHr = 4.8 m`。案場位於海平面（`Patm = 101.325 kPa`），冷卻水最高回水溫度 37 °C（飽和蒸氣壓 `Pv = 6.28 kPa`、密度 `ρ = 993 kg/m³`、`g = 9.81 m/s²`）。水塔集水盆最低操作水位高於泵浦葉輪中心線 `Hs = 1.6 m`，吸入管路含 Y 型過濾器潔淨時總損失 `hf = 1.4 m`，半堵塞時 `hf` 增至 `4.2 m`。

```svg
<svg viewBox="0 0 580 250" role="img" aria-label="開放式冷卻水塔與冷卻水泵吸入高程示意圖">
  <rect x="0" y="0" width="580" height="250" fill="none"/>
  <!-- 冷卻水塔集水盆 -->
  <rect x="36" y="34" width="170" height="86" rx="4" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <path d="M38 78 Q80 73 120 78 T204 78 L204 118 L38 118 Z" fill="var(--cold)" opacity="0.22"/>
  <line x1="38" y1="78" x2="204" y2="78" stroke="var(--cold)" stroke-width="2"/>
  <text x="121" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">開放式冷卻水塔</text>
  <text x="121" y="102" text-anchor="middle" font-size="12" fill="var(--cold)">最低操作水位 (Patm)</text>
  <!-- 吸入管路 -->
  <path d="M120 120 V184 H410" fill="none" stroke="var(--cold)" stroke-width="4.5"/>
  <!-- Y型過濾器 -->
  <rect x="225" y="168" width="76" height="32" rx="5" fill="var(--panel)" stroke="var(--warn)" stroke-width="2"/>
  <text x="263" y="188" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">Y型過濾器</text>
  <!-- 泵浦本體 -->
  <rect x="410" y="154" width="90" height="60" rx="8" fill="var(--panel)" stroke="var(--brand)" stroke-width="2.2"/>
  <text x="455" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">冷卻水泵</text>
  <text x="455" y="200" text-anchor="middle" font-size="12" fill="var(--mute)">N+1 並聯</text>
  <!-- 葉輪中心線與高度差 Hs -->
  <line x1="340" y1="184" x2="520" y2="184" stroke="var(--mute)" stroke-width="1.4" stroke-dasharray="5 4"/>
  <line x1="208" y1="78" x2="368" y2="78" stroke="var(--mute)" stroke-width="1.4" stroke-dasharray="5 4"/>
  <line x1="354" y1="78" x2="354" y2="184" stroke="var(--ok)" stroke-width="2"/>
  <text x="344" y="135" text-anchor="end" font-size="12" font-weight="700" fill="var(--ok)">Hs = 1.6 m</text>
  <text x="263" y="224" text-anchor="middle" font-size="12" fill="var(--mute)">吸入管損失 hf（潔淨 / 半堵塞）</text>
</svg>
```

## [設計] 依上述情境，在過濾器半堵塞（hf = 4.2 m）且最高水溫 37 °C 的最不利條件下，泵浦可用的有效氣蝕餘裕（NPSHa）約為多少 m？
level: 2
answer: 7.2 ± 0.2 m
> **正解 7.2 m**：有效氣蝕餘裕公式為 `NPSHa = (Patm − Pv) / (ρ × g) + Hs − hf`。
> 代入最不利條件：大氣壓頭 `101.325 × 1,000 / (993 × 9.81) ≈ 10.40 m`；蒸氣壓頭 `6.28 × 1,000 / (993 × 9.81) ≈ 0.64 m`；故 `NPSHa = 10.40 − 0.64 + 1.6 − 4.2 = 7.16 m ≈ 7.2 m`。若誤用潔淨損失 1.4 m 計算會得出 9.96 m，將高估過濾器髒污後的氣蝕安全餘裕。
> 出處：ANSI/HI 9.6.1；ASHRAE Handbook—HVAC Systems and Equipment。

## [送審] 承上題情境，業主方審查廠商檢附之 NPSHa 計算書時，下列哪一項內容應立即退回要求補正？
level: 3
- [x] 計算書以冷卻水供水溫度 32 °C 與水塔正常操作水位計算，且 NPSHr 取並聯設計點 240 m³/h 之數值
- [ ] 計算書採 ANSI/HI 9.6.1 餘裕概念，要求 `NPSHa ≥ max(NPSHr + 0.6 m, 1.2 × NPSHr)`
- [ ] 計算書明列海平面大氣壓 101.325 kPa 並扣除 37 °C 飽和蒸氣壓頭
- [ ] 並聯泵浦選用同型號同葉輪，且 H-Q 曲線自關斷點向右連續下降無駝峰
> **正解 A**：審查 NPSHa 計算書必須檢查是否採用「最不利條件」：①最高水溫（37 °C 回水而非 32 °C 供水）、②最低操作水位（非正常或溢流水位）、③單台 run-out 最大流量 310 m³/h 之 NPSHr（非設計流量 240 m³/h）。三項皆取偏樂觀值將嚴重低估氣蝕風險，應退回補正。
> B、C、D 皆符合送審審查基準與 ANSI/HI 規範要求。
> 出處：ANSI/HI 9.6.1；業主方送審審查實務。

## [試車] 該冷卻水泵進行 L4 並聯運轉測試時，兩台泵同以 50 Hz 啟動，實測總流量僅達設計值（480 m³/h）的約 55%，且其中一台泵浦吐出側止回閥無水流聲、運轉電流明顯低於另一台。最可能的原因與排查方向為何？
level: 2
- [x] 該低電流泵浦的出口止回閥卡住未開，或馬達三相接反導致反轉，應停機檢查止回閥閥瓣與馬達相序
- [ ] 兩台同型泵並聯總流量本來就只有單台的 1.1 倍，屬正常水力現象
- [ ] 開放式水塔集水盆水位過高導致兩台泵互相搶水
- [ ] 應將該低電流泵浦的 VFD 頻率提高至 65 Hz 以強制推開止回閥
> **正解 A**：並聯運轉時其中一台有電流但無水流聲且電流偏低（近空轉或無負載出力），典型原因為出口止回閥卡死未開、關斷閥未全開，或換線後馬達反轉造成揚程遠低於另一台而被系統壓制逆流。
> B 錯：同型泵並聯總流量通常可達單台 1.6–1.8 倍（本例 55% 約僅略高於單台 240 m³/h，明顯異常）；C 錯：水位高只會增加 NPSHa，不會造成單台無流量；D 錯：未排查機械卡阻或反轉即超頻運轉極易損壞設備。
> 出處：ANSI/HI 1.4；ASHRAE Guideline 0；現場試車實務。

# /題組

## [送審] 業主方審查冰水泵送審文件時，發現該迴路介質為 PG25 乙二醇溶液，但廠商僅檢附純水（SG = 1.0）性能曲線，且所選馬達額定功率僅比純水設計點軸功率高 4%。下列業主審查意見何者最為恰當？
level: 2
- [ ] 「本案採純水曲線先行核可，馬達功率已大於設計點即符合要求。」
- [x] 「請貴公司依 PG25 實際比重與黏度修正 H-Q 曲線及軸功率，並確認馬達額定功率滿足該葉輪全曲線不過載（non-overloading）。」
- [ ] 「請將馬達服務係數（Service Factor 1.15）計入設計餘裕即可，無須加大馬達。」
- [ ] 「請改用小一級葉輪並於試車時關小出口閥 50% 以降低馬達電流。」
> **正解 B**：乙二醇／丙二醇溶液比重高於純水且黏度較大，會改變水泵 H-Q 曲線、降低效率並提高軸功率；同時馬達必須覆蓋該葉輪全曲線可能出現的最大軸功率（不過載原則），避免系統阻力偏低時跳機。
> A 錯：純水曲線與設計點 4% 餘裕在 PG25 與右偏工況下必然不足；C 錯：服務係數為臨時過載餘裕，不可作為常態設計選型依據；D 錯：關小出口閥長期節流將大幅浪費能耗。
> 出處：ANSI/HI 9.6.7；業主方送審審查實務。

## [送審] 審查泵浦送審圖面與規格書時，下列哪些屬於必須退回或要求補充說明的常見缺漏？（複選）
level: 1
- [x] 性能曲線僅貼目錄標準曲線，未標註實際切削葉輪直徑、設計點、單台與並聯運轉點
- [x] 振動保證值僅記載「符合國際標準」，未明列量測位置、單位（mm/s RMS）與依據標準（如 ANSI/HI 9.6.4）
- [x] VFD 變頻驅動馬達未說明軸接地刷或絕緣軸承等軸電流保護措施
- [ ] 選用之葉輪直徑為該泵殼最大可裝葉輪直徑的 88%，留有日後增容空間
- [ ] 泵浦吐出側配管順序依序為：可撓接頭 → 止回閥 → 關斷閥
> **正解 A、B、C**：目錄標準曲線未標實切削徑與各運轉點無法核對 POR 與馬達負載（A 缺漏）；未定義振動量測點、單位與標準使現場無法驗收（B 缺漏）；VFD 馬達未設軸電流保護易於 1–2 年內發生軸承電蝕（C 缺漏）。
> D 正確且為良好設計（一般建議不超過最大葉輪直徑 90–95%，經驗值）；E 為標準吐出配管順序，便於關閉關斷閥後檢修止回閥。
> 出處：ANSI/HI 9.6.4、14.6；IEC 60034-30-1；業主方送審審查實務。

## [施工] 下圖為四種泵浦吸入側配管安裝示意圖，何者的安裝方式會導致管頂積聚嚴重氣囊，引發泵浦氣縛與劇烈氣蝕？
level: 2
```svg
<svg viewBox="0 0 680 280" role="img" aria-label="四種泵浦吸入側配管安裝對比圖">
  <rect x="0" y="0" width="680" height="280" fill="none"/>
  <!-- A: 水平吸入 偏心頂平 -->
  <rect x="10" y="10" width="320" height="125" rx="8" fill="none" stroke="var(--line)" stroke-width="1.6"/>
  <text x="24" y="32" font-size="13" font-weight="700" fill="var(--ink)">A. 水平吸入：偏心頂平（Flat-on-Top）</text>
  <path d="M28 58 L195 58 L195 94 L140 94 L72 108 L28 108 Z" fill="var(--cold)" opacity="0.16" stroke="var(--ink)" stroke-width="2"/>
  <rect x="195" y="50" width="62" height="52" rx="5" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="226" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">泵浦</text>
  <text x="115" y="124" text-anchor="middle" font-size="12" fill="var(--mute)">來水流向 →</text>
  <!-- B: 水平吸入 偏心底平 -->
  <rect x="350" y="10" width="320" height="125" rx="8" fill="none" stroke="var(--line)" stroke-width="1.6"/>
  <text x="364" y="32" font-size="13" font-weight="700" fill="var(--ink)">B. 水平吸入：偏心底平（Flat-on-Bottom）</text>
  <path d="M368 52 L420 52 L485 68 L535 68 L535 104 L368 104 Z" fill="var(--cold)" opacity="0.16" stroke="var(--ink)" stroke-width="2"/>
  <rect x="535" y="50" width="62" height="52" rx="5" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="566" y="81" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">泵浦</text>
  <text x="455" y="124" text-anchor="middle" font-size="12" fill="var(--mute)">來水流向 →</text>
  <!-- C: 上方來水 偏心底平 -->
  <rect x="10" y="145" width="320" height="125" rx="8" fill="none" stroke="var(--line)" stroke-width="1.6"/>
  <text x="24" y="167" font-size="13" font-weight="700" fill="var(--ink)">C. 上方垂直來水：偏心底平</text>
  <path d="M34 176 L34 240 L195 240 L195 204 L142 204 L88 190 L66 190 L66 176 Z" fill="var(--cold)" opacity="0.16" stroke="var(--ink)" stroke-width="2"/>
  <rect x="195" y="192" width="62" height="52" rx="5" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="226" y="223" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">泵浦</text>
  <text x="115" y="260" text-anchor="middle" font-size="12" fill="var(--mute)">上方立管向下轉水平</text>
  <!-- D: 雙吸泵彎頭垂直泵軸 -->
  <rect x="350" y="145" width="320" height="125" rx="8" fill="none" stroke="var(--line)" stroke-width="1.6"/>
  <text x="364" y="167" font-size="13" font-weight="700" fill="var(--ink)">D. 雙吸泵前彎頭：平面垂直泵軸（上視）</text>
  <path d="M440 182 L440 220 L485 220" fill="none" stroke="var(--cold)" stroke-width="12"/>
  <rect x="485" y="190" width="64" height="60" rx="6" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <line x1="468" y1="220" x2="588" y2="220" stroke="var(--warn)" stroke-width="3" stroke-dasharray="4 3"/>
  <rect x="580" y="202" width="56" height="36" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="608" y="224" text-anchor="middle" font-size="12" fill="var(--ink)">馬達</text>
</svg>
```
- [ ] 圖 A
- [x] 圖 B
- [ ] 圖 C
- [ ] 圖 D
> **正解 B**：水平吸入管路若裝設「偏心底平（Flat-on-Bottom）」異徑管，管頂會形成向下階梯狀的死角空間，水中析出或吸入的空氣氣泡會被困在管頂形成巨大氣囊，縮減吸入口截面積並被間歇吸入葉輪造成嚴重氣蝕與氣縛。
> 圖 A 為水平吸入標準「偏心頂平」做法，頂部無死角；圖 C 為上方立管向下轉水平進入泵浦的特殊工況，採「偏心底平」才能讓氣泡沿頂部斜坡往回浮升至立管排出；圖 D 為雙吸泵彎頭平面垂直泵軸的正確做法，確保兩側葉輪進水均勻。
> 出處：ANSI/HI 9.6.6（Pump Piping）；ASHRAE Handbook—HVAC Systems and Equipment。

## [施工] 關於離心泵安裝時的「三階段雷射對心」與管路應力檢查，下列敘述何者正確？
level: 2
- [ ] 底座式泵浦出廠前原廠已做好對心，現場吊裝就位並完成二次灌漿後即可直接試車，無須再對心
- [x] 應於灌漿養護後、管路法蘭鎖緊後、試壓沖洗後各做一次對心，且鬆開泵浦法蘭螺栓檢查軸位移須在容許值（常見 0.05 mm）內
- [ ] 只要在接管前完成一次雷射對心並留存紀錄，後續鎖緊法蘭螺栓時可用橡膠可撓接頭吸收配管錯位
- [ ] 軟腳（soft foot）檢查僅在發現振動超標時才需要處理，正常施工不須執行
> **正解 B**：運輸、吊裝、灌漿收縮與管路法蘭鎖緊皆會產生應力拉偏泵殼，因此必須在「灌漿後、配管鎖緊後、試壓沖洗後」三階段執行雷射對心並簽認；同時架設百分錶確認鬆開法蘭時軸位移不超標（業界常見 0.05 mm），確保無強迫對接應力。
> A 錯：出廠對心不等於現場對心；C 錯：可撓接頭僅用於隔振與熱位移補償，嚴禁用來硬拉補償管路錯位；D 錯：軟腳會使鎖緊螺栓後機殼變形，必須在對心前先行修正。
> 出處：ANSI/HI 1.4；經驗值。

## [施工] 下列哪些泵浦施工安裝做法違反工程規範，監造人員應於 Hold Point 要求立即改善？（複選）
level: 3
- [x] 為節省臨時設備費用，直接啟動正式冰水泵循環剛焊接完成的新設管路進行初期沖洗
- [x] 彈簧避震器於吊裝施工期間以限位螺栓鎖固後，系統充水試車前未依程序釋放限位螺栓
- [x] 系統尚未充水排氣前，即連同聯軸器直接點動馬達以確認泵浦轉向
- [ ] 泵浦進出口第一組管路支吊架採用獨立落地支架承重，使法蘭螺栓可無應力自由穿入
- [ ] 橡膠可撓接頭依系統設計壓力加裝限位拉桿（tie-rod）
> **正解 A、B、C**：初期沖洗含焊渣砂石，嚴禁通過正式泵浦以免刮傷機械軸封（A 違規）；避震器限位螺栓未釋放等於剛性傳振，避震完全失效（B 違規）；未充水連同聯軸器點動會造成機械軸封乾轉燒毀，確認轉向應脫開聯軸器點動馬達（C 違規）。
> D、E 皆為標準正確施工要求。
> 出處：ANSI/HI 9.6.6；ANSI/HI 1.4；ASHRAE Handbook—HVAC Applications「Noise and Vibration Control」。

## [試車] L3 單機試車期間，欲量測「泵浦關斷揚程（Shut-off Head）」以核對原廠 H-Q 曲線零流量點時，下列操作何者正確？
level: 1
- [ ] 將吐出側關斷閥全關並連續運轉 20 分鐘，待壓力讀數穩定後再記錄
- [x] 短暫關閉吐出側關斷閥讀取進出口壓差後立即開啟，嚴禁長時間閉閥運轉
- [ ] 必須先關閉吸入口關斷閥再啟動泵浦量測
- [ ] 必須將 VFD 降頻至 15 Hz 以下再全關吐出閥
> **正解 B**：關斷揚程測試時，泵浦所有軸功率皆轉化為熱能加熱泵殼內極少量的滯留水，因此只能短暫全關吐出閥讀取壓差後立即開啟，避免水溫快速沸騰汽化導致機械軸封燒毀與泵殼過熱損壞。
> A 錯：閉閥 20 分鐘必造成泵內水沸騰毀損軸封；C 錯：關閉吸入閥會導致乾轉與嚴重氣蝕；D 錯：應於額定轉速（或記錄實測轉速換算）核對曲線，且低頻閉閥無意義。
> 出處：ANSI/HI 1.4；ANSI/HI 14.6。

## [試車] L3 單機試車量測某水平端吸離心泵實測揚程時，吸入壓力錶讀數 `Ps = 45 kPa`，吐出壓力錶讀數 `Pd = 320 kPa`，吐出壓力錶安裝位置比吸入壓力錶高 `Δz = 0.6 m`。已知兩測點管徑相同（動壓頭差忽略），輸送 20 °C 純水（`ρ = 998 kg/m³`、`g = 9.81 m/s²`），該泵浦實測總揚程 H 約為多少 m？
level: 2
answer: 28.7 ± 0.3 m
> **正解 28.7 m**：泵浦總揚程計算公式為 `H = (Pd − Ps) / (ρ × g) + Δz + (vd² − vs²) / (2g)`。
> 題意兩測點管徑相同故動壓頭差為零，代入數值：壓差水頭 `(320 − 45) × 1,000 / (998 × 9.81) = 275,000 / 9,790.38 ≈ 28.09 m`；加上高程差 `Δz = 0.6 m`，總揚程 `H = 28.09 + 0.6 = 28.69 m ≈ 28.7 m`。試車現場若忽略吐出與吸入壓力錶的高程差，將使揚程量測出現系統性誤差。
> 出處：ANSI/HI 14.6；ASHRAE Standard 111。

## [維運] 某離心泵運轉一年後進行例行振動頻譜分析，對照試車基準線得到下圖（橫軸為轉速倍頻，縱軸為振動速度 mm/s RMS）。依此頻譜特徵，最優先應排查的故障原因為何？
level: 3
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="泵浦振動頻譜對比趨勢圖">
  <rect x="0" y="0" width="560" height="280" fill="none"/>
  <!-- 網格與座標軸 -->
  <line x1="70" y1="190" x2="510" y2="190" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="145" x2="510" y2="145" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="100" x2="510" y2="100" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="55" x2="510" y2="55" stroke="var(--grid2)" stroke-width="1"/>
  <path d="M70 40 V235 H510" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <!-- Y 軸刻度 -->
  <text x="60" y="239" text-anchor="end" font-size="12" fill="var(--mute)">0</text>
  <text x="60" y="194" text-anchor="end" font-size="12" fill="var(--mute)">1.5</text>
  <text x="60" y="149" text-anchor="end" font-size="12" fill="var(--mute)">3.0</text>
  <text x="60" y="104" text-anchor="end" font-size="12" fill="var(--mute)">4.5</text>
  <text x="60" y="59" text-anchor="end" font-size="12" fill="var(--mute)">6.0</text>
  <text x="20" y="138" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" transform="rotate(-90 20 138)">振動速度 (mm/s RMS)</text>
  <!-- X 軸標籤 -->
  <text x="135" y="255" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">1× 轉速</text>
  <text x="235" y="255" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">2× 轉速</text>
  <text x="335" y="255" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">3× 轉速</text>
  <text x="445" y="255" text-anchor="middle" font-size="12" font-weight="600" fill="var(--ink)">高頻寬頻雜訊</text>
  <!-- 試車基準 (灰色柱) -->
  <rect x="115" y="205" width="18" height="30" fill="var(--mute)" opacity="0.6"/>
  <rect x="215" y="212" width="18" height="23" fill="var(--mute)" opacity="0.6"/>
  <rect x="315" y="220" width="18" height="15" fill="var(--mute)" opacity="0.6"/>
  <rect x="425" y="223" width="18" height="12" fill="var(--mute)" opacity="0.6"/>
  <!-- 一年後軸向實測 (紅色柱) -->
  <rect x="137" y="198" width="18" height="37" fill="var(--hot)"/>
  <rect x="237" y="68" width="18" height="167" fill="var(--hot)"/>
  <rect x="337" y="210" width="18" height="25" fill="var(--hot)"/>
  <rect x="447" y="218" width="18" height="17" fill="var(--hot)"/>
  <!-- 圖例 -->
  <rect x="310" y="18" width="195" height="46" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <rect x="322" y="28" width="14" height="10" fill="var(--mute)" opacity="0.6"/><text x="342" y="37" font-size="12" fill="var(--ink)">試車基準值</text>
  <rect x="322" y="46" width="14" height="10" fill="var(--hot)"/><text x="342" y="55" font-size="12" fill="var(--ink)">一年後實測（軸向）</text>
</svg>
```
- [ ] 葉輪表面結垢或局部磨損造成質量不平衡
- [x] 聯軸器軸對心偏差（角度偏差）或管路熱膨脹拉偏對心
- [ ] 泵浦吸入口過濾器堵塞引發嚴重氣蝕
- [ ] 滾動軸承內外環嚴重剝落缺陷
> **正解 B**：振動頻譜中「2× 轉速倍頻」在軸向大幅飆升，是聯軸器不對心（特別是角度偏差）與管路應力拉偏泵軸的典型特徵，應優先安排雷射對心複查與管路支撐檢視。
> A 錯：葉輪不平衡主要表現在「1× 轉速」且以徑向為主；C 錯：氣蝕會產生高頻寬頻雜訊並伴隨碎石撞擊聲；D 錯：滾動軸承缺陷通常呈現非轉速整數倍的高頻成分。
> 出處：ANSI/HI 9.6.4；現場維運實務。

## [維運] VFD 驅動的水泵運轉約 1–2 年後，拆檢馬達軸承發現滾道表面出現「搓衣板狀」均勻電蝕紋路，最可能的原因與改善重點為何？
level: 1
- [ ] 冷卻水塔水質濃縮倍數過高導致軸承腐蝕
- [x] 變頻器高頻 PWM 共模電壓感應軸電流放電（EDM），應檢查軸接地刷或配置絕緣軸承
- [ ] 泵浦吐出口止回閥閥瓣重量過重造成逆流衝擊
- [ ] 吸入水溫低於設計值使潤滑脂凝固
> **正解 B**：變頻器高速開關產生的高頻共模電壓會在馬達轉軸感應軸電壓，當軸電壓擊穿軸承油膜放電時，便會在滾道形成特有的搓衣板狀電蝕紋路（EDM）；必須確認軸接地刷接觸良好或採用絕緣軸承。
> A、C、D 皆不會在軸承滾道內部形成規律的電蝕搓衣板紋路。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；現場維運實務。

## [維運] 維運人員記錄某定頻冰水泵連續三個月在相同系統閥位下，出現「流量與進出口壓差同步逐年下降，且馬達電流略降」的趨勢。對照原廠 H-Q 曲線後，最可能的原因為何？
level: 2
- [ ] 系統管路結垢或過濾器堵塞導致總阻力上升
- [x] 葉輪或耐磨環磨耗使間隙變大，內部回流增加導致水力性能劣化
- [ ] 系統內介質比重異常大幅增加
- [ ] 壓力錶接管堵塞導致壓差讀數偏高
> **正解 B**：當泵浦本身的葉輪或耐磨環磨耗時，泵殼內部高低壓側回流增加，導致同一轉速下泵浦 H-Q 曲線整條向下移，因此「流量與揚程（壓差）同步下降」、輸出水功率減少而電流略降。
> A 錯：若為系統阻力增加（濾網堵塞或閥門關小），操作點會沿泵浦曲線向左上方移動，表現為流量下降但「進出口壓差上升」；C 錯：比重增加會使軸功率與電流上升；D 錯：與題意「壓差下降」矛盾。
> 出處：ASHRAE Standard 180；ANSI/HI 1.4。
