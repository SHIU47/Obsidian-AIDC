/* 模組：空氣處理過程線 */
HV.mod({id:'process',links:['read','mau','coil'],concepts:['adiab','wb','h','sat'],sys:'basic',dom:['dc','cr'],order:20,name:'空氣處理過程線',short:'處理過程',desc:'加熱、冷卻除濕、絕熱加濕、蒸汽加濕、轉輪、IEC、混合、噴水室',
html:`<div class="band">
<div class="intro">
<div><h2>每一種空調設備，在線圖上都是一個方向</h2>
<p>從同一個起點出發：加熱往右、冷卻往左、蒸汽加濕往上、絕熱加濕沿等濕球線往左上、冷卻除濕往 ADP 左下、轉輪除濕往右下。選一個過程，調整參數，右側即時算出負荷與水量。起點 O 可直接拖曳。</p></div>
<div class="key"><span><i style="background:var(--hot)"></i>起點 O</span><span><i style="background:var(--cold)"></i>終點 / 過程</span><span><i style="background:var(--wb)"></i>等濕球參考線</span></div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>每種設備是一個方向</b>在線圖上，加熱往右、冷卻往左、蒸汽加濕往上、絕熱加濕沿等濕球線往左上、冷卻除濕往左下、轉輪除濕往右下。</div>
  <div><b>有濕度變化就用比焓差</b>只要有除濕或加濕，負荷要用 ṁ × Δh 算；套 1.2 × 1.006 × ΔT 只算到顯熱，會低估容量。</div>
  <div><b>除濕要控露點，不要控 RH</b>RH 會跟著溫度變；用 RH 控制，冷卻盤管和再熱會互相追著跑，兩頭浪費能源。</div>
</div>
<div class="work">
<div>
<div class="chartbox">
<div class="scroll"><svg id="c-proc" class="chart quiet" role="img" aria-label="空氣處理過程線"></svg></div>
<p class="hint" id="p-hint"></p>
</div>
</div>
<div class="card"><div class="grp"><h4>選擇處理過程</h4>
<div class="chips" id="p-chips"></div></div><div class="grp"><h4>起點與參數</h4>
<label class="sl"><span class="r"><span>起點 O 乾球</span><output id="po-to"></output></span><input type="range" id="po-t" min="0" max="45" step="0.5" value="25"></label>
<label class="sl"><span class="r"><span>起點 O 相對濕度</span><output id="po-rho"></output></span><input type="range" id="po-rh" min="5" max="100" step="1" value="50"></label>
<div id="p-par"></div>
<label class="sl"><span class="r"><span>處理風量</span><output id="po-cmo"></output></span><input type="range" id="po-cmh" min="1000" max="60000" step="1000" value="10000"></label></div>
<div class="grp"><h4>計算結果</h4><div id="p-res"></div></div>
</div>
</div>
<div class="pt4" id="p-text"></div>

<div class="sec">
<h3>算一次給你看：10,000 CMH 外氣冷卻除濕</h3>
<p class="lead">在上方選「冷卻除濕」，用預設值。</p>
<div class="doc">
<ol class="flow">
<li><b>入口 O</b>外氣 32 °C、RH 65%：含濕量 19.6 g/kg、比焓 82.3 kJ/kg、露點 24.6 °C。</li>
<li><b>盤管</b>裝置露點 ADP 10 °C、旁通因數 BF 0.08：出口 E ＝ 10 ＋ 0.08 ×（32 − 10）≈ <b>11.8 °C</b>，接近飽和，含濕量 8.6 g/kg、比焓 33.5 kJ/kg。</li>
<li><b>質量流率</b>用入口比容換算，10,000 CMH 約 3.12 kg/s。</li>
<li><b>總冷量</b>3.12 ×（82.3 − 33.5）≈ <b>152 kW</b>，約 43 RT。</li>
<li><b>顯熱和潛熱</b>顯熱 66.5 kW、潛熱 85.7 kW，SHF 只有 <b>0.44</b>。外氣處理一半以上的冷量花在除濕。</li>
<li><b>冷凝水</b>3.12 ×（19.6 − 8.6）÷ 1000 × 3600 ≈ <b>123 kg/h</b>，滴水盤和水封要照這個量設計。</li>
</ol>
<div class="call warn"><b>如果只用顯熱公式</b>1.2 × 1.006 × 2.78 m³/s × 20.2 K ≈ 68 kW，只有實際 152 kW 的四成多。外氣盤管這樣選一定不夠。</div>
<div class="call"><b>換選「絕熱加濕」看看</b>35 °C、RH 30% 的空氣經 η 85% 加濕後變 23.5 °C，比焓幾乎不變（62.3 → 62.7 kJ/kg）。溫度降了，但總熱沒有被帶走，所以 SHF 數字看起來很怪，這是正常的。</div>
</div>
</div>

<div class="sec">
<h3>噴水室的通則：接觸的水溫決定過程方向</h3>
<p class="lead">空氣與水（或盤管表面）充分接觸時，終點永遠沿直線朝向「飽和線上、溫度等於水溫的那一點」。選上方的「噴水室：水溫決定方向」並拖動水溫，會依序經過下表七種過程，這是把所有濕式處理串起來的關鍵觀念。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>水溫 Tw 位置</th><th>過程</th><th class="n">DB</th><th class="n">W</th><th class="n">h</th><th>工程實例</th></tr></thead>
<tbody>
<tr><td>Tw &gt; DB</td><td>加熱加濕</td><td class="n">↑</td><td class="n">↑</td><td class="n">↑</td><td>熱水噴淋、冬季加濕兼加熱</td></tr>
<tr><td>Tw = DB</td><td>等溫加濕</td><td class="n">＝</td><td class="n">↑</td><td class="n">↑</td><td>以等溫水噴霧（概念極限）</td></tr>
<tr><td>WB &lt; Tw &lt; DB</td><td>降溫加濕（焓增）</td><td class="n">↓</td><td class="n">↑</td><td class="n">↑</td><td>循環水未冷卻、水溫偏高的水洗室</td></tr>
<tr><td>Tw = WB</td><td><b>絕熱加濕（等焓）</b></td><td class="n">↓</td><td class="n">↑</td><td class="n">＝</td><td>循環水水洗室、濕膜、直接蒸發冷卻 DEC</td></tr>
<tr><td>DP &lt; Tw &lt; WB</td><td>冷卻加濕（焓減）</td><td class="n">↓</td><td class="n">↑</td><td class="n">↓</td><td>以冰水噴淋的水洗室</td></tr>
<tr><td>Tw = DP</td><td>等濕冷卻（顯熱冷卻）</td><td class="n">↓</td><td class="n">＝</td><td class="n">↓</td><td>乾盤管 DCC、高溫冰水 FWU</td></tr>
<tr><td>Tw &lt; DP</td><td>冷卻除濕</td><td class="n">↓</td><td class="n">↓</td><td class="n">↓</td><td>冰水盤管、DX 蒸發器</td></tr>
</tbody></table></div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>先畫過程線再選設備；有除濕或加濕一律用比焓差；檢核蒸汽吸收距離、混合起霧和蒸發冷卻的濕球極限</td><td><a href="#process/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>先審外氣設計條件（DP 配 MCDB）和外氣量；抽查狀態點是否自洽；除濕要用露點或含濕量控制</td><td><a href="#process/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>外氣感測器加輻射遮罩、避開水塔飄水和排氣口；負壓段水封高度大於最大負壓；封箱前做內部 Hold Point</td><td><a href="#process/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>逐點由 DB 和 RH 算出 W 和 h 再平均；空氣側 ṁ × Δh 和水側 1.163 × V × ΔT 要吻合；近飽和用冷鏡露點儀</td><td><a href="#process/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>把 BMS 溫濕度換成含濕量 W，純顯熱段 W 變了就是感測器漂移或漏水；追蹤盤管 approach；避免過度除濕再熱</td><td><a href="#process/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>外氣盤管有除濕，可以用 1.2 × 1.006 × ΔT 算冷量嗎？</p><div>不行。那只算到顯熱，潛熱漏掉了；要用 ṁ × Δh。</div></div>
<div class="recall"><p>加熱盤管前後量到的含濕量 W 不一樣，代表什麼？</p><div>顯熱加熱 W 應該不變；W 變了，九成是溫濕度感測器漂移，或有漏水、加濕器漏開。</div></div>
<div class="recall"><p>冷盤後 RH 95%，用手持電容式溫濕度計量可靠嗎？</p><div>近飽和時誤差大。要用校正過的冷鏡露點儀或通風乾濕球計複核。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>每種處理設備在線圖上都是一個方向。</li>
<li>有除濕或加濕，負荷用 ṁ × Δh。</li>
<li>冷卻除濕的出口落在入口和 ADP 的連線上。</li>
<li>絕熱加濕的極限是濕球溫度，比焓幾乎不變。</li>
<li>除濕控制用露點或含濕量，不用 RH。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
/* ================= VIEW 2 PROCESS ================= */
const cp=mkChart('c-proc');
const PR=[
 {k:'all',n:'方向總覽',e:'Process compass',o:[25,50],p:[],
  tx:{dir:'以同一點為中心，八個方向各對應一類設備。水平＝顯熱、垂直＝純潛熱、沿等濕球線＝絕熱（等焓）。',phys:'斜率代表顯熱與潛熱的比例（SHF）：水平 SHF = 1，垂直 SHF = 0，兩者之間依角度而定。',gear:['→ 加熱盤管、電熱','← 冷卻盤管（乾）、IEC','↑ 蒸汽加濕','↖ 水洗、濕膜、DEC','↙ 冷卻除濕盤管','↘ 轉輪除濕','↗ 加熱 + 蒸汽加濕'],tips:['往下的純除濕（↓ 等溫除濕）在實務上不單獨存在，需冷卻除濕後再熱組合達成。','任何兩段過程組合都能用向量相加來理解。']}},
 {k:'heat',n:'顯熱加熱',e:'Sensible heating',o:[8,70],p:[['dt','加熱溫升 ΔT',1,30,.5,12,'°C']],
  calc:(O,p)=>({E:st(O.t+p.dt,O.W)}),
  tx:{dir:'水平向右。W、DP 不變，RH 下降，WB 與 h 上升。',phys:'只增加空氣的顯熱，沒有質量交換。這也是「再熱降濕」：含水量沒變，只是飽和能力變大。',gear:['熱水 / 蒸汽盤管','電熱器（SCR 控制）','熱回收盤管、熱管','熱泵冷凝熱'],tips:['冬季預熱盤管出口應控制在 5°C 以上並設防凍開關。','電熱需與風機、氣流開關連鎖，並設過熱保護。','Qs 用實際比容換算質量流量，夏冬差可達 10%。']}},
 {k:'cool',n:'顯熱冷卻',e:'Sensible cooling',o:[30,40],p:[['dt','降溫 ΔT',1,25,.5,8,'°C']],
  calc:(O,p)=>{const t=Math.max(O.t-p.dt,O.dp+.05);return{E:st(t,O.W),warn:O.t-p.dt<O.dp?`已降到露點 ${f(O.dp)}°C，再往下會開始結露，過程轉為冷卻除濕。`:''}},
  tx:{dir:'水平向左，直到碰到露點為止。',phys:'盤管表面溫度高於空氣露點時為乾盤管 (dry coil)，只換顯熱、沒有冷凝水。',gear:['無塵室 DCC 乾盤管','AIDC 精密空調 FWU / CRAH（高溫冰水）','間接蒸發冷卻 IEC 一次風側','背板冷卻 RDHx'],tips:['乾盤管冰水供水溫度要高於室內露點（例：22°C/45% 露點約 9.6°C，DCC 常用 13–15°C 冰水）。','AIDC 以 18–20°C 以上冰水供 FWU，盤管表面高於機房露點，無冷凝水、免除濕再熱。','仍需設滴水盤以應付啟動或異常結露。']}},
 {k:'cdh',n:'冷卻除濕',e:'Cooling & dehumidifying',o:[32,65],p:[['adp','裝置露點 ADP',2,20,.5,10,'°C'],['bf','旁通因數 BF',.01,.4,.01,.08,'']],
  calc:(O,p)=>{const A=stRH(p.adp,100);if(p.adp>=O.dp)return{E:st(O.t-(O.t-p.adp)*(1-p.bf),O.W),warn:`ADP ${f(p.adp)}°C 高於入口露點 ${f(O.dp)}°C，不會除濕，實際為顯熱冷卻。`};
   const E=st(A.t+p.bf*(O.t-A.t),A.W+p.bf*(O.W-A.W));return{E,ex:Ln(cp,E,A,'k-cold')+Pt(cp,A,'k-brand','ADP '+f(p.adp),-8,14,'end',5)}},
  tx:{dir:'斜向左下，直線指向飽和線上的 ADP。出口點 E 在 O 與 ADP 的連線上，位置由 BF 決定。',phys:'空氣接觸低於露點的表面，水蒸氣凝結放出潛熱。出口 = BF 份未接觸的空氣 + (1−BF) 份降到 ADP 的飽和空氣。',gear:['冰水盤管（4–8 排）＋擋水板','DX 蒸發器','MAU 冷卻段'],tips:['冷凝水量 = ṁ·ΔW，滴水盤需設存水彎，負壓段水封高度 ≥ 機外靜壓。','面風速 ≤ 2.5 m/s 以免帶水。','ADP 低於約 3°C 時盤管有結霜風險，更低露點需改轉輪除濕。']}},
 {k:'adia',n:'絕熱加濕',e:'Adiabatic / DEC',o:[35,30],p:[['eta','飽和效率 η',.2,1,.01,.85,'']],
  calc:(O,p)=>{const b=O.wb,t=O.t-p.eta*(O.t-b),E=st(t,Wtwb(t,b)),Sb=stRH(b,100);return{E,ex:Ln(cp,E,Sb,'k-wb')+Pt(cp,Sb,'k-wb','極限 WB '+f(b),-8,-10,'end',4.5)}},
  tx:{dir:'沿等濕球線向左上，焓幾乎不變，終點極限為飽和線上的 WB。',phys:'循環水溫會自然穩定在空氣濕球溫度；水分蒸發所需的潛熱全部取自空氣的顯熱，所以溫度下降、含水量增加、總焓不變。η = (t1 − t2)/(t1 − WB)。',gear:['水洗室 air washer（η 80–95%）','濕膜 / 填料加濕（η 約 75–90%）','高壓微霧、超音波加濕','直接蒸發冷卻 DEC'],tips:['用 RO / DI 水避免白粉與離子污染，並管理退菌（退伍軍人菌）。','乾熱氣候效果好；台灣夏季 WB 約 27–28°C，DEC 降溫幅度有限。','AIDC 外氣 + DEC 時需檢核出風濕度不超過 ASHRAE TC9.9 允許包絡線上限。']}},
 {k:'steam',n:'蒸汽加濕',e:'Steam (isothermal)',o:[20,25],p:[['dw','加濕量 ΔW',.5,12,.1,4,"g/kg'"]],
  calc:(O,p)=>{const W=O.W+p.dw/1000,h=O.h+p.dw/1000*HG,t=tHW(h,W),E=st(t,W);return{E,warn:E.rh>100?'終點超過飽和線，蒸汽會凝結起霧，需降低加濕量或先加熱。':''}},
  tx:{dir:'幾乎垂直向上，略向右（溫度微升約 0.2–0.5°C）。',phys:'噴入的是已汽化的水蒸氣，不必從空氣吸收汽化熱，只帶入蒸汽本身的焓（100°C 飽和蒸汽約 2,676 kJ/kg）。斜率 Δh/ΔW = 蒸汽焓。',gear:['乾蒸汽加濕器（鍋爐蒸汽）','電極式、電熱式加濕器','潔淨蒸汽產生器（無塵室、醫院）'],tips:['需有足夠吸收距離 (absorption distance)，下游盤管 / 濾網前未完全吸收會結露。','鍋爐蒸汽含胺類防蝕劑時不可直接用於潔淨室，需潔淨蒸汽。','加濕量 kg/h = ṁ·ΔW·3600。']}},
 {k:'hh',n:'加熱加濕',e:'Heating & humidifying',o:[10,50],p:[['dt','加熱 ΔT',1,20,.5,10,'°C'],['dw','蒸汽加濕 ΔW',.5,10,.1,4,"g/kg'"]],
  calc:(O,p)=>{const Hh=st(O.t+p.dt,O.W),W=O.W+p.dw/1000,h=Hh.h+p.dw/1000*HG,E=st(tHW(h,W),W);return{E,ex:Ar(cp,O,Hh,'k-h')+Pt(cp,Hh,'k-h','H',8,14,'start',4)}},
  tx:{dir:'向右上。實務多為「先加熱 O→H、再蒸汽加濕 H→E」兩段，合成向量即右上方。',phys:'同時增加顯熱與潛熱，冬季空調的典型組合。若以高於乾球的熱水噴淋，可一段完成。',gear:['預熱盤管 + 蒸汽加濕器','熱水噴淋室'],tips:['先加熱再加濕，空氣有足夠吸濕能力，不易結露。','總熱量 = 加熱量 + 蒸汽帶入焓，用 ṁ·Δh 一次算。']}},
 {k:'desic',n:'轉輪除濕',e:'Desiccant dehumidifying',o:[25,60],p:[['dw','除濕量 ΔW',1,15,.5,7,"g/kg'"],['k','熱攜帶係數',0,.3,.01,.1,'']],
  calc:(O,p)=>{const W=O.W-p.dw/1000,h=O.h+p.k*p.dw/1000*2501,E=st(tHW(h,W),W);return{E,ex:Ln(cp,O,st(tHW(O.h,W),W),'k-h')}},
  tx:{dir:'向右下，比等焓線略高。除濕同時升溫。',phys:'乾燥劑吸附水蒸氣，水由氣相轉為吸附相放出吸附熱（約等於汽化熱），加上再生側熱量經轉輪帶到處理側，因此出風焓略升。虛線為理想等焓參考。',gear:['矽膠 / 分子篩轉輪除濕機','液體除濕（LiCl 溶液）'],tips:['適用冷卻除濕做不到的低露點：鋰電池乾燥房（露點 −40°C 以下）、藥廠、冷庫前室。','出風溫度高，後段通常再接冷卻盤管（後冷）。','再生熱源可用蒸汽、熱水、廢熱或熱泵。']}},
 {k:'iec',n:'間接蒸發冷卻',e:'IEC',o:[35,40],p:[['eps','濕球效率 ε',.3,.9,.01,.7,'']],
  calc:(O,p)=>{const t=O.t-p.eps*(O.t-O.wb),E=st(t,O.W),L=st(O.wb,O.W);return{E,ex:`<line class="o-ln k-wb" x1="${cp.X(O.wb)}" y1="${cp.y1}" x2="${cp.X(O.wb)}" y2="${cp.y0}"/><text class="o-sm k-wb" x="${cp.X(O.wb)+4}" y="${cp.y0-24}">二次風 WB ${f(O.wb)}°C 極限</text>`}},
  tx:{dir:'水平向左（一次風不接觸水，W 不變）。極限為二次風（蒸發側）的濕球溫度。',phys:'二次風在熱交換器另一側做直接蒸發冷卻，再隔著板片冷卻一次風，所以一次風只降溫不加濕。ε = (t1 − t2)/(t1 − WB二次)。',gear:['板式 / 管式 IEC 熱交換器','AIDC 間接蒸發冷卻機組','IEC + DX 補冷組合'],tips:['適合不能加濕的空間（資料中心、電子機房）。','台灣濕球高，夏季常需機械補冷；過渡季與冬季節能效果明顯。','二次側水質、結垢與噴嘴堵塞是長期效能衰減主因。']}},
 {k:'mix',n:'絕熱混合',e:'Adiabatic mixing',o:[34,65],p:[['x','A 點質量比例',0,1,.05,.3,''],['bt','B 點乾球',10,30,.5,24,'°C'],['brh','B 點 RH',20,100,1,50,'%']],
  calc:(O,p)=>{const B=stRH(p.bt,p.brh),W=p.x*O.W+(1-p.x)*B.W,h=p.x*O.h+(1-p.x)*B.h,E=st(tHW(h,W),W);
   return{E,B,ex:Ln(cp,O,B,'k-mix')+Pt(cp,B,'k-mix','B',10,14,'start',6),warn:E.rh>100?'混合點落入霧區：會析出霧滴，實務上需先預熱其中一股。':''}},
  tx:{dir:'混合點落在兩點連線上，距離依質量比例反比（槓桿法則）：離質量大的那點較近。',phys:'W 與 h 按質量加權平均；溫度近似按比例。因為飽和線往下彎，冬季冷濕外氣與暖濕排氣混合時，連線可能穿過飽和線而起霧。',gear:['外氣 + 回風混合箱','旁通風門（face & bypass）'],tips:['以 CMH 計比例時需換算質量（不同溫度比容不同），差異通常 < 3%。','混合箱需有導流 / 混合器，避免分層使盤管局部結凍。']}},
 {k:'wash',n:'噴水室：水溫決定方向',e:'Air washer & water temp.',o:[30,45],p:[['tw','噴淋水溫 Tw',2,45,.5,15,'°C'],['eff','接觸效率',.4,1,.01,.85,'']],
  calc:(O,p)=>{const Sw=stRH(p.tw,100),E=st(O.t+p.eff*(p.tw-O.t),O.W+p.eff*(Sw.W-O.W));const tol=.35;let z;
   if(p.tw>O.t+tol)z='Tw > DB：加熱加濕';else if(Math.abs(p.tw-O.t)<=tol)z='Tw ≈ DB：等溫加濕';else if(p.tw>O.wb+tol)z='WB < Tw < DB：降溫加濕（焓增加）';else if(Math.abs(p.tw-O.wb)<=tol)z='Tw ≈ WB：絕熱加濕（等焓）';else if(p.tw>O.dp+tol)z='DP < Tw < WB：冷卻加濕（焓減少）';else if(Math.abs(p.tw-O.dp)<=tol)z='Tw ≈ DP：等濕冷卻';else z='Tw < DP：冷卻除濕';
   return{E,zone:z,ex:Ln(cp,E,Sw,'k-cold')+Pt(cp,Sw,'k-brand','水溫 '+f(p.tw),-8,-10,'end',5)+`<line class="o-ln k-dp" x1="${cp.X(O.dp)}" y1="${cp.Y(O.W)}" x2="${cp.X(O.t)}" y2="${cp.Y(O.W)}"/>`}},
  tx:{dir:'終點沿直線指向飽和線上「溫度 = 水溫」的點。水溫由高到低掃過，就依序得到七種過程。',phys:'空氣貼近水面的那層薄膜是飽和的、溫度等於水溫；主氣流與這層膜進行熱質交換，所以狀態往膜的狀態直線靠近。冷卻盤管其實就是「水溫 = ADP」的特例。',gear:['水洗室 air washer','噴淋式冷卻塔（空氣側）','冷卻除濕盤管（等效）'],tips:['拖動水溫看區間名稱如何變化。','實務水洗室多用循環水（自然趨近 WB → 絕熱加濕）；接冰水則變冷卻加濕或除濕。']}}
];
let pk='all';const pv={};
$('p-chips').innerHTML=PR.map(d=>`<button class="chip" data-k="${d.k}" aria-pressed="${d.k==='all'}">${d.n}<small>${d.e}</small></button>`).join('');
$('p-chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b)prSel(b.dataset.k)});
function prSel(k){pk=k;const d=PR.find(x=>x.k===k);
  document.querySelectorAll('#p-chips .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
  $('po-t').value=d.o[0];$('po-rh').value=d.o[1];
  $('p-par').innerHTML=d.p.map(([id,l,mn,mx,sp,v,u])=>{pv[id]=v;return `<label class="sl"><span class="r"><span>${l}</span><output id="pvo-${id}"></output></span><input type="range" id="pv-${id}" data-id="${id}" data-u="${u}" min="${mn}" max="${mx}" step="${sp}" value="${v}"></label>`}).join('');
  const t=d.tx;
  $('p-text').innerHTML=`<div><h4>線的方向</h4><p>${t.dir}</p></div><div><h4>物理意義</h4><p>${t.phys}</p></div><div><h4>常用設備</h4><ul>${t.gear.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>工程注意</h4><ul>${t.tips.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
  prRun()}
$('p-par').addEventListener('input',e=>{const i=e.target;if(i.dataset.id){pv[i.dataset.id]=+i.value;prRun()}});
['po-t','po-rh','po-cmh'].forEach(id=>$(id).addEventListener('input',prRun));
drag(cp,(t,W)=>{const rh=Math.min(100,pwW(W)/ps(t)*100);$('po-t').value=t;$('po-rh').value=rh;prRun()});
function prRun(){
  const d=PR.find(x=>x.k===pk),c=cp;
  const O=stRH(+$('po-t').value,+$('po-rh').value),cmh=+$('po-cmh').value;
  out('po-to',f(O.t)+' °C');out('po-rho',f(O.rh,0)+' %');out('po-cmo',cmh.toLocaleString()+' CMH');
  d.p.forEach(([id,,,,sp,,u])=>{const v=pv[id];out('pvo-'+id,(sp<1&&!u?v.toFixed(2):f(v,sp<.5?1:1))+(u?' '+u:''))});
  let o='',res='';
  if(pk==='all'){
    const dirs=[
      ['顯熱加熱',st(O.t+11,O.W),'k-hot'],['顯熱冷卻 / IEC',st(O.t-11,O.W),'k-cold'],['蒸汽加濕',(()=>{const W=O.W+5/1000;return st(tHW(O.h+5/1000*HG,W),W)})(),'k-rh'],
      ['絕熱加濕 / DEC',(()=>{const t=O.t-9;return st(t,Wtwb(t,O.wb))})(),'k-wb'],['冷卻除濕',st(O.t-10,O.W-4.5/1000),'k-cold'],['轉輪除濕',(()=>{const W=O.W-4.5/1000;return st(tHW(O.h+1,W),W)})(),'k-h'],
      ['加熱加濕',(()=>{const W=O.W+4/1000;return st(tHW(H(O.t+8,O.W)+4/1000*HG,W),W)})(),'k-mix'],['等溫除濕（組合）',st(O.t,O.W-4.5/1000),'k-ink']];
    dirs.forEach(([n,E,k])=>{o+=Ar(c,O,E,k,n)});
    o+=Pt(c,O,'k-hot','O',-10,-12,'end',7);
    res=`<table class="rt"><thead><tr><th>方向</th><th>過程</th><th class="n">SHF</th></tr></thead><tbody>
    <tr><td>→ / ←</td><td>顯熱加熱 / 冷卻</td><td class="n">1.0</td></tr><tr><td>↑</td><td>蒸汽加濕</td><td class="n">≈ 0</td></tr>
    <tr><td>↖</td><td>絕熱加濕（等焓）</td><td class="n">Δh ≈ 0</td></tr><tr><td>↙</td><td>冷卻除濕</td><td class="n">0.5–0.9</td></tr>
    <tr><td>↘</td><td>轉輪除濕</td><td class="n">負值</td></tr><tr><td>↗</td><td>加熱加濕</td><td class="n">0–1</td></tr></tbody></table>`;
    $('p-hint').textContent='以起點 O 為中心的處理方向羅盤。拖曳 O 可看到在不同起點時，等濕球線（絕熱加濕）的斜率會略有變化。';
  }else{
    const r=d.calc(O,pv),E=r.E;
    o+=(r.ex||'');
    o+=Ar(c,O,E,'k-cold');
    o+=Pt(c,O,'k-hot','O',-10,-12,'end',7)+Pt(c,E,'k-cold',pk==='mix'?'M':'E',10,E.W>O.W?-10:18,'start',6);
    const m=cmh/3600/(pk==='mix'?(pv.x*O.v+(1-pv.x)*r.B.v):O.v);
    const B=r.B,base=pk==='mix'?null:O;
    const dh=E.h-O.h,dW=E.W-O.W,Ql=m*dW*2501,Qt=m*dh,Qs=Qt-Ql;
    const row=(n,s)=>`<tr><td>${n}</td><td class="n">${f(s.t)}</td><td class="n">${f(s.rh,0)}</td><td class="n">${f(g(s.W),1)}</td><td class="n">${f(s.h)}</td><td class="n">${f(s.wb)}</td><td class="n">${f(s.dp)}</td></tr>`;
    res=`<div class="scroll"><table class="rt"><thead><tr><th>點</th><th class="n">DB</th><th class="n">RH%</th><th class="n">W</th><th class="n">h</th><th class="n">WB</th><th class="n">DP</th></tr></thead><tbody>${row(pk==='mix'?'A':'O',O)}${B?row('B',B):''}${row(pk==='mix'?'M':'E',E)}</tbody></table></div>`;
    if(pk==='mix')res+=ro([['混合後乾球',f(E.t),'°C'],['混合後 RH',f(E.rh,0),'%']]);
    else res+=ro([['總熱 Qt',f(Qt),'kW'],[dW>=0?'加濕水量':'冷凝水量',f(Math.abs(m*dW*3600)),'kg/h']])+kv([['顯熱 Qs',f(Qs),'kW'],['潛熱 Ql',f(Ql),'kW'],['冷凍噸',f(Math.abs(Qt)/3.517),'RT'],['過程 SHF = Qs / Qt',Math.abs(Qt)>.05?f(Qs/Qt,2):'—',''],['乾空氣質量流率 ṁ',f(m,2),'kg/s']]);
    if(r.zone)res+=`<div class="alert mid"><b>${r.zone}</b></div>`;
    if(r.warn)res+=`<div class="alert bad">${r.warn}</div>`;
    $('p-hint').textContent='紅點 O 為起點（可拖曳），藍點為處理後狀態；正值為加入空氣的熱量，負值為從空氣移除。';
  }
  c.over.innerHTML=o;$('p-res').innerHTML=res;
}
renders.push(prRun);

prSel('all');
}});
