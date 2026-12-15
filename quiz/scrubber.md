---
title: 洗滌塔 · 液氣比 L/G · 沸石轉輪與 RTO
---

## [原理] 濕式填充洗滌塔中，「液氣比（L/G）」的物理意義為何？
level: 1
- [ ] 洗滌塔塔體高度與塔體直徑的幾何比值
- [x] 循環噴淋液體流量與處理氣體流量的比值（L/m³），決定氣液接觸潤濕面積與質傳吸收效率
- [ ] 洗滌塔進氣口與排氣口的靜壓差比值
- [ ] 濃縮酸鹼藥劑原液與補充清水的體積混合比例
> **正解 B**：液氣比（Liquid-to-Gas Ratio，L/G）定義為循環噴淋水量（L/h 或 L/min）與處理氣體體積流量（m³/h 或 m³/min）之比值（單位通常為 L/m³，一般酸鹼洗滌常見 2.0–4.0 L/m³）。L/G 越高代表單位體積氣體接觸到的液滴潤濕面積越多，有助提高質傳吸收率，但過高會增加水泵能耗並提高液泛（Flooding）風險。
> 塔高徑比（A）、進出口壓差比（C）與藥水稀釋比（D）均非 L/G 定義。
> 出處：USEPA Wet Scrubbers；ACGIH《Industrial Ventilation》。

## [原理] 下圖為立式逆流濕式填充洗滌塔（AEX 鹼洗塔）系統配置示意圖，關於圖中設備配置與水質控制的原理，下列哪一項敘述**最不正確**？
level: 2
```svg
<svg viewBox="0 0 560 310" role="img" aria-label="立式逆流濕式填充洗滌塔系統配置與控制示意圖">
  <rect x="0" y="0" width="560" height="310" fill="var(--bg)"/>
  <!-- Tower body -->
  <rect x="175" y="45" width="130" height="225" rx="8" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <rect x="183" y="65" width="114" height="24" fill="var(--brand)" fill-opacity="0.2" stroke="var(--brand)" stroke-width="1.4"/>
  <text x="240" y="81" text-anchor="middle" font-size="12" fill="var(--ink)">除霧器 (Demister)</text>
  <line x1="185" y1="108" x2="295" y2="108" stroke="var(--cold)" stroke-width="2"/>
  <text x="240" y="102" text-anchor="middle" font-size="12" fill="var(--cold)">噴淋層 (Spray)</text>
  <rect x="183" y="122" width="114" height="65" fill="var(--mute)" fill-opacity="0.2" stroke="var(--mute)" stroke-width="1.4"/>
  <text x="240" y="159" text-anchor="middle" font-size="12" fill="var(--ink)">填充層 (Packing)</text>
  <!-- Sump water -->
  <rect x="177" y="220" width="126" height="48" fill="var(--cold)" fill-opacity="0.22"/>
  <text x="240" y="248" text-anchor="middle" font-size="12" fill="var(--ink)">循環水槽 (pH 8–10)</text>
  <!-- Gas inlet & outlet -->
  <line x1="60" y1="202" x2="175" y2="202" stroke="var(--hot)" stroke-width="2.5"/>
  <text x="115" y="192" text-anchor="middle" font-size="12" fill="var(--hot)">AEX 酸氣進氣 →</text>
  <polyline points="240,45 240,22 390,22 390,55" fill="none" stroke="var(--ok)" stroke-width="2.5"/>
  <rect x="355" y="55" width="75" height="36" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>
  <text x="392" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">排氣風機</text>
  <line x1="430" y1="73" x2="500" y2="73" stroke="var(--ok)" stroke-width="2.5"/>
  <text x="468" y="63" text-anchor="middle" font-size="12" fill="var(--ok)">往煙囪</text>
  <!-- Pump & bypass -->
  <polyline points="305,245 365,245 365,108 295,108" fill="none" stroke="var(--cold)" stroke-width="2"/>
  <circle cx="365" cy="245" r="14" fill="var(--panel)" stroke="var(--cold)" stroke-width="1.8"/>
  <text x="365" y="249" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)">1+1</text>
  <rect x="395" y="155" width="135" height="40" rx="4" fill="var(--panel)" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="462" y="172" text-anchor="middle" font-size="12" fill="var(--ink)">泵出口旁通管</text>
  <text x="462" y="188" text-anchor="middle" font-size="12" fill="var(--warn)">pH / ORP 電極</text>
  <line x1="365" y1="175" x2="395" y2="175" stroke="var(--warn)" stroke-width="1.6"/>
  <!-- Blowdown -->
  <line x1="175" y1="255" x2="85" y2="255" stroke="var(--dp)" stroke-width="2"/>
  <text x="112" y="245" text-anchor="middle" font-size="12" fill="var(--dp)">電導度 Blowdown</text>
</svg>
```
- [ ] 將排氣風機設於洗滌塔下游採負壓抽吸，可避免塔內酸鹼氣體從人孔與法蘭外洩
- [ ] 除霧器（Demister）設於噴淋層上方，用來攔截液滴防止 Carryover 造成風機葉輪結垢
- [x] 為節省廠區用水，循環水槽只需不斷補充清水並關閉 Blowdown 排放閥即可達到零排放
- [ ] pH / ORP 電極裝於循環泵出口含隔離閥之旁通管，利於不停塔抽出清洗與校正
> **正解 C**：酸鹼中和反應會持續生成鹽類（如 NaCl、Na₂SO₄），若只補水不排放，循環水鹽分飽和後會在填充材與噴嘴表面結晶堵塞塔體；必須以電導度計（Conductivity）連動自動排放閥執行濃縮排放（Blowdown）。
> 風機設於下游負壓抽吸防外洩（A）、除霧器防液滴帶出（B）、電極裝於泵出口旁通管利於維護校正（D）皆為正確原理與設計。
> 出處：USEPA Wet Scrubbers；水質處理與洗滌塔設計實務。

## [原理] 針對「低濃度、大風量」的半導體有機溶劑排氣（VEX），為何常在 RTO（蓄熱式焚化爐）前先配置「沸石轉輪」？
level: 1
- [ ] 沸石轉輪可直接在常溫下將所有 VOCs 分解為無害的二氧化碳與水
- [x] 先吸附濃縮廢氣 5–20 倍以大幅縮小進入 RTO 的風量，降低 RTO 設備體積與輔助燃料耗量
- [ ] 沸石轉輪可同時吸收並中和無機強酸氣體（HF / HCl）
- [ ] 用來提高排氣的相對濕度至 100% RH 以利燃燒
> **正解 B**：大風量低濃度的 VEX 若直接進入 RTO 升溫至 750–850 °C 以上，會消耗巨量天然氣輔助燃料且設備體積龐大；經疏水性沸石轉輪吸附濃縮 5–20 倍後，RTO 僅需處理原本 1/5 到 1/20 的脫附風量，甚至可達「自持燃燒（Self-sustaining）」。
> 沸石轉輪僅為物理吸附濃縮而非氧化分解（A 錯）；轉輪不可用於無機酸氣（C 錯）；進氣需過濾與降溫（< 40 °C），非加濕至 100%（D 錯）。
> 出處：USEPA Cost Manual；NFPA 86；VOC 尾氣處理設計實務。

## [原理] 某 VOC 廢氣進氣風量為 40,000 CMH、進口濃度為 120 ppmv，沸石轉輪濃縮倍數為 10 倍且吸附去除率為 95%，則進入 RTO 的濃縮脫附氣體理論濃度約為多少 ppmv？
level: 2
answer: 1140 ± 15 ppmv
> **正解 1,140 ppmv**：沸石轉輪將進氣中 95% 的 VOC 質量轉移至僅為原風量 1/10 的脫附熱風中，故理論濃縮後濃度為 C_des = C_in × CR × η_rot。代入 C_in = 120 ppmv、濃縮倍數 CR = 10、去除率 η_rot = 0.95，得 C_des = 120 × 10 × 0.95 = 1,140 ppmv。
> 出處：沸石轉輪濃縮質傳質量平衡原理。

## [設計] 某濕式填充洗滌塔處理風量為 36,000 CMH，塔體內徑為 2.4 m，其空塔氣速（Superficial Velocity）約為多少 m/s？
level: 1
answer: 2.21 ± 0.05 m/s
> **正解 2.21 m/s**：先將處理風量換算為 m³/s：Q = 36,000 / 3,600 = 10.0 m³/s。計算圓形塔體截面積：A = πD² / 4 = π× 2.4² / 4 ≈ 4.5239 m²。空塔氣速 v_s = Q / A = 10.0 / 4.5239 ≈ 2.21 m/s，落於立式逆流填充塔常見設計範圍（1.5–2.5 m/s），且須低於液泛速度的 60–75%。
> 出處：USEPA Wet Scrubbers；ACGIH《Industrial Ventilation》。

## [設計] 若某濕式洗滌塔處理風量為 24,000 CMH，循環噴淋水量為 72 m³/h，則其液氣比 L/G 約為多少 L/m³？
level: 1
answer: 3.0 ± 0.1 L/m³
> **正解 3.0 L/m³**：將噴淋水量換算為 L/h：L = 72 m³/h × 1,000 L/m³ = 72,000 L/h。液氣比 L/G = 72,000 L/h / 24,000 m³/h = 3.0 L/m³，符合一般酸鹼洗滌塔常見設計範圍（2.0–4.0 L/m³）。
> 出處：USEPA Wet Scrubbers；洗滌塔設計基準。

## [設計] 某溶劑混合氣體之爆炸下限（LEL）為 12,000 ppmv，依 NFPA 86 規範進入 RTO 前不得超過 25% LEL，則濃縮氣體最高允許濃度為多少 ppmv？
level: 1
answer: 3000 ± 50 ppmv
> **正解 3,000 ppmv**：依安全上限規定不得超過 25% LEL，故最高允許濃度 = 12,000 × 25% = 3,000 ppmv。當進氣濃度突波或濃縮倍數過高逼近 25% LEL 時，須由多組表決的快速反應 LEL 偵測器連鎖開啟新鮮空氣稀釋閥或緊急旁通。
> 出處：NFPA 86（Standard for Ovens and Furnaces）；RTO 安全設計基準。

## [設計] 設計處理含「氟化氫（HF）」酸性排氣的 FRP 洗滌塔及管路時，下列哪一項材質與藥劑選用規範正確？
level: 2
- [ ] 塔體內襯可採用一般 E-glass 玻璃纖維面氈，並以硫酸（H₂SO₄）作為循環吸收液
- [x] FRP 塔體內襯耐蝕層須採用有機合成纖維表面紗（如聚酯/PP 面氈）或全 PP 塔體，並以氫氧化鈉（NaOH）鹼液維持 pH 8–10 吸收
- [ ] 為了增加強度，循環水泵葉輪與殼體應採用一般鑄鐵材質
- [ ] 若排氣含有高濃度氮氧化物（NOx），單靠一層清水噴淋即可達到 99% 去除率
> **正解 B**：氫氟酸（HF）會強烈腐蝕玻璃纖維中的二氧化矽成分，導致 FRP 樹脂層剝離與塔體滲漏，因此內襯必須採用有機合成纖維表面紗（Surfacing Veil）或全 PP 結構；AEX 酸氣則以 NaOH 鹼液維持 pH 8–10 中和吸收。
> 一般 E-glass 玻璃纖維會被 HF 腐蝕，且硫酸無法中和酸氣（A 錯）；鑄鐵無法耐強酸鹼與氟離子腐蝕（C 錯）；NOx 在水中溶解度極低，單靠清水無法有效吸收，須評估多段還原或氧化藥劑（D 錯）。
> 出處：USEPA Wet Scrubbers；FRP 耐蝕設備設計實務。

## [送審] 業主審查洗滌塔與 RTO 送審文件及圖面時，下列哪些情況屬於應立即退回要求補正的重大缺漏？（複選）
level: 2
- [x] 基礎與地震錨栓計算僅依「設備空重」計算，未採用「滿水操作重量」
- [x] 送審文件未說明洗滌塔濃縮排放（Blowdown）設計電導度基準與每日廢水排放量估算
- [x] 圖面顯示排放煙囪採樣孔前後直管段不足環保排放檢測規範要求，且無檢測平台
- [ ] 送審已明確標示 RTO 天然氣遮斷閥與防爆電氣認證，並註明「燃氣及電氣安全請相關專業另行審查」
- [ ] 送審計算書已將填充層與除霧器「終期積垢壓損」回饋給前端排氣風機計算書
> **正解 A、B、C**：洗滌塔運轉時槽內充滿循環水，滿水操作重遠大於空重，基礎錨栓必須依滿水重計算（A）；缺 Blowdown 每日廢水量與補水量估算會導致廠務純水/廢水系統界面無法校核（B）；煙囪採樣孔前後直管段不足與缺平台會導致環保檢測無法通過（C）。
> D（燃氣與防爆電氣分界由相關專業另審）與 E（終期壓損回饋風機計算）均為正確的送審內容。
> 出處：USEPA Cost Manual；固定污染源採樣設施規範；業主方送審實務。

## [送審] 審查沸石轉輪＋RTO 熱平衡與安全連鎖送審計算書時，業主方最應確認下列哪一項文件完整性？
level: 3
- [ ] 僅需確認煙囪油漆顏色與廠房外觀一致即可
- [x] 須檢附轉輪濃縮倍數、脫附風量、RTO 入口 25% LEL 偵測器反應時間及超標稀釋/緊急旁通連鎖邏輯，並確認燃氣與防爆電氣標註另審
- [ ] 要求廠商刪除轉輪前之 F8/F9 過濾器與冷卻盤管，以降低總壓損
- [ ] 允許廠商在送審階段省略循環水泵的 NPSHa 檢核，待現場試車時再確認
> **正解 B**：RTO 送審必須核對濃縮熱平衡計算與安全餘裕，包含濃縮出口至 RTO 入口的快速反應 LEL 偵測器配置（常見雙重或三重表決）、反應時間及超標時開啟稀釋風門/緊急旁通之連鎖邏輯，並將燃氣及防爆電氣部分標註請相關專業另行審查。
> 轉輪前若刪除 F8/F9 過濾與降溫（< 40 °C），粉塵與高沸點矽氧烷會迅速毒化沸石（C 錯）；循環水泵 NPSHa 必須在送審階段完成水力檢核（D 錯）。
> 出處：NFPA 86；業主方送審審查實務。

## [送審] 審查洗滌塔加藥與儀表 P&ID 圖面時，關於「pH / ORP 感測電極」與「化學藥槽」的安裝設計，下列哪一項審查意見正確？
level: 2
- [ ] 應將 pH / ORP 電極直接埋設於洗滌塔底部水槽中央，以節省管路空間
- [ ] 酸槽與鹼槽可共用同一座無隔間防溢堤，且不需標示緊急沖淋洗眼器
- [x] 應要求將 pH / ORP 電極設於循環泵出口含隔離閥之旁通管（利於抽出校正），並要求酸鹼藥槽分區設獨立防溢堤與緊急洗眼器
- [ ] 濃酸鹼加藥管線法蘭接頭不需任何防護罩，直接暴露於走道上方即可
> **正解 C**：pH/ORP 電極極易因鹽類或生物膜結垢鈍化，必須定期抽出清洗與標準緩衝液校正，裝於含隔離閥的泵出口旁通管才可在不停塔狀態下抽校；酸鹼藥槽須分區設獨立防溢堤（Dike）防洩漏混流，並標示緊急沖淋洗眼器。
> 電極埋於塔底將無法維護校正（A 錯）；酸鹼藥槽不可共用無隔間防溢堤以免漏液混槽劇烈放熱（B 錯）；濃酸鹼高風險法蘭須加裝防噴濺保護罩（D 錯）。
> 出處：業主方送審審查實務；職業安全衛生規範。

## [施工] 洗滌塔施工安裝階段，在封閉人孔（Manhole）前必須執行哪一項關鍵的檢查點（Hold Point）？
level: 1
- [ ] 確認煙囪頂端已經開始排出處理後廢氣
- [x] 確認填充層平整高度、噴嘴無雜物阻塞且噴淋角度正確、除霧器（Demister）安裝緊密無旁通縫隙並拍照存證
- [ ] 確認加藥桶已經倒入 100% 濃度的強酸與強鹼原液
- [ ] 確認 pH / ORP 電極玻璃球泡處於完全乾燥曝露狀態
> **正解 B**：塔體封閉人孔進入試車後極難目視內部，若循環管未沖淨導致塑膠屑堵死噴嘴，或除霧器邊緣留有旁通縫隙，試車時會立刻發生偏流吸收不良或煙囪噴出酸鹼霧雨；因此封閉人孔前必須設為 Hold Point 逐項查驗並拍照存證。
> 封閉前尚未開始排氣（A 錯）；加藥桶不可隨意提前混入原液（C 錯）；pH/ORP 電極球泡須保持濕潤不可乾燥曝露（D 錯）。
> 出處：洗滌塔與 RTO 原廠 IOM；無塵室施工查驗實務。

## [施工] 下圖為某廠 VEX 沸石轉輪＋RTO 系統施工安裝查驗示意圖，圖中標示 ①～④ 四處施工細節，請問哪兩處已違反施工規範？（複選）
level: 3
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="沸石轉輪與 RTO 系統施工安裝查驗示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <!-- Pre-filter + Coil -->
  <rect x="30" y="95" width="75" height="90" rx="4" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="67" y="135" text-anchor="middle" font-size="12" fill="var(--ink)">G4+F9 過濾</text>
  <text x="67" y="153" text-anchor="middle" font-size="12" fill="var(--ok)">&amp; 冷卻 &lt;40°C</text>
  <circle cx="67" cy="65" r="11" fill="var(--brand)"/>
  <text x="67" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <!-- Rotor -->
  <line x1="105" y1="140" x2="165" y2="140" stroke="var(--ink)" stroke-width="2"/>
  <rect x="165" y="75" width="80" height="130" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="205" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">沸石轉輪</text>
  <text x="205" y="154" text-anchor="middle" font-size="12" fill="var(--hot)">密封條過緊卡滯</text>
  <circle cx="205" cy="52" r="11" fill="var(--brand)"/>
  <text x="205" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <!-- LEL + Flame arrester -->
  <line x1="245" y1="140" x2="345" y2="140" stroke="var(--warn)" stroke-width="2.2"/>
  <rect x="275" y="122" width="40" height="36" rx="3" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.6"/>
  <text x="295" y="144" text-anchor="middle" font-size="12" fill="var(--ok)">阻火器</text>
  <circle cx="295" cy="95" r="11" fill="var(--brand)"/>
  <text x="295" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <text x="295" y="180" text-anchor="middle" font-size="12" fill="var(--ink)">LEL + 阻火器就位</text>
  <!-- RTO -->
  <rect x="345" y="65" width="175" height="150" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="432" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">RTO 蓄熱焚化爐</text>
  <rect x="365" y="110" width="60" height="80" fill="var(--hot)" fill-opacity="0.18" stroke="var(--hot)" stroke-width="1.5"/>
  <text x="395" y="154" text-anchor="middle" font-size="12" fill="var(--hot)">破損磚</text>
  <rect x="440" y="110" width="60" height="80" fill="var(--mute)" fill-opacity="0.2" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="470" y="154" text-anchor="middle" font-size="12" fill="var(--ink)">蓄熱磚</text>
  <circle cx="432" cy="42" r="11" fill="var(--brand)"/>
  <text x="432" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
  <text x="432" y="240" text-anchor="middle" font-size="12" fill="var(--hot)">破損蓄熱磚未剔除且疊裝留縫</text>
</svg>
```
- [ ] ① 轉輪前依設計安裝 G4+F9 多段過濾器與冷卻盤管（控制進氣 < 40 °C）
- [x] ② 沸石轉輪周邊密封條（Seal）安裝壓迫過緊，導致轉輪轉動阻力過大卡滯
- [ ] ③ 濃縮脫附管路依設計裝設 LEL 偵測器與阻火器（Flame Arrester）
- [x] ④ RTO 陶瓷蓄熱磚未剔除破損件且疊裝時留有縫隙，造成氣流短路（Bypass）
> **正解 B、D**：② 處轉輪密封條壓迫過緊會磨損密封件並使驅動馬達過載卡死（過鬆則未處理廢氣滲漏超標）；④ 處 RTO 陶瓷蓄熱磚若有破損或疊裝留縫，高低溫氣流會走阻力最低的縫隙短路（Bypass），導致熱回收效率大幅下降、排氣溫度偏高與燃料費暴增。
> ① 裝設多段過濾與冷卻盤管（A）、③ 裝設 LEL 與阻火器（C）皆為正確施工做法。
> 出處：洗滌塔與 RTO 原廠 IOM；NFPA 86；施工品質查驗實務。

## [施工] 針對 FRP / PP 洗滌塔塔體吊裝、填充材裝填與滿水試漏施工要求，下列敘述何者正確？
level: 2
- [ ] FRP 塔體吊裝時可直接用細鋼索環繞勒緊塔身中央吊起，不需使用展開梁
- [ ] 裝填多孔填充材時，人員可直接站在填充材上層來回踩踏壓實
- [x] 吊裝須使用展開梁、軟質吊帶與原廠吊耳；裝填填料須鋪木板避免踩碎，且儲水槽須滿水至溢流位靜置 24 小時試漏
- [ ] 循環管路焊接完成後應先裝上噴嘴頭，再一起沖洗管路內部的焊渣與塑膠屑
> **正解 C**：FRP / PP 殼體剛性較鋼材弱，吊裝必須使用展開梁（Spreader Beam）、軟質吊帶與原廠指定吊耳；裝填填充材不可直接踩踏，應鋪設木板均勻分布重量；儲水槽須注水至溢流位靜置 24 小時檢查無滲漏。
> 鋼索勒緊塔身會壓扁或裂傷殼體（A 錯）；直接踩踏會壓碎或變形填料（B 錯）；未沖管先裝噴嘴會讓塑膠屑與焊渣立刻堵死噴嘴（D 錯）。
> 出處：FRP / 塑膠設備安裝規範；洗滌塔原廠 IOM。

## [試車] 新安裝的 RTO 設備在試車（L3）首次點火升溫時，為何必須嚴格遵守原廠的「烘爐（Dry-out）升溫曲線」？
level: 2
- [ ] 為了在試車階段盡量減少天然氣的消耗量
- [x] 緩慢排除耐火棉與蓄熱陶瓷中的殘餘水氣，避免快速升溫產生蒸氣膨脹導致耐火材龜裂剝落
- [ ] 為了測試排氣風機在低溫下的最大軸功率
- [ ] 為了讓煙囪產生大量明顯白煙以確認排氣路徑
> **正解 B**：新安裝的 RTO 耐火棉、陶瓷蓄熱體與接著劑含有殘餘水分；若未依原廠升溫曲線緩慢烘爐（Dry-out）而直接快速升溫至 750–850 °C 以上，內部水氣瞬間汽化膨脹會破壞耐火內襯結構，造成龜裂崩解。須待烘爐完成且蓄熱換向閥動作平穩後，才可導入 VOC 廢氣。
> 烘爐耗時較長並非為了省天然氣（A 錯）；與風機最大功率測試（C）或製造白煙（D）無關。
> 出處：NFPA 86；RTO 原廠試車程序。

## [維運] 維運人員執行洗滌塔酸洗（CIP）或更換化學藥劑時，為何嚴禁將濃酸直接倒入含有大量殘餘次氯酸鈉（NaOCl）的循環槽中？
level: 1
- [ ] 會導致 PP 填充材在常溫下瞬間熔化
- [x] 強酸與次氯酸鈉劇烈反應會瞬間釋放劇毒氯氣（Cl₂），危及人員生命安全
- [ ] 會使循環水泵三相馬達立即反轉
- [ ] 會造成電導度計讀值永久歸零
> **正解 B**：NaOCl（或硫化物）在強酸性環境下會迅速分解並釋放大量劇毒氯氣（Cl₂）（或硫化氫 H₂S），這是洗滌塔 CIP 清洗作業最致命的化學危害之一；執行酸洗前必須先將舊液徹底排空並以清水置換，人員須穿戴耐酸鹼防護具且確認旁有可用洗眼器。
> 強酸與 NaOCl 反應不會直接熔化 PP（A 錯）、不會使馬達反轉（C 錯），亦不會使電導度歸零（D 錯）。
> 出處：職業安全衛生規範；洗滌塔操作維護手冊。

## [維運] 關於洗滌塔與沸石轉輪＋RTO 系統的日常故障排查與停機維護作業，下列哪些敘述正確？（複選）
level: 3
- [x] 若洗滌塔填充層壓降（ΔP）相較試車「乾淨基準值」持續攀升，代表填充材結垢、結晶堵塞或循環水量過大引發液泛
- [x] 若發現 RTO 輔助燃料消耗大增，應優先比較蓄熱體進出口溫差（判斷熱回收率是否下降）並檢查換向閥氣缸與密封面是否內漏
- [x] 長期停機時，洗滌塔應排空含鹽循環水並清水沖洗填充材防乾燥硬結，且將 pH/ORP 電極拆下浸泡於專屬保護液保存
- [ ] 若發現 pH 無法維持設定值，應直接把計量泵衝程調至 100% 並忽略電極校正與藥桶液位檢查
- [ ] 切換 N+1 備援 RTO 時，應先關閉運轉塔風門切換氣流至備援 RTO 後，再點火升溫備援 RTO
> **正解 A、B、C**：比對試車乾淨基準壓降可精準判斷結垢或液泛（A）；RTO 耗氣暴增主因是蓄熱磚堵塞偏流或換向閥內漏導致熱回收率下滑（B）；長期停機排空鹽水沖洗與電極泡保護液可防止結塊與電極乾涸失效（C）。
> pH 失控應優先以標準緩衝液比對電極、檢查計量泵氣鎖/底閥與藥桶液位，不可盲目調滿衝程（D 錯）；切換 N+1 備援 RTO 必須先開啟備援並預熱爐膛至工作溫度後再切換隔離風門，不可冷爐進廢氣（E 錯）。
> 出處：USEPA Wet Scrubbers；ASHRAE Handbook（O&M）；原廠操作手冊通則。

# 題組：某無塵室 AEX 鹼性洗滌塔與 VEX 系統試車及維運案例
某無塵室設置立式逆流鹼性洗滌塔處理製程酸性排氣（AEX，含 HCl 與少量 HF），並於廠區另設 VEX 沸石轉輪＋RTO 系統。下圖為本案 AEX 洗滌塔於 L4/L5 驗收階段之測試配置與環保煙囪採樣示意圖。於設計滿載風量下，第三方檢測機構進行煙囪進出口同步採樣，測得進口 HCl 濃度為 50 ppmv、出口排放濃度為 1.5 ppmv（假設進出口風量相同）。
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="AEX 鹼性洗滌塔 L4 L5 試車與煙囪進出口採樣示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="155" y="55" width="120" height="185" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="215" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">AEX 洗滌塔</text>
  <text x="215" y="155" text-anchor="middle" font-size="12" fill="var(--mute)">NaOH 鹼洗</text>
  <text x="215" y="173" text-anchor="middle" font-size="12" fill="var(--mute)">(pH 8–10)</text>
  <!-- Inlet -->
  <line x1="25" y1="190" x2="155" y2="190" stroke="var(--hot)" stroke-width="2.5"/>
  <circle cx="90" cy="190" r="5" fill="var(--hot)"/>
  <text x="88" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">進口：50 ppmv</text>
  <!-- Outlet to Fan and Stack -->
  <polyline points="215,55 215,32 340,32 340,70" fill="none" stroke="var(--ok)" stroke-width="2.5"/>
  <rect x="305" y="70" width="70" height="36" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>
  <text x="340" y="93" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">排氣風機</text>
  <polyline points="375,88 450,88 450,25" fill="none" stroke="var(--ok)" stroke-width="2.5"/>
  <!-- Stack & platform -->
  <rect x="438" y="25" width="24" height="190" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="412" y1="115" x2="488" y2="115" stroke="var(--brand)" stroke-width="2"/>
  <text x="450" y="138" text-anchor="middle" font-size="12" fill="var(--brand)">法規採樣平台</text>
  <circle cx="450" cy="80" r="5" fill="var(--ok)"/>
  <text x="450" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">出口：1.5 ppmv</text>
  <!-- DP gauge -->
  <polyline points="155,105 110,105 110,130" fill="none" stroke="var(--mute)" stroke-width="1.4"/>
  <polyline points="155,155 110,155 110,130" fill="none" stroke="var(--mute)" stroke-width="1.4"/>
  <circle cx="110" cy="130" r="15" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="110" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">ΔP</text>
  <text x="280" y="262" text-anchor="middle" font-size="12" fill="var(--mute)">L3 試車須先單開循環泵驗噴淋，再開風機記錄乾淨基準 ΔP</text>
</svg>
```

## [試車] 依題組與上圖同步採樣數據，該洗滌塔對 HCl 之實測去除效率為多少 %？（假設進出口風量相同）
level: 2
answer: 97 ± 0.5 %
> **正解 97 %**：依去除效率公式 η = (C_in - C_out) / C_in × 100%。代入進口濃度 C_in = 50 ppmv 與出口濃度 C_out = 1.5 ppmv，得 η = (50 - 1.5) / 50 × 100% = 48.5 / 50 × 100% = 97%。最終驗收仍須同時核對排放濃度與總量是否符合環保法規與設備合約保證值（二者取嚴格者）。
> 出處：固定污染源採樣檢測方法；ASHRAE Guideline 0。

## [試車] 在本案 L3 單機試車與 VEX 系統 L4 安全連鎖測試中，下列哪兩項執行程序完全正確？（複選）
level: 3
- [x] 洗滌塔 L3 試車時，先在「未開排氣風機」下單獨啟動循環水泵確認水幕覆蓋均勻且除霧器無穿透，再開風機記錄「乾淨基準壓降 ΔP」
- [x] VEX 系統執行 L4 測試時，須以標準氣體實際注入 LEL 偵測器模擬達到 25% LEL，驗證轉輪脫附降溫、稀釋風門開啟與 RTO 緊急旁通閥均確實動作
- [ ] 為節省時間，L3 試車時應先全速開啟排氣風機再啟動循環泵，並略過乾淨基準壓降紀錄
- [ ] L4 驗證 LEL 安全連鎖時，只需在控制室人機介面（HMI）軟體強制給定 25% 假訊號即可，不需使用標準氣體實測
> **正解 A、B**：無風狀態下先單開水泵可直接觀察噴嘴水幕覆蓋均勻度與除霧器是否穿透，接著再於設計風量下記錄乾淨狀態填充層壓降 ΔP 作為日後判堵基準（A）；L4 安全連鎖必須以標準氣體實際測試 LEL 偵測器至 25% LEL 動作，確認從現場感測器到稀釋閥/旁通閥的完整迴路正常（B）。
> 略過乾淨基準 ΔP 日後將無從比對結垢程度（C 錯）；僅用軟體強制點位無法驗證感測器反應時間與真實動作（D 錯）。
> 出處：ASHRAE Guideline 0；NFPA 86；原廠試車程序。

## [維運] 本案洗滌塔移交維運半年後，巡檢人員發現「煙囪出口與下游風管出現明顯液滴帶出（Carryover）」。最優先應檢查哪兩項異常？
level: 2
- [ ] 加藥桶液位是否過低與天然氣供氣壓力
- [x] 空塔氣速是否超過設計值（排氣風量過大），以及除霧器（Demister）是否堵塞偏流或移位破損
- [ ] 沸石轉輪的旋轉驅動馬達皮帶張力
- [ ] 廠區外氣相對濕度是否高於 80% RH
> **正解 B**：當排氣風量過大導致空塔氣速接近或超過液泛速度，或除霧器部分結晶堵塞造成局部氣速飆高（或除霧器移位破損留有旁通縫隙）時，高速氣流就會夾帶循環液滴穿透除霧器，造成下游風機葉輪結垢失衡與煙囪酸鹼霧雨。
> 藥桶液位與天然氣壓力（A）、轉輪皮帶（C）及大氣濕度（D）均不會直接導致洗滌塔除霧器帶水。
> 出處：USEPA Wet Scrubbers；ASHRAE Handbook（O&M）。

# /題組

## [設計] 計算題：AEX 洗滌塔處理風量 60,000 CMH，設計空塔氣速取 2.0 m/s，所需塔內徑約為多少 m？
level: 2
answer: 3.26 ± 0.05 m
> **正解約 3.26 m**：Q = 60,000 / 3,600 = 16.67 m³/s；截面 A = Q / v = 16.67 / 2.0 = 8.33 m²；D = √(4A / π) = √(4 × 8.33 / 3.1416) ≈ 3.26 m，實務取 3.3 m，回算氣速約 1.95 m/s。
> 還要向填充材廠商確認此氣速低於液泛速度的 60–75%。
> 出處：USEPA Air Pollution Control Cost Manual（Gas Absorbers）；本站洗滌塔章設計頁算例。

## [設計] 鹼洗塔以 NaOH 中和 HCl，鹽類主要由反應生成。下列哪一項是估算排放（Blowdown）量的正確做法？
level: 2
- [ ] 直接套用冷卻水塔公式 B = E / (COC − 1)，濃縮倍數取 3
- [x] B = 鹽生成量 ÷ 槽內允許鹽濃度，再補上補水帶入的鹽
- [ ] 排放量等於蒸發量，蒸發多少就排多少
- [ ] 只要 pH 控制正常就不必排放
> **正解 B**：洗滌塔的鹽主要是 HCl + NaOH → NaCl 生成的，例如吸收 0.0233 kmol/h HCl 生成 NaCl 1.36 kg/h，槽內允許 5,000 mg/L 時排放約 0.27 m³/h。
> A 是冷卻水塔的鹽來源（補水被濃縮）；C 把蒸發和排鹽混為一談；D 會讓鹽類飽和結晶堵塞填充材與噴嘴。
> 出處：USEPA Wet Scrubbers；本站洗滌塔章設計頁算例。

## [設計] 計算題：VEX 進氣 IPA 50 ppmv，沸石轉輪吸附效率 95%、濃縮 10 倍。IPA 的 LEL 為 2.0%（20,000 ppmv），濃縮後濃度約為多少 % LEL？
level: 2
answer: 2.4 ± 0.1 %
> **正解約 2.4% LEL**：濃縮後 = 50 × 0.95 × 10 = 475 ppmv；475 ÷ 20,000 = 2.4% LEL。
> 但若進氣突波 10 倍（500 ppmv），濃縮後 4,750 ppmv = 23.8% LEL，已接近 25% 上限，所以要用突波濃度檢核。
> 出處：本站洗滌塔章設計頁算例；NFPA 86。

## [設計] RTO 蓄熱效率 95%、爐溫 800 °C、進氣 40 °C，濃縮後 VOC 燃燒的絕熱溫升約 28 K。下列判斷何者正確？
level: 3
- [ ] 28 K 大於 0，所以 RTO 可以自持燃燒
- [x] 排氣帶走的熱相當於 (1 − 0.95) × (800 − 40) = 38 K，28 K 不夠，要補燃料
- [ ] 只要蓄熱效率大於 90%，任何濃度都能自持
- [ ] 提高濃縮倍數一定比較好，沒有任何代價
> **正解 B**：自持條件是絕熱溫升 ≥ (1 − 蓄熱效率) × (爐溫 − 進氣溫度)。本例差約 10 K，6,000 CMH（2.0 kg/s）約需 21 kW 補燃料，另加爐殼散熱。
> D 錯：濃縮倍數越高越省燃料，但進氣突波時越接近 25% LEL。
> 出處：本站洗滌塔章設計頁算例。
