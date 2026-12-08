/* TCS 二次側液冷迴路：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('tcs',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>設計條件：先定界面與四個數字</h3>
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
</section>

<section><h3>流量計算與算例</h3>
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
</section>

<section><h3>管材、管徑與流速</h3>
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
</section>

<section><h3>壓降預算與 manifold 設計</h3>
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
</section>

<section><h3>快接頭、軟管與過濾</h3>
<ul>
<li><b>快接頭（無滴漏型，如 UQD 類通用規格）</b>：看流量 − 壓降曲線、拔插溢液量與進氣量、耐壓、工作溫度、濕潤材料；公母端由誰供應、不同廠牌能否互插要寫進界面表。開放規格可參考 OCP 的 UQD 公開規格。</li>
<li><b>快接頭是流速最高點</b>：分支流量大時，單一接頭的壓降可能佔分支壓降很大比例；必要時用兩組接頭並聯或大口徑接頭。</li>
<li><b>軟管</b>：長度不宜過長（壓降與滲透量增加），最小彎曲半徑依型錄，不可扭轉；軟管內層低滲透以減少冷卻液水分散失與透氧。</li>
<li><b>過濾等級</b>：由冷板最小流道決定，依 IT 廠商要求 <span class="tag">依案場</span>；CDU 主過濾器宜可線上切換（雙聯）或有旁通，壓差上 BMS。</li>
<li><b>沖洗用臨時濾網</b>：施工沖洗期間在 row 進口或 CDU 旁通加裝較細的臨時濾網，沖洗合格才接機櫃。</li>
</ul>
</section>

<section><h3>排氣點、洩水點與洩漏偵測</h3>
<ul>
<li><b>排氣</b>：所有高點（主管翻高、manifold 頂端）設排氣；IT 機房上方優先用<b>手動排氣閥加蓋</b>，自動排氣閥若採用要有隔離閥與承漏，避免故障滴漏到機櫃。</li>
<li><b>洩水</b>：低點、每段可隔離管段設洩水閥加蓋；row manifold 端部要能單獨洩空以便更換。</li>
<li><b>路由</b>：主管盡量不走在機櫃正上方；必須經過時設承漏盤或雙層防護（依業主規範）。管路在地板下或天花板上的選擇要和 IT 廠商、電氣、消防一起定。</li>
<li><b>洩漏偵測</b>：manifold 下方與承漏盤設繩式或點式漏液感測器，分區回報；CDU 的補液槽液位 / 補液次數、系統壓力衰減作為慢漏的趨勢指標。偵測器配線與電氣部分請相關專業另行審查。</li>
<li><b>洩漏後動作</b>：偵測到洩漏時是警報、關分支閥還是停 CDU，要寫在控制說明並由業主決定；自動關閥可能讓 IT 失去冷卻，比漏液更嚴重。</li>
</ul>
</section>

<section><h3>與 CDU 及其他系統的界面</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>界面</th><th>要寫清楚的事</th></tr></thead>
<tbody>
<tr><td>CDU ↔ 主管</td><td>分界點（CDU 二次側法蘭 / 隔離閥）、法蘭規格、誰供應隔離閥與可撓接頭</td></tr>
<tr><td>Row manifold ↔ 機櫃</td><td>快接頭公母端歸屬、軟管歸屬、機櫃進場時是否已充液、試壓責任</td></tr>
<tr><td>冷卻液</td><td>誰供應、誰充填、首次充填量與備品量、配方變更須經誰同意</td></tr>
<tr><td>控制</td><td>CDU 依壓差或流量控制、感測器位置、洩漏偵測與 BMS / DCIM 點位</td></tr>
<tr><td>定壓補液</td><td>膨脹與補液在 CDU 內或外部（見 <a href="#pressur">定壓補水</a>）、系統最低壓力（避免高點負壓吸入空氣）</td></tr>
</tbody></table></div>
</section>

<section><h3>常見設計錯誤</h3>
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
<p class="src">出處：ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》（ASHRAE Datacom Series）與 TC 9.9 液冷相關公開白皮書；ASHRAE Handbook—Fundamentals（管路壓降、二元醇水溶液物性）；ASTM A312（不鏽鋼管）；ASME B36.19M（不鏽鋼管尺寸）；OCP（Open Compute Project）UQD 公開規格。流速、粗糙度為經驗值；PG25 物性為估讀值，以冷卻液廠商資料為準。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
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
</section>

<section><h3>計算書與材料逐項核對</h3>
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
</section>

<section><h3>清潔度規格與試壓計畫</h3>
<ul class="chk">
<li>清潔度驗收標準明確：取樣位置、取樣方式、檢驗項目（顆粒計數 / 粒徑分布、目視、濁度等）、合格值與連續合格次數<small>顆粒等級可用 ISO 4406 等計數碼表示，數值依業主規範</small></li>
<li>沖洗介質（去離子水 / 指定水質）、流速或流量、臨時濾網等級、旁通方式（機櫃不參與沖洗）</li>
<li>不鏽鋼若需酸洗鈍化，依 ASTM A380 / A967 並寫明後續沖洗與中和</li>
<li>試壓方式（水壓 / 氣壓）、試驗壓力、保壓時間、允許壓降、溫度補償方式，依 ASME B31.9 或業主規範</li>
<li>氣壓試驗有安全計畫（分段、警戒、洩壓）；水壓試驗的水質與試後處理（不排空或乾燥）</li>
<li>工廠預製 manifold 的出廠試壓、清潔、封口與充氮保護方式</li>
<li>試壓與沖洗紀錄表格式（壓力、時間、溫度、見證簽名）</li>
</ul>
<div class="call std"><b>規範依據</b>建築設備管路的試壓與檢驗可參考 ASME B31.9（Building Services Piping）；不鏽鋼清潔與鈍化參考 ASTM A380、A967。試驗壓力倍數與保壓時間以案場規範與採用標準版本為準，送審時要請設計方書面指定依據。</div>
</section>

<section><h3>圖面與界面檢查</h3>
<ul class="chk">
<li>高點排氣、低點洩水齊全，可單獨隔離每條 row 與每櫃分支</li>
<li>主管路由避開機櫃正上方，或有承漏盤 / 雙層防護</li>
<li>CDU 壓差 / 流量感測點位置在最不利機櫃或 row 末端</li>
<li>漏液感測器位置覆蓋 manifold、閥群、CDU 下方</li>
<li>快接頭公母端與軟管歸屬、機櫃進場時充液狀態寫在界面表</li>
<li>管路支撐：manifold 不由機櫃或快接頭承重；軟管不受拉</li>
<li>管線標示（介質、流向、迴路 A/B）與閥編號</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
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
<p class="src">出處：ASME B31.9（Building Services Piping）；ASTM A312、A380、A967；ISO 4406（顆粒污染度計數碼）；ASHRAE TC 9.9 液冷相關公開文件；OCP UQD 公開規格；業主方送審審查實務。合格值與試壓參數依案場規範。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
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
</section>

<section><h3>潔淨施工：髒東西不要進管</h3>
<ul>
<li>管材、管件進場時管口要有封蓋；存放離地、遮雨、與碳鋼材料分區，避免鐵屑汙染不鏽鋼（造成表面鏽斑）。</li>
<li>不鏽鋼專用工具：砂輪片、鋼刷、切管機不可與碳鋼共用。</li>
<li>切管用切管機或冷切，切後去毛邊並清除切屑；避免用砂輪片切割造成大量粉屑進入管內。</li>
<li>每天收工、每段完成後管口封蓋；manifold 預製件到場時確認封口完整、充氮壓力（如有）未歸零。</li>
<li>O-ring、密封件安裝用的潤滑劑必須是與 EPDM 及冷卻液相容的型號，不可用一般礦物油脂。</li>
</ul>
<div class="call hold"><b>首件檢查</b>第一個焊口 / 壓接口完成後，由監造檢查外觀、內部焊道（內視鏡）與清潔狀態，確認工法可行再全面施工。</div>
</section>

<section><h3>不鏽鋼焊接與背面充氬</h3>
<ul>
<li>TIG 焊接，焊工資格與 WPS 依核可文件（ASME Section IX 或業主規範）。</li>
<li><b>背面充氬（back purge）</b>：焊接時管內以氬氣置換，避免焊道背面高溫氧化（糖化、變色）。氧化的焊道背面耐蝕性下降，且氧化皮會剝落成顆粒。</li>
<li>焊道內面顏色以業主規範的允收標準判定（常用顏色對照卡）；不合格者切除重焊或依規範處理。</li>
<li>焊材與母材等級一致（316L 配 316L 系焊材）；異材接合依核可 WPS。</li>
<li>焊後外表面清除氧化色、鈍化（依規格），不可用碳鋼鋼刷。</li>
</ul>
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
<div class="call warn"><b>壓接工法</b>不鏽鋼壓接接頭施工快、無熱影響，但每個接頭都多一個 O-ring：O-ring 材質要與冷卻液相容、插入深度要做記號確認、壓接工具要定期校驗，並保留壓接紀錄。</div>
</section>

<section><h3>試壓</h3>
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
</section>

<section><h3>沖洗至清潔度合格</h3>
<ul>
<li><b>機櫃不參與沖洗</b>：row manifold 分支口以臨時跳管（jumper）供回短接，CDU 依原廠程序旁通或隔離。</li>
<li>沖洗流速要足以帶走顆粒（高於正常運轉流速為佳），以臨時泵或依 CDU 廠商同意的方式。</li>
<li>臨時濾網裝在回流側，定期拆檢記錄攔截物；濾網乾淨後再依計畫取樣。</li>
<li>取樣點、取樣方法、檢驗項目與合格值依核可的清潔度規格；<b>連續數次合格</b>才算完成，不是沖固定時數。</li>
<li>規格要求化學清洗 / 鈍化時，完成後要徹底沖洗到殘留化學品符合規格，再充冷卻液。</li>
</ul>
<div class="call hold"><b>清潔度合格後才可接機櫃</b>取樣報告經監造 / CxA 確認，拆除跳管、清理濾網後才連接快接頭。</div>
</section>

<section><h3>充液、排氣與標示</h3>
<ul>
<li>冷卻液原包裝進場，核對批號、濃度與 SDS；預混液不要在現場自行稀釋，除非規格允許並有濃度檢驗。</li>
<li>從低點慢速充液，逐一打開高點排氣；CDU 泵浦點動循環排氣，反覆直到排氣點無氣泡、系統壓力穩定。</li>
<li>充液完成後取樣確認濃度（折射計）、pH、外觀，作為基準紀錄。</li>
<li>標示：介質（PG25 / DI water）、流向、迴路編號、閥號；快接頭供 / 回以顏色或形狀區分防誤插。</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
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
<p class="src">出處：ASME B31.9（Building Services Piping）；ASME Boiler and Pressure Vessel Code Section IX（焊接程序與焊工資格）；ASTM A380、A967（不鏽鋼清潔與鈍化）；ASHRAE TC 9.9 液冷相關公開文件。試驗壓力、保壓時間、清潔度合格值依案場規範。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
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
</section>

<section><h3>清潔度與冷卻液檢測</h3>
<ul class="chk">
<li>沖洗取樣報告：取樣位置、時間、顆粒計數 / 粒徑分布等項目，連續合格次數符合規格</li>
<li>臨時濾網攔截物紀錄（照片），最後一次拆檢乾淨</li>
<li>充液後基準水樣：濃度（折射計）、pH、導電度、外觀、抑制劑濃度（依冷卻液廠商方法）</li>
<li>細菌檢測基準（依業主規範）</li>
<li>冷卻液批號、數量、SDS 與送審核可一致</li>
</ul>
</section>

<section><h3>試壓與洩漏檢查紀錄</h3>
<ul class="chk">
<li>各區段試壓紀錄齊全：試驗壓力、保壓時間、壓力與溫度紀錄、判定結果、見證簽名</li>
<li>充液後運轉壓力下，全數焊口、法蘭、壓接接頭、快接頭目視無滲漏</li>
<li>運轉 24 小時以上記錄系統壓力與補液槽液位，無異常下降 <span class="tag">經驗值</span></li>
<li>快接頭拔插測試抽測：溢液量、重新連接後無滲漏、無大量進氣</li>
</ul>
</section>

<section><h3>流量分配與溫升驗證</h3>
<ol class="flow">
<li><b>row 總流量</b>CDU 流量計讀值與外接超音波流量計比對（確認讀值可信）</li>
<li><b>各櫃流量</b>以機櫃流量計、rack 端感測或超音波流量計量測每櫃流量，與設計值比對</li>
<li><b>最不利機櫃</b>確認最少那一櫃仍高於 IT 廠商最小流量，壓差感測點讀值與設計相符</li>
<li><b>溫升測試</b>以負載組或 IT 實機加熱，記錄每櫃供回液溫度、ΔT、計算熱量 = ρ·c<sub>p</sub>·V̇·ΔT（PG25 物性）</li>
<li><b>晶片溫度</b>IT 實機時，由 IT 廠商工具讀取晶片溫度，找出異常偏熱的節點（冷板安裝或流道堵塞）</li>
</ol>
<div class="call tip"><b>負載組要模擬液冷介面</b>只能加熱空氣的負載組無法測 TCS。液冷測試要用可接快接頭、能把熱加到冷卻液的液冷負載組，並確認其流阻與實際機櫃相近。</div>
</section>

<section><h3>洩漏偵測與 CDU 整合測試</h3>
<ul class="chk">
<li>每個漏液感測器以實際液體（或廠商指定方法）觸發，確認警報位置正確回報到 BMS / DCIM</li>
<li>感測器斷線、故障能產生警報（不是無聲失效）</li>
<li>洩漏後動作（警報 / 關分支閥 / 停泵）依控制說明，動作時間記錄</li>
<li>CDU 依壓差或流量控制：改變開啟機櫃數或關閉分支，供液壓差 / 流量能穩定回到設定</li>
<li>CDU 主備泵切換、CDU 故障時相鄰 CDU 接手（如設計有），切換期間供液溫度與流量變化記錄</li>
<li>補液槽低液位、系統低壓 / 高壓、過濾器高壓差警報</li>
<li>斷電復電：CDU 重新啟動時間、恢復流量時間，與 IT 允許的中斷時間比較</li>
</ul>
</section>

<section><h3>驗收標準與文件</h3>
<dl class="spec">
<dt>清潔度</dt><dd>依業主規範的顆粒與水質標準，連續取樣合格</dd>
<dt>流量</dt><dd>每櫃流量不低於 IT 廠商最小流量；偏差範圍依案場規範</dd>
<dt>溫度</dt><dd>供液溫度在設定值附近穩定（控制精度依規格）；滿載 ΔT 與設計相符</dd>
<dt>洩漏</dt><dd>試壓合格、運轉壓力下無滲漏、壓力與液位趨勢穩定</dd>
<dt>文件</dt><dd>試壓與沖洗紀錄、清潔度報告、冷卻液基準水樣、流量分配表、感測器測試表、竣工圖（含閥號）</dd>
</dl>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）、Guideline 1.1；ASHRAE TC 9.9 液冷相關公開文件；ASME B31.9（試壓）；ISO 4406（顆粒計數碼）。合格值、偏差範圍與保壓時間依案場規範；24 小時觀察為經驗值。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常監視：趨勢比單點重要</h3>
<dl class="spec">
<dt>供回液溫度 / ΔT</dt><dd>ΔT 變大而熱負載未變 → 流量下降（濾網堵、閥誤關、泵浦效能下降）</dd>
<dt>供液壓差 / 流量</dt><dd>以試車基準比較；同一負載下泵浦轉速逐漸升高代表系統阻力增加</dd>
<dt>過濾器壓差</dt><dd>上升速度突然加快，代表系統有新的顆粒來源（腐蝕、施工後新接機櫃）</dd>
<dt>系統壓力與補液量</dt><dd>補液次數增加是慢漏或排氣閥失效最早的訊號</dd>
<dt>晶片溫度（IT 側）</dt><dd>單一節點偏熱 → 該冷板或分支問題；整排偏熱 → row 或 CDU 問題</dd>
</dl>
</section>

<section><h3>冷卻液取樣與分析</h3>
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
</section>

<section><h3>定期保養</h3>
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
</section>

<section><h3>機櫃上線 / 下線作業程序</h3>
<ol class="flow">
<li><b>作業申請</b>確認迴路、影響範圍、IT 端已停機或允許，準備承漏盤與吸液材</li>
<li><b>下線</b>關分支隔離閥 → 拔快接頭（依廠商程序，接頭朝下、擦拭溢液）→ 蓋防塵蓋</li>
<li><b>上線前檢查</b>新機櫃已依 IT 廠商程序充液或確認可乾接；快接頭清潔、無損傷、O-ring 完整</li>
<li><b>上線</b>連接快接頭（供 / 回確認）→ 緩慢開分支閥 → 排氣（如有排氣點）→ 檢漏</li>
<li><b>確認</b>CDU 壓力與補液量變化、該櫃流量與 ΔT、晶片溫度，記錄在變更紀錄</li>
</ol>
<div class="call warn"><b>新機櫃是汙染來源</b>大量新機櫃上線初期，過濾器壓差與顆粒數常上升。上線期間加密監視過濾器與冷卻液，必要時更換濾芯。</div>
</section>

<section><h3>故障排查表</h3>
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
</section>

<section><h3>洩漏處理</h3>
<ol class="flow">
<li><b>確認位置</b>依漏液感測器分區找出位置，判斷是否接近帶電設備</li>
<li><b>通報與隔離</b>通報 IT 與電氣值班；能隔離的分支先關閥，評估是否需要 IT 降載或停機</li>
<li><b>處理液體</b>以吸液材處理，PG25 依 SDS 處置，不可直接排入雨水系統</li>
<li><b>修復</b>更換接頭、O-ring 或軟管；修復後檢漏並確認濃度與補液</li>
<li><b>記錄與檢討</b>原因、處置時間、補液量，納入趨勢與預防保養</li>
</ol>
<p class="src">出處：ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》與 TC 9.9 液冷相關公開白皮書；ASHRAE/ACCA Standard 180（HVAC 系統檢查與保養）；冷卻液廠商技術資料與 SDS 通則。取樣與保養週期為經驗值，以廠商建議與業主規範為準。</p>
</section>`
});
