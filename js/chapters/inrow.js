/* 模組：列間空調 In-Row */
HV.mod({id:'inrow',links:['crah','containment','fwu','coil','chiller','rdhx','pump'],concepts:['retctl','airbypass','shf','dp'],sys:'air',dom:['dc'],order:70,name:'列間空調 In-Row',short:'列間空調',desc:'冰水式 / 直膨式 In-Row、近端冷卻、熱通道封閉、回風控制、N+1',
html:`<div class="band">
<div class="intro">
<div><h2>列間空調：把空調搬進機櫃列，熱風在一兩公尺內就被吸回</h2>
<p>In-Row 空調和機櫃同高、並排安裝在機櫃列中，從熱通道吸熱風、往冷通道水平送冷風。氣流路徑短，不靠高架地板配風，搭配熱通道封閉時回風溫度高、盤管能力與效率都好。下方用一列的熱負載與送回風溫度，算出所需風量、台數與 N+1。</p></div>
<div class="key">V [m³/s] = Q [kW] / (1.21 × ΔT [K])</div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>台數常由風量決定</b>高進風溫度、小溫差時，所需風量會先碰到單台上限；冷量和風量兩個台數取大的那個。</div>
  <div><b>均勻穿插、群組控制</b>In-Row 要平均穿插在機櫃列中，同一個通道的機台共用訊號群組控制，不能集中在列端或各自跑 PID。</div>
  <div><b>高溫冰水要重算顯冷</b>型錄冷量常以 7/12 °C 冰水標示；改用 15–20 °C 冰水時，淨顯冷量可能只剩五到六成。</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="ir-svg" viewBox="0 0 640 330" role="img" aria-label="列間空調平面配置"></svg></div>
<p class="hint">一列機櫃的平面示意：上方為封閉熱通道，下方為冷通道。灰色為機櫃、藍色為 In-Row（虛線為 N+1 備援台）。單台能力以「回風 35 °C、冰水供水 15 °C」為額定點，依回風與冰水溫度差線性修正（示意），實際依型錄性能表。</p>
</div>
<div class="card">
<div class="grp"><h4>負載與氣流</h4>
<label class="sl"><span class="r"><span>本列 IT 熱負載</span><output id="ir-o1"></output></span><input type="range" id="ir-q" min="20" max="600" step="5" value="240"></label>
<label class="sl"><span class="r"><span>單櫃功率</span><output id="ir-o2"></output></span><input type="range" id="ir-rk" min="4" max="50" step="1" value="20"></label>
<label class="sl"><span class="r"><span>送風（冷通道）溫度</span><output id="ir-o3"></output></span><input type="range" id="ir-ts" min="18" max="27" step="0.5" value="24"></label>
<label class="sl"><span class="r"><span>伺服器溫升 ΔT<sub>IT</sub></span><output id="ir-o4"></output></span><input type="range" id="ir-dt" min="6" max="20" step="0.5" value="12"></label>
<label class="sl"><span class="r"><span>旁通 / 回流比例</span><output id="ir-o5"></output></span><input type="range" id="ir-by" min="0" max="40" step="1" value="5"></label></div>
<div class="grp"><h4>單台設備與冰水（依型錄）</h4>
<label class="sl"><span class="r"><span>單台最大風量</span><output id="ir-o6"></output></span><input type="range" id="ir-vu" min="2000" max="14000" step="100" value="8000"></label>
<label class="sl"><span class="r"><span>單台額定顯熱能力（回風 35 °C、冰水 15 °C）</span><output id="ir-o7"></output></span><input type="range" id="ir-qu" min="10" max="80" step="1" value="40"></label>
<label class="sl"><span class="r"><span>冰水供水溫度</span><output id="ir-o8"></output></span><input type="range" id="ir-tw" min="7" max="22" step="0.5" value="15"></label>
<label class="sl"><span class="r"><span>冰水 ΔT</span><output id="ir-o9"></output></span><input type="range" id="ir-wd" min="4" max="10" step="0.5" value="6"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-ir="240,20,24,12,5,8000,40,15,6">熱通道封閉</button><button class="chip" data-ir="240,20,24,12,30,8000,40,15,6">未封閉（旁通 30%）</button><button class="chip" data-ir="240,20,21,12,30,8000,40,10,6">傳統低溫送風</button><button class="chip" data-ir="400,40,25,15,5,10000,60,18,6">高密度 40 kW/櫃</button>
</div></div>
<div class="grp"><h4>計算結果</h4><div id="ir-res"></div></div>
</div>
</div>

<div class="sec">
<h3>算一次給你看：一列 240 kW、熱通道封閉</h3>
<p class="lead">用上方計算機的預設值（熱通道封閉）。</p>
<div class="doc">
<ol class="flow">
<li><b>伺服器風量</b>240 kW、伺服器溫升 12 K：240 ÷（1.21 × 12）＝ 16.5 m³/s，約 <b>59,500 m³/h</b>。加上 5% 旁通，空調總風量約 62,600 m³/h。</li>
<li><b>冷量算台數</b>回風 35.4 °C、冰水 15 °C 時，單台修正後約 40.8 kW，240 ÷ 40.8 → <b>6 台</b>。</li>
<li><b>風量算台數</b>單台最大 8,000 m³/h，62,600 ÷ 8,000 → <b>8 台</b>。</li>
<li><b>取大者</b>N ＝ 8 台，加 1 台備援，共裝 <b>9 台</b>。這一列是風量決定台數，不是冷量。</li>
<li><b>N+1 一起跑</b>9 台平均分擔時每台約 87% 風量，總風扇耗電約是 8 台全速的 79%。</li>
</ol>
<div class="call warn"><b>按「未封閉（旁通 30%）」看看</b>伺服器風量一樣，但旁通 30% 讓總風量變成約 85,000 m³/h，回風降到 32.4 °C、單台能力降到 34.8 kW，台數從 9 台變成 <b>12 台</b>。</div>
<div class="call"><b>預設結果的結露提醒</b>冰水 15 °C 比送風 24 °C 低很多，盤管表面可能低於機房露點。In-Row 應做顯熱冷卻，計算機建議提高冰水溫度，並核對機房露點。</div>
</div>
</div>

<div class="sec">
<h3>冰水式與直膨式</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>冰水式 CW In-Row</th><th>直膨式 DX In-Row</th></tr></thead>
<tbody>
<tr><td><b>冷源</b></td><td>中央冰水系統；機內只有盤管、風扇、二通 / 三通閥</td><td>機內有壓縮機（多為變頻）與蒸發器；冷凝器在室外（氣冷）或用冷卻水 / 乾式冷卻器（水冷 DX）</td></tr>
<tr><td><b>單台能力</b></td><td>較大，300 mm 寬約 20–40 kW、600 mm 寬約 40–70 kW <span class="tag">依型錄</span></td><td>較小，300 mm 寬約 10–25 kW、600 mm 寬約 25–45 kW <span class="tag">依型錄</span></td></tr>
<tr><td><b>進入機房的流體</b></td><td>冰水（洩漏風險、需漏水偵測與集水盤排水）</td><td>冷媒（無水進機房，但要做冷媒管、ASHRAE 15 冷媒充填量與偵測檢討）</td></tr>
<tr><td><b>效率</b></td><td>取決於中央冰水機與自然冷卻；高冰水溫度時盤管能力下降</td><td>單機 COP 較低，室外冷凝器的配管長度與高差有上限</td></tr>
<tr><td><b>適用</b></td><td>已有冰水系統的大中型機房</td><td>小型機房、邊緣機房、沒有冰水的改造案或作為獨立備援</td></tr>
</tbody></table></div>
<p class="note">能力為一般市售範圍，實際依回風溫度、冰水溫度與風量，以型錄性能表為準。In-Row 寬度常見 300 mm 與 600 mm，高度與標準機櫃相同。</p>
</div>

<div class="sec">
<h3>近端冷卻與熱通道封閉</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>近端冷卻</h4><div class="dir">熱源與冷源距離 1–2 m</div>
<p>CRAH 的氣流要經過地板下、出風地板、機櫃再回到天花板，距離長、旁通與回流多。In-Row 直接在列內吸排，氣流路徑短，對高架地板高度與地板下障礙物不敏感，可用於無高架地板的機房。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>熱通道封閉 HACS</h4><div class="dir">回風溫度高 = 能力與效率高</div>
<p>熱通道封閉後，In-Row 只吸得到伺服器排氣，回風溫度接近 T<sub>送風</sub> + ΔT<sub>IT</sub>。不封閉時，冷風旁通、熱風回流讓回風溫度下降，同一台機的顯熱能力跟著下降，要開更多台、更大風量。旁通與回流的量化見 <a href="#containment">冷熱通道封閉</a>。</p></div>
<div class="lc" style="--c:var(--mix)"><h4>冷通道封閉 CACS</h4><div class="dir">也可行，但房間變熱</div>
<p>In-Row 也能搭配冷通道封閉；此時機房其餘空間是回風（熱）區，人員作業區溫度高，且其他非封閉設備吸到熱空氣。In-Row 系統一般以熱通道封閉較常見 <span class="tag">經驗值</span>。</p></div>
</div></div>

<div class="sec">
<h3>回風與送風溫度控制</h3>
<p class="lead">In-Row 有兩個控制量：<b>風扇轉速</b>決定風量，<b>冰水閥（或壓縮機）</b>決定冷量。兩者分開控制，才能同時穩住冷通道溫度與氣流平衡。</p>
<ul>
<li><b>冷量控制</b>：以送風溫度（冷通道溫度）控制冰水閥較常見，因為伺服器只在乎進風溫度；以回風溫度控制時，負載變動會讓送風溫度飄動。</li>
<li><b>風量控制</b>：依冷熱通道壓差、或回風與送風溫差（ΔT 控制）調整 EC 風扇；目標是風量剛好等於伺服器風量，不多送（旁通）也不少送（回流）。</li>
<li><b>群組控制</b>：同一熱通道的多台 In-Row 要群組化，使用平均或共用的溫度 / 壓差訊號，否則相鄰兩台會互相「打架」（一台加速、一台減速）。</li>
<li><b>濕度</b>：In-Row 多為顯熱冷卻（盤管溫度高於露點）；機房濕度通常由獨立的外氣空調或少數 CRAH 處理，不建議每台 In-Row 各自除濕加濕。</li>
</ul>
</div>

<div class="sec">
<h3>EC 風扇、冷凝水泵與配管位置</h3>
<div class="grid3">
<div class="lc" style="--c:var(--ok)"><h4>EC 風扇</h4><div class="dir">多顆並聯、可熱抽換</div>
<p>風機耗電約與轉速三次方成正比。N+1 台全部低速運轉通常比 N 台高速運轉省電：例如 6 台分擔 5 台的風量，總風機功率約為 (5/6)² ≈ 69%。前提是控制邏輯允許備援台參與運轉。</p></div>
<div class="lc" style="--c:var(--dp)"><h4>冷凝水泵</h4><div class="dir">即使設計為顯熱也要排水</div>
<p>開機、濕度控制失效或冰水溫度低時仍會凝水。機內有集水盤與冷凝水泵把水送到排水點；水泵故障警報、集水盤高水位警報要連鎖關閉冰水閥或停機，並接到 BMS。</p></div>
<div class="lc" style="--c:var(--h)"><h4>配管在上方或地板下</h4><div class="dir">決定漏水會流到哪裡</div>
<p>上方進出（頂部接管）不需高架地板，但管路在機櫃上方，接頭漏水會滴到機櫃，需集水盤或防滴設計；地板下進出可把漏水留在地板下，但要漏水偵測與排水，並注意地板下其他線路。</p></div>
</div></div>

<div class="sec">
<h3>In-Row 與 CRAH 比較</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>In-Row</th><th>CRAH（周邊式）</th></tr></thead>
<tbody>
<tr><td><b>適用密度</b></td><td>中高密度（約 10–30 kW / 櫃，搭配封閉可再高）<span class="tag">經驗值</span></td><td>低中密度；高密度需搭配封閉與足夠地板 / 天花板空間</td></tr>
<tr><td><b>氣流路徑</b></td><td>短，水平送風</td><td>長，經高架地板或風牆</td></tr>
<tr><td><b>佔用空間</b></td><td>佔用機櫃列位置（白空間）</td><td>佔周邊或灰空間（設備走廊），白空間全給 IT</td></tr>
<tr><td><b>水 / 冷媒進白空間</b></td><td>是，管路沿著機櫃列</td><td>可放在機房外的設備走廊，水不進白空間</td></tr>
<tr><td><b>台數與維護</b></td><td>台數多、單台小，維護點分散在機櫃列中</td><td>台數少、單台大，集中維護</td></tr>
<tr><td><b>擴充</b></td><td>依列逐步增加，適合分期</td><td>一次建好配風路徑較有利</td></tr>
</tbody></table></div>
<p>CRAH 的細節見 <a href="#crah">CRAH / CRAC 機房空調</a>；超過約 30–40 kW / 櫃時，通常要考慮 <a href="#rdhx">RDHx</a> 或液冷 <span class="tag">經驗值</span>。</p>
</div>
</div>
<div class="band" style="padding-top:0">
<div class="sec" style="margin-top:0">
<h3>關鍵公式</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>所需風量</h4><div class="eq">V<sub>IT</sub> [m³/h] = 3,600 × Q / (1.21 × ΔT<sub>IT</sub>)<br>V<sub>空調</sub> = V<sub>IT</sub> / (1 − 旁通比例)</div><p style="margin-top:8px">例：240 kW、ΔT 12 K → V<sub>IT</sub> ≈ 59,500 m³/h；旁通 5% → 空調風量 ≈ 62,600 m³/h。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>回風溫度</h4><div class="eq">T<sub>回風</sub> ≈ T<sub>送風</sub> + ΔT<sub>IT</sub> × (1 − 旁通比例)</div><p style="margin-top:8px">旁通越多，回風越低，In-Row 盤管進風溫度低，顯熱能力下降。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>台數與冰水量</h4><div class="eq">N = max(⌈Q / Q<sub>單台</sub>⌉, ⌈V<sub>空調</sub> / V<sub>單台</sub>⌉)<br>安裝 = N + 1；V<sub>水</sub> = Q / (1.163 × ΔT<sub>水</sub>)</div><p style="margin-top:8px">台數要同時滿足冷量與風量兩個條件，取大者再加備援。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>以每個封閉通道為單位；冷量和風量台數取大者；平均穿插、群組控制；冰水溫度高於機房露點；上方配管要有防滴</td><td><a href="#inrow/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>不收 7/12 °C 標稱表，要用案場冰水溫度的淨顯冷量；要有單台停機時的 N+1 覆蓋分析；電氣與消防另審</td><td><a href="#inrow/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>白區粉塵作業結束才進場；CW 沖洗走旁通、DX 焊接全程充氮；和鄰櫃拉線調平並裝齊封條</td><td><a href="#inrow/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>開機前確認正式濾網、盲板、排氣或曲軸箱預熱；L4 驗群組同步和關一台的補償；L5 巡測全列進風溫度</td><td><a href="#inrow/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>比對同群組各台的閥開度和風扇轉速抓異常；清過濾器前先鋪防水布；全部健康機台一起低速運轉</td><td><a href="#inrow/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>冷量算出 6 台、風量算出 8 台，N 要取多少？</p><div>取大的 8 台，再加 1 台備援，共 9 台。</div></div>
<div class="recall"><p>同一通道的 In-Row 各自用自己的回風溫度跑 PID，會發生什麼？</p><div>相鄰機台互相搶風，有的拼命升速、有的降到最低，控溫振盪又浪費風扇電。要共用訊號群組控制。</div></div>
<div class="recall"><p>型錄寫單台 60 kW（7/12 °C），案場用 18 °C 冰水，能直接用 60 kW 選型嗎？</p><div>不能。要用案場冰水溫度和回風溫度重算淨顯冷量，可能只剩五到六成。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>In-Row 從熱通道吸風、往冷通道送風，路徑短。</li>
<li>台數取冷量和風量兩者的大值，再加 N+1。</li>
<li>平均穿插、群組控制，不集中在列端。</li>
<li>冰水溫度要高於機房露點，做乾盤管顯熱冷卻。</li>
<li>N+1 全部一起低速跑最省電。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
const irIds=['ir-q','ir-rk','ir-ts','ir-dt','ir-by','ir-vu','ir-qu','ir-tw','ir-wd'];
function irRun(){
  const [q,rk,ts,dt,by,vu,qu,tw,wd]=irIds.map(id=>+$(id).value),b=by/100;
  out('ir-o1',q+' kW');out('ir-o2',rk+' kW/櫃');out('ir-o3',f(ts)+' °C');out('ir-o4',f(dt)+' K');out('ir-o5',by+' %');out('ir-o6',vu.toLocaleString()+' m³/h');out('ir-o7',qu+' kW');out('ir-o8',f(tw)+' °C');out('ir-o9',f(wd)+' K');
  const vit=3600*q/(1.21*dt),vt=vit/(1-b),tr=ts+dt*(1-b);
  const qe=Math.max(0,qu*(tr-tw)/20);
  const nC=qe>0?Math.ceil(q/qe-1e-9):Infinity,nA=Math.ceil(vt/vu-1e-9),n=Math.max(nC,nA);
  const racks=Math.ceil(q/rk-1e-9),vw=q/(1.163*wd);
  let a='';
  if(!isFinite(n)||tr<=tw+1){$('ir-res').innerHTML=`<div class="alert bad">回風溫度 ${f(tr)} °C 幾乎不高於冰水供水 ${f(tw)} °C，盤管沒有驅動溫差。請降低冰水溫度或減少旁通。</div>`;$('ir-svg').innerHTML='';return}
  const sp=vt/((n+1)*vu)*100,pw=(n/(n+1))**2*100;
  if(by>=20)a+=`<div class="alert mid"><b>旁通 / 回流 ${by}%：</b>回風溫度被拉低到 ${f(tr)} °C，單台能力降到 ${f(qe)} kW，且空調要多送 ${f((vt-vit)/1000,1)} 千 m³/h 的風。先做通道封閉與盲板，比加機有效。</div>`;
  if(nC>nA)a+=`<div class="alert mid">台數由<b>冷量</b>決定（${nC} 台 &gt; 風量需求 ${nA} 台）：單台不會用到最大風量，可考慮提高回風溫度或降低冰水溫度。</div>`;
  else a+=`<div class="alert ok">台數由<b>風量</b>決定（${nA} 台 ≥ 冷量需求 ${nC} 台）。</div>`;
  if(tw<ts-8)a+=`<div class="alert mid">冰水供水 ${f(tw)} °C 比送風低很多，盤管表面可能低於機房露點而除濕凝水，In-Row 宜做顯熱冷卻，建議提高冰水溫度。</div>`;
  a+=`<div class="alert ok">N+1 全台運轉時每台約 ${f(sp,0)}% 風量，總風機功率約為 N 台運轉的 ${f(pw,0)}%（三次方定律，示意）。</div>`;
  $('ir-res').innerHTML=ro([['需求台數 N',n,'台'],['安裝台數 N+1',n+1,'台'],['空調總風量',Math.round(vt).toLocaleString(),'m³/h'],['回風溫度',f(tr),'°C']])+
    kv([['伺服器風量 V<sub>IT</sub>',Math.round(vit).toLocaleString(),'m³/h'],['單台修正後顯熱能力',f(qe),'kW'],['冷量需求台數 / 風量需求台數',`${nC} / ${nA}`,'台'],['機櫃數',racks,'櫃'],['冰水流量',f(vw),'m³/h'],['單台冰水流量（N 台分擔）',f(vw/n),'m³/h']])+a;
  // SVG plan
  const units=n+1,tot=racks+units,W=600,x0=20,w=Math.min(46,W/tot),y0=120,h=90,cx0=x0+(W-w*tot)/2;
  const pos=new Set();for(let i=0;i<units;i++)pos.add(Math.min(tot-1,Math.round((i+0.5)*tot/units-0.5)));
  let s=`<rect x="10" y="40" width="620" height="72" rx="6" fill="var(--hot)" fill-opacity=".12" stroke="var(--hot)" stroke-dasharray="6 4"/>`;
  s+=`<g class="k-hot"><text class="o-pl" x="20" y="64">熱通道（封閉）· 回風 ${f(tr)}°C</text></g>`;
  s+=`<rect x="10" y="218" width="620" height="72" rx="6" fill="var(--cold)" fill-opacity=".10"/>`;
  s+=`<g class="k-cold"><text class="o-pl" x="20" y="280">冷通道 · 送風 ${f(ts)}°C</text></g>`;
  let ui=0;
  for(let i=0;i<tot;i++){const x=cx0+i*w;
    if(pos.has(i)){ui++;const red=ui===units;
      s+=`<rect x="${x+1}" y="${y0}" width="${w-2}" height="${h}" rx="3" fill="var(--cold)" fill-opacity="${red?.15:.55}" stroke="var(--cold)" stroke-width="1.6" ${red?'stroke-dasharray="4 3"':''}/>`;
      if(w>14){s+=`<path d="M${x+w/2} ${y0+8}V${y0+h-8}" stroke="var(--bg)" stroke-width="2" marker-end="url(#ir-ar)"/>`}
    }else s+=`<rect x="${x+1}" y="${y0}" width="${w-2}" height="${h}" rx="3" fill="var(--panel)" stroke="var(--mute)"/>`}
  s=`<defs><marker id="ir-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="var(--bg)"/></marker></defs>`+s;
  s+=`<text class="tk" x="320" y="312" text-anchor="middle">${racks} 櫃 × ${rk} kW　+　In-Row ${n} 台 + 備援 1 台（虛線）</text>`;
  s+=`<text class="tk" x="320" y="24" text-anchor="middle">平面示意（一列，In-Row 從熱通道吸風、往冷通道送風）</text>`;
  $('ir-svg').innerHTML=s;
}
irIds.forEach(id=>$(id).addEventListener('input',irRun));
document.querySelectorAll('[data-ir]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.ir.split(',');irIds.forEach((id,i)=>$(id).value=v[i]);irRun()}));
renders.push(irRun);
irRun();
}});
HV.concept({id:'retctl',name:'送風 / 回風溫度控制',home:'inrow',desc:'冷量以送風溫度控制、風量以壓差或 ΔT 控制，兩者分開'});
