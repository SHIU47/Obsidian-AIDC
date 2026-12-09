---
title: 空氣處理過程線
---

## [原理] 循環水水洗室（不補冷也不加熱）處理空氣時，空氣狀態變化沿濕空氣線圖上的哪一條線移動？
level: 1
- [x] 等濕球線（近似等焓），往左上移動
- [ ] 等含濕量 W 水平線，往左移動
- [ ] 等相對濕度（RH）曲線，往右下移動
- [ ] 垂直往上（乾球溫度不變）
> **正解 A**：循環水不補冷不加熱時，水溫會自然穩定在入口空氣的濕球溫度；水分蒸發所需潛熱全數取自空氣顯熱，因此屬於絕熱加濕過程：乾球溫度（DB）下降、含濕量（W）上升、總焓（h）幾乎不變，沿等濕球線往左上移動。
> B 為顯熱冷卻（W 不變）；C 不符絕熱加濕物理過程；D 為接近等溫的蒸汽加濕。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」。

## [原理] 蒸汽加濕（乾蒸汽／電熱蒸汽）在濕空氣線圖上的過程線方向為何？
level: 1
- [ ] 沿等濕球線往左上移動
- [x] 幾乎垂直往上，略微往右（乾球溫升約 0.2–0.5 °C）
- [ ] 沿等 W 線水平往右移動
- [ ] 沿等焓線往右下移動
> **正解 B**：蒸汽已經汽化，不需從空氣吸收汽化潛熱，僅帶入蒸汽本身的顯熱與比焓（約 2,676 kJ/kg），因此空氣含濕量 W 大幅上升而乾球溫度僅微升約 0.2–0.5 °C，過程線幾乎垂直往上略偏右。
> A 為絕熱水洗或直接蒸發冷卻；C 為純顯熱加熱；D 為轉輪吸附除濕。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」；HVAC Systems and Equipment。

## [原理] 下圖為簡化濕空氣線圖，中心點 O 代表處理前空氣狀態，四條箭頭過程線 ①～④ 分別對應不同空調設備的處理過程。請問「轉輪除濕機處理側」與「間接蒸發冷卻（IEC）一次風側」分別對應圖中哪兩條過程線？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="濕空氣線圖上四種空氣處理過程向量示意圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <line x1="65" y1="265" x2="505" y2="265" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="505" y1="40" x2="505" y2="265" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M90 250 Q210 210 310 45" fill="none" stroke="var(--cold)" stroke-width="2.4"/>
  <text x="195" y="135" font-size="12" font-weight="700" fill="var(--cold)">飽和線 (100% RH)</text>
  <text x="285" y="295" text-anchor="middle" font-size="13" fill="var(--ink)">乾球溫度 DB（°C）</text>
  <text x="538" y="152" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 538 152)">含濕量 W（g/kg'）</text>
  <circle cx="320" cy="155" r="5.5" fill="var(--ink)"/>
  <text x="330" y="152" font-size="13" font-weight="700" fill="var(--ink)">O</text>
  <line x1="320" y1="155" x2="215" y2="215" stroke="var(--brand)" stroke-width="2.6"/>
  <polygon points="215,215 227,213 221,203" fill="var(--brand)"/>
  <text x="200" y="226" font-size="13" font-weight="700" fill="var(--brand)">①</text>
  <line x1="320" y1="155" x2="245" y2="105" stroke="var(--dp)" stroke-width="2.6"/>
  <polygon points="245,105 256,107 251,116" fill="var(--dp)"/>
  <text x="230" y="100" font-size="13" font-weight="700" fill="var(--dp)">②</text>
  <line x1="320" y1="155" x2="215" y2="155" stroke="var(--ok)" stroke-width="2.6"/>
  <polygon points="215,155 226,150 226,160" fill="var(--ok)"/>
  <text x="198" y="159" font-size="13" font-weight="700" fill="var(--ok)">③</text>
  <line x1="320" y1="155" x2="415" y2="215" stroke="var(--hot)" stroke-width="2.6"/>
  <polygon points="415,215 404,214 409,204" fill="var(--hot)"/>
  <text x="424" y="224" font-size="13" font-weight="700" fill="var(--hot)">④</text>
</svg>
```
- [ ] ① 轉輪除濕機處理側；② IEC 一次風側
- [x] ④ 轉輪除濕機處理側；③ IEC 一次風側
- [ ] ② 轉輪除濕機處理側；④ IEC 一次風側
- [ ] ③ 轉輪除濕機處理側；① IEC 一次風側
> **正解 B**：轉輪除濕機吸附水氣放出吸附熱並帶入再生側熱量，使處理側出風 W 下降且乾球溫度上升，過程線往右下（對應 ④）；間接蒸發冷卻（IEC）一次風側不直接接觸水，僅做等含濕量 W 顯熱降溫，過程線水平往左（對應 ③）。
> ① 往左下為冰水盤管冷卻除濕；② 往左上為絕熱加濕（DEC／水洗室）。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」；Systems and Equipment。

## [原理] 在濕空氣線圖上，空氣處理過程線的斜率 $\Delta h / \Delta W$（ASHRAE 線圖外框之「焓濕比」刻度）代表什麼物理意義？
level: 2
- [ ] 空氣的顯熱比（SHF = Qs / Qt）
- [x] 加入或移除單位質量水分所帶入（或帶走）的比焓
- [ ] 濕空氣的定壓比容（m³/kg'）
- [ ] 飽和蒸汽壓與濕球溫度的比值
> **正解 B**：過程線斜率 $\Delta h / \Delta W$ 即熱濕比（Enthalpy-Moisture Ratio），物理意義為過程中加入或移除每公斤水分所伴隨的總能量變化。例如蒸汽加濕的 $\Delta h / \Delta W$ 約等於蒸汽比焓（約 2,676 kJ/kg），絕熱水洗則接近水的比焓（數值極小，近似等焓）。
> A 錯在顯熱比為顯熱與總熱之比值（無因次，介於 0–1），非 $\Delta h / \Delta W$；C、D 定義皆錯誤。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」。

## [設計] 乾球 35 °C、30% RH 的外氣（依 ASHRAE Hyland-Wexler 濕球溫度約 21.5 °C）經過飽和效率 $\eta = 0.85$ 的直接蒸發冷卻器（DEC）後，出風乾球溫度約為多少 °C？
level: 2
answer: 23.5 ± 0.3 °C
> **正解 23.5 °C**：直接蒸發冷卻飽和效率定義為 $\eta = (t_1 - t_2) / (t_1 - \text{WB}_1)$。
> 代入 $t_1 = 35\text{ °C}$、$\text{WB}_1 = 21.52\text{ °C}$、$\eta = 0.85$：
> $t_2 = 35 - 0.85 \times (35 - 21.52) = 35 - 11.46 \approx 23.54\text{ °C}$。
> 實務設計注意：台灣夏季外氣濕球常達 27–28.5 °C，限制了 DEC/IEC 降溫極限，機房無法單靠蒸發冷卻滿足需求而須搭配機械補冷。
> 出處：ASHRAE Handbook—Systems and Equipment；直接蒸發冷卻效率公式。

## [設計] 10,000 CMH 空氣從 34 °C、65% RH（$h_1 \approx 90.6\text{ kJ/kg}'$、$v_1 \approx 0.901\text{ m}^3\text{/kg}'$）冷卻除濕至 13 °C、95% RH（$h_2 \approx 35.4\text{ kJ/kg}'$），該盤管所需總冷負荷約為多少 kW？
level: 2
answer: 170 ± 5 kW
> **正解 170.0 kW**：先以入口實際比容 $v_1$ 計算乾空氣質量流率：
> $\dot{m} = 10{,}000 / 3{,}600 / 0.9009 \approx 3.083\text{ kg}'\text{/s}$。
> 再以比焓差計算總冷負荷：$Q_t = \dot{m} \times (h_1 - h_2) = 3.083 \times (90.60 - 35.45) \approx 170.0\text{ kW}$。
> 若誤用標準空氣密度 $1.2\text{ kg/m}^3$ 與純顯熱公式估算，僅會算出約 70 kW，嚴重低估潛熱除濕負荷達 60%！
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」；`js/core/psychro.js` 物性計算。

## [設計] 30 °C、50% RH 的外氣與 24 °C、50% RH 的回風以乾空氣質量比 1 : 3 進行絕熱混合，混合後的乾球溫度約為多少 °C？
level: 2
answer: 25.5 ± 0.2 °C
> **正解 25.5 °C**：絕熱混合後含濕量 $W_{\text{mix}} = 0.25 W_1 + 0.75 W_2$、比焓 $h_{\text{mix}} = 0.25 h_1 + 0.75 h_2$，依濕空氣狀態方程式反推乾球溫度 $t_{\text{mix}} \approx 25.51\text{ °C}$（近似質量加權 $0.25 \times 30 + 0.75 \times 24 = 25.5\text{ °C}$）。
> 注意：兩股溫濕差異大（如冬季冷濕外氣與暖濕回風）混合時，須在空氣線圖連線檢核混合點是否穿過飽和線落入霧區。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」；`js/core/psychro.js`。

## [設計] 關於空氣處理過程線與機組設計要點，下列哪些敘述是正確的？（複選）
level: 3
- [x] 冬季冷濕外氣與暖濕回風混合時，因飽和線向下彎曲，兩點連線可能穿過飽和線落入霧區而起霧，必要時須先預熱其中一股氣流
- [x] 冷卻除濕盤管迎風面速過高（一般須控制在 2.5 m/s 以下依型錄）會將鰭片冷凝水吹離擋水板帶入下游風道（Carry-over）
- [x] 轉輪除濕機吸附放熱使處理側出風乾球溫度上升，後段通常須配置後冷盤管降溫
- [x] 台灣夏季設計濕球溫度高達 27–28.5 °C，使單純蒸發冷卻（DEC/IEC）無法滿足資料中心高熱密度需求，須搭配機械補冷
- [ ] 計算外氣冷卻除濕總負荷時，只要用標準空氣密度 1.2 kg/m³ 搭配純顯熱公式即可，誤差小於 5%
> **正解 A、B、C、D**：混合防霧預熱（A）、盤管迎風面速限制防帶水（B）、轉輪後冷（C）與台灣高濕球對 DEC/IEC 之限制（D）皆符合空氣處理設計準則。
> E 錯在有除濕潛熱時若僅套用顯熱公式與 1.2 密度，容量低估誤差可達 10–60%。
> 出處：ASHRAE Handbook—Fundamentals & Systems and Equipment。

# 題組：某無塵室 MAU 機組送審文件審查（以下 3 題共用此情境）
某無塵室新建工程提送外氣空調箱（MAU）送審計算書與機組配置圖，包含夏季、過渡季與冬季各段狀態點表、冷卻盤管選型、蒸汽加濕器配置及露點控制邏輯說明。

## [送審] 業主審查各工況狀態點表時，若在表中發現「某點乾球 24 °C、濕球 25 °C」或「純加熱盤管前後含濕量 W 由 8.5 g/kg' 變為 11.2 g/kg'」，依快速抓錯原則應如何判定？
level: 2
- [ ] 屬於高海拔修正後的正常現象，可直接核定
- [x] 違反物理自洽條件（WB ≤ DB 且顯熱段 W 不變），狀態點表顯然拼湊有誤，應退回重新計算補正
- [ ] 僅需在施工階段調整感測器校正值即可修正
- [ ] 代表該加熱盤管具備額外加濕功能，屬於設計優化
> **正解 B**：任何濕空氣狀態點均須滿足 $\text{WB} \le \text{DB}$、$\text{DP} \le \text{WB}$，且純顯熱加熱或冷卻（未達露點）過程含濕量 $W$ 必須保持不變。送審表出現 $\text{WB} > \text{DB}$ 或顯熱段 $W$ 改變，代表計算書數據拼湊錯誤，必須退回補正。
> A 錯在高海拔仍須遵守 $\text{WB} \le \text{DB}$ 與顯熱 $W$ 守恆；C、D 皆不合熱力學基本物理。
> 出處：業主方送審審查實務；ASHRAE Handbook—Fundamentals。

## [送審] 審查此 MAU 機組配置圖時，發現蒸汽加濕器噴管下游僅預留 0.3 m 即緊接中效濾網與送風溫濕度感測器，未達原廠吸收距離要求（0.9–2.5 m），最正確的審查意見為何？
level: 1
- [ ] 要求提高蒸汽供汽壓力至 10 bar 以上以縮短吸收距離
- [x] 退回要求補充原廠吸收距離計算書並拉長無障礙直管段，避免未汽化水氣撞擊下游濾網或感測器造成結露損壞
- [ ] 要求將蒸汽加濕器移至預冷盤管上游即可解決
- [ ] 同意核可，並要求刪除高濕上限開關以防誤動作
> **正解 B**：蒸汽噴入空氣需一段無障礙直管距離（吸收距離依型錄常見 0.9–2.5 m）完成汽化混合。吸收距離不足會導致下游濾網受潮破損長黴、感測器讀值失真震盪。
> A 無法取代原廠吸收距離結構段長；C 錯在移至冷盤上游會在除濕時全部冷凝浪費；D 錯在刪除高濕上限開關會喪失安全連鎖。
> 出處：ASHRAE Handbook—Systems and Equipment；業主方送審審查實務。

## [送審] 審查此 MAU 除濕控制邏輯時，發現廠商規劃以「冷盤管出口一般電容式 RH 感測器（RH > 90% 近飽和區）」直接控制冰水閥與再熱閥，業主方應如何提出審查意見？
level: 3
- [ ] 同意採用，因為電容式 RH 感測器在 95% RH 附近精度最高且完全不會漂移
- [x] 退回要求改以「露點（DP）或含濕量」作為除濕控制基準（如冷鏡式或高精度露點感測器），避免近飽和區誤差放大及冷卻與再熱互追耗能
- [ ] 要求將冷盤後 RH 感測器直接貼附在冷盤管銅管鰭片上量測
- [ ] 改用外氣乾球溫度感測器直接控制再熱閥開度
> **正解 B**：一般電容式 RH 感測器（±2–3% RH）在超過 90% RH 的近飽和區誤差急劇放大且極易受潮漂移；且除濕控制若只看 RH 而非露點（DP），極易造成冷卻與再熱閥門互追浪費能源。
> A、C 皆會導致控制失真與結露；D 無法控制送風露點。
> 出處：ASHRAE Handbook—Applications；業主方送審審查實務。

# /題組

## [施工] 現場施工安裝時，負壓段空調箱（風機位於盤管下游抽風）的冷凝水滴水盤排水管必須施作「存水彎（水封）」，其最主要的目的與高度原則為何？
level: 1
- [ ] 為了增加冷凝水的重力排水流速
- [x] 阻隔機組負壓將外部空氣從排水管倒吸入機內，防止冷凝水排不出而淹溢或被風吹飛；水封總高度須大於最大負壓（mmAq）並加安全裕度
- [ ] 為了過濾冷凝水中的鐵鏽與灰塵顆粒
- [ ] 為了降低冷凝水排放時的溫度
> **正解 B**：負壓段空調箱內部壓力低於大氣壓，若排水管未設足夠高度的水封，外部空氣會經由排水管被倒吸入滴水盤，造成冷凝水無法重力排出、盤內積水淹溢或水滴被高速氣流吹入下游濾網。
> A、C、D 皆非負壓段水封之物理目的。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；現場施工查驗實務。

## [施工] 下圖為某空調箱（AHU）現場內部安裝與感測器配置檢查示意圖，圖中標示 ①～④ 四處施工細節，請問哪一處違反施工安裝規範，且必須在「封箱前內部檢驗（Hold Point）」階段攔截改正？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="空調箱內部混合段、冷盤、水封與加濕段施工檢查示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <rect x="30" y="50" width="500" height="160" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="52" y="135" font-size="13" font-weight="700" fill="var(--brand)">進風 →</text>
  <rect x="115" y="70" width="22" height="120" fill="var(--grid2)" stroke="var(--ink)"/>
  <text x="126" y="42" text-anchor="middle" font-size="12" fill="var(--ink)">靜態混合器</text>
  <circle cx="126" cy="130" r="11" fill="var(--brand)"/>
  <text x="126" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <rect x="200" y="65" width="32" height="125" fill="var(--cold)" fill-opacity="0.25" stroke="var(--cold)" stroke-width="2"/>
  <text x="216" y="42" text-anchor="middle" font-size="12" fill="var(--ink)">冷盤與擋水板</text>
  <path d="M216 210 L216 250 A12 12 0 0 0 240 250 L240 232 L265 232" fill="none" stroke="var(--cold)" stroke-width="3"/>
  <text x="242" y="280" text-anchor="middle" font-size="12" fill="var(--ok)">負壓段深水封</text>
  <circle cx="255" cy="252" r="11" fill="var(--brand)"/>
  <text x="255" y="256" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <line x1="330" y1="65" x2="330" y2="195" stroke="var(--hot)" stroke-width="3"/>
  <text x="330" y="42" text-anchor="middle" font-size="12" fill="var(--ink)">蒸汽加濕噴管</text>
  <rect x="358" y="65" width="20" height="130" fill="var(--hot)" fill-opacity="0.2" stroke="var(--hot)" stroke-width="2"/>
  <text x="385" y="232" text-anchor="middle" font-size="12" fill="var(--hot)">緊貼 0.2 m 設濾網</text>
  <circle cx="368" cy="130" r="11" fill="var(--brand)"/>
  <text x="368" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <rect x="465" y="65" width="38" height="130" fill="var(--grid2)" stroke="var(--ink)"/>
  <text x="484" y="42" text-anchor="middle" font-size="12" fill="var(--ink)">送風機段</text>
  <line x1="518" y1="100" x2="518" y2="160" stroke="var(--ok)" stroke-width="2.5"/>
  <circle cx="518" cy="130" r="11" fill="var(--brand)"/>
  <text x="518" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
  <text x="492" y="232" text-anchor="middle" font-size="12" fill="var(--ink)">插入斷面中央測溫</text>
</svg>
```
- [ ] ① 混合段內安裝靜態混合器並固定牢固
- [ ] ② 冷盤管滴水盤下方施作具足夠深度之負壓段水封存水彎
- [x] ③ 蒸汽加濕噴管下游僅 0.2 m 處即緊貼安裝濾網，未保留足夠吸收距離
- [ ] ④ 風管插入式溫度感測器插至風管斷面中央區域避開管壁邊界層
> **正解 C**：標示 ③ 中蒸汽加濕噴管下游僅留 0.2 m 即設置濾網，遠小於原廠吸收距離（常見 0.9–2.5 m），未完全汽化的水氣將直接撞擊濾網表面造成結露破損與長黴，必須在封箱前 Hold Point 攔截修正。
> ①、②、④ 皆符合正確施工規範。
> 出處：ASHRAE Handbook—Systems and Equipment；封箱前內部檢驗 Hold Point 實務。

## [施工] 關於空調系統溫濕度／露點感測器現場安裝與配線施工，下列哪些做法是正確的？（複選）
level: 3
- [x] 外氣溫濕度感測器須加裝百葉式輻射遮罩（Radiation Shield），並避開冷卻水塔排風飄水與熱排氣口
- [x] 長距離 4–20 mA 類比訊號線須採屏蔽雙絞線，並僅於控制盤（DDC 側）單點接地，與動力線及 VFD 輸出線分槽敷設
- [x] 大斷面混合空氣或冷盤後之溫度量測，應採用平均式溫度感測器沿斷面蛇行佈設，且不可緊貼盤管鰭片
- [ ] 風管插入式感測器應盡量貼近風管內壁安裝，且可設於彎頭內側以節省空間
- [ ] 電容式 RH 感測器出廠附帶的防塵保護蓋在點對點測試時應永久保留不拆除，以延長元件壽命
> **正解 A、B、C**：外氣遮罩與避水塔（A）、4–20 mA 單點接地防接地迴路（B）、大斷面平均式佈設（C）皆為正確施工規範。
> D 錯在感測元件須位於斷面中央並有直管段，避開管壁邊界層與彎頭渦流區；E 錯在出廠防塵保護套若未拆除將導致感測器反應遲緩與讀值失真。
> 出處：ASHRAE Handbook—Fundamentals；IEC 60751；現場儀控施工實務。

## [試車] 試車階段檢查空氣混合箱「是否分層（Stratification）」的實務驗證方法為何？
level: 2
- [ ] 僅讀取 BMS 畫面上單一支回風溫度感測器的讀值即可
- [x] 在混合段後、盤管前之斷面進行多點網格溫度掃描，確認最大溫差在容許範圍內（如 ≤ ±1.5 °C）
- [ ] 將外氣風門完全關閉後量測冰水回水溫度
- [ ] 直接以手觸摸空調箱外殼保溫表面溫度判斷
> **正解 B**：混合段氣流若發生分層，單點感測器極易被局部氣流蒙蔽，冬季冷風分層將導致盤管局部結凍跳機或防凍開關誤報；實務必須在混合後、盤管前斷面進行多點格點掃描，確認最大溫差在容許範圍（常見 ≤ ±1.5 °C）內。
> A 無法察覺斷面分層；C、D 無法量測混合均勻度。
> 出處：ASHRAE Guideline 0 / 111；NEBB TAB 程序實務。

## [試車] TAB 量測某冷卻除濕盤管風量為 20,000 CMH，實測入口空氣 27 °C、60% RH（$h_1 \approx 61.40\text{ kJ/kg}'$、$v_1 \approx 0.8686\text{ m}^3\text{/kg}'$），出口空氣 14 °C、95% RH（$h_2 \approx 38.00\text{ kJ/kg}'$）。計算該盤管空氣側總冷量約為多少 kW？
level: 2
answer: 150 ± 5 kW
> **正解 149.7 kW**：先以入口比容求乾空氣質量流率：
> $\dot{m} = 20{,}000 / 3{,}600 / 0.8686 \approx 6.396\text{ kg}'\text{/s}$。
> 再求空氣側總冷量：$Q_{\text{air}} = 6.396 \times (61.40 - 38.00) \approx 149.7\text{ kW}$。
> 試車時須將此值與水側熱量 $Q_{\text{water}} = 1.163 \times V \times \Delta T$ 比對；若兩者差異過大，應優先檢查風量量測與近飽和出口濕度（建議以冷鏡露點儀複核）。
> 出處：ASHRAE Standard 111；`js/core/psychro.js`。

## [試車] L5 試車執行冷卻除濕盤管空水雙側熱平衡驗算時，發現空氣側實測焓差冷量與水側實測冷量差異達 16%，現場工程師最合理的優先排查步驟為何？
level: 3
- [ ] 立即認定盤管製造瑕疵能力不足，要求廠商拆除更換盤管
- [x] 優先複核風量皮托管斷面量測、以校驗冷鏡露點儀複核近飽和出口濕度、檢查水側溫差是否過小放大誤差，並量測冷凝水量作第三方驗證
- [ ] 直接把各點實測相對濕度（RH）算術平均後重新代入計算
- [ ] 將所有水側流量計數值乘以 1.15 進行修正即可結案
> **正解 B**：空水熱平衡差異過大時，八成以上源於現場量測誤差而非盤管本身瑕疵：① 風量皮托管斷面誤差最常見；② 出口 RH > 90% 時手持電容計誤差急劇放大，須用冷鏡露點儀或通風乾濕球計複核；③ 水側 ΔT 過小時 0.2 K 誤差即可造成約 7% 冷量誤差；④ 可量測單位時間冷凝水量（kg/h）反算潛熱作第三方交叉驗證。
> A 未排查量測即拆換過於武斷；C 錯在 RH 為非線性函數不可直接平均，須先換算 W 與 h；D 屬造假行為。
> 出處：ASHRAE Standard 111 / 41.6；NEBB TAB 實務。

## [維運] 維運期間發現某冷卻盤管出風乾球溫度已達設定值，但下游空間相對濕度仍持續偏高，現場應優先檢查哪些項目？
level: 1
- [ ] 冰水主機與冰水泵是否反轉
- [x] 擋水板是否帶水飛濺（Carry-over）、冰水控制閥是否關閉不嚴內漏，或高濕外氣風門是否旁通漏風
- [ ] 下游再熱盤管容量是否選型過大
- [ ] 送風機轉速是否低於 50 Hz
> **正解 B**：送風乾球溫度達標但空間濕度偏高，代表送風含濕量 W 未降至目標露點；常見原因為擋水板帶水飛濺、盤管表面未低於露點、或未經除濕的高濕外氣經風門縫隙旁通進入下游。
> A 會導致溫度也無法達標；C 再熱過大只會讓溫度升高而 RH 下降；D 降低風速通常反而延長接觸時間利於除濕。
> 出處：ASHRAE Handbook—Applications；空氣處理異常排查實務。

## [維運] 某維運人員將 BMS 上冷卻盤管後與再熱盤管後的溫濕度趨勢點繪製於空氣線圖上（如下圖）。盤管設定純顯熱再熱將空氣由 13 °C 加熱至 18 °C，但 BMS 讀值卻顯示再熱後含濕量 $W$ 反而上升約 0.8 g/kg'。針對此現象，最優先懷疑的原因為何？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="冷盤後與再熱後 BMS 狀態點在空氣線圖上 W 異常上升診斷圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <line x1="65" y1="250" x2="505" y2="250" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="505" y1="35" x2="505" y2="250" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M90 235 Q185 190 250 40" fill="none" stroke="var(--cold)" stroke-width="2.2"/>
  <text x="155" y="95" font-size="12" fill="var(--cold)">飽和線</text>
  <text x="285" y="282" text-anchor="middle" font-size="13" fill="var(--ink)">乾球溫度 DB（°C）</text>
  <text x="538" y="142" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 538 142)">含濕量 W（g/kg'）</text>
  <circle cx="195" cy="175" r="5.5" fill="var(--brand)"/>
  <text x="188" y="164" text-anchor="end" font-size="12" font-weight="700" fill="var(--ink)">冷盤後 (13°C, 95% RH)</text>
  <line x1="195" y1="175" x2="365" y2="175" stroke="var(--ok)" stroke-width="2.2" stroke-dasharray="6 4"/>
  <circle cx="365" cy="175" r="5" fill="var(--ok)"/>
  <text x="374" y="180" font-size="12" fill="var(--ok)">理論純顯熱再熱點 (18°C, W 不變)</text>
  <line x1="195" y1="175" x2="365" y2="132" stroke="var(--hot)" stroke-width="2.6"/>
  <polygon points="365,132 353,130 356,140" fill="var(--hot)"/>
  <circle cx="365" cy="132" r="5.5" fill="var(--hot)"/>
  <text x="365" y="120" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">BMS 實測再熱後 (18°C, 75% RH)</text>
</svg>
```
- [x] 其中一支濕度感測器發生漂移（冷盤後近飽和處的電容式感測器最常見），其次需查加濕閥內漏或擋水板帶水
- [ ] 再熱盤管加熱量過大，導致水分從空氣中自行生成
- [ ] 純顯熱加熱過程中，空氣乾球溫度上升必然使含濕量 W 同步增加
- [ ] 冰水盤管結垢導致冷盤後水溫過低
> **正解 A**：純顯熱再熱過程含濕量 $W$ 必須保持不變（沿水平線移動）。圖中實測點偏離水平線向上方移動，代表其中一支濕度感測器發生讀值漂移（尤以長期處於 95% RH 近飽和區的冷盤後電容式感測器最常漂移），其次則須檢查加濕閥內漏或冷盤擋水板帶水，應以參考儀器現場比對抓出漂移點。
> B、C 違反質量守恆與顯熱加熱不改變 W 之物理定律；D 結垢會使冷盤後溫度偏高而非造成純顯熱段 W 憑空增加。
> 出處：ASHRAE Handbook—Applications；ASHRAE 41.6；BMS 過程線診斷實務。

## [維運] 關於空氣處理系統（AHU/MAU）之換季保養與長期停機管理，下列敘述何者正確？
level: 3
- [ ] 入夏前僅需更換初效濾網，露點感測器不需校正且滴水盤水封可維持乾燥
- [x] 入夏前應清洗冷盤與擋水板並校正露點感測器；入冬前應測試防凍開關、混合風門密閉性及保養加濕器疏水閥；長期停機應排空加濕器與水盤，復機前務必重新注滿負壓段水封
- [ ] 長期停機期間應保持蒸汽加濕器水盤滿水浸泡，避免墊片乾燥
- [ ] 外氣感測器屬免校正元件，使用十年內不需與參考儀器或氣象站比對
> **正解 B**：換季保養須針對季節風險：入夏前確保除濕與排水順暢（洗盤管、通水封、校露點）；入冬前防凍與補濕（測防凍開關、查風門密閉性、清加濕器水垢與疏水閥）；長期停機排空積水防滋生退伍軍人菌等微生物，復機前必注滿負壓段水封防倒吸空氣。
> A、C、D 皆會導致衛生風險、冬季結凍或感測漂移能耗浪費。
> 出處：ASHRAE/ACCA Standard 180；空氣處理系統 O&M 換季保養實務。
