---
title: CDU 液冷分配單元 · Approach · FWS/TCS
---

## [原理] CDU 在液冷系統中把 FWS（一次側）與 TCS（二次側）以板式熱交換器隔開，最主要的原因為何？
level: 1
- [ ] 降低一次側水泵揚程需求，使廠務端不需配置變頻器
- [x] 隔離水質、壓力與冷卻液配方，保護高潔淨度與窄流道的冷板迴路
- [ ] 提高冷卻水塔的散熱效率，使冷卻水出水溫度低於濕球溫度
- [ ] 讓 FWS 與 TCS 可以共用同一套膨脹槽與自動補水系統
> **正解 B**：FWS 屬於大型廠務冷卻系統，水質潔淨度與系統工作壓力由廠務決定；TCS 直接流經晶片冷板微通道，對清潔度、接液材料相容性、耐壓上限與露點控制的要求高出許多，必須透過板式熱交換器隔離。
> A 錯在板式熱交換器會增加一次側壓損而非降低揚程；C 錯在冷卻水塔散熱效率取決於濕球溫度與塔體性能，且不可能低於濕球溫度；D 錯在兩側流體與壓力等級不同，絕不可共用膨脹補水系統。
> 出處：ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [原理] 某液冷機房 CDU 設計液冷熱負載為 1,000 kW，TCS 設計溫升 ΔT = 10 K。若已知 TCS 採用 PG25（取 40 °C 附近物性 ρ = 1,012 kg/m³、cp = 3.93 kJ/kg·K），則 TCS 所需體積流量約為多少 m³/h？
level: 1
answer: 90.5 ± 1 m³/h
> **正解 90.5 m³/h**：PG25 不可直接套用純水的 1.163 係數，須依實際密度與比熱計算：
> $V = \frac{Q}{\rho \times c_p \times \Delta T} \times 3,600 = \frac{1,000}{1,012 \times 3.93 \times 10} \times 3,600 \approx \mathbf{90.52\text{ m}^3\text{/h}}$（約 1,509 L/min）。
> 若誤用純水公式 $1,000 / (1.163 \times 10)$ 會得出約 86.0 m³/h，低估流量約 5%。
> 出處：ASHRAE Handbook—Fundamentals（二元醇水溶液物性）；PG25 全站統一物性（⚠ 推測）。

## [原理] 下圖為多台機櫃並聯共用同一條 TCS manifold 的示意圖。若 CDU 泵浦採「定流量控制」，當圖中 2 台機櫃因維修關閉入口隔離閥後，其餘仍在運轉中的機櫃會發生什麼現象？
level: 2
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="CDU 定流量模式下關閉部分機櫃隔離閥之水力影響示意圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <rect x="25" y="95" width="95" height="90" rx="6" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="72" y="135" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">CDU 泵浦</text>
  <text x="72" y="155" text-anchor="middle" font-size="12" fill="var(--brand)">定流量 Q 固定</text>
  <line x1="120" y1="115" x2="520" y2="115" stroke="var(--cold)" stroke-width="3"/>
  <line x1="120" y1="165" x2="520" y2="165" stroke="var(--hot)" stroke-width="3"/>
  <text x="155" y="103" font-size="12" fill="var(--cold)">TCS 供液幹管</text>
  <text x="155" y="185" font-size="12" fill="var(--hot)">TCS 回液幹管</text>
  <rect x="210" y="45" width="60" height="45" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="240" y="72" text-anchor="middle" font-size="12" fill="var(--ink)">機櫃 1</text>
  <line x1="240" y1="115" x2="240" y2="90" stroke="var(--cold)" stroke-width="2"/>
  <circle cx="240" cy="102" r="5" fill="var(--ok)"/>
  <rect x="290" y="45" width="60" height="45" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="320" y="72" text-anchor="middle" font-size="12" fill="var(--ink)">機櫃 2</text>
  <line x1="320" y1="115" x2="320" y2="90" stroke="var(--cold)" stroke-width="2"/>
  <circle cx="320" cy="102" r="5" fill="var(--ok)"/>
  <rect x="370" y="45" width="60" height="45" rx="4" fill="var(--panel)" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="400" y="72" text-anchor="middle" font-size="12" fill="var(--mute)">機櫃 3</text>
  <line x1="400" y1="115" x2="400" y2="90" stroke="var(--mute)" stroke-width="2" stroke-dasharray="3 3"/>
  <line x1="393" y1="96" x2="407" y2="108" stroke="var(--hot)" stroke-width="2.4"/>
  <line x1="407" y1="96" x2="393" y2="108" stroke="var(--hot)" stroke-width="2.4"/>
  <rect x="450" y="45" width="60" height="45" rx="4" fill="var(--panel)" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 3"/>
  <text x="480" y="72" text-anchor="middle" font-size="12" fill="var(--mute)">機櫃 4</text>
  <line x1="480" y1="115" x2="480" y2="90" stroke="var(--mute)" stroke-width="2" stroke-dasharray="3 3"/>
  <line x1="473" y1="96" x2="487" y2="108" stroke="var(--hot)" stroke-width="2.4"/>
  <line x1="487" y1="96" x2="473" y2="108" stroke="var(--hot)" stroke-width="2.4"/>
  <text x="280" y="230" text-anchor="middle" font-size="12" fill="var(--ok)">● 閥全開運轉中（機櫃 1、2）</text>
  <text x="440" y="230" text-anchor="middle" font-size="12" fill="var(--hot)">✕ 閥關閉維修（機櫃 3、4）</text>
  <text x="280" y="255" text-anchor="middle" font-size="12" fill="var(--mute)">題目：定流量模式下，機櫃 1 與 2 之流量與壓差變化為何？</text>
</svg>
```
- [ ] 其餘機櫃的流量與壓差均維持不變
- [ ] 其餘機櫃的流量下降、壓差同步下降
- [x] 其餘機櫃分配到更多流量，且壓差以流量的平方大幅上升
- [ ] CDU 供液溫度會立刻低於機房露點而結露
> **正解 C**：定流量控制會維持 CDU 總輸出流量不變，當機櫃 3、4 關閉隔離閥後，原本 4 台分擔的總流量被迫全數擠入機櫃 1、2，使單櫃流量倍增，而流阻壓差隨流量的平方（$\Delta P \propto Q^2$）大幅飆升，可能超過冷板、軟管或快接頭的耐壓上限並造成沖蝕。
> A、B 錯在總流量未變而通流截面積減半，單櫃流量不可能不變或下降；D 錯在流量變化不會直接導致供液溫度低於機房露點。多機櫃共用 manifold 通常採定壓差控制。
> 出處：ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [原理] 關於 CDU 的「Approach（ATD）」與 ASHRAE W 等級的關係，下列敘述何者正確？
level: 2
- [ ] Approach 是 TCS 回液溫度減去 FWS 回水溫度
- [x] Approach 是 TCS 供液溫度減去 FWS 進水溫度；Approach 越小，FWS 進水溫度可以越高，全年免壓縮機冷卻時數越長
- [ ] Approach 越大代表熱交換器板片面積越大，選型越保守
- [ ] 只要 CDU 額定能力（kW）夠大，Approach 大小不影響冷源型式與節能選型
> **正解 B**：液冷溫度鏈須由晶片往冷源反推：$\text{FWS 進水溫度} = \text{TCS 供液溫度} - \text{CDU Approach}$。CDU Approach 越小，代表板式熱交換器傳熱越有效率，冷源端（如乾式冷卻器或冷卻水塔）允許的供水溫度越高，可對應更高階的 ASHRAE W 等級並延長全年自然冷卻時數。
> A 錯在 Approach 定義為冷熱兩側出口與進口端之溫差（TCS 供液 − FWS 進水）；C 錯在板片面積越大、傳熱越強時 Approach 應越小；D 錯在只看額定 kW 不看 Approach 是常見選型誤區，大 Approach 會迫使冷源必須提供更低水溫。
> 出處：ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》與液冷指引（W 等級）。

## [設計] 某案場 IT 要求 TCS 供液溫度為 36 °C，液冷熱負載 1,200 kW，CDU 設計 Approach 為 4 K，FWS 一次側（純水）設計溫升 ΔT = 8 K。在滿足 TCS 供液溫度的前提下，FWS 最低所需流量約為多少 m³/h？
level: 2
answer: 129 ± 1 m³/h
> **正解 129.0 m³/h**：先檢核溫度鏈：FWS 進水溫度不得高於 $36 - 4 = 32\text{ °C}$（對應 W32）。FWS 為純水，適用水側熱量公式 $Q\text{ [kW]} = 1.163 \times V\text{ [m}^3\text{/h]} \times \Delta T\text{ [K]}$，代入得：
> $V = \frac{1,200}{1.163 \times 8} = \frac{1,200}{9.304} \approx \mathbf{128.98\text{ m}^3\text{/h}}$。
> 若誤將 PG25 的換算係數套用於純水一次側，或誤用 ΔT = 4 K 計算，皆會得出錯誤流量。
> 出處：ASHRAE Handbook—Fundamentals；工程基準水側熱量公式。

## [設計] 下圖為某集中式 CDU 在設計流量 90.5 m³/h 下之壓差預算組成圖。已知 N 台泵浦並聯運轉時總揚程為 380 kPa，CDU 內部元件壓損分別為：板式熱交換器 65 kPa、內部管閥與流量計 25 kPa，過濾器乾淨壓損 15 kPa、更換前髒污壓損 55 kPa。依規範要求以過濾器髒污條件檢核，該 CDU 可提供給 TCS 外部管網與機櫃的「可用外部壓差（Available External Head）」為多少 kPa？
level: 3
```svg
<svg viewBox="0 0 560 260" role="img" aria-label="CDU 泵浦總揚程與內部壓損及可用外部壓差預算示意圖">
  <rect x="0" y="0" width="560" height="260" fill="var(--bg)"/>
  <text x="280" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">CDU 壓差預算分配（設計流量 90.5 m³/h）</text>
  <rect x="40" y="60" width="480" height="44" rx="4" fill="var(--panel)" stroke="var(--brand)" stroke-width="2"/>
  <text x="280" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">泵浦總揚程 = 380 kPa</text>
  <rect x="40" y="130" width="82" height="50" fill="var(--hot)" fill-opacity="0.2" stroke="var(--hot)" stroke-width="1.6"/>
  <text x="81" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">板式熱交換</text>
  <text x="81" y="170" text-anchor="middle" font-size="12" fill="var(--hot)">65 kPa</text>
  <rect x="122" y="130" width="70" height="50" fill="var(--warn)" fill-opacity="0.2" stroke="var(--warn)" stroke-width="1.6"/>
  <text x="157" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">過濾器</text>
  <text x="157" y="170" text-anchor="middle" font-size="12" fill="var(--warn)">乾淨15/髒55</text>
  <rect x="192" y="130" width="60" height="50" fill="var(--mute)" fill-opacity="0.2" stroke="var(--mute)" stroke-width="1.6"/>
  <text x="222" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">內管閥</text>
  <text x="222" y="170" text-anchor="middle" font-size="12" fill="var(--mute)">25 kPa</text>
  <rect x="252" y="130" width="268" height="50" fill="var(--ok)" fill-opacity="0.15" stroke="var(--ok)" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="386" y="152" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ok)">可用外部壓差 = ? kPa</text>
  <text x="386" y="170" text-anchor="middle" font-size="12" fill="var(--ink)">（供給 TCS 主幹管 + Manifold + 機櫃冷板）</text>
  <line x1="40" y1="205" x2="252" y2="205" stroke="var(--ink)" stroke-width="1.5"/>
  <text x="146" y="225" text-anchor="middle" font-size="12" fill="var(--ink)">CDU 內部壓損（依髒污條件計算）</text>
  <line x1="252" y1="205" x2="520" y2="205" stroke="var(--ok)" stroke-width="1.5"/>
  <text x="386" y="225" text-anchor="middle" font-size="12" fill="var(--ok)">外部迴路可用壓差</text>
</svg>
```
answer: 235 ± 2 kPa
> **正解 235 kPa**：選型檢核可用外部壓差時，必須扣除 CDU 內部熱交換器、內部管閥與「更換前髒污狀態」的過濾器壓損：
> $\Delta P_{\text{ext}} = 380 - 65 - 55 - 25 = \mathbf{235\text{ kPa}}$。
> 若誤以乾淨濾網 15 kPa 計算會得到 275 kPa，高估了 40 kPa 的可用壓差，將導致濾芯稍微積污時末端機櫃流量不足。
> 出處：ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》；工程選型實務。

## [設計] 設計大型資料中心 CDU 系統架構、泵浦電源與安全裕度時，下列哪些做法是正確的？（複選）
level: 2
- [x] CDU 泵浦與控制器應納入不斷電系統（UPS）供電範圍，防止電源切換瞬間 TCS 斷流導致晶片過熱
- [x] 安全裕度應只在一處套用並於計算書寫明（例如僅於 CDU 台數採 N+1），避免與熱負載、流量層層疊乘
- [x] 多台集中式 CDU 共用 TCS 主幹管時，各台出口須設置止回閥與隔離閥，避免停機台成為系統旁通
- [ ] 為確保流量充足，應將 IT 液冷熱負載、CDU 單台能力、FWS 流量與台數各自乘上 15% 裕度
- [ ] FWS 側若設有蓄冷水槽，TCS 側 CDU 泵浦即可改由一般市電供電，不需納入 UPS
> **正解 A、B、C**：液冷晶片熱容量極小，TCS 斷流數秒即可能過熱降頻或關機，故 CDU 泵浦與控制必納 UPS（A 對）；裕度只加一層可防止設備與控制閥過度放大造成低載震盪（B 對）；共用主幹管各台出口設止回閥與隔離閥可防止逆流旁通（C 對）。
> D 錯在安全裕度層層疊乘會導致設備與管徑嚴重過大；E 錯在蓄冷水槽僅能撐過 FWS 冷源重啟期間的水溫緩衝，若 CDU 泵浦斷電停轉，TCS 迴路依然會立即斷流。
> 出處：ASHRAE TC 9.9 液冷指引；資料中心工程設計基準。

## [設計] 某既有純氣冷資料中心欲進行局部高密度機櫃改造，該機房白區內無設施水（FWS）管路可接入，且業主希望保留既有建築冷源不拉設新冰水管。下列哪一種 CDU 型式最符合本案需求？
level: 1
- [ ] Facility 集中式液對液 CDU
- [ ] In-row 列間液對液 CDU
- [x] L2A（液對氣）Sidecar 式 CDU
- [ ] In-rack 櫃內液對液 CDU
> **正解 C**：L2A（Liquid-to-Air）Sidecar 式 CDU 透過空氣側盤管與風扇將 TCS 液冷熱量直接排至機房空氣，再由既有精密空調帶走，不需拉設 FWS 設施水管，最適合無 FWS 的既有氣冷機房局部改造，但容量與 Approach 受機房進風溫度限制。
> A、B、D 均屬於液對液（L2L）CDU，必須有一次側 FWS（設施水）管路接入才能排熱。
> 出處：ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [送審] 審查 CDU 送審選型報告時，若發現廠商二次側以「純水」物性計算能力，而案場實際設計冷卻液為 PG25，業主方審查應如何處置？
level: 2
- [ ] 予以核備，因純水與 PG25 熱容誤差不到 1%，不影響實際運轉
- [ ] 予以核備，僅要求現場試車時將 FWS 進水溫度調低 1 °C 補償即可
- [x] 退回選型報告，要求貴公司依設計指定之 PG25 物性與濃度重新計算能力、流量與壓降
- [ ] 要求廠商直接改以 L2A（液對氣）模式辦理驗收測試
> **正解 C**：依 ASHRAE 二元醇水溶液物性，PG25 體積熱容較純水低約 4%、黏度約為水的 2 倍（40 °C 附近估算 ⚠ 推測），會使所需流量增加、壓降與泵耗上升且板式熱交換器對流換熱係數下降。以純水跑選型會高估換熱能力並低估壓降，必須退回依 PG25 物性重算。
> A 錯在低估了黏度與熱容差異對板式熱交換器及壓降的影響；B 錯在冷源 FWS 水溫受限於設計氣象與 W 等級，不可隨意調低；D 錯在 L2L 設備不可能改以 L2A 模式驗收。
> 出處：業主方送審審查實務；ASHRAE Handbook—Fundamentals。

## [送審] 審查 CDU 送審之「泵浦性能曲線」時，下列哪一項最常被廠商遺漏而須開立審查意見要求補標？
level: 2
- [ ] 泵浦馬達廠牌與外殼烤漆色號
- [x] 未區分「CDU 內部壓損（板式熱交換器與過濾器）」與「可用外部壓差」，或未標示過濾器髒污條件
- [ ] 未提供泵浦葉輪鑄造廠之模具編號
- [ ] 未檢附冷卻水塔的 CTI ATC-105 驗收測試報告
> **正解 B**：CDU 內部包含板式熱交換器、過濾器、內部管閥與流量計。若泵浦曲線未明確扣除內部壓損及過濾器「更換前髒污壓差」，業主方將無法確認實際能提供給 TCS 管網與機櫃冷板的可用外部壓差（Available External Head）。
> A、C 屬非關鍵製造細節；D 屬冷卻水塔驗收文件，與 CDU 泵浦性能曲線審查無關。
> 出處：業主方送審審查實務；Hydraulic Institute 標準。

## [送審] 審查 CDU 送審文件中的「材料相容性與控制說明（SOO）」時，下列哪些項目若發現缺失應要求退回補正？（複選）
level: 3
- [x] 接液材料清單中同時出現銅質釺焊板熱與鋁質冷板，且未附 IT 及冷卻液廠書面同意文件
- [x] 控制說明未定義洩漏偵測警報後的系統動作分級（警報、隔離或停泵），可能導致單點誤報停擺全迴路
- [x] 露點追蹤邏輯未設定最低安全水溫下限，或未說明露點感測器斷線時的安全預設動作
- [ ] 送審文件標註電源與雙電源 ATS 容量及保護協調「請電氣專業另行審查」
- [ ] 送審檢附了接液彈性體（如 EPDM O-ring）與指定 PG25 冷卻液之相容性證明
> **正解 A、B、C**：同一 TCS 迴路混用銅與鋁會引發電化腐蝕與銅離子沉積堵塞冷板（A 應退回）；洩漏偵測動作未分級定義，單一感測器誤報若直接停泵會造成整排 AI 伺服器過熱跳機（B 應退回）；露點感測器失效時須切至安全高水溫上限，否則極易結露（C 應退回）。
> D 為業主方標準跨專業審查分工寫法，並非缺失；E 為合規必備證明文件。
> 出處：業主方送審審查實務；ASHRAE TC 9.9 液冷指引。

## [施工] TCS 管網進行初期沖洗時，CDU 與 IT 機櫃冷板應如何處理？
level: 1
- [ ] 開啟全部機櫃閥門並啟動 CDU 主泵，讓全系統一起高速沖洗
- [x] 將 CDU 與機櫃端隔離或以臨時旁通管（jumper）短接，待管網沖洗至清潔度合格後才連通
- [ ] 只需拆掉 CDU 過濾器濾芯即可讓 CDU 與冷板參與初期沖洗
- [ ] 直接以高價 PG25 冷卻液取代水進行初期沖洗並留用
> **正解 B**：施工焊渣、鐵屑與雜質會堵塞板式熱交換器狹窄流道與冷板微通道。正確做法為 Hold Point 管制：以臨時泵與臨時細濾網搭配旁通短管沖洗管網，直到連續取樣清潔度合格（如依 ISO 4406 顆粒碼驗收）並簽認後，才拆除旁通連接 CDU 與冷板。
> A、C 會直接將雜質衝入設備與冷板造成永久堵塞；D 錯在初期沖洗會帶出大量雜質且須排放，絕不可用正式預混 PG25 當作初期沖洗介質。
> 出處：原廠 IOM 通則；ISO 4406。

## [施工] 現場執行 CDU 與 TCS 二次側冷卻液（PG25）充填與排氣作業時，下列哪一項做法正確？
level: 2
- [ ] 若現場預混冷卻液數量不足，可直接加入自來水補足液位後再補測濃度
- [ ] 從系統最高點快速灌入冷卻液，以利重力加速排氣
- [x] 依指定配方充填（不可現場以自來水稀釋），從低點慢速充液並於高點逐一排氣，完成後取樣建立基準值
- [ ] 只要補液桶液位顯示正常，開機前不需要點動泵浦進行循環排氣
> **正解 C**：自來水會稀釋防蝕與抑菌抑制劑並帶入離子；低點慢充配合高點逐一排氣及泵浦點動循環，可將氣囊趕出避免流量擺動、泵浦氣蝕或冷板氣鎖乾燒；完成後須量測折射計濃度、pH 與導電度作為 Day-1 基準。
> A 會破壞冷卻液配方與保固；B 會將大量空氣封入低處管段；D 會殘留氣泡導致啟動氣蝕。
> 出處：原廠 IOM 通則；ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [施工] 下圖為某白區內 CDU 現場施工安裝查驗示意圖，圖中標示 ①～④ 四處施工細節，請問哪一處屬於嚴重施工缺失，必須要求改善？
level: 2
```svg
<svg viewBox="0 0 560 300" role="img" aria-label="白區 CDU 現場安裝與配管施工查驗示意圖">
  <rect x="0" y="0" width="560" height="300" fill="var(--bg)"/>
  <rect x="200" y="75" width="160" height="145" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="280" y="135" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)">CDU 機台</text>
  <text x="280" y="155" text-anchor="middle" font-size="12" fill="var(--mute)">（白區內設置）</text>
  <rect x="190" y="220" width="180" height="14" fill="var(--brand)" fill-opacity="0.25" stroke="var(--brand)" stroke-width="1.5"/>
  <circle cx="280" cy="252" r="11" fill="var(--brand)"/>
  <text x="280" y="256" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">1</text>
  <text x="280" y="278" text-anchor="middle" font-size="12" fill="var(--ink)">底座設集水盤與洩漏偵測線</text>
  <line x1="30" y1="115" x2="200" y2="115" stroke="var(--cold)" stroke-width="4"/>
  <text x="115" y="98" text-anchor="middle" font-size="12" fill="var(--cold)">FWS 供水 14°C（低於露點）</text>
  <line x1="75" y1="95" x2="75" y2="135" stroke="var(--ink)" stroke-width="2"/>
  <circle cx="75" cy="72" r="11" fill="var(--brand)"/>
  <text x="75" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">2</text>
  <text x="75" y="52" text-anchor="middle" font-size="12" fill="var(--ink)">FWS 設獨立管架支撐</text>
  <rect x="125" y="106" width="38" height="18" fill="none" stroke="var(--hot)" stroke-width="2" stroke-dasharray="3 2"/>
  <circle cx="144" cy="145" r="11" fill="var(--brand)"/>
  <text x="144" y="149" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">3</text>
  <text x="110" y="175" text-anchor="middle" font-size="12" fill="var(--hot)">法蘭與閥體未包保溫</text>
  <line x1="360" y1="115" x2="520" y2="115" stroke="var(--dp)" stroke-width="4"/>
  <line x1="360" y1="165" x2="520" y2="165" stroke="var(--h)" stroke-width="4"/>
  <circle cx="445" cy="140" r="11" fill="var(--brand)"/>
  <text x="445" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="var(--bg)">4</text>
  <text x="445" y="192" text-anchor="middle" font-size="12" fill="var(--ink)">TCS 高點設排氣・低點設洩水</text>
</svg>
```
- [ ] ① CDU 底座設置集水盤（防溢堤）與洩漏偵測線
- [ ] ② FWS 進出口管路於接管處設置獨立管架支撐
- [x] ③ 位於白區內且水溫低於機房露點之 FWS 法蘭與閥體未包覆保溫
- [ ] ④ TCS 二次側依圖面於高點設排氣閥、低點設洩水閥
> **正解 C**：標示 ③ 處之 FWS 供水溫度（14 °C）低於機房露點，且位於放置高價值 IT 設備的白區內。若法蘭與閥件未完整包覆防結露保溫，空氣中的水氣會持續在金屬表面凝結滴水，直接威脅白區設備安全。
> ① 底座集水盤與偵測器為防漏標準配置；② 獨立管架可避免 CDU 接管承受管重應力；④ 高點排氣與低點洩水為充液與排水必要設施。
> 出處：原廠 IOM 通則；資料中心白區施工查驗實務。

## [試車] CDU 現場試車時，實測 FWS 一次側（純水）流量為 110 m³/h，FWS 進水溫度 30.0 °C、回水溫度 38.5 °C。若忽略環境熱損，此時 CDU 實際排熱量約為多少 kW？
level: 2
answer: 1087 ± 10 kW
> **正解 1,087 kW**：FWS 一次側流體為純水，適用水側熱量公式 $Q = 1.163 \times V \times \Delta T$：
> $Q = 1.163 \times 110 \times (38.5 - 30.0) = 1.163 \times 110 \times 8.5 \approx \mathbf{1,087.4\text{ kW}}$。
> 試車時須將此 FWS 排熱量與 TCS 側（以 PG25 實際 $\rho \cdot c_p \cdot \dot{V} \cdot \Delta T$ 計算）進行兩側熱量平衡比對，確認流量計與溫度感測器讀值可信。
> 出處：ASHRAE Handbook—Fundamentals；ASHRAE Guideline 1.1。

## [試車] 為什麼 CDU 出廠見證測試（FAT）與現場試車時，必須要求「秒級連續趨勢紀錄（≤ 1 s）」，而不能只記錄單點穩態讀值？
level: 2
- [ ] 為了在試車階段精算全年度的電費單價與碳排量
- [x] 為了觀察負載階躍超調量、低負載閥小開度震盪、冷啟動積分飽和（windup）及泵浦故障切換瞬間的流量跌落
- [ ] 為了以趨勢紀錄直接取代水壓試驗的保壓簽認文件
- [ ] 為了確認板式熱交換器外殼油漆附著力是否符合規範
> **正解 B**：控制迴路的穩定時間、階躍超調量、低負載震盪、冷啟動積分飽和反應遲緩，以及 N+1 泵浦故障切換瞬間（數秒內）的流量與溫度跌落，都無法從人工單點靜態抄表看出，必須透過秒級連續趨勢原始檔比對內部感測器與外部校正儀器。
> A、C、D 均非秒級連續趨勢紀錄的工程目的。
> 出處：ASHRAE Guideline 0 / Guideline 1.1；原廠 FAT 程序。

## [維運] 維運期間若發現同負載下 CDU 的「Approach（TCS 供液 − FWS 進水）」逐月上升，且 FWS 控制閥開度長期偏大，最可能的原因是？
level: 1
- [ ] TCS 冷卻液被蒸發過量濃縮
- [x] 板式熱交換器結垢（或堵塞）或 FWS 一次側流量/壓差不足
- [ ] 機房露點過低觸發露點追蹤保護
- [ ] 補液桶液位設定過高
> **正解 B**：Approach 上升代表兩側換熱效率惡化或一次側水量不足；伴隨 FWS 控制閥開度長期偏大（閥門已盡力開大卻仍拉不住 TCS 供液溫度），應優先檢查 FWS 進水溫度、實際流量、FWS 進口過濾器壓差與板式熱交換器結垢狀況。
> A 濃縮雖略降比熱但不致造成 FWS 閥開度長期偏大與 Approach 顯著逐月攀升；C 露點過低不會拉高供液設定；D 補液桶液位與換熱 Approach 無關。
> 出處：ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」；原廠保養手冊通則。

# 題組：某資料中心集中式 CDU 試車熱平衡與維運異常案例
某資料中心建置集中式液對液 CDU（TCS 採用 PG25，40 °C 附近物性取 ρ = 1,012 kg/m³、cp = 3.93 kJ/kg·K），設計於高溫設施水（W32）下運轉。下圖為該案交機後試車與維運期間監測到的連續三個月趨勢紀錄異常對照（供液溫度皆設定於定值，且系統熱負載穩定於 800 kW）。
```svg
<svg viewBox="0 0 560 280" role="img" aria-label="CDU 試車基準與維運三個月冷卻液化驗及壓差補液趨勢圖">
  <rect x="0" y="0" width="560" height="280" fill="var(--bg)"/>
  <line x1="70" y1="220" x2="510" y2="220" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="35" x2="70" y2="220" stroke="var(--ink)" stroke-width="1.8"/>
  <line x1="70" y1="160" x2="510" y2="160" stroke="var(--grid2)" stroke-width="1"/>
  <line x1="70" y1="100" x2="510" y2="100" stroke="var(--grid2)" stroke-width="1"/>
  <text x="120" y="242" text-anchor="middle" font-size="12" fill="var(--ink)">Day-1 基準</text>
  <text x="245" y="242" text-anchor="middle" font-size="12" fill="var(--ink)">第 1 個月</text>
  <text x="370" y="242" text-anchor="middle" font-size="12" fill="var(--ink)">第 2 個月</text>
  <text x="485" y="242" text-anchor="middle" font-size="12" fill="var(--ink)">第 3 個月</text>
  <polyline points="120,185 245,168 370,135 485,82" fill="none" stroke="var(--hot)" stroke-width="2.5"/>
  <circle cx="120" cy="185" r="4" fill="var(--hot)"/><circle cx="245" cy="168" r="4" fill="var(--hot)"/><circle cx="370" cy="135" r="4" fill="var(--hot)"/><circle cx="485" cy="82" r="4" fill="var(--hot)"/>
  <polyline points="120,110 245,115 370,132 485,162" fill="none" stroke="var(--cold)" stroke-width="2.5" stroke-dasharray="6 4"/>
  <circle cx="120" cy="110" r="4" fill="var(--cold)"/><circle cx="245" cy="115" r="4" fill="var(--cold)"/><circle cx="370" cy="132" r="4" fill="var(--cold)"/><circle cx="485" cy="162" r="4" fill="var(--cold)"/>
  <rect x="270" y="40" width="235" height="50" rx="6" fill="var(--panel)" stroke="var(--line)"/>
  <line x1="282" y1="56" x2="310" y2="56" stroke="var(--hot)" stroke-width="2.5"/>
  <text x="318" y="60" font-size="12" fill="var(--ink)">每月補液次數（次/月）</text>
  <line x1="282" y1="76" x2="310" y2="76" stroke="var(--cold)" stroke-width="2.5" stroke-dasharray="6 4"/>
  <text x="318" y="80" font-size="12" fill="var(--ink)">PG25 折射計濃度（%）</text>
  <text x="290" y="266" text-anchor="middle" font-size="12" fill="var(--mute)">備註：第 3 個月化驗顯示 pH 下降且導電度上升</text>
</svg>
```

## [試車] 於 Day-1 試車階段執行 L5 熱平衡驗證時，測得該台 CDU 在穩定負載 800 kW 下，TCS 供回液溫差 ΔT = 8.0 K。請問此時 TCS 側預期的體積流量約為多少 L/min？
level: 3
answer: 1509 ± 15 L/min
> **正解 1,509 L/min**：依 PG25 物性計算體積流量：
> $\dot{V}\text{ [L/min]} = \frac{Q \times 60,000}{\rho \times c_p \times \Delta T} = \frac{800 \times 60,000}{1,012 \times 3.93 \times 8.0} = \frac{48,000,000}{31,817.28} \approx \mathbf{1,508.6\text{ L/min}}$（約 90.5 m³/h）。
> 試車時須以此計算流量與外接校正流量計（如超音波或科氏力式）比對，確認 CDU 內建流量計讀值準確。
> 出處：ASHRAE Handbook—Fundamentals；PG25 全站統一物性（⚠ 推測）。

## [維運] 觀察上圖三個月的運轉趨勢與化驗結果（補液次數大幅增加、PG25 折射計濃度持續下降、第 3 個月 pH 下降且導電度上升），最合理的故障研判為何？
level: 3
- [ ] CDU 板式熱交換器一次側結垢嚴重，造成補液量增加
- [x] TCS 迴路存在慢漏點，且現場人員誤以純水或自來水直接補液，導致濃度與抑制劑稀釋並引發腐蝕
- [ ] 系統內殘留過多氮氣，造成 PG25 濃度被氣體稀釋
- [ ] 機房濕度過低導致軟管水分散失，使冷卻液濃度下降
> **正解 B**：閉式迴路正常幾乎不需補液，每月補液次數攀升是系統存在慢漏（如快接頭、軸封、法蘭滲漏）的明確訊號；而 PG25 折射計濃度持續下降，代表現場人員補入了純水或自來水而非預混冷卻液；濃度與抑制劑遭稀釋後，進一步導致二醇氧化或金屬腐蝕，反映為 pH 下降與導電度上升。
> A 錯在板熱結垢不會增加補液次數；C 錯在氮氣不會稀釋 PG25 濃度；D 錯在軟管水分散失會使冷卻液「濃縮（濃度升高）」，而非濃度下降。
> 出處：原廠保養手冊通則；ASHRAE Datacom Series《Liquid Cooling Guidelines for Datacom Equipment Centers》。

## [維運] 承上題，維運人員現場處理該 CDU 補液與洩漏偵測警報時，下列哪一項做法最危險且應嚴格禁止？
level: 2
- [ ] 記錄每次補液的日期、補液量與預混冷卻液批號，作為漏液追蹤依據
- [ ] 切換雙聯過濾器前先確認備用側已完成充液與排氣，再緩慢切換
- [x] 因集水盤洩漏偵測器頻繁誤報而直接將偵測器旁路（bypass），或持續以純水補充 TCS 液位
- [ ] 逐段排查快接頭、泵浦軸封與安全閥排放口，找出慢漏位置並修復
> **正解 C**：將洩漏偵測器旁路屏蔽會讓真實漏液失控淹及高價值 IT 設備；持續以純水補液則會進一步惡化濃度稀釋與抑制劑失效。遇洩漏警報須先至現場確認真偽並依程序隔離，再檢討誤報根因。
> A、B、D 均為標準正確的維運作業程序。
> 出處：ASHRAE/ACCA Standard 180；原廠保養手冊通則。

# /題組
