/* MAU 外氣空調箱：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   以無塵室 MAU 為主；資料中心外氣處理（正壓、濕度控制）共用同一套觀念。 */
HV.eng('mau',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>除濕要看露點設計點</b>台灣的濕熱氣候，最熱不等於最濕。MAU 的除濕能力要用露點或焓值最高的設計點來檢查。</div>
  <div><b>分兩段冷卻、用熱回收再熱</b>第一段用中溫冰水降溫，第二段用低溫冰水除濕；再熱優先用冷卻水或熱回收，不用電熱。</div>
  <div><b>用終壓損選風機、看 FEI</b>風機照規格的中期或終期壓損選型，不要再額外疊靜壓裕度，並核對風機能效 FEI。</div>
</div>

<div class="nums">
  <div class="num"><b>0.4% / 1%</b><span>除濕露點設計點</span><small>濕熱氣候除濕能力檢核基準（ASHRAE Fundamentals）</small></div>
  <div class="num"><b>FEI ≥ 1.00</b><span>風機最高設計點能效</span><small>變風量風機要求 ≥ 0.95（ASHRAE 90.1 / AMCA 208）</small></div>
  <div class="num"><b>L1 ≤ 0.15</b><span>最高箱體氣密等級</span><small>−400 Pa 下單位面積洩漏 L/(s·m²)（EN 1886 規範）</small></div>
</div>

<section><h3>設計條件：外氣設計點與外氣量</h3>
<p class="gist">MAU 處理的是 100% 外氣，要同時鎖定三個極端設計點：最高乾球、最高除濕露點，以及冬季最低含濕量。</p>
${HV.fig.compare(
  {ok:false, title:'僅用夏季乾球設計點', lines:['只反映最熱時刻，非含濕量最高時刻','午後雷陣雨或梅雨季外氣露點更高','二段除濕盤管能力不足，全廠濕度失控']},
  {ok:true, title:'乾球 ＋ 露點/焓值雙重檢核', lines:['冷卻用 0.4%/1% DB 與 MCWB','除濕用 0.4%/1% DP 或焓值設計點','關鍵負載依案場採用極值或 n 年回歸期']},
  {label:'MAU 外氣設計點選取對照'}
)}
<details class="more"><summary>展開：外氣設計點與無塵室 / 資料中心外氣量組成</summary>
<dl class="spec">
<dt>夏季冷卻設計點</dt><dd>ASHRAE Handbook—Fundamentals 氣候資料的 0.4% / 1% 乾球與相應平均濕球（MCWB）；這是「最熱」不是「最濕」</dd>
<dt>夏季除濕設計點</dt><dd>同一份資料的除濕設計值（0.4% / 1% 露點與相應含濕量、MCDB）或焓值設計值。<b>MAU 除濕能力應以露點 / 焓值設計點檢核</b>，台灣這類濕熱氣候兩者差異很大</dd>
<dt>冬季設計點</dt><dd>99.6% / 99% 乾球；加濕需求以冬季低含濕量檢核</dd>
<dt>關鍵負載</dt><dd>無塵室與資料中心常改用極值或 n 年回歸期值，並寫清楚採用哪一個 <span class="tag">依案場</span></dd>
<dt>外氣量（無塵室）</dt><dd>製程排氣補風 + 維持正壓所需的洩漏量 + 人員新風，再依業主規範決定台數與備援（N+1 或更高）<span class="tag">依案場</span></dd>
<dt>外氣量（資料中心）</dt><dd>白區正壓、人員新風（ASHRAE 62.1）、電池室或特定空間換氣；量小，但負責全區濕度與防塵</dd>
</dl>
<div class="call warn"><b>只用乾球設計點會低估除濕</b>乾球最高的時刻不一定是含濕量最高的時刻。台灣午後雷陣雨前後、梅雨季，外氣露點常比夏季乾球設計點對應的露點更高，MAU 出口露點守不住，全廠濕度就失控。</div>
</details>
</section>

<section><h3>功能段組成與排列</h3>
<p class="gist">從外氣進口到無塵室送風依序排列各段；送審時要把每一段的順序和空氣線圖上的狀態點對應起來。</p>
${HV.fig.layers([
  {t:'進氣與預過濾', sub:'防雨百葉 · 電動風門 · 預濾 / 中效濾網'},
  {t:'溫濕前處理', sub:'預熱盤管 · 一段中溫冷卻 · 水洗段'},
  {t:'精密除濕與再熱', sub:'二段低溫除濕盤管 · 擋水板 · 再熱 / 加濕'},
  {t:'動力與潔淨末端', sub:'風機牆 (VFD) · 化學濾網 · HEPA · 消音出口'}
],{label:'MAU 典型功能段四層排列架構'})}
<details class="more"><summary>展開：十二個功能段作用與選型重點一覽表</summary>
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
</details>
</section>

<section><h3>露點控制、冰水分段與再熱熱源</h3>
<p class="gist">露點控制和再熱控制要分成兩個獨立迴路；冷卻優先分兩段，減輕低溫冰水機的負荷，再熱優先用熱回收。</p>
<div class="call memo"><b>MAU 節能黃金組合</b>「一段中溫顯冷 ＋ 二段低溫除濕 ＋ 冷卻水熱回收再熱」，避免全部交給 5 °C 低溫冰水與電熱再熱。</div>
<details class="more"><summary>展開：控制點、兩段冷卻、出口露點設定與冬季操作</summary>
<ul>
<li><b>控制點</b>：除濕盤管出口溫度（擋水板後）即出口露點，由低溫冰水閥控制；送風溫度由再熱閥控制。兩個迴路分開，見 <a href="#mau">原理</a>。</li>
<li><b>兩段冷卻</b>：一段用中溫冰水把外氣冷到中間溫度（顯熱為主），二段用低溫冰水除濕。中溫冰水機效率高，可明顯降低冷源耗電；冰水溫度分組見 <a href="#chiller/design">冰水機</a>。</li>
<li><b>出口露點設定</b>：由室內溫濕度設定反推（例如室內 22 °C / 45% → 露點約 9.5 °C），再扣除無塵室內的濕源，MAU 送風露點略低於室內露點 <span class="tag">依案場</span>。</li>
<li><b>再熱熱源</b>：冰水機冷卻水回水、熱回收冰水機、熱泵、熱管（heat pipe）都可行；電熱與鍋爐蒸汽是「冷完再燒」，運轉成本最高。</li>
<li><b>冬季</b>：預熱 + 加濕控制出口露點，<b>預熱與冷卻閥不可同時開</b>（互相抵消）。</li>
</ul>
</details>
</section>

<section><h3>風機選型：風機牆、靜壓與 FEI</h3>
<p class="gist">風機牆本身就有部分備援；靜壓要照規格算到濾網終壓損，FEI 要用實際運轉點來評估。</p>
<p class="src">靜壓、動壓、全壓與壓損／壓降的定義見 <a href="#piping/design">管路章「風壓與水壓基礎」</a>。</p>
<details class="more"><summary>展開：風機牆、靜壓組成、FEI 門檻與 46 kW 功率算例</summary>
<ul>
<li><b>型式</b>：大型 MAU 多用直驅插入式風機（plenum fan）或多台並聯的風機牆（fan array），以 VFD 控制；風機牆單台故障時其餘可提高轉速補償，等於內建部分備援。</li>
<li><b>靜壓組成</b>：箱內各段（濾網以<b>中間阻力或終阻力</b>計，依規格）+ 盤管濕工況壓降 + 水洗段 / 除霧器 + 化學濾網 + HEPA + 消音段 + 機外風管。濾網阻力的取法要寫清楚，不可在濾網終阻力之外再加一次靜壓裕度。</li>
<li><b>效率</b>：ASHRAE 90.1 以 <b>FEI</b>（Fan Energy Index，依 AMCA 208）規範風機效率：在最高設計風量點 FEI ≥ 1.00，符合變風量規定的風機 ≥ 0.95（適用馬力範圍與例外依版本）。FEI 以「選定運轉點」評估，比只看最高效率點更有意義。</li>
<li><b>功率算例</b>：風量 20 m³/s、全靜壓 1,500 Pa、風機系統效率 0.65 → 軸功 ≈ 20 × 1,500 / 0.65 ≈ <b>46 kW</b>。濾網從初阻力到終阻力的變化會直接反映在這裡。</li>
<li><b>振動與平衡</b>：平衡等級與振動限值依 AMCA 204 / ISO 14694 及規格。</li>
</ul>
</details>
</section>

<section><h3>濾網分級全解析：MERV、ISO 16890、EN 779 與 HEPA 對照</h3>
<p class="gist">濾網要一級一級保護，不能用 MERV 16 冒充 H13；大風量、高靜壓的 MAU 宜指定 V-Bank 剛性濾網。</p>
${HV.fig.bars([
  ['預濾 G4 / MERV 8 (終阻力)', 250, 'var(--ok)'],
  ['中效 F7 / MERV 13 (終阻力)', 400, 'var(--brand)'],
  ['無塵室 F8 / MERV 14 (終阻力)', 450, 'var(--warn)'],
  ['末端 H13–H14 HEPA (終阻力)', 600, 'var(--hot)']
],{unit:'Pa (常見建議終壓損上限)', label:'MAU 各級微粒濾網常見建議終壓損比較'})}
<details class="more"><summary>展開：四大濾網標準解析、完整七段對照表與業主實務把關</summary>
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
</details>
</section>

<section><h3>加濕器選型與比較</h3>
<p class="gist">水洗和濕膜屬於等焓加濕，要搭配預熱和純水管理；蒸汽加濕精準又衛生，但電極式不能用純水。</p>
<details class="more"><summary>展開：四種加濕型式線圖過程、優點與注意事項</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>加濕型式</th><th>線圖過程</th><th>優點</th><th>注意</th></tr></thead>
<tbody>
<tr><td><b>水洗 / 空氣洗滌器</b></td><td>等焓（絕熱）</td><td>加濕同時去除水溶性 AMC</td><td>預熱量大；水質、排放、菌類管理；除霧器防帶水</td></tr>
<tr><td><b>濕膜（wetted media）</b></td><td>等焓</td><td>簡單、耗電低</td><td>需純水或水質管理避免結垢；壓降</td></tr>
<tr><td><b>高壓噴霧</b></td><td>等焓</td><td>耗電低、可調</td><td>必須純水 / RO 水，否則白粉；吸收距離不足會打濕下游</td></tr>
<tr><td><b>蒸汽（電熱式 / 熱交換式潔淨蒸汽）</b></td><td>近乎等溫</td><td>衛生、控制精準</td><td>蒸汽本身是熱量，耗能高；電極式不可用純水（需導電度）</td></tr>
</tbody></table></div>
<p style="margin-top:10px">化學濾網選用細節見 <a href="#amc">化學濾網 AMC</a>；無塵室末端過濾與掃描驗證見 <a href="#ffu">FFU 與 HEPA / ULPA</a>。</p>
</details>
</section>

<section><h3>箱體性能：強度、洩漏與熱橋</h3>
<p class="gist">MAU 要承受高靜壓和很大的內外溫差，要依 EN 1886 或 AHRI 1350 規定洩漏、強度和斷熱橋等級。</p>
<details class="more"><summary>展開：EN 1886 五項分級標準與規格註明要點</summary>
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
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">最常見的設計錯誤：用乾球點算除濕、用新濾網初壓損選風機、純水配電極式加濕器、進氣口在排氣的下風處。</p>
<div class="trap">
  <div><b>錯誤</b>以夏季乾球設計點選型二段除濕盤管，未檢核露點設計點。</div>
  <div><b>後果</b>梅雨季或午後雷陣雨高露點時出口露點守不住，全廠濕度失控。</div>
  <div><b>正確</b>以露點 / 焓值設計點檢核除濕能力，並搭配兩段冰水降載。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>僅依濾網初阻力選風機靜壓，或在終阻力外再重複疊加靜壓裕度。</div>
  <div><b>後果</b>只算初阻力會讓濾網變髒時風量不足；重複疊加則馬達過大低效。</div>
  <div><b>正確</b>依規格指定的中間或終阻力選型，VFD 保留轉速餘裕。</div>
</div>
<details class="more"><summary>展開：七大常見設計錯誤與正確做法對照表</summary>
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
</details>
</section>


<div class="recall"><p>為什麼台灣這類濕熱氣候，MAU 除濕盤管不能只用夏季 0.4% 乾球設計點選型？</p><div>因為「最熱」的時刻不一定是「最濕」的時刻；梅雨季或午後雷陣雨前的外氣露點常高於乾球設計點對應的露點，須以露點或焓值設計點檢核。</div></div>
<div class="recall"><p>為什麼審查濾網時不能把 ASHRAE MERV 16 當作 EN 1822 H13 的替代品？</p><div>EN 1822 的 H13 針對最易穿透粒徑（MPPS）測試且要求出廠逐片掃描檢漏與無旁通結構；MERV 僅為送檢樣品平均測試，無法保證單片零洩漏。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>MAU 除濕能力必須以露點 / 焓值設計點檢核，不可只看夏季乾球設計點。</li>
<li>採一段中溫顯冷 ＋ 二段低溫除濕 ＋ 熱回收再熱，且冬季預熱與冷卻閥不可同時開。</li>
<li>風機依規格終阻力選型、計算運轉點 FEI（≥ 1.00 / 0.95），不可重複疊加靜壓裕度。</li>
<li>濾網必須逐級保護，大風量高靜壓宜用 V-Bank，且不可用 MERV 16 混充 H13 HEPA。</li>
<li>依 EN 1886 / AHRI 1350 規定箱體洩漏與熱橋等級，並標明為型式試驗或實機測試。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Climatic Design Information」；ASHRAE Standard 62.1、Standard 90.1（FEI）</p>
<p class="src">AMCA 208（FEI 計算）、AMCA 204；ISO 16890、EN 1822 / ISO 29463、ISO 10121；EN 1886（2007 版分級）、AHRI 1350</p>
<p class="src">ASHRAE Handbook—HVAC Systems and Equipment「Humidifiers」「Air-Handling Units」。風機效率算例為示意，箱體分級依採用版本。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>三季狀態點要齊</b>送審要附夏、冬、過渡季三季狀態表，用 Q ＝ m × Δh 驗算盤管冷量。</div>
  <div><b>風機看髒網的點</b>風機曲線要標新濾網和髒濾網兩個點，確認髒網時還能達到設計風量。</div>
  <div><b>濾網等級要用新制</b>EN 779 的等級要換算成 ISO 16890；箱體洩漏要附試驗報告。</div>
</div>

<div class="nums">
  <div class="num"><b>±0.5 K</b><span>出口露點穩態基準</span><small>審查控制邏輯與感測精度要求（常見規格）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">送審要有總圖、三季狀態表、盤管選型、風機 FEI 和箱體試驗報告。</p>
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
<details class="more"><summary>展開：送審文件核對細節與電氣專業審查邊界</summary>
<dl class="spec">
<dt>三季狀態表</dt><dd>確認狀態表與空調空氣線圖過程完全吻合，且夏季包含乾球設計點與露點設計點兩種工況。</dd>
<dt>電氣審查邊界</dt><dd>VFD、馬達電流、功率因數與控制盤電源資料齊全後，審查意見標註「電氣部分請相關專業另行審查」。</dd>
</dl>
</details>
</section>

<section><h3>各段狀態與盤管核對</h3>
<p class="gist">核對露點設計點、空氣線圖上的處理過程、用焓差算的冷量、冰水分段和再熱熱源。</p>
${HV.fig.flow([
  {t:'外氣設計點', sub:'露點/焓值檢核除濕'},
  {t:'線圖狀態點', sub:'指向 ADP · 再熱水平'},
  {t:'焓差驗算', sub:'Q = m × Δh 一致'},
  {t:'冰水與面風速', sub:'中溫/低溫 · 擋水板'},
  {t:'再熱與冬季', sub:'熱回收量 · 預熱加濕', hold:true}
],{label:'MAU 狀態與盤管五步審查流程'})}
<ul class="chk">
<li>外氣設計點與設計圖說一致；除濕以露點 / 焓值設計點檢核</li>
<li>出口露點、送風溫度符合設計；各段狀態點連成的過程在線圖上合理（冷卻除濕指向 ADP、再熱水平）</li>
<li>各盤管冷熱量與狀態表的焓差一致（Q = m × Δh 自行驗算）</li>
<li>冰水分段（中溫 / 低溫）與水溫和冷源設計一致</li>
<li>除濕盤管面風速、擋水板、凝水盤材質與坡度</li>
<li>再熱量與熱源（熱回收量是否足夠，備用熱源）</li>
<li>冬季：預熱量、加濕量、水洗段飽和效率可達性</li>
</ul>
<details class="more"><summary>展開：狀態表常見錯誤與再熱熱源檢核要領</summary>
<dl class="spec">
<dt>再熱熱源檢核</dt><dd>若設計採冷卻水熱回收再熱，須核對部分負載或過渡季時冷卻水溫與熱量是否足夠。</dd>
</dl>
</details>
</section>

<section><h3>風機、濾網與箱體核對</h3>
<p class="gist">確認髒網時風機還在穩定區、靜壓沒有重複加裕度、濾網等級對應 ISO 16890、箱體外殼不會結露。</p>
<ul class="chk">
<li>風機運轉點在曲線穩定區，濾網終阻力時仍可達設計風量</li>
<li>FEI 符合能效法規或規格要求；風機牆的備援方式（單台故障時能否維持風量）</li>
<li>靜壓計算未重複加裕度（濾網終阻力 + 另外加 % 裕度要說明）</li>
<li>濾網等級對應規格（舊規格 EN 779 等級要換算為 ISO 16890）</li>
<li>HEPA 框架密封方式與現場測漏可行性</li>
<li>箱體洩漏、強度、熱橋等級符合規格；外殼結露檢核（外氣露點 vs 箱內最低溫度）</li>
<li>無塵室：內部材質、密封材、塗料不逸氣、不含矽等依業主規範</li>
</ul>
<details class="more"><summary>展開：風機牆備援與箱體外殼結露檢核細節</summary>
<dl class="spec">
<dt>外殼結露檢核</dt><dd>比較機房/室外環境最高露點與箱內低溫冷卻段溫度，確認箱體熱橋因數（TB）與保溫厚度足以防止外殼結露。</dd>
</dl>
</details>
</section>

<section><h3>圖面與界面</h3>
<p class="gist">核對檢修空間、外氣口和冷卻水塔的距離、每段獨立存水彎、水洗段補排水，以及並聯風管的壓差感測。</p>
<ul class="chk">
<li>機房配置：檢修空間（盤管抽換、濾網更換、風機吊出）、吊裝路徑</li>
<li>外氣口位置與排氣口、冷卻水塔的距離</li>
<li>冰水 / 熱水接管、控制閥、平衡閥位置；凝水排水各段獨立存水彎</li>
<li>水洗段 / 加濕器：補水（純水）、排放、溢流、地排</li>
<li>並聯 MAU 出口風門、共同風管與壓力控制感測器位置</li>
<li>各段壓差計、出口露點與溫度感測器位置</li>
</ul>
<details class="more"><summary>展開：並聯運轉隔離與感測器位置審查要點</summary>
<dl class="spec">
<dt>並聯出口風門</dt><dd>多台 MAU 並聯接入共同主風管時，停機備援台之出口氣密風門須與風機連鎖關閉，防止氣流倒灌短路。</dd>
</dl>
</details>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<p class="gist">最常被退件的原因：缺冬季和過渡季狀態表、用乾球算除濕、曲線沒有髒網點、沒有箱體洩漏報告。</p>
${HV.fig.compare(
  {ok:false, title:'退件高頻缺漏', lines:['只附夏季狀態表，缺冬/過渡季','以乾球設計點算除濕盤管能力','風機曲線僅標濾網初阻力運轉點','箱體洩漏與濾網仍標舊制缺依據']},
  {ok:true, title:'業主端審查意見重點', lines:['要求補充冬/過渡季狀態與控制模式','要求以露點設計點檢核並算出口露點','要求曲線同時標示終阻力運轉點','要求附洩漏/熱橋報告並註明電氣另審']},
  {label:'MAU 送審常見缺漏與業主意見對應'}
)}

<div class="trap">
  <div><b>錯誤</b>風機靜壓計算已計入濾網終阻力，又另外加上 15–20% 靜壓安全裕度。</div>
  <div><b>後果</b>風機與馬達選型過大，日常運轉長期處於低頻低效率區且占用配電容量。</div>
  <div><b>正確</b>檢查靜壓計算表，要求濾網終阻力之外不得重複疊加靜壓裕度。</div>
</div>
<details class="more"><summary>展開：六大常見缺漏與業主口吻審查意見範例表</summary>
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
</details>
</section>


<div class="recall"><p>審查 MAU 送審文件時，為什麼必須要求同時附夏季、冬季與過渡季的各段空氣狀態表？</p><div>因為 MAU 須全年應對外氣變化，只有夏季無法檢核冬季預熱與加濕量，也無法確認過渡季切換時冷卻與再熱是否衝突。</div></div>
<div class="recall"><p>為什麼風機性能曲線不能只標示「濾網初阻力」時的運轉點？</p><div>因為隨著濾網積塵阻力上升至終阻力，風機靜壓需求大幅增加，必須在曲線上確認終阻力點仍位於穩定區且能維持設計風量。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>齊備三季各段狀態表，以焓差驗算盤管。</li>
<li>風機曲線標初／終阻力點，靜壓不疊裕度。</li>
<li>濾網對應 ISO 16890 / EN 1822，HEPA 須現場測漏、無矽不逸氣。</li>
<li>箱體洩漏與熱橋附 EN 1886 / AHRI 1350 報告，外殼不結露。</li>
<li>電氣部分於意見標註「請相關專業另行審查」。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Handbook—Fundamentals「Climatic Design Information」；ASHRAE Standard 90.1、AMCA 208</p>
<p class="src">ISO 16890、EN 1822 / ISO 29463、ISO 10121；EN 1886、AHRI 1350；業主方送審審查實務。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>組立完先測箱體氣密</b>保溫之前先實測箱體氣密，並把穿箱管線的孔封好。</div>
  <div><b>負壓段要有獨立存水彎</b>上游的盤管都在負壓區，每個存水彎要獨立、夠深，並採間接排水。</div>
  <div><b>清潔後才裝高效濾網</b>試車初期只裝預濾和中效，等清潔完成才裝化學濾網和 HEPA。</div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">從基礎找水平、分段組立、箱體氣密測試，到負壓存水彎配管、清潔，最後才裝高效濾網。</p>
${HV.fig.flow([
  {t:'基礎與檢查', sub:'水平·排水·分段外觀'},
  {t:'組立與氣密', sub:'段間密封·氣密測試', hold:true},
  {t:'配管與存水彎', sub:'逆流·獨立水封排水'},
  {t:'電氣與清潔', sub:'配線·徹底清粉塵'},
  {t:'裝濾網與試車', sub:'先預/中效 · 後 HEPA'}
],{label:'MAU 施工安裝五階段與停留點'})}
<details class="more"><summary>展開：八步驟完整施工順序明細</summary>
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
</details>
</section>

<section><h3>進場、吊裝與現場組立</h3>
<p class="gist">風機段和水洗段特別重，要照廠商指定的吊點吊裝；基礎要水平，檢修門才會密合、排水也才有坡度。</p>
<details class="more"><summary>展開：吊裝前停留點、分段組立與基礎高度要點</summary>
<ul>
<li>大型 MAU 常分段運輸或拆成框架 + 面板現場組立。組立品質直接決定箱體洩漏，不能比照一般鈑金施工。</li>
<li>吊裝只用原廠吊耳或吊架；風機段、水洗段重量集中，要確認吊點與吊具。</li>
<li>基礎水平要符合原廠要求，否則段間接合錯位、檢修門關不密、凝水盤坡度相反。</li>
<li>各段就位後確認凝水盤與排水口高度，基礎高度要足夠做存水彎。</li>
</ul>
<div class="call hold"><b>吊裝前</b>吊裝計畫（吊車能力、作業半徑、吊點、警戒範圍）核可；樓板或平台載重確認。</div>
</details>
</section>

<section><h3>段間接合與箱體密封</h3>
<p class="gist">段和段之間的墊片在轉角不能斷開，穿箱管線用專用套管密封，保溫前要完成箱體氣密測試。</p>
<details class="more"><summary>展開：密封細節、無塵室材料規範與氣密測試 Hold Point</summary>
<ul>
<li>段間墊片連續、轉角不斷開；螺栓依原廠扭力鎖固。</li>
<li>穿箱管線、電線管都要用專用套管與密封，不可只用發泡填縫。</li>
<li>無塵室用 MAU：密封材、膠帶、塗料要依業主規範（低逸氣、不含矽等），不可現場自行替換。</li>
<li>檢修門鉸鏈與門鎖調整到墊片均勻壓縮；負壓段門向外開時要特別注意吸力造成的漏氣。</li>
</ul>
<div class="call hold"><b>組立完成、保溫與裝修前</b>箱體氣密測試：封閉進出口，以測試風機加壓 / 減壓至規格壓力，量測洩漏量並換算為單位面積洩漏率，與規格等級比較。不合格先以煙霧或手持偵漏找漏點補強後重測。</div>
</details>
</section>

<section><h3>配管與凝水排水</h3>
<p class="gist">風機在後段時，前面的盤管都在負壓區，每個凝水盤都要有獨立、夠深的存水彎，並採間接排水。</p>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 215" style="width:100%;min-width:520px;height:auto" role="img" aria-label="MAU 負壓段存水彎水封高度與獨立排水對比圖">
  <rect x="8" y="10" width="352" height="195" rx="10" fill="none" stroke="var(--ok)" stroke-width="1.8"/>
  <text x="22" y="34" font-size="13" font-weight="700" fill="var(--ok)">✓ 正確：負壓段水封高度計算與間接排水</text>
  <rect x="30" y="54" width="120" height="54" rx="5" fill="var(--hover)" stroke="var(--ink)" stroke-width="1.8"/>
  <text x="90" y="78" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">MAU 負壓段</text>
  <text x="90" y="96" text-anchor="middle" font-size="10.5" fill="var(--mute)">例：−600 Pa (61 mmAq)</text>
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
  <path d="M459 102 L459 136 L609 136 L609 102 M534 136 L534 166" fill="none" stroke="var(--bad)" stroke-width="4"/>
  <text x="534" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bad)">← 空氣串流倒吸！</text>
  <text x="556" y="186" text-anchor="middle" font-size="11" fill="var(--bad)">共用排水管導致水被吸回盤內積水淹溢、污染無塵室</text>
</svg></div></div>
<details class="more"><summary>展開：盤管配管、水洗段與蒸汽加濕配管細節</summary>
<ul>
<li>盤管配管要點同 <a href="#coil/build">盤管施工</a>：逆流、獨立支撐、高點排氣、可拆段。</li>
<li>MAU 風機在下游時，前段盤管全部在<b>負壓</b>，各凝水盤存水彎水封要大於該段最大負壓（含濾網終阻力），各段獨立、間接排水。</li>
<li>水洗段：水槽溢流、排放、補水（純水）配管；循環泵入口過濾；除霧器方向正確。</li>
<li>蒸汽加濕：蒸汽分配管坡度與凝水排放、吸收距離內不可有障礙物（濾網、盤管）。</li>
</ul>
</details>
</section>

<section><h3>清潔與濾網安裝時機</h3>
<p class="gist">箱體清潔完成、系統吹洗運轉一段時間後，才可以裝昂貴的化學濾網和 HEPA。</p>
<ul class="chk">
<li>箱內清除施工粉塵、螺絲、保溫碎屑；不鏽鋼面清潔不留指紋油污（無塵室）</li>
<li>試車初期只裝預濾 / 中效（或臨時濾網），保護盤管</li>
<li>風管與箱體清潔完成、系統運轉一段時間後，才安裝化學濾網與 HEPA</li>
<li>HEPA 安裝後進行框架與濾材測漏（見「測試試車」）</li>
<li>濾網安裝方向、密封墊、壓條確認</li>
</ul>
<details class="more"><summary>展開：濾網密封與防旁通安裝檢查</summary>
<dl class="spec">
<dt>框架與密封墊</dt><dd>安裝 HEPA 與化學濾網前須清潔框槽表面，確認壓條壓緊力均勻、密封墊接縫無間隙，避免未過濾氣流旁通。</dd>
</dl>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">施工缺失常造成三種問題：箱體漏風、不同壓力段的排水串在一起淹水，以及太早裝 HEPA 被粉塵堵死。</p>
<div class="trap">
  <div><b>錯誤</b>試車尚未吹淨風管與箱體粉塵，就提前把化學濾網與 HEPA 裝上。</div>
  <div><b>後果</b>施工粉塵迅速堵死 HEPA 且裝修揮發物提早耗盡昂貴的化學濾材。</div>
  <div><b>正確</b>試車初期僅裝預濾/中效保護盤管，待全面清潔運轉穩定後再安裝高效與化學濾網。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>將冷卻負壓段與風機正壓段的凝水盤共用一條排水管或存水彎過淺。</div>
  <div><b>後果</b>空氣串流倒吸把水封吸破，造成凝水盤積水淹溢並污染無塵室空氣。</div>
  <div><b>正確</b>各壓力段凝水盤分別設置足深存水彎，並採獨立間接排水漏斗。</div>
</div>
<details class="more"><summary>展開：六大常見施工缺失與後果對照表</summary>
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
</details>
</section>


<div class="recall"><p>MAU 分段組立完成後、保溫前必須執行哪一項關鍵 Hold Point 測試？</p><div>箱體氣密測試：封閉進出口加壓/減壓至規格壓力，換算單位面積洩漏率，不合格須以煙霧或偵漏補強後重測。</div></div>
<div class="recall"><p>為什麼試車初期不能直接安裝 MAU 內的化學濾網與 HEPA？</p><div>避免施工粉塵與裝修殘留揮發物提早堵塞 HEPA 並消耗化學濾網吸附容量，須待清潔與初步運轉後才安裝。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>分段組立段間墊片不可斷開，穿箱管線用專用套管密封，保溫前必做箱體氣密測試。</li>
<li>基礎須維持水平並預留足夠高度，讓各負壓段凝水盤設置獨立足深存水彎與間接排水。</li>
<li>無塵室 MAU 密封材與塗料嚴禁現場擅自替換，以免造成逸氣或矽污染。</li>
<li>試車初期僅裝預濾/中效，待風管與箱內清潔完成後再安裝化學濾網與 HEPA。</li>
<li>HEPA 裝後確認壓條密封墊密合，隨即下游掃描測漏。</li>
</ol>
</section>
<p class="src">出處：EN 1886（箱體洩漏試驗方法與分級）、AHRI 1350；ASHRAE Standard 62.1（凝水盤）；ISO 14644-4（無塵室設計、施工與啟用）；原廠空調箱 IOM 通則。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>模擬髒網驗風量</b>TAB 時用風門模擬髒網的阻力，確認 VFD 還能達到設計風量。</div>
  <div><b>切換模式時露點要穩</b>實測換季和模式切換的反應，出口露點要穩定在 ±0.5 K 以內。</div>
  <div><b>HEPA 要掃描測漏</b>依 ISO 14644-3，上游打氣膠、下游逐面掃描，確認沒有漏點。</div>
</div>

<div class="nums">
  <div class="num"><b>±0.5 K</b><span>出口露點穩態精度</span><small>L4/L5 控制功能驗收常見基準（常見規格）</small></div>
</div>

<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<p class="gist">從 L1 出廠抽測風機和氣密、L3 單機 TAB，到 L4 露點連鎖和 L5 故障切換，完整驗證。</p>
${HV.fig.timeline([
  {t:'L1', d:'風機盤管與箱體'},
  {t:'L2', d:'分段材質組立'},
  {t:'L3', d:'風機水洗 TAB'},
  {t:'L4', d:'露點切換防凍'},
  {t:'L5', d:'備援切換與正壓'}
],{label:'MAU 測試五階段 (L1–L5) 時間軸'})}
<details class="more"><summary>展開：L1–L5 測試內容與權責分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>風機性能與振動、盤管試壓、箱體洩漏 / 變形（抽測）、控制盤功能</td><td>原廠，業主 / CxA 見證</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>分段外觀、材質、組立品質、文件</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>風機、VFD、閥、加濕器 / 水洗泵、濾網壓差</td><td>原廠、承包商</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>露點與溫度控制、季節切換、防凍、並聯台數控制、TAB</td><td>控制廠商、TAB、CxA</td></tr>
<tr><td><b>L5 整合測試</b></td><td>MAU 故障切換、停電復電、無塵室正壓與溫濕度</td><td>CxA 主持，業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>出廠測試（FAT）</h3>
<p class="gist">FAT 程序書要先送審；驗證不同 VFD 頻率下的風機曲線、盤管試壓，以及箱體洩漏和變形。</p>
<ul class="chk">
<li>測試程序書事先送審：測試項目、儀器與校正證明、判定標準</li>
<li>風機：不同轉速（VFD 頻率）下的風量、靜壓、功率、轉速、振動、噪音</li>
<li>盤管：試壓與測漏紀錄</li>
<li>箱體：洩漏與面板變形（依規格抽測），洩壓裝置動作（如有）</li>
<li>控制盤：I/O 點、VFD 參數、保護功能</li>
<li>水洗段 / 加濕器：泵浦、噴嘴、補排水功能（可出廠者）</li>
</ul>
<details class="more"><summary>展開：FAT 儀器校正與抽測判定基準</summary>
<dl class="spec">
<dt>儀器校正與判定</dt><dd>所有風量、靜壓、電表與振動儀器須附效期內校正證明，並於送審程序書中明定各測試點之容許誤差。</dd>
</dl>
</details>
</section>

<section><h3>試車前條件</h3>
<p class="gist">開機前要確認：箱體氣密通過、存水彎灌滿水、壓差計歸零、感測器校正好、風門連鎖正確。</p>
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
<details class="more"><summary>展開：試車前安全檢查注意</summary>
<dl class="spec">
<dt>避震與風門連鎖</dt><dd>啟動風機前務必拆除風機段運輸固定螺栓、檢查避震器限位間隙，並確認出口與外氣風門完全開啟後始可送電。</dd>
</dl>
</details>
</section>

<section><h3>單機試車與 TAB</h3>
<p class="gist">逐台確認風機轉向和振動、記錄濾網初壓損，並用風門模擬髒網阻力，驗證設計風量。</p>
${HV.fig.flow([
  {t:'風機點動升頻', sub:'轉向·電流·振動'},
  {t:'風量量測', sub:'皮托管橫移比對曲線'},
  {t:'記錄初阻力', sub:'建立濾網更換基準'},
  {t:'盤管閥與加濕', sub:'水量平衡·噴霧無濕點'},
  {t:'模擬終阻力', sub:'遮擋確認 VFD 達標', hold:true}
],{label:'MAU 單機試車與 TAB 五步驟流程'})}
<details class="more"><summary>展開：六步驟單機試車程序與無塵室 TAB 偏差要求</summary>
<ol class="flow">
<li><b>風機</b>點動確認轉向；逐步升頻，記錄頻率、電流、振動、異音；風機牆逐台確認</li>
<li><b>風量量測</b>以風管皮托管橫移或箱內盤管下游多點風速平均 × 面積；與風機曲線比對</li>
<li><b>濾網阻力</b>記錄各段初阻力，作為日後更換基準</li>
<li><b>盤管與閥</b>控制閥行程、水量平衡、出風溫度反應</li>
<li><b>加濕</b>水洗泵、噴嘴噴灑型態、補排水；或蒸汽加濕器產量與吸收距離（下游無濕點）</li>
<li><b>模擬終阻力</b>以風門或遮擋模擬濾網終阻力，確認 VFD 可維持設計風量</li>
</ol>
<p>TAB 依 ASHRAE Standard 111 或 NEBB / AABC 程序；風量容許偏差依規格（無塵室 MAU 常要求只能多不能少）<span class="tag">依案場</span>。詳見 <a href="#flowtab">TAB</a>。</p>
</details>
</section>

<section><h3>系統功能與控制邏輯測試</h3>
<p class="gist">實測夏季和冬季的露點控制、並聯風管壓力控制和備援切換、防凍連鎖、水洗排放，以及停電復電。</p>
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
<details class="more"><summary>展開：多台並聯切換與弱電審查邊界</summary>
<dl class="spec">
<dt>備援切換測試</dt><dd>人為切斷一台運轉中 MAU 模擬故障，計時備援台自動開啟出口風門並升頻至穩定主風管壓力之恢復時間。</dd>
</dl>
</details>
</section>

<section><h3>HEPA 測漏與驗收標準</h3>
<p class="gist">完成 ISO 14644-3 的 HEPA 測漏和 AMC 採樣；驗收看箱體氣密、控溫精度 ±0.5 K，以及完整報告。</p>
<details class="more"><summary>展開：HEPA/AMC 測漏要求與五大驗收標準明細</summary>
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
</details>
</section>


<div class="recall"><p>在單機試車與 TAB 階段，為什麼要以風門或遮擋模擬「濾網終阻力」？</p><div>因為測試時濾網是乾淨的（初阻力），若不模擬終阻力就無法驗證風機與 VFD 在未來濾網變髒時是否還有足夠轉速餘裕維持設計風量。</div></div>
<div class="recall"><p>MAU 系統功能測試在冬季模式下，為什麼必須確認「預熱閥與冷卻閥不同時開啟」？</p><div>同時開啟代表一邊加熱一邊冷卻互相抵消，不僅浪費能源還會造成控制邏輯打架與出口露點震盪。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>試車前須完成箱體氣密測試、存水彎灌水、壓差計歸零與風門連鎖確認。</li>
<li>TAB 時記錄各段濾網初阻力作基準，並模擬濾網終阻力驗證 VFD 仍可達設計風量。</li>
<li>L4 功能測試須驗證夏冬露點控制（±0.5 K）、季節切換遲滯與預熱/冷卻不衝突。</li>
<li>多台並聯須實測單台故障時備援台自動投入、出口風門連動與主風管壓力恢復時間。</li>
<li>HEPA 安裝後依 ISO 14644-3 執行掃描測漏，並收回氣密、TAB 與初阻力紀錄驗收。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 0、Guideline 1.1；ASHRAE Standard 111（TAB）；ISO 14644-3（無塵室測試方法，含濾網安裝測漏）；EN 1886</p>
<p class="src">AMCA 204、ISO 14694。控制精度為常見規格值。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>壓差異常低也要警覺</b>終壓損通常是初壓損的 2 倍左右；壓差突然偏低，多半是濾網破了、脫落或空氣繞過去。</div>
  <div><b>化學濾網不看壓差</b>吸附型化學濾網的壽命看吸附容量，要用出口 AMC 濃度或腐蝕試片來判斷何時換。</div>
  <div><b>過渡季要設控制死區</b>外氣露點接近設定值時，冷卻和加熱會交替動作、互相抵消，要設死區避免浪費。</div>
</div>

<div class="nums">
  <div class="num"><b>約 2×</b><span>濾網終阻力更換基準</span><small>常為初阻力約 2 倍或依廠商建議（經驗值）</small></div>
</div>

<section><h3>日常紀錄與趨勢</h3>
<p class="gist">每天追蹤出口露點和閥位、各段濾網壓差上升的速度、風機頻率，以及水洗水的導電度。</p>
${HV.fig.compare(
  {ok:null, title:'風壓與機械趨勢', lines:['出口露點偏離時先看冰水閥位是否全開','各段壓差看上升速率，異常偏低防旁通','同風量下風機頻率上升 = 系統阻力增加']},
  {ok:null, title:'氣相、加濕與水側趨勢', lines:['化學濾網看出口 AMC 或 ISA-71.04 試片','水洗段看導電度、補排水與噴嘴霧化','再熱盤管看熱回收水溫與熱量是否足夠']},
  {label:'MAU 維運日常趨勢兩大監控面向'}
)}
<details class="more"><summary>展開：六大日常紀錄項目與趨勢判讀說明</summary>
<dl class="spec">
<dt>出口露點 / 溫度</dt><dd>核心指標；趨勢偏離設定時先看閥位是否已全開</dd>
<dt>各段壓差</dt><dd>預濾、中效、化學濾網、HEPA、盤管；看上升速率，不只看當下值</dd>
<dt>風機</dt><dd>VFD 頻率、功率、振動；同風量下頻率逐漸上升 = 系統阻力增加</dd>
<dt>冰水 / 熱水</dt><dd>各盤管閥位、進出水溫、ΔT；再熱量（熱回收是否足夠）</dd>
<dt>加濕</dt><dd>水洗段導電度、排放量、補水量；蒸汽加濕器產量</dd>
<dt>化學濾網</dt><dd>出口 AMC 監測值或腐蝕試片；資料中心可參考 ISA-71.04 腐蝕等級與 ASHRAE TC 9.9 對銅、銀腐蝕速率的建議</dd>
</dl>
</details>
</section>

<section><h3>濾網壓差管理與更換</h3>
<p class="gist">依終壓損和耗電的平衡排程換微粒濾網；換 HEPA 後一定要重新測漏，而且要一台一台停機，維持無塵室正壓。</p>
<div class="call memo"><b>濾網管理兩鐵則</b>「勤換便宜預濾保護貴濾網」＋「壓差突然掉下來比壓差太高更危險」。</div>
<details class="more"><summary>展開：終阻力基準、能耗觀點、化學濾網與更換作業要點</summary>
<ul>
<li><b>更換基準</b>：以終阻力為上限（規格值或廠商建議），不是固定月份。終阻力設定常為初阻力的約 2 倍，或依廠商建議值 <span class="tag">經驗值</span>。</li>
<li><b>能耗觀點</b>：濾網越髒風機功率越高；預濾便宜、更換頻率可提高，以保護昂貴的中效、化學濾網與 HEPA。可用「濾網成本 vs 風機電費」找最佳更換點。</li>
<li><b>壓差異常低</b>：比壓差高更危險，代表濾網破損、脫落或框架旁通。</li>
<li><b>化學濾網</b>：壽命由濾材吸附容量決定，壓差不會反映；以出口濃度、試片或抽樣分析判斷更換時機。</li>
<li><b>更換作業</b>：無塵室 MAU 更換高效濾網後要重新測漏；並聯機組逐台停機更換，確認其他台可維持正壓。</li>
</ul>
</details>
</section>

<section><h3>定期保養</h3>
<p class="gist">照日、週、月、季、年做：看露點和壓差、管水洗段水質、量振動、巡檢箱體氣密。</p>
${HV.fig.timeline([
  {t:'每日', d:'露點壓差與警報'},
  {t:'每週', d:'水洗水質與凝水'},
  {t:'每月', d:'預濾水封與門墊'},
  {t:'每季', d:'振動軸承與閥動'},
  {t:'每年', d:'洗盤管與校露點'}
],{label:'MAU 定期保養五級週期'})}
<details class="more"><summary>展開：定期保養五級週期明細表</summary>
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
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">出口露點異常時，先比對感測器和冰水閥位；下游濾網受潮，要馬上檢查是不是帶水、除霧器有沒有問題。</p>
<div class="trap">
  <div><b>錯誤</b>看到濾網壓差長期維持低檔或突然下降，以為濾網很乾淨不必理會。</div>
  <div><b>後果</b>濾網已破損、脫落或框架旁通，未過濾粉塵直接灌入下游盤管與無塵室。</div>
  <div><b>正確</b>壓差異常偏低立即停機檢查濾網安裝壓條、密封墊與濾材完整性。</div>
</div>
<details class="more"><summary>展開：七大常見故障現象、可能原因與先檢查項目表</summary>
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
</details>
</section>

<section><h3>季節切換與長期停機</h3>
<p class="gist">換季前清洗盤管或測防凍；過渡季要設控制死區，避免冷熱互相抵消；備援 MAU 要定期輪流運轉。</p>
<details class="more"><summary>展開：換季檢查、過渡季死區與長期停機保護要點</summary>
<ul>
<li>換季前檢查：夏季前清洗除濕盤管、確認冰水溫度與熱回收；冬季前測試預熱、防凍連鎖與加濕。</li>
<li>過渡季外氣露點接近設定時，冷卻與加熱容易交替動作，控制邏輯要有死區與遲滯，避免「冷完又熱、熱完又冷」。</li>
<li>長期停機：關閉外氣風門、水洗段排空清洗、盤管視氣候防凍；重啟前確認濾網與水質。</li>
<li>備援 MAU 定期輪替運轉，確認可正常啟動與出口風門動作。</li>
</ul>
</details>
</section>


<div class="recall"><p>為什麼化學濾網不能像微粒濾網一樣，用「壓差上升」來判斷是否該更換？</p><div>因為化學濾網的壓差只隨風速決定，不會隨吸附氣體飽和而上升；必須靠出口 AMC 監測、腐蝕試片或抽樣分析判斷剩餘壽命。</div></div>
<div class="recall"><p>當 MAU 某段微粒濾網的壓差讀值比平常異常偏低時，代表什麼警訊？</p><div>這比壓差過高更危險，通常代表濾網破損、脫落或框架旁通，未過濾空氣正直接流向下游。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>每日監控出口露點、各段壓差上升速率、風機頻率與水洗段導電度。</li>
<li>微粒濾網以終阻力（常約初阻力 2 倍）排程更換，壓差異常偏低須立即查旁通或破損。</li>
<li>化學濾網壽命須依出口 AMC 濃度或腐蝕試片判斷；更換 HEPA 後須重新測漏。</li>
<li>每年清洗盤管與水洗段、校正露點感測器並檢查檢修門墊片與箱體密封。</li>
<li>過渡季控制邏輯須設死區與遲滯防冷熱打架，備援機須定期輪替運轉。</li>
</ol>
</section>
<p class="src">出處：ASHRAE/ACCA Standard 180</p>
<p class="src">ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」「Clean Spaces」</p>
<p class="src">ISA-71.04（電子設備環境腐蝕等級）；ASHRAE TC 9.9 資料中心氣體污染指引；ISO 16890。濾網終阻力倍數與週期為經驗值。</p>`
});
