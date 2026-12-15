/* RCU 循環空調箱：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('rcu',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>RCU 管溫度，MAU 管濕度</b>RCU 負責室內顯熱和循環風量，用中溫冰水乾盤管避免結露；濕度交給 <a href="#mau">MAU</a>。</div>
  <div><b>全壓要用濾網變髒後的值</b>初效、中效和末端 HEPA 都要用終壓損加進全壓，不然半年後風量就不夠。</div>
  <div><b>盤管負荷要加風機發熱</b>大風量、小溫差的系統裡，風機發熱佔盤管負荷 15–35%，沒算進去夏天一定超溫。</div>
</div>

<div class="nums">
  <div class="num"><b>13–15 °C</b><span>中溫乾盤管進水</span><small>高於室內露點 2–3 K 防結露（經驗值）</small></div>
  <div class="num"><b>2.0–2.5 m/s</b><span>盤管迎面風速上限</span><small>兼作除濕時須加擋水板與水封（經驗值）</small></div>
  <div class="num"><b>15–35 %</b><span>風機熱佔總顯熱比</span><small>大風量低溫差系統不可漏計（經驗值）</small></div>
  <div class="num"><b>250–500 Pa</b><span>末端 HEPA 建議終阻</span><small>全壓計算不可只計乾淨初阻（依型錄）</small></div>
</div>

<section><h3>系統定位：RCU 與 MAU、FFU 的分工</h3>
<p class="gist">MAU 控露點，負責外氣和室內的濕度；RCU 只管顯熱和循環風量；ISO 5 以上通常改用 FFU ＋ DCC。</p>
${HV.fig.layers([
  {t:'MAU 外氣箱', sub:'控露點 · 處理潛熱與正壓', color:'var(--dp)'},
  {t:'RCU 循環箱', sub:'中溫乾盤管 · 處理顯熱', color:'var(--brand)'},
  {t:'末端 HEPA / FFU', sub:'無塵室潔淨度與氣流', color:'var(--ok)'}
],{label:'無塵室 MAU 與 RCU / HEPA 分工架構'})}
<details class="more"><summary>展開：RCU 與 DCC + FFU 選用提示、MAU/RCU 顯熱潛熱分工與循環風量依據</summary>
<div class="call tip"><b>何時選 RCU vs DCC + FFU</b>ISO 6（Class 1,000）以下空間、樓高充裕且需集中管理濾網與盤管時，多用 RCU 直送末端 HEPA；ISO 5 以上大面積層流區因風量極大，改採天井滿布 <a href="#ffu">FFU</a> 搭配回風夾道 <a href="#dcc">DCC 乾盤管</a>，可大幅縮減風管空間與靜壓損耗。</div>
<dl class="spec">
<dt>顯熱與潛熱分工</dt><dd><a href="#mau">MAU 外氣空調箱</a> 以露點控制包辦外氣與室內人員潛熱；RCU 盤管僅做顯熱冷卻（乾盤管或中溫冰水），避免重複除濕再熱</dd>
<dt>循環風量依據</dt><dd>非單向流（ISO 6–8）依換氣次數（ACH）計算；單向流（ISO 5 以上）依斷面風速（常見 0.35–0.45 m/s <span class="tag">經驗值</span>）計算</dd>
<dt>溫濕度精度</dt><dd>RCU 出風溫度常見維持 ±0.5–1.0 °C <span class="tag">依案場</span>；室內濕度由 MAU 露點主控，RCU 若配電熱／蒸汽加濕則做局部微調</dd>
</dl>
</details>
</section>

<section><h3>風量、顯熱與靜壓計算</h3>
<p class="gist">盤管冷量要加上風機發熱；風機全壓要用所有濾網的設計終壓損來算，安全係數只加一次，不要每段都加。</p>
<p class="src">靜壓、動壓、全壓與壓損／壓降的定義見 <a href="#piping/design">管路章「風壓與水壓基礎」</a>。</p>
<div class="call warn"><b>靜壓必須用「濾網終阻」計算</b>初效／中效濾網與末端 HEPA 的阻力會隨積塵上升。計算風機全壓時，所有濾網都應以「設計終期壓損（Final ΔP）」計入，而非乾淨初阻，否則運轉半年後風量與換氣次數就會掉出潔淨度規範。</div>
<details class="more"><summary>展開：風量、顯熱（含風機熱）與冰水量算式明細</summary>
<p>RCU 選型的三大輸入為：<b>循環風量</b>、<b>盤管總顯熱負荷</b>與<b>系統全壓</b>。安全裕度只在一處套用（例如負載或靜壓計算擇一），不可層層疊乘。</p>
<ul>
<li><b>循環風量（CMH）</b>：非單向流 <code>Q = V_room × ACH</code>；單向流 <code>Q = A_floor × v × 3,600</code>。</li>
<li><b>空氣側顯熱</b>：<code>Q_s [kW] = 1.21 × V [m³/s] × ΔT [K]</code>（標準空氣 ρ ≈ 1.2 kg/m³、cp ≈ 1.006 kJ/kg·K）。</li>
<li><b>盤管負荷必須計入風機發熱</b>：抽風式（Draw-through）或壓風式（Blow-through）風機消耗的電功率幾乎全數轉為氣流顯熱，<code>Q_coil = Q_room + P_fan</code>。大風量低溫差系統中，風機熱常佔總顯熱 15–35% <span class="tag">經驗值</span>。</li>
<li><b>水側流量</b>：<code>V_w [m³/h] = Q_coil [kW] / (1.163 × ΔT_w [K])</code>，常見盤管冰水溫差 5–6 K。</li>
</ul>
</details>
</section>

<section><h3>完整選型算例：風機熱怎麼算、盤管要做多少冷量</h3>
<p class="gist">把空氣走一圈的溫度畫出來就懂了：盤管降溫，風機和室內各把溫度拉回來一段；盤管要拿掉的熱 = 室內熱 + 風機熱。</p>
<div class="chartbox"><div class="scroll"><svg viewBox="0 0 600 270" style="width:100%;min-width:500px;height:auto" role="img" aria-label="RCU 空氣循環一圈的溫度變化：回風 22 °C、盤管後 17.0 °C、風機後 18.3 °C、室內吸熱回到 22 °C">
  <path d="M50 30V220H580" fill="none" stroke="var(--ink)" stroke-width="1.2"/>
  <g font-size="11" fill="var(--mute)" text-anchor="end"><text x="44" y="223">16</text><text x="44" y="173">18</text><text x="44" y="123">20</text><text x="44" y="73">22 °C</text></g>
  <path d="M50 70H580" stroke="var(--line)" stroke-dasharray="3 4"/>
  <path d="M70 70H160" stroke="var(--mute)" stroke-width="3"/>
  <path d="M160 70L250 195" stroke="var(--cold)" stroke-width="3"/>
  <path d="M250 195H290" stroke="var(--mute)" stroke-width="3"/>
  <path d="M290 195L350 162" stroke="var(--hot)" stroke-width="3"/>
  <path d="M350 162H440" stroke="var(--mute)" stroke-width="3"/>
  <path d="M440 162L560 70" stroke="var(--hot)" stroke-width="3"/>
  <g fill="var(--panel)" stroke="var(--ink)" stroke-width="1.6"><circle cx="70" cy="70" r="4"/><circle cx="250" cy="195" r="4"/><circle cx="350" cy="162" r="4"/><circle cx="560" cy="70" r="4"/></g>
  <text x="70" y="58" font-size="11" fill="var(--ink)">回風 22.0</text>
  <text x="250" y="212" font-size="11" fill="var(--ink)" text-anchor="middle">盤管出 17.0</text>
  <text x="356" y="178" font-size="11" fill="var(--ink)">送風 18.3</text>
  <text x="212" y="120" font-size="11.5" font-weight="700" fill="var(--cold)">盤管 −5.0 K</text>
  <text x="212" y="135" font-size="10.5" fill="var(--mute)">拿掉 121.7 kW</text>
  <text x="300" y="212" font-size="11.5" font-weight="700" fill="var(--hot)">風機 +1.3 K（31.7 kW）</text>
  <text x="508" y="128" font-size="11.5" font-weight="700" fill="var(--hot)">室內 +3.7 K</text>
  <text x="508" y="143" font-size="10.5" fill="var(--mute)">90 kW</text>
  <g font-size="11" fill="var(--mute)" text-anchor="middle"><text x="115" y="250">濾網段</text><text x="205" y="250">盤管</text><text x="320" y="250">風機</text><text x="395" y="250">風管 + HEPA</text><text x="500" y="250">無塵室</text></g>
  <g stroke="var(--line)"><path d="M160 228V238M250 228V238M290 228V238M350 228V238M440 228V238"/></g>
</svg></div></div>
<div class="call memo"><b>風機溫升一行公式</b><code>ΔT_fan [K] = ΔP [Pa] ÷ (η × 1,210)</code>，1,210 是空氣的 ρ × cp（J/m³·K）。全壓 950 Pa、總效率 0.60 → 1.3 K；只要風管裡的風機和馬達都在氣流中，這 1.3 K 一定要由盤管拿掉。</div>
<details class="more"><summary>展開：ISO 7 製程室 RCU 選型六步算例（含風機熱推導）</summary>
<p>條件：ISO 7 製程室 400 m²、淨高 3 m，換氣 60 ACH，室內顯熱 90 kW（機台、照明、人員合計），室內 22 °C / 45% RH（露點約 9.6 °C）。混流式 RCU 直送末端 HEPA，EC 風機陣列（馬達在氣流中）。條件數值為示範值 <span class="tag est">⚠ 示範值</span>。</p>
<ol>
<li><b>循環風量</b>：<code>Q = 400 × 3 × 60 = 72,000 CMH = 20 m³/s</code>。</li>
<li><b>送風溫差</b>：<code>ΔT_room = 90 ÷ (1.21 × 20) = 3.7 K</code> → 送風 18.3 °C。風量大、溫差小，這是無塵室的常態。</li>
<li><b>系統全壓（全部用終阻）</b>：初效終阻 100 ＋ 中效終阻 200 ＋ 盤管 120 ＋ 箱體各段 80 ＋ 風管 150 ＋ 末端 HEPA 終阻 300 = <b>950 Pa</b> <span class="tag est">⚠ 依型錄</span>，落在本章混流式 600–1,000 Pa 範圍。</li>
<li><b>風機熱</b>：輸入電功率 <code>P = 20 × 950 ÷ 0.60 = 31.7 kW</code>（EC 風機＋馬達總效率 0.60 <span class="tag est">⚠ 依型錄</span>）。換成溫升：<code>ΔT = P ÷ (1.21 × Q) = ΔP ÷ (η × 1,210) = 950 ÷ 726 = 1.3 K</code>。推導就是把 <code>P = Q × ΔP ÷ η</code> 代進 <code>Q_s = 1.21 × Q × ΔT</code>，風量會消掉，所以溫升只和全壓、效率有關。</li>
<li><b>盤管冷量</b>：<code>Q_coil = 90 + 31.7 = 121.7 kW</code>，風機熱佔 26%（本章經驗範圍 15–35%）。抽風式（風機在盤管後）時，盤管出風要再低 1.3 K：<code>18.3 − 1.3 = 17.0 °C</code>，盤管進出 22.0 → 17.0 °C。</li>
<li><b>盤管與冰水</b>：
  <ul>
  <li>迎面風速取 2.2 m/s → 迎風面積 <code>20 ÷ 2.2 = 9.1 m²</code>。</li>
  <li>中溫冰水 14 / 19 °C：14 °C 比露點 9.6 °C 高 4.4 K，乾盤管不結露。</li>
  <li>水量 <code>121.7 ÷ (1.163 × 5) = 20.9 m³/h</code>。</li>
  <li>出風 17.0 °C 與進水 14 °C 只差 3 K，要用選型軟體確認排數夠 <span class="tag est">⚠ 依選型軟體</span>。</li>
  </ul></li>
</ol>
<p><b>馬達不在氣流中時</b>：只有軸功率變成空氣的熱，馬達損失散在機房；EC 風機陣列的馬達通常在氣流中，以輸入電功率計。裕度只加一層：本例全壓已全部用終阻，冷量就不要再乘一次安全係數。</p>
</details>
</section>

<div class="recall"><p>RCU 全壓 950 Pa、風機與馬達總效率 0.60，空氣經過風機溫度升多少？為什麼和風量無關？</p><div>ΔT = ΔP ÷ (η × 1,210) = 950 ÷ 726 ≈ 1.3 K。風機熱 P = Q × ΔP ÷ η，空氣溫升 = P ÷ (1.21 × Q)，風量 Q 上下相消。</div></div>
<div class="recall"><p>上例室內顯熱 90 kW，盤管要做多少冷量？抽風式時盤管出風溫度要比送風低多少？</p><div>90 + 31.7 = 121.7 kW；風機在盤管後面會加熱 1.3 K，所以盤管出風要比 18.3 °C 送風再低 1.3 K，約 17.0 °C。</div></div>

<section><h3>箱體功能段與盤管防結露設計</h3>
<p class="gist">依潔淨度和夾層空間，選擇直接送風或 RCU 加 FFU 靜壓箱的配置；風機優先選直驅 EC 陣列。</p>
${HV.fig.tree({
  q:'潔淨度等級與夾層風管空間？',
  yes:{q:'ISO 6–8 且夾層高充裕？', yes:{t:'混流 RCU 直送 HEPA',sub:'靜壓 600–1,000 Pa · 集中維護'}, no:{t:'RCU + 靜壓箱 + FFU',sub:'RCU 250–450 Pa · 靜壓分擔'}},
  no:{t:'無風機純 DCC + FFU',sub:'0 Pa 無風機熱 · 吃 FFU 餘裕'}
},{label:'RCU 箱體架構與送風模式決策樹'})}
<div class="call memo"><b>RCU 選型口訣</b>「顯熱交 RCU、潛熱交 MAU；靜壓算終阻、冷量加風機熱；冰水過露點、直驅 EC 免皮帶。」</div>
<details class="more"><summary>展開：三種架構比較表、中溫防結露與風機陣列要點</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>架構型式</th><th>功能段組成</th><th>靜壓需求</th><th>優缺點與適用</th></tr></thead>
<tbody>
<tr><td><b>混流式 RCU 直送 HEPA</b></td><td>回風混合箱 → 初效/中效濾網 → 顯熱盤管 → 送風機 → 風管至末端 HEPA</td><td>較高（約 600–1,000 Pa <span class="tag">經驗值</span>）</td><td>集中維護容易、機房統一管理；但風管占用夾層大，適用 ISO 6–8</td></tr>
<tr><td><b>RCU + 均壓靜壓箱 + FFU</b></td><td>回風夾道 → RCU（初效濾網 + 盤管 + 助推風機）→ 天井靜壓箱 → FFU</td><td>中等（RCU 僅克服箱內與回風道約 250–450 Pa <span class="tag">經驗值</span>）</td><td>靜壓由 RCU 與 FFU 分擔，減少風管；需注意靜壓箱氣密與均壓分佈</td></tr>
<tr><td><b>無風機循環盤管（純 DCC）</b></td><td>僅含顯熱盤管，靠 FFU 克服全系統阻力</td><td>0 Pa（無風機）</td><td>無風機發熱與維修點，但對 FFU 靜壓餘裕要求高</td></tr>
</tbody></table></div>
<ul>
<li><b>中溫冰水（Dry Coil）優先</b>：為避免 RCU 盤管結露造成黴菌滋生與濕度失控，冰水進水溫度應高於室內設計露點溫度至少 2–3 K（例：室內 22 °C / 45% RH 露點約 9.6 °C，盤管進水常採 13–15 °C <span class="tag">經驗值</span>）。</li>
<li><b>面風速限制</b>：盤管迎面風速建議控制於 2.0–2.5 m/s 以下 <span class="tag">經驗值</span>；若兼作除濕用途則須加設擋水板（Eliminator）與不鏽鋼凝結水盤及水封。</li>
<li><b>風機陣列（Fan Array）</b>：大型 RCU 優先選用多顆 EC 離心風機並聯，單顆故障時其餘風機自動升速補風（N+1 冗餘），且大幅縮短箱體長度、免皮帶粉塵污染。</li>
</ul>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">四大設計錯誤：漏算 HEPA 終壓損、漏加風機發熱、用 7 °C 冰水造成結露、把皮帶輪放在最後一段濾網之後。</p>
<div class="trap">
  <div><b>錯誤</b>計算風機全壓時只計入濾網初阻，或漏計末端 HEPA 的設計終阻。</div>
  <div><b>後果</b>新機試車風量勉強達標，運轉半年濾網微髒即風量不足、換氣次數失格。</div>
  <div><b>正確</b>以初/中效終阻及 HEPA 建議終阻（250–500 Pa）計算總全壓。</div>
</div>
<details class="more"><summary>展開：踩雷案例與四大常見設計錯誤與正確做法對照表</summary>

<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>靜壓計算漏計末端 HEPA 終阻或風門壓損</td><td>新機試車風量勉強達標，濾網微髒即風量不足</td><td>以 HEPA 建議終阻（常見 250–500 Pa <span class="tag">依型錄</span>）及初/中效終阻計算總全壓</td></tr>
<tr><td>顯熱計算漏計風機馬達發熱</td><td>夏季滿載時室內溫度偏高，無法維持設定值</td><td>盤管冷量明確加上風機軸功率 / 輸入電功率（依馬達是否在氣流內）</td></tr>
<tr><td>混用低溫冰水（7°C）進無擋水板 RCU</td><td>盤管結露噴水，浸濕中效濾網甚至 HEPA 破損</td><td>改採 13–15 °C 中溫冰水，或設三通混水/二通閥搭配露點連鎖保護</td></tr>
<tr><td>使用皮帶傳動風機且無後段濾網</td><td>皮帶磨耗產生橡膠微粒進入潔淨室或加速堵塞 HEPA</td><td>優先選直驅 EC 風機；若用皮帶式則風機必須置於中效濾網之前（或後段加設二段濾網）</td></tr>
</tbody></table></div>
</details>
<div class="trap">
  <div><b>錯誤</b>將 7 °C 低溫冰水直接通入無擋水板的 RCU 乾盤管，或未加風機發熱量。</div>
  <div><b>後果</b>盤管結露噴水浸濕中效濾網與 HEPA，或夏季滿載時室內溫度偏高。</div>
  <div><b>正確</b>改採 13–15 °C 中溫冰水並設露點連鎖，盤管冷量明確加上風機功率。</div>
</div>
</section>

<div class="recall"><p>為什麼 RCU 盤管的顯熱負荷計算一定要加上「風機發熱（P_fan）」？</p><div>因為風機消耗的電功率幾乎全數轉為氣流顯熱（大風量低溫差系統中佔總顯熱 15–35%），若漏計會導致夏季滿載時室溫偏高。</div></div>
<div class="recall"><p>無塵室 RCU 採用中溫冰水（如 13–15 °C）乾盤管的主要原因為何？</p><div>確保冰水進水溫度高於室內設計露點 2–3 K 以上，防止盤管結露滋生黴菌、打亂 MAU 濕度控制，並避免浸濕中效與末端 HEPA 濾網。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>MAU 負責外氣與室內潛熱控露點，RCU 專責室內顯熱與無塵室循環風量。</li>
<li>盤管冷量必加計風機發熱（<code>Q_coil = Q_room + P_fan</code>），安全裕度只加一層。</li>
<li>風機全壓須計入初/中效濾網及末端 HEPA 的「設計終阻（250–500 Pa）」。</li>
<li>採高於露點 2–3 K 的中溫冰水（13–15 °C）乾盤管，面風速控於 2.0–2.5 m/s 以下。</li>
<li>優先選用多顆並聯直驅 EC 風機陣列（N+1），避免皮帶磨耗微粒污染潔淨室。</li>
</ol>
</section>
<details class="more"><summary>展開：完整出處與適用說明</summary><p class="src">出處：ISO 14644-4（Design, construction and start-up）；ASHRAE Handbook—HVAC Systems and Equipment「Clean Spaces」與「Air-Handling Units」；IEST-RP-CC012（Considerations in Cleanroom Design）。經驗值依各案場 BOD 與設備型錄調整。</p></details>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>曲線要標新網、髒網兩個點</b>只標髒網的點，會漏掉新濾網阻力小、風量變大時馬達過載的風險。</div>
  <div><b>檢查斷熱橋和漏風率</b>夾層的溫濕度和室內不同，箱體漏風和斷熱橋等級要夠，外殼才不會結露。</div>
  <div><b>冷量要含風機發熱</b>選型書要列出風機軸功率造成的熱負荷，盤管面風速也要 ≤ 2.5 m/s。</div>
</div>

<div class="nums">
  <div class="num"><b>≤ 2.5 m/s</b><span>盤管面風速上限</span><small>若有除濕工況須更嚴格限制防帶水（經驗值）</small></div>
  <div class="num"><b>EN 1886</b><span>箱體漏風與斷熱橋</span><small>無塵室常用 L1/L2 漏風及 TB 等級（依案場）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">送審文件缺新網和髒網的性能曲線、箱體漏風和斷熱橋等級，或缺濾網抽換空間圖，就要退回補件。</p>
<ul class="chk">
<li>設備型錄與規格表（含箱體材質、保溫厚度、斷熱橋設計、漏風等級）</li>
<li>選型計算書（Selection Report），須以<b>案場設計條件</b>輸出<small>含空氣進出溫度、顯熱/潛熱、冰水進出水溫與流量、水側壓降、盤管面風速</small></li>
<li>風機性能曲線與運轉點標示（標出乾淨初阻與濾網終阻兩個工況點、轉速、軸功率、效率）</li>
<li>濾網規格資料（初效/中效等級如 G4/F8、初始壓降、建議終阻、容塵量）</li>
<li>箱體外型尺寸圖、各機能段長度、維修門開啟方向與拉出空間（盤管、濾網抽換空間）</li>
<li>電氣與 VFD/EC 控制資料（馬達效率、滿載電流、諧波與控制介面）<small>電氣部分請相關專業另行審查</small></li>
<li>噪音資料（進風、出風及箱體輻射各頻帶聲功率級 dB）</li>
<li>控制說明與 BMS 點表（冰水比例閥、風機變頻、濾網壓差開關、防凍與露點保護）</li>
</ul>
<details class="more"><summary>展開：箱體斷熱橋（TB）與漏風率審查要點</summary>
<dl class="spec">
<dt>斷熱橋（Thermal Break）與保溫</dt><dd>技術夾層夏季可能高溫高濕，箱體面板若無合格斷熱橋設計與足夠保溫厚度，冷盤管段外殼極易結露滴水至無塵室天花板。</dd>
<dt>漏風等級（EN 1886 / SMACNA）</dt><dd>負壓段漏風會吸入技術夾層未過濾的髒空氣污染 HEPA，正壓段漏風則浪費風量與冷量，須核對出廠漏風測試標準。</dd>
</dl>
</details>
</section>

<section><h3>選型報告與圖面界面核對</h3>
<p class="gist">一起核對：新網到髒網之間風機是否都在安全區、盤管冷量有沒有含風機熱、側邊抽換淨空、負壓段水封高度。</p>
${HV.fig.flow([
  {t:'風量與 N+1', sub:'核對風量表冗餘'},
  {t:'初終阻兩點', sub:'高風量不過載'},
  {t:'顯熱含風機', sub:'面風速 ≤ 2.5 m/s'},
  {t:'漏風與 TB', sub:'EN 1886 防結露'},
  {t:'抽換與水封', sub:'淨空與 U 型水封', hold:true}
],{label:'RCU 送審選型與圖面五步核對'})}
<ul class="chk">
<li>設計風量與設備台數配置（含 N+1 備援或風機陣列冗餘能力）符合核定空調風量表</li>
<li>總靜壓包含箱內（濾網終阻 + 盤管壓損 + 箱體結構損失）與箱外（風管 + 末端 HEPA 終阻），且在風機高效區內、無喘振風險</li>
<li>盤管面風速 ≤ 2.5 m/s（若有除濕工況更需嚴格限制防帶水）</li>
<li>盤管總冷量 ≥ 室內顯熱負荷 + 風機發熱量</li>
<li>水側進出溫度、流量與水側壓降符合冰水系統水力計算</li>
<li>箱體漏風率符合規範等級（無塵室常用 EN 1886 L1 / L2 或 SMACNA 漏風規範 <span class="tag">依案場</span>）</li>
<li>箱體斷熱橋（Thermal Break）與保溫密度/厚度足以防止在技術夾層環境下外殼結露</li>
</ul>
<ul class="chk">
<li>維修門側預留足夠空間（通常不小於箱體寬度或盤管抽管長度），確認未與鄰近管線、柱位衝突</li>
<li>冰水管進出方向（左接/右接）與現場配管平面圖一致，且設獨立支撐</li>
<li>盤管凝結水盤排水口高度與坡度足夠設置 U 型水封（依負壓/正壓段靜壓計算水封高度）</li>
<li>壓差開關／傳送器取壓點位置正確（跨越初效、中效濾網及風機前後段）</li>
<li>振動隔離（彈性軟接與彈簧避震器）及吊裝/基礎負荷已標示並轉結構確認</li>
</ul>
<details class="more"><summary>展開：初阻與終阻雙工況點審查標準說明</summary>
<div class="call std"><b>選型曲線必須同時標出「初阻」與「終阻」</b>只看終阻選馬達，可能忽略乾淨濾網時風機在低靜壓高風量區的過載風險（尤其前傾葉輪）；反之只看初阻則終期風量不足。兩點都必須落在風機安全運轉範圍與馬達額定功率內。</div>
</details>
</section>

<section><h3>常見缺漏與審查意見範例</h3>
<p class="gist">審查意見重點：補新網和髒網的曲線、補風機熱負荷、補抽換淨空、補斷熱橋等級。</p>
${HV.fig.compare(
  {ok:false, title:'送審退件高頻缺漏', lines:['靜壓僅以濾網初阻計算','盤管冷量未列是否含風機熱','圖面缺盤管與濾網側向抽換淨空','未說明箱體斷熱橋與漏風標準']},
  {ok:true, title:'業主方意見寫法重點', lines:['要求曲線同時標出初阻與終阻點','要求補充風機軸功率換算熱負荷','要求圖面標註側向抽換淨空檢討','EC/VFD 諧波請電氣專業另行審查']},
  {label:'RCU 送審缺漏與審查意見對照'}
)}
<details class="more"><summary>展開：踩雷案例與五大常見缺漏與業主方口吻審查意見範例表</summary>

<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>審查意見範例（業主方口吻）</th></tr></thead>
<tbody>
<tr><td>風機靜壓僅以濾網初阻計算</td><td>請貴公司以初、中效濾網及末端 HEPA 之設計終阻重新檢核風機靜壓與馬達功率，並於性能曲線上同時標示初阻與終阻運轉點。</td></tr>
<tr><td>選型冷量未扣除或未計入風機熱</td><td>送審選型表未說明盤管冷量是否包含風機發熱，請補充風機軸功率換算之熱負荷並重新確認冰水量。</td></tr>
<tr><td>缺維修門與盤管抽換空間圖示</td><td>未見 RCU 盤管及濾網側向抽換所需淨空尺寸，請於圖面標註並檢討與相鄰管道之干涉。</td></tr>
<tr><td>未說明斷熱橋等級與箱體漏風率</td><td>請補充箱體結構之斷熱橋等級（TB）及出廠漏風測試標準，以確認無塵室夾層運轉不致結露或漏風。</td></tr>
<tr><td>電氣諧波與啟動電流資料缺漏</td><td>請補充 EC 風機或 VFD 諧波抑制（THDi）資料，電氣部分請相關專業另行審查。</td></tr>
</tbody></table></div>
</details>
<div class="trap">
  <div><b>錯誤</b>風機性能曲線只標出「濾網終阻」這一個設計點就核可。</div>
  <div><b>後果</b>新濾網剛裝上時阻力低、風量偏大，前傾葉輪風機在乾淨初阻下可能過電流跳機。</div>
  <div><b>正確</b>要求風機性能曲線同時標出「乾淨初阻」與「濾網終阻」兩點，皆不超載。</div>
</div>
</section>

<div class="recall"><p>為什麼 RCU 風機曲線要同時標「乾淨初阻」與「濾網終阻」？</p><div>只看終阻漏掉新濾網高風量區的馬達過載；只看初阻則積塵後風量不足。</div></div>
<div class="recall"><p>審查 RCU 圖面時，凝結水盤排水口高度與坡度要核對什麼？</p><div>核對「U 型水封」高度是否依風機正壓或負壓段最大靜壓計算。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>風機曲線須標「初阻」與「終阻」兩點，皆不喘振、不過載。</li>
<li>盤管冷量須含風機發熱，面風速 ≤ 2.5 m/s。</li>
<li>查驗 EN 1886 漏風等級與斷熱橋（TB）等級，防夾層結露。</li>
<li>圖面核對盤管/濾網抽換淨空、冰水接管方向及 U 型水封高度。</li>
<li>EC/VFD 諧波與啟動電流資料標註請電氣專業另行審查。</li>
</ol>
</section>
<details class="more"><summary>展開：完整出處與適用說明</summary><p class="src">出處：ASHRAE Handbook—HVAC Systems and Equipment；EN 1886（Air handling units — Mechanical performance）；業主方工程送審審查實務。</p></details>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>就位後拆運輸螺栓</b>彈簧避震器的運輸固定螺栓沒拆，振動會直接傳到無塵室天花板。</div>
  <div><b>試吹完才裝正式濾網</b>冰水旁通沖洗和風管試吹清潔都完成以後，才可以裝正式的中效濾網。</div>
  <div><b>負壓段排水要深水封</b>負壓段的 U 型水封高度要大於最大負壓的水柱高度再加餘裕，不然會倒吸髒空氣。</div>
</div>

<div class="nums">
  <div class="num"><b>100 mm+</b><span>負壓段 U 型水封建議</span><small>如負壓 500 Pa ≈ 51 mmAq，加餘裕設 100 mm 以上（經驗值）</small></div>
</div>

<section><h3>施工順序總覽</h3>
<p class="gist">分節拼裝，氣密和清潔查驗合格後才接軟接頭和配管；旁通沖洗和試吹完成後才裝正式濾網。</p>
${HV.fig.flow([
  {t:'進場檢查', sub:'保壓與鰭片完整度'},
  {t:'拼裝清潔', sub:'EPDM 墊片·內清', hold:true},
  {t:'拆栓與軟接', sub:'拆避震螺栓·帆布'},
  {t:'配管與水封', sub:'下進上出·U 型水封'},
  {t:'沖洗後裝網', sub:'旁通洗·試吹後裝網'}
],{label:'RCU 施工安裝五階段與停留點'})}
<details class="more"><summary>展開：八步驟完整施工順序明細</summary>
<ol class="flow">
<li><b>進場前準備</b>基礎完成、樓板載重與吊裝搬運路徑確認、大型分體箱體組裝空間淨空</li>
<li><b>進場檢查</b>核對銘牌型號、檢視箱體面板有無變形、盤管出廠保壓與鰭片完整度</li>
<li><b>就位與拼裝</b>吊裝就位、分體段對接（鎖固與氣密膠條貼合）、避震器與水平度調整</li>
<li><b>風管與軟接</b>送回風管以防火耐腐蝕帆布軟接頭連接，避免傳遞振動</li>
<li><b>水側配管與水封</b>冰水配管（獨立支撐）、排氣/洩水閥、凝結水盤 U 型水封（如有）</li>
<li><b>試壓與沖洗</b>冰水管路旁通沖洗合格後才連通 RCU 盤管，避免焊渣堵塞細銅管</li>
<li><b>保溫與電控配線</b>配管與閥件保溫防結露；感測器、壓差管、EC/VFD 配線（電氣請相關專業另行審查）</li>
<li><b>濾網安裝</b>待風管清潔與試吹完成後再裝入正式中效濾網，防止施工粉塵污染</li>
</ol>
</details>
</section>

<section><h3>箱體組裝、氣密、水封與避震</h3>
<p class="gist">分節對接的 EPDM 墊片要連續不斷、穿線孔要封好、逆流接管、水封要夠高，並且拆掉運輸螺栓。</p>
${HV.fig.compare(
  {ok:false, title:'錯誤：試吹裝正式網或未拆螺栓', lines:['試吹粉塵瞬間塞滿正式中效濾網','避震器運輸螺栓未拆傳導微振','負壓排水無水封吸入夾層髒空氣']},
  {ok:true, title:'正確：旁通試吹與規範水封避震', lines:['清潔與試吹完才裝入正式濾網','就位後拆除運輸固定螺栓並調平','設 ≥ 100 mm 深 U 型水封防倒吸']},
  {label:'RCU 箱體組裝與配管施工對照'}
)}
<details class="more"><summary>展開：箱體氣密 Hold Point、配管水封與避震拆除細節</summary>
<ul>
<li>大型 RCU 常分節運送，現場對接處的 EPDM 氣密墊片必須連續無斷點，鎖固螺栓均勻施力，確保箱體漏風率不超標。</li>
<li>組裝完成後應做<b>箱體內部清潔（擦拭無油污與金屬屑）</b>，所有貫穿箱壁的電源線、感測器套管須以矽利康或氣密填料封堵。</li>
<li>檢修門手把與門鎖密合度須逐門檢查，確保負壓段不會吸入未過濾之夾層髒空氣。</li>
</ul>
<div class="call hold"><b>箱體密閉與清潔檢查點</b>箱體拼裝與內部清潔完成後、風管連接封閉前，應通知監造確認箱內無施工垃圾、墊片無破損擠出及穿線孔已密封。</div>
<ul>
<li><b>盤管獨立支撐</b>：冰水進出管不可將重量壓在盤管集管箱（Header）上，並須注意逆流接法（下進上出以利排氣與換熱）。</li>
<li><b>水封設計</b>：即便作為顯熱盤管，仍建議保留凝結水盤與排水管（預防異常結露或洗管排水）。負壓段排水必須設足夠高度的 U 型水封（水封總高 H ≥ 風機最大負壓水柱高度 + 安全餘裕，如負壓 500 Pa ≈ 51 mmAq，水封深度常設 100 mm 以上 <span class="tag">經驗值</span>）。</li>
<li><b>風機避震</b>：內置彈簧避震器出廠常鎖有運輸固定螺栓，就位後務必拆除並調整水平，否則振動直接傳至結構與無塵室天花板。</li>
</ul>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">最常見的施工缺失：運輸螺栓沒拆、負壓段沒水封、太早裝正式濾網、風管硬接、穿箱孔沒封。</p>
<div class="trap">
  <div><b>錯誤</b>風機內置彈簧避震器出廠鎖固的「運輸固定螺栓」在就位後忘記拆除。</div>
  <div><b>後果</b>避震器完全失效，風機振動直接傳導至無塵室結構，產生低頻噪音與微振干擾。</div>
  <div><b>正確</b>就位調平後立即拆除所有運輸固定螺栓，並列入 Pre-start 檢查表。</div>
</div>
<details class="more"><summary>展開：踩雷案例與五大常見施工缺失與現場後果對照表</summary>

<div class="scroll"><table class="stack">
<thead><tr><th>施工缺失</th><th>現場後果</th></tr></thead>
<tbody>
<tr><td>運輸固定螺栓未拆除</td><td>風機振動直接傳導至無塵室結構，產生低頻噪音並影響精密微振設備</td></tr>
<tr><td>負壓段排水未設水封或水封乾涸</td><td>外部髒空氣經排水管被吸入箱內，造成潔淨室污染或積水無法排出</td></tr>
<tr><td>試車前就裝入正式濾網進行管路試吹</td><td>施工粉塵瞬間塞滿濾網，大幅縮短濾網壽命並增加後續 TAB 阻礙</td></tr>
<tr><td>風管與箱體硬接（未裝軟接頭）或軟接繃太緊</td><td>振動傳導、箱體變形漏風，甚至撕裂帆布軟接</td></tr>
<tr><td>穿箱控制線管未封堵</td><td>成為未過濾旁通漏氣口，降低潔淨室正壓或污染送風品質</td></tr>
</tbody></table></div>
</details>
<div class="trap">
  <div><b>錯誤</b>在風管還沒清潔與試吹前，就先把正式中效濾網裝進 RCU 箱體裡試轉。</div>
  <div><b>後果</b>施工粉塵瞬間塞滿正式濾網，大幅縮短濾網壽命並阻礙後續 TAB 測試。</div>
  <div><b>正確</b>先裝臨時濾網試吹與清潔風管，合格後才換裝乾淨的正式濾網。</div>
</div>
</section>

<div class="recall"><p>為什麼 RCU 冰水盤管配管時要注意「下進上出」的接法？</p><div>下進上出不僅符合空氣逆流換熱原則，也利於水流由下往上將管內空氣順利推往高點排氣閥排出，避免盤管積氣造成氣塞。</div></div>
<div class="recall"><p>若 RCU 負壓段排水未設足夠高度的 U 型水封，或水封乾涸，現場會發生什麼問題？</p><div>外部技術夾層的髒空氣會經由排水管被倒吸進入 RCU 箱內造成潔淨室污染，同時冷凝水也因負壓吸力而無法排出導致水盤滿溢。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>分體箱體對接 EPDM 墊片須連續無斷點，封閉風管前須驗收箱內清潔與穿線孔封堵。</li>
<li>風機內置彈簧避震器的運輸固定螺栓就位後務必拆除，風管連接採防火帆布軟接。</li>
<li>冰水盤管設獨立支撐並採「下進上出」逆流接法，總管沖洗時必走旁通不進盤管。</li>
<li>負壓段排水設足夠高 U 型水封（如 500 Pa 負壓設 ≥ 100 mm），防倒吸髒空氣。</li>
<li>待風管清潔與試吹完成後才裝入正式中效濾網，防止施工粉塵瞬間塞滿濾材。</li>
</ol>
</section>
<details class="more"><summary>展開：完整出處與適用說明</summary><p class="src">出處：SMACNA HVAC Duct Construction Standards；原廠安裝維護手冊（IOM）通則；無塵室潔淨施工管理實務。</p></details>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>開機先記初始壓差</b>換上正式濾網、鎖好檢修門以後，記下每段濾網的初始壓差，之後換網就看它。</div>
  <div><b>點動先看轉向</b>三相馬達反轉時風量會大降、電流異常，升速前先點動確認轉向。</div>
  <div><b>實測 EC 陣列能不能互補</b>L4 測試時手動停掉一顆 EC 風機，確認其他幾顆會自動升速補回風量。</div>
</div>

<div class="nums">
  <div class="num"><b>0 至 +10 %</b><span>總風量容許誤差</span><small>或依案場 TAB 規範 ±5%（依規範）</small></div>
  <div class="num"><b>±0.5–1.0 °C</b><span>送風／室溫控制精度</span><small>穩定熱負載下維持設計值（依案場）</small></div>
</div>

<section><h3>測試階段總覽（對應 L1–L5）</h3>
<p class="gist">從 L1 箱體漏風試驗，一直到 L5 和 MAU、FFU 的壓差聯動，以及恢復時間測試。</p>
${HV.fig.timeline([
  {t:'L1', d:'風機與漏風測'},
  {t:'L2', d:'盤管保壓核對'},
  {t:'L3', d:'TAB 與壓差歸零'},
  {t:'L4', d:'PID 與冗餘警報'},
  {t:'L5', d:'MAU/FFU 聯動測'}
],{label:'RCU 測試五階段 (L1–L5) 時間軸'})}
<details class="more"><summary>展開：L1–L5 測試重點與執行見證分工表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>測試重點</th><th>執行 / 見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>風機性能抽測、箱體漏風試驗、外觀與安全連鎖</td><td>設備廠測試，業主/CxA 見證</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>型號核對、盤管保壓檢查、箱體外觀無損</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>風機轉向、電流、振動、盤管流量確認、濾網壓差歸零</td><td>承包商 / 原廠技師</td></tr>
<tr><td><b>L4 系統測試</b></td><td>BMS 點位、溫控 PID 穩定度、EC/VFD 調速與濾網堵塞警報</td><td>承包商 + 自控廠，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>與 MAU / FFU / 壓差系統聯動、潔淨室恢復時間與溫度均勻性</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<p class="gist">送電前要確認：正式濾網就位、運輸螺栓已拆、水路排氣完成、箱內沒有人也沒有工具。</p>
<ul class="chk">
<li>風管系統與 RCU 箱體內部已完成無塵清潔，臨時過濾網已拆除並換裝乾淨之正式初/中效濾網</li>
<li>冰水管路已完成沖洗、充水排氣，並確認盤管流量控制閥可正常開關</li>
<li>風機運輸固定螺栓已拆除，手盤葉輪轉動順暢無摩擦異音</li>
<li>電源相序正確、接地完成、EC 風機或 VFD 參數已依設計風量與最高頻率上限設定</li>
<li>所有風門（防火風門、調節風門）處於全開或初始測試位置</li>
</ul>
<details class="more"><summary>展開：首次送電啟動前 Hold Point 查驗要求</summary>
<div class="call hold"><b>首次送電啟動前</b>須確認風機箱內無人及工具遺留、檢修門全數鎖緊，並記錄乾淨濾網初始壓差作為日後更換基準。</div>
</details>
</section>

<section><h3>單機試車與 TAB 風量平衡</h3>
<p class="gist">先點動看轉向，再一段一段升速量電流和振動，然後配合 TAB 做風量和水量平衡。</p>
${HV.fig.flow([
  {t:'點動確認', sub:'查葉輪轉向正確'},
  {t:'電流振動', sub:'≤ FLA · 軸承振動'},
  {t:'TAB 總風量', sub:'皮托管/矩陣調速'},
  {t:'末端平衡', sub:'分支風門與 HEPA'},
  {t:'水側平衡', sub:'流量 ΔT 與壓降'}
],{label:'RCU 單機試車與 TAB 五步驟流程'})}
<details class="more"><summary>展開：五步驟詳細程序與 TAB 連結</summary>
<ol class="flow">
<li><b>點動確認</b>短暫啟動風機確認葉輪轉向正確（三相馬達若反轉，風量大幅下降且電流異常）</li>
<li><b>電流與振動量測</b>逐段升速至設計轉速，量測三相電流（不超過銘牌 FLA）與軸承/箱體振動值</li>
<li><b>TAB 總風量平衡</b>以皮托管（Pitot Tube）或風速矩陣量測總風量，調整 EC/VFD 轉速使總風量達設計值 ±5–10% <span class="tag">依規範</span></li>
<li><b>分支與 HEPA 風量平衡</b>配合 <a href="#flowtab">TAB 測試調整平衡</a> 調整末端分支風門與 HEPA 擴散器風量均勻度</li>
<li><b>盤管水側平衡</b>調整平衡閥使冰水流量達設計值，記錄冰水進出溫差與水側壓降</li>
</ol>
</details>
</section>

<section><h3>系統功能測試與驗收標準</h3>
<p class="gist">驗證溫度 PID、防結露保護、EC 陣列冗餘、濾網壓差警報，以及消防連鎖。</p>
<ul class="chk">
<li>溫度控制測試：模擬熱負載變化，驗證回風/送風溫度感測器與冰水比例閥 PID 控制穩定不震盪</li>
<li>防結露連鎖測試：若冰水供水低於設定值或接近露點，確認混水閥或警報保護動作正確</li>
<li>風機陣列冗餘測試：手動模擬單顆 EC 風機故障停機，確認其餘風機自動升速維持總風量與壓差</li>
<li>濾網壓差警報測試：模擬壓差超過設定值時，BMS 正確顯示高壓差警報</li>
<li>與火警連鎖測試：接收消防訊號時 RCU 依程序停機並關閉相關防火/防煙風門（消防部分請相關專業另行審查）</li>
</ul>
<details class="more"><summary>展開：踩雷案例與總風量、溫控精度與振動噪音驗收標準明細</summary>

<dl class="spec">
<dt>總風量容許誤差</dt><dd>設計總風量之 0% 至 +10%（或依案場 TAB 規範 ±5%）<span class="tag">依規範</span></dd>
<dt>溫度控制精度</dt><dd>穩定熱負載下，送風／室溫維持設計值 ±0.5–1.0 °C 以內 <span class="tag">依案場</span></dd>
<dt>振動與噪音</dt><dd>符合設備規格書及 ISO 10816 / AMCA 相關振動噪音標準</dd>
</dl>
</details>
<div class="trap">
  <div><b>錯誤</b>風機還沒鎖緊檢修門、也沒先點動確認轉向，就直接全速啟動並進行 TAB。</div>
  <div><b>後果</b>檢修門被負壓吸開或人員誤入危區，三相馬達反轉時風量劇減卻誤以為風門沒開。</div>
  <div><b>正確</b>Pre-start 確認鎖緊門扣與拆除螺栓，點動確認葉輪轉向正確後才升速。</div>
</div>
</section>

<div class="recall"><p>為什麼 RCU 首次啟動並換裝乾淨正式濾網後，一定要記錄「濾網初始壓差」？</p><div>作為 Day-1 基準，日後以「壓差達初始值 2 倍或設計終阻」排程換網。</div></div>
<div class="recall"><p>L4 系統測試時，如何驗證多顆 EC 風機陣列的冗餘能力？</p><div>運轉中手動停一顆 EC 風機，確認其餘自動升速補償，風量與壓差維持設計範圍。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>Pre-start 確認箱內清潔、換裝正式濾網、拆運輸螺栓並鎖緊門扣。</li>
<li>首次啟動先點動確認轉向，並記錄濾網初始壓差。</li>
<li>皮托管或風速矩陣執行 TAB，總風量達設計 0% 至 +10%（或規範 ±5%）。</li>
<li>L4 測溫控 PID（±0.5–1.0 °C）、防結露、EC 單顆停機升速與濾網警報。</li>
<li>L5 驗證 MAU / FFU 壓差聯動及火警連鎖關風門（消防請另行審查）。</li>
</ol>
</section>
<details class="more"><summary>展開：完整出處與適用說明</summary><p class="src">出處：ISO 14644-3（Cleanrooms and associated controlled environments — Test methods）；NEBB Procedural Standards for Testing, Adjusting, and Balancing；ASHRAE Guideline 0。</p></details>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>看壓差決定換網</b>壓差到初始值的 2 倍或到終壓損就排程更換，不能等到濾材破掉污染 HEPA。</div>
  <div><b>轉速上升代表有地方堵</b>固定風量下 EC / VFD 轉速逐月上升，代表下游濾網堵了，或風門被關小。</div>
  <div><b>非生產時段降風量省電</b>風機耗電大約跟轉速的三次方成正比：風量降到 80%，耗電和發熱大約剩 51%。</div>
</div>

<div class="nums">
  <div class="num"><b>2× 初始 ΔP</b><span>濾網排程更換警戒</span><small>壓差達初始值兩倍或設計終阻時更換（經驗值）</small></div>
  <div class="num"><b>約 51 %</b><span>風量降 80% 時功耗</span><small>相似定律 P ∝ N³，0.8³ ≈ 0.512（換算常數）</small></div>
</div>

<section><h3>日常監控與關鍵趨勢指標</h3>
<p class="gist">每天追蹤濾網壓差、固定風量下的風機轉速、盤管水溫差，提早發現堵塞和結垢。</p>
${HV.fig.bars([
  ['100% 正常風量', 100, 'var(--brand)'],
  ['80% Setback 風量', 51, 'var(--ok)']
],{unit:'% 風機功耗', label:'非生產時段降載 (Setback) 風機耗電比較（P ∝ N³）'})}
<div class="call memo"><b>RCU 維運口訣</b>「轉速爬升查下游堵塞、閥全開溫高查氣塞過濾器、箱外結露查露點與水封。」</div>
<details class="more"><summary>展開：三大日常關鍵趨勢指標明細</summary>
<p>RCU 維運的核心在於透過趨勢數據提早發現濾網老化、盤管積垢或風機異常，避免等到無塵室溫度飆高或潔淨度失格才處理：</p>
<dl class="spec">
<dt>濾網壓差（ΔP）</dt><dd>記錄初效與中效濾網的即時壓差。壓差達初始值 2 倍或設計終阻時排程更換，不可等到壓破濾材</dd>
<dt>EC / VFD 轉速與電流</dt><dd>在固定風量設定下，若轉速（Hz / %）逐月爬升，代表下游濾網或 HEPA 阻塞，或風門異常關小</dd>
<dt>盤管水側 ΔT 與閥開度</dt><dd>閥開度已達 100% 但室溫仍偏高，且水側 ΔT 異常偏小或偏大，代表盤管結垢、氣塞或冰水流量不足</dd>
</dl>
</details>
</section>

<section><h3>定期保養週期表</h3>
<p class="gist">換濾網以實際壓差到終壓損為主、日曆為輔；更換時選停機或低產能時段，做好下游防塵。</p>
${HV.fig.timeline([
  {t:'每日', d:'BMS 溫壓警報'},
  {t:'每月', d:'聽音水封門扣'},
  {t:'每季', d:'換初效查取壓管'},
  {t:'半年', d:'清網查端子避震'},
  {t:'每年', d:'換中效清盤管校正'}
],{label:'RCU 定期保養五級週期'})}
<details class="more"><summary>展開：定期保養各週期明細表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>保養項目</th></tr></thead>
<tbody>
<tr><td>每日（BMS 自動）</td><td>檢視送/回風溫度、濾網壓差、風機運轉狀態及有無故障警報</td></tr>
<tr><td>每月</td><td>現場巡檢聽音辨識軸承異音、檢視排水水封是否存水、檢查箱體門扣氣密</td></tr>
<tr><td>每季 / 依壓差</td><td>更換或清潔初效濾網；檢查壓差開關取壓軟管有無脫落或折彎</td></tr>
<tr><td>每半年</td><td>檢查 EC/VFD 散熱風扇與電氣端子溫度、冰水過濾器（Y-Strainer）清網、檢查風機避震器</td></tr>
<tr><td>每年</td><td>中效濾網更換（依壓差）、盤管鰭片清潔（吸塵與無塵清洗）、水閥行程與溫度感測器校正</td></tr>
</tbody></table></div>
<p>濾網更換應以「實際壓差達終阻」為主、日曆週期為輔 <span class="tag">經驗值</span>；無塵室更換濾網須於停機或低產能時段進行，並做好下游防塵保護。</p>
</details>
</section>

<section><h3>故障排查表</h3>
<p class="gist">風量下降先查濾網和轉向；閥全開還是溫度高，查氣塞和過濾器；結露滴水查露點和水封；振動查葉輪和軸承。</p>
<details class="more"><summary>展開：踩雷案例與四大常見異常現象、可能原因與先檢查項目表</summary>

<div class="scroll"><table class="stack">
<thead><tr><th>異常現象</th><th>可能原因</th><th>先檢查項目</th></tr></thead>
<tbody>
<tr><td><b>循環風量明顯下降</b></td><td>濾網阻塞、風機反轉、皮帶斷裂/打滑（AC 機）、防火風門誤關</td><td>各段濾網壓差、風機電流與轉速、下游風門開關狀態</td></tr>
<tr><td><b>潔淨室溫度偏高（閥全開）</b></td><td>冰水供水溫度偏高、盤管內部空氣氣塞、Y 型過濾器阻塞、風機發熱異常</td><td>盤管進出口水溫與 ΔT、高點排氣、過濾器前後壓差、冰水閥實際開度</td></tr>
<tr><td><b>盤管後段或箱外結露滴水</b></td><td>冰水進水低於室內露點、保溫破損、排水水封堵死溢水</td><td>比對冰水溫度與室內露點、檢視排水盤與 U 型水封、檢查箱體斷熱條</td></tr>
<tr><td><b>振動與噪音突然變大</b></td><td>葉輪積塵不平衡、軸承磨損、避震器彈簧斷裂、軟接破損漏風</td><td>停機檢視葉輪清潔度與軸承間隙、檢查避震器與風機轉速</td></tr>
</tbody></table></div>
</details>
<div class="trap">
  <div><b>錯誤</b>只按固定日曆週期換濾網不看壓差，或濾網壓差已超標仍拖延更換。</div>
  <div><b>後果</b>濾材過早被壓破導致粉塵直衝下游 HEPA，或風機長時間高負載浪費電費。</div>
  <div><b>正確</b>以壓差達初始值 2 倍或設計終阻為主排程更換，並選低初阻高容塵濾網。</div>
</div>
</section>

<section><h3>節能運轉與非生產時段（Setback）</h3>
<p class="gist">非生產時段確認可行後降低 ACH，風機電費可以省將近一半；選低初壓損、高容塵量的濾網，也能降長期壓損。</p>
<details class="more"><summary>展開：Setback 降載與濾網最佳化節能說明</summary>
<ul>
<li><b>非生產時段降載（Setback）</b>：當製程設備停機、人員撤離時，經業主與製程確認後，可調降 RCU 轉速以降低 ACH（例如維持基本潔淨度與正壓即可）。依據風機相似定律（<code>P ∝ N³</code>），風量降為 80%，風機耗電與發熱可大幅降至約 51%。</li>
<li><b>濾網壓降最佳化</b>：選用低初始壓損、高容塵量的袋式或摺疊濾網，長期運轉節省的風機電費往往遠高於濾網採購價差。</li>
</ul>
</details>
</section>

<div class="recall"><p>在固定風量設定下，如果 RCU 的 EC/VFD 轉速（Hz / %）逐月爬升，最可能代表什麼現象？</p><div>代表下游初/中效濾網或末端 HEPA 逐漸積塵阻塞，或是下游風門異常關小，風機必須升速以維持設定風量。</div></div>
<div class="recall"><p>非生產時段將 RCU 風量調降為原本的 80%，依據相似定律風機耗電與發熱約降至原本的幾成？</p><div>依據風機相似定律 <code>P ∝ N³</code>，<code>0.8³ = 0.512</code>，風機耗電與發熱可大幅降至約 51%。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>每日追蹤濾網壓差、固定風量下的風機轉速及盤管水側 ΔT 與閥開度趨勢。</li>
<li>濾網以「壓差達初始 2 倍或終阻」為主更換，更換時選低產能時段並保護下游。</li>
<li>每月巡檢軸承異音、水封是否存水及門扣氣密，每半年清 Y 型過濾器與查端子。</li>
<li>盤管後段或箱外結露先比對冰水溫與室內露點，並檢視 U 型水封與斷熱條。</li>
<li>非生產時段經確認可降速至 80%（耗電降至約 51%），並選高容塵低初阻濾網。</li>
</ol>
</section>
<details class="more"><summary>展開：完整出處與適用說明</summary><p class="src">出處：ASHRAE/ACCA Standard 180（Commercial Building HVAC Maintenance）；ASHRAE Handbook—HVAC Applications「Clean Spaces」；風機相似定律。</p></details>`
});
