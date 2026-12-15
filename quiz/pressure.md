---
title: 潔淨室壓差 · 滲漏計算 · 氣流控制
---

## [原理] 決定潔淨室能否維持正壓的「質量平衡」關係式為下列何者？
level: 1
- [ ] RCU 循環風量必須大於 MAU 外氣量
- [x] MAU 外氣補風量 ＝ 製程排氣量 ＋ 結構滲漏風量（＋正壓餘裕）
- [ ] FFU 總風量必須大於製程排氣量
- [ ] 回風量必須等於製程排氣量
> **正解 B**：決定潔淨室正壓的質量平衡取決於進出空間的淨外氣量，即 MAU 外氣補風量必須等於製程排氣量與門縫結構滲漏風量之和（含單層正壓餘裕）。
> A 錯：RCU 僅在室內循環，不影響進出空間的淨質量平衡；C 錯：FFU 同為內部循環風量，與室壓無直接加減關係；D 錯：回風量與製程排氣量無必然相等關係。
> 出處：ISO 14644-4；ASHRAE Handbook—HVAC Applications「Clean Spaces」。

## [原理] 下圖為某無塵室由外往內逐室級聯疊加的壓差梯度示意圖。已知室外／一般走道為 0 Pa 基準，相鄰每過一道門維持 +15 Pa 級間壓差，請問核心潔淨區（ISO 5/6）的目標設定壓差（圖中 `?` 處）與單道門承受壓差分別為何？
level: 2
```svg
<svg viewBox="0 0 640 200" role="img" aria-label="潔淨室壓差級聯疊加示意圖">
  <rect x="0" y="0" width="640" height="200" fill="var(--bg)"/>
  <rect x="20" y="45" width="120" height="90" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="2"/>
  <text x="80" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">一般走道</text>
  <text x="80" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="var(--mute)">0 Pa</text>

  <path d="M174 90 L146 90" stroke="var(--ok)" stroke-width="3"/>
  <text x="160" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">+15 Pa</text>
  <rect x="178" y="45" width="125" height="90" rx="8" fill="var(--panel)" stroke="var(--ok)" stroke-width="2"/>
  <text x="240" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">更衣氣閘室</text>
  <text x="240" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ok)">+15 Pa</text>

  <path d="M337 90 L309 90" stroke="var(--brand)" stroke-width="3"/>
  <text x="323" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">+15 Pa</text>
  <rect x="341" y="45" width="125" height="90" rx="8" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="403" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">製程區 ISO 7</text>
  <text x="403" y="106" text-anchor="middle" font-size="14" font-weight="700" fill="var(--brand)">+30 Pa</text>

  <path d="M500 90 L472 90" stroke="var(--cold)" stroke-width="3"/>
  <text x="486" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)">+15 Pa</text>
  <rect x="504" y="45" width="118" height="90" rx="8" fill="var(--panel)" stroke="var(--cold)" stroke-width="2.2"/>
  <text x="563" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">核心區 ISO 5/6</text>
  <text x="563" y="106" text-anchor="middle" font-size="15" font-weight="700" fill="var(--cold)">? Pa</text>

  <text x="320" y="172" text-anchor="middle" font-size="12" fill="var(--mute)">氣流方向：核心潔淨區 → 一般製程區 → 更衣氣閘室 → 一般走道</text>
</svg>
```
- [x] 核心區為 +45 Pa，且每道門僅承受 15 Pa 壓差
- [ ] 核心區為 +15 Pa，且每道門承受 45 Pa 壓差
- [ ] 核心區為 +60 Pa，且氣閘室門承受 30 Pa 壓差
- [ ] 核心區為 +30 Pa，且核心區門承受 30 Pa 壓差
> **正解 A**：級聯疊加法由外側 0 Pa 基準往內逐道門疊加 +15 Pa，經氣閘室（+15 Pa）、ISO 7 製程區（+30 Pa）到核心區（+45 Pa）。透過氣閘分級，雖然核心區對走道總壓差達 45 Pa，但每一道門兩側僅承受 15 Pa，好推門且不哨音。
> B 錯：數值與受力完全顛倒；C 錯：三道門各 +15 Pa 合計應為 +45 Pa 而非 +60 Pa；D 錯：未計入第三道門的 +15 Pa 疊加。
> 出處：ISO 14644-4；無塵室壓差級聯設計實務。

## [原理] 依孔口滲漏公式 Q = 3,600 × Cd × A × √(2·ΔP / ρ)，若 Cd = 0.65、門縫等效面積 A = 0.04 m²、壓差 ΔP = 15 Pa、空氣密度 ρ = 1.2 kg/m³，則滲漏風量約為多少 CMH？
level: 2
answer: 468 ± 10 CMH
> **正解**：將已知參數代入孔口滲漏公式：
> `Q = 3,600 × 0.65 × 0.04 × √(2 × 15 / 1.2) = 93.6 × √25 = 93.6 × 5 = 468 CMH`。
> 出處：ASHRAE Handbook—Fundamentals；孔口滲漏計算式。

## [原理] 依孔口流速公式 v = Cd × √(2·ΔP / ρ)，當流量係數 Cd = 0.65、空氣密度 ρ = 1.2 kg/m³ 且門兩側壓差維持 ΔP = 15 Pa 時，門縫外吹防逆流風速約為多少 m/s？
level: 2
answer: 3.25 ± 0.1 m/s
> **正解**：依孔口流速公式計算：
> `v = 0.65 × √(2 × 15 / 1.2) = 0.65 × √25 = 0.65 × 5 = 3.25 m/s`。此風速足以抵抗人員走動尾流（約 0.5–1.5 m/s）與感測器誤差，防止微粒倒灌。
> 出處：ISO 14644-4；ASHRAE Handbook—HVAC Applications「Clean Spaces」。

## [設計] 某潔淨室製程排氣總量為 12,000 CMH，門縫與結構滲漏風量為 1,800 CMH，內部 RCU 循環風量為 40,000 CMH，若不另加餘裕係數，所需 MAU 外氣補給量為多少 CMH？
level: 1
answer: 13800 ± 100 CMH
> **正解**：RCU 與 FFU 屬於室內閉迴路循環風量，不計入空間淨外氣質量平衡，因此：
> `Q_MAU = Q_exhaust + Q_leakage = 12,000 + 1,800 = 13,800 CMH`。
> 出處：ASHRAE Handbook—HVAC Applications「Clean Spaces」。

## [設計] 若某潔淨室的壓差從 10 Pa 提高至 22.5 Pa，假設門縫面積 A 與流態指數 n = 0.5 不變，則門縫滲漏風量會變為原來的幾倍？
level: 2
answer: 1.5 ± 0.05 倍
> **正解**：在孔口面積與流態指數 n = 0.5 不變下，滲漏風量與壓差平方根成正比：
> `Q2 / Q1 = √(ΔP2 / ΔP1) = √(22.5 / 10) = √2.25 = 1.5 倍`。
> 出處：ASHRAE Handbook—Fundamentals；孔口滲漏比例關係。

## [設計] 某氣閘室單扇門寬 1.2 m、高 2.1 m，當門全開瞬間為防止低潔淨區微粒逆流，設計通過門洞的氣流面風速需達 0.3 m/s，則瞬間需外吹的防逆流風量約為多少 CMH？
level: 2
answer: 2721.6 ± 30 CMH
> **正解**：先算門洞截面積 `A = 1.2 × 2.1 = 2.52 m²`，再乘以面風速與小時秒數換算：
> `Q = 2.52 × 0.3 × 3,600 = 2,721.6 CMH`。實務上靠氣閘室雙門互鎖或短時間補風追蹤撐住，不採常態溢補浪費冷量。
> 出處：ISO 14644-4；無塵室氣閘設計實務。

## [設計] 針對製程排氣量頻繁劇烈變動的無塵室，下圖決策樹顯示哪一種控制架構最適合需要「極快前饋補償（0.5–2 秒）」且兼具壓差微調的區域？
level: 3
```svg
<svg viewBox="0 0 640 240" role="img" aria-label="壓差控制架構選型決策樹">
  <rect x="0" y="0" width="640" height="240" fill="var(--bg)"/>
  <rect x="170" y="16" width="300" height="44" rx="8" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="320" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">製程排氣是否頻繁啟停或劇烈變動？</text>

  <line x1="230" y1="60" x2="155" y2="105" stroke="var(--line)" stroke-width="2"/>
  <text x="176" y="84" font-size="12" font-weight="700" fill="var(--ok)">是</text>
  <line x1="410" y1="60" x2="485" y2="105" stroke="var(--line)" stroke-width="2"/>
  <text x="458" y="84" font-size="12" font-weight="700" fill="var(--mute)">否</text>

  <rect x="40" y="105" width="230" height="42" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.8"/>
  <text x="155" y="131" text-anchor="middle" font-size="12" fill="var(--ink)">要求小於 1 秒且靜壓波動大？</text>

  <rect x="370" y="105" width="230" height="42" rx="8" fill="var(--panel)" stroke="var(--line)" stroke-width="1.8"/>
  <text x="485" y="131" text-anchor="middle" font-size="12" fill="var(--ink)">純靜態正壓且無製程排氣？</text>

  <line x1="95" y1="147" x2="75" y2="180" stroke="var(--line)" stroke-width="1.8"/>
  <line x1="215" y1="147" x2="235" y2="180" stroke="var(--line)" stroke-width="1.8"/>
  <rect x="15" y="180" width="120" height="44" rx="6" fill="var(--panel)" stroke="var(--cold)" stroke-width="1.8"/>
  <text x="75" y="207" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">架構甲</text>
  <rect x="175" y="180" width="120" height="44" rx="6" fill="var(--panel)" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="235" y="207" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">架構乙</text>

  <line x1="425" y1="147" x2="405" y2="180" stroke="var(--line)" stroke-width="1.8"/>
  <line x1="545" y1="147" x2="565" y2="180" stroke="var(--line)" stroke-width="1.8"/>
  <rect x="345" y="180" width="120" height="44" rx="6" fill="var(--panel)" stroke="var(--warn)" stroke-width="1.8"/>
  <text x="405" y="207" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">架構丙</text>
  <rect x="505" y="180" width="120" height="44" rx="6" fill="var(--panel)" stroke="var(--mute)" stroke-width="1.8"/>
  <text x="565" y="207" text-anchor="middle" font-size="13" font-weight="700" fill="var(--mute)">架構丁</text>
</svg>
```
- [ ] 架構甲：手動對開調節風門固定開度
- [x] 架構乙：排氣風量差追蹤（Flow Tracking / Offset）＋壓差微調
- [ ] 架構丙：僅靠室內溫度感測器連動 MAU 變頻
- [ ] 架構丁：純機械式餘壓閥取代所有電動風門
> **正解 B**：製程排氣頻繁劇烈變動時，純壓差 PID 反應不及容易震盪；決策樹左側分支中，要求小於 1 秒且靜壓波動大者可另選文氏管閥，一般高變動製程排氣區則採「排氣風量差前饋追蹤＋壓差微調」（架構乙），於 0.5–2 秒內補償風量。
> A 錯：手動固定開度無法因應排氣變動；C 錯：溫度感測器反應極慢且與壓差無關；D 錯：餘壓閥用於無排氣純正壓室防超壓，無法處理高變動負壓補償。
> 出處：ASHRAE Laboratory Design Guide；無塵室壓差控制實務。

## [送審] 審查全廠壓差控制系統送審文件時，若發現某區設計壓差為 15 Pa，但廠商選用的壓差傳送器量程為 0–500 Pa，應提出何種審查意見？
level: 1
- [ ] 予以核准，量程越大越能承受突波壓力
- [x] 退回要求改選 0–50 Pa 或 ±50 Pa 等級微壓差傳送器，以確保量測解析度與控制精度
- [ ] 要求廠商將該區設計壓差調高至 250 Pa 以配合量程
- [ ] 改以風速計取代壓差傳送器進行控制
> **正解 B**：設計壓差 15 Pa 在 0–500 Pa 量程中僅佔滿刻度的 3%，感測器自身精度誤差將嚴重放大，導致無法精準穩定控制，應退回要求改選 0–50 Pa 或 ±50 Pa 微壓差級距。
> A 錯：過大量程會犧牲低壓段解析度；C 錯：250 Pa 遠超單門推門極限（≤ 30–35 Pa）；D 錯：風速計無法直接量測跨門壓差。
> 出處：業主方無塵室空調送審審查實務。

## [送審] 送審審查各區「空間風量平衡表」時，若製程設備有待機與滿載兩種排氣工況，審查重點為何？
level: 2
- [ ] 只需檢核年平均排氣量即可
- [x] 須同時檢核「最大排氣」與「最小排氣」工況，確認 MAU 最低轉速與風門最小開度不致超壓
- [ ] 只需確認 FFU 總風量是否大於最大排氣量
- [ ] 不必審查平衡表，留待 L4 試車再調整
> **正解 B**：排氣變動時須做雙工況檢核：最大排氣時 MAU 不得欠風失壓；最小排氣時若 MAU 變頻最低轉速或風門最小開度下不去，會造成潔淨室超壓甚至頂起庫板天花。
> A 錯：平均值會掩蓋極端工況的欠壓或超壓風險；C 錯：FFU 循環風量不補外氣；D 錯：送審未核定即採購將導致設備選型錯誤。
> 出處：ISO 14644-4；業主方潔淨室送審審查實務。

## [送審] 業主審查潔淨室壓差控制系統送審文件時，下列哪些屬於必備審查與圖面核對項目？（複選）
level: 2
- [x] 全廠分區壓差梯度圖（標示潔淨度等級、設定 Pa 值與流向箭頭）
- [x] 含門縫、傳遞窗滲漏計算依據之空間風量平衡表
- [x] 標示避開直吹氣流的取壓點位置與中央穩壓參考管網（Reference Header）路徑
- [ ] 要求將所有壓差低警報延時設為 0 秒以即時發報
- [x] 氣閘室雙門互鎖邏輯與因果矩陣（含開門延時與排氣跳機連鎖）
> **正解 ABCE**：壓差送審必須備齊壓差梯度圖、含滲漏計算的風量平衡表、取壓點與穩壓參考管網圖面，以及氣閘互鎖與因果矩陣，才能避免各專業界面脫鉤。
> D 錯：開門警報延時若設為 0 秒，人員正常開關門即會頻繁觸發誤警報，送審應要求設定合理延時秒數。
> 出處：ISO 14644-4；業主方無塵室送審審查實務。

## [施工] 潔淨室施工現場常發生「MAU 風量已達設計值，但正壓卻始終建立不起來」，最常見的施工原因為何？
level: 1
- [ ] RCU 冰水盤管溫差太小
- [x] 庫板天花板上方管線穿牆孔未氣密密封，或門底自動升降氣密條未調校妥當
- [ ] HEPA 濾網過濾效率過高
- [ ] 壓差指針錶安裝在門外走廊
> **正解 B**：現場壓差建立不起約八成源自建築氣密施工不良，尤其天花板上方管線穿牆未設套管填實，或門底自動升降密封條（Drop Seal）懸空，會使等效洩漏面積 A 倍增。
> A 錯：盤管溫差影響顯熱冷卻能力，與空氣質量平衡無關；C 錯：HEPA 效率影響過濾能力而非建築滲漏；D 錯：錶頭位置不影響真實建築氣密。
> 出處：SMACNA 管路密封標準；無塵室庫板施工實務。

## [施工] 下圖為潔淨室壓差取壓面板的四個候選安裝位置（A～D）。請問哪一個安裝位置會導致感測器量測到「動壓」而非真實室壓，使讀值劇烈跳動？
level: 2
```svg
<svg viewBox="0 0 600 260" role="img" aria-label="潔淨室取壓面板安裝位置示意圖">
  <rect x="0" y="0" width="600" height="260" fill="var(--bg)"/>
  <rect x="30" y="30" width="540" height="200" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <rect x="120" y="30" width="120" height="20" fill="var(--cold)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="180" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)">HEPA 送風口</text>
  <path d="M150 55 V125 M180 55 V135 M210 55 V125" stroke="var(--cold)" stroke-width="2" stroke-dasharray="4 3"/>

  <rect x="460" y="150" width="90" height="80" fill="var(--bg)" stroke="var(--mute)" stroke-width="2"/>
  <text x="505" y="195" text-anchor="middle" font-size="12" fill="var(--mute)">氣密門</text>

  <circle cx="180" cy="105" r="14" fill="var(--hot)"/>
  <text x="180" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bg)">A</text>
  <text x="180" y="152" text-anchor="middle" font-size="12" fill="var(--hot)">風口正下方</text>

  <circle cx="330" cy="60" r="14" fill="var(--brand)"/>
  <text x="330" y="65" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bg)">B</text>
  <text x="330" y="88" text-anchor="middle" font-size="12" fill="var(--ink)">平滑天花板</text>

  <circle cx="390" cy="135" r="14" fill="var(--brand)"/>
  <text x="390" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bg)">C</text>
  <text x="390" y="163" text-anchor="middle" font-size="12" fill="var(--ink)">無風牆面處</text>

  <circle cx="90" cy="145" r="14" fill="var(--brand)"/>
  <text x="90" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="var(--bg)">D</text>
  <text x="90" y="173" text-anchor="middle" font-size="12" fill="var(--ink)">庫板平滑側牆</text>
</svg>
```
- [x] 位置 A（位於 HEPA 送風口直吹氣流正下方）
- [ ] 位置 B（位於遠離送風口的平滑天花板）
- [ ] 位置 C（位於避開門扇擺動的平滑牆面）
- [ ] 位置 D（位於無風干擾的庫板側牆）
> **正解 A**：取壓面板若正對 HEPA 送風口直吹氣流（位置 A），感測孔會直接承受氣流衝擊的「動壓」而非真實靜壓，導致 BMS 讀數劇烈跳動並引發 MAU 風門震盪。
> B、C、D 錯：三者皆位於遠離送回風口直吹與門扇氣流擾動之平滑天花或牆面，屬正確取壓點位置。
> 出處：ISO 14644-4；無塵室自控施工實務。

## [施工] 在啟動潔淨室 TAB 壓差平衡前，現場施工團隊應如何快速查核庫板接縫、穿牆套管與門底自動升降氣密條是否達標？
level: 2
- [ ] 將 MAU 調至最大頻率後聽有無漏水聲
- [x] 執行「暗室手電筒照光檢漏」查核縫隙，並以紙張夾持門底氣密條測試是否無法抽出
- [ ] 直接在門口釋放高壓氮氣測試牆板強度
- [ ] 拆除天花板 Blind Panel 檢查上方風管顏色
> **正解 B**：暗室以手電筒照射庫板拼縫與穿牆套管，能迅速找出未填實的漏光／漏風孔隙；以紙張夾持門底 Drop Seal 確認無法抽出，則可驗證門底確實觸地密封。
> A 錯：漏風無漏水聲，且未封縫前硬開 MAU 無法定位小縫隙；C 錯：高壓氮氣不適用於大面積庫板檢漏且有安全風險；D 錯：拆除 Blind Panel 會破壞氣密完整性。
> 出處：無塵室庫板與氣密施工實務。

# 題組：某無塵室壓差試車與平衡驗證
某新建半導體無塵室進入 L4 測試試車階段，設計目標為製程區相對走道維持 +15 Pa 正壓，現場配備 MAU、製程排氣系統、氣閘互鎖門與微壓差傳送器。請依序回答以下 3 題：

## [試車] 啟動此無塵室壓差 PID 閉迴路平衡調校之前，必須先完成哪些前置條件（Pre-start）？（複選）
level: 2
- [x] 完成庫板、穿牆封堵與門底氣密條檢查，並關閉所有門扇
- [x] 完成 MAU 與製程排氣總風量的初步 TAB 風量平衡
- [x] 將所有微壓差傳送器與現場指針錶（High/Low 短接或通大氣）進行零點歸零校正
- [x] 確認氣閘室雙門互鎖（Interlock）功能正常
- [ ] 先將壓差 PID 積分時間調至最短以加速反應
> **正解 ABCD**：試車前若未完成建築氣密、MAU／排氣基礎 TAB 平衡、儀表零點歸零與氣閘互鎖確認，後續壓差調校會因基礎風量變動或零點偏移而全盤失準。
> E 錯：積分時間過短會加劇控制迴路震盪（Hunting），且未完成風量 TAB 前嚴禁強調壓差 PID。
> 出處：ISO 14644-3；ASHRAE Guideline 0。

## [試車] 執行 ISO 14644-3 潔淨室氣流方向測試（Airflow Direction / Smoke Test）時，門縫上、中、下三個位置與傳遞窗的標準驗收基準為何？
level: 1
- [ ] 只要門縫上方呈正向外吹，底部可允許輕微雙向擺盪
- [x] 所有邊界門縫（上、中、下）與傳遞窗釋放無塵煙霧時，必須 100% 穩定由高潔淨區吹向低潔淨區且無逆流渦流
- [ ] 打開所有氣閘門 1 小時後量測微粒數不增加即可
- [ ] 只需檢查走廊指針錶讀值大於 0 Pa 即可取代煙霧測試
> **正解 B**：煙霧視覺化測試是驗證邊界氣流單向流動的標準方法，要求門縫上、中、下及傳遞窗開口 100% 穩定外吹，不得有雙向擺盪或逆流渦流。
> A 錯：門底最易因熱對流或門封不佳發生逆流，不可放寬；C 錯：開門 1 小時違背氣閘操作原則；D 錯：靜壓讀值無法代替局部開口的流向與渦流驗證。
> 出處：ISO 14644-3（Test B4, B5）；NEBB Cleanroom Performance Testing。

## [試車] 若現場氣閘室門寬 1.0 m、高 2.0 m，測試開門 12 秒期間需暫時提供 0.25 m/s 的門洞防逆流面風速；隨後關門執行恢復測試。請問開門瞬間所需防逆流風量為多少 CMH？且實務上關門後壓差通常須於幾秒內恢復穩定？
level: 3
answer: 1800 ± 50 CMH
> **正解**：門洞面積 `A = 1.0 × 2.0 = 2.0 m²`，瞬間防逆流風量 `Q = 2.0 × 0.25 × 3,600 = 1,800 CMH`。實務上關門後壓差通常要求於 15–30 秒內恢復至設定值並維持穩定無震盪。
> 出處：ISO 14644-3；無塵室動態壓差測試實務。

# /題組

## [維運] 下圖為某潔淨室 BMS 連續記錄的三種壓差異常趨勢曲線（甲、乙、丙）。請問「曲線乙（呈現週期性震盪 Hunting）」最可能的現場成因為何？
level: 3
```svg
<svg viewBox="0 0 600 250" role="img" aria-label="潔淨室壓差異常趨勢曲線圖">
  <rect x="0" y="0" width="600" height="250" fill="var(--bg)"/>
  <path d="M60 30 V200 H560" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <line x1="60" y1="115" x2="560" y2="115" stroke="var(--mute)" stroke-width="1.2" stroke-dasharray="4 4"/>
  <text x="52" y="119" text-anchor="end" font-size="12" fill="var(--mute)">15 Pa</text>
  <text x="52" y="200" text-anchor="end" font-size="12" fill="var(--mute)">0 Pa</text>
  <text x="310" y="232" text-anchor="middle" font-size="13" fill="var(--ink)">時間</text>
  <text x="22" y="115" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 22 115)">室壓 (Pa)</text>

  <path d="M70 115 Q250 122 540 168" fill="none" stroke="var(--warn)" stroke-width="2.5"/>
  <text x="545" y="172" font-size="13" font-weight="700" fill="var(--warn)">甲</text>

  <path d="M70 115 L100 85 L130 145 L160 82 L190 148 L220 84 L250 146 L280 83 L310 147 L340 85 L370 145" fill="none" stroke="var(--hot)" stroke-width="2.2"/>
  <text x="385" y="140" font-size="13" font-weight="700" fill="var(--hot)">乙</text>

  <path d="M70 115 H220 L235 65 H540" fill="none" stroke="var(--cold)" stroke-width="2.5"/>
  <text x="545" y="69" font-size="13" font-weight="700" fill="var(--cold)">丙</text>
</svg>
```
- [ ] 門封條逐月磨損或庫板打膠輕微龜裂
- [x] PID 積分時間過短、風門連桿間隙過大，或與相鄰迴路搶風
- [ ] 製程排氣風門誤關或 Scrubber 阻塞導致排氣量驟降
- [ ] 夜間歲修時將 MAU 依照 Setback 計畫微幅降載
> **正解 B**：曲線乙呈現規律性的週期震盪（Hunting），典型原因是壓差 PID 參數過敏（積分時間過短）、風門執行器連桿間隙過大（Deadband）或相鄰控制迴路互搶風量。
> A 錯：門封條磨損或打膠龜裂對應緩慢逐月下降的曲線甲；C 錯：排氣風門誤關或阻塞會使室壓突然升高，對應曲線丙；D 錯：Setback 降載應平滑降至低一點的正壓平台（≥ 5–10 Pa），不會劇烈震盪。
> 出處：ASHRAE/ACCA Standard 180；無塵室維運排查實務。

## [維運] 現場壓差突然出現劇烈震盪不穩時，維運人員如何第一時間區分是「PID 參數／執行器連桿問題」，還是「取壓口受風或環境干擾」？
level: 3
- [ ] 直接關閉該區所有製程排氣觀察 1 小時
- [x] 將控制風門切換為「手動固定開度」，若壓差隨即平穩則屬 PID 或連桿問題；若仍劇烈跳動則屬取壓口受風干擾
- [ ] 立即重新執行全廠 ISO 14644 微粒計數測試
- [ ] 把現場微壓差錶拆下改裝在室外牆面
> **正解 B**：切換為手動固定開度可切斷 PID 閉迴路與執行器動作：若壓差立刻穩定，代表風量本身沒問題，根因在 PID 參數過敏或連桿鬆動；若固定開度後讀數依然亂跳，則為取壓口受氣流直吹或引壓管漏氣干擾。
> A 錯：關閉製程排氣會影響生產且無法分離控制迴路問題；C 錯：微粒測試反應慢且無法定位控制異常；D 錯：參考點不可隨意改接室外。
> 出處：無塵室廠務維運實務。

## [維運] 日常維運中，若潔淨室非生產時段（如夜間或歲修）需執行節能降載（Setback），關於 MAU 與壓差的正確做法為？
level: 1
- [ ] 將 MAU 與 RCU 全部關機以達最大節電
- [x] 不可完全關停 MAU，須隨排氣減量同步調降風量並維持潔淨室最低正壓（例如 ≥ 5–10 Pa），防止污染倒灌
- [ ] 只關閉製程排氣並讓 MAU 100% 全速運轉
- [ ] 打開所有氣閘室大門以自然通風降載
> **正解 B**：非生產時段雖可隨製程排氣減量而調降 MAU 頻率節能，但絕不可完全關停 MAU；一旦失去正壓（須保持 ≥ 5–10 Pa），室外未過濾空氣與微粒會倒灌，復機時將耗費極長時間重新清淨。
> A 錯：全停會導致失壓倒灌；C 錯：MAU 全速運轉無排氣會造成超壓爆板與浪費電；D 錯：開大門會徹底破壞潔淨區邊界。
> 出處：ISO 14644-2；無塵室廠務維運實務。

## [設計] 依 ASHRAE 62.1 換氣率法，某 200 m²、30 人的無塵室控制室（無排氣），以辦公類 Rp = 2.5 L/s·人、Ra = 0.3 L/s·m² 計算，人員新風量約為多少 CMH？
level: 2
answer: 486 ± 5 CMH
> **正解 486 CMH**：Vbz = 2.5 × 30 + 0.3 × 200 = 75 + 60 = 135 L/s = 135 × 3.6 = 486 CMH。
> 本例無排氣、門縫滲漏約 400 CMH，人員新風較大，MAU 由人員新風主導。62.1 沒有無塵室類別，實際依業主規範。
> 出處：ASHRAE Standard 62.1 換氣率法（辦公類示範值）。

## [設計] 某製程區排氣＋門縫滲漏＋裕度需要 15,000 CMH 外氣，人員新風計算為 630 CMH。MAU 設計外氣量應取多少？
level: 1
- [ ] 15,630 CMH（兩者相加）
- [x] 15,000 CMH（取兩者大值）
- [ ] 630 CMH（人員優先）
- [ ] 15,000 × 1.1 + 630 CMH
> **正解 B**：補排氣的本來就是新鮮外氣，人員已在呼吸它，不必再疊加；Q_MAU = max(排氣 + 滲漏 + 裕度, 人員新風)。D 重複套用裕度。
> 出處：ASHRAE Standard 62.1；本站壓差控制章設計頁。

## [設計] 計算題：雙開氣密門含中縫的縫隙周長 10.4 m、平均縫寬 2.5 mm，在 15 Pa 壓差下的漏風量約為多少 CMH？（Q ≈ 3,020 × A × √ΔP）
level: 2
answer: 304 ± 8 CMH
> **正解約 304 CMH**：A = 10.4 × 0.0025 = 0.026 m²；Q = 3,020 × 0.026 × √15 = 3,020 × 0.026 × 3.873 ≈ 304 CMH。
> 縫寬 3 mm 約 365 CMH、4 mm 約 487 CMH，所以雙開門快速值寫 300–500 CMH/扇；縫寬是最敏感的參數。
> 出處：本站壓差控制章設計頁算例。

## [原理] 某潔淨室縫隙總面積 0.04 m²，淨進風 468 CMH 時壓差 15 Pa（Q ≈ 3,020 × A × √ΔP）。若製程排氣多開 200 CMH、MAU 未調整，壓差約變為多少？
level: 2
- [ ] 8.6 Pa（照風量比例減少）
- [x] 4.9 Pa
- [ ] 15 Pa（壓差由設定值決定，不會變）
- [ ] 21.4 Pa
> **正解 B**：淨進風剩 468 − 200 ＝ 268 CMH，ΔP ＝（268 ÷（3,020 × 0.04））² ≈（268 ÷ 120.8）² ≈ 4.9 Pa。壓差和淨風量是平方關係，不是線性（A 錯）。
> 壓差是淨風量從縫隙擠出去所逼出來的，沒有控制器補償時一定會變（C 錯）；排氣增加只會讓壓差下降（D 錯）。
> 出處：孔口流量公式（ASHRAE Handbook—Fundamentals, Airflow Around Buildings / Duct Design）；ISO 14644-4 壓差級距。

