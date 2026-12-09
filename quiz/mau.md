---
title: MAU 外氣空調箱
---

## [原理] 無塵室 MAU 外氣空調箱採用的「露點控制法」，其冷卻除濕段迴路直接鎖定控制的是哪一個參數？
level: 1
- [ ] 送風乾球溫度
- [x] 除濕盤管出口溫度（擋水板後），亦即送風絕對濕度 W
- [ ] 室內空間的相對濕度 RH
- [ ] 冰水回水總管溫度
> **正解 B**：除濕盤管出口空氣接近飽和（約 95% RH），鎖定出口溫度就等於鎖定了絕對濕度 W 與露點；送風溫度則交由下游再熱盤管獨立控制，達成溫濕度解耦。
> A 錯，送風乾球溫度由再熱迴路控制；C 錯，室內 RH 會隨室溫波動，不應直接控制除濕閥；D 錯，冰水回水溫度反映熱負荷而非送風含濕量。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Air-Handling Units」。

## [原理] 下圖為 MAU 夏季「冷卻除濕＋再熱」（O→C→S）與冬季「預熱＋水洗加濕」（W→H→S）之空氣線圖過程。關於圖中各段熱力過程的敘述，何者正確？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="MAU 夏季除濕再熱與冬季預熱水洗加濕空氣線圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <path d="M65 30V260H520" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <path d="M85 245 Q175 210 250 145 Q315 85 365 30" fill="none" stroke="var(--cold)" stroke-width="2.4"/>
  <text x="300" y="62" font-size="12" font-weight="700" fill="var(--cold)">飽和線</text>
  <circle cx="445" cy="70" r="5" fill="var(--hot)"/><text x="455" y="74" font-size="13" font-weight="700" fill="var(--ink)">O (夏季外氣)</text>
  <circle cx="170" cy="195" r="5" fill="var(--cold)"/><text x="155" y="192" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">C</text>
  <circle cx="290" cy="195" r="5" fill="var(--ok)"/><text x="290" y="216" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">S (送風目標)</text>
  <circle cx="115" cy="240" r="5" fill="var(--mute)"/><text x="115" y="255" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">W (冬季外氣)</text>
  <circle cx="385" cy="240" r="5" fill="var(--warn)"/><text x="395" y="244" font-size="13" font-weight="700" fill="var(--ink)">H</text>
  <line x1="445" y1="70" x2="170" y2="195" stroke="var(--hot)" stroke-width="2.2"/>
  <line x1="170" y1="195" x2="290" y2="195" stroke="var(--warn)" stroke-width="2.2"/>
  <line x1="115" y1="240" x2="385" y2="240" stroke="var(--warn)" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="385" y1="240" x2="290" y2="195" stroke="var(--dp)" stroke-width="2.2" stroke-dasharray="5 3"/>
  <text x="348" y="208" font-size="12" font-weight="700" fill="var(--dp)">H→S</text>
  <text x="230" y="185" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn)">C→S</text>
  <text x="295" y="288" text-anchor="middle" font-size="13" fill="var(--ink)">乾球溫度 DB (°C)</text>
  <text x="24" y="145" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 24 145)">絕對濕度 W</text>
</svg>
```
- [ ] C→S 為等焓再熱過程，絕對濕度 W 會明顯上升
- [x] C→S 為等 W 純顯熱再熱過程，H→S 為水洗段沿等焓線（絕熱）加濕降溫過程
- [ ] O→C 為等濕球冷卻過程，絕對濕度 W 保持不變
- [ ] W→H 只需預熱至與目標送風點 S 相同的乾球溫度即可
> **正解 B**：夏季過冷除濕後，C→S 沿水平等 W 線向右再熱以降低 RH（不改變露點）；冬季採用水洗或濕膜加濕時，H→S 沿等焓線往左上移動（絕熱蒸發加濕並降溫），故預熱點 H 必須加熱到與目標點 S 同焓的較高溫度。
> A 錯，再熱不改變 W；C 錯，O→C 除濕過程 W 大幅下降；D 錯，若只預熱到 S 的乾球溫度，經水洗絕熱降溫後會低於目標送風溫度。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」。

## [原理] 計算題：某無塵室維持 22 °C、45% RH（標準大氣壓），其室內空氣露點溫度約為多少 °C？
level: 2
answer: 9.5 ± 0.3 °C
> **正解**：22 °C 之飽和水蒸氣壓 $P_{ws} \approx 2.645\text{ kPa}$，水蒸氣分壓 $P_w = 0.45 \times 2.645 \approx 1.190\text{ kPa}$，對應露點溫度約 **9.5 °C**（9.53 °C）。扣除室內濕源後，MAU 出口露點常設定在 8–10 °C。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」。

## [原理] 計算題：某 MAU 處理 40,000 CMH 外氣，從 35 °C、65% RH（比容 0.9056 m³/kg'、比焓 95.0 kJ/kg'）冷卻除濕至 10 °C、95% RH（比焓 28.3 kJ/kg'），冷卻盤管總熱負荷約為多少 kW？
level: 2
answer: 818 ± 20 kW
> **正解**：乾空氣質量流率 $\dot{m} = 40{,}000 / 3{,}600 / 0.9056 \approx 12.27\text{ kg'/s}$；冷卻總負荷 $Q_t = \dot{m} \times (h_1 - h_2) = 12.27 \times (95.0 - 28.3) \approx$ **818 kW**。
> 出處：ASHRAE Handbook—Fundamentals「Psychrometrics」。

## [原理] 計算題：承上題（維持相同乾空氣質量流率 12.27 kg'/s），該氣流從 10 °C、95% RH（h = 28.3 kJ/kg'）經等 W 再熱至 20 °C（h = 38.5 kJ/kg'），再熱盤管所需熱量約為多少 kW？
level: 2
answer: 125 ± 4 kW
> **正解**：等含濕量再熱負荷 $Q_r = \dot{m} \times (h_3 - h_2) = 12.27 \times (38.5 - 28.3) \approx$ **125 kW**（125.1 kW）。實務上優先利用冰水機冷卻水熱回收或熱管提供此再熱量，避免「冷完再燒」的能源浪費。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment。

## [設計] 計算題：某大型無塵室 MAU 設計風量為 20 m³/s（72,000 CMH）、濾網終阻力工況下總靜壓為 1,500 Pa、風機系統全效率為 0.65，則風機所需軸功率約為多少 kW？
level: 2
answer: 46.2 ± 1.5 kW
> **正解**：風機軸功率 $P_{\text{shaft}} = \dfrac{V\,[\text{m}^3/\text{s}] \times \Delta P\,[\text{Pa}]}{\eta \times 1{,}000} = \dfrac{20 \times 1{,}500}{0.65 \times 1{,}000} \approx$ **46.2 kW**（46.15 kW）。濾網從初阻力上升至終阻力的壓損變化會直接反映在此功率上。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Fans」。

## [設計] 下圖為 MAU 各級微粒濾網常見建議終壓損比較圖。關於無塵室 MAU 濾網分級與選型原則，下列何者正確？
level: 2
```svg
<svg viewBox="0 0 560 250" role="img" aria-label="MAU 各級微粒濾網常見建議終壓損比較圖">
  <rect x="0" y="0" width="560" height="250" fill="var(--bg)"/>
  <text x="280" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">MAU 各級微粒濾網常見建議終壓損 (Pa)</text>
  <line x1="175" y1="45" x2="175" y2="215" stroke="var(--ink)" stroke-width="1.6"/>
  <text x="165" y="75" text-anchor="end" font-size="12" fill="var(--ink)">預濾 G4 / MERV 8</text>
  <rect x="175" y="58" width="130" height="24" rx="3" fill="var(--ok)"/><text x="313" y="75" font-size="12" fill="var(--ink)">250 Pa</text>
  <text x="165" y="118" text-anchor="end" font-size="12" fill="var(--ink)">中效 F7 / MERV 13</text>
  <rect x="175" y="101" width="208" height="24" rx="3" fill="var(--brand)"/><text x="391" y="118" font-size="12" fill="var(--ink)">400 Pa</text>
  <text x="165" y="161" text-anchor="end" font-size="12" fill="var(--ink)">中效 F8 / MERV 14</text>
  <rect x="175" y="144" width="234" height="24" rx="3" fill="var(--warn)"/><text x="417" y="161" font-size="12" fill="var(--ink)">450 Pa</text>
  <text x="165" y="204" text-anchor="end" font-size="12" fill="var(--ink)">末端 H13–H14 HEPA</text>
  <rect x="175" y="187" width="312" height="24" rx="3" fill="var(--hot)"/><text x="495" y="204" font-size="12" fill="var(--ink)">600 Pa</text>
</svg>
```
- [ ] 為節省箱體空間，可省略預濾 G4 直接採用 F8 或 HEPA 過濾外氣
- [x] 須逐級保護且不可用 MERV 16 取代 EN 1822 H13；高靜壓大風量 MAU 宜選用 V-Bank 剛性濾網
- [ ] MERV 16 與 H13 均經逐片掃描檢漏，兩者過濾性能完全等價
- [ ] 傳統長袋式濾網在高風壓下比 V-Bank 剛性濾網更不易破損
> **正解 B**：EN 1822 H13 針對最易穿透粒徑（MPPS 約 0.1–0.2 μm）測試並要求出廠逐片掃描零洩漏；MERV 16 僅為樣品平均測試，不可混充取代。高靜壓 MAU 應採 V-Bank 剛性濾網以防垂袋磨損。
> A 錯，省略預濾會使貴濾網數週內被粗塵堵死；C 錯，兩者測試標準與檢漏要求不同；D 錯，長袋式在高風壓下反而易垂袋摩擦吸破。
> 出處：ISO 16890；EN 1822；ASHRAE 52.2。

# 題組：某無塵室 MAU 設計送審與試車驗證（以下 3 題共用此情境）
某位於台灣濕熱氣候區之無塵室專案，設計採用多台「一段中溫顯冷＋二段低溫除濕＋冷卻水熱回收再熱」MAU，並配備直驅風機牆（Fan Array）與 VFD 變頻控制。

## [設計] 設計階段檢核本案 MAU 二段除濕盤管能力時，為何不能僅採用 ASHRAE 氣候資料的「夏季 0.4% 乾球（DB）設計點」？
level: 3
- [ ] 因為 0.4% 乾球設計點只在冬季才會發生
- [x] 台灣最熱時刻不等於最濕時刻，梅雨季或午後雷陣雨前外氣露點更高，須改以 0.4% / 1% 除濕露點（DP）或焓值設計點檢核
- [ ] 因為 0.4% 乾球設計點的含濕量必然大於露點設計點
- [ ] 因為乾球溫度完全不影響盤管冷卻負荷
> **正解 B**：ASHRAE 氣候資料中「冷卻 DB + MCWB」代表最熱時刻而非含濕量最高時刻；濕熱氣候區在梅雨或雷雨前常出現極高露點，若不用「除濕 DP / HR + MCDB」或焓值設計點檢核，除濕段能力將會不足。
> A 錯，0.4% 乾球為夏季高溫基準；C 錯，除濕露點設計點的 W 通常高於乾球設計點；D 錯，乾球決定顯熱負荷，仍須搭配檢核。
> 出處：ASHRAE Handbook—Fundamentals「Climatic Design Information」。

## [送審] 業主審查本案 MAU 送審文件時，發現風機靜壓計算表已計入「各級濾網終阻力」，卻又另外疊加 15% 靜壓安全裕度，且風機性能曲線只標示「濾網初阻力」運轉點，應如何審查？
level: 2
- [ ] 給予核准，雙重裕度與只標初阻力點可確保風量萬無一失
- [x] 退回要求修正：靜壓計算不得在濾網終阻力外重複疊加裕度，且性能曲線須同時標示初／終阻力兩運轉點
- [ ] 僅要求將 15% 裕度改為 30% 即可通過
- [ ] 要求把風機曲線上的初阻力點刪除，只保留 0 風量關斷點
> **正解 B**：在濾網終阻力之外再疊加靜壓裕度會導致風機與馬達選型過大、日常低頻低效且浪費配電容量；此外曲線必須標示終阻力運轉點，才能確認濾網變髒後風機仍在穩定區並維持設計風量。
> A、C 錯，工程設計嚴禁重複疊加安全裕度；D 錯，必須同時檢核初阻力與終阻力兩個實際運轉工況點。
> 出處：ASHRAE Standard 90.1（FEI）；AMCA 208；業主方送審審查實務。

## [試車] 進入本案單機試車與 TAB 階段，現場濾網皆為乾淨狀態（初阻力），為何測試程序要求以風門或遮擋模擬「濾網終阻力」？
level: 2
- [ ] 為了故意把乾淨濾網弄髒以測試更換速度
- [x] 驗證在未來濾網積塵達終阻力時，風機與 VFD 仍有足夠轉速與壓頭餘裕維持設計風量
- [ ] 為了降低風機出口靜壓以減少風管噪音
- [ ] 為了讓除濕盤管產生更大的帶水現象
> **正解 B**：試車時濾網為初阻力，風機負載較輕；透過風門節流模擬終阻力壓降，才能實測確認 VFD 升頻後馬達電流與轉速是否仍能滿足設計風量與 FEI/規格要求。
> A 錯，非為弄髒濾網；C 錯，模擬終阻力會提高風機靜壓而非降低；D 錯，面風速不變下帶水與否不因模擬終阻力而刻意加劇。
> 出處：ASHRAE Standard 111（TAB）；NEBB 試車實務。

# /題組

## [送審] 業主方審查無塵室 MAU 送審文件時，下列哪些缺漏或錯誤屬於應退回補正的項目？（複選）
level: 2
- [x] 只檢附夏季各段空氣狀態表，缺漏冬季與過渡季狀態表及控制模式說明
- [x] 濾網等級仍標示已廢止的舊歐規 EN 779（如 G4 / F8），未換算為 ISO 16890 與 EN 1822
- [x] VFD 及控制盤電氣資料齊全，審查意見未標註「請相關專業另行審查」而直接由空調專業核定配線保護
- [ ] 附有冬季預熱加濕與過渡季切換控制說明
- [x] 無塵室 MAU 未提供密封材與塗料之無逸氣、不含矽證明
> **正解 A、B、C、E**：MAU 須附三季狀態表、對應 ISO 16890 / EN 1822 新制、無塵室須有無矽不逸氣證明；且電氣／弱電不屬空調專業審查範圍，應標註「請相關專業另行審查」（C 選項描述的「直接由空調專業核定」為審查錯誤）。
> D 為正確完備的送審內容，不須退件。
> 出處：ISO 16890；EN 1822；業主方無塵室送審審查實務。

## [送審] 審查 MAU 箱體性能報告（依 EN 1886 分級）時，下列關於洩漏等級與熱橋因數的敘述何者正確？
level: 3
- [ ] 箱體洩漏等級 L3（≤ 1.32 L/s·m²）比 L1（≤ 0.15 L/s·m²）更氣密
- [x] L1 為最高氣密等級，熱橋因數（TB）數值越高代表熱橋越少、外殼越不易結露，且須註明為型式試驗或實機測試
- [ ] 熱橋因數（TB）越接近 0 代表保溫斷熱效果越好
- [ ] EN 1886 只規定面板厚度，不規範箱體洩漏率與撓度
> **正解 B**：EN 1886（2007 版分級）中 L1 ≤ 0.15 L/(s·m²)（於 −400 Pa）為最高氣密等級；熱橋因數 TB 越大（如 TB1 / TB2）代表內外溫差傳導橋接越少，潮濕機房外殼越不易結露；審查時須確認是 model box 型式試驗或現場實機測試。
> A 錯，L1 洩漏量遠小於 L3；C 錯，TB 越高熱橋越少；D 錯，EN 1886 涵蓋強度 D、洩漏 L、濾網旁通、熱傳透率 T 與熱橋 TB 五項分級。
> 出處：EN 1886；AHRI 1350。

## [施工] 施工安裝多台並聯 MAU 及其屋頂外氣進氣口時，下列哪一項配置與施工規定正確？
level: 1
- [ ] 將屋頂外氣進氣口緊貼地面並朝向冷卻水塔下風處，以利預冷外氣
- [x] 進氣口須遠離洗滌塔、發電機與冷卻水塔飄水下風處，並於並聯 MAU 出口設停機連鎖氣密風門防倒流
- [ ] 多台並聯 MAU 停機時不需關閉出口風門，可讓其他台氣流自然倒灌通風
- [ ] 外氣口不需設防雨百葉與初效濾網，直接由 HEPA 擋雨即可
> **正解 B**：外氣品質直接影響 AMC 化學濾網與 HEPA 壽命，進氣口必須遠離污染源與水塔飄水；多台並聯時停機台的出口氣密風門須與風機連鎖關閉，防止高壓風倒灌短路。
> A 錯，水塔飄水與排氣會嚴重污染外氣並打濕濾網；C 錯，不關風門會造成氣流短路與風機反轉；D 錯，防雨百葉與預濾是保護下游盤管與貴濾網的基本防線。
> 出處：ASHRAE Standard 62.1；無塵室 MAU 施工實務。

## [施工] 下圖為某 MAU 施工現場配管檢查圖（風機位於中央正壓送風，前段冷卻除濕盤管位於負壓吸入段 −600 Pa）。請問圖中哪一處施工缺失會直接導致凝水盤積水淹溢與空氣串流倒吸？
level: 3
```svg
<svg viewBox="0 0 560 250" role="img" aria-label="MAU 負壓段與正壓段存水彎排水施工檢查圖">
  <rect x="0" y="0" width="560" height="250" fill="var(--bg)"/>
  <rect x="35" y="40" width="160" height="70" rx="5" fill="var(--panel)" stroke="var(--cold)" stroke-width="2"/>
  <text x="115" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">冷卻段 (−600 Pa)</text>
  <text x="115" y="92" text-anchor="middle" font-size="12" fill="var(--mute)">負壓吸入段</text>
  <rect x="235" y="40" width="120" height="70" rx="5" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="295" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">風機段</text>
  <rect x="395" y="40" width="130" height="70" rx="5" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="460" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">正壓段 (+400 Pa)</text>
  <text x="460" y="92" text-anchor="middle" font-size="12" fill="var(--mute)">送風出口段</text>
  <path d="M115 110 V165 H460 V110" fill="none" stroke="var(--hot)" stroke-width="4"/>
  <path d="M295 165 V200" fill="none" stroke="var(--hot)" stroke-width="4"/>
  <text x="295" y="155" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">兩段共用同一條無水封排水總管</text>
  <rect x="275" y="200" width="40" height="22" fill="none" stroke="var(--mute)" stroke-width="1.6"/>
  <text x="295" y="238" text-anchor="middle" font-size="12" fill="var(--mute)">間接排水漏斗</text>
</svg>
```
- [ ] 冷卻段位於風機上游形成負壓
- [x] 不同壓力段（−600 Pa 與 +400 Pa）共用排水管且未設各自獨立足深存水彎
- [ ] 排水管末端採用間接排水漏斗
- [ ] 正壓段壓力維持在 +400 Pa
> **正解 B**：不同壓力的凝水盤若共用排水管且缺乏獨立足深存水彎，正壓段（+400 Pa）的空氣會順著排水管倒灌至負壓段（−600 Pa），將水封吸破並把凝水吹回盤內造成積水淹溢。每個凝水盤必須各自獨立設足深存水彎再接至間接排水漏斗。
> A、D 為 MAU 正常壓力分佈；C 為正確間接排水作法。
> 出處：ASHRAE Standard 62.1；原廠空調箱 IOM 通則。

## [施工] 關於 MAU 現場分段組立完成後的「箱體氣密測試」與「濾網安裝時機」，下列敘述何者正確？
level: 2
- [ ] 應先完成外殼保溫並裝上全部 HEPA 後，再做箱體氣密測試
- [x] 須於保溫前完成箱體氣密測試（Hold Point）；試車初期僅裝預濾／中效，待風管清潔完成後才裝化學濾網與 HEPA
- [ ] 穿箱管線與電線管只需用一般發泡劑填縫即可達到 L1 氣密
- [ ] 化學濾網不怕施工粉塵，可於土建裝修期間先行裝入箱內
> **正解 B**：箱體氣密測試必須在組立完成、保溫包覆前執行，才能用煙霧或偵漏找漏點補強；且化學濾網與 HEPA 極為昂貴，若在風管粉塵吹淨前安裝會迅速堵死或被裝修溶劑耗盡吸附壽命。
> A 錯，保溫後會遮蔽漏點，且氣密測試壓差可能損壞未清潔的 HEPA；C 錯，穿箱管線須用專用套管與無矽密封材；D 錯，裝修 VOC 會提早毒化化學濾網。
> 出處：EN 1886；ISO 14644-4；無塵室 MAU 施工實務。

## [試車] MAU 進行系統功能與安全連鎖測試（L4/L5）時，關於冬季防凍、停電與模式切換邏輯，下列何者正確？
level: 1
- [ ] 冬季模式下應讓預熱閥與冷卻閥同時開啟 50%，以確保出風溫度穩定
- [x] 低溫防凍開關動作時須連鎖停風機、關外氣風門並讓熱水閥失效全開（fail-safe）；預熱與冷卻閥嚴禁同時開啟
- [ ] 緊急停電時應讓電熱器繼續通電加熱以防凍
- [ ] 過渡季外氣露點接近設定值時，不需設定控制死區（deadband）
> **正解 B**：預熱與冷卻閥同時開代表冷熱抵消浪費能源；低溫防凍保護觸發時必須停風機、關外氣風門防冷風灌入、並將熱水閥全開防盤管凍裂，停電時電熱器須立即斷電連鎖。
> A 錯，冷熱不可同時開；C 錯，停電無風流時電熱器繼續通電會過熱起火；D 錯，無死區會造成冷卻與加熱頻繁交替震盪。
> 出處：ASHRAE Guideline 0；ASHRAE Handbook—HVAC Systems and Equipment。

## [試車] 無塵室 MAU 安裝末端 HEPA 高效濾網後，依 ISO 14644-3 規定及常見驗收規格，應完成下列哪一項測試與驗收？
level: 3
- [ ] 僅需用眼睛檢查濾網外觀無破損即可驗收
- [x] 上游注入氣膠、下游進行濾材與框架掃描測漏確認零洩漏，且穩態出口露點維持在設定值 ±0.5 K 內
- [ ] 僅需量測 HEPA 壓差是否大於 600 Pa 即可
- [ ] 拆下 HEPA 後於空箱狀態進行氣膠掃描
> **正解 B**：HEPA 安裝後必須依 ISO 14644-3 進行上游氣膠注入與下游逐片/框架掃描測漏（確認安裝密封無旁通洩漏），同時驗收出口露點穩態控制精度（常見 ±0.5 K）及氣密、TAB 報告。
> A 錯，肉眼無法檢出微米級針孔或框邊洩漏；C 錯，乾淨 HEPA 初壓損約 150–250 Pa，不應大於 600 Pa 終阻力；D 錯，測漏對象正是已安裝就位的 HEPA 濾材與密封框架。
> 出處：ISO 14644-3；無塵室 MAU 驗收標準實務。

## [維運] 維運人員每日巡檢發現 MAU 送風露點突然大幅飄高，但冰水供水溫度與 BMS 畫面上的冰水閥開度顯示均正常，應最先檢查哪一項？
level: 1
- [ ] 檢查無塵室人員是否穿著無塵衣
- [x] 比對露點感測器讀值是否飄移、檢查除濕盤管是否積氣或髒污、閥門實際開度是否與回授脫勾，或旁通風門漏風
- [ ] 檢查再熱盤管是否發生漏水
- [ ] 檢查預濾網是否過於乾淨
> **正解 B**：露點升高代表除濕冷卻不足或感測器誤報，應優先拿參考儀器比對露點計、現場目視確認控制閥連桿實際開度、檢查盤管高點排氣與鰭片積塵，以及外氣旁通是否漏風。
> A 錯，人員穿衣與 MAU 出口露點無關；C 錯，再熱盤管漏水不會直接解釋除濕盤管出口露點升高；D 錯，預濾乾淨不會導致露點升高。
> 出處：ASHRAE/ACCA Standard 180；MAU 維運故障排查實務。

## [維運] 關於 MAU 化學濾網與微粒濾網在維運管理上的判斷原則，下列敘述何者正確？
level: 1
- [ ] 微粒濾網壓差突然大幅下降代表濾網自動變乾淨，不需理會
- [x] 化學濾網壓差不會隨吸附飽和而上升，須依出口 AMC 濃度或腐蝕試片判斷更換；微粒濾網壓差異常低則代表破損或旁通
- [ ] 化學濾網與微粒濾網一樣，只要壓差達到初阻力 2 倍就一定飽和
- [ ] 更換並聯機組的 HEPA 時，須將全部 MAU 同時停機 24 小時
> **正解 B**：氣相化學濾網的壓差主要取決於風速而非吸附飽和度，必須靠出口 AMC 監測或腐蝕試片（如 ISA-71.04）判斷壽命；微粒濾網壓差異常偏低比過高更危險，代表濾材破損、脫落或框架旁通。
> A、C 錯；D 錯，並聯 MAU 應逐台停機更換濾網，確保其餘運轉台能維持無塵室正壓。
> 出處：ISO 10121；ISA-71.04；ASHRAE/ACCA Standard 180。

## [維運] 關於 MAU 定期保養與季節切換維運作業，下列哪些作法正確？（複選）
level: 3
- [x] 勤換成本較低的預濾以保護昂貴的中效、化學濾網與 HEPA，並兼顧風機電耗與濾網更換成本
- [x] 過渡季控制邏輯須設定死區（deadband）與遲滯，防止冷卻除濕與加熱加濕交替動作互相抵消
- [x] 水洗段每週須檢視水質（導電度）、補排水與凝水盤，每年清洗水槽、噴嘴與除霧器
- [ ] 備援 MAU 應長期封存完全不啟動，直到主力機故障才第一次試轉
- [x] 每年須校驗出口露點感測器、清洗盤管，並檢查檢修門墊片與箱體密封
> **正解 A、B、C、E**：逐級保護濾網、過渡季設控制死區、水洗段水質管理與年度盤管清洗／露點校正均為 MAU 維運核心。
> D 錯，備援 MAU 須定期輪替運轉，確保馬達、風門與控制系統隨時處於可正常投入狀態。
> 出處：ASHRAE/ACCA Standard 180；ASHRAE Handbook—HVAC Applications。
