---
title: 管路 · 閥件 · 保溫
---

## [原理] 進行乙二醇／丙二醇水溶液（如 PG25）管路壓降計算時，為何不可使用 Hazen-Williams 公式？
level: 1
- [ ] Hazen-Williams 公式僅適用於壓縮空氣與蒸汽等氣體管路
- [x] Hazen-Williams 為常溫純水的經驗公式，未納入黏度變化修正，應用於黏度較高的乙二醇會嚴重低估壓降
- [ ] Hazen-Williams 公式無法計算碳鋼管材的摩擦損失
- [ ] Hazen-Williams 公式會將乙二醇管路壓降高估達十倍以上
> **正解 B**：Hazen-Williams 僅為常溫純水的經驗式，未反映流體動力黏度（μ）與密度（ρ）隨溫度及濃度的劇烈變化；乙二醇溶液黏度遠高於純水，套用該式會嚴重低估壓降，應改用 Darcy-Weisbach 公式搭配 Colebrook 或 Swamee-Jain 摩擦係數計算。
> Hazen-Williams 本即用於常溫水管而非氣體（A 錯）；可透過 C 值計算碳鋼純水管（C 錯）；其誤差為低估而非高估十倍（D 錯）。
> 出處：ASHRAE Handbook—Fundamentals「Pipe Sizing」。

## [原理] 某 DN150 Sch 40 碳鋼管（內徑 D = 0.1541 m）輸送 20 °C 純水（ρ = 998.2 kg/m³、μ = 0.001002 Pa·s），設計體積流量為 120 m³/h。試求管內平均流速 v 約為多少 m/s？
level: 2
answer: 1.79 ± 0.03 m/s
> **正解 1.79 m/s**：先將流量換算為國際單位 Q = 120 / 3,600 = 0.03333 m³/s。再計算管內截面積 A = π× D² / 4 = π× 0.1541² / 4 ≈ 0.01865 m²。最後求平均流速 v = Q / A = 0.03333 / 0.01865 ≈ 1.787 m/s（約 1.79 m/s，符合冰水幹管常見流速範圍）。
> 計算時切勿將公稱管徑 DN150（0.150 m）直接替代實際內徑 0.1541 m。
> 出處：ASHRAE Handbook—Fundamentals「Fluid Flow」。

## [原理] 下圖為「一次定流量＋二次變流量」冰水系統的 Common Pipe（解耦共管）水力架構圖。若運轉中 BMS 測得二次側供水溫度 T₂ 持續高於一次側冰機出水溫度 T₁（T₂ > T₁ + 0.5 K），此現象代表什麼意義與處置？
level: 2
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="Common Pipe 一次側與二次側解耦共管水力架構示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="25" y="60" width="110" height="140" rx="8" fill="var(--panel)" stroke="var(--cold)" stroke-width="2"/>
  <text x="80" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">一次側冷源</text>
  <text x="80" y="142" text-anchor="middle" font-size="12" fill="var(--cold)">Q1 定流量</text>
  <line x1="135" y1="85" x2="425" y2="85" stroke="var(--cold)" stroke-width="3.5"/>
  <line x1="425" y1="175" x2="135" y2="175" stroke="var(--hot)" stroke-width="3.5"/>
  <line x1="265" y1="85" x2="265" y2="175" stroke="var(--brand)" stroke-width="6"/>
  <rect x="200" y="110" width="130" height="38" rx="6" fill="var(--bg)" stroke="var(--brand)" stroke-width="1.8"/>
  <text x="265" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">Common Pipe</text>
  <circle cx="365" cy="85" r="14" fill="var(--bg)" stroke="var(--cold)" stroke-width="2.2"/>
  <text x="365" y="89" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">P2</text>
  <text x="365" y="62" text-anchor="middle" font-size="12" fill="var(--cold)">二次泵 Q2</text>
  <rect x="425" y="60" width="110" height="140" rx="8" fill="var(--panel)" stroke="var(--hot)" stroke-width="2"/>
  <text x="480" y="120" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">二次側末端</text>
  <text x="480" y="142" text-anchor="middle" font-size="12" fill="var(--mute)">FWU / CDU</text>
  <text x="195" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)">T1</text>
  <text x="320" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)">T2</text>
  <text x="280" y="235" text-anchor="middle" font-size="12" fill="var(--ink)">長 ≥ 3–5D · 壓損 &lt; 3 kPa · 嚴禁裝閥</text>
  <text x="280" y="258" text-anchor="middle" font-size="12" fill="var(--mute)">異常狀況：T2 &gt; T1 + 0.5 K</text>
</svg>
```
- [ ] 代表一次側流量遠大於二次側流量，屬於正常的過冷旁通現象
- [x] 代表二次側總流量大於一次側總流量（Q₂ > Q₁），Common Pipe 發生逆流，高溫二次回水混入二次供水，應加開冰水機與一次泵
- [ ] 代表 Common Pipe 內的止回閥卡在全開位置，應立即關閉該閥
- [ ] 代表末端盤管熱負荷過低，應調降一次側冰水泵轉速
> **正解 B**：正常運轉下應維持 Q₁ > Q₂，使部分低溫一次水經 Common Pipe 旁通回一次側；當 Q₂ > Q₁ 時，高溫二次回水會自下而上逆流混入二次供水，造成 T₂ > T₁ 並誘發低 ΔT 症候群，此時必須加開冰水機與一次泵。
> Q₁ > Q₂ 時 T₂ 應約等於 T₁（A 錯）；Common Pipe 上嚴禁裝設任何止回閥或關斷閥（C 錯）；調降一次泵流量只會讓逆流更嚴重（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Hydronic Heating and Cooling」。

## [原理] 關於大型空調箱（AHU / FWU）採用「能量閥（Energy Valve）」搭配低 ΔT 管理之工作原理與功能，下列敘述哪些正確？（複選）
level: 2
- [x] 能量閥整合調節閥、超音波流量計與供回水雙溫度計，可即時計算並回傳熱功率 P = 1.163 × V × ΔT
- [x] 當末端盤管低載或結垢發生流量溢流（Overflow）導致 ΔT 低於設定下限時，控制器可自動限制最大流量，逼迫充分換熱
- [x] 透過長期比對閥位開度、流量與 ΔT 趨勢，可診斷盤管是否結垢或管內是否夾帶氣泡
- [ ] 能量閥屬於純機械彈簧式定流量閥，不需電源與通訊即可與 BMS 進行熱功率直控
> **正解 A、B、C**：能量閥結合超音波流量計、雙溫感測器與電動調節閥，能直接計算熱功率 kW、執行強制防低 ΔT 管理消除低 ΔT 症候群，並藉由數據趨勢進行氣泡與結垢診斷。
> 能量閥內含微處理器、超音波流量計與電動執行器，必須供電並透過 BACnet/Modbus 與 BMS 通訊（D 錯）。
> 出處：ASHRAE Handbook；能量閥應用與低 ΔT 管理指引。

## [設計] 某純水空調箱支管設計流量為 36 m³/h（約 158.5 gpm），為維持閥權度 N ≥ 0.40，設定電動二通調節閥全開壓降為 35 kPa（約 5.08 psi）。試求該調節閥所需流量係數 C_v 約為多少？
level: 2
answer: 70.3 ± 2
> **正解 70.3**：純水比重 SG = 1.0，代入閥門流量係數公式 C_v = Q_gpm / √(ΔP_psi / SG) = 158.5 / √(5.08 / 1.0) = 158.5 / 2.254 ≈ 70.3（對照型錄常選小於支管管徑 1–2 號的閥門）。
> 若未計算 C_v 而直接依管徑等徑選閥，會造成閥權度過低（N < 0.1），使系統在低開度即通過大部分流量而劇烈震盪。
> 出處：ASHRAE Handbook—Fundamentals；調節閥選型計算式。

## [設計] 承第 2 題（DN150 Sch 40 碳鋼管內徑 D = 0.1541 m、流量 120 m³/h、20 °C 純水 ρ = 998.2 kg/m³，管內平均流速 v ≈ 1.787 m/s），若以 Swamee-Jain 算出摩擦係數 f ≈ 0.01715，其 Darcy-Weisbach 比摩阻 ΔP / L 約為多少 Pa/m？
level: 3
answer: 177 ± 5 Pa/m
> **正解 177 Pa/m**：代入 Darcy-Weisbach 單位長度壓降公式 ΔP / L = f × (ρ× v²) / (2 × D) = 0.01715 × (998.2 × 1.787²) / (2 × 0.1541) = 0.01715 × 3,187.6 / 0.3082 ≈ 177.4 Pa/m，落於 ASHRAE 建議之 100–400 Pa/m 設計區間內。
> 計算時注意分子分母單位一致性（Pa/m 對應 kg/m³、m/s 與 m）。
> 出處：ASHRAE Handbook—Fundamentals「Pipe Sizing」。

## [設計] 某冰水機房管路最不利迴路總長為 150 m，平均比摩阻為 220 Pa/m，局部阻力（彎頭、三通、閥件）估算為沿程阻力的 30%。該段管路總壓降約為多少 kPa？
level: 2
answer: 42.9 ± 0.5 kPa
> **正解 42.9 kPa**：先計算沿程壓降 ΔP_straight = 150 × 220 = 33,000 Pa = 33 kPa。再加計 30% 局部阻力，總壓降 ΔP_total = 33 × (1 + 0.30) = 42.9 kPa。
> 實務設計最不利迴路總揚程時，還須加上設備壓降與控制閥（如 PICV）最低啟動壓差。
> 出處：ASHRAE Handbook—Fundamentals「Pipe Sizing」。

## [設計] 下圖比較「異程式（Direct Return）」與「同程式（Reverse Return）」管路配置。若三組等壓降末端機櫃採左圖「異程式」配置且未設置平衡閥或 PICV，最可能發生下列何種水力問題？
level: 2
```svg
<svg viewBox="0 0 560 240" role="img" aria-label="異程式與同程式管路配置水力平衡比較圖">
  <rect x="0" y="0" width="560" height="240" fill="var(--bg)"/>
  <rect x="14" y="14" width="258" height="212" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="143" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">異程式（Direct Return）</text>
  <line x1="32" y1="68" x2="245" y2="68" stroke="var(--cold)" stroke-width="3"/>
  <line x1="245" y1="176" x2="32" y2="176" stroke="var(--hot)" stroke-width="3"/>
  <line x1="72" y1="68" x2="72" y2="176" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="145" y1="68" x2="145" y2="176" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="220" y1="68" x2="220" y2="176" stroke="var(--ink)" stroke-width="1.8"/>
  <rect x="52" y="104" width="40" height="34" rx="5" fill="var(--bg)" stroke="var(--cold)" stroke-width="1.8"/><text x="72" y="125" text-anchor="middle" font-size="12" fill="var(--ink)">末端1</text>
  <rect x="125" y="104" width="40" height="34" rx="5" fill="var(--bg)" stroke="var(--cold)" stroke-width="1.8"/><text x="145" y="125" text-anchor="middle" font-size="12" fill="var(--ink)">末端2</text>
  <rect x="200" y="104" width="40" height="34" rx="5" fill="var(--bg)" stroke="var(--cold)" stroke-width="1.8"/><text x="220" y="125" text-anchor="middle" font-size="12" fill="var(--ink)">末端3</text>

  <rect x="288" y="14" width="258" height="212" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="417" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">同程式（Reverse Return）</text>
  <line x1="306" y1="68" x2="500" y2="68" stroke="var(--cold)" stroke-width="3"/>
  <path d="M346 176 L526 176 L526 202 L306 202" fill="none" stroke="var(--hot)" stroke-width="3"/>
  <line x1="346" y1="68" x2="346" y2="176" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="418" y1="68" x2="418" y2="176" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="490" y1="68" x2="490" y2="176" stroke="var(--ink)" stroke-width="1.8"/>
  <rect x="326" y="104" width="40" height="34" rx="5" fill="var(--bg)" stroke="var(--ok)" stroke-width="1.8"/><text x="346" y="125" text-anchor="middle" font-size="12" fill="var(--ink)">末端1</text>
  <rect x="398" y="104" width="40" height="34" rx="5" fill="var(--bg)" stroke="var(--ok)" stroke-width="1.8"/><text x="418" y="125" text-anchor="middle" font-size="12" fill="var(--ink)">末端2</text>
  <rect x="470" y="104" width="40" height="34" rx="5" fill="var(--bg)" stroke="var(--ok)" stroke-width="1.8"/><text x="490" y="125" text-anchor="middle" font-size="12" fill="var(--ink)">末端3</text>
</svg>
```
- [ ] 末端 3 迴路最短導致過流搶水，末端 1 壓差過小而嚴重欠流
- [x] 末端 1 供回水迴路最短、壓差最大導致過流搶水，末端 3 壓差最小而易欠流
- [ ] 異程式三組末端總管路長度完全相等，不需任何平衡閥即可天然平衡
- [ ] 異程式與同程式的管材用量完全相同，僅施工方向相反
> **正解 B**：異程式（Direct Return）中，最靠近冷源的末端 1 供回水總管路最短、壓損最小，可用壓差遠大於末端 3，未設平衡閥或 PICV 時會發生末端 1 過流搶水、末端 3 欠流過溫。
> 末端 1 才是短迴路（A 錯）；各支路總長相近、先天平衡的是右圖同程式（C 錯）；同程式多了一段回水幹管，管材與空間需求較高（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Hydronic Design」。

# 題組：某資料中心冰水與液冷管路送審審查（以下 3 題共用此情境）
某資料中心工程案正進行機電管路與閥件送審審查，系統包含碳鋼冰水幹管（FWS）與不鏽鋼二次側液冷管路（TCS），末端採用變流量設計並規劃穿越非空調管道間。業主代表依圖說與計算書逐項檢核。

## [送審] 審查變流量空調箱支路閥組圖說時，發現承商於「電動二通比例調節閥」同一支路上串接了一顆「動態定流量平衡閥」。業主方應如何處置？
level: 2
- [ ] 同意核定，因動態定流量閥可協助維持該支路在滿載時不超流
- [x] 退回修正，指出二通調節閥關小降載時，動態定流量閥會強行開大維持固定流量，兩閥互相抵觸導致控制失靈，應改用單顆 PICV 或能量閥
- [ ] 同意核定，但要求將動態定流量閥改裝於電動二通閥的上游側
- [ ] 退回修正，要求將電動二通比例閥拆除，僅保留動態定流量閥即可
> **正解 B**：變流量支路嚴禁串接動態定流量平衡閥；當二通閥依負載關小時，定流量閥會自動開大試圖撐住設定流量，兩閥互搶壓差造成控溫完全失靈，應改採壓差無關控制閥（PICV）、能量閥或「二通閥＋壓差控制閥（DPCV）」。
> 上游或下游串接都會打架（C 錯）；拆除二通閥會喪失變流量溫控能力並引發低 ΔT 症候群（D 錯）。
> 出處：ASHRAE Handbook；變流量水力平衡閥選用禁忌。

## [送審] 審查不鏽鋼 TCS 管路與碳鋼冰水系統（或熱交換器）介面法蘭圖面時，發現兩者直接以一般法蘭對鎖，業主方最合適的審查意見為何？
level: 2
- [ ] 建議中間改用熱浸鍍鋅鋼管作為過渡段即可解決腐蝕問題
- [x] 請貴公司於異種金屬連接處補充設置絕緣法蘭組（Dielectric Flange Kit），防止電偶腐蝕加速碳鋼側局部穿孔
- [ ] 碳鋼與不鏽鋼皆屬鐵基合金，可直接對鎖不影響耐蝕壽命
- [ ] 要求施工時於法蘭外部塗刷防鏽油漆即可防止管內電偶腐蝕
> **正解 B**：碳鋼與不鏽鋼在水中直接電性接觸會形成電偶電池，使電位較低的碳鋼側加速局部腐蝕穿孔，必須設置含絕緣墊片與螺栓絕緣套管的絕緣法蘭組。
> 液冷 TCS 嚴禁使用鍍鋅管，且鍍鋅層在水中亦會剝落或反轉腐蝕（A 錯）；兩者電位差顯著不可直連（C 錯）；外部塗漆無法阻斷內部金屬接觸與水中離子導通（D 錯）。
> 出處：ASHRAE Handbook—HVAC Applications「Corrosion Control」；管路介面審查實務。

## [送審] 審查冰水管路「防結露保溫計算書」與「水泵揚程計算書」時，發現承商僅依 ASHRAE 90.1 最低節能厚度選用保溫，且水力計算書漏計末端 PICV 最低啟動壓差。下列審查判斷何者正確？
level: 3
- [ ] 保溫厚度滿足節能最低要求即可，不需檢核防結露；PICV 壓差可由安全餘裕吸收
- [x] 應退回補正：保溫須採案場最嚴苛非空調管道間高溫高濕條件檢核防結露並與節能厚度取大值；PICV 最低啟動壓差（常見 15–35 kPa）須納入最不利迴路水泵揚程
- [ ] 僅需對 DN200 以上大管徑檢核防結露即可，小管徑保溫統一採用 13 mm
- [ ] PICV 屬於自力式調節閥不消耗任何水頭壓降，故水力計算書無需計入
> **正解 B**：非空調管道間於梅雨季濕度常達 85–90%，防結露所需保溫厚度常大於節能法規最低厚度，且須逐管徑檢核取大值；PICV 內部壓差補償機構本身需要最低啟動壓差（通常 15–35 kPa）才能維持等壓差控制，漏計會導致最不利末端流量不足。
> 小管徑曲率散熱與結露風險仍須計算（C 錯）；PICV 必定產生基本閥體壓降（D 錯）。
> 出處：ASHRAE Handbook—Fundamentals「Insulation」；PICV 選型規範。

# /題組

## [施工] 觀察下圖 Y 型過濾器的四種安裝示意，哪幾種安裝方式是「正確」的？（複選）
level: 1
```svg
<svg viewBox="0 0 560 220" role="img" aria-label="Y型過濾器水平與垂直管路四種安裝方向示意圖">
  <rect x="0" y="0" width="560" height="220" fill="var(--bg)"/>
  <rect x="14" y="14" width="125" height="192" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="76" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">A 水平朝下</text>
  <line x1="26" y1="95" x2="126" y2="95" stroke="var(--cold)" stroke-width="3.5"/>
  <path d="M62 95 L78 128 L92 120 L76 95" fill="var(--panel)" stroke="var(--brand)" stroke-width="2.2"/>
  <text x="76" y="165" text-anchor="middle" font-size="12" fill="var(--mute)">流向 →</text>

  <rect x="150" y="14" width="125" height="192" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="212" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">B 水平朝上</text>
  <line x1="162" y1="125" x2="262" y2="125" stroke="var(--cold)" stroke-width="3.5"/>
  <path d="M198 125 L214 92 L228 100 L212 125" fill="var(--panel)" stroke="var(--brand)" stroke-width="2.2"/>
  <text x="212" y="165" text-anchor="middle" font-size="12" fill="var(--mute)">流向 →</text>

  <rect x="286" y="14" width="125" height="192" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="348" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">C 垂直向下流</text>
  <line x1="330" y1="55" x2="330" y2="165" stroke="var(--cold)" stroke-width="3.5"/>
  <path d="M330 95 L360 118 L350 130 L330 112" fill="var(--panel)" stroke="var(--brand)" stroke-width="2.2"/>
  <text x="348" y="190" text-anchor="middle" font-size="12" fill="var(--mute)">流向 ↓</text>

  <rect x="422" y="14" width="125" height="192" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <text x="484" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">D 垂直向上流</text>
  <line x1="466" y1="165" x2="466" y2="55" stroke="var(--hot)" stroke-width="3.5"/>
  <path d="M466 115 L496 92 L486 80 L466 98" fill="var(--panel)" stroke="var(--brand)" stroke-width="2.2"/>
  <text x="484" y="190" text-anchor="middle" font-size="12" fill="var(--mute)">流向 ↑</text>
</svg>
```
- [x] A：水平管網口朝下（或側下方），便於清渣且不積氣
- [ ] B：水平管網口朝正上方，方便人員由上方抽網
- [x] C：垂直管流向由上往下，雜質可留存於濾網袋內
- [ ] D：垂直管流向由下往上，停泵時雜質會自動沉降至網袋底部
> **正解 A、C**：水平管安裝 Y 型過濾器時網口必須朝下或側下方（A 對），若朝正上方（B 錯）會積聚空氣且拆網時雜質全掉回管內；垂直管只可安裝於流向由上往下的管段（C 對），若裝於由下往上的垂直管（D 錯），停泵時焊渣砂石會掉回上游管底永遠清不乾淨。
> 出處：工程施工規範；管路過濾器安裝標準。

## [施工] 冰水管路施工現場進行「保溫包覆作業」之前，最關鍵的查驗停留點（Hold Point）與管架斷冷橋要求為何？
level: 1
- [ ] 只要焊道外觀目視平整即可先包覆保溫，待日後全廠一起試壓
- [x] 必須完成靜水壓試壓（常見 1.5 倍工作壓力）合格簽認及防鏽底漆塗裝，並於冷水管架設置高密度隔熱管托後，才可施作保溫
- [ ] 系統開始送冰水運轉一週確認不結露後，再進行靜水壓試壓
- [ ] 可一邊保壓試壓一邊包覆橡塑保溫，以縮短工期
> **正解 B**：未試壓合格即包覆保溫會遮蔽焊道或法蘭微漏，導致水氣滲入保溫層造成隱蔽腐蝕；同時碳鋼管須先完成除鏽防鏽底漆，冷水管架須設高密度隔熱管托（如發泡玻璃）斷冷橋，避免吊桿結露滴水。
> 先包保溫後試壓或邊試壓邊包保溫皆屬嚴重施工違規（A、C、D 錯）。
> 出處：SMACNA / ASHRAE 管路與保溫施工規範。

## [施工] 關於資料中心二次側液冷（TCS）不鏽鋼管路與現場組裝施工，下列敘述哪些正確？（複選）
level: 2
- [x] 進行 TIG 焊接時管內必須強制通入高純度氬氣背面保護（Back Purging），防止內壁氧化產生黑渣（Sugaring）堵塞冷板微流道
- [x] 不鏽鋼管材須獨立堆放並使用專用鋼絲刷與砂輪片，嚴禁與碳鋼共用工具避免鐵粉污染引發點蝕
- [x] 能量閥與超音波流量計應避開倒 U 型管頂部氣袋，並依原廠型錄預留上 5D、下 3D 直管段，感溫棒從側面插入
- [ ] 不鏽鋼管焊道背面產生之氧化焊渣只需以一般冷水沖洗即可完全溶解去除
> **正解 A、B、C**：TCS 微流道極易被焊渣顆粒堵死，背面充氬與防碳鋼鐵屑污染是必備施工管制；能量閥避開氣袋並留足直管段可確保超音波流量計讀數不飄移。
> 高溫氧化焊渣（Sugaring）堅硬且附著於焊道背面，一般冷水沖洗無法溶解清除，且會剝落造成點蝕與堵塞（D 錯）。
> 出處：ASME B31.9 概念；能量閥安裝手冊與潔淨管路施工實務。

## [試車] 執行管路高速沖洗試車（Flushing）時，對冰水主機、CDU、板式熱交換器與能量閥／PICV 精密閥芯的處理方式，下列何者正確？
level: 1
- [ ] 全程打開設備與精密閥門一起高速沖洗，順便洗淨換熱器流道
- [x] 關閉設備進出口閥並以臨時旁通管跨接，能量閥與 PICV 閥芯先跨接隔離，以 ≥ 1.5–2.0 m/s 流速分段沖洗至水質達標
- [ ] 直接裝設 100 目以上細目濾網於主幹管進行初次粗沖洗即可
- [ ] 使用壓縮空氣吹掃管路兩次即可代替高速水沖洗
> **正解 B**：施工殘留焊渣與泥砂會直接堵死板熱或冷板微流道並刮傷 PICV 精密閥芯，初期高速沖洗（≥ 1.5–2.0 m/s 以帶出底部沉積物）必須完全旁通隔離設備與精密閥件，待濁度與總鐵達標後再裝回。
> 設備參與粗洗或未拆細網會立即堵死或打穿濾網（A、C 錯）；壓縮空氣無法有效帶出重質焊渣與油污（D 錯）。
> 出處：ASHRAE Guideline 0 / 1.1；管路沖洗與 Cx 實務。

## [試車] L4 功能測試階段，如何驗證變流量末端之 PICV（壓差無關控制閥）與能量閥感溫棒是否合格？
level: 3
- [ ] 只在系統滿載靜態下量測一次各支路流量，確認等於設計值即可
- [x] 執行變壓差試驗（如關閉一半末端）驗證 PICV 支路流量仍維持設計值 ±5% 內；零負荷下核對能量閥雙感溫棒配對溫差應 ≤ 0.1–0.2 K
- [ ] 將能量閥設定最低 ΔT 下限為 0 K，觀察流量是否能無限放大
- [ ] 拆下 PICV 閥芯在空氣中以目視檢查彈簧彈性
> **正解 B**：僅在單一工況量測無法證明壓差無關功能，必須人為改變系統壓差，確認 PICV 支路流量穩定在 ±5% 內；同時在零負荷平衡狀態下比對能量閥供回水感溫棒配對精度（≤ 0.1–0.2 K），避免 ΔT 計算失真。
> 靜態量測無法驗證變壓差補償（A 錯）；最低 ΔT 下限設為 0 K 會使低 ΔT 管理失效（C 錯）；目視無法量化流量穩定度（D 錯）。
> 出處：NEBB / AABC TAB 標準程序；能量閥原廠試車指引。

## [試車] 試車完成後於夏季高濕度條件下，如何高效率全面檢查全區冰水管路與管架是否有「潛在冷橋或保溫失效」？
level: 1
- [ ] 僅靠維運人員沿管線用手觸摸管底外護層是否冰涼
- [x] 將冰水降溫至設計最低水溫且環境高濕度時，使用紅外線熱像儀全面掃描管路、閥件、法蘭與管架
- [ ] 僅檢查機械室膨脹水箱的預充壓力錶是否維持穩定
- [ ] 量測冰水循環泵的運轉電流是否低於額定電流
> **正解 B**：紅外線熱像儀可迅速定位人眼難以察覺的穿牆套管縫隙、未設高密度管托之吊架冷橋、可拆保溫罩接縫開裂等低溫亮點，在實際結露滴水前完成修補。
> 手摸僅能抽點無法全面覆蓋高處管架（A 錯）；膨脹槽壓力與泵電流無法偵測保溫冷橋（C、D 錯）。
> 出處：ASHRAE Guideline 1.1；保溫熱像儀驗收實務。

## [維運] 維運期間若發現 BMS 顯示某空調箱能量閥的流量讀數劇烈跳動或突然歸零，現場人員應優先排查哪兩項原因？
level: 2
- [ ] 先調高冰水主機出水溫度設定值，並將該閥設定為手動全關
- [x] 檢查自動排氣閥與脫氣機確認管內是否積聚微氣泡，並檢視能量閥內建診斷碼（氣泡/訊號強度警報）與系統流速是否低於量測下限
- [ ] 直接更換該區域所有冰水泵的機械軸封與聯軸器
- [ ] 拆除能量閥保溫層並以鐵鎚敲擊閥體消除內部異物
> **正解 B**：超音波流量計對管內氣泡極為敏感，氣囊積聚、換能器結垢或流速低於量測下限皆會導致讀數跳動或歸零，應優先排查排氣/脫氣裝置與能量閥診斷碼。
> 調高冰水溫或關閥無法排除氣泡與量測異常（A 錯）；更換泵軸封或敲擊閥體既無針對性又可能損壞精密超音波測管（C、D 錯）。
> 出處：ASHRAE/ACCA Standard 180；能量閥維運手冊。

## [維運] 維運期間若發現某大型電動蝶閥每次關閉時，管路都會發出巨大撞擊聲響並劇烈震動（水錘），最應優先檢查與調整什麼？
level: 2
- [ ] 調高定壓膨脹水箱的氮氣預充壓力至安全閥起跳壓力
- [x] 檢查電動閥關閉行程時間是否過短並調慢（建議延長至 30–60 秒以上），同時檢查鄰近止回閥彈簧是否卡滯失效與管內殘留氣囊
- [ ] 拆除該閥門周邊的保溫層以降低管壁重量
- [ ] 將變頻冰水泵轉速鎖定在 60 Hz 最高轉速運轉
> **正解 B**：電動閥關閉過快會使高速水流瞬時截斷產生高壓衝擊波（水錘），延長電動閥開閉行程時間（如調慢至 30–60 秒以上）並檢修止回閥彈簧與高點排氣，可有效消除壓力突波。
> 膨脹槽調至安全閥起跳壓會造成安全閥洩漏（A 錯）；拆保溫或鎖高泵速反而會引發結露與加劇水錘動能（C、D 錯）。
> 出處：ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」。

## [維運] 運轉中的資料中心需局部新增冷卻支管但無法全區停機洩水，最安全且應優先採用的介面與復水維護程序為何？
level: 3
- [ ] 直接關閉單一蝶閥後立即切管焊接，不需洩水測試與排氣
- [x] 優先利用預留的雙重隔離閥（DBB，確認兩閥關閉且中間洩水閥無滲漏）安全接管；局部復水後須徹底排氣並補加對應比例緩蝕劑或乙二醇
- [ ] 任何含乙二醇的管段皆可不經停流確認直接進行液氮冷凍封堵
- [ ] 復水完成後不需補充藥劑，直接以大量自來水補滿即可
> **正解 B**：雙重隔離閥（DBB）可透過開啟兩閥間的洩水閥驗證無內漏後安全擴充，優於風險較高的冷凍封堵或帶壓開孔；復水後必須徹底排氣並補加藥劑/乙二醇以防稀釋或氣蝕。
> 單閥隔離切管風險極高（A 錯）；乙二醇冰點低且微流動時無法結冰封堵，直接施作極易失敗爆管（C 錯）；直接補自來水會稀釋緩蝕劑與防凍濃度（D 錯）。
> 出處：資料中心不斷電/不停水擴充（DBB）與管路維運實務。

## [原理] 標準空氣（ρ = 1.2 kg/m³）在風管內流速 10 m/s，其動壓約為多少 Pa？
level: 1
answer: 60 ± 1 Pa
> **正解 60 Pa**：VP = ρv²/2 = 1.2 × 10² / 2 = 60 Pa（可記 VP ≈ 0.6 v²）。
> 全壓 TP = 靜壓 SP + 動壓 VP。
> 出處：ASHRAE Handbook—Fundamentals「Duct Design」。

## [原理] 風管由 8 m/s 漸擴至 5 m/s 後，靜壓錶讀數上升 15 Pa。下列敘述何者正確？
level: 2
- [ ] 這段風管壓損為 −15 Pa，可抵減系統壓損
- [ ] 靜壓上升代表風機效率提高
- [x] 動壓轉回靜壓（靜壓回升），但全壓仍下降，壓損仍為正值
- [ ] 壓降與壓損是同一件事，所以這段沒有能量損失
> **正解 C**：動壓由約 38 Pa 降到 15 Pa，部分轉為靜壓，錶上靜壓變高；但全壓仍下降（算例 8 Pa），壓損要用全壓差判斷，永遠為正。
> 壓降是兩點讀數差，只有斷面相同、同高程時才等於壓損（D 錯）。
> 出處：ASHRAE Handbook—Fundamentals「Duct Design」；本站管路章「風壓與水壓基礎」。
