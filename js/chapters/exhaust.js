/* 模組：製程排氣系統 */
HV.concept({id:'ductstatic',name:'排氣支管靜壓控制',home:'exhaust',desc:'以主管定靜壓搭配 VFD 與電動風門，確保機台排氣不互相干擾'});

HV.mod({id:'exhaust',links:['scrubber','pressure','mau'],concepts:['ductstatic'],sys:'clean',dom:['cr'],order:40,name:'製程排氣系統',short:'製程排氣',desc:'一般 / 酸 / 鹼 / 有機排氣分類、風管材質、靜壓控制與風機備援',
html:`<div class="band">
<div class="intro">
<div><h2>製程排氣：依化學性質分流、定靜壓與高可靠度</h2>
<p>無塵室製程機台排氣（Process Exhaust）必須先依污染物性質嚴格分流，避免酸鹼中和結晶或有機物與強氧化劑混排釀災；同時以主管定靜壓控制搭配 N+1 風機，確保任一機台啟停或單機故障時，其餘機台與潔淨室壓差不受干擾。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="exh-seg"><button data-t="gex" aria-pressed="true">一般 GEX</button><button data-t="aex" aria-pressed="false">酸性 AEX</button><button data-t="bex" aria-pressed="false">鹼性 BEX</button><button data-t="vex" aria-pressed="false">有機 VEX</button></div></div>
</div>
<div id="exh-cat" class="card" style="margin-bottom:14px;background:var(--bg)"></div>
<div class="keys" style="margin-top:18px">
  <div><b>不同的廢氣要在機台端就分開</b>一般、酸、鹼、有機溶劑四種排氣，要在機台出口就分開走。酸鹼混在一起會在管裡結晶，把管子堵死。</div>
  <div><b>風速要夠快，但不能太快</b>支管約 8–12 m/s、主管 12–16 m/s。太慢，霧滴和粉塵會沉在管底；太快，壓損和噪音大增。</div>
  <div><b>排氣風量要回報給 MAU</b>排氣排掉多少，MAU 就要補多少。排氣量一變，無塵室壓差就跟著變。</div>
</div>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="c-exh" class="chart" viewBox="0 0 700 440" role="img" aria-label="排氣風管風速與壓損曲線"></svg></div><p class="hint">曲線依目前風量與管徑（隨風速反算）計算比摩阻（Darcy-Weisbach，管壁粗糙度 ε = 0.05 mm）與動壓 Pv。</p></div>
<div class="card">
<label class="sl"><span class="r"><span>設計排氣風量 Q</span><output id="exh-qo"></output></span><input type="range" id="exh-q" min="1000" max="36000" step="500" value="10800"></label>
<label class="sl"><span class="r"><span>管內設計風速 v</span><output id="exh-vo"></output></span><input type="range" id="exh-v" min="5" max="22" step="0.5" value="12"></label>
<label class="sl"><span class="r"><span>系統總壓損 ΔPt</span><output id="exh-po"></output></span><input type="range" id="exh-p" min="500" max="3500" step="50" value="1600"></label>
<label class="sl"><span class="r"><span>風機全壓效率 η</span><output id="exh-eo"></output></span><input type="range" id="exh-e" min="50" max="85" step="1" value="72"></label>
<div id="exh-res"></div>
</div>
</div>
<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">製程排氣的圖面上，這幾個縮寫和名詞一直出現。</p>
<div class="grid3">
<div class="lc" style="--c:var(--hot)"><h4>四種排氣</h4><div class="dir">GEX / AEX / BEX / VEX</div><p><b>GEX</b> 一般排氣（熱排）、<b>AEX</b> 酸性、<b>BEX</b> 鹼性、<b>VEX</b> 有機溶劑。各自接到不同的處理設備：酸鹼進洗滌塔（Scrubber），VEX 進 RTO 或沸石轉輪。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>POC</h4><div class="dir">機台排氣的接點</div><p>Point of Connection。機台廠商會規定這個點要多少風量、多少負壓。排氣系統的設計就是保證每個 POC 都拿得到。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>管徑與風速</h4><div class="dir">風量固定，管越細風越快</div><p>截面積 ＝ 風量 ÷ 風速。上方預設 10,800 CMH（3 m³/s）用 12 m/s，截面積 0.25 m²，圓管內徑約 564 mm。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>動壓與摩阻</h4><div class="dir">風速帶來的壓力和每公尺的損失</div><p><b>動壓</b> ½ρv²，12 m/s 約 86 Pa，彎頭和三通的損失都跟它成正比。<b>摩阻</b>是直管每公尺損失多少 Pa，一般在 1–4 Pa/m 左右。</p></div>
<div class="lc" style="--c:var(--h)"><h4>系統總壓損</h4><div class="dir">風機要克服的全部阻力</div><p>包括所有風管、彎頭、洗滌塔、風門和 POC 要求的負壓。洗滌塔填料會結垢，要用變髒後的終期壓損來算。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>N+1 備援</h4><div class="dir">多一台待命</div><p>需要 N 台風機時裝 N+1 台，一台壞掉其他幾台能撐住。每台出口要有氣密隔離風門，不然停機那台會變成倒灌的缺口。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>先依化學性質分流，再用風速定管徑，用總壓損和效率算風機功率；排氣量一變，就要回饋給 MAU 和壓差控制。</div>
</div>
<div class="sec">
<h3>算一次給你看：10,800 CMH 的酸排主管</h3>
<p class="lead">用上方計算機的預設值。</p>
<div class="doc">
<ol class="flow">
<li><b>換算風量</b>10,800 CMH ÷ 3,600 ＝ <b>3 m³/s</b>。</li>
<li><b>定管徑</b>選 12 m/s，截面積 3 ÷ 12 ＝ 0.25 m²，圓管內徑 √(4 × 0.25 ÷ π) ≈ <b>564 mm</b>。實務上選最接近的標準管徑。</li>
<li><b>看動壓和摩阻</b>動壓約 <b>86 Pa</b>；直管摩阻約 <b>2.2 Pa/m</b>，100 m 長的主管就是約 220 Pa。</li>
<li><b>算風機軸功率</b>3 m³/s × 總壓損 1,600 Pa ÷ 效率 0.72 ≈ <b>6.7 kW</b>。馬達再留 10–15% 餘裕。</li>
</ol>
<div class="call tip"><b>拉一下風速滑桿</b>把風速從 12 降到 8 m/s，管徑會變大到約 690 mm，摩阻降低；升到 16 m/s，管徑變小，但動壓和摩阻會大幅上升。支管含霧滴時，風速不要低於 8 m/s，不然液滴會沉在管底。</div>
<div class="call warn"><b>洗滌塔變髒的影響</b>總壓損從 1,600 Pa 變成 2,000 Pa，軸功率就從 6.7 kW 變成約 8.3 kW。風機曲線上要確認這個終期操作點還遠離喘振區。</div>
</div>
</div>

<div class="sec">
<h3>核心設計公式與系統原則</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>風管管徑與當量直徑</h4><p>圓管內徑 <code>D = √(4Q / πv)</code>。受限夾層淨高改用矩形管時，依 Huebscher 等摩擦當量直徑公式換算：<code>De = 1.30 (a·b)<sup>0.625</sup> / (a+b)<sup>0.25</sup></code>，長寬比建議 ≤ 4:1。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>動壓與風機軸功率</h4><p>動壓 <code>Pv = 0.5 · ρ · v²</code>（標準空氣 ρ ≈ 1.2 kg/m³）。風機軸功率 <code>P [kW] = (Q [m³/s] · ΔPt [Pa]) / (1000 · η)</code>，高靜壓排氣系統的風機耗電佔無塵室總空調電耗極高比重。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>全廠風量平衡</h4><p>無塵室排氣量直接決定 MAU 外氣補充量：<code>Q_MAU = Q_exh + Q_pos + Q_leak</code>。製程機台切換待機/運轉排氣模式時，須由定靜壓與氣流閥補償，維持潔淨室正壓梯度。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>在 POC 端分四類；支管 8–12 m/s、主管 12–16 m/s；總壓損用終期值；N+1 備援加隔離風門</td><td><a href="#exhaust/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>計算書含洗滌塔終期壓損和 POC 負壓；單機跳脫時其他風機不過載；材質阻燃耐蝕報告</td><td><a href="#exhaust/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>對接前查內壁塗層；水平管要有坡度，低點水封高度大於最大負壓；漏風不能用矽利康補</td><td><a href="#exhaust/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>首次送風前確認有一路風門是開的；水封先注水；TAB ±10%、靜壓 ±25 Pa</td><td><a href="#exhaust/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>機台數不變但頻率電流上升，就是洗滌塔或風管結垢；開管清洗前一定要 LOTO 和氣體檢測</td><td><a href="#exhaust/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>為什麼酸排和鹼排不能在主管裡合在一起再處理？</p><div>酸鹼混合會生成像氯化銨這種鹽類結晶，慢慢把風管和風機堵死。所以要在 POC 端就分流。</div></div>
<div class="recall"><p>含霧滴的支管風速為什麼不能低於 8 m/s？</p><div>風速太低，液滴會沉在管底積液、腐蝕管壁，嚴重時還會滴回機台。</div></div>
<div class="recall"><p>機台開機數沒變，排氣風機頻率卻每週往上爬，代表什麼？</p><div>下游的洗滌塔填料堵塞，或風管內部有結晶積垢，阻力變大，風機要轉更快才能維持靜壓。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>四類排氣在機台端就分流，酸鹼絕對不能混排。</li>
<li>支管 8–12 m/s、主管 12–16 m/s，含霧滴不低於 8 m/s。</li>
<li>總壓損要用洗滌塔終期壓損，安全餘裕只加一次。</li>
<li>N+1 風機每台要有氣密隔離風門，並檢查單機跳脫時其他台不過載。</li>
<li>排氣量變化會直接影響 MAU 補風和無塵室壓差。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
const cats={
  gex:{title:'一般排氣 / 熱排氣（GEX / HEX）',color:'var(--cold)',items:[
    ['主要來源','機台散熱罩、電氣櫃散熱、真空泵外箱、無腐蝕性之熱氣'],
    ['常用風管材質','鍍鋅鋼板（GI）或 SUS304 不鏽鋼（咬口或焊接）'],
    ['末端處理','通常不需洗滌或焚化，可直接經風機高空排放（若有粉塵需加濾網）'],
    ['設計注意','熱排氣溫度較高時需檢核風機耐熱與風管保溫，避免無塵室回風負荷增加']
  ]},
  aex:{title:'酸性排氣（AEX — Acid Exhaust）',color:'var(--hot)',items:[
    ['主要來源','濕式蝕刻、清洗槽（HF、HCl、H₂SO₄、HNO₃ 等無機酸蒸氣）'],
    ['常用風管材質','FRP（內襯耐蝕樹脂）、PP、PVC（須符合 FM 4910 等級阻燃規範）或 ETFE/PTFE 塗層不鏽鋼'],
    ['末端處理','必須接至酸性濕式洗滌塔（Acid Scrubber）以鹼液（NaOH）中和後排放'],
    ['設計注意','嚴禁與鹼性排氣混排（會生成結晶鹽類堵塞）；風管須設坡度與排液水封']
  ]},
  bex:{title:'鹼性排氣（BEX — Alkaline / Ammonia Exhaust）',color:'var(--wb)',items:[
    ['主要來源','顯影、清洗或化學氣相沉積製程之氨氣（NH₃）、胺類等鹼性氣體'],
    ['常用風管材質','PP、FRP、SUS304 / SUS316（依藥劑與冷凝液腐蝕性確認）'],
    ['末端處理','必須接至鹼性濕式洗滌塔（Alkaline Scrubber）以酸液（H₂SO₄）中和吸收'],
    ['設計注意','單獨成套管路與洗滌塔，不可併入 AEX；NH₃ 易溶於水，冷凝積水呈強鹼性']
  ]},
  vex:{title:'有機溶劑排氣（VEX — VOC / Solvent Exhaust）',color:'var(--h)',items:[
    ['主要來源','黃光微影塗佈顯影（IPA、PGMEA、丙酮等揮發性有機物 VOC）'],
    ['常用風管材質','SUS304 / SUS316 滿焊不鏽鋼風管（確保氣密與導電接地防靜電）'],
    ['末端處理','沸石轉輪濃縮 + RTO 蓄熱式焚化爐（或局部活性碳吸附）'],
    ['設計注意','須納入防爆區域分類評估、管線接地與 LEL 濃度監控（電氣防爆請相關專業另行審查）']
  ]}
};
function showCat(k){
  const c=cats[k];
  $('exh-seg').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===k?'true':'false'));
  $('exh-cat').innerHTML=`<h4 style="color:${c.color};margin:0 0 8px">${c.title}</h4><div class="scroll"><table class="stack"><tbody>${c.items.map(([a,b])=>`<tr><td style="width:160px"><b>${a}</b></td><td>${b}</td></tr>`).join('')}</tbody></table></div>`;
}
$('exh-seg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)showCat(b.dataset.t)});

// Swamee-Jain friction factor & Darcy-Weisbach dp/L (Pa/m)
function fric(v,D){
  if(v<=0||D<=0)return 0;
  const nu=1.5e-5,rho=1.2,eps=0.00005;
  const Re=v*D/nu;
  const fD=Re<2300?64/Math.max(Re,1):0.25/Math.pow(Math.log10(eps/(3.7*D)+5.74/Math.pow(Re,0.9)),2);
  return fD*(1/D)*0.5*rho*v*v;
}
const PX=v=>70+(v-4)/20*550,PY=p=>380-p/300*320;
function run(){
  const Q=+$('exh-q').value,v=+$('exh-v').value,Pt=+$('exh-p').value,eta=+$('exh-e').value/100;
  out('exh-qo',Q.toLocaleString()+' CMH');
  out('exh-vo',f(v,1)+' m/s');
  out('exh-po',Pt+' Pa');
  out('exh-eo',Math.round(eta*100)+' %');
  const Qs=Q/3600;
  const D=Math.sqrt(4*Qs/(Math.PI*v)); // m
  const Dmm=D*1000;
  const Pv=0.5*1.2*v*v;
  const dpL=fric(v,D);
  const Psh=Qs*Pt/(1000*eta);

  let s='';
  for(let p=50;p<=300;p+=50)s+=`<line class="g2" x1="70" x2="620" y1="${PY(p)}" y2="${PY(p)}"/>`;
  for(let vv=6;vv<=24;vv+=2)s+=`<line class="g2" x1="${PX(vv)}" x2="${PX(vv)}" y1="60" y2="380"/>`;
  // 建議風速區間 8-16 m/s
  s+=`<rect x="${PX(8)}" y="60" width="${PX(16)-PX(8)}" height="320" fill="var(--ok)" fill-opacity=".07"/>`;
  s+=`<text class="o-sm" x="${PX(12)}" y="78" text-anchor="middle" fill="var(--ok)">常用支/主管風速區間 8–16 m/s</text>`;
  s+=`<path class="ax" d="M70 60V380H620V60"/>`;
  for(let vv=4;vv<=24;vv+=4)s+=`<text class="tk" x="${PX(vv)}" y="398" text-anchor="middle">${vv}</text>`;
  for(let p=0;p<=300;p+=50)s+=`<text class="tk" x="62" y="${PY(p)+4}" text-anchor="end">${p}</text><text class="tk" x="626" y="${PY(p)+4}">${(p/30).toFixed(1)} Pa/m</text>`;
  s+=`<text class="at" x="345" y="426" text-anchor="middle">管內風速 v (m/s)</text><text class="at" x="22" y="220" text-anchor="middle" transform="rotate(-90 22 220)">動壓 Pv (Pa) / 比摩阻 (×30 Pa/m)</text>`;

  const pvPts=[],dpPts=[];
  for(let vv=4;vv<=24;vv+=0.5){
    const pv_i=0.5*1.2*vv*vv;
    if(pv_i<=300)pvPts.push([PX(vv),PY(pv_i)]);
    const d_i=Math.sqrt(4*Qs/(Math.PI*vv));
    const dp_i=fric(vv,d_i)*30;
    if(dp_i<=300)dpPts.push([PX(vv),PY(dp_i)]);
  }
  s+=`<path d="${pth(pvPts)}" fill="none" stroke="var(--cold)" stroke-width="2.8"/>`;
  s+=`<path d="${pth(dpPts)}" fill="none" stroke="var(--hot)" stroke-width="2.8"/>`;
  const cx=PX(v),cy=PY(Math.min(Pv,300)),cy2=PY(Math.min(dpL*30,300));
  s+=`<line class="o-ln k-ink" x1="${cx}" y1="60" x2="${cx}" y2="380"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="6" fill="var(--cold)" stroke="#fff" stroke-width="2"/>`;
  s+=`<circle cx="${cx}" cy="${cy2}" r="6" fill="var(--hot)" stroke="#fff" stroke-width="2"/>`;
  s+=`<text class="o-sm" x="${cx>450?cx-10:cx+10}" y="${cy-10}" text-anchor="${cx>450?'end':'start'}" fill="var(--cold)">Pv ${f(Pv,1)} Pa</text>`;
  s+=`<text class="o-sm" x="${cx>450?cx-10:cx+10}" y="${cy2+16}" text-anchor="${cx>450?'end':'start'}" fill="var(--hot)">摩阻 ${f(dpL,2)} Pa/m</text>`;
  $('c-exh').innerHTML=s;

  const msg=v<8?`<div class="alert mid"><b>風速偏低（${f(v,1)} m/s）：</b>粉塵、酸霧或冷凝液滴易沉積於水平風管底部，支管一般建議 8–12 m/s（經驗值）。</div>`:
    v>16?`<div class="alert bad"><b>風速過高（${f(v,1)} m/s）：</b>動壓與摩阻急遽上升導致風機電耗與再生噪音過大，含酸霧氣流亦會加速沖蝕管壁。</div>`:
    `<div class="alert ok"><b>風速在合理區間（${f(v,1)} m/s）：</b>支管常見 8–12 m/s、主管 12–16 m/s（經驗值，視管材耐蝕與噪音要求調整）。</div>`;
  $('exh-res').innerHTML='<div class="grp"><h4>計算結果</h4>'+ro([['所需圓管內徑 D',f(Dmm,0),'mm'],['風機軸功率',f(Psh,2),'kW']])+kv([['截面積',f(Qs/v,3),'m²'],['動壓 Pv',f(Pv,1),'Pa'],['比摩阻 ΔP/L',f(dpL,2),'Pa/m']])+'</div>'+msg;
}
['exh-q','exh-v','exh-p','exh-e'].forEach(id=>$(id).addEventListener('input',run));
showCat('gex');rsz.observe($('c-exh'));run();
}});
