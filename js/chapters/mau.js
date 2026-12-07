/* 模組：MAU 外氣空調箱 */
HV.mod({id:'mau',links:['coil','process','chiller'],concepts:['dewctl','reheat','adp','adiab'],sys:'air',dom:['cr','dc'],order:40,name:'MAU 外氣空調箱',short:'MAU',desc:'夏季露點控制再熱、冬季預熱加濕、功能段剖面',
html:`<div class="band">
<div class="intro">
<div><h2>MAU 外氣空調箱：夏季露點控制、冬季預熱加濕</h2>
<p>MAU 處理 100% 外氣，濕度由「盤管出口露點」決定，溫度由再熱決定，兩者分開控制。冬季則以預熱把空氣推到正確的焓值，再以水洗（絕熱）或蒸汽（近等溫）加濕到目標。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="mau-seg"><button data-s="sum" aria-pressed="true">夏季 O→C→S</button><button data-s="win" aria-pressed="false">冬季 O→H→S</button></div></div>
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
<h3>功能段與線圖狀態點的對應</h3>
<p class="lead">亮起的功能段為目前季節會動作的設備。夏季 O→C 發生在冰水盤管、C→S 在再熱盤管；冬季 O→H 在預熱盤管、H→S 在加濕段。</p>
<div class="chartbox"><div class="scroll"><svg id="mau-x" class="mx" viewBox="0 0 940 230" style="min-width:720px" role="img" aria-label="MAU 剖面圖"></svg></div></div>
<div class="grid3" style="margin-top:14px">
<div class="lc" style="--c:var(--cold)"><h4>露點控制法</h4><p>以冰水閥鎖定盤管出口溫度（感測器裝在擋水板後），等於鎖定送風絕對濕度 W。無塵室 22°C/45% 的室內露點約 9.6°C，MAU 出口露點常設 8–10°C，扣除 DCC 不除濕的特性，全廠濕度都由 MAU 一點控制。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>再熱的能源來源</h4><p>再熱 C→S 為純顯熱，可用冰水機冷卻水熱回收、熱管 (heat pipe)、熱泵冷凝熱，避免電熱「冷完再燒」。熱管同時預冷外氣、再熱出口，可降低冰水與再熱兩端負荷。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>冬季水洗 vs 蒸汽</h4><p>水洗 / 濕膜沿等焓線走，預熱必須加到 hS 對應的溫度，加濕本身幾乎不耗能但需高預熱量與水質管理；蒸汽加濕幾乎垂直上升，預熱只需到接近送風溫度，但蒸汽本身就是熱量。用 純水 / RO 水避免白粉與離子污染。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>防凍與帶水</h4><p>外氣低於 3–5°C 時，預熱盤管需放在冰水盤管之前並設防凍溫控（低溫開關、全開熱水閥）。冷卻盤管面風速建議 ≤ 2.5 m/s，過高會把冷凝水帶過擋水板，下游濾網與再熱盤管受潮。</p></div>
</div></div>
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
