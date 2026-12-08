/* 模組：管材 · 閥件 · 保溫 */
HV.concept({id:'piping_darcy',name:'Darcy-Weisbach 沿程壓降',home:'piping',desc:'ΔP/L = f·(ρv²)/(2D)；適用水與乙二醇溶液，比摩阻一般控制 100–400 Pa/m'});
HV.concept({id:'piping_condens',name:'表面防結露準則',home:'piping',desc:'保溫外表面溫度必須高於環境空氣露點溫度，否則水氣凝結導致滴水與腐蝕'});

HV.mod({id:'piping',links:['pump','tcs','pcw'],concepts:['piping_darcy','piping_condens'],sys:'mep',dom:['dc','cr'],order:10,
name:'管路 · 閥件 · 保溫',short:'管路閥件保溫',desc:'管材選用、Darcy-Weisbach 比摩阻、Common Pipe、平衡閥與能量閥、防結露保溫',
paneLabels:{learn:'水力原理',design:'設計選型',review:'送審審查',build:'施工安裝',test:'試壓與測試',ops:'維運故障'},
html:`<div class="band">
<div class="intro">
<div><h2>管徑決定流速與壓降；保溫決定是否結露</h2>
<p>管路水力計算預設採用 <b>Darcy-Weisbach</b> 與 Swamee-Jain 摩擦係數，同時適用純水與乙二醇溶液（Hazen-Williams 僅適用常溫純水，不可用於乙二醇）。設計目標通常將比摩阻控制在 <b>100–400 Pa/m</b> 之間，避免管徑過大佔空間或流速過高造成沖蝕與高泵耗。</p></div>
<div class="key"><span><i style="background:var(--brand)"></i>建議區間 100–400 Pa/m</span><span><i style="background:var(--hot)"></i>過高 (&gt;400 Pa/m)</span><span><i style="background:var(--cold)"></i>偏低 (&lt;100 Pa/m)</span></div>
</div>

<div class="work">
<div class="chartbox">
  <div class="seg" style="margin-bottom:10px">
    <button type="button" class="on" id="pp-fl-w10">純水 10 °C</button>
    <button type="button" id="pp-fl-w25">純水 25 °C</button>
    <button type="button" id="pp-fl-pg25">PG25 25 °C</button>
  </div>
  <div class="scroll"><svg id="c-piping" class="chart" viewBox="0 0 700 380" role="img" aria-label="相鄰管徑比摩阻對比圖"></svg></div>
  <p class="hint">顯示選定公稱管徑（碳鋼 Sch 40）及前後兩號管徑的比摩阻 Pa/m 與流速 m/s 對比。綠色區帶為 ASHRAE 常見 100–400 Pa/m 建議區間。</p>
</div>
<div class="card">
  <label class="sl"><span class="r"><span>管內流量 Q</span><output id="pp-qo"></output></span><input type="range" id="pp-q" min="10" max="800" step="5" value="120"></label>
  <label class="sl"><span class="r"><span>公稱管徑 DN（Sch 40 碳鋼）</span><output id="pp-dno"></output></span><input type="range" id="pp-dn" min="0" max="8" step="1" value="3"></label>
  <label class="sl"><span class="r"><span>管內壁粗糙度 ε</span><output id="pp-eo"></output></span><input type="range" id="pp-e" min="0.015" max="0.15" step="0.005" value="0.045"></label>
  <div id="pp-res"></div>
</div>
</div>

<div class="sec">
<div class="work" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
<div class="card" style="background:var(--bg)">
  <h3 style="font-size:20px;margin-bottom:8px">防結露最小保溫厚度估算器</h3>
  <p style="font-size:14.5px;margin:0 0 8px;color:var(--mute)">依圓管穩態熱傳平衡，使保溫層外表面溫度 T<sub>s</sub> ≥ 環境露點 T<sub>dp</sub> + 1.0 °C 安全裕度。</p>
  <label class="sl"><span class="r"><span>管內冰水溫度 Ti</span><output id="pp-tio"></output></span><input type="range" id="pp-ti" min="4" max="20" step="1" value="7"></label>
  <label class="sl"><span class="r"><span>環境乾球溫度 Ta</span><output id="pp-tao"></output></span><input type="range" id="pp-ta" min="20" max="38" step="1" value="28"></label>
  <label class="sl"><span class="r"><span>環境相對濕度 RH</span><output id="pp-rho"></output></span><input type="range" id="pp-rh" min="50" max="90" step="1" value="75"></label>
  <label class="sl"><span class="r"><span>保溫材導熱係數 k（橡塑約 0.036）</span><output id="pp-ko"></output></span><input type="range" id="pp-k" min="0.028" max="0.048" step="0.002" value="0.036"></label>
  <div class="say" id="pp-ins-res"></div>
</div>
<div class="card" style="background:var(--bg)">
  <h3 style="font-size:20px;margin-bottom:8px">核心公式</h3>
  <table><tbody>
  <tr><td>Darcy-Weisbach</td><td>ΔP/L = f × (ρ × v²) / (2 × D) [Pa/m]</td></tr>
  <tr><td>Swamee-Jain</td><td>f = 0.25 / [log<sub>10</sub>(ε/(3.7D) + 5.74/Re<sup>0.9</sup>)]²</td></tr>
  <tr><td>閥門權度 Authority</td><td>N = ΔP<sub>valve,open</sub> / (ΔP<sub>valve,open</sub> + ΔP<sub>branch</sub>)，建議 ≥ 0.3–0.5 以確保線性調節</td></tr>
  <tr><td>流量係數 Cv / Kv</td><td>Cv = Q<sub>gpm</sub> / √(ΔP<sub>psi</sub> / SG)；Kv = Q<sub>m³/h</sub> / √(ΔP<sub>bar</sub> / SG)（Cv ≈ 1.156 × Kv）</td></tr>
  <tr><td>Common Pipe 平衡</td><td>Q<sub>common</sub> = Q<sub>一次</sub> − Q<sub>二次</sub>（為負值代表二次流量大於一次，回水逆流混入供水）</td></tr>
  <tr><td>能量閥熱功率</td><td>P<sub>th</sub> [kW] = 1.163 × V [m³/h] × (T<sub>r</sub> − T<sub>s</sub>)（純水），兼做 ΔT 下限管理</td></tr>
  <tr><td>圓管防結露條件</td><td>(T<sub>s</sub> − T<sub>i</sub>) / (T<sub>a</sub> − T<sub>s</sub>) = h<sub>o</sub> · r<sub>o</sub> · ln(r<sub>o</sub>/r<sub>i</sub>) / k（假設管壁熱阻可忽略）</td></tr>
  <tr><td>表面熱傳係數 ho</td><td>室內無風/微風常見取 8–10 W/(m²·K) <span class="tag">經驗值</span>；高風速或潮濕機房需另行核算</td></tr>
  </tbody></table>
  <p class="note">本估算器使用目前選定之公稱管徑外徑計算圓管熱傳曲率效應（小管徑因曲率散熱面積放大，所需厚度略小於平板；大管徑趨近平板）。計算結果已含 1 °C 露點安全餘度。</p>
</div>
</div>
</div>
</div>`,
init(){
  // Sch 40 碳鋼管規格表：[DN, 外徑 mm, 內徑 mm]
  const PIPES=[
    [50, 60.3, 52.5],
    [65, 73.0, 62.7],
    [80, 88.9, 77.9],
    [100, 114.3, 102.3],
    [150, 168.3, 154.1],
    [200, 219.1, 202.7],
    [250, 273.0, 254.5],
    [300, 323.9, 303.2],
    [400, 406.4, 381.0]
  ];
  const FLUIDS={
    w10:{name:'純水 10°C', rho:999.7, mu:0.001307},
    w25:{name:'純水 25°C', rho:997.0, mu:0.000890},
    pg25:{name:'PG25 25°C', rho:1019.0, mu:0.00193} // ⚠ 推測：與 tcs 章同一張 ASHRAE 丙二醇 25% 估讀表（25 °C 內插）
  };
  let fl='w10';

  function calcPipe(idx, q_m3h, eps_mm){
    const [dn, od_mm, id_mm]=PIPES[idx];
    const D=id_mm/1000, eps=eps_mm/1000, Q=q_m3h/3600;
    const {rho, mu}=FLUIDS[fl];
    const A=Math.PI*D*D/4;
    const v=Q/A;
    const Re=rho*v*D/mu;
    let ff=0;
    if(Re<2300){ff=64/Math.max(Re,1);}
    else{ff=0.25/Math.pow(Math.log10(eps/(3.7*D)+5.74/Math.pow(Re,0.9)),2);}
    const dPL=ff*(rho*v*v)/(2*D);
    return {dn, od_mm, id_mm, v, Re, ff, dPL};
  }

  function runHyd(){
    const q=+$('pp-q').value, idx=+$('pp-dn').value, eps=+$('pp-e').value;
    const cur=calcPipe(idx, q, eps);
    out('pp-qo',q+' m³/h');
    out('pp-dno','DN'+cur.dn+'（ID '+cur.id_mm+' mm）');
    out('pp-eo',eps.toFixed(3)+' mm');

    // 取相鄰 5 號管徑對比
    const start=Math.max(0, Math.min(PIPES.length-5, idx-2));
    const items=[];
    for(let i=start;i<start+5;i++)items.push({...calcPipe(i,q,eps), isCur:i===idx});

    const maxDP=Math.max(500, ...items.map(x=>x.dPL))*1.1;
    const PX=dp=>120+Math.min(dp,maxDP)/maxDP*520;
    let s='';
    // 100-400 Pa/m 建議帶
    const x100=PX(100), x400=PX(Math.min(400,maxDP));
    s+=`<rect x="${x100}" y="40" width="${Math.max(0,x400-x100)}" height="280" fill="rgba(47,158,143,0.12)"/>`;
    s+=`<line x1="${x100}" x2="${x100}" y1="40" y2="320" stroke="var(--brand)" stroke-dasharray="4 3"/>`;
    if(maxDP>=400)s+=`<line x1="${PX(400)}" x2="${PX(400)}" y1="40" y2="320" stroke="var(--hot)" stroke-dasharray="4 3"/>`;
    s+=`<text class="o-sm" x="${(x100+x400)/2}" y="28" text-anchor="middle" fill="var(--brand)">建議比摩阻 100–400 Pa/m</text>`;

    items.forEach((it,k)=>{
      const y=62+k*54;
      const bw=Math.max(2, PX(it.dPL)-120);
      const col=it.dPL>400?'var(--hot)':it.dPL<100?'var(--cold)':'var(--brand)';
      s+=`<text class="tk" x="110" y="${y+16}" text-anchor="end" style="font-weight:${it.isCur?700:400}">DN${it.dn}${it.isCur?' ★':''}</text>`;
      s+=`<rect x="120" y="${y}" width="${bw}" height="24" rx="4" fill="${col}" opacity="${it.isCur?1:0.55}"/>`;
      s+=`<text class="o-sm" x="${126+bw}" y="${y+16}">${f(it.dPL,0)} Pa/m · ${f(it.v,2)} m/s</text>`;
    });
    s+=`<path class="ax" d="M120 40V320H650"/>`;
    s+=`<text class="at" x="385" y="356" text-anchor="middle">比摩阻 ΔP/L (Pa/m)</text>`;
    $('c-piping').innerHTML=s;

    const status=cur.dPL>400?['bad','<b>比摩阻過高（> 400 Pa/m）：</b>泵耗大且流速偏高，建議放大一號管徑。']:cur.dPL<100?['mid','<b>比摩阻偏低（< 100 Pa/m）：</b>管材與閥件投資較高，且低流速不利管內排氣。']:['ok','<b>水力設計適中：</b>落於 100–400 Pa/m 經濟區間。'];
    $('pp-res').innerHTML=
      '<div class="grp"><h4>DN'+cur.dn+' 水力結果</h4>'+
      ro([['管內流速 v',f(cur.v,2),'m/s'],['比摩阻 ΔP/L',f(cur.dPL,1),'Pa/m']])+
      kv([['雷諾數 Re',Math.round(cur.Re).toLocaleString(),''],['摩擦係數 f',f(cur.ff,4),''],['流體',FLUIDS[fl].name,'']])+
      '</div>'+
      `<div class="alert ${status[0]}">${status[1]}</div>`;

    runIns();
  }

  function runIns(){
    const ti=+$('pp-ti').value, ta=+$('pp-ta').value, rh=+$('pp-rh').value, k=+$('pp-k').value;
    const idx=+$('pp-dn').value;
    const [dn, od_mm]=PIPES[idx];
    out('pp-tio',ti+' °C'); out('pp-tao',ta+' °C'); out('pp-rho',rh+' %'); out('pp-ko',k.toFixed(3)+' W/m·K');

    const dp=stRH(ta, rh).dp;
    const tsTarget=dp+1.0; // 安全裕度 1 K
    const ri=od_mm/2000;
    const ho=9.0; // 室內靜止/微風空氣經驗值 W/(m2.K)

    let thick_mm=0;
    if(ti<tsTarget && ta>tsTarget){
      const rhs=(tsTarget-ti)/(ta-tsTarget);
      // 二分法求解 r_o
      let lo=ri, hi=ri+0.3;
      for(let i=0;i<50;i++){
        const m=(lo+hi)/2;
        const val=ho*m*Math.log(m/ri)/k;
        if(val<rhs)lo=m; else hi=m;
      }
      thick_mm=((lo+hi)/2-ri)*1000;
    }
    const stdSizes=[13,19,25,32,40,50,65,75];
    const rec=thick_mm<=0?0:(stdSizes.find(s=>s>=thick_mm)||Math.ceil(thick_mm/5)*5);

    $('pp-ins-res').innerHTML=
      `環境露點 T<sub>dp</sub> = <b>${f(dp,1)} °C</b>（目標表面溫度 ≥ ${f(tsTarget,1)} °C）<br>`+
      (ti>=tsTarget
        ? `<span style="color:var(--brand);font-weight:700">管內水溫高於目標表面溫度，理論上無結露風險。</span>`
        : `DN${dn}（外徑 ${od_mm} mm）最小計算厚度 = <b style="font-size:20px;color:var(--brand)">${f(thick_mm,1)} mm</b> → 建議商用規格 <b style="font-size:20px;color:var(--ink)">${rec} mm</b>`)+
      `<p class="note" style="margin:6px 0 0">註：假設表面綜合熱傳係數 h<sub>o</sub> = 9.0 W/(m²·K) <span class="tag">經驗值</span>。非空調機房或高濕度半戶外區域，RH 應取 85–90% 檢核。</p>`;
  }

  $('pp-fl-w10').addEventListener('click',()=>{fl='w10';$('pp-fl-w10').classList.add('on');$('pp-fl-w25').classList.remove('on');$('pp-fl-pg25').classList.remove('on');runHyd();});
  $('pp-fl-w25').addEventListener('click',()=>{fl='w25';$('pp-fl-w25').classList.add('on');$('pp-fl-w10').classList.remove('on');$('pp-fl-pg25').classList.remove('on');runHyd();});
  $('pp-fl-pg25').addEventListener('click',()=>{fl='pg25';$('pp-fl-pg25').classList.add('on');$('pp-fl-w10').classList.remove('on');$('pp-fl-w25').classList.remove('on');runHyd();});

  ['pp-q','pp-dn','pp-e'].forEach(id=>$(id).addEventListener('input',runHyd));
  ['pp-ti','pp-ta','pp-rh','pp-k'].forEach(id=>$(id).addEventListener('input',runIns));

  rsz.observe($('c-piping'));
  runHyd();
}});
