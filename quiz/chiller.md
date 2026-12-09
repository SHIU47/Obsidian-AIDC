---
title: 冰水主機 · 水溫 · 跳機
---

## [原理] 當冷卻水塔散熱效率變差導致冷卻水進水溫度（ECWT）上升時，若冰水出水溫度設定不變，對冰水主機運轉最直接的影響為何？
level: 1
- [x] 冷凝飽和溫度與冷凝壓力上升，壓縮機揚程增加且耗電上升
- [ ] 蒸發飽和溫度與蒸發壓力同步等幅上升，壓縮機揚程維持不變
- [ ] 冰水側溫差自動縮小，造成蒸發器防凍保護立即跳機
- [ ] 膨脹閥前後壓差減小，使冷凝器趨近溫度大幅下降
> **正解 A**：冷卻水決定高壓、冰水決定低壓。ECWT 上升會直接推高冷凝飽和溫度與冷凝壓力，在蒸發端不變下，壓縮機揚程（Lift）擴大，導致輸入功率上升、COP 下降，嚴重時觸發高壓（HP）跳機。
> 蒸發壓力取決於冰水側溫度與負載，不會隨冷卻水等幅上升（B 錯）；ECWT 上升不會使冰水側立即結冰防凍（C 錯）；冷凝壓力上升反而使膨脹閥前後壓差增大，且不代表換熱趨近溫度下降（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Liquid-Chilling Systems」。

## [原理] 下圖為某變頻離心式冰水機之「壓比 vs. 冷媒體積流量」特性示意圖。當夏季午後冷卻水進水溫度偏高，同時建築空調負載大幅下降時，主機工作點最可能落在圖中哪一點而發生喘振（Compressor Surge）？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="離心式冰水機壓比與冷媒體積流量喘振區示意圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <path d="M70 30H245L155 270H70Z" fill="var(--hot)" fill-opacity="0.12"/>
  <path d="M70 30V270H520" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="155" y1="270" x2="245" y2="30" stroke="var(--hot)" stroke-width="2.4" stroke-dasharray="6 4"/>
  <line x1="180" y1="270" x2="270" y2="30" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="3 3"/>
  <path d="M235 65 Q360 70 495 165" fill="none" stroke="var(--cold)" stroke-width="2"/>
  <path d="M205 135 Q315 142 435 215" fill="none" stroke="var(--cold)" stroke-width="2" opacity="0.8"/>
  <path d="M180 200 Q265 208 360 255" fill="none" stroke="var(--cold)" stroke-width="2" opacity="0.65"/>
  <text x="112" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">喘振區</text>
  <text x="234" y="45" text-anchor="end" font-size="12" fill="var(--hot)">喘振線</text>
  <text x="278" y="45" font-size="12" fill="var(--warn)">控制線</text>
  <text x="455" y="65" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">穩定運轉區</text>
  <text x="500" y="162" font-size="12" fill="var(--mute)">100% 轉速</text>
  <text x="440" y="212" font-size="12" fill="var(--mute)">80% 轉速</text>
  <text x="365" y="252" font-size="12" fill="var(--mute)">60% 轉速</text>
  <text x="295" y="302" text-anchor="middle" font-size="13" fill="var(--ink)">冷媒體積流量（負載率 %）</text>
  <text x="24" y="150" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 24 150)">壓比 (Pc / Pe)</text>
  <text x="110" y="286" text-anchor="middle" font-size="12" fill="var(--mute)">20%</text>
  <text x="230" y="286" text-anchor="middle" font-size="12" fill="var(--mute)">50%</text>
  <text x="370" y="286" text-anchor="middle" font-size="12" fill="var(--mute)">80%</text>
  <text x="490" y="286" text-anchor="middle" font-size="12" fill="var(--mute)">100%</text>
  <circle cx="135" cy="95" r="6" fill="var(--brand)"/>
  <text x="146" y="99" font-size="14" font-weight="700" fill="var(--ink)">A</text>
  <circle cx="420" cy="115" r="6" fill="var(--brand)"/>
  <text x="431" y="119" font-size="14" font-weight="700" fill="var(--ink)">B</text>
  <circle cx="310" cy="175" r="6" fill="var(--brand)"/>
  <text x="321" y="179" font-size="14" font-weight="700" fill="var(--ink)">C</text>
  <circle cx="215" cy="240" r="6" fill="var(--brand)"/>
  <text x="226" y="244" font-size="14" font-weight="700" fill="var(--ink)">D</text>
</svg>
```
- [x] 點 A（低流量且高壓比，位於喘振線左側）
- [ ] 點 B（高流量且高壓比，位於 100% 轉速穩定區）
- [ ] 點 C（中流量且中壓比，位於控制線右側）
- [ ] 點 D（低流量且低壓比，位於喘振線右側）
> **正解 A**：離心機在「低負載（小流量）＋ 高冷卻水溫（高壓比）」時，葉輪能建立的出口壓力不足以克服冷凝器背壓，氣流分離失速並倒灌，對應圖中喘振線左側的點 A。
> 點 B 流量大且在滿載曲線上、點 C 位於穩定區中段，均不會喘振；點 D 雖屬低載，但因壓比低（例如冷卻水溫同步降低），工作點仍保持在喘振線右側的穩定區內。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；離心式冰水機操作原理。

## [原理] 某專案需供應高溫熱回收或低溫冰水（高壓比工況），且要求壓縮機在低負載高壓比下不發生喘振現象，下列哪一種壓縮機型式最符合此特性？
level: 1
- [ ] 定速單段離心式壓縮機（Centrifugal）
- [x] 雙螺桿螺旋式壓縮機（Screw）
- [ ] 磁浮變頻離心式壓縮機（Oil-free Centrifugal）
- [ ] 開式單段離心式壓縮機（Open Centrifugal）
> **正解 B**：螺旋式壓縮機屬於容積式（Positive Displacement）壓縮機，靠轉子囓合容積變化升壓，可承受高壓比且沒有離心機的喘振邊界問題，適合高揚程熱回收或低溫冰水應用。
> 定速離心、磁浮變頻離心與開式離心皆屬於速度型（動力式）壓縮機，在低流量高壓比工況下皆存在喘振限制，需靠進口導葉（IGV）、變頻調速或熱氣旁通避開喘振區。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Compressors」。

## [原理] 某水冷式冰水主機於滿載試運轉時，測得冰水流量為 726 m³/h、冰水進出水溫差 ΔT = 5.0 K、壓縮機輸入功率為 660 kW。依水側熱量公式 $Q\text{ [kW]} = 1.163 \times V\text{ [m}^3\text{/h]} \times \Delta T\text{ [K]}$ 及 $1\text{ RT} = 3.517\text{ kW}$，其滿載能源效率（kW/RT）約為多少？
level: 2
answer: 0.55 ± 0.01 kW/RT
> **正解 0.55 kW/RT**：先計算冷凍能力 $Q = 1.163 \times 726 \times 5.0 = 4,221.69\text{ kW}$，換算冷凍噸 $= 4,221.69 / 3.517 \approx 1,200.4\text{ RT}$。再求效率 $\text{kW/RT} = 660 / 1,200.4 \approx 0.550\text{ kW/RT}$（對應 $\text{COP} = 4,221.69 / 660 \approx 6.40$）。
> 常見錯誤為忘記將 kW 除以 3.517 換算為 RT，或誤將 ΔT 代入華氏溫差公式。
> 出處：ASHRAE Handbook—Fundamentals；工程基準換算式。

## [設計] 設計階段選用低 GWP 冷媒時，若分別評估 R-1234ze(E)（ASHRAE 34 安全分類 A2L）與 R-1233zd(E)（A1 低壓冷媒），下列哪些機房安全設計考量是正確的？（複選）
level: 2
- [x] 選用 R-1234ze(E) 時，機房須依 A2L 微燃冷媒規定設置冷媒偵測器、機械排風與相應電氣防護
- [x] 選用 R-1233zd(E) 時，因蒸發側為負壓運轉，主機須配備抽氣（Purge）裝置排除滲入之空氣與水氣
- [x] 兩種冷媒之安全閥排放管皆須依規定引至室外安全處，並遠離建築物外氣進風口
- [ ] R-1234ze(E) 屬 A2L 微燃冷媒，依規範禁止使用於任何室內冰水主機機房
- [ ] R-1233zd(E) 屬於負壓冷媒，洩漏時僅空氣會滲入系統而無冷媒外洩風險，故不須設冷媒偵測器
> **正解 A、B、C**：A2L 冷媒具微可燃性，須依規範配置偵測器、緊急排風與電氣安全措施；R-1233zd(E) 蒸發側低於大氣壓力，運轉或停機時空氣與水氣易滲入，必須透過 Purge 裝置排除不凝結氣體；安全閥排放管引至室外遠離進風口為機房共通安全規定。
> D 錯在 A2L 冷媒在符合機房通風、偵測與充填量規範下可合法使用；E 錯在負壓機於高壓側或停機溫度升高時仍可能高於大氣壓或產生洩漏，依規範仍須設偵測器與通風防止窒息風險。
> 出處：ASHRAE Standard 15（Safety Standard for Refrigeration Systems）、ASHRAE Standard 34。

## [設計] 某冰水主機於案場設計冷卻水溫條件下之部分負載性能（以 kW/RT 計）為：100% 負載 0.680、75% 負載 0.540、50% 負載 0.440、25% 負載 0.760 kW/RT。依 AHRI 550/590 權重（100% 占 1%、75% 占 42%、50% 占 45%、25% 占 12%），計算該主機之 NPLV（kW/RT）約為多少？
level: 3
answer: 0.507 ± 0.005 kW/RT
> **正解 0.507 kW/RT**：以 kW/RT 計算 IPLV/NPLV 時必須採用倒數加權平均公式：$\text{NPLV} = 1 / (0.01/0.680 + 0.42/0.540 + 0.45/0.440 + 0.12/0.760) = 1 / (0.01471 + 0.77778 + 1.02273 + 0.15789) = 1 / 1.97311 \approx 0.5068\text{ kW/RT}$。
> 若錯誤使用線性加權（$0.01\times 0.680 + 0.42\times 0.540 + 0.45\times 0.440 + 0.12\times 0.760$）會得出 0.523 kW/RT，造成約 3% 的高估誤差。
> 出處：AHRI Standard 550/590。

## [設計] 下圖為相同額定容量之「定速離心機（ECWT 固定 32 °C）」與「變頻離心機（ECWT 隨部分負載降至 19 °C）」部分負載 kW/RT 性能曲線。針對全年冷卻水溫可隨濕球下降、且多數時間運轉於 40–70% 負載之案場，下列判讀何者最正確？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="定速與變頻離心機部分負載 kW/RT 性能曲線比較圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <line x1="75" y1="260" x2="510" y2="260" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="75" y1="35" x2="75" y2="260" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="75" y1="215" x2="510" y2="215" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="75" y1="170" x2="510" y2="170" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="75" y1="125" x2="510" y2="125" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="75" y1="80" x2="510" y2="80" stroke="var(--grid2)" stroke-width="1"/>
  <text x="66" y="264" text-anchor="end" font-size="12" fill="var(--mute)">0.30</text>
  <text x="66" y="219" text-anchor="end" font-size="12" fill="var(--mute)">0.45</text>
  <text x="66" y="174" text-anchor="end" font-size="12" fill="var(--mute)">0.60</text>
  <text x="66" y="129" text-anchor="end" font-size="12" fill="var(--mute)">0.75</text>
  <text x="66" y="84" text-anchor="end" font-size="12" fill="var(--mute)">0.90</text>
  <text x="120" y="278" text-anchor="middle" font-size="12" fill="var(--mute)">25%</text>
  <text x="235" y="278" text-anchor="middle" font-size="12" fill="var(--mute)">50%</text>
  <text x="350" y="278" text-anchor="middle" font-size="12" fill="var(--mute)">75%</text>
  <text x="465" y="278" text-anchor="middle" font-size="12" fill="var(--mute)">100%</text>
  <text x="292" y="302" text-anchor="middle" font-size="13" fill="var(--ink)">負載率（%）</text>
  <text x="22" y="148" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 22 148)">能耗效率（kW/RT）</text>
  <path d="M120 92 Q235 165 350 182 T465 180" fill="none" stroke="var(--hot)" stroke-width="2.5"/>
  <path d="M120 198 Q235 245 350 218 T465 174" fill="none" stroke="var(--ok)" stroke-width="2.5" stroke-dasharray="7 4"/>
  <rect x="275" y="42" width="235" height="48" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <line x1="288" y1="57" x2="316" y2="57" stroke="var(--hot)" stroke-width="2.5"/>
  <text x="324" y="61" font-size="12" fill="var(--ink)">定速機（ECWT 固定 32°C）</text>
  <line x1="288" y1="76" x2="316" y2="76" stroke="var(--ok)" stroke-width="2.5" stroke-dasharray="7 4"/>
  <text x="324" y="80" font-size="12" fill="var(--ink)">變頻機（ECWT 隨負載降低）</text>
</svg>
```
- [x] 變頻離心機在 40–70% 部分負載搭配低冷卻水溫時，因轉速下降與揚程減小，kW/RT 顯著低於定速機
- [ ] 定速離心機在 100% 滿載時之 kW/RT 必然比變頻離心機高出 20% 以上
- [ ] 變頻離心機在 25% 以下低負載時，kW/RT 會持續線性下降至零，無任何喘振或最小負載限制
- [ ] 圖中 50% 負載處兩條曲線的差距主要來自冰水泵變頻節能，與壓縮機本身效率無關
> **正解 A**：由曲線可見，變頻離心機在 50% 左右負載搭配冷卻水降溫時，壓縮機無須以導葉節流且揚程大幅減小，因此 kW/RT 遠低於定速機（該區段差距最大）。
> B 錯在 100% 滿載時兩者 kW/RT 非常接近（變頻機因 VFD 本身約 2–3% 損失甚至可能略高）；C 錯在低於 25% 時機械摩擦、風阻與喘振避讓會使 kW/RT 回升；D 錯在主機性能曲線反映的是壓縮機自身功耗，不含水泵功耗。
> 出處：AHRI Standard 550/590；ASHRAE Handbook—HVAC Systems and Equipment。

## [送審] 某案場採用一次側變流量（VPF）冰水系統，設計最大工作壓力（含靜水頭與泵浦關斷揚程）為 11.5 bar(g)。審查冰水機廠商送審文件時，下列哪一項參數應判定為不合格並退回補正？
level: 2
- [ ] 蒸發器水側污垢係數採用 0.0001 h·ft²·°F/Btu（與規格書一致）
- [x] 蒸發器水側設計耐壓為 10 bar(g)（150 psig），小於系統 11.5 bar(g) 最高工作壓力
- [ ] 送審文件附有 BACnet IP 通訊點表與硬接點啟停、故障連鎖說明
- [ ] 蒸發器最小允許流量為設計流量的 45%，涵蓋案場 50%–100% 變流量範圍
> **正解 B**：冰水機水箱與法蘭的水側設計耐壓（Working Pressure）必須大於或等於系統最高工作壓力（靜壓加泵浦關斷揚程），10 bar(g) 低於 11.5 bar(g) 存在洩漏與安全閥誤動作風險，應退回要求改選高耐壓水箱（如 16 bar 等級）。
> 其餘選項：污垢係數符合規格（A）、通訊與硬接點齊全（C）、最小允許流量涵蓋 VPF 調變範圍（D）均符合送審標準。
> 出處：業主方送審審查實務；ASHRAE Handbook—HVAC Systems and Equipment。

## [送審] 審查冰水機出廠見證測試（FAT）計畫書時，契約規定能力與效率容許誤差依 AHRI 550/590 公式計算：$\text{Tol} = 0.105 - 0.07 \times \text{PL} + 0.15 / (\Delta T_{\text{FL}} \times \text{PL})$，其中 $\text{PL}$ 為部分負載率（小數）、$\Delta T_{\text{FL}}$ 為滿載冰水溫差（°F）。若該主機 $\Delta T_{\text{FL}} = 12\text{ °F}$，則在 50% 部分負載（$\text{PL} = 0.50$）測試點時，其容許誤差約為多少 %？
level: 3
answer: 9.5 ± 0.3 %
> **正解 9.5 %**：將 $\text{PL} = 0.50$ 與 $\Delta T_{\text{FL}} = 12\text{ °F}$ 代入公式：$\text{Tol} = 0.105 - 0.07 \times 0.50 + 0.15 / (12 \times 0.50) = 0.105 - 0.035 + 0.025 = 0.095$，即 **9.5%**。
> 部分負載時水側溫差縮小，溫度計量測誤差對熱平衡計算之影響放大，因此標準給予較滿載更寬的容許誤差；若案場規格要求「不得低於額定值」，送審時須特別釐清是否允許套用此誤差。
> 出處：AHRI Standard 550/590。

## [維運] 某資料中心冰水主機於運轉與定期保養期間，關於故障排查與長期停機管理，下列哪些做法是正確的？（複選）
level: 3
- [x] 主機跳機後應先記錄控制器警報歷史與跳機前趨勢資料（壓力、水溫、電流），查明原因後再復歸重開
- [x] 有油機型在長期停機期間應保持油加熱器持續通電，避免冷媒溶入潤滑油中造成下次啟動失油
- [x] N+1 備援機組應定期輪替運轉（例如依運轉時數或每月啟停測試），避免備援機長期閒置無法啟動
- [ ] 冷凝器銅管清洗週期應固定每 36 個月執行一次即可，不須參考冷凝器趨近溫度（Approach）變化
- [ ] 同一保護裝置在短時間內連續跳機鎖定時，可直接切換至手動旁路強制啟動壓縮機
> **正解 A、B、C**：記錄跳機前數據可避免重複跳機損傷壓縮機（A）；油加熱器保持通電可防止冷媒稀釋潤滑油（B）；備援機定期輪替能確保緊急切換時正常投入（C）。
> D 錯在清管週期應依冷凝器 approach 上升幅度與水質決定，不應死守固定長週期；E 錯在強制旁路保護會導致壓縮機嚴重損壞（如液壓縮、燒毀或喘振斷軸），控制器鎖定後必須徹底排查並依原廠程序解除。
> 出處：ASHRAE/ACCA Standard 180；原廠操作維護手冊通則。

## [施工] 下圖為冰水機安裝與配管施工查驗示意圖（俯視圖），圖中標示 ①～④ 四處施工細節，請問哪一處違反安裝規範，最容易導致試車或運轉時發生主機誤跳機？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="冰水機房平面配置與配管安裝查驗示意圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <rect x="210" y="95" width="160" height="120" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="290" y="150" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">冰水主機</text>
  <text x="290" y="170" text-anchor="middle" font-size="12" fill="var(--mute)">蒸發器 / 冷凝器</text>
  <rect x="378" y="95" width="150" height="120" fill="none" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <text x="453" y="150" text-anchor="middle" font-size="12" fill="var(--brand)">預留抽管空間</text>
  <text x="453" y="168" text-anchor="middle" font-size="12" fill="var(--mute)">（≥ 殼長）</text>
  <line x1="30" y1="125" x2="210" y2="125" stroke="var(--cold)" stroke-width="3"/>
  <line x1="65" y1="125" x2="65" y2="185" stroke="var(--cold)" stroke-width="2.5" stroke-dasharray="4 3"/>
  <line x1="65" y1="185" x2="210" y2="185" stroke="var(--cold)" stroke-width="3"/>
  <polyline points="210,185 110,185 110,255" fill="none" stroke="var(--cold)" stroke-width="3"/>
  <rect x="135" y="117" width="22" height="16" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/>
  <text x="146" y="110" text-anchor="middle" font-size="12" fill="var(--ink)">Y型過濾器+可撓</text>
  <line x1="115" y1="108" x2="115" y2="142" stroke="var(--ink)" stroke-width="2"/>
  <circle cx="115" cy="92" r="11" fill="var(--brand)"/>
  <text x="115" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <text x="115" y="75" text-anchor="middle" font-size="12" fill="var(--ink)">獨立管架支撐</text>
  <rect x="103" y="195" width="14" height="14" fill="var(--warn)" stroke="var(--ink)" stroke-width="1.2"/>
  <circle cx="135" cy="215" r="11" fill="var(--brand)"/>
  <text x="135" y="219" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <text x="165" y="236" text-anchor="start" font-size="12" fill="var(--ink)">緊鄰彎頭裝流量開關</text>
  <circle cx="65" cy="155" r="11" fill="var(--brand)"/>
  <text x="65" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <text x="20" y="212" font-size="12" fill="var(--ink)">沖洗臨時旁通</text>
  <rect x="220" y="215" width="140" height="10" fill="var(--mute)" opacity="0.5"/>
  <circle cx="290" cy="250" r="11" fill="var(--brand)"/>
  <text x="290" y="254" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
  <text x="290" y="276" text-anchor="middle" font-size="12" fill="var(--ink)">單層隔振墊 + 耐震錨栓</text>
</svg>
```
- [ ] ① 進口管設獨立管架支撐、Y 型過濾器與可撓接頭
- [x] ② 蒸發器出口流量開關緊鄰 90° 彎頭安裝，未留足夠直管段
- [ ] ③ 管路沖洗期間關閉主機閥並設置臨時旁通管
- [ ] ④ 依原廠內建避震設計，基礎設單層隔振墊與耐震錨栓
> **正解 B**：標示 ② 處將流量開關緊鄰彎頭安裝，水流經彎頭產生的劇烈紊流會導致葉片抖動、流量訊號誤動作，使主機頻繁出現「斷流誤跳機」。流量開關前後必須依原廠手冊保留足夠直管段。
> ① 獨立支撐可避免主機法蘭承受管重、Y 型過濾器保護換熱管（A 符合規範）；③ 沖洗旁通隔離主機避免焊渣進入蒸發器（C 正確）；④ 內建避震機型配單層隔振墊可避免雙重避震晃動（D 正確）。
> 出處：原廠安裝操作維護手冊（IOM）通則；ASHRAE Handbook—HVAC Systems and Equipment。

## [施工] 冰水機吊裝就位並完成配管後、進行保溫工程前，關於管路試壓的 Hold Point 檢查，下列敘述何者正確？
level: 1
- [ ] 必須先完成蒸發器與冰水管保溫，再進行水壓試驗以節省工期
- [x] 應在保溫前隔離主機進行管路試壓，且試壓壓力不可超過主機水側設計壓力
- [ ] 試壓時應開啟主機所有進出口閥，將主機與冰水管路一併升壓至 1.5 倍工作壓力
- [ ] 主機進場時出廠氮氣或冷媒保壓若已歸零屬正常現象，可直接接管施工
> **正解 B**：管路試壓屬於施工 Hold Point，必須在「保溫之前」進行（否則滲漏點會被保溫層遮蔽），且主機應予隔離，任何情況下測試壓力都不可超過主機水側設計耐壓上限。
> 先保溫再試壓會掩蓋漏點（A 錯）；不可隨意將高壓試壓水灌入主機水箱以免爆裂或傷及墊片（C 錯）；主機進場保壓歸零代表運輸中可能發生洩漏，須立即通知原廠到場查漏確認後才能接管（D 錯）。
> 出處：原廠 IOM 通則；工程施工品質查驗實務。

## [施工] 關於冰水機房的設備安裝與冷媒安全施工要點，下列哪一項做法**最不恰當**？
level: 2
- [ ] 若冰水機出廠已內建避震裝置，基礎上不再疊加彈簧避震器，以免雙重避震造成晃動
- [ ] 吊裝時僅使用原廠指定吊點與展開梁，不以配管法蘭或控制盤作為吊掛施力點
- [x] 將比空氣重的冷媒偵測器安裝於機房天花板最高處，以利偵測洩漏氣體
- [ ] 安全閥排放管依原廠規定管徑引至室外，並避開外氣進風口與人員通道
> **正解 C**：常用水冷冰水機冷媒（如 R-134a、R-513A、R-1234ze(E)、R-1233zd(E)）氣態密度皆大於空氣，洩漏後會迅速沉積於機房低窪處或地面附近。若將偵測器裝在天花板最高處，將無法及時偵測洩漏，嚴重危及機房人員安全。
> 其餘三項：避免雙重避震（A）、使用原廠吊點與展開梁（B）、安全閥排放管引至室外安全處（D）皆為標準正確施工做法。
> 出處：ASHRAE Standard 15；原廠 IOM 通則。

## [試車] 正常啟停水冷式冰水機組時，為避免觸發斷流或低壓防凍跳機，正確的開機與停機連鎖順序應為何？
level: 1
- [ ] 先啟動冰水主機建立壓差，再依序開啟冰水泵與冷卻水泵；停機時三者同時切斷
- [x] 先啟動冷卻水泵與冰水泵並確認流量開關導通後，主機才緩載啟動；停機時主機先停，水泵延時數分鐘再停
- [ ] 先開啟冷卻水塔風扇全速運轉 30 分鐘，再同時啟動兩側水泵與主機
- [ ] 只要冰水泵先啟動即可，冷卻水泵可待主機壓縮機運轉 5 分鐘後再啟動
> **正解 B**：水冷式冰水機控制原則為「主機最後開、最先停」。開機時必須先建立冷卻水與冰水流量並確認流量連鎖導通，主機才以緩載（Soft Load）啟動；停機時主機先卸載停機，水泵延時運轉數分鐘以帶走蒸發器與冷凝器殘熱並防止局部結冰。
> 若無流量先開主機（A、D）將立即觸發斷流、高壓或防凍保護跳機；無須先空轉冷卻水塔風扇 30 分鐘再一起啟動水泵（C 錯）。
> 出處：原廠 start-up 程序；ASHRAE Guideline 1.1。

## [試車] 原廠技師到場執行 L3 單機試車（Start-up）前，承包商必須先完成下列哪些試車前條件（Pre-start），否則將無法開機？（複選）
level: 2
- [x] 冰水與冷卻水管路已完成沖洗、Y 型過濾器清理及系統充水排氣
- [x] 油加熱器（有油機型）已依原廠要求提前通電（常見為開機前 12–24 小時）
- [x] 主電源已送電且相序正確、電壓不平衡在原廠限值內，流量開關接線與動作確認完成
- [ ] 主機必須已經完成連續 72 小時滿載性能測試並取得最終驗收報告
- [ ] 冰水機冷媒管路必須拆除安全閥，以免試車升壓時誤跳
> **正解 A、B、C**：管路清潔充水排氣（A）、油加熱器提前預熱驅除油中冷媒（B）、電源相序與流量連鎖確認（C）皆為 L3 開機前必備條件（Hold Point），缺一常導致原廠無法開機或發生二次派工費。
> D 錯在 72 小時運轉屬於試車後或 L5 整合驗收階段，不可能在開機前完成；E 錯在安全閥屬法定安全裝置，試車期間嚴禁拆除或封堵。
> 出處：ASHRAE Guideline 1.1；原廠 pre-start 檢查表。

## [試車] 執行 L3 單機試車時，若現場冷卻水溫穩定但建築物實際熱負載僅達設計滿載的 35%，下列處置與紀錄方式何者最符合試車規範？
level: 2
- [ ] 強行將冰水出水設定調低至 2 °C，人為製造高電流以模擬滿載測試
- [x] 在可得負載下運轉至水溫穩定（通常 30 分鐘以上）並每 15 分鐘記錄水溫、壓降、電流與 approach，註明實際負載率；必要時協調假負載或分段測試
- [ ] 直接引用出廠測試（FAT）報告數據填入現場 L3 試車表，不必進行現場量測
- [ ] 關閉一半冷卻水泵使冷凝壓力大幅升高，讓壓縮機電流達到 100% RLA 即代表滿載
> **正解 B**：現場試車常受限於建築初期無足夠熱負載，標準做法是在可得負載下穩定運轉並完整記錄水側/冷媒側/電氣數據與實際負載率，藉此建立基準 approach；若合約要求滿載驗證則需協調假負載（Load Bank）或延後於有負載時分段補測。
> 調低至 2 °C 極易觸發防凍跳機與凍管（A 錯）；抄寫 FAT 數據違反 Commissioning 現場查驗原則（C 錯）；關水泵墊高冷凝壓力只會增加揚程與喘振風險，並不代表實際冷凍能力達到滿載（D 錯）。
> 出處：ASHRAE Guideline 0 / Guideline 1.1；原廠 start-up 程序。

## [維運] 維運人員比對每月冰水機運轉趨勢，發現某台主機的「冷凝器趨近溫度（冷凝飽和溫度 − 冷卻水出水溫度）」由試車基準的 1.0 K 逐月上升至 4.2 K，而冷卻水溫差（ΔT）維持正常。最可能的原因與應優先採取的措施為何？
level: 1
- [ ] 冰水流量過大，應調小冰水泵變頻頻率
- [x] 冷凝器銅管結垢或冷媒側滲入不凝結氣體，應安排洗管或執行排氣（Purge）
- [ ] 冷卻水塔風扇轉速過高，應降低冷卻水塔風扇頻率
- [ ] 冰水出水溫度設定過高，應調低冰水溫度設定值
> **正解 B**：冷凝器 approach 反映冷媒冷凝端與冷卻水之間的熱傳效率。當冷卻水 ΔT 正常（代表冷卻水流量未明顯短少），approach 卻從 1.0 K 惡化至 4.2 K，直接指向銅管結垢或冷媒側有不凝結氣體佔據換熱面，應安排清管或 Purge 排氣。
> 冰水流量（A）、水塔風扇轉速（C）與冰水設定值（D）雖會影響系統溫度或負荷，但不會在冷卻水 ΔT 正常下造成冷凝器端差持續惡化。
> 出處：ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」。

# 題組：某資料中心離心式冰水機送審與試車案例
某資料中心採用水冷變頻離心式冰水機（N+1 配置），單機設計冷量 1,000 RT（3,517 kW），採高溫冰水設計：冰水供/回水 18 °C / 24 °C（ΔT = 6 K）、冷卻水進/出水 32 °C / 37 °C（ΔT = 5 K）。機房搭配蓄冷水槽以因應斷電重啟期間的冷卻需求。下圖為本案試車階段某台主機穩定滿載運轉時之測點紀錄示意圖（部分流量數值未標出）。
```svg
<svg viewBox="0 0 560 290" role="img" aria-label="資料中心高溫冰水機試車測點與系統示意圖">
  <rect x="0" y="0" width="560" height="290" fill="var(--bg)"/>
  <rect x="195" y="45" width="170" height="65" rx="6" fill="var(--panel)" stroke="var(--hot)" stroke-width="2"/>
  <text x="280" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">冷凝器</text>
  <text x="280" y="92" text-anchor="middle" font-size="12" fill="var(--hot)">冷媒冷凝飽和 38.5°C</text>
  <rect x="195" y="180" width="170" height="65" rx="6" fill="var(--panel)" stroke="var(--cold)" stroke-width="2"/>
  <text x="280" y="207" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">蒸發器（1,000 RT）</text>
  <text x="280" y="227" text-anchor="middle" font-size="12" fill="var(--cold)">冷媒蒸發飽和 16.5°C</text>
  <rect x="248" y="128" width="64" height="34" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>
  <text x="280" y="149" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">壓縮機</text>
  <line x1="280" y1="180" x2="280" y2="162" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="280" y1="128" x2="280" y2="110" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="55" y1="78" x2="195" y2="78" stroke="var(--hot)" stroke-width="2.5"/>
  <text x="120" y="68" text-anchor="middle" font-size="12" fill="var(--ink)">冷卻水進水 32°C</text>
  <line x1="365" y1="78" x2="505" y2="78" stroke="var(--hot)" stroke-width="2.5"/>
  <text x="435" y="68" text-anchor="middle" font-size="12" fill="var(--ink)">冷卻水出水 37°C</text>
  <line x1="55" y1="212" x2="195" y2="212" stroke="var(--cold)" stroke-width="2.5"/>
  <text x="120" y="202" text-anchor="middle" font-size="12" fill="var(--ink)">冰水回水 24°C</text>
  <line x1="365" y1="212" x2="505" y2="212" stroke="var(--cold)" stroke-width="2.5"/>
  <text x="435" y="202" text-anchor="middle" font-size="12" fill="var(--ink)">冰水出水 18°C</text>
  <text x="120" y="232" text-anchor="middle" font-size="12" fill="var(--mute)">流量計 V = ?</text>
  <rect x="405" y="242" width="115" height="32" rx="4" fill="var(--panel)" stroke="var(--brand)" stroke-width="1.5"/>
  <text x="462" y="262" text-anchor="middle" font-size="12" fill="var(--brand)">蓄冷水槽（備援）</text>
</svg>
```

## [送審] 廠商提送本案冰水機選型報告時，若報告中記載「冰水側流量採用 AHRI 預設 2.4 gpm/RT（ΔT ≈ 5.6 K）」，且未標明斷電復電後恢復滿載冷量的時間，業主方審查應提出何種意見？
level: 3
- [ ] 同意核備，因 2.4 gpm/RT 與本案 6 K 溫差相近，不影響蒸發器壓降與水泵選型
- [x] 退回補正，請貴公司依本案高溫冰水 ΔT = 6 K 重新計算流量與壓降，並補充斷電重啟時間及控制電源條件
- [ ] 僅要求補充斷電重啟時間即可，流量差異可於試車時再用平衡閥調整
- [ ] 退回補正，要求廠商將冰水設計溫度改回傳統舒適空調 7 °C / 12 °C 以符合 AHRI 標準
> **正解 B**：冰水流量與 ΔT 直接決定蒸發器管內流速、換熱壓降與水泵揚程，不得沿用 AHRI 預設 2.4 gpm/RT 取代案場設計條件（18/24 °C、ΔT = 6 K）；此外，資料中心必須掌握主機斷電復電至恢復滿載冷量的時間，才能驗證蓄冷水槽容量是否足夠。
> A 錯在流量差異會使壓降偏離約 15% 以上（壓降約與流量平方成正比）；C 錯在選型條件不符不可留待現場用平衡閥硬調（浪費泵功且影響主機性能）；D 錯在不可擅自更改業主 BOD 的高溫冰水設計條件。
> 出處：業主方送審審查實務；AHRI Standard 550/590。

## [試車] 依題組條件與上圖水溫測點，當該台主機於設計滿載 1,000 RT（3,517 kW）穩定運轉、冰水進出水溫維持 24 °C / 18 °C 時，其蒸發器冰水流量約為多少 m³/h？（採水側熱量公式 $Q\text{ [kW]} = 1.163 \times V\text{ [m}^3\text{/h]} \times \Delta T\text{ [K]}$）
level: 2
answer: 504 ± 5 m³/h
> **正解 504 m³/h**：依水側熱量公式 $V = Q / (1.163 \times \Delta T)$，代入 $Q = 3,517\text{ kW}$、$\Delta T = 24 - 18 = 6\text{ K}$，得 $V = 3,517 / (1.163 \times 6) = 3,517 / 6.978 \approx 504.0\text{ m}^3\text{/h}$。
> 若誤用傳統空調溫差 $\Delta T = 5\text{ K}$ 計算，會得到約 605 m³/h（高估約 20%），將導致試車流量核對錯誤。
> 出處：ASHRAE Handbook—Fundamentals；工程基準水側熱量公式。

## [維運] 試車完成移交維運後某日，值班人員發現該台主機無預警跳機，紀錄顯示：冰水與冷卻水流量均正常，但當天外氣寒冷、冷卻水塔風扇持續全開，導致冷卻水進水溫度（ECWT）降至 13 °C，主機揚程（Lift）僅剩 8 K。最可能的原因與對策為何？
level: 3
- [ ] 蒸發器結垢嚴重，應立即安排酸洗蒸發器銅管
- [x] 冬季冷卻水溫過低造成高低壓差不足，影響供液或回油而跳機；應以冷卻水塔風扇減台/降頻或旁通閥維持最低進水溫度
- [ ] 冰水回水溫度過高導致馬達過電流，應調高控制器限電流設定
- [ ] 離心機因低溫低揚程進入喘振區，應全開熱氣旁通閥
> **正解 B**：冷卻水溫降至 13 °C 使冷凝壓力大幅下降，揚程（Lift）僅剩 8 K（遠低於正常最小壓差需求），造成膨脹裝置前後壓差不足、供液不良而拉低蒸發壓力（或回油/油壓差不足）觸發跳機。對策為透過冷卻水塔風扇降頻減台或三通旁通閥維持原廠規定之最低 ECWT。
> 蒸發器結垢會使蒸發器 approach 擴大，而非因水溫過冷導致低揚程（A 錯）；馬達過電流發生在高揚程高負載（C 錯）；喘振發生在低負載「高壓比/高揚程」，而非低揚程工況（D 錯）。
> 出處：原廠離心機操作維護手冊；ASHRAE Handbook—HVAC Systems and Equipment。

# /題組
