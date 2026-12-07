/* RDHx 背門熱交換器：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('rdhx',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>設計條件：先定空氣側負載與露點</h3>
<p>RDHx 選型要同時滿足兩件事：<b>把機櫃排氣拉回室溫附近</b>（能力），以及<b>盤管任何位置都不結露</b>（進水溫度下限）。兩者互相拉扯，進水溫度越高越安全，但能力越小。</p>
<dl class="spec">
<dt>空氣側熱負載</dt><dd>純氣冷櫃 = IT 功率；DLC 混合櫃 = IT 功率 × (1 − 液冷捕捉比例)，捕捉比例用伺服器廠商在案場 TCS 水溫下的資料 <span class="tag">依型錄</span></dd>
<dt>伺服器風量</dt><dd>以 CFM/kW 或伺服器排氣溫升表示；決定排氣溫度與被動門可否推得過盤管 <span class="tag">依型錄</span></dd>
<dt>機房進風溫度</dt><dd>ASHRAE TC 9.9 建議範圍 18–27 °C；業主 BOD 可能另定 <span class="tag">依案場</span></dd>
<dt>機房露點上限</dt><dd>ASHRAE TC 9.9 建議範圍露點上限 15 °C；實際以機房濕度控制的設定與可能的失控情境定</dd>
<dt>盤管進水溫度</dt><dd>≥ 機房最高露點 + 控制餘裕（約 1–2 K）<span class="tag">經驗值</span>；常見設計約 16–20 °C <span class="tag">經驗值</span></dd>
<dt>出風目標</dt><dd>出風溫度 ≤ 機房進風溫度（室溫中性）或規格指定的排熱比例（例如 ≥ 100%）<span class="tag">依案場</span></dd>
</dl>
<p>水側熱量：<code>Q [kW] = 1.163 × V [m³/h] × ΔT [K]</code>。例：每門 30 kW、水 ΔT 5 K → 30 / (1.163 × 5) ≈ 5.2 m³/h。</p>
</section>

<section><h3>被動或主動：用密度與伺服器風量判斷</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>條件</th><th>傾向被動式</th><th>傾向主動式</th></tr></thead>
<tbody>
<tr><td>空氣側負載</td><td>每櫃約 20–30 kW 以下 <span class="tag">經驗值</span></td><td>更高，或要求 100% 以上室溫中性</td></tr>
<tr><td>伺服器風量</td><td>風量充足、風扇餘壓足夠</td><td>風量小、溫升大（高密度 GPU 伺服器）或對背壓敏感的網路設備</td></tr>
<tr><td>電源與維護</td><td>不希望門上有電源與轉動件</td><td>可接受風扇電源、控制器與定期更換風扇</td></tr>
<tr><td>機櫃型式</td><td>標準機櫃、門片可替換</td><td>需確認門的深度與重量對機櫃、地板與走道寬度的影響</td></tr>
</tbody></table></div>
<div class="call warn"><b>被動門能力要用「案場伺服器風量」查表</b>被動門型錄能力通常是在某一風量與排氣溫度下的值。實際伺服器風量較小時，能力與排熱比例都會下降，選型報告要以伺服器廠商提供的風量重算。</div>
</section>

<section><h3>選型計算：從排氣溫度到水量</h3>
<ol class="flow">
<li><b>排氣溫度</b>T<sub>排氣</sub> = T<sub>進風</sub> + Q / (1.21 × V<sub>空氣</sub> [m³/s])。例：30 kW、6,000 m³/h（1.67 m³/s）、進風 24 °C → 排氣約 38.9 °C。</li>
<li><b>入口溫差</b>T<sub>排氣</sub> − T<sub>進水</sub>：進水 18 °C → 約 20.9 K。這是盤管的最大驅動力。</li>
<li><b>需要的效能</b>要讓出風 = 24 °C，門必須帶走 30 kW；空氣側熱容量流率 C<sub>空氣</sub> ≈ 2.02 kW/K，所需 ε ≈ 30 / (2.02 × 20.9) ≈ 0.71（以空氣側為 C<sub>min</sub>）。</li>
<li><b>水量</b>水側 ΔT 取 5 K → 5.2 m³/h；水量越大水側 C 越大，ε 越容易達成，但泵浦與 CDU 容量增加。</li>
<li><b>查型錄性能表</b>以上述進水溫度、水量、風量、排氣溫度查出廠商能力，確認 ≥ 需求並記錄水側壓降與空氣側阻力。</li>
</ol>
<p>本章原理分頁的互動元件可以快速試算 ε 與出風溫度的變化（示意模型）。</p>
</section>

<section><h3>水系統架構與 CDU 界面</h3>
<ul>
<li><b>經 CDU 的二次側迴路</b>最常見：CDU 量測機房溫濕度做露點追蹤，二次側供水溫度 = max(設定值, 露點 + 餘裕)。CDU 一次側接冰水或中溫設施水。</li>
<li><b>CDU 容量</b>：一台 CDU 帶多扇門，容量 = 門數 × 單門負載 × 同時係數（同時係數通常取 1，裕度只在一處加）。CDU 備援（N+1 或 2N）依 Tier 要求。</li>
<li><b>水力平衡</b>：每扇門有流量平衡閥或壓力獨立控制閥；分歧管採同程或以閥平衡，避免末端門水量不足。</li>
<li><b>水質與過濾</b>：門盤管管徑小，二次側要有過濾（網目依原廠）與水質管理；與 <a href="#tcs">TCS</a> 相同，管路清潔度是試車前條件。</li>
<li><b>直接接冰水</b>：只有在冰水供水溫度全年都高於機房最高露點 + 餘裕時才考慮，並要有冰水溫度過低時關閉 RDHx 的連鎖。</li>
</ul>
</section>

<section><h3>機房與機櫃界面</h3>
<ul>
<li><b>機櫃</b>：門片的鉸鏈承重、門的深度對走道淨寬的影響；機櫃須有盲板、側封與頂底封，避免機櫃內旁通。</li>
<li><b>軟管路徑</b>：門開啟時軟管會彎曲與拉伸，要留足長度與彎曲半徑；從地板下或上方進入依配管方式決定。</li>
<li><b>地板載重</b>：滿水的門加上機櫃重量，對高架地板與支撐要檢討。</li>
<li><b>機房空調</b>：RDHx 不處理濕度與外殼得熱，機房仍需少量空調；機房空調的送風溫度與 RDHx 出風溫度要協調，避免互相搶負載。</li>
<li><b>消防</b>：門片與機櫃改變了氣流與煙流路徑，偵煙與氣體滅火設計請相關專業另行審查。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>進水溫度只看平均露點，不看濕度失控情境</td><td>雨季或外氣空調故障時機房露點上升，門上結露滴水</td><td>以最高可能露點加餘裕設定進水溫度下限，並由 CDU 露點追蹤</td></tr>
<tr><td>用型錄最大能力，不管案場伺服器風量</td><td>實際排熱比例不足，機房溫度上升</td><td>以伺服器廠商的風量與排氣溫度重新查表</td></tr>
<tr><td>DLC 殘熱比例用固定值</td><td>TCS 水溫提高後殘熱增加，RDHx 能力不足</td><td>用案場 TCS 水溫下的捕捉比例，並檢討最不利情況</td></tr>
<tr><td>被動門不檢討背壓</td><td>伺服器風扇加速、IT 耗電增加，熱風回流到進風側</td><td>要求伺服器廠商確認可接受的出口阻力，必要時改主動式</td></tr>
<tr><td>沒有每門隔離閥與漏水偵測</td><td>一扇門漏水需整個迴路停機</td><td>每門供回水隔離閥、機櫃底部漏水偵測、CDU 漏水連鎖</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》5th ed.（進風溫度與露點建議範圍）；ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》；ASHRAE Handbook—HVAC Applications「Data Centers and Telecommunication Facilities」。能力、露點餘裕與進水溫度範圍為經驗值，依原廠型錄與案場條件。</p>
</section>
`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<ul class="chk">
<li>型錄：型式（被動 / 主動）、適用機櫃尺寸、門重（含水）、盤管材質、設計壓力、接管尺寸與型式</li>
<li>選型報告：以<b>案場</b>伺服器風量、排氣溫度、進水溫度與水量輸出能力、出風溫度、水側壓降、空氣側阻力<small>型錄首頁的最大能力常是理想條件</small></li>
<li>性能表或曲線：不同進水溫度、水量、風量下的能力</li>
<li>主動門：風扇數量、單顆風量與功率、風扇備援方式、控制邏輯（壓差或溫度）、故障安全模式</li>
<li>漏水防護：軟管與快接頭規格、彎曲半徑、漏水偵測、凝水承接（如有）</li>
<li>控制與監控點表：進出水溫度、出風溫度、風扇狀態、漏水、通訊協定（BACnet / Modbus / SNMP）</li>
<li>電氣資料（主動門）：電源、雙電源切換或備援<small>請電氣專業另行審查</small></li>
<li>配套 CDU 送審（若在本標內）：露點追蹤功能、二次側供水溫度下限設定、容量與備援</li>
<li>出廠測試或型式測試報告、保壓測試報告</li>
</ul>
</section>

<section><h3>選型報告逐項核對</h3>
<ul class="chk">
<li>空氣側負載與設計圖說一致；DLC 混合櫃有寫明液冷捕捉比例與來源</li>
<li>伺服器風量（或 CFM/kW）與排氣溫度採用伺服器廠商資料，不是型錄預設值</li>
<li>進水溫度 ≥ 機房最高露點 + 餘裕，並與 CDU 的露點控制設定一致</li>
<li>出風溫度 ≤ 機房設計進風溫度，或排熱比例符合規格</li>
<li>水量與水側 ΔT 與 CDU 容量、泵浦揚程計算一致；水側壓降回饋到水力計算</li>
<li>被動門：空氣側阻力在伺服器可接受範圍（請伺服器廠商確認）</li>
<li>主動門：單顆風扇故障時的剩餘能力（N+1 或降載值）</li>
<li>設計壓力 ≥ 二次側最高工作壓力（含靜水頭與泵浦關斷揚程）</li>
</ul>
<div class="call std"><b>露點依據</b>ASHRAE TC 9.9 的建議範圍以露點表示濕度上限（15 °C）。審查時以業主 BOD 的濕度範圍換算露點，確認 RDHx 進水溫度與 CDU 的露點追蹤邏輯都涵蓋最不利情況。</div>
</section>

<section><h3>圖面與界面</h3>
<ul class="chk">
<li>機櫃配置圖：每扇門的位置、門開啟方向、開門後走道淨寬</li>
<li>配管圖：主管、分歧管、每門隔離閥、平衡閥、排氣閥與洩水閥位置</li>
<li>軟管從主管到門的路徑（地板下或上方），開關門時不拉扯、不壓迫</li>
<li>漏水偵測線的佈設範圍與警報分區，與 CDU 連鎖動作說明</li>
<li>CDU 與 RDHx 迴路的系統圖：一次側 / 二次側溫度、流量、溫度感測器位置（含機房溫濕度感測器）</li>
<li>主動門電源迴路與控制配線<small>請電氣專業另行審查</small></li>
<li>門與機櫃的結構、地板載重檢討（含水重）</li>
</ul>
</section>

<section><h3>控制邏輯審查</h3>
<ul class="chk">
<li>二次側供水溫度設定 = max(固定設定, 露點 + 餘裕)；露點來源（感測器位置與數量）明確</li>
<li>露點感測器故障時的安全動作（例如供水溫度提到安全上限）</li>
<li>主動門風扇控制依據（門前後壓差、出風溫度）與群組控制</li>
<li>漏水警報時的動作：只關該門、該分區或整台 CDU，需與業主確認</li>
<li>斷電與復電：主動門風扇失電時，被動模式的剩餘能力與伺服器背壓</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>能力用型錄最大值</td><td>請貴公司依伺服器廠商提供之風量及排氣溫度，重新提送案場條件下之選型報告。</td></tr>
<tr><td>未說明露點控制</td><td>未見二次側供水溫度與機房露點之控制說明，請補充露點追蹤邏輯、感測器位置及供水溫度下限設定。</td></tr>
<tr><td>被動門背壓</td><td>請提供本型背門於設計風量下之空氣側阻力，並請伺服器廠商確認不影響設備運轉。</td></tr>
<tr><td>漏水防護不足</td><td>未見每扇背門之隔離閥及機櫃底部漏水偵測，請依設計圖說補充並說明警報連動方式。</td></tr>
<tr><td>主動門故障模式</td><td>請說明單一風扇故障及風扇電源中斷時之剩餘排熱能力，電氣部分請相關專業另行審查。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》5th ed.；ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》；業主方送審審查實務。餘裕與控制做法為經驗值，依案場規範。</p>
</section>
`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
<ol class="flow">
<li><b>機櫃定位</b>機櫃就位、調水平、與相鄰機櫃連接，確認門鉸鏈可承受 RDHx 重量。</li>
<li><b>主管與分歧管</b>二次側主管、分歧管、隔離閥、平衡閥安裝（地板下或上方）。</li>
<li><b>試壓與沖洗（不含門）</b>主管段試壓、沖洗、清潔度檢查，門的軟管先不接或以旁通短管代替。</li>
<li><b>門安裝</b>RDHx 門片安裝、調整門的開關與密合，再接軟管。</li>
<li><b>充水排氣</b>接門後低流量充水、在高點排氣，再整段保壓。</li>
<li><b>電氣與控制</b>主動門電源、控制線、漏水偵測、溫度感測器接線與點位確認。</li>
</ol>
</section>

<section><h3>進場檢查</h3>
<ul>
<li>型號、型式（被動 / 主動）、尺寸與送審核可資料一致；外觀無撞傷，鰭片無倒伏。</li>
<li>盤管保壓狀態（出廠充氮或封口）完好；接管封蓋在。</li>
<li>主動門風扇數量、轉向標示、控制器型號。</li>
<li>軟管與快接頭規格、長度與送審一致。</li>
<li>存放：室內乾燥，不可疊放壓到盤管；冬季若曾試水，要確認已排空（防凍依案場氣候）。</li>
</ul>
</section>

<section><h3>安裝要點</h3>
<ul>
<li><b>門的密合</b>：門與機櫃之間的密封條要完整，否則熱風會從門邊繞過盤管，排熱比例下降。</li>
<li><b>機櫃內部封閉</b>：盲板、側封、線纜孔刷毛封板在門安裝前完成，否則背壓會把熱風推回前方。</li>
<li><b>軟管</b>：開門全程測試軟管不扭轉、不被門夾到、彎曲半徑符合原廠；固定點不可讓重量掛在快接頭上。</li>
<li><b>排氣</b>：盤管頂部排氣閥要可操作；上方配管時主管高點另設排氣。</li>
<li><b>漏水偵測</b>：偵測線沿機櫃底部與分歧管下方佈設，接頭與門正下方都要涵蓋。</li>
</ul>
</section>

<section><h3>試壓、沖洗與清潔</h3>
<div class="call hold"><b>Hold point：門不參與沖洗</b>二次側主管完成沖洗並經清潔度確認（過濾網無雜物、水質符合規格）後，才可接上 RDHx 門。門盤管通道細，焊渣與雜質進入後很難清除，會造成局部堵塞與能力不足。</div>
<ul>
<li>試壓壓力與保壓時間依規格（常見為設計壓力的 1.5 倍）<span class="tag">依案場</span>；門盤管本體的試壓值依原廠，不可超過。</li>
<li>沖洗時以旁通短管代替門，流速達到規格要求並清洗過濾器到無雜物。</li>
<li>充水後依規格加入防蝕劑或使用規定的冷卻液（若為二醇溶液，物性與濃度依規格，不可用水的物性計算）。</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th><th>預防</th></tr></thead>
<tbody>
<tr><td>沖洗時門已接上</td><td>盤管局部堵塞，個別門能力不足</td><td>以旁通短管沖洗，hold point 簽認後再接門</td></tr>
<tr><td>軟管長度不足或路徑不對</td><td>開門時拉扯快接頭，造成滲漏</td><td>開關門全行程測試並記錄</td></tr>
<tr><td>機櫃盲板未裝</td><td>熱風回流到進風側，伺服器進風溫度高</td><td>機櫃封閉列入門安裝前檢查</td></tr>
<tr><td>未排氣</td><td>盤管上段氣鎖，出風溫度上半部偏高</td><td>每門排氣並以出風溫度分佈確認</td></tr>
<tr><td>漏水偵測線範圍不足</td><td>漏水無法即時發現</td><td>依圖面逐段測試偵測線</td></tr>
</tbody></table></div>
<p class="src">出處：原廠安裝操作維護手冊（IOM）通則；ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》（水質與清潔度觀念）；ASHRAE Handbook—HVAC Applications「Data Centers and Telecommunication Facilities」。試壓倍數、過濾網目依案場規範與原廠。</p>
</section>
`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>盤管保壓、主動門風扇與控制器功能；型式性能測試報告</td><td>原廠，業主可要求見證或審報告</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>型號、外觀、鰭片、保壓狀態、文件</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>保壓、排氣、水量平衡、主動門風扇、感測器與漏水偵測</td><td>承包商與原廠，CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>CDU 露點追蹤、警報連鎖、BMS 點位、風扇故障模式</td><td>承包商 + 控制廠商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>假負載（load bank）下的排熱比例、出風溫度、CDU 切換與斷電復電</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
<p>L1–L5 的完整定義見 <a href="#flowcx">工程流程 · Commissioning L1–L5</a>（規劃中章節）。</p>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<ul class="chk">
<li>二次側主管沖洗完成並簽認，過濾器已清潔</li>
<li>每扇門保壓測試合格，紀錄齊全</li>
<li>每扇門已排氣，CDU 側無空氣警報</li>
<li>機櫃盲板、側封與門密封完成</li>
<li>漏水偵測線逐段測試合格，警報可送到 BMS</li>
<li>主動門電源與控制線完成，風扇轉向正確<small>電氣部分請相關專業另行審查</small></li>
<li>機房溫濕度感測器已校正，CDU 可讀到露點</li>
</ul>
</section>

<section><h3>單機試車步驟</h3>
<ol class="flow">
<li><b>水量平衡</b>以平衡閥或流量計把每扇門水量調到設計值，誤差依規格（常見 ±10%）<span class="tag">經驗值</span>。</li>
<li><b>水側壓降</b>量測每門進出口壓差，與選型報告比對，偏高代表堵塞或閥未全開。</li>
<li><b>主動門風扇</b>逐顆確認運轉、轉速回授、故障警報；拔除一顆模擬故障，確認其餘升速。</li>
<li><b>感測器</b>進出水溫度、出風溫度與校正儀器比對。</li>
<li><b>漏水偵測</b>在每個偵測區域滴水測試，確認警報位置正確。</li>
</ol>
</section>

<section><h3>系統功能測試（L4 / L5）</h3>
<ul class="chk">
<li>CDU 露點追蹤：模擬機房露點上升，二次側供水溫度跟著上升且不低於露點 + 餘裕</li>
<li>露點感測器故障時，供水溫度依設計進入安全設定</li>
<li>漏水警報連動（關該門閥、關分區、CDU 停機）依確認的邏輯動作</li>
<li>假負載下每門出風溫度 ≤ 機房進風溫度（或達到規格排熱比例），記錄進出水溫度與水量</li>
<li>出風溫度沿門高度分佈均勻（上中下三點），上段偏高代表氣鎖或水量不足</li>
<li>主動門：風扇電源中斷時的被動模式能力與伺服器進風溫度</li>
<li>CDU 切換（主備）時二次側流量中斷時間與門出風溫度變化</li>
<li>試車期間門表面與機櫃底部無凝水</li>
</ul>
</section>

<section><h3>驗收標準</h3>
<dl class="spec">
<dt>能力</dt><dd>假負載下排熱量（以水側 Q = 1.163 × V × ΔT 計算）≥ 選型報告值，容許誤差依規格</dd>
<dt>出風溫度</dt><dd>≤ 機房設計進風溫度，或依規格之排熱比例 <span class="tag">依案場</span></dd>
<dt>水量</dt><dd>每門在設計值容許範圍內（常見 ±10%）<span class="tag">經驗值</span></dd>
<dt>結露</dt><dd>任何運轉條件下門表面與機櫃內無凝水</dd>
<dt>伺服器進風</dt><dd>在 ASHRAE TC 9.9 建議範圍內或業主 BOD 規定值</dd>
</dl>
<div class="call tip"><b>用水側算能力，而不是空氣側</b>門出風溫度分佈不均，用少數點的空氣溫度算排熱誤差很大；水側流量計 + 進出水溫度的量測較準，空氣溫度作為分佈與室溫中性的確認。</div>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）、Guideline 1.1（HVAC&amp;R Technical Requirements for the Commissioning Process）；ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》5th ed.；原廠試車程序。水量容許誤差為常見值，依規格。</p>
</section>
`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常紀錄與趨勢指標</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>指標</th><th>看什麼</th><th>異常代表</th></tr></thead>
<tbody>
<tr><td><b>露點餘裕</b></td><td>二次側供水溫度 − 機房露點</td><td>持續縮小：機房濕度控制變差或供水設定被調低</td></tr>
<tr><td><b>每門水側 ΔT</b></td><td>出水 − 進水</td><td>ΔT 大但出風高：水量不足；ΔT 小且出風高：盤管髒污或氣鎖</td></tr>
<tr><td><b>出風 − 進風溫差</b></td><td>門出風與機房溫度</td><td>由負轉正：能力不足，殘熱進入機房</td></tr>
<tr><td><b>水側壓降</b></td><td>門或分歧管壓差</td><td>逐漸上升：過濾器或盤管堵塞</td></tr>
<tr><td><b>主動門風扇轉速</b></td><td>同負載下的轉速趨勢</td><td>轉速上升：鰭片髒污、阻力增加</td></tr>
</tbody></table></div>
</section>

<section><h3>定期保養</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每月</td><td>漏水偵測功能測試（抽測）、目視檢查軟管與快接頭有無滲漏或結露痕跡</td></tr>
<tr><td>每季</td><td>二次側過濾器清潔、水質檢測（依規格項目）、主動門風扇運轉與警報測試</td></tr>
<tr><td>每半年</td><td>鰭片檢查與清潔（灰塵、纖維）、感測器比對校正</td></tr>
<tr><td>每年</td><td>軟管老化檢查、快接頭 O 形環檢查、主動門風扇軸承與壽命評估、露點追蹤邏輯實測</td></tr>
</tbody></table></div>
<p>週期為經驗值 <span class="tag">經驗值</span>，依原廠手冊與機房環境調整。</p>
</section>

<section><h3>故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>門上或機櫃底部有水</b></td><td>結露（供水溫度低於露點）、軟管或快接頭滲漏</td><td>先分辨水的來源：比較供水溫度與露點；擦乾後觀察接頭是否滲出</td></tr>
<tr><td><b>出風溫度高於室溫</b></td><td>水量不足、平衡閥被動過、過濾器堵、氣鎖、負載增加</td><td>該門水量與 ΔT、CDU 壓差、門頂排氣</td></tr>
<tr><td><b>出風上半部偏熱</b></td><td>盤管上段氣鎖</td><td>門頂排氣閥排氣</td></tr>
<tr><td><b>伺服器進風溫度升高</b></td><td>背壓造成熱風回流、盲板被拆、門密封損壞</td><td>機櫃盲板、門密封條、前後壓差</td></tr>
<tr><td><b>主動門風扇警報</b></td><td>風扇故障、電源中斷、控制器通訊中斷</td><td>風扇狀態、電源、更換故障風扇（確認可熱抽換）</td></tr>
<tr><td><b>整排門能力同時下降</b></td><td>CDU 供水溫度上升（露點追蹤動作或一次側異常）</td><td>CDU 供水設定、一次側水溫與流量</td></tr>
</tbody></table></div>
</section>

<section><h3>結露事件的處置</h3>
<ol class="flow">
<li><b>先保護設備</b>確認水滴位置，必要時關閉該門供回水隔離閥，通知 IT 端評估。</li>
<li><b>判斷原因</b>比對當時二次側供水溫度與機房露點，確認是露點追蹤失效、感測器偏差或機房濕度失控。</li>
<li><b>恢復運轉</b>修正後將供水溫度先提高，確認無凝水再逐步調回設定。</li>
<li><b>根本對策</b>檢討外氣空調除濕能力、機房門禁與開門時間、感測器數量與位置。</li>
</ol>
</section>

<section><h3>長期停機與改裝</h3>
<ul>
<li>機櫃長期空置時可關閉該門水路，但要保留排氣與防蝕，重新啟用前重新排氣。</li>
<li>更換伺服器型號時要重新確認風量、排氣溫度與背壓接受度；DLC 伺服器導入時重新計算殘熱。</li>
<li>拆門維修時先關隔離閥、洩壓，使用防滴快接頭並準備承接盤。</li>
</ul>
<p class="src">出處：原廠保養手冊通則；ASHRAE TC 9.9《Liquid Cooling Guidelines for Datacom Equipment Centers》；ASHRAE/ACCA Standard 180（Standard Practice for Inspection and Maintenance of Commercial Building HVAC Systems）。週期為經驗值。</p>
</section>
`
});
