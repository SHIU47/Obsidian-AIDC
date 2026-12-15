/* 泵浦與 NPSH：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂；重點卡與各節摘要改寫為白話版 */
HV.eng('pump',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>流量、揚程照實算，裕度只加一次</b>流量由熱負載和 ΔT 算，揚程算最不利那條迴路。每一項都偷加裕度，實際阻力會比算的小，泵浦跑到大流量區讓馬達過載。</div>
  <div><b>操作點要靠近最佳效率點</b>設計點落在 BEP 流量的 70–110%。單台、並聯、最小流量 MCSF 幾種運轉情況都要看，馬達要扛得住整條曲線最大的軸功率（不過載）。</div>
  <div><b>氣蝕要用最糟的情況檢查</b>開放式冷卻水用最低水位、最高水溫、濾網髒堵來算 NPSHa；密閉迴路把膨脹水箱（定壓點）接在泵浦吸入側。</div>
</div>

<div class="nums">
  <div class="num"><b>70–110 %</b><span>BEP 優先運轉區間 POR</span><small>設計操作點建議落點（ANSI/HI 9.6.3）</small></div>
  <div class="num"><b>+0.6 m / 1.1–1.3×</b><span>NPSHa 安全餘裕門檻</span><small>取大者作為氣蝕檢核標準（ANSI/HI 9.6.1）</small></div>
  <div class="num"><b>25–50 %</b><span>控制閥權度建議佔比</span><small>二通比例閥全開佔變壓差段損失（經驗值）</small></div>
  <div class="num"><b>30–40 %</b><span>VFD 最低轉速常見下限</span><small>低於此值難克服靜揚程且泵殼過熱（依型錄）</small></div>
</div>

<section><h3>設計條件：流量、揚程與系統曲線</h3>
<p class="gist">泵浦選得對不對，大半看流量和揚程有沒有算準：流量看熱負載和 ΔT，揚程看最遠、最難走的那條迴路，還要分清楚是密閉還是開放迴路，因為兩者的靜揚程和定壓點不一樣。</p>
${HV.fig.compare(
  {ok:null, title:'密閉迴路（冰水 / FWS / TCS）', lines:['靜揚程 = 0，只需克服管路與設備阻力','定壓膨脹水箱接在泵浦「吸入口側」','降頻時流量大致與轉速成正比','須確認最高靜壓＋關斷揚程不超耐壓']},
  {ok:null, title:'開放迴路（冷卻水塔）', lines:['存在靜揚程（水塔高差＋噴頭背壓）','NPSHa 算最低水位＋最高水溫＋髒堵','VFD 降頻下限受靜揚程限制，不可過低','停泵須防虹吸與集水盆回流溢流']},
  {label:'密閉迴路與開放迴路泵浦設計條件對照'}
)}
<div class="call memo"><b>定壓與靜揚程口訣</b>「密閉定壓接吸入、開放液位算最低；揚程裕度不疊加、單台並聯都要看。」</div>
<details class="more"><summary>展開：設計條件明細與重複疊加裕度的代價</summary>
<dl class="spec">
<dt>設計流量</dt><dd><code>V [m³/h] = Q [kW] / (1.163 × ΔT [K])</code>（純水）。乙二醇或丙二醇溶液須依 ASHRAE 二元醇物性修正密度 ρ 與比熱 c<sub>p</sub>，不可直接套水</dd>
<dt>設計揚程</dt><dd>最不利迴路之（管路摩擦損失 + 管件閥門局部損失 + 設備壓降 + 控制閥權度壓降 + 靜揚程）</dd>
<dt>控制閥權度</dt><dd>二通比例控制閥全開時建議佔變壓差段損失的 25–50% <span class="tag">經驗值</span>，確保閥門調節線性且不搶水</dd>
<dt>操作點位置</dt><dd>設計操作點應落在泵浦最佳效率點（BEP）流量的 <b>70%–110%</b> 之間（優先區間 POR，參考 ANSI/HI 9.6.3）</dd>
<dt>NPSHa 餘裕</dt><dd>密閉系統靠膨脹水箱定壓確保吸入口正壓；開放式冷卻水塔須算最不利低水位與最高水溫下的 NPSHa，滿足 <code>NPSHa ≥ NPSHr + 0.6 m</code> 或 <code>1.1–1.3 × NPSHr</code>（取大者）</dd>
</dl>
<div class="call warn"><b>揚程疊加過大裕度的代價</b>若管路阻力各層重複加裕度，實際系統曲線比預期平坦，泵浦啟動後操作點會向右滑至大流量低揚程區，造成<b>馬達過載跳機</b>、流速過高沖蝕銅管、且水泵長期遠離 BEP。</div>
<dl class="spec">
<dt>密閉系統靜揚程觀念</dt><dd>密閉冰水與液冷迴路之供水與回水形成閉合迴路，上下樓層高程差互相抵銷，故靜揚程為零；設計揚程僅需克服管路、閥件與設備摩擦壓降，切勿誤加建築物高度。</dd>
<dt>變頻相似定律應用</dt><dd>密閉系統純摩擦阻力下，流量與轉速一次方成正比（Q ∝ N）、揚程二次方（H ∝ N²）、軸功率三次方（P ∝ N³）；但開放式冷卻水塔含靜揚程，降頻幅度受限，不可直接套用純三次方省電預估。</dd>
<dt>並聯系統曲線交點</dt><dd>多台同型號泵浦並聯時，總 H-Q 曲線為相同揚程下各台流量相加；由於系統阻力曲線呈拋物線上升，兩台並聯後的總流量不會是單台流量的兩倍，選型須同時檢核「全部並聯」與「僅開一台」兩個操作點。</dd>
<dt>乙二醇溶液物性修正</dt><dd>添加乙二醇或丙二醇會使流體比重增加且黏度上升（尤其低溫時），除了使泵浦軸功率等比例上升外，高黏度還會造成揚程與效率同時衰減，必須依 ANSI/HI 9.6.7 方法或原廠選型軟體修正後再選定馬達功率。</dd>
<dt>吸入口直管段與氣蝕餘裕</dt><dd>泵浦吸入口前之直管段長度與異徑管方向直接影響葉輪入流均勻度；若空間受限須裝設吸入口擴散器（Suction Diffuser），必須將該擴散器與內置濾網之壓降計入 NPSHa 計算並預留髒堵餘裕。</dd>
</dl>
</details>
</section>

<section><h3>系統架構與泵浦型式選擇</h3>
<p class="gist">泵型要看流量多大、機房空間多大、要不要變流量來挑。大型資料中心的冷源常見做法是 VPF（一次側變流量），搭配中開雙吸泵或端吸泵。</p>
${HV.fig.tree({
  q:'單台流量大或系統需高效率？',
  yes:{q:'機房空間充裕且需低 NPSHr？', yes:{t:'中開雙吸泵 Split-Case',sub:'軸向力平衡 · 須留上蓋吊裝空間'}, no:{t:'立式管線泵或端吸泵',sub:'省空間 · 大馬力立式須防共振'}},
  no:{q:'採一次定＋二次變或 VPF？', yes:{t:'依建築規模與負載決定',sub:'VPF 省二次泵但須設最小流量旁通'}, no:{t:'端吸離心泵 End-Suction',sub:'構造簡單 · 優選後拉式維修'}}
},{label:'泵浦型式與系統架構決策樹'})}
<details class="more"><summary>展開：五種泵型與系統架構優缺點比較表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>型式 / 配置</th><th>適用場合</th><th>優點</th><th>注意要點</th></tr></thead>
<tbody>
<tr><td><b>端吸離心泵（End-Suction）</b></td><td>中小型流量、單層機房</td><td>構造簡單、價格低、安裝容易</td><td>維修拆葉輪需注意是否為後拉式（back pull-out），入口需較長直管段</td></tr>
<tr><td><b>中開雙吸泵（Split-Case）</b></td><td>大型冰水／冷卻水主泵</td><td>葉輪雙側進水軸向力平衡、NPSHr 低、效率高</td><td>占地面積大、軸封有兩端、吊裝須留上蓋空間</td></tr>
<tr><td><b>立式管線泵（Vertical In-Line）</b></td><td>空間受限、CDU 或分區加壓</td><td>省空間、進出水同軸配管簡潔</td><td>大馬力馬達重心高，須防共振；拆修需注意馬達吊裝高度</td></tr>
<tr><td><b>一次定流量＋二次變流量</b></td><td>傳統大型多棟園區</td><td>冰水機流況穩定、不易因低流量跳機</td><td>二次泵跨壓易出現「低 ΔT 症候群」，多一層泵浦耗電</td></tr>
<tr><td><b>變流量一次側（VPF）</b></td><td>現代高效率資料中心冷源</td><td>省去二次泵能耗與佔地</td><td>須設最小流量旁通閥，並限制泵浦加減速斜率配合冰水機</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>選型計算算例（含馬達功率與裕度）</h3>
<p class="gist">選型分四步：用熱負載和 ΔT 算流量 → 加總揚程 → 算軸功率 → 選一顆扛得住整條曲線的馬達，並設好 VFD 最低頻率。</p>
${HV.fig.flow([
  {t:'計算設計流量', sub:'4103kW/5K → 706m³/h'},
  {t:'加總系統揚程', sub:'14+7+7 = 28 m'},
  {t:'核算軸功率', sub:'η=82% → 21.9 kW'},
  {t:'選配不過載馬達', sub:'全曲線覆蓋 → 30 kW'}
],{label:'冷卻水泵選型計算四步驟算例'})}
<details class="more"><summary>展開：選型四步驟完整算式與 VFD 最小流量保護</summary>
<ol class="flow">
<li><b>流量計算</b>4,103 kW 冷卻水排熱、ΔT = 5 K → <code>V = 4,103 / (1.163 × 5) ≈ 706 m³/h</code>（若 N+1 三開一備，單台 235 m³/h）</li>
<li><b>系統揚程</b>假設管路＋閥件 14 m + 冷凝器 7 m + 水塔噴頭與靜揚程 7 m = 28 m</li>
<li><b>軸功率</b>假設該流量下泵浦效率 η = 82%，純水 SG = 1.0 → <code>P<sub>軸</sub> = 235 × 28 × 1.0 / (367 × 0.82) ≈ 21.9 kW</code></li>
<li><b>馬達選配</b>須能覆蓋泵浦曲線「全行程可能的最大軸功率」（非僅設計點），或至少留 10–15% 餘裕 <span class="tag">經驗值</span>，選 30 kW（約 40 HP）極數依轉速（1450/1750 rpm 或 2900/3500 rpm）搭配型錄曲線</li>
</ol>
<div class="call tip"><b>變頻器與最小流量保護</b>變頻降頻不可無限往下：低於約 30–40% 額定轉速時，除了無法克服系統靜揚程（特別是開放式水塔），水在泵殼內循環還會導致水溫升高、軸承潤滑不足。設計須設定最低頻率下限及最小連續穩定流量（MCSF）。</div>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">設計階段最常出事的四件事：馬達只看設計點、沒算單台運轉往右跑（run-out）的情況、吸入口前沒留直管段、膨脹水箱（定壓點）接錯邊。</p>
<div class="trap">
  <div><b>錯誤</b>馬達功率只比設計點軸功率大一點，未檢核全曲線不過載（Non-overloading）。</div>
  <div><b>後果</b>系統阻力較預期低或只開單台時，流量右偏（run-out）造成馬達過電流跳機。</div>
  <div><b>正確</b>要求馬達額定功率大於該切削葉輪整條 H-Q 曲線的最大軸功率。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>密閉冰水系統將定壓膨脹水箱接在泵浦出口側。</div>
  <div><b>後果</b>泵浦啟動時吸入口壓力被往下拉，引發吸入口負壓氣蝕與抽入空氣。</div>
  <div><b>正確</b>定壓膨脹水箱必須接在泵浦吸入口側（零壓點），確保吸入正壓。</div>
</div>
<details class="more"><summary>展開：四大常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>馬達選型沒看 Non-overloading（不過載曲線）</td><td>系統阻力較預期低或單台運轉時，流量右偏導致過電流跳機</td><td>要求馬達額定功率大於該葉輪直徑整條曲線的最大軸功率</td></tr>
<tr><td>並聯泵浦選「平坦型」H-Q 曲線且未檢核單台運轉</td><td>雙台切換單台時流量暴衝、氣蝕；並聯時搶水不均</td><td>選陡降穩定曲線，檢核單台與多台並聯各自的操作點與 NPSH</td></tr>
<tr><td>泵浦吸入口直貼 90° 彎頭</td><td>流場偏心造成葉輪振動、噪音與單側氣蝕</td><td>吸入口前至少留 5D–10D 直管段，必要時加吸入口擴散器（suction diffuser）</td></tr>
<tr><td>密閉系統補水定壓點設在泵浦出口</td><td>泵浦啟動時吸入口壓力被往下拉，造成氣蝕與抽入空氣</td><td>定壓膨脹水箱須接在<b>泵浦吸入口側</b>（零壓點）</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼管路阻力計算若層層重複加安全裕度，反而容易造成水泵馬達過載？</p><div>因為實際系統曲線比預期平坦，泵浦啟動後操作點會向右滑向大流量低揚程區（run-out），導致軸功率大幅上升超過設計點而過載跳機。</div></div>
<div class="recall"><p>密閉系統的膨脹水箱應接在泵浦的哪一側？為什麼？</p><div>應接在泵浦「吸入口側」（零壓點），使泵浦壓頭全部正向加在出口側；若接在出口側，啟動時吸入口壓力會被下拉，導致氣蝕與吸入空氣。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>設計流量依實際 ΔT（非純水須修正 ρ 與 c<sub>p</sub>），揚程裕度不可重複疊加以免操作點右偏過載。</li>
<li>操作點須落在 BEP 的 70–110%（POR），馬達須覆蓋該葉輪整條曲線的最大軸功率（Non-overloading）。</li>
<li>開放迴路 NPSHa 須依最低水位、最高水溫與髒堵壓損檢核（≥ NPSHr + 0.6 m 或 1.1–1.3× 取大者）。</li>
<li>密閉系統定壓點設於吸入側，吸入口前預留 ≥ 5D 直管段，並聯泵選陡降曲線避免搶水。</li>
<li>VFD 運轉須設最低頻率下限（約 30–40%）與最小連續穩定流量（MCSF）保護。</li>
</ol>
</section>
<p class="src">出處：ANSI/HI 9.6.1（NPSH Margin）、9.6.3（Operating Region）；ASHRAE Handbook—HVAC Systems and Equipment「Centrifugal Pumps」。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>曲線上每種運轉點都要標</b>只標設計點看不出問題。要求廠商在曲線上標出單台、並聯、最小流量 MCSF、關斷（流量 0）和 run-out（流量最大）點。</div>
  <div><b>NPSHa 計算書要用最糟條件</b>確認它用的是最高回水溫、最低水塔水位，並拿 run-out 流量時的 NPSHr 來比，因為流量越大，泵浦要的 NPSHr 越高。</div>
  <div><b>電氣和結構交給該專業看</b>馬達絕緣、諧波、耐震計算書要附齊。空調這邊確認有附，審查意見註明請電氣、結構專業另外審。</div>
</div>

<div class="nums">
  <div class="num"><b>≤ 90–95 %</b><span>葉輪切削直徑上限</span><small>不宜一開始選到泵殼最大葉輪（經驗值）</small></div>
  <div class="num"><b>1.5–2 ×</b><span>慣性基座建議重量</span><small>泵浦＋馬達總重倍數，降重心抑振（經驗值）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">收到泵浦送審，先照清單對：實際葉輪直徑的曲線、各運轉點有沒有標、NPSHa 計算書、軸封材質，以及照 HI 14.6 寫的出廠測試計畫。</p>
<ul class="chk">
<li>原廠性能曲線圖（H-Q、效率 η、軸功率 BHP/kW、NPSHr），須標明<b>實際葉輪直徑、轉速、流體比重與黏度</b></li>
<li>選型點標示表（設計點、單台運轉點、並聯運轉點、最小連續穩定流量 MCSF、關斷揚程）</li>
<li>NPSHa 計算書（開放迴路必附；密閉迴路附定壓點與最低吸入壓力說明）</li>
<li>泵浦外型圖、基礎與地腳螺栓圖、法蘭等級（PN10 / PN16 / ANSI 150#）及耐壓證明</li>
<li>材質表（泵殼、葉輪、軸、軸套、耐磨環、螺栓），並註明適用流體（冰水、冷卻水、乙二醇、純水）</li>
<li>機械軸封規格（材質組合如 SiC/Carbon/氟橡膠（FKM），適用溫度與壓力上限）</li>
<li>馬達規格書（效率等級如 IE3/IE4、絕緣等級、VFD 變頻專用繞組與軸電流保護措施）<small>電氣參數請相關專業另行審查</small></li>
<li>振動與噪音保證值（量測方法、量測位置與所依據之標準）</li>
<li>避震器、慣性基座與耐震固定計算（彈簧靜變位、數量與配置）<small>耐震結構計算請相關專業另行審查</small></li>
<li>出廠測試計畫（依 ANSI/HI 14.6 驗收等級之水力測試、靜壓試驗、振動測試要求）</li>
<li>安裝、操作與維護手冊（含對心容許值、冷態對心偏移量、潤滑規格）</li>
</ul>
<details class="more"><summary>展開：送審文件核對補充細節（乙二醇修正、VFD 與耐壓檢核）</summary>
<dl class="spec">
<dt>非純水流體修正</dt><dd>若系統採用 PG 或 EG 溶液，選型曲線必須標明比重與黏度，軸功率依比重放大，揚程與效率依 ANSI/HI 9.6.7 方法或原廠軟體修正。</dd>
<dt>殼體耐壓 MAWP</dt><dd>確認泵殼與法蘭等級（PN10/PN16/ANSI 150#）之最高允許工作壓力 ≥ 系統最高靜壓 ＋ 泵浦關斷揚程 ＋ 安全餘裕。</dd>
<dt>出廠測試計畫</dt><dd>須明確載明採 ANSI/HI 14.6 何種驗收等級（如 Grade 1B 或 2B），不可僅寫「依原廠標準測試」。</dd>
<dt>材質與腐蝕相容性</dt><dd>送審材質表須逐一對應泵殼、葉輪、軸套、耐磨環與機械軸封之端面與彈性體（如 EPDM、氟橡膠（FKM）），確認與系統冷卻水藥劑、乙二醇或去離子水相容。</dd>
<dt>送審圖說與編號</dt><dd>外型圖須標示系統代號與設備編號、操作重量、法蘭標準（PN10/16 或 ANSI 150#）及馬達吊裝／後拉式抽出維修淨空，多型號共冊型錄須明確圈選本次送審機型。</dd>
<dt>備品與特殊工具清單</dt><dd>送審須附兩年運轉建議備品清單（機械軸封組、軸承、耐磨環、聯軸器彈性體、O-ring 墊片）及專用對心或拆裝工具清單，確認與合約維護需求一致。</dd>
<dt>控制與連鎖介面核對</dt><dd>核對 BMS 點表是否包含運轉狀態、故障警報、手自動模式、VFD 頻率回授、輸出電流、進出口壓差及流量確認，並確認 VFD 故障時備援泵自動投入之硬接點連鎖邏輯。</dd>
<dt>法蘭配對與水錘防制審查</dt><dd>審查時須核對泵浦法蘭壓力等級（PN10 / PN16 / ANSI 150#）與管路閥件法蘭規格完全配對；大型高揚程或長距離冷卻水泵吐出側應確認已配置緩閉式止回閥或靜音止回閥，避免停泵時產生破壞性水錘。</dd>
<dt>機械軸封沖洗與冷卻配管</dt><dd>若輸送高溫液冷回水或含微粒冷卻水，須審查機械軸封是否附帶自沖洗管路（Seal Flush Plan）或濾網保護，避免雜質進入端面刮傷密封面或高溫造成彈性體硬化失效。</dd>
<dt>審查意見回覆追蹤</dt><dd>退件或條件核可時須要求廠商於下次送審檢附審查意見回覆對照表，逐條載明修改頁次與葉輪、馬達功率及 NPSHa 數值變更，確保所有審查意見均已落實。</dd>
<dt>備援與隔離閥件審查</dt><dd>確認每台並聯泵浦吸入與吐出側皆設有獨立關斷閥、Y 型或籃式過濾器、排氣閥與泵殼洩水閥，使單台檢修拆換機械軸封或馬達時，其餘運轉泵浦與系統不致停機洩水。</dd>
<dt>耐震限位與慣性基座詳圖</dt><dd>審查慣性基座鋼構框與混凝土配筋詳圖時，須核對彈簧避震器數量配置對稱性及耐震限位器間隙調整說明，確保施工時不會將避震器鎖死。</dd>
<dt>變頻低頻與最小流量保護</dt><dd>審查控制說明書須確認每台變頻泵皆已設定最低頻率下限（避免低速水溫升高與軸承潤滑不足）及最小連續穩定流量（MCSF）旁通閥開啟條件。</dd>
<dt>電氣與諧波審查邊界</dt><dd>送審文件之馬達效率等級、絕緣等級、VFD 諧波抑制（IEEE 519）與軸電流保護措施資料齊全後，空調專業應標註「請電氣專業另行審查」。</dd>
<dt>系統耐壓與水錘安全裕度</dt><dd>核對泵浦關斷揚程加上系統最高靜壓之總和，須小於泵殼、機械軸封、可撓接頭及管路法蘭之最低額定耐壓等級，並保留合理設計安全裕度。</dd>
<dt>現場對心與潤滑手冊核對</dt><dd>送審檢附之安裝維護手冊須載明冷態對心偏移量、軟腳允許值、油脂皂基型號及初次補脂間隔，供現場施工與試車驗收依循。</dd>
</dl>
</details>
</section>

<section><h3>泵浦曲線與選型點位置</h3>
<p class="gist">審曲線不能只看設計點落在哪。單台、並聯、最小流量 MCSF、關斷、run-out 每一點都要在安全範圍內，任何一點出界，現場遲早會遇到。</p>
${HV.fig.flow([
  {t:'設計點', sub:'BEP 70–110% (POR)'},
  {t:'單台運轉點', sub:'最易過載與氣蝕'},
  {t:'並聯運轉點', sub:'防跌出 POR 左側'},
  {t:'MCSF 與關斷', sub:'VFD 下限與耐壓'}
],{label:'泵浦選型曲線四類必查操作點'})}
<ul class="chk">
<li>設計操作點是否落在 BEP 流量的 70%–110% 範圍內，且效率符合規格最低要求</li>
<li>葉輪直徑是否留有餘地（不宜一開始就選到該泵殼的最大葉輪直徑，通常建議 ≤ 最大直徑的 90–95% <span class="tag">經驗值</span>）</li>
<li>馬達額定功率是否滿足該葉輪全曲線不過載（non-overloading），且服務係數（Service Factor）未遭濫用計入</li>
<li>泵浦殼體設計壓力（MAWP）≥ 泵浦關斷揚程 ＋ 系統最高靜壓 ＋ 安全餘裕</li>
<li>並聯泵浦為同型號同葉輪，H-Q 曲線自關斷點往右連續下降（無駝峰），避免並聯時不穩定搶水</li>
<li>變頻運轉時以相似定律（Q ∝ N、H ∝ N²）畫出最低頻率曲線，確認在系統靜揚程與控制壓差設定下仍有流量</li>
<li>流體非純水時，曲線已依比重修正軸功率，黏度修正依 ANSI/HI 9.6.7 方法或原廠軟體說明</li>
</ul>
<details class="more"><summary>展開：六大選型點意義與審查重點對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>應標示的點</th><th>意義</th><th>審查重點</th></tr></thead>
<tbody>
<tr><td><b>設計點</b></td><td>設計流量 × 設計揚程</td><td>落在 BEP 70%–110%（POR，參考 ANSI/HI 9.6.3），效率達規格最低值</td></tr>
<tr><td><b>單台運轉點</b></td><td>並聯系統中只開一台時，單台泵與系統曲線的交點</td><td>流量往右偏，最容易過載與 NPSH 不足；須在容許運轉區間（AOR）內</td></tr>
<tr><td><b>並聯運轉點</b></td><td>N 台並聯總曲線與系統曲線交點，再水平回推每台的流量</td><td>每台流量變小，確認不跌出 POR 左側</td></tr>
<tr><td><b>最小流量 MCSF</b></td><td>原廠允許的最小連續穩定流量</td><td>VFD 最低頻率與旁通閥設定須保證不低於此點</td></tr>
<tr><td><b>關斷揚程</b></td><td>流量為零時的揚程</td><td>加上系統最高靜壓後不得超過泵殼、管路、閥件之設計壓力</td></tr>
<tr><td><b>最大流量（run-out）</b></td><td>系統阻力最低（全部閥全開、單台運轉）時的流量</td><td>馬達不過載、NPSHr 仍有餘裕</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>NPSHa 計算書審查</h3>
<p class="gist">型錄的 NPSHr（NPSH3）是揚程已經掉 3% 時量的，代表那時已在氣蝕。所以計算書要用最高水溫、最低水位、濾網髒堵和 run-out 流量來算，再留餘裕。</p>
<div class="call memo"><b>NPSHa 審查三查口訣</b>「一查最高回水溫、二查最低操作水位、三查 run-out 流量 NPSHr；三者錯一即偏樂觀。」</div>
<details class="more"><summary>展開：NPSHa 公式、最不利條件與冷卻水塔泵算例</summary>
<dl class="spec">
<dt>公式</dt><dd><code>NPSHa = (P<sub>atm</sub> − P<sub>v</sub>) / (ρg) + H<sub>s</sub> − h<sub>f,s</sub></code>；H<sub>s</sub> 為吸水液面高於泵浦中心線的高度（低於為負），h<sub>f,s</sub> 為吸入管全部損失（含過濾器、閥、彎頭）</dd>
<dt>最不利條件</dt><dd>最高水溫（P<sub>v</sub> 最大）、最低液位、過濾器堵塞時的壓損、最大單台流量（NPSHr 最大、h<sub>f,s</sub> 最大）、案場海拔（P<sub>atm</sub>）</dd>
<dt>餘裕</dt><dd>依 ANSI/HI 9.6.1 依用途給的 NPSH 餘裕比；本知識庫採 <code>NPSHa ≥ NPSHr + 0.6 m</code> 與 <code>1.1–1.3 × NPSHr</code> 取大者作為審查門檻</dd>
</dl>
<h4>算例：開放式冷卻水塔泵</h4>
<ol class="flow">
<li><b>條件</b>水溫 37 °C（P<sub>v</sub> ≈ 6.28 kPa、ρ ≈ 993 kg/m³）、海平面 101.325 kPa、水塔最低水位高於泵中心 1.5 m、吸入管損失 1.2 m</li>
<li><b>大氣與蒸氣壓頭</b><code>101.325 / (0.993 × 9.81) ≈ 10.40 m</code>；<code>6.28 / (0.993 × 9.81) ≈ 0.64 m</code></li>
<li><b>NPSHa</b><code>10.40 − 0.64 + 1.5 − 1.2 ≈ 10.1 m</code></li>
<li><b>過濾器堵塞情境</b>若吸入損失增至 4.5 m → NPSHa ≈ 6.8 m；若 run-out 點 NPSHr = 5.5 m，門檻為 max(5.5 + 0.6, 1.2 × 5.5) = 6.6 m，<b>餘裕已幾乎用完</b></li>
</ol>
<div class="call tip"><b>看計算書時先找這三件事</b>①水溫是否用最高冷卻水回水溫度（不是設計供水溫度）；②液位是否用水塔最低操作水位（不是溢流水位）；③NPSHr 是否讀在 run-out 流量（不是設計流量）。三者任一錯誤，計算結果都會偏樂觀。</div>
</details>
</section>

<section><h3>馬達、軸封、材質與振動噪音</h3>
<p class="gist">逐項看四件事：馬達效率等級（IE）、有沒有 VFD 軸電流保護、軸封的耐壓和材質跟流體合不合，以及振動噪音標準有沒有寫成可以驗收的數字。</p>
<details class="more"><summary>展開：馬達、VFD、軸封、材質、振動、噪音與軸承審查表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>審查重點</th><th>常見問題</th></tr></thead>
<tbody>
<tr><td><b>馬達效率等級</b></td><td>IE 等級依 IEC 60034-30-1 分級，確認銘牌與規格要求一致（如 IE3 / IE4）並符合當地法規最低效率</td><td>送審型錄寫 IE3，實際出貨為不同系列</td></tr>
<tr><td><b>VFD 相容</b></td><td>變頻專用絕緣、軸接地刷或絕緣軸承、低速冷卻能力（自冷馬達低轉速散熱不足）</td><td>未說明軸電流保護，運轉 1–2 年後軸承電蝕</td></tr>
<tr><td><b>機械軸封</b></td><td>型式（單封 / 雙封、平衡型 / 非平衡型）、端面材質組合、彈性體材質相容（乙二醇、水處理藥劑）、溫度與壓力上限</td><td>系統靜壓高的低樓層泵選用低壓力等級軸封</td></tr>
<tr><td><b>材質</b></td><td>泵殼（鑄鐵 / 球墨鑄鐵 / 不鏽鋼）、葉輪（青銅 / 不鏽鋼）、軸與軸套（不鏽鋼）與流體腐蝕性相容 <span class="tag">依案場</span></td><td>純水或高電導度敏感系統未採不鏽鋼過液件</td></tr>
<tr><td><b>振動</b></td><td>保證值須寫明量測位置（軸承座水平、垂直、軸向）、量測量（速度 mm/s RMS）、頻寬與依據標準（ANSI/HI 9.6.4 依泵型與功率給定允許值）</td><td>只寫「符合國際標準」，現場無法驗收</td></tr>
<tr><td><b>噪音</b></td><td>保證值的量測距離（如 1 m）、加權（dB(A)）、運轉條件 <span class="tag">依案場</span></td><td>僅附馬達噪音、未含泵浦流體噪音</td></tr>
<tr><td><b>軸承</b></td><td>軸承壽命（L10 小時）與潤滑方式（油脂 / 油浴）、補脂口位置 <span class="tag">依案場</span></td><td>規格要求壽命與型錄計算條件不同</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>基礎、避震與並聯配置</h3>
<p class="gist">這一節看泵浦站不站得穩、壞了修不修得動：慣性基座夠不夠重、彈簧靜變位、限位拉桿，以及備援泵能不能線上隔離、有沒有吊裝空間。</p>
<ul class="chk">
<li>慣性基座尺寸與重量（常見為泵浦＋馬達總重 1.5–2 倍 <span class="tag">經驗值</span>），能承受吐出口推力並降低重心</li>
<li>彈簧避震器靜變位與機房樓板跨距相符，型式（自由彈簧 / 限位彈簧）與耐震限制器有說明<small>選用原則參考 ASHRAE Handbook—HVAC Applications「Noise and Vibration Control」</small></li>
<li>進出口可撓接頭型式、壓力等級與限位拉桿（tie-rod）是否列入</li>
<li>並聯泵各自出口設止回閥與關斷閥，吸入側共用集管流速與分配合理（避免最末台吸入不足）</li>
<li>備援泵可在線隔離檢修（前後關斷閥、洩水與排氣）</li>
<li>維修空間：後拉式泵的馬達拉出空間、中開泵上蓋吊起高度、吊點或吊樑</li>
</ul>
<details class="more"><summary>展開：基礎避震與並聯集管審查補充說明</summary>
<dl class="spec">
<dt>並聯共用集管</dt><dd>共用吸入集管流速應保持均勻合理，支管採順水斜接或足夠間距，避免前端泵浦搶水導致最末台發生氣蝕。</dd>
<dt>並聯共用集管</dt><dd>共用吸入集管流速應保持均勻合理，支管採順水斜接或足夠間距，避免前端泵浦搶水導致最末台發生氣蝕。</dd>
<dt>限位拉桿（Tie-rod）</dt><dd>橡膠或金屬可撓接頭必須依設計壓力配置限位拉桿，避免泵浦啟動與關斷高壓將接頭拉長爆裂。</dd>
<dt>彈簧避震器與基座檢核</dt><dd>審查時須核對彈簧避震器額定靜變位是否與樓板結構跨距匹配，並確認慣性基座尺寸足以容納泵浦與馬達底座且預留地腳螺栓錨定間距。</dd>
</dl>
</details>
</section>

<section><h3>圖面與界面檢查</h3>
<p class="gist">圖面上要對的是會影響水流和量測的地方：吸入直管段、異徑管方向、雙吸泵前彎頭的擺向、取壓點位置，以及和 BMS / VFD 的介面分工。</p>
<ul class="chk">
<li>泵浦吸入側配管：直管段長度（≥ 5D）、異徑管方向（<b>水平管偏心頂平</b>、<b>上方來水偏心底平</b>）、雙吸泵彎頭平面（須垂直泵軸）、過濾器位置與網目</li>
<li>壓力錶 / 壓差傳訊器取壓點位於泵浦法蘭附近直管段，非彎頭或異徑管處</li>
<li>膨脹水箱 / 定壓裝置接點位於泵浦吸入側，與補水點位置一致</li>
<li>最小流量旁通管路與閥件尺寸（VPF 系統）</li>
<li>VFD 盤位置、配線距離與散熱<small>電氣請相關專業另行審查</small></li>
<li>BMS 點位：運轉 / 故障 / 手自動、頻率回授、電流、進出口壓力、流量；與控制說明一致<small>弱電請相關專業另行審查</small></li>
<li>排水：軸封滴漏、泵殼洩水接至地排，機房地面排水坡度</li>
</ul>
<details class="more"><summary>展開：取壓點與配電控制介面審查注意</summary>
<dl class="spec">
<dt>取壓點位置</dt><dd>若壓力錶設於彎頭或異徑管處，局部動壓轉換會造成讀值失真，試車時無法準確比對 H-Q 曲線。</dd>
<dt>專業審查分工</dt><dd>VFD 盤容量、諧波與軸電流保護請電氣專業另行審查；BMS 點位與控制邏輯請弱電/控制專業會簽確認。</dd>
</dl>
</details>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<p class="gist">列出最常退件的幾項和審查意見怎麼寫（業主方語氣）：曲線沒標點、乙二醇沒修正、缺 NPSHa 計算、缺軸電流保護。</p>
${HV.fig.compare(
  {ok:false, title:'退件高頻缺漏', lines:['僅附標準型錄曲線，未標葉輪與操作點','乙二醇系統仍套純水繪製性能曲線','VFD 馬達未說明軸接地或絕緣軸承','振動保證值僅寫「符合國際標準」']},
  {ok:true, title:'業主端審查意見重點', lines:['要求標註實際切削葉輪與單台/並聯點','要求依實際溶液比重與黏度重算曲線','要求納入軸電流保護；電氣請相關專業審查','要求明列量測位置、單位與 HI 9.6.4 允收值']},
  {label:'泵浦送審高頻缺漏與業主意見對應'}
)}
<details class="more"><summary>展開：八大常見缺漏與業主口吻審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>曲線圖僅貼目錄標準曲線，未標出選用葉輪與操作點</td><td>請補充標註實際切削葉輪直徑、設計操作點、單台與並聯運轉點之原廠性能曲線圖。</td></tr>
<tr><td>操作點偏離 BEP 過遠</td><td>所選型號設計點位於 BEP 125% 處，已超出優先運轉區間（POR），請改選適當型號或檢討葉輪尺寸。</td></tr>
<tr><td>馬達未達全曲線不過載</td><td>所選馬達額定功率僅略高於設計點軸功率，單台運轉時恐有過載風險，請確認為全曲線不過載設計或加大馬達規格。</td></tr>
<tr><td>未說明乙二醇溶液修正</td><td>本迴路採 PG25 乙二醇溶液，送審曲線仍以純水繪製，請依實際比重與黏度修正揚程、流量與軸功率。</td></tr>
<tr><td>未附 NPSHa 計算</td><td>未見冷卻水泵 NPSHa 計算書，請以最高回水溫度、水塔最低操作水位及 run-out 流量條件檢附計算，並說明餘裕。</td></tr>
<tr><td>振動保證值未定義</td><td>送審資料振動值僅載明「符合國際標準」，請明列量測位置、量測單位與允收值及所依據標準，以利現場驗收。</td></tr>
<tr><td>VFD 馬達未說明軸電流保護</td><td>本泵浦採變頻驅動，未見軸接地或絕緣軸承之說明，請補充並納入馬達規格。</td></tr>
<tr><td>並聯曲線未檢核</td><td>請補充兩台並聯與單台運轉之系統曲線交點，並確認各運轉情境之 NPSH 餘裕與馬達負載。</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>審查冷卻水泵 NPSHa 計算書時，哪三個條件若填錯會導致結果偏樂觀？</p><div>①水溫未用最高回水溫、②液位未用水塔最低操作水位、③NPSHr 未讀在單台 run-out 最大流量點。</div></div>
<div class="recall"><p>為什麼變頻（VFD）泵浦送審時必須要求說明「軸接地或絕緣軸承」？</p><div>因為 VFD 高頻切換會產生軸電壓與軸電流，若無軸接地刷或絕緣軸承導流隔離，運轉 1–2 年後軸承滾道會電蝕損壞。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>性能曲線須標明實際切削葉輪、轉速、流體比重黏度，並標齊設計、單台、並聯、MCSF 與關斷點。</li>
<li>葉輪選型宜 ≤ 最大直徑 90–95%，馬達須滿足全曲線不過載且不得濫用 Service Factor。</li>
<li>NPSHa 計算須採最高回水溫、最低操作水位、過濾器髒堵壓損與 run-out 點 NPSHr。</li>
<li>VFD 馬達須含軸電流保護（電氣請相關專業另審），振動保證值須明列測點與 ANSI/HI 9.6.4 基準。</li>
<li>圖面確認 ≥ 5D 吸入直管段、水平偏心頂平（上方來水偏心底平）與雙吸泵彎頭垂直泵軸。</li>
</ol>
</section>
<p class="src">出處：ANSI/HI 14.6、9.6.1、9.6.3、9.6.4、9.6.7；IEC 60034-30-1；ASHRAE Applications；業主方送審實務。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>對心要做三次</b>灌漿後、接管法蘭鎖緊後、管路沖洗完各做一次雷射對心。出廠時對好的，經過運輸和接管一定會跑掉。</div>
  <div><b>吸入口的偏心異徑管看水從哪來</b>水平接進來用「偏心頂平」，從上方下來用「偏心底平」，目的是不讓管頂積空氣。裝反就會積氣、引發氣蝕。</div>
  <div><b>沖洗不要過正式泵，也不要乾轉</b>沖洗焊渣時用旁通把正式泵隔開。確認轉向要先脫開聯軸器再點動；泵浦裡沒水絕對不能轉，軸封很快就燒壞。</div>
</div>

<div class="nums">
  <div class="num"><b>≤ 0.05 mm</b><span>軟腳與管路應力門檻</span><small>鬆開地腳或法蘭螺栓之位移上限（經驗值）</small></div>
  <div class="num"><b>≥ 5D</b><span>吸入口前直管段</span><small>避免流場偏心造成單側氣蝕（ANSI/HI 9.6.6）</small></div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">泵浦安裝照這個順序走：進場檢查 → 基礎二次灌漿 → 三次對心 → 不受力配管 → 旁通沖洗。試壓沖洗完還要再對一次心，簽認後才能開機（停留點）。</p>
${HV.fig.flow([
  {t:'進場與灌漿', sub:'檢查銘牌·無收縮灌漿'},
  {t:'初次對心', sub:'養護後接管前粗對心'},
  {t:'獨立支撐配管', sub:'法蘭無應力對接'},
  {t:'試壓與沖洗', sub:'旁通隔離·清濾網'},
  {t:'最終雷射對心', sub:'鎖緊後複測·點動轉向', hold:true}
],{label:'泵浦施工安裝五階段與停留點'})}
<details class="more"><summary>展開：七步驟完整施工順序與最終對心停留點</summary>
<ol class="flow">
<li><b>進場檢查</b>核對型號、葉輪直徑、馬達銘牌、法蘭等級與送審核可資料一致；外觀無碰撞、法蘭口封蓋完整</li>
<li><b>基礎與灌漿</b>基礎（或慣性基座）放樣、地腳螺栓定位、墊片調平，無收縮水泥二次灌漿並養護</li>
<li><b>第一次對心</b>灌漿養護後、接管前，做粗對心並記錄</li>
<li><b>配管</b>先完成獨立支撐，再以無應力方式接上泵浦法蘭；可撓接頭、閥件、過濾器、儀表依圖安裝</li>
<li><b>第二次對心</b>管路法蘭鎖緊後複測，確認配管未拉偏泵浦</li>
<li><b>試壓與沖洗</b>泵浦隔離或以臨時短管旁通，沖洗完成後清理過濾器</li>
<li><b>第三次對心與轉向確認</b>試壓沖洗後最終對心，脫開聯軸器點動確認轉向</li>
</ol>
<div class="call hold"><b>Hold Point — 管路鎖緊後再做最終雷射對心</b>許多施工商在接管前做完對心就以為完工，管路鎖緊時產生的應力會拉歪泵殼導致對心跑掉，開機後軸承與軸封迅速損壞。對心紀錄須監造簽認後才可進入試車。</div>
</details>
</section>

<section><h3>進場檢查與基礎灌漿</h3>
<p class="gist">設備一到先看銘牌、封蓋是否完整，再用手轉轉看軸順不順（盤車）。底座內腔要用無收縮水泥灌滿，彈簧限位螺栓照程序放開。</p>
<details class="more"><summary>展開：進場五項檢查與基礎灌漿避震規格</summary>
<ul>
<li><b>文件</b>：出貨清單、出廠測試報告（若有見證測試，與見證結果一致）、安裝維護手冊、聯軸器與軸封資料。</li>
<li><b>銘牌</b>：泵浦型號、葉輪直徑、額定流量揚程；馬達功率、極數、電壓、效率等級與送審一致。</li>
<li><b>外觀</b>：泵殼與底座無裂痕、法蘭面無刮傷、吸入與吐出口封蓋完整（防止異物進入）。</li>
<li><b>盤車</b>：用手轉動聯軸器，轉動順暢、無卡滯與異音。</li>
<li><b>儲存</b>：未立即安裝時置於室內乾燥處，並依原廠要求定期盤車，避免軸承同一位置長期受壓。</li>
</ul>
<dl class="spec">
<dt>基礎水平</dt><dd>以精密水平儀於底座加工面量測，水平度依原廠安裝手冊 <span class="tag">依型錄</span>；調平以不鏽鋼墊片或調整螺栓，不可用木楔</dd>
<dt>二次灌漿</dt><dd>無收縮水泥灌漿須填滿底座內腔（底座設有灌漿孔與排氣孔），養護完成後才可鎖緊地腳螺栓</dd>
<dt>慣性基座</dt><dd>混凝土慣性基座重量一般為泵浦＋馬達總重 1.5–2 倍 <span class="tag">經驗值</span>，以彈簧避震器支撐</dd>
<dt>彈簧避震器</dt><dd>施工期間以限位螺栓鎖住，充水後再依原廠程序釋放並調整至設計靜變位，確認基座水平且四角變位一致</dd>
<dt>耐震</dt><dd>耐震限制器與基座之間留設計間隙，不可頂死（頂死等於避震失效）<small>耐震計算請相關專業另行審查</small></dd>
</dl>
</details>
</section>

<section><h3>對心：雷射對心、冷態與熱態</h3>
<p class="gist">對心前先處理兩件會讓數字失真的事：軟腳（底座某一腳沒貼平）和管路把泵浦拉歪的應力，要控制在 0.05 mm 以內。高溫迴路還要預留熱膨脹偏移，熱機後再量一次。</p>
<details class="more"><summary>展開：雷射對心七大要點與警告說明</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>做法與要點</th></tr></thead>
<tbody>
<tr><td><b>量測方法</b></td><td>建議用雷射對心儀，量測平行偏移（offset）與角度偏差（angularity），水平與垂直兩方向都要記錄</td></tr>
<tr><td><b>容許值</b></td><td>依聯軸器或泵浦原廠的轉速對應表 <span class="tag">依型錄</span>；轉速越高容許值越嚴</td></tr>
<tr><td><b>軟腳（soft foot）</b></td><td>對心前逐腳鬆開螺栓量測抬升量，常見要求 ≤ 0.05 mm <span class="tag">經驗值</span>；超過以墊片修正，否則鎖緊後機殼變形</td></tr>
<tr><td><b>管路應力檢查</b></td><td>於聯軸器架百分錶，鬆開泵浦法蘭螺栓，觀察軸位移；位移過大代表配管強迫對接，常見門檻 0.05 mm <span class="tag">經驗值</span></td></tr>
<tr><td><b>冷態對心</b></td><td>常溫下的對心目標值。冰水、冷卻水泵溫度變化小，通常以零偏移為目標</td></tr>
<tr><td><b>熱態補償</b></td><td>高溫流體（熱水、高溫液冷迴路）或大馬達運轉後熱膨脹不同，原廠提供冷態預留偏移量 <span class="tag">依型錄</span>；必要時運轉至溫度穩定後停機立即複測（熱態對心）</td></tr>
<tr><td><b>次數與時機</b></td><td>灌漿後、配管後、試壓沖洗後各一次；試車後或更換軸承 / 馬達後再複查</td></tr>
</tbody></table></div>
<div class="call warn"><b>出廠對心不等於現場對心</b>底座式泵浦出廠時雖已對心，但運輸、吊裝與灌漿都會改變。一體式立式管線泵（close-coupled）無聯軸器對心問題，但仍須檢查管路應力。</div>
</details>
</section>

<section><h3>進出口配管要點</h3>
<p class="gist">吸入側：偏心異徑管水平來水用頂平、上方來水用底平；雙吸泵前的彎頭要和泵軸垂直。吐出側依序接軟接頭、止回閥、關斷閥。</p>
<div class="chartbox" style="margin-top:14px"><div class="scroll"><svg viewBox="0 0 740 310" style="width:100%;min-width:540px;height:auto" role="img" aria-label="泵浦吸入口異徑管四種安裝工況圖解">
  <rect x="8" y="10" width="352" height="140" rx="10" fill="none" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="22" y="32" font-size="13" font-weight="700" fill="var(--ok)">✓ 1. 水平吸入：偏心「頂平」（Flat-on-Top）</text>
  <path d="M30 62 L210 62 L210 100 L150 100 L70 116 L30 116 Z" fill="color-mix(in srgb,var(--cold) 14%,transparent)" stroke="var(--ink)" stroke-width="2"/>
  <rect x="210" y="54" width="60" height="58" rx="6" fill="var(--bg)" stroke="var(--cold)" stroke-width="2.2"/><text x="240" y="87" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">泵浦</text>
  <line x1="25" y1="62" x2="215" y2="62" stroke="var(--ok)" stroke-width="2.5" stroke-dasharray="4 3"/>
  <text x="120" y="53" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ok)">頂部齊平線（無死角，氣泡順利排出）</text>
  <text x="140" y="136" text-anchor="middle" font-size="11" fill="var(--mute)">推薦標準配置：底部斜坡向上，絕不積氣</text>

  <rect x="380" y="10" width="352" height="140" rx="10" fill="none" stroke="var(--bad)" stroke-width="1.8"/>
  <text x="394" y="32" font-size="13" font-weight="700" fill="var(--bad)">✕ 2. 水平吸入：同心異徑管（易氣蝕）</text>
  <path d="M402 58 L460 58 L525 68 L582 68 L582 106 L525 106 L460 116 L402 116 Z" fill="color-mix(in srgb,var(--cold) 14%,transparent)" stroke="var(--ink)" stroke-width="2"/>
  <rect x="582" y="54" width="60" height="58" rx="6" fill="var(--bg)" stroke="var(--cold)" stroke-width="2.2"/><text x="612" y="87" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">泵浦</text>
  <ellipse cx="472" cy="64" rx="22" ry="6" fill="var(--warn)" opacity=".85"/>
  <text x="480" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bad)">頂部形成氣袋！</text>
  <text x="556" y="136" text-anchor="middle" font-size="11" fill="var(--bad)">氣泡被吸入葉輪潰滅 → 氣蝕與高頻噪音</text>

  <rect x="8" y="162" width="352" height="140" rx="10" fill="none" stroke="var(--bad)" stroke-width="1.8"/>
  <text x="22" y="184" font-size="13" font-weight="700" fill="var(--bad)">✕ 3. 水平吸入：偏心「底平」（嚴重氣囊）</text>
  <path d="M30 208 L90 208 L155 224 L210 224 L210 262 L30 262 Z" fill="color-mix(in srgb,var(--cold) 14%,transparent)" stroke="var(--ink)" stroke-width="2"/>
  <rect x="210" y="210" width="60" height="58" rx="6" fill="var(--bg)" stroke="var(--cold)" stroke-width="2.2"/><text x="240" y="243" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">泵浦</text>
  <ellipse cx="105" cy="217" rx="34" ry="8" fill="var(--bad)" opacity=".85"/>
  <text x="112" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bad)">巨大氣囊（Air Pocket）</text>
  <text x="184" y="288" text-anchor="middle" font-size="11" fill="var(--bad)">嚴重錯誤：吸入口截面積縮減、泵浦氣縛失流</text>

  <rect x="380" y="162" width="352" height="140" rx="10" fill="none" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="394" y="184" font-size="13" font-weight="700" fill="var(--ok)">✓ 4. 上方來水（Top-Down）：偏心「底平」</text>
  <path d="M412 198 L412 264 L582 264 L582 228 L522 228 L462 212 L448 212 L448 198 Z" fill="color-mix(in srgb,var(--cold) 14%,transparent)" stroke="var(--ink)" stroke-width="2"/>
  <rect x="582" y="214" width="60" height="58" rx="6" fill="var(--bg)" stroke="var(--cold)" stroke-width="2.2"/><text x="612" y="247" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">泵浦</text>
  <text x="488" y="208" font-size="10.5" font-weight="600" fill="var(--ok)">↑ 氣泡沿頂斜坡回排至立管</text>
  <text x="556" y="288" text-anchor="middle" font-size="11" fill="var(--mute)">上方垂直來水轉水平時，改用「底平」才不會卡氣</text>
</svg></div><p class="hint">水平來水必用「偏心頂平」，唯有上方立管向下轉彎進入吸入口時才改用「偏心底平」，讓氣泡自然往上游浮升。</p></div>

<details class="more"><summary>展開：配管八項配件要求、標準進出水順序圖與雙吸泵彎頭對比圖</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>配件 / 位置</th><th>要求</th><th>做錯的後果</th></tr></thead>
<tbody>
<tr><td><b>獨立支撐</b></td><td>泵浦前後第一組支吊架須落地或獨立承重，法蘭螺栓可無應力自由穿入</td><td>泵殼變形、對心破壞、軸封漏水</td></tr>
<tr><td><b>吸入直管段</b></td><td>吸入口前留足直管段，常見 ≥ 5D <span class="tag">經驗值</span>，詳 ANSI/HI 9.6.6；空間不足時用吸入口擴散器（suction diffuser）</td><td>入流偏流，葉輪單側氣蝕、振動</td></tr>
<tr><td><b>彎頭方向</b></td><td>雙吸泵吸入口前的彎頭平面須與泵軸垂直，否則兩側進水不均</td><td>軸向力不平衡、軸承過熱</td></tr>
<tr><td><b>偏心異徑管</b></td><td><b>水平吸入</b>一律「偏心頂平（Flat-on-Top）」；<b>上方來水</b>轉水平進入吸入口時改採「偏心底平（Flat-on-Bottom）」讓氣泡往回排向立管</td><td>水平管裝同心或底平會積聚頂部大氣囊，引發氣縛與劇烈氣蝕</td></tr>
<tr><td><b>過濾器</b></td><td>吸入側 Y 型或籃式過濾器，網目依原廠；試車初期可加臨時細網，試車後換正式網；前後裝壓力錶或壓差錶</td><td>堵塞時 NPSHa 驟降</td></tr>
<tr><td><b>可撓接頭</b></td><td>裝在泵浦與第一個固定點之間，依壓力加限位拉桿（tie-rod）；不可用來補償管路錯位</td><td>軟接頭拉長爆裂、振動傳遞</td></tr>
<tr><td><b>止回閥與關斷閥</b></td><td>吐出口依序為可撓接頭 → 止回閥（靜音 / 緩閉型防水錘）→ 關斷閥</td><td>停泵水錘、並聯泵逆流倒轉</td></tr>
<tr><td><b>儀表</b></td><td>進出口壓力錶（附隔離旋塞）、溫度計套管；取壓點在直管段</td><td>讀值受局部流場影響，無法反推流量</td></tr>
</tbody></table></div>

<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 205" style="width:100%;min-width:540px;height:auto" role="img" aria-label="泵浦進出水標準配管順序示意圖">
  <rect x="8" y="10" width="724" height="185" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="13.5" font-weight="700" fill="var(--ink)">泵浦標準進出水配管順序與支撐要點（由吸入側到吐出側）</text>
  <line x1="24" y1="106" x2="340" y2="106" stroke="var(--cold)" stroke-width="4"/>
  <rect x="44" y="88" width="54" height="36" rx="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/><text x="71" y="110" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">關斷閥</text>
  <rect x="114" y="88" width="62" height="36" rx="5" fill="var(--bg)" stroke="var(--warn)" stroke-width="1.8"/><text x="145" y="110" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">Y型過濾</text>
  <rect x="192" y="88" width="66" height="36" rx="5" fill="var(--bg)" stroke="var(--brand)" stroke-width="1.8"/><text x="225" y="104" text-anchor="middle" font-size="10" font-weight="600" fill="var(--ink)">可撓接頭</text><text x="225" y="117" text-anchor="middle" font-size="9.5" fill="var(--brand)">+Tie-rod</text>
  <polygon points="274,90 326,95 326,117 274,122" fill="var(--bg)" stroke="var(--ok)" stroke-width="2"/><text x="300" y="109" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--ok)">偏心頂平</text>
  <line x1="105" y1="112" x2="105" y2="154" stroke="var(--mute)" stroke-width="3"/><rect x="93" y="152" width="24" height="6" fill="var(--mute)"/>
  <text x="105" y="172" text-anchor="middle" font-size="10" fill="var(--mute)">獨立支撐(不壓泵)</text>
  <rect x="340" y="76" width="84" height="60" rx="8" fill="color-mix(in srgb,var(--cold) 18%,transparent)" stroke="var(--cold)" stroke-width="2.5"/>
  <text x="382" y="103" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">離心泵</text>
  <text x="382" y="121" text-anchor="middle" font-size="10" fill="var(--mute)">≥5D直管段原則</text>
  <line x1="424" y1="106" x2="716" y2="106" stroke="var(--hot)" stroke-width="4"/>
  <polygon points="440,95 486,90 486,122 440,117" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/><text x="463" y="109" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--ink)">擴徑管</text>
  <rect x="500" y="88" width="66" height="36" rx="5" fill="var(--bg)" stroke="var(--brand)" stroke-width="1.8"/><text x="533" y="104" text-anchor="middle" font-size="10" font-weight="600" fill="var(--ink)">可撓接頭</text><text x="533" y="117" text-anchor="middle" font-size="9.5" fill="var(--brand)">+Tie-rod</text>
  <rect x="580" y="88" width="58" height="36" rx="5" fill="var(--bg)" stroke="var(--hot)" stroke-width="1.8"/><text x="609" y="110" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--hot)">止回閥</text>
  <rect x="652" y="88" width="54" height="36" rx="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/><text x="679" y="110" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink)">關斷閥</text>
  <line x1="645" y1="112" x2="645" y2="154" stroke="var(--mute)" stroke-width="3"/><rect x="633" y="152" width="24" height="6" fill="var(--mute)"/>
  <text x="645" y="172" text-anchor="middle" font-size="10" fill="var(--mute)">獨立支撐</text>
</svg></div><p class="hint">吐出側順序為「可撓接頭 → 止回閥 → 關斷閥」，檢修止回閥時才可利用關斷閥隔離；膨脹水箱須接在吸入側零壓點。</p></div>

<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 195" style="width:100%;min-width:520px;height:auto" role="img" aria-label="雙吸泵吸入口彎頭平面方向對比圖">
  <rect x="8" y="10" width="352" height="175" rx="10" fill="none" stroke="var(--bad)" stroke-width="1.8"/>
  <text x="22" y="34" font-size="13" font-weight="700" fill="var(--bad)">✕ 錯誤：雙吸泵前彎頭「平行」泵軸（上視圖）</text>
  <path d="M50 56 L50 105 Q50 120 65 120 L145 120" fill="none" stroke="var(--cold)" stroke-width="14"/>
  <rect x="145" y="75" width="76" height="90" rx="8" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>
  <line x1="125" y1="120" x2="265" y2="120" stroke="var(--brand)" stroke-width="4" stroke-dasharray="4 3"/>
  <rect x="255" y="96" width="60" height="48" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/><text x="285" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">馬達</text>
  <text x="183" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bad)">左側進水多</text>
  <text x="183" y="144" text-anchor="middle" font-size="10.5" fill="var(--mute)">右側進水少</text>
  <text x="184" y="172" text-anchor="middle" font-size="11" fill="var(--bad)">離心力偏流進單側葉輪 → 軸向力失衡燒軸承</text>

  <rect x="380" y="10" width="352" height="175" rx="10" fill="none" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="394" y="34" font-size="13" font-weight="700" fill="var(--ok)">✓ 正確：雙吸泵前彎頭「垂直」泵軸（或 ≥5D直管）</text>
  <path d="M480 54 L480 112 L525 112" fill="none" stroke="var(--cold)" stroke-width="14"/>
  <rect x="525" y="75" width="76" height="90" rx="8" fill="var(--bg)" stroke="var(--ok)" stroke-width="2"/>
  <line x1="505" y1="120" x2="645" y2="120" stroke="var(--brand)" stroke-width="4" stroke-dasharray="4 3"/>
  <rect x="635" y="96" width="60" height="48" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/><text x="665" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">馬達</text>
  <text x="563" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok)">雙側均勻</text>
  <text x="563" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ok)">進入葉輪</text>
  <text x="556" y="172" text-anchor="middle" font-size="11" fill="var(--ok)">垂直平面轉彎（或由上下直進）確保兩側流場對稱</text>
</svg></div><p class="hint">雙吸泵（Split-case）葉輪兩側進水，若空間受限吸入口必須轉彎，彎頭轉彎平面須垂直泵軸，不可平行貼著吸入法蘭轉彎。</p></div>
</details>
</section>

<section><h3>沖洗保護、轉向與常見施工缺失</h3>
<p class="gist">兩個最傷泵浦的施工習慣：拿正式泵沖焊渣、沒充水就點動確認轉向。另外檢查異徑管方向、限位拉桿和避震限位螺栓有沒有照程序放開。</p>
<div class="trap">
  <div><b>錯誤</b>用可撓接頭拉正法蘭偏心，且未設獨立落地管架與限位拉桿。</div>
  <div><b>後果</b>管重拉偏泵殼破壞對心，高壓推力將軟接頭拉長爆裂淹水。</div>
  <div><b>正確</b>設獨立管架無應力對接，橡膠或金屬軟接頭依壓力加裝限位拉桿。</div>
</div>
<details class="more"><summary>展開：沖洗與轉向 Hold Points 及七大常見施工缺失表</summary>
<div class="call hold"><b>Hold Point — 沖洗前保護泵浦</b>系統沖洗不得使用正式泵浦直接循環含焊渣砂石的水；採臨時沖洗泵或旁通短管，沖洗完成並清理過濾器、監造確認後才可接回正式泵浦。</div>
<div class="call hold"><b>Hold Point — 轉向確認</b>首次送電須脫開聯軸器點動馬達，確認轉向與泵殼箭頭一致；嚴禁未充水狀態連同泵浦點動（乾轉會燒損機械軸封）。</div>
<div class="scroll"><table class="stack">
<thead><tr><th>施工缺失</th><th>後果</th><th>預防做法</th></tr></thead>
<tbody>
<tr><td>吸入口使用同心異徑管或凸面朝上</td><td>管頂形成氣袋，造成泵浦氣縛與間歇性氣蝕</td><td>水平吸入管縮管一律採用<b>偏心異徑管且平頂朝上</b></td></tr>
<tr><td>膨脹接頭未裝限位拉桿（tie-rod）</td><td>高壓推力將軟接頭拉長甚至爆裂脫落，造成機房淹水</td><td>橡膠軟接頭或波紋管依設計壓力要求加裝限位控制桿</td></tr>
<tr><td>未設獨立管架，管重壓在泵法蘭</td><td>泵殼變形、軸對心破壞、振動超標與軸封漏水</td><td>泵浦前後第一組支吊架須落實落地或獨立承重</td></tr>
<tr><td>管路未沖洗即啟動正式泵浦</td><td>焊渣與砂石刮傷機械軸封端面，開機即漏水</td><td>沖洗階段隔離泵浦，拆檢臨時濾網</td></tr>
<tr><td>彈簧避震器限位螺栓未釋放</td><td>避震失效，振動與噪音傳至結構</td><td>充水後依程序釋放並記錄靜變位</td></tr>
<tr><td>灌漿未填滿底座（空洞）</td><td>底座共振、振動值偏高</td><td>灌漿時由排氣孔確認溢出，養護後敲擊檢查</td></tr>
<tr><td>對心只做一次且無紀錄</td><td>軸承、軸封早期損壞，責任難釐清</td><td>三階段對心並留存雷射對心報告</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼泵浦對心必須做「三次」？分別在什麼時機做？</p><div>灌漿養護後（粗對心）、管路法蘭鎖緊後（查配管應力）、試壓沖洗後（最終對心）。因為鎖緊法蘭或沖洗拆裝會產生應力拉偏泵殼，出廠對心不等於現場對心。</div></div>
<div class="recall"><p>水平吸入管與上方來水進入泵浦吸入口時，偏心異徑管的方向有何不同？</p><div>水平吸入須「偏心頂平（Flat-on-Top）」避免頂部積氣；上方來水轉水平進入時改用「偏心底平（Flat-on-Bottom）」，讓氣泡沿頂斜坡回排向立管。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>底座二次灌漿須填滿內腔並養護，充水後依程序釋放彈簧避震器限位螺栓。</li>
<li>雷射對心須完成三階段（灌漿後、配管後、沖洗後），軟腳與管路應力門檻 ≤ 0.05 mm。</li>
<li>水平吸入管一律用偏心頂平，上方來水改用偏心底平，雙吸泵彎頭平面須垂直泵軸。</li>
<li>泵浦前後設獨立管架，吐出側依序為「可撓接頭（含拉桿）→ 止回閥 → 關斷閥」。</li>
<li>沖洗時泵浦須旁通隔離，首次點動轉向須脫開聯軸器且嚴禁未充水乾轉。</li>
</ol>
</section>
<p class="src">出處：ANSI/HI 9.6.6、1.4；ASHRAE Handbook；原廠手冊。軟腳與管路應力門檻為常見值，以原廠為準。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>開機前三件事沒確認就不開</b>泵殼充滿水並排完氣、對心有簽認、轉向正確。任何一項沒確認就第一次啟動，軸封和軸承可能直接損壞。</div>
  <div><b>振動量好存起來當基準</b>照 ANSI/HI 9.6.4 量兩個軸承的水平、垂直、軸向三個方向（速度 RMS）並存檔，這組數字是以後判斷劣化的起點。</div>
  <div><b>切換和關斷要實際做給你看</b>驗收時實測並聯兩台分水是否平均、N+1 自動切換、最小流量旁通會不會開，並短暫量一次關斷揚程和曲線比對。</div>
</div>

<div class="nums">
  <div class="num"><b>15 min</b><span>穩態運轉抄表間隔</span><small>連續運轉至軸承溫度穩定期間（經驗值）</small></div>
</div>

<section><h3>試車階段與重點（L1–L5）</h3>
<p class="gist">試車分五層：從 L1 出廠 HI 14.6 測試到 L5 斷電復電整合測試，一層一層確認流量揚程、振動和切換時間都符合。</p>
${HV.fig.timeline([
  {t:'L1', d:'HI 14.6 水力與靜壓'},
  {t:'L2', d:'三階段對心簽認'},
  {t:'L3', d:'單機電流與三向振動'},
  {t:'L4', d:'VFD 整定與 N+1 切換'},
  {t:'L5', d:'斷電復電與流量恢復'}
],{label:'泵浦測試五階段 (L1–L5) 時間軸'})}
<details class="more"><summary>展開：L1–L5 試車階段內容與合格準則表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>工作內容</th><th>關鍵紀錄 / 合格準則</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>依 ANSI/HI 14.6 做水力性能測試（流量、揚程、功率、效率）；靜水壓試驗；依規格做 NPSH、振動測試</td><td>規格指定之 HI 14.6 驗收等級容許誤差</td></tr>
<tr><td><b>L2 到場與安裝檢查</b></td><td>進場核對、基礎灌漿、三階段對心、配管應力、避震器釋放</td><td>對心報告、安裝檢查表簽認</td></tr>
<tr><td><b>L3 單機試車</b></td><td>盤車、點動轉向、充水排氣、單機運轉量測電流、振動、軸承溫度、噪音、壓力</td><td>振動依 ANSI/HI 9.6.4 或規格允收值；機械軸封無可見滴漏</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>TAB 流量與壓差平衡、VFD 壓差 PID 整定、並聯加卸載、備援切換、BMS 點位</td><td>總流量與各分支達設計值容許範圍；切換不斷流</td></tr>
<tr><td><b>L5 整合測試</b></td><td>斷電復電、緊急電源切換、全系統滿載 / 假負載下運轉</td><td>重啟時間、流量恢復時間符合需求</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>出廠測試（FAT）</h3>
<p class="gist">出廠測試的程序書要先送審，並指定 HI 14.6 的驗收等級。測完把實測點疊到送審曲線上，看有沒有落在容許誤差內。</p>
<ul class="chk">
<li>測試程序書事先送審：測試點（至少含關斷、設計點、BEP、run-out 附近）、轉速、葉輪直徑、儀器校正證明</li>
<li>驗收等級（如 ANSI/HI 14.6 Grade 1B、2B 等）在規格與採購文件中明確指定</li>
<li>測試曲線與送審曲線疊圖比對，設計點揚程與流量、效率在容許誤差內</li>
<li>靜水壓試驗壓力與持壓時間依規格，無洩漏</li>
<li>如規格要求：NPSH3 測試、振動、噪音量測</li>
<li>以測試轉速換算至額定轉速時，依相似定律修正並於報告中說明</li>
</ul>
<details class="more"><summary>展開：FAT 測試點位與轉速換算審查注意</summary>
<dl class="spec">
<dt>HI 14.6 驗收等級</dt><dd>Grade 1B 容許誤差較嚴，Grade 2B 較寬；數據中心大型主泵規格書應明確寫出指定等級，不可留空。</dd>
<dt>HI 14.6 驗收等級</dt><dd>Grade 1B 容許誤差較嚴，Grade 2B 較寬；數據中心大型主泵規格書應明確寫出指定等級，不可留空。</dd>
<dt>相似定律換算</dt><dd>若測試台採 50 Hz 電源測試 60 Hz 泵浦，須依相似定律（Q ∝ N、H ∝ N²、P ∝ N³）換算並於報告中檢附原數據與換算後曲線。</dd>
<dt>見證與儀器校正</dt><dd>出廠測試台之流量計、壓力傳訊器與電力分析儀須檢附有效校正證書；每個測試點須待流量與壓力穩定後連續取樣，並與送審曲線疊圖確認是否在容許誤差帶內。</dd>
</dl>
</details>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<p class="gist">第一次開機前逐項確認：沖洗完成、泵殼排氣、吸入口是正壓、三次對心都簽認、馬達絕緣和相序都設好。</p>
<ul class="chk">
<li>管路試壓、沖洗完成，過濾器已清理，臨時濾網已依計畫保留或更換</li>
<li>系統充水完成，高點排氣、泵殼排氣閥排氣完畢（嚴禁乾轉）</li>
<li>定壓裝置 / 膨脹水箱壓力設定完成，吸入口壓力為正壓</li>
<li>三階段對心報告已簽認，聯軸器護罩已安裝</li>
<li>彈簧避震器已釋放並調平，耐震限制器間隙正確</li>
<li>馬達絕緣測試、相序、VFD 參數（額定電流、最低 / 最高頻率、加減速時間）已設定<small>電氣請相關專業另行審查</small></li>
<li>軸承潤滑依原廠完成（出廠是否已加脂需確認，避免重複加脂）</li>
<li>出入口閥門開度依啟動程序（離心泵通常吸入閥全開、吐出閥部分開啟）</li>
<li>壓力錶、溫度計、流量計已安裝並有校正證明</li>
</ul>
<details class="more"><summary>展開：首次啟動前停留點與軸承潤滑注意</summary>
<div class="call hold"><b>首次啟動前</b>承包商完成 pre-start 檢查表，監造 / CxA 確認簽認後才可首次啟動。</div>
<dl class="spec">
<dt>潤滑確認</dt><dd>多數新泵出廠軸承已預填油脂或採永久密封軸承，開機前誤補過量油脂會造成軸承攪拌發熱損壞。</dd>
</dl>
</details>
</section>

<section><h3>單機試車步驟與振動判讀</h3>
<p class="gist">照盤車 → 點動 → 慢慢升到設計點的順序跑，直到軸承溫度穩定。用壓差推算流量時要避開曲線平坦的低流量段，那裡壓差差一點，流量就差很多。</p>
${HV.fig.flow([
  {t:'盤車與點動', sub:'確認順暢與轉向'},
  {t:'升速抄表', sub:'每 15 min 至溫升穩'},
  {t:'三向振動', sub:'H / V / A 速度 RMS'},
  {t:'短暫關斷', sub:'讀壓差即開免沸騰'}
],{label:'泵浦單機試車關鍵步驟'})}
<div class="trap">
  <div><b>錯誤</b>在未裝流量計的情況下，於 H-Q 曲線平坦的低流量區用壓差推算流量。</div>
  <div><b>後果</b>揚程極微小誤差會放大成極大流量誤差，誤判系統流量與效率。</div>
  <div><b>正確</b>採用已校驗壓差錶與正確葉輪曲線，並確認操作點位於曲線陡降區（POR 內）。</div>
</div>
<details class="more"><summary>展開：單機試車七步驟、紀錄判讀表與 ANSI/HI 9.6.4 振動概念</summary>
<ol class="flow">
<li><b>盤車與點動</b>手動盤車順暢；脫開聯軸器時已確認轉向，連接後短暫點動確認無異音</li>
<li><b>啟動</b>以低頻或部分開閥啟動，觀察啟動電流、壓力建立、軸封狀況；有異音或振動立即停機</li>
<li><b>升速至設計點</b>逐步升頻或開閥至設計流量，記錄進出口壓力、流量、電流</li>
<li><b>穩定運轉</b>連續運轉至軸承溫度穩定（連續讀值不再上升），期間每 15 分鐘記錄一次 <span class="tag">經驗值</span></li>
<li><b>振動量測</b>於驅動端與非驅動端軸承座量測水平、垂直、軸向三方向</li>
<li><b>關斷揚程核對</b>短暫關閉吐出閥讀壓差後立即開啟（不可長時間閉閥）</li>
<li><b>停機</b>記錄停機過程是否有水錘、止回閥是否正常關閉、是否反轉</li>
</ol>
<div class="scroll"><table class="stack">
<thead><tr><th>紀錄項目</th><th>量測方式</th><th>判讀</th></tr></thead>
<tbody>
<tr><td><b>流量</b></td><td>電磁 / 超音波流量計；無流量計時以壓差對照 H-Q 曲線推估</td><td>與設計值比較，並標在曲線上確認操作點</td></tr>
<tr><td><b>揚程</b></td><td><code>H = (P<sub>d</sub> − P<sub>s</sub>) / (ρg) + Δz + (v<sub>d</sub>² − v<sub>s</sub>²)/(2g)</code>；Δz 為兩壓力錶高差</td><td>壓力錶不在同一高度或進出口管徑不同時須修正</td></tr>
<tr><td><b>電流 / 功率</b></td><td>三相電流、電壓、VFD 輸出功率</td><td>低於銘牌 FLA，三相平衡</td></tr>
<tr><td><b>振動</b></td><td>速度 mm/s RMS，三方向兩軸承</td><td>依 ANSI/HI 9.6.4 或規格允收值；並作為維運基準值</td></tr>
<tr><td><b>軸承溫度</b></td><td>接觸式或紅外線溫度計量軸承座外殼</td><td>依原廠限值；溫度持續上升不收斂即停機檢查</td></tr>
<tr><td><b>噪音</b></td><td>依規格距離與加權量測，記錄背景噪音</td><td>與保證值比較；氣蝕有類似碎石撞擊的特徵聲</td></tr>
<tr><td><b>軸封</b></td><td>目視</td><td>機械軸封無可見滴漏（磨合期短暫滲漏依原廠說明）</td></tr>
</tbody></table></div>
<h4>振動量測與判讀（ANSI/HI 9.6.4 概念）</h4>
<ul>
<li><b>量測位置</b>：軸承座（驅動端 / 非驅動端），水平、垂直、軸向三方向；立式泵另量馬達頂部。量測點應標記，維運時同點複測才有比較性。</li>
<li><b>量測量</b>：現場驗收一般以振動速度 RMS（mm/s）整體值判定；允收值依泵型（端吸、雙吸、立式）、功率與安裝方式不同，在 ANSI/HI 9.6.4 中分別給定，<b>規格須寫明採用哪一類的值</b>。</li>
<li><b>操作區間</b>：允收值通常針對 POR 內運轉；在 POR 外（低流量或 run-out）振動偏高屬預期現象，應先確認操作點再判斷是否為安裝問題。</li>
<li><b>基準值</b>：試車時的頻譜與整體值存檔，作為日後趨勢比較基準。</li>
</ul>
<div class="call warn"><b>量測壓差推算流量時注意管段與閥門狀態</b>沒有裝設超音波或電磁流量計時，常用「泵浦進出水壓差對照 H-Q 曲線」反推流量。務必確認壓差表已經校驗、葉輪型號與曲線一致，且操作點不在曲線過於平坦的低流量區（揚程小誤差 → 流量大誤差）。</div>
</details>
</section>

<section><h3>並聯、切換與系統功能測試</h3>
<p class="gist">系統功能逐項實測：關斷揚程、並聯兩台分水是否平均、VFD 壓差控制穩不穩、最小流量旁通、N+1 切換，以及復電後能不能自動重啟。</p>
<ul class="chk">
<li>紀錄「關斷揚程」（出口閥短暫全關，確認壓差表讀數與原廠曲線一致；<b>不可長時間閉閥運轉</b>以免水溫沸騰）</li>
<li>並聯運轉：兩台以上同頻運轉時各台流量（或電流）差異合理，無單台被壓制（止回閥未開、搶水）</li>
<li>加卸載測試：依控制邏輯加泵、卸泵，系統壓差與流量過渡平順，無水錘</li>
<li>VFD 壓差控制實測：模擬末端負載關閉 50%，確認泵浦穩定降頻且不震盪、旁通閥動作正確</li>
<li>最低頻率限制與最小流量旁通：降至最低負載時流量不低於主機最小流量與泵浦 MCSF</li>
<li>N+1 備援切換測試：手動斷電或模擬跳脫運轉泵，確認備援泵在設定時間內自動投入，記錄流量中斷時間</li>
<li>斷電復電：自動重啟順序、延時、VFD 是否需人工復歸</li>
<li>BMS 點位：運轉 / 故障狀態、頻率、電流、壓力、流量讀值與現場一致</li>
</ul>
<details class="more"><summary>展開：L4/L5 驗收標準與完整交付文件清單</summary>
<dl class="spec">
<dt>驗收標準</dt><dd>操作點落在送審曲線容許誤差內；振動、噪音、軸承溫度符合規格；無可見軸封洩漏；切換與復電時間符合系統需求</dd>
<dt>驗收標準</dt><dd>操作點落在送審曲線容許誤差內；振動、噪音、軸承溫度符合規格；無可見軸封洩漏；切換與復電時間符合系統需求</dd>
<dt>文件</dt><dd>FAT 報告、對心報告、單機試車紀錄、振動基準值、TAB 報告、功能測試表、VFD 參數表</dd>
<dt>L4/L5 切換實測要點</dt><dd>模擬主泵跳脫時，須實測備援泵自動投入之總時間、系統壓差暫態波動及止回閥防逆流關閉是否平順無水錘；VFD 壓差 PID 整定須確認低載時無連續振盪且旁通閥準時開啟。</dd>
<dt>Day-1 基準建檔</dt><dd>將單機試車穩態之驅動端與非驅動端三向振動頻譜、進出口壓差及軸承溫度建檔，作為日後維運判斷葉輪磨耗與軸承劣化之比對基準。</dd>
<dt>L4 系統平衡與壓差感測器定位</dt><dd>TAB 水量平衡完成後，須驗證最不利迴路末端壓差感測器（DP Transmitter）之設定值是否足以維持所有支路設計流量，同時避免 VFD 長期以過高揚程運轉浪費能耗。</dd>
<dt>L5 斷電復電與水錘檢核</dt><dd>實測主電源切斷與緊急電源切換時，觀察緩閉止回閥關閉動作是否平順無明顯水錘撞擊聲，並記錄復電後系統恢復至額定流量與壓力所需之總時間。</dd>
<dt>並聯搶水與最低頻率實測</dt><dd>並聯兩台以上同頻運轉時，逐台量測馬達電流與吐出流量確認無單台被壓制；隨後將系統壓低至最小負載，驗證 VFD 停留在最低頻率限制（約 30–40%）且最小流量旁通閥準時開啟保護泵浦。</dd>
<dt>軸封與軸承溫升驗收</dt><dd>單機試車連續運轉至軸承溫度連續三次讀值不再上升為止，確認軸承外殼溫度低於原廠限值且兩端溫差正常；機械軸封目視無可見滴漏，僅磨合期依原廠允許之極微滲水為限。</dd>
<dt>測試儀器校正與紀錄簽認</dt><dd>所有現場試車使用之超音波流量計、精密壓力錶、溫度計與振動分析儀須檢附有效校正證書；試車紀錄須註明量測點位與水溫比重條件，經原廠技師、監造與 CxA 會簽確認。</dd>
<dt>試車異常處理與複測</dt><dd>若單機試車發現振動超標、軸封滲漏或馬達三相電流不平衡，須立即停機並記入 Commissioning 缺失追蹤表，待排除對心、軟腳或葉輪異物後重新執行完整試車與振動頻譜量測。</dd>
<dt>備援泵輪替與手動自動切換</dt><dd>於 L4 功能測試確認 BMS 可依運轉時數自動輪替主備泵，並實測由就地控制盤（HOA 切換開關）切至遠端自動時之無擾動切換與異常跳機警報傳遞。</dd>
</dl>
</details>
</section>

<div class="recall"><p>現場測試泵浦的「關斷揚程」時，為什麼只可短暫關閉吐出閥讀數後立即開啟？</p><div>因為關斷時流量為零，馬達輸入能量幾乎全轉為水體熱能，長時間閉閥運轉會使泵殼內水溫迅速沸騰汽化並燒損機械軸封。</div></div>
<div class="recall"><p>依 ANSI/HI 9.6.4 量測現場泵浦振動時，若振動值偏高，第一步應先確認什麼？</p><div>先確認當時操作點是否落在 POR（BEP 70–110%）內；若處於低流量或 run-out 區，振動偏高屬流體脈動預期現象，應先調回正常工況再判定是否為安裝不對心問題。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>L1 出廠測試須依規格指定的 ANSI/HI 14.6 驗收等級並與送審曲線疊圖比對。</li>
<li>Pre-start 確認沖洗完成、排氣充水、吸入正壓、三階段對心簽認與馬達相序。</li>
<li>單機試車每 15 分鐘抄表至軸承溫升穩定，並於驅動/非驅動端量測三向振動（mm/s RMS）。</li>
<li>以壓差推算揚程與流量時須修正壓力錶高差與管徑速頭，並避開曲線平坦區。</li>
<li>L4/L5 實測並聯均流、VFD 降載不震盪、MCSF 旁通、N+1 切換與斷電復電時間。</li>
</ol>
</section>
<p class="src">出處：ANSI/HI 14.6、9.6.4、1.4；ASHRAE Guideline 0、Standard 111；NEBB TAB。紀錄頻率依規格。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>振動頻譜可以告訴你哪裡壞</b>轉速 1 倍頻、徑向大，多半是不平衡；2 倍頻、軸向大，多半是不對心；非整數倍的高頻是軸承；整片寬頻加碎石聲是氣蝕。</div>
  <div><b>同樣頻率壓差變小，就是磨耗</b>拿同一個 VFD 頻率下的進出口壓差和當初比。壓差變小、操作點掉到曲線下方，代表葉輪或耐磨環磨耗了。</div>
  <div><b>潤滑脂不要混、不要多</b>不同皂基的油脂混用會變質；補太多反而讓軸承攪拌發熱。備援泵每個月輪替運轉，避免久停不動。</div>
</div>

<div class="nums">
  <div class="num"><b>1× / 2×</b><span>振動頻譜核心特徵</span><small>1× 徑向為不平衡；2× 軸向為不對心（經驗值）</small></div>
</div>

<section><h3>日常紀錄與趨勢指標</h3>
<p class="gist">單次數字看不出問題，趨勢才看得出來。持續追四個：壓差和頻率的關係、吸入壓力、過濾器壓差、軸承溫度。</p>
${HV.fig.compare(
  {ok:null, title:'問題在「系統側」的特徵', lines:['同頻率下揚程（壓差）上升、流量下降','常見原因：管路結垢、閥門誤關或濾網堵','電流通常隨流量減少而略降','過濾器前後壓差明顯擴大']},
  {ok:null, title:'問題在「泵浦側」的特徵', lines:['同頻率下揚程（壓差）與流量同步下降','操作點落在換算後原廠曲線下方','常見原因：葉輪/耐磨環磨耗、轉向錯誤','振動整體值或軸承溫度同步上升']},
  {label:'同頻率下流量下降：系統問題 vs 泵浦劣化對照'}
)}
<details class="more"><summary>展開：七項日常趨勢指標判讀表與定期保養週期表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>紀錄項目</th><th>看什麼趨勢</th><th>代表的問題</th></tr></thead>
<tbody>
<tr><td><b>進出口壓差 vs 頻率</b></td><td>同頻率下壓差逐漸下降</td><td>葉輪或耐磨環磨耗、轉向錯誤（換馬達後）</td></tr>
<tr><td><b>吸入口壓力</b></td><td>逐漸下降或波動</td><td>過濾器堵塞、定壓裝置失壓、NPSHa 不足</td></tr>
<tr><td><b>過濾器壓差</b></td><td>持續上升</td><td>需清洗；開放迴路水質或水塔填料剝落</td></tr>
<tr><td><b>電流 / 功率 vs 流量</b></td><td>同流量下功率上升</td><td>效率下降、軸承或對心問題、流體比重改變（乙二醇濃度）</td></tr>
<tr><td><b>振動整體值</b></td><td>相對試車基準值上升</td><td>不平衡、不對心、軸承劣化、氣蝕</td></tr>
<tr><td><b>軸承溫度</b></td><td>上升或兩軸承溫差擴大</td><td>潤滑異常、軸電流、對心偏差</td></tr>
<tr><td><b>運轉時數</b></td><td>各台時數差距</td><td>輪替不均，備援泵長期未運轉</td></tr>
</tbody></table></div>
<h4>定期保養週期</h4>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td><b>每日 / 每週</b></td><td>壓力、電流、頻率紀錄；軸封是否滲水或有結晶；異音；過濾器壓差</td></tr>
<tr><td><b>每月</b></td><td>備援泵輪替運轉；振動點檢（手持式）；避震器與限位拉桿外觀</td></tr>
<tr><td><b>每季 / 半年</b></td><td>聯軸器彈性體磨損與碎屑；馬達軸承補脂（依原廠油脂種類與量，<b>不可過量</b>）；軸接地刷磨耗</td></tr>
<tr><td><b>每年</b></td><td>雷射對心複查；馬達絕緣電阻；振動頻譜分析；壓差與流量對照曲線檢查效率</td></tr>
<tr><td><b>依狀態</b></td><td>軸封更換、軸承更換、葉輪與耐磨環檢修（依趨勢判斷，不等故障）</td></tr>
</tbody></table></div>
<p>保養週期為常見做法 <span class="tag">經驗值</span>，以原廠手冊與 ASHRAE Standard 180 的檢查項目為準。</p>
</details>
</section>

<section><h3>振動趨勢、軸封與潤滑</h3>
<p class="gist">用振動頻譜快速分出是哪一種機械問題。機械軸封滴漏先查軸套和對心；補油脂不可混用不同皂基。</p>
<div class="call memo"><b>振動頻譜速查口訣</b>「1 倍徑向不平衡、2 倍軸向不對心、葉片通過偏 BEP、非整數高頻軸承傷、寬頻碎石是氣蝕。」</div>
<details class="more"><summary>展開：振動頻譜特徵表與軸封、潤滑、對心複查要點</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>頻譜特徵</th><th>可能原因</th></tr></thead>
<tbody>
<tr><td>1× 轉速、徑向為主</td><td>葉輪不平衡、葉輪積垢或局部磨損</td></tr>
<tr><td>2× 轉速、軸向明顯</td><td>不對心（角度偏差）、聯軸器問題</td></tr>
<tr><td>葉片通過頻率（葉片數 × 轉速）升高</td><td>葉輪與隔舌間隙問題、偏離 BEP 運轉造成的流體脈動</td></tr>
<tr><td>非整數倍的高頻成分</td><td>滾動軸承缺陷</td></tr>
<tr><td>寬頻高頻雜訊、伴隨碎石聲</td><td>氣蝕、吸入回流</td></tr>
</tbody></table></div>
<ul>
<li><b>軸封</b>：機械軸封正常應無可見滴漏；出現持續滴水、端面有結晶或磨粉，代表端面磨損、乾轉或水中含固體。換軸封時同步檢查軸套磨痕與對心。</li>
<li><b>潤滑</b>：依原廠指定油脂種類、補脂量與間隔，<b>不同皂基油脂不可混用</b>；過量加脂會造成軸承攪拌發熱。補脂後軸承溫度短暫上升再回落屬正常。</li>
<li><b>對心複查</b>：更換馬達、軸承、軸封，或振動 2× 成分上升時，都應重新對心並更新紀錄。</li>
</ul>
</details>
</section>

<section><h3>葉輪磨耗與效率下降判斷</h3>
<p class="gist">判斷要不要大修：把實測流量揚程用相似定律換算回額定轉速，套回原廠曲線看掉了多少，再算 wire-to-water 整體效率（電進去、水出來）。</p>
${HV.fig.flow([
  {t:'實測流量揚程', sub:'含電力與實測頻率'},
  {t:'相似定律換算', sub:'Q∝N · H∝N² 繪曲線'},
  {t:'核對曲線落點', sub:'低於曲線代表磨耗'},
  {t:'算整機效率', sub:'Q×H / (367×Pin)'}
],{label:'泵浦葉輪磨耗與效率劣化四步診斷'})}
<details class="more"><summary>展開：效率劣化五步計算範例與量測誤差提醒</summary>
<ol class="flow">
<li><b>量測</b>流量（流量計或超音波）、進出口壓力（換算揚程並修正高差）、馬達輸入功率（電力錶或 VFD 讀值）、頻率</li>
<li><b>換算轉速</b>以相似定律將曲線換算到實測頻率（Q ∝ N、H ∝ N²）</li>
<li><b>比較</b>實測點落在換算後曲線下方，代表水力性能劣化</li>
<li><b>系統效率（wire-to-water）</b><code>η<sub>ww</sub> = Q × H / (367 × P<sub>in</sub>)</code>；算例：235 m³/h、26 m、輸入 24.5 kW → <code>η<sub>ww</sub> ≈ 0.68</code>；新品預期值 ≈ 泵 0.82 × 馬達 0.95 × VFD 0.97 ≈ 0.76 <span class="tag est">⚠ 推測</span>，下降約 10%</li>
<li><b>決策</b>比較葉輪 / 耐磨環整修成本與年耗電差額；效率持續下降時排入大修</li>
</ol>
<div class="call tip"><b>先排除量測誤差</b>壓力錶未校正、取壓點靠近彎頭、流量計直管段不足，都會造成「看起來效率下降」。判斷劣化要看<b>同一方法長期量測的趨勢</b>，而不是單次絕對值。</div>
</details>
</section>

<section><h3>氣蝕判斷與常見故障排查</h3>
<p class="gist">泵殼裡有像碎石在滾的聲音、壓力錶指針亂跳，就是氣蝕警訊。先查四件事：濾網壓差、水溫、水位、定壓壓力。</p>
<div class="trap">
  <div><b>錯誤</b>發現泵浦軸承補脂後溫度上升或過早損壞，繼續頻繁大量加脂。</div>
  <div><b>後果</b>油脂過量造成攪拌發熱，或誤掩蓋 VFD 軸電流電蝕問題導致軸承燒毀。</div>
  <div><b>正確</b>嚴格依原廠量與皂基補脂，拆檢滾道是否有電蝕紋並確認軸接地完好。</div>
</div>
<details class="more"><summary>展開：氣蝕現場 NPSHa 估算、九大故障排查表與長期停機保養</summary>
<h4>氣蝕判斷</h4>
<dl class="spec">
<dt>現象</dt><dd>泵殼內類似碎石撞擊的噪音、壓力錶指針劇烈擺動、揚程與流量下降、振動寬頻上升；拆檢時葉輪入口葉片背面呈蜂窩狀蝕坑</dd>
<dt>現場 NPSHa 估算</dt><dd><code>NPSHa = (P<sub>s,gauge</sub> + P<sub>atm</sub> − P<sub>v</sub>) / (ρg) + v<sub>s</sub>² / (2g)</code>，並修正壓力錶與泵中心線高差。算例：32 °C 水（P<sub>v</sub> ≈ 4.76 kPa）、吸入錶壓 +15 kPa、吸入流速 2 m/s → NPSHa ≈ 11.6 m</dd>
<dt>比較</dt><dd>將當下流量對應之 NPSHr 與門檻比較；不足時依序排查</dd>
</dl>
<ul>
<li>吸入過濾器是否堵塞（壓差上升）。</li>
<li>水溫是否高於設計（冷卻水塔散熱不足、熱回收迴路）。</li>
<li>水塔水位是否低於設計最低水位、吸入口是否形成漩渦吸氣。</li>
<li>密閉系統定壓壓力是否下降（膨脹水箱預壓不足、補水失效）。</li>
<li>操作點是否跑到 run-out（單台運轉、旁通閥全開、系統阻力降低）。</li>
</ul>
<h4>常見故障排查表</h4>
<div class="scroll"><table class="stack">
<thead><tr><th>故障現象</th><th>可能原因</th><th>先檢查項目</th></tr></thead>
<tbody>
<tr><td><b>泵殼發出如碎石子撞擊的高頻噪音（氣蝕）</b></td><td>吸入口濾網堵塞、冷卻水溫過高、膨脹水箱失壓、開度過大超流量</td><td>檢查 Y 型過濾器壓差、吸入口壓力錶讀數、水溫與補水壓力</td></tr>
<tr><td><b>啟動後電流正常但無流量或揚程不足</b></td><td>馬達反轉（三相接反）、泵內積氣未排淨、出口止回閥卡死</td><td>立即檢查轉向箭頭與三相電源相序、開排氣閥放氣</td></tr>
<tr><td><b>機械軸封頻繁漏水</b></td><td>軸對心不良、管路應力拉偏、水中含砂石磨耗、乾轉過熱</td><td>檢視對心報告、檢查管架是否鬆脫、拆檢軸封磨耗痕跡</td></tr>
<tr><td><b>馬達過電流跳機</b></td><td>實際系統阻力比設計低（大流量低揚程）、葉輪卡異物、電壓不平衡</td><td>量測泵浦壓差對照曲線確認是否超流量，稍關小出口節流閥觀察電流變化</td></tr>
<tr><td><b>軸承高溫或壽命異常短</b></td><td>VFD 軸電流電蝕、潤滑脂過多或混用、對心偏差</td><td>拆檢軸承滾道是否有搓衣板狀電蝕紋路、確認軸接地裝置完好</td></tr>
<tr><td><b>振動逐漸上升</b></td><td>葉輪積垢或磨損不平衡、對心跑掉、軸承劣化、避震器失效</td><td>頻譜分析 1× / 2× / 軸承頻率；檢查避震器變位與限位螺栓</td></tr>
<tr><td><b>並聯運轉時某台流量明顯偏低</b></td><td>止回閥卡住半開、葉輪磨耗、VFD 頻率不同步</td><td>比較各台電流與壓差、檢查止回閥</td></tr>
<tr><td><b>停泵時水錘或泵反轉</b></td><td>止回閥損壞或非緩閉型、並聯泵逆流</td><td>檢查止回閥動作、停泵時觀察聯軸器是否反轉</td></tr>
<tr><td><b>同頻率下流量逐年下降</b></td><td>葉輪 / 耐磨環磨耗、系統阻力增加（結垢、閥門關小）</td><td>對照曲線判斷是泵還是系統問題（揚程上升＝系統、揚程下降＝泵）</td></tr>
</tbody></table></div>
<h4>長期停機</h4>
<ul>
<li>備援泵每月至少運轉一次或手動盤車，避免軸承同點受壓與軸封端面黏著。</li>
<li>停用時泵殼保持充水（防止軸封乾燥），室外或可能結凍處需排空或保溫加熱。</li>
<li>長期停用後再啟動前，比照試車前條件檢查排氣、轉向與潤滑。</li>
</ul>
</details>
</section>

<div class="recall"><p>同頻率下泵浦流量逐年下降，如何用壓差判斷是「泵浦劣化」還是「系統阻力增加」？</p><div>對照原廠曲線：若同頻率下壓差（揚程）上升，代表系統阻力增加（如結垢或閥門關小）；若壓差同步下降且操作點掉在曲線下方，則為葉輪或耐磨環磨耗。</div></div>
<div class="recall"><p>振動頻譜中「1× 轉速徑向」與「2× 轉速軸向」升高分別指向哪種機械問題？</p><div>1× 轉速徑向為主通常代表葉輪不平衡或積垢；2× 轉速軸向明顯則多為角度不對心或聯軸器問題。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>同頻率壓差與流量同步下降為泵浦磨耗；壓差上升、流量下降為系統阻力增加。</li>
<li>振動頻譜 1× 徑向看平衡、2× 軸向查對心、非整數高頻查軸承、寬頻碎石聲查氣蝕。</li>
<li>實測 Wire-to-Water 效率（Q×H/(367×Pin)）應先排除儀表未校正誤差再看長期趨勢。</li>
<li>補脂嚴禁過量與混用不同皂基，軸承頻繁早夭須檢查 VFD 軸接地與電蝕紋路。</li>
<li>備援泵每月輪轉或盤車，停機時泵殼保持充水護軸封（結凍區除外）。</li>
</ol>
</section>
<p class="src">出處：ASHRAE 180、Handbook；ANSI/HI 1.4、9.6.1、9.6.4；現場實務。馬達與 VFD 效率為推估值，以銘牌為準。</p>`
});
