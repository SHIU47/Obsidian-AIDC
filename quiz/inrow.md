---
title: 列間空調 In-Row · 近端冷卻
---

## [原理] 與傳統機房周邊式 CRAH 相比，In-Row 列間空調最核心的氣流優勢為何？
level: 1
- [ ] 完全不需要安裝空氣過濾網即可長期運轉
- [x] 熱源與冷源距離僅 1–2 公尺，氣流路徑短且不依賴高架地板靜壓配風，旁通與風阻壓損大幅降低
- [ ] 冰水管路與冷凝水排水管完全不需要進入白空間機房
- [ ] 單台額定風量與冷量比大型風牆（FWU）更大
> **正解 B**：In-Row 與 IT 機櫃並排安裝、採水平前後送排風，大幅縮短氣流路徑並降低冷熱氣流旁通與摩擦壓損，特別適合無高架地板或高密度機櫃列；其代價是水路（或冷媒管）與維護作業必須進入白空間。
> A 錯在仍需空氣濾網保護盤管；C 錯在冰水/冷媒與排水管仍須進白空間；D 錯在單台容量遠小於大型 FWU。
> 出處：ASHRAE Handbook—HVAC Applications「Data Centers and Telecommunication Facilities」。

## [原理] 某列冷通道送風溫度 24.0 °C、伺服器進排風溫升 ΔT_IT = 12.0 K，若因機櫃盲板與通道封閉不良導致 25% 冷風直接旁通回流，估算進入 In-Row 的平均回風溫度約為多少 °C？
level: 2
answer: 33 ± 0.5 °C
> **正解 33.0 °C**：當 25% 冷風旁通未經伺服器加熱直接混入熱通道時，平均回風溫升比例僅剩 $(1 - 0.25) = 0.75$：
> $T_{\text{回風}} \approx T_{\text{送風}} + \Delta T_{\text{IT}} \times (1 - \text{旁通比例}) = 24.0 + 12.0 \times (1 - 0.25) = 24.0 + 9.0 = \mathbf{33.0\text{ °C}}$。
> 旁通會拉低 In-Row 回風溫度與盤管對數平均溫差，進而降低單台顯熱冷卻能力並浪費風機功耗。
> 出處：ASHRAE TC 9.9；熱通道封閉氣流混合原理。

## [原理] 下圖為熱通道封閉（HACS）機櫃列配置 In-Row 的控制迴路示意圖。關於冰水式 In-Row 較佳的「雙迴路解耦控制策略」，下列何者正確？
level: 2
```svg
<svg viewBox="0 0 560 260" role="img" aria-label="In-Row 冷通道溫度控閥與通道壓差控風扇解耦控制示意圖">
  <rect x="0" y="0" width="560" height="260" fill="var(--bg)"/>
  <rect x="35" y="45" width="490" height="55" rx="6" fill="var(--cold)" fill-opacity="0.1" stroke="var(--cold)" stroke-width="1.5"/>
  <text x="280" y="77" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">冷通道（目標 18–27°C · 設遠端進風溫度感測器 T1）</text>
  <rect x="115" y="105" width="90" height="65" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="160" y="142" text-anchor="middle" font-size="12" fill="var(--ink)">IT 機櫃</text>
  <rect x="235" y="105" width="90" height="65" rx="4" fill="var(--brand)" fill-opacity="0.15" stroke="var(--brand)" stroke-width="2"/>
  <text x="280" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">In-Row</text>
  <text x="280" y="153" text-anchor="middle" font-size="12" fill="var(--ink)">水閥 + EC風扇</text>
  <rect x="355" y="105" width="90" height="65" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="400" y="142" text-anchor="middle" font-size="12" fill="var(--ink)">IT 機櫃</text>
  <rect x="35" y="175" width="490" height="55" rx="6" fill="var(--hot)" fill-opacity="0.1" stroke="var(--hot)" stroke-width="1.5"/>
  <text x="280" y="207" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">封閉熱通道（設冷熱通道壓差感測器 ΔP）</text>
  <line x1="280" y1="100" x2="280" y2="105" stroke="var(--cold)" stroke-width="2"/>
  <line x1="280" y1="170" x2="280" y2="175" stroke="var(--hot)" stroke-width="2"/>
  <text x="280" y="248" text-anchor="middle" font-size="12" fill="var(--mute)">同通道多台 In-Row 透過群組通訊共用 T1 與 ΔP 訊號</text>
</svg>
```
- [ ] 以熱通道回風溫度控制冰水閥開度，EC 風扇固定 100% 全速運轉
- [x] 以送風（冷通道）溫度控制冰水閥開度，並以冷熱通道壓差（或 ΔT）透過群組通訊同步控制各台 EC 風扇轉速
- [ ] 同列每台 In-Row 各自獨立偵測機內回風溫度並獨立 PID 調速，不需群組通訊
- [ ] 每台 In-Row 各自獨立執行加濕與除濕控制，不需外氣空調箱（MAU）管理濕度
> **正解 B**：送風（冷通道）溫度直接決定 IT 進風是否符合 ASHRAE TC 9.9 規範，應由它控制冰水兩通閥（或變頻壓縮機）；EC 風扇轉速則追蹤冷熱通道壓差（或進回風溫差 ΔT）以匹配伺服器總風量，且同通道必須群組化共用訊號。
> A 錯在回風控冷會使冷通道溫度隨負載 ΔT 飄移且風扇全速極耗電；C 錯在獨立 PID 會導致相鄰機台互相搶風；D 錯在機房濕度應由 MAU 統一管理，避免多台 In-Row 互搶加濕與除濕。
> 出處：ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》5th ed.。

## [原理] 某封閉通道設計風量需求為 8 台 In-Row 全速運轉，現場配置 N+1 共 9 台並啟用「全台低速分擔」模式（由 9 台共同平均分擔原 8 台之總風量）。依風機相似定律（固定風阻下 $P \propto Q^3$），9 台同時低速運轉的總風機耗電理論上約為 8 台全速運轉的多少？
level: 2
- [ ] 約 112%（因多開 1 台風扇反而更耗電）
- [ ] 約 100%（總風量相同故總耗電完全不變）
- [x] 約 79%（依相似定律 $(8/9)^2 \approx 0.79$，可省下約兩成風機耗電）
- [ ] 約 50%（每台轉速降一半故耗電減半）
> **正解 C**：當 9 台平均分擔 8 台的總風量時，單台風量降為全速的 $8/9$，依風機相似定律單台功率降為 $(8/9)^3$。9 台總功率相對於 8 台全速之比值為：$\frac{9 \times (8/9)^3}{8} = \left(\frac{8}{9}\right)^2 = \frac{64}{81} \approx \mathbf{79.0\%}$，不僅省電約 21%，且單台故障時其餘台數可立即平滑升速無冷啟動延遲。
> A、B、D 均未正確套用風機相似定律三次方關係。
> 出處：Hydraulic Institute / ASHRAE 風機相似定律；In-Row 節能運轉原理。

## [設計] 某列機櫃 IT 氣冷負載為 240 kW，伺服器進排風溫差 ΔT_IT = 12 K，在熱通道封閉下有 5% 旁通（取 $V_{\text{空調}} = V_{\text{IT}} / (1 - 0.05)$，空氣 ρ·cp = 1.21 kJ/m³·K），所需空調總風量約為多少 m³/h？
level: 2
answer: 62600 ± 700 m³/h
> **正解 62,636 m³/h**：先求伺服器所需純風量 $V_{\text{IT}} = \frac{3,600 \times Q}{\rho \cdot c_p \cdot \Delta T_{\text{IT}}} = \frac{3,600 \times 240}{1.21 \times 12} \approx 59,504\text{ m}^3\text{/h}$。
> 計入 5% 旁通損失後，$V_{\text{空調}} = \frac{59,504}{1 - 0.05} \approx \mathbf{62,636\text{ m}^3\text{/h}}$（約 62,600 m³/h）。
> 設計 In-Row 時不可忽略旁通係數，否則熱通道熱風會穿透縫隙回流至冷通道。
> 出處：ASHRAE Handbook—Fundamentals；工程基準空氣顯熱公式。

## [設計] 承上，該列 IT 氣冷負載 240 kW 採用冰水式（CW）In-Row，冰水供水 15 °C、回水 21 °C（ΔT = 6 K，純水 Q = 1.163 × V × ΔT），所需總冰水流量約為多少 m³/h？
level: 1
answer: 34.4 ± 0.5 m³/h
> **正解 34.4 m³/h**：依水側熱量公式 $V_w = \frac{Q}{1.163 \times \Delta T_w}$，代入 $Q = 240\text{ kW}$、$\Delta T_w = 21 - 15 = 6\text{ K}$：
> $V_w = \frac{240}{1.163 \times 6} = \frac{240}{6.978} \approx \mathbf{34.39\text{ m}^3\text{/h}}$（約 573 L/min）。
> 正常運轉時此總冰水流量分攤至同通道所有運轉中的 In-Row，各支管須設平衡閥或 PICV 確保分配均勻。
> 出處：ASHRAE Handbook—Fundamentals；工程基準水側熱量公式。

## [設計] 若該列所需總風量為 62,600 m³/h、熱負載 240 kW，選用單台最大風量 8,000 m³/h、在案場高溫冰水條件下單台淨顯冷量 40 kW 之 In-Row，採 N+1 配置時總共至少需要安裝幾台？
level: 2
answer: 9 ± 0 台
> **正解 9 台**：In-Row 台數必須同時檢核「冷量需求」與「風量需求」並取較大者：
> 1. 冷量需求台數 $= \lceil 240 / 40 \rceil = 6$ 台；
> 2. 風量需求台數 $= \lceil 62,600 / 8,000 \rceil = \lceil 7.825 \rceil = 8$ 台。
> 取兩者較大值 $N = 8$ 台，加上備援 $+1$ 後總共至少需安裝 $8 + 1 = \mathbf{9\text{ 台}}$（N+1）。
> 常見設計錯誤是只算冷量（6+1=7 台），結果高進風低溫差下風量嚴重不足。
> 出處：ASHRAE Handbook—HVAC Applications；In-Row 雙檢核選型實務。

## [設計] 比較冰水式（CW）與直膨式（DX）In-Row 的設計重點，下列敘述何者正確？
level: 1
- [ ] CW 型採顯熱設計故不必設置冷凝水集水盤與排水泵，DX 型才需要
- [x] CW 型需檢討白空間漏水防護與高於露點的冰水溫度；DX 型無水進機房但須依 ASHRAE 15 檢討冷媒充填量、偵測及管長高差
- [ ] DX 型的單台最大淨顯冷量通常遠大於同寬度（300/600 mm）的 CW 型
- [ ] CW 型可直接置於高架地板上方而不需檢討地板局部載重補強
> **正解 B**：CW 型需嚴防白空間漏水並以高於露點之冰水（如 12–20 °C）維持顯熱冷卻；DX 型雖無冰水管進白空間，但須依 ASHRAE Standard 15 檢討機房冷媒總充填量、冷媒洩漏偵測與排風，並核對室外機等效管長與高低差限制。
> A 錯在兩者皆須設集水盤與排水保護以防開機或濕度異常結露；C 錯在同寬度下 CW 型冷量通常高於 DX 型；D 錯在滿水機台重，仍須檢核地板補強。
> 出處：ASHRAE Standard 15；ASHRAE TC 9.9。

## [送審] 業主方審查冰水式 In-Row 送審資料時，若發現冰水支管採「上方接管」且未標示防滴保護措施，應如何提出審查意見？
level: 2
- [ ] 同意核定施作，因上方接管位於機櫃上方且不致發生滲漏
- [x] 退回要求補充防滴托盤、減少接頭及漏水偵測連鎖關閉冰水閥之詳圖，避免滲水滴落下方 IT 機櫃
- [ ] 要求將冰水供水溫度降至 5 °C 以下即可解決
- [ ] 要求廠商直接取消所有支管隔離閥以減少接頭數量
> **正解 B**：白空間上方配管最大的風險是接頭滲水或保溫破損結露直接滴落高價值 IT 設備，送審階段必須確認防滴托盤（或接頭收於集水盤投影內）與漏液連鎖關閥詳圖。
> A、C、D 均為嚴重錯誤處置（5 °C 反而會加劇結露、取消隔離閥將無法單台維修）。
> 出處：業主方送審審查實務；ASHRAE Handbook—HVAC Applications。

## [送審] 審查 In-Row 控制說明與 BMS 點表時，發現同一封閉通道內 8 台設備各自獨立運轉且無群組控制架構，業主方審查應指出什麼風險？
level: 2
- [ ] 無法在緊急狀況下分別關閉單台電源開關
- [x] 相鄰機台容易因感測器微小誤差而互相搶負載（一台全速、一台怠速），造成通道溫度與壓差劇烈震盪
- [ ] 會導致冰水側工作壓力過高而爆管
- [ ] 會使機內 EC 風扇的葉輪轉向自動反轉
> **正解 B**：同一封閉通道內的多台 In-Row 必須透過群組通訊共用壓差與冷通道溫度訊號、平均分配風量與冷量並協調 N+1 輪替；若各自獨立 PID 運轉，感測器微差會導致相鄰機台互相打架震盪。
> A、C、D 均非無群組控制導致的故障現象。
> 出處：業主方送審審查實務；In-Row 群組控制設計規範。

## [送審] 審查高溫冰水（15 / 21 °C）案場之冰水式 In-Row 送審報告與圖面時，下列哪些項目屬於應嚴格查核的重點？（複選）
level: 3
- [x] 退回僅以 7 / 12 °C 標稱冷量填報的型錄表，要求依案場 15 / 21 °C 重算「淨顯冷量」（已扣風扇發熱且 SHR = 1.0）
- [x] 機外靜壓（ESP）須計入前後網孔門與空氣濾網終期阻力（Dirty Filter），且扣除 N+1 備援台後仍須滿足全列需求
- [x] 群組控制通訊線（RS-485 / Ethernet）應採環狀或冗餘配線，確保單台斷電不影響其餘台數通訊
- [ ] 若送審報告未扣除 EC 風扇馬達散熱量，僅列盤管總冷量（Gross）亦可接受
- [ ] 雙電源 ATS 切換突入電流與 DX 冷媒穿牆防火封堵皆屬空調單一專業，不需標註其他專業另審
> **正解 A、B、C**：高溫冰水下淨顯冷量可能僅剩 7/12 °C 標稱值的 50–60%，且必須扣除風扇熱（A 對）；ESP 須含終阻與 N+1 覆蓋（B 對）；通訊線採環狀冗餘可防單台斷線失控（C 對）。
> D 錯在 Net Sensible 必須扣除風扇熱；E 錯在雙電源交電氣專業另審、防火封堵與偵測交消防專業另審。
> 出處：業主方送審審查實務；AHRI Standard 410；ASHRAE Standard 15。

## [施工] DX 直膨式 In-Row 現場施工焊接冷媒銅管時，必須執行哪一項關鍵工藝？
level: 1
- [ ] 焊接前先將冷媒銅管內部灌滿冰水以利降溫
- [x] 焊接全程通入微正壓乾燥氮氣保護，防止銅管內壁高溫氧化產生氧化銅屑
- [ ] 焊接完成後直接定量灌入冷媒，不需執行抽真空作業
- [ ] 刻意省去所有存油彎以降低冷媒管路壓降
> **正解 B**：銅管焊接高溫下若未通入微正壓乾燥氮氣，內壁會與氧氣反應生成黑色氧化銅皮；壓縮機運轉後氧化皮剝落，會直接堵塞電子膨脹閥濾網並磨損壓縮機。
> A 灌水會毀損冷凍系統；C 不抽真空會殘留水氣與不凝結氣體；D 垂直上升管段未設存油彎會導致壓縮機回油不良。
> 出處：原廠 IOM 通則；ASHRAE Handbook—Refrigeration。

## [施工] 冰水式 In-Row 施工時，對於「支管 Y 型過濾器與隔離閥」的安裝位置有何嚴格要求？
level: 2
- [ ] 越靠近天花板深處或地板夾層角落越好，以騰出走道空間
- [x] 必須安裝在日常可維修觸及的位置，不可被相鄰 IT 機櫃的側板或背板擋住
- [ ] 只要一次側冰水總幹管有過濾器，In-Row 支管就不必再裝隔離閥與過濾器
- [ ] 應安裝在冷凝水集水盤正上方且刻意不包保溫以利散熱
> **正解 B**：試車初期與每季保養皆須清理 Y 型過濾器與操作隔離閥，若被相鄰 IT 機櫃擋住，將導致維運時必須拆鄰櫃甚至斷電停機才能清網。
> A、C、D 均違反白空間設備可維護性與防滴水規範。
> 出處：原廠 IOM 通則；In-Row 施工規範。

## [施工] 下圖為冰水式（CW）In-Row 現場施工查驗示意圖，圖中標示 ①～④ 四處施工項目，請問哪一處屬於嚴重施工缺失，必須要求立即改善？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="冰水式 In-Row 現場施工安裝與配管查驗示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <rect x="130" y="60" width="90" height="170" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="175" y="145" text-anchor="middle" font-size="12" fill="var(--ink)">IT 機櫃</text>
  <rect x="220" y="60" width="60" height="170" rx="4" fill="var(--brand)" fill-opacity="0.15" stroke="var(--brand)" stroke-width="2"/>
  <text x="250" y="145" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">In-Row</text>
  <rect x="280" y="60" width="90" height="170" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="325" y="145" text-anchor="middle" font-size="12" fill="var(--ink)">IT 機櫃</text>
  <circle cx="220" cy="40" r="11" fill="var(--brand)"/>
  <text x="220" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <text x="240" y="44" font-size="12" fill="var(--ink)">與鄰櫃齊平並貼設櫃間封條</text>
  <line x1="30" y1="255" x2="240" y2="255" stroke="var(--cold)" stroke-width="3"/>
  <line x1="240" y1="255" x2="240" y2="230" stroke="var(--cold)" stroke-width="3"/>
  <line x1="190" y1="240" x2="290" y2="240" stroke="var(--hot)" stroke-width="2" stroke-dasharray="4 3"/>
  <circle cx="75" cy="215" r="11" fill="var(--brand)"/>
  <text x="75" y="219" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <text x="75" y="242" text-anchor="middle" font-size="12" fill="var(--ink)">幹管沖洗開機台閥直沖</text>
  <circle cx="325" cy="255" r="11" fill="var(--brand)"/>
  <text x="325" y="259" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <text x="342" y="259" font-size="12" fill="var(--ok)">排水泵出口設逆止閥</text>
  <circle cx="445" cy="145" r="11" fill="var(--brand)"/>
  <text x="445" y="149" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
  <text x="445" y="172" text-anchor="middle" font-size="12" fill="var(--ink)">支管設獨立支架不壓機台</text>
</svg>
```
- [ ] ① In-Row 就位時與相鄰 IT 機櫃頂部及前後門齊平並貼設櫃間封條
- [x] ② 冰水幹管初期沖洗時，直接開啟 In-Row 進出口隔離閥讓盤管參與沖洗
- [ ] ③ 冷凝水泵排水管出口加裝逆止閥並測試排水坡度
- [ ] ④ 冰水支管重量由地板下獨立支架承受，不壓在 In-Row 接頭上
> **正解 B**：標示 ② 處在幹管初期沖洗時未關閉機台隔離閥並接臨時旁通管，直接開閥沖洗會將管內焊渣與鐵屑衝入 In-Row 細小盤管與控制閥閥芯，造成永久堵塞與流量不足。
> ① 齊平封條可防氣流旁通；③ 排水泵逆止閥可防幹管水倒灌；④ 獨立支撐可避免機台接頭受力滲漏，三者皆為正確施工。
> 出處：原廠 IOM 通則；In-Row 施工查驗實務。

## [試車] 在 In-Row L3 單機試車階段，如何正確測試「冷凝水泵與高水位連鎖」？
level: 2
- [ ] 僅以三用電表量測壓縮機或風扇運轉電流即可，不必實際加水測試
- [x] 向集水盤注水確認一階排水泵正常啟動排水，再持續注水驗證高水位警報與自動關閉冰水控制閥（或停機）連鎖動作
- [ ] 關閉通道內所有空調風扇後等待 24 小時觀察盤管是否自然結露
- [ ] 將冷凝水排水管直接拔除懸空，觀察水是否能自然蒸發
> **正解 B**：集水盤滿溢是白空間漏水主因之一，L3 單機試車必須進行「實水測試」：先注水確認一階排水泵與揚程排水正常，再持續注水至高水位浮球開關觸發，驗證 BMS 高水位警報與強制關閉該台冰水控制閥的防溢連鎖。
> A、C、D 均無法驗證浮球開關、排水泵與防溢連鎖閥之真實動作。
> 出處：ASHRAE Guideline 1.1；原廠 Start-up 程序。

## [試車] 執行 In-Row 的 L4 系統功能測試與 L5 整合測試（IST）時，下列哪些驗證做法是正確的？（複選）
level: 3
- [x] 同列多台運轉下改變壓差或溫度設定，確認群組內各台 EC 風扇同步升降速，無互相搶風震盪
- [x] 於假負載滿載下逐一關閉關鍵位置機台測試 N+1 補償，並巡測「故障機相鄰櫃」與「機櫃列最末端（列端）」之上中下層進風溫度
- [x] 實液觸發漏水偵測帶，確認 BMS 警報位置正確且連鎖關閉對應冰水控制閥
- [ ] L5 測試只需計算整排機櫃的「平均進風溫度」達標即可簽收，不需關閉單台實測 N+1 補償
- [ ] DX 機型首次啟動前可直接送電開機，不需確認壓縮機曲軸箱電熱器是否已提前預熱
> **正解 A、B、C**：L4 須驗證群組同步無打架（A 對）與實液測漏關閥（C 對）；L5 須實測單台停機補償並巡測故障機相鄰櫃與最弱的列端櫃上中下進風溫度（B 對）。
> D 錯在平均進風溫度達標會掩蓋單台跳機時的局部熱點超溫；E 錯在 DX 壓縮機曲軸箱電熱器未提前預熱，會導致冷媒溶入冷凍油引起開機液壓縮與失油損壞。
> 出處：ASHRAE Guideline 0 / Guideline 1.1；In-Row 試車規範。

## [維運] 維運期間若要清潔或拆洗白空間內冰水式 In-Row 的 Y 型過濾器，最關鍵的現場防範措施為何？
level: 1
- [ ] 保持冰水泵全速運轉，直接打開過濾器堵頭靠水壓沖出雜質
- [x] 先關閉該台進出水隔離閥並洩壓確認無壓，且於下方鋪設吸水墊與防水布，防止殘水噴濺至相鄰 IT 機櫃
- [ ] 必須先將相鄰所有運轉中的 IT 機櫃全部拆除搬離後才能拆洗濾網
- [ ] 將整座資料中心通道內的所有設備一起斷電停機
> **正解 B**：In-Row 緊貼高價值帶電 IT 機櫃，水側拆檢或排氣前務必嚴格執行「關隔離閥、洩壓確認、下方鋪設吸水墊與防水布」，防止殘壓水花噴濺造成伺服器短路停機。
> A 會直接噴水淹毀機櫃；C、D 為不切實際且影響營運的錯誤處置。
> 出處：ASHRAE/ACCA Standard 180；原廠保養手冊通則。

# 題組：某資料中心熱通道封閉 In-Row 試車與維運異常排查案例
某資料中心建置一條熱通道封閉（HACS）機櫃列，共配置 9 台（N+1）冰水式 In-Row 均勻穿插於機櫃之間，並設定群組控制（送風控閥、壓差控風扇）。交機後某月維運巡檢時，值班工程師匯出同群組第 1～9 台的運轉趨勢與現場狀態紀錄，如下圖所示。
```svg
<svg viewBox="0 0 560 270" role="img" aria-label="In-Row 同列群組運轉一致性與異常排查趨勢對照圖">
  <rect x="0" y="0" width="560" height="270" fill="var(--bg)"/>
  <text x="280" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">同列群組（#1–#9）運轉一致性巡檢趨勢</text>
  <line x1="65" y1="210" x2="515" y2="210" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="65" y1="50" x2="65" y2="210" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="58" y="214" text-anchor="end" font-size="12" fill="var(--mute)">0%</text>
  <text x="58" y="134" text-anchor="end" font-size="12" fill="var(--mute)">50%</text>
  <text x="58" y="64" text-anchor="end" font-size="12" fill="var(--mute)">100%</text>
  <text x="100" y="230" text-anchor="middle" font-size="12" fill="var(--ink)">#1</text>
  <text x="150" y="230" text-anchor="middle" font-size="12" fill="var(--ink)">#2</text>
  <text x="200" y="230" text-anchor="middle" font-size="12" fill="var(--ink)">#3</text>
  <text x="250" y="230" text-anchor="middle" font-size="12" fill="var(--ink)">#4</text>
  <text x="300" y="230" text-anchor="middle" font-size="12" fill="var(--ink)">#5</text>
  <text x="350" y="230" text-anchor="middle" font-size="12" fill="var(--ink)">#6</text>
  <text x="400" y="230" text-anchor="middle" font-size="12" fill="var(--ink)">#7</text>
  <text x="450" y="230" text-anchor="middle" font-size="12" fill="var(--ink)">#8</text>
  <text x="500" y="230" text-anchor="middle" font-size="12" fill="var(--ink)">#9</text>
  <rect x="88" y="130" width="24" height="80" fill="var(--brand)"/>
  <rect x="138" y="128" width="24" height="82" fill="var(--brand)"/>
  <rect x="188" y="60" width="24" height="150" fill="var(--hot)"/>
  <rect x="238" y="132" width="24" height="78" fill="var(--brand)"/>
  <rect x="288" y="129" width="24" height="81" fill="var(--brand)"/>
  <rect x="338" y="127" width="24" height="83" fill="var(--brand)"/>
  <rect x="388" y="131" width="24" height="79" fill="var(--brand)"/>
  <rect x="438" y="130" width="24" height="80" fill="var(--brand)"/>
  <rect x="488" y="128" width="24" height="82" fill="var(--brand)"/>
  <text x="200" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">水閥 100% 全開</text>
  <text x="290" y="254" text-anchor="middle" font-size="12" fill="var(--mute)">圖示為各台冰水控制閥開度（%）；#3 送風溫度仍偏高，且其餘台開度約 50%</text>
</svg>
```

## [試車] 本案在 L5 整合測試（IST）驗證 N+1 單台故障補償時，除了觀察各台平均進風溫度外，依據試車規範應如何執行才能確保無任何局部熱點？
level: 3
- [ ] 將 9 台 In-Row 同時降速至 20%，確認 BMS 系統沒有跳出通訊斷線警報即可
- [x] 於假負載滿載下關閉其中一台（如列端或關鍵位置機台）並維持觀察至熱平衡（約 15–30 分鐘以上），巡測相鄰櫃與列端櫃上中下層進風溫度皆須符合 ASHRAE TC 9.9 或 BOD 上限
- [ ] 只關閉位於機櫃列最中央的 #5 機台測試 1 分鐘，不需等待熱平衡即可簽認
- [ ] 直接以出廠測試（FAT）的單台冷量報告乘以 8，替代現場 N+1 停機測試
> **正解 B**：N+1 補償測試必須在假負載滿載下實際關閉關鍵位置機台，並等待 15–30 分鐘以上達到熱平衡，同時巡測「故障機左右相鄰櫃」與「機櫃列最末端（列端）」的上、中、下三層進風溫度，確保均符合上限要求。
> A、C、D 均無法真實反映單台故障後之局部氣流不足與熱點超溫風險。
> 出處：ASHRAE Guideline 0 / Guideline 1.1；In-Row 試車程序。

## [維運] 觀察上圖同列巡檢趨勢，#1–#9 其餘台水閥開度均穩定在 50% 左右，唯獨 #3 號機冰水控制閥已開至 100% 全開，但其送風溫度仍偏高。現場工程師最優先應檢查下列哪一項？
level: 3
- [ ] 立即調低整座資料中心中央冰水主機的供水溫度設定 3 °C
- [x] 檢查 #3 號機的支管 Y 型過濾器前後壓差是否堵塞、盤管高點是否積氣，以及空氣側濾網與盤管表面清潔度
- [ ] 將 #3 號機改設為「待機停機」模式，強迫全列只靠其餘 8 台全速運轉
- [ ] 拆下 #3 號機的冷凝水泵，確認集水盤內是否有藻類滋生
> **正解 B**：同列其餘台水閥開度皆約 50% 且送風正常，代表中央冰水供水溫度與系統壓差正常；單台 #3「水閥全開卻冷量不足」，最常見原因就是該台水側流量受阻（Y 型過濾器堵塞、盤管氣鎖）或空氣側熱傳不良（空氣濾網/盤管積塵）。
> A 調低全場冰水溫會浪費大量能源且無助於解決單台堵塞；C 未排查就停機喪失 N+1 備援；D 集水盤藻類與水閥全開缺冷無直接因果關係。
> 出處：ASHRAE/ACCA Standard 180；In-Row 故障排查表。

## [維運] 承上題情境，若未來維運人員在另一區通道發現「僅少數幾台 IT 機櫃進風溫度偏高，但同列所有 In-Row 水閥開度與風扇轉速均正常且一致」，同時另一天發現「冷凝水泵動作頻率突然大幅增加」，這兩項異常最優先的排查方向分別為何？
level: 3
- [ ] 前者應立即調低整列送風溫度設定；後者代表空氣濾網積塵
- [x] 前者優先檢查該局部機櫃的盲板與通道封條是否缺失；後者應檢查機房露點是否異常升高或冰水供水過低導致結露
- [ ] 前者代表冷卻水塔故障；後者代表 Y 型過濾器破裂
- [ ] 兩者皆代表群組通訊線終端電阻接反
> **正解 B**：同列 In-Row 運轉一致時出現少數機櫃偏熱，主因常為該機櫃空 U 位盲板被拆或通道封條破損導致熱風回流，不可盲目調低整列送風設定；而顯熱設計的 In-Row 正常不應頻繁排冷凝水，排水泵動作突增代表潛熱結露發生，應立即查核機房露點（如外氣除濕異常、門未關）或冰水供水是否過低。
> A、C、D 均未針對個別現象的物理根因排查。
> 出處：ASHRAE TC 9.9；In-Row 維運管理與故障排查手冊。

# /題組
