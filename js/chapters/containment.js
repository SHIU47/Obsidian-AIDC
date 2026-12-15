/* 模組：冷熱通道封閉 · 旁通與回流 */
HV.mod({id:'containment',sys:'air',dom:['dc'],order:80,name:'冷熱通道封閉 · 旁通與回流',short:'通道封閉',desc:'冷 / 熱通道封閉、煙囪式機櫃、旁通與回流、風量比與壓差控制、RCI / RTI',
links:['fwu','crah','inrow','rdhx','coil'],concepts:['airbypass','airrecirc','rti','rci'],
html:`<div class="band">
<div class="intro">
<div><h2>通道封閉：讓每一份冷風都只走過伺服器一次</h2>
<p>空調送出的冷風如果沒經過伺服器就回到空調，叫<b>旁通（bypass）</b>；伺服器排出的熱風又被吸回進風面，叫<b>回流（recirculation）</b>。旁通浪費風扇電力、壓低回風溫度；回流造成熱點、逼空調把供風溫度壓得更低。通道封閉就是用實體隔斷把兩股氣流分開。調整下方風量比與洩漏比例，看進風溫度、回風溫度與 RTI 怎麼變。</p></div>
<div class="key">V [m³/s] = Q [kW] / (1.21 × ΔT [K])</div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>冷風只該走過伺服器一次</b>冷風沒經過伺服器就回空調，叫旁通；熱風被吸回進風面，叫回流。通道封閉就是用實體隔斷把兩股氣流分開。</div>
  <div><b>效果全靠細節封堵</b>盲板、導軌、櫃底、櫃間、線孔和櫃頂，只要漏一處，封閉就打折。每次 IT 異動都可能破壞它。</div>
  <div><b>封閉後改用壓差控制</b>空調風扇改追冷熱側的微正壓差，供風溫度交給冰水閥控制；不能再只看回風溫度。</div>
</div>
<div class="work">
<div class="chartbox">
<div style="display:flex;justify-content:flex-end"><div class="seg" id="ct-mode"><button data-m="cac" aria-pressed="true">冷通道封閉 CAC</button><button data-m="hac" aria-pressed="false">熱通道封閉 HAC</button></div></div>
<div class="scroll"><svg id="ct-svg" viewBox="0 0 640 400" role="img" aria-label="通道封閉氣流示意"></svg></div>
<p class="hint">單一混合區示意：箭頭粗細與風量成正比。藍色虛線為旁通（冷風未經伺服器回到空調），紅色虛線為回流（熱風被吸回進風面）。粗黑框為封閉邊界。實際回流集中在機櫃頂部與列端，平均值會低估局部熱點，需以量測或 CFD 確認。</p>
</div>
<div class="card">
<div class="grp"><h4>負載與空調條件</h4>
<label class="sl"><span class="r"><span>IT 熱負荷（一個封閉通道）</span><output id="ct-o1"></output></span><input type="range" id="ct-q" min="50" max="1500" step="10" value="400"></label>
<label class="sl"><span class="r"><span>伺服器進排風溫差 ΔT<sub>IT</sub></span><output id="ct-o2"></output></span><input type="range" id="ct-dt" min="8" max="20" step="0.5" value="12"></label>
<label class="sl"><span class="r"><span>供風溫度 T<sub>s</sub></span><output id="ct-o3"></output></span><input type="range" id="ct-ts" min="18" max="30" step="0.5" value="24"></label>
<label class="sl"><span class="r"><span>空調供風量 / IT 風量</span><output id="ct-o4"></output></span><input type="range" id="ct-ar" min="70" max="200" step="1" value="110"></label>
<label class="sl"><span class="r"><span>洩漏比例（供風直接漏回空調）</span><output id="ct-o5"></output></span><input type="range" id="ct-lk" min="0" max="45" step="1" value="4"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-ct="110,4">封閉良好</button><button class="chip" data-ct="160,40">未封閉傳統機房</button><button class="chip" data-ct="110,25">封閉破損 / 缺盲板</button><button class="chip" data-ct="90,4">供風不足</button><button class="chip" data-ct="200,4">供風過量</button>
</div></div>
<div class="grp"><h4>結果</h4><div id="ct-ro"></div></div>
<p class="note">模型：供風 V<sub>s</sub> 中洩漏部分直接回空調；其餘供給伺服器，不足的部分由排風補（回流），多出的部分也成為旁通。回風溫度 T<sub>r</sub> = T<sub>s</sub> + ΔT<sub>IT</sub> × V<sub>IT</sub> / V<sub>s</sub>，與洩漏位置無關。風扇功率以相似定律 ∝ Q³ 近似，未計靜壓。</p>
</div>
</div>

<div class="sec">
<h3>算一次給你看：400 kW 封閉通道</h3>
<p class="lead">用上方計算機的預設值（封閉良好）。</p>
<div class="doc">
<ol class="flow">
<li><b>IT 風量</b>400 kW、伺服器進排風溫差 12 K：400 ÷（1.21 × 12）＝ 27.5 m³/s，約 <b>99,000 m³/h</b>。</li>
<li><b>空調供風</b>供風量是 IT 風量的 110%，約 109,000 m³/h；多出的 9% 是旁通，回流 0%。</li>
<li><b>溫度</b>伺服器進風 24 °C、排風 36 °C；空調回風 <b>34.9 °C</b>，進出風溫差 10.9 K。</li>
<li><b>RTI</b>空調溫差 ÷ 伺服器溫差 ＝ 10.9 ÷ 12 ＝ <b>91%</b>。接近 100% 代表氣流平衡良好。</li>
<li><b>風扇</b>風量比 110% 時，風扇耗電約是剛好 100% 的 1.1³ ＝ <b>133%</b>。多送 10% 的風，要多花三成的風扇電。</li>
</ol>
<div class="call warn"><b>按「封閉破損 / 缺盲板」看看</b>洩漏比例 25% 時，伺服器只拿到約 82,000 m³/h，不夠的 18% 從排風吸回來，平均進風升到 26.5 °C，局部熱點還會更高。</div>
<div class="call"><b>RTI 怎麼看</b>小於 100% 代表有旁通，供風量過多（「供風過量」是 50%）；大於 100% 代表有回流，供風不夠（「供風不足」是 111%）。</div>
</div>
</div>

<div class="sec">
<h3>旁通與回流從哪裡來</h3>
<p class="lead">同一個缺口，在不同壓力方向下可能是旁通，也可能是回流。<b>冷側壓力高於熱側時缺口漏冷風（旁通），熱側較高時缺口吸熱風（回流）。</b>所以封堵不分方向，一律封。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>位置</th><th>冷側正壓時（多數封閉設計）</th><th>冷側負壓或未封閉時</th><th>對策</th></tr></thead>
<tbody>
<tr><td><b>機櫃內空的 U 位</b></td><td>冷風穿過機櫃直接到熱側 → 旁通</td><td>熱風從後方倒灌到前方 → 機櫃內回流，上層設備進風溫度高</td><td>空 U 位全部裝盲板（blanking panel）</td></tr>
<tr><td><b>機櫃兩側導軌與側板間隙</b></td><td>旁通</td><td>回流</td><td>導軌側封條、機櫃側板</td></tr>
<tr><td><b>機櫃之間、機櫃底部</b></td><td>旁通</td><td>回流</td><td>櫃間封板、底部封條；缺櫃位放空櫃或封板</td></tr>
<tr><td><b>高架地板電纜開孔</b></td><td>冷風從熱通道或櫃後開孔冒出 → 旁通</td><td>—</td><td>毛刷式線孔封堵；熱通道不設出風地板</td></tr>
<tr><td><b>封閉頂板、門、端板縫隙</b></td><td>旁通</td><td>回流</td><td>門自閉與門縫毛刷、頂板搭接與封條</td></tr>
<tr><td><b>線槽、母線槽穿越封閉處</b></td><td>旁通</td><td>回流</td><td>穿越處封板與毛刷</td></tr>
<tr><td><b>供風量 &gt; IT 風量</b></td><td>多出的風被擠出所有縫隙 → 旁通</td><td>—</td><td>依通道壓差或 IT 風量降低供風</td></tr>
<tr><td><b>供風量 &lt; IT 風量</b></td><td>—</td><td>伺服器風扇從縫隙吸熱風 → 回流</td><td>提高供風；不要靠降低供風溫度補償</td></tr>
</tbody></table></div>
</div>

<div class="sec">
<h3>冷通道封閉、熱通道封閉、煙囪式機櫃</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>冷通道封閉 CAC</h4><div class="dir">封住冷風，整個機房是熱的</div>
<p>冷通道加頂板與兩端門，空調（高架地板下送風或風牆）把冷風送進封閉區，其餘機房當作回風空間。</p>
<p>優點：既有高架地板機房改造容易、封閉體積小。缺點：機房環境接近回風溫度，未封閉的設備（網路櫃、磁帶庫、配電盤）與人員都在熱區；冷風體積小，空調中斷時進風溫度上升快。</p>
<div class="eq">機房（人員區）溫度 ≈ 回風溫度 T<sub>r</sub></div></div>
<div class="lc" style="--c:var(--hot)"><h4>熱通道封閉 HAC</h4><div class="dir">封住熱風，整個機房是冷的</div>
<p>熱通道加頂板與門，熱風經天花回風夾層（plenum）或風管回到空調。常與風牆（FWU）、列間空調、硬地板搭配。</p>
<p>優點：機房其他區域為供風溫度，人員與非封閉設備舒適；冷風體積大，空調中斷時有較長緩衝。缺點：熱通道內溫度高（T<sub>s</sub> + ΔT<sub>IT</sub>），維修人員熱暴露；需要回風夾層或風管空間。</p>
<div class="eq">機房（人員區）溫度 ≈ 供風溫度 T<sub>s</sub>；熱通道 ≈ T<sub>s</sub> + ΔT<sub>IT</sub></div></div>
<div class="lc" style="--c:var(--mix)"><h4>煙囪式機櫃 Chimney</h4><div class="dir">每個機櫃自己封</div>
<p>機櫃後門密封，排風經櫃頂的垂直風管（煙囪）直接接到天花回風夾層。等於把熱通道縮到每個櫃內。</p>
<p>優點：不需要通道結構，機櫃可單獨佈置。缺點：伺服器風扇要克服煙囪與夾層阻力，夾層需維持負壓，否則排風背壓上升；高密度時可能需要風扇輔助；櫃後空間小，佈線影響排風。</p>
<div class="eq">檢查：夾層對機房負壓、櫃後與機房壓差，確認不造成伺服器背壓</div></div>
</div></div>

<div class="sec">
<h3>評估指標：RTI、RCI、SHI / RHI</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>指標</th><th>定義</th><th>判讀</th></tr></thead>
<tbody>
<tr><td><b>風量比</b>（空調供風 / IT 風量）</td><td>V<sub>s</sub> / V<sub>IT</sub></td><td>&gt; 1 表示有淨旁通，&lt; 1 一定有回流。封閉良好時常見設計約 1.05–1.2 <span class="tag">經驗值</span></td></tr>
<tr><td><b>RTI</b>（Return Temperature Index）</td><td>RTI = (T<sub>r</sub> − T<sub>s</sub>) / ΔT<sub>IT</sub> × 100% ＝ V<sub>IT</sub> / V<sub>s</sub> × 100%</td><td>100% 理想；&lt; 100% 淨旁通，&gt; 100% 淨回流（Herrlin）</td></tr>
<tr><td><b>RCI<sub>HI</sub></b>（Rack Cooling Index）</td><td>[1 − Σ(T<sub>x</sub> − T<sub>max-rec</sub>)<sub>T<sub>x</sub>&gt;T<sub>max-rec</sub></sub> / ((T<sub>max-all</sub> − T<sub>max-rec</sub>) × n)] × 100%</td><td>T<sub>x</sub> 為各進風量測點，n 為點數；以 ASHRAE 建議上限 27 °C、A1 允許上限 32 °C 計。100% 表示沒有點超過建議上限；Herrlin 判讀 ≥ 96% 良好、91–95% 可接受、≤ 90% 不佳</td></tr>
<tr><td><b>RCI<sub>LO</sub></b></td><td>同上，改看低於建議下限 18 °C（允許下限 15 °C）的點</td><td>供風溫度壓太低（過冷）時下降</td></tr>
<tr><td><b>SHI / RHI</b>（Supply / Return Heat Index）</td><td>SHI = Σ(T<sub>in</sub> − T<sub>s</sub>) / Σ(T<sub>out</sub> − T<sub>s</sub>)，RHI = 1 − SHI（各機櫃進、排風溫度加總）</td><td>SHI 代表冷風進入機櫃前被熱風混到的比例，越接近 0 越好（Sharma 等）</td></tr>
</tbody></table></div>
<p class="note">RTI 只看平均，旁通與回流同時存在時可能互相抵消而接近 100%；RCI 看每一點，抓得到熱點。兩者要一起看。</p>
</div>

<div class="sec">
<h3>與空調型式的搭配</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>空調型式</th><th>常見封閉方式</th><th>控制重點</th></tr></thead>
<tbody>
<tr><td><a href="#fwu">FWU 風牆</a></td><td>HAC + 天花回風夾層；硬地板，風牆把冷風送進整個機房</td><td>以冷熱側壓差控制風扇轉速、供風溫度控制冰水閥；夾層回風路徑阻力要算進風牆靜壓</td></tr>
<tr><td><a href="#crah">CRAH / CRAC</a></td><td>高架地板 + CAC；或 HAC + 天花回風</td><td>地板出風口只開在冷通道；控制改為供風溫度 + 壓差，不用傳統回風溫度控制</td></tr>
<tr><td><a href="#inrow">列間空調 In-Row</a></td><td>HAC 或 CAC，空調放在列內，路徑最短</td><td>每台依鄰近機櫃進風溫度與通道壓差控制；同一通道多台要協調避免互搶</td></tr>
<tr><td><a href="#rdhx">背門熱交換器 RDHx</a></td><td>排風在櫃後就被冷卻，通常不需通道封閉（室中性）</td><td>排風出背門的溫度要接近室溫；露點控制防結露</td></tr>
<tr><td>液冷 + 殘餘風冷</td><td>冷板液冷機櫃仍有記憶體、電源、網路等殘餘風冷負載，仍要封閉</td><td>殘餘風冷比例依伺服器 BOD，不要用總功率算風量</td></tr>
</tbody></table></div>
</div>

<div class="sec">
<h3>控制：為什麼封閉後要改用壓差控制</h3>
<ol class="steps">
<li><b>供風溫度</b><br>由冰水閥控制空調出風溫度，維持在 ASHRAE 建議範圍內的設定值。</li>
<li><b>風量跟著 IT 走</b><br>伺服器風扇隨負載與進風溫度變速，IT 風量一直在變；風扇要跟上。</li>
<li><b>通道壓差</b><br>量測冷側對熱側（或冷通道對機房）壓差，維持微正壓，空調風扇轉速 PID 追此設定。</li>
<li><b>回風溫度只做監視</b><br>封閉後回風溫度由 IT ΔT 決定，拿它控制風量會在負載變化時失準。</li>
<li><b>最低風量與失效</b><br>壓差感測器故障時切換到備援感測器或以進風溫度為後備控制，並設最低風扇轉速。</li>
</ol>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>先問 IT 風量、ΔT 和殘餘風冷負載；新建高密度多用 HAC，既有高架地板多用 CAC；頂板設計前先和消防定案</td><td><a href="#containment/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>風量比要扣掉備援機；要有氣流計算、防火證明和耐震吊掛；壓差控制和火警連鎖要寫清楚，消防另審</td><td><a href="#containment/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>先做獨立吊掛框架再進機櫃；六處封堵逐櫃打勾；頂板釋放機構下方保持淨空</td><td><a href="#containment/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>煙霧測試前先通報消防；每櫃量上中下三點算 RCI 和 RTI；假負載風量要接近真實伺服器</td><td><a href="#containment/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>IT 下架時同步補盲板；拆頂板要先辦許可；有熱點先查門、盲板和風量，不要先降供風溫度</td><td><a href="#containment/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>RTI 量到 60%，代表什麼？</p><div>空調溫差只有伺服器溫差的六成，有大量旁通。供風太多或洩漏太多，風扇在白白耗電。</div></div>
<div class="recall"><p>冷通道封閉後，為什麼不能再用回風溫度控制風扇？</p><div>回風溫度主要反映 IT 負載，不反映冷通道夠不夠風。要改追冷熱側壓差，確保冷通道微正壓。</div></div>
<div class="recall"><p>列端機櫃上層進風偏高，先查什麼？</p><div>端門有沒有關緊、門縫和櫃頂有沒有回流，以及上層有沒有缺盲板。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>旁通浪費風扇電，回流造成熱點。</li>
<li>RTI 小於 100% 是旁通，大於 100% 是回流。</li>
<li>六處封堵缺一不可，IT 異動時要同步補。</li>
<li>封閉後風扇追壓差，冰水閥控供風溫度。</li>
<li>頂板和消防要在設計階段先協調好。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
let mode='cac';
const ids=['ct-q','ct-dt','ct-ts','ct-ar','ct-lk'];
function run(){
  const Q=+$('ct-q').value,dT=+$('ct-dt').value,Ts=+$('ct-ts').value,ar=+$('ct-ar').value/100,lk=+$('ct-lk').value/100;
  out('ct-o1',Q+' kW');out('ct-o2',f(dT)+' K');out('ct-o3',f(Ts)+' °C');out('ct-o4',f(ar*100,0)+' %');out('ct-o5',f(lk*100,0)+' %');
  const Vit=Q/(1.21*dT)*3600,Vs=ar*Vit,Va=Math.min(Vs*(1-lk),Vit),R=Vit-Va,B=Vs-Va;
  const Tin=Ts+(Va>0?R*dT/Va:99),Tex=Tin+dT,Tr=Ts+dT*Vit/Vs,rti=Vit/Vs*100,fan=Math.pow(ar,3);
  const room=mode==='cac'?Tr:Ts;
  $('ct-ro').innerHTML=ro([['伺服器平均進風溫度',f(Tin),'°C'],['空調回風溫度',f(Tr),'°C']])+kv([
   ['IT 風量 V<sub>IT</sub>',f(Vit,0),'m³/h'],['空調供風量 V<sub>s</sub>',f(Vs,0),'m³/h'],
   ['旁通風量（佔供風）',f(B,0),'m³/h · '+f(B/Vs*100,0)+'%'],['回流風量（佔 IT 風量）',f(R,0),'m³/h · '+f(R/Vit*100,0)+'%'],
   ['伺服器排風溫度',f(Tex),'°C'],['空調進出風溫差',f(Tr-Ts),'K'],['RTI',f(rti,0),'%'],
   ['機房人員區溫度（'+(mode==='cac'?'CAC：熱機房':'HAC：冷機房')+'）','≈ '+f(room),'°C'],
   ['空調風扇功率（相對風量比 100%）',f(fan*100,0),'%']]);
  let a;
  if(Tin>32)a=`<div class="alert bad"><b>進風超過 A1 允許上限 32 °C：</b>回流 ${f(R/Vit*100,0)}%。先補風量與封堵，不要靠降低供風溫度硬壓。</div>`;
  else if(Tin>27)a=`<div class="alert bad"><b>進風超過 ASHRAE 建議上限 27 °C：</b>平均值已超標，局部熱點會更高。</div>`;
  else if(R>0.5)a=`<div class="alert mid"><b>有回流：</b>平均進風升高 ${f(Tin-Ts)} K，機櫃上方與列端會更高。</div>`;
  else if(rti<85)a=`<div class="alert mid"><b>旁通偏大：</b>RTI ${f(rti,0)}%，${f(B/Vs*100,0)}% 的供風沒有做功，回風溫度被拉低，風扇功率是需要量的 ${f(fan,2)} 倍。</div>`;
  else a=`<div class="alert ok"><b>氣流平衡良好：</b>無回流、旁通小，回風溫度接近伺服器排風溫度，空調可在高回風溫度下運轉。</div>`;
  $('ct-ro').innerHTML+=a;
  draw(Vit,Vs,B,R,Ts,Tin,Tex,Tr);
}
function draw(Vit,Vs,B,R,Ts,Tin,Tex,Tr){
  const mx=Math.max(Vs,Vit),w=v=>v<1?0:2+18*v/mx;
  const tx=(x,y,t,c,a,s)=>`<text x="${x}" y="${y}" text-anchor="${a||'middle'}" font-size="${s||12.5}" font-weight="600" fill="${c}" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">${t}</text>`;
  let s=`<defs>${[['c','var(--cold)'],['h','var(--hot)'],['m','var(--mix)']].map(([k,c])=>`<marker id="ct-a${k}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`).join('')}</defs>`;
  // zones
  s+=`<rect x="20" y="40" width="600" height="330" rx="10" fill="var(--panel)" stroke="var(--line)"/>`;
  s+=`<rect x="160" y="130" width="110" height="220" fill="var(--cold)" fill-opacity=".12"/><rect x="350" y="130" width="120" height="220" fill="var(--hot)" fill-opacity=".12"/>`;
  // CRAH
  s+=`<rect x="36" y="150" width="90" height="200" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>`+tx(81,240,'空調','var(--ink)')+tx(81,258,'FWU / CRAH','var(--mute)','middle',11);
  // rack
  s+=`<rect x="270" y="140" width="80" height="210" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>`;
  for(let i=0;i<9;i++)s+=`<line x1="276" x2="344" y1="${156+i*21}" y2="${156+i*21}" stroke="var(--grid2)" stroke-width="5"/>`;
  s+=tx(310,128,'機櫃','var(--ink)');
  // containment boundary
  const cb=mode==='cac'?[160,270]:[350,470];
  s+=`<path d="M${cb[0]} 350V118H${cb[1]}V350" fill="none" stroke="var(--ink)" stroke-width="4"/>`+tx((cb[0]+cb[1])/2,112,mode==='cac'?'封閉頂板（冷通道）':'封閉頂板（熱通道）','var(--ink)','middle',11.5);
  if(mode==='hac')s+=`<path d="M470 118V62" stroke="var(--ink)" stroke-width="4" stroke-dasharray="2 5"/>`+tx(545,96,'天花回風夾層','var(--mute)','middle',11);
  // supply
  if(w(Vs))s+=`<path d="M126 318H150" stroke="var(--cold)" stroke-width="${w(Vs)}" marker-end="url(#ct-ac)" fill="none"/>`;
  s+=tx(140,372,'供風 '+f(Ts)+' °C','var(--cold)');
  // IT flow
  if(w(Vit))s+=`<path d="M200 245H420" stroke="var(--mix)" stroke-opacity=".75" stroke-width="${w(Vit)}" marker-end="url(#ct-am)" fill="none"/>`;
  s+=tx(215,290,'進風 '+f(Tin)+' °C',Tin>27?'var(--hot)':'var(--cold)')+tx(410,290,'排風 '+f(Tex)+' °C','var(--hot)');
  // return path: hot aisle up -> top -> CRAH
  const wr=w(Vs);
  s+=`<path d="M440 210V62H81V140" stroke="var(--hot)" stroke-opacity=".55" stroke-width="${wr}" fill="none" marker-end="url(#ct-ah)"/>`;
  s+=tx(260,56,'回風 '+f(Tr)+' °C · '+f(Vs,0)+' m³/h','var(--hot)');
  // bypass
  if(w(B))s+=`<path d="M195 200C195 120 150 100 150 64" stroke="var(--cold)" stroke-width="${w(B)}" stroke-dasharray="8 5" fill="none" marker-end="url(#ct-ac)"/>`+tx(205,190,'旁通 '+f(B/Vs*100,0)+'%','var(--cold)','start',12);
  // recirc
  if(w(R))s+=`<path d="M400 200C400 92 240 92 235 200" stroke="var(--hot)" stroke-width="${w(R)}" stroke-dasharray="8 5" fill="none" marker-end="url(#ct-ah)"/>`+tx(318,100,'回流 '+f(R/Vit*100,0)+'%','var(--hot)');
  // labels
  s+=tx(215,340,'冷通道','var(--cold)','middle',12)+tx(410,340,'熱通道','var(--hot)','middle',12);
  s+=tx(545,250,mode==='cac'?'機房 ≈ 回風溫度':'機房 ≈ 供風溫度','var(--mute)','middle',12)+tx(545,268,'≈ '+f(mode==='cac'?Tr:Ts)+' °C',mode==='cac'?'var(--hot)':'var(--cold)','middle',13);
  $('ct-svg').innerHTML=s;
}
ids.forEach(id=>$(id).addEventListener('input',run));
document.querySelectorAll('[data-ct]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.ct.split(',');$('ct-ar').value=v[0];$('ct-lk').value=v[1];run()}));
document.querySelectorAll('#ct-mode button').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.m;document.querySelectorAll('#ct-mode button').forEach(x=>x.setAttribute('aria-pressed',x===b));run()}));
run();
}});
HV.concept({id:'airbypass',name:'旁通風量 Bypass',home:'containment',desc:'冷風沒經過伺服器就回空調；浪費風扇電力、拉低回風溫度'});
HV.concept({id:'airrecirc',name:'熱風回流 Recirculation',home:'containment',desc:'伺服器排風被吸回進風面；造成熱點，逼空調降低供風溫度'});
HV.concept({id:'rti',name:'RTI 回風溫度指數',home:'containment',desc:'(Tr − Ts) / ΔT_IT = V_IT / V_s；100% 理想，低於 100% 為淨旁通'});
HV.concept({id:'rci',name:'RCI 機櫃冷卻指數',home:'containment',desc:'以各進風點超出 ASHRAE 建議範圍的程度評分，抓熱點與過冷'});
