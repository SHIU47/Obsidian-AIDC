---
title: CRAH / CRAC · 高顯熱 · 機房空調
---

## [原理] CRAH（冰水式）與 CRAC（直膨式）在核心熱交換原理與系統架構上的主要差異為何？
level: 1
- [ ] CRAH 使用冷媒壓縮機與蒸發器，CRAC 使用中央冰水盤管
- [x] CRAH 以中央冰水盤管冷卻空氣，CRAC 則自帶壓縮機與直膨冷媒蒸發器
- [ ] CRAH 只能上吹送風，CRAC 只能下吹送風搭配高架地板
- [ ] CRAH 無法搭配通道封閉系統使用，僅適用於開放式機房
> **正解 B**：CRAH（Computer Room Air Handler）內部僅含冰水盤管、比例控制閥與 EC 風扇，冷量來自外部中央冰水主機；CRAC（Computer Room Air Conditioner）則內含壓縮機與冷媒迴路，需搭配室外冷凝器或乾式冷卻器排熱。
> A 將兩者核心元件說反；C 錯誤，兩者皆有下吹、上吹或前吹型式；D 錯誤，大型資料中心主流正是 CRAH 搭配冷熱通道封閉以降低 PUE。
> 出處：ASHRAE Handbook—HVAC Applications「Data Centers and Telecommunication Facilities」。

## [原理] 資料中心 IT 機櫃產生的熱負荷特性為極高顯熱比（SHF ≈ 1.0），若 CRAH 冰水供水溫度低於機房露點會發生什麼事？
level: 1
- [ ] 顯熱冷卻能力自動增加，且風扇運轉更省電
- [x] 盤管表面結露除濕，部分冷量被潛熱消耗且導致機房濕度下降
- [ ] 空氣在通過盤管時會自動進行等焓加濕
- [ ] 盤管表面溫度會高於回風乾球溫度，使送風溫度上升
> **正解 B**：IT 設備幾乎只產生顯熱（SHF ≈ 0.95–1.0）。當盤管表面溫度低於機房露點時，空氣中的水氣會在盤管凝結除濕，不僅吃掉 15–20% 的顯熱冷卻能力，還會拉低機房濕度，迫使加濕器額外耗電補水。
> A 錯在結露會減少可用顯熱冷量；C 錯在結露是減濕而非等焓加濕；D 錯在低溫冰水會拉低而非拉高盤管表面溫度。
> 出處：ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》。

## [原理] 某資料中心機房 IT 顯熱負載 250 kW，CRAH 送風 22 °C、回風 34 °C（ΔT = 12 K），以海平面標準空氣常數 1.21 kW/(m³/s·K) 計算，所需總送風量約為多少 CMH？
level: 1
answer: 61983 ± 500 CMH
> **正解**：依空氣顯熱公式 $V = Q / (1.21 \times \Delta T)$，代入 $Q = 250\text{ kW}$、$\Delta T = 34 - 22 = 12\text{ K}$，得 $V = 250 / (1.21 \times 12) \approx 17.218\text{ m}^3/\text{s}$。換算為小時風量 $17.218 \times 3,600 \approx 61,983\text{ CMH}$。
> 注意高溫或高海拔案場應再依實際空氣密度修正。
> 出處：ASHRAE Handbook—Fundamentals；CRAH 空氣側顯熱計算通則。

## [原理] 下圖為某固定 IT 負載下，CRAH 送回風溫差 ΔT 與「相對風扇功耗（以 ΔT = 12 K 為 100%）」之關係曲線。當機房冷熱混風造成 ΔT 從 12 K 降至 8 K 時，僅依相似定律（$P \propto Q^3$，未計靜壓變化）估算，總風扇功耗約變為原本的多少倍？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="CRAH 送回風溫差與相對風扇功耗曲線圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <line x1="70" y1="30" x2="70" y2="245" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="70" y1="245" x2="520" y2="245" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="70" y1="191" x2="520" y2="191" stroke="var(--line)" stroke-dasharray="4 4"/>
  <line x1="70" y1="138" x2="520" y2="138" stroke="var(--line)" stroke-dasharray="4 4"/>
  <line x1="70" y1="84" x2="520" y2="84" stroke="var(--line)" stroke-dasharray="4 4"/>
  <line x1="70" y1="30" x2="520" y2="30" stroke="var(--line)" stroke-dasharray="4 4"/>
  <path d="M98 42 Q145 145 250 218 T500 239" fill="none" stroke="var(--hot)" stroke-width="2.6"/>
  <circle cx="250" cy="218" r="5.5" fill="var(--brand)"/>
  <text x="260" y="210" font-size="12" font-weight="700" fill="var(--brand)">基準點 ΔT=12K (100%)</text>
  <line x1="160" y1="245" x2="160" y2="154" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="5 3"/>
  <circle cx="160" cy="154" r="5.5" fill="var(--warn)"/>
  <text x="170" y="148" font-size="12" font-weight="700" fill="var(--warn)">混風後 ΔT=8K</text>
  <text x="62" y="249" text-anchor="end" font-size="12" fill="var(--mute)">0%</text>
  <text x="62" y="195" text-anchor="end" font-size="12" fill="var(--mute)">200%</text>
  <text x="62" y="142" text-anchor="end" font-size="12" fill="var(--mute)">400%</text>
  <text x="62" y="88" text-anchor="end" font-size="12" fill="var(--mute)">600%</text>
  <text x="62" y="34" text-anchor="end" font-size="12" fill="var(--mute)">800%</text>
  <text x="160" y="264" text-anchor="middle" font-size="12" fill="var(--mute)">8</text>
  <text x="250" y="264" text-anchor="middle" font-size="12" fill="var(--mute)">12</text>
  <text x="340" y="264" text-anchor="middle" font-size="12" fill="var(--mute)">16</text>
  <text x="430" y="264" text-anchor="middle" font-size="12" fill="var(--mute)">20</text>
  <text x="295" y="286" text-anchor="middle" font-size="13" fill="var(--ink)">送回風溫差 ΔT (K)</text>
  <text x="20" y="138" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 20 138)">相對風扇功耗 (%)</text>
</svg>
```
answer: 3.38 ± 0.05 倍
> **正解**：在固定顯熱負載下，所需風量與溫差成反比（$Q \propto 1/\Delta T$）。當 $\Delta T$ 從 $12\text{ K}$ 降至 $8\text{ K}$ 時，風量變為 $12 / 8 = 1.5$ 倍；依風扇相似定律 $P \propto Q^3$，風扇功耗理論上變為 $(12/8)^3 = 1.5^3 = 3.375 \approx 3.38$ 倍（即 338%）。
> 這說明機房冷熱混風（旁通）會使風扇耗電呈三次方急劇暴增。
> 出處：風機相似定律；ASHRAE TC 9.9 氣流管理實務。

## [設計] 承接 250 kW 顯熱負載（高溫乾盤管無潛熱），若 CRAH 冰水供水 12 °C、回水 18 °C（$\Delta T_w = 6\text{ K}$），以水側熱量常數 1.163 kW/(m³/h·K) 計算，所需總冰水流量約為多少 m³/h？
level: 2
answer: 35.8 ± 0.5 m³/h
> **正解**：依水側熱量公式 $V_w = Q / (1.163 \times \Delta T_w)$，代入 $Q = 250\text{ kW}$、$\Delta T_w = 18 - 12 = 6\text{ K}$，得 $V_w = 250 / (1.163 \times 6) \approx 35.83\text{ m}^3/\text{h}$（約 35.8 m³/h）。
> 若使用 I-P 單位，對應公式為 $\text{gpm} = \text{Btu/h} / (500 \times \Delta T [^\circ\text{F}])$。
> 出處：ASHRAE Handbook—Fundamentals；水側熱量平衡通則。

## [設計] 某機房配置 5 台相同 EC 風扇 CRAH（設計 4 用 1 備）。若在相同總風量下改為 5 台同時均勻降速並聯運轉（每台風量為原單台之 4/5 = 80%），僅依風扇相似定律（$P \propto Q^3$，未計靜壓變化）估算，總風扇功耗約可節省多少 %？
level: 2
answer: 36 ± 1 %
> **正解**：4 台全速運轉時設單台功耗為 $P_0$，總功耗為 $4 P_0$。改為 5 台均勻分擔相同總風量時，每台轉速比為 $4/5 = 0.8$，單台功耗變為 $0.8^3 P_0 = 0.512 P_0$；5 台總功耗為 $5 \times 0.512 P_0 = 2.56 P_0$。總功耗比為 $2.56 / 4 = 0.64$，故共節省 $1 - 0.64 = 36\%$。
> 因此 N+1 機組平時應全部開啟低速並聯運轉，而非停掉備援機。
> 出處：風機相似定律；CRAH 節能設計通則。

## [設計] 採用冷熱通道封閉的機房，CRAH 最建議的控制架構為何？
level: 2
- [ ] 水閥控制回風溫度、風扇維持 100% 定速運轉
- [x] 水閥控制送風溫度（或最熱機櫃進風）、EC 風扇追隨地板下靜壓或通道壓差
- [ ] 水閥固定全開、EC 風扇轉速直接追蹤回風溫度
- [ ] 水閥與風扇轉速皆只依室外濕球溫度進行開迴路控制
> **正解 B**：通道封閉後，送風溫度直接決定 IT 進風溫度，應由冰水比例閥控制穩定送風溫度；而總風量必須隨 IT 伺服器風扇需求動態調整，故由地板下靜壓或冷熱通道壓差控制 EC 風扇轉速。
> A 與 C 錯在封閉後回風溫度由 IT ΔT 決定，無法反映冷側風量需求；D 錯在室外濕球與機房內顯熱及風量無直接即時對應。
> 出處：ASHRAE Datacom Series《Best Practices for Datacom Facility Energy Efficiency》。

## [設計] 關於高架地板下吹式 CRAH 的機房配置與防漏水設計，下列哪些做法正確？（複選）
level: 3
- [x] 高架地板淨高建議預留至少 600–900 mm，且風箱下方不可堆滿主管路或電纜橋架
- [x] 機組下方應設集水盤與線型漏水偵測器，並於冰水支管加裝電動隔離閥連動關閉
- [ ] 為簡化配管，冰水管路應直接跨越 IT 機櫃正上方進入 CRAH
- [x] 相鄰多台 CRAH 應以群控通訊互連，統一控制送風溫度與壓差以防互搶打架
- [ ] 雙電源切換（ATS）完成後，EC 風扇應鎖定停機等待人員手動復歸
> **正解 A、B、D**：高架地板須有足夠淨高與淨空以維持均勻靜壓；集水盤、漏水偵測與電動隔離閥連鎖可防止漏水危及地板下電力匯流排；群控通訊可防止鄰機一台製冷、一台加熱加濕之互搶。
> C 錯誤，冰水管嚴禁跨越 IT 機櫃上方；E 錯誤，雙電源切換後風扇與控制器應能在安全時間內自動重啟，避免機房斷風過久。
> 出處：ASHRAE TC 9.9；資料中心機房空調配置實務。

## [送審] 審查 CRAH 送審選型報告時，若廠商僅列出「總冷量（Total Capacity）」且條件為 7 °C 冰水，業主方最應提出什麼審查意見？
level: 2
- [ ] 只要型錄總冷量大於 IT 顯熱負載即可予以核可
- [x] 要求補充扣除風扇發熱後之「淨顯熱冷量（Net Sensible Capacity）」，並以案場高溫冰水及回風條件重新計算
- [ ] 改以冷房能力（RT）直接乘以 1.5 倍估算顯熱能力即可
- [ ] 要求廠商將冰水盤管改為蒸汽再熱盤管
> **正解 B**：7 °C 冰水搭配標準回風條件之「總冷量」常包含 15–20% 的潛熱除濕量，且抽風式風扇發熱會加在送風氣流上；業主審查必須核對案場條件下扣除風扇熱後的「淨顯熱冷量」是否滿足 IT 負載。
> A 忽略潛熱與風扇熱會導致現場冷量不足；C 無工程依據；D 反而增加無謂加熱能耗。
> 出處：ASHRAE Standard 127；業主方機電送審審查實務。

## [送審] 審查下吹式 CRAH 送審圖面與選型計算時，為何必須確認「髒污濾網壓損（Dirty filter allowance）」？
level: 2
- [ ] 髒污濾網會直接讓冰水進水溫度大幅升高
- [x] 若僅以潔淨濾網初阻選型，濾網微髒後機外靜壓不足，將導致風量下降
- [ ] 髒污濾網會造成冰水主機壓縮機油壓差不足
- [ ] 髒污濾網可以取代高架地板四周的氣密封堵
> **正解 B**：機房空調需 24 小時連續運轉，風扇選型全壓必須涵蓋規格書規定之濾網設計終壓損（或半阻塞壓損），同時確認乾淨初阻時不致過電流，才不會在更換濾網前就發生風量不足。
> A、C 與空氣側濾網壓損無關；D 錯誤，氣密封堵仍須另行施作。
> 出處：業主方機電送審審查實務；CRAH 選型規範。

## [送審] 審查 CRAH/CRAC 送審文件與界面圖說時，下列哪些屬於業主方空調審查應退回或要求補正的常見缺漏？（複選）
level: 3
- [x] 僅加總全數安裝台數（含備援機）核算總風量，未驗證扣除 1 台故障後仍滿足 100% 負載
- [x] 高溫乾盤管設計條件下，選型報告仍出現顯著潛熱冷量且未說明盤管防結露檢核
- [x] 控制說明未明確納入集水盤漏水偵測觸發後自動關閉該台冰水電動隔離閥之連鎖
- [ ] 送審文件已附上 EC 風扇總諧波失真（THD）資料並註明請電氣專業另行審查
> **正解 A、B、C**：N+1 系統必須檢核扣除 1 台故障後之 N 台運轉能力；高溫乾盤管之潛熱應為 0（或極微）；漏水偵測必須連鎖關閉冰水電動隔離閥。
> D 為正確的送審與跨專業審查分工做法（電氣 THD 確實應交由電氣專業另行審查），不應以此退件。
> 出處：業主方機電送審審查實務。

## [施工] 關於下吹式 CRAH 施工時的機組底座與氣密封堵，下列敘述何者正確？
level: 1
- [ ] 可直接將 CRAH 機組放置在一般高架地板面板上以利日後移動
- [x] 機組必須坐落在錨固於結構樓板的獨立鋼構底座（Floor stand），且底座周邊與線纜開孔須做氣密封堵
- [ ] 高架地板下線纜開孔應保留越大越好，以增加機房對流換氣
- [ ] 冰水管路總管沖洗時，應打開 CRAH 隔離閥讓水流一併沖洗盤管
> **正解 B**：CRAH 機組重達數百至上千公斤，必須坐落於錨固結構樓板的獨立底座；底座周邊、牆邊與線纜開孔須以毛刷或擋板氣密封堵，防止冷風旁通。
> A 會壓垮高架地板；C 會造成嚴重靜壓漏風（Bypass）；D 會使焊渣堵死細銅管盤管。
> 出處：原廠安裝操作維護手冊（IOM）通則；資料中心施工品質管理實務。

## [施工] 下圖為下吹式 CRAH 高架地板送風剖面示意圖，施工安裝地板下靜壓感測管（DP sensor）時，取樣點應設於圖中哪一位置最為適當？
level: 2
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="下吹式 CRAH 地板下靜壓感測管取樣位置示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="30" y="35" width="110" height="145" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="85" y="105" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">CRAH</text>
  <text x="85" y="125" text-anchor="middle" font-size="12" fill="var(--mute)">下吹式機組</text>
  <line x1="20" y1="180" x2="540" y2="180" stroke="var(--ink)" stroke-width="2.4" stroke-dasharray="10 4"/>
  <line x1="20" y1="250" x2="540" y2="250" stroke="var(--ink)" stroke-width="2"/>
  <text x="530" y="242" text-anchor="end" font-size="12" fill="var(--mute)">結構樓板</text>
  <text x="530" y="172" text-anchor="end" font-size="12" fill="var(--mute)">高架地板</text>
  <rect x="260" y="55" width="75" height="125" fill="var(--cold)" fill-opacity="0.12" stroke="var(--cold)" stroke-width="1.5"/>
  <text x="297" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)">機櫃 A</text>
  <rect x="405" y="55" width="75" height="125" fill="var(--hot)" fill-opacity="0.12" stroke="var(--hot)" stroke-width="1.5"/>
  <text x="442" y="115" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">機櫃 B</text>
  <text x="370" y="145" text-anchor="middle" font-size="12" fill="var(--cold)">冷通道</text>
  <path d="M85 180 V225 H220" fill="none" stroke="var(--cold)" stroke-width="2.5"/>
  <path d="M368 180 V140" fill="none" stroke="var(--cold)" stroke-width="2" stroke-dasharray="4 3"/>
  <circle cx="85" cy="195" r="7" fill="var(--brand)"/>
  <text x="98" y="200" font-size="13" font-weight="700" fill="var(--ink)">A</text>
  <circle cx="368" cy="218" r="7" fill="var(--brand)"/>
  <text x="380" y="223" font-size="13" font-weight="700" fill="var(--ink)">B</text>
  <circle cx="485" cy="40" r="7" fill="var(--brand)"/>
  <text x="498" y="45" font-size="13" font-weight="700" fill="var(--ink)">C</text>
  <circle cx="85" cy="25" r="7" fill="var(--brand)"/>
  <text x="98" y="30" font-size="13" font-weight="700" fill="var(--ink)">D</text>
</svg>
```
- [ ] 位置 A（CRAH 風扇出風口正下方）
- [x] 位置 B（冷通道高架地板下中間位置，並加裝靜壓頭）
- [ ] 位置 C（熱通道上方天花板處）
- [ ] 位置 D（CRAH 頂部回風口正上方）
> **正解 B**：高架地板靜壓感測管應拉至代表性冷通道地板下中間位置（B 點），並加裝靜壓頭以避開動壓干擾，量測供給機櫃的真實靜壓。
> A 點位於出風口正下方，局部動壓與亂流極大，會使 EC 風扇轉速劇烈震盪；C 與 D 位於回風側，無法量測地板下送風靜壓。
> 出處：資料中心施工品質管理實務；CRAH 控制安裝通則。

## [施工] 關於 CRAH 冰水管沖洗與分體式 CRAC 冷媒管焊接的施工規範，下列何者正確？
level: 2
- [ ] CRAH 應全開隔離閥參與總管沖洗，CRAC 焊接後直接抽真空不需充氮
- [x] CRAH 盤管應關閉隔離閥走臨時旁通沖洗，CRAC 冷媒管焊接時須全程通入微正壓氮氣防氧化皮
- [ ] CRAH 應先充水保溫再焊接，CRAC 冷媒管應先灌入冷媒再進行保壓
- [ ] 兩者集水盤排水管只要接通排水溝即可，不需依正負壓設計存水彎水封高度
> **正解 B**：CRAH 盤管銅管細且易堵塞，總管沖洗時必須關閥走旁通並清洗 Y 型過濾器後才通水；CRAC 現場冷媒管焊接若未充氮氣，管內會產生氧化銅皮堵塞膨脹閥與壓縮機濾網。
> A 與 C 皆會造成設備損壞或堵塞；D 錯誤，集水盤位於負壓或正壓段時，未設足夠水封的存水彎會造成空氣倒吸積水或噴霧溢流。
> 出處：原廠安裝操作維護手冊（IOM）通則；ASHRAE Handbook—HVAC Systems and Equipment。

## [試車] CRAH 單機試車與系統功能測試（L4）中，觸發「機組集水盤 / 地板下漏水偵測警報」時，應驗證哪一項安全連鎖動作？
level: 2
- [ ] 風扇立即升速至 100% 將積水吹乾
- [x] 發出警報並自動停機，同時連鎖關閉該台 CRAH 的冰水電動隔離閥
- [ ] 自動開啟電極加濕器進行緊急排水
- [ ] 立即切斷全機房 IT 機櫃總電源
> **正解 B**：漏水偵測觸發時，除向 BMS 發出警報並停機外，必須自動關閉該台 CRAH 支管的冰水電動隔離閥以切斷水源，避免高架地板下大量積水危及電力匯流排與 IT 設備。
> A 會把水霧吹入機房；C 加濕器排水無法阻斷冰水漏水；D 會造成資料中心不當斷電。
> 出處：ASHRAE Guideline 0 / 1.1；資料中心 Commissioning 測試程序。

# 題組：某資料中心 CRAH 系統 L5 整合測試（IST）
某資料中心採高架地板下吹式 CRAH（設計 4 用 1 備，N+1 配置），於 L5 階段使用電熱假負載箱（Load bank）進行滿載與故障切換整合測試。

## [試車] 假負載滿載穩態運轉時，量測單台 CRAH 實測風量為 48,000 CMH、送風溫度 22.0 °C、回風溫度 33.5 °C。依海平面標準空氣常數 1.21 kW/(m³/s·K) 計算，該台空氣側實測顯熱冷量（未扣風扇熱前）約為多少 kW？
level: 3
answer: 185.5 ± 2 kW
> **正解**：先將風量換算為體積流率 $V = 48,000 / 3,600 \approx 13.333\text{ m}^3/\text{s}$，空氣側溫差 $\Delta T = 33.5 - 22.0 = 11.5\text{ K}$。代入顯熱公式 $Q = 1.21 \times V \times \Delta T = 1.21 \times 13.333 \times 11.5 \approx 185.53\text{ kW}$。
> 試車時應將此數值與水側實測冷量（$1.163 \times V_w \times \Delta T_w$）交叉比對，確認兩者在量測不確定度內平衡。
> 出處：NEBB / AABC TAB 測試調整平衡通則；CRAH 試車熱平衡檢核。

## [試車] 延續上題，L5 測試模擬運轉中「單台 CRAH 斷電故障」時，驗收的關鍵觀察重點為何？
level: 2
- [ ] 故障跳脫的該台機組是否會於 3 秒內強制無視故障自動復歸
- [x] 其餘運轉中的 CRAH 是否自動升速補償地板下靜壓，且冷通道機櫃進風溫度維持不超標
- [ ] 中央冰水主機是否連鎖立即跳機停水
- [ ] 機房相對濕度是否迅速上升至 90% 以上
> **正解 B**：N+1 斷電故障測試旨在驗證群控補償邏輯是否有效，確認其餘運轉台數能即時升速維持地板下靜壓與送風溫度，使全部機櫃進風點維持在設計上限內。
> A 故障機組應維持保護鎖定等待檢修；C 冰水主機不可因單台末端故障跳機；D 高溫乾盤管機房濕度不應劇烈上升至 90%。
> 出處：ASHRAE Guideline 0 / 1.1；資料中心 L5 IST 驗收程序。

# /題組

## [維運] 維運巡檢時發現某機房多台 CRAH 風扇轉速突然大幅攀升、回風溫度卻下降（ΔT 縮小），最應優先現場檢查什麼？
level: 1
- [ ] 室外冷卻水塔散熱鰭片是否結垢
- [x] 機房內是否有施工人員掀開多片高架地板未蓋回，或機櫃盲板脫落造成嚴重冷風旁通
- [ ] 冰水主機蒸發器冷媒是否充填過量
- [ ] 冷卻水泵浦軸封是否輕微滴水
> **正解 B**：同時掀開多片高架地板會瞬間洩掉地板下靜壓，靜壓控制迴路會命令 EC 風扇狂轉試圖補壓，同時大量冷風未經過機櫃就直接回風，使回風溫度降低、ΔT 縮小。
> A、C、D 皆不會造成機房內風扇同時暴衝與回風溫度下降的氣流旁通現象。
> 出處：ASHRAE Handbook—HVAC Applications；資料中心維運故障排查實務。

## [維運] 下圖為某高溫乾盤管 CRAH 的維運異常監控紀錄表。針對「機組 2」出現的異常現象，維運人員現場應優先檢查哪一項？
level: 3
```svg
<svg viewBox="0 0 560 220" role="img" aria-label="CRAH 維運異常監控紀錄比較表">
  <rect x="0" y="0" width="560" height="220" fill="var(--bg)"/>
  <rect x="20" y="20" width="520" height="36" fill="var(--panel)" stroke="var(--line)"/>
  <text x="65" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">機組</text>
  <text x="165" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">水閥開度</text>
  <text x="275" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">送風溫度</text>
  <text x="385" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">水側 ΔT</text>
  <text x="485" y="43" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">集水盤</text>
  <rect x="20" y="56" width="520" height="46" fill="var(--bg)" stroke="var(--line)"/>
  <text x="65" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">機組 1 (正常)</text>
  <text x="165" y="84" text-anchor="middle" font-size="13" fill="var(--ink)">55%</text>
  <text x="275" y="84" text-anchor="middle" font-size="13" fill="var(--ink)">22.0 °C</text>
  <text x="385" y="84" text-anchor="middle" font-size="13" fill="var(--ink)">6.0 K</text>
  <text x="485" y="84" text-anchor="middle" font-size="13" fill="var(--ok)">乾燥</text>
  <rect x="20" y="102" width="520" height="46" fill="var(--hot)" fill-opacity="0.08" stroke="var(--line)"/>
  <text x="65" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">機組 2 (異常)</text>
  <text x="165" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">100%</text>
  <text x="275" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">26.5 °C</text>
  <text x="385" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">1.5 K</text>
  <text x="485" y="130" text-anchor="middle" font-size="13" fill="var(--ink)">乾燥</text>
  <rect x="20" y="148" width="520" height="46" fill="var(--bg)" stroke="var(--line)"/>
  <text x="65" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">機組 3 (異常)</text>
  <text x="165" y="176" text-anchor="middle" font-size="13" fill="var(--ink)">40%</text>
  <text x="275" y="176" text-anchor="middle" font-size="13" fill="var(--ink)">22.0 °C</text>
  <text x="385" y="176" text-anchor="middle" font-size="13" fill="var(--ink)">5.8 K</text>
  <text x="485" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">持續滴水</text>
</svg>
```
- [ ] 高架地板被施工人員掀開導致嚴重冷風旁通
- [x] 該台 Y 型過濾器堵塞、盤管氣塞，或二通閥驅動器軸心滑牙未實際開啟
- [ ] 冰水供水溫度低於機房露點造成盤管結露
- [ ] 初效與中效濾網完全乾淨未裝入
> **正解 B**：機組 2 呈現「水閥指令已開 100%，但送風溫度偏高（26.5 °C）且水側 ΔT 異常縮小（1.5 K）」，代表冰水幾乎沒有通過盤管或換熱極差，應優先量測盤管前後壓差與水溫，檢查 Y 型過濾器堵塞、盤管高點氣塞或閥門驅動器機械開度是否與訊號不符。
> A 會使回風偏低但送風仍可維持；C 對應機組 3（集水盤持續滴水）；D 不會導致水側 ΔT 驟降與送風超溫。
> 出處：ASHRAE/ACCA Standard 180；CRAH 故障排查實務。

## [維運] 維運時若發現相鄰兩台 CRAH 一台在全力製冷、另一台同時處於加熱或加濕狀態的「互搶（Fighting）」現象，最優先應檢查什麼？
level: 3
- [ ] 立即將兩台機組的高架地板開孔面板全部交換位置
- [x] 檢視兩台機組的回風 / 送風溫濕度感測器校正偏差，並檢查群控通訊網路與設定
- [ ] 將兩台機組的冰水供水溫度調降至 5 °C
- [ ] 關閉其中一台機組的集水盤漏水偵測器
> **正解 B**：溫濕度感測器若隨時間飄移 1–2 K 或群控通訊中斷，會導致鄰近機組各自依據錯誤讀值動作，出現一台降溫除濕、另一台加熱加濕的互搶浪費。每年至少應校正感測器一次並確認群控連線正常。
> A 無法解決感測器或群控問題；C 會加劇除濕與加濕互搶；D 會喪失漏水保護功能。
> 出處：ASHRAE/ACCA Standard 180；CRAH 維運管理實務。
