---
title: RDHx 背門熱交換器 · 露點 · 背壓
---

## [原理] 相較於「被動式」RDHx，關於「主動式」RDHx（門上附 EC 風扇）的特性，下列敘述何者正確？
level: 1
- [ ] 主動式不需任何電源與控制配線，現場維護最簡單
- [ ] 主動式會對伺服器造成更高的出口背壓，使伺服器風扇耗電大幅上升
- [x] 主動式以門上 EC 風扇克服盤管阻力，可使門前後接近零壓差，單門排熱能力較高（常見約 40–75 kW/櫃）
- [ ] 主動式因具備強制氣流，不需考慮露點控制，可直接通入 7 °C 冰水
> **正解 C**：被動式 RDHx 完全仰賴伺服器風扇推動空氣穿過盤管，盤管密度受限且會產生出口背壓；主動式由門上 EC 風扇承擔盤管空氣側阻力，並可依壓差或出風溫度調速，使門前後接近零壓差、降低對伺服器的影響，單門排熱能力也較高（依型錄）。
> A 錯在主動式需電源與控制器配線；B 錯在主動式是「降低」而非升高伺服器背壓；D 錯在主動式與被動式皆為無排水盤之顯熱乾盤管，同樣嚴禁低於露點結露。
> 出處：ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [原理] 設計 RDHx 防結露控制時，判斷「盤管進水溫度」必須高於機房最高露點加上安全餘裕（而非比較平均水溫或出水溫度），其主要原因是？
level: 1
- [ ] 盤管進水端管徑比較大，水流速度較慢容易積水
- [x] 盤管表面溫度最低的位置就在進水端，只要進水端表面低於露點就會開始凝水滴落
- [ ] 盤管吸熱後出水溫度通常比進水溫度更低
- [ ] 進水溫度直接決定了機櫃前方伺服器的進風相對濕度
> **正解 B**：RDHx 屬於只處理顯熱的乾盤管，通常未設正常集水盤與排水管。冷卻水吸熱後沿程升溫，因此整扇盤管表面溫度最低點就在進水端；只要進水端表面溫度低於機房空氣露點，水氣就會凝結並沿門板滴落威脅機櫃內電源與網路設備。
> A、C、D 均與熱傳方向及空氣濕度物理意義不符。
> 出處：ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》5th ed.。

## [原理] 某純氣冷機櫃裝設 RDHx，空氣側熱負載為 30 kW，伺服器總風量為 6,000 m³/h（取空氣 ρ·cp = 1.21 kJ/m³·K），機房進風溫度為 24.0 °C。請問伺服器排氣溫度（進入 RDHx 盤管前）約為多少 °C？
level: 1
answer: 38.9 ± 0.5 °C
> **正解 38.9 °C**：先將體積風量換算為 $\text{m}^3\text{/s}$：$\dot{V} = 6,000 / 3,600 \approx 1.667\text{ m}^3\text{/s}$。
> 依空氣顯熱公式計算伺服器溫升 $\Delta T = \frac{Q}{\rho \cdot c_p \cdot \dot{V}} = \frac{30}{1.21 \times 1.667} \approx 14.88\text{ K}$。
> 故伺服器排氣溫度 $T_{\text{排氣}} = 24.0 + 14.88 \approx \mathbf{38.88\text{ °C}}$。
> 出處：ASHRAE Handbook—Fundamentals；工程基準空氣顯熱公式。

## [原理] 在「DLC（冷板式液冷）＋ RDHx」混合部署的資料中心中，下圖呈現了兩者熱傳溫度鏈的差異。為什麼 DLC 的 TCS 供液與 RDHx 的供水通常無法共用同一套高溫水（例如 > 30 °C）？
level: 2
```svg
<svg viewBox="0 0 560 250" role="img" aria-label="DLC 冷板液冷與 RDHx 背門熱交換器溫度鏈對比示意圖">
  <rect x="0" y="0" width="560" height="250" fill="var(--bg)"/>
  <rect x="15" y="15" width="255" height="220" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="142" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">DLC 冷板迴路（可高溫水）</text>
  <rect x="40" y="65" width="90" height="45" rx="4" fill="var(--hot)" fill-opacity="0.15" stroke="var(--hot)"/>
  <text x="85" y="92" text-anchor="middle" font-size="12" fill="var(--ink)">晶片 70–85°C</text>
  <rect x="160" y="65" width="90" height="45" rx="4" fill="var(--warn)" fill-opacity="0.15" stroke="var(--warn)"/>
  <text x="205" y="92" text-anchor="middle" font-size="12" fill="var(--ink)">TCS 30–45°C</text>
  <line x1="130" y1="87" x2="160" y2="87" stroke="var(--ink)" stroke-width="2"/>
  <text x="142" y="145" text-anchor="middle" font-size="12" fill="var(--ok)">熱傳驅動溫差大（T晶片 − T水）</text>
  <text x="142" y="170" text-anchor="middle" font-size="12" fill="var(--mute)">支援 W32 / W40 高溫設施水</text>

  <rect x="290" y="15" width="255" height="220" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="417" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">RDHx 背門迴路（室溫中性）</text>
  <rect x="315" y="65" width="90" height="45" rx="4" fill="var(--hot)" fill-opacity="0.15" stroke="var(--hot)"/>
  <text x="360" y="92" text-anchor="middle" font-size="12" fill="var(--ink)">出風目標 24°C</text>
  <rect x="435" y="65" width="90" height="45" rx="4" fill="var(--cold)" fill-opacity="0.15" stroke="var(--cold)"/>
  <text x="480" y="92" text-anchor="middle" font-size="12" fill="var(--ink)">進水 16–20°C</text>
  <line x1="405" y1="87" x2="435" y2="87" stroke="var(--ink)" stroke-width="2"/>
  <text x="417" y="145" text-anchor="middle" font-size="12" fill="var(--cold)">須低於機房進風溫度才能降溫</text>
  <text x="417" y="170" text-anchor="middle" font-size="12" fill="var(--mute)">同時須 ≥ 露點 + 1–2 K 防結露</text>
</svg>
```
- [ ] 因為 RDHx 的水側工作壓力必須比 DLC 高十倍以上
- [x] 因為 DLC 晶片允許較高供液溫度（依 BOD），但 RDHx 進水必須「低於機房進風溫度」才能將排氣降回室溫中性
- [ ] 因為 RDHx 盤管只能使用乙二醇溶液，不能使用純水或處理水
- [ ] 因為 DLC 不需要熱交換器隔離，而 RDHx 必須直接連接冷卻水塔
> **正解 B**：RDHx 的熱傳目標是將伺服器排氣降回機房室溫（如 24 °C 室溫中性），熱力學上冷卻水進水溫度必須低於目標出風溫度（通常約 16–20 °C，且高於露點 + 1–2 K）。若通入超過 30 °C 的高溫 TCS 水，RDHx 不但無法將排氣降回 24 °C，反而可能加熱機房空氣。因此兩者常由不同 CDU 或不同水溫系統供應。
> A、C、D 均為錯誤觀念。
> 出處：ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [設計] 某機櫃總 IT 功率為 120 kW，在案場 TCS 水溫條件下，伺服器廠商提供液冷捕捉比例為 80%，其餘 20% 空氣側殘熱由 RDHx 處理。若 RDHx 水側設計溫差 ΔT = 5 K（純水，Q = 1.163 × V × ΔT），則每扇門所需水流量約為多少 m³/h？
level: 2
answer: 4.13 ± 0.1 m³/h
> **正解 4.13 m³/h**：先計算 RDHx 須負擔的空氣側殘熱 $Q_{\text{門}} = 120 \times (1 - 0.80) = 24\text{ kW}$。
> 代入水側熱量公式 $V = \frac{Q}{1.163 \times \Delta T} = \frac{24}{1.163 \times 5} = \frac{24}{5.815} \approx \mathbf{4.127\text{ m}^3\text{/h}}$（約 68.8 L/min）。
> 設計混合櫃時不可套用固定殘熱比例，須依案場實際 TCS 供液溫度下的捕捉率計算。
> 出處：ASHRAE Handbook—Fundamentals；RDHx 工程選型實務。

## [設計] 承接 30 kW 空氣側負載之 RDHx 選型計算：已知機房進風溫度為 24.0 °C、伺服器排氣進入 RDHx 前溫度為 38.9 °C、盤管進水溫度設定為 18.0 °C。若要達成「室溫中性（出風溫度 = 24.0 °C）」目標，且以空氣側為最小熱容量流率（Cmin），則該盤管所需的最小熱交換效能 ε（Effectiveness）約為多少 %？
level: 3
answer: 71.3 ± 1 %
> **正解 71.3 %**：熱交換器效能定義為實際熱傳溫差與最大可能溫差（入口氣水溫差）之比值：
> $\varepsilon = \frac{T_{\text{排氣}} - T_{\text{出風}}}{T_{\text{排氣}} - T_{\text{進水}}} = \frac{38.9 - 24.0}{38.9 - 18.0} = \frac{14.9}{20.9} \approx 0.7129$，即 **71.3%**。
> 若水側流量偏小導致水側成為 $C_{\min}$，或進水溫度因防露點被迫調高，則須更高階的盤管設計或提高風量/水量才能達到室溫中性。
> 出處：ASHRAE Handbook—Fundamentals；RDHx 選型計算模型。

## [設計] 設計 RDHx 與機櫃及機房空調的界面時，下列哪些做法是正確的？（複選）
level: 2
- [x] 機櫃須配置空 U 位盲板、側封與頂底封，防止熱風繞過盤管或由背壓推回冷通道
- [x] 須檢討滿水狀態的門片重量對機櫃鉸鏈、高架地板載重及開門後走道淨寬的影響
- [x] 每扇門應配置獨立供回水隔離閥與流量平衡閥（或 PICV），並於機櫃底部設漏水偵測
- [ ] RDHx 門片可同時負責機房外氣除濕與加濕控制，故機房不需另設精密空調或外氣空調箱
- [ ] 若為雙排機櫃共用通道，可將所有機櫃的 RDHx 串聯在同一組平衡閥上以節省成本
> **正解 A、B、C**：機櫃封閉決定 RDHx 實際捕捉率（A 對）；滿水門重與開門深度影響結構與維修走道淨寬（B 對）；每門獨立隔離閥與漏水偵測可避免單門滲漏影響全排運轉（C 對）。
> D 錯在 RDHx 是顯熱乾盤管，不處理潛熱與機房外殼得熱，仍須搭配少量機房空調與 MAU 控濕；E 錯在串聯會導致水溫累加與壓降倍增，使下游門防結露與能力嚴重失衡。
> 出處：ASHRAE Handbook—HVAC Applications「Data Centers and Telecommunication Facilities」。

## [設計] 在什麼前提條件下，RDHx 才可考慮「直接連接中央冰水」而不經過 CDU 二次側熱交換？
level: 2
- [ ] 只要冰水主機變頻器效率夠高，即可直接通入 7 °C 冰水
- [x] 只有在中央冰水供水溫度「全年」皆高於機房最高露點加上安全餘裕，且設有低水溫連鎖自動關閉 RDHx 保護時才可考慮
- [ ] 只要在門底加裝一塊海綿吸濕墊，即可直接接 7 °C 冰水
- [ ] 只要採用被動式 RDHx 就可以直接接低溫冰水，主動式才需要 CDU
> **正解 B**：RDHx 沒有集水盤排水設計，一旦盤管表面低於機房露點就會凝水滴入機櫃。唯有當中央高溫冰水供水溫度全年均高於「機房最壞情境最高露點 + 1–2 K 餘裕」，並具備水溫過低時自動關斷保護連鎖時，才可考慮不經 CDU 直供。
> A、C、D 均忽略了低於露點結露的致命風險。
> 出處：ASHRAE TC 9.9 液冷指引；RDHx 設計實務。

## [送審] 審查「被動式 RDHx」送審選型報告時，若廠商僅附上型錄最大能力值（預設高風量條件），業主方審查應要求補充什麼？
level: 2
- [ ] 要求廠商直接將盤管鰭片密度加倍以提高換熱能力
- [x] 要求以「案場伺服器廠商提供的實際風量與排氣溫度」重新計算能力、出風溫度與空氣側阻力，並請伺服器廠商確認背壓可接受
- [ ] 要求將被動門直接接上 7 °C 冰水以補償能力不足
- [ ] 只要確認門片重量低於高架地板設計載重即可核准
> **正解 B**：被動門型錄標稱能力常於高風量理想條件下測得；當案場伺服器實際風量較小時，排氣溫度與盤管效能都會改變，且空氣側阻力約與風量的 1.5–2 次方成正比，必須依案場伺服器資料重算並確認背壓不影響伺服器風扇壽命與散熱。
> A 盲目加密鰭片會急遽拉高背壓；C 會導致嚴重結露；D 未檢核熱工與背壓性能。
> 出處：業主方送審審查實務；ASHRAE TC 9.9。

## [送審] 審查 RDHx 配套 CDU 的「露點追蹤控制邏輯」時，下列哪一項審查重點正確？
level: 2
- [ ] 應以機房全年平均濕度計算露點作為供水下限，不需加任何控制餘裕
- [ ] 當機房露點感測器故障或斷線時，應將二次側供水溫度降至最低以保護晶片
- [x] 二次側供水溫度設定應為「固定設定與（露點＋餘裕）兩者取較高值」，且露點感測器故障時應將供水溫度提升至安全上限
- [ ] 只要一次側有穩定冰水供應，二次側就不需要設定供水溫度下限
> **正解 C**：露點感測器故障、飄移或機房濕度失控時，系統必須採取「防結露失效安全（fail-safe）」策略，自動發報並將二次側供水溫度提升至安全高水溫上限，避免在失去監測期間於機櫃上方產生凝結水。
> A 忽略了梅雨季或外氣除濕異常的最壞情境；B 故障時降溫會直接引發全區大結露；D 沒有下限保護極度危險。
> 出處：業主方送審審查實務；ASHRAE TC 9.9 Thermal Guidelines。

## [送審] 業主方審查「主動式 RDHx」送審文件與圖面界面時，下列哪些審查要求是正確的？（複選）
level: 3
- [x] 須檢附單顆 EC 風扇故障時的剩餘能力（N+1 或降載值），以及風扇電源完全中斷時轉為被動模式的剩餘能力與背壓
- [x] 平面圖面須標明 RDHx 門開啟 90° 或 120° 後的走道淨寬，確認不影響對面機櫃維修或逃生通道
- [x] 主動門電源、雙電源切換及與氣體滅火/偵煙氣流相關之資料，須於審查意見中標註「請電氣/消防專業另行審查」
- [ ] 主動門不需提供系統耐壓校核，因二次側水壓永遠由泵浦變頻器自動歸零
- [ ] 送審僅需提供單一額定工況點的能力表，不需檢附不同進水溫度與風量的性能曲線
> **正解 A、B、C**：主動門須驗證單扇故障與全斷電失電模式（A 對）；背門較厚，須核對開門後走道淨寬（B 對）；電氣與消防專業分工須於業主意見中明確標註另審（C 對）。
> D 錯在盤管與軟管設計耐壓仍須大於「靜水頭 + 泵浦關斷揚程」；E 錯在必須檢附多點性能曲線供部分負載查核。
> 出處：業主方送審審查實務；ASHRAE Handbook—HVAC Applications。

## [施工] RDHx 施工安裝過程中，有一項重要的 Hold Point（停檢點）要求「二次側主管沖洗完成並確認清潔度合格後，才可接上 RDHx 門」，其最主要的原因是？
level: 1
- [ ] 避免 RDHx 門片外殼在沖洗過程中生鏽
- [ ] 因為 RDHx 門片規定必須等到 IT 伺服器全部交機後才能裝上機櫃
- [x] 門盤管流道細小，管路內的焊渣與雜質一旦進入極難清除，會造成局部堵塞與能力不足
- [ ] 避免沖洗水的溫度把門上烤漆融化
> **正解 C**：施工沖洗期間應以臨時旁通短管（jumper）代替 RDHx 門，待二次側主管與分歧管沖洗並清潔過濾器至無雜質、經監造或 CxA 簽認 Hold Point 後，才可拆除旁通連接軟管與 RDHx 門。
> A、B、D 均非此停檢點之核心工程原因。
> 出處：原廠 IOM 通則；ASHRAE TC 9.9 液冷指引。

## [施工] 下圖為 RDHx 現場施工安裝查驗示意圖，圖中標示 ①～④ 四處施工細節，請問哪一處屬於施工缺失，必須要求現場改善？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="RDHx 背門與軟管排氣施工安裝查驗示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <rect x="170" y="55" width="130" height="190" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="235" y="145" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">IT 機櫃</text>
  <rect x="300" y="55" width="42" height="190" rx="3" fill="var(--brand)" fill-opacity="0.15" stroke="var(--brand)" stroke-width="2"/>
  <text x="321" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)" transform="rotate(-90 321 150)">RDHx 背門</text>
  <rect x="176" y="70" width="32" height="18" fill="var(--mute)" opacity="0.5"/>
  <circle cx="115" cy="79" r="11" fill="var(--brand)"/>
  <text x="115" y="83" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <text x="110" y="105" text-anchor="middle" font-size="12" fill="var(--ink)">空U位盲板與側封已裝妥</text>
  <line x1="321" y1="55" x2="321" y2="35" stroke="var(--ink)" stroke-width="2"/>
  <circle cx="321" cy="35" r="5" fill="var(--ok)"/>
  <circle cx="355" cy="35" r="11" fill="var(--brand)"/>
  <text x="355" y="39" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <text x="372" y="39" font-size="12" fill="var(--ink)">盤管頂部設可操作排氣閥</text>
  <line x1="342" y1="220" x2="455" y2="220" stroke="var(--hot)" stroke-width="3"/>
  <circle cx="460" cy="220" r="6" fill="var(--hot)"/>
  <circle cx="430" cy="185" r="11" fill="var(--brand)"/>
  <text x="430" y="189" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <text x="445" y="250" text-anchor="middle" font-size="12" fill="var(--hot)">軟管拉緊無弧度且重量掛在快接頭</text>
  <line x1="170" y1="252" x2="345" y2="252" stroke="var(--dp)" stroke-width="2.5" stroke-dasharray="4 3"/>
  <circle cx="115" cy="252" r="11" fill="var(--brand)"/>
  <text x="115" y="256" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
  <text x="110" y="276" text-anchor="middle" font-size="12" fill="var(--ink)">門底與分歧管設漏液線</text>
</svg>
```
- [ ] ① 裝門前已完成機櫃空 U 位盲板與側封板安裝
- [ ] ② 盤管頂部最高點設置可正常操作之手動排氣閥
- [x] ③ 軟管長度不足拉緊無預留弧度，且軟管重量直接懸掛於快接頭上
- [ ] ④ 沿機櫃底部與分歧管下方佈設漏水偵測感應線
> **正解 C**：標示 ③ 處軟管拉緊無自然垂度，在人員開關門全行程測試時會直接扭轉並拉扯快接頭與密封環，且重量掛在快接頭上極易引發慢漏滴水；必須以適當固定夾承擔軟管重量，並實測開門至最大角度全程不扭轉、不拉扯。
> ①、②、④ 皆為標準正確的現場施工項目。
> 出處：原廠 IOM 通則；RDHx 施工查驗實務。

## [施工] 為什麼 RDHx 在裝門之前，必須先把機櫃空 U 位的盲板、側封與線纜孔刷毛封板安裝完成？
level: 2
- [ ] 為了減少機櫃內部的靜電累積
- [x] 因為背門會產生空氣側阻力（背壓），若機櫃未封閉好，熱排氣會順縫隙被推回冷通道造成伺服器進風升溫
- [ ] 為了增加 RDHx 門片鉸鏈的結構承重能力
- [ ] 為了讓盤管進水溫度可以低於機房露點而不結露
> **正解 B**：機櫃內部密封（盲板、側封、刷毛封板）與門框密封條是 RDHx 發揮排熱比例的前提。存在縫隙時，被動門背壓會把熱排氣壓回機櫃前方冷通道，或讓熱風繞過盤管直接進入機房。
> A、C、D 均非機櫃封閉的熱氣流工程原因。
> 出處：ASHRAE Handbook—HVAC Applications；原廠 IOM 通則。

## [試車] L5 假負載整合測試時，實測某扇 RDHx 門的水側（純水）流量為 4.8 m³/h，進水溫度 18.0 °C、出水溫度 23.2 °C。請問該門實際排熱量約為多少 kW？
level: 2
answer: 29.0 ± 0.5 kW
> **正解 29.0 kW**：依水側熱量公式 $Q\text{ [kW]} = 1.163 \times V\text{ [m}^3\text{/h]} \times \Delta T\text{ [K]}$，代入數值：
> $Q = 1.163 \times 4.8 \times (23.2 - 18.0) = 1.163 \times 4.8 \times 5.2 \approx \mathbf{29.03\text{ kW}}$。
> 試車驗收時須確認此水側實測排熱量 ≥ 選型報告設計值，並符合容許誤差規範。
> 出處：ASHRAE Guideline 1.1；工程基準水側熱量公式。

## [試車] RDHx 現場驗收測試（L5）時，為什麼規範建議「以水側計算排熱能力，以空氣側確認溫度分佈」？
level: 2
- [ ] 因為水側溫度計不需要定期校正即可直接使用
- [x] 因為門出風溫度沿高度與寬度分佈不均且風量難精測，水側流量計與進出水溫差較準確，而空氣側上中下分佈可揪出氣鎖或水量不足
- [ ] 因為機房白區內空氣側無法使用任何手持儀器量測溫度
- [ ] 因為水側排熱能力永遠大於空氣側計算值的兩倍
> **正解 B**：背門出風溫度沿門高度與寬度分佈不均，若只靠少數幾點空氣溫度反算排熱能力誤差極大；水側流量計搭配進出水溫度計的熱量計算準確度遠高於空氣側，而空氣側上、中、下三點量測則專門用於檢查盤管是否局部氣鎖或分流不均。
> A、C、D 均為錯誤陳述。
> 出處：ASHRAE Guideline 0 / Guideline 1.1；RDHx 試車程序。

## [維運] 維運巡檢時發現某扇 RDHx 門「出風溫度高於室溫」，若量測水側數據發現兩種不同情況：(甲) 水側 ΔT 異常偏大、(乙) 水側 ΔT 異常偏小，最可能的原因分別是？
level: 1
- [ ] (甲) 盤管上段氣鎖；(乙) 伺服器熱負載大幅增加
- [x] (甲) 該門水量不足（如閥未全開或過濾器半堵）；(乙) 盤管鰭片髒污、氣鎖或機櫃旁通嚴重導致無法換熱
- [ ] (甲) 盤管進水溫度過低；(乙) 主動門 EC 風扇轉速過高
- [ ] 兩者皆代表機房露點過高且冷卻水塔故障
> **正解 B**：在熱負載相同下，$\Delta T = Q / (1.163 \cdot V)$。當出風熱且水側 ΔT 異常偏大（甲），代表流經該門的水量不足；當出風熱但水側 ΔT 卻異常偏小（乙），代表水有流過但無法有效吸熱，主因為盤管鰭片積塵髒污、盤管氣鎖或機櫃密封不良熱風旁通。
> A、C、D 均混淆了水量不足與換熱失效的水側溫差特徵。
> 出處：原廠保養手冊通則；ASHRAE/ACCA Standard 180。

# 題組：某資料中心 RDHx 試車出風異常與維運結露事件案例
某資料中心高密度機櫃列採用 RDHx 搭配專用 CDU（具備多點露點追蹤功能，設計餘裕為 +2.0 K，並設有每門獨立隔離閥、平衡閥與底部漏液偵測）。下圖左為 L5 假負載試車時量測某扇背門的「垂直方向出風溫度分佈圖」，下圖右為交機維運期間某日梅雨季外氣空調異常時，於該列監測到的水溫與露點紀錄。
```svg
<svg viewBox="0 0 560 270" role="img" aria-label="RDHx 試車上中下出風溫度分佈與維運結露事件對比圖">
  <rect x="0" y="0" width="560" height="270" fill="var(--bg)"/>
  <rect x="15" y="15" width="255" height="240" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="142" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">L5 試車：背門出風高度分佈</text>
  <rect x="45" y="65" width="45" height="150" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="67" y="95" text-anchor="middle" font-size="12" fill="var(--hot)">上段</text>
  <text x="67" y="145" text-anchor="middle" font-size="12" fill="var(--ok)">中段</text>
  <text x="67" y="195" text-anchor="middle" font-size="12" fill="var(--ok)">下段</text>
  <rect x="115" y="80" width="125" height="22" fill="var(--hot)"/>
  <text x="180" y="95" text-anchor="middle" font-size="12" fill="var(--bg)">31.5°C（偏熱）</text>
  <rect x="115" y="130" width="80" height="22" fill="var(--ok)"/>
  <text x="155" y="145" text-anchor="middle" font-size="12" fill="var(--bg)">23.8°C</text>
  <rect x="115" y="180" width="80" height="22" fill="var(--ok)"/>
  <text x="155" y="195" text-anchor="middle" font-size="12" fill="var(--bg)">23.5°C</text>
  <text x="142" y="240" text-anchor="middle" font-size="12" fill="var(--mute)">機房設計進風溫度 = 24.0°C</text>

  <rect x="290" y="15" width="255" height="240" rx="8" fill="var(--panel)" stroke="var(--line)"/>
  <text x="417" y="38" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">維運事件：門底出現積水</text>
  <rect x="315" y="65" width="205" height="45" rx="4" fill="var(--bg)" stroke="var(--line)"/>
  <text x="417" y="84" text-anchor="middle" font-size="12" fill="var(--ink)">CDU 二次側供水溫度：17.5°C</text>
  <text x="417" y="102" text-anchor="middle" font-size="12" fill="var(--hot)">機房現場實測露點：18.2°C</text>
  <rect x="315" y="125" width="205" height="55" rx="4" fill="var(--hot)" fill-opacity="0.12" stroke="var(--hot)"/>
  <text x="417" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">現象：多扇門板表面凝水滴落</text>
  <text x="417" y="168" text-anchor="middle" font-size="12" fill="var(--ink)">接頭擦乾後無水珠滲出</text>
  <text x="417" y="215" text-anchor="middle" font-size="12" fill="var(--mute)">發現露點追蹤模式被切為手動固定 17.5°C</text>
</svg>
```

## [試車] 觀察上圖左的 L5 試車出風溫度量測結果（下段與中段約 23.5–23.8 °C 達室溫中性，但上段明顯偏熱至 31.5 °C），最可能的原因與試車人員應優先執行的處置為何？
level: 3
- [ ] 代表該門整扇水側平衡閥被完全關閉，應立即更換整扇 RDHx 門
- [x] 代表盤管上段發生氣鎖（空氣滯留阻礙水流），應開啟門頂排氣閥徹底排氣並複測水量
- [ ] 代表該機櫃伺服器上方沒有安裝電源線，應請 IT 人員關機重開
- [ ] 屬於被動式 RDHx 的正常物理現象，無需處理即可簽認驗收
> **正解 B**：下段與中段出風正常而「僅上半部明顯偏熱」，是盤管高點未排氣造成上段氣鎖（Air Lock）的典型特徵，空氣佔據上段盤管使冷卻水無法流過。應立即由門頂排氣閥排氣並確認水量平衡（常見容許 ±10%）。
> A 錯在若平衡閥全關則上中下三段皆會偏熱；C 無關；D 錯在試車上中下三點分佈不均不可直接驗收。
> 出處：ASHRAE Guideline 1.1；RDHx 試車程序。

## [維運] 維運人員現場發現門底有水，依上圖右的數據判斷（供水 17.5 °C 低於機房露點 18.2 °C、接頭擦乾無滲出，且露點追蹤被切為手動固定值），正確的第一時間處置順序應為何？
level: 3
- [ ] 立即將盤管進水溫度再調低至 14 °C，加速冷卻以降低機房空氣露點
- [ ] 先擦乾地面並復歸 BMS 漏水警報，繼續觀察一週再說
- [x] 先保護設備（必要時關隔離閥並通知 IT），隨即提高二次側供水溫度至露點以上（如 ≥ 20.2 °C）確認無凝水後，再復原露點追蹤並檢修外氣除濕
- [ ] 立即關閉整座資料中心的中央冰水主機與冷卻水塔
> **正解 C**：由數據可明確區分這是「結露事件」（供水 17.5 °C < 露點 18.2 °C）而非快接頭滲漏。處置順序為：保護 IT 設備 → 提高供水溫度至「實測露點 + 2 K 餘裕」以上消除凝水 → 切回自動露點追蹤並排查外氣空調除濕與門禁異常。
> A 調低水溫會讓結露更嚴重；B 擦乾復歸無法阻止持續凝水；D 關閉全場冷源會造成全機房過熱當機。
> 出處：原廠保養手冊通則；ASHRAE TC 9.9。

## [維運] 承上題，若未來機櫃從純氣冷伺服器更換為高密度 DLC 混合液冷伺服器時，針對既有的 RDHx 與維運設定，工程師必須重新檢核哪些項目？（複選）
level: 3
- [x] 依案場 TCS 水溫下的實際液冷捕捉率，重新計算殘餘空氣側熱負載與 RDHx 所需水量
- [x] 確認新伺服器的實際風量、排氣溫度及對被動門出口背壓的接受度
- [ ] 直接沿用原氣冷機櫃的 RDHx 設定與平衡閥開度，不需任何重新評估
- [ ] 因導入 DLC 後空氣側熱量減少，可直接關閉機櫃底座漏水偵測與每門隔離閥
> **正解 A、B**：更換伺服器或導入 DLC 時，捕捉比例隨 TCS 水溫改變，風量與排氣溫也與舊機型不同，必須重算殘熱與背壓（A、B 對）。
> C 錯在直接沿用舊設定可能導致能力不足或背壓過高；D 錯在 RDHx 仍有水路經過機櫃，漏液偵測與隔離閥絕不可關閉。
> 出處：ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》。

# /題組
