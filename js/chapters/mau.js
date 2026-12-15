/* 模組：MAU 外氣空調箱 */
HV.mod({id:'mau',links:['coil','process','chiller'],concepts:['dewctl','reheat','adp','adiab'],sys:'air',dom:['cr','dc'],order:40,name:'MAU 外氣空調箱',short:'MAU',desc:'夏季露點控制再熱、冬季預熱加濕、功能段剖面',
html:`<div class="band">
<div class="intro">
<div><h2>MAU 外氣空調箱：夏季露點控制、冬季預熱加濕</h2>
<p>MAU 處理 100% 外氣，濕度由「盤管出口露點」決定，溫度由再熱決定，兩者分開控制。冬季則以預熱把空氣推到正確的焓值，再以水洗（絕熱）或蒸汽（近等溫）加濕到目標。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="mau-seg"><button data-s="sum" aria-pressed="true">夏季 O→C→S</button><button data-s="win" aria-pressed="false">冬季 O→H→S</button></div></div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>MAU 是整個廠的除濕機</b>MAU 處理 100% 外氣，把外氣的水氣拿掉，讓無塵室有正壓，也讓 DCC、RCU 可以只做乾的降溫。</div>
  <div><b>除濕要看「最濕」不是「最熱」</b>台灣最熱的那天不一定最濕。MAU 的除濕能力要用露點或焓值最高的設計點來檢查。</div>
  <div><b>先冷到露點，再加熱回來</b>要拿掉水氣，只能把空氣冷到露點以下讓它凝結。冷完太冷太濕，再加熱到送風溫度。</div>
</div>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="c-mau" class="chart quiet" role="img" aria-label="MAU 處理軌跡"></svg></div><p class="hint" id="mau-hint"></p></div>
<div class="card">
<label class="sl"><span class="r"><span>處理風量</span><output id="mo-cmh"></output></span><input type="range" id="m-cmh" min="5000" max="80000" step="1000" value="30000"></label>
<label class="sl"><span class="r"><span>外氣 DB</span><output id="mo-to"></output></span><input type="range" id="m-to" min="0" max="40" step="0.5" value="34"></label>
<label class="sl"><span class="r"><span>外氣 RH</span><output id="mo-ro"></output></span><input type="range" id="m-ro" min="20" max="98" step="1" value="65"></label>
<div id="m-sum">
<label class="sl"><span class="r"><span>盤管出口 C（露點控制點，RH≈95%）</span><output id="mo-tc"></output></span><input type="range" id="m-tc" min="6" max="18" step="0.5" value="11"></label>
<label class="sl"><span class="r"><span>再熱後送風 Ts</span><output id="mo-ts"></output></span><input type="range" id="m-ts" min="12" max="26" step="0.5" value="19"></label>
</div>
<div id="m-win" hidden>
<div class="seg" id="m-meth" style="margin:8px 0"><button data-m="wash" aria-pressed="true">水洗 / 濕膜（絕熱）</button><button data-m="steam" aria-pressed="false">蒸汽加濕</button></div>
<label class="sl"><span class="r"><span>目標送風 Ts</span><output id="mo-ws"></output></span><input type="range" id="m-ws" min="14" max="26" step="0.5" value="20"></label>
<label class="sl"><span class="r"><span>目標送風 RH</span><output id="mo-wr"></output></span><input type="range" id="m-wr" min="30" max="80" step="1" value="55"></label>
</div>
<div class="grp"><h4>計算結果</h4><div id="m-res"></div></div>
</div>
</div>
<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">MAU 的選型報告滿是空氣線圖上的數字。先把這幾個詞弄懂，再看上方的線圖就順了。</p>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>MAU 外氣空調箱</h4><div class="dir">把外面的空氣處理乾淨再送進來</div><p>Make-up Air Unit。補充排氣排掉的空氣、維持正壓，也供人員呼吸。因為全是外氣，每 1 CMH 的負荷比回風大很多。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>含濕量 W</h4><div class="dir">每公斤乾空氣裡有幾克水</div><p>單位 g/kg'。外氣 34 °C、65% RH 約 22 g/kg'；無塵室 22 °C、45% RH 只有約 7.4 g/kg'。MAU 的工作就是把這中間的水拿掉。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>焓值 h</h4><div class="dir">空氣裡溫度和水氣的熱加起來</div><p>盤管冷量 Q ＝ 質量流量 × 焓差 Δh。只用溫差算，會漏掉除濕那一大塊潛熱。</p></div>
<div class="lc" style="--c:var(--h)"><h4>SHF 顯熱比</h4><div class="dir">顯熱佔總冷量的比例</div><p>上方預設 SHF 只有 0.41，代表盤管 59% 的冷量是在把水氣凝結。這就是為什麼 MAU 盤管要比同風量的 RCU 大很多。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>露點控制點</h4><div class="dir">盤管出口要冷到幾度</div><p>MAU 不是控制送風溫度，而是控制盤管出口的露點。露點對了，送進無塵室的濕度就對了，DCC 也才不會結露。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>再熱</h4><div class="dir">冷完再加熱</div><p>盤管出口約 11 °C、RH 接近飽和，直接送會太冷太濕，所以要加熱回 19–20 °C。再熱量很大，盡量用冷卻水或熱回收，不要用電熱。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>MAU 先把外氣冷到露點以下拿掉水氣，再加熱到送風溫度，全程用焓差算冷量，用露點設計點檢查除濕能力。</div>
</div>
<div class="sec">
<h3>算一次給你看：30,000 CMH 的夏季外氣</h3>
<p class="lead">用上方計算機的預設值。</p>
<div class="doc">
<ol class="flow">
<li><b>外氣有多濕</b>34 °C、65% RH，含濕量約 <b>22.0 g/kg'</b>。</li>
<li><b>要冷到幾度</b>目標送風含濕量約 7.8 g/kg'，對應露點約 10–11 °C，所以盤管出口要冷到 <b>11 °C</b>。</li>
<li><b>盤管冷量</b>用焓差算，總冷量約 <b>555 kW（約 158 RT）</b>。其中顯熱 225 kW、潛熱 329 kW，SHF 只有 0.41。</li>
<li><b>冷凝水</b>每小時從空氣裡拿掉約 <b>474 kg</b> 的水，等於每天 11 噸多。凝水盤和排水要照這個量設計。</li>
<li><b>再熱</b>從 11 °C 加熱到 19 °C，要 <b>75.5 kW</b>，送風變成 19 °C、57% RH。</li>
</ol>
<div class="call memo"><b>如果只用溫差算會差多少</b>只算 34 → 11 °C 的顯熱，大約只有 225 kW，不到實際冷量的一半。MAU 冷量不夠時，症狀不是溫度高，而是出口露點壓不下來、無塵室濕度慢慢往上爬、DCC 開始有結露警報。</div>
<div class="call tip"><b>為什麼要分兩段冷卻</b>前段用中溫冰水先把空氣降溫（多半是顯熱），後段才用低溫冰水做除濕。這樣低溫冰水機只要承擔後半段，整體冰水機效率比較好。</div>
</div>
</div>

<div class="sec">
<h3>功能段與線圖狀態點的對應</h3>
<p class="lead">亮起的功能段為目前季節會動作的設備。夏季 O→C 發生在冰水盤管、C→S 在再熱盤管；冬季 O→H 在預熱盤管、H→S 在加濕段。</p>
<div class="chartbox"><div class="scroll"><svg id="mau-x" class="mx" viewBox="0 0 940 230" style="min-width:720px" role="img" aria-label="MAU 剖面圖"></svg></div></div>
<div class="grid3" style="margin-top:14px">
<div class="lc" style="--c:var(--cold)"><h4>露點控制法</h4><p>以冰水閥鎖定盤管出口溫度（感測器裝在擋水板後），等於鎖定送風絕對濕度 W。無塵室 22°C/45% 的室內露點約 9.6°C，MAU 出口露點常設 8–10°C，扣除 DCC 不除濕的特性，全廠濕度都由 MAU 一點控制。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>再熱的能源來源</h4><p>再熱 C→S 為純顯熱，可用冰水機冷卻水熱回收、熱管 (heat pipe)、熱泵冷凝熱，避免電熱「冷完再燒」。熱管同時預冷外氣、再熱出口，可降低冰水與再熱兩端負荷。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>冬季水洗 vs 蒸汽</h4><p>水洗 / 濕膜沿等焓線走，預熱必須加到 hS 對應的溫度，加濕本身幾乎不耗能但需高預熱量與水質管理；蒸汽加濕幾乎垂直上升，預熱只需到接近送風溫度，但蒸汽本身就是熱量。用 純水 / RO 水避免白粉與離子污染。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>防凍與帶水</h4><p>外氣低於 3–5°C 時，預熱盤管需放在冰水盤管之前並設防凍溫控（低溫開關、全開熱水閥）。冷卻盤管面風速建議 ≤ 2.5 m/s，過高會把冷凝水帶過擋水板，下游濾網與再熱盤管受潮。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>用露點或焓值最高的設計點檢查除濕；盤管分段冷卻；再熱用熱回收；風機用終壓損選</td><td><a href="#mau/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>要有夏、冬、過渡季三季狀態點表；用 Q＝m×Δh 驗算盤管；風機曲線標新網和髒網點；濾網等級對 ISO 16890</td><td><a href="#mau/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>組立完、保溫前先測箱體氣密；每個負壓段凝水盤要有獨立、夠深的存水彎；清潔後才裝 HEPA 和化學濾網</td><td><a href="#mau/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>用風門模擬髒網驗風量；換季和模式切換時出口露點要穩在 ±0.5 K；HEPA 掃描測漏</td><td><a href="#mau/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>看出口露點和閥位、各段壓差上升速率；壓差異常偏低代表濾網破了或旁通；化學濾網看出口 AMC 決定更換</td><td><a href="#mau/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>MAU 盤管冷量為什麼不能用溫差來算？</p><div>外氣的冷量有一大半是潛熱（凝結水氣）。預設例子裡潛熱 329 kW 比顯熱 225 kW 還大，只算溫差會少算一半以上。</div></div>
<div class="recall"><p>盤管已經把空氣冷到 11 °C 了，為什麼還要再加熱？</p><div>11 °C 是為了讓水氣凝結出來；直接送出去太冷、RH 接近飽和。再熱到 19 °C，RH 就降到約 57%。</div></div>
<div class="recall"><p>濾網壓差突然變得比平常低，是好事嗎？</p><div>不是。通常代表濾網破了、脫落，或空氣從旁邊繞過去，下游的 HEPA 或無塵室會被污染。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>MAU 處理 100% 外氣，負責整廠的除濕和正壓。</li>
<li>除濕能力要用露點或焓值最高的設計點檢查，不是最高乾球溫度。</li>
<li>盤管冷量用焓差算；台灣外氣的潛熱常常比顯熱還大。</li>
<li>先冷到露點拿掉水氣，再加熱回送風溫度；再熱盡量用熱回收。</li>
<li>控制的核心是盤管出口露點，它決定 DCC 會不會結露。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
/* ================= VIEW 4 MAU ================= */
const cm=mkChart('c-mau');
let ms='sum',mm='wash';
const secs=[
 ['flt',70,80,'var(--mute)','1 初 / 中效濾網','G4 + F8','both'],
 ['pre',165,80,'var(--hot)','2 預熱盤管','冬季 O→H','win'],
 ['cc',260,120,'var(--cold)','3 冰水盤管+擋水板','夏季 O→C','sum'],
 ['hum',395,90,'var(--wb)','4 加濕段','冬季 H→S','win'],
 ['rh',500,90,'var(--h)','5 再熱盤管','夏季 C→S','sum'],
 ['fan',605,120,'var(--v)','6 送風機 + HEPA','克服機外靜壓','both']];
function mauX(){let s=`<rect x="56" y="30" width="690" height="140" rx="8" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  s+=`<g style="--c:var(--hot)"><text class="nm" x="8" y="22">O 外氣</text><path class="icl" d="M8 100H50M42 92l8 8-8 8"/></g>`;
  s+=`<g style="--c:var(--ok)"><text class="nm" x="760" y="22">S 送風</text><path class="icl" d="M752 100H800M792 92l8 8-8 8"/></g>`;
  secs.forEach(([k,x,w,c,n,d,se])=>{const act=se==='both'||se===ms;
   let ic='';const cx=x+w/2;
   if(k==='flt')ic=`<path class="icl" d="M${x+22} 48l12 22-12 22 12 22-12 22M${x+50} 48l12 22-12 22 12 22-12 22"/>`;
   if(k==='pre'||k==='rh')ic=[70,100,130].map(y=>`<circle class="ic" cx="${cx}" cy="${y}" r="9"/>`).join('');
   if(k==='cc')ic=[60,85,110,135].map(y=>[x+25,x+50,x+75].map(xx=>`<circle class="ic" cx="${xx}" cy="${y}" r="6"/>`).join('')).join('')+`<path class="icl" d="M${x+100} 50l7 14-7 14 7 14-7 14 7 14-7 14"/><path class="icl" d="M${x+10} 158H${x+110}" style="stroke-width:3"/>`;
   if(k==='hum')ic=`<path class="icl" d="M${cx-10} 48V150" style="stroke-width:3"/>`+[60,80,100,120,140].map((y,i)=>`<circle class="ic" cx="${cx+8+(i%2)*8}" cy="${y}" r="3"/>`).join('');
   if(k==='fan')ic=[70,125].map(y=>`<circle cx="${x+42}" cy="${y}" r="22" fill="none" stroke="var(--c)" stroke-width="2"/><circle class="ic" cx="${x+42}" cy="${y}" r="6"/>`).join('')+`<rect x="${x+86}" y="44" width="22" height="112" class="ic" fill-opacity=".35"/>`;
   s+=`<g class="sg ${act?'act':'dim'}" style="--c:${c}"><rect class="s" x="${x}" y="40" width="${w}" height="120" rx="4"/>${ic}<text class="nm" x="${cx}" y="192" text-anchor="middle">${n}</text><text class="ds" x="${cx}" y="208" text-anchor="middle">${d}</text></g>`});
  $('mau-x').innerHTML=s}
function mauRun(){
  const cmh=+$('m-cmh').value,O=stRH(+$('m-to').value,+$('m-ro').value),m=cmh/3600/O.v,c=cm;
  out('mo-cmh',cmh.toLocaleString()+' CMH');out('mo-to',f(O.t)+' °C');out('mo-ro',f(O.rh,0)+' %');
  let o='',res='';
  if(ms==='sum'){
    const tc=+$('m-tc').value,ts=+$('m-ts').value;out('mo-tc',f(tc)+' °C');out('mo-ts',f(ts)+' °C');
    let C=stRH(tc,95);let dry=false;if(C.W>=O.W){C=st(Math.max(tc,O.dp),O.W);dry=true}
    const Sx=st(Math.max(ts,C.t),C.W),A=dry?null:adpOn(O,C);
    const Qt=m*(O.h-C.h),Ql=m*(O.W-C.W)*2501,Qs=Qt-Ql,Qr=m*(Sx.h-C.h),cond=m*(O.W-C.W)*3600;
    if(A)o+=Ln(c,C,A,'k-cold')+Pt(c,A,'k-brand','ADP '+f(A.t),-8,16,'end',5);
    o+=Ar(c,O,C,'k-cold','冷卻除濕',.5)+Ar(c,C,Sx,'k-hot','再熱',.5);
    o+=Pt(c,O,'k-warn','O 外氣',10,-10)+Pt(c,C,'k-cold','C',-10,-10,'end')+Pt(c,Sx,'k-ok k-wb','S',10,-10);
    res=ro([['冷卻盤管 Qt',f(Qt),'kW'],['再熱量 C→S',f(Qr),'kW']])+kv([['冷凍噸',f(Qt/3.517),'RT'],['顯熱 / 潛熱',`${f(Qs,0)} / ${f(Ql,0)}`,'kW'],['盤管 SHF',f(Qs/Qt,2),''],['冷凝水',f(cond),'kg/h'],['送風 S',`${f(Sx.t)}°C / ${f(Sx.rh,0)}%`,''],['送風露點（控制點）',f(Sx.dp),'°C'],A?['ADP / BF',`${f(A.t)}°C / ${f((C.t-A.t)/(O.t-A.t),2)}`,'']:['ADP','—','']]);
    if(dry)res+=`<div class="alert mid">盤管出口溫度高於外氣露點 ${f(O.dp)}°C，此時不除濕，只做顯熱冷卻（外氣已夠乾）。</div>`;
    else res+=`<div class="say"><strong>為什麼冷到 ${f(tc)}°C 再加熱到 ${f(Sx.t)}°C：</strong>除濕只能靠低於露點的表面冷凝。要把含濕量從 ${f(g(O.W))} 降到 ${f(g(C.W))} g/kg'，盤管出口必須冷到 ${f(tc)}°C；若直接送出，溫度太低、RH 接近飽和，所以再以等 W 水平再熱到送風溫度，RH 降到 ${f(Sx.rh,0)}%。再熱 ${f(Qr)} kW 應盡量用熱回收提供。</div>`;
    $('mau-hint').textContent='O→C 冷卻除濕指向 ADP（虛線延伸至飽和線），C→S 為水平再熱。';
  }else{
    const ts=+$('m-ws').value,tr=+$('m-wr').value;out('mo-ws',f(ts)+' °C');out('mo-wr',tr+' %');
    const S2=stRH(ts,tr);const dW=S2.W-O.W;
    if(dW<=0){const Hh=st(ts,O.W);o+=Ar(c,O,Hh,'k-hot','預熱',.5)+Pt(c,O,'k-warn','O',10,-10)+Pt(c,Hh,'k-ok k-wb','S',10,-10);
      res=`<div class="alert mid">外氣含濕量 ${f(g(O.W))} g/kg' 已高於目標 ${f(g(S2.W))} g/kg'，不需加濕，只要預熱（若需降濕則回到夏季模式）。</div>`+ro([['預熱量',f(m*(Hh.h-O.h)),'kW']]);}
    else{let Hh,eta=null;
      if(mm==='wash'){Hh=st(tHW(S2.h,O.W),O.W);eta=(Hh.t-S2.t)/(Hh.t-Hh.wb);const Sb=stRH(Hh.wb,100);o+=Ln(c,S2,Sb,'k-wb')}
      else Hh=st(tHW(S2.h-dW*HG,O.W),O.W);
      const Qp=m*(Hh.h-O.h),wat=m*dW*3600,Qst=m*dW*HG;
      o+=Ar(c,O,Hh,'k-hot','預熱',.5)+Ar(c,Hh,S2,'k-wb',mm==='wash'?'絕熱加濕':'蒸汽加濕',.5);
      o+=Pt(c,O,'k-warn','O 外氣',10,16)+Pt(c,Hh,'k-hot','H',10,16)+Pt(c,S2,'k-wb','S',-10,-10,'end');
      res=ro([['預熱量 O→H',f(Qp),'kW'],['加濕水量',f(wat),'kg/h']])+kv([['預熱至 H',f(Hh.t),'°C'],[mm==='wash'?'所需飽和效率 η':'蒸汽帶入熱量',mm==='wash'?f(eta,2):f(Qst),mm==='wash'?'':'kW'],['送風 S',`${f(S2.t)}°C / ${f(S2.rh,0)}%`,''],['總加熱量',f(Qp+(mm==='steam'?Qst:0)),'kW']]);
      if(mm==='wash')res+=eta>.95?`<div class="alert bad">所需飽和效率 ${f(eta,2)} 超過水洗室可達範圍（約 0.9），請降低目標濕度或改蒸汽加濕。</div>`:`<div class="alert ok">水洗 / 濕膜沿等焓線加濕：預熱必須把空氣加到與 S 同焓（${f(S2.h)} kJ/kg'），所需效率 ${f(eta,2)} 可行。</div>`;
      else res+=`<div class="alert ok">蒸汽加濕近乎垂直：預熱只需到 ${f(Hh.t)}°C，其餘熱量由蒸汽本身帶入。</div>`;}
    $('mau-hint').textContent='O→H 水平預熱；H→S 水洗沿等濕球線（左上）、蒸汽近乎垂直向上。';
  }
  c.over.innerHTML=o;$('m-res').innerHTML=res;
}
$('mau-seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;ms=b.dataset.s;
  $('mau-seg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('m-sum').hidden=ms!=='sum';$('m-win').hidden=ms!=='win';
  if(ms==='win'){$('m-to').value=8;$('m-ro').value=60}else{$('m-to').value=34;$('m-ro').value=65}
  mauX();mauRun()});
$('m-meth').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mm=b.dataset.m;$('m-meth').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));mauRun()});
['m-cmh','m-to','m-ro','m-tc','m-ts','m-ws','m-wr'].forEach(id=>$(id).addEventListener('input',mauRun));
renders.push(mauRun);mauX();

mauRun();
}});
