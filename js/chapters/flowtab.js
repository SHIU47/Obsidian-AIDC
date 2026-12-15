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

<div class="keys" style="margin-top:18px">
  <div><b>先對比例，最後才調總量</b>找出流量比例最低的支管（Index），其他支管節流到同樣的比例，最後一次調高風機或泵浦轉速，全部一起到 100%。</div>
  <div><b>最不利支管保持全開</b>Index 支管的閥門不動、保持 100% 全開，這樣系統總阻力最低，風機和泵浦的耗電也最低。</div>
  <div><b>數據要能被查核</b>報告要有逐點原始讀值、儀器校正序號和最終閥位；業主見證抽測，對不上就退件。</div>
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
<div class="sec">
<h3>算一次給你看：比例法怎麼調</h3>
<p class="lead">用上方比例法計算的預設值，四條支管設計總流量 4,000。</p>
<div class="doc">
<ol class="flow">
<li><b>初測</b>A 118%、B 76%、C 105%、D 92%。總流量 3,968，幾乎等於設計的 4,000，看起來沒問題，但其實是近端搶走、遠端不夠。</li>
<li><b>找 Index</b>比例最低的是支管 B（76%），它就是最不利支管。B 的閥門保持全開，不要動。</li>
<li><b>對齊比例</b>把 A、C、D 節流到和 B 一樣的 76%，也就是 A 760、C 912、D 760。這時四條支管比例相同，總流量是 3,040（76%）。</li>
<li><b>調總量</b>因為比例都一樣，只要把轉速放大 100 ÷ 76 ＝ 1.32 倍：VFD 從 42.0 Hz 調到 <b>55.3 Hz</b>，四條支管就一起到 100%。</li>
<li><b>耗電</b>依相似定律，功率跟轉速三次方成正比，1.32³ ≈ <b>2.28 倍</b>（和對齊比例後、42 Hz 時相比）。</li>
</ol>
<div class="call warn"><b>現場比計算多一步</b>節流 A、C、D 時，系統壓力會上升，B 的流量也會跟著變大一點。所以現場是讓每條支管對齊「和 Index 相同的比例」，每調一支就回頭量一次 Index，不是死守 76% 這個數字。如果算出來的頻率超過 60 Hz，代表風機或泵浦本身不夠，要回頭查阻力或設計，不能硬拉。</div>
</div>
</div>

<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>圖面要預留平衡閥、直管段和測孔；關鍵末端用 ±5%；風機出口留 2.5–3 De 直管段；變流量控制閥全開壓降占迴路 30–50%</td><td><a href="#flowtab/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>確認 TAB 機構獨立（NEBB / AABC）；儀器要適用且在 12 個月校正效期內；表格要有逐點讀值欄位；PG25 要修正物性</td><td><a href="#flowtab/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>先試壓、沖洗、拆洗 Y 型過濾器再保溫；所有風門和閥門鎖在 100% 全開；Pre-TAB 停檢點沒過不開測</td><td><a href="#flowtab/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>Index 全開，其他支管對齊比例後再調 VFD；做密度和 PG25 修正；業主見證抽測 10–25% 末端並鎖 Memory Stop</td><td><a href="#flowtab/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>TAB 數據封存成運轉基準；搶水搶風先查閥位、濾網、氣鎖和盲板；不要拉高總壓掩蓋單區不足</td><td><a href="#flowtab/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>總流量量起來剛好是設計值，是不是就不用平衡了？</p><div>不是。總量對但分配可能不對，像這次總流量 99%，但 A 多了 18%、B 少了 24%。要看每一條支管的比例。</div></div>
<div class="recall"><p>Index 支管的流量不夠，可以把它的閥門再開大一點嗎？</p><div>它本來就是全開，開不了更大。正確做法是把其他支管節流到同樣比例，再一起調高總轉速。</div></div>
<div class="recall"><p>有一區風量不夠，直接把風機頻率拉高可以嗎？</p><div>不行。先查那一區有沒有濾網堵、閥位被動過或盲板沒裝。盲目拉高頻率，正常的支管會一起過流，白白多耗電。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>比例法：先對齊比例，最後才調總量。</li>
<li>最不利支管保持全開，系統耗電最低。</li>
<li>總量對不代表分配對，要看每條支管。</li>
<li>報告要有逐點原始讀值，業主要見證抽測。</li>
<li>TAB 數據就是之後維運的健康基準。</li>
</ol>
</section>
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
