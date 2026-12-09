---
title: BMS / DDC 控制系統
---

## [原理] 關於 PID 控制中的「積分（I）」作用，下列敘述何者正確？
level: 1
- [ ] 只靠比例（P）控制就能完全消除任何負載下的穩態誤差
- [x] 積分作用透過隨時間累積過去的誤差，可消除系統的穩態誤差（Offset）
- [ ] 積分時間 Ti 設得越大，積分修正動作越劇烈
- [ ] 空調溫度控制迴路通常只用 PD 控制，完全不使用積分
> **正解 B**：純比例（P）控制必須存在殘餘誤差（Offset）才能維持穩態輸出；加入積分（I）作用後，控制器會隨時間累積誤差並持續修正輸出，直到過程值（PV）等於設定值（SP）。積分時間 $T_i$ 越小，積分作用越強；溫度迴路實務常搭配 Anti-windup 防積分飽和。
> A 錯在純 P 無法消除 Offset；C 錯在 $T_i$ 越大積分越弱；D 錯在溫度迴路通常採用 PI 控制。
> 出處：ASHRAE Guideline 36；自動控制 PID 原理。

## [原理] 為什麼空調冰水溫度控制迴路通常採用 PI 控制，而較少加入微分（D）項？
level: 1
- [ ] DDC 控制器硬體運算能力無法計算微分公式
- [x] 熱交換系統具熱惰性，且溫度感測器若有微小雜訊，微分項會放大變化率導致控制閥頻繁抖動磨損
- [ ] 微分項會造成系統產生很大的永久穩態誤差
- [ ] 加入微分項會使 BACnet 通訊封包傳輸變慢
> **正解 B**：微分（D）項對誤差隨時間的變化率（斜率）極為敏感；由於冰水熱交換具備較大熱惰性且溫度訊號易含微小高頻雜訊，加入 D 項會放大雜訊導致比例閥致動器頻繁來回抖動，加速閥桿填料與馬達磨損。
> A 錯在現代 DDC 皆具備完整 PID 演算法；C 錯在消除穩態誤差靠積分（I）而非微分；D 錯在 PID 為本地控制器運算，不影響網路通訊速率。
> 出處：ASHRAE Handbook—HVAC Applications；ASHRAE Guideline 36。

## [原理] 下圖為某冰水控制迴路在設定值階躍變動（Step Change）後的三條 PID 閉迴路響應曲線（A、B、C）。若試車時實測結果如曲線 A 呈現持續大幅震盪（Hunting），為將其調校至曲線 B 的平順收斂狀態，應如何調整參數？
level: 2
```svg
<svg viewBox="0 0 560 310" role="img" aria-label="PID 閉迴路階躍響應曲線比較圖">
  <rect x="0" y="0" width="560" height="310" fill="var(--bg)"/>
  <line x1="70" y1="255" x2="515" y2="255" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="35" x2="70" y2="255" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="105" x2="515" y2="105" stroke="var(--brand)" stroke-width="1.8" stroke-dasharray="6 4"/>
  <text x="512" y="98" text-anchor="end" font-size="12" font-weight="700" fill="var(--brand)">目標設定值 SP</text>
  <text x="62" y="259" text-anchor="end" font-size="12" fill="var(--mute)">初始</text>
  <text x="62" y="109" text-anchor="end" font-size="12" fill="var(--brand)">SP</text>
  <text x="292" y="286" text-anchor="middle" font-size="13" fill="var(--ink)">時間（t）</text>
  <text x="24" y="145" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 24 145)">過程值 PV（溫度）</text>
  <path d="M75 240 L110 240 Q145 55 180 105 T250 105 T320 105 T390 105 T460 105" fill="none" stroke="var(--hot)" stroke-width="2.4"/>
  <path d="M75 240 L110 240 Q150 78 195 102 Q245 110 300 105 L500 105" fill="none" stroke="var(--ok)" stroke-width="2.6"/>
  <path d="M75 240 L110 240 Q175 145 270 140 L500 140" fill="none" stroke="var(--warn)" stroke-width="2.2" stroke-dasharray="4 3"/>
  <rect x="330" y="160" width="175" height="68" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <line x1="342" y1="176" x2="370" y2="176" stroke="var(--hot)" stroke-width="2.4"/>
  <text x="377" y="180" font-size="12" fill="var(--ink)">曲線 A（持續震盪）</text>
  <line x1="342" y1="195" x2="370" y2="195" stroke="var(--ok)" stroke-width="2.6"/>
  <text x="377" y="199" font-size="12" fill="var(--ink)">曲線 B（平順收斂）</text>
  <line x1="342" y1="214" x2="370" y2="214" stroke="var(--warn)" stroke-width="2.2" stroke-dasharray="4 3"/>
  <text x="377" y="218" font-size="12" fill="var(--ink)">曲線 C（穩態誤差）</text>
</svg>
```
- [ ] 繼續調高比例增益 Kp，並大幅縮短積分時間 Ti
- [x] 適度調降比例增益 Kp，或拉長積分時間 Ti（減弱積分強度）
- [ ] 關閉所有水流開關與防凍保護連鎖
- [ ] 移除積分（I）項僅保留純比例（P）控制，使曲線收斂為曲線 C
> **正解 B**：曲線 A 呈現持續大幅震盪（Hunting），通常是比例增益 $K_p$ 過大或積分時間 $T_i$ 過短（積分動作過快）所致；應適度調降 $K_p$ 或拉長 $T_i$，使控制迴路收斂為平順的曲線 B。
> A 會加劇震盪甚至發散；C 違反安全規定；D 移除積分會留下如曲線 C 般的殘餘穩態誤差（Offset）。
> 出處：ASHRAE Guideline 36；L4 PID 閉迴路整定實務。

## [原理] 關於 BMS 三層網路架構（管理層、控制層、現場層）的「控制權下放原則」，下列敘述何者最正確？
level: 2
- [ ] 所有 PID 運算與安全連鎖應集中由管理層 BMS 伺服器運算，DDC 僅作為被動轉發器
- [x] 監視、趨勢記錄與設定值最佳化在管理層 BMS；關鍵冷源群控、PID 閉迴路與安全連鎖應由控制層區域 PLC／獨立 DDC 獨立執行（Standalone）
- [ ] 現場層感測器可直接透過乙太網路跳過控制層向伺服器下達泵浦啟停指令
- [ ] 控制層一旦與管理層網路斷線，所有冰水主機與 CDU 必須立即強制停機
> **正解 B**：資料中心與無塵室關鍵冷卻迴路（冰機群控、CDU、壓差控制）必須具備高度可用性；將邏輯運算下放至控制層區域 PLC 或獨立 DDC 獨立運轉（Standalone），才能確保即使 BMS 伺服器重開機或上層乙太網路斷線時冷卻不中斷。
> A、C、D 均會造成單點網路或伺服器故障即全廠停冷的高風險。
> 出處：ASHRAE Guideline 13；BMS 三層網路架構設計原則。

## [設計] 下列哪一組訊號在 BMS 系統設計中，必須優先採用「硬接點（Hardwired）」而非僅透過通訊（BACnet / Modbus）傳輸？
level: 1
- [ ] 冰水主機累積運轉時數與耗電 kWh 讀值
- [x] 緊急停止（EPO）、火警／冷媒洩漏排風連鎖與水流開關保護
- [ ] 歷史趨勢圖（Trend Log）的每分鐘取樣資料
- [ ] 冷卻水塔換季濕球趨近溫度設定值微調
> **正解 B**：安全保護、緊急停止（EPO）、火警與冷媒／氣體洩漏連鎖、水流開關保護及關鍵設備啟停與總故障，在通訊斷線、交換器當機或伺服器重啟時仍必須確保有效動作，因此必須採硬接點直連區域控制盤。
> A、C、D 皆屬於監視、統計或最佳化微調訊號，適合透過通訊點（HLI）傳輸。
> 出處：ASHRAE Guideline 13；BMS 硬接點與通訊點分工準則。

## [設計] 某 DDC 控制盤經統計共有 AI 18 點、AO 6 點、DI 32 點、DO 14 點。若專案規範要求各類點數「分別」計算 20% 備用點並無條件進位至整數後再加總，則該盤至少需規劃多少點硬體 IO 點數？
level: 2
answer: 86 ± 0 點
> **正解 86 點**：必須依各類點位分別乘以 $1.2$ 並無條件進位（`ceil`）後加總：
> AI：$\lceil 18 \times 1.2 \rceil = \lceil 21.6 \rceil = 22$ 點；
> AO：$\lceil 6 \times 1.2 \rceil = \lceil 7.2 \rceil = 8$ 點；
> DI：$\lceil 32 \times 1.2 \rceil = \lceil 38.4 \rceil = 39$ 點；
> DO：$\lceil 14 \times 1.2 \rceil = \lceil 16.8 \rceil = 17$ 點。
> 總計 $= 22 + 8 + 39 + 17 = 86$ 點。常見錯誤為先加總 70 點再乘 1.2 得 84 點，違反各類獨立預留備用通道原則。
> 出處：ASHRAE Guideline 13；BMS IO 點表備用率規劃。

## [設計] 某資料中心 BMS 系統共記錄 1,200 個趨勢點（Trend Log），每 1 分鐘記錄一次（每筆佔 32 Bytes），連續保存 30 天（$30 \times 24 \times 60$ 分鐘），所需的原始資料儲存量約為多少 MB（以 $1\text{ MB} = 1{,}048{,}576\text{ Bytes}$ 計）？
level: 2
answer: 1582 ± 5 MB
> **正解 1,582.0 MB**：總記錄筆數 $= 1{,}200 \times 30 \times 24 \times 60 = 51{,}840{,}000$ 筆。
> 總位元組 $= 51{,}840{,}000 \times 32 = 1{,}658{,}880{,}000\text{ Bytes}$。
> 換算 MB $= 1{,}658{,}880{,}000 / 1{,}048{,}576 \approx 1{,}582.03\text{ MB}$（約 1.58 GB）。
> 實務設計關鍵點位取樣週期建議設 10–60 秒或 COV 記錄，並依保存天數規劃足夠磁碟空間。
> 出處：BMS 伺服器儲存容量估算實務。

## [設計] 關於冷源群控與空調控制迴路設計原則，下列哪些敘述是正確的？（複選）
level: 3
- [x] 設計冷源群控「加機／卸機」序控時，必須設定遲滯區間（Deadband）與壓縮機最小運轉時間（如 15–30 分鐘），避免負載微幅波動造成短週期頻繁啟停（Short Cycling）
- [x] 冷源系統標準啟動連鎖順序為「先建流量後開主機」（冷卻水塔 → 冷卻水泵 → 冰水泵 → 確認雙側流量開關硬接點 → 冰水機啟動），停機順序則相反並延時停泵
- [x] 關鍵設備點位之 Trend Log 取樣週期建議設定為 10–60 秒或採變化量觸發（COV），避免設定過長（如 15 分鐘）而漏失跳機瞬間變化
- [ ] 無塵室正壓控制迴路在排氣 VAV 變動時，應完全禁止使用前饋（Feedforward）補償，僅靠壓差 PI 緩慢追隨即可
> **正解 A、B、C**：防短週期啟停（A）、先建流量後開主機之啟動連鎖（B）及適當 Trend Log 取樣週期（C）均為冷源與 BMS 核心設計準則。
> D 錯在無塵室排氣 VAV 變動極快，正壓控制應採用「前饋（風量差補償 MAU）＋ 壓差 PI 微調」，僅靠壓差 PI 會造成室壓劇烈波動甚至失壓。
> 出處：ASHRAE Guideline 36；冷源群控與無塵室自控設計實務。

# 題組：某資料中心 BMS / DDC 控制系統送審審查（以下 3 題共用此情境）
某資料中心空調與液冷系統承商提送 BMS/DDC 控制盤設計送審文件，包含系統架構圖、控制說明書（SOO）、IO 點表及現場溫度傳送器型錄（量程 0–50 °C、輸出 4–20 mA、規範定義低於 3.5 mA 觸發感測器斷線警報）。

## [送審] 業主審查控制說明書（SOO）時，發現文件未交代「通訊中斷與控制器失電時的閥門預設狀態」，應如何處理？
level: 2
- [ ] 可先行核定，待現場試車階段再由自控廠商依經驗決定
- [x] 退回要求補充，必須在 SOO 中逐一列表明確定義通訊斷線與失電時的 Fail-safe 故障安全位置（Fail-open / Fail-close / Fail-in-place）
- [ ] 通訊預設值屬於軟體工程範疇，不屬於空調與機電送審審查範圍
- [ ] 只要硬體 IO 點表備用率達 20% 即可免予審查 SOO
> **正解 B**：若通訊中斷或失電時未定義 Fail-safe 位置（例如冰水二通閥全關可能導致定速泵浦憋壓或伺服器區超溫），將引發嚴重系統風險；業主審查必須要求於 SOO 逐項定案。
> A、C、D 皆會將重大控制安全隱患留至現場。
> 出處：ASHRAE Guideline 13；業主方送審審查實務。

## [送審] 審查 BMS 控制盤送審資料時，針對控制盤電源迴路配置與 UPS 備援容量計算，業主方空調工程師最恰當的審查分工做法為何？
level: 2
- [ ] 空調專業完全不需確認 DDC 控制盤是否接入 UPS 電源
- [x] 確認控制邏輯對不停電的需求（如斷電時閥門與控制器維持監控）後，於審查意見中註記「配電、斷路器與 UPS 容量計算等電氣部分請相關專業另行審查」
- [ ] 由空調工程師直接核定配電盤無熔絲斷路器（NFB）與電纜線徑規格
- [ ] 為節省設備空間，要求廠商取消所有控制盤的 UPS 供電
> **正解 B**：空調專業負責確認控制架構、關鍵點位與不停電運轉需求，而配電盤斷路器、電纜線徑與 UPS 容量計算等電氣項目應嚴守專業分工邊界，標註「請相關專業另行審查」。
> A、D 會危及斷電復電期間的系統保護；C 逾越空調專業權責。
> 出處：業主方跨專業送審審查邊界規範。

## [送審] 承上送審型錄，若現場冰水溫度傳送器量程為 0–50 °C 對應 4–20 mA 輸出。送審點表測試範例中，當 DDC 類比輸入通道讀到 10.4 mA 時，換算對應的實際水溫應為多少 °C？
level: 3
answer: 20 ± 0.1 °C
> **正解 20.0 °C**：4–20 mA 線性量程換算公式為：
> $\text{PV} = \text{LRV} + \frac{I - 4}{20 - 4} \times (\text{URV} - \text{LRV})$。
> 代入數值：比例 $= (10.4 - 4) / (20 - 4) = 6.4 / 16 = 0.40$；實際水溫 $= 0 + 0.40 \times (50 - 0) = 20.0\text{ °C}$。
> 送審與試車時須同時核對「< 3.5 mA 斷線判斷」邏輯是否已納入 DDC 程式，避免感測器斷線時被誤判為 0 °C（4 mA）或系統異常跳脫。
> 出處：工業儀控訊號換算；BMS 送審規格核對。

# /題組

## [施工] 關於現場 4–20 mA 類比訊號線的遮蔽層（Shield）接地施工，下列何者作法正確？
level: 1
- [ ] 在控制盤端與現場感測器端「兩端皆接地」以確保雙重保護
- [x] 僅於控制盤（DDC 側）單端接地，現場感測器端絕緣包覆不接地
- [ ] 將兩端遮蔽網全部剪除不接地，避免與設備外殼接觸
- [ ] 將訊號線遮蔽層直接並接在馬達動力線的接地銅排上
> **正解 B**：若將訊號線遮蔽層在控制盤端與現場端同時接地，兩處地電位不同時會在遮蔽層上產生電流（接地迴路 Ground Loop），反而引入低頻干擾雜訊使 4–20 mA 讀值漂移；因此必須嚴格在 DDC 控制盤側單點接地。
> A 會產生 Ground Loop；C 會失去抗靜電干擾屏蔽效果；D 會將強電雜訊直接引入弱電訊號線。
> 出處：ASHRAE Guideline 13；工業儀控佈線與抗干擾實務。

## [施工] 下圖為某現場 RS-485（BACnet MS/TP）通訊網路佈線檢查示意圖，針對圖中所示的接線拓樸，最可能引發什麼通訊問題？
level: 2
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="RS-485 通訊總線誤採星狀分支與缺少終端電阻示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="30" y="70" width="90" height="55" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="75" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">DDC 主站</text>
  <rect x="42" y="135" width="66" height="22" rx="4" fill="var(--ok)" fill-opacity="0.2" stroke="var(--ok)"/>
  <text x="75" y="150" text-anchor="middle" font-size="12" fill="var(--ok)">120 Ω 電阻</text>
  <line x1="120" y1="98" x2="430" y2="98" stroke="var(--brand)" stroke-width="2.6"/>
  <rect x="195" y="70" width="80" height="55" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="235" y="102" text-anchor="middle" font-size="12" fill="var(--ink)">節點 #1</text>
  <rect x="430" y="70" width="90" height="55" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="475" y="102" text-anchor="middle" font-size="12" fill="var(--ink)">節點 #2</text>
  <text x="475" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">未裝 120 Ω 終端電阻</text>
  <circle cx="345" cy="98" r="5" fill="var(--hot)"/>
  <line x1="345" y1="98" x2="345" y2="185" stroke="var(--hot)" stroke-width="2.6" stroke-dasharray="5 3"/>
  <text x="355" y="155" font-size="12" font-weight="700" fill="var(--hot)">T 型長分支（星狀分接）</text>
  <rect x="300" y="185" width="90" height="50" rx="6" fill="var(--panel)" stroke="var(--hot)" stroke-width="2"/>
  <text x="345" y="214" text-anchor="middle" font-size="12" fill="var(--ink)">節點 #3</text>
</svg>
```
- [ ] 匯流排阻抗完美匹配，可大幅提升通訊傳輸速率
- [x] 阻抗不連續導致訊號反射與封包遺失，造成特定或全區設備頻繁離線（Offline）
- [ ] 僅會影響 DDC 電源電壓下降，不會影響 RS-485 數位訊號
- [ ] 會導致 4–20 mA 溫度套管導熱膏失效
> **正解 B**：RS-485 匯流排必須嚴格遵守「菊花鏈（Daisy-chain）串接」與「總線最遠兩端加裝 120 Ω 終端電阻」兩項鐵則。圖中節點 #3 採 T 型長分支（星狀分接）且末端節點 #2 未裝終端電阻，會造成傳輸線阻抗不連續與嚴重訊號反射，導致封包錯誤與頻繁離線。
> A、C、D 皆不符通訊實體層原理。
> 出處：ASHRAE Guideline 13；RS-485 工業匯流排佈線規範。

## [施工] 關於 BMS 現場儀表與控制元件之施工安裝規範，下列哪些做法是正確的？（複選）
level: 3
- [x] 水管溫度套管（Thermowell）應迎向水流或插至管徑中心 1/2–2/3 處並塗導熱膏，且套管內不可積水
- [x] 電動比例閥執行器應朝上或水平側裝，切勿倒裝（馬達與電路板朝下），以免結露或微漏水沿閥桿滲入燒毀電路板
- [x] 類比訊號線與通訊線應與馬達動力線或 VFD 輸出線分槽敷設，不可共管，且兩端須有永久性線號套管
- [ ] 大斷面風管平均溫度感測器只需固定於風管單側管壁表面即可，不需跨越斷面佈設
> **正解 A、B、C**：溫度套管插深與導熱膏（A）、閥執行器禁止倒裝（B）、強弱電分槽與線號標示（C）均為 BMS 現場施工查驗核心重點。
> D 錯在風管平均溫度感測器須呈 Z 字形跨越整個風管斷面佈設，才能真實量取斷面平均溫度而非單側管壁分層溫度。
> 出處：ASHRAE Guideline 13；各廠 DDC 與儀控現場安裝手冊。

## [試車] 在 BMS L3 點對點測試（Point-to-Point, P2P）中，針對 AO（類比輸出）控制冰水比例閥的正確檢查方式為何？
level: 2
- [ ] 僅在 BMS 圖控畫面上確認設定值數字與回饋百分比有變動即可簽認
- [x] 由 BMS 分段下達 0%、25%、50%、75%、100% 輸出指令，派員至現場目視確認閥桿實際開度、流向與回饋訊號一致
- [ ] 僅用三用電錶量測控制盤 DO 繼電器接點是否吸合即可
- [ ] 直接滿載啟動冰水主機運轉 2 小時後再做確認
> **正解 B**：AO 測試不可只看電腦畫面上的回授數值（若執行器正反作用接反或連桿脫落，畫面回饋可能仍看似正常），必須分段下達 0%–100% 命令並由人員至現場目視閥桿或風門葉片實際行程，確認動作方向、開度與標示完全一致。
> A 無法抓出執行器接反或機械卡滯；C 繼電器屬 DO 數位輸出非 AO；D 未完成 P2P 即滿載啟機違反試車程序。
> 出處：ASHRAE Guideline 0 / 13；L3 點對點測試程序。

## [試車] 某無塵室壓差變送器量程為 -50 至 +150 Pa，輸出標準 4–20 mA 訊號。L3 點對點測試時，以標準微壓計對變送器施加 +50 Pa 壓力，若迴路接線與校正皆正常，三用電錶串聯量測到的迴路電流應為多少 mA？
level: 2
answer: 12 ± 0.1 mA
> **正解 12.0 mA**：量程全距 $\text{Span} = 150 - (-50) = 200\text{ Pa}$。
> $+50\text{ Pa}$ 對應量程比例 $= [50 - (-50)] / 200 = 100 / 200 = 0.50$（50%）。
> 輸出電流 $= 4 + 0.50 \times (20 - 4) = 4 + 8.0 = 12.0\text{ mA}$。
> P2P 實測必須在現場施加標準物理量並比對 mA 電流與 BMS 畫面讀值，確保量程上下限設定完全一致。
> 出處：ASHRAE Guideline 13；L3 儀表點對點校正計算。

## [試車] 關於 BMS L4 系統功能測試（FPT）及驗收交付文件之規定，下列敘述何者正確？
level: 3
- [ ] 進行 L4 功能測試時，應先調校 PID 參數，待驗收結束後再補測安全連鎖
- [x] 調校 PID 前須先實測硬接點安全連鎖有效，並實體拔除通訊線驗證 Fail-safe 動作；驗收交付文件須包含 P2P/FPT 報告、最終 PID 參數清單、As-built IO 點表及控制程式原始碼備份
- [ ] 控制程式原始碼屬於自控廠商商業機密，業主驗收時不可要求交付備份
- [ ] 只要 L3 點對點測試完成 80% 以上即可視為全系統合格驗收
> **正解 B**：L4 測試鐵則為「安全連鎖先行」，且必須實體拔線測試斷線 Fail-safe 與模擬機組跳脫切換；驗收交付文件缺一不可（尤其最終 PID 清單與控制程式原始碼備份，否則日後控制器損壞更換將無程式可灌入）。
> A 順序顛倒有安全風險；C 錯在業主必須取得專案控制程式原始碼備份；D 錯在 P2P 必須達 100% 通過率。
> 出處：ASHRAE Guideline 0 / 1.1 / 13。

## [維運] 維運人員交班巡檢時，發現 BMS 畫面某支冰水二通比例閥長期處於「手動強制（Override）50% 開度」，最可能帶來什麼風險？
level: 1
- [ ] 閥門致動器會自動進行年度零點校正
- [x] 系統無法隨實際熱負載調整水量，可能導致高負載時超溫或低負載時浪費泵浦與冷源能耗
- [ ] 可大幅延長冰水閥馬達與軸封的使用壽命
- [ ] 會自動提升冰水主機的滿載 COP
> **正解 B**：維修或試車時暫時設定的 Override 點位若忘記切回自動，會使該控制迴路喪失負載追蹤與保護機能，在熱負載升高時無法開大造成超溫，在低負載時則持續過量供水浪費泵浦與主機能耗，因此每日交班必須盤點清除遺留 Override。
> A、C、D 皆非長期 Override 的真實影響。
> 出處：ASHRAE/ACCA Standard 180；BMS 日常維運管理實務。

## [維運] 某維運工程師調閱空調箱冰水閥開度（OP）與送風溫度（PV）的 24 小時趨勢圖（如下圖）。針對圖中所示的異常趨勢特徵，下列哪一項診斷最合理？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="BMS 冰水閥開度長期 100% 飽和但送風溫度仍高於設定值趨勢圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <line x1="70" y1="245" x2="515" y2="245" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="35" x2="70" y2="245" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="190" x2="515" y2="190" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="135" x2="515" y2="135" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="80" x2="515" y2="80" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="145" x2="515" y2="145" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <text x="512" y="138" text-anchor="end" font-size="12" fill="var(--brand)">送風溫度設定值 SP</text>
  <text x="62" y="249" text-anchor="end" font-size="12" fill="var(--mute)">0%</text>
  <text x="62" y="64" text-anchor="end" font-size="12" fill="var(--hot)">100%</text>
  <text x="115" y="264" text-anchor="middle" font-size="12" fill="var(--mute)">00:00</text>
  <text x="245" y="264" text-anchor="middle" font-size="12" fill="var(--mute)">08:00</text>
  <text x="375" y="264" text-anchor="middle" font-size="12" fill="var(--mute)">16:00</text>
  <text x="500" y="264" text-anchor="middle" font-size="12" fill="var(--mute)">24:00</text>
  <text x="292" y="288" text-anchor="middle" font-size="13" fill="var(--ink)">時間（24 小時趨勢）</text>
  <text x="22" y="140" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 22 140)">訊號趨勢水準</text>
  <path d="M85 62 L505 62" fill="none" stroke="var(--hot)" stroke-width="2.6"/>
  <path d="M85 122 Q220 112 365 106 T505 102" fill="none" stroke="var(--warn)" stroke-width="2.6"/>
  <rect x="92" y="166" width="235" height="48" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <line x1="104" y1="182" x2="132" y2="182" stroke="var(--hot)" stroke-width="2.6"/>
  <text x="139" y="186" font-size="12" fill="var(--ink)">冰水比例閥開度 OP (100% 飽和)</text>
  <line x1="104" y1="201" x2="132" y2="201" stroke="var(--warn)" stroke-width="2.6"/>
  <text x="139" y="205" font-size="12" fill="var(--ink)">送風溫度 PV (持續高於 SP)</text>
</svg>
```
- [x] 冷量供應不足、過濾器阻塞、盤管結垢，或執行器連桿脫落／閥門未實際開啟
- [ ] 冰水比例閥選型過大（閥權度過低），導致閥門長期微開震盪
- [ ] 微分（D）項增益過強導致閥門高頻抖動
- [ ] 屬於正常的節能最佳化低載運轉狀態
> **正解 A**：圖中冰水閥輸出（OP）已連續 24 小時維持 100% 全開飽和狀態，但送風溫度（PV）仍持續高於設定值（SP）。此現象明確指出冷熱交換能力不足（冰水供水溫偏高、水量不足、Y 型過濾器阻塞、盤管結垢）或閥門連桿脫落卡在關閉位置。
> B 錯在閥門選型過大時閥開度會長期在 5–10% 微開震盪；C 錯在圖中 OP 並無高頻震盪；D 錯在溫度未達標不屬正常狀態。
> 出處：ASHRAE Handbook—Applications；BMS Trend Log 日常診斷實務。

## [維運] 當 BMS 下達啟動命令但現場設備毫無反應，或某支溫度 AI 點位突然在畫面上顯示極端值（如 -999）時，維運人員的標準排查順序為何？
level: 3
- [ ] 立即修改 DDC 邏輯程式並強制輸出 DO 繼電器啟動設備
- [x] 設備不聽命令先確認現場盤面 Hand-Off-Auto（HOA）開關位置與硬接點安全連鎖狀態；AI 顯示極端值則先於控制盤內端子台量測 4–20 mA 電流或電阻值，區分現場感測器／配線或 DDC 模組故障
- [ ] 先將管理層 BMS 工作站重新開機三次，再更換所有現場感測器
- [ ] 直接關閉該警報點位並將該迴路設為手動固定值
> **正解 B**：現場盤面若被切在 Hand/Off 或急停／流量開關安全連鎖跳脫，BMS 遠端命令將被硬體截斷，強行修改程式或旁路極度危險；AI 顯示極端值時於盤內端子台實測 mA 電流或電阻，即可迅速判斷問題在現場端或 DDC 模組端。
> A、C、D 皆違反安全排查與變更管理（MOC）原則。
> 出處：ASHRAE/ACCA Standard 180；BMS 現場故障排查實務。
