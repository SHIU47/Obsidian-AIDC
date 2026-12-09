---
title: 盤管 SHF · ADP · BF
---

## [原理] 關於冷卻盤管與空調負荷計算中「室內顯熱比 RSHF」的定義，下列何者正確？
level: 1
- [x] 室內顯熱負荷 / (室內顯熱負荷 + 室內潛熱負荷)
- [ ] 盤管顯熱冷量 / 盤管總熱冷量
- [ ] 外氣顯熱負荷 / 外氣總熱負荷
- [ ] 室內潛熱負荷 / 室內顯熱負荷
> **正解 A**：RSHF（Room Sensible Heat Factor）僅計入「室內空間」的顯熱與潛熱負荷，用來決定空氣線圖上從送風點 S 到室內點 R 的過程線斜率。
> B 錯，盤管顯熱 / 盤管總熱（含外氣負荷）稱為總顯熱比 GSHF；C 錯，僅外氣負荷不代表室內熱濕比；D 錯，分子分母定義顛倒。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」。

## [原理] 下圖為濕空氣線圖上的冷卻除濕過程示意圖。當某高潛熱空間的 RSHF 過程線由室內點 R 往左下延伸卻「碰不到飽和線」時，代表什麼工程意義？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="濕空氣線圖 RSHF 線碰不到飽和線示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <path d="M70 35V260H520" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M95 240 Q180 210 250 150 Q310 95 355 35" fill="none" stroke="var(--cold)" stroke-width="2.5"/>
  <text x="275" y="95" font-size="12" font-weight="700" fill="var(--cold)">飽和線 (100% RH)</text>
  <circle cx="420" cy="115" r="5" fill="var(--brand)"/>
  <text x="430" y="119" font-size="13" font-weight="700" fill="var(--ink)">R (室內點)</text>
  <line x1="420" y1="115" x2="220" y2="245" stroke="var(--hot)" stroke-width="2.2" stroke-dasharray="6 4"/>
  <text x="345" y="195" font-size="12" font-weight="700" fill="var(--hot)">RSHF 延伸線</text>
  <line x1="420" y1="115" x2="210" y2="175" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="3 3"/>
  <circle cx="210" cy="175" r="4" fill="var(--ok)"/>
  <text x="198" y="168" text-anchor="end" font-size="12" fill="var(--ok)">一般 RSHF 可交飽和線</text>
  <text x="295" y="288" text-anchor="middle" font-size="13" fill="var(--ink)">乾球溫度 DB (°C)</text>
  <text x="26" y="150" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 26 150)">絕對濕度 W (g/kg')</text>
</svg>
```
- [ ] 冰水供水溫度設定太低，調高即可解決
- [x] 一般冷卻盤管無法同時滿足溫濕度要求，須採用過冷再熱或轉輪除濕
- [ ] 送風機風量過大，減少風量即可碰觸飽和線
- [ ] 外氣比例太低，應加大外氣引入量
> **正解 B**：RSHF 線斜率過陡代表室內潛熱比例極高（如游泳池、高密度人員會議室）或要求極低露點，純靠單一冷卻盤管送風無法落在飽和線左側的物理可達區，必須過冷除濕後再熱，或改用乾燥劑轉輪除濕。
> A 錯，調高冰水溫度只會更無法除濕；C 錯，改變風量不會改變 RSHF 斜率；D 錯，高濕外氣通常只會使除濕負擔更重。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Air-Cooling and Dehumidifying Coils」。

## [原理] 計算題：某冷卻盤管進風混合點乾球溫度為 27 °C、出風點乾球溫度為 13 °C、裝置露點（ADP）為 11 °C，該盤管的旁通因數（BF）約為多少？
level: 2
answer: 0.125 ± 0.005
> **正解**：旁通因數 $\text{BF} = \dfrac{T_s - T_{\text{adp}}}{T_m - T_{\text{adp}}} = \dfrac{13 - 11}{27 - 11} = \dfrac{2}{16} =$ **0.125**（接觸因數 $\text{CF} = 1 - \text{BF} = 0.875$）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment。

## [原理] 在相同面風速與鰭片間距下，若增加冰水冷卻盤管的排數（Rows），旁通因數（BF）與空氣側壓降會如何變化？
level: 1
- [x] BF 變小，空氣側壓降增加
- [ ] BF 變大，空氣側壓降增加
- [ ] BF 不變，空氣側壓降減少
- [ ] BF 先變小再變大，空氣側壓降不變
> **正解 A**：排數增加時，空氣流經盤管表面與冷鰭片接觸的機率提高、未接觸而旁通的氣流比例下降，因此 BF 變小（出風更接近 ADP）；代價是空氣側阻力與盤管重量增加，風機耗電上升。
> B、C、D 錯，排數增加必然使 BF 單調減小且壓降上升。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment。

## [原理] 計算題：某盤管處理 10,000 CMH 標準空氣（ρ = 1.2 kg/m³、cp = 1.006 kJ/kg·K），空氣側純顯熱溫差為 10 K，則盤管顯熱換熱量約為多少 kW？
level: 2
answer: 33.5 ± 1 kW
> **正解**：空氣質量流率 $\dot{m} = 1.2 \times (10{,}000 / 3{,}600) \approx 3.333\text{ kg/s}$；顯熱量 $Q_s = \dot{m} \times c_p \times \Delta T = 3.333 \times 1.006 \times 10 \approx$ **33.5 kW**（33.53 kW，速算公式 $0.000335 \times \text{CMH} \times \Delta T$）。
> 出處：ASHRAE Handbook—Fundamentals。

## [設計] 冰水冷卻盤管的冰水供水溫度與裝置露點（ADP）之間的一般關係為何？
level: 1
- [x] 冰水供水溫度通常低於 ADP 約 2–4 °C
- [ ] 冰水供水溫度恆等於 ADP
- [ ] 冰水供水溫度必須高於 ADP 約 2–4 °C
- [ ] 兩者屬於不同系統，彼此毫無熱力學關聯
> **正解 A**：ADP 是盤管外表面的有效平均溫度，冰水在銅管內部流動，中間存在管內對流熱阻、管壁熱阻與鰭片效率損失，因此冰水進水溫度必須比目標 ADP 低約 2–4 °C（例如 7 °C 冰水約對應 ADP 9–11 °C）。
> B、C、D 錯，熱量由空氣傳向冰水，冰水溫度必低於空氣側有效表面溫度 ADP。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment。

## [設計] 計算題：某冰水冷卻盤管實測冰水流量為 12 m³/h、進出水溫差 ΔT 為 5 K（純水），其水側換熱能力約為多少 kW？
level: 2
answer: 69.8 ± 1.0 kW
> **正解**：水側熱量公式 $Q = 1.163 \times V\,[\text{m}^3/\text{h}] \times \Delta T\,[\text{K}] = 1.163 \times 12 \times 5 =$ **69.78 kW**（約 **69.8 kW**，折合約 19.8 RT）。
> 出處：ASHRAE Handbook—Fundamentals。

## [設計] 計算題：某空調箱冷卻除濕盤管設計風量為 36,000 CMH，為避免冷凝水被吹過擋水板（帶水），規範限制面風速不得超過 2.5 m/s，則盤管最小迎風面積應為多少 m²？
level: 2
answer: 4.0 ± 0.1 m²
> **正解**：體積風量 $V = 36{,}000 / 3{,}600 = 10.0\text{ m}^3/\text{s}$；最小迎風面積 $A_{\text{face}} = V / v_{\text{face}} = 10.0 / 2.5 =$ **4.0 m²**。實務上超過 2.5 m/s 易發生帶水（moisture carryover），且須搭配擋水板。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；盤管設計經驗值。

# 題組：某廠房空調箱盤管送審與施工驗收（以下 3 題共用此情境）
某廠房空調箱（風機位於盤管下游之負壓吸入段）送審冰水冷卻除濕盤管與熱水預熱盤管，系統採用變流量二通控制閥，冷卻段於濾網終阻力時最大負壓為 800 Pa。

## [送審] 業主審查盤管選型軟體輸出報告時，發現報告底部出現 `Warning: Laminar flow at minimum load` 警示，且冷卻盤管進風條件誤填為室內點（而非混合點 M），應如何處理？
level: 2
- [ ] 只要滿載總冷量達標即可核准，警示可忽略
- [x] 退回要求重選，依計算書混合點 M 修正進風條件，並調整迴路數消除低載層流警示
- [ ] 將冷卻盤管水側改為順流接管即可消除層流
- [ ] 要求廠商把 Warnings 欄位隱藏後重新列印報告
> **正解 B**：進風誤用室內點會嚴重低估外氣潛熱與除濕量；低載出現層流（laminar flow）會導致換熱係數驟降並引發低 ΔT 症候群，必須退回修正進風點並調整盤管迴路數（circuiting）。
> A、D 錯，有警示或進風條件不符的報告不可核可；C 錯，順流只會降低 LMTD，無法提高管內雷諾數消除層流。
> 出處：AHRI Standard 410；業主方送審審查實務。

## [送審] 若本案中預熱與冷卻兩組盤管串聯安裝且中間未留檢修空間，依 ASHRAE 62.1 可清洗性規定，設計與送審時應注意哪一項限制？
level: 3
- [ ] 兩組盤管可分別計算壓降，無合併上限限制
- [x] 串聯盤管須合併計算乾盤管空氣側壓降，於 500 fpm（約 2.54 m/s）面風速下不得超過 0.75 in. WC（約 187 Pa）
- [ ] 預熱盤管必須選用 8 排以上才能符合可清洗性
- [ ] 串聯盤管之間不可裝設濾網與檢修門
> **正解 B**：ASHRAE 62.1 為確保深排或串聯盤管能有效清洗（防止生物膜與積塵），規定未留足夠檢修空間的串聯盤管須合併計入乾盤管壓降上限（500 fpm 下 ≤ 0.75 in. WC ≈ 187 Pa）。
> A 錯，未留檢修空間時不可分開計算；C 錯，過深排數反而不易清洗；D 錯，預留檢修門正是解決深排難清洗的做法。
> 出處：ASHRAE Standard 62.1。

## [施工] 計算題：本案冷卻盤管位於負壓吸入段，濾網終阻力時該段最大負壓為 800 Pa（1 mm H₂O ≈ 9.81 Pa），若須保留 25 mm 安全餘裕，則凝水盤獨立存水彎的水封深度至少應為多少 mm？
level: 3
answer: 106.5 ± 3 mm
> **正解**：最大負壓換算水柱高度 $h_{\text{neg}} = 800 / 9.81 \approx 81.55\text{ mm H}_2\text{O}$；加上 25 mm 餘裕得最小水封深度 $H_1 = 81.55 + 25 \approx$ **106.5 mm**。水封過淺會被風機負壓吸乾，導致凝水盤滿溢漏水。
> 出處：ASHRAE Standard 62.1；空調箱施工安裝實務。

# /題組

## [送審] 審查冰水冷卻盤管送審文件與選型報告時，下列哪些做法屬於業主端應嚴格把關的項目？（複選）
level: 2
- [x] 逐具盤管檢附獨立選型報告，並核對 AHRI 410 認證是否涵蓋特殊塗層或非標準流體
- [x] 自行以空氣側焓差 `m × (h_in − h_out)` 與水側 `1.163 × V × ΔT` 驗算熱平衡是否一致
- [x] 確認乙二醇系統選型已輸入實際濃度與溫度，而非直接套用純水物性
- [ ] 允許同時在冷卻負荷與盤管排數上各疊加 15% 安全裕度以求保險
- [x] 要求標明防蝕塗層為「成形後整體塗裝」或「預塗鰭片」，並檢附膜厚與耐鹽霧報告
> **正解 A、B、C、E**：逐具獨立報告與認證範圍核對、氣水熱平衡自算、乙二醇實際物性輸入及塗層工法標明均為送審關鍵。
> D 錯，安全裕度只可在負載計算或盤管選型擇一處套用，不可重複疊乘。
> 出處：AHRI Standard 410；ASHRAE Standard 33；業主方送審審查實務。

## [施工] 下圖為冰水盤管配管施工對比圖（左為圖甲、右為圖乙），現場施工應採用哪一種接管方式，其工程理由為何？
level: 2
```svg
<svg viewBox="0 0 560 240" role="img" aria-label="盤管下進上出逆流與上進下出積氣對比示意圖">
  <rect x="0" y="0" width="560" height="240" fill="var(--bg)"/>
  <rect x="15" y="15" width="255" height="210" rx="8" fill="none" stroke="var(--line)" stroke-width="1.6"/>
  <text x="142" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">接管方式 甲</text>
  <rect x="105" y="65" width="75" height="100" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="142" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">盤管</text>
  <line x1="28" y1="115" x2="95" y2="115" stroke="var(--warn)" stroke-width="2.5"/><text x="60" y="105" text-anchor="middle" font-size="12" fill="var(--warn)">進風 →</text>
  <line x1="190" y1="115" x2="255" y2="115" stroke="var(--cold)" stroke-width="2.5"/><text x="222" y="105" text-anchor="middle" font-size="12" fill="var(--cold)">出風 →</text>
  <path d="M162 195 V165" stroke="var(--cold)" stroke-width="3"/><text x="170" y="190" font-size="12" fill="var(--cold)">進水(下)</text>
  <path d="M122 65 V45" stroke="var(--hot)" stroke-width="3"/><text x="114" y="57" text-anchor="end" font-size="12" fill="var(--hot)">出水(上)</text>

  <rect x="290" y="15" width="255" height="210" rx="8" fill="none" stroke="var(--line)" stroke-width="1.6"/>
  <text x="417" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">接管方式 乙</text>
  <rect x="380" y="65" width="75" height="100" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="417" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">盤管</text>
  <line x1="303" y1="115" x2="370" y2="115" stroke="var(--warn)" stroke-width="2.5"/><text x="335" y="105" text-anchor="middle" font-size="12" fill="var(--warn)">進風 →</text>
  <line x1="465" y1="115" x2="530" y2="115" stroke="var(--cold)" stroke-width="2.5"/><text x="497" y="105" text-anchor="middle" font-size="12" fill="var(--cold)">出風 →</text>
  <path d="M398 45 V65" stroke="var(--cold)" stroke-width="3"/><text x="390" y="57" text-anchor="end" font-size="12" fill="var(--cold)">進水(上)</text>
  <path d="M438 165 V195" stroke="var(--hot)" stroke-width="3"/><text x="446" y="190" font-size="12" fill="var(--hot)">出水(下)</text>
</svg>
```
- [x] 採用接管方式甲：冰水由出風側下方進、進風側上方出，兼顧逆流最大 LMTD 與自然排氣
- [ ] 採用接管方式乙：冰水由進風側上方進、出風側下方出，可避免水側重力逆流
- [ ] 採用接管方式甲或乙對換熱能力與排氣完全沒有差異
- [ ] 採用接管方式乙，並在最低點加裝自動排氣閥即可完全排氣
> **正解 A**：接管方式甲（出風側下方進、進風側上方出）為逆流（counterflow）且下進上出配置，對數平均溫差（LMTD）最大，且水流由下往上能自然將空氣推往高點排氣閥排出。
> B、C 錯，方式乙為順流且上進下出，頂部極易積存氣囊使冷量大幅下降；D 錯，空氣比水輕，排氣閥必須設在最高點而非最低點。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；原廠空調箱 IOM 通則。

## [施工] 關於冰水盤管配管與管路沖洗施工規定，下列何者正確？
level: 1
- [ ] 幹管沖洗時直接打開盤管控制閥一起沖洗，可省去臨時旁通管
- [x] 盤管銅集管不可承受管重與熱脹應力，進出水管須設獨立吊架，且沖洗時盤管須關閥走旁通
- [ ] 銅集管與碳鋼管可直接焊接連接，不需考慮異種金屬腐蝕
- [ ] 凝水排水管可直接硬接進入廠房污水管以節省排水漏斗
> **正解 B**：盤管銅集管壁薄易被管重或熱脹應力拉裂，必須設獨立支撐並預留可拆短管；幹管沖洗時必須關閉盤管隔離閥走臨時旁通，待清完過濾器才開閥。
> A 錯，焊渣會堵死盤管細銅管；C 錯，銅與鋼相接須採絕緣接頭防電化學腐蝕；D 錯，凝水排水須採有空氣間隙的間接排水，嚴禁硬接污水管防臭氣倒灌。
> 出處：ASHRAE Standard 62.1；原廠空調箱 IOM 通則。

## [試車] 盤管試車 TAB 現場量測時，發現空氣側計算出的總熱能力與水側計算能力相差超過 15%，最應優先懷疑哪一項原因？
level: 2
- [ ] 空氣側密度在所有溫度與海拔都固定為 1.2 kg/m³，不應修正
- [x] 風量量測點分佈不均、濕球溫度計量測誤差，或盤管內部積氣未排淨
- [ ] 水側熱量公式應改用空氣比熱 1.006 計算
- [ ] 冰水溫度計單位使用攝氏而非華氏造成誤差
> **正解 B**：現場受溫度分層、風道擾流與近飽和區濕球量測難度影響，空氣側與水側熱平衡容許差通常在 10% 內；差距過大時應優先檢查濕球與風量量測（traverse）及水側高點排氣是否完全。
> A 錯，密度會隨溫度與海拔改變；C 錯，水側應使用水物性常數 1.163；D 錯，單位一致下攝氏與華氏不會造成熱量計算錯誤。
> 出處：ASHRAE Standard 33、Standard 111。

## [試車] 下圖為某空調箱冷卻除濕盤管現場性能測試配置圖（A、B、C、D 為四組溫濕度探頭位置）。試車人員使用一般電容式 RH 計進行熱平衡量測時，哪一個測點最容易因水滴飛濺或近飽和而失準？
level: 3
```svg
<svg viewBox="0 0 560 230" role="img" aria-label="空調箱冷卻除濕盤管試車量測點位置示意圖">
  <rect x="0" y="0" width="560" height="230" fill="var(--bg)"/>
  <rect x="30" y="45" width="500" height="140" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <rect x="135" y="55" width="22" height="120" fill="var(--panel)" stroke="var(--mute)" stroke-width="1.5"/>
  <text x="146" y="38" text-anchor="middle" font-size="12" fill="var(--mute)">濾網</text>
  <rect x="240" y="55" width="45" height="120" fill="var(--cold)" fill-opacity="0.18" stroke="var(--cold)" stroke-width="2"/>
  <text x="262" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">冷卻盤管</text>
  <rect x="295" y="55" width="18" height="120" fill="var(--panel)" stroke="var(--dp)" stroke-width="1.5"/>
  <text x="304" y="38" text-anchor="middle" font-size="12" fill="var(--dp)">擋水板</text>
  <rect x="425" y="75" width="45" height="80" rx="22" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="447" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">風機</text>
  <line x1="45" y1="115" x2="120" y2="115" stroke="var(--warn)" stroke-width="2.5"/>
  <polygon points="120,110 130,115 120,120" fill="var(--warn)"/>
  <circle cx="85" cy="115" r="6" fill="var(--brand)"/><text x="85" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">A</text>
  <circle cx="205" cy="115" r="6" fill="var(--brand)"/><text x="205" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">B</text>
  <circle cx="328" cy="115" r="6" fill="var(--brand)"/><text x="328" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">C</text>
  <circle cx="495" cy="115" r="6" fill="var(--brand)"/><text x="495" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">D</text>
</svg>
```
- [ ] 點 A（濾網上游混合進風段）
- [ ] 點 B（盤管上游進風段）
- [x] 點 C（緊鄰擋水板正後方近飽和區）
- [ ] 點 D（風機下游充分混合段）
> **正解 C**：冷卻除濕盤管及擋水板正後方（點 C）空氣接近 100% 飽和且可能夾帶微小水滴，電容式 RH 感測器極易被打濕或卡在 100% 造成失準；應移至下游充分混合處（或改用冷鏡式露點計）量測。
> A、B 位於進風段未除濕飽和；D 位於風機下游，經葉輪攪拌混合均勻且風機微幅溫升使 RH 略降，反而不易結露失準。
> 出處：ASHRAE Standard 33、Standard 41.6。

## [試車] 盤管系統功能測試時，如何確認控制閥在 0% 全關指令下沒有嚴重內漏，且濕工況驗收壓降有何特性？
level: 3
- [x] 0% 全關時出風溫度不再低於進風溫度；濕工況空氣側壓降會因表面水膜而高於乾工況
- [ ] 0% 全關時出風溫度應維持 13 °C 不變；濕工況空氣側壓降必低於乾工況
- [ ] 0% 全關時水側 ΔT 應達 10 K；濕工況與乾工況壓降完全相同
- [ ] 只需檢查執行器連桿有轉動即可，濕工況不需量測壓降
> **正解 A**：下達 0% 全關後若無內漏，盤管停止吸熱，出風溫度應趨近進風溫度；此外除濕盤管在濕工況時鰭片表面附著凝結水膜會縮減氣流通道，空氣側壓降顯著高於乾工況。
> B、C、D 錯，出風持續低溫代表閥座內漏，且濕工況壓降必定高於乾工況。
> 出處：ASHRAE Guideline 0；AHRI Standard 410。

## [維運] 維運保養人員清洗冰水盤管鋁鰭片時，正確的沖洗方向與清潔劑選擇為何？
level: 1
- [ ] 用高壓水槍從進風側斜向沖洗，清潔劑越強酸越好
- [x] 使用低壓水柱從出風側往進風側垂直鰭片面沖洗，並選用中性或弱鹼專用清潔劑
- [ ] 僅用乾布擦拭盤管外框，不需清洗鰭片
- [ ] 在冰水機停機且風機全速運轉下直接噴水清洗
> **正解 B**：灰塵主要堆積在進風側前幾排，從出風側往進風側（逆氣流方向）低壓垂直噴洗才能把灰塵推出盤管；強酸強鹼會腐蝕鋁鰭與塗層，高壓水柱則會壓倒鰭片。
> A 錯，順氣流會把灰塵推進深排卡死且高壓會倒片；C 錯，鰭片積塵須實際清潔；D 錯，不可在風機全速運轉時噴水以免水氣帶入下游設備。
> 出處：ASHRAE/ACCA Standard 180；原廠盤管維護手冊。

## [維運] 維運期間冰水盤管出現「低 ΔT 症候群」（水側 ΔT 遠低於設計值、水流量卻很大）且盤管 Approach 上升時，常見原因有哪些？（複選）
level: 3
- [x] 盤管鰭片積塵或水側結垢、積氣，導致換熱效率變差
- [x] 變流量系統最低負載時管內流速過低進入層流，換熱係數驟降
- [x] 二通控制閥閥芯內漏，或三通閥旁通未換熱冷水直接回流主幹管
- [ ] 濾網過於乾淨導致風量略微增加
- [x] 控制閥 Cv 值選型過大導致閥長期在 10% 以下開度震盪失穩
> **正解 A、B、C、E**：低 ΔT 症候群常見成因包括盤管髒污結垢積氣、低載層流、閥門內漏／三通旁通，以及閥選型過大造成控制震盪。
> D 錯，風量增加有助於熱交換，不會造成換熱變差型的低 ΔT。
> 出處：ASHRAE/ACCA Standard 180；ASHRAE Handbook—HVAC Applications。

## [維運] 資料中心乾工況冰水盤管在長期沒有冷凝水產生的情況下，存水彎與冰水溫度重設各有何維運風險？
level: 3
- [ ] 存水彎不需要補水，且冰水溫度可無限制調高至 25 °C
- [x] 存水彎水封易因長期乾燥蒸發而失去水封導致空氣倒灌；調高冰水溫度前須先確認所有除濕盤管露點仍達標
- [ ] 乾工況盤管水封會越積越多而滿溢
- [ ] 冰水溫度重設調高後會造成盤管結霜
> **正解 B**：乾工況盤管長期無凝水，存水彎水封會逐漸蒸發見底，失去水封後造成空氣倒灌與異味進入；此外節能調高冰水供水溫度前，必須確認共網的除濕盤管出風露點不受影響。
> A 錯，須定期補水且水溫受限於熱負載與除濕需求；C 錯，無凝水只會蒸發不會滿溢；D 錯，調高水溫不會結霜。
> 出處：ASHRAE/ACCA Standard 180；資料中心空調維運實務。
