/* 模組：定壓補水 · 膨脹 · 脫氣 */
HV.concept({id:'pressur_zpp',name:'零壓點 ZPP',home:'pressur',desc:'膨脹水箱接點是密閉系統唯一的壓力固定點，泵浦壓差由此分佈'});
HV.concept({id:'pressur_henry',name:'亨利定律與微氣泡脫氣',home:'pressur',desc:'氣體溶解度隨壓力上升、溫度下降而增加；高溫低壓處最易析出氣泡'});

HV.mod({id:'pressur',links:['pump','cdu','tcs'],concepts:['pressur_zpp','pressur_henry'],sys:'water',dom:['dc','cr'],order:85,
name:'定壓補水 · 膨脹 · 脫氣',short:'膨脹水箱 · 定壓',desc:'閉式系統壓力基準點、膨脹量、預充壓力與微氣泡脫氣',
html:`<div class="band">
<div class="intro">
<div><h2>膨脹水箱接在哪裡，那裡就是系統壓力的「零壓點」</h2>
<p>密閉水系統運轉時，泵浦只製造「壓差」，不決定系統的絕對壓力基準。膨脹水箱連接點稱為<b>零壓點（Zero Pressure Point, ZPP）</b>，無論泵浦啟停，該點壓力近似不變。接在泵浦吸入口可讓全系統保持正壓；若誤接在吐出口，泵浦壓差會向下扣除，導致系統高點與吸入口出現負壓、吸氣與氣蝕。</p></div>
<div class="key"><span><i style="background:var(--cold)"></i>靜壓基準</span><span><i style="background:var(--brand)"></i>運轉壓力線</span><span><i style="background:var(--hot)"></i>負壓 / 汽化警戒</span></div>
</div>

<div class="work">
<div class="chartbox">
  <div class="seg" style="margin-bottom:10px">
    <button type="button" class="on" id="pr-zpp-suc">水箱接於泵浦吸入口（標準）</button>
    <button type="button" id="pr-zpp-dis">水箱接於泵浦吐出口（錯誤示範）</button>
  </div>
  <div class="scroll"><svg id="c-pressur" class="chart" viewBox="0 0 700 420" role="img" aria-label="零壓點壓力分佈圖"></svg></div>
  <p class="hint">橫軸為系統迴路位置（泵浦吸入口 → 泵浦吐出口 → 主機/盤管 → 最高點 → 回水幹管），縱軸為表壓 kPa(g)。</p>
</div>
<div class="card">
  <label class="sl"><span class="r"><span>水箱至最高點高差 Hst</span><output id="pr-hso"></output></span><input type="range" id="pr-hs" min="5" max="60" step="1" value="20"></label>
  <label class="sl"><span class="r"><span>泵浦運轉揚程 Hp</span><output id="pr-hpo"></output></span><input type="range" id="pr-hp" min="10" max="50" step="1" value="30"></label>
  <label class="sl"><span class="r"><span>預充壓力 P0（相對靜水壓裕度）</span><output id="pr-mgo"></output></span><input type="range" id="pr-mg" min="10" max="100" step="5" value="35"></label>
  <div id="pr-zpp-res"></div>
</div>
</div>

<div class="sec">
<div class="work" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
<div class="card" style="background:var(--bg)">
  <h3 style="font-size:20px;margin-bottom:8px">密閉系統膨脹量與膨脹水箱計算器</h3>
  <p style="font-size:14.5px;margin:0 0 8px;color:var(--mute)">依水密度隨溫度變化計算體膨脹量，再依波義耳定律求囊式膨脹水箱最小總容積。</p>
  <div class="seg" style="margin-bottom:10px">
    <button type="button" class="on" id="pr-fl-w">純水</button>
    <button type="button" id="pr-fl-g">PG25（25% 丙二醇）</button>
  </div>
  <label class="sl"><span class="r"><span>系統總水容積 Vs</span><output id="pr-vso"></output></span><input type="range" id="pr-vs" min="5" max="200" step="5" value="40"></label>
  <label class="sl"><span class="r"><span>最低操作水溫 Tmin</span><output id="pr-tmino"></output></span><input type="range" id="pr-tmin" min="4" max="25" step="1" value="7"></label>
  <label class="sl"><span class="r"><span>最高可能水溫 Tmax（含停機回溫）</span><output id="pr-tmaxo"></output></span><input type="range" id="pr-tmax" min="25" max="65" step="1" value="35"></label>
  <label class="sl"><span class="r"><span>系統最高允許工作壓力 Pmax</span><output id="pr-pmaxo"></output></span><input type="range" id="pr-pmax" min="300" max="1000" step="20" value="600"></label>
  <div id="pr-exp-res"></div>
</div>
<div class="card" style="background:var(--bg)">
  <h3 style="font-size:20px;margin-bottom:8px">核心公式與設計準則</h3>
  <table><tbody>
  <tr><td>熱膨脹量 Ve</td><td>V<sub>e</sub> = V<sub>s</sub> × (ρ<sub>min</sub> / ρ<sub>max</sub> − 1)</td></tr>
  <tr><td>靜水壓 Pst</td><td>P<sub>st</sub> = ρ × g × H<sub>st</sub> / 1000 [kPa(g)]</td></tr>
  <tr><td>預充壓力 P0</td><td>P<sub>0</sub> = P<sub>st</sub> + 30~50 kPa（確保最高點正壓、防空氣滲入與高溫汽化）</td></tr>
  <tr><td>水箱總容積 Vt</td><td>V<sub>t</sub> = V<sub>e</sub> / [1 − (P<sub>0</sub> + P<sub>atm</sub>) / (P<sub>max</sub> + P<sub>atm</sub>)]（P<sub>atm</sub> = 101.3 kPa）</td></tr>
  <tr><td>安全閥設定</td><td>一般取安全閥設定壓力 P<sub>sv</sub> ≥ P<sub>max</sub> / 0.9，避免熱膨脹達最高工作壓力即跳閥排水</td></tr>
  <tr><td>亨利定律</td><td>氣體溶解度 ∝ 氣體分壓，且隨水溫升高而降低；微氣泡脫氣器應裝在「最高溫、最低壓」位置（如熱源出口或冰機前）</td></tr>
  </tbody></table>
  <p class="note">PG25 乙二醇／丙二醇水溶液體膨脹係數大於純水，本計算器 PG25 模式採用約 1.4 倍純水膨脹率近似估算 <span class="tag est">⚠ 推測</span>，正式設計須依 ASHRAE Handbook—Fundamentals 二元醇章節或流體廠商物性表計算。</p>
</div>
</div>
</div>
</div>`,
init(){
  let zppMode='suc'; // 'suc' or 'dis'
  let fluid='water'; // 'water' or 'pg25'

  const rhoWater=t=>1000-0.0178*Math.abs(t-4)**1.7;

  function drawZpp(){
    const hs=+$('pr-hs').value, hp=+$('pr-hp').value, mg=+$('pr-mg').value;
    out('pr-hso',hs+' m'); out('pr-hpo',hp+' m'); out('pr-mgo','+'+mg+' kPa');

    const pst=998*9.80665*hs/1000;
    const p0=pst+mg; // 預充/定壓點壓力 kPa(g)
    const dPp=998*9.80665*hp/1000; // 泵浦壓差 kPa

    // 迴路關鍵節點壓力（簡化為水箱位於低處、最高點位於迴路 55% 處，假設均勻壓降）
    // 節點：0:吸入口(0%), 1:吐出口(10%), 2:主機/盤管(35%), 3:系統最高點(55%), 4:回水幹管(85%), 5:吸入口(100%)
    const ptsX=[80,150,290,410,550,640];
    let pRun;
    if(zppMode==='suc'){
      // 吸入口 = p0；吐出口 = p0 + dPp；沿程線性下降回到 p0（且最高點扣去高程靜壓 pst）
      pRun=[
        p0,
        p0+dPp,
        p0+dPp*0.72-pst*0.3,
        p0+dPp*0.45-pst,
        p0+dPp*0.15-pst*0.2,
        p0
      ];
    }else{
      // 吐出口 = p0；吸入口 = p0 - dPp
      pRun=[
        p0-dPp,
        p0,
        p0-dPp*0.28-pst*0.3,
        p0-dPp*0.55-pst,
        p0-dPp*0.85-pst*0.2,
        p0-dPp
      ];
    }
    const pStatic=[p0, p0, p0-pst*0.3, p0-pst, p0-pst*0.2, p0];

    const pMin=Math.min(-150, ...pRun, ...pStatic);
    const pMax=Math.max(400, ...pRun, ...pStatic)+60;
    const yMin=Math.floor(pMin/100)*100, yMax=Math.ceil(pMax/100)*100;
    const PY=p=>360-(p-yMin)/(yMax-yMin)*310;

    let s='';
    for(let p=yMin;p<=yMax;p+=100){
      const y=PY(p);
      s+=`<line class="${p===0?'ax':'g2'}" x1="70" x2="650" y1="${y}" y2="${y}"/>`;
      s+=`<text class="tk" x="62" y="${y+4}" text-anchor="end">${p}</text>`;
    }
    if(yMin<0){
      s+=`<rect x="70" y="${PY(0)}" width="580" height="${PY(yMin)-PY(0)}" fill="rgba(220,60,60,0.08)"/>`;
      s+=`<text class="o-sm" x="642" y="${PY(0)+16}" text-anchor="end" fill="var(--hot)">負壓區（&lt; 0 kPa(g)，易吸氣與氣蝕）</text>`;
    }
    s+=`<path class="ax" d="M70 50V360H650"/>`;
    s+=`<text class="at" x="20" y="205" text-anchor="middle" transform="rotate(-90 20 205)">系統表壓 (kPa)</text>`;

    const labels=['泵吸入口','泵吐出口','冷源設備','系統最高點','回水幹管','泵吸入口'];
    ptsX.forEach((x,i)=>{
      s+=`<line class="g1" x1="${x}" x2="${x}" y1="50" y2="360"/>`;
      s+=`<text class="tk" x="${x}" y="382" text-anchor="middle">${labels[i]}</text>`;
    });

    // 靜壓線
    s+=`<path d="${pth(ptsX.map((x,i)=>[x,PY(pStatic[i])]))}" fill="none" stroke="var(--cold)" stroke-width="2" stroke-dasharray="5 4"/>`;
    // 運轉線
    s+=`<path d="${pth(ptsX.map((x,i)=>[x,PY(pRun[i])]))}" fill="none" stroke="var(--brand)" stroke-width="3.2"/>`;
    ptsX.forEach((x,i)=>{
      const p=pRun[i], neg=p<0;
      s+=`<circle cx="${x}" cy="${PY(p)}" r="5.5" fill="${neg?'var(--hot)':'var(--brand)'}" stroke="#fff" stroke-width="1.5"/>`;
      s+=`<text class="o-sm" x="${x}" y="${PY(p)-10}" text-anchor="middle" fill="${neg?'var(--hot)':'var(--ink)'}">${f(p,0)}</text>`;
    });

    $('c-pressur').innerHTML=s;

    const minP=Math.min(...pRun), topP=pRun[3], sucP=pRun[0];
    $('pr-zpp-res').innerHTML=
      '<div class="grp"><h4>壓力檢核結果</h4>'+
      ro([['水箱定壓 P0',f(p0,1),'kPa(g)'],['最高點運轉壓力',f(topP,1),'kPa(g)']])+
      kv([['靜水壓 Pst',f(pst,1),'kPa'],['泵浦壓差 ΔPp',f(dPp,1),'kPa'],['泵吸入口壓力',f(sucP,1),'kPa(g)']])+
      '</div>'+
      (minP<0
        ? `<div class="alert bad"><b>出現負壓（${f(minP,1)} kPa(g)）：</b>水箱接在吐出口時，泵浦壓差向下扣除，造成${sucP<0?'泵浦吸入口氣蝕':''}${topP<0?'、系統最高點負壓吸氣':''}。應改接於泵浦吸入口！</div>`
        : topP<20
          ? `<div class="alert mid"><b>最高點正壓偏低（${f(topP,1)} kPa(g)）：</b>建議維持 ≥ 30 kPa(g) 以防微小負壓波動吸氣。</div>`
          : `<div class="alert ok"><b>全系統維持正壓：</b>最低壓力點為 ${f(minP,1)} kPa(g)，無吸氣與高點汽化風險。</div>`);
  }

  function calcExp(){
    const vs=+$('pr-vs').value;
    let tmin=+$('pr-tmin').value, tmax=+$('pr-tmax').value;
    if(tmax<=tmin){tmax=tmin+5;$('pr-tmax').value=tmax;}
    const pmax=+$('pr-pmax').value;
    const hs=+$('pr-hs').value, mg=+$('pr-mg').value;

    out('pr-vso',vs+' m³ ('+(vs*1000).toLocaleString()+' L)');
    out('pr-tmino',tmin+' °C');
    out('pr-tmaxo',tmax+' °C');
    out('pr-pmaxo',pmax+' kPa(g)');

    const pst=998*9.80665*hs/1000;
    const p0=pst+mg;
    const rMin=rhoWater(tmin), rMax=rhoWater(tmax);
    const factor=fluid==='pg25'?1.4:1.0;
    const ve=vs*1000*(rMin/rMax-1)*factor;
    const patm=101.325;
    const acc=1-(p0+patm)/(pmax+patm);
    const vt=acc>0.02?ve/acc:Infinity;

    $('pr-exp-res').innerHTML=
      '<div class="grp"><h4>膨脹水箱選型結果</h4>'+
      ro([['水體膨脹量 Ve',f(ve,1),'L'],['所需總容積 Vt',Number.isFinite(vt)?f(vt,0):'無解','L']])+
      kv([['預充壓力 P0',f(p0,1),'kPa(g)'],['最高工作壓力 Pmax',f(pmax,0),'kPa(g)'],['水箱接收係數',acc>0?f(acc*100,1):'0','%'],['流體模式',fluid==='pg25'?'PG25（≈1.4×純水）':'純水','']])+
      '</div>'+
      (acc<=0.05
        ? `<div class="alert bad"><b>工作壓差過小：</b>P0（${f(p0,0)} kPa）過於接近 Pmax（${pmax} kPa），接收係數極低，水箱體積會不合理暴增，請提高設備耐壓等級或改用幫浦定壓機組。</div>`
        : `<div class="alert ok"><b>選型建議：</b>選用額定總容積 ≥ ${Math.ceil(vt/50)*50} L 的囊式膨脹水箱（依標準規格進位），氣囊預充氮氣至 ${f(p0,0)} kPa(g)（冷態未注水前）。</div>`);
  }

  $('pr-zpp-suc').addEventListener('click',()=>{zppMode='suc';$('pr-zpp-suc').classList.add('on');$('pr-zpp-dis').classList.remove('on');drawZpp();});
  $('pr-zpp-dis').addEventListener('click',()=>{zppMode='dis';$('pr-zpp-dis').classList.add('on');$('pr-zpp-suc').classList.remove('on');drawZpp();});
  $('pr-fl-w').addEventListener('click',()=>{fluid='water';$('pr-fl-w').classList.add('on');$('pr-fl-g').classList.remove('on');calcExp();});
  $('pr-fl-g').addEventListener('click',()=>{fluid='pg25';$('pr-fl-g').classList.add('on');$('pr-fl-w').classList.remove('on');calcExp();});

  ['pr-hs','pr-hp','pr-mg'].forEach(id=>$(id).addEventListener('input',()=>{drawZpp();calcExp();}));
  ['pr-vs','pr-tmin','pr-tmax','pr-pmax'].forEach(id=>$(id).addEventListener('input',calcExp));

  rsz.observe($('c-pressur'));
  drawZpp();
  calcExp();
}});
