/* 模組：PCW 製程冷卻水 */
HV.mod({id:'pcw',links:['hex','pump','chiller','watertreat','piping'],concepts:['approach','lowdt'],sys:'water',dom:['cr'],order:80,name:'PCW 製程冷卻水',short:'PCW',desc:'製程設備閉式冷卻水迴路：溫壓穩定、板式熱交換器一次/二次側熱平衡、水質與冗餘設計',
html:`<div class="band">
<div class="intro">
<div><h2>隔離製程與冰水，靠板熱換出定溫、定壓、高水質</h2>
<p>半導體與光電製程機台（蝕刻、PVD/CVD、微影、離子佈植）不能直接接建築冰水，原因有三：<b>水質要求高</b>（低電導度、低微粒）、<b>供水溫度常高於無塵室露點</b>（防機台內部結露）、<b>壓力與流量不容許空調側波動干擾</b>。因此必須由板式熱交換器（PHE）隔開一次側冰水與二次側 PCW 閉式迴路。</p></div>
<div class="key"><span><i style="background:var(--hot)"></i>二次側 PCW（放熱）</span><span><i style="background:var(--cold)"></i>一次側冰水（吸熱）</span></div>
</div>

<div class="work">
<div class="chartbox"><div class="scroll"><svg id="pcw-chart" class="chart" viewBox="0 0 700 420" role="img" aria-label="PCW 板式熱交換器逆流溫度分佈圖"></svg></div><p class="hint">逆流熱交換 T-Q 示意圖：橫軸為熱負荷分率（0 → 100% 熱交換面），兩線垂直間距即該處溫差，對數平均即 LMTD。</p></div>
<div class="card">
<label class="sl"><span class="r"><span>PCW 總熱負載 Q</span><output id="pcw-qo"></output></span><input type="range" id="pcw-q" min="200" max="3000" step="50" value="1000"></label>
<label class="sl"><span class="r"><span>PCW 供水溫度 T<sub>s2</sub></span><output id="pcw-tso"></output></span><input type="range" id="pcw-ts" min="14" max="25" step="0.5" value="18"></label>
<label class="sl"><span class="r"><span>PCW 設計溫差 ΔT<sub>2</sub></span><output id="pcw-dt2o"></output></span><input type="range" id="pcw-dt2" min="3" max="8" step="0.5" value="5"></label>
<label class="sl"><span class="r"><span>板熱 Approach（T<sub>s2</sub> − T<sub>s1</sub>）</span><output id="pcw-apo"></output></span><input type="range" id="pcw-app" min="1" max="4" step="0.5" value="2"></label>
<label class="sl"><span class="r"><span>一次側冰水溫差 ΔT<sub>1</sub></span><output id="pcw-dt1o"></output></span><input type="range" id="pcw-dt1" min="4" max="8" step="0.5" value="5"></label>
<div id="pcw-res"></div>
</div>
</div>

<div class="sec">
<div class="work" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
<div class="card" style="background:var(--bg)">
<h3 style="font-size:20px;margin-bottom:8px">核心公式</h3>
<table><tbody>
<tr><td>熱平衡</td><td>Q [kW] = 1.163 × V<sub>1</sub> × ΔT<sub>1</sub> = 1.163 × V<sub>2</sub> × ΔT<sub>2</sub>（m³/h）</td></tr>
<tr><td>Approach</td><td>Approach = T<sub>s2</sub>（PCW 供水）− T<sub>s1</sub>（一次側冰水進水）</td></tr>
<tr><td>逆流 LMTD</td><td>(ΔT<sub>A</sub> − ΔT<sub>B</sub>) / ln(ΔT<sub>A</sub> / ΔT<sub>B</sub>)，其中 ΔT<sub>A</sub> = T<sub>r2</sub> − T<sub>r1</sub>、ΔT<sub>B</sub> = T<sub>s2</sub> − T<sub>s1</sub></td></tr>
<tr><td>泵浦軸功率</td><td>P [kW] = Q<sub>v</sub>[m³/h] × H[m] × SG / (367 × η)</td></tr>
</tbody></table>
</div>
<div class="card" style="background:var(--bg)">
<h3 style="font-size:20px;margin-bottom:8px">系統設計關鍵</h3>
<ul style="margin:0;padding-left:18px;font-size:14.5px;line-height:1.65">
<li><b>水溫與露點</b>：一般無塵室露點約 10–13 °C <span class="tag">經驗值</span>，PCW 供水常設 16–20 °C（高於露點），若部分機台需更低溫則改由獨立低溫迴路或加厚保溫。</li>
<li><b>壓差與流量穩定</b>：製程機台內部流量開關極為敏感，PCW 泵須採定壓差變頻控制，並搭配壓差旁通閥維持最低流速與穩定供水壓。</li>
<li><b>熱交換器溫度不可交叉</b>：一次側回水 T<sub>r1</sub> 必須低於二次側回水 T<sub>r2</sub>，否則熱量無法傳遞；Approach 越小，板熱面積與成本呈非線性暴增。</li>
</ul>
</div>
</div>
</div>
</div>`,
init(){
const X=p=>70+p*540, Y=t=>360-(t-5)/28*300;
function run(){
  const Q=+$('pcw-q').value, Ts2=+$('pcw-ts').value, dT2=+$('pcw-dt2').value, app=+$('pcw-app').value, dT1=+$('pcw-dt1').value;
  out('pcw-qo',Q+' kW'); out('pcw-tso',f(Ts2,1)+' °C'); out('pcw-dt2o',f(dT2,1)+' K'); out('pcw-apo',f(app,1)+' K'); out('pcw-dt1o',f(dT1,1)+' K');
  const Tr2=Ts2+dT2;
  const Ts1=Ts2-app;
  const Tr1=Ts1+dT1;
  const V2=Q/(1.163*dT2); // m3/h
  const V1=Q/(1.163*dT1); // m3/h
  const dTA=Tr2-Tr1, dTB=Ts2-Ts1;
  const cross=dTA<=0||dTB<=0;
  const lmtd=cross?0:(Math.abs(dTA-dTB)<1e-4?dTA:(dTA-dTB)/Math.log(dTA/dTB));

  let s='';
  for(let t=5;t<=30;t+=5){const y=Y(t);s+=`<line class="g2" x1="70" x2="610" y1="${y}" y2="${y}"/><text class="tk" x="62" y="${y+4}" text-anchor="end">${t}</text>`;}
  for(let i=0;i<=4;i++){const x=X(i/4);s+=`<line class="g2" x1="${x}" x2="${x}" y1="60" y2="360"/><text class="tk" x="${x}" y="380" text-anchor="middle">${i*25}%</text>`;}
  s+=`<path class="ax" d="M70 60V360H610V60"/>`;
  s+=`<text class="at" x="340" y="406" text-anchor="middle">板式熱交換器熱負荷分率（冷端 → 熱端）</text>`;
  s+=`<text class="at" x="22" y="210" text-anchor="middle" transform="rotate(-90 22 210)">水溫 (°C)</text>`;

  // 冷端 x=0: Ts2 (PCW出), Ts1 (冰水進); 熱端 x=1: Tr2 (PCW進), Tr1 (冰水出)
  s+=`<line x1="70" y1="${Y(Ts2)}" x2="610" y2="${Y(Tr2)}" stroke="var(--hot)" stroke-width="3.4"/>`;
  s+=`<line x1="70" y1="${Y(Ts1)}" x2="610" y2="${Y(Tr1)}" stroke="var(--cold)" stroke-width="3.4"/>`;
  // Approach 標示
  s+=`<line x1="70" y1="${Y(Ts1)}" x2="70" y2="${Y(Ts2)}" stroke="var(--ink)" stroke-width="1.8" stroke-dasharray="3 3"/>`;
  s+=`<circle cx="70" cy="${Y(Ts2)}" r="5" fill="var(--hot)"/><circle cx="610" cy="${Y(Tr2)}" r="5" fill="var(--hot)"/>`;
  s+=`<circle cx="70" cy="${Y(Ts1)}" r="5" fill="var(--cold)"/><circle cx="610" cy="${Y(Tr1)}" r="5" fill="var(--cold)"/>`;
  s+=`<text class="o-sm" x="78" y="${Y(Ts2)-8}" fill="var(--hot)">PCW 供水 ${f(Ts2,1)} °C</text>`;
  s+=`<text class="o-sm" x="602" y="${Y(Tr2)-8}" text-anchor="end" fill="var(--hot)">PCW 回水 ${f(Tr2,1)} °C</text>`;
  s+=`<text class="o-sm" x="78" y="${Y(Ts1)+16}" fill="var(--cold)">冰水供水 ${f(Ts1,1)} °C</text>`;
  s+=`<text class="o-sm" x="602" y="${Y(Tr1)+16}" text-anchor="end" fill="var(--cold)">冰水回水 ${f(Tr1,1)} °C</text>`;
  $('pcw-chart').innerHTML=s;

  let alertCls='ok', alertMsg=`<b>熱平衡正常：</b>LMTD = ${f(lmtd,2)} K，冰水供水 ${f(Ts1,1)} °C 可由標準高溫或中溫冰水主機供應。`;
  if(cross){
    alertCls='bad';
    alertMsg=`<b>溫度交叉（無法換熱）：</b>一次側回水（${f(Tr1,1)} °C）≥ 二次側回水（${f(Tr2,1)} °C），代表一次側 ΔT 過大或 Approach 過大，請加大一次側冰水流量（縮小 ΔT<sub>1</sub>）或降低冰水供水溫度。`;
  }else if(Ts1<6){
    alertCls='mid';
    alertMsg=`<b>一次側冰水偏低（${f(Ts1,1)} °C）：</b>需低溫冰水供水，冰機 COP 下降；若低於 5 °C 須注意冰機防凍與乙二醇需求。`;
  }else if(Ts2<15){
    alertCls='mid';
    alertMsg=`<b>PCW 供水溫度偏低（${f(Ts2,1)} °C）：</b>接近無塵室常見露點區間，須確認機台與支管保溫防結露等級。`;
  }
  $('pcw-res').innerHTML='<div class="grp"><h4>熱交換與流量計算結果</h4>'+
    ro([['PCW 二次側流量',f(V2,1),'m³/h'],['一次側冰水流量',f(V1,1),'m³/h']])+
    kv([['PCW 供 / 回水',`${f(Ts2,1)} / ${f(Tr2,1)}`,'°C'],['冰水供 / 回水',`${f(Ts1,1)} / ${f(Tr1,1)}`,'°C'],['逆流 LMTD',cross?'交叉無效':f(lmtd,2),'K'],['PCW 流量（LPM）',f(V2*1000/60,0),'LPM']])+
    `</div><div class="alert ${alertCls}">${alertMsg}</div>`;
}
['pcw-q','pcw-ts','pcw-dt2','pcw-app','pcw-dt1'].forEach(id=>$(id).addEventListener('input',run));
rsz.observe($('pcw-chart'));
run();
}});
