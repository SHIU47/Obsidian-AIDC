/* 模組：TAB 測試調整平衡 */
HV.concept({id:'flowtab_prop',name:'比例法平衡 Proportional Balancing',home:'flowtab',desc:'各末端先調至與最不利支管相同流量比例，最後再調總風量／總水量'});
HV.concept({id:'flowtab_trav',name:'等面積 Traverse 量測',home:'flowtab',desc:'矩形或圓形風管分區多點測速平均，降低速度分佈不均誤差'});

HV.mod({id:'flowtab',links:['flowcon','flowcx','pump','fwu','pressure'],concepts:['affinity','sysc','flowtab_prop','flowtab_trav'],sys:'flow',dom:['dc','cr'],order:30,name:'TAB 測試調整平衡',short:'TAB',desc:'風量與水量比例法平衡、皮託管 Traverse 量測、風機與泵浦總量調校',
paneLabels:{learn:'量測原理',design:'測孔與平衡設計',review:'TAB 計畫審查',build:'現場前置查核',test:'量測與比例平衡',ops:'季後再平衡與異常'},
html:`<div class="band">
<div class="intro">
<div><h2>比例法先平衡相對比例，最後才調總量</h2>
<p>只要所有支管風門或平衡閥開度固定，改變總風機或泵浦轉速時，各支管流量會維持固定比例同步縮放。TAB 的核心就是先找出比例最低的最不利支管（Index Terminal），把其餘支管節流至相同百分比，最後一次調整總機轉速達到 100%，讓系統總阻力與能耗最低。</p></div>
<div class="key"><span><i style="background:var(--mute)"></i>調整前 %</span><span><i style="background:var(--cold)"></i>比例平衡後</span><span><i style="background:var(--wb)"></i>調總量後 100%</span></div>
</div>

<div class="seg" id="ft-mode" role="tablist" aria-label="TAB 互動工具切換" style="margin-bottom:14px">
  <button type="button" class="on" data-m="prop">比例法平衡計算</button>
  <button type="button" data-m="trav">風管 Traverse 測點</button>
  <button type="button" data-m="flow">TAB 作業流程</button>
</div>

<div id="ft-p-prop" class="work">
  <div class="chartbox">
    <div class="scroll"><svg id="ft-svg-prop" class="chart" viewBox="0 0 700 400" role="img" aria-label="比例法平衡長條圖"></svg></div>
    <p class="hint">灰色為初始實測比例，藍色為各支管對齊最不利支管（Index Run）後的比例，綠色為調校 VFD 後全部達 100%。</p>
  </div>
  <div class="card">
    <label class="sl"><span class="r"><span>支管 A 初始流量比（設計 1,000）</span><output id="ft-ao"></output></span><input type="range" id="ft-a" min="50" max="140" step="1" value="118"></label>
    <label class="sl"><span class="r"><span>支管 B 初始流量比（設計 800）</span><output id="ft-bo"></output></span><input type="range" id="ft-b" min="50" max="140" step="1" value="76"></label>
    <label class="sl"><span class="r"><span>支管 C 初始流量比（設計 1,200）</span><output id="ft-co"></output></span><input type="range" id="ft-c" min="50" max="140" step="1" value="105"></label>
    <label class="sl"><span class="r"><span>支管 D 初始流量比（設計 1,000）</span><output id="ft-do"></output></span><input type="range" id="ft-d" min="50" max="140" step="1" value="92"></label>
    <label class="sl"><span class="r"><span>目前主機／風機 VFD 頻率</span><output id="ft-fo"></output></span><input type="range" id="ft-f" min="25" max="60" step="0.5" value="42"></label>
    <div id="ft-res-prop"></div>
  </div>
</div>

<div id="ft-p-trav" class="work" style="display:none">
  <div class="chartbox">
    <div class="scroll"><svg id="ft-svg-trav" class="chart" viewBox="0 0 700 400" role="img" aria-label="風管 Traverse 測點分佈圖"></svg></div>
    <p class="hint">矩形風管採用等面積網格（依 ASHRAE 111 / NEBB 建議邊長越多測點越密）；圓形風管採雙垂直軸等環面積分佈。</p>
  </div>
  <div class="card">
    <div class="seg" id="ft-shape" style="margin-bottom:10px">
      <button type="button" class="on" data-s="rect">矩形風管</button>
      <button type="button" data-s="circ">圓形風管</button>
    </div>
    <div id="ft-rect-ctl">
      <label class="sl"><span class="r"><span>風管寬度 W</span><output id="ft-wo"></output></span><input type="range" id="ft-w" min="300" max="2000" step="50" value="1000"></label>
      <label class="sl"><span class="r"><span>風管高度 H</span><output id="ft-ho"></output></span><input type="range" id="ft-h" min="250" max="1600" step="50" value="600"></label>
    </div>
    <div id="ft-circ-ctl" style="display:none">
      <label class="sl"><span class="r"><span>風管直徑 D</span><output id="ft-dia-o"></output></span><input type="range" id="ft-dia" min="250" max="1600" step="50" value="800"></label>
    </div>
    <label class="sl"><span class="r"><span>實測平均風速 v<sub>avg</sub></span><output id="ft-vo"></output></span><input type="range" id="ft-v" min="2" max="18" step="0.5" value="8.5"></label>
    <div id="ft-res-trav"></div>
  </div>
</div>

<div id="ft-p-flow" style="display:none">
  <div class="sec" style="margin-top:0;padding-top:0;border-top:none">
    <div class="card" style="background:var(--bg)">
      <h3 style="font-size:20px;margin-bottom:10px">TAB 標準執行流程（Pre-TAB → 量測 → 平衡 → 總量調校）</h3>
      <ol class="flow">
        <li><b>Pre-TAB 系統就緒確認</b>確認管路沖洗、濾網清洗、排氣完成，所有風門、防火風門（FD）、平衡閥全開，VFD 轉速與轉向正常。</li>
        <li><b>總量初測（Total Flow Check）</b>在主幹管進行 Traverse 或主流量計測量總風量／總水量，確認總量落在設計值 90–120% 可調範圍內（否則先查濾網、皮帶、閥門或轉向）。</li>
        <li><b>逐支管掃描與鎖定 Index Run</b>量測各支管初始流量並換算設計百分比（% Design），比例最低者即為最不利支管（Index Terminal），將其平衡閥／風門保持 100% 全開。</li>
        <li><b>比例法逐一節流（Proportional Balancing）</b>由近端或比例最高者開始調整，使各支管流量比例逐一對齊 Index Run（通常先由最遠端或依分支樹逐級平衡）。</li>
        <li><b>調整總機與鎖定標記</b>利用相似定律調整 VFD 頻率或皮帶輪比，使全部末端同步達 100% ± 誤差範圍；鎖定 Memory Stop 並貼附 TAB 標籤。</li>
      </ol>
      <div class="work" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin-top:12px">
        <div class="card">
          <h4 style="margin:0 0 6px">核心換算公式</h4>
          <table><tbody>
            <tr><td>風管面積與風量</td><td>Q [m³/h] = A [m²] × v [m/s] × 3,600</td></tr>
            <tr><td>動壓與風速（標準空氣）</td><td>P<sub>v</sub> = 0.5 ρ v² ≈ 0.6 v² [Pa]；v ≈ 1.291 √P<sub>v</sub> [m/s]</td></tr>
            <tr><td>平衡閥壓差與流量</td><td>Q<sub>2</sub> / Q<sub>1</sub> = √(ΔP<sub>2</sub> / ΔP<sub>1</sub>)</td></tr>
            <tr><td>水側熱量檢核</td><td>Q<sub>th</sub> [kW] = 1.163 × V [m³/h] × ΔT [K]</td></tr>
          </tbody></table>
        </div>
        <div class="card">
          <h4 style="margin:0 0 6px">直管段經驗建議</h4>
          <p class="note" style="margin:0">皮託管 Traverse 與孔板／超音波流量計需要穩定流場：一般經驗建議量測點上游至少 5–10 倍當量直徑（常見取 7.5 D<sub>e</sub> 上游、2.5–3 D<sub>e</sub> 下游 <span class="tag">經驗值</span>），遠離彎頭、三通與風門，否則須增加測點或改用多點均速管（Airflow Station）。</p>
        </div>
      </div>
    </div>
  </div>
</div>
</div>`,
init(){
  const modeBtns=document.querySelectorAll('#ft-mode button');
  const panels={prop:$('ft-p-prop'),trav:$('ft-p-trav'),flow:$('ft-p-flow')};
  modeBtns.forEach(b=>b.addEventListener('click',()=>{
    modeBtns.forEach(x=>x.classList.remove('on'));b.classList.add('on');
    Object.entries(panels).forEach(([k,el])=>el.style.display=k===b.dataset.m?'':'none');
    if(b.dataset.m==='prop')runProp();
    if(b.dataset.m==='trav')runTrav();
  }));

  const des=[1000,800,1200,1000],names=['A','B','C','D'];
  function runProp(){
    const pcts=[+$('ft-a').value,+$('ft-b').value,+$('ft-c').value,+$('ft-d').value];
    const hz=+$('ft-f').value;
    out('ft-ao',pcts[0]+' %');out('ft-bo',pcts[1]+' %');out('ft-co',pcts[2]+' %');out('ft-do',pcts[3]+' %');out('ft-fo',f(hz,1)+' Hz');
    const meas=pcts.map((p,i)=>des[i]*p/100);
    const minPct=Math.min(...pcts);
    const idx=pcts.indexOf(minPct);
    const totDes=des.reduce((a,b)=>a+b,0);
    const totMeas=meas.reduce((a,b)=>a+b,0);
    const totAfterBal=totDes*(minPct/100);
    const newHz=hz*(100/minPct);
    const pwrRatio=Math.pow(100/minPct,3);

    // Draw SVG bar chart
    const svg=$('ft-svg-prop');
    const x0=70,x1=640,y0=340,y1=40;
    let s='';
    for(let p=0;p<=150;p+=25){
      const y=y0-(p/150)*(y0-y1);
      s+=`<line class="${p===100?'g2':'g1'}" x1="${x0}" x2="${x1}" y1="${y}" y2="${y}"/>`;
      s+=`<text class="tk" x="${x0-8}" y="${y+4}" text-anchor="end">${p}%</text>`;
    }
    s+=`<line x1="${x0}" x2="${x1}" y1="${y0-(100/150)*(y0-y1)}" y2="${y0-(100/150)*(y0-y1)}" stroke="var(--wb)" stroke-width="1.6" stroke-dasharray="6 4"/>`;
    s+=`<path class="ax" d="M${x0} ${y1}V${y0}H${x1}"/>`;
    const bw=32,gap=135;
    pcts.forEach((p,i)=>{
      const cx=x0+80+i*gap;
      const h1=(p/150)*(y0-y1),h2=(minPct/150)*(y0-y1),h3=(100/150)*(y0-y1);
      s+=`<rect x="${cx-bw*1.5-2}" y="${y0-h1}" width="${bw}" height="${h1}" fill="var(--mute)" opacity="0.55" rx="3"/>`;
      s+=`<rect x="${cx-bw*0.5}" y="${y0-h2}" width="${bw}" height="${h2}" fill="var(--cold)" rx="3"/>`;
      s+=`<rect x="${cx+bw*0.5+2}" y="${y0-h3}" width="${bw}" height="${h3}" fill="var(--wb)" opacity="0.85" rx="3"/>`;
      s+=`<text class="tk" x="${cx}" y="${y0+20}" text-anchor="middle">支管 ${names[i]}${i===idx?' (Index)':''}</text>`;
      s+=`<text class="o-sm" x="${cx-bw-2}" y="${y0-h1-5}" text-anchor="middle">${p}%</text>`;
    });
    s+=`<text class="at" x="22" y="${(y0+y1)/2}" text-anchor="middle" transform="rotate(-90 22 ${(y0+y1)/2})">佔設計流量百分比 (%)</text>`;
    svg.innerHTML=s;

    const hzWarn=newHz>60;
    $('ft-res-prop').innerHTML=`<div class="grp"><h4>比例法計算結果</h4>`+
      ro([['最不利支管 (Index)','支管 '+names[idx],minPct+' %'],['平衡後須調至頻率',f(newHz,1),'Hz']])+
      kv([['調整前總流量',f(totMeas,0),'/'+totDes],['對齊後總流量',f(totAfterBal,0),'('+minPct+'%)'],['總量放大倍率',f(100/minPct,2),'×'],['預估功率變化',f(pwrRatio*100,0),'%（相似定律）']])+`</div>`+
      (hzWarn?`<div class="alert bad"><b>超出 VFD 上限（${f(newHz,1)} Hz &gt; 60 Hz）：</b>最不利支管 ${names[idx]} 僅達 ${minPct}%，代表總機能力不足或支管 ${names[idx]} 異常堵塞（濾網、Y 型過濾器、閥未全開），不可硬拉頻率，應先排除阻礙。</div>`:
      `<div class="alert ok"><b>平衡策略：</b>支管 ${names[idx]} 閥門保持 <b>100% 全開</b>，將其餘支管節流至 ${minPct}%（${pcts.map((p,i)=>i===idx?'':`${names[i]}:${f(des[i]*minPct/100,0)}`).filter(Boolean).join('、')}），最後將 VFD 由 ${f(hz,1)} Hz 調升至 <b>${f(newHz,1)} Hz</b>，全數同步達 100%。</div>`);
  }
  ['ft-a','ft-b','ft-c','ft-d','ft-f'].forEach(id=>$(id).addEventListener('input',runProp));

  let shape='rect';
  const shapeBtns=document.querySelectorAll('#ft-shape button');
  shapeBtns.forEach(b=>b.addEventListener('click',()=>{
    shapeBtns.forEach(x=>x.classList.remove('on'));b.classList.add('on');
    shape=b.dataset.s;
    $('ft-rect-ctl').style.display=shape==='rect'?'':'none';
    $('ft-circ-ctl').style.display=shape==='circ'?'':'none';
    runTrav();
  }));

  function runTrav(){
    const v=+$('ft-v').value;
    out('ft-vo',f(v,1)+' m/s');
    const svg=$('ft-svg-trav');
    let area=0,pts=0,holes=0,perHole=0,de=0,pv=0.6*v*v;
    let s='';
    if(shape==='rect'){
      const W=+$('ft-w').value,H=+$('ft-h').value;
      out('ft-wo',W+' mm');out('ft-ho',H+' mm');
      area=(W/1000)*(H/1000);
      de=2*W*H/(W+H);
      // Common Log-Tchebycheff / ASHRAE 111 grid sizing: <=750 -> 5, 750-900 -> 6, >900 -> 7
      const nx=W<=750?5:W<=900?6:7;
      const ny=H<=750?5:H<=900?6:7;
      holes=nx;perHole=ny;pts=nx*ny;
      const scale=Math.min(480/W,280/H);
      const dw=W*scale,dh=H*scale,x0=350-dw/2,y0=200-dh/2;
      s+=`<rect x="${x0}" y="${y0}" width="${dw}" height="${dh}" fill="none" stroke="var(--ink)" stroke-width="2.5" rx="2"/>`;
      // Equal area / Log-Tchebycheff representative points
      const lt={
        5:[0.074,0.288,0.5,0.712,0.926],
        6:[0.061,0.235,0.437,0.563,0.765,0.939],
        7:[0.053,0.203,0.366,0.5,0.634,0.797,0.947]
      };
      const fx=lt[nx],fy=lt[ny];
      fx.forEach(rx=>{
        const px=x0+rx*dw;
        s+=`<line x1="${px}" x2="${px}" y1="${y0-10}" y2="${y0+dh}" stroke="var(--cold)" stroke-width="1" stroke-dasharray="3 3"/>`;
        s+=`<circle cx="${px}" cy="${y0-10}" r="3" fill="var(--hot)"/>`;
        fy.forEach(ry=>{
          s+=`<circle cx="${px}" cy="${y0+ry*dh}" r="4.5" fill="var(--cold)"/>`;
        });
      });
      s+=`<text class="tk" x="350" y="${y0+dh+24}" text-anchor="middle">寬 W = ${W} mm（${nx} 測孔，Log-Tchebycheff 分佈）</text>`;
      s+=`<text class="tk" x="${x0-12}" y="200" text-anchor="end" transform="rotate(-90 ${x0-12} 200)">高 H = ${H} mm（每孔 ${ny} 點）</text>`;
    }else{
      const D=+$('ft-dia').value;
      out('ft-dia-o',D+' mm');
      area=Math.PI*Math.pow(D/2000,2);
      de=D;
      // Log-Linear 6-point (3 concentric equal-area rings) or 10-point (5 rings) per diameter
      const rings=D>=900?5:3;
      holes=2;perHole=rings*2;pts=holes*perHole;
      const R=Math.min(145,D/2*0.2);
      const cx=350,cy=200;
      s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`;
      s+=`<line x1="${cx-R-14}" x2="${cx+R}" y1="${cy}" y2="${cy}" stroke="var(--cold)" stroke-width="1" stroke-dasharray="3 3"/>`;
      s+=`<line x1="${cx}" x2="${cx}" y1="${cy-R-14}" y2="${cy+R}" stroke="var(--cold)" stroke-width="1" stroke-dasharray="3 3"/>`;
      s+=`<circle cx="${cx-R-14}" cy="${cy}" r="3.5" fill="var(--hot)"/><circle cx="${cx}" cy="${cy-R-14}" r="3.5" fill="var(--hot)"/>`;
      // Equal area radial fractions (Chebyshev/ASHRAE 111)
      const rads=rings===3?[0.258,0.707,0.913]:[0.2,0.548,0.707,0.837,0.949];
      rads.forEach(rf=>{
        s+=`<circle cx="${cx}" cy="${cy}" r="${R*rf}" fill="none" stroke="var(--mute)" stroke-width="0.8" stroke-dasharray="2 3"/>`;
        [-1,1].forEach(sgn=>{
          s+=`<circle cx="${cx+sgn*R*rf}" cy="${cy}" r="4.5" fill="var(--cold)"/>`;
          s+=`<circle cx="${cx}" cy="${cy+sgn*R*rf}" r="4.5" fill="var(--cold)"/>`;
        });
      });
      s+=`<text class="tk" x="350" y="${cy+R+26}" text-anchor="middle">直徑 D = ${D} mm（2 垂直測孔 × 每孔 ${perHole} 點 = ${pts} 點）</text>`;
    }
    svg.innerHTML=s;
    const Q=area*v*3600;
    $('ft-res-trav').innerHTML=`<div class="grp"><h4>Traverse 量測參數</h4>`+
      ro([['計算總風量 Q',f(Q,0),'m³/h'],['建議總測點數',pts+' 點',`(${holes} 孔 × ${perHole} 點)`]])+
      kv([['斷面積 A',f(area,3),'m²'],['當量直徑 D<sub>e</sub>',f(de,0),'mm'],['動壓 P<sub>v</sub>',f(pv,1),'Pa'],['上游直管建議 (7.5 D<sub>e</sub>)',f(7.5*de/1000,2),'m（經驗值）']])+`</div>`+
      `<div class="alert mid"><b>注意：</b>皮託管量測須垂直氣流方向並讀取靜壓孔與全壓孔差壓（P<sub>v</sub>）；若風速低於約 3 m/s（P<sub>v</sub> &lt; 5.4 Pa），標準皮託管精度下降，建議改用熱線式風速計或風罩（Flow Hood）。</div>`;
  }
  ['ft-w','ft-h','ft-dia','ft-v'].forEach(id=>$(id).addEventListener('input',runTrav));

  rsz.observe($('ft-svg-prop'));rsz.observe($('ft-svg-trav'));
  runProp();
}});
