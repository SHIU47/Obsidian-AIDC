---
title: FFU 與 HEPA / ULPA · 氣流 · 檢漏
---

## [原理] 依 EN 1822 / ISO 29463 定義，HEPA 與 ULPA 濾網的分級是依據哪個粒徑的效率？
level: 1
- [ ] 固定以 0.3 μm 作為唯一測試基準
- [x] 最易穿透粒徑 MPPS（通常約 0.1–0.3 μm）的最低捕集效率
- [ ] 1.0 μm 粗粒子重量法捕集率
- [ ] 0.01 μm 最小粒徑之理論攔截率
> **正解 B**：濾網對極小粒子主要靠擴散效應、對較大粒子靠攔截與慣性撞擊效應，兩者之間存在總捕集效率最低點，即最易穿透粒徑 MPPS（Most Penetrating Particle Size，通常約 0.1–0.3 μm）。EN 1822 / ISO 29463 以 MPPS 之整體效率與局部穿透率進行分級。
> 固定以 0.3 μm 測試是早期標準做法而非 EN 1822 MPPS 定義（A 錯）；1.0 μm 屬粗中效濾網評估範圍（C 錯）；0.01 μm 因布朗擴散劇烈，捕集效率反而高於 MPPS（D 錯）。
> 出處：EN 1822 / ISO 29463；IEST-RP-CC001。

## [原理] 下列哪一項是 ISO Class 5（Class 100）單向流無塵室最主要的氣流設計評估指標？
level: 1
- [ ] 只看換氣次數是否達到 15 ACH
- [x] 高 FFU 覆蓋率（常見 65–95%）與均勻的斷面平均風速（常見 0.30–0.45 m/s）
- [ ] 外氣換氣次數越高越好，不需考慮氣流平行度
- [ ] 僅依靠高架地板壓差，不需量測工作區風速
> **正解 B**：ISO Class 5 以上單向流（層流）無塵室靠高覆蓋率建立垂直活塞流，將製程產生的微粒直接向下推離工作區，因此設計核心為 FFU 覆蓋率與斷面風速均勻度（常見 0.30–0.45 m/s）。
> 15–30 ACH 僅適用於 ISO Class 8 非單向流稀釋換氣（A 錯）；單向流極度依賴氣流平行度與均勻性，只衝外氣量無法取代單向流（C 錯）；工作區風速與均勻度是 ISO 14644-3 必測項目（D 錯）。
> 出處：ISO 14644-1 / -4；無塵室設計實務經驗值。

## [原理] 相較於傳統超細玻璃纖維濾材，PTFE 薄膜複合濾材在先進半導體無塵室的主要優勢為何？
level: 2
- [ ] 初設採購單價最低且濾紙完全不會受損
- [x] 同風速下初壓損較低、機械韌性佳，且不會產生硼（Boron）化學釋氣污染
- [ ] 不需要進行 PAO 或 DEHS 洩漏掃描即可直接通過驗收
- [ ] 積塵達終壓損後可直接以純水高壓水洗重複使用
> **正解 B**：玻璃纖維濾材含微量硼元素，在含氫氟酸（HF）環境或高階微影製程易釋出硼造成晶圓污染；PTFE 薄膜無硼釋出、機械韌性佳不易因搬運碰撞破損，且同風速下初壓損較低，可降低 FFU 長期運轉電費。
> PTFE 初設單價高於玻璃纖維，需以全生命週期成本（LCC）評估（A 錯）；所有高效濾網安裝後皆須依 ISO 14644-3 進行現場掃描檢漏（C 錯）；HEPA/ULPA 為精密消耗品，不可水洗重複使用（D 錯）。
> 出處：IEST-RP-CC001；無塵室高效濾網選型實務。

## [原理] 下圖為某 FFU 風機之 Q–P 特性曲線示意圖。當濾網積塵導致系統阻力曲線從 R1 變陡為 R2 時，若 FFU 採用「EC 恆風量控制」而非「定轉速控制」，工作點將如何移動？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="FFU 風機 Q-P 特性曲線與濾網積塵系統阻力變化示意圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <path d="M75 35V270H515" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M90 130 Q230 140 390 245" fill="none" stroke="var(--cold)" stroke-width="2.2"/>
  <path d="M90 75 Q270 85 470 220" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-dasharray="6 4"/>
  <path d="M85 268 Q260 250 420 120" fill="none" stroke="var(--mute)" stroke-width="2"/>
  <path d="M85 268 Q195 235 280 55" fill="none" stroke="var(--hot)" stroke-width="2"/>
  <line x1="275" y1="270" x2="275" y2="90" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="396" y="248" font-size="12" fill="var(--cold)">設計定轉速曲線</text>
  <text x="474" y="220" font-size="12" fill="var(--brand)">升速後曲線</text>
  <text x="424" y="118" font-size="12" fill="var(--mute)">R1（新濾網）</text>
  <text x="285" y="55" font-size="12" fill="var(--hot)">R2（積塵後期）</text>
  <text x="275" y="286" text-anchor="middle" font-size="12" fill="var(--ok)">設計風量 Qd</text>
  <text x="295" y="308" text-anchor="middle" font-size="13" fill="var(--ink)">風量 Q (CMH)</text>
  <text x="26" y="152" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 26 152)">靜壓 ΔP (Pa)</text>
  <circle cx="275" cy="186" r="6" fill="var(--ink)"/>
  <text x="287" y="192" font-size="13" font-weight="700" fill="var(--ink)">O（初始）</text>
  <circle cx="195" cy="150" r="6" fill="var(--cold)"/>
  <text x="150" y="142" font-size="13" font-weight="700" fill="var(--cold)">P1</text>
  <circle cx="275" cy="116" r="6" fill="var(--brand)"/>
  <text x="287" y="116" font-size="13" font-weight="700" fill="var(--brand)">P2</text>
  <circle cx="340" cy="215" r="6" fill="var(--mute)"/>
  <text x="351" y="219" font-size="13" font-weight="700" fill="var(--mute)">P3</text>
</svg>
```
- [ ] 由 O 點沿定轉速曲線移至 P1，風量下降、功耗下降
- [x] 由 O 點垂直上移至 P2，EC 風機自動升速補償壓損以維持設計風量 Qd，但輸入功率上升
- [ ] 由 O 點向右下方移至 P3，靜壓下降且風量自動倍增
- [ ] 停留在 O 點完全不動，靜壓與輸入功率均不改變
> **正解 B**：濾網積塵使系統阻力曲線從 R1 變陡至 R2。採用「EC 恆風量控制」時，風機控制器偵測阻力上升後會自動提高轉速（跳至較高轉速曲線），使工作點由 O 移至 R2 與 Qd 交會的 P2，以維持設計風量不變，代價是克服更高靜壓使輸入功率上升。
> P1 是「定轉速控制」下沿原轉速曲線左移的結果，會造成風量掉出設計值（A 錯）；P3 為阻力下降（如濾網脫落或破損）而非積塵變陡（C 錯）；積塵後系統阻力已改變，工作點不可能停在 O 點（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；FFU 群控與風機特性原理。

## [設計] 某無塵室面積 1,200 m²、淨高 3.6 m，FFU 覆蓋率 80%，選用 1200×1200 mm 模組（外框 1.44 m²、單台有效過濾面積 1.30 m²），濾網面風速 0.45 m/s。若台數無條件進位取整數，其換氣次數（ACH）約為多少？
level: 2
answer: 325 ± 5 次/h
> **正解 325 次/h**：首先依模組外框面積計算所需台數：N = ⌈ 1,200 × 0.80 / 1.44 ⌉ = ⌈ 666.67 ⌉ = 667 台。單台有效風量不可用外框 1.44 m² 計算，須採有效過濾面積 1.30 m²：Q_unit = 1.30 × 0.45 × 3,600 = 2,106 CMH。總循環風量 Q_total = 667 × 2,106 = 1,404,702 CMH。空間體積 V = 1,200 × 3.6 = 4,320 m³，故 ACH = 1,404,702 / 4,320 ≈ 325.2 次/h。
> 出處：ISO 14644-4；FFU 設計選型公式。

## [設計] 單台 FFU 額定風量為 2,106 CMH，運轉終期總靜壓為 160 Pa（已含濾網積塵及回風路徑壓損），風機與馬達總效率為 58%，其單台輸入電功率約為多少 W？
level: 2
answer: 161 ± 3 W
> **正解 161 W**：依風機輸入電功率公式 P [W] = Q [m³/s] × ΔP_total [Pa] / η_total。先將風量換算為 m³/s：Q = 2,106 / 3,600 = 0.585 m³/s；代入總靜壓 160 Pa 與總效率 0.58，得 P = 0.585 × 160 / 0.58 = 93.6 / 0.58 ≈ 161.4 W。設計選型須以終期靜壓計算最大電功率，避免配電與冷卻負荷低估。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；FFU 工程設計基準。

## [設計] 某無塵室共運轉 500 台 FFU，每台實耗電功率為 150 W，這些 FFU 對無塵室循環風路（DCC 乾盤管）增加的顯熱負荷約為多少 kW？
level: 1
answer: 75 ± 1 kW
> **正解 75 kW**：FFU 馬達與風機所消耗的電能最終幾乎 100% 轉化為空氣顯熱，進入循環風路。計算總電功率：Q_sensible = 500 × 150 W / 1,000 = 75 kW。設計無塵室 DCC 乾盤管時，必須將 FFU 實耗電功率全數計入顯熱負荷，且不可重複疊加安全裕度。
> 出處：無塵室熱負荷計算基準；FFU 設計手冊通則。

## [設計] 設計選型時，為何必須要求 FFU 風機在「2 倍初壓損（濾網終期壓損）＋ 系統壓損」下仍具備足夠風量且轉速留有餘裕（≤ 70–80% RPM）？
level: 2
- [ ] 因為全新濾網剛安裝時的出廠壓損就是終期壓損的兩倍
- [x] 確保濾網在接近更換壽命的積塵後期，仍能維持無塵室設計風速與潔淨度
- [ ] 為了讓 EC 風機馬達從第一天起就永遠在 100% 滿載轉速運轉
- [ ] 為了防止高架地板下方的回風夾道壓差變成負壓
> **正解 B**：濾網使用一段時間後會因積塵使阻力升高至約 2 倍初壓損，加上回風夾道、DCC 乾盤管及 AMC 化學濾網等系統壓損，若設計僅按新濾網初壓損選型，使用半年後靜壓不足會導致風速掉出 ISO 驗證下限，迫使提前更換濾網。將工作點壓在最高轉速 70–80% 以下可保留積塵升壓與鄰機故障補風餘裕。
> 新濾網為初壓損（約 80–130 Pa），並非終壓損兩倍（A 錯）；設計餘裕是為避免一開始就滿轉而無升壓空間（C 錯）；高架地板下與回風夾道本就靠系統平衡設計，與 2 倍初壓損餘裕無關（D 錯）。
> 出處：IEST-RP-CC036；無塵室 FFU 設計實務。

## [送審] 業主方審查 FFU 送審文件時，發現型錄僅列出模組外框尺寸（1200×1200 mm）與整體風量，未提供濾材有效面積與終期壓損操作點，應如何處理？
level: 2
- [ ] 可予核准，待現場安裝完成後再透過群控調整轉速即可
- [x] 退回補正，要求標示濾材有效出風面積及「2 倍初壓損＋系統壓損」下之風機性能點與功耗
- [ ] 僅需請電氣專業確認額定電流即可，有效出風面積不影響潔淨度
- [ ] 改用 1200×600 mm 型錄風量數據直接乘以 2 作為審查依據
> **正解 B**：1200×1200 mm（1.44 m²）為外框尺寸，扣除鋁框與馬達結構後有效濾材投影面積僅約 1.25–1.32 m²，若直接以外框算風量會虛增約 10% 以上；此外，Q–P 曲線必須標示「2 倍初壓損＋回風/DCC 系統壓損」的終期操作點與功耗，才能確認全壽期風量達標。
> 留待現場調轉速若風機靜壓已無餘裕將無法補救（A 錯）；有效面積直接決定實際面風速與潔淨度（C 錯）；不同尺寸模組邊框比例與流場不同，不可直接倍數推算（D 錯）。
> 出處：業主方無塵室送審審查實務；IEST-RP-CC001。

## [送審] 審查無塵室天花板反射平面圖（RCP）與 FFU 送審整合界面時，下列哪些審查項目是空調專業必須核對的重點？（複選）
level: 2
- [x] FFU、盲板、LED 淚滴燈與消防撒水頭（消防另審）之間是否有 T-Bar 模數與位置衝突
- [x] 回風夾道（Plenum）內之風管、冰水管與橋架是否遮擋 FFU 進風口或妨礙上方馬達檢修蓋開啟
- [x] Gel Seal 濾網之 T-Bar 刀口高度、轉角氣密膠與壓緊機構是否與送審濾網型式一致
- [ ] 自行核定 EC 馬達整廠諧波電流（THDi）計算書並簽認電氣保護開關容量
- [ ] 要求刪除群控通訊斷線預設動作設定，以簡化控制點表
> **正解 A、B、C**：RCP 跨專業整合須確保 FFU 與盲板、燈具、撒水頭無位置衝突（A）；Plenum 內管線橋架不可緊貼 FFU 進風口造成偏流且須預留上方檢修蓋空間（B）；Gel Seal 濾網必須與 T-Bar 刀口規格匹配以確保氣密（C）。
> 電氣與 THDi 諧波屬於電氣專業範疇，空調審查人員應於意見表標註「電氣部分請相關專業另行審查」，不可越權簽認（D 錯）；群控架構必須載明通訊中斷時維持最後轉速或安全轉速之預設動作（E 錯）。
> 出處：業主方無塵室送審審查實務；IEST-RP-CC036。

## [送審] 業主審查 FFU 與高效濾網的出廠測試計畫與群控送審文件時，下列哪一項送審內容**最應退回要求補正**？
level: 3
- [ ] 濾網測試報告註明採用 EN 1822 / ISO 29463 進行 MPPS 逐片掃描，並同時列示整體效率與局部穿透率
- [ ] 送審載明 FFU 機組於廠內依合約比例（如 3–5%）抽測額定靜壓下的風量、功耗與 1 m 處噪音（dBA）
- [x] 送審文件僅承諾「抽測 10% 濾網執行出廠掃描檢漏」，其餘 90% 濾網僅以濾紙捲材出廠報告替代
- [ ] 群控架構圖載明 Modbus RTU/TCP 迴路串接台數限制與閘道器斷線保護機制
> **正解 C**：依 EN 1822 / ISO 29463 與無塵室工程慣例，每片 HEPA / ULPA 濾網出廠前都必須經過 **100% 個別掃描檢漏**，並附帶唯一序號與逐片掃描測試報告，絕不可僅抽測 10% 或以捲材報告替代，否則無法排除組裝封膠過程產生的針孔或邊框漏點。
> A（同時核對整體效率與局部穿透率）、B（機組按比例抽測性能與噪音）、D（明確載明群控通訊限制與斷線保護）皆為符合規範之正確送審內容。
> 出處：EN 1822 / ISO 29463；IEST-RP-CC001；業主方送審實務。

## [施工] 關於無塵室施工階段「拆封並安裝 HEPA / ULPA 濾網」的正確時機（Hold Point），下列敘述何者正確？
level: 1
- [ ] T-Bar 龍骨一組裝調平完成就立刻拆封裝上濾網，以免堆放倉庫佔空間
- [x] 必須等建築粉塵作業完全停止、回風夾道及室內完成深度清潔，且 MAU 已可送風維持正壓後，經核可才安裝
- [ ] 在批土、油漆與焊接作業進行前先裝上濾網，可順便過濾施工粉塵保護機台
- [ ] 無需等待夾道清潔，待試車當天再邊啟動 FFU 邊安裝濾網即可
> **正解 B**：HEPA / ULPA 為極脆弱的精密消耗品，拆封安裝前必須嚴守 Clean-build Hold Point：確認所有切割、打磨、批土、油漆與保溫作業結束，回風夾道與室內完成深度清潔吸塵，且 MAU 已可穩定送風維持正壓，經監造/業主簽認後才可拆封裝網。
> 提早裝網會使濾網瞬間被水泥灰與油漆粉塵堵塞報廢（A、C 錯）；未清潔即開機裝網會將大量殘塵吸入並污染濾網與室內（D 錯）。
> 出處：ISO 14644-4（Clean-build 協議）；FFU 施工品質查驗實務。

## [施工] 下圖為無塵室天花板回風夾道（Plenum）與 FFU 安裝施工查驗剖面示意圖，圖中標示 ①～④ 四處現場施工狀況，請問哪兩處已違反施工規範？（複選）
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="FFU 與回風夾道施工查驗剖面示意圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <line x1="20" y1="35" x2="540" y2="35" stroke="var(--ink)" stroke-width="2.5"/>
  <text x="280" y="25" text-anchor="middle" font-size="12" fill="var(--mute)">結構樓板</text>
  <line x1="20" y1="220" x2="540" y2="220" stroke="var(--ink)" stroke-width="2.5"/>
  <text x="515" y="242" text-anchor="end" font-size="12" fill="var(--mute)">T-Bar 天花板</text>
  <!-- FFU 1 -->
  <rect x="65" y="165" width="120" height="55" rx="3" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="125" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">FFU-1</text>
  <line x1="75" y1="35" x2="75" y2="165" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="175" y1="35" x2="175" y2="165" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="125" cy="95" r="11" fill="var(--brand)"/>
  <text x="125" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <text x="125" y="75" text-anchor="middle" font-size="12" fill="var(--ink)">獨立安全吊線+上方淨空</text>
  <!-- Blind panel 2 -->
  <rect x="200" y="212" width="85" height="8" fill="var(--mute)" opacity="0.5"/>
  <line x1="200" y1="212" x2="285" y2="212" stroke="var(--hot)" stroke-width="2" stroke-dasharray="3 3"/>
  <circle cx="242" cy="182" r="11" fill="var(--brand)"/>
  <text x="242" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <text x="242" y="255" text-anchor="middle" font-size="12" fill="var(--hot)">盲板未貼氣密條(有縫)</text>
  <!-- FFU 2 -->
  <rect x="300" y="165" width="120" height="55" rx="3" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="360" y="197" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">FFU-2</text>
  <rect x="315" y="132" width="90" height="24" rx="4" fill="var(--warn)" fill-opacity="0.35" stroke="var(--warn)" stroke-width="1.6"/>
  <text x="360" y="148" text-anchor="middle" font-size="12" fill="var(--ink)">電氣橋架壓進風口</text>
  <circle cx="360" cy="108" r="11" fill="var(--brand)"/>
  <text x="360" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <!-- Cable tray 4 -->
  <rect x="445" y="65" width="80" height="22" rx="3" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="485" y="80" text-anchor="middle" font-size="12" fill="var(--ink)">橋架綁紮</text>
  <circle cx="485" cy="112" r="11" fill="var(--brand)"/>
  <text x="485" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
  <text x="485" y="136" text-anchor="middle" font-size="12" fill="var(--ok)">高掛避開進風區</text>
</svg>
```
- [ ] ① 重型 FFU 設獨立安全吊線並預留上方馬達檢修蓋開啟淨空
- [x] ② 盲板尺寸偏小且四周未貼閉孔發泡密封條，留有旁通縫隙
- [x] ③ 電氣橋架與線纜緊貼 FFU-2 上方進風護網，遮擋進風與檢修蓋
- [ ] ④ 電源與通訊線穿管綁紮於高處橋架，未垂落壓在風機進風口
> **正解 B、C**：② 處盲板未貼閉孔發泡密封條（或打低釋氣矽利康），會讓回風夾道內未過濾空氣直接旁通進入無塵室，導致粒子濃度超標；③ 處橋架緊壓 FFU-2 進風口不僅造成進風偏流、風速不足與噪音增加，更會阻擋上方馬達檢修蓋，日後無法不停室更換風機。
> ① 設獨立安全吊線與保留上方檢修淨空（A）、④ 線纜綁紮於高處橋架避開進風區（D）均為正確施工做法。
> 出處：IEST-RP-CC006；原廠 FFU 安裝手冊與現場查驗實務。

## [施工] 現場安裝 Gel Seal（液槽密封）HEPA / ULPA 濾網時，若施工不當最容易發生什麼問題？
level: 2
- [ ] 濾網效率會自動從 H14 升級為 U15
- [x] T-Bar 刀口不平或重複拆裝刮傷凝膠槽，導致 PAO / DEHS 掃描時邊框旁通洩漏
- [ ] 凝膠會迅速揮發蒸發，造成無塵室溫度大幅下降
- [ ] EC 風機馬達轉向會自動反轉並報警
> **正解 B**：Gel Seal 依賴 T-Bar 刀口均勻嵌入濾網框內的凝膠溝槽形成氣密；若施工時 T-Bar 刀口歪斜、轉角未密封，或因對位不良重複拆裝割裂凝膠，就會在邊框處形成未吃入刀口的旁通微縫，導致 PAO 掃描驗收失敗。
> 密封不良只會讓總穿透率變差而非升級（A 錯）；矽凝膠為低揮發穩定彈性體，不會吸熱降溫（C 錯）；密封形式與風機轉向無關（D 錯）。
> 出處：IEST-RP-CC006；無塵室施工安裝規範。

## [試車] 依 ISO 14644-3 執行已安裝高效濾網洩漏掃描（Installed Filter Leakage Test）時，下列標準程序何者正確？
level: 1
- [ ] 直接在濾網下游量測平均風速即可判斷濾材是否破洞
- [x] 於濾網上游均勻注入 PAO / DEHS 測試氣溶膠，下游以光度計（或 ULPA 用 DPC）逐片掃描濾材與邊框接縫
- [ ] 在無塵室關燈後用手電筒從上游照射濾網，下游目視有無透光點
- [ ] 僅需抽測廠房四個角落各 1 片濾網，其餘濾網比照合格即可
> **正解 B**：安裝後洩漏掃描必須在濾網上游建立均勻穩定的 PAO 或 DEHS 挑戰氣溶膠濃度，下游緊貼濾材表面與邊框、T-Bar 接縫以等速掃描；HEPA 常用氣溶膠光度計（限值常見 ≤ 0.01% 上游濃度），ULPA 因穿透極低常採離散粒子計數器（DPC）。
> 量測風速無法偵測針孔微漏（A 錯）；目視透光法完全不符合 ISO 14644-3 定量標準（C 錯）；已安裝濾網必須全數掃描（D 錯）。
> 出處：ISO 14644-3；NEBB 無塵室測試認證程序標準。

## [試車] 執行 FFU 與無塵室 L4 / L5 現場試車驗證時，關於試車前條件與洩漏修補原則，下列哪些敘述正確？（複選）
level: 3
- [x] 正式 ISO 14644-3 驗證前，須確認 MAU 已送風維持正壓，並完成全區 FFU 風速粗調與穩定吹掃 24 小時以上
- [x] 若掃描發現邊框或接縫微漏，可用低釋氣膠修補後複測，但修補總面積須符合規範上限（常見不超過濾面 3–5%）
- [x] 若掃描發現濾材本身出現大面積破損，不可修補，必須直接更換整片濾網
- [ ] 單向流區於濾網下方 150–300 mm 量測風速時，只要整體平均值達標，單點風速偏低超過 ±30% 亦無妨
- [ ] 為縮短試車時程，可先執行 PAO 洩漏掃描與微粒計數，再補做群控定址與風速平衡
> **正解 A、B、C**：驗證前必須由 MAU 建立正壓並穩定吹掃 24 小時以上，避免施工殘塵與倒灌影響微粒計數（A）；邊框微漏依規範可用低釋氣膠修補且控制總修補面積在 3–5% 以內並複測（B）；濾材大面積破損則必須整片更換（C）。
> 單向流區風速均勻度常見要求各點在平均值的 ±15% 或 ±20% 以內，偏離 ±30% 不合格（D 錯）；必須先完成群控定址與風速粗調平衡，才能進行正式 PAO 掃描與粒子計數（E 錯）。
> 出處：ISO 14644-3；IEST-RP-CC006；NEBB 無塵室測試認證程序標準。

## [維運] 無塵室日常維運中，若在 FMCS 發現某整區 FFU 在恆風量模式下，運轉轉速百分比（% RPM）與電流均呈現逐月緩慢上升，最可能的原因為何？
level: 1
- [ ] 室內 LED 照明燈具亮度衰減
- [x] 高效濾網正常積塵壓損升高，或回風路徑（如 DCC 盤管 / 預濾網）阻力增加
- [ ] MAU 外氣露點溫度設定過低
- [ ] 高架地板開孔率突然被加大兩倍
> **正解 B**：在恆風量控制模式下，FFU 會自動提高轉速來克服增加的系統阻力以維持設定風速；當濾網逐月積塵或回風側 DCC 乾盤管積塵使壓損上升時，整個區域的 % RPM 與消耗電流就會同步緩慢爬升。
> 照明衰減與風阻無關（A 錯）；外氣露點不直接改變循環風路壓損（C 錯）；高架地板開孔率變大反而會使阻力下降，轉速應降低而非上升（D 錯）。
> 出處：ISO 14644-2；FFU 維運與 FMCS 監控實務。

# 題組：某無塵室 ISO Class 5 黃光區 FFU 系統試車與維運案例
某無塵室 ISO Class 5 黃光區採用 EC 馬達搭配 PTFE 薄膜 ULPA 濾網（Gel Seal）及群控系統。設計單台濾網出廠初壓損為 110 Pa（額定風量下），回風夾道與 DCC 乾盤管等系統壓損合計為 45 Pa。下圖為本案 L5 試車階段於該區濾網下方 200 mm 處量測之 5 點風速分布紀錄示意圖（設定平均風速目標 0.40 m/s）。
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="ISO Class 5 黃光區 FFU 試車五點風速與壓損測點示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="45" y="35" width="470" height="55" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="280" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">FFU + PTFE ULPA 濾網層（初壓損 110 Pa）</text>
  <text x="280" y="78" text-anchor="middle" font-size="12" fill="var(--mute)">回風夾道與 DCC 系統壓損：45 Pa</text>
  <line x1="45" y1="145" x2="515" y2="145" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="280" y="132" text-anchor="middle" font-size="12" fill="var(--brand)">濾網下方 200 mm 風速量測平面</text>
  <circle cx="95" cy="145" r="6" fill="var(--cold)"/>
  <text x="95" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">點 1</text>
  <text x="95" y="190" text-anchor="middle" font-size="12" fill="var(--cold)">0.36 m/s</text>
  <circle cx="188" cy="145" r="6" fill="var(--ok)"/>
  <text x="188" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">點 2</text>
  <text x="188" y="190" text-anchor="middle" font-size="12" fill="var(--ok)">0.40 m/s</text>
  <circle cx="280" cy="145" r="6" fill="var(--hot)"/>
  <text x="280" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">點 3</text>
  <text x="280" y="190" text-anchor="middle" font-size="12" fill="var(--hot)">0.44 m/s</text>
  <circle cx="372" cy="145" r="6" fill="var(--ok)"/>
  <text x="372" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">點 4</text>
  <text x="372" y="190" text-anchor="middle" font-size="12" fill="var(--ok)">0.38 m/s</text>
  <circle cx="465" cy="145" r="6" fill="var(--ok)"/>
  <text x="465" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">點 5</text>
  <text x="465" y="190" text-anchor="middle" font-size="12" fill="var(--ok)">0.42 m/s</text>
  <rect x="85" y="218" width="390" height="36" rx="4" fill="var(--panel)" stroke="var(--line)" stroke-width="1.2"/>
  <text x="280" y="241" text-anchor="middle" font-size="12" fill="var(--mute)">本區 5 點實測平均風速 = 0.40 m/s（目標範圍 0.30–0.45 m/s）</text>
</svg>
```

## [試車] 承題組與上圖量測數據，該區 5 點實測平均風速為 0.40 m/s，則最大偏差點與平均值之相對偏差百分比（取絕對值）為多少 %？
level: 2
answer: 10 ± 0.5 %
> **正解 10 %**：5 點風速分別為 0.36、0.40、0.44、0.38、0.42 m/s，平均值 v_avg = (0.36 + 0.40 + 0.44 + 0.38 + 0.42) / 5 = 0.40 m/s。最大偏離點為點 1（0.36 m/s）與點 3（0.44 m/s），絕對差值均為 |0.44 - 0.40| = 0.04 m/s。相對偏差百分比為 0.04 / 0.40 × 100% = 10%，符合一般單向流均勻度 ±15% 或 ±20% 以內之規範要求。
> 出處：ISO 14644-3；NEBB 無塵室測試認證程序標準。

## [維運] 依題組條件，若本案採「2 倍初壓損」作為濾網終期更換壓損基準，且回風夾道與 DCC 系統壓損維持 45 Pa 不變，當濾網積塵達更換終期時，FFU 風機需克服的總靜壓約為多少 Pa？
level: 3
answer: 265 ± 5 Pa
> **正解 265 Pa**：濾網終期壓損抓 2 倍初壓損，即 ΔP_filter,final = 2 × 110 = 220 Pa。加上回風夾道與 DCC 乾盤管系統壓損 ΔP_sys = 45 Pa，故終期總靜壓 ΔP_total = 220 + 45 = 265 Pa。維運時應追蹤代表區壓差趨勢，並於接近終壓損時依全生命週期電費（LCC）規劃分批換網。
> 出處：FFU 設計與維運壓損基準經驗值。

## [維運] 本案黃光區正式投產後，廠務團隊計畫於假日非生產時段調降 FFU 轉速以節省電費，且同時需對某 1 片受損濾網執行單片更換。下列哪一項維運操作規範正確？
level: 3
- [ ] 非生產時段為最大化節能，可將全部 FFU 轉速調降至 0%（全關），僅保留 MAU 送風即可
- [ ] 假日單向流區可不經任何微粒與氣流測試，直接將 FFU 風速由 0.40 m/s 降頻至 0.15 m/s
- [x] 單向流區任何降頻操作須先經微粒計數與煙霧流型測試驗證；單片更換濾網前須隔離下方機台，換後必複測 PAO/DEHS 洩漏與風速並登錄新序號
- [ ] 單片更換濾網因已有出廠掃描報告，現場裝入 Gel Seal 後無需再執行現場洩漏掃描
> **正解 C**：單向流區降頻會改變氣流平行度與微粒推離能力，必須經微粒計數與煙霧流型測試驗證不影響良率方可實施，且非生產時段亦不可全關 FFU 以免潔淨度崩潰或水氣入侵；單片更換濾網時須隔離防護下方機台，安裝後必須針對該片重新執行 PAO / DEHS 現場洩漏掃描與風速確認，並更新序號台帳。
> 全關 FFU 會導致室壓與潔淨度失控（A 錯）；未經測試逕自大幅降頻屬重大違規（B 錯）；出廠報告無法保證現場運輸與嵌入 Gel Seal 過程未受損或未旁通，換網後必測現場洩漏（D 錯）。
> 出處：ISO 14644-2 / -5；IEST-RP-CC006。

# /題組

## [設計] 500 m²、淨高 3 m 的 ISO 6 無塵室，覆蓋率 30%，採外框 1.44 m²、有效面積 1.30 m² 的 FFU，面風速 0.40 m/s，台數無條件進位。換氣次數約為多少？
level: 2
answer: 131 ± 3 次/h
> **正解約 131 次/h**：台數 ⌈500 × 0.30 / 1.44⌉ = 105 台；單台 1.30 × 0.40 × 3,600 = 1,872 CMH；總風量 105 × 1,872 = 196,560 CMH；ACH = 196,560 / 1,500 ≈ 131。
> 出處：ISO 14644-1；本站 FFU 章設計頁算例。

## [原理] 依 ISO 14644-1:2015，粒子濃度上限公式 Cn = 10^N × (0.1/D)^2.08。ISO 6 相對 ISO 5，在同一粒徑的允許濃度是幾倍？
level: 1
- [ ] 2 倍
- [ ] 5 倍
- [x] 10 倍
- [ ] 100 倍
> **正解 C**：公式中等級 N 為 10 的次方，每升一級允許濃度 ×10；≥ 0.5 µm 時 ISO 5 為 3,520、ISO 6 為 35,200 個/m³。
> 出處：ISO 14644-1:2015 Table 1。
