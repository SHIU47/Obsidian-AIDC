---
title: DCC 乾盤管 · 防結露 · 顯熱冷卻
---

## [原理] 無塵室空調系統採用「MAU＋DCC」架構，最主要的熱力學目的是什麼？
level: 1
- [ ] 讓 DCC 負責除濕，MAU 只負責送風與維持正壓
- [x] 顯潛熱分離：MAU 集中處理外氣潛熱與正壓，DCC 只用中溫冰水移除大量室內顯熱
- [ ] 降低 FFU 的天花板覆蓋率以減少風量需求
- [ ] 讓所有冰水主機永遠在 7 °C 蒸發溫度下滿載運轉
> **正解 B**：顯潛熱分離後，DCC 不須降到露點以下除濕，可使用 13–15 °C 中溫冰水，大幅提高冰水機蒸發溫度與 COP，同時避免「先過冷除濕再加熱」的能源浪費。
> A 錯，濕度與潛熱應由 MAU 控制，DCC 須保持乾工況；C 錯，DCC 與 FFU 覆蓋率無直接取代關係；D 錯，DCC 的優勢正是改用中溫冰水提高蒸發溫度，而非維持 7 °C。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Clean Spaces」；ISO 14644-4。

## [原理] 下圖為某無塵室 DCC 防結露邊界示意圖（室內設計 22 °C / 45% RH，露點約 9.5 °C；安全餘裕門檻 2.5 K）。圖中 A、B、C、D 四個運轉工況點，哪一點已發生結露風險？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="DCC 進水溫度與室內露點防結露邊界示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <rect x="75" y="210" width="445" height="50" fill="var(--hot)" fill-opacity="0.14"/>
  <rect x="75" y="165" width="445" height="45" fill="var(--warn)" fill-opacity="0.14"/>
  <rect x="75" y="35" width="445" height="130" fill="var(--ok)" fill-opacity="0.08"/>
  <path d="M75 35V260H520" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="75" y1="210" x2="520" y2="210" stroke="var(--hot)" stroke-width="2.2" stroke-dasharray="6 4"/>
  <line x1="75" y1="165" x2="520" y2="165" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="4 4"/>
  <text x="512" y="203" text-anchor="end" font-size="12" font-weight="700" fill="var(--hot)">室內露點線 Tdp (9.5 °C)</text>
  <text x="512" y="158" text-anchor="end" font-size="12" font-weight="700" fill="var(--warn)">安全餘裕線 Tdp + 2.5 K (12.0 °C)</text>
  <text x="450" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">安全乾盤管運轉區</text>
  <text x="295" y="290" text-anchor="middle" font-size="13" fill="var(--ink)">運轉負載率（%）</text>
  <text x="26" y="150" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 26 150)">DCC 冰水進水溫度 (°C)</text>
  <text x="66" y="214" text-anchor="end" font-size="12" fill="var(--mute)">9.5</text>
  <text x="66" y="169" text-anchor="end" font-size="12" fill="var(--mute)">12.0</text>
  <text x="66" y="114" text-anchor="end" font-size="12" fill="var(--mute)">15.0</text>
  <text x="66" y="64" text-anchor="end" font-size="12" fill="var(--mute)">18.0</text>
  <circle cx="150" cy="232" r="6" fill="var(--brand)"/><text x="162" y="236" font-size="14" font-weight="700" fill="var(--ink)">A</text>
  <circle cx="250" cy="186" r="6" fill="var(--brand)"/><text x="262" y="190" font-size="14" font-weight="700" fill="var(--ink)">B</text>
  <circle cx="350" cy="130" r="6" fill="var(--brand)"/><text x="362" y="134" font-size="14" font-weight="700" fill="var(--ink)">C</text>
  <circle cx="450" cy="95" r="6" fill="var(--brand)"/><text x="462" y="99" font-size="14" font-weight="700" fill="var(--ink)">D</text>
</svg>
```
- [x] 點 A（進水溫度低於室內露點線 9.5 °C，表面必定凝結水氣）
- [ ] 點 B（進水溫度介於露點線與安全餘裕線之間，仍高於 9.5 °C）
- [ ] 點 C（進水溫度位於安全乾盤管運轉區，約 14 °C）
- [ ] 點 D（進水溫度高於 15 °C，遠離露點與餘裕門檻）
> **正解 A**：當 DCC 冰水進水溫度低於室內空氣露點線（9.5 °C）時，盤管鰭片表面溫度低於露點，水氣會立刻在表面凝結滴水並破壞濕度控制，對應圖中紅色危險區的點 A。
> 點 B 雖不足 2.5 K 安全餘裕而屬於警戒區，但表面溫度仍高於 9.5 °C 露點，尚未達到必定結露門檻；點 C 與點 D 均在安全乾盤管運轉區內。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Air-Cooling Coils」。

## [原理] 為什麼 DCC 乾盤管的空氣側設計面風速通常壓低在 1.5–2.2 m/s，明顯低於一般空調箱盤管？
level: 1
- [ ] 為了讓空氣在盤管表面停留更久以便除濕結露
- [x] 壓低空氣側壓損，避免大幅增加數千台 FFU 的靜壓負荷與全年風機耗電
- [ ] 避免風速過快將銅管吹斷或震裂焊口
- [ ] 為了縮小盤管迎風面積以減少冰水流量
> **正解 B**：DCC 位於無塵室極大風量的循環迴路中，空氣側壓損（通常要求 ≤ 30–80 Pa）會直接轉嫁到所有 FFU 上；加大迎風面積與壓低面風速是為了節省 FFU 24 小時運轉的風機電耗。
> A 錯，DCC 為純顯熱乾盤管，不可結露；C 錯，1.5–2.2 m/s 是基於壓損而非結構吹斷考量；D 錯，壓低面風速需要「加大」而非縮小迎風面積，且顯熱冷量不變下冰水流量由 ΔTw 決定。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Clean Spaces」；無塵室設計經驗值。

## [原理] 計算題：某無塵室設計條件為乾球 22 °C、相對濕度 45% RH（標準大氣壓 101.325 kPa），其室內空氣露點溫度約為多少 °C？
level: 2
answer: 9.5 ± 0.3 °C
> **正解**：依 ASHRAE 濕空氣性質計算，22 °C 的飽和水蒸氣壓 P_ws ≈ 2.645 kPa，乘以 45% RH 得水蒸氣分壓 P_w = 0.45 × 2.645 ≈ 1.190 kPa，反查飽和溫度對應露點約 **9.5 °C**（9.53 °C）。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」。

## [原理] 計算題：某區 DCC 循環風量為 100,000 CMH，進風狀態為 22 °C、45% RH（比容 0.846 m³/kg'、含濕量 7.39 g/kg'），移除 300 kW 顯熱後的空氣側溫降約為多少 K？
level: 2
answer: 9.0 ± 0.3 K
> **正解**：乾空氣質量流率 ṁ = 100,000 / 3,600 / 0.846 ≈ 32.83 kg'/s；濕空氣定壓比熱 c_p = 1.006 + 1.86 × 0.00739 ≈ 1.020 kJ/(kg'·K)；空氣側溫降 ΔT_a = Q_s / (ṁ × c_p) = 300 / (32.83 × 1.020) ≈ **9.0 K**（8.96 K，出風約 13.0 °C）。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」。

## [設計] 計算題：某無塵室允許溫濕度上限為 23 °C、50% RH（露點約 12.0 °C），規範要求 DCC 冰水進水溫度至少保留 2.5 K 安全餘裕，則最低進水溫度應設為多少 °C？
level: 2
answer: 14.5 ± 0.3 °C
> **正解**：最低冰水進水溫度須以室內波動上限之露點為基準，加上安全餘裕：T_w,min = T_dp,max + ΔT_margin = 12.0 + 2.5 = **14.5 °C**。實務上保留 2–3 K 餘裕可涵蓋感測器誤差與空間分佈不均。
> 出處：無塵室 DCC 防結露設計實務經驗值。

## [設計] 計算題：某區 DCC 顯熱負荷為 350 kW，冰水設計溫差 ΔTw 為 5 K（純水系統），所需冰水體積流量約為多少 m³/h？
level: 2
answer: 60.2 ± 1 m³/h
> **正解**：依水側熱量公式 V_w = Q_s / (1.163 × ΔT_w) = 350 / (1.163 × 5) ≈ **60.2 m³/h**（60.19 m³/h，約 1,003 LPM）。若使用乙二醇水溶液，則須依實際濃度與溫度修正比熱及密度，不可直接套用 1.163。
> 出處：ASHRAE Handbook—Fundamentals。

## [設計] 若採用「7 °C 主冰水＋三通混水旁通」來供應 DCC 14 °C 中溫冰水，設計上最大的風險與缺點為何？
level: 3
- [ ] 初設設備成本比獨立高溫冰水機還要昂貴
- [x] 一旦混水閥或混水泵故障，7 °C 低溫冰水會直接灌入 DCC 造成全區結露滴水，且主機無 COP 紅利
- [ ] 水側壓降一定會超過 200 kPa 而無法平衡
- [ ] 無法搭配二通比例控制閥與變頻水泵使用
> **正解 B**：7 °C 三通混水缺乏實體隔離，一旦控制閥卡滯或混水泵跳脫，低溫冰水直接進入盤管會導致全區結露；此外冰水主機仍維持低蒸發溫度運轉，無法賺取高溫冰水機的 COP 節能紅利。
> A 錯，三通混水初設成本反而較低；C 錯，水側壓降取決於盤管迴路數與管徑，並非必定超過 200 kPa；D 錯，混水後仍可搭配二通控制閥，但控制風險與低 ΔT 問題須額外處理。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；無塵室冷源架構比較實務。

# 題組：某無塵室 DCC 盤管送審與試車驗證（以下 3 題共用此情境）
某無塵室設計條件為 22 ± 1 °C、45 ± 5% RH（上限 23 °C / 50% RH 露點 12.0 °C），採用 14 / 19 °C 獨立中溫冰水供應回風豎井內之 DCC 乾盤管。

## [送審] 業主方審查廠商提送的 DCC 選型計算書時，發現報表中列出「總冷量 320 kW、顯熱冷量 302 kW、潛熱冷量 18 kW」，應如何處理？
level: 2
- [ ] 可予核准，代表盤管冷卻除濕能力比預期更加充裕
- [x] 退回要求重選，檢核進水溫度與露點條件，並確保選型輸出為純顯熱（潛熱與冷凝水量必為 0）
- [ ] 僅需把 18 kW 潛熱併入 FFU 電熱估算即可通過
- [ ] 要求廠商把計算書中的潛熱欄位直接刪除不顯示即可
> **正解 B**：選型軟體計算出潛熱（18 kW）代表盤管表面溫度已低於進風露點而發生結露除濕，完全違反 DCC 純顯熱乾盤管設計原則，必須退回修正進水溫度或重選。
> A 錯，DCC 結露會造成滴水與濕度失控，並非優點；C 錯，FFU 不會抵消結露滴水風險；D 錯，刪除欄位無法改變盤管表面低於露點的物理事實。
> 出處：AHRI 410；業主方無塵室送審審查實務。

## [送審] 審查廠商提送的 DCC 製造圖與安裝詳圖（如下圖），請問圖中哪一項配置違反規範應要求退回修正？
level: 3
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="DCC 盤管接管與回風豎井配置送審圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="40" y="30" width="480" height="210" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <text x="280" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">回風豎井剖面示意圖</text>
  <rect x="235" y="70" width="85" height="135" rx="4" fill="var(--panel)" stroke="var(--brand)" stroke-width="2.2"/>
  <text x="277" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">DCC 盤管</text>
  <text x="277" y="155" text-anchor="middle" font-size="12" fill="var(--mute)">4 排 / 10 FPI</text>
  <rect x="235" y="30" width="85" height="40" fill="var(--mute)" fill-opacity="0.25" stroke="var(--ink)" stroke-width="1.2"/>
  <text x="277" y="55" text-anchor="middle" font-size="12" fill="var(--ink)">盲板密封</text>
  <rect x="235" y="205" width="85" height="35" fill="var(--mute)" fill-opacity="0.25" stroke="var(--ink)" stroke-width="1.2"/>
  <text x="277" y="227" text-anchor="middle" font-size="12" fill="var(--ink)">乾式滴水盤</text>
  <line x1="70" y1="138" x2="215" y2="138" stroke="var(--hot)" stroke-width="3"/>
  <polygon points="215,132 228,138 215,144" fill="var(--hot)"/>
  <text x="145" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">熱回風進風 →</text>
  <line x1="335" y1="138" x2="480" y2="138" stroke="var(--cold)" stroke-width="3"/>
  <polygon points="480,132 493,138 480,144" fill="var(--cold)"/>
  <text x="410" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)">冷出風 →</text>
  <path d="M180 85 H252 V70" fill="none" stroke="var(--cold)" stroke-width="3"/>
  <circle cx="252" cy="70" r="4" fill="var(--cold)"/>
  <text x="168" y="89" text-anchor="end" font-size="12" font-weight="700" fill="var(--cold)">冰水進水 (進風側上方)</text>
  <path d="M302 205 V225 H385" fill="none" stroke="var(--hot)" stroke-width="3"/>
  <circle cx="302" cy="205" r="4" fill="var(--hot)"/>
  <text x="392" y="229" font-size="12" font-weight="700" fill="var(--hot)">冰水出水 (出風側下方)</text>
</svg>
```
- [ ] 盤管上方與牆體之間設有盲板密封
- [x] 冰水採「進風側上方進、出風側下方出」，同時違反逆流與下進上出排氣原則
- [ ] 盤管下方設有乾式滴水盤與漏水偵測空間
- [ ] 盤管選用 4 排、10 FPI 疏片距構造
> **正解 B**：圖中冰水由進風側上方進入、出風側下方流出，屬於「順流」且「上進下出」，不僅大幅降低對數平均溫差（LMTD），更容易使管內頂部積氣（Air lock）排不出去；正確應為出風側下方進水、進風側上方出水（逆流＋下進上出）。
> A 錯，框邊設盲板密封可防熱回風旁通，為正確設計；C 錯，乾式滴水盤為正常防護配置；D 錯，2–4 排、8–12 FPI 為 DCC 常見低壓損構造。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；業主方送審審查實務。

## [試車] 本案進入現場試車階段，關於 MAU 與 DCC 的啟動通水順序，下列何者正確？
level: 1
- [ ] 先開 DCC 通入 14 °C 冰水降溫，再開 MAU 送外氣
- [x] 先由 MAU 運轉除濕，確認室內露點已降至 DCC 進水溫度以下 ≥ 2 K 後，再開啟 DCC 冰水閥
- [ ] 兩者同時全開即可，不需確認室內露點溫度
- [ ] 只要 FFU 已啟動運轉，DCC 隨時可以通水
> **正解 B**：試車初期無塵室可能殘留高濕空氣（露點高於 14 °C），若未等 MAU 先行除濕拉低露點就開啟 DCC 冰水閥，盤管表面會瞬間大量結露滴水。
> A、C、D 均未遵守「T_w,in > T_dp + 2 K」通水前 Hold Point，會造成潔淨室結露污染風險。
> 出處：ASHRAE Guideline 0；無塵室試車標準實務。

# /題組

## [送審] 審查 DCC 二通控制閥（含 PICV）與水側選型資料時，下列哪些項目屬於必須核對的重點？（複選）
level: 2
- [x] 最大關斷壓差（Close-off ΔP）與全關洩漏等級，防止停機時冷水內漏結露
- [x] 設計流量下之管內流速（如 0.8–2.5 m/s），避免低載進入層流或高載沖蝕
- [x] 設計耐壓等級（如 PN16）須大於系統靜壓加上水泵關斷揚程
- [ ] 僅需確認閥門外觀顏色與管路塗裝一致即可，無須檢核 Cv 值
- [x] 軟體輸入之結垢係數與乙二醇濃度（如有）是否與規格書一致
> **正解 A、B、C、E**：送審須核對閥件關斷壓差與洩漏等級（防內漏結露）、管內流速範圍（防層流低 ΔT）、耐壓等級（含關斷揚程）以及選型軟體輸入條件一致性（防廠商將結垢係數設為 0 美化數據）。
> D 錯，Cv 值與閥權度直接決定控制穩定度，不可省略。
> 出處：AHRI 410；業主方無塵室送審審查實務。

## [施工] 施工階段針對安裝在回風豎井內的 DCC 盤管與 14 °C 中溫冰水管路，下列哪一項作法正確？
level: 1
- [ ] 因水溫 14 °C 高於無塵室露點，管道間閥件與集水箱不需保溫
- [x] 盤管外框與牆體縫隙須封盲板防熱風旁通，且中溫冰水管與閥組仍須完整防潮保溫
- [ ] 主幹管沖洗時直接打開 DCC 盤管閥門一起沖洗以節省時間
- [ ] 進出水管重可直接由盤管銅集管承受，不需設獨立管架
> **正解 B**：回風夾道或管道間在試車前或鄰近外氣時露點常高於 14 °C，未保溫仍會結露滴水；外框縫隙未封盲板則會造成熱回風旁通。
> A 錯，中溫冰水管與閥組仍須完整防潮保溫；C 錯，DCC 細銅管嚴禁參與幹管沖洗，須關閉並走臨時旁通；D 錯，銅集管不可承受管重與熱脹應力，須設獨立支撐。
> 出處：原廠盤管安裝手冊通則；無塵室機電施工標準實務。

## [施工] 施工現場規定 DCC 盤管水側接管採「下進上出」且高點設排氣閥，主要原因為何？
level: 2
- [ ] 可讓水流逆向沖刷過濾器
- [x] 有助於水流由下往上自然將管內空氣推向高點排氣閥排出，避免頂部積氣（Air lock）
- [ ] 只是為了讓施工人員方便彎管
- [ ] 可減少盤管所需的鰭片排數
> **正解 B**：「下進上出」配合高點排氣閥可讓空氣隨水流自然上浮排出，防止盤管上部形成氣囊阻斷水流而造成換熱面積損失；同時搭配空氣側逆流可得最大 LMTD。
> A 錯，水流方向與沖刷過濾器無關；C 錯，非為施工方便；D 錯，排氣與減少排數無關。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；原廠安裝手冊。

## [施工] 下圖為回風豎井內 DCC 盤管安裝施工檢查示意圖，現場監造發現哪一處缺失最可能導致「熱回風未經冷卻直接旁通」及「管路施工焊渣堵死盤管」？
level: 3
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="DCC 施工安裝缺失檢查示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="50" y="30" width="460" height="215" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <rect x="210" y="75" width="110" height="130" rx="4" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="265" y="136" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">DCC 盤管</text>
  <rect x="210" y="30" width="110" height="45" fill="var(--hot)" fill-opacity="0.12" stroke="var(--hot)" stroke-dasharray="4 3"/>
  <text x="265" y="57" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">① 上方未封盲板</text>
  <line x1="75" y1="53" x2="380" y2="53" stroke="var(--hot)" stroke-width="2.5" stroke-dasharray="5 3"/>
  <polygon points="380,48 392,53 380,58" fill="var(--hot)"/>
  <line x1="75" y1="140" x2="195" y2="140" stroke="var(--warn)" stroke-width="3"/>
  <polygon points="195,135 207,140 195,145" fill="var(--warn)"/>
  <text x="135" y="128" text-anchor="middle" font-size="12" fill="var(--warn)">熱回風 →</text>
  <path d="M295 205 V230 H440" fill="none" stroke="var(--cold)" stroke-width="3"/>
  <path d="M235 75 V50 H440" fill="none" stroke="var(--hot)" stroke-width="3"/>
  <line x1="400" y1="50" x2="400" y2="230" stroke="var(--mute)" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="410" y="145" font-size="12" font-weight="700" fill="var(--hot)">② 幹管沖洗無旁通閥</text>
  <text x="410" y="165" font-size="12" fill="var(--mute)">(隔離閥全開沖洗中)</text>
  <rect x="210" y="205" width="110" height="40" fill="var(--ok)" fill-opacity="0.1" stroke="var(--ok)"/>
  <text x="265" y="230" text-anchor="middle" font-size="12" fill="var(--ok)">③ 獨立管架支撐</text>
</svg>
```
- [x] ① 上方外框未封盲板（熱風旁通）與 ② 幹管沖洗時隔離閥全開且無臨時旁通
- [ ] ① 上方未封盲板與 ③ 獨立管架支撐
- [ ] ② 幹管沖洗無旁通閥與 ③ 獨立管架支撐
- [ ] 僅 ③ 獨立管架支撐會造成盤管積氣
> **正解 A**：盤管與牆體縫隙未封盲板（①）會讓高溫回風直接繞過盤管導致區溫降不下來；幹管沖洗時未關閉盤管閥走臨時旁通（②），焊渣與鐵屑會直接堵死細銅管且無法修復。
> ③ 獨立管架支撐為正確施工做法，可避免銅集管受力拉裂。
> 出處：無塵室機電施工標準實務；原廠盤管安裝手冊。

## [試車] L4 系統功能測試時，若要驗證 DCC 乾式滴水盤的漏水偵測與防結露連鎖保護，下列何者為正確作法？
level: 2
- [ ] 僅目視確認控制箱電源指示燈有亮即可
- [x] 於漏水感測線滴入純水測試 BMS 警報定位，並模擬高露點或低餘裕條件驗證預警與保護連鎖
- [ ] 將冰水溫度降至 2 °C 讓盤管實際結冰以測試結構強度
- [ ] 拆除二通控制閥執行器並讓水閥全程保持 100% 開啟
> **正解 B**：功能測試必須實際觸發感測端（純水滴測漏水感測線）確認 BMS 警報與區域定位正確，並以模擬訊號或調整門檻驗證防結露連鎖，避免破壞性測試污染無塵室。
> A 錯，電源燈亮不代表點位與連鎖邏輯正確；C、D 錯，刻意結露或拆閥屬不當破壞性作法，會造成潔淨室污染風險。
> 出處：ASHRAE Guideline 0；無塵室 Commissioning 實務。

## [試車] L3/L4 試車時，如何現場驗證 DCC 二通控制閥沒有嚴重內漏？
level: 3
- [ ] 觀察閥門開到 100% 時的冰水進水溫度是否等於設定值
- [x] 對控制閥下達 0% 全關指令並維持一段時間，觀察盤管出水溫度應逐漸趨近室溫；若持續低溫即為內漏
- [ ] 關閉冰水泵後直接拆開法蘭檢查閥座
- [ ] 僅查看 BMS 畫面上的閥位回授是否顯示 0%
> **正解 B**：下達 0% 全關指令後若無內漏，停滯在盤管內的水會被室內空氣加熱而使出水溫度逐漸趨近室溫；若出水溫度持續維持接近進水低溫，代表閥座有冷水持續滲漏。
> A 錯，100% 全開無法檢驗關斷洩漏；C 錯，無須拆管即可於試車階段判別；D 錯，閥位回授 0% 只代表執行器行程到位，無法證明閥芯未內漏。
> 出處：ASHRAE Guideline 0；無塵室試車實務。

## [維運] 維運期間若在 FMCS 發現某區 DCC 冰水控制閥已開至 100%，但進出水溫差 ΔTw 變小且區溫偏高，最應優先檢查哪一項？
level: 1
- [ ] MAU 外氣露點是否過低
- [x] 盤管頂部是否積氣、Y 型過濾器是否阻塞，或水泵壓差不足導致水流量過低
- [ ] FFU 轉速是否過高導致風量過大
- [ ] 漏水偵測線是否發生斷線警報
> **正解 B**：閥全開卻 ΔTw 變小且區溫高，代表水側流量不足（過濾器堵、頂部積氣）或空氣側嚴重積塵換熱不良；若流量正常而 ΔTw 變大，才可能是製程熱負荷暴增。
> A 錯，露點低不會導致 DCC 區溫升高；C 錯，FFU 風量過大會使盤管換熱量增加或 ΔTw 變大，而非 ΔTw 變小且區溫高；D 錯，漏水線斷線與水側換熱無關。
> 出處：ASHRAE/ACCA Standard 180；無塵室設備維運實務。

## [維運] 當無塵室發生 MAU 故障停止除濕、室內濕度持續上升時，DCC 系統應如何緊急處置？
level: 2
- [ ] 立即調降 DCC 冰水進水溫度至 7 °C 以協助除濕
- [x] 同步將 DCC 冰水供水溫度調高至新露點以上，或關閉 DCC 隔離閥以防盤管結露滴水
- [ ] 將所有 FFU 關閉並打開 DCC 排氣閥
- [ ] 不須任何處置，DCC 會自動排出冷凝水
> **正解 B**：MAU 停止除濕會使室內露點快速上升，若 DCC 仍維持原低進水溫度，盤管會瞬間變成大型除濕凝結器並大量滴水；必須提高供水溫度至新露點以上或關閉隔離閥。
> A 錯，7 °C 會加劇全區結露滴水災害；C 錯，開排氣閥會漏水；D 錯，乾式滴水盤無排水管，大量冷凝水必將溢流。
> 出處：無塵室設備維運與異常處置實務。

## [維運] 關於 DCC 系統維運的日常監控與保養項目，下列敘述哪些正確？（複選）
level: 3
- [x] FMCS 須持續監控「DCC 冰水供水溫度 − 室內露點溫度」，餘裕低於 2 K 即應預警檢修
- [x] 每年須校驗室內溫濕度／露點感測器，防止感測器低報飄移導致防結露系統誤判安全
- [x] 若同區域 FFU 轉速或電流集體上升，應檢查 DCC 盤管迎風面鰭片是否積塵堵塞
- [ ] 盤管表面出現結露時，只要 BMS 露點顯示正常即可不予理會
- [x] 長時間停機後復歸開機，須先由 MAU 將室內露點降至進水溫度以下 ≥ 2 K 才可恢復 DCC 通水
> **正解 A、B、C、E**：日常維運須盯緊 2 K 露點餘裕、每年校正感測器防飄移、追蹤 FFU 轉速異常判斷盤管積塵，並嚴守復歸先開 MAU 降露點鐵則。
> D 錯，當實際結露而 BMS 顯示正常時，極可能是感測器飄移低報，應立即以校正過的手持溫濕度計現場比對。
> 出處：ASHRAE/ACCA Standard 180；ISO 14644-5；無塵室設備維運實務。

## [設計] 某無塵室循環風量 54.6 m³/s，室內顯熱（機台＋照明＋人員）158.3 kW，FFU 馬達共 24.8 kW；MAU 送風 4.17 m³/s、20 °C，回風 24.4 °C。依總能量平衡，DCC 需移除的顯熱約為多少 kW？（顯熱係數取 1.21 kW/(m³/s·K)）
level: 2
answer: 161 ± 3 kW
> **正解約 161 kW**：Q_DCC = 室內顯熱 + FFU 馬達 − MAU 帶走顯熱 = 158.3 + 24.8 − 1.21 × 4.17 × (24.4 − 20) = 183.1 − 22.2 ≈ 160.9 kW。
> FFU 馬達電功率幾乎全部變成空氣顯熱，必須計入；MAU 送風比回風冷，會分擔一部分顯熱。
> 出處：ASHRAE Handbook—Fundamentals 顯熱公式；本站 DCC 章設計頁算例。

## [設計] 承上題，DCC 只處理回風量 50.4 m³/s（循環風量扣除 MAU 補入量）。DCC 進風 24.4 °C，空氣側溫降約為多少 K？
level: 2
answer: 2.64 ± 0.1 K
> **正解約 2.64 K**：ΔT = Q_DCC / (1.21 × V_DCC) = 161 / (1.21 × 50.4) ≈ 2.64 K，DCC 出風約 21.76 °C。
> 溫降小是因為循環風量是為潔淨度（約 131 ACH）定的，遠大於帶熱所需。
> 出處：本站 DCC 章設計頁算例。

## [原理] 無塵室循環空氣通過以 13 °C 中溫冰水供水的 DCC（室內露點約 10.5 °C），在濕空氣線圖上的過程線為何？
level: 1
- [ ] 沿等焓線往左上移動（絕熱加濕）
- [x] 往左的水平線：溫度下降、含濕量不變
- [ ] 往左下斜線：降溫同時除濕
- [ ] 垂直往下：只除濕不降溫
> **正解 B**：冰水 13 °C 高於室內露點，盤管表面不結露，只有顯熱交換，含濕量不變，所以是水平線；室內濕度由 MAU 控制。
> C 是一般濕盤管（冰水低於露點）的情形；A 是蒸發冷卻；D 在一般盤管不會發生。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」。
