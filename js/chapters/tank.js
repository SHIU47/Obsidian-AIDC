/* 模組：蓄冷 / 緩衝水槽 */
HV.concept({id:'tank_fom',name:'FOM 斜溫層品質因數',home:'tank',desc:'實際可釋出冷量與理論滿槽冷量的比值（通常 0.70–0.90），反映斜溫層混合損失'});
HV.concept({id:'tank_ridethrough',name:'斷電 Ride-through',home:'tank',desc:'斷電後冰機停機至復電恢復滿載期間，依靠蓄冷水槽維持 IT 冷卻的時間'});

HV.mod({id:'tank',links:['chiller','pump','cdu','pressur'],concepts:['lowdt','approach','tank_fom','tank_ridethrough'],sys:'water',dom:['dc','cr'],order:20,name:'蓄冷 / 緩衝水槽',short:'蓄冷水槽',desc:'斷電持續冷卻時間、斜溫層、緩衝容量',
html:`<div class="band">
<div class="intro">
<div><h2>蓄冷與緩衝水槽：撐過斷電重啟的關鍵分鐘數</h2>
<p>在資料中心與無塵室中，蓄冷水槽（Thermal Energy Storage, TES）主要用於承擔市電中斷、發電機啟動與冰機重啟期間的「斷電持續冷卻時間（Ride-through）」，或作為緩衝水槽（Buffer Tank）防止冰機在低負載下頻繁啟停。真正能用的容量不只看幾何總容積，還取決於<b>斜溫層品質因數（FOM）</b>與上下擴散器死水區。</p></div>
<div class="key">V<sub>net</sub> [m³] = Q [kW] · (t [min] / 60) / (1.163 · ΔT [K])　｜　V<sub>total</sub> = V<sub>net</sub> / (FOM · (1 − d))</div>
</div>

<div class="keys" style="margin-top:18px">
  <div><b>水槽是斷電時的冷量存款</b>市電中斷、發電機併聯、冰機重新啟動到滿載，這段時間冰機不出力。泵浦靠 UPS 繼續轉，冷量全部從水槽拿。</div>
  <div><b>槽子大不等於能用的多</b>冷熱水會在中間混合，上下封頭也有換不到的死水，所以實際能用的水只有幾何容積的七到八成。</div>
  <div><b>分層要靠慢慢進出水</b>冷水重、熱水輕，只要進出水夠慢就會分成上熱下冷兩層。擴散器設計不好，水一攪就混了。</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="tk-svg" class="chart" viewBox="0 0 640 400" role="img" aria-label="蓄冷水槽斜溫層分佈示意圖"></svg></div>
<p class="hint">放冷（Discharging）時，低溫冰水從底部擴散器抽出送往負載，回熱水從頂部擴散器平緩注入。中間藍紅交界的漸層即為「斜溫層（Thermocline）」。FOM 越低，斜溫層越厚、實際有效冷量越少。</p>
</div>
<div class="card">
<div class="grp"><h4>蓄冷與 Ride-through 設計參數</h4>
<label class="sl"><span class="r"><span>IT / 製程冷負載 Q</span><output id="tk-o1"></output></span><input type="range" id="tk-q" min="500" max="20000" step="250" value="4000"></label>
<label class="sl"><span class="r"><span>可用設計溫差 ΔT（出 / 回水）</span><output id="tk-o2"></output></span><input type="range" id="tk-dt" min="3" max="12" step="0.5" value="6"></label>
<label class="sl"><span class="r"><span>需求持續冷卻時間 t</span><output id="tk-o3"></output></span><input type="range" id="tk-t" min="3" max="30" step="1" value="10"></label>
<label class="sl"><span class="r"><span>斜溫層品質因數 FOM</span><output id="tk-o4"></output></span><input type="range" id="tk-fom" min="0.6" max="0.95" step="0.01" value="0.82"></label>
<label class="sl"><span class="r"><span>上下封頭 / 擴散器死水區比例 d</span><output id="tk-o5"></output></span><input type="range" id="tk-dead" min="0" max="20" step="1" value="8"></label>
<label class="sl"><span class="r"><span>槽體高徑比 H/D（僅影響幾何參考）</span><output id="tk-o6"></output></span><input type="range" id="tk-hd" min="1.0" max="4.0" step="0.2" value="2.2"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-tk="4000,6,10,0.82,8,2.2">AIDC 10 分鐘（ΔT 6K）</button>
<button class="chip" data-tk="6000,5,12,0.80,10,2.0">傳統機房 12 分鐘</button>
<button class="chip" data-tk="1500,5,4,0.75,10,1.6">短時防頻繁啟停</button>
<button class="chip" data-tk="8000,8,15,0.88,6,2.8">高 ΔT 細高型槽</button>
</div></div>
<div class="grp"><h4>容積與水力計算結果</h4><div id="tk-ro"></div></div>
</div>
</div>
</div>

<div class="band" style="padding-top:0">
<div class="sec" style="margin-top:0">
<h3>緩衝水槽（Buffer Tank）vs 蓄冷水槽（TES Tank）</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>緩衝水槽 Buffer Tank</h4><div class="eq">防冰機頻繁啟停 / 穩定水溫</div><p style="margin-top:8px">當機房初期負載低於最小一台冰機的最低卸載能力（例如 &lt; 15–20%），水系統水容量太小時水溫會快速下降造成短週期啟停（Short-cycling）。緩衝槽增加水系統熱容，通常僅需 2–5 分鐘熱容 <span class="tag">經驗值</span>。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>斷電蓄冷水槽 Ride-through</h4><div class="eq">撐過市電中斷 → 冰機復電滿載</div><p style="margin-top:8px">資料中心最關鍵的應用：斷電瞬間由 UPS 支撐冰水泵繼續運轉，冷水由蓄冷槽抽出冷卻 IT；直到發電機併聯、冰機完成自我檢測並重啟恢復滿載（常見 8–15 分鐘 <span class="tag">依案場</span>）。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>削峰填谷蓄冷（大型開式槽）</h4><div class="eq">離峰製冷、尖峰放冷</div><p style="margin-top:8px">大型園區或無塵室利用夜間低電價儲冷、白天釋放，體積可達數千 m³，多為地上大氣壓鋼槽或地下混凝土槽（需配板熱或二次泵克服靜水頭）。</p></div>
</div>
</div>

<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">這一章的計算只用到這幾個觀念。</p>
<div class="grid3">
<div class="lc" style="--c:var(--ok)"><h4>Ride-through</h4><div class="dir">斷電要撐多久</div><p>從市電中斷，到冰機重新啟動恢復滿載的時間，常見 8–15 分鐘。水槽的容量就是用這個時間算。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>斜溫層 Thermocline</h4><div class="dir">冷水和熱水之間的過渡帶</div><p>上面熱、下面冷，中間有一層溫度漸變的水。這層越薄越好；越厚，代表混合越多，能用的冷水越少。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>FOM</h4><div class="dir">實際能放出的冷量比例</div><p>實測能用的冷量 ÷ 理論上整槽都能用的冷量。設計良好約 0.80–0.90，擴散器不好可能掉到 0.65 以下。</p></div>
<div class="lc" style="--c:var(--h)"><h4>死水區</h4><div class="dir">換不到的水</div><p>上下擴散器到封頭之間的水，放冷時置換不到，一般占總容積 5–12%。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>緩衝槽 vs 蓄冷槽</h4><div class="dir">用途不同</div><p><b>緩衝槽</b>是加大系統水量，避免低負載時冰機頻繁啟停，只要 2–5 分鐘熱容。<b>蓄冷槽</b>是撐過斷電，要算 Ride-through。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>串聯 vs 並聯</h4><div class="dir">水槽怎麼接</div><p><b>串聯</b>：水一直流過水槽，斷電不用切換，但槽要耐全系統壓力和全流量。<b>並聯</b>：靠閥或泵切換，可以獨立維修，但切換有延遲。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>需要的冷量 ＝ 負載 × 時間；能用的水 ＝ 槽子總容積 × FOM × （1 − 死水區）。</div>
</div>
<div class="sec">
<h3>算一次給你看：4,000 kW 撐 10 分鐘</h3>
<p class="lead">用上方計算機的預設值（AIDC 10 分鐘）。</p>
<div class="doc">
<ol class="flow">
<li><b>要存多少冷量</b>4,000 kW × 10/60 h ＝ <b>667 kWh</b>。</li>
<li><b>理論上要多少水</b>ΔT 6 K，每 m³ 水每 K 可帶 1.163 kWh → 667 ÷（1.163 × 6）≈ <b>95.5 m³</b>。</li>
<li><b>扣掉混合損失</b>FOM 0.82 → 95.5 ÷ 0.82 ≈ 116.5 m³。</li>
<li><b>再扣死水區</b>死水 8% → 116.5 ÷ 0.92 ≈ <b>126.6 m³</b>。這才是槽子真正要做的大小，比理論值多三成多。</li>
<li><b>槽子長什麼樣</b>H/D 2.2 時，直徑約 4.2 m、高約 9.2 m；光是水就重約 127 噸，結構要先確認。</li>
<li><b>放冷時的流量</b>4,000 kW、ΔT 6 K → 約 573 m³/h，擴散器要用這個流量設計，出口流速要很低。</li>
</ol>
<div class="call warn"><b>FOM 掉下來會怎樣</b>同樣條件下，FOM 如果只有 0.65，槽子要做到約 160 m³ 才撐得住 10 分鐘。反過來說，蓋好的 126.6 m³ 槽子只撐得了約 8 分鐘。可以把上方 FOM 滑桿拉到 0.65 看看。</div>
<div class="call tip"><b>按「短時防頻繁啟停」比較</b>只是當緩衝槽，1,500 kW 撐 4 分鐘，約 25.5 m³ 就夠，和斷電蓄冷槽差了一個數量級。</div>
</div>
</div>

<div class="sec">
<h3>斜溫層（Thermocline）與品質因數 FOM</h3>
<p class="lead">水在 4°C 以上時密度隨溫度升高而降低，因此冷水天然沉在槽底、熱水浮在槽頂。維持清晰的斜溫層（Thermocline）是提高有效容積的關鍵。</p>
<ul>
<li><b>FOM（Figure of Merit）</b>：實測可用蓄冷量 ÷ 理論最大蓄冷量（假設零混合、活塞流）。設計良好的立式分層蓄冷槽 FOM 約 <b>0.80–0.90</b> <span class="tag">經驗值</span>；若內部擴散器設計不良造成冷熱水劇烈混合，FOM 可能掉到 0.65 以下，相當於白白浪費三分之一槽體。</li>
<li><b>死水區（Dead Volume）</b>：上下擴散器與封頭（橢圓或蝶形封頭）之間無法被完全置換的水體，一般佔總容積 5–12% <span class="tag">經驗值</span>。</li>
<li><b>防混合關鍵</b>：擴散器出口流速通常需限制在很低的水準（例如 ≤ 0.3 m/s <span class="tag">經驗值</span>，並檢核 Richardson 數 Ri ≥ 1，確保浮力大於慣性力）。</li>
</ul>
</div>

<div class="sec">
<h3>串聯式（Series）vs 並聯式（Parallel）接法比較</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>配置方式</th><th>流向與控制</th><th>優點</th><th>缺點與限制</th></tr></thead>
<tbody>
<tr><td><b>串聯流經式<br>Flow-through</b></td><td>冰水總管直接串過水槽；正常時水持續流過槽體</td><td><b>斷電切換零延遲</b>（無切換閥動作時間、不中斷水路）；自動發揮緩衝功能</td><td>槽體必須承受全系統工作壓力（壓力容器）與全流量，管徑與擴散器需按全流量設計</td></tr>
<tr><td><b>並聯旁通式<br>Parallel</b></td><td>水槽與冰機並聯於供/回水總管，靠電動切換閥或變頻泵控制充/放冷</td><td>可獨立隔離維修、可採開式大氣壓槽降低造價、適合大型削峰蓄冷</td><td>放冷瞬間需靠控制閥切換或泵浦啟停，若閥門慢或故障會造成短暫水溫波動</td></tr>
</tbody></table></div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>先定 Ride-through 時間和 ΔT；容積要扣 FOM 和死水區；擴散器流速要低；設計壓力要算到泵浦關斷揚程</td><td><a href="#tank/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>核對是分層槽還是混合槽；FOM 和死水區的依據；擴散器流速計算；有沒有真空破壞閥和垂直多點溫度計</td><td><a href="#tank/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>人孔封閉前進槽檢查擴散器；主管沖洗要旁通水槽；洩水一定要開真空破壞閥</td><td><a href="#tank/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>看垂直溫度剖面確認分層；放冷實測 FOM；L5 做全廠斷電整合測試</td><td><a href="#tank/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>看垂直剖面和分段 SOC，不要只看出口溫度；待機升溫異常先查閥內漏；每年演練一次放冷</td><td><a href="#tank/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>槽子總容積 126.6 m³，為什麼不能說能撐 126.6 m³ 的冷量？</p><div>冷熱水混合和死水區會吃掉一部分。要乘 FOM 和（1 − 死水區），實際只有約 95.5 m³ 的水能用。</div></div>
<div class="recall"><p>放冷時出口溫度一直很正常，代表水槽沒問題嗎？</p><div>不一定。斜溫層還沒穿破前，出口溫度都會正常。要看垂直溫度剖面，才知道剩多少冷水。</div></div>
<div class="recall"><p>待機時水槽溫度上升很快，先查什麼？</p><div>先查切換閥有沒有內漏。保溫好的槽子靠得熱只會升溫約 0.17 K/日，遠大於這個就是有熱水漏進來。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>蓄冷槽是撐過斷電到冰機恢復滿載的冷量。</li>
<li>總容積要扣 FOM 和死水區，通常比理論值多三成。</li>
<li>分層靠低流速擴散器；擴散器不好，FOM 會大幅下降。</li>
<li>設計壓力要算到泵浦關斷揚程，密閉大槽要有真空破壞閥。</li>
<li>日常看垂直溫度剖面和 SOC，每年演練一次放冷。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
function runTank(){
  const q=+$('tk-q').value,dt=+$('tk-dt').value,t=+$('tk-t').value,fom=+$('tk-fom').value,dead=+$('tk-dead').value,hd=+$('tk-hd').value;
  out('tk-o1',f(q,0)+' kW');out('tk-o2',f(dt)+' K');out('tk-o3',f(t,0)+' min');out('tk-o4',f(fom,2));out('tk-o5',f(dead,0)+' %');out('tk-o6',f(hd,1));

  const eKwh=q*(t/60);
  const vNet=eKwh/(1.163*dt);
  const vWork=vNet/fom;
  const vTot=vWork/(1-dead/100);
  const flow=q/(1.163*dt); // m3/h
  // Cylinder geometry: V = pi/4 * D^2 * H = pi/4 * hd * D^3
  const D=Math.cbrt((4*vTot)/(Math.PI*hd));
  const H=hd*D;

  $('tk-ro').innerHTML=ro([
    ['所需槽體總幾何容積',f(vTot,1),'m³'],
    ['理論淨有效容積 V<sub>net</sub>',f(vNet,1),'m³']
  ])+kv([
    ['需求蓄冷熱量',f(eKwh,1),'kWh（'+f(eKwh*3600/1000,1)+' MJ）'],
    ['含 FOM 折減工作容積',f(vWork,1),'m³'],
    ['系統設計冰水流量',f(flow,0),'m³/h（'+f(flow*1000/60,0)+' LPM）'],
    ['參考單槽直徑 × 高度',`${f(D,2)} m × ${f(H,2)} m`,`H/D = ${f(hd,1)}`]
  ])+(fom<0.72?`<div class="alert mid"><b>FOM 偏低 (${f(fom,2)})：</b>斜溫層過厚，建議優化上下擴散器降低出口流速，或提高槽體高徑比 H/D。</div>`:`<div class="alert ok"><b>分層良好：</b>設計容積 ${f(vTot,1)} m³ 可支撐 ${f(q,0)} kW 負載達 ${f(t,0)} 分鐘。</div>`);

  // Draw Tank Stratification SVG
  const cx=230,tx=130,tw=200,ty=48,th=300;
  const deadPx=th*(dead/100)*0.5;
  const thermFrac=Math.max(0.08,Math.min(0.45,(1-fom)*1.4));
  const thermPx=(th-2*deadPx)*thermFrac;
  const midY=ty+th*0.52;
  const hotEnd=Math.max(ty+deadPx+10,midY-thermPx/2);
  const coldStart=Math.min(ty+th-deadPx-10,midY+thermPx/2);

  let s=`<defs>
    <linearGradient id="tk-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="var(--hot)" stop-opacity="0.72"/>
      <stop offset="${((hotEnd-ty)/th*100).toFixed(1)}%" stop-color="var(--hot)" stop-opacity="0.65"/>
      <stop offset="${((coldStart-ty)/th*100).toFixed(1)}%" stop-color="var(--cold)" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="var(--cold)" stop-opacity="0.82"/>
    </linearGradient>
  </defs>`;
  // Tank shell
  s+=`<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" rx="28" fill="url(#tk-grad)" stroke="var(--ink)" stroke-width="2.5"/>`;
  // Top & Bottom Diffusers
  s+=`<line x1="${tx+24}" y1="${ty+deadPx}" x2="${tx+tw-24}" y2="${ty+deadPx}" stroke="var(--ink)" stroke-width="3" stroke-dasharray="6 3"/>`;
  s+=`<line x1="${tx+24}" y1="${ty+th-deadPx}" x2="${tx+tw-24}" y2="${ty+th-deadPx}" stroke="var(--ink)" stroke-width="3" stroke-dasharray="6 3"/>`;
  // Thermocline bracket
  s+=`<line x1="${tx+tw+18}" y1="${hotEnd}" x2="${tx+tw+18}" y2="${coldStart}" stroke="var(--warn)" stroke-width="3"/>`;
  s+=`<line x1="${tx+tw+12}" y1="${hotEnd}" x2="${tx+tw+24}" y2="${hotEnd}" stroke="var(--warn)" stroke-width="2"/>`;
  s+=`<line x1="${tx+tw+12}" y1="${coldStart}" x2="${tx+tw+24}" y2="${coldStart}" stroke="var(--warn)" stroke-width="2"/>`;
  s+=`<text x="${tx+tw+30}" y="${(hotEnd+coldStart)/2-4}" font-size="12.5" font-weight="700" fill="var(--warn)">斜溫層 Thermocline</text>`;
  s+=`<text x="${tx+tw+30}" y="${(hotEnd+coldStart)/2+13}" font-size="11.5" fill="var(--mute)">混合損失 ≈ ${f((1-fom)*100,0)}%</text>`;

  // Labels inside tank
  s+=`<text x="${cx}" y="${ty+deadPx/2+4}" text-anchor="middle" font-size="11" fill="#fff">頂部死水區（${f(dead/2,1)}%）</text>`;
  s+=`<text x="${cx}" y="${(ty+deadPx+hotEnd)/2+5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">高溫回水區（+ΔT ${f(dt)}K）</text>`;
  s+=`<text x="${cx}" y="${(coldStart+ty+th-deadPx)/2+5}" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">低溫蓄冷區（冰水）</text>`;
  s+=`<text x="${cx}" y="${ty+th-deadPx/2+4}" text-anchor="middle" font-size="11" fill="#fff">底部死水區（${f(dead/2,1)}%）</text>`;

  // In/Out arrows (Discharge mode)
  s+=`<text x="${tx-12}" y="${ty+deadPx+4}" text-anchor="end" font-size="12" font-weight="700" fill="var(--hot)">回水進入 →</text>`;
  s+=`<text x="${tx-12}" y="${ty+th-deadPx+4}" text-anchor="end" font-size="12" font-weight="700" fill="var(--cold)">← 冰水抽出</text>`;
  s+=`<text x="${tx+tw+30}" y="${ty+24}" font-size="12" fill="var(--ink)" font-weight="700">有效儲能：${f(eKwh,0)} kWh</text>`;
  s+=`<text x="${tx+tw+30}" y="${ty+44}" font-size="11.5" fill="var(--mute)">總容積：${f(vTot,1)} m³</text>`;
  s+=`<text x="${tx+tw+30}" y="${ty+th-14}" font-size="11.5" fill="var(--mute)">示意：放冷模式（Discharging）</text>`;
  $('tk-svg').innerHTML=s;
}

['tk-q','tk-dt','tk-t','tk-fom','tk-dead','tk-hd'].forEach(id=>$(id).addEventListener('input',runTank));
document.querySelectorAll('[data-tk]').forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.tk.split(',');
  ['tk-q','tk-dt','tk-t','tk-fom','tk-dead','tk-hd'].forEach((id,i)=>$(id).value=v[i]);
  runTank();
}));
rsz.observe($('tk-svg'));
runTank();
}});
