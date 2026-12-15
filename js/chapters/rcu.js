/* 模組：RCU 循環空調箱 */

HV.mod({id:'rcu',links:['ffu','dcc','mau','pressure'],concepts:['ach','shf','dp'],sys:'air',dom:['cr'],order:45,name:'RCU 循環空調箱',short:'RCU',desc:'潔淨室循環空氣處理、顯熱除濕負荷、靜壓功耗與垂直層流／混流配置',
html:`<div class="band">
<div class="intro">
<div><h2>RCU 循環空調箱：大風量低溫差循環與顯熱控制</h2>
<p>在無塵室系統中，<b>MAU 負責外氣與全廠露點（潛熱）</b>，<b>RCU（Recirculation Air Handling Unit）則負責循環風量、潔淨度稀釋（ACH）與室內顯熱移除</b>。依潔淨等級不同，可採「非單向流（混流）RCU 直送 HEPA」，或「垂直單向流搭配 FFU 與技術夾層循環」。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="rcu-seg"><button data-m="mix" aria-pressed="true">混流 / 非單向流 (ISO 6–8)</button><button data-m="vlf" aria-pressed="false">垂直單向流 / 層流 (ISO 5)</button></div></div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>RCU 管溫度，MAU 管濕度</b>RCU 把室內空氣抽回來、降溫、過濾後再送回去，只處理顯熱。濕度和外氣交給 MAU。</div>
  <div><b>風機的電也是熱</b>RCU 風量大、溫差小，風機發熱常佔盤管負荷的 15–35%。不算進去，夏天就會超溫。</div>
  <div><b>靜壓要用濾網變髒後的值</b>初效、中效和末端 HEPA 都要用終壓損算全壓，不然半年後風量就掉下來。</div>
</div>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="rcu-svg" viewBox="0 0 760 320" style="width:100%;min-width:560px;height:auto" role="img" aria-label="RCU 循環氣流配置示意圖"></svg></div><p class="hint" id="rcu-hint"></p></div>
<div class="card">
<label class="sl"><span class="r"><span>潔淨室面積 A</span><output id="rcu-oa"></output></span><input type="range" id="rcu-a" min="100" max="2000" step="50" value="500"></label>
<label class="sl"><span class="r"><span>潔淨室淨高 H</span><output id="rcu-oh"></output></span><input type="range" id="rcu-h" min="2.5" max="5.0" step="0.1" value="3.2"></label>
<div id="rcu-mix-ctl">
<label class="sl"><span class="r"><span>目標換氣次數 ACH</span><output id="rcu-oach"></output></span><input type="range" id="rcu-ach" min="15" max="80" step="5" value="40"></label>
</div>
<div id="rcu-vlf-ctl" hidden>
<label class="sl"><span class="r"><span>目標斷面風速 v</span><output id="rcu-ov"></output></span><input type="range" id="rcu-v" min="0.25" max="0.55" step="0.05" value="0.40"></label>
</div>
<label class="sl"><span class="r"><span>室內製程與照明顯熱 Qs</span><output id="rcu-oqs"></output></span><input type="range" id="rcu-qs" min="20" max="400" step="10" value="120"></label>
<label class="sl"><span class="r"><span>系統總全壓 Pt（含箱內外與終阻）</span><output id="rcu-opt"></output></span><input type="range" id="rcu-pt" min="300" max="1200" step="25" value="650"></label>
<label class="sl"><span class="r"><span>風機與馬達總效率 η</span><output id="rcu-oeta"></output></span><input type="range" id="rcu-eta" min="50" max="80" step="1" value="65"></label>
<div class="grp"><h4>計算結果</h4><div id="rcu-res"></div></div>
</div>
</div>
<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">RCU 常用在 ISO 6–8 的無塵室，或是 FFU 前面的循環段。先把這幾個詞弄懂。</p>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>RCU 循環空調箱</h4><div class="dir">把室內空氣抽回來處理再送回</div><p>Recirculation Unit。裡面有濾網、乾盤管和風機。和 MAU 不一樣，它處理的是室內的回風，不是外氣，所以風量大很多。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>換氣次數 ACH</h4><div class="dir">一小時把房間空氣換幾輪</div><p>循環風量 ÷ 房間體積。ISO 7–8 常見 20–60 次/h。上方預設 500 m² × 3.2 m 高 × 40 次/h ＝ 64,000 CMH。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>全壓 Pt</h4><div class="dir">風機要克服的總阻力</div><p>包括箱體內各段（濾網、盤管、風門）和外面的風管、末端 HEPA。濾網會越用越髒，所以要用「終壓損」來加總，不是新濾網的初壓損。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>風機發熱</h4><div class="dir">風機的電變成空氣裡的熱</div><p>風機電功率 ≈ 風量 × 全壓 ÷ 效率。這些電最後幾乎全部變成熱，跟著空氣送進室內，所以盤管要多帶走這一份。</p></div>
<div class="lc" style="--c:var(--h)"><h4>室內溫差 vs 盤管溫差</h4><div class="dir">兩個不一樣的 ΔT</div><p><b>室內溫差</b>是只算室內設備熱時空氣要降幾度；<b>盤管溫差</b>是再加上風機熱以後，盤管實際要讓空氣降幾度。後者一定比較大。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>EC 風機陣列</h4><div class="dir">好幾顆小風機並排</div><p>用多顆直驅 EC 風機取代一顆大風機加皮帶。一顆壞了，其他幾顆自動升速補風量，也不會有皮帶掉粉塵的問題。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>RCU 的盤管負荷＝室內顯熱＋風機發熱，而風機發熱又跟全壓成正比，所以濾網壓損一路影響到冷量。</div>
</div>
<div class="sec">
<h3>算一次給你看：500 m² 的 ISO 7 無塵室</h3>
<p class="lead">用上方計算機的預設值，一步一步算。</p>
<div class="doc">
<ol class="flow">
<li><b>算風量</b>500 m² × 3.2 m ＝ 1,600 m³，乘 40 次/h ＝ <b>64,000 CMH</b>。</li>
<li><b>算風機耗電，也就是風機發熱</b>64,000 ÷ 3,600 ≈ 17.8 m³/s，× 全壓 650 Pa ÷ 效率 0.65 ≈ <b>17.8 kW</b>。</li>
<li><b>算盤管總負荷</b>室內製程和照明 120 kW ＋ 風機 17.8 kW ＝ <b>137.8 kW</b>，風機熱約佔 13%。</li>
<li><b>算溫差</b>只看室內 120 kW，空氣降 5.6 K 就夠；加上風機熱，盤管要讓空氣降 <b>6.4 K</b>。</li>
<li><b>算冰水量</b>137.8 ÷（1.163 × 5）≈ <b>23.7 m³/h</b>。如果漏算風機熱，只會選到約 20.6 m³/h，夏天就差了這 13%。</li>
</ol>
<div class="call warn"><b>濾網變髒時發生什麼</b>全壓從 650 Pa 升到 900 Pa，風機耗電就從 17.8 kW 變成約 24.6 kW，盤管負荷也跟著多 7 kW。這就是為什麼全壓和冷量都要用終壓損來算。你可以把上方「系統總全壓」拉到 900 看看。</div>
</div>
</div>

<div class="sec">
<h3>核心設計公式與系統邊界</h3>
<p class="lead">RCU 的循環風量通常由「潔淨度（ACH 或斷面風速）」決定，遠大於單純帶走顯熱所需的風量，因此顯熱溫差 ΔT 通常很小（僅 1.5–6 K），形成大風量、低溫差的特徵。</p>
<div class="grid3" style="margin-top:14px">
<div class="lc" style="--c:var(--cold)"><h4>循環風量決定準則</h4><p>非單向流：<code>Q = A × H × ACH</code>（CMH）。<br>單向流：<code>Q = A × v × 3,600</code>（CMH）。<br>由於循環風量極大，RCU 盤管多採「乾盤管（高溫冰水，如 13–15 °C 以上）」只移顯熱不除濕，避免重複除濕與結露。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>風機發熱不可忽略</h4><p>風機消耗的電功率最終幾乎全數轉為氣流熱負荷：<code>P_fan = (V × Pt) / (1,000 × η)</code>。在低 ΔT 大風量無塵室中，風機發熱常占總顯熱負荷的 15–35%，設計盤管總冷量必須計入 <code>Q_coil = Q_room + P_fan</code>。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>RCU 直送 vs DCC + FFU</h4><p>ISO 6–8（Class 1,000–100,000）多採 RCU 搭配末端 HEPA 送風口；ISO 5（Class 100）以上因風量龐大、風管尺寸受限，通常改採天井滿布 <b>FFU</b> 配合回風夾道 <b>DCC 乾盤管</b>，或以小型 RCU 負責局部溫控。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>先定 ACH 或斷面風速算風量；全壓用所有濾網的終壓損；盤管冷量加上風機發熱；用中溫冰水防結露</td><td><a href="#rcu/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>風機曲線要標新濾網和髒濾網兩個點；選型書列出風機熱負荷；箱體漏風和斷熱橋等級；濾網抽換空間</td><td><a href="#rcu/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>拆掉避震器的運輸螺栓；試吹清潔完才裝正式濾網；負壓段排水要做夠深的水封</td><td><a href="#rcu/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>送電前確認正式濾網就位；點動檢查轉向；TAB 風量平衡；停一顆 EC 風機測冗餘</td><td><a href="#rcu/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>追濾網壓差和固定風量下的轉速趨勢；壓差到初始 2 倍就排程換網；非生產時段降風量省電</td><td><a href="#rcu/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>RCU 盤管冷量為什麼不能只算室內設備的 120 kW？</p><div>風機的 17.8 kW 電最後也變成熱，送進室內。盤管要帶走 137.8 kW，漏算就少了約 13%。</div></div>
<div class="recall"><p>風機曲線為什麼要同時標新濾網和髒濾網兩個點？</p><div>只標髒濾網的點，會漏掉剛換新網、阻力最小時風量變大、馬達過載的風險。</div></div>
<div class="recall"><p>固定風量下，EC 風機轉速每個月慢慢上升，代表什麼？</p><div>下游濾網越來越髒，或某個風門被關小了。風機要轉更快才能維持風量。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>RCU 只處理顯熱和循環風量，濕度和外氣交給 MAU。</li>
<li>盤管冷量＝室內顯熱＋風機發熱，風機熱常佔 15–35%。</li>
<li>全壓要用所有濾網的終壓損加總，安全係數只加一次。</li>
<li>風機曲線要同時看新濾網和髒濾網兩個操作點。</li>
<li>依壓差換濾網，不要等到濾網破了污染下游 HEPA。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
  let mode='mix';
  function drawSvg(cmh,vAir,ach,dtRoom,pfan){
    const s=$('rcu-svg');
    if(mode==='mix'){
      s.innerHTML=`
      <defs><marker id="rcu-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="currentColor"/></marker></defs>
      <!-- RCU 箱體 -->
      <rect x="30" y="65" width="240" height="190" rx="8" fill="none" stroke="var(--ink)" stroke-width="2"/>
      <text x="150" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">RCU 循環空調箱</text>
      <!-- 內部機能段 -->
      <rect x="45" y="85" width="35" height="150" rx="3" fill="var(--mute)" fill-opacity=".18" stroke="var(--mute)"/>
      <text x="62" y="160" text-anchor="middle" font-size="11" fill="var(--ink)" transform="rotate(-90 62 160)">初/中效濾網</text>
      <rect x="95" y="85" width="55" height="150" rx="3" fill="var(--cold)" fill-opacity=".18" stroke="var(--cold)"/>
      <text x="122" y="160" text-anchor="middle" font-size="11" fill="var(--cold)" transform="rotate(-90 122 160)">冰水顯熱盤管</text>
      <rect x="165" y="85" width="85" height="150" rx="3" fill="var(--v)" fill-opacity=".15" stroke="var(--v)"/>
      <text x="207" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="var(--v)">EC / VFD</text>
      <text x="207" y="170" text-anchor="middle" font-size="11" fill="var(--v)">送風機</text>
      <!-- MAU 補風 -->
      <path d="M10 35 H55 V65" fill="none" stroke="var(--wb)" stroke-width="2.5" style="color:var(--wb)" marker-end="url(#rcu-ar)"/>
      <text x="10" y="25" font-size="11" font-weight="700" fill="var(--wb)">MAU 外氣</text>
      <!-- 潔淨室 -->
      <rect x="370" y="45" width="355" height="230" rx="8" fill="none" stroke="var(--brand)" stroke-width="2"/>
      <text x="548" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">潔淨室 (混流式 ISO 6–8)</text>
      <!-- 送風管與 HEPA -->
      <path d="M270 115 H420" fill="none" stroke="var(--cold)" stroke-width="3" style="color:var(--cold)" marker-end="url(#rcu-ar)"/>
      <text x="320" y="105" text-anchor="middle" font-size="11" fill="var(--cold)">${cmh.toLocaleString()} CMH</text>
      <rect x="430" y="65" width="90" height="26" rx="3" fill="var(--ok)" fill-opacity=".2" stroke="var(--ok)"/>
      <text x="475" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">HEPA 箱</text>
      <rect x="570" y="65" width="90" height="26" rx="3" fill="var(--ok)" fill-opacity=".2" stroke="var(--ok)"/>
      <text x="615" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">HEPA 箱</text>
      <!-- 擴散氣流 -->
      <path d="M475 95 v50 M475 95 l-25 45 M475 95 l25 45" stroke="var(--cold)" stroke-width="1.5" stroke-dasharray="3 3"/>
      <path d="M615 95 v50 M615 95 l-25 45 M615 95 l25 45" stroke="var(--cold)" stroke-width="1.5" stroke-dasharray="3 3"/>
      <text x="548" y="180" text-anchor="middle" font-size="12" fill="var(--ink)">稀釋換氣：${ach} ACH</text>
      <text x="548" y="200" text-anchor="middle" font-size="11" fill="var(--mute)">室內顯熱 ΔT = ${f(dtRoom,2)} K ｜ 風機發熱 ${f(pfan,1)} kW</text>
      <!-- 回風管 -->
      <path d="M370 235 H275" fill="none" stroke="var(--hot)" stroke-width="2.5" style="color:var(--hot)" marker-end="url(#rcu-ar)"/>
      <text x="322" y="253" text-anchor="middle" font-size="11" fill="var(--hot)">低牆回風道</text>`;
      $('rcu-hint').textContent='混流式：RCU 風機須同時克服箱內濾網/盤管阻力與箱外風管、末端 HEPA 終阻。';
    }else{
      s.innerHTML=`
      <defs><marker id="rcu-ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="currentColor"/></marker></defs>
      <!-- 整體建築剖面 -->
      <rect x="240" y="35" width="480" height="255" rx="8" fill="none" stroke="var(--brand)" stroke-width="2"/>
      <!-- 回風靜壓箱 Plenum -->
      <rect x="240" y="35" width="480" height="55" fill="var(--cold)" fill-opacity=".08" stroke="var(--brand)" stroke-dasharray="4 4"/>
      <text x="480" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="var(--brand)">天井回風靜壓箱 (Return Plenum)</text>
      <!-- FFU 層 -->
      <rect x="260" y="90" width="130" height="24" rx="2" fill="var(--ok)" fill-opacity=".22" stroke="var(--ok)"/>
      <rect x="415" y="90" width="130" height="24" rx="2" fill="var(--ok)" fill-opacity=".22" stroke="var(--ok)"/>
      <rect x="570" y="90" width="130" height="24" rx="2" fill="var(--ok)" fill-opacity=".22" stroke="var(--ok)"/>
      <text x="480" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">FFU + ULPA/HEPA 滿布天井</text>
      <!-- 層流箭頭 -->
      <path d="M325 120 v80 M410 120 v80 M495 120 v80 M580 120 v80 M645 120 v80" stroke="var(--cold)" stroke-width="1.8" style="color:var(--cold)" marker-end="url(#rcu-ar2)"/>
      <text x="480" y="165" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)" style="paint-order:stroke;stroke:#fff;stroke-width:4px">垂直單向流 v = ${f(vAir,2)} m/s (${cmh.toLocaleString()} CMH)</text>
      <!-- 高架地板與 Sub-fab -->
      <line x1="240" y1="215" x2="720" y2="215" stroke="var(--ink)" stroke-width="3" stroke-dasharray="10 4"/>
      <text x="480" y="238" text-anchor="middle" font-size="11" fill="var(--mute)">高架地板 (Raised Floor) → 下吹至 Sub-fab / 側牆回風夾道</text>
      <text x="480" y="262" text-anchor="middle" font-size="11" fill="var(--mute)">室內顯熱 ΔT = ${f(dtRoom,2)} K ｜ 循環總風機功率 ${f(pfan,1)} kW</text>
      <!-- RCU/DCC 側邊夾道處理 -->
      <rect x="35" y="75" width="155" height="175" rx="8" fill="none" stroke="var(--ink)" stroke-width="2"/>
      <text x="112" y="63" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">回風夾道 RCU / DCC</text>
      <rect x="52" y="95" width="45" height="135" rx="3" fill="var(--cold)" fill-opacity=".18" stroke="var(--cold)"/>
      <text x="74" y="162" text-anchor="middle" font-size="11" fill="var(--cold)" transform="rotate(-90 74 162)">顯熱盤管</text>
      <rect x="112" y="95" width="60" height="135" rx="3" fill="var(--v)" fill-opacity=".15" stroke="var(--v)"/>
      <text x="142" y="162" text-anchor="middle" font-size="11" fill="var(--v)" transform="rotate(-90 142 162)">循環風機</text>
      <!-- 回風與送入靜壓箱 -->
      <path d="M240 250 H112 V250" fill="none" stroke="var(--hot)" stroke-width="2.5" style="color:var(--hot)"/>
      <path d="M112 75 V58 H235" fill="none" stroke="var(--cold)" stroke-width="2.5" style="color:var(--cold)" marker-end="url(#rcu-ar2)"/>
      <path d="M10 35 H112 V58" fill="none" stroke="var(--wb)" stroke-width="2" style="color:var(--wb)" marker-end="url(#rcu-ar2)"/>
      <text x="12" y="25" font-size="11" font-weight="700" fill="var(--wb)">MAU 外氣</text>`;
      $('rcu-hint').textContent='垂直單向流：風量由面積×斷面風速決定，極大風量常由天井 FFU 與回風夾道 RCU/DCC 分工克服靜壓。';
    }
  }

  function run(){
    const A=+$('rcu-a').value, H=+$('rcu-h').value, ach=+$('rcu-ach').value, vAir=+$('rcu-v').value;
    const Qs=+$('rcu-qs').value, Pt=+$('rcu-pt').value, eta=+$('rcu-eta').value/100;
    out('rcu-oa',A+' m²'); out('rcu-oh',f(H,1)+' m'); out('rcu-oach',ach+' ACH');
    out('rcu-ov',f(vAir,2)+' m/s'); out('rcu-oqs',Qs+' kW'); out('rcu-opt',Pt+' Pa'); out('rcu-oeta',Math.round(eta*100)+' %');

    const V_room=A*H;
    const cmh = mode==='mix' ? Math.round(V_room*ach) : Math.round(A*vAir*3600);
    const m3s = cmh/3600;
    const achEquiv = cmh/V_room;
    const vEquiv = m3s/A;
    const pFan = (m3s*Pt)/(1000*eta);
    const Qcoil = Qs + pFan;
    const dtRoom = Qs/(1.21*m3s);
    const dtCoil = Qcoil/(1.21*m3s);
    const flowWater = Qcoil/(1.163*5); // 假設冰水溫差 5 K
    const fanShare = (pFan/Qcoil)*100;

    $('rcu-res').innerHTML = ro([
      ['循環風量 Q', cmh.toLocaleString(), 'CMH'],
      ['風機電功率 (發熱)', f(pFan,1), 'kW']
    ]) + kv([
      ['盤管總顯熱負荷 (含風機熱)', f(Qcoil,1), 'kW'],
      ['室內空氣溫差 ΔT_room', f(dtRoom,2), 'K'],
      ['盤管空氣溫差 ΔT_coil', f(dtCoil,2), 'K'],
      ['等效換氣次數 / 斷面風速', `${f(achEquiv,1)} ACH / ${f(vEquiv,2)} m/s`, ''],
      ['風機發熱佔盤管負荷比', f(fanShare,1), '%'],
      ['所需冰水量 (ΔTw = 5 K)', f(flowWater,1), 'm³/h']
    ]) + (fanShare>35 ? `<div class="alert mid">風機發熱佔盤管負荷達 ${f(fanShare,0)}%，建議降低系統壓損（擴大風管或選低壓損濾網）並選用高效率 EC 風機。</div>` : '');

    drawSvg(cmh,vEquiv,Math.round(achEquiv),dtRoom,pFan);
  }

  $('rcu-seg').addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b)return;
    mode=b.dataset.m;
    $('rcu-seg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    $('rcu-mix-ctl').hidden=mode!=='mix';
    $('rcu-vlf-ctl').hidden=mode!=='vlf';
    if(mode==='vlf') $('rcu-pt').value=450; else $('rcu-pt').value=650;
    run();
  });

  ['rcu-a','rcu-h','rcu-ach','rcu-v','rcu-qs','rcu-pt','rcu-eta'].forEach(id=>$(id).addEventListener('input',run));
  renders.push(run);
  run();
}});
