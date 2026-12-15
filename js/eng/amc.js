/* 化學濾網 AMC：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('amc',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>四類污染先分清楚</b>依 ISO 14644-8 和 SEMI F21 定義 MA / MB / MC / MD 的目標氣體，不能只寫「裝化學濾網」。</div>
  <div><b>外氣和室內兩層防護</b>MAU 用較高風速攔截外氣突波，FFU / RCU 用低壓損處理室內逸散，兩者都要算進終期靜壓。</div>
  <div><b>飽和時壓損不會變</b>化學濾網壽命看 EBCT 和穿透曲線；也要避免濕度超過 70% RH，或被盤管帶水打濕。</div>
</div>

<div class="nums">
  <div class="num"><b>1.5–2.5 m/s</b><span>MAU 迎風面風速</span><small>V-bank 或深床式設計（經驗值）</small></div>
  <div class="num"><b>0.35–0.5 m/s</b><span>FFU 段面風速</span><small>受限 FFU 靜壓裕度（經驗值）</small></div>
  <div class="num"><b>&gt; 70 % RH</b><span>物理吸附衰退門檻</span><small>水分子競爭活性碳微孔（經驗值）</small></div>
  <div class="num"><b>0.372 m²</b><span>610×610 mm 迎風面積</span><small>標準單片換算面風速基準（常見規格）</small></div>
</div>

<section><h3>AMC 分類與無塵室製程風險</h3>
<p class="gist">微粒濾網對氣體分子沒有用，必須依 MA 酸、MB 鹼、MC 有機物、MD 摻雜劑四類配置化學濾材。</p>
${HV.fig.layers([
  {t:'MA 酸性', sub:'HF/HCl/NOx · 腐蝕霧化', color:'var(--hot)'},
  {t:'MB 鹼性', sub:'NH₃/胺類 · 光阻異常', color:'var(--warn)'},
  {t:'MC 有機物', sub:'VOC/矽氧烷 · 有機膜', color:'var(--brand)'},
  {t:'MD 摻雜劑', sub:'B/P/As · 改變電性', color:'var(--dp)'}
],{label:'ISO 14644-8 / SEMI F21 四大 AMC 污染分類'})}
<details class="more"><summary>展開：AMC 四大分類、典型物質、來源與製程風險對照表</summary>
<p>氣態分子污染物（AMC）依 ISO 14644-8 與 SEMI F21 分為四類，粒狀濾網（HEPA / ULPA）對氣體分子完全無效，必須依據製程敏感度與污染來源配置化學濾網。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>分類</th><th>典型物質</th><th>主要來源</th><th>製程風險</th></tr></thead>
<tbody>
<tr><td><b>MA（酸性）</b></td><td>HF、HCl、SO₂、NOx、Cl₂</td><td>外氣工業區廢氣、酸洗與濕式蝕刻逸散</td><td>金屬導線腐蝕、光罩霧化（Haze）</td></tr>
<tr><td><b>MB（鹼性）</b></td><td>NH₃、胺類、NMP、TMAH</td><td>外氣、混凝土/建材釋氣、顯影與剝離製程</td><td>中和光阻酸催化劑，造成微影圖案異常</td></tr>
<tr><td><b>MC（凝結性有機物）</b></td><td>高沸點 VOCs、矽氧烷、DOP</td><td>外氣、密封膠條、潤滑油、塗佈溶劑</td><td>鏡片與晶圓表面形成有機膜、附著不良</td></tr>
<tr><td><b>MD（摻雜劑）</b></td><td>B、P、As 化合物（BF₃、PH₃ 等）</td><td>離子佈植、擴散機台逸散或維修</td><td>非預期摻雜改變元件電性</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>設置位置：MAU 與 FFU 的分工</h3>
<p class="gist">用「MAU 集中攔截外氣 ＋ FFU / RCU 在室內末端保護」的兩層架構，並裝在預過濾之後、濕度穩定的位置。</p>
${HV.fig.compare(
  {ok:null, title:'MAU 外氣空調箱段', lines:['處理外氣高濃度與突波污染','V-bank 或深床式（Deep Bed）','面風速約 1.5–2.5 m/s','須設於 MERV 13 預過濾後、避帶水']},
  {ok:null, title:'FFU / RCU 循環段', lines:['處理室內人員、建材與機台逸散','低壓損折疊式或蜂巢複合濾網','面風速約 0.35–0.5 m/s','受限 FFU 靜壓裕度，壓損須嚴控']},
  {label:'MAU 與 FFU 化學濾網設置分工對照'}
)}
<details class="more"><summary>展開：三層設置位置比較表與 MAU 段位擺放順序</summary>
<p>無塵室 AMC 防護通常採「外氣集中攔截 + 室內末端保護」的雙層架構，不能只靠單一位置承擔全部負荷。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>設置位置</th><th>處理對象</th><th>常見型式</th><th>設計重點</th></tr></thead>
<tbody>
<tr><td><b>MAU 外氣空調箱</b></td><td>外氣帶入的高濃度與突波污染</td><td>V-bank 模組或深床式（Deep Bed）</td><td>迎風面風速較高（常見約 1.5–2.5 m/s <span class="tag">經驗值</span>）；須設於預過濾後，避免粉塵堵死微孔</td></tr>
<tr><td><b>FFU / RCU 循環段</b></td><td>室內人員、建材與機台逸散的微環境污染</td><td>低壓損折疊式或蜂巢複合濾網</td><td>受限於 FFU 風機靜壓裕度，面風速低（常見約 0.35–0.5 m/s <span class="tag">經驗值</span>），壓損須嚴格受控</td></tr>
<tr><td><b>機台局部（EFEM）</b></td><td>極敏感製程（如微影機台）</td><td>專用薄型複合化學濾網</td><td>由機台廠或業主依潔淨等級（如 ISO Class）與機台規範指定</td></tr>
</tbody></table></div>
<div class="call tip"><b>MAU 段位擺放順序</b>化學濾網應設於<b>預過濾網（MERV 8 / 13 以上）之後</b>與<b>濕度穩定區</b>，避免大粒徑粉塵覆蓋吸附孔隙，並防止冷卻盤管後方液滴帶水（carryover）直接打濕濾材。</div>
</details>
</section>

<section><h3>選型計算：面風速、EBCT 與壓損</h3>
<p class="gist">EBCT 決定單次去除率和穿透壽命；壓損大約隨面風速的 1.5–1.8 次方上升，要算進終期壓損。</p>
<div class="call memo"><b>段位防護口訣</b>「前有 MERV 13 擋灰、後離盤管防帶水、算進終壓保風量」，缺一就會提早失效。</div>
<details class="more"><summary>展開：面風速、EBCT、風機軸功率公式與 36,000 m³/h 算例</summary>
<p>化學濾網的關鍵設計參數是<b>空床滯留時間（EBCT）</b>與<b>初始 / 終期壓損</b>：</p>
<dl class="spec">
<dt>風量與面風速</dt><dd><code>Q [m³/h] = A<sub>face</sub> [m²] × v [m/s] × 3,600</code>（標準單片 610×610 mm 迎風面積約 0.372 m²）</dd>
<dt>空床滯留時間</dt><dd><code>EBCT [s] = V<sub>media</sub> / Q = L<sub>eff</sub> [m] / v [m/s]</code>；EBCT 越大，單次去除率越高且穿透時間越長</dd>
<dt>壓損與風機耗電</dt><dd><code>P [kW] = Q [m³/s] × ΔP [Pa] / (1,000 × η<sub>fan</sub>)</code>；壓損隨面風速約呈 1.5–1.8 次方增加</dd>
</dl>
<p><b>算例</b>：某 MAU 處理風量 36,000 m³/h（10 m³/s），若化學濾網壓損為 180 Pa、風機全壓效率 65%，則化學濾網造成的額外風機軸功率為 <code>10 × 180 / (1,000 × 0.65) ≈ 2.77 kW</code>（全年 8,760 小時約耗電 24,265 kWh）。若設計時未計入此壓損，MAU 風量將不足。</p>
</details>
</section>

<section><h3>化學濾網能用多久：從 ppb 算到更換月數，以及旁通的代價</h3>
<p class="gist">壽命 =「濾材能吃下的污染物質量」÷「每年進來的污染物質量」；化學濾網飽和時壓損不會上升，所以壽命只能靠計算加下游監測，不能看壓差錶。</p>
${HV.fig.flow([
  {t:'ppbv → µg/m³', sub:'× 分子量 ÷ 24.45'},
  {t:'年負荷', sub:'濃度×風量×時數'},
  {t:'濾材可用容量', sub:'質量×容量×可用%'},
  {t:'壽命', sub:'可用容量 ÷ 年負荷'},
  {t:'旁通修正', sub:'η_eff = (1−b)·η'}
],{label:'化學濾網壽命與旁通估算五步'})}
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 290" style="width:100%;min-width:500px;height:auto" role="img" aria-label="化學濾網穿透曲線示意：出口濃度比在 13.7 個月達 10% 需更換，27.4 個月約一半穿透；壓損整段幾乎不變">
${(()=>{const X=t=>60+t/40*480,Y=y=>230-y*190,f=t=>0.02+0.98/(1+Math.exp(-(t-27.4)/5.66));
let d='';for(let t=0;t<=40;t+=0.5)d+=(d?'L':'M')+X(t).toFixed(1)+' '+Y(f(t)).toFixed(1);
let s='<path d="M60 30V230H540" fill="none" stroke="var(--ink)" stroke-width="1.2"/>';
s+='<g font-size="10.5" fill="var(--mute)" text-anchor="end">'+[0,0.25,0.5,0.75,1].map(y=>'<text x="54" y="'+(Y(y)+4)+'">'+Math.round(y*100)+'%</text>').join('')+'</g>';
s+='<g font-size="10.5" fill="var(--mute)" text-anchor="middle">'+[0,10,20,30,40].map(t=>'<text x="'+X(t)+'" y="246">'+t+'</text>').join('')+'</g>';
s+='<text x="64" y="22" font-size="11" fill="var(--mute)">出口 ÷ 進口濃度</text><text x="540" y="270" font-size="11" fill="var(--mute)" text-anchor="end">運轉月數</text>';
s+='<path d="M60 '+Y(0.1)+'H540" stroke="var(--hot)" stroke-dasharray="4 4"/><text x="66" y="'+(Y(0.1)-6)+'" font-size="10.5" fill="var(--hot)">更換門檻：出口 10%（去除率 90%）</text>';
s+='<path d="M60 '+Y(0.93)+'H540" stroke="var(--mute)" stroke-width="2"/><text x="64" y="'+(Y(0.93)-6)+'" font-size="10.5" fill="var(--mute)">壓損：從新到穿透幾乎不變，壓差錶看不出來</text>';
s+='<path d="'+d+'" fill="none" stroke="var(--brand)" stroke-width="2.6"/>';
s+='<path d="M'+X(13.7)+' '+Y(0.1)+'V230" stroke="var(--hot)" stroke-width="1.4"/><circle cx="'+X(13.7)+'" cy="'+Y(0.1)+'" r="5" fill="var(--hot)"/><text x="'+(X(13.7)+6)+'" y="'+(Y(0.1)+30)+'" font-size="11" font-weight="700" fill="var(--hot)">13.7 個月換</text>';
s+='<path d="M'+X(27.4)+' '+Y(0.5)+'V230" stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="3 3"/><text x="'+(X(27.4)+6)+'" y="'+(Y(0.5)+4)+'" font-size="10.5" fill="var(--brand)">27.4 個月：容量用滿的理論時間</text>';
s+='<text x="'+X(13.7)+'" y="'+(Y(0.1)+60)+'" font-size="10.5" fill="var(--mute)">13.7 ÷ 27.4 ≈ 50%：這就是「可用比例」</text>';
return s})()}
</svg></div></div>
${HV.fig.bars([
  ['旁通 0%',2.0,'var(--ok)'],
  ['旁通 2%',2.36],
  ['旁通 5%',2.9,'var(--hot)']
],{unit:'ppbv',label:'上游 NH₃ 20 ppbv、濾材效率 90% 時的下游濃度'})}
<div class="call memo"><b>效率越高，越怕旁通</b>下游濃度 = 上游 × [(1 − b)(1 − η) + b]。η = 90% 時 2% 旁通讓下游多 18%；η = 99% 時同樣 2% 旁通，下游變成原本的 3 倍，旁通量比濾材本身漏的還多。</div>
<details class="more"><summary>展開：MAU 段 NH₃ 化學濾網壽命算例、Wheeler-Jonas 觀念與旁通計算</summary>
<p>條件：MAU 風量 <b>36,000 m³/h</b>（同上節算例），外氣 NH₃ 年平均 <b>20 ppbv</b>，去除率 <b>90%</b>，全年運轉 8,760 h。濃度、濾材質量與容量為示範值 <span class="tag est">⚠ 示範值：實際依外氣實測與原廠型錄</span>。</p>
<ol>
<li><b>濃度換算</b>：<code>C [µg/m³] = ppbv × M ÷ 24.45</code>（25 °C、1 atm，24.45 L/mol 為氣體莫耳體積）。NH₃ 分子量 17.03 → <code>20 × 17.03 ÷ 24.45 = 13.9 µg/m³</code>。同樣 20 ppbv 的 SO₂（M = 64.07）是 52.4 µg/m³：ppb 相同，質量負荷差將近 4 倍。</li>
<li><b>年負荷</b>：<code>13.9 µg/m³ × 36,000 m³/h × 0.90 × 8,760 h ≈ 3.95 kg/年</code>（每小時約 0.45 g）。</li>
<li><b>濾材可用容量</b>：14 片 610 × 610 mm 模組（面積 5.2 m²、面風速 1.92 m/s，落在 1.5–2.5 m/s 範圍），示範濾材共 300 kg，原廠 NH₃ 容量 3%（30 g/kg）。穿透發生在濾材完全飽和之前，示範只算 50% 可用 → <code>300 × 0.03 × 0.5 = 4.5 kg</code>。</li>
<li><b>壽命</b>：<code>4.5 ÷ 3.95 ≈ 1.14 年 ≈ 13.7 個月</code>。外氣年平均若是 40 ppbv，壽命減半約 6.8 個月；所以<b>壽命要用年平均濃度算，去除率要用尖峰濃度驗</b>，兩件事不要混在一起。</li>
<li><b>EBCT 檢核</b>：濾材體積以堆積密度 500 kg/m³ <span class="tag est">⚠ 依型錄</span> 計為 0.6 m³，<code>EBCT = 0.6 ÷ 10 m³/s = 0.06 s</code>，要和原廠在 90% 去除率下要求的 EBCT 比對；不夠就要加深濾床或降低面風速。</li>
</ol>
<ul>
<li><b>Wheeler-Jonas 觀念</b>（物理吸附，常用於活性碳）：<code>穿透時間 = 化學計量時間 − 傳質區修正</code>。前項就是上面的「容量 ÷ 負荷」；後項和濾床深度、吸附速率、要求的出口濃度有關，出口要求越嚴，可用比例越低。實務上原廠多用加速穿透試驗曲線換算，不必自己解方程式；審查時要確認換算用的進氣濃度、溫濕度和本案一致。</li>
<li><b>旁通（框體縫、墊片、刀口沒壓實）</b>：總效率 <code>η_eff = (1 − b) × η</code>。上游 20 ppbv、η = 90%：無旁通下游 2.0 ppbv；b = 2% → <code>20 × (0.98 × 0.10 + 0.02) = 2.36 ppbv</code>；b = 5% → 2.9 ppbv。若 η = 99%：無旁通 0.2 ppbv，b = 2% → <code>20 × (0.98 × 0.01 + 0.02) = 0.60 ppbv</code>，變成 3 倍。</li>
<li><b>為什麼要算這些</b>：化學濾網用到飽和時壓損幾乎不變，壓差錶看不出來；用估算壽命排更換計畫，再用下游採樣或腐蝕試片確認提前穿透（見 <a href="#amc/ops">維運故障</a>）。</li>
</ul>
</details>
</section>

<div class="recall"><p>同一台 MAU，外氣 NH₃ 年平均從 20 ppbv 變成 40 ppbv，化學濾網壽命會怎樣？設計時壽命和去除率分別用哪一種濃度？</p><div>年負荷加倍，壽命約減半（本例 13.7 → 6.8 個月）。壽命用年平均濃度計算，去除率與出口濃度用尖峰濃度檢核。</div></div>
<div class="recall"><p>濾材效率 99% 的化學濾網，框體有 2% 旁通，下游濃度變成幾倍？</p><div>下游 = 上游 × [(1 − 0.02)(1 − 0.99) + 0.02] ≈ 上游 × 0.0298，約為無旁通（上游 × 0.01）的 3 倍。效率越高，旁通的影響越大。</div></div>

<section><h3>濾材種類與溫濕度影響</h3>
<p class="gist">物理吸附在高溫、低濃度時容易脫附；極性的酸鹼氣體要選化學改質吸附劑或離子交換樹脂，並控制濕度。</p>
${HV.fig.tree({
  q:'目標氣體為非極性 VOCs (MC) 還是酸鹼氣 (MA/MB)？',
  yes:{t:'物理吸附（活性碳）或複合材',sub:'注意 >70% RH 競爭吸附與高溫脫附'},
  no:{q:'要求極低壓損與低釋氣（FFU）？', yes:{t:'離子交換樹脂 / 複合濾材',sub:'反應快 · 壓損低 · 成本較高'}, no:{t:'浸漬改質活性碳 / 氧化鋁',sub:'不可逆中和 · 藥劑耗盡即失效'}}
},{label:'AMC 化學濾材選型決策樹'})}
<details class="more"><summary>展開：三大濾材特性、溫濕度限制與規格書重點</summary>
<ul>
<li><b>物理吸附（未改質活性碳）</b>：靠凡德瓦力吸附有機物（MC），對小分子極性氣體（NH₃、HF）吸附力極弱；且溫度升高或進氣濃度降低時會發生<b>脫附（desorption）</b>。</li>
<li><b>化學吸附（浸漬改質活性碳 / 氧化鋁）</b>：透過酸/鹼改質劑與目標氣體中和反應，反應不可逆、不易脫附，但藥劑消耗後即失效。</li>
<li><b>離子交換樹脂 / 複合濾材</b>：反應速度快、壓損較低且低釋氣（low outgassing），常用於 FFU 與高階製程段，成本較高。</li>
<li><b>溫濕度限制</b>：相對濕度過高（例如 &gt; 70% RH <span class="tag">經驗值</span>）會使水分子競爭活性碳微孔，降低 VOCs 吸附容量，但部分酸鹼化學反應反而需要適量水氣參與，選型須依原廠溫濕度修正曲線。</li>
</ul>
<h4>規格書重點與上下游界面</h4>
<ul>
<li><b>目標物與濃度條件</b>：明確列出設計進氣濃度（ppbv）、出口要求濃度或單次去除效率（%），以及預期更換壽命（如 12 個月 <span class="tag">依案場</span>）。</li>
<li><b>旁通洩漏率（Bypass Leakage）</b>：框體與濾網間須有完整氣密墊片或刀口密封，防止未處理空氣旁通。</li>
<li><b>自身釋氣（Outgassing）</b>：濾網框體膠條、密封膠本身不可釋放矽氧烷、胺類或有機酸，避免「邊過濾邊污染」。</li>
<li><b>靜壓界面</b>：MAU 與 FFU 風機選型須將化學濾網的<b>終期壓損</b>（而非僅初始壓損）納入機外靜壓計算。</li>
</ul>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">四大設計錯誤：沒指定目標氣體和濃度、FFU 漏算化學濾網壓損、盤管帶水打濕濾網、前面沒有預過濾。</p>
<div class="trap">
  <div><b>錯誤</b>規格書只寫「裝設化學濾網」，未定義目標氣體（MA/MB/MC）、濃度與壽命。</div>
  <div><b>後果</b>廠商以最便宜的通用未改質活性碳送審，對 NH₃ 與酸性氣體幾乎無效。</div>
  <div><b>正確</b>依外氣實測與製程需求，分區定義目標物、進氣濃度（ppbv）、效率與壽命。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>FFU 未預留化學濾網壓損，或 MAU 化學濾網直接裝在檔水不良的盤管後方。</div>
  <div><b>後果</b>FFU 風速掉標；MAU 活性碳受潮結塊、壓損暴增並孳生異味。</div>
  <div><b>正確</b>合併計入化學與 ULPA 終期壓損，且上游設 MERV 13 並確保盤管除霧防帶水。</div>
</div>
<details class="more"><summary>展開：完整四項常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>只寫「裝設化學濾網」，未定目標氣體與濃度</td><td>廠商以最便宜的通用活性碳送審，對 NH₃ / 酸性氣體幾乎無效</td><td>依外氣量測與製程需求，分區定義 MA/MB/MC 目標物、進氣濃度與壽命基準</td></tr>
<tr><td>FFU 未預留化學濾網壓損裕度</td><td>加裝濾網後風速與換氣次數（ACH）掉標</td><td>FFU 選型時把化學濾網壓損＋ULPA 終期壓損合併計入靜壓曲線</td></tr>
<tr><td>MAU 化學濾網裝在檔水板不良的盤管正後方</td><td>水滴帶入使活性碳受潮結塊、壓損暴增並孳生異味</td><td>確保除霧/檔水設計，或將化學濾網設於盤管後且確保充分混風與除濕後段</td></tr>
<tr><td>外氣未設預過濾直接進化學濾網</td><td>微粒堵塞濾材表面孔隙，吸附壽命大幅縮短</td><td>上游配置至少 MERV 13（或同級）袋式/折疊粒狀濾網保護</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼不能用一般未改質活性碳來處理無塵室的氨氣（NH₃）或酸氣（HF）？</p><div>未改質活性碳靠物理吸附，對小分子極性氣體吸附力極弱且易脫附；必須選用經酸鹼改質的化學吸附濾材或離子交換樹脂進行不可逆中和反應。</div></div>
<div class="recall"><p>在 MAU 空調箱中，化學濾網為什麼必須設在 MERV 13 預過濾之後且遠離盤管帶水區？</p><div>粉塵會覆蓋濾材吸附微孔使壽命驟減，而盤管液滴帶水（carryover）會讓活性碳受潮結塊、壓損暴增並使水分子競爭孔隙降低 VOCs 吸附力。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>依 ISO 14644-8 與 SEMI F21 定義 MA/MB/MC/MD 目標氣體、ppbv 濃度與壽命，不可籠統選型。</li>
<li>MAU 迎風面風速常見 1.5–2.5 m/s，FFU 段面風速常見 0.35–0.5 m/s，兩者皆須將終期壓損計入風機靜壓。</li>
<li>物理吸附活性碳遇高溫低濃會脫附，且 &gt; 70% RH 效率衰退；酸鹼極性氣須採化學改質或離子交換濾材。</li>
<li>MAU 化學濾網須設於 MERV 13 以上預過濾之後與濕度穩定區，嚴防盤管帶水。</li>
<li>規格書須明確要求旁通洩漏控制與低自身釋氣（Outgassing），防止邊過濾邊污染。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-8；SEMI F21；IEST-RP-CC008 / CC034；ASHRAE Handbook；Wheeler-Jonas 吸附床穿透方程式。面風速與濕度限值為經驗值，依型錄與案場。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>不接受只附碘值報告</b>要附全尺寸模組依 ISO 10121-1 或 ASHRAE 145.2 做的目標氣體穿透報告。</div>
  <div><b>查加速測試怎麼換算</b>用高濃度加速測試推估現場 ppbv 等級的壽命時，要寫清楚假設和保守係數。</div>
  <div><b>採樣口和無矽膠材料</b>上下游要預留 PTFE / SUS 採樣口；框體和密封膠要通過釋氣（Outgassing）測試。</div>
</div>

<div class="nums">
  <div class="num"><b>5–10 %</b><span>常見穿透終點定義</span><small>出口濃度達進口比例（依案場）</small></div>
  <div class="num"><b>≥ MERV 13</b><span>上游預過濾保護等級</span><small>防止粉塵堵塞吸附微孔（經驗值）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">化學濾網送審不能只交型錄，要有第三方的全尺寸模組測試、壽命推估和釋氣證明。</p>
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
<p class="gist">核對：測試時的面風速和溫濕度條件、穿透終點怎麼定義、ppbv 壽命用了什麼保守係數、材料不含矽膠釋氣。</p>
${HV.fig.flow([
  {t:'測試條件', sub:'風速溫濕對齊案場'},
  {t:'目標氣體', sub:'涵蓋 MA/MB/MC'},
  {t:'壽命換算', sub:'ppbv 濃度與安全係數'},
  {t:'壓損回饋', sub:'納入 MAU/FFU 靜壓'},
  {t:'釋氣查核', sub:'無矽氧烷硼磷胺', hold:true}
],{label:'化學濾網性能報告五步審查流程'})}
<ul class="chk">
<li>測試條件（面風速、溫度、相對濕度）是否與案場設計條件相符，或已提供修正說明<small>常見錯誤：報告以極低風速測試高去除率，但案場高風速運轉</small></li>
<li>穿透終點（Breakthrough endpoint，例如出口濃度達進口 5% 或 10%）定義是否符合規格要求</li>
<li>壽命計算所用之進氣濃度（ppbv）是否涵蓋廠區外氣實測峰值與安全裕度</li>
<li>壓損值是否已納入 MAU / FFU 風機靜壓計算表並交叉比對</li>
<li>確認無使用含矽（silicone）密封膠條或易釋氣黏著劑</li>
</ul>
<details class="more"><summary>展開：ISO 10121-1 與 ASHRAE 145.2 加速測試換算說明</summary>
<div class="call std"><b>標準測試差異</b>ISO 10121-1 與 ASHRAE 145.2 用於評估全尺寸濾網模組在特定挑戰濃度下的去除率與穿透曲線；送審時應要求廠商說明「高濃度加速測試」換算至「案場低濃度（ppbv 級）」的壽命推估模型與保守係數。</div>
</details>
</section>

<section><h3>圖面與密封界面審查</h3>
<p class="gist">確認：有抽出維修的通道、上下游 PTFE / SUS 採樣口、框體滿焊密封，以及 MAU 裡各段的順序。</p>
<ul class="chk">
<li>濾網安裝段在 MAU 或風箱內是否有足夠維修通道與抽出空間</li>
<li>濾網上下游是否均預留<b>氣體採樣口（sampling port）</b>與壓差測壓孔<small>採樣管材質應為不鏽鋼或 PTFE 等低吸附材質，不可用一般軟質 PVC</small></li>
<li>固定框體焊接或拼接處是否要求氣密滿焊或打膠密封，防止空氣旁通</li>
<li>MAU 內化學濾網與上下游段位（預過濾、冷卻盤管、風機）之相對位置正確</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見範例</h3>
<p class="gist">只附碘值、測試氣體和目標氣體不符、缺釋氣報告或漏畫採樣口，直接退件要求補齊。</p>
${HV.fig.compare(
  {ok:false, title:'送審高頻退件缺漏', lines:['只附原料碘值，無整片模組測試','微影區管 NH₃ 卻僅附甲苯報告','缺框體膠條 Outgassing 測試報告','圖面漏標上下游 PTFE/SUS 採樣口']},
  {ok:true, title:'業主端意見寫法重點', lines:['要求 ISO 10121 / ASHRAE 145.2 報告','要求針對指定目標氣體之效率與壽命','要求證明無矽氧烷或有機酸釋氣','要求標註採樣口位置與低吸附管材']},
  {label:'化學濾網送審常見缺漏與意見對應'}
)}
<div class="trap">
  <div><b>錯誤</b>審查時只看原料活性碳「碘值」高就核可，未核對整片模組測試與測試面風速。</div>
  <div><b>後果</b>原料碘值無法反映壓損、旁通與改質效果，且低風速報告在案場高風速下瞬間穿透。</div>
  <div><b>正確</b>要求全尺寸模組依 ISO 10121 / ASHRAE 145.2 于對應風速與目標氣體下之測試報告。</div>
</div>
<details class="more"><summary>展開：五大常見缺漏與業主口吻審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>僅附活性碳原料碘值，無整片模組測試報告</td><td>未見全尺寸化學濾網模組依 ISO 10121 或 ASHRAE 145.2 之去除效率與穿透測試報告，請補充送審。</td></tr>
<tr><td>測試氣體未涵蓋設計目標物</td><td>本案微影區主要管制氨氣（MB），送審報告僅提供甲苯測試數據，請補充針對 NH₃ 之改質濾材性能與壽命估算。</td></tr>
<tr><td>未附自身釋氣（Outgassing）證明</td><td>請貴公司補充濾網框體、膠條及黏著劑之 Outgassing 測試報告，確認無矽氧烷或有機酸釋放風險。</td></tr>
<tr><td>圖面未標示上下游氣體採樣口</td><td>請於化學濾網段上下游圖面標註採樣口位置，並說明採樣管線材質（應採用低吸附材質）。</td></tr>
<tr><td>未檢核終期壓損對 FFU 風量影響</td><td>請將本化學濾網壓損納入 FFU 靜壓工作點檢核，確認滿載時仍可維持設計面風速。</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>審查化學濾網測試報告時，為什麼必須核對「測試面風速」與「高濃度加速測試換算模型」？</p><div>部分報告以極低面風速測出高去除率，但案場高風速下 EBCT 縮短會使效率驟降；且高濃度加速測試須有保守模型才能推估 ppbv 級實際壽命。</div></div>
<div class="recall"><p>為什麼圖面審查時必須確認上下游採樣管採用不鏽鋼或 PTFE，而非一般軟質 PVC？</p><div>軟質 PVC 會吸附目標氣體（如 NH₃）或自身釋放有機物污染樣氣，導致現場驗收與日常監測數據嚴重失真。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>拒絕僅附原料碘值之送審，須檢附全尺寸模組依 ISO 10121-1 或 ASHRAE 145.2 之測試報告。</li>
<li>核對測試氣體是否涵蓋設計目標物（MA/MB/MC），並比對面風速與溫濕度條件。</li>
<li>要求廠商說明高濃度加速測試換算至案場 ppbv 級的壽命模型與保守係數。</li>
<li>審查材料 Outgassing 報告，確認框體膠條與黏著劑不含矽氧烷、胺類或硼磷逸散。</li>
<li>圖面須標示上下游採樣口（PTFE / 不鏽鋼管）與壓差孔，並確認終期壓損納入風機靜壓。</li>
</ol>
</section>
<p class="src">出處：ISO 10121-1 / -2；ASHRAE Standard 145.1 / 145.2；業主方送審審查實務。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>油漆溶劑揮發完才拆封</b>化學濾網出廠有防潮密封，要等 EPOXY、油漆和風管吹掃都揮發完才拆封安裝。</div>
  <div><b>旁通 1–2% 就失效</b>固定框要滿打低釋氣密封膠，壓扣要均勻壓緊墊片，並照氣流箭頭方向安裝。</div>
  <div><b>採樣管用 PTFE / SUS</b>採樣口避開彎頭的亂流；管線盡量短，用惰性材質，避免目標氣體被管壁吸附讓讀數失真。</div>
</div>

<div class="nums">
  <div class="num"><b>1–2 %</b><span>邊框旁通即嚴重降效</span><small>氣流繞過濾材使去除率大跌（經驗值）</small></div>
  <div class="num"><b>0 提早拆封</b><span>裝修期間包裝原則</span><small>暴露空氣即開始吸附耗壽（依型錄）</small></div>
</div>

<section><h3>施工安裝順序</h3>
<p class="gist">先裝框體、完成吹掃、裝好預過濾，停檢確認現場已經沒有溶劑揮發，才拆封安裝化學濾網。</p>
${HV.fig.flow([
  {t:'框體氣密', sub:'安裝固定框與封膠'},
  {t:'吹掃揮發', sub:'不裝濾網先吹掃'},
  {t:'裝預過濾', sub:'MERV 13 以上保護', hold:true},
  {t:'拆封裝填', sub:'無溶劑後依箭頭裝'},
  {t:'壓緊接管', sub:'鎖緊壓扣與採樣管'}
],{label:'化學濾網五步施工安裝流程'})}
<details class="more"><summary>展開：六步驟施工安裝詳細作業程序</summary>
<ol class="flow">
<li><b>框體安裝與氣密檢查</b>安裝化學濾網固定框（holding frame），檢查框體平整度與接縫密封</li>
<li><b>風管清潔與空調箱試吹掃</b>在<b>未裝入正式化學濾網</b>的情況下完成風管吹掃、油漆與溶劑揮發</li>
<li><b>粒狀預過濾安裝</b>裝設上游預過濾網（MERV 13 等級以上），確保進氣粉塵受控</li>
<li><b>化學濾網拆封與裝填</b>確認無塵室已達清潔條件後，於現場依序拆封並裝入化學濾網</li>
<li><b>壓緊與氣密檢核</b>鎖緊壓扣或刀口壓條，確認墊片均勻壓縮無縫隙</li>
<li><b>採樣口與壓差計連接</b>接妥上下游 PTFE / SUS 採樣管與壓差傳送器</li>
</ol>
</details>
</section>

<section><h3>進場檢驗與儲存保護</h3>
<p class="gist">保持原廠鋁箔防潮包裝、乾燥存放，核對保存期限，輕輕搖晃檢查有沒有大量碳粉漏出。</p>
<div class="call hold"><b>拆封裝填前 Hold Point</b>確認機房油漆、EPOXY 地坪、矽利康打膠及風管吹掃均已完成且通風揮發完畢，才可拆封裝入正式化學濾網；否則溶劑氣體會在數天內耗盡濾網壽命。</div>
<details class="more"><summary>展開：原封儲存、有效期限與顆粒散落檢查重點</summary>
<ul>
<li><b>原封防潮包裝</b>：化學濾網出廠皆為鋁箔或防潮氣密袋密封包裝。進場後須存放於乾燥室內，<b>嚴禁提早拆封</b>；一旦拆封暴露於空氣中，濾材即開始吸附水氣與環境氣體而消耗壽命。</li>
<li><b>外觀與保存期限</b>：檢查外箱有無破損、壓扁、受潮，核對出廠日期與有效保存期限。</li>
<li><b>顆粒散落檢查</b>：輕晃檢查有無異常大量碳粉或藥劑顆粒漏出（運輸震動破損）。</li>
</ul>
</details>
</section>

<section><h3>框體安裝與氣密防旁通</h3>
<p class="gist">照標籤箭頭方向安裝，固定框接縫滿打低釋氣密封膠，並逐片確認壓扣和墊片有密合。</p>
<details class="more"><summary>展開：氣流方向、旁通控制與墊片材質檢查要點</summary>
<ul>
<li><b>氣流方向</b>：依濾網標籤箭頭方向安裝（部分複合濾網有特定前後段順序，不可裝反）。</li>
<li><b>旁通控制</b>：即使僅有 1–2% 的邊框縫隙旁通，整體系統的 AMC 去除率就會大幅下降。固定框與牆面/箱體接縫須滿打低釋氣密封膠，濾網壓緊機構須逐片確認受力均勻。</li>
<li><b>墊片材質</b>：確認墊片無老化或壓偏，雙片併排處不可留間隙。</li>
</ul>
<h4>採樣管與壓差計安裝</h4>
<ul>
<li>上下游氣體採樣口應設於氣流均勻處，避開死角或剛經過彎頭的亂流區。</li>
<li>採樣管路應選用不鏽鋼或 PTFE（聚四氟乙烯）等惰性低吸附管材，長度盡量縮短且接頭氣密，避免目標氣體（如 NH₃）吸附在採樣管內壁造成量測失真。</li>
</ul>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">最常見的施工錯誤：太早拆封吸飽油漆 VOC、框體沒封膠造成旁通、誤用軟質 PVC 採樣管。</p>
<div class="trap">
  <div><b>錯誤</b>在 EPOXY 地坪、油漆或矽利康打膠未揮發前，就提早拆封裝入化學濾網。</div>
  <div><b>後果</b>濾網在數天內吸飽高濃度施工 VOC 與溶劑，尚未啟用即壽命耗盡。</div>
  <div><b>正確</b>嚴守 Hold Point，待裝修溶劑揮發與風管吹掃完成後才拆封裝填。</div>
</div>
<details class="more"><summary>展開：五大常見施工缺失與後果對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>裝修與油漆未完成即提早拆封安裝</td><td>濾網吸飽油漆 VOC 與溶劑，尚未正式運轉即失效</td></tr>
<tr><td>固定框接縫未封膠或壓扣未鎖緊</td><td>氣流旁通，出口濃度不降反升，無法通過驗收</td></tr>
<tr><td>上游未裝預過濾即試運轉風機</td><td>施工粉塵附著化學濾網表面，壓損升高且微孔堵塞</td></tr>
<tr><td>濾網方向裝反（多層複合型）</td><td>吸附順序錯亂，特定氣體去除率大幅下降</td></tr>
<tr><td>採樣管使用一般橡膠或軟質 PVC</td><td>樣氣被管壁吸附或污染，現場量測數據嚴重失真</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為什麼化學濾網進場後絕對禁止在「尚未裝機前」就提前拆開鋁箔防潮袋檢查或備料？</p><div>化學濾網一旦拆封暴露於空氣中，就會立即開始吸附環境水氣與揮發性氣體，導致正式啟用前就消耗大量吸附容量與壽命。</div></div>
<div class="recall"><p>多層複合型化學濾網如果氣流方向裝反，會造成什麼後果？</p><div>不同改質層是依特定吸附反應順序設計，裝反會使吸附順序錯亂，造成特定目標氣體去除率大幅下降。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>化學濾網須維持原廠鋁箔防潮包裝存放於乾燥室內，嚴禁在裝修揮發完成前拆封。</li>
<li>必須先完成無濾網風管吹掃，並裝妥 MERV 13 以上預過濾網，才可裝填化學濾網。</li>
<li>僅 1–2% 的邊框旁通即大幅降低去除率，固定框接縫須滿打低釋氣密封膠並逐片壓緊。</li>
<li>嚴格核對多層複合濾網之氣流箭頭方向，不可裝反，並確認墊片無壓偏留縫。</li>
<li>上下游採樣管須設於氣流均勻處並採用不鏽鋼或 PTFE 低吸附管材，不可用軟質 PVC。</li>
</ol>
</section>
<p class="src">出處：IEST-RP-CC008（Gas-Phase Adsorber Cells）；無塵室機電施工與潔淨度控管實務。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>先吹掃再採樣</b>正式採樣前，要在設計風量下吹掃，清掉包裝留下的粉塵，避免污染採樣儀器。</div>
  <div><b>每一類用不同方法採樣</b>MA / MB 用衝擊瓶加離子層析（IC）；MC 用多孔聚合物吸附管加 GC-MS，或線上 IMS。</div>
  <div><b>驗收看單次去除率</b>新裝濾網對目標氣體的單次去除率常見 ≥ 90–95%，室內背景濃度要達到 ISO 14644-8 等級。</div>
</div>

<div class="nums">
  <div class="num"><b>≥ 90–95 %</b><span>新裝單次去除率基準</span><small>依目標氣體與進氣濃度（經驗值）</small></div>
  <div class="num"><b>100 %</b><span>L1 COA 批號核對</span><small>防潮包裝與效期全數檢核（依案場）</small></div>
</div>

<section><h3>測試階段總覽（對應 Commissioning L1–L5）</h3>
<p class="gist">從 L1 出廠效能認證、L2 包裝和批號查驗、L3 壓差和檢漏，到 L4 / L5 上下游同步採樣驗證。</p>
${HV.fig.timeline([
  {t:'L1', d:'COA與認證報告'},
  {t:'L2', d:'防潮與效期查驗'},
  {t:'L3', d:'壓差與旁通檢查'},
  {t:'L4', d:'上下游同步採樣'},
  {t:'L5', d:'全廠AMC達標'}
],{label:'化學濾網 Commissioning L1–L5 測試階段軸'})}
<details class="more"><summary>展開：L1–L5 測試階段內容與見證分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>內容</th><th>誰做 / 誰見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>依 ISO 10121 / ASHRAE 145.2 抽測或提供同批號效能、壓損與 Outgassing 報告</td><td>原廠 / 第三方實驗室</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>包裝密封性、型號批號、保存期限、外觀無破損</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機檢查</b></td><td>濾網段靜壓差量測、氣流均勻度確認、框體目視與邊框洩漏檢查</td><td>承包商 / TAB，CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試</b></td><td>搭配 MAU / FFU 滿風量運轉下之壓差警報、上下游氣體採樣效率驗證</td><td>承包商 + 第三方檢測，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>全廠潔淨室運轉下各分區 AMC 濃度達標（依 ISO 14644-8 等級）</td><td>檢測機構，業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>出廠測試（L1）與到場檢驗（L2）</h3>
<p class="gist">核對每批的 COA 報告、真空防潮包裝和指示劑狀態，確認還在有效期限內，並依規定留存備樣。</p>
<ul class="chk">
<li>核對每批濾網之出廠檢驗報告（COA）與型號、尺寸、重量是否與送審相符</li>
<li>檢查真空 / 防潮包裝完整無漏氣，指示劑（如有）未變色</li>
<li>確認出廠日期在規格允許之保存期限內</li>
<li>依規格要求執行抽樣送驗（如必要時，於拆封時留存備樣供日後比對）</li>
</ul>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<p class="gist">確認：風機已達設計風量、溶劑作業已經結束、壓差計校驗完成、預過濾就位，吹掃後才採樣。</p>
<ul class="chk">
<li>MAU / FFU 風機已單機試車完成，風量可達設計值</li>
<li>潔淨室已達基本清潔狀態，室內所有油漆、膠合劑與清潔溶劑作業已結束</li>
<li>上下游壓差傳送器已校驗並接入 BMS，採樣口已安裝完成</li>
<li>預過濾網（MERV 13 等級以上）已安裝就定位</li>
</ul>
<div class="call hold"><b>啟動效能測試前</b>確認化學濾網已於設計風量下吹掃一段穩定時間（依原廠建議清除包裝微塵），再進行上下游氣體採樣，避免初裝粉塵影響採樣儀器。</div>
</section>

<section><h3>現場性能與洩漏測試步驟（L3–L4）</h3>
<p class="gist">照順序做：確認風量和壓損、檢查邊框旁通、上下游同步採樣，最後算出去除率 η。</p>
${HV.fig.flow([
  {t:'風量壓損', sub:'實測 ΔP 比對型錄'},
  {t:'旁通檢查', sub:'掃描邊框接縫'},
  {t:'同步採樣', sub:'IC / GC-MS / IMS'},
  {t:'計算效率', sub:'η = (Cin-Cout)/Cin'}
],{label:'化學濾網現場性能四步測試流程'})}
<div class="trap">
  <div><b>錯誤</b>化學濾網剛裝好未經設計風量吹掃，就直接接上精密採樣儀器進行量測。</div>
  <div><b>後果</b>包裝運輸產生的初期微塵進入採樣管或 IMS 感測器，造成儀器污染或讀值異常。</div>
  <div><b>正確</b>先於設計風量下吹掃穩定一段時間（依原廠建議）後，再進行上下游同步採樣。</div>
</div>
<details class="more"><summary>展開：現場四步驟與 MA/MB/MC 採樣分析方法表</summary>
<ol class="flow">
<li><b>風量與壓損確認</b>於設計風量下量測化學濾網段前後壓差，與型錄初始壓損比對</li>
<li><b>邊框旁通檢查</b>必要時於進風側釋放示蹤氣體或利用微壓計 / 風速儀掃描邊框接縫，確認無旁通洩漏</li>
<li><b>上下游同步採樣</b>使用衝擊瓶（Impinger）吸收法 + 離子層析（IC）分析酸鹼離子，或 多孔聚合物吸附管 + GC-MS 分析有機物（MC），亦可搭配線上 IMS 監測儀</li>
<li><b>去除率計算</b>依實測上、下游濃度計算去除效率 <code>η = (C<sub>in</sub> − C<sub>out</sub>) / C<sub>in</sub> × 100%</code></li>
</ol>
<div class="scroll"><table class="stack">
<thead><tr><th>測試項目</th><th>常見採樣與分析方法</th><th>紀錄重點</th></tr></thead>
<tbody>
<tr><td>MA / MB（酸鹼離子）</td><td>去離子水衝擊瓶採樣 + 離子層析儀（IC）或線上 IMS</td><td>採樣流量、時間、環境溫濕度、上下游濃度（ppbv）</td></tr>
<tr><td>MC（VOCs / 矽氧烷）</td><td>吸附管採樣 + 熱脫附 GC-MS</td><td>TVOC 與關鍵特定物質（如矽氧烷）濃度</td></tr>
<tr><td>壓損與風量</td><td>微壓差計、風速矩陣或皮托管</td><td>設計風量下之實測 ΔP（Pa）</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>系統整合測試與驗收標準（L5）</h3>
<p class="gist">確認 BMS 壓差警報正常、系統風量有餘裕，各區背景 AMC 濃度都達到 ISO 14644-8 的等級。</p>
<ul class="chk">
<li>BMS 可正確讀取化學濾網前後壓差，高壓差警報設定值與測試動作正常</li>
<li>實測壓損未超過風機設計餘裕，MAU / FFU 仍能維持設計風量與壓差梯度</li>
<li>L5 潔淨室背景 AMC 濃度符合業主指定之 ISO 14644-8 等級或製程機台規範</li>
</ul>
<details class="more"><summary>展開：去除效率、背景濃度與竣工交付文件明細</summary>
<dl class="spec">
<dt>去除效率</dt><dd>達規格書要求（常見新裝化學濾網對目標氣體單次去除率 ≥ 90–95% 以上 <span class="tag">經驗值</span>，依案場與濃度而定）</dd>
<dt>室內背景濃度</dt><dd>依案場 ISO 14644-8 等級（例如微影區對 NH₃ 常要求極低 ppbv 等級，以案場規格為準）</dd>
<dt>竣工文件</dt><dd>濾網批號與安裝位置圖、壓差紀錄、第三方 AMC 採樣分析報告、建議更換週期表</dd>
</dl>
</details>
</section>

<div class="recall"><p>現場進行 L4 化學濾網效率驗證時，MA/MB 酸鹼離子與 MC 有機物分別採用什麼標準採樣分析法？</p><div>MA/MB 常採去離子水衝擊瓶（Impinger）吸收法搭配離子層析（IC）或線上 IMS；MC（VOCs/矽氧烷）則採 多孔聚合物吸附管搭配熱脫附 GC-MS 分析。</div></div>
<div class="recall"><p>到場檢驗（L2）發現化學濾網防潮真空包裝破損或指示劑變色時，為什麼不能直接裝上使用？</p><div>防潮包裝破損代表濾材已提前暴露於水氣與環境氣體中，改質藥劑或微孔可能已部分耗損或潮解，無法保證設計去除率與壽命。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>L2 到場須 100% 核對 COA 批號、保存期限與真空防潮包裝完整性，並依規留存備樣。</li>
<li>試車採樣前須確認油漆溶劑作業已結束、MERV 13 預過濾已就位且已吹掃清除包裝微塵。</li>
<li>上下游同步採樣依目標物選用 Impinger＋IC（酸鹼）或 多孔聚合物吸附管＋GC-MS（VOCs），並計算單次去除率 η。</li>
<li>新裝化學濾網對目標氣體單次去除率常見 ≥ 90–95%，實測壓損不可超出風機設計餘裕。</li>
<li>L5 驗收須確認潔淨室背景 AMC 達 ISO 14644-8 等級，並交付批號位置圖與更換週期表。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-8；SEMI F21；IEST-RP-CC008；ASHRAE Guideline 0。去除效率門檻為經驗值，依合約規範。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>飽和時壓損不上升</b>不能用壓差判斷化學濾網飽和，要靠上下游濃度採樣，或線上 IMS / CRDS 監測。</div>
  <div><b>用衰減曲線決定更換</b>每季到半年採樣一次，畫出效率衰減曲線；降到門檻（50–70%）就換，常見週期 6–18 個月。</div>
  <div><b>外氣突波要馬上降外氣</b>廠區周邊發生火災煙氣或化學品洩漏時，馬上調降或暫時關閉外氣，避免濾網瞬間吸飽。</div>
</div>

<div class="nums">
  <div class="num"><b>50–70 %</b><span>去除效率更換門檻</span><small>降至此區間排程更換（依案場）</small></div>
  <div class="num"><b>6–18 個月</b><span>常見更換週期區間</span><small>依衰減曲線與殘餘容量校準（經驗值）</small></div>
</div>

<section><h3>日常監測與壽命預測指標</h3>
<p class="gist">壓差上升代表預過濾失效或濾材受潮結塊；吸附是否飽和，要靠上下游的穿透率和線上 IMS 判斷。</p>
<div class="call memo"><b>壓差 vs 穿透率口訣</b>「壓差暴升查灰塵與水氣、飽和失效看上下游濃度」，兩者監測意義完全不同。</div>
<details class="more"><summary>展開：穿透率、壓差與線上 IMS / CRDS 監測指標說明</summary>
<p>化學濾網與 HEPA 最大的不同在於：<b>化學濾網吸附飽和時，壓損幾乎不會上升</b>。因此不能用壓差來判斷是否該換濾網，必須靠濃度監測。</p>
<dl class="spec">
<dt>穿透率監測</dt><dd>定期量測上下游濃度，計算去除效率 <code>η = (C<sub>in</sub> − C<sub>out</sub>) / C<sub>in</sub></code>；效率降至更換門檻（常見 50–70% <span class="tag">依案場</span>）即排程更換</dd>
<dt>壓差監測</dt><dd>壓差異常上升代表<b>上游預過濾失效、濾網積塵或受潮結塊</b>，而非吸附飽和</dd>
<dt>線上監測（IMS / CRDS）</dt><dd>關鍵製程區（如微影區）可設線上即時 AMC 監測儀，追蹤外氣突波與出口濃度趨勢</dd>
</dl>
</details>
</section>

<section><h3>定期檢查與更換週期管理</h3>
<p class="gist">每天看 BMS 和線上 IMS，每月巡檢密封和預過濾，每季到半年採樣並畫出衰減曲線。</p>
${HV.fig.layers([
  {t:'每日 / 即時', sub:'BMS 壓差與 IMS 讀值'},
  {t:'每月', sub:'框體密封與預過濾'},
  {t:'每季 / 半年', sub:'IC / GC-MS 採樣曲線'},
  {t:'6–18 個月', sub:'依衰減曲線交錯換', color:'var(--warn)'}
],{label:'化學濾網分層維運與更換週期'})}
<details class="more"><summary>展開：定期檢查項目表與殘餘容量測試說明</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>項目</th></tr></thead>
<tbody>
<tr><td>每日 / 即時</td><td>BMS 壓差趨勢確認、線上 AMC 監測儀（如有）讀值與警報檢視</td></tr>
<tr><td>每月</td><td>檢查固定框密封膠與壓扣、確認上游預過濾網壓差與清潔度</td></tr>
<tr><td>每季 / 每半年</td><td>上下游氣體採樣分析（IC / GC-MS），繪製去除效率衰減曲線</td></tr>
<tr><td>依衰減曲線（常見 6–18 個月 <span class="tag">經驗值</span>）</td><td>更換化學濾網；高負荷區可採「前段先換、後段遞補」或分批交錯更換</td></tr>
</tbody></table></div>
<p>部分案場亦會從現場拆下單片代表性濾網送回原廠做「殘餘容量測試（residual life test）」，以精準校準下次更換週期。</p>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">依四種異常快速判斷：新網出口濃度就很高、壽命比預期短很多、壓損暴增、出口濃度反而比進口高。</p>
${HV.fig.tree({
  q:'出口濃度異常偏高或反高於進口？',
  yes:{q:'出口濃度 > 進口濃度？', yes:{t:'發生脫附（Desorption）',sub:'查溫濕突升或誤用未改質碳'}, no:{t:'查旁通、裝反、採樣管或型號',sub:'換乾淨 PTFE 管復測並查密封條'}},
  no:{q:'壓損突然大幅上升？', yes:{t:'查盤管帶水與預過濾破損',sub:'檢視濾材有無水漬受潮結塊'}, no:{t:'查外氣突波與壽命衰減曲線',sub:'調閱監測歷史或送殘餘容量測試'}}
},{label:'化學濾網故障排查決策樹'})}
<details class="more"><summary>展開：四大故障現象排查表與廢棄濾網處置警示</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>剛換新濾網，出口濃度仍偏高</b></td><td>邊框墊片漏氣（旁通）、濾材選錯型號、方向裝反、採樣管污染</td><td>檢查框體壓扣與密封條、核對濾網標籤型號與氣流箭頭、更換乾淨 PTFE 採樣管復測</td></tr>
<tr><td><b>壽命遠短於設計預期</b></td><td>外氣發生未預期高濃度突波、預過濾破損導致積塵、高濕度受潮、室內有未控管釋氣源</td><td>調閱外氣與室內監測歷史、檢查預過濾網完整性、量測段位溫濕度</td></tr>
<tr><td><b>壓損突然大幅上升</b></td><td>冷卻盤管帶水打濕濾網、預過濾破損、濾材受潮膨脹或結塊</td><td>檢查濾網外觀有無水漬與結塊、檢查檔水板與預過濾</td></tr>
<tr><td><b>出口濃度反高於進口濃度</b></td><td>物理吸附濾材遇高溫 / 高濕或進口濃度驟降，發生<b>脫附（desorption）</b></td><td>檢查空調溫濕度是否異常波動、確認是否誤用未改質活性碳處理極性氣體</td></tr>
</tbody></table></div>
<div class="call warn"><b>廢棄濾網處置</b>吸附過酸性、鹼性或毒性摻雜劑（MD）的廢棄化學濾網可能屬有害事業廢棄物，拆卸時人員須配戴適當防護具，並依環保法規分類密封清運，不可混入一般垃圾。</div>
</details>
</section>

<section><h3>異常事件與停機處置</h3>
<p class="gist">外氣突波時要馬上調降或關閉外氣風門；長期停機要關風門保持乾燥；備品照先進先出（FIFO）管理。</p>
<div class="trap">
  <div><b>錯誤</b>依賴 BMS 壓差計沒有升高，就認定化學濾網還很有壽命而未定期採樣。</div>
  <div><b>後果</b>濾材早已吸附飽和並持續穿透污染晶圓，甚至在高溫時發生脫附反吐。</div>
  <div><b>正確</b>定期執行上下游採樣或線上 IMS 監測，依效率衰減曲線（降至 50–70%）更換。</div>
</div>
<details class="more"><summary>展開：外氣突波應變、空調停機保護與備品 FIFO 管理</summary>
<ul>
<li><b>外氣突波應變</b>：當廠區周邊發生火災煙霧、化學品洩漏或異常異味時，應立即通報中控室，必要時依應變程序<b>調降外氣量或短暫關閉外氣風門</b>，避免 MAU 化學濾網在短時間內被高濃度煙氣瞬間飽和。</li>
<li><b>空調停機保護</b>：MAU 長期停機時，應關閉外氣風門並維持箱體乾燥，防止夜間高濕空氣倒灌使改質濾材潮解。</li>
<li><b>備品儲存</b>：備用化學濾網須維持原廠氣密包裝，置於溫濕度受控倉庫，並落實先進先出（FIFO）管理。</li>
</ul>
</details>
</section>

<div class="recall"><p>運轉中發現化學濾網「出口濃度反高於進口濃度」，最可能的原因是什麼？</p><div>物理吸附濾材（如未改質活性碳）在遇到溫度升高、高濕或進氣濃度驟降時，發生了已吸附氣體的「脫附（desorption）」現象。</div></div>
<div class="recall"><p>廠區周邊發生火災煙霧或化學品洩漏時，MAU 應採取什麼緊急操作保護化學濾網？</p><div>應立即通報中控室，依應變程序調降外氣量或短暫關閉外氣風門，防止高濃度煙氣在短時間內使 MAU 化學濾網瞬間飽和。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>化學濾網吸附飽和時壓損幾乎不升，必須靠上下游濃度採樣或線上 IMS/CRDS 監測壽命。</li>
<li>去除效率降至更換門檻（常見 50–70%）即排程更換，亦可拆代表片送原廠做殘餘容量測試。</li>
<li>壓損突然暴升通常是預過濾破損、積塵或盤管帶水受潮結塊，而非化學吸附飽和。</li>
<li>遇周邊火災或化學洩漏突波應調降或短暫關閉外氣風門；長期停機須關風門防潮解。</li>
<li>吸附過酸鹼或毒性 MD 之廢棄濾網須依有害事業廢棄物分類密封清運，備品落實 FIFO。</li>
</ol>
</section>
<p class="src">出處：IEST-RP-CC008；ASHRAE Handbook（O&M）；無塵室 AMC 維運實務。門檻與週期為經驗值，依案場調整。</p>`
});
