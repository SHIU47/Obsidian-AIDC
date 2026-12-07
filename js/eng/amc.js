/* 化學濾網 AMC：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('amc',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>AMC 分類與無塵室製程風險</h3>
<p>氣態分子污染物（AMC）依 ISO 14644-8 與 SEMI F21 分為四類，粒狀濾網（HEPA / ULPA）對氣體分子完全無效，必須依據製程敏感度與污染來源配置化學濾網。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>分類</th><th>典型物質</th><th>主要來源</th><th>製程風險</th></tr></thead>
<tbody>
<tr><td><b>MA（酸性）</b></td><td>HF、HCl、SO₂、NOx、Cl₂</td><td>外氣工業區廢氣、酸洗與濕式蝕刻逸散</td><td>金屬導線腐蝕、光罩霧化（Haze）</td></tr>
<tr><td><b>MB（鹼性）</b></td><td>NH₃、胺類、NMP、TMAH</td><td>外氣、混凝土/建材釋氣、顯影與剝離製程</td><td>中和光阻酸催化劑，造成微影圖案異常</td></tr>
<tr><td><b>MC（凝結性有機物）</b></td><td>高沸點 VOCs、矽氧烷、DOP</td><td>外氣、密封膠條、潤滑油、塗佈溶劑</td><td>鏡片與晶圓表面形成有機膜、附著不良</td></tr>
<tr><td><b>MD（摻雜劑）</b></td><td>B、P、As 化合物（BF₃、PH₃ 等）</td><td>離子佈植、擴散機台逸散或維修</td><td>非預期摻雜改變元件電性</td></tr>
</tbody></table></div>
</section>

<section><h3>設置位置：MAU 與 FFU 的分工</h3>
<p>無塵室 AMC 防護通常採「外氣集中攔截 + 室內末端保護」的雙層架構，不能只靠單一位置承擔全部負荷。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>設置位置</th><th>處理對象</th><th>常見型式</th><th>設計重點</th></tr></thead>
<tbody>
<tr><td><b>MAU 外氣空調箱</b></td><td>外氣帶入的高濃度與突波污染</td><td>V-bank 模組或深床式（Deep Bed）</td><td>迎風面風速較高（常見約 1.5–2.5 m/s <span class="tag">經驗值</span>）；須設於預過濾後，避免粉塵堵死微孔</td></tr>
<tr><td><b>FFU / RCU 循環段</b></td><td>室內人員、建材與機台逸散的微環境污染</td><td>低壓損折疊式或蜂巢複合濾網</td><td>受限於 FFU 風機靜壓裕度，面風速低（常見約 0.35–0.5 m/s <span class="tag">經驗值</span>），壓損須嚴格受控</td></tr>
<tr><td><b>機台局部（EFEM）</b></td><td>極敏感製程（如微影機台）</td><td>專用薄型複合化學濾網</td><td>由機台廠或業主依潔淨等級（如 ISO Class）與機台規範指定</td></tr>
</tbody></table></div>
<div class="call tip"><b>MAU 段位擺放順序</b>化學濾網應設於<b>預過濾網（MERV 8 / 13 以上）之後</b>與<b>濕度穩定區</b>，避免大粒徑粉塵覆蓋吸附孔隙，並防止冷卻盤管後方液滴帶水（carryover）直接打濕濾材。</div>
</section>

<section><h3>選型計算：面風速、EBCT 與壓損</h3>
<p>化學濾網的關鍵設計參數是<b>空床滯留時間（EBCT）</b>與<b>初始 / 終期壓損</b>：</p>
<dl class="spec">
<dt>風量與面風速</dt><dd><code>Q [m³/h] = A<sub>face</sub> [m²] × v [m/s] × 3,600</code>（標準單片 610×610 mm 迎風面積約 0.372 m²）</dd>
<dt>空床滯留時間</dt><dd><code>EBCT [s] = V<sub>media</sub> / Q = L<sub>eff</sub> [m] / v [m/s]</code>；EBCT 越大，單次去除率越高且穿透時間越長</dd>
<dt>壓損與風機耗電</dt><dd><code>P [kW] = Q [m³/s] × ΔP [Pa] / (1,000 × η<sub>fan</sub>)</code>；壓損隨面風速約呈 1.5–1.8 次方增加</dd>
</dl>
<p><b>算例</b>：某 MAU 處理風量 36,000 m³/h（10 m³/s），若化學濾網壓損為 180 Pa、風機全壓效率 65%，則化學濾網造成的額外風機軸功率為 <code>10 × 180 / (1,000 × 0.65) ≈ 2.77 kW</code>（全年 8,760 小時約耗電 24,265 kWh）。若設計時未計入此壓損，MAU 風量將不足。</p>
</section>

<section><h3>濾材種類與溫濕度影響</h3>
<ul>
<li><b>物理吸附（未改質活性碳）</b>：靠凡德瓦力吸附有機物（MC），對小分子極性氣體（NH₃、HF）吸附力極弱；且溫度升高或進氣濃度降低時會發生<b>脫附（desorption）</b>。</li>
<li><b>化學吸附（浸漬改質活性碳 / 氧化鋁）</b>：透過酸/鹼改質劑與目標氣體中和反應，反應不可逆、不易脫附，但藥劑消耗後即失效。</li>
<li><b>離子交換樹脂 / 複合濾材</b>：反應速度快、壓損較低且低釋氣（low outgassing），常用於 FFU 與高階製程段，成本較高。</li>
<li><b>溫濕度限制</b>：相對濕度過高（例如 &gt; 70% RH <span class="tag">經驗值</span>）會使水分子競爭活性碳微孔，降低 VOCs 吸附容量，但部分酸鹼化學反應反而需要適量水氣參與，選型須依原廠溫濕度修正曲線。</li>
</ul>
</section>

<section><h3>規格書重點與上下游界面</h3>
<ul>
<li><b>目標物與濃度條件</b>：明確列出設計進氣濃度（ppbv）、出口要求濃度或單次去除效率（%），以及預期更換壽命（如 12 個月 <span class="tag">依案場</span>）。</li>
<li><b>旁通洩漏率（Bypass Leakage）</b>：框體與濾網間須有完整氣密墊片或刀口密封，防止未處理空氣旁通。</li>
<li><b>自身釋氣（Outgassing）</b>：濾網框體膠條、密封膠本身不可釋放矽氧烷、胺類或有機酸，避免「邊過濾邊污染」。</li>
<li><b>靜壓界面</b>：MAU 與 FFU 風機選型須將化學濾網的<b>終期壓損</b>（而非僅初始壓損）納入機外靜壓計算。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>只寫「裝設化學濾網」，未定目標氣體與濃度</td><td>廠商以最便宜的通用活性碳送審，對 NH₃ / 酸性氣體幾乎無效</td><td>依外氣量測與製程需求，分區定義 MA/MB/MC 目標物、進氣濃度與壽命基準</td></tr>
<tr><td>FFU 未預留化學濾網壓損裕度</td><td>加裝濾網後風速與換氣次數（ACH）掉標</td><td>FFU 選型時把化學濾網壓損＋ULPA 終期壓損合併計入靜壓曲線</td></tr>
<tr><td>MAU 化學濾網裝在檔水板不良的盤管正後方</td><td>水滴帶入使活性碳受潮結塊、壓損暴增並孳生異味</td><td>確保除霧/檔水設計，或將化學濾網設於盤管後且確保充分混風與除濕後段</td></tr>
<tr><td>外氣未設預過濾直接進化學濾網</td><td>微粒堵塞濾材表面孔隙，吸附壽命大幅縮短</td><td>上游配置至少 MERV 13（或同級）袋式/折疊粒狀濾網保護</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 14644-8（Airborne molecular contamination 分級）；SEMI F21（Classification of Airborne Molecular Contaminant Levels in Clean Environments）；IEST-RP-CC008 / CC034（氣相過濾器測試與應用概念）；ASHRAE Handbook—HVAC Applications「Clean Spaces」。面風速與濕度限值為業界經驗值，依原廠型錄與案場規格。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<p>化學濾網送審不可只交一張目錄，必須包含第三方測試報告與材料釋氣證明。</p>
<ul class="chk">
<li>設備與濾材型錄（含框架材質、尺寸、重量、介質填充量、改質成分說明）</li>
<li>第三方性能測試報告（如依 ISO 10121-1 / ASHRAE 145.1 或 145.2 之氣體去除效率與穿透容量報告）<small>測試氣體須涵蓋設計指定之目標物（MA / MB / MC）</small></li>
<li>壓損曲線圖（不同面風速下的初始壓損與建議終期壓損）</li>
<li>壽命估算書（含進氣濃度假設、安全係數與計算過程）</li>
<li>材料自身釋氣測試報告（Outgassing test，確認無硼、磷、矽氧烷、胺類等逸散）</li>
<li>框體與密封結構圖（含固定框材質、壓緊機構、氣密墊片材質）</li>
<li>包裝、儲存條件與有效期限說明</li>
</ul>
</section>

<section><h3>性能報告與壽命計算核對</h3>
<ul class="chk">
<li>測試條件（面風速、溫度、相對濕度）是否與案場設計條件相符，或已提供修正說明<small>常見錯誤：報告以極低風速測試高去除率，但案場高風速運轉</small></li>
<li>穿透終點（Breakthrough endpoint，例如出口濃度達進口 5% 或 10%）定義是否符合規格要求</li>
<li>壽命計算所用之進氣濃度（ppbv）是否涵蓋廠區外氣實測峰值與安全裕度</li>
<li>壓損值是否已納入 MAU / FFU 風機靜壓計算表並交叉比對</li>
<li>確認無使用含矽（silicone）密封膠條或易釋氣黏著劑</li>
</ul>
<div class="call std"><b>標準測試差異</b>ISO 10121-1 與 ASHRAE 145.2 用於評估全尺寸濾網模組在特定挑戰濃度下的去除率與穿透曲線；送審時應要求廠商說明「高濃度加速測試」換算至「案場低濃度（ppbv 級）」的壽命推估模型與保守係數。</div>
</section>

<section><h3>圖面與密封界面審查</h3>
<ul class="chk">
<li>濾網安裝段在 MAU 或風箱內是否有足夠維修通道與抽出空間</li>
<li>濾網上下游是否均預留<b>氣體採樣口（sampling port）</b>與壓差測壓孔<small>採樣管材質應為不鏽鋼或 PTFE 等低吸附材質，不可用一般軟質 PVC</small></li>
<li>固定框體焊接或拼接處是否要求氣密滿焊或打膠密封，防止空氣旁通</li>
<li>MAU 內化學濾網與上下游段位（預過濾、冷卻盤管、風機）之相對位置正確</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>僅附活性碳原料碘值，無整片模組測試報告</td><td>未見全尺寸化學濾網模組依 ISO 10121 或 ASHRAE 145.2 之去除效率與穿透測試報告，請補充送審。</td></tr>
<tr><td>測試氣體未涵蓋設計目標物</td><td>本案微影區主要管制氨氣（MB），送審報告僅提供甲苯測試數據，請補充針對 NH₃ 之改質濾材性能與壽命估算。</td></tr>
<tr><td>未附自身釋氣（Outgassing）證明</td><td>請貴公司補充濾網框體、膠條及黏著劑之 Outgassing 測試報告，確認無矽氧烷或有機酸釋放風險。</td></tr>
<tr><td>圖面未標示上下游氣體採樣口</td><td>請於化學濾網段上下游圖面標註採樣口位置，並說明採樣管線材質（應採用低吸附材質）。</td></tr>
<tr><td>未檢核終期壓損對 FFU 風量影響</td><td>請將本化學濾網壓損納入 FFU 靜壓工作點檢核，確認滿載時仍可維持設計面風速。</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 10121-1 / -2（Gas-phase air cleaning media and devices）；ASHRAE Standard 145.1 / 145.2；業主方送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工安裝順序</h3>
<ol class="flow">
<li><b>框體安裝與氣密檢查</b>安裝化學濾網固定框（holding frame），檢查框體平整度與接縫密封</li>
<li><b>風管清潔與空調箱試吹掃</b>在<b>未裝入正式化學濾網</b>的情況下完成風管吹掃、油漆與溶劑揮發</li>
<li><b>粒狀預過濾安裝</b>裝設上游預過濾網（MERV 13 等級以上），確保進氣粉塵受控</li>
<li><b>化學濾網拆封與裝填</b>確認無塵室已達清潔條件後，於現場依序拆封並裝入化學濾網</li>
<li><b>壓緊與氣密檢核</b>鎖緊壓扣或刀口壓條，確認墊片均勻壓縮無縫隙</li>
<li><b>採樣口與壓差計連接</b>接妥上下游 PTFE / SUS 採樣管與壓差傳送器</li>
</ol>
</section>

<section><h3>進場檢驗與儲存保護</h3>
<ul>
<li><b>原封防潮包裝</b>：化學濾網出廠皆為鋁箔或防潮氣密袋密封包裝。進場後須存放於乾燥室內，<b>嚴禁提早拆封</b>；一旦拆封暴露於空氣中，濾材即開始吸附水氣與環境氣體而消耗壽命。</li>
<li><b>外觀與保存期限</b>：檢查外箱有無破損、壓扁、受潮，核對出廠日期與有效保存期限。</li>
<li><b>顆粒散落檢查</b>：輕晃檢查有無異常大量碳粉或藥劑顆粒漏出（運輸震動破損）。</li>
</ul>
<div class="call hold"><b>拆封裝填前 Hold Point</b>確認機房油漆、EPOXY 地坪、矽利康打膠及風管吹掃均已完成且通風揮發完畢，才可拆封裝入正式化學濾網；否則溶劑氣體會在數天內耗盡濾網壽命。</div>
</section>

<section><h3>框體安裝與氣密防旁通</h3>
<ul>
<li><b>氣流方向</b>：依濾網標籤箭頭方向安裝（部分複合濾網有特定前後段順序，不可裝反）。</li>
<li><b>旁通控制</b>：即使僅有 1–2% 的邊框縫隙旁通，整體系統的 AMC 去除率就會大幅下降。固定框與牆面/箱體接縫須滿打低釋氣密封膠，濾網壓緊機構須逐片確認受力均勻。</li>
<li><b>墊片材質</b>：確認墊片無老化或壓偏，雙片併排處不可留間隙。</li>
</ul>
</section>

<section><h3>採樣管與壓差計安裝</h3>
<ul>
<li>上下游氣體採樣口應設於氣流均勻處，避開死角或剛經過彎頭的亂流區。</li>
<li>採樣管路應選用不鏽鋼或 PTFE（鐵氟龍）等惰性低吸附管材，長度盡量縮短且接頭氣密，避免目標氣體（如 NH₃）吸附在採樣管內壁造成量測失真。</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>裝修與油漆未完成即提早拆封安裝</td><td>濾網吸飽油漆 VOC 與溶劑，尚未正式運轉即失效</td></tr>
<tr><td>固定框接縫未封膠或壓扣未鎖緊</td><td>氣流旁通，出口濃度不降反升，無法通過驗收</td></tr>
<tr><td>上游未裝預過濾即試運轉風機</td><td>施工粉塵附著化學濾網表面，壓損升高且微孔堵塞</td></tr>
<tr><td>濾網方向裝反（多層複合型）</td><td>吸附順序錯亂，特定氣體去除率大幅下降</td></tr>
<tr><td>採樣管使用一般橡膠或軟質 PVC</td><td>樣氣被管壁吸附或污染，現場量測數據嚴重失真</td></tr>
</tbody></table></div>
<p class="src">出處：IEST-RP-CC008（Gas-Phase Adsorber Cells）；無塵室機電施工與潔淨度控管實務。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>依 ISO 10121 / ASHRAE 145.2 抽測或提供同批號效能、壓損與 Outgassing 報告</td><td>原廠 / 第三方實驗室</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>包裝密封性、型號批號、保存期限、外觀無破損</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機檢查</b></td><td>濾網段靜壓差量測、氣流均勻度確認、框體目視與邊框洩漏檢查</td><td>承包商 / TAB，CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>搭配 MAU / FFU 滿風量運轉下之壓差警報、上下游氣體採樣效率驗證</td><td>承包商 + 第三方檢測，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>全廠潔淨室運轉下各分區 AMC 濃度達標（依 ISO 14644-8 等級）</td><td>檢測機構，業主見證</td></tr>
</tbody></table></div>
</section>

<section><h3>出廠測試（L1）與到場檢驗（L2）</h3>
<ul class="chk">
<li>核對每批濾網之出廠檢驗報告（COA）與型號、尺寸、重量是否與送審相符</li>
<li>檢查真空 / 防潮包裝完整無漏氣，指示劑（如有）未變色</li>
<li>確認出廠日期在規格允許之保存期限內</li>
<li>依規格要求執行抽樣送驗（如必要時，於拆封時留存備樣供日後比對）</li>
</ul>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<ul class="chk">
<li>MAU / FFU 風機已單機試車完成，風量可達設計值</li>
<li>潔淨室已達基本清潔狀態，室內所有油漆、膠合劑與清潔溶劑作業已結束</li>
<li>上下游壓差傳送器已校驗並接入 BMS，採樣口已安裝完成</li>
<li>預過濾網（MERV 13 等級以上）已安裝就定位</li>
</ul>
<div class="call hold"><b>啟動效能測試前</b>確認化學濾網已於設計風量下吹掃一段穩定時間（依原廠建議清除包裝微塵），再進行上下游氣體採樣，避免初裝粉塵影響採樣儀器。</div>
</section>

<section><h3>現場性能與洩漏測試步驟（L3–L4）</h3>
<ol class="flow">
<li><b>風量與壓損確認</b>於設計風量下量測化學濾網段前後壓差，與型錄初始壓損比對</li>
<li><b>邊框旁通檢查</b>必要時於進風側釋放示蹤氣體或利用微壓計 / 風速儀掃描邊框接縫，確認無旁通洩漏</li>
<li><b>上下游同步採樣</b>使用衝擊瓶（Impinger）吸收法 + 離子層析（IC）分析酸鹼離子，或 Tenax 吸附管 + GC-MS 分析有機物（MC），亦可搭配線上 IMS 監測儀</li>
<li><b>去除率計算</b>依實測上、下游濃度計算去除效率 <code>η = (C<sub>in</sub> − C<sub>out</sub>) / C<sub>in</sub> × 100%</code></li>
</ol>
<div class="scroll"><table class="stack">
<thead><tr><th>測試項目</th><th>常見採樣與分析方法</th><th>紀錄重點</th></tr></thead>
<tbody>
<tr><td>MA / MB（酸鹼離子）</td><td>去離子水衝擊瓶採樣 + 離子層析儀（IC）或線上 IMS</td><td>採樣流量、時間、環境溫濕度、上下游濃度（ppbv）</td></tr>
<tr><td>MC（VOCs / 矽氧烷）</td><td>吸附管採樣 + 熱脫附 GC-MS</td><td>TVOC 與關鍵特定物質（如矽氧烷）濃度</td></tr>
<tr><td>壓損與風量</td><td>微壓差計、風速矩陣或皮托管</td><td>設計風量下之實測 ΔP（Pa）</td></tr>
</tbody></table></div>
</section>

<section><h3>系統整合測試與驗收標準（L5）</h3>
<ul class="chk">
<li>BMS 可正確讀取化學濾網前後壓差，高壓差警報設定值與測試動作正常</li>
<li>實測壓損未超過風機設計餘裕，MAU / FFU 仍能維持設計風量與壓差梯度</li>
<li>L5 潔淨室背景 AMC 濃度符合業主指定之 ISO 14644-8 等級或製程機台規範</li>
</ul>
<dl class="spec">
<dt>去除效率</dt><dd>達規格書要求（常見新裝化學濾網對目標氣體單次去除率 ≥ 90–95% 以上 <span class="tag">經驗值</span>，依案場與濃度而定）</dd>
<dt>室內背景濃度</dt><dd>依案場 ISO 14644-8 等級（例如微影區對 NH₃ 常要求極低 ppbv 等級，以案場規格為準）</dd>
<dt>竣工文件</dt><dd>濾網批號與安裝位置圖、壓差紀錄、第三方 AMC 採樣分析報告、建議更換週期表</dd>
</dl>
<p class="src">出處：ISO 14644-8（AMC 分級與量測概念）；SEMI F21；IEST-RP-CC008；ASHRAE Guideline 0。去除效率門檻為業界常見經驗值，以案場合約規範為準。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常監測與壽命預測指標</h3>
<p>化學濾網與 HEPA 最大的不同在於：<b>化學濾網吸附飽和時，壓損幾乎不會上升</b>。因此不能用壓差來判斷是否該換濾網，必須靠濃度監測。</p>
<dl class="spec">
<dt>穿透率監測</dt><dd>定期量測上下游濃度，計算去除效率 <code>η = (C<sub>in</sub> − C<sub>out</sub>) / C<sub>in</sub></code>；效率降至更換門檻（常見 50–70% <span class="tag">依案場</span>）即排程更換</dd>
<dt>壓差監測</dt><dd>壓差異常上升代表<b>上游預過濾失效、濾網積塵或受潮結塊</b>，而非吸附飽和</dd>
<dt>線上監測（IMS / CRDS）</dt><dd>關鍵製程區（如微影區）可設線上即時 AMC 監測儀，追蹤外氣突波與出口濃度趨勢</dd>
</dl>
</section>

<section><h3>定期檢查與更換週期管理</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日 / 即時</td><td>BMS 壓差趨勢確認、線上 AMC 監測儀（如有）讀值與警報檢視</td></tr>
<tr><td>每月</td><td>檢查固定框密封膠與壓扣、確認上游預過濾網壓差與清潔度</td></tr>
<tr><td>每季 / 每半年</td><td>上下游氣體採樣分析（IC / GC-MS），繪製去除效率衰減曲線</td></tr>
<tr><td>依衰減曲線（常見 6–18 個月 <span class="tag">經驗值</span>）</td><td>更換化學濾網；高負荷區可採「前段先換、後段遞補」或分批交錯更換</td></tr>
</tbody></table></div>
<p>部分案場亦會從現場拆下單片代表性濾網送回原廠做「殘餘容量測試（residual life test）」，以精準校準下次更換週期。</p>
</section>

<section><h3>故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>剛換新濾網，出口濃度仍偏高</b></td><td>邊框墊片漏氣（旁通）、濾材選錯型號、方向裝反、採樣管污染</td><td>檢查框體壓扣與密封條、核對濾網標籤型號與氣流箭頭、更換乾淨 PTFE 採樣管復測</td></tr>
<tr><td><b>壽命遠短於設計預期</b></td><td>外氣發生未預期高濃度突波、預過濾破損導致積塵、高濕度受潮、室內有未控管釋氣源</td><td>調閱外氣與室內監測歷史、檢查預過濾網完整性、量測段位溫濕度</td></tr>
<tr><td><b>壓損突然大幅上升</b></td><td>冷卻盤管帶水打濕濾網、預過濾破損、濾材受潮膨脹或結塊</td><td>檢查濾網外觀有無水漬與結塊、檢查檔水板與預過濾</td></tr>
<tr><td><b>出口濃度反高於進口濃度</b></td><td>物理吸附濾材遇高溫 / 高濕或進口濃度驟降，發生<b>脫附（desorption）</b></td><td>檢查空調溫濕度是否異常波動、確認是否誤用未改質活性碳處理極性氣體</td></tr>
</tbody></table></div>
<div class="call warn"><b>廢棄濾網處置</b>吸附過酸性、鹼性或毒性摻雜劑（MD）的廢棄化學濾網可能屬有害事業廢棄物，拆卸時人員須配戴適當防護具，並依環保法規分類密封清運，不可混入一般垃圾。</div>
</section>

<section><h3>異常事件與停機處置</h3>
<ul>
<li><b>外氣突波應變</b>：當廠區周邊發生火災煙霧、化學品洩漏或異常異味時，應立即通報中控室，必要時依應變程序<b>調降外氣量或短暫關閉外氣風門</b>，避免 MAU 化學濾網在短時間內被高濃度煙氣瞬間飽和。</li>
<li><b>空調停機保護</b>：MAU 長期停機時，應關閉外氣風門並維持箱體乾燥，防止夜間高濕空氣倒灌使改質濾材潮解。</li>
<li><b>備品儲存</b>：備用化學濾網須維持原廠氣密包裝，置於溫濕度受控倉庫，並落實先進先出（FIFO）管理。</li>
</ul>
<p class="src">出處：IEST-RP-CC008；ASHRAE Handbook—HVAC Applications「Clean Spaces」與「Operation and Maintenance Management」；無塵室 AMC 維運實務。更換門檻與週期為經驗值，依案場規範與測試趨勢調整。</p>
</section>`
});
