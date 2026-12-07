/* 模組：讀懂空氣線圖 */
HV.mod({id:'read',links:['process','coil'],concepts:['wb','dp','h','rh','v'],sys:'basic',dom:['dc','cr'],order:10,name:'讀懂空氣線圖',short:'空氣線圖',desc:'八族線、任兩性質定一點、可拖曳狀態點與海拔修正',
html:`<div class="band">
<div class="intro">
<div><h2>任兩個獨立性質，就能把空氣定在圖上一點</h2>
<p>這張圖以真實公式逐點計算（ASHRAE Hyland-Wexler 飽和蒸氣壓、可修正海拔大氣壓）。拖曳紅點或調整右側輸入，看七族線如何同時鎖定同一個狀態。點下方的線族按鈕可單獨點亮該族線。</p></div>
<div class="key"><span><i style="background:var(--rh)"></i>相對濕度 RH</span><span><i style="background:var(--wb)"></i>濕球 WB</span><span><i style="background:var(--h)"></i>比焓 h</span><span><i style="background:var(--v)"></i>比容 v</span><span><i style="background:var(--brand)"></i>飽和線</span></div>
</div>
<div class="work">
<div class="chartbox">
<div class="tg" id="tg-read"></div>
<div class="scroll"><svg id="c-read" class="chart" role="img" aria-label="互動空氣線圖"></svg></div>
<p class="hint">拖曳紅色狀態點；虛線分別為：往下讀乾球、往右讀絕對濕度、水平往左到飽和線讀露點、沿綠色等濕球線往左上讀濕球。</p>
</div>
<div class="card"><div class="grp"><h4>輸入條件</h4>
<select id="rd-mode">
<option value="rh">乾球 DB + 相對濕度 RH</option>
<option value="wb">乾球 DB + 濕球 WB</option>
<option value="dp">乾球 DB + 露點 DP</option>
<option value="w">乾球 DB + 絕對濕度 W</option>
</select>
<label class="sl"><span class="r"><span>乾球溫度 DB</span><output id="rd-o1"></output></span><input type="range" id="rd-1" min="0" max="48" step="0.1" value="26"></label>
<label class="sl"><span class="r"><span id="rd-l2">相對濕度 RH</span><output id="rd-o2"></output></span><input type="range" id="rd-2" min="5" max="100" step="0.5" value="50"></label>
<div><label class="sl" style="margin:4px 0"><span class="r"><span>海拔高度</span><output id="rd-oz"></output></span><input type="range" id="rd-z" min="0" max="2500" step="50" value="0"></label>
</div>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-pre="26,50">室內 26/50%</button><button class="chip" data-pre="22,45">無塵室 22/45%</button><button class="chip" data-pre="34,65">台灣夏季外氣</button><button class="chip" data-pre="12,70">冬季外氣</button>
</div></div>
<div class="grp"><h4>這一點的性質</h4><div id="rd-ro"></div></div>
<div class="grp"><h4>怎麼讀這一點</h4><div class="say" id="rd-say" style="margin:0;padding:0;border:0"></div></div>
</div>
</div>

<div class="sec">
<h3>八族線，各自代表一個不變的量</h3>
<p class="lead">讀圖的關鍵在於知道「沿著哪條線走，什麼量保持不變」。處理過程線（第 2 頁）就是沿這些線移動：顯熱沿等 W 線、絕熱加濕沿等濕球線、混合沿兩點連線。</p>
<div class="grid3" id="fam"></div>
</div>

<div class="sec">
<h3>三種常見的空氣線圖版本</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>版本</th><th>座標構成</th><th>乾球線</th><th>使用地區</th><th>判讀注意</th></tr></thead>
<tbody>
<tr><td><b>ASHRAE 圖</b></td><td>h 與 W 為斜交座標</td><td>略呈扇形、非完全垂直平行</td><td>美系設計、ASHRAE Handbook</td><td>焓值讀外圍斜尺，等濕球線與等焓線分開畫；右上角附 SHF 量角器（基準點 24°C/50%）</td></tr>
<tr><td><b>Carrier 圖</b></td><td>t 與 W 為直角座標（本頁採用）</td><td>垂直平行線</td><td>台灣、日本教科書與廠商選機軟體常見</td><td>焓尺標在飽和線外側，以等濕球線近似讀焓；需另外加「焓偏差 (enthalpy deviation)」修正</td></tr>
<tr><td><b>Mollier h-x 圖（焓濕圖）</b></td><td>h 與 x 斜交、圖面旋轉 90°</td><td>近乎水平、略向上傾</td><td>歐洲、中國大陸（i-d 圖）</td><td>乾球軸在左側垂直；過程方向與 ASHRAE 圖相差 90°，看大陸資料時要先轉換方向感</td></tr>
</tbody></table></div>
</div>
</div>`,
init(){
/* ================= VIEW 1 READ ================= */
const cr=mkChart('c-read');
const fam=[
 ['db','乾球溫度 DB','var(--ink)','垂直線 · 下方 X 軸','溫度計直接量到的溫度，代表顯熱的高低。沿垂直線上下移動＝只改含水量、溫度不變（如等溫加濕）。','顯熱 Qs = ṁ · (1.006 + 1.86W) · ΔT'],
 ['w','絕對濕度 W','var(--ink)','水平線 · 右側 Y 軸','每 kg 乾空氣所含水蒸氣的質量（g/kg′）。只要沒有加濕或除濕，點就只能水平移動；W 也決定露點與潛熱。','W = 0.622 · Pw / (P − Pw)'],
 ['rh','相對濕度 RH','var(--rh)','向右上彎曲的曲線','水蒸氣分壓與同溫飽和分壓之比。W 不變時加熱會讓 RH 下降，這就是「再熱降濕」的原理。RH 會隨溫度變，因此不是控制含水量的好指標。','φ = Pw / Pws(DB)'],
 ['wb','濕球溫度 WB','var(--wb)','向左上的斜線，終於飽和線','嚴格說是「熱力學濕球 / 絕熱飽和溫度」。沿此線走，空氣以自身顯熱蒸發水分、焓幾乎不變，這正是<b>絕熱加濕 / 直接蒸發冷卻</b>的路徑，也是冷卻水塔、蒸發冷卻的極限溫度。','W = [(2501 − 2.326·WB)·Ws* − 1.006(DB − WB)] / (2501 + 1.86·DB − 4.186·WB)'],
 ['h','比焓 h','var(--h)','與 WB 線幾乎平行的斜線，讀外側斜尺','每 kg 乾空氣含水蒸氣的總熱含量。盤管總負荷 Qt = ṁ·Δh，冷卻除濕直接以兩點焓差算總冷量。等焓線與等濕球線在高溫乾燥區差 1–2 kJ/kg，即「焓偏差」。','h = 1.006·DB + W·(2501 + 1.86·DB)'],
 ['v','比容 v','var(--v)','陡峭向左上的斜線','每 kg 乾空氣占的體積，密度的倒數（濕空氣密度 = (1+W)/v）。風機以 CMH 選型、熱量以質量算，兩者靠 v 換算；高溫、高海拔時 v 變大，同 CMH 質量流量變少。','ṁ = CMH / 3600 / v'],
 ['dp','露點 DP','var(--dp)','由狀態點水平往左，碰到飽和線處','W 不變下冷卻到開始結露的溫度。冰水管保溫防結露、盤管能否除濕（表面溫度 < DP）、無塵室 MAU 露點控制都以此判斷。','Pws(DP) = Pw'],
 ['sat','飽和線 100%','var(--brand)','左上邊界曲線','空氣能容納水蒸氣的上限，線上 DB = WB = DP。線外左上為「霧區」：冷熱空氣混合或噴霧過量時，混合點可能落入此區而起霧、帶水。','Pw = Pws(DB)']];
$('fam').innerHTML=fam.map(([k,n,c,d,p,e])=>`<div class="lc" style="--c:${c}" data-k="${k}" tabindex="0"><h4>${n}</h4><div class="dir">${d}</div><p>${p}</p><div class="eq">${e}</div></div>`).join('');
const tgs=[['rh','RH','var(--rh)'],['wb','濕球 WB','var(--wb)'],['h','焓 h','var(--h)'],['v','比容 v','var(--v)'],['sat','飽和線','var(--brand)']];
$('tg-read').innerHTML=tgs.map(([k,n,c])=>`<button data-k="${k}" aria-pressed="true"><i style="background:${c}"></i>${n}</button>`).join('');
$('tg-read').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const on=b.getAttribute('aria-pressed')==='true';b.setAttribute('aria-pressed',!on);
  cr.svg.querySelectorAll('.ly-'+b.dataset.k).forEach(x=>x.classList.toggle('off',on));cr.off=cr.off||{};cr.off[b.dataset.k]=on});
function applyOff(c){if(!c.off)return;for(const k in c.off)if(c.off[k])c.svg.querySelectorAll('.ly-'+k).forEach(x=>x.classList.add('off'))}
let hlTimer;
$('fam').addEventListener('pointerover',e=>{const card=e.target.closest('.lc');setHL(card?card.dataset.k:null)});
$('fam').addEventListener('pointerleave',()=>setHL(null));
$('fam').addEventListener('focusin',e=>{const card=e.target.closest('.lc');if(card)setHL(card.dataset.k)});
function setHL(k){cr.svg.classList.toggle('hl',!!k);cr.svg.querySelectorAll('.ly').forEach(x=>x.classList.toggle('lit',!!k&&x.classList.contains('ly-'+k)));
  rd.hl=k;rdDraw()}
const rd={t:26,W:Wpw(.5*ps(26)),mode:'rh',hl:null};
const MODES={rh:['相對濕度 RH',5,100,.5,'%'],wb:['濕球溫度 WB',0,48,.1,'°C'],dp:['露點溫度 DP',0,48,.1,'°C'],w:['絕對濕度 W',.5,29,.1,"g/kg'"]};
function rdSync(){const s=st(rd.t,rd.W),m=MODES[rd.mode];$('rd-1').value=rd.t;const i=$('rd-2');i.min=m[1];i.max=rd.mode==='rh'||rd.mode==='w'?m[2]:Math.min(48,rd.t).toFixed(1);i.step=m[3];
  i.value=rd.mode==='rh'?s.rh:rd.mode==='wb'?s.wb:rd.mode==='dp'?s.dp:g(rd.W);out('rd-l2',m[0])}
function rdFromInputs(){const t=+$('rd-1').value,v=+$('rd-2').value;let W;
  if(rd.mode==='rh')W=Wpw(v/100*ps(t));else if(rd.mode==='wb')W=Wtwb(t,Math.min(v,t));else if(rd.mode==='dp')W=Ws(Math.min(v,t));else W=Math.min(v/1000,Ws(t));
  rd.t=t;rd.W=Math.max(W,.0002);rdDraw()}
function rdDraw(){
  const s=st(rd.t,rd.W),c=cr,m=MODES[rd.mode];
  out('rd-o1',f(rd.t)+' °C');const v2=rd.mode==='rh'?f(s.rh):rd.mode==='wb'?f(s.wb):rd.mode==='dp'?f(s.dp):f(g(s.W),2);out('rd-o2',v2+' '+m[4]);
  out('rd-oz',$('rd-z').value+' m · '+f(S.P,2)+' kPa');
  const dpP={t:s.dp,W:s.W},wbP={t:s.wb,W:Ws(s.wb)},x=c.X(s.t),y=c.Y(s.W);
  const hS=bis(t=>H(t,Ws(t))-s.h,-20,60);
  let o='';
  o+=LnXY(x,y,x,c.y0,'k-ink')+LnXY(x,y,c.x1,y,'k-ink');
  o+=Ln(c,s,dpP,'k-dp')+Pt(c,dpP,'k-dp','DP '+f(s.dp),-8,-8,'end',4.5);
  o+=Ln(c,s,wbP,'k-wb')+Pt(c,wbP,'k-wb','WB '+f(s.wb),-8,-14,'end',4.5);
  if(rd.hl==='h'){const hp={t:hS,W:Ws(hS)};o+=Ln(c,s,hp,'k-h')+Pt(c,hp,'k-h','h '+f(s.h),-8,-24,'end',4)}
  o+=`<circle class="halo" cx="${x}" cy="${y}" r="15"/>`+Pt(c,s,'k-hot',`${f(s.t)}°C / ${f(s.rh,0)}%`,x>560?-12:12,y<60?24:-12,x>560?'end':'start',7);
  c.over.innerHTML=o;
  const hdev=s.h-H(s.wb,Ws(s.wb));
  $('rd-ro').innerHTML=ro([['乾球 DB',f(s.t),'°C'],['相對濕度 RH',f(s.rh),'%'],['濕球 WB',f(s.wb),'°C'],['露點 DP',f(s.dp),'°C']])+kv([['絕對濕度 W',f(g(s.W),2),"g/kg'"],['比焓 h',f(s.h),"kJ/kg'"],['比容 v',f(s.v,3),"m³/kg'"],['濕空氣密度 ρ',f((1+s.W)/s.v,3),'kg/m³'],['水蒸氣分壓 Pw',f(s.pw,3),'kPa'],['焓偏差 h − h(WB 飽和)',f(hdev,2),"kJ/kg'"]]);
  $('rd-say').innerHTML=`往下讀到 DB ${f(s.t)}°C；往右讀到 W ${f(g(s.W),1)} g/kg'；水平往左碰飽和線得露點 ${f(s.dp)}°C，代表表面低於 ${f(s.dp)}°C 的冰水管或盤管會結露；沿綠色等濕球線往左上得 WB ${f(s.wb)}°C，蒸發冷卻最多只能把這股空氣降到這個溫度。比容 ${f(s.v,3)} 表示 10,000 CMH 約等於 ${f(10000/3600/s.v,2)} kg/s 乾空氣。`;
}
renders.push(rdDraw);
$('rd-mode').addEventListener('change',e=>{rd.mode=e.target.value;rdSync();rdDraw()});
$('rd-1').addEventListener('input',()=>{if(rd.mode!=='rh'&&rd.mode!=='w'){$('rd-2').max=Math.min(48,+$('rd-1').value)}rdFromInputs()});
$('rd-2').addEventListener('input',rdFromInputs);
$('rd-z').addEventListener('input',e=>{S.P=101.325*(1-2.25577e-5*+e.target.value)**5.2559;redrawAll();charts.forEach(applyOff)});
document.querySelectorAll('[data-pre]').forEach(b=>b.addEventListener('click',()=>{const [t,r]=b.dataset.pre.split(',').map(Number);rd.t=t;rd.W=Wpw(r/100*ps(t));rdSync();rdDraw()}));
drag(cr,(t,W)=>{rd.t=Math.round(t*10)/10;rd.W=W;rdSync();rdDraw()});

rdSync();rdDraw();
}});
