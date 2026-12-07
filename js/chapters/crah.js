/* 模組：CRAH / CRAC 機房空調 — 冰水式 vs 直膨式、送回風溫差 ΔT、高架地板靜壓、SHF 與露點 */
HV.mod({id:'crah',links:['coil','chiller','fwu','containment'],concepts:['shf','dp','adp','lowdt'],sys:'air',dom:['dc'],order:55,name:'CRAH / CRAC 機房空調',short:'CRAH / CRAC',desc:'冰水式（CRAH）與直膨式（CRAC）機房空調、送回風溫差 ΔT、高架地板送風與回風/送風控制',
html:`<div class="band">
<div class="intro">
<div><h2>CRAH / CRAC：高顯熱比（SHF ≈ 1.0）的機房精密空調</h2>
<p>CRAH（Computer Room Air Handler）內裝冰水盤管與 EC 風扇，冷量來自中央冰水機；CRAC（Computer Room Air Conditioner）自帶壓縮機直膨製冷，冷量靠風冷、水冷或乙二醇冷凝器排熱。兩者都必須處理極高顯熱比（SHF ≈ 0.95–1.0）的 IT 負載。調整下方負載、送回風溫差、露點與冰水溫度，觀察風量、風扇功耗（P ∝ Q³）與盤管結露檢核。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="cr-type"><button data-t="crah" aria-pressed="true">CRAH（冰水式）</button><button data-t="crac" aria-pressed="false">CRAC（直膨 DX）</button></div></div>
</div>
<div class="work">
<div>
<div class="chartbox"><div class="scroll"><svg id="cr-chart" class="lad" viewBox="0 0 640 300" role="img" aria-label="送回風溫差 ΔT 與風量及風扇功耗曲線"></svg></div>
<p class="hint">溫差 ΔT 與風扇功耗曲線：在固定 IT 負載下，送回風溫差 ΔT 越小（例如冷熱風混流造成回風溫度偏低），所需風量成反比暴增，風扇軸功率更以三次方急劇上升（P ∝ 1/ΔT³）。紅點為目前設定狀態。</p></div>
<div class="chartbox" style="margin-top:14px"><div class="scroll"><svg id="cr-sec" class="lad" viewBox="0 0 640 260" role="img" aria-label="下吹式高架地板氣流剖面示意"></svg></div>
<p class="hint">典型下吹式（Downflow）配置：機組從上方吸入熱通道回風，冷卻後向下打入高架地板靜壓箱，再由冷通道開孔地板向上送給機櫃進風口。</p></div>
</div>
<div class="card">
<div class="grp"><h4>機房負載與空氣側</h4>
<label class="sl"><span class="r"><span>IT 顯熱負載 Q</span><output id="cr-o1"></output></span><input type="range" id="cr-q" min="50" max="1000" step="10" value="250"></label>
<label class="sl"><span class="r"><span>送風溫度 T<sub>sa</sub></span><output id="cr-o2"></output></span><input type="range" id="cr-ts" min="16" max="28" step="0.5" value="22"></label>
<label class="sl"><span class="r"><span>回風溫度 T<sub>ra</sub></span><output id="cr-o3"></output></span><input type="range" id="cr-tr" min="24" max="44" step="0.5" value="34"></label>
<label class="sl"><span class="r"><span>機房露點 DP</span><output id="cr-o4"></output></span><input type="range" id="cr-dp" min="4" max="18" step="0.5" value="11"></label>
</div>
<div class="grp"><h4>台數與冰水 / 冷媒側</h4>
<label class="sl"><span class="r"><span>運轉台數（總 N+1）</span><output id="cr-o5"></output></span><input type="range" id="cr-nu" min="2" max="10" step="1" value="4"></label>
<label class="sl"><span class="r"><span id="cr-lbl6">冰水供水 CHWS</span><output id="cr-o6"></output></span><input type="range" id="cr-cs" min="6" max="24" step="0.5" value="12"></label>
<label class="sl"><span class="r"><span id="cr-lbl7">冰水溫差 ΔT<sub>w</sub></span><output id="cr-o7"></output></span><input type="range" id="cr-dw" min="4" max="10" step="0.5" value="6"></label>
<div class="tg" style="margin:4px 0 0"><button class="chip" data-cr="250,22,34,11,4,12,6">高顯熱乾盤管</button><button class="chip" data-cr="250,18,24,11,4,7,5">低 ΔT 混風 + 7°C 水</button><button class="chip" data-cr="400,24,38,12,5,15,8">通道封閉高 ΔT</button></div>
</div>
<div class="grp"><h4>計算結果</h4><div id="cr-res"></div></div>
</div>
</div>

<div class="sec">
<h3>CRAH（冰水式）vs CRAC（直膨式）比較</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>CRAH（冰水式機房空調）</th><th>CRAC（直膨 DX 式機房空調）</th></tr></thead>
<tbody>
<tr><td><b>冷源與核心元件</b></td><td>冰水盤管 + 二通/三通比例控制閥 + EC 風扇；依賴外部冰水機與冷卻水塔</td><td>自帶壓縮機（渦卷/變頻）、蒸發器、膨脹閥 + 室外風冷冷凝器或乾式冷卻器（乙二醇）</td></tr>
<tr><td><b>適用機房規模</b></td><td>中大型資料中心（數百 kW 至數十 MW），集中冷源規模經濟佳</td><td>小型機房、邊緣運算機房、無冰水系統的獨立空間（單台常見 20–150 kW <span class="tag">經驗值</span>）</td></tr>
<tr><td><b>能效與部分負載</b></td><td>搭配高溫冰水、磁浮/變頻冰機與自然冷卻，PUE 表現大幅領先</td><td>風冷冷凝受室外高溫影響大，低載時壓縮機頻繁啟停（定頻）或能效受限</td></tr>
<tr><td><b>管路與維護風險</b></td><td>機房內只有冰水管路（需漏水偵測與防凝結），機房內幾乎無壓縮機噪音與大修作業</td><td>需拉冷媒管（有距離與高差限制，且受 ASHRAE 15 充填量規範）；壓縮機在機房內維護</td></tr>
<tr><td><b>水溫與除濕控制</b></td><td>可用高溫冰水（CHWS &gt; 露點）實現 100% 乾盤管顯熱冷卻，無過度除濕</td><td>傳統 DX 蒸發溫度低（常低於機房露點），容易邊吹冷風邊除濕，常需再熱與加濕器補償</td></tr>
</tbody></table></div>
<p class="note">高密度 AI 資料中心若採全氣冷或混合冷卻，主流仍以 CRAH 或 FWU（風牆）搭配中央冰水為主；CRAC 多用於電力室、UPS 室、小型電信機房或過渡備援。</p>
</div>

<div class="sec">
<h3>機房空調的四個設計關鍵</h3>
<div class="grid3">
<div class="lc" style="--c:var(--dp)"><h4>乾盤管與 SHF ≈ 1.0</h4><div class="dir">避免不必要的潛熱除濕</div><p>伺服器只產生顯熱。若盤管表面溫度（或冰水供水）低於機房露點，空氣中的水氣會在盤管凝結，造成「冷量被潛熱吃掉」且室內濕度下降，接著加濕器又耗電補水。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>送風控制 vs 回風控制</h4><div class="dir">通道封閉後不可只看回風</div><p>傳統開放機房用回風溫度控水閥、定風量送風。但在冷熱通道封閉下，水閥應控制<b>送風溫度 T<sub>sa</sub></b>（穩住機櫃進風），EC 風扇轉速則追<b>地板下靜壓或冷熱通道壓差</b>。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>N+1 均勻降速運轉</h4><div class="dir">多台低速遠比少台全速省電</div><p>若有 5 台 CRAH（設計 4 用 1 備），平時不要只開 4 台讓第 5 台待機，而是 5 台全部開啟、各以 80% 風量運轉；依相似定律，總風扇耗電約降為 (4/5)² = 64%，現省 36%。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>高架地板靜壓管理</h4><div class="dir">漏風率是隱藏的風量殺手</div><p>地板下靜壓過高（常見 20–35 Pa <span class="tag">經驗值</span>）會從地板縫隙、線纜開孔大量漏風（Bypass），導致回風溫度被拉低、ΔT 縮小，風扇被迫高速空轉。</p></div>
</div></div>
</div>`,
init(){
const typeEl=$('cr-type');
let mode='crah';
function run(){
  const q=+$('cr-q').value,ts=+$('cr-ts').value,tr=+$('cr-tr').value,dp=+$('cr-dp').value,nu=+$('cr-nu').value,cs=+$('cr-cs').value,dw=+$('cr-dw').value;
  out('cr-o1',q.toLocaleString()+' kW');out('cr-o2',f(ts)+' °C');out('cr-o3',f(tr)+' °C');out('cr-o4',f(dp)+' °C');
  out('cr-o5',nu+' 台');out('cr-o6',f(cs)+' °C');out('cr-o7',f(dw)+' K');
  const dTa=Math.max(1,tr-ts);
  const cmh=q/(1.21*dTa)*3600;
  const cmhPerUnit=cmh/nu;
  const condRisk=mode==='crah'?(cs<dp):(true);
  const vw=q/(1.163*dw);
  const app=ts-cs;
  // CRAC 示意 COP (隨蒸發/冷凝估計，僅教學對比)
  const cracCop=3.2;
  const cracElec=q/cracCop;
  const resHtml=ro([['送回風溫差 ΔT',f(dTa),'K'],['總送風量',Math.round(cmh).toLocaleString(),'CMH']])+
    kv([
      ['單台平均風量',Math.round(cmhPerUnit).toLocaleString(),'CMH/台'],
      ['送風相對濕度（近似）',f(st(ts,Ws(dp)).rh,0),'%'],
      mode==='crah'?['CRAH 總冰水量',f(vw),'m³/h']:['CRAC 壓縮機估算耗電',f(cracElec),'kW'],
      mode==='crah'?['冰水回水 CHWR',f(cs+dw),'°C']:['總排熱量（含壓縮機）',f(q+cracElec),'kW'],
      mode==='crah'?['送風端 Approach',f(app),'K']:['DX 盤管狀態','蒸發溫度低於露點，具除濕作用','']
    ]);
  let alertHtml='';
  if(tr<=ts+2){alertHtml=`<div class="alert bad">送回風溫差僅 ${f(dTa)} K（過小）！風量暴增且風扇耗電急劇上升，請檢查是否冷熱風短路混流（Bypass）。</div>`;}
  else if(mode==='crah'&&cs<dp){alertHtml=`<div class="alert mid">冰水供水 ${f(cs)} °C 低於機房露點 ${f(dp)} °C，盤管將結露除濕（SHF &lt; 1.0），消耗潛熱冷量並需補加濕；建議將 CHWS 提高至 ${f(dp+1)} °C 以上。</div>`;}
  else if(mode==='crah'&&app<2){alertHtml=`<div class="alert bad">送風端 Approach（T<sub>sa</sub> − CHWS = ${f(app)} K）過小，一般盤管無法達成，需降低冰水溫度或改選極大排數盤管。</div>`;}
  else{alertHtml=`<div class="alert ok">${mode==='crah'?'乾盤管顯熱冷卻正常，無結露除濕浪費。':'CRAC 運轉示意中；DX 蒸發器表面溫度通常低於露點，須接冷凝水排水管並監控濕度。'}</div>`;}
  $('cr-res').innerHTML=resHtml+alertHtml;
  drawChart(q,dTa);
}
function drawChart(q,dTaNow){
  const x0=60,x1=585,y0=250,y1=20,dt0=4,dt1=20;
  // 基準以 dTa = 12 K 為 100% 相對功耗 (12/dT)^3
  const pMax=Math.pow(12/dt0,3); // 27x
  const pCap=8; // y軸上限設為 800% (8x) 讓曲線清晰
  const X=d=>x0+(d-dt0)/(dt1-dt0)*(x1-x0);
  const Yp=p=>y0-Math.min(p,pCap)/pCap*(y0-y1);
  let s='';
  for(let d=dt0;d<=dt1;d+=2)s+=`<line x1="${X(d)}" x2="${X(d)}" y1="${y1}" y2="${y0}" stroke="var(--grid2)"/><text x="${X(d)}" y="${y0+16}" text-anchor="middle" font-size="12" fill="var(--mute)">${d}</text>`;
  for(let p=0;p<=pCap;p+=2)s+=`<line x1="${x0}" x2="${x1}" y1="${Yp(p)}" y2="${Yp(p)}" stroke="var(--grid2)"/><text x="${x0-6}" y="${Yp(p)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${p*100}%</text>`;
  s+=`<text x="${(x0+x1)/2}" y="${y0+36}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">送回風溫差 ΔT = T_ra − T_sa (K)</text>`;
  s+=`<text x="18" y="${(y0+y1)/2}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)" transform="rotate(-90 18 ${(y0+y1)/2})">相對風扇功耗（以 ΔT=12K 為 100%）</text>`;
  const pts=[];
  for(let d=dt0;d<=dt1;d+=0.5){
    const p=Math.pow(12/d,3);
    if(p<=pCap)pts.push([X(d),Yp(p)]);
  }
  s+=`<path d="M${pts.map(p=>p.join(' ')).join('L')}" fill="none" stroke="var(--hot)" stroke-width="2.8"/>`;
  s+=`<line x1="${x0}" x2="${x1}" y1="${Yp(1)}" y2="${Yp(1)}" stroke="var(--ok)" stroke-dasharray="4 4" stroke-width="1.5"/>`;
  s+=`<text x="${x1-4}" y="${Yp(1)-6}" text-anchor="end" font-size="11.5" fill="var(--ok)">設計基準 ΔT = 12 K (100% 功耗)</text>`;
  const pNow=Math.pow(12/Math.max(dt0,dTaNow),3);
  if(dTaNow>=dt0&&dTaNow<=dt1){
    const cy=Yp(pNow);
    s+=`<circle cx="${X(dTaNow)}" cy="${cy}" r="6.5" fill="var(--brand)" stroke="var(--bg)" stroke-width="2"/>`;
    s+=`<text x="${Math.min(x1-60,X(dTaNow)+10)}" y="${Math.max(y1+16,cy-8)}" font-size="12" font-weight="700" fill="var(--brand)">目前 ${f(dTaNow)}K (${Math.round(pNow*100)}%)</text>`;
  }
  $('cr-chart').innerHTML=s;
}
function drawSec(){
  const s=`
  <rect x="40" y="30" width="130" height="150" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="105" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">CRAH / CRAC</text>
  <rect x="55" y="65" width="100" height="45" rx="4" fill="var(--cold)" fill-opacity=".25" stroke="var(--cold)"/>
  <text x="105" y="92" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--cold)">盤管 / 蒸發器</text>
  <rect x="65" y="122" width="80" height="36" rx="4" fill="var(--h)" fill-opacity=".2" stroke="var(--h)"/>
  <text x="105" y="144" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--h)">EC 下吹風扇</text>
  <line x1="20" y1="180" x2="620" y2="180" stroke="var(--ink)" stroke-width="2.5"/>
  <rect x="20" y="180" width="600" height="52" fill="var(--cold)" fill-opacity=".12"/>
  <line x1="20" y1="232" x2="620" y2="232" stroke="var(--mute)" stroke-width="2"/>
  <text x="360" y="212" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--cold)">高架地板靜壓箱（送風 T_sa）</text>
  <path d="M105 162v38h185v-35" fill="none" stroke="var(--cold)" stroke-width="3"/><path d="M290 165l-5 10h10z" fill="var(--cold)"/>
  <rect x="330" y="60" width="80" height="120" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="370" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">IT 機櫃</text>
  <rect x="470" y="60" width="80" height="120" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>
  <text x="510" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">IT 機櫃</text>
  <path d="M290 120h32" stroke="var(--cold)" stroke-width="2.5"/>
  <text x="245" y="114" font-size="11.5" font-weight="600" fill="var(--cold)">冷通道進風</text>
  <path d="M415 110h50" stroke="var(--hot)" stroke-width="2.5"/>
  <path d="M440 110V36H105v-16" fill="none" stroke="var(--hot)" stroke-width="2.5" stroke-dasharray="5 3"/>
  <path d="M105 28l-5-10h10z" fill="var(--hot)"/>
  <text x="440" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">熱通道回風 T_ra 返回機組頂部</text>`;
  $('cr-sec').innerHTML=s;
}
['cr-q','cr-ts','cr-tr','cr-dp','cr-nu','cr-cs','cr-dw'].forEach(id=>$(id).addEventListener('input',run));
document.querySelectorAll('[data-cr]').forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.cr.split(',');
  ['cr-q','cr-ts','cr-tr','cr-dp','cr-nu','cr-cs','cr-dw'].forEach((id,i)=>$(id).value=v[i]);
  run();
}));
typeEl.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  mode=b.dataset.t;
  typeEl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('cr-cs').disabled=(mode==='crac');
  $('cr-dw').disabled=(mode==='crac');
  run();
});
drawSec();run();
}});