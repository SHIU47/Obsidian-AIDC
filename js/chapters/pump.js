/* 模組：泵浦與 NPSH */
HV.mod({id:'pump',links:['chiller','tower'],concepts:['npsh','affinity','sysc'],sys:'water',dom:['dc','cr'],order:70,name:'泵浦與 NPSH',short:'泵浦',desc:'泵浦曲線、系統曲線、相似定律、NPSHa 計算',
html:`<div class="band">
<div class="intro">
<div><h2>操作點 = 泵浦曲線與系統曲線的交點</h2>
<p>變頻改的是泵浦曲線（相似定律），關閥改的是系統曲線。下方 NPSHa 計算機的結果會直接拿來檢核操作點的 NPSHr，兩者連動。</p></div>
<div class="key"><span><i style="background:var(--cold)"></i>泵浦 H-Q</span><span><i style="background:var(--hot)"></i>系統曲線</span><span><i style="background:var(--wb)"></i>效率 η</span><span><i style="background:var(--h)"></i>NPSHr</span></div>
</div>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="c-pump" class="chart" viewBox="0 0 700 470" role="img" aria-label="泵浦曲線"></svg></div><p class="hint">灰色虛線為 100% 轉速基準。右軸效率 0–100%、NPSHr 0–10 m 共用刻度。</p></div>
<div class="card">
<label class="sl"><span class="r"><span>泵浦轉速（VFD）</span><output id="pu-ro"></output></span><input type="range" id="pu-rpm" min="40" max="100" step="1" value="100"></label>
<label class="sl"><span class="r"><span>系統阻力係數 k（關閥 / 濾網堵塞）</span><output id="pu-ko"></output></span><input type="range" id="pu-k" min="0.6" max="3" step="0.1" value="1"></label>
<label class="sl"><span class="r"><span>系統靜揚程 Hs（密閉系統 = 0）</span><output id="pu-so"></output></span><input type="range" id="pu-s" min="0" max="20" step="1" value="5"></label>
<div id="pu-res"></div>
</div>
</div>
<div class="sec">
<div class="work" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
<div class="card" style="background:var(--bg)">
<h3 style="font-size:20px;margin-bottom:8px">NPSHa 現場計算機</h3>
<p style="font-size:14.5px;margin:0 0 6px;color:var(--mute)">吸入口壓力低於水溫對應的飽和蒸氣壓 Pv 時，水在葉輪眼部汽化，氣泡在高壓區潰滅造成蝕孔與噪音，即氣蝕 (cavitation)。</p>
<label class="sl"><span class="r"><span>水溫</span><output id="np-to"></output></span><input type="range" id="np-t" min="5" max="90" step="1" value="32"></label>
<label class="sl"><span class="r"><span>吸水液面相對葉輪中心 Hs（+灌注 / −吸上）</span><output id="np-ho"></output></span><input type="range" id="np-h" min="-5" max="6" step="0.5" value="1.5"></label>
<label class="sl"><span class="r"><span>吸入管摩擦損失 hf（含 Y 型過濾器）</span><output id="np-fo"></output></span><input type="range" id="np-f" min="0.3" max="6" step="0.1" value="1.8"></label>
<label class="sl"><span class="r"><span>海拔</span><output id="np-zo"></output></span><input type="range" id="np-z" min="0" max="2000" step="50" value="0"></label>
<div class="say" id="np-res"></div>
</div>
<div class="card" style="background:var(--bg)">
<h3 style="font-size:20px;margin-bottom:8px">核心公式</h3>
<table><tbody>
<tr><td>軸功率</td><td>P [kW] = Q[m³/h] × H[m] × SG / (367 × η)</td></tr>
<tr><td>相似定律</td><td>Q ∝ N，H ∝ N²，P ∝ N³，NPSHr ∝ N²（近似）</td></tr>
<tr><td>NPSHa</td><td>(Patm − Pv)/ρg + Hs − hf</td></tr>
<tr><td>安全餘裕</td><td>NPSHa ≥ NPSHr + 0.6 m 或 ≥ 1.1–1.3 × NPSHr（取大者，參考 ANSI/HI 9.6.1）</td></tr>
<tr><td>並聯</td><td>同揚程流量相加；兩台同型並聯實際流量約單台 1.6–1.8 倍，系統越陡增量越少</td></tr>
<tr><td>串聯</td><td>同流量揚程相加；第二台殼體與軸封耐壓需檢核</td></tr>
</tbody></table>
<p class="note">相似定律的 P ∝ N³ 只在系統曲線通過原點（Hs = 0、純摩擦）時成立。有靜揚程或定壓差控制時，降頻省電幅度會小於三次方，可在上方把 Hs 調高觀察。</p>
</div>
</div></div>
</div>`,
init(){
/* ================= VIEW 5 PUMP ================= */
let npsha=9.5;
const PX=q=>70+q/200*550,PY=h=>400-h/50*350;
const pH=(q,n)=>Math.max(0,38*n*n-0.000694*q*q);
const npr=(q,n)=>(1.5+0.00012*(q/Math.max(n,.01))**2)*n*n;
function puRun(){
  const n=+$('pu-rpm').value/100,kf=+$('pu-k').value,Hs=+$('pu-s').value,k=0.001597*kf;
  out('pu-ro',Math.round(n*100)+' %');out('pu-ko',kf.toFixed(1)+'×'+(kf===1?'（設計值）':''));out('pu-so',Hs+' m');
  const curve=(fn,qmax,st2=4)=>{const p=[];for(let q=0;q<=qmax;q+=st2){const v=fn(q);if(v===null)break;p.push([PX(q),v])}return p.length>1?pth(p):''};
  let s='';
  for(let i=1;i<=5;i++)s+=`<line class="g2" x1="70" x2="620" y1="${PY(i*10)}" y2="${PY(i*10)}"/>`;
  for(let q=40;q<=200;q+=40)s+=`<line class="g2" x1="${PX(q)}" x2="${PX(q)}" y1="50" y2="400"/>`;
  s+=`<path class="ax" d="M70 50V400H620V50"/>`;
  for(let q=0;q<=200;q+=40)s+=`<text class="tk" x="${PX(q)}" y="418" text-anchor="middle">${q}</text>`;
  for(let h=0;h<=50;h+=10)s+=`<text class="tk" x="62" y="${PY(h)+4}" text-anchor="end">${h}</text><text class="tk" x="626" y="${PY(h)+4}">${h*2}% / ${h/5}m</text>`;
  s+=`<text class="at" x="345" y="446" text-anchor="middle">流量 Q (m³/h)</text><text class="at" x="22" y="225" text-anchor="middle" transform="rotate(-90 22 225)">揚程 H (m)</text>`;
  s+=`<path d="${curve(q=>{const h=pH(q,1);return h>0||q===0?PY(h):null},200)}" fill="none" stroke="var(--mute)" stroke-width="1.4" stroke-dasharray="5 5"/>`;
  s+=`<path d="${curve(q=>{const h=pH(q,n);return h>0||q===0?PY(h):null},200)}" fill="none" stroke="var(--cold)" stroke-width="3.4"/>`;
  s+=`<path d="${curve(q=>{const h=Hs+k*q*q;return h<=50?PY(h):null},200)}" fill="none" stroke="var(--hot)" stroke-width="3"/>`;
  const qB=125*n,eff=q=>82*(1-((q-qB)/qB)**2);
  const ep=[];for(let q=0;q<=200*n;q+=3){const e=eff(q);if(e>0)ep.push([PX(q),400-e/100*350])}
  if(ep.length>1)s+=`<path d="${pth(ep)}" fill="none" stroke="var(--wb)" stroke-width="2" stroke-dasharray="6 3"/>`;
  s+=`<path d="${curve(q=>{const v=npr(q,n);return v<=10?400-v/10*350:null},200,5)}" fill="none" stroke="var(--h)" stroke-width="2.5"/>`;
  s+=`<line x1="70" x2="620" y1="${400-npsha/10*350}" y2="${400-npsha/10*350}" stroke="var(--h)" stroke-dasharray="2 4" stroke-width="1.4" ${npsha>10||npsha<0?'display="none"':''}/>`;
  if(npsha<=10&&npsha>=0)s+=`<text class="o-sm k-h" x="612" y="${400-npsha/10*350-5}" text-anchor="end">現場 NPSHa ${f(npsha,1)} m</text>`;
  const num=38*n*n-Hs,Q=num>0?Math.sqrt(num/(0.000694+k)):0,Hh=Hs+k*Q*Q,e=Math.max(20,eff(Q)),P=Q>0?Q*Hh/(367*e/100):0,NR=npr(Q,n);
  const x=PX(Q),y=PY(Hh);
  s+=`<line class="o-ln k-ink" x1="${x}" y1="${y}" x2="${x}" y2="400"/><line class="o-ln k-ink" x1="70" y1="${y}" x2="${x}" y2="${y}"/><circle class="halo" cx="${x}" cy="${y}" r="13"/><g class="k-hot"><circle class="o-pt" cx="${x}" cy="${y}" r="7"/><text class="o-pl" x="${x>480?x-12:x+12}" y="${y-12}" text-anchor="${x>480?'end':'start'}">操作點 ${f(Q,0)} m³/h · ${f(Hh)} m</text></g>`;
  $('c-pump').innerHTML=s;
  const P100=(()=>{const n1=1,nm=38-Hs,Q1=nm>0?Math.sqrt(nm/(0.000694+k)):0,H1=Hs+k*Q1*Q1,q1b=125;const e1=Math.max(20,82*(1-((Q1-q1b)/q1b)**2));return Q1>0?Q1*H1/(367*e1/100):0})();
  const mg=npsha-NR,need=Math.max(.6,NR*.1);
  $('pu-res').innerHTML='<div class="grp"><h4>操作點</h4>'+ro([['流量 Q',f(Q),'m³/h'],['揚程 H',f(Hh),'m']])+kv([['效率 η',f(e,0),'%'],['軸功率',f(P),'kW'],['NPSHr',f(NR,2),'m'],['相對 100% 轉速功率',P100>0?f(P/P100*100,0):'—','%']])+'</div>'+
   `<div class="alert ${mg<0?'bad':mg<need?'mid':'ok'}">${mg<0?`<b>會發生氣蝕：</b>NPSHa ${f(npsha,2)} m 小於 NPSHr ${f(NR,2)} m。降低水溫、提高吸水液面、清洗 Y 型過濾器或降低流量。`:mg<need?`<b>餘裕不足：</b>NPSHa − NPSHr = ${f(mg,2)} m，建議至少 ${f(need,1)} m。`:`<b>氣蝕檢核通過：</b>NPSHa ${f(npsha,2)} m − NPSHr ${f(NR,2)} m = ${f(mg,2)} m 餘裕。`}</div>`+
   (Q<0.6*qB?`<div class="alert mid">操作點遠低於 BEP（${f(qB,0)} m³/h），長期低流量運轉會有回流、振動與溫升問題。</div>`:'');
}
function npRun(){
  const t=+$('np-t').value,hs=+$('np-h').value,hf=+$('np-f').value,z=+$('np-z').value;
  out('np-to',t+' °C');out('np-ho',(hs>=0?'+':'')+f(hs)+' m');out('np-fo',f(hf)+' m');out('np-zo',z+' m');
  const Pa=101.325*(1-2.25577e-5*z)**5.2559,rho=1000-0.0178*Math.abs(t-4)**1.7,pv=ps(t);
  const ha=Pa*1000/(rho*9.80665),hv=pv*1000/(rho*9.80665);npsha=ha+hs-hf-hv;
  $('np-res').innerHTML=`NPSHa = (Patm − Pv)/ρg + Hs − hf<br>= ${f(ha,2)} − ${f(hv,2)} ${hs>=0?'+':'−'} ${f(Math.abs(hs),2)} − ${f(hf,2)} = <b style="font-size:22px;color:${npsha<3?'var(--hot)':'var(--brand)'}">${f(npsha,2)} m</b><p class="note" style="margin:6px 0 0">${t} °C 水的蒸氣壓 ${f(pv,2)} kPa、密度約 ${f(rho,0)} kg/m³。冷卻水回水溫度高、熱水系統或高海拔時，NPSHa 下降明顯；開放式冷卻水塔集水盆應高於泵浦，避免負壓吸上。</p>`;
  puRun()}
['pu-rpm','pu-k','pu-s'].forEach(id=>$(id).addEventListener('input',puRun));
['np-t','np-h','np-f','np-z'].forEach(id=>$(id).addEventListener('input',npRun));

rsz.observe($('c-pump'));npRun();
}});
