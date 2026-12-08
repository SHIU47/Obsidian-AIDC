/* 模組：無塵室驗證 ISO 14644 */
HV.concept({id:'flowcert_nl',name:'最小採樣點數 N_L',home:'flowcert',desc:'ISO 14644-1:2015 依面積查表決定採樣點數，面積 > 1,000 m² 才用公式計算'});
HV.concept({id:'flowcert_states',name:'無塵室三態',home:'flowcert',desc:'As-Built 空態、At-Rest 靜態、Operational 動態，驗證條件與責任歸屬不同'});

HV.mod({id:'flowcert',links:['ffu','pressure','flowcx'],concepts:['flowcert_nl','flowcert_states'],sys:'flow',dom:['cr'],order:50,name:'無塵室驗證 ISO 14644',short:'無塵室驗證',desc:'ISO 14644-1 潔淨度等級、採樣點數計算、三態切換與 ISO 14644-3 測試方法',
paneLabels:{learn:'驗證架構',design:'驗收基準與三態',review:'驗證計畫審查',build:'預測與條件確認',test:'六項核心實測',ops:'週期監測與異常'},
html:`<div class="band">
<div class="intro">
<div><h2>無塵室驗證：ISO 14644-1 分級與 ISO 14644-3 測試</h2>
<p>無塵室完工後必須依 <b>ISO 14644-1</b> 驗證微粒濃度等級，並依 <b>ISO 14644-3</b> 執行風速、濾網洩漏、壓差與恢復時間等性能測試。選擇潔淨度等級、輸入室面積與切換佔用狀態（三態），查看上限標準、最小採樣點數與驗證重點。</p></div>
<div class="key">C<sub>N</sub> = 10<sup>N</sup> × (0.1 / D)<sup>2.08</sup></div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="fc-svg" class="chart" viewBox="0 0 680 410" role="img" aria-label="ISO 14644 微粒濃度上限對數圖"></svg></div>
<p class="hint">圖示為 ISO 3–8 各粒徑之最大允許微粒濃度上限（對數座標，particles/m³）。實線標示目前選定的 ISO 等級；ISO 7 與 ISO 8 在表列規範中僅定義 ≥0.5 μm 以上粒徑，ISO 3–5 則不對 ≥5.0 μm 訂定常規上限。</p>
</div>
<div class="card">
<div class="grp"><h4>ISO 14644-1 參數設定</h4>
<label class="sl"><span class="r"><span>潔淨度等級（ISO Class）</span><output id="fc-o1"></output></span><input type="range" id="fc-cls" min="3" max="8" step="1" value="6"></label>
<label class="sl"><span class="r"><span>無塵室面積 A</span><output id="fc-o2"></output></span><input type="range" id="fc-area" min="2" max="1500" step="2" value="120"></label>
<div class="tg" style="margin:6px 0 0">
<button class="chip on" data-fc-ver="2015">2015 現行版（查表法）</button><button class="chip" data-fc-ver="1999">1999 舊版對照（√A）</button>
</div>
</div>
<div class="grp"><h4>無塵室佔用狀態（三態）</h4>
<div class="tg" id="fc-states">
<button class="chip on" data-fc-st="asbuilt">As-Built（空態）</button><button class="chip" data-fc-st="atrest">At-Rest（靜態）</button><button class="chip" data-fc-st="operational">Operational（動態）</button>
</div>
<div id="fc-st-desc" style="margin-top:8px"></div>
</div>
<div class="grp"><h4>計算結果與採樣要求</h4><div id="fc-ro"></div></div>
</div>
</div>

<div class="sec">
<h3>ISO 14644-1:2015 微粒濃度上限表（particles/m³）</h3>
<p class="lead">依 ISO 14644-1:2015 Table 1，各等級僅對表列「有數值」之粒徑進行分級判定；空白處代表該粒徑不適用或濃度過高/過低而不列為常規分級依據。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>等級</th><th class="n">≥ 0.1 μm</th><th class="n">≥ 0.2 μm</th><th class="n">≥ 0.3 μm</th><th class="n">≥ 0.5 μm</th><th class="n">≥ 1.0 μm</th><th class="n">≥ 5.0 μm</th></tr></thead>
<tbody>
<tr><td><b>ISO 3</b></td><td class="n">1,000</td><td class="n">237</td><td class="n">102</td><td class="n">35</td><td class="n">8</td><td class="n">—</td></tr>
<tr><td><b>ISO 4</b></td><td class="n">10,000</td><td class="n">2,370</td><td class="n">1,020</td><td class="n">352</td><td class="n">83</td><td class="n">—</td></tr>
<tr><td><b>ISO 5</b></td><td class="n">100,000</td><td class="n">23,700</td><td class="n">10,200</td><td class="n">3,520</td><td class="n">832</td><td class="n">—（註）</td></tr>
<tr><td><b>ISO 6</b></td><td class="n">1,000,000</td><td class="n">237,000</td><td class="n">102,000</td><td class="n">35,200</td><td class="n">8,320</td><td class="n">293</td></tr>
<tr><td><b>ISO 7</b></td><td class="n">—</td><td class="n">—</td><td class="n">—</td><td class="n">352,000</td><td class="n">83,200</td><td class="n">2,930</td></tr>
<tr><td><b>ISO 8</b></td><td class="n">—</td><td class="n">—</td><td class="n">—</td><td class="n">3,520,000</td><td class="n">832,000</td><td class="n">29,300</td></tr>
</tbody></table></div>
<p class="note">註：ISO 5 於 ≥5.0 μm 雖不列常規限值，若有大微粒管控需求可另行指定巨微粒描述符（M descriptor）。</p>
</div>

<div class="sec">
<h3>採樣點數與單點最小採樣體積</h3>
<div class="grid3">
<div class="lc" style="--c:var(--ok)"><h4>2015 版查表法（取代 √A）</h4>
<div class="eq">A ≤ 1,000 m²：依 Table A.1 查表<br>A &gt; 1,000 m²：N<sub>L</sub> = ⌈27 × (A / 1,000)⌉</div>
<p style="margin-top:8px">1999 舊版使用 N<sub>L</sub> = ⌈√A⌉，2015 版改為以 95% 信賴區間統計推導之查表法，在 100–1,000 m² 區間點數明顯多於舊版，並取消了舊版繁複的 UCL（95% 上信賴限）計算，改為<b>每一採樣點皆須合格</b>。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>單點最小採樣體積 V<sub>s</sub></h4>
<div class="eq">V<sub>s</sub> = (20 / C<sub>n,m</sub>) × 1,000 [L]</div>
<p style="margin-top:8px">C<sub>n,m</sub> 為目標等級最大考慮粒徑之允許濃度上限（particles/m³）。標準規定單點採樣體積 <b>V<sub>s</sub> 不得少於 2 L</b>，且採樣時間<b>不得少於 1 分鐘</b>。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>ISO 14644-3 核心測試項目</h4>
<div class="eq">氣流 · 壓差 · 濾網洩漏 · 流向 · 恢復時間</div>
<p style="margin-top:8px">微粒計數只驗結果；<b>ISO 14644-3</b> 則驗證維持潔淨度的物理機制，包含 HEPA/ULPA 安裝洩漏掃描（≤0.01% 穿透率常見門檻）、風速與換氣次數、壓差梯度及 100:1 恢復時間。</p></div>
</div>
</div>
</div>`,
init(){
  const LIMITS={
    3:{'0.1':1000,'0.2':237,'0.3':102,'0.5':35,'1.0':8,'5.0':null},
    4:{'0.1':10000,'0.2':2370,'0.3':1020,'0.5':352,'1.0':83,'5.0':null},
    5:{'0.1':100000,'0.2':23700,'0.3':10200,'0.5':3520,'1.0':832,'5.0':null},
    6:{'0.1':1000000,'0.2':237000,'0.3':102000,'0.5':35200,'1.0':8320,'5.0':293},
    7:{'0.1':null,'0.2':null,'0.3':null,'0.5':352000,'1.0':83200,'5.0':2930},
    8:{'0.1':null,'0.2':null,'0.3':null,'0.5':3520000,'1.0':832000,'5.0':29300}
  };
  const TABLE_A1=[
    [2,1],[4,2],[6,3],[8,4],[10,5],[24,6],[28,7],[32,8],[36,9],
    [52,10],[56,11],[64,12],[68,13],[72,14],[76,15],[104,16],[108,17],
    [116,18],[148,19],[156,20],[192,21],[232,22],[276,23],[352,24],
    [436,25],[636,26],[1000,27]
  ];
  const STATES={
    asbuilt:{cls:'ok',title:'As-Built（空態）',desc:'無塵室空調與建築本體完工並運轉，但<b>無任何製程設備、材料及人員</b>。主要用來驗證機電承包商（MEP）之風量、壓差、HEPA 洩漏與基礎潔淨度達標。'},
    atrest:{cls:'mid',title:'At-Rest（靜態）',desc:'製程機台已安裝就位並按合約條件運轉（如局部排氣開啟），但<b>無人員在場操作</b>。通常為業主方與廠務系統交機驗收最關鍵的狀態。'},
    operational:{cls:'warn',title:'Operational（動態）',desc:'所有設施、製程機台依設計條件運轉，且<b>規定人數之人員著無塵服依程序作業</b>。微粒負荷最高，用於確認實際生產環境合規。'}
  };
  let ver='2015',st='asbuilt';
  function getNL(area,v){
    if(v==='1999')return Math.max(1,Math.ceil(Math.sqrt(area)));
    if(area>1000)return Math.ceil(27*(area/1000));
    for(const [maxA,n] of TABLE_A1)if(area<=maxA)return n;
    return 27;
  }
  function drawChart(cls){
    const sizes=['0.1','0.2','0.3','0.5','1.0','5.0'];
    const X0=75,X1=640,Y0=30,Y1=345;
    const xPos=i=>X0+i/(sizes.length-1)*(X1-X0);
    const yPos=val=>Y1-(Math.log10(val)-0.5)/6.2*(Y1-Y0);
    let s=`<path class="ax" d="M${X0} ${Y0}V${Y1}H${X1}"/>`;
    for(let p=1;p<=6;p++){
      const y=yPos(Math.pow(10,p));
      s+=`<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" stroke="var(--grid2)"/><text x="${X0-8}" y="${y+4}" text-anchor="end" font-size="11.5" fill="var(--mute)">10^${p}</text>`;
    }
    sizes.forEach((sz,i)=>{
      const x=xPos(i);
      s+=`<line x1="${x}" x2="${x}" y1="${Y0}" y2="${Y1}" stroke="var(--grid2)" stroke-dasharray="3 3"/><text x="${x}" y="${Y1+18}" text-anchor="middle" font-size="12" fill="var(--ink)">≥${sz} μm</text>`;
    });
    s+=`<text class="at" x="${(X0+X1)/2}" y="390" text-anchor="middle">量測粒徑 (μm)</text><text class="at" x="22" y="${(Y0+Y1)/2}" text-anchor="middle" transform="rotate(-90 22 ${(Y0+Y1)/2})">最大允許濃度 (particles/m³)</text>`;
    for(let c=3;c<=8;c++){
      const pts=[];
      sizes.forEach((sz,i)=>{const v=LIMITS[c][sz];if(v!=null)pts.push([xPos(i),yPos(v),v,sz])});
      const act=c===cls;
      const d=pts.map((p,i)=>(i===0?'M':'L')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' ');
      s+=`<path d="${d}" fill="none" stroke="${act?'var(--hot)':'var(--mute)'}" stroke-width="${act?3:1.2}" opacity="${act?1:0.35}"/>`;
      if(act){
        pts.forEach(([px,py,v])=>{
          s+=`<circle cx="${px}" cy="${py}" r="4.5" fill="var(--hot)"/><text x="${px}" y="${py-9}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--hot)">${v.toLocaleString()}</text>`;
        });
      }
      const last=pts[pts.length-1];
      if(last)s+=`<text x="${last[0]+8}" y="${last[1]+4}" font-size="11" font-weight="${act?700:400}" fill="${act?'var(--hot)':'var(--mute)'}">ISO ${c}</text>`;
    }
    $('fc-svg').innerHTML=s;
  }
  function run(){
    const cls=+$('fc-cls').value,area=+$('fc-area').value;
    out('fc-o1','ISO '+cls);out('fc-o2',area+' m²');
    const nl=getNL(area,ver);
    const lim05=LIMITS[cls]['0.5'];
    // 以 0.5 um 為基準計算 Vs，並比較最大考量粒徑
    const maxKey=LIMITS[cls]['5.0']?'5.0':'1.0';
    const limMax=LIMITS[cls][maxKey];
    const vsRaw=(20/lim05)*1000;
    const vsMin=Math.max(2,vsRaw);
    const vsMaxRaw=(20/limMax)*1000;
    const vsMax=Math.max(2,vsMaxRaw);
    $('fc-ro').innerHTML=ro([['最小採樣點數 N_L',nl,'點'],['≥ 0.5 μm 上限',lim05.toLocaleString(),'顆/m³']])+
      kv([
        ['計算基準',ver==='2015'?(area>1000?'ISO 14644-1:2015（>1,000 m² 公式）':'ISO 14644-1:2015 Table A.1 查表'):'ISO 14644-1:1999（⌈√A⌉ 對照）',''],
        ['以 ≥0.5 μm 計單點採樣體積 V_s',`${f(vsMin,1)} L`,`理論 ${f(vsRaw,2)} L（至少 2 L / 1 min）`],
        [`以 ≥${maxKey} μm 計單點採樣體積 V_s`,`${f(vsMax,1)} L`,`該等級表列最大粒徑（理論 ${f(vsMaxRaw,1)} L）`],
        ['若採 1 CFM (28.3 L/min) 粒子計數器',`${Math.max(1,Math.ceil(vsMax/28.3))} 分鐘/點`,'單點須至少 1 分鐘']
      ]);
    const stObj=STATES[st];
    $('fc-st-desc').innerHTML=`<div class="alert ${stObj.cls}"><b>${stObj.title}：</b>${stObj.desc}</div>`;
    drawChart(cls);
  }
  $('fc-cls').addEventListener('input',run);
  $('fc-area').addEventListener('input',run);
  document.querySelectorAll('[data-fc-ver]').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('[data-fc-ver]').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');ver=b.dataset.fcVer;run();
  }));
  document.querySelectorAll('[data-fc-st]').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('[data-fc-st]').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');st=b.dataset.fcSt;run();
  }));
  rsz.observe($('fc-svg'));run();
}});
