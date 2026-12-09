---
title: 化學濾網 AMC · 分類 · EBCT · 維運
---

## [原理] 為什麼高效微粒濾網（HEPA / ULPA）無法有效去除無塵室中的氣態分子污染物（AMC）？
level: 1
- [ ] 因為風機面風速太高，氣體分子會直接吹破玻璃纖維濾紙
- [x] AMC 為奈米級以下的氣態分子，會直接穿透機械攔截式微粒濾網
- [ ] 因為 HEPA 濾材表面帶有正電荷，會排斥所有氣體分子
- [ ] 因為氣體分子通過 HEPA 時會立即凝結成水滴而堵塞濾紙
> **正解 B**：HEPA / ULPA 濾網透過攔截、慣性撞擊與擴散效應捕集微米與次微米級固體/液體微粒；AMC（Airborne Molecular Contamination）為氣態分子等級（奈米級以下），會隨氣流直接穿透微粒濾網，必須仰賴化學濾網的微孔物理吸附、化學改質中和反應或離子交換機制才能去除。
> 氣體穿透並非吹破濾紙（A 錯）；HEPA 並非靠靜電排斥氣體（C 錯）；氣態分子在常溫常壓下不會因通過濾紙就凝結成液滴（D 錯）。
> 出處：ISO 14644-8；SEMI F21。

## [原理] 依 ISO 14644-8 與 SEMI F21 分類，半導體微影區最敏感的「氨氣（NH₃）與胺類」屬於哪一類 AMC，對製程會造成何種風險？
level: 1
- [ ] MA（酸性氣體），造成金屬導線腐蝕與光罩霧化
- [x] MB（鹼性氣體），中和光阻酸催化劑導致顯影圖案異常
- [ ] MC（凝結性有機物），在晶圓表面形成有機薄膜
- [ ] MD（摻雜劑），非預期改變半導體元件電性
> **正解 B**：NH₃、胺類、NMP 與 TMAH 屬於鹼性氣體（MB，Molecular Base）。極微量（ppbv 等級）的 MB 即可中和化學放大光阻中的酸催化劑，造成微影顯影不良（如 T-topping），通常須選用酸性改質化學濾網或陽離子交換濾材處理。
> MA 對應 HF、HCl、SO₂ 等酸性氣體（A 錯）；MC 對應高沸點 VOCs 與矽氧烷等有機物（C 錯）；MD 對應 B、P、As 化合物等摻雜劑（D 錯）。
> 出處：ISO 14644-8；SEMI F21。

## [原理] 化學濾網的「空床滯留時間（EBCT）」決定氣體與介質的接觸反應時間。若某化學濾網等效介質床厚為 75 mm，設計面風速為 0.5 m/s，其 EBCT 為多少 ms？
level: 2
answer: 150 ± 2 ms
> **正解 150 ms**：空床滯留時間定義為介質體積除以風量，亦即等效床厚除以面風速：$\text{EBCT} = V_{\text{media}} / Q = L_{\text{eff}} / v$。代入 $L_{\text{eff}} = 75\text{ mm} = 0.075\text{ m}$、$v = 0.5\text{ m/s}$，得 $\text{EBCT} = 0.075 / 0.5 = 0.15\text{ s} = \mathbf{150\text{ ms}}$。EBCT 越大，氣體在床層內反應或吸附越充分，單次去除率越高且穿透時間越長。
> 出處：IEST-RP-CC008；化學濾網設計原理。

## [原理] 下圖為未改質活性碳（物理吸附）與化學改質濾材（化學吸附）在進氣溫度突然升高或相對濕度超過 70% RH 時，下游出口濃度隨時間變化的趨勢示意圖。關於圖中曲線甲與曲線乙的判讀，下列何者正確？
level: 2
```svg
<svg viewBox="0 0 560 310" role="img" aria-label="物理吸附與化學吸附濾材在升溫或高濕條件下出口濃度變化趨勢圖">
  <rect x="0" y="0" width="560" height="310" fill="var(--bg)"/>
  <path d="M75 35V255H520" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="250" y1="35" x2="250" y2="255" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="5 4"/>
  <text x="250" y="25" text-anchor="middle" font-size="12" font-weight="700" fill="var(--warn)">t0：氣流升溫或濕度 &gt; 70% RH</text>
  <line x1="75" y1="150" x2="520" y2="150" stroke="var(--mute)" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="515" y="142" text-anchor="end" font-size="12" fill="var(--mute)">進口濃度 Cin</text>
  <path d="M80 225 H250 Q285 110 340 85 Q410 75 505 135" fill="none" stroke="var(--hot)" stroke-width="2.5"/>
  <text x="435" y="72" font-size="13" font-weight="700" fill="var(--hot)">曲線甲（急遽飆升 &gt; Cin）</text>
  <path d="M80 232 H250 Q330 228 505 220" fill="none" stroke="var(--ok)" stroke-width="2.5"/>
  <text x="415" y="210" font-size="13" font-weight="700" fill="var(--ok)">曲線乙（維持低濃穩定）</text>
  <text x="295" y="290" text-anchor="middle" font-size="13" fill="var(--ink)">運轉時間 (t)</text>
  <text x="26" y="145" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 26 145)">下游出口濃度 Cout</text>
</svg>
```
- [ ] 曲線甲為化學改質濾材，因中和反應釋放高濃度熱氣導致出口濃度升高
- [x] 曲線甲為未改質活性碳，因物理吸附屬可逆過程，高溫或高濕水氣競爭微孔導致已吸附物質脫附
- [ ] 曲線乙為未改質活性碳，因凡德瓦力在高溫高濕下吸附能力會加倍增強
- [ ] 兩條曲線差異僅與濾網固定框材質是否為不鏽鋼有關，與吸附機制無關
> **正解 B**：未改質活性碳靠凡德瓦力進行物理吸附，屬於可逆過程；當進氣溫度明顯上升、相對濕度高於 70% RH（水分子競爭活性碳微孔）或進口濃度驟降時，先前已吸附的有機物會重新釋放（脫附，Desorption），甚至使出口濃度短時間高於進口濃度（曲線甲）。化學改質濾材或離子交換樹脂透過不可逆中和反應固定目標氣體，較不易脫附（曲線乙）。
> 化學中和不會把原目標氣體再次釋出使出口高於進口（A 錯）；物理吸附在高溫高濕下反而衰退並脫附（C 錯）；此現象取決於吸附機制而非框體材質（D 錯）。
> 出處：IEST-RP-CC008；ASHRAE Handbook。

## [設計] 單片標準化學濾網迎風尺寸為 0.61 m × 0.61 m，在設計迎風面風速 1.5 m/s 下，單片處理風量約為多少 m³/h？
level: 1
answer: 2009 ± 15 m³/h
> **正解 2009 m³/h**：先計算標準單片化學濾網迎風面積：$A_{\text{face}} = 0.61 \times 0.61 = 0.3721\text{ m}^2$。再依體積流率公式換算每小時風量：$Q = A_{\text{face}} \times v \times 3,600 = 0.3721 \times 1.5 \times 3,600 = \mathbf{2,009.3\text{ m}^3\text{/h}}$。MAU 迎風面風速常見設計於 1.5–2.5 m/s 之間。
> 出處：IEST-RP-CC008；化學濾網選型基準。

## [設計] 某 MAU 總風量為 36,000 m³/h（10 m³/s），化學濾網段設計終期壓損為 180 Pa，風機全壓效率為 65%，此化學濾網段增加的風機軸功率約為多少 kW？
level: 2
answer: 2.77 ± 0.05 kW
> **正解 2.77 kW**：依風機軸功率公式 $P\text{ [kW]} = Q\text{ [m}^3\text{/s]} \times \Delta P\text{ [Pa]} / (1,000 \times \eta_{\text{fan}})$。代入 $Q = 10\text{ m}^3\text{/s}$、$\Delta P = 180\text{ Pa}$、$\eta_{\text{fan}} = 0.65$，得 $P = (10 \times 180) / (1,000 \times 0.65) = 1,800 / 650 \approx \mathbf{2.77\text{ kW}}$。設計 MAU 與 FFU 時必須將化學濾網終期壓損計入風機靜壓與功耗。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；AMC 設計基準。

## [設計] 下圖為某無塵室 MAU 外氣空調箱段位配置示意圖，圖中標示 ①～④ 四個可能設置「化學濾網」的段位位置，請問哪一個位置最符合工程設計規範？
level: 2
```svg
<svg viewBox="0 0 560 250" role="img" aria-label="MAU 外氣空調箱各段位與化學濾網配置位置示意圖">
  <rect x="0" y="0" width="560" height="250" fill="var(--bg)"/>
  <rect x="30" y="70" width="500" height="95" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="15" y="122" font-size="12" font-weight="700" fill="var(--brand)">外氣</text>
  <path d="M12 128 H28" stroke="var(--brand)" stroke-width="2"/>
  <rect x="50" y="82" width="65" height="70" fill="var(--bg)" stroke="var(--mute)" stroke-width="1.5"/>
  <text x="82" y="114" text-anchor="middle" font-size="12" fill="var(--ink)">初效/MERV13</text>
  <text x="82" y="130" text-anchor="middle" font-size="12" fill="var(--mute)">預過濾</text>
  <rect x="160" y="82" width="85" height="70" fill="var(--cold)" fill-opacity="0.18" stroke="var(--cold)" stroke-width="1.5"/>
  <text x="202" y="114" text-anchor="middle" font-size="12" fill="var(--ink)">預冷/再熱</text>
  <text x="202" y="130" text-anchor="middle" font-size="12" fill="var(--cold)">(含檔水板)</text>
  <rect x="365" y="88" width="65" height="58" rx="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="397" y="121" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">送風機</text>
  <rect x="465" y="82" width="50" height="70" fill="var(--bg)" stroke="var(--mute)" stroke-width="1.5"/>
  <text x="490" y="121" text-anchor="middle" font-size="12" fill="var(--mute)">中/高效</text>
  <!-- Positions 1-4 -->
  <circle cx="40" cy="45" r="11" fill="var(--brand)"/>
  <text x="40" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <text x="40" y="192" text-anchor="middle" font-size="12" fill="var(--mute)">①進風口前</text>
  <circle cx="137" cy="45" r="11" fill="var(--brand)"/>
  <text x="137" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <text x="137" y="192" text-anchor="middle" font-size="12" fill="var(--mute)">②盤管前極高濕區</text>
  <circle cx="305" cy="45" r="11" fill="var(--brand)"/>
  <text x="305" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <text x="305" y="192" text-anchor="middle" font-size="12" fill="var(--ink)">③除霧再熱後穩濕區</text>
  <circle cx="445" cy="45" r="11" fill="var(--brand)"/>
  <text x="445" y="49" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
  <text x="445" y="192" text-anchor="middle" font-size="12" fill="var(--mute)">④高壓正壓風機正後方</text>
</svg>
```
- [ ] ① 設於進風口最前端、MERV 13 預過濾之前，直接攔截外氣粉塵與氣體
- [ ] ② 設於預過濾之後、但位於高濕未除濕盤管正前方且緊鄰噴霧段
- [x] ③ 設於 MERV 13 預過濾與冷卻除濕/再熱檔水段之後的濕度穩定區
- [ ] ④ 緊貼送風機正壓出口高速射流區，完全不需預留混風穩流段
> **正解 C**：MAU 化學濾網應設於「MERV 13 以上預過濾網之後」且處於「除濕再熱與檔水板之後的濕度穩定區（③）」，既能防止大粒徑粉塵堵塞吸附微孔，又能避免未經除霧的高濕氣流或液滴帶水（Carryover）打濕濾材造成結塊與壓損暴增。
> ① 未設預過濾會讓粉塵瞬間堵死微孔（A 錯）；② 若處於高濕或噴霧未除霧區會受潮衰退（B 錯）；④ 緊貼風機出口射流區氣流極不均勻，會大幅縮短局部濾材壽命（D 錯）。
> 出處：IEST-RP-CC008；MAU 空調箱段位設計實務。

## [設計] 關於無塵室 AMC 防護採用「MAU 外氣攔截 ＋ FFU/RCU 循環保護」雙層架構的設計原則，下列敘述何者正確？
level: 3
- [ ] MAU 段面風速通常設計在 0.35–0.5 m/s，FFU 段面風速則可高達 2.5 m/s
- [x] MAU 採用 V-bank 或深床式處理外氣高濃度突波（約 1.5–2.5 m/s），FFU 則採低壓損複合濾網處理室內逸散（約 0.35–0.5 m/s）並納入終期靜壓
- [ ] 只要在 MAU 裝設未改質活性碳，即可同時完全取代室內 FFU 化學濾網與機台端過濾
- [ ] 設計規格書只需寫「裝設化學濾網」即可，無需指定目標氣體種類與 ppbv 進氣濃度
> **正解 B**：MAU 負責外氣集中攔截，空間允許採 V-bank 或深床式設計，迎風面風速約 1.5–2.5 m/s；FFU 循環段則受限於風機靜壓裕度，須採用低壓損折疊或蜂巢複合濾網（面風速約 0.35–0.5 m/s）來處理人員、建材與機台逸散，且兩者壓損皆須計入終期靜壓。
> MAU 與 FFU 面風速剛好寫反（A 錯）；未改質活性碳對 NH₃ 等極性氣體無效，且 MAU 無法處理室內人員與機台釋氣（C 錯）；規格書未指定目標物與濃度將導致廠商送審無效濾材（D 錯）。
> 出處：ISO 14644-8；IEST-RP-CC008 / CC034。

## [送審] 業主審查化學濾網送審文件時，廠商僅提供活性碳原料「碘值（Iodine Number）」與「甲苯吸附測試」，但該微影區主要防護對象是氨氣（NH₃），應如何處理？
level: 2
- [ ] 可核備，因為碘值高代表對所有氣態分子都有極佳吸附能力
- [x] 退回補正，要求針對 NH₃ 提送全尺寸模組測試報告（如 ISO 10121-1 / ASHRAE 145.2）與改質濾材壽命估算
- [ ] 可核備，只要初始壓損低於規格上限即可
- [ ] 改要求廠商提供 HEPA 濾網的 PAO 洩漏測試報告替代
> **正解 B**：碘值與甲苯測試僅反映原料活性碳對非極性有機物的物理吸附能力，對極性鹼性氣體（NH₃）及整片模組的旁通、壓損與改質反應完全無代表性；業主應退回並要求依 ISO 10121-1 或 ASHRAE 145.2 提送目標氣體的全尺寸模組性能與壽命估算報告。
> 碘值無法代表化學中和能力（A 錯）；壓損低不代表有效去除 NH₃（C 錯）；PAO 測試僅針對微粒而非氣體（D 錯）。
> 出處：ISO 10121-1；ASHRAE Standard 145.2；業主方送審審查實務。

## [送審] 審查無塵室 AMC 監測與採樣管線圖面時，化學濾網上下游「氣體採樣管線」應要求採用何種材質？
level: 2
- [ ] 一般透明軟質 PVC 管
- [ ] 耐候性橡膠軟管
- [x] 不鏽鋼（SUS）或 PTFE（聚四氟乙烯）等低吸附惰性材質
- [ ] 鍍鋅鋼管內部塗覆一般防鏽油漆
> **正解 C**：極性目標氣體（如 NH₃、HF）與高沸點有機物極易吸附在軟質 PVC 或橡膠管壁上，甚至與管壁發生反應或受管材自身釋氣污染，導致現場採樣分析濃度嚴重偏低失真；因此圖面必須明確要求採用不鏽鋼或 PTFE 等低吸附惰性管材。
> 軟質 PVC 管（A）、橡膠管（B）與塗漆鍍鋅管（D）皆會造成嚴重的樣氣吸附或釋氣干擾，必須退回修正。
> 出處：IEST-RP-CC008；業主方無塵室送審實務。

## [送審] 業主方審查微影區 AMC 化學濾網送審文件時，下列哪些情況屬於應立即退回要求補正的重大缺漏？（複選）
level: 3
- [x] 性能報告僅以極低面風速測試，未說明如何換算案場設計風速與高濃度加速測試推估 ppbv 壽命之保守係數
- [x] 未檢附濾網框體、氣密墊片與黏著劑的自身釋氣（Outgassing）測試報告（無法排除含矽氧烷或胺類逸散）
- [x] 送審壓損未納入 MAU / FFU 風機靜壓計算書進行交叉比對
- [ ] 報告中明確定義穿透終點為「出口濃度達進口濃度之 5% 或 10%」並附溫濕度修正曲線
- [ ] 圖面已標示濾網段前後預留足夠抽出維修通道與壓差測壓孔
> **正解 A、B、C**：測試面風速與案場不符且缺高濃度加速測試換算 ppbv 壽命的保守模型，將無法驗證實際壽命（A）；缺 Outgassing 報告可能導致「邊過濾邊污染」矽氧烷或胺類（B）；壓損未回饋風機靜壓計算會造成風量不足（C）。
> 明確定義穿透終點與溫濕度修正曲線（D）及圖面標示維修通道與測壓孔（E）均為合格送審應具備的正確內容。
> 出處：ISO 10121-1 / -2；ASHRAE Standard 145.2；業主方送審實務。

## [施工] 現場施工時，化學濾網何時才能拆開原廠鋁箔防潮包裝並裝入 MAU 或 FFU？
level: 1
- [ ] 設備進場當天立即全數拆封裝入箱體，以免放在倉庫遺失
- [ ] 風管吹掃測試前先裝入，順便過濾吹掃管內的灰塵
- [x] 風管吹掃、機房油漆、EPOXY 地坪與打膠溶劑完全揮發結束，且已裝妥 MERV 13 以上預過濾網後
- [ ] 與冰水管路焊接及保溫作業同時進行即可
> **正解 C**：化學濾網出廠採鋁箔防潮氣密包裝，一旦拆封暴露於施工中的油漆、EPOXY 與矽利康揮發溶劑氣體，數天內就會耗盡大量吸附容量；因此必須嚴守 Hold Point，待裝修溶劑揮發與風管吹掃完成、且預過濾網就位後才可拆封裝填。
> 提早拆封會使濾網尚未啟用即飽和報廢（A、B、D 錯）。
> 出處：IEST-RP-CC008；無塵室機電施工控管實務。

## [施工] 化學濾網固定框體（Holding Frame）安裝時，若邊框墊片留有 1–2% 的微小縫隙未壓緊或框體接縫未封膠，最直接的後果為何？
level: 2
- [ ] 濾網段前後壓損會大幅上升至兩倍
- [x] 未經處理的空氣直接從低阻力縫隙旁通（Bypass），導致整體去除率大幅下降
- [ ] 化學濾材會自動發生逆向化學脫附
- [ ] 風機馬達會立即因過電流而跳機
> **正解 B**：氣體總是優先流經阻力最低的路徑，即使僅有 1–2% 的邊框縫隙旁通，大量未過濾的目標氣體就會直接漏入下游，造成整段去除率大幅跌落而無法通過驗收；因此固定框體接縫須滿打低釋氣密封膠，且逐片確認壓扣與墊片均勻壓緊。
> 旁通漏氣會使阻力略降而非大幅上升（A 錯）；旁通不會引發化學脫附（C 錯）；旁通不會造成馬達過電流跳機（D 錯）。
> 出處：IEST-RP-CC008；無塵室施工品質查驗實務。

## [施工] 現場安裝「多層複合型化學濾網」時，若施工人員忽略標籤上的氣流箭頭而將濾網前後裝反，會造成什麼後果？
level: 2
- [ ] 完全沒有任何影響，因為化學濾網對稱雙面皆相同
- [x] 不同改質層的吸附反應順序錯亂，導致特定目標氣體去除率大幅下降或提早失效
- [ ] 氣流方向會自動逆轉回流至室外
- [ ] 濾網外框的鋁擠型材質會立即氧化腐蝕
> **正解 B**：多層複合型化學濾網常依序配置不同功能介質（例如前段先攔截高沸點物質或酸性氣體、後段再針對特定氣體改質吸附），若氣流方向裝反，吸附反應順序錯亂，會使特定氣體去除效率大幅下降並縮短使用壽命。
> 複合濾網前後層設計並不對稱（A 錯）；濾網裝反不會讓風機氣流逆轉（C 錯）；鋁框不會因裝反立即氧化（D 錯）。
> 出處：IEST-RP-CC008；化學濾網施工安裝通則。

## [試車] 試車階段（L3–L4）量測化學濾網上下游濃度以計算去除效率時，若針對酸性或鹼性離子（MA / MB）與有機物（MC）分別進行離線採樣分析，最常用的標準方法組合為何？
level: 2
- [ ] MA/MB 與 MC 皆使用微粒子計數器（Particle Counter）直接量測
- [x] MA/MB 採去離子水衝擊瓶（Impinger）吸收搭配離子層析儀（IC）；MC 採多孔聚合物吸附管搭配熱脫附 GC-MS
- [ ] 僅使用熱線式風速計量測上下游風速差即可換算去除率
- [ ] 使用水質濁度計直接量測濾網表面灰塵濁度
> **正解 B**：微粒子計數器無法偵測奈米級以下的氣態分子；現場 L4 離線採樣驗證時，MA/MB（酸鹼離子）通常以去離子水衝擊瓶（Impinger）吸收後送離子層析儀（IC）定量至 ppbv 等級（或採線上 IMS），而 MC（VOCs / 矽氧烷）則以多孔聚合物吸附管採樣後送熱脫附氣相層析質譜儀（GC-MS）分析。
> 微粒子計數器（A）、風速計（C）與濁度計（D）均無法定量氣態分子濃度。
> 出處：ISO 14644-8；IEST-RP-CC008。

## [維運] 維運階段如何正確判斷化學濾網已經「吸附飽和」而需要排程更換？
level: 1
- [ ] 單純觀察 BMS 壓差計是否達到初壓損的 2 倍
- [x] 定期執行上下游氣體濃度採樣或線上監測，依去除效率衰減至更換門檻（如 50–70%）決定
- [ ] 用手觸摸化學濾網表面溫度是否高於 40 °C
- [ ] 觀察風機 VFD 電流是否下降至零
> **正解 B**：化學濾網與 HEPA 最大的差異在於「吸附飽和時壓損幾乎不會上升」；因此絕不能靠壓差計判斷吸附飽和，必須透過每季/每半年上下游採樣或線上 IMS / CRDS 監測計算去除效率 $\eta$，當效率衰減至更換門檻（常見 50–70%）時排程更換（亦可拆片送原廠做殘餘容量測試）。
> 壓差上升代表預過濾失效、積塵或受潮結塊，而非飽和（A 錯）；手摸溫度（C）與電流歸零（D）均非飽和判斷依據。
> 出處：IEST-RP-CC008；ASHRAE Handbook（O&M）。

## [維運] 化學濾網日常維運中，關於故障排查與異常事件應變處置，下列哪些做法是正確的？（複選）
level: 3
- [x] 當壓差突然大幅上升時，應優先檢查冷卻盤管是否帶水打濕濾網，以及上游預過濾網是否破損
- [x] 當廠區周邊發生火災煙霧或化學品洩漏突波時，應立即調降外氣量或短暫關閉外氣風門，避免 MAU 化學濾網瞬間飽和
- [x] 長期停機時應關閉外氣風門並維持空調箱乾燥，防止夜間高濕空氣倒灌使改質濾材潮解
- [ ] 若剛換新濾網但出口濃度仍偏高，可先暫時將採樣管更換為一般軟質 PVC 管再重測一次
- [ ] 吸附過毒性摻雜劑（MD）或強酸鹼的廢棄濾網，可直接壓扁混入一般生活垃圾清運
> **正解 A、B、C**：壓損暴升多因盤管帶水受潮結塊或預過濾破損積塵（A）；周邊火災或化學洩漏突波時短暫調降或關閉外氣風門可保護 MAU 濾網不被瞬間耗盡（B）；停機關風門可防止高濕使改質藥劑潮解（C）。
> 軟質 PVC 管會吸附或釋氣造成採樣失真，應確認使用乾淨的 PTFE 或 SUS 管（D 錯）；吸附過酸鹼或毒性 MD 之廢棄濾網屬有害事業廢棄物，須依環保法規分類密封清運（E 錯）。
> 出處：IEST-RP-CC008；ASHRAE Handbook（O&M）；無塵室 AMC 維運實務。

# 題組：某無塵室微影區 MAU 化學濾網試車與維運案例
某無塵室微影區設置外氣空調箱（MAU）化學濾網段，採用酸性改質濾材以控制氨氣（NH₃）。下圖為 L4 系統功能測試時，現場上下游同步採樣與壓差監測配置示意圖。當日設計風量下，實測上游氨氣濃度 $C_{\text{in}} = 40\text{ ppbv}$，下游氨氣濃度 $C_{\text{out}} = 2.4\text{ ppbv}$。
```svg
<svg viewBox="0 0 560 270" role="img" aria-label="微影區 MAU 化學濾網 L4 現場採樣與壓差監測示意圖">
  <rect x="0" y="0" width="560" height="270" fill="var(--bg)"/>
  <rect x="45" y="75" width="470" height="110" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.8"/>
  <rect x="115" y="85" width="35" height="90" fill="var(--bg)" stroke="var(--mute)" stroke-width="1.6"/>
  <text x="132" y="128" text-anchor="middle" font-size="12" fill="var(--mute)">MERV</text>
  <text x="132" y="144" text-anchor="middle" font-size="12" fill="var(--mute)">13</text>
  <rect x="255" y="85" width="50" height="90" fill="var(--brand)" fill-opacity="0.2" stroke="var(--brand)" stroke-width="2"/>
  <text x="280" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">化學</text>
  <text x="280" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">濾網</text>
  <line x1="15" y1="130" x2="75" y2="130" stroke="var(--cold)" stroke-width="2.5"/>
  <text x="80" y="110" font-size="12" fill="var(--cold)">氣流方向 →</text>
  <!-- Sampling ports -->
  <line x1="205" y1="75" x2="205" y2="42" stroke="var(--ink)" stroke-width="1.6"/>
  <circle cx="205" cy="42" r="5" fill="var(--hot)"/>
  <text x="205" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">上游採樣口：Cin = 40 ppbv</text>
  <line x1="365" y1="75" x2="365" y2="42" stroke="var(--ink)" stroke-width="1.6"/>
  <circle cx="365" cy="42" r="5" fill="var(--ok)"/>
  <text x="385" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">下游採樣口：Cout = 2.4 ppbv</text>
  <!-- DP transmitter -->
  <polyline points="215,185 215,220 265,220" fill="none" stroke="var(--mute)" stroke-width="1.5"/>
  <polyline points="355,185 355,220 305,220" fill="none" stroke="var(--mute)" stroke-width="1.5"/>
  <circle cx="285" cy="220" r="18" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"/>
  <text x="285" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">ΔP</text>
  <text x="285" y="254" text-anchor="middle" font-size="12" fill="var(--mute)">採樣管材質：PTFE / SUS（低吸附）</text>
</svg>
```

## [試車] 依題組與上圖實測數據，該化學濾網對氨氣（NH₃）的單次去除效率 $\eta$ 為多少 %？
level: 2
answer: 94 ± 1 %
> **正解 94 %**：依化學濾網單次去除效率公式 $\eta = (C_{\text{in}} - C_{\text{out}}) / C_{\text{in}} \times 100\%$。代入 $C_{\text{in}} = 40\text{ ppbv}$ 與 $C_{\text{out}} = 2.4\text{ ppbv}$，得 $\eta = (40 - 2.4) / 40 \times 100\% = 37.6 / 40 \times 100\% = \mathbf{94\%}$。一般新裝化學濾網對目標氣體單次去除率常見要求 ≥ 90–95%，此結果符合驗收基準。
> 出處：IEST-RP-CC008；ISO 14644-8。

## [試車] 在本案 L2 到場檢驗與 L4 現場採樣準備過程中，下列哪一項現場查驗處置正確？
level: 3
- [ ] L2 到場時若發現少數濾網鋁箔防潮包裝輕微破損且濕度指示劑變色，只要外觀無壓扁即可照常安裝
- [ ] 化學濾網剛裝填完成後應立即接上精密線上 IMS 儀器採樣，不可先用設計風量吹掃以免浪費濾網壽命
- [x] L2 須 100% 核對 COA 批號與保存期限並確認防潮包裝無漏氣；L4 採樣前須先於設計風量下吹掃清除包裝微塵再同步採樣
- [ ] 採樣時為了省去計算麻煩，僅需量測下游濃度即可直接認定去除率合格
> **正解 C**：L2 到場檢驗發現防潮袋破損或指示劑變色代表濾材已受潮或耗損，不得安裝；裝機後於 L4 正式採樣前，必須先於設計風量下穩定吹掃一段時間以清除包裝運輸產生的初期微塵，避免污染採樣管或 IMS 感測器。
> 受潮變色濾網已失效不可使用（A 錯）；未吹掃直接採樣會污染精密儀器（B 錯）；未測上游濃度無法計算去除率（D 錯）。
> 出處：IEST-RP-CC008；ASHRAE Guideline 0。

## [維運] 假設本案微影區除本段化學濾網外，另有局部設備誤用了「未改質活性碳」處理 VOCs。若某日值班人員發現該區活性碳段「出口 VOCs 濃度反而高於進口濃度」，最可能的原因為何？
level: 3
- [ ] 該活性碳濾網的初壓損設計過低，導致氣流速度太慢
- [x] 空調箱溫濕度異常升高或進口濃度驟降，導致物理吸附已捕集的 VOCs 發生「脫附（Desorption）」
- [ ] 活性碳與空氣中的氮氣發生化學反應生成更多 VOCs
- [ ] 上游 MERV 13 預過濾網效率過高，把氧氣完全攔截所致
> **正解 B**：未改質活性碳靠可逆物理吸附捕集有機物；當進氣溫度上升、相對濕度驟升（水氣競爭微孔）或進口濃度突然下降時，原本吸附在微孔內的有機物會重新釋放出來，出現出口濃度反高於進口濃度的「脫附」現象。
> 初壓損低與脫附無關（A 錯）；氮氣在常溫不會與活性碳反應生成 VOCs（C 錯）；MERV 13 無法攔截氣態氧氣（D 錯）。
> 出處：IEST-RP-CC008；ASHRAE Handbook（O&M）。

# /題組
