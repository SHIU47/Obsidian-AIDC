---
title: 蓄冷 / 緩衝水槽
---

## [原理] 蓄冷水槽中，「斜溫層品質因數（FOM）」代表的工程意義為何？
level: 1
- [ ] 水槽耐壓等級與系統最高工作壓力的比值
- [x] 實測可用蓄冷量與理論滿槽蓄冷量（無混合活塞流）的比值
- [ ] 水槽內壁表面積與幾何總體積的比值
- [ ] 冰水循環泵效率與變頻馬達效率的乘積
> **正解 B**：FOM（Figure of Merit）反映冷熱水交界「斜溫層（Thermocline）」的混合與熱傳導損失；設計良好的立式分層蓄冷槽 FOM 通常可達 0.80–0.90。
> 槽體耐壓屬壓力容器設計壓力範疇（A 錯）；表面積與體積比影響保溫得熱而非分層效率（C 錯）；泵浦與馬達效率乘積為水力機械總效率，與槽體分層無關（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Thermal Storage」。

## [原理] 某資料中心冷負載為 5,000 kW，系統可用設計溫差 ΔT = 6 K，需求斷電 Ride-through 時間為 12 分鐘。在不計 FOM 與死水區折減下，理論淨有效水容積 $V_{\text{net}}$ 約為多少 m³？（水以 $\rho \approx 998\text{ kg/m}^3$、$c_p \approx 4.18\text{ kJ/kg}\cdot\text{K}$，$Q\text{ [kW]} = 1.163 \times V\text{ [m}^3\text{/h]} \times \Delta T\text{ [K]}$ 計）
level: 2
answer: 143.3 ± 2 m³
> **正解 143.3 m³**：先計算所需蓄冷量 $E = 5,000 \times (12 / 60) = 1,000\text{ kWh}$。再代入體積公式 $V_{\text{net}} = E / (1.163 \times \Delta T) = 1,000 / (1.163 \times 6) = 1,000 / 6.978 \approx 143.3\text{ m}^3$。
> 實務選型時不可直接以 $V_{\text{net}}$ 當作水槽總容積，仍須再除以 $\text{FOM} \times (1 - d)$。
> 出處：ASHRAE Handbook—Fundamentals；ASHRAE Cool Thermal Storage Guide。

## [原理] 下圖為相同幾何容積的兩座蓄冷/緩衝水槽在定負載放冷期間的「出水溫度 vs. 時間」變化曲線。下列判讀何者正確？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="分層蓄冷槽與混合式緩衝槽放冷出水溫度比較曲線圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <path d="M75 35V245H515" fill="none" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="75" y1="125" x2="515" y2="125" stroke="var(--warn)" stroke-width="1.6" stroke-dasharray="6 4"/>
  <text x="510" y="117" text-anchor="end" font-size="12" fill="var(--warn)">末端最高容許供水溫度</text>
  <path d="M75 215 L255 215 Q285 215 305 160 Q325 100 365 75 L485 75" fill="none" stroke="var(--cold)" stroke-width="2.6"/>
  <path d="M75 215 L445 65" fill="none" stroke="var(--hot)" stroke-width="2.6"/>
  <text x="372" y="64" font-size="13" font-weight="700" fill="var(--cold)">曲線甲</text>
  <text x="452" y="68" font-size="13" font-weight="700" fill="var(--hot)">曲線乙</text>
  <text x="295" y="282" text-anchor="middle" font-size="13" fill="var(--ink)">放冷時間 (min)</text>
  <text x="24" y="140" text-anchor="middle" font-size="13" fill="var(--ink)" transform="rotate(-90 24 140)">槽體出水溫度 (°C)</text>
  <text x="68" y="218" text-anchor="end" font-size="12" fill="var(--mute)">T_supply</text>
  <text x="68" y="79" text-anchor="end" font-size="12" fill="var(--mute)">T_return</text>
  <circle cx="295" cy="185" r="5" fill="var(--brand)"/>
  <text x="245" y="180" font-size="12" fill="var(--brand)">斜溫層穿破</text>
</svg>
```
- [x] 曲線甲代表具備良好低速擴散器的分層蓄冷槽，出水維持穩定直到斜溫層穿破
- [ ] 曲線乙代表立式高徑比分層蓄冷槽，因分層良好使溫度平滑上升
- [ ] 曲線甲可撐時間只能以末端允許溫升 $\Delta T_{\text{allow}}$ 計算，不可用系統溫差
- [ ] 曲線乙因無擴散器阻力，相同容積下可撐至容許上限的時間必長於曲線甲
> **正解 A**：分層蓄冷槽在斜溫層抵達底部出口前，出水溫度幾乎維持在設計供水溫度（曲線甲前段水平），直到斜溫層穿破才急劇上升，因此可用 $\Delta T_{\text{load}} \times \text{FOM}$ 計算有效蓄冷量。
> 曲線乙整槽水混合、出水隨時間線性升溫，代表混合式緩衝槽（B 錯）；只能用末端允許溫升 $\Delta T_{\text{allow}}$ 計算的是曲線乙的混合槽（C 錯）；相同幾何容積下，分層槽可撐時間通常比混合槽多約 55%（D 錯）。
> 出處：ASHRAE Cool Thermal Storage Guide；系統分層特性比較。

## [原理] 為了在立式蓄冷槽內維持清晰的斜溫層（避免冷熱水劇烈混合），上下端擴散器出口流速通常應如何控制？
level: 1
- [ ] 流速越高越好（大於 3 m/s）以增加對流換熱
- [x] 維持極低流速（通常 ≤ 0.3 m/s）並水平均勻分散，使浮力大於慣性力
- [ ] 只有底部需要安裝擴散器，頂部直接以法蘭開孔進水即可
- [ ] 必須在槽內加裝電動攪拌器以維持上下水溫均勻
> **正解 B**：維持斜溫層的核心原則是降低動量擾動，使冷熱水密度差產生的浮力大於水流慣性力；經驗上擴散器出口流速常限制在 ≤ 0.3 m/s，且須水平均勻分散。
> 高流速射流會直接沖散斜溫層導致 FOM 暴跌（A 錯）；頂部回水若直接法蘭進水同樣會形成向下射流破壞分層，上下端均須設擴散器（C 錯）；攪拌器會徹底破壞分層（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Thermal Storage」。

## [設計] 某混合式緩衝槽（無擴散器）幾何容積為 200 m³，系統冷負載 5,000 kW、系統供回水溫差 $\Delta T_{\text{load}} = 6\text{ K}$，末端設備允許的供水溫升 $\Delta T_{\text{allow}} = 3\text{ K}$。當冰機停機且泵浦持續運轉時，此槽約可撐幾分鐘？
level: 3
answer: 8.4 ± 0.3 min
> **正解 8.4 min**：混合式緩衝槽放冷時整槽水一起線性升溫，可用溫差必須採用末端允許溫升 $\Delta T_{\text{allow}} = 3\text{ K}$，不可誤用系統設計溫差 $\Delta T_{\text{load}} = 6\text{ K}$。代入公式 $t = V \times 1.163 \times \Delta T_{\text{allow}} / Q \times 60 = 200 \times 1.163 \times 3 / 5,000 \times 60 \approx 8.37\text{ min}$（約 8.4 分鐘）。
> 若誤用 6 K 計算會得到 16.7 分鐘，將可用時間高估約一倍。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment；緩衝槽熱容計算。

## [設計] 承前述 5,000 kW、12 分鐘、$\Delta T = 6\text{ K}$ 的資料中心分層蓄冷槽需求（理論淨有效水容積 $V_{\text{net}} = 143.3\text{ m}^3$），若設計採 $\text{FOM} = 0.80$，且上下擴散器死水區合計佔總容積 $10\%$，則槽體所需幾何總容積 $V_{\text{total}}$ 約為多少 m³？
level: 2
answer: 199 ± 3 m³
> **正解 199 m³**：計入斜溫層品質因數 FOM 與死水區比例 $d$ 後，總幾何容積 $V_{\text{total}} = V_{\text{net}} / (\text{FOM} \times (1 - d)) = 143.31 / (0.80 \times (1 - 0.10)) = 143.31 / 0.72 \approx 199.04\text{ m}^3$。
> 實務設計上裕度僅於此處套用一次，不可重複疊乘倍數；且滿水重量約 200 公噸，須於結構設計階段提出載重需求。
> 出處：ASHRAE Cool Thermal Storage Guide。

## [設計] 觀察下圖立式分層蓄冷槽構造示意圖，圖中標示為「B」與「C」的元件，其主要設計功能依序為何？
level: 2
```svg
<svg viewBox="0 0 560 320" role="img" aria-label="立式分層蓄冷槽構造與附件示意圖">
  <rect x="0" y="0" width="560" height="320" fill="var(--bg)"/>
  <rect x="190" y="55" width="160" height="215" rx="18" fill="var(--panel)" stroke="var(--ink)" stroke-width="2.2"/>
  <line x1="190" y1="155" x2="350" y2="155" stroke="var(--brand)" stroke-width="2" stroke-dasharray="5 3"/>
  <rect x="215" y="75" width="110" height="12" rx="4" fill="var(--hot)" fill-opacity="0.35" stroke="var(--hot)" stroke-width="1.6"/>
  <rect x="215" y="235" width="110" height="12" rx="4" fill="var(--cold)" fill-opacity="0.35" stroke="var(--cold)" stroke-width="1.6"/>
  <line x1="332" y1="70" x2="332" y2="250" stroke="var(--warn)" stroke-width="2.2"/>
  <circle cx="332" cy="95" r="3.5" fill="var(--warn)"/><circle cx="332" cy="130" r="3.5" fill="var(--warn)"/><circle cx="332" cy="165" r="3.5" fill="var(--warn)"/><circle cx="332" cy="200" r="3.5" fill="var(--warn)"/><circle cx="332" cy="235" r="3.5" fill="var(--warn)"/>
  <path d="M250 55V35H230" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <circle cx="225" cy="35" r="8" fill="var(--bg)" stroke="var(--ok)" stroke-width="2"/>
  <line x1="270" y1="270" x2="270" y2="295" stroke="var(--ink)" stroke-width="2"/>
  <text x="150" y="85" text-anchor="end" font-size="13" font-weight="700" fill="var(--hot)">A（頂部盤管/擴散器）</text>
  <line x1="156" y1="81" x2="213" y2="81" stroke="var(--hot)" stroke-width="1.4"/>
  <text x="382" y="165" font-size="13" font-weight="700" fill="var(--warn)">B（間距 0.5–1.0 m）</text>
  <line x1="337" y1="165" x2="378" y2="165" stroke="var(--warn)" stroke-width="1.4"/>
  <text x="206" y="39" text-anchor="end" font-size="13" font-weight="700" fill="var(--ok)">C（槽頂閥件）</text>
  <text x="284" y="294" font-size="13" font-weight="700" fill="var(--mute)">D（槽底排污閥）</text>
</svg>
```
- [x] B 為垂直多點溫度感測器（監測斜溫層與 SOC）；C 為真空破壞閥（防洩水負壓吸扁）
- [ ] B 為自動液位浮球開關（控制補水）；C 為安全洩壓閥（防止泵浦過壓）
- [ ] B 為垂直攪拌導流板（促進混合）；C 為動態定流量平衡閥（控制進水）
- [ ] B 為防凍電熱棒（維持槽溫）；C 為單向止回閥（防止水流倒灌）
> **正解 A**：垂直多點溫度感測器（B，常每隔 0.5–1.0 m 設一點）用來追蹤斜溫層位置並分段積分計算剩餘蓄冷量（SOC）；大型閉式鋼槽耐正壓遠高於耐負壓，槽頂必設足夠口徑的真空破壞閥（C）防止維修洩水時被大氣壓吸扁。
> 液位開關僅測單一液面而不沿高度等距佈設（B 選項錯）；分層槽嚴禁攪拌或加熱破壞斜溫層（C、D 選項錯）。
> 出處：ASHRAE Cool Thermal Storage Guide；大型儲槽機械附件設計實務。

## [設計] 比較資料中心常見的「串聯流經式（Flow-through）」與「並聯旁通式（Parallel）」蓄冷槽配置，下列敘述哪些正確？（複選）
level: 2
- [x] 串聯流經式因冰水持續流經槽體，斷電切換零延遲且天然具備防短週期緩衝功能
- [x] 串聯流經式槽體必須承受全系統工作壓力，且需設全流量三閥旁通組才能不停機檢修
- [x] 並聯旁通式可關閉支管閥隔離單槽維修，且可只讓部分流量進出槽體以利擴散器設計
- [ ] 並聯旁通式於斷電瞬間完全不需任何切換閥或備用泵啟動即可供冷
> **正解 A、B、C**：串聯式持續有冰水流經，斷電時零切換延遲並能穩定冰機進水溫度，但須為閉式壓力容器且需三閥旁通供檢修；並聯式容易隔離單槽且擴散器只需應對旁通流量，較易建立分層。
> 並聯旁通式於市電中斷瞬間必須依賴電動切換閥開啟或備用泵啟動，存在數秒至數十秒的切換反應時間（D 錯）。
> 出處：ASHRAE Handbook—HVAC Systems and Equipment「Thermal Storage」。

# 題組：某資料中心蓄冷水槽送審與試車案件（以下 3 題共用此情境）
某資料中心採多台立式閉式鋼製蓄冷槽並聯配置，系統設計供回水溫差 $\Delta T_{\text{load}} = 6\text{ K}$，末端最高允許溫升為 $3\text{ K}$。業主代表於審查承商送審文件及現場圖說時，發現以下幾項設計與文件問題。

## [送審] 審查蓄冷容量計算書與 GA 圖時，發現承商以 $\Delta T_{\text{load}} = 6\text{ K}$ 計算可撐時間，但 GA 圖內部未繪製上下擴散器，且僅於進出水法蘭各設一支溫度計。業主方最正確的審查意見為何？
level: 2
- [ ] 同意核定，因閉式壓力槽在低流速下自然會形成斜溫層，不需擴散器
- [x] 退回補正，指出未設擴散器即屬混合槽應改用允許溫升 3 K 重算，若採分層槽須補齊擴散器水力計算及垂直多點溫度計
- [ ] 僅要求於槽底加裝排污閥即可核定，溫度計位置不影響蓄冷容量
- [ ] 要求將進出水法蘭口徑縮小一半以增加射流速度，協助冷熱水對流
> **正解 B**：算式寫 $\Delta T_{\text{load}}$ 卻無擴散器與垂直溫度計，等於把混合槽當分層槽算，會高估可用時間；且僅看進出口溫度計無法得知斜溫層位置與 SOC，必須退回補正。
> 無擴散器時水流直衝造成劇烈混合（A 錯）；排污閥與分層性能無關（C 錯）；縮小管徑增加射流速度會更徹底破壞斜溫層（D 錯）。
> 出處：ASHRAE Cool Thermal Storage Guide；業主方送審審查實務。

## [送審] 檢核該閉式壓力蓄冷槽的「設計壓力」計算書時，下列哪一項壓力組合方式才符合工程審查原則？
level: 3
- [ ] 直接採用冰水系統正常運轉時的工作壓力即可
- [ ] 僅取系統靜水頭加上膨脹系統預壓，不需計入泵浦揚程
- [x] 須取槽位處最高靜水頭、泵浦關斷揚程（若在泵出口側）及膨脹系統預壓三者於最不利位置的疊加值
- [ ] 以槽體滿水後的高度水壓乘以 0.5 作為設計壓力
> **正解 C**：閉式壓力槽的設計壓力不可直接抄「系統工作壓力」，必須計入最不利位置之最高靜水頭、泵浦關斷揚程（Shut-off Head）與膨脹系統預壓之組合，並以此校核安全洩壓閥（PRV）設定與鋼板腐蝕裕度。
> 僅採工作壓力或漏計關斷揚程會導致泵浦關閥運轉或異常時槽體超壓（A、B 錯）；乘以 0.5 嚴重低估耐壓需求（D 錯）。
> 出處：ASME BPVC Sec. VIII 設計壓力概念；蓄冷槽送審審查準則。

## [送審] 審查大型密閉鋼製蓄冷槽結構與附件圖說時，下列哪一項安全與載重檢核若未檢附應予以退回？
level: 2
- [ ] 槽體外部油漆廠商的品牌型錄與色卡
- [x] 負壓條件檢核與頂部真空破壞閥（Vacuum Breaker）口徑計算，以及滿水操作重量與耐震錨栓結構計算書
- [ ] 人孔蓋螺絲的電鍍光澤度測試報告
- [ ] BMS 機櫃的室內裝修防火證明
> **正解 B**：大型薄壁圓筒鋼槽耐正壓遠高於耐負壓，洩水時若無足夠口徑的真空破壞閥極易被大氣壓吸扁變形；此外每 100 m³ 水即重 100 噸，滿水操作重量與耐震錨栓計算須由結構技師簽證確認。
> 油漆品牌色卡與螺絲光澤度非安全關鍵退件項（A、C 錯）；BMS 機櫃裝修非儲槽本體結構與負壓附件（D 錯）。
> 出處：AWWA D100 / ASME BPVC Sec. VIII；蓄冷槽送審清單。

# /題組

## [施工] 蓄冷水槽施工安裝階段，在「封閉人孔蓋」之前的關鍵查驗停留點（Hold Point）應確認下列何者？
level: 1
- [ ] 確認槽體外部保溫鋁皮的搭接方向與顏色標示
- [x] 依局限空間作業規定進入槽內（或以內視鏡），確認上下擴散器方向與水平度、開孔無焊渣堵塞、內壁塗裝補漆完整且無雜物
- [ ] 測試 BMS 網路交換器的封包傳輸速率
- [ ] 拆除槽底排污閥並接上永久排水管
> **正解 B**：擴散器若裝反、傾斜或被焊渣堵住，會直接毀掉分層效果，且封槽充水後極難發現與處理，因此人孔封閉前必設 Hold Point 拍照簽認。
> 保溫鋁皮與外部塗裝可於封槽試壓後檢查（A 錯）；網路速率與槽內分層無關（C 錯）；排污閥不可拆除（D 錯）。
> 出處：施工查驗實務；職安規則（局限空間作業）。

## [施工] 系統主幹管施工進行高速沖洗（Flushing）期間，對已就位的蓄冷水槽應採取何種保護措施？
level: 1
- [ ] 讓高速沖洗水流經蓄冷槽，順便利用大容積把槽內洗乾淨
- [x] 關閉蓄冷槽隔離閥改走臨時旁通管路，避免管路焊渣與泥沙沉積槽底或堵塞擴散器開孔
- [ ] 拆下槽頂安全洩壓閥與真空破壞閥作為沖洗排水口
- [ ] 只關閉底部擴散器閥門，讓水從頂部單向沖洗
> **正解 B**：主幹管施工殘留的焊渣與砂石一旦進入低流速的大容積水槽，就會直接沉澱在槽底並堵塞擴散器小孔，因此高速沖洗時必須將水槽完全隔離走旁通。
> 讓髒水流經水槽會造成無法清除的堵塞（A 錯）；拆下安全閥或單向進水皆無法保護內部擴散器且有安全風險（C、D 錯）。
> 出處：ASHRAE Cool Thermal Storage Guide；施工沖洗規範。

## [施工] 關於現場組焊與閉式蓄冷槽施工安裝之規定，下列敘述哪些正確？（複選）
level: 2
- [x] 現場組焊大型槽體時，壁板垂直度與真圓度須於組立過程逐圈量測，內壁焊道補漆須經乾膜厚與針孔測試
- [x] 上下接管、旁通閥組與隔離閥應設獨立支撐，不可將管重與熱應力直接加在槽體管口上
- [x] 垂直溫度感測器施工最常見「上下點接反」，安裝時須逐點核對高度編號與 BMS 點名順序一致
- [ ] 槽體滿水試水或洩水時應關閉頂部排氣閥與真空破壞閥，以加快抽水排空速度
> **正解 A、B、C**：現場組焊變形組完後幾乎無法修正，須逐圈量測並做補漆針孔測試；接管須設獨立支撐防管口應力；溫度計上下接反會讓 BMS 顯示的斜溫層方向顛倒、SOC 失真。
> 洩水時嚴禁關閉頂部排氣閥與真空破壞閥密閉抽水，否則槽內產生負壓會將鋼槽吸扁（D 錯）。
> 出處：ASME BPVC Sec. VIII；施工安裝實務。

## [試車] L4 放冷測試前，為何一定要用同一支經過校正的參考溫度計比對進出口及所有垂直溫度感測器？
level: 2
- [ ] 為了確認 BMS 網路線的訊號延遲時間是否小於 1 秒
- [x] 因為實測蓄冷量是流量與溫差的乘積，當系統 ΔT 僅 5–6 K 時，兩支溫度計各偏 0.2 K 就可能讓實測 FOM 偏差數個百分點
- [ ] 為了取代超音波流量計的流量校正報告
- [ ] 為了提高蓄冷槽內部的斜溫層熱傳導係數
> **正解 B**：實測容量積分公式 $E = \sum 1.163 \times V \times (T_{\text{in}} - T_{\text{out}}) \times \Delta t$ 對溫差誤差極為敏感；若 $\Delta T = 5\text{ K}$，進出口溫度計各自存在 0.2 K 反向誤差即造成 0.4 K（達 8%）的容量與 FOM 誤差。
> 參考溫度計比對是用於消除系統性溫差偏移，與網路延遲、流量校正或熱傳導無關（A、C、D 錯）。
> 出處：ASHRAE Guideline 1.1；Cx L4 試車實務。

## [試車] 某蓄冷槽理論滿槽儲冷量為 1,000 kWh，在 L4 定流量放冷測試中，測得平均流量為 600 m³/h、平均進出口溫差為 5.2 K，當出口水溫達容許上限時累計持續 14 分鐘。請問該槽實測 FOM 約為多少？
level: 2
answer: 0.85 ± 0.02
> **正解 0.85**：先計算實測可用釋冷量 $E = 1.163 \times 600 \times 5.2 \times (14 / 60) = 1.163 \times 600 \times 5.2 \times 0.2333 \approx 846.7\text{ kWh}$。再求實測品質因數 $\text{FOM} = E / \text{理論滿槽儲冷量} = 846.7 / 1,000 \approx 0.847$（約 0.85，符合常見 ≥ 0.80 驗收基準）。
> 計算時注意時間須由分鐘除以 60 換算為小時（h）。
> 出處：ASHRAE Cool Thermal Storage Guide；Cx L4 放冷測試計算。

## [試車] 資料中心執行 L5 全廠斷電 Ride-through 整合測試時，下列哪一項現場觀察代表整合測試成功？
level: 1
- [ ] 斷電後冰水泵停止運轉 5 分鐘以節省 UPS 電池容量，待發電機啟動後再送水
- [x] 市電中斷瞬間 UPS 維持水泵不斷流、蓄冷槽無縫接手供冷，直到發電機併聯且冰機重啟滿載期間，送往末端之冰水溫皆未超標且復電再充冷無跳機
- [ ] 斷電後蓄冷槽出口水溫立刻上升 10°C，表示槽內熱量已順利釋放
- [ ] 復電進入再充冷時，冰機因進水高溫過電流跳機一次後再手動復歸
> **正解 B**：完整 L5 Ride-through 驗證必須涵蓋「UPS 維持泵流 → 蓄冷槽無縫供冷 → 發電機併聯 → 冰機重啟滿載 → 末端水溫全程達標 → 復電再充冷不引發過電流跳機」。
> 冰水泵停轉或出口水溫飆升 10°C 會導致 IT 機房過溫宕機（A、C 錯）；再充冷跳機代表冰機緩載或再充冷流量上限設定失敗（D 錯）。
> 出處：ASHRAE Guideline 0；資料中心 Cx L5 整合測試實務。

## [維運] 下圖為某蓄冷槽放冷測試與日常演練期間記錄的垂直溫度剖面圖（從初始時間 $t_0$ 到 $t_2$）。若維運人員觀察到右圖的變化趨勢，下列診斷何者最正確？
level: 3
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="蓄冷槽垂直溫度剖面正常分層與失效對比圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <rect x="20" y="20" width="245" height="260" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="142" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">左圖：正常推移</text>
  <path d="M60 65V245H235" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
  <path d="M180 75 L180 95 Q180 115 100 120 L100 240" fill="none" stroke="var(--cold)" stroke-width="2.2"/>
  <path d="M180 75 L180 145 Q180 165 100 170 L100 240" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <path d="M180 75 L180 195 Q180 215 100 220 L100 240" fill="none" stroke="var(--hot)" stroke-width="2.2"/>
  <text x="195" y="110" font-size="12" fill="var(--cold)">t0</text>
  <text x="195" y="160" font-size="12" fill="var(--brand)">t1</text>
  <text x="195" y="210" font-size="12" fill="var(--hot)">t2</text>
  <text x="148" y="268" text-anchor="middle" font-size="12" fill="var(--mute)">溫度 (°C)</text>
  <text x="42" y="155" text-anchor="middle" font-size="12" fill="var(--mute)" transform="rotate(-90 42 155)">槽體高度</text>

  <rect x="295" y="20" width="245" height="260" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="417" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="var(--hot)">右圖：異常剖面</text>
  <path d="M335 65V245H510" fill="none" stroke="var(--ink)" stroke-width="1.6"/>
  <line x1="365" y1="75" x2="365" y2="240" stroke="var(--cold)" stroke-width="2.2"/>
  <line x1="415" y1="75" x2="415" y2="240" stroke="var(--brand)" stroke-width="2.2"/>
  <line x1="465" y1="75" x2="465" y2="240" stroke="var(--hot)" stroke-width="2.2"/>
  <text x="365" y="260" text-anchor="middle" font-size="12" fill="var(--cold)">t0</text>
  <text x="415" y="260" text-anchor="middle" font-size="12" fill="var(--brand)">t1</text>
  <text x="465" y="260" text-anchor="middle" font-size="12" fill="var(--hot)">t2</text>
  <text x="422" y="274" text-anchor="middle" font-size="12" fill="var(--mute)">溫度 (°C)</text>
</svg>
```
- [ ] 右圖代表槽體保溫效果極佳，全槽溫度分布極為均勻
- [x] 右圖顯示所有高度點幾乎同時同步升溫，代表內部擴散器失效或流速過高，分層已失敗並退化為混合槽
- [ ] 右圖顯示垂直溫度感測器上下點位接反，僅需修改 BMS 點表順序即可
- [ ] 左圖過渡帶平行下移，代表冷熱水已發生嚴重混合，應立即拆槽檢修
> **正解 B**：放冷時正常分層應如左圖呈現「上熱下冷、過渡帶平行向下推移」；若如右圖「所有高度幾乎同時同步升溫」，代表槽內未形成斜溫層（可能擴散器脫落、堵塞或流量過高偏流），槽體實際表現退化為混合槽，可撐時間將大幅縮水。
> 分層槽追求上下溫度分明而非全槽均勻升溫（A 錯）；溫度點接反會呈現斜溫層倒置而非垂直線同步右移（C 錯）；左圖正是健康的分層推移剖面（D 錯）。
> 出處：ASHRAE Cool Thermal Storage Guide；垂直溫度剖面判讀。

## [維運] 日常維運中，若發現 200 m³ 蓄冷槽在「待機滿冷狀態」下每日升溫超過 1 K（遠高於保溫得熱估算值約 0.17 K/日），最應優先檢查何處？
level: 2
- [ ] 調高冰水泵變頻器最低頻率以增加循環量
- [x] 觸摸並檢查並聯切換閥或隔離閥前後管溫差，確認閥門是否關閉不嚴發生「內漏」使熱回水滲入
- [ ] 關閉槽頂自動排氣閥以減少熱量散失
- [ ] 打開槽底排污閥長期連續排水降溫
> **正解 B**：保溫正常的 200 m³ 蓄冷槽待機得熱每天僅約 0.17 K；若出現每日升溫 1 K 以上，最常見原因就是並聯切換閥或隔離閥內漏，導致系統熱回水持續滲入槽內，其次才檢查局部保溫防潮層破損。
> 提高泵頻或關閉排氣閥無法阻止熱水滲漏且可能影響系統壓力（A、C 錯）；長期開排污閥會浪費系統水與藥劑（D 錯）。
> 出處：ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」。

## [維運] 某備用蓄冷槽於復電後進行「再充冷（Re-charging）」時，冰水主機屢次發生過電流跳機，同時槽底排污取樣發現水色呈紅褐色、濁度偏高。關於此兩項異常的正確處置為何？
level: 3
- [ ] 關閉冰機電流限制並全開再充冷閥門加速補冷，排污水濁度高代表水質富含礦物質屬正常現象
- [x] 設定再充冷流量上限並啟用冰機緩載（Soft Load）避免高溫回水灌入冰機；同時化驗總鐵離子並排程檢修內壁塗裝及系統水質
- [ ] 停止所有系統水泵運轉一週讓泥沙自然沉澱於槽底即可
- [ ] 將乙二醇溶液直接倒入槽頂人孔以抑制過電流與腐蝕
> **正解 B**：槽頂高溫回水若未限制流速直接灌入冰機，會造成蒸發器進水過溫、負載瞬間過大引發過電流跳機，須限制再充冷速率並啟用緩載／限電流；而蓄冷槽為全系統最低流速區，排污水呈紅褐色代表內壁塗裝破損或系統腐蝕產物沉積，應化驗鐵離子並檢修塗裝。
> 全開閥門會加劇跳機（A 錯）；停泵不處理無法消除腐蝕（C 錯）；任意倒入乙二醇會改變流體物性並破壞水質平衡（D 錯）。
> 出處：ASHRAE/ACCA Standard 180；蓄冷槽維運與故障排查實務。
