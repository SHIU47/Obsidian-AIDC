---
title: FWU 風牆 · EC 陣列 · 乾盤管
---

## [原理] FWU 風牆採用高溫冰水「乾盤管」設計時，冰水供水溫度必須符合哪項核心條件？
level: 1
- [ ] 必須低於機房露點溫度以利盤管表面除濕
- [x] 必須高於機房露點溫度（並留餘裕），避免盤管表面結露
- [ ] 必須等於冷區送風溫度以最大化傳熱效率
- [ ] 必須高於熱通道回風溫度以防止結垢
> **正解 B**：資料中心 IT 負載幾乎全為顯熱（SHF ≈ 1.0），乾盤管不負責除濕任務。冰水供水溫度必須高於機房露點並留有餘裕（例如高 2 K 以上），避免盤管結露吃掉顯熱冷量並拉低機房濕度。
> A 會造成結露除濕與補加濕浪費；C 與 D 皆使盤管無法建立有效傳熱溫差（approach ≤ 0）。
> 出處：ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》。

## [原理] 某資料中心機房 IT 氣冷顯熱負載 2,000 kW，設計送風溫度 25 °C、熱通道回風溫度 37 °C，依標準空氣顯熱公式計算，所需總送風量約為多少 m³/h？
level: 1
answer: 495900 ± 5000 m³/h
> **正解**：依標準空氣顯熱公式 $V = Q / (1.21 \times \Delta T_{\text{air}})$，代入 $Q = 2,000\text{ kW}$、$\Delta T_{\text{air}} = 37 - 25 = 12\text{ K}$，得 $V = 2,000 / (1.21 \times 12) \approx 137.74\text{ m}^3/\text{s}$。換算小時風量為 $137.74 \times 3,600 \approx 495,868\text{ m}^3/\text{h}$（約 495,900 m³/h）。
> 注意熱空氣密度較 20 °C 標準空氣低，實際體積風量約多 1–2%。
> 出處：ASHRAE Handbook—Fundamentals；FWU 風牆設計通則。

## [原理] 下圖為某風牆逆流乾盤管的空氣與冰水溫度分佈示意圖（熱通道回風 37 °C、送風 25 °C；冰水供水 20 °C、回水 30 °C）。依圖中逆流兩端溫差計算，此盤管的對數平均溫差 LMTD 約為多少 K？
level: 2
```svg
<svg viewBox="0 0 560 270" role="img" aria-label="逆流乾盤管空氣與冰水溫度分佈示意圖">
  <rect x="0" y="0" width="560" height="270" fill="var(--bg)"/>
  <line x1="90" y1="30" x2="90" y2="215" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="90" y1="215" x2="480" y2="215" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="130" y1="55" x2="440" y2="145" stroke="var(--hot)" stroke-width="3"/>
  <circle cx="130" cy="55" r="5" fill="var(--hot)"/>
  <circle cx="440" cy="145" r="5" fill="var(--hot)"/>
  <text x="130" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">回風 Tra = 37 °C</text>
  <text x="440" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">送風 Tsa = 25 °C</text>
  <line x1="130" y1="108" x2="440" y2="183" stroke="var(--cold)" stroke-width="3"/>
  <circle cx="130" cy="108" r="5" fill="var(--cold)"/>
  <circle cx="440" cy="183" r="5" fill="var(--cold)"/>
  <text x="130" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">CHWR = 30 °C</text>
  <text x="440" y="203" text-anchor="middle" font-size="13" font-weight="700" fill="var(--cold)">CHWS = 20 °C</text>
  <line x1="130" y1="55" x2="130" y2="108" stroke="var(--brand)" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="116" y="85" text-anchor="end" font-size="12" font-weight="700" fill="var(--brand)">ΔT₁</text>
  <line x1="440" y1="145" x2="440" y2="183" stroke="var(--brand)" stroke-width="2" stroke-dasharray="4 3"/>
  <text x="454" y="168" font-size="12" font-weight="700" fill="var(--brand)">ΔT₂</text>
  <text x="285" y="245" text-anchor="middle" font-size="13" fill="var(--ink)">盤管熱交換流向（逆流：空氣左→右，冰水右→左）</text>
  <text x="30" y="125" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 30 125)">溫度 (°C)</text>
</svg>
```
answer: 5.94 ± 0.1 K
> **正解**：逆流盤管兩端溫差分別為 $\Delta T_1 = T_{\text{ra}} - \text{CHWR} = 37 - 30 = 7\text{ K}$，$\Delta T_2 = T_{\text{sa}} - \text{CHWS} = 25 - 20 = 5\text{ K}$。代入對數平均溫差公式 $\text{LMTD} = (\Delta T_1 - \Delta T_2) / \ln(\Delta T_1 / \Delta T_2) = (7 - 5) / \ln(7 / 5) = 2 / 0.33647 \approx 5.94\text{ K}$。
> $\Delta T_2$ 即為送風端 approach，越小所需盤管面積（UA）越大。
> 出處：AHRI Standard 410；熱交換器傳熱理論。

## [原理] 風牆 EC 風扇陣列中壞了一顆風扇時，為防止其餘風扇送出的冷風從故障風扇孔洞倒灌回盤管側，每顆風扇應配置什麼裝置？
level: 2
- [ ] 二通比例電動水閥
- [x] 逆流擋板（backdraft damper）或防倒灌機構
- [ ] Y 型過濾器與壓差開關
- [ ] 電熱再熱器與消音百葉
> **正解 B**：多顆 EC 風扇並聯於同一送風牆面，當單顆風扇停止運轉時，送風側正壓會經由停機風扇的孔洞倒灌回盤管吸入側造成氣流短路，因此每顆風扇出口必須配置逆流擋板（backdraft damper）。
> A、C 屬於冰水側元件；D 與防止氣流倒灌無關。
> 出處：FWU 風牆設計通則；ANSI/AMCA Standard 210 應用實務。

## [設計] 承接 2,000 kW 顯熱負載之機房，若風牆採用高溫冰水供水 20 °C、回水 30 °C（$\Delta T_w = 10\text{ K}$），所需總冰水流量約為多少 m³/h？
level: 2
answer: 172 ± 2 m³/h
> **正解**：依水側熱量公式 $V_w = Q / (1.163 \times \Delta T_w)$，代入 $Q = 2,000\text{ kW}$、$\Delta T_w = 30 - 20 = 10\text{ K}$，得 $V_w = 2,000 / (1.163 \times 10) \approx 172.0\text{ m}^3/\text{h}$。
> 將冰水溫差由傳統 5 K 拉大至 10 K 可使所需流量減半，大幅節省冰水泵浦耗電與管徑尺寸。
> 出處：ASHRAE Handbook—Fundamentals；FWU 風牆設計計算。

## [設計] 一台風牆原本以 9 顆 EC 風扇全速運轉提供設計風量，改為 10 顆（N+1）全部一起降速分擔相同風量。僅依風機相似定律（功率 $\propto$ 風量³，未計靜壓變化）估算，總風機功率約可節省多少 %？
level: 2
answer: 19 ± 1 %
> **正解**：當總風量固定時，由 $N+1$ 顆風扇均勻分擔，每顆風量降為 $N/(N+1)$ 倍。單顆功耗降為 $(N/(N+1))^3$ 倍，總顆數為 $(N+1)$ 顆，故總功耗比為 $(N+1) \times (N/(N+1))^3 / N = (N/(N+1))^2 = (9/10)^2 = 0.81$。因此總風機功率約可節省 $1 - 0.81 = 19\%$。
> 實務上應讓 N+1 顆全部並聯低速運轉，而非關閉備援風扇。
> 出處：風機相似定律；FWU 風牆節能設計通則。

## [設計] 規劃大型資料中心 FWU 風牆的備援與安全裕度時，為什麼不應同時將「風扇陣列 N+1、風牆台數 N+1、設計負載再乘 1.2 裕度」三層疊加？
level: 2
- [ ] 三層疊加會導致冰水供水溫度自動降到露點以下
- [x] 會造成設備過度放大、廊道空間浪費，且正常運轉時風扇長期落在極低轉速區與控制閥小開度區
- [ ] 會使盤管對數平均溫差 LMTD 變成負值
- [ ] 三層疊加會導致逆流擋板無法在單顆風扇故障時關閉
> **正解 B**：工程設計應明確界定安全裕度套用在哪一層，重複疊加會使投資成本與設備廊道空間大幅增加，正常運轉時風扇負荷僅約 50%、冰水控制閥長期處於小開度易生震盪。
> A、C、D 皆非三層疊加備援所造成的物理後果。
> 出處：ASHRAE Handbook—HVAC Applications；工程設計裕度管理原則。

## [設計] 關於 FWU 風牆控制策略、濾網與盤管面風速設計原則，下列哪些敘述正確？（複選）
level: 3
- [x] 乾盤管建議面風速約 2.0–2.8 m/s，送風端 approach（$T_{\text{sa}} - \text{CHWS}$）小於 2 K 通常不經濟
- [x] 送風溫度由冰水控制閥維持，全部風牆的風扇轉速同步追蹤冷熱通道壓差（或最不利進風溫度）
- [ ] 為簡化感測器配置，每座機房的壓差取樣點僅需設於單一台風牆出風口正前方即可
- [x] BMS 應上傳每顆 EC 風扇的個別狀態、轉速與故障碼，避免只看整台「運轉中」而不知 N+1 已耗盡
- [ ] 風牆濾網應設計為僅能由 IT 機房熱通道側停機抽換
> **正解 A、B、D**：乾盤管面風速約 2.0–2.8 m/s、approach 常見 3–6 K；水閥控溫與多點壓差同步控風扇可避免互搶；單顆風扇狀態上傳才能掌握 N+1 冗餘是否已被消耗。
> C 錯在壓差應多點分散取樣並避開出風口直吹；E 錯在濾網應可從設備廊道側不停機抽換，不需進入機房。
> 出處：ASHRAE TC 9.9；FWU 風牆設計規範。

# 題組：某資料中心 FWU 風牆設備送審審查
某資料中心採高溫冰水乾盤管 FWU 風牆（設計送風 25 °C、熱通道回風 37 °C、機房露點 12 °C），廠商提送設備選型報告與施工圖供業主審查。

## [送審] 審查時發現冰水設計條件由原本 20/30 °C 調整為 22/32 °C（送風 25 °C、回風 37 °C 不變）。若總顯熱冷量不變且忽略鰭片效率變化，盤管所需的 UA 值（熱傳面積與係數乘積）約變為原本 20/30 °C 工況時的多少倍？
level: 3
answer: 1.52 ± 0.03 倍
> **正解**：原本 20/30 °C 時，$\Delta T_1 = 37 - 30 = 7\text{ K}$、$\Delta T_2 = 25 - 20 = 5\text{ K}$，$\text{LMTD}_1 = (7-5)/\ln(7/5) \approx 5.944\text{ K}$。改為 22/32 °C 後，$\Delta T_1' = 37 - 32 = 5\text{ K}$、$\Delta T_2' = 25 - 22 = 3\text{ K}$，$\text{LMTD}_2 = (5-3)/\ln(5/3) \approx 3.915\text{ K}$。因 $Q = \text{UA} \times \text{LMTD}$，在 $Q$ 不變下，$\text{UA}_2 / \text{UA}_1 = \text{LMTD}_1 / \text{LMTD}_2 = 5.944 / 3.915 \approx 1.518 \approx 1.52$ 倍。
> 這說明冰水溫度只提高 2 K，盤管面積與排數需求便可能暴增約 1.5 倍，審查時不可只看型錄封面型號。
> 出處：AHRI Standard 410；業主方風牆送審審查實務。

## [送審] 審查該案 FWU 選型報告時，若廠商僅列出型錄標稱冷量且以「濾網乾淨初阻」計算風扇工作點，業主方審查意見應要求補正哪兩項關鍵內容？
level: 2
- [ ] 要求改以 7 °C 冰水重算總冷量，並刪除逆流擋板以降低初阻
- [x] 要求依案場條件輸出扣除風扇熱後的「淨顯熱冷量」，並以規格書「濾網終阻」重核 N+1 風扇工作點
- [ ] 要求將選型報告的回風溫度人為調高 5 °C 以縮減盤管排數
- [ ] 要求取消所有控制閥的壓降計算以降低水泵揚程
> **正解 B**：型錄封面冷量未反映案場水溫與回風條件，且風扇發熱會進入送風氣流，必須核對「淨顯熱冷量」；濾網選型必須以「終阻」核算 N+1 停一顆風扇時仍達設計風量與靜壓。
> A、C、D 皆會導致現場冷量與風量嚴重不足或系統失控。
> 出處：AHRI Standard 410；ANSI/AMCA Standard 210；業主方送審審查實務。

## [送審] 審查該案 FWU 送審圖面、電氣資料與 FAT（出廠測試）程序書時，下列哪些屬於業主方應提出退件或要求補正的缺失？（複選）
level: 3
- [x] 尺寸圖未標示盤管與風扇從設備廊道側抽換所需的淨空深度，無法與建築圖核對
- [x] 工廠測試台無法提供滿載熱負荷，但 FAT 程序書未事先約定替代冷量驗證方式（如 AHRI 410 盤管試驗換算）
- [x] 未見任一顆風扇停機時（N+1）的風量、靜壓與功率曲線及逆流防止措施說明
- [ ] 文件中已附上 EC 風扇驅動器的總諧波失真與對地漏電流資料，並於審查意見註明「電氣部分請相關專業另行審查」
> **正解 A、B、C**：廊道抽換淨空不足會導致日後無法維修；FAT 若無滿載熱源須事前約定替代驗證方式；N+1 曲線與逆流擋板為風牆核心備援依據。
> D 為正確的跨專業審查邊界處置（電氣諧波與漏電流資料齊全後交由電氣專業另審），不屬退件缺失。
> 出處：業主方機電送審審查實務；AHRI Standard 410。

# /題組

## [施工] FWU 風牆設備廊道在施工安裝階段，為什麼特別強調「分段接縫與牆面穿牆處必須完全氣密封堵」？
level: 1
- [ ] 防止室外雨水直接滲入設備廊道底部
- [x] 避免回風繞過盤管或冷熱區氣流旁通混流，破壞送風溫控與壓差
- [ ] 提高冰水盤管水側的設計耐壓等級
- [ ] 減少冰水二通控制閥所需的閥權度
> **正解 B**：設備廊道與機房之間的任何接縫或穿孔都是氣流短路路徑，會讓未經盤管冷卻的熱風混入送風，或冷風直接漏回回風層，嚴重破壞溫控與壓差。
> A、C、D 皆與廊道接縫氣密性無關。
> 出處：原廠安裝手冊（IOM）通則；風牆施工品質管理實務。

## [施工] 冰水管路進行系統沖洗（flushing）與施工期機組保護時，對 FWU 風牆盤管與濾網應採取什麼正確做法？
level: 2
- [ ] 全開風牆隔離閥以最大流速一併沖洗盤管細管，並直接裝入正式濾網試吹
- [x] 關閉盤管隔離閥並接臨時旁通管沖洗主幹管，清潔達標後才裝正式濾網並開閥排氣
- [ ] 拆除所有 EC 風扇葉輪後，由集水盤排水孔逆向沖洗盤管
- [ ] 施工期間無需安裝任何濾網，直接運轉風扇幫助機房除塵
> **正解 B**：焊渣與砂土會堵塞盤管細銅管，盤管絕不可參與總管沖洗；施工期粉塵多，須先覆蓋防塵或裝臨時濾網，待廊道與機房清潔達標（參考 ISO 14644-1 Class 8）後才裝入正式濾網。
> A 與 D 會造成盤管堵塞與鰭片積塵；C 無此施工方法。
> 出處：ASHRAE TC 9.9 粒狀物與氣狀污染物指引；原廠安裝手冊（IOM）通則。

## [施工] 下圖為某資料中心 FWU 風牆設備廊道與機房配管剖面示意圖。請依施工與審查規範判斷，圖中標示 A～D 四處何者明顯違反配置原則？
level: 2
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="FWU 風牆廊道剖面與管道配置審查示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="20" y="30" width="160" height="215" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="100" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">設備廊道</text>
  <rect x="180" y="30" width="360" height="215" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="360" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">IT 機房區</text>
  <rect x="145" y="75" width="35" height="145" fill="var(--cold)" fill-opacity="0.25" stroke="var(--cold)" stroke-width="1.8"/>
  <text x="162" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)" transform="rotate(-90 162 150)">FWU 盤管與風扇</text>
  <rect x="290" y="135" width="75" height="110" fill="var(--hot)" fill-opacity="0.15" stroke="var(--hot)" stroke-width="1.6"/>
  <text x="327" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">IT 機櫃</text>
  <rect x="415" y="135" width="75" height="110" fill="var(--hot)" fill-opacity="0.15" stroke="var(--hot)" stroke-width="1.6"/>
  <text x="452" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">IT 機櫃</text>
  <path d="M145 100 H80" fill="none" stroke="var(--ok)" stroke-width="2" stroke-dasharray="4 3"/>
  <circle cx="70" cy="100" r="9" fill="var(--brand)"/>
  <text x="70" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">A</text>
  <text x="75" y="124" text-anchor="middle" font-size="12" fill="var(--ink)">抽換淨空</text>
  <path d="M162 75 V62 H460 V115" fill="none" stroke="var(--cold)" stroke-width="3"/>
  <circle cx="330" cy="62" r="9" fill="var(--brand)"/>
  <text x="330" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">B</text>
  <text x="385" y="82" text-anchor="middle" font-size="12" fill="var(--cold)">冰水管跨越上方</text>
  <rect x="125" y="232" width="55" height="13" fill="var(--dp)" fill-opacity="0.35" stroke="var(--dp)"/>
  <circle cx="105" cy="230" r="9" fill="var(--brand)"/>
  <text x="105" y="234" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">C</text>
  <text x="62" y="234" text-anchor="middle" font-size="12" fill="var(--dp)">防水堤/漏水帶</text>
  <circle cx="180" cy="215" r="9" fill="var(--brand)"/>
  <text x="180" y="219" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">D</text>
  <text x="230" y="220" text-anchor="middle" font-size="12" fill="var(--ink)">穿牆密封</text>
</svg>
```
- [ ] A（於設備廊道側保留盤管與風扇抽換淨空）
- [x] B（將冰水管路、閥件跨越 IT 機櫃正上方進入機房）
- [ ] C（於風牆底部與廊道設置防水堤及漏水偵測帶）
- [ ] D（將風牆與建築牆面、樓板接縫及穿牆處密封）
> **正解 B**：冰水管路、排氣閥與洩水閥必須集中在設備廊道側，嚴禁跨越 IT 機櫃上方，以免發生滲漏水滴落或閥件維修時波及 IT 設備。
> A、C、D 皆為風牆正確且必要的施工與防護措施。
> 出處：資料中心風牆施工規範與界面檢查實務。

## [試車] FWU 風牆單機試車時，空氣側計算冷量（$1.21 \times V \times \Delta T$）與水側計算冷量（$1.163 \times V_w \times \Delta T_w$）應如何判讀？
level: 2
- [ ] 水側計算冷量必須比空氣側大 30% 以上才算合格
- [x] 兩者應大致平衡（在量測不確定度內），差異過大代表量測失準或存在氣流旁通
- [ ] 只要空氣側達標即可，水側冷量可完全忽略不計
- [ ] 空氣側風量只能代入設計值，現場不可進行實測
> **正解 B**：穩態下盤管水側吸熱應等於空氣側放熱（含風扇熱修正），兩側熱平衡是檢核風量、水量、溫度感測器準確度與現場旁通洩漏的重要交叉驗證。
> A 差異 30% 代表嚴重異常；C 與 D 皆違背試車交叉驗證原則。
> 出處：ASHRAE Guideline 0 / 1.1；FWU 風牆試車程序。

## [試車] L4 系統功能測試時，多台並聯運轉的 FWU 風牆應如何驗證控制邏輯，以避免各台互相「搶負載」或壓差震盪？
level: 2
- [ ] 每台各自設定不同的送風溫度，差距刻意拉開 3 °C 以上
- [x] 各台送風溫度設定一致，並由共用的冷熱通道壓差訊號同步控制所有風扇轉速
- [ ] 僅讓其中一台全速運轉、其餘風牆完全關閉待機
- [ ] 改用各自獨立的回風溫度感測器直接控制風扇轉速
> **正解 B**：送風溫度設定一致可避免冰水閥開度互搶，全部風扇同步追蹤共用多點壓差訊號可避免轉速打架，達成均勻負載分配。
> A 與 D 會造成各台互相打架；C 喪失 N+1 全開降速省電優勢且容易局部過熱。
> 出處：ASHRAE Guideline 0 / 1.1；FWU 控制測試實務。

## [試車] 下圖為 L4 測試「單顆 EC 風扇故障」時，某台 10 顆風扇陣列風牆的 BMS 監控畫面（灰色叉號為模擬斷電停機的 1 號風扇，其餘 9 顆均勻升速至 88% 負載率）。對此測試結果的判讀何者正確？
level: 3
```svg
<svg viewBox="0 0 560 230" role="img" aria-label="EC 風扇陣列單顆故障 N+1 補償測試監控圖">
  <rect x="0" y="0" width="560" height="230" fill="var(--bg)"/>
  <text x="280" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">單台風牆 EC 風扇陣列（2 × 5 = 10 顆）L4 故障模擬畫面</text>
  <rect x="45" y="42" width="470" height="150" rx="6" fill="var(--panel)" stroke="var(--line)" stroke-width="1.5"/>
  <rect x="65" y="58" width="76" height="52" rx="4" fill="var(--mute)" fill-opacity="0.25" stroke="var(--mute)" stroke-width="1.5"/>
  <line x1="72" y1="64" x2="134" y2="104" stroke="var(--hot)" stroke-width="2.2"/>
  <line x1="134" y1="64" x2="72" y2="104" stroke="var(--hot)" stroke-width="2.2"/>
  <text x="103" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">故障</text>
  <rect x="153" y="58" width="76" height="52" rx="4" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="191" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">88%</text>
  <rect x="241" y="58" width="76" height="52" rx="4" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="279" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">88%</text>
  <rect x="329" y="58" width="76" height="52" rx="4" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="367" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">88%</text>
  <rect x="417" y="58" width="76" height="52" rx="4" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="455" y="89" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">88%</text>
  <rect x="65" y="124" width="76" height="52" rx="4" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="103" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">88%</text>
  <rect x="153" y="124" width="76" height="52" rx="4" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="191" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">88%</text>
  <rect x="241" y="124" width="76" height="52" rx="4" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="279" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">88%</text>
  <rect x="329" y="124" width="76" height="52" rx="4" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="367" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">88%</text>
  <rect x="417" y="124" width="76" height="52" rx="4" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.5"/>
  <text x="455" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="var(--warn)">88%</text>
  <text x="280" y="214" text-anchor="middle" font-size="12" fill="var(--mute)">色階：綠 &lt;85% 正常 ｜ 黃 85–100% 高載 ｜ 紅 &gt;100% 超載</text>
</svg>
```
- [ ] 其餘 9 顆風扇未達 100% 即代表升速補償失敗，應判定不合格
- [x] 其餘 9 顆風扇在 100% 額定能力內（88%）均勻升速補償，同時須現場確認故障風扇逆流擋板已關閉且 BMS 收到個別故障警報
- [ ] 應立即將另外 9 顆風扇也手動關閉以平衡陣列壓力
- [ ] 此現象顯示風牆總風量不足，必須在廊道外額外加裝第 11 顆風扇
> **正解 B**：單顆停機時其餘 9 顆於 88%（≤ 100%）額定能力內均勻升速補滿設計風量，符合風扇層 N+1 冗餘設計；試車時須同步確認故障風扇的逆流擋板確實關閉不倒灌，且 BMS 正確顯示單顆故障碼。
> A 錯在 88% 代表仍有餘裕；C 會使機房斷風；D 誤解高載黃燈為超載紅燈。
> 出處：ASHRAE Guideline 0；FWU 風牆 L4 測試實務。

## [維運] 日常維運中，若發現相同 IT 負載下 FWU 風牆的「空氣側 ΔT（回風 − 送風）逐漸下降」，最可能的原因為何？
level: 1
- [ ] 初效或中效濾網積塵接近終阻
- [x] 機房氣流旁通變大（如機櫃空 U 位缺盲板、熱通道門未關、新機櫃底部未封堵）
- [ ] 冰水盤管水側發生結垢
- [ ] 冷卻水塔散熱風扇轉速下降
> **正解 B**：氣流旁通變大時，大量未經過 IT 伺服器的冷風直接混入回風層，拉低風牆回風溫度，使空氣側 ΔT 縮小、冰水 ΔT 也隨之偏低。
> A 會使風扇轉速上升而非旁通；C 會使盤管 approach 上升、送風溫度偏高；D 影響冷源端水溫而非機房旁通。
> 出處：ASHRAE Handbook—HVAC Applications；FWU 維運故障排查表。

## [維運] 維運人員發現某台 FWU 風牆的「盤管送風端 approach（$T_{\text{sa}} - \text{CHWS}$）逐月上升」，應優先檢查哪一項？
level: 1
- [ ] 冷熱通道壓差設定是否過低
- [x] 盤管空氣側積塵、水側結垢、Y 型過濾器堵塞或冰水流量不足
- [ ] 熱通道端門是否忘記關閉
- [ ] EC 風扇的逆流擋板是否處於開啟狀態
> **正解 B**：盤管送風端 approach 上升代表冰水與空氣之間的熱傳效能劣化（空氣側積塵或水側結垢），或該台盤管水側流量不足（過濾器堵塞、氣塞）無法帶走熱量。
> A、C、D 皆不直接造成盤管兩側熱傳 approach 惡化。
> 出處：ASHRAE/ACCA Standard 180；FWU 維運趨勢判讀。

## [維運] 發現多台風牆負載不均（有的水閥全開、有的幾乎不出力），或於 IT 低負載期執行節能操作時，下列何者為正確的維運處置？
level: 3
- [ ] 負載不均時直接調高壓差設定；低負載期應停掉一半風牆讓其餘全速運轉
- [x] 負載不均先比對各台送風設定、感測器偏差與平衡閥；低負載期讓所有風牆並聯低速運轉並確認水閥小開度穩定性
- [ ] 負載不均時手動關閉水閥開度較大那台的冰水隔離閥
- [ ] 為了節能，可直接將冰水供水溫度降到低於露點 5 °C 並關閉所有風扇
> **正解 B**：多台負載不均常見於送風設定不一致、溫度感測器飄移或水側平衡失調；低負載期全體並聯降速依相似定律（$P \propto Q^3$）最省電，但須留意冰水控制閥在小開度下不致獵振（hunting）。
> A 低負載停台數反而耗電；C 會導致總冷量不足；D 會造成盤管結露且機房斷風。
> 出處：ASHRAE Handbook—HVAC Applications；FWU 風牆節能維運實務。
