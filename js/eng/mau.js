/* MAU 外氣空調箱：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   以無塵室 MAU 為主；資料中心外氣處理（正壓、濕度控制）共用同一套觀念。 */
HV.eng('mau',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>設計條件：外氣設計點與外氣量</h3>
<p>MAU 處理 100% 外氣，冷量與除濕量幾乎全部由<b>外氣狀態</b>決定，所以外氣設計點怎麼選，直接決定盤管、冰水機與再熱的大小。</p>
<dl class="spec">
<dt>夏季冷卻設計點</dt><dd>ASHRAE Handbook—Fundamentals 氣候資料的 0.4% / 1% 乾球與相應平均濕球（MCWB）；這是「最熱」不是「最濕」</dd>
<dt>夏季除濕設計點</dt><dd>同一份資料的除濕設計值（0.4% / 1% 露點與相應含濕量、MCDB）或焓值設計值。<b>MAU 除濕能力應以露點 / 焓值設計點檢核</b>，台灣這類濕熱氣候兩者差異很大</dd>
<dt>冬季設計點</dt><dd>99.6% / 99% 乾球；加濕需求以冬季低含濕量檢核</dd>
<dt>關鍵負載</dt><dd>無塵室與資料中心常改用極值或 n 年回歸期值，並寫清楚採用哪一個 <span class="tag">依案場</span></dd>
<dt>外氣量（無塵室）</dt><dd>製程排氣補風 + 維持正壓所需的洩漏量 + 人員新風，再依業主規範決定台數與備援（N+1 或更高）<span class="tag">依案場</span></dd>
<dt>外氣量（資料中心）</dt><dd>白區正壓、人員新風（ASHRAE 62.1）、電池室或特定空間換氣；量小，但負責全區濕度與防塵</dd>
</dl>
<div class="call warn"><b>只用乾球設計點會低估除濕</b>乾球最高的時刻不一定是含濕量最高的時刻。台灣午後雷陣雨前後、梅雨季，外氣露點常比夏季乾球設計點對應的露點更高，MAU 出口露點守不住，全廠濕度就失控。</div>
</section>

<section><h3>功能段組成與排列</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>功能段</th><th>作用</th><th>選型重點</th></tr></thead>
<tbody>
<tr><td><b>外氣風門 / 防雨百葉</b></td><td>防雨、防蟲、停機隔離</td><td>百葉面風速低以防雨水帶入；電動風門與風機連鎖</td></tr>
<tr><td><b>預濾 / 中效濾網</b></td><td>保護盤管與下游</td><td>依 ISO 16890 等級；以中間阻力選風機</td></tr>
<tr><td><b>預熱盤管</b></td><td>冬季防凍、水洗加濕前加熱</td><td>寒冷地區必要；熱水 + 循環泵或乙二醇</td></tr>
<tr><td><b>預冷 / 一段冷卻盤管</b></td><td>先把外氣冷到中間溫度</td><td>可用較高溫冰水，減少低溫冰水負荷</td></tr>
<tr><td><b>水洗段（空氣洗滌器）</b></td><td>冬季絕熱加濕、去除水溶性 AMC（NH₃、SO₂ 等）</td><td>飽和效率、液氣比、水質（純水 / 回收水）、除霧器</td></tr>
<tr><td><b>主冷 / 二段除濕盤管</b></td><td>把出口露點壓到設定值</td><td>低溫冰水、BF 小、面風速不超過帶水限制、擋水板</td></tr>
<tr><td><b>再熱盤管</b></td><td>露點控制後回升溫度</td><td>熱源優先用熱回收（冷卻水、熱泵、熱管）</td></tr>
<tr><td><b>加濕器</b>（不用水洗時）</td><td>冬季加濕</td><td>蒸汽 / 濕膜 / 高壓噴霧，見下節</td></tr>
<tr><td><b>送風機</b></td><td>克服箱內與風管阻力</td><td>直驅風機牆、VFD、FEI，見下節</td></tr>
<tr><td><b>化學濾網</b></td><td>去除酸性氣體、O₃、有機物</td><td>依 AMC 目標與外氣品質；ISO 10121 測試方法</td></tr>
<tr><td><b>高效濾網（HEPA）</b></td><td>保護無塵室與下游 FFU</td><td>EN 1822 / ISO 29463 等級</td></tr>
<tr><td><b>消音段、出口風門</b></td><td>降噪、並聯機組隔離</td><td>氣密防倒灌</td></tr>
</tbody></table></div>
<p>排列順序依業主規範與氣候而異（水洗段在一段或二段冷卻之間、HEPA 在 MAU 內或風管末端都有）。送審時要把各段順序與線圖狀態點對起來看，見 <a href="#mau">原理分頁</a> 的剖面圖。</p>
</section>

<section><h3>露點控制、冰水分段與再熱熱源</h3>
<ul>
<li><b>控制點</b>：除濕盤管出口溫度（擋水板後）即出口露點，由低溫冰水閥控制；送風溫度由再熱閥控制。兩個迴路分開，見 <a href="#mau">原理</a>。</li>
<li><b>兩段冷卻</b>：一段用中溫冰水把外氣冷到中間溫度（顯熱為主），二段用低溫冰水除濕。中溫冰水機效率高，可明顯降低冷源耗電；冰水溫度分組見 <a href="#chiller/design">冰水機</a>。</li>
<li><b>出口露點設定</b>：由室內溫濕度設定反推（例如室內 22 °C / 45% → 露點約 9.5 °C），再扣除無塵室內的濕源，MAU 送風露點略低於室內露點 <span class="tag">依案場</span>。</li>
<li><b>再熱熱源</b>：冰水機冷卻水回水、熱回收冰水機、熱泵、熱管（heat pipe）都可行；電熱與鍋爐蒸汽是「冷完再燒」，運轉成本最高。</li>
<li><b>冬季</b>：預熱 + 加濕控制出口露點，<b>預熱與冷卻閥不可同時開</b>（互相抵消）。</li>
</ul>
</section>

<section><h3>風機選型：風機牆、靜壓與 FEI</h3>
<ul>
<li><b>型式</b>：大型 MAU 多用直驅插入式風機（plenum fan）或多台並聯的風機牆（fan array），以 VFD 控制；風機牆單台故障時其餘可提高轉速補償，等於內建部分備援。</li>
<li><b>靜壓組成</b>：箱內各段（濾網以<b>中間阻力或終阻力</b>計，依規格）+ 盤管濕工況壓降 + 水洗段 / 除霧器 + 化學濾網 + HEPA + 消音段 + 機外風管。濾網阻力的取法要寫清楚，不可在濾網終阻力之外再加一次靜壓裕度。</li>
<li><b>效率</b>：ASHRAE 90.1 以 <b>FEI</b>（Fan Energy Index，依 AMCA 208）規範風機效率：在最高設計風量點 FEI ≥ 1.00，符合變風量規定的風機 ≥ 0.95（適用馬力範圍與例外依版本）。FEI 以「選定運轉點」評估，比只看最高效率點更有意義。</li>
<li><b>功率算例</b>：風量 20 m³/s、全靜壓 1,500 Pa、風機系統效率 0.65 → 軸功 ≈ 20 × 1,500 / 0.65 ≈ <b>46 kW</b>。濾網從初阻力到終阻力的變化會直接反映在這裡。</li>
<li><b>振動與平衡</b>：平衡等級與振動限值依 AMCA 204 / ISO 14694 及規格。</li>
</ul>
</section>

<section><h3>濾網分級全解析：MERV、ISO 16890、EN 779 與 HEPA 對照</h3>
<p>工程現場常把 <b>MERV</b>（Minimum Efficiency Reporting Value，美規 ASHRAE 52.2 最小效率報告值）口誤念成「MARV」。審查 MAU 送審型錄時，常同時遇到<b>美規 MERV</b>、<b>歐規舊制 EN 779（G4/F8）</b>、<b>國際新制 ISO 16890（ePM）</b>與<b>高效濾網 EN 1822（HEPA/ULPA）</b>四套系統，業主必須會互相對照：</p>
<ul>
<li><b>ASHRAE 52.2（MERV 1–16）</b>：分別測三個粒徑區間（E1: 0.3–1 μm、E2: 1–3 μm、E3: 3–10 μm）的過濾效率，依各區間最低達標值分 1–16 級；數字越大，阻擋細微粒子能力越強。</li>
<li><b>EN 779（G / M / F 級）</b>：舊歐規分 G1–G4（粗效）、M5–M6（中效）、F7–F9（高中效）；<b>已正式被 ISO 16890 取代</b>，但台灣工程界習慣口語仍常稱「G4＋F8」。</li>
<li><b>ISO 16890（Coarse / ePM10 / ePM2.5 / ePM1）</b>：改以粒徑分類並標示實際去除百分比（例：<code>ISO ePM1 80%</code> 代表對 ≤ 1 μm 微粒至少可濾除 80%），最直觀反映實際阻塵能力。</li>
<li><b>EN 1822 / ISO 29463（EPA / HEPA / ULPA）</b>：針對更微小的 <b>MPPS（最易穿透粒徑，約 0.1–0.2 μm）</b>測試，屬於絕對過濾等級，不可用 MERV 15/16 混充取代。</li>
</ul>

<div class="scroll"><table class="stack">
<thead><tr><th>MAU 常見位置</th><th>美規 ASHRAE 52.2</th><th>舊歐規 EN 779</th><th>新制 ISO 16890</th><th>高效 EN 1822</th><th>主要任務與常見初／終壓損 <span class="tag">經驗值</span></th></tr></thead>
<tbody>
<tr><td><b>第一段：預濾（初效）</b></td><td><b>MERV 7–8</b></td><td><b>G4</b></td><td>ISO Coarse 60–75%</td><td>—</td><td>擋昆蟲、棉絮、粗砂塵，保護盤管與中效；板式／折疊式（初壓損 ~50–80 Pa，建議終壓損 150–250 Pa）</td></tr>
<tr><td><b>進階預濾 / 初中效</b></td><td><b>MERV 10–11</b></td><td><b>M5–M6</b></td><td>ePM10 50–70%</td><td>—</td><td>過濾較大粉塵與花粉；較少單獨用於無塵室，常用於一般廠房空調箱</td></tr>
<tr><td><b>第二段：中效（資料中心主力）</b></td><td><b>MERV 13</b></td><td><b>F7</b></td><td>ePM1 50–65%<br>ePM2.5 65–80%</td><td>—</td><td>資料中心機房外氣常見最低門檻，可阻擋大部分 PM2.5 與細塵（初壓損 ~70–110 Pa，終壓損 250–400 Pa）</td></tr>
<tr><td><b>第二段：中效（無塵室主力）</b></td><td><b>MERV 14</b></td><td><b>F8</b></td><td>ePM1 70–85%</td><td>—</td><td>無塵室 MAU 最標準中效配置，保護後段化學濾網與 HEPA；常用袋式或 V-Bank（初壓損 ~90–130 Pa，終壓損 250–450 Pa）</td></tr>
<tr><td><b>準高效前級</b></td><td><b>MERV 15–16</b></td><td><b>F9</b></td><td>ePM1 85–95%</td><td>—</td><td>重污染區或高階潔淨需求使用，極大延長後段 HEPA 壽命（初壓損 ~110–150 Pa，終壓損 300–450 Pa）</td></tr>
<tr><td><b>第三段：氣相過濾（AMC）</b></td><td>—</td><td>—</td><td>—</td><td>ISO 10121</td><td>去除酸鹼氣體、O₃、有機物 VOC（活性碳/離子交換），<b>本身壓損隨風速決定且不會隨飽和上升</b>，見 <a href="#amc">化學濾網 AMC</a></td></tr>
<tr><td><b>第四段：高效（MAU 末端）</b></td><td>—</td><td>—</td><td>—</td><td><b>E11–E12 / H13–H14</b></td><td>MAU 出風常見 <b>H13（≥ 99.95% MPPS）</b>或 <b>H14（≥ 99.995%）</b>，必須逐片密封與現場掃描測漏（初壓損 ~150–250 Pa，終壓損 450–600 Pa）</td></tr>
</tbody></table></div>

<div class="call tip"><b>業主實務把關：不能跳級，且注意「型式」與「旁通」</b>
<ul style="margin:6px 0 0;padding-left:18px">
<li><b>逐級保護</b>：嚴禁省去 G4（MERV 8）直接用 F8 或 HEPA，否則貴濾網數週內即被粗塵堵死。</li>
<li><b>袋式 vs V-Bank（V 型密摺）</b>：傳統長袋式風壓高時易垂袋磨損或被吸破；大風量高靜壓 MAU 建議指定 <b>V-Bank 剛性濾網</b>（迎風面積大、初壓損低、壽命長）。</li>
<li><b>H13 與 MERV 16 不可混為一談</b>：EN 1822 要求出廠逐片掃描檢漏與無旁通結構，MERV 僅為送檢樣品平均測試，無法保證單片零洩漏。</li>
</ul></div>
</section>

<section><h3>加濕器選型與比較</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>加濕型式</th><th>線圖過程</th><th>優點</th><th>注意</th></tr></thead>
<tbody>
<tr><td><b>水洗 / 空氣洗滌器</b></td><td>等焓（絕熱）</td><td>加濕同時去除水溶性 AMC</td><td>預熱量大；水質、排放、菌類管理；除霧器防帶水</td></tr>
<tr><td><b>濕膜（wetted media）</b></td><td>等焓</td><td>簡單、耗電低</td><td>需純水或水質管理避免結垢；壓降</td></tr>
<tr><td><b>高壓噴霧</b></td><td>等焓</td><td>耗電低、可調</td><td>必須純水 / RO 水，否則白粉；吸收距離不足會打濕下游</td></tr>
<tr><td><b>蒸汽（電熱式 / 熱交換式潔淨蒸汽）</b></td><td>近乎等溫</td><td>衛生、控制精準</td><td>蒸汽本身是熱量，耗能高；電極式不可用純水（需導電度）</td></tr>
</tbody></table></div>
<p style="margin-top:10px">化學濾網選用細節見 <a href="#amc">化學濾網 AMC</a>；無塵室末端過濾與掃描驗證見 <a href="#ffu">FFU 與 HEPA / ULPA</a>。</p>
</section>

<section><h3>箱體性能：強度、洩漏與熱橋</h3>
<p>MAU 箱體同時承受高靜壓與很大的內外溫差（低露點冷空氣 vs 濕熱外氣），箱體洩漏與熱橋直接影響風量、能耗與外殼結露。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>EN 1886 項目</th><th>分級</th><th>說明（2007 版分級）</th></tr></thead>
<tbody>
<tr><td><b>箱體強度</b></td><td>D1–D3</td><td>試驗壓力下面板相對撓度，D1 最佳</td></tr>
<tr><td><b>箱體洩漏</b></td><td>L1–L3</td><td>−400 Pa 下 L1 ≤ 0.15、L2 ≤ 0.44、L3 ≤ 1.32 L/(s·m²)</td></tr>
<tr><td><b>濾網旁通洩漏</b></td><td>依濾網等級</td><td>濾網框密封；高效濾網段要求更嚴</td></tr>
<tr><td><b>熱傳透率</b></td><td>T1–T5</td><td>例：T2 為 0.5–1.0 W/(m²·K)</td></tr>
<tr><td><b>熱橋因數</b></td><td>TB1–TB5</td><td>例：TB2 為 0.60–0.75；數值越高熱橋越少，越不易外殼結露</td></tr>
</tbody></table></div>
<p>美規對應 AHRI 1350（空調箱箱體機械性能額定）。EN 1886 已於 2025 年改版，熱傳等級命名有調整，引用時以採用版本為準 <span class="tag est">⚠ 推測</span>（依標準目錄資訊，未查閱 2025 版全文）。規格要寫明是<b>型式試驗（model box）</b>還是<b>現場實機測試</b>。</p>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>以夏季乾球設計點選除濕盤管</td><td>濕季出口露點守不住</td><td>以露點 / 焓值設計點檢核除濕能力</td></tr>
<tr><td>除濕盤管面風速過高、無擋水板</td><td>帶水到再熱盤管與濾網，濾網受潮、長菌</td><td>面風速限制 + 擋水板，壓降計入風機</td></tr>
<tr><td>再熱用電熱</td><td>運轉成本極高</td><td>熱回收、熱管或熱泵</td></tr>
<tr><td>濾網阻力取初阻力選風機</td><td>濾網髒時風量不足、正壓不足</td><td>以規格指定的中間 / 終阻力選型，VFD 保留轉速餘裕</td></tr>
<tr><td>電極式蒸汽加濕器配純水</td><td>無法產生蒸汽</td><td>純水用電熱式或熱交換式潔淨蒸汽</td></tr>
<tr><td>寒冷地區水洗段前無預熱與防凍</td><td>盤管凍裂、水洗段結冰</td><td>預熱盤管 + 低溫連鎖 + 閥失效全開</td></tr>
<tr><td>外氣口位於排氣口或冷卻水塔下風處</td><td>吸入排氣、AMC 與水霧</td><td>外氣口與排氣口保持距離，必要時做氣流模擬</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Climatic Design Information」；ASHRAE Standard 62.1、Standard 90.1（FEI）；AMCA 208（FEI 計算）、AMCA 204；ISO 16890、EN 1822 / ISO 29463、ISO 10121；EN 1886（2007 版分級）、AHRI 1350；ASHRAE Handbook—HVAC Systems and Equipment「Humidifiers」「Air-Handling Units」。風機效率算例為示意，箱體分級依採用版本。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<ul class="chk">
<li>MAU 總圖與各功能段剖面：段落順序、尺寸、重量、檢修門、分段運輸方式</li>
<li><b>各段空氣狀態表</b>：每一段進出口的乾球、濕球 / 露點、含濕量、焓值（夏季、冬季、過渡季）</li>
<li>各盤管選型報告（預熱、一段冷卻、二段除濕、再熱），以案場條件輸出</li>
<li>風機性能曲線（標示運轉點、濾網初 / 終阻力兩個點）、FEI、馬達效率等級、VFD</li>
<li>靜壓計算表：各段壓降逐項列出</li>
<li>濾網資料：等級（ISO 16890 / EN 1822）、初阻力、建議終阻力、濾材、框架與密封</li>
<li>化學濾網：濾材種類、目標氣體、設計去除效率、預估壽命</li>
<li>加濕器 / 水洗段：型式、飽和效率或加濕量、水質需求、補排水、泵浦</li>
<li>箱體性能：EN 1886 或 AHRI 1350 等級與試驗報告（型式試驗或實機）</li>
<li>噪音資料：出口與箱體輻射聲功率</li>
<li>控制說明與點表；電氣資料<small>電氣部分請相關專業另行審查</small></li>
<li>出廠測試計畫、耐震計算、吊裝與現場組立程序</li>
</ul>
</section>

<section><h3>各段狀態與盤管核對</h3>
<ul class="chk">
<li>外氣設計點與設計圖說一致；除濕以露點 / 焓值設計點檢核</li>
<li>出口露點、送風溫度符合設計；各段狀態點連成的過程在線圖上合理（冷卻除濕指向 ADP、再熱水平）</li>
<li>各盤管冷熱量與狀態表的焓差一致（Q = m × Δh 自行驗算）</li>
<li>冰水分段（中溫 / 低溫）與水溫和冷源設計一致</li>
<li>除濕盤管面風速、擋水板、凝水盤材質與坡度</li>
<li>再熱量與熱源（熱回收量是否足夠，備用熱源）</li>
<li>冬季：預熱量、加濕量、水洗段飽和效率可達性</li>
</ul>
</section>

<section><h3>風機、濾網與箱體核對</h3>
<ul class="chk">
<li>風機運轉點在曲線穩定區，濾網終阻力時仍可達設計風量</li>
<li>FEI 符合能效法規或規格要求；風機牆的備援方式（單台故障時能否維持風量）</li>
<li>靜壓計算未重複加裕度（濾網終阻力 + 另外加 % 裕度要說明）</li>
<li>濾網等級對應規格（舊規格 EN 779 等級要換算為 ISO 16890）</li>
<li>HEPA 框架密封方式與現場測漏可行性</li>
<li>箱體洩漏、強度、熱橋等級符合規格；外殼結露檢核（外氣露點 vs 箱內最低溫度）</li>
<li>無塵室：內部材質、密封材、塗料不逸氣、不含矽等依業主規範</li>
</ul>
</section>

<section><h3>圖面與界面</h3>
<ul class="chk">
<li>機房配置：檢修空間（盤管抽換、濾網更換、風機吊出）、吊裝路徑</li>
<li>外氣口位置與排氣口、冷卻水塔的距離</li>
<li>冰水 / 熱水接管、控制閥、平衡閥位置；凝水排水各段獨立存水彎</li>
<li>水洗段 / 加濕器：補水（純水）、排放、溢流、地排</li>
<li>並聯 MAU 出口風門、共同風管與壓力控制感測器位置</li>
<li>各段壓差計、出口露點與溫度感測器位置</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>只附夏季狀態表</td><td>未見冬季及過渡季之各段空氣狀態，請補充並說明各季節之控制模式。</td></tr>
<tr><td>除濕能力以乾球設計點計算</td><td>請貴公司以設計圖說之除濕設計點（露點）檢核二段盤管能力，並提出出口露點之計算。</td></tr>
<tr><td>風機曲線僅標初阻力運轉點</td><td>請於風機曲線同時標示濾網終阻力時之運轉點，並確認可達設計風量。</td></tr>
<tr><td>箱體洩漏等級無試驗依據</td><td>請提供箱體洩漏及熱橋等級之試驗報告，並說明為型式試驗或實機試驗。</td></tr>
<tr><td>濾網等級標示為舊制</td><td>濾網等級請依規格之 ISO 16890 / EN 1822 標示，並提供試驗報告。</td></tr>
<tr><td>控制盤電氣資料</td><td>VFD 及控制盤電氣部分請相關專業另行審查。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Climatic Design Information」；ASHRAE Standard 90.1、AMCA 208；ISO 16890、EN 1822 / ISO 29463、ISO 10121；EN 1886、AHRI 1350；業主方送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
<ol class="flow">
<li><b>基礎與機房準備</b>基礎（或鋼構平台）水平、排水地漏、吊裝開口與路徑</li>
<li><b>分段進場與檢查</b>各段外觀、內部材質、盤管鰭片、風機、標示與文件</li>
<li><b>吊裝就位</b>依段落順序吊裝，或現場組立框架與面板</li>
<li><b>段間接合與密封</b>段間螺栓、墊片、密封膠；箱體氣密測試</li>
<li><b>配管</b>盤管、水洗段 / 加濕器、凝水排水與存水彎</li>
<li><b>電氣與控制</b>風機、VFD、閥、感測器（電氣部分請相關專業另行審查）</li>
<li><b>清潔</b>箱內清潔，最後才裝高效 / 化學濾網</li>
<li><b>試車前檢查</b>交給單機試車（見「測試試車」）</li>
</ol>
</section>

<section><h3>進場、吊裝與現場組立</h3>
<ul>
<li>大型 MAU 常分段運輸或拆成框架 + 面板現場組立。組立品質直接決定箱體洩漏，不能比照一般鈑金施工。</li>
<li>吊裝只用原廠吊耳或吊架；風機段、水洗段重量集中，要確認吊點與吊具。</li>
<li>基礎水平要符合原廠要求，否則段間接合錯位、檢修門關不密、凝水盤坡度相反。</li>
<li>各段就位後確認凝水盤與排水口高度，基礎高度要足夠做存水彎。</li>
</ul>
<div class="call hold"><b>吊裝前</b>吊裝計畫（吊車能力、作業半徑、吊點、警戒範圍）核可；樓板或平台載重確認。</div>
</section>

<section><h3>段間接合與箱體密封</h3>
<ul>
<li>段間墊片連續、轉角不斷開；螺栓依原廠扭力鎖固。</li>
<li>穿箱管線、電線管都要用專用套管與密封，不可只用發泡填縫。</li>
<li>無塵室用 MAU：密封材、膠帶、塗料要依業主規範（低逸氣、不含矽等），不可現場自行替換。</li>
<li>檢修門鉸鏈與門鎖調整到墊片均勻壓縮；負壓段門向外開時要特別注意吸力造成的漏氣。</li>
</ul>
<div class="call hold"><b>組立完成、保溫與裝修前</b>箱體氣密測試：封閉進出口，以測試風機加壓 / 減壓至規格壓力，量測洩漏量並換算為單位面積洩漏率，與規格等級比較。不合格先以煙霧或手持偵漏找漏點補強後重測。</div>
</section>

<section><h3>配管與凝水排水</h3>
<ul>
<li>盤管配管要點同 <a href="#coil/build">盤管施工</a>：逆流、獨立支撐、高點排氣、可拆段。</li>
<li>MAU 風機在下游時，前段盤管全部在<b>負壓</b>，各凝水盤存水彎水封要大於該段最大負壓（含濾網終阻力），各段獨立、間接排水。</li>
<li>水洗段：水槽溢流、排放、補水（純水）配管；循環泵入口過濾；除霧器方向正確。</li>
<li>蒸汽加濕：蒸汽分配管坡度與凝水排放、吸收距離內不可有障礙物（濾網、盤管）。</li>
</ul>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 215" style="width:100%;min-width:520px;height:auto" role="img" aria-label="MAU 負壓段存水彎水封高度與獨立排水對比圖">
  <rect x="8" y="10" width="352" height="195" rx="10" fill="none" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="22" y="34" font-size="13" font-weight="700" fill="var(--ok)">✓ 正確：負壓段水封高度計算與間接排水</text>
  <rect x="30" y="54" width="120" height="54" rx="5" fill="var(--hover)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="90" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">MAU 負壓段</text>
  <text x="90" y="96" text-anchor="middle" font-size="10.5" fill="var(--mute)">例：−600 Pa (61 mmAq)</text>
  <!-- U型存水彎 -->
  <path d="M84 108 L84 166 Q84 176 96 176 L124 176 Q136 176 136 166 L136 144 L176 144 L176 164" fill="none" stroke="var(--cold)" stroke-width="5"/>
  <rect x="162" y="166" width="28" height="18" fill="none" stroke="var(--mute)" stroke-width="1.8"/><text x="176" y="196" text-anchor="middle" font-size="10" fill="var(--mute)">間接排水漏斗</text>
  <line x1="68" y1="144" x2="68" y2="176" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="210" y="128" font-size="10.5" font-weight="700" fill="var(--ok)">H₁ ≥ P_neg(mm) + 25 mm</text>
  <text x="210" y="144" font-size="10" fill="var(--mute)">(本例 ≥ 86 mm，試車先注水)</text>
  <text x="210" y="162" font-size="10" fill="var(--ink)">H₂ ≥ H₁ / 2（防運轉吸破水封）</text>

  <rect x="380" y="10" width="352" height="195" rx="10" fill="none" stroke="var(--bad)" stroke-width="1.8"/>
  <text x="394" y="34" font-size="13" font-weight="700" fill="var(--bad)">✕ 錯誤：水封太淺，或不同壓段共用存水彎</text>
  <rect x="404" y="54" width="110" height="48" rx="5" fill="var(--hover)" stroke="var(--ink)" stroke-width="1.6"/>
  <text x="459" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">冷卻段 (−600 Pa)</text>
  <rect x="554" y="54" width="110" height="48" rx="5" fill="var(--hover)" stroke="var(--ink)" stroke-width="1.6"/>
  <text x="609" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">正壓段 (+400 Pa)</text>
  <!-- 錯誤共用一條管 -->
  <path d="M459 102 L459 136 L609 136 L609 102 M534 136 L534 166" fill="none" stroke="var(--bad)" stroke-width="4"/>
  <text x="534" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bad)">← 空氣串流倒吸！</text>
  <text x="556" y="186" text-anchor="middle" font-size="11" fill="var(--bad)">共用排水管導致水被吸回盤內積水淹溢、污染無塵室</text>
</svg></div></div>
</section>

<section><h3>清潔與濾網安裝時機</h3>
<ul class="chk">
<li>箱內清除施工粉塵、螺絲、保溫碎屑；不鏽鋼面清潔不留指紋油污（無塵室）</li>
<li>試車初期只裝預濾 / 中效（或臨時濾網），保護盤管</li>
<li>風管與箱體清潔完成、系統運轉一段時間後，才安裝化學濾網與 HEPA</li>
<li>HEPA 安裝後進行框架與濾材測漏（見「測試試車」）</li>
<li>濾網安裝方向、密封墊、壓條確認</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>段間墊片不連續、穿箱開口未密封</td><td>箱體洩漏，負壓段吸入未處理空氣、正壓段漏失風量</td></tr>
<tr><td>凝水存水彎太淺或共用</td><td>凝水盤溢流、箱底積水</td></tr>
<tr><td>過早安裝 HEPA / 化學濾網</td><td>施工粉塵堵塞、化學濾材提早耗盡</td></tr>
<tr><td>基礎不平</td><td>檢修門關不密、凝水盤坡度反向</td></tr>
<tr><td>現場替換密封材或塗料</td><td>無塵室逸氣污染</td></tr>
<tr><td>熱橋處未處理（框架外露）</td><td>外殼結露滴水</td></tr>
</tbody></table></div>
<p class="src">出處：EN 1886（箱體洩漏試驗方法與分級）、AHRI 1350；ASHRAE Standard 62.1（凝水盤）；ISO 14644-4（無塵室設計、施工與啟用）；原廠空調箱 IOM 通則。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>風機性能與振動、盤管試壓、箱體洩漏 / 變形（抽測）、控制盤功能</td><td>原廠，業主 / CxA 見證</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>分段外觀、材質、組立品質、文件</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>風機、VFD、閥、加濕器 / 水洗泵、濾網壓差</td><td>原廠、承包商</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>露點與溫度控制、季節切換、防凍、並聯台數控制、TAB</td><td>控制廠商、TAB、CxA</td></tr>
<tr><td><b>L5 整合測試</b></td><td>MAU 故障切換、停電復電、無塵室正壓與溫濕度</td><td>CxA 主持，業主見證</td></tr>
</tbody></table></div>
</section>

<section><h3>出廠測試（FAT）</h3>
<ul class="chk">
<li>測試程序書事先送審：測試項目、儀器與校正證明、判定標準</li>
<li>風機：不同轉速（VFD 頻率）下的風量、靜壓、功率、轉速、振動、噪音</li>
<li>盤管：試壓與測漏紀錄</li>
<li>箱體：洩漏與面板變形（依規格抽測），洩壓裝置動作（如有）</li>
<li>控制盤：I/O 點、VFD 參數、保護功能</li>
<li>水洗段 / 加濕器：泵浦、噴嘴、補排水功能（可出廠者）</li>
</ul>
</section>

<section><h3>試車前條件</h3>
<ul class="chk">
<li>箱體氣密測試合格、箱內清潔完成、檢修門關閉</li>
<li>冰水、熱水系統可供水，盤管已排氣、水量初調</li>
<li>凝水存水彎灌水、排水通暢</li>
<li>預濾 / 中效濾網就位並記錄初阻力；各段壓差計歸零校正</li>
<li>感測器（出口露點、溫度、風管壓力）校正證明</li>
<li>外氣風門、出口風門、防火風門開啟並確認連鎖</li>
<li>水洗段 / 加濕器水質（導電度）符合要求、水槽清潔</li>
<li>風機轉向、皮帶或聯軸器（如有）、避震器限位已確認</li>
</ul>
</section>

<section><h3>單機試車與 TAB</h3>
<ol class="flow">
<li><b>風機</b>點動確認轉向；逐步升頻，記錄頻率、電流、振動、異音；風機牆逐台確認</li>
<li><b>風量量測</b>以風管皮托管橫移或箱內盤管下游多點風速平均 × 面積；與風機曲線比對</li>
<li><b>濾網阻力</b>記錄各段初阻力，作為日後更換基準</li>
<li><b>盤管與閥</b>控制閥行程、水量平衡、出風溫度反應</li>
<li><b>加濕</b>水洗泵、噴嘴噴灑型態、補排水；或蒸汽加濕器產量與吸收距離（下游無濕點）</li>
<li><b>模擬終阻力</b>以風門或遮擋模擬濾網終阻力，確認 VFD 可維持設計風量</li>
</ol>
<p>TAB 依 ASHRAE Standard 111 或 NEBB / AABC 程序；風量容許偏差依規格（無塵室 MAU 常要求只能多不能少）<span class="tag">依案場</span>。詳見 <a href="#flowtab">TAB</a>。</p>
</section>

<section><h3>系統功能與控制邏輯測試</h3>
<ul class="chk">
<li>夏季：出口露點設定變更 → 除濕盤管閥反應，穩態偏差與穩定時間；再熱閥控制送風溫度</li>
<li>冬季：預熱 + 加濕控制出口露點；預熱與冷卻閥不同時開</li>
<li>季節 / 模式切換條件與遲滯，切換時露點無大幅擾動</li>
<li>風管壓力控制：多台 MAU 並聯時，以 VFD 維持主風管壓力，加卸台數平順</li>
<li>單台 MAU 或單台風機故障：備援啟動、出口風門動作、主風管壓力恢復時間</li>
<li>防凍：低溫開關動作 → 停風機 / 關外氣風門 / 熱水閥全開、警報</li>
<li>水洗段：導電度高自動排放、低液位補水、泵浦故障切換與連鎖</li>
<li>濾網壓差高警報、各段壓差點位上傳</li>
<li>停電復電：自動重啟順序、控制器記憶設定值</li>
<li>BMS / FMCS 點位逐點測試<small>弱電部分請相關專業另行審查</small></li>
</ul>
</section>

<section><h3>HEPA 測漏與驗收標準</h3>
<ul>
<li>MAU 內 HEPA 安裝後，以氣膠上游注入、下游掃描或整體測漏方式確認濾材與框架無洩漏（方法依 ISO 14644-3 與規格）。</li>
<li>化學濾網：依規格在出口做 AMC 採樣或線上監測，確認出口濃度。</li>
</ul>
<dl class="spec">
<dt>風量</dt><dd>依 TAB 規格容許差；濾網終阻力模擬時仍可達設計風量</dd>
<dt>出口露點</dt><dd>穩態下維持在設定值的規格範圍（例如 ±0.5 K）<span class="tag">常見規格</span></dd>
<dt>箱體</dt><dd>現場氣密測試符合規格等級；運轉中外殼無結露</dd>
<dt>振動噪音</dt><dd>依規格與 AMCA 204 / ISO 14694</dd>
<dt>文件</dt><dd>FAT 報告、氣密測試、TAB 報告、控制邏輯測試表、濾網初阻力紀錄</dd>
</dl>
<p class="src">出處：ASHRAE Guideline 0、Guideline 1.1；ASHRAE Standard 111（TAB）；ISO 14644-3（無塵室測試方法，含濾網安裝測漏）；EN 1886；AMCA 204、ISO 14694。控制精度為常見規格值。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常紀錄與趨勢</h3>
<dl class="spec">
<dt>出口露點 / 溫度</dt><dd>核心指標；趨勢偏離設定時先看閥位是否已全開</dd>
<dt>各段壓差</dt><dd>預濾、中效、化學濾網、HEPA、盤管；看上升速率，不只看當下值</dd>
<dt>風機</dt><dd>VFD 頻率、功率、振動；同風量下頻率逐漸上升 = 系統阻力增加</dd>
<dt>冰水 / 熱水</dt><dd>各盤管閥位、進出水溫、ΔT；再熱量（熱回收是否足夠）</dd>
<dt>加濕</dt><dd>水洗段導電度、排放量、補水量；蒸汽加濕器產量</dd>
<dt>化學濾網</dt><dd>出口 AMC 監測值或腐蝕試片；資料中心可參考 ISA-71.04 腐蝕等級與 ASHRAE TC 9.9 對銅、銀腐蝕速率的建議</dd>
</dl>
</section>

<section><h3>濾網壓差管理與更換</h3>
<ul>
<li><b>更換基準</b>：以終阻力為上限（規格值或廠商建議），不是固定月份。終阻力設定常為初阻力的約 2 倍，或依廠商建議值 <span class="tag">經驗值</span>。</li>
<li><b>能耗觀點</b>：濾網越髒風機功率越高；預濾便宜、更換頻率可提高，以保護昂貴的中效、化學濾網與 HEPA。可用「濾網成本 vs 風機電費」找最佳更換點。</li>
<li><b>壓差異常低</b>：比壓差高更危險，代表濾網破損、脫落或框架旁通。</li>
<li><b>化學濾網</b>：壽命由濾材吸附容量決定，壓差不會反映；以出口濃度、試片或抽樣分析判斷更換時機。</li>
<li><b>更換作業</b>：無塵室 MAU 更換高效濾網後要重新測漏；並聯機組逐台停機更換，確認其他台可維持正壓。</li>
</ul>
</section>

<section><h3>定期保養</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>出口露點 / 溫度、各段壓差、風機狀態、警報</td></tr>
<tr><td>每週</td><td>水洗段水質、補排水、凝水盤目視</td></tr>
<tr><td>每月</td><td>預濾更換或清洗（依壓差）、存水彎水封、檢修門墊片</td></tr>
<tr><td>每季</td><td>風機振動量測、軸承（如非免保養）、控制閥動作、感測器比對</td></tr>
<tr><td>每年</td><td>盤管清洗、水洗段水槽 / 噴嘴 / 除霧器清洗、露點感測器校正、防凍測試、箱體密封檢查</td></tr>
</tbody></table></div>
<p>週期為一般建議 <span class="tag">經驗值</span>，以原廠手冊與 ASHRAE/ACCA Standard 180 為準。</p>
</section>

<section><h3>故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>出口露點偏高</b></td><td>冰水溫度偏高或水量不足、外氣超過設計點、盤管髒、閥故障、露點感測器漂移</td><td>閥位、冰水供水溫度、外氣露點、感測器比對</td></tr>
<tr><td><b>出口露點偏低 / 室內過乾</b></td><td>冬季加濕不足、預熱不足（水洗）、加濕器故障</td><td>預熱閥、加濕器 / 水洗泵、水洗飽和效率</td></tr>
<tr><td><b>風量 / 正壓不足</b></td><td>濾網終阻力、風機故障、出口風門未開、箱體洩漏</td><td>各段壓差、VFD 頻率、風門狀態</td></tr>
<tr><td><b>下游濾網受潮</b></td><td>除濕盤管帶水、水洗除霧器失效、蒸汽吸收距離不足</td><td>面風速、擋水板 / 除霧器、加濕器</td></tr>
<tr><td><b>箱底積水</b></td><td>存水彎被吸乾、排水堵塞、凝水盤坡度</td><td>水封、排水管</td></tr>
<tr><td><b>外殼結露</b></td><td>熱橋、保溫或密封破損</td><td>框架外露處、檢修門墊片</td></tr>
<tr><td><b>再熱耗能異常高</b></td><td>熱回收水溫不足改用備用熱源、露點設定過低</td><td>熱回收水溫、露點設定與室內需求</td></tr>
</tbody></table></div>
</section>

<section><h3>季節切換與長期停機</h3>
<ul>
<li>換季前檢查：夏季前清洗除濕盤管、確認冰水溫度與熱回收；冬季前測試預熱、防凍連鎖與加濕。</li>
<li>過渡季外氣露點接近設定時，冷卻與加熱容易交替動作，控制邏輯要有死區與遲滯，避免「冷完又熱、熱完又冷」。</li>
<li>長期停機：關閉外氣風門、水洗段排空清洗、盤管視氣候防凍；重啟前確認濾網與水質。</li>
<li>備援 MAU 定期輪替運轉，確認可正常啟動與出口風門動作。</li>
</ul>
<p class="src">出處：ASHRAE/ACCA Standard 180；ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」「Clean Spaces」；ISA-71.04（電子設備環境腐蝕等級）；ASHRAE TC 9.9 資料中心氣體污染指引；ISO 16890。濾網終阻力倍數與週期為經驗值。</p>
</section>`
});
