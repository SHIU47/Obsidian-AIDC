/* TCS 二次側液冷迴路：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('tcs',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>IT 規格決定流量和溫升</b>TCS 熱負載只算液冷捕捉的部分；PG25 的流量和壓降要用實際溫度下的物性重算。</div>
  <div><b>壓差感測點放最不利櫃</b>CDU 控制用的壓差點要放在最不利的機櫃或 Row 末端，不能放在 CDU 出口。</div>
  <div><b>接液材料不能混用</b>不能用碳鋼、鍍鋅管，也不能銅鋁混用；過濾器壓降要用更換前的髒污值算進預算。</div>
</div>

<div class="nums">
  <div class="num"><b>180 L/min</b><span>120 kW 單櫃 PG25 流量</span><small>45 °C 物性、ΔT 10 K 估算（ASHRAE Handbook 物性表）</small></div>
  <div class="num"><b>1.5–2.5 m/s</b><span>不鏽鋼主管流速</span><small>304L / 316L Sch 10S 常用參考（經驗值）</small></div>
  <div class="num"><b>100–400 Pa/m</b><span>主管單位壓降範圍</span><small>Darcy-Weisbach 計算（ASHRAE Handbook）</small></div>
</div>

<section><h3>設計條件：先定界面與四個數字</h3>
<p class="gist">TCS 的設計輸入來自 IT 廠和 CDU；畫管之前要先鎖定液冷捕捉熱、供液溫度、流量和機櫃壓降四個數字。</p>
${HV.fig.flow([
  {t:'液冷熱負載', sub:'僅計進入 TCS 部分'},
  {t:'供液與 ΔT', sub:'ASHRAE W 等級倒推'},
  {t:'機櫃壓降', sub:'Manifold·QD·冷板'},
  {t:'物性與管網', sub:'PG25 黏度約水 2 倍'},
  {t:'壓降預算', sub:'先列總表再選 CDU'}
],{label:'TCS 二次側設計輸入與計算順序'})}
<div class="call memo"><b>PG25 物性與單層裕度</b>PG25 體積熱容較水低約 4%、黏度約為水 2 倍，不可用 1.163 與 Hazen-Williams；且裕度只放一層（Row 流量或 CDU 選型擇一）。</div>
<details class="more"><summary>展開：設計條件明細與 PG25 物性注意事項</summary>
<p>TCS 的設計輸入大多來自 IT 廠商與 CDU，而不是空調負載計算。開始畫管之前，先把下面幾項寫成設計條件表，並註明來源（IT 廠商規格、業主規範或設計假設）。</p>
<dl class="spec">
<dt>液冷熱負載</dt><dd>每櫃「進液冷的那部分熱」，不是機櫃總功率；液冷比例（其餘由空氣側帶走）依 IT 廠商 <span class="tag">依案場</span></dd>
<dt>供液溫度</dt><dd>依 IT 廠商允許範圍；ASHRAE TC 9.9 以 W 等級（W17、W27、W32、W40、W45、W+）描述設施水溫範圍，TCS 供液溫度再加上 CDU approach</dd>
<dt>流量 / ΔT</dt><dd>IT 廠商常給「每 kW 最小流量」或「每櫃設計流量」，換算成 ΔT 後與 CDU 能力比對；兩者取嚴</dd>
<dt>機櫃允許壓差</dt><dd>IT 廠商給定在設計流量下機櫃（含 rack manifold、快接頭、冷板）的壓降或所需壓差 <span class="tag">依型錄</span></dd>
<dt>冷卻液</dt><dd>PG25 或去離子水（含抑制劑配方），由 IT 廠商與 CDU 廠商共同認可；寫明濃度定義（體積 % 或質量 %）</dd>
<dt>過濾與清潔度</dt><dd>過濾等級與清潔度驗收標準依 IT 廠商 / 業主規範 <span class="tag">依案場</span></dd>
<dt>備援</dt><dd>CDU N+1、TCS 是否雙迴路（A/B）、row 是否可由相鄰 CDU 支援，寫明 N+1 是對 CDU 台數還是整條迴路</dd>
</dl>
<div class="call warn"><b>PG25 不能用水的公式</b>Q [kW] = 1.163 × V [m³/h] × ΔT 是水的係數。PG25 的 ρ·c<sub>p</sub> 約小 4%、黏度約為水的 2 倍（40 °C 附近，<span class="tag est">⚠ 推測</span> 依 ASHRAE Handbook—Fundamentals 二元醇表估讀），流量與壓降一律以冷卻液廠商在設計溫度下的物性計算。</div>
</details>
</section>

<section><h3>流量計算與算例</h3>
<p class="gist">依冷卻液的密度和比熱算出每櫃流量後，要回頭檢查最遠端的機櫃在分配不均時，流量仍高於最小值。</p>
${HV.fig.bars([
  ['PG25 ΔT 5 K (10櫃)', 3600, 'var(--hot)'],
  ['PG25 ΔT 10 K (10櫃)', 1800, 'var(--brand)'],
  ['純水 ΔT 10 K (10櫃)', 1740, 'var(--cold)']
],{unit:'L/min', label:'10 櫃 × 120 kW 總流量隨溫差與流體變化比較'})}
<details class="more"><summary>展開：120 kW 機櫃流量算例與單層裕度說明</summary>
<p><code>V̇ [L/min] = Q [kW] × 60,000 / (ρ × c<sub>p</sub> × ΔT)</code>（ρ 單位 kg/m³、c<sub>p</sub> 單位 kJ/kg·K）。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>條件</th><th>每櫃流量</th><th>row 總流量（10 櫃）</th></tr></thead>
<tbody>
<tr><td>每櫃 120 kW、PG25 平均 45 °C（ρ ≈ 1,010、c<sub>p</sub> ≈ 3.94 <span class="tag est">⚠ 推測</span>）、ΔT 10 K</td><td>約 180 L/min</td><td>約 1,800 L/min（108 m³/h）</td></tr>
<tr><td>同上、ΔT 改 5 K</td><td>約 360 L/min</td><td>約 3,600 L/min（216 m³/h）</td></tr>
<tr><td>同上、改用水（ρ ≈ 990、c<sub>p</sub> ≈ 4.18）、ΔT 10 K</td><td>約 174 L/min</td><td>約 1,740 L/min</td></tr>
</tbody></table></div>
<p>流量確定後回頭檢查兩件事：<b>CDU 額定流量與揚程</b>是否涵蓋（見 <a href="#cdu">CDU</a>），以及 <b>row 內最遠機櫃</b>在分配不均後是否仍高於 IT 廠商的最小流量。原理分頁的互動計算可直接試算。</p>
<div class="call tip"><b>裕度只放一處</b>IT 廠商的最小流量通常已含其自身裕度；設計再加 10%、CDU 選型又加 10%，泵浦與管徑就會被層層放大。計算書寫明裕度放在哪一層（建議只在 CDU 選型或 row 流量其中一處）。</div>
</details>
</section>

<section><h3>管材、管徑與流速</h3>
<p class="gist">主管用 304L / 316L 不鏽鋼，壓降用 Darcy-Weisbach 計算；不能用碳鋼、鍍鋅管，也不能用 Hazen-Williams。</p>
<details class="more"><summary>展開：各管段材質、接合法、流速上限與粗糙度基準</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>位置</th><th>常見管材</th><th>接合</th><th>流速參考</th></tr></thead>
<tbody>
<tr><td><b>CDU → row 主管</b></td><td>不鏽鋼 304L / 316L（ASTM A312），Sch 10S 常見</td><td>TIG 對焊（背面充氬）、或不鏽鋼壓接 / 溝槽（需確認密封材與冷卻液相容）</td><td>約 1.5–2.5 m/s <span class="tag">經驗值</span></td></tr>
<tr><td><b>Row manifold</b></td><td>不鏽鋼，工廠預製含分支口與閥</td><td>工廠焊接、現場法蘭或溝槽連接</td><td>入口段同主管；分支口依快接頭能力</td></tr>
<tr><td><b>Rack manifold</b></td><td>不鏽鋼（多為 IT / 機櫃廠商供應）</td><td>工廠製作</td><td>依 IT 廠商</td></tr>
<tr><td><b>軟管</b></td><td>EPDM 內層等，耐冷卻液與溫度，低滲透</td><td>壓接接頭，連接快接頭</td><td>依快接頭與軟管型錄</td></tr>
<tr><td><b>銅管（如採用）</b></td><td>銅管（需與冷板、抑制劑相容）</td><td>硬焊（充氮）或壓接</td><td>較低，約 1.5 m/s 以下以防沖蝕 <span class="tag">經驗值</span></td></tr>
</tbody></table></div>
<ul>
<li><b>單位壓降</b>：主管一般取 100–400 Pa/m（ASHRAE Handbook—Fundamentals 管路設計章節）；Darcy-Weisbach + Colebrook / Swamee-Jain，<b>不可用 Hazen-Williams</b>（只適用常溫水）。</li>
<li><b>不鏽鋼粗糙度</b>：約 0.015 mm 量級 <span class="tag">經驗值</span>，以計算書採用值為準並寫明。</li>
<li><b>不用碳鋼與鍍鋅管</b>：鏽皮與鋅溶出會汙染冷卻液、堵塞冷板並破壞抑制劑。</li>
</ul>
</details>
</section>

<section><h3>壓降預算與 manifold 設計</h3>
<p class="gist">先把機櫃分支、manifold、主管和髒濾網的壓降加總，再選 CDU；壓差感測點放在最不利的機櫃。</p>
<details class="more"><summary>展開：壓降預算五項來源與 Manifold 均勻分配設計</summary>
<p>CDU 的可用外部揚程要分給：主管（供 + 回）、row manifold、最不利機櫃的分支（rack manifold + 快接頭 + 軟管 + 冷板）、閥件與過濾器。先列壓降預算表，再選 CDU。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>壓降來源</th><th>取得方式</th></tr></thead>
<tbody>
<tr><td>機櫃分支</td><td>冷板、rack manifold、快接頭 ×2（供 / 回）、軟管</td><td>IT 廠商在設計流量與冷卻液下的壓降 <span class="tag">依型錄</span></td></tr>
<tr><td>Row manifold</td><td>header 摩擦 + 三通 + 端部閥</td><td>計算（流量沿程遞減）</td></tr>
<tr><td>主管</td><td>直管 + 彎頭 + 閥 + 流量計</td><td>計算</td></tr>
<tr><td>過濾器</td><td>乾淨壓降 + 允許積污壓降</td><td>以「更換前壓差」計入，不是乾淨值 <span class="tag">依型錄</span></td></tr>
<tr><td>控制餘量</td><td>CDU 壓差 / 流量控制需要的調節空間</td><td>寫明放在哪裡，只放一次</td></tr>
</tbody></table></div>
<h4>Manifold 流量分配</h4>
<ul>
<li>分支壓降遠大於 header 壓降時，直接回水即可均勻；header 細、長、櫃數多時改 <b>反向回水</b> 或每櫃加流量控制。</li>
<li>Header 管徑沿程可不縮（多數 row manifold 等徑），等徑讓遠端壓降更小、分配更均勻。</li>
<li>每個分支口設隔離閥（球閥）以便單櫃維修；閥的濕潤材料、密封材也要列入相容性清單。</li>
<li>CDU 控制用的壓差感測點放在 <b>最不利機櫃（index rack）</b> 或 row 末端，而不是 CDU 出口，否則遠端機櫃在低流量時會不足。</li>
</ul>
</details>
</section>

<section><h3>快接頭、軟管與過濾</h3>
<p class="gist">無滴漏快接頭常是分支裡壓降最大的元件；軟管要低滲透、不能扭轉；過濾等級依冷板最小流道決定。</p>
<details class="more"><summary>展開：快接頭（UQD）、低滲透軟管與雙聯/臨時過濾規範</summary>
<ul>
<li><b>快接頭（無滴漏型，如 UQD 類通用規格）</b>：看流量 − 壓降曲線、拔插溢液量與進氣量、耐壓、工作溫度、濕潤材料；公母端由誰供應、不同廠牌能否互插要寫進界面表。開放規格可參考 OCP 的 UQD 公開規格。</li>
<li><b>快接頭是流速最高點</b>：分支流量大時，單一接頭的壓降可能佔分支壓降很大比例；必要時用兩組接頭並聯或大口徑接頭。</li>
<li><b>軟管</b>：長度不宜過長（壓降與滲透量增加），最小彎曲半徑依型錄，不可扭轉；軟管內層低滲透以減少冷卻液水分散失與透氧。</li>
<li><b>過濾等級</b>：由冷板最小流道決定，依 IT 廠商要求 <span class="tag">依案場</span>；CDU 主過濾器宜可線上切換（雙聯）或有旁通，壓差上 BMS。</li>
<li><b>沖洗用臨時濾網</b>：施工沖洗期間在 row 進口或 CDU 旁通加裝較細的臨時濾網，沖洗合格才接機櫃。</li>
</ul>
</details>
</section>

<section><h3>排氣點、洩水點與洩漏偵測</h3>
<p class="gist">機櫃上方優先用加蓋的手動排氣閥；主管避開機櫃頂部，或加承漏盤，並清楚定義漏液時的動作。</p>
<details class="more"><summary>展開：高點排氣、低點洩水、管路路由與洩漏分區處理</summary>
<ul>
<li><b>排氣</b>：所有高點（主管翻高、manifold 頂端）設排氣；IT 機房上方優先用<b>手動排氣閥加蓋</b>，自動排氣閥若採用要有隔離閥與承漏，避免故障滴漏到機櫃。</li>
<li><b>洩水</b>：低點、每段可隔離管段設洩水閥加蓋；row manifold 端部要能單獨洩空以便更換。</li>
<li><b>路由</b>：主管盡量不走在機櫃正上方；必須經過時設承漏盤或雙層防護（依業主規範）。管路在地板下或天花板上的選擇要和 IT 廠商、電氣、消防一起定。</li>
<li><b>洩漏偵測</b>：manifold 下方與承漏盤設繩式或點式漏液感測器，分區回報；CDU 的補液槽液位 / 補液次數、系統壓力衰減作為慢漏的趨勢指標。偵測器配線與電氣部分請相關專業另行審查。</li>
<li><b>洩漏後動作</b>：偵測到洩漏時是警報、關分支閥還是停 CDU，要寫在控制說明並由業主決定；自動關閥可能讓 IT 失去冷卻，比漏液更嚴重。</li>
</ul>
</details>
</section>

<section><h3>與 CDU 及其他系統的界面</h3>
<p class="gist">設計階段就用責任界面表講清楚：法蘭、快接頭公母端、冷卻液誰供應，以及定壓補水歸誰。</p>
<details class="more"><summary>展開：CDU、Manifold、冷卻液、控制與定壓補水界面表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>界面</th><th>要寫清楚的事</th></tr></thead>
<tbody>
<tr><td>CDU ↔ 主管</td><td>分界點（CDU 二次側法蘭 / 隔離閥）、法蘭規格、誰供應隔離閥與可撓接頭</td></tr>
<tr><td>Row manifold ↔ 機櫃</td><td>快接頭公母端歸屬、軟管歸屬、機櫃進場時是否已充液、試壓責任</td></tr>
<tr><td>冷卻液</td><td>誰供應、誰充填、首次充填量與備品量、配方變更須經誰同意</td></tr>
<tr><td>控制</td><td>CDU 依壓差或流量控制、感測器位置、洩漏偵測與 BMS / DCIM 點位</td></tr>
<tr><td>定壓補液</td><td>膨脹與補液在 CDU 內或外部（見 <a href="#pressur">定壓補水</a>）、系統最低壓力（避免高點負壓吸入空氣）</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">常見的設計錯誤：套用純水係數、壓差點放在 CDU 出口、接液材料混用、高點裝沒有承漏的自動排氣閥。</p>
<div class="trap">
  <div><b>錯誤</b>將 CDU 壓差控制感測點設在 CDU 出口端，而非最不利機櫃或 Row 末端。</div>
  <div><b>後果</b>部分負載或近端旁通時，遠端最不利機櫃壓差與流量不足導致晶片過熱。</div>
  <div><b>正確</b>將壓差感測點設置於最不利機櫃（Index Rack）或 Row manifold 末端。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>在 IT 機櫃正上方直接安裝自動排氣閥，且未設隔離閥與承漏盤。</div>
  <div><b>後果</b>自動排氣閥老化或雜質卡住時持續滴水，直接落入機櫃造成設備短路。</div>
  <div><b>正確</b>機房上方優先採用手動排氣閥加蓋，若必須用自動型須加隔離閥與承漏盤。</div>
</div>
<details class="more"><summary>展開：六大常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>用水的 1.163 係數與水黏度算 PG25</td><td>流量少估約 4%，壓降少估，CDU 揚程不足</td><td>用冷卻液廠商在設計溫度的物性</td></tr>
<tr><td>CDU 壓差感測點放在 CDU 出口</td><td>遠端機櫃低流量，晶片過熱</td><td>放在最不利機櫃或 row 末端</td></tr>
<tr><td>濕潤材料混用銅與鋁、或用碳鋼</td><td>電化腐蝕、顆粒堵冷板</td><td>列濕潤材料清單，逐項經 IT 與冷卻液廠商認可</td></tr>
<tr><td>過濾器壓降只計乾淨值</td><td>濾網積污後流量下降</td><td>以更換前壓差計入預算</td></tr>
<tr><td>高點裝自動排氣閥無隔離無承漏</td><td>排氣閥滴漏到機櫃</td><td>手動排氣加蓋，或加隔離閥與承漏</td></tr>
<tr><td>流量裕度在 IT、row、CDU 三處各加</td><td>CDU 與管徑過大，低載控制不穩</td><td>裕度只放一處，計算書寫明</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼 TCS 二次側管路計算 PG25 壓降時，不能使用 Hazen-Williams 公式？</p><div>因為 Hazen-Williams 公式僅適用於常溫純水；PG25 黏度約為水的兩倍，必須使用 Darcy-Weisbach 搭配 Colebrook 或 Swamee-Jain 計算。</div></div>
<div class="recall"><p>為什麼 Row manifold 的 header 沿程通常維持「等徑」而不縮管？</p><div>維持 header 等徑可讓末端分支的沿程摩擦壓降更小，有助於整排機櫃獲得較均勻的流量分配。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>TCS 負載僅計液冷捕捉熱量，PG25 流量與壓降須用實際溫度物性與 Darcy-Weisbach 計算。</li>
<li>管材採 304L/316L 不鏽鋼，嚴禁碳鋼、鍍鋅管與未經認可的銅鋁混用。</li>
<li>壓降預算須納入髒污過濾器壓差與快接頭實際曲線，壓差感測點設於最不利機櫃。</li>
<li>機房上方優先用手動排氣閥加蓋，主管避開機櫃頂部或設承漏盤與分區漏液偵測。</li>
<li>在設計階段即確立 CDU、Manifold 與機櫃間的快接頭歸屬、充液與定壓補水界面。</li>
</ol>
</section>
<p class="src">出處：ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》（ASHRAE Datacom Series）與 TC 9.9 液冷相關公開白皮書。</p>
<details class="more"><summary>展開：完整出處與適用說明</summary>
<p class="src">ASHRAE Handbook—Fundamentals（管路壓降、二元醇水溶液物性）；ASTM A312（不鏽鋼管）；ASME B36.19M（不鏽鋼管尺寸）；OCP（Open Compute Project）UQD 公開規格。流速、粗糙度為經驗值；PG25 物性為估讀值，以冷卻液廠商資料為準。</p>
</details>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>一定要核最不利櫃的流量</b>要附 Row 內各櫃的流量分配分析，確保分到最少的那一櫃，仍高於 IT 的最小流量。</div>
  <div><b>接液材料全部列管</b>清單要包括 O-ring、軟管內層、快接頭閥芯和感測器，而且要經過 IT 廠認可。</div>
  <div><b>清潔和試壓標準要量化</b>沖洗計畫要寫清楚取樣方法、顆粒等級的合格值，以及要連續合格幾次。</div>
</div>

<div class="nums">
  <div class="num"><b>~0.015 mm</b><span>不鏽鋼管粗糙度</span><small>水力計算書常見採用值（經驗值）</small></div>
  <div class="num"><b>1.5 m/s 以下</b><span>銅管流速上限參考</span><small>若採用銅管時防止沖蝕（經驗值）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">水力計算、流量分配、濕潤材料清單、WPS 和清潔試壓計畫，缺任何一份都無法審查界面安全。</p>
<ul class="chk">
<li>TCS 系統圖與管路平面 / 剖面：主管、row manifold、分支、閥、排氣、洩水、感測器位置</li>
<li>水力計算書：流量、管徑、流速、各段壓降、最不利機櫃路徑、CDU 外部揚程<small>冷卻液物性要寫溫度、濃度與來源</small></li>
<li>流量分配分析：各櫃流量偏差（直接 / 反向回水或平衡元件）與最遠機櫃最小流量檢核</li>
<li>管材、管件、閥件型錄（材質證明 mill certificate 依規格要求）</li>
<li>Row manifold 製作圖（工廠預製）：材質、尺寸、分支口、焊接方式、工廠試壓與清潔程序</li>
<li>快接頭與軟管型錄：流量 − 壓降曲線、耐壓、溫度、溢液量、濕潤材料</li>
<li>濕潤材料相容性清單（wetted materials list），經 IT 與冷卻液廠商確認</li>
<li>冷卻液資料：配方 / 濃度、SDS、物性表、抑制劑種類、與材料相容的試驗或認可文件</li>
<li>焊接程序（WPS / PQR）與焊工資格；壓接工法的工具與檢驗方式</li>
<li>清潔度規格與沖洗計畫、試壓計畫（見下方）</li>
<li>洩漏偵測配置與控制說明<small>配線與電氣部分請相關專業另行審查</small></li>
</ul>
<details class="more"><summary>展開：送審文件核心查核細節與預製件要求</summary>
<dl class="spec">
<dt>工廠預製 Manifold 審查</dt><dd>Row manifold 製作圖須載明不鏽鋼等級（如 316L）、分支口規格、背面充氬焊接要求、工廠水壓/氣壓測試壓力、內部清潔方式與出廠封口/充氮保護措施。</dd>
<dt>焊接與壓接工法文件</dt><dd>TIG 焊接須附合格之焊接程序書（WPS/PQR）及焊工檢定資格；若採用不鏽鋼壓接工法，須附壓接接頭認證、O-ring 材質相容證明與工具校驗計畫。</dd>
<dt>快接頭與軟管曲線</dt><dd>不得僅附公稱口徑型錄，須提供在設計冷卻液與實際流率下的流量-壓降曲線、拔插溢液量（Spillage）及最小彎曲半徑數據。</dd>
</dl>
</details>
</section>

<section><h3>計算書與材料逐項核對</h3>
<p class="gist">照順序核對：液冷熱負荷、PG25 物性、最不利櫃的流量、髒濾網壓差，以及系統中耐壓最低的元件。</p>
${HV.fig.flow([
  {t:'核熱負載', sub:'僅計液冷捕捉部分'},
  {t:'核流體物性', sub:'非純水 1.163 與黏度'},
  {t:'核流量分配', sub:'最不利櫃 ≥ IT 下限'},
  {t:'核元件耐壓', sub:'含關斷壓與快接頭'},
  {t:'核濕潤清單', sub:'無銅鋁混用與碳鋼'}
],{label:'TCS 計算書與材料五步核對流程'})}
<ul class="chk">
<li>熱負載是「液冷部分」，不是機櫃總功率；來源寫明</li>
<li>PG25 流量與壓降使用冷卻液物性，不是水的 1.163 與水黏度</li>
<li>每櫃流量 ≥ IT 廠商最小流量，且以分配後的<b>最少那一櫃</b>檢核</li>
<li>主管流速與單位壓降在設計準則內（銅管另有較低流速限制）</li>
<li>過濾器以更換前壓差計入；快接頭以實際流量查曲線，不是用額定點</li>
<li>裕度只在一處，計算書寫明是哪一層</li>
<li>管材與焊材等級一致（例如 316L 管配 316L 焊材），不同材質接合處有說明</li>
<li>濕潤材料清單無碳鋼、鍍鋅、銅鋁混用；O-ring 與潤滑劑和冷卻液相容</li>
<li>設計壓力 ≥ 最高工作壓力（含 CDU 泵浦關斷揚程與靜水頭），快接頭、軟管、機櫃耐壓都要涵蓋</li>
</ul>
<details class="more"><summary>展開：水力與材料核對常見誤差說明</summary>
<dl class="spec">
<dt>快接頭壓降誤區</dt><dd>同一組快接頭在不同流量下壓降呈平方成長；審查時須核對廠商是依「單櫃設計流量」查曲線取值，而非直接抄型錄標稱壓降。</dd>
<dt>關斷揚程與最低耐壓</dt><dd>當末端分支閥關閉或系統流量極低時，系統壓力會接近「靜水頭 + CDU 泵浦關斷揚程」，此總壓不得超過機櫃軟管、快接頭或冷板的額定耐壓。</dd>
</dl>
</details>
</section>

<section><h3>清潔度規格與試壓計畫</h3>
<p class="gist">確認沖洗用什麼介質、臨時濾網、連續合格的取樣標準，以及 ASME B31.9 試壓保壓和安全計畫。</p>
<ul class="chk">
<li>清潔度驗收標準明確：取樣位置、取樣方式、檢驗項目（顆粒計數 / 粒徑分布、目視、濁度等）、合格值與連續合格次數<small>顆粒等級可用 ISO 4406 等計數碼表示，數值依業主規範</small></li>
<li>沖洗介質（去離子水 / 指定水質）、流速或流量、臨時濾網等級、旁通方式（機櫃不參與沖洗）</li>
<li>不鏽鋼若需酸洗鈍化，依 ASTM A380 / A967 並寫明後續沖洗與中和</li>
<li>試壓方式（水壓 / 氣壓）、試驗壓力、保壓時間、允許壓降、溫度補償方式，依 ASME B31.9 或業主規範</li>
<li>氣壓試驗有安全計畫（分段、警戒、洩壓）；水壓試驗的水質與試後處理（不排空或乾燥）</li>
<li>工廠預製 manifold 的出廠試壓、清潔、封口與充氮保護方式</li>
<li>試壓與沖洗紀錄表格式（壓力、時間、溫度、見證簽名）</li>
</ul>
<details class="more"><summary>展開：規範依據與清潔試壓計畫審查重點</summary>
<div class="call std"><b>規範依據</b>建築設備管路的試壓與檢驗可參考 ASME B31.9（Building Services Piping）；不鏽鋼清潔與鈍化參考 ASTM A380、A967。試驗壓力倍數與保壓時間以案場規範與採用標準版本為準，送審時要請設計方書面指定依據。</div>
<dl class="spec">
<dt>氣壓 vs 水壓試壓選擇</dt><dd>白區已舖設高架地板或既有設備環境常採用氮氣氣壓試壓以免水患，但氣體壓縮儲能風險高，必須審查分段升壓步驟、安全閥與警戒隔離措施；水壓試驗則須審查水質（低氯離子）及試後吹氮乾燥程序。</dd>
<dt>連續合格判定</dt><dd>沖洗驗收不可只寫「沖洗 4 小時」，須規定於穩定循環下取樣進行顆粒計數（如 ISO 4406），並達到連續規定次數合格方能結案。</dd>
</dl>
</details>
</section>

<section><h3>圖面與界面檢查</h3>
<p class="gist">檢查高點排氣、路由避開機櫃頂部、最不利櫃的感測點，以及快接頭和軟管由誰供貨、誰安裝。</p>
<ul class="chk">
<li>高點排氣、低點洩水齊全，可單獨隔離每條 row 與每櫃分支</li>
<li>主管路由避開機櫃正上方，或有承漏盤 / 雙層防護</li>
<li>CDU 壓差 / 流量感測點位置在最不利機櫃或 row 末端</li>
<li>漏液感測器位置覆蓋 manifold、閥群、CDU 下方</li>
<li>快接頭公母端與軟管歸屬、機櫃進場時充液狀態寫在界面表</li>
<li>管路支撐：manifold 不由機櫃或快接頭承重；軟管不受拉</li>
<li>管線標示（介質、流向、迴路 A/B）與閥編號</li>
</ul>
<details class="more"><summary>展開：白區圖面細節與施工界面審查要點</summary>
<dl class="spec">
<dt>承重與應力隔離</dt><dd>Row manifold 須有獨立支撐架固定於高架地板結構或建築主體，不可將重量懸掛在 IT 機櫃或快接頭上，軟管須留自然垂度不受拉扯。</dd>
<dt>快接頭公母端互插性</dt><dd>若 row manifold 端與機櫃端快接頭由不同承包商供貨，送審須確認雙方採用同一標準（如 OCP UQD）或同廠牌型號並經互插相容測試。</dd>
</dl>
</details>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<p class="gist">針對用水的物性算、看不到流量分配分析、清潔標準不明，以業主立場要求補算和量化。</p>
${HV.fig.compare(
  {ok:false, title:'退件高頻缺漏', lines:['以水的物性計算 PG25 流量與壓降','未見各櫃流量分配與最不利櫃檢核','濕潤材料清單遺漏 O-ring 與感測器','沖洗計畫只寫時數，無取樣合格標準']},
  {ok:true, title:'業主端意見寫法重點', lines:['要求依設計溫度濃度重算流量壓降','要求補充最不利櫃流量不低於 IT 下限','要求列全濕潤材料並附冷卻液認可','漏液偵測配線標註「請相關專業另審」']},
  {label:'TCS 常見送審缺漏與業主意見對應'}
)}
<details class="more"><summary>展開：另一張踩雷卡與六大常見缺漏與業主口吻審查意見範例表</summary>

<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>以水的物性計算 PG25</td><td>水力計算書所採冷卻液物性為水之數值，請貴公司依冷卻液廠商資料，以設計溫度與濃度重新計算流量及壓降。</td></tr>
<tr><td>未見流量分配檢核</td><td>未見 row 內各機櫃流量分配分析，請補充最不利機櫃之流量，並確認不低於 IT 設備最小流量要求。</td></tr>
<tr><td>濕潤材料未完整列出</td><td>請提供 TCS 迴路全部濕潤材料清單（含 O-ring、軟管內層、快接頭閥芯、感測器），並附冷卻液廠商相容性確認文件。</td></tr>
<tr><td>清潔度標準不明</td><td>沖洗計畫僅載明沖洗時間，未見取樣方式及合格標準，請依業主規範補充顆粒計數等檢驗項目與連續合格次數。</td></tr>
<tr><td>試壓計畫無保壓時間</td><td>請於試壓計畫載明試驗壓力、保壓時間、允許壓降及溫度補償方式，並註明依據之標準。</td></tr>
<tr><td>漏液偵測配線</td><td>漏液偵測器配置原則同意；配線與電源部分請相關專業另行審查。</td></tr>
</tbody></table></div>
</details>
<div class="trap">
  <div><b>錯誤</b>沖洗計畫僅載明「循環沖洗 N 小時」即予核定，未定義取樣點與顆粒合格標準。</div>
  <div><b>後果</b>現場沖洗時間到了但焊渣細屑仍在管內，接入機櫃後造成大批冷板堵塞。</div>
  <div><b>正確</b>審查時要求補齊取樣位置、檢驗項目（如顆粒計數）、合格值與連續合格次數。</div>
</div>
</section>

<div class="recall"><p>審查 TCS 濕潤材料清單時，除了管材與閥體外，還必須特別核對哪些容易遺漏的非金屬或小元件？</p><div>必須涵蓋 O-ring、壓接密封圈、軟管內層、快接頭閥芯、感測器接液部以及安裝用潤滑劑，且皆須取得冷卻液與 IT 廠商相容認可。</div></div>
<div class="recall"><p>為什麼送審的試壓計畫除了試驗壓力與保壓時間外，還必須寫明「溫度補償方式」？</p><div>因為閉式管網在保壓期間受環境溫度變化影響，流體熱脹冷縮會造成壓力讀值漂移，未經溫度補償無法正確判定是否為真實洩漏。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>水力計算書須以指定冷卻液實際物性計算，並檢核最不利機櫃流量不低於 IT 下限。</li>
<li>濕潤材料清單須含 O-ring、軟管內層、快接頭閥芯與潤滑劑，嚴禁銅鋁混用與碳鋼。</li>
<li>沖洗計畫須明確量化取樣方式、顆粒等級標準與連續合格次數，不可只寫沖洗時數。</li>
<li>試壓計畫須依 ASME B31.9 等標準載明試驗壓力、保壓時間、允許壓降與溫度補償。</li>
<li>圖面須確認壓差感測點位於最不利機櫃、Manifold 獨立承重，電氣配線交相關專業另審。</li>
</ol>
</section>
<p class="src">出處：ASME B31.9（Building Services Piping）；ASTM A312、A380、A967。</p>
<details class="more"><summary>展開：完整出處與適用說明</summary>
<p class="src">ISO 4406（顆粒污染度計數碼）；ASHRAE TC 9.9 液冷相關公開文件；OCP UQD 公開規格；業主方送審審查實務。合格值與試壓參數依案場規範。</p>
</details>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>潔淨施工不碰碳鋼</b>不鏽鋼工具專人專用、切管不能留粉屑，管口隨時封蓋，避免鐵屑污染。</div>
  <div><b>背面充氬防氧化</b>TIG 焊接時管內要通高純度氬氣趕走氧氣，避免氧化皮剝落堵死冷板。</div>
  <div><b>跳管旁通洗乾淨才接</b>機櫃和 CDU 不能參與初期沖洗，要等連續取樣合格、清好濾網，才接上快接頭。</div>
</div>

<div class="nums">
  <div class="num"><b>≥ 99.99%</b><span>背面充氬純度參考</span><small>TIG 焊趕出管內氧氣防氧化（依規範）</small></div>
  
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">從潔淨存放、背面充氬焊接、分段試壓、跳管旁通沖洗到充液排氣，嚴守三道關鍵停檢點。</p>
${HV.fig.flow([
  {t:'潔淨與放樣', sub:'專用工具·管口封蓋'},
  {t:'配管與焊接', sub:'背面充氬·首件內視鏡', hold:true},
  {t:'分段試壓', sub:'隔離元件·溫度補償', hold:true},
  {t:'旁通沖洗', sub:'跳管短接·取樣合格', hold:true},
  {t:'接機與充液', sub:'低點慢充·高點排氣'},
  {t:'標示與交接', sub:'濃度基準·閥號確認'}
],{label:'TCS 管路施工六階段與停留點'})}
<details class="more"><summary>展開：八步驟完整施工順序明細</summary>
<ol class="flow">
<li><b>潔淨施工準備</b>材料進場檢查、潔淨存放、預製區管理、施工人員交底</li>
<li><b>主管與 row manifold 安裝</b>支撐先行、管段吊裝、焊接或壓接，管口隨時封蓋</li>
<li><b>焊道檢驗</b>目視、內部檢查（內視鏡抽查）、依規格的 NDT</li>
<li><b>試壓</b>分段試壓，機櫃與 CDU 隔離</li>
<li><b>沖洗與清潔度</b>旁通機櫃與 CDU（或依 CDU 廠商程序），沖到連續取樣合格</li>
<li><b>接 CDU 與機櫃</b>拆臨時旁通、清濾網、連接快接頭</li>
<li><b>充液與排氣</b>以認可冷卻液充填，逐點排氣、確認濃度</li>
<li><b>標示與交接</b>管線標示、閥編號、紀錄文件，交試車</li>
</ol>
</details>
</section>

<section><h3>潔淨施工：髒東西不要進管</h3>
<p class="gist">不鏽鋼和碳鋼分區存放、工具不共用；冷切去毛邊後馬上封蓋；第一個焊口要用內視鏡確認。</p>
<details class="more"><summary>展開：材料存放、冷切去毛邊、潤滑劑與首件檢查停留點</summary>
<ul>
<li>管材、管件進場時管口要有封蓋；存放離地、遮雨、與碳鋼材料分區，避免鐵屑汙染不鏽鋼（造成表面鏽斑）。</li>
<li>不鏽鋼專用工具：砂輪片、鋼刷、切管機不可與碳鋼共用。</li>
<li>切管用切管機或冷切，切後去毛邊並清除切屑；避免用砂輪片切割造成大量粉屑進入管內。</li>
<li>每天收工、每段完成後管口封蓋；manifold 預製件到場時確認封口完整、充氮壓力（如有）未歸零。</li>
<li>O-ring、密封件安裝用的潤滑劑必須是與 EPDM 及冷卻液相容的型號，不可用一般礦物油脂。</li>
</ul>
<div class="call hold"><b>首件檢查</b>第一個焊口 / 壓接口完成後，由監造檢查外觀、內部焊道（內視鏡）與清潔狀態，確認工法可行再全面施工。</div>
</details>
</section>

<section><h3>不鏽鋼焊接與背面充氬</h3>
<p class="gist">TIG 焊接時管內要充氬，避免內壁氧化、焊瘤剝落；壓接工法要確認 O-ring 相容和插入深度。</p>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 195" style="width:100%;min-width:520px;height:auto" role="img" aria-label="TCS 不鏽鋼 TIG 焊背面充氬保護對比圖">
  <rect x="8" y="10" width="352" height="175" rx="10" fill="none" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="22" y="34" font-size="13" font-weight="700" fill="var(--ok)">✓ 正確：管內背面充氬保護（Back Purging）</text>
  <rect x="34" y="64" width="300" height="60" fill="color-mix(in srgb,var(--ok) 10%,transparent)" stroke="var(--ink)" stroke-width="3"/>
  <!-- 充氬堵頭 -->
  <rect x="44" y="67" width="14" height="54" fill="var(--mute)"/><rect x="310" y="67" width="14" height="54" fill="var(--mute)"/>
  <text x="184" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ok)">Ar 氬氣保護（純度 ≥99.99% 趕出氧氣）</text>
  <line x1="184" y1="54" x2="184" y2="66" stroke="var(--brand)" stroke-width="5"/>
  <text x="184" y="48" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--brand)">TIG 焊道內壁平滑光亮無氧化</text>
  <text x="184" y="156" text-anchor="middle" font-size="11" fill="var(--ok)">內壁潔淨耐蝕，不產生粒子，保護冷板微流道</text>

  <rect x="380" y="10" width="352" height="175" rx="10" fill="none" stroke="var(--bad)" stroke-width="1.8"/>
  <text x="394" y="34" font-size="13" font-weight="700" fill="var(--bad)">✕ 錯誤：未充氬保護（內壁氧化焊瘤 Sugaring）</text>
  <rect x="406" y="64" width="300" height="60" fill="color-mix(in srgb,var(--bad) 8%,transparent)" stroke="var(--ink)" stroke-width="3"/>
  <text x="556" y="98" text-anchor="middle" font-size="12" font-weight="600" fill="var(--mute)">管內殘留空氣（含氧量高）</text>
  <!-- 內部氧化焊瘤 -->
  <path d="M542 64 Q556 80 570 64 Z" fill="var(--bad)"/><path d="M542 124 Q556 108 570 124 Z" fill="var(--bad)"/>
  <text x="556" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ink)">管外看似亮麗，內部已嚴重氧化發黑</text>
  <text x="556" y="156" text-anchor="middle" font-size="11" fill="var(--bad)">氧化皮通水後剝落堵死冷板，業主必用內視鏡抽檢！</text>
</svg></div></div>
<details class="more"><summary>展開：TIG 背面充氬規範與不鏽鋼壓接工法注意</summary>
<ul>
<li>TIG 焊接，焊工資格與 WPS 依核可文件（ASME Section IX 或業主規範）。</li>
<li><b>背面充氬（back purge）</b>：焊接時管內以氬氣置換，避免焊道背面高溫氧化（糖化、變色）。氧化的焊道背面耐蝕性下降，且氧化皮會剝落成顆粒。</li>
<li>焊道內面顏色以業主規範的允收標準判定（常用顏色對照卡）；不合格者切除重焊或依規範處理。</li>
<li>焊材與母材等級一致（316L 配 316L 系焊材）；異材接合依核可 WPS。</li>
<li>焊後外表面清除氧化色、鈍化（依規格），不可用碳鋼鋼刷。</li>
</ul>
<div class="call warn"><b>壓接工法</b>不鏽鋼壓接接頭施工快、無熱影響，但每個接頭都多一個 O-ring：O-ring 材質要與冷卻液相容、插入深度要做記號確認、壓接工具要定期校驗，並保留壓接紀錄。</div>
</details>
</section>

<section><h3>試壓</h3>
<p class="gist">先隔離不耐壓的元件再分段升壓保壓；水壓試完要馬上沖洗，或完全排空並吹氮，避免滋生細菌。</p>
<details class="more"><summary>展開：四步驟試壓程序、水壓/氣壓安全規範與停留點</summary>
<ol class="flow">
<li><b>隔離</b>CDU、機櫃與不能承受試驗壓力的元件（感測器、自動排氣閥、部分快接頭）全部隔離或拆除封堵</li>
<li><b>升壓</b>分段升壓，到達試驗壓力後穩定</li>
<li><b>保壓與檢查</b>依規格保壓時間，記錄壓力與溫度，檢查每個焊口與接頭</li>
<li><b>判定與紀錄</b>壓降在允許值內（考慮溫度補償），監造簽認</li>
</ol>
<ul>
<li>試驗壓力、保壓時間依案場規範與 ASME B31.9 等採用標準 <span class="tag">依案場</span>。</li>
<li>水壓試驗用去離子水或規範指定水質；不鏽鋼要管控氯離子。試完若不立即充冷卻液，要排空並乾燥（例如吹氮），避免殘水滋生細菌。</li>
<li>氣壓（氮氣）試驗儲存能量大，必須有安全計畫、警戒區與洩壓裝置；常先低壓檢漏再升壓。</li>
</ul>
<div class="call hold"><b>試壓合格才可保溫、封天花板或封地板</b>試壓紀錄（壓力、時間、溫度曲線、見證簽名）是後續驗收文件。</div>
</details>
</section>

<section><h3>沖洗至清潔度合格</h3>
<p class="gist">用臨時跳管把機櫃分支短接、旁通 CDU，沖洗到連續取樣顆粒合格，才拆跳管、接機櫃。</p>
<details class="more"><summary>展開：跳管短接沖洗、臨時濾網拆檢與接機前停留點</summary>
<ul>
<li><b>機櫃不參與沖洗</b>：row manifold 分支口以臨時跳管（jumper）供回短接，CDU 依原廠程序旁通或隔離。</li>
<li>沖洗流速要足以帶走顆粒（高於正常運轉流速為佳），以臨時泵或依 CDU 廠商同意的方式。</li>
<li>臨時濾網裝在回流側，定期拆檢記錄攔截物；濾網乾淨後再依計畫取樣。</li>
<li>取樣點、取樣方法、檢驗項目與合格值依核可的清潔度規格；<b>連續數次合格</b>才算完成，不是沖固定時數。</li>
<li>規格要求化學清洗 / 鈍化時，完成後要徹底沖洗到殘留化學品符合規格，再充冷卻液。</li>
</ul>
<div class="call hold"><b>清潔度合格後才可接機櫃</b>取樣報告經監造 / CxA 確認，拆除跳管、清理濾網後才連接快接頭。</div>
</details>
</section>

<section><h3>充液、排氣與標示</h3>
<p class="gist">用原裝預混液從低點慢慢灌、從高點排氣；點動循環排乾淨後取樣建立基準；供回快接頭用顏色或形狀防呆。</p>
<div class="call memo"><b>預混冷卻液嚴禁現場兌水</b>冷卻液須原包裝核對批號進場，由低點慢充並搭配高點排氣至壓力穩定，完畢立即以折射計量測濃度建檔。</div>
<details class="more"><summary>展開：充液排氣步驟、取樣基準與管線防呆標示</summary>
<ul>
<li>冷卻液原包裝進場，核對批號、濃度與 SDS；預混液不要在現場自行稀釋，除非規格允許並有濃度檢驗。</li>
<li>從低點慢速充液，逐一打開高點排氣；CDU 泵浦點動循環排氣，反覆直到排氣點無氣泡、系統壓力穩定。</li>
<li>充液完成後取樣確認濃度（折射計）、pH、外觀，作為基準紀錄。</li>
<li>標示：介質（PG25 / DI water）、流向、迴路編號、閥號；快接頭供 / 回以顏色或形狀區分防誤插。</li>
</ul>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">施工最怕：焊接沒充氬、碳鋼混放、機櫃參與沖洗、試壓殘水放太久、用了不相容的潤滑劑。</p>
<div class="trap">
  <div><b>錯誤</b>不鏽鋼管材與碳鋼混放、共用砂輪片，或 TIG 焊接時未確實執行背面充氬。</div>
  <div><b>後果</b>管內壁氧化糖化或附著鐵屑，通液後氧化皮與鏽粒剝落堵死冷板微流道。</div>
  <div><b>正確</b>不鏽鋼專區專用工具，焊接全程背面充氬並以內視鏡抽檢內壁焊道顏色。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>水壓試壓完成後，將殘水長時間留在管內等待後續接機與充液。</div>
  <div><b>後果</b>死水滋生細菌與生物膜，後續充填冷卻液極難清除並快速劣化水質。</div>
  <div><b>正確</b>試完水壓若不立即沖洗充液，須徹底排空並吹氮乾燥封管。</div>
</div>
<details class="more"><summary>展開：六大常見施工缺失與後果一覽表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>焊接未充氬或充氬不足</td><td>焊道背面氧化，運轉後剝落顆粒、局部腐蝕</td></tr>
<tr><td>管口未封、與碳鋼混放混用工具</td><td>鐵屑汙染、鏽斑、顆粒進系統</td></tr>
<tr><td>機櫃參與沖洗</td><td>冷板微流道堵塞，需由 IT 廠商處理</td></tr>
<tr><td>試壓後殘水長時間留管</td><td>細菌滋生、生物膜，後續冷卻液很難清乾淨</td></tr>
<tr><td>使用不相容潤滑劑裝 O-ring</td><td>EPDM 膨潤失效、慢漏</td></tr>
<tr><td>Manifold 由機櫃或快接頭承重</td><td>接頭受力洩漏、拔插困難</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼 TCS 不鏽鋼管路安裝 O-ring 與密封件時，不可使用一般礦物油脂作為潤滑劑？</p><div>因為一般礦物油脂會與 EPDM 密封材不相容造成膨潤失效引發慢漏，且油脂會汙染冷卻液；必須使用與 EPDM 及冷卻液相容的專用潤滑劑。</div></div>
<div class="recall"><p>在尚未連接機櫃前，Row manifold 分支口在進行管路沖洗時應如何處理？</p><div>應以臨時跳管（Jumper）將供回水分支口短接形成迴路進行沖洗，待清潔度連續取樣合格並清理濾網後，才拆跳管接機櫃。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>不鏽鋼管材與碳鋼分區存放、專用工具，冷切去毛邊後管口隨時封蓋。</li>
<li>TIG 焊接全程背面充氬（純度 ≥ 99.99%），首件與抽檢須以內視鏡查驗內壁無氧化。</li>
<li>分段試壓須隔離低耐壓元件，水壓試後不立即充液者須徹底排空吹氮乾燥。</li>
<li>以臨時跳管旁通機櫃與 CDU 沖洗至連續取樣合格，清潔度簽認後才接快接頭。</li>
<li>原裝預混液低點慢充高點排氣，完畢量測濃度與 pH 建檔，快接頭分色防誤插。</li>
</ol>
</section>
<p class="src">出處：ASME B31.9（Building Services Piping）。</p>
<details class="more"><summary>展開：完整出處與適用說明</summary>
<p class="src">ASME Boiler and Pressure Vessel Code Section IX（焊接程序與焊工資格）；ASTM A380、A967（不鏽鋼清潔與鈍化）；ASHRAE TC 9.9 液冷相關公開文件。試驗壓力、保壓時間、清潔度合格值依案場規範。</p>
</details>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>連續取樣建立基準</b>沖洗取樣連續合格、充液運轉 24 小時以上沒有掉壓，才建立冷卻液和壓力的基準。</div>
  <div><b>最不利櫃一定要達標</b>用超音波流量計實測每櫃的流量，確認分到最少的那一櫃也高於 IT 最小流量。</div>
  <div><b>假負載要用液冷型</b>L5 溫升測試要用可以接快接頭、流阻相近的液冷負載組，氣冷的負載組沒有意義。</div>
</div>

<div class="nums">
  <div class="num"><b>24 hr+</b><span>充液運轉保壓觀察</span><small>運轉後確認壓力與補液槽液位無異常下降（經驗值）</small></div>
  <div class="num"><b>ISO 4406</b><span>清潔度顆粒計數基準</span><small>依業主規範設定顆粒等級目標（ISO 標準）</small></div>
</div>

<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<p class="gist">從工廠預製 manifold 的試壓清潔，到現場 L5 液冷負載整合，一級一級驗證，完整定義見 Cx L1–L5。</p>
${HV.fig.timeline([
  {t:'L1', d:'預製件試壓清潔'},
  {t:'L2', d:'焊檢試壓沖洗'},
  {t:'L3', d:'充液排氣與漏檢'},
  {t:'L4', d:'流量分配與漏警'},
  {t:'L5', d:'負載加熱與切換'}
],{label:'TCS 測試五階段 (L1–L5) 時間軸'})}
<details class="more"><summary>展開：L1–L5 測試內容與見證分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>TCS 內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠</b></td><td>Row / rack manifold 工廠試壓、清潔度、尺寸；快接頭與軟管出廠測試報告</td><td>製造廠，業主 / CxA 抽查或見證</td></tr>
<tr><td><b>L2 到場與安裝</b></td><td>進場檢查、焊道檢驗、試壓、沖洗與清潔度取樣</td><td>承包商，監造見證</td></tr>
<tr><td><b>L3 單機 / 迴路啟動</b></td><td>充液排氣、CDU 啟動、各 row 流量與壓差、漏液檢查</td><td>承包商 + CDU 廠商，CxA 見證</td></tr>
<tr><td><b>L4 系統功能</b></td><td>流量分配驗證、CDU 控制、洩漏偵測、警報與 BMS 點位</td><td>承包商 + 控制廠商，CxA 主持</td></tr>
<tr><td><b>L5 整合</b></td><td>以負載組（load bank）或實機加熱測溫升、CDU 故障切換、斷電復電</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
<p>L1–L5 的完整定義見 <a href="#flowcx">工程流程 · Commissioning L1–L5</a>。</p>
</details>
</section>

<section><h3>清潔度與冷卻液檢測</h3>
<p class="gist">查核沖洗連續合格報告、臨時濾網照片，以及充液後的濃度、pH、導電度和細菌基準水樣。</p>
<ul class="chk">
<li>沖洗取樣報告：取樣位置、時間、顆粒計數 / 粒徑分布等項目，連續合格次數符合規格</li>
<li>臨時濾網攔截物紀錄（照片），最後一次拆檢乾淨</li>
<li>充液後基準水樣：濃度（折射計）、pH、導電度、外觀、抑制劑濃度（依冷卻液廠商方法）</li>
<li>細菌檢測基準（依業主規範）</li>
<li>冷卻液批號、數量、SDS 與送審核可一致</li>
</ul>
<details class="more"><summary>展開：基準水樣建檔與取樣一致性要求</summary>
<dl class="spec">
<dt>顆粒計數與濾網紀錄</dt><dd>沖洗結案不僅看顆粒計數報告，也須檢視每次拆檢臨時濾網之照片趨勢，確認已無焊渣、鐵屑與纖維殘留。</dd>
<dt>基準水樣保存</dt><dd>充液排氣完成並循環均勻後，於指定取樣口採集基準水樣，登錄濃度、pH、導電度、抑制劑與細菌數，作為日後維運定期比對之 Day-1 基準。</dd>
</dl>
</details>
</section>

<section><h3>試壓與洩漏檢查紀錄</h3>
<p class="gist">確認分段試壓簽認、運轉壓力下所有接頭目視檢漏、24 小時液位穩定，並抽測快接頭拔插。</p>
<ul class="chk">
<li>各區段試壓紀錄齊全：試驗壓力、保壓時間、壓力與溫度紀錄、判定結果、見證簽名</li>
<li>充液後運轉壓力下，全數焊口、法蘭、壓接接頭、快接頭目視無滲漏</li>
<li>運轉 24 小時以上記錄系統壓力與補液槽液位，無異常下降 <span class="tag">經驗值</span></li>
<li>快接頭拔插測試抽測：溢液量、重新連接後無滲漏、無大量進氣</li>
</ul>
<details class="more"><summary>展開：24 小時穩定觀察與快接頭拔插測試要點</summary>
<dl class="spec">
<dt>慢漏與殘氣區辨</dt><dd>運轉初期 24 小時若補液槽液位微幅下降，須區分是高點殘留微氣泡排出或接頭慢漏，排氣後重新觀察一段時間確認液位穩定不降。</dd>
<dt>快接頭實操抽測</dt><dd>抽測不同位置之快接頭進行帶壓拔插，確認溢液量在型錄範圍內、鎖扣手感正常，且重接後不滴漏、不引發流量劇烈震盪。</dd>
</dl>
</details>
</section>

<section><h3>流量分配與溫升驗證</h3>
<p class="gist">用外接超音波流量計核對 Row 和每一櫃的流量，再用液冷假負載或實機驗證 ΔT 和熱平衡。</p>
${HV.fig.flow([
  {t:'核對總流量', sub:'外接超音波比對 CDU'},
  {t:'量測各櫃流量', sub:'每櫃與設計值比對'},
  {t:'驗最不利櫃', sub:'高於 IT 最小流量'},
  {t:'液冷負載加熱', sub:'測 ΔT 與 PG25 熱量'},
  {t:'查晶片溫度', sub:'排除異常偏熱節點'}
],{label:'TCS 流量分配與溫升驗證五步驟'})}
<details class="more"><summary>展開：五步驟詳細執行方法與液冷假負載選用要點</summary>
<ol class="flow">
<li><b>row 總流量</b>CDU 流量計讀值與外接超音波流量計比對（確認讀值可信）</li>
<li><b>各櫃流量</b>以機櫃流量計、rack 端感測或超音波流量計量測每櫃流量，與設計值比對</li>
<li><b>最不利機櫃</b>確認最少那一櫃仍高於 IT 廠商最小流量，壓差感測點讀值與設計相符</li>
<li><b>溫升測試</b>以負載組或 IT 實機加熱，記錄每櫃供回液溫度、ΔT、計算熱量 = ρ·c<sub>p</sub>·V̇·ΔT（PG25 物性）</li>
<li><b>晶片溫度</b>IT 實機時，由 IT 廠商工具讀取晶片溫度，找出異常偏熱的節點（冷板安裝或流道堵塞）</li>
</ol>
<div class="call tip"><b>負載組要模擬液冷介面</b>只能加熱空氣的負載組無法測 TCS。液冷測試要用可接快接頭、能把熱加到冷卻液的液冷負載組，並確認其流阻與實際機櫃相近。</div>
</details>
</section>

<section><h3>洩漏偵測與 CDU 整合測試</h3>
<p class="gist">用實際液體觸發每個漏液感測器並驗證斷線警報，同時測試機櫃閥開關時壓差的穩定，以及斷電恢復時間。</p>
<ul class="chk">
<li>每個漏液感測器以實際液體（或廠商指定方法）觸發，確認警報位置正確回報到 BMS / DCIM</li>
<li>感測器斷線、故障能產生警報（不是無聲失效）</li>
<li>洩漏後動作（警報 / 關分支閥 / 停泵）依控制說明，動作時間記錄</li>
<li>CDU 依壓差或流量控制：改變開啟機櫃數或關閉分支，供液壓差 / 流量能穩定回到設定</li>
<li>CDU 主備泵切換、CDU 故障時相鄰 CDU 接手（如設計有），切換期間供液溫度與流量變化記錄</li>
<li>補液槽低液位、系統低壓 / 高壓、過濾器高壓差警報</li>
<li>斷電復電：CDU 重新啟動時間、恢復流量時間，與 IT 允許的中斷時間比較</li>
</ul>
<details class="more"><summary>展開：L4/L5 感測器斷線測試與變動負載壓力穩定驗證</summary>
<dl class="spec">
<dt>無聲失效防呆測試</dt><dd>除滴液測試外，須拔除繩式感測器末端接頭模擬斷線，確認控制系統能立即發出「感測器斷線故障」警報，避免失效而不自知。</dd>
<dt>模擬機櫃上線切換</dt><dd>於運轉中依序關閉及開啟數個機櫃分支閥，確認 CDU 定壓差迴路能迅速調速，未操作之其餘機櫃流量波動不致觸發告警。</dd>
</dl>
</details>
</section>

<section><h3>驗收標準與文件</h3>
<p class="gist">確認清潔度連續合格、最不利櫃達標、穩態控溫沒有滲漏，並收回試壓報告和竣工閥號圖。</p>
<details class="more"><summary>展開：另一張踩雷卡與五大驗收標準與移交竣工文件清單</summary>

<dl class="spec">
<dt>清潔度</dt><dd>依業主規範的顆粒與水質標準，連續取樣合格</dd>
<dt>流量</dt><dd>每櫃流量不低於 IT 廠商最小流量；偏差範圍依案場規範</dd>
<dt>溫度</dt><dd>供液溫度在設定值附近穩定（控制精度依規格）；滿載 ΔT 與設計相符</dd>
<dt>洩漏</dt><dd>試壓合格、運轉壓力下無滲漏、壓力與液位趨勢穩定</dd>
<dt>文件</dt><dd>試壓與沖洗紀錄、清潔度報告、冷卻液基準水樣、流量分配表、感測器測試表、竣工圖（含閥號）</dd>
</dl>
</details>
<div class="trap">
  <div><b>錯誤</b>L5 測試時使用一般機房氣冷式電熱假負載（Air Load Bank）測試 TCS 迴路。</div>
  <div><b>後果</b>熱量排入空氣而非冷卻液，完全無法驗證 TCS 流量分配、ΔT 與 CDU 排熱能力。</div>
  <div><b>正確</b>須採用可連接快接頭、將熱直接加至冷卻液且流阻與實機相近的液冷假負載。</div>
</div>
</section>

<div class="recall"><p>為什麼在進行 TCS 溫升驗證時，必須比對「CDU 流量計」與「外接校正超音波流量計」的讀值？</p><div>因為 PG25 物性與安裝直管段會影響內建流量計準確度，先行比對確認讀值可信，後續計算每櫃流量分配與熱平衡才不會產生系統性誤差。</div></div>
<div class="recall"><p>漏液感測器功能測試除了用液體觸發警報外，為什麼還要測試「斷線 / 故障」狀態？</p><div>為了確認感測線路斷裂或接頭鬆脫時系統會主動發出故障警報，避免變成「無聲失效」而在真正漏液時失去保護。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>清潔度須達連續取樣合格並留存臨時濾網照片，充液後建立濃度、pH 與導電度基準。</li>
<li>充液運轉須觀察 24 小時以上確認壓力與補液槽液位穩定，並抽測快接頭拔插溢液。</li>
<li>以外接超音波流量計核對總流量與每櫃流量，確保最不利機櫃高於 IT 最小流量。</li>
<li>溫升驗證須使用流阻相近的液冷假負載（或實機），並以 PG25 實際物性計算熱平衡。</li>
<li>實液觸發全數漏液感測器並測斷線警報，實測機櫃閥開閉時 CDU 壓差恢復與復電時間。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）、Guideline 1.1。</p>
<details class="more"><summary>展開：完整出處與適用說明</summary>
<p class="src">ASHRAE TC 9.9 液冷相關公開文件；ASME B31.9（試壓）；ISO 4406（顆粒計數碼）。合格值、偏差範圍與保壓時間依案場規範；24 小時觀察為經驗值。</p>
</details>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>看趨勢比看單點早</b>熱負載沒變，ΔT 卻變大或補液次數增加，是濾網堵塞或慢漏最早的訊號。</div>
  <div><b>新機櫃上線容易帶髒</b>大量新機櫃接入初期，過濾器壓差和顆粒數常會升高，要加密監視、準備好濾芯。</div>
  <div><b>漏液先保護帶電設備</b>依分區定位，通知 IT 和電氣值班並隔離分支；PG25 不能排進雨水系統。</div>
</div>

<div class="nums">
  <div class="num"><b>每月 / 每季</b><span>冷卻液取樣頻率</span><small>初期每月、穩定後每季分析（經驗值）</small></div>
  
</div>

<section><h3>日常監視：趨勢比單點重要</h3>
<p class="gist">同時比對供回液 ΔT、泵浦轉速、過濾器壓差、補液次數和 IT 晶片溫度分布，快速找到異常位置。</p>
<div class="call memo"><b>晶片溫度定位口訣</b>「單一節點偏熱看冷板與分支、整排偏熱看 Row 與 CDU、補液頻繁看慢漏與排氣閥。」</div>
<details class="more"><summary>展開：五大日常趨勢指標異常判讀明細</summary>
<dl class="spec">
<dt>供回液溫度 / ΔT</dt><dd>ΔT 變大而熱負載未變 → 流量下降（濾網堵、閥誤關、泵浦效能下降）</dd>
<dt>供液壓差 / 流量</dt><dd>以試車基準比較；同一負載下泵浦轉速逐漸升高代表系統阻力增加</dd>
<dt>過濾器壓差</dt><dd>上升速度突然加快，代表系統有新的顆粒來源（腐蝕、施工後新接機櫃）</dd>
<dt>系統壓力與補液量</dt><dd>補液次數增加是慢漏或排氣閥失效最早的訊號</dd>
<dt>晶片溫度（IT 側）</dt><dd>單一節點偏熱 → 該冷板或分支問題；整排偏熱 → row 或 CDU 問題</dd>
</dl>
</details>
</section>

<section><h3>冷卻液取樣與分析</h3>
<p class="gist">在固定取樣點用潔淨容器採樣並記錄溫度，追蹤外觀、濃度、pH、導電度、抑制劑、金屬離子和菌數。</p>
<details class="more"><summary>展開：冷卻液八項分析指標與異常代表意義表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>看什麼</th><th>異常代表</th></tr></thead>
<tbody>
<tr><td>外觀 / 濁度</td><td>清澈、顏色與基準一致</td><td>混濁：顆粒或微生物；變色：腐蝕產物或配方劣化</td></tr>
<tr><td>濃度（折射計）</td><td>與規格濃度比對</td><td>偏低：補了純水或漏液後補錯液；偏高：水分散失</td></tr>
<tr><td>pH</td><td>在冷卻液廠商範圍內</td><td>下降：二醇氧化成有機酸、抑制劑消耗</td></tr>
<tr><td>導電度</td><td>與基準比較的趨勢</td><td>上升：溶解金屬離子或汙染</td></tr>
<tr><td>抑制劑濃度</td><td>依冷卻液廠商方法</td><td>不足：需補充或換液</td></tr>
<tr><td>金屬離子（Cu、Fe 等）</td><td>趨勢</td><td>上升：對應材質正在腐蝕</td></tr>
<tr><td>細菌 / 生物膜</td><td>依業主規範</td><td>超標：殺菌處理或換液、檢查是否有死角</td></tr>
<tr><td>顆粒計數</td><td>依業主規範</td><td>上升：過濾失效或新的腐蝕 / 汙染來源</td></tr>
</tbody></table></div>
<p>取樣頻率：試車後初期較密（例如每月），穩定後依冷卻液廠商與業主規範（例如每季）<span class="tag">經驗值</span>。取樣點固定、以乾淨容器取樣並記錄溫度，才有可比較的趨勢。</p>
</details>
</section>

<section><h3>定期保養</h3>
<p class="gist">依日、月、季、年和依狀態五種週期，巡檢承漏盤、目視快接頭和軟管、觸發測漏、校驗感測器。</p>
${HV.fig.timeline([
  {t:'每日', d:'趨勢與承漏巡視'},
  {t:'每月', d:'壓差與軟管目視'},
  {t:'每季', d:'取樣排氣與閥件'},
  {t:'每年', d:'測漏觸發與校驗'},
  {t:'依狀態', d:'換濾芯軟管換液'}
],{label:'TCS 定期保養五級週期'})}
<details class="more"><summary>展開：定期保養五級週期明細表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>BMS 趨勢與警報、補液槽液位、巡視 manifold 與承漏盤</td></tr>
<tr><td>每月</td><td>過濾器壓差趨勢、漏液感測器狀態、快接頭與軟管目視（龜裂、硬化、滲漏痕跡）</td></tr>
<tr><td>每季</td><td>冷卻液取樣分析、排氣點檢查、閥件操作</td></tr>
<tr><td>每年</td><td>漏液感測器實際觸發測試、流量計 / 感測器校驗、軟管狀態評估</td></tr>
<tr><td>依狀態</td><td>過濾器更換（依壓差）、換液（依分析結果或冷卻液廠商建議年限）、軟管更換（依廠商建議）</td></tr>
</tbody></table></div>
<p>週期為一般建議 <span class="tag">經驗值</span>，以冷卻液廠商、IT 廠商與合約為準。</p>
</details>
</section>

<section><h3>機櫃上線 / 下線作業程序</h3>
<p class="gist">新機櫃上線前確認已充液或可以乾接，準備承漏盤、照程序慢慢開閥排氣；大量上線時加密監看濾網。</p>
${HV.fig.flow([
  {t:'作業申請', sub:'備承漏盤與吸液材'},
  {t:'上線前檢查', sub:'充液狀態·O-ring'},
  {t:'連接快接頭', sub:'確認供回·緩開分支閥'},
  {t:'排氣與檢漏', sub:'高點排氣·接頭乾燥'},
  {t:'確認與建檔', sub:'流量 ΔT 與補液變化'}
],{label:'TCS 機櫃上線標準五步驟'})}
<details class="more"><summary>展開：機櫃上線/下線完整步驟與新機櫃污染警示</summary>
<ol class="flow">
<li><b>作業申請</b>確認迴路、影響範圍、IT 端已停機或允許，準備承漏盤與吸液材</li>
<li><b>下線</b>關分支隔離閥 → 拔快接頭（依廠商程序，接頭朝下、擦拭溢液）→ 蓋防塵蓋</li>
<li><b>上線前檢查</b>新機櫃已依 IT 廠商程序充液或確認可乾接；快接頭清潔、無損傷、O-ring 完整</li>
<li><b>上線</b>連接快接頭（供 / 回確認）→ 緩慢開分支閥 → 排氣（如有排氣點）→ 檢漏</li>
<li><b>確認</b>CDU 壓力與補液量變化、該櫃流量與 ΔT、晶片溫度，記錄在變更紀錄</li>
</ol>
<div class="call warn"><b>新機櫃是汙染來源</b>大量新機櫃上線初期，過濾器壓差與顆粒數常上升。上線期間加密監視過濾器與冷卻液，必要時更換濾芯。</div>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">分清楚單櫃過熱、遠端機櫃偏熱、濾網壓差快速上升、頻繁補液、系統含氣和 pH 下降，各自的排查順序。</p>
<details class="more"><summary>展開：另一張踩雷卡與六大常見故障現象、可能原因與優先檢查表</summary>

<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>單一機櫃 / 節點過熱</b></td><td>分支閥未全開、快接頭未完全插入、冷板流道堵塞、冷板安裝不良</td><td>該櫃流量與 ΔT、閥位、快接頭狀態；IT 端節點溫度分布</td></tr>
<tr><td><b>row 遠端機櫃偏熱</b></td><td>壓差設定點不當、header 分配不均、新增機櫃後流量不足</td><td>壓差感測點位置與設定、各櫃流量、CDU 泵浦餘量</td></tr>
<tr><td><b>過濾器壓差快速上升</b></td><td>新機櫃上線、腐蝕產物、生物膜</td><td>冷卻液分析（金屬離子、細菌）、濾網攔截物</td></tr>
<tr><td><b>補液頻繁</b></td><td>慢漏、自動排氣閥失效、軟管滲透</td><td>承漏盤與感測器、排氣閥、壓力衰減測試</td></tr>
<tr><td><b>系統有氣、流量波動、泵浦噪音</b></td><td>排氣不完全、系統壓力過低使高點吸入空氣</td><td>高點排氣、定壓設定（見 <a href="#pressur">定壓補水</a>）</td></tr>
<tr><td><b>pH 下降 / 冷卻液變色</b></td><td>二醇氧化、抑制劑耗盡、混入其他液體</td><td>補液紀錄、濃度與抑制劑濃度，依冷卻液廠商建議處理</td></tr>
</tbody></table></div>
</details>
<div class="trap">
  <div><b>錯誤</b>冷卻液濃度偏低或補液頻繁時，直接補充純水或未經確認的其他品牌冷卻液。</div>
  <div><b>後果</b>抑制劑被稀釋或發生化學沉澱，導致金屬離子腐蝕、細菌滋生與冷板堵塞。</div>
  <div><b>正確</b>先排查接頭與排氣閥慢漏點並修復，僅以同品牌同配方預混液進行補充。</div>
</div>
</section>

<section><h3>洩漏處理</h3>
<p class="gist">依感測器分區定位，通知 IT 和電氣值班；隔離分支後，用吸液材回收 PG25，照 SDS 處理。</p>
<details class="more"><summary>展開：TCS 洩漏緊急處置五步驟明細</summary>
<ol class="flow">
<li><b>確認位置</b>依漏液感測器分區找出位置，判斷是否接近帶電設備</li>
<li><b>通報與隔離</b>通報 IT 與電氣值班；能隔離的分支先關閥，評估是否需要 IT 降載或停機</li>
<li><b>處理液體</b>以吸液材處理，PG25 依 SDS 處置，不可直接排入雨水系統</li>
<li><b>修復</b>更換接頭、O-ring 或軟管；修復後檢漏並確認濃度與補液</li>
<li><b>記錄與檢討</b>原因、處置時間、補液量，納入趨勢與預防保養</li>
</ol>
</details>
</section>

<div class="recall"><p>為什麼大量新機櫃上線接入既有 TCS 迴路初期，必須加密監視過濾器壓差與冷卻液狀態？</p><div>因為新機櫃內部的冷板、軟管與接頭在出廠或搬運過程可能帶入微粒或殘餘雜質，上線初期最容易導致過濾器壓差與顆粒數快速上升。</div></div>
<div class="recall"><p>維運期間發現冷卻液折射計濃度讀值偏低或偏高，各自代表什麼常見原因？</p><div>濃度偏低通常代表誤補了純水或漏液後補錯液（抑制劑與防凍能力下降）；濃度偏高則通常代表軟管滲透或系統水分散失。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>熱負載未變卻見 ΔT 變大或補液頻繁，應立即排查濾網堵塞與快接頭慢漏。</li>
<li>冷卻液須在固定取樣點採樣並記錄溫度，追蹤濃度、pH、導電度、金屬離子與菌數。</li>
<li>每年實測漏液感測器觸發與流量計校驗，每月目視檢查軟管龜裂硬化與接頭滲漏。</li>
<li>機櫃上下線須備承漏盤並依序緩開閥排氣，大量新櫃上線初期加密監視濾網壓差。</li>
<li>發生洩漏依分區定位通報 IT 與電氣值班並隔離分支，PG25 依 SDS 處置禁排雨水溝。</li>
</ol>
</section>
<p class="src">出處：ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》與 TC 9.9 液冷相關公開白皮書。</p>
<details class="more"><summary>展開：完整出處與適用說明</summary>
<p class="src">ASHRAE/ACCA Standard 180（HVAC 系統檢查與保養）；冷卻液廠商技術資料與 SDS 通則。取樣與保養週期為經驗值，以廠商建議與業主規範為準。</p>
</details>`
});
