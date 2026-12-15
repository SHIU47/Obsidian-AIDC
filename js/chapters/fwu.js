/* 模組：FWU 風牆 */
HV.concept({id:'fanarray',name:'風扇陣列 Fan array / N+1',home:'fwu',desc:'多顆 EC 風扇並聯，壞一顆由其餘升速補上；全數低速運轉比 N 台全速省電'});
HV.concept({id:'aisledp',name:'冷熱通道壓差控制',home:'fwu',desc:'以冷通道對熱通道（或機房）微正壓控制風扇轉速，風量跟著 IT 走'});
HV.mod({id:'fwu',links:['coil','chiller','containment','crah','pump','vfd'],concepts:['dp','shf','fanarray','aisledp','affinity'],sys:'air',dom:['dc'],order:50,name:'FWU 風牆',short:'FWU 風牆',desc:'EC 風扇陣列 + 高溫冰水乾盤管：風量、N+1、盤管 approach 與露點',
html:`<div class="band">
<div class="intro">
<div><h2>FWU 風牆：一整面風扇陣列加乾盤管，把熱通道的熱帶回冰水</h2>
<p>風牆（Fan Wall Unit）把冷卻盤管與數顆到十多顆 EC 風扇做成一面牆，放在機房側邊的設備廊道，直接對整個機房送風。IT 負載幾乎全是顯熱，所以盤管用高溫冰水、維持<b>乾盤管</b>（不結露），送風量由 IT 顯熱與送回風溫差決定。調整下方條件，看風量、風扇負載率、冰水量與露點檢核如何變化。</p></div>
<div class="key">Q [kW] = 1.21 × V [m³/s] × ΔT [K]</div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>回風溫度由氣流管理決定</b>送回風溫差取決於 IT 出風和通道封閉；旁通一多，溫差變小，風量就暴增。</div>
  <div><b>乾盤管加終阻選風扇</b>冰水供水要高於機房露點，盤管才不結露；風扇全壓要用濾網終阻計算，不是初阻。</div>
  <div><b>N+1 全部並聯降速</b>風扇陣列 N+1、台數 N+1 和負載裕度不要三層疊加；正常時全部風扇一起低速跑最省電。</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="fwu-sec" viewBox="0 0 640 300" role="img" aria-label="風牆與冷熱通道剖面示意"></svg></div>
<p class="hint">剖面示意：風牆在左側設備廊道，回風由天花板回風層（或熱通道煙囪）回到風牆上方，經盤管冷卻後由風扇陣列送入機房冷區；機櫃之間為封閉熱通道。</p>
<div class="scroll"><svg id="fwu-fans" viewBox="0 0 640 210" role="img" aria-label="單台風牆風扇陣列負載率"></svg></div>
<p class="hint">單台風牆的風扇陣列：數字為每顆風扇相對最大風量的負載率。綠色 &lt; 85%、黃色 85–100%、紅色 &gt; 100%（做不到）。灰色叉號為故障風扇。</p>
</div>
<div class="card">
<div class="grp"><h4>負載與空氣側</h4>
<label class="sl"><span class="r"><span>IT 顯熱負載（整個機房）</span><output id="fwu-o1"></output></span><input type="range" id="fwu-q" min="200" max="5000" step="50" value="1600"></label>
<label class="sl"><span class="r"><span>送風溫度 Tsa（冷區）</span><output id="fwu-o2"></output></span><input type="range" id="fwu-ts" min="18" max="32" step="0.5" value="25"></label>
<label class="sl"><span class="r"><span>回風溫度 Tra（熱通道回風）</span><output id="fwu-o3"></output></span><input type="range" id="fwu-tr" min="28" max="45" step="0.5" value="37"></label>
<label class="sl"><span class="r"><span>機房露點 DP</span><output id="fwu-o4"></output></span><input type="range" id="fwu-dp" min="4" max="20" step="0.5" value="12"></label>
</div>
<div class="grp"><h4>風牆配置</h4>
<label class="sl"><span class="r"><span>風牆台數（全部運轉）</span><output id="fwu-o5"></output></span><input type="range" id="fwu-nu" min="2" max="12" step="1" value="5"></label>
<label class="sl"><span class="r"><span>每台風扇顆數</span><output id="fwu-o6"></output></span><input type="range" id="fwu-fc" min="4" max="16" step="1" value="10"></label>
<label class="sl"><span class="r"><span>單顆風扇最大風量</span><output id="fwu-o7"></output></span><input type="range" id="fwu-fv" min="4000" max="20000" step="500" value="12000"></label>
<div class="seg" id="fwu-fail" style="margin:6px 0 0"><button data-f="0" aria-pressed="true">全部正常</button><button data-f="1" aria-pressed="false">每台壞 1 顆風扇</button><button data-f="2" aria-pressed="false">停 1 台風牆</button></div>
</div>
<div class="grp"><h4>冰水側</h4>
<label class="sl"><span class="r"><span>冰水供水 CHWS</span><output id="fwu-o8"></output></span><input type="range" id="fwu-cs" min="7" max="26" step="0.5" value="20"></label>
<label class="sl"><span class="r"><span>冰水回水 CHWR</span><output id="fwu-o9"></output></span><input type="range" id="fwu-cr" min="12" max="38" step="0.5" value="30"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-fw="1600,25,37,12,5,10,12000,20,30">高溫冰水設計</button><button class="chip" data-fw="1600,22,32,12,5,10,12000,7,12">傳統 7/12 °C 冰水</button><button class="chip" data-fw="1600,27,42,14,5,10,12000,24,36">高回風 + 24 °C 冰水</button><button class="chip" data-fw="2400,25,35,12,4,8,20000,20,30">風量不足</button>
</div></div>
<div class="grp"><h4>計算結果</h4><div id="fwu-ro"></div></div>
<div class="grp"><h4>檢核</h4><div class="prot" id="fwu-chk"></div>
<p class="note">檢核門檻為教學示意（盤管 approach、風扇負載率），實際以原廠選型軟體與規格為準。</p></div>
</div>
</div>

<div class="sec">
<h3>算一次給你看：1,600 kW 機房、5 台風牆</h3>
<p class="lead">用上方計算機的預設值（高溫冰水設計）。</p>
<div class="doc">
<ol class="flow">
<li><b>風量</b>送風 25 °C、回風 37 °C，ΔT 12 K：1,600 ÷（1.21 × 12）＝ 110 m³/s，約 <b>397,000 m³/h</b>（計算機用實際空氣密度算約 402,000）。</li>
<li><b>每台</b>5 台平均分擔，每台約 80,400 m³/h、320 kW。</li>
<li><b>風扇負載率</b>每台 10 顆、每顆最大 12,000 m³/h，共 120,000 m³/h，負載率 <b>67%</b>，有餘裕。</li>
<li><b>冰水</b>20 °C 供、30 °C 回，冰水量 1,600 ÷（1.163 × 10）＝ <b>137.6 m³/h</b>。供水 20 °C 比露點 12 °C 高 8 K，是乾盤管。</li>
<li><b>盤管 approach</b>送風 25 − 供水 20 ＝ 5 K，大於 3 K，盤管大小合理。</li>
</ol>
<div class="call warn"><b>按「傳統 7/12 °C 冰水」看看</b>冰水 7 °C 低於露點 12 °C，盤管會結露除濕，不再是乾盤管。冰水溫差只有 5 K，冰水量也加倍到約 275 m³/h。</div>
<div class="call warn"><b>按「風量不足」</b>2,400 kW、ΔT 只有 10 K、4 台每台 8 顆，風扇負載率要 113%，做不到。要加台數、加風扇，或想辦法把送回風溫差拉大。</div>
</div>
</div>

<div class="sec">
<h3>風牆和傳統機房空調差在哪</h3>
<p class="lead">風牆不是「放大的 CRAH」。它把空調設備移出機房、用整面牆送低速大風量，配合封閉熱通道，讓送風溫度、回風溫度與冰水溫度都可以往上拉。</p>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>EC 風扇陣列</h4><div class="dir">多顆小風扇取代一兩顆大風車</div><p>每顆風扇自帶 EC 馬達與驅動器，可個別更換。陣列中壞一顆，其餘升速補足風量，所以 N+1 可以做在「風扇」這一層，而不只是「整台空調」。</p><div class="eq">全部風扇一起降速運轉：功率 ∝ 每顆風量³ × 顆數，N+1 顆一起跑比 N 顆全速約省 1 − (N/(N+1))²。</div></div>
<div class="lc" style="--c:var(--dp)"><h4>乾盤管顯熱冷卻</h4><div class="dir">冰水供水 &gt; 機房露點</div><p>IT 負載幾乎沒有潛熱，盤管只需做顯熱。冰水供水溫度高於機房露點，盤管表面不結露，不必除濕、也不會因除濕把冰水溫度拉低。</p><div class="eq">冰水溫度能提高，冰水機揚程就降、自然冷卻時數就增加（見 <a href="#chiller">冰水機</a>）。</div></div>
<div class="lc" style="--c:var(--h)"><h4>大面積、低面風速</h4><div class="dir">盤管與濾網面積大</div><p>整面牆的迎風面積大，盤管面風速可壓低，空氣側壓損小、風扇耗電低；但盤管在設備廊道佔用的建築深度與高度要在建築設計時就保留。</p><div class="eq">面風速 = 風量 / 盤管迎風面積；選型以原廠軟體為準，常見設計值見「設計選型」分頁。</div></div>
<div class="lc" style="--c:var(--hot)"><h4>冷熱通道與回風路徑</h4><div class="dir">熱通道封閉 → 天花板回風</div><p>常見配置是機房內為冷區、熱通道封閉並以煙囪或天花板回風層接回風牆上方。熱空氣不回混，回風溫度高，盤管才有足夠溫差。</p><div class="eq">旁通（冷風沒經過機櫃直接回去）讓回風變冷；回流（熱風繞回機櫃前）讓進風變熱。詳見 <a href="#containment">冷熱通道封閉</a>。</div></div>
<div class="lc" style="--c:var(--ok)"><h4>控制：溫度歸水閥、壓差歸風扇</h4><div class="dir">兩個迴路分開</div><p>送風溫度由冰水控制閥維持；風扇轉速則追「冷通道對熱通道的壓差」（或機櫃進風溫度），讓總風量跟著 IT 的實際風量走。</p><div class="eq">壓差設定只要微正壓，太高會從機櫃縫隙大量旁通、白耗風扇功率。</div></div>
<div class="lc" style="--c:var(--warn)"><h4>建築一體化</h4><div class="dir">風牆是建築的一部分</div><p>設備廊道寬度（風扇抽換、盤管抽換）、回風層高度、樓板開口、冰水管進出與漏水防護、維修動線都由建築決定。後期才放風牆，常見廊道不夠深或盤管拆不出來。</p></div>
</div></div>

<div class="sec">
<h3>冰水溫度、送風溫度與露點的關係</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>溫度</th><th>由什麼決定</th><th>與誰比較</th><th>錯了會怎樣</th></tr></thead>
<tbody>
<tr><td><b>送風溫度 Tsa</b></td><td>IT 進風溫度要求（ASHRAE TC 9.9 建議 18–27 °C；A1 允許 15–32 °C）及案場 BOD</td><td>機櫃進風溫度（不是風牆出口溫度）</td><td>太低：冰水溫度被迫降低、浪費；太高：超出 IT 允許範圍、伺服器風扇升速</td></tr>
<tr><td><b>回風溫度 Tra</b></td><td>IT 的進出風溫差、封閉程度與旁通量</td><td>送風溫度 → 空氣側 ΔT</td><td>旁通大 → 回風偏低 → 空氣側 ΔT 小 → 同樣負載要更多風量</td></tr>
<tr><td><b>冰水供水 CHWS</b></td><td>送風溫度 − 盤管 approach</td><td>機房露點（必須高於露點）</td><td>低於露點：盤管結露、除濕、需排水盤與冷凝水排放，濕度被拉低</td></tr>
<tr><td><b>冰水回水 CHWR</b></td><td>盤管流量與面積</td><td>回風溫度（必須低於回風溫度）</td><td>水側 ΔT 越大泵浦越省，但盤管越大；低 ΔT 會讓冰水機與泵浦多開</td></tr>
</tbody></table></div>
<p class="note">露點在 W 固定時不隨乾球溫度改變，所以機房露點由外氣滲入、加濕與人員決定，風牆乾盤管既不加濕也不除濕。濕度控制若有需要，通常交給外氣處理設備（見 <a href="#mau">MAU</a>）。</p>
</div>

<div class="sec">
<h3>關鍵公式</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>風量</h4><div class="eq">V [m³/s] = Q [kW] / (1.21 × ΔT<sub>air</sub>)<br>V [m³/h] = 2,975 × Q / ΔT<sub>air</sub></div><p style="margin-top:8px">1.21 = ρ·cp（20 °C、海平面）。熱空氣密度較低，以送風狀態實際比容換算時風量會再多約 1–3%（本頁計算結果同時列出）。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>冰水量</h4><div class="eq">V<sub>w</sub> [m³/h] = Q [kW] / (1.163 × ΔT<sub>w</sub>)</div><p style="margin-top:8px">1,000 kW、ΔT 10 K → 86 m³/h。水側 ΔT 從 5 K 拉到 10 K，冰水量減半。</p></div>
<div class="lc" style="--c:var(--h)"><h4>盤管溫差（逆流）</h4><div class="eq">ΔT₁ = Tra − CHWR，ΔT₂ = Tsa − CHWS<br>LMTD = (ΔT₁ − ΔT₂) / ln(ΔT₁/ΔT₂)<br>UA = Q / LMTD</div><p style="margin-top:8px">ΔT₂ 就是送風端的 approach。approach 越小，UA 越大，代表排數越多或面積越大。</p></div>
</div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>先向 IT 和氣流管理確認顯熱負載和三個溫度；冰水高於露點；N+1 不要層層疊加；濾網用終阻選風扇；廊道留抽換深度</td><td><a href="#fwu/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>要有案場條件的淨顯冷量；風扇曲線要含停一顆風扇且濾網終阻的工作點；尺寸圖標出抽換空間</td><td><a href="#fwu/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>分段接縫和牆面穿孔全部密封；沖洗時盤管走旁通；施工期間不能無濾網運轉，清潔後才裝正式濾網</td><td><a href="#fwu/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>FAT 實測單顆風扇停機補償；單機試車比對空氣側和水側冷量；L5 假負載測停一台和斷電復電</td><td><a href="#fwu/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>空氣 ΔT 變小代表旁通變大，盤管 approach 變大代表積塵結垢；濾網看壓差換；補盲板比加大風量省電</td><td><a href="#fwu/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>1,600 kW、送回風溫差從 12 K 掉到 8 K，風量要增加多少？</p><div>風量和溫差成反比，要增加 50%，風扇耗電依三次方約變 3.4 倍。</div></div>
<div class="recall"><p>10 顆風扇裡 1 顆是備援，正常時應該 9 顆全速還是 10 顆一起轉？</p><div>10 顆一起降速。每顆約 90% 風量，總耗電約省 19%，壞一顆時其他升速補上。</div></div>
<div class="recall"><p>冰水供水 7 °C、機房露點 12 °C，風牆會怎樣？</p><div>盤管結露除濕，冷量被潛熱吃掉，機房變乾；應提高冰水溫度做乾盤管。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>風量 ＝ 顯熱 ÷（1.21 × ΔT），ΔT 越小風量越大。</li>
<li>冰水供水高於機房露點，維持乾盤管。</li>
<li>風扇選型用濾網終阻，不是初阻。</li>
<li>N+1 全部風扇一起低速運轉最省電。</li>
<li>廊道要留盤管和風扇的抽換空間。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
const ids=['fwu-q','fwu-ts','fwu-tr','fwu-dp','fwu-nu','fwu-fc','fwu-fv','fwu-cs','fwu-cr'];
let fail=0;
const ref=(()=>{const a=37-30,b=25-20;return (a-b)/Math.log(a/b)})(); // 基準 LMTD：回風 37/送風 25、冰水 20/30
function lmtd(a,b){if(a<=0||b<=0)return NaN;return Math.abs(a-b)<1e-6?a:(a-b)/Math.log(a/b)}
function run(){
  const [Q,ts,tr,dp,nu,fc,fv,cs,cr]=ids.map(id=>+$(id).value);
  out('fwu-o1',Q.toLocaleString()+' kW');out('fwu-o2',f(ts)+' °C');out('fwu-o3',f(tr)+' °C');out('fwu-o4',f(dp)+' °C');
  out('fwu-o5',nu+' 台');out('fwu-o6',fc+' 顆');out('fwu-o7',fv.toLocaleString()+' m³/h');out('fwu-o8',f(cs)+' °C');out('fwu-o9',f(cr)+' °C');
  const dTa=tr-ts,dTw=cr-cs;
  const W=Wpw(ps(dp)),mAir=Q/((1.006+1.86*W)*Math.max(dTa,0.1)),vAct=mAir*V(ts,W)*3600,vStd=Q/(1.21*Math.max(dTa,0.1))*3600;
  const units=fail===2?nu-1:nu,fans=fail===1?fc-1:fc;
  const perU=vAct/units,load=perU/(fans*fv)*100,loadN=vAct/nu/(fc*fv)*100;
  const Vw=dTw>0?Q/(1.163*dTw):NaN,L=lmtd(tr-cr,ts-cs),ua=Q/L,app=ts-cs;
  const fanSave=(1-((fc-1)/fc)**2)*100;
  // 檢核
  const C=[];const add=(n,d,s,v)=>C.push([n,d,s,v]);
  add('空氣側 ΔT','回風 − 送風；< 8 K 風量大增',dTa<=0?2:dTa<8?1:0,f(dTa)+' K');
  add('送風溫度 vs ASHRAE','建議 18–27 °C；27–32 °C 為 A1 允許',ts>32?2:ts>27?1:0,f(ts)+' °C');
  add('風扇負載率（目前情境）','> 85% 警告、> 100% 風量不足',load>100?2:load>85?1:0,f(load,0)+' %');
  add('盤管送風端 approach','Tsa − CHWS；< 3 K 盤管很大、< 1.5 K 不實際',app<=0?2:app<1.5?2:app<3?1:0,f(app)+' K');
  add('盤管回風端','Tra − CHWR 必須 > 0',tr-cr<=0?2:tr-cr<2?1:0,f(tr-cr)+' K');
  add('乾盤管（露點）','CHWS 須高於機房露點，餘裕 < 2 K 警告',cs<=dp?2:cs-dp<2?1:0,`CHWS ${f(cs)} / DP ${f(dp)} °C`);
  $('fwu-chk').innerHTML=C.map(([n,d,s,v])=>`<div class="${['','w','t'][s]}"><i></i><span><b>${n}</b><small>${d}</small></span><em>${['正常','注意','不成立'][s]} · ${v}</em></div>`).join('');
  const bad=C.filter(x=>x[2]===2).map(x=>x[0]);
  $('fwu-ro').innerHTML=ro([['總送風量',Math.round(vAct).toLocaleString(),'m³/h'],['冰水量',Number.isFinite(Vw)?f(Vw,1):'—','m³/h']])+
   kv([['標準式 1.21 計算風量',Math.round(vStd).toLocaleString(),'m³/h'],['每台風牆風量（目前情境）',Math.round(perU).toLocaleString(),'m³/h'],['每台風牆冷量（目前情境）',f(Q/units,0),'kW'],
   ['風扇負載率：正常 / 目前情境',`${f(loadN,0)} / ${f(load,0)}`,'%'],['N+1 顆一起降速 vs N 顆全速省電',f(fanSave,0),'%'],
   ['冰水 ΔT',f(dTw),'K'],['LMTD（逆流）',Number.isFinite(L)?f(L,2):'—','K'],['盤管 UA 需求（相對 25/37、20/30 基準）',Number.isFinite(L)?f(ref/L,2):'—','倍']])+
   (bad.length?`<div class="alert bad"><b>不成立：</b>${bad.join('、')}。${cs<=dp?'冰水供水低於露點，盤管會結露除濕，已不是乾盤管。':''}</div>`:C.some(x=>x[2]===1)?`<div class="alert mid">有項目進入注意區，選型時要特別確認。</div>`:`<div class="alert ok">各項檢核正常：乾盤管、風扇有餘裕。試試「停 1 台風牆」看 N+1 是否撐得住。</div>`);
  drawSec(ts,tr,cs,cr,vAct);drawFans(fc,load,loadN);
}
function drawSec(ts,tr,cs,cr,va){
  const hot='var(--hot)',cold='var(--cold)';
  let s=`<rect x="10" y="20" width="620" height="270" fill="none" stroke="var(--line)"/>`;
  s+=`<line x1="150" y1="88" x2="630" y2="88" stroke="var(--line)" stroke-width="2"/><text x="390" y="40" text-anchor="middle" font-size="12" fill="var(--mute)">天花板回風層</text>`;
  s+=`<line x1="10" y1="270" x2="630" y2="270" stroke="var(--ink)" stroke-width="2"/>`;
  // 風牆
  s+=`<rect x="30" y="30" width="110" height="240" rx="4" fill="var(--panel)" stroke="var(--line)"/><text x="85" y="285" text-anchor="middle" font-size="12" fill="var(--mute)">設備廊道（風牆）</text>`;
  for(let i=0;i<10;i++)s+=`<line x1="${54+i*2.2}" y1="110" x2="${54+i*2.2}" y2="262" stroke="${cold}" stroke-width="1" opacity=".7"/>`;
  s+=`<text x="60" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="${cold}">盤管</text>`;
  [135,180,225].forEach(y=>s+=`<circle cx="108" cy="${y}" r="16" fill="none" stroke="var(--ink)" stroke-width="1.6"/><path d="M108 ${y-12}q6 12 0 24M96 ${y}q12 -6 24 0" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`);
  s+=`<text x="108" y="104" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">風扇</text>`;
  // 機櫃與熱通道
  const rack=(x)=>`<rect x="${x}" y="150" width="40" height="120" fill="var(--panel)" stroke="var(--ink)"/>`+[0,1,2,3,4].map(k=>`<line x1="${x+4}" x2="${x+36}" y1="${162+k*22}" y2="${162+k*22}" stroke="var(--line)"/>`).join('');
  s+=rack(270)+rack(400)+`<rect x="310" y="150" width="90" height="120" fill="${hot}" fill-opacity=".12"/><path d="M310 150H330V88M400 150H380V88" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
  s+=`<text x="355" y="230" text-anchor="middle" font-size="12" font-weight="700" fill="${hot}">封閉熱通道</text>`;
  // 氣流
  const ar=(d,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="3" marker-end="url(#fwu-ah-${c===hot?'h':'c'})"/>`;
  s+=`<defs><marker id="fwu-ah-h" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${hot}"/></marker><marker id="fwu-ah-c" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${cold}"/></marker></defs>`;
  s+=ar('M128 230H255',cold)+ar('M590 230H455',cold)+ar('M355 200V100',hot)+ar('M355 62H160',hot)+ar('M60 62V100',hot);
  s+=`<text x="190" y="222" text-anchor="middle" font-size="13" font-weight="700" fill="${cold}">送風 ${f(ts)} °C</text>`;
  s+=`<text x="520" y="222" text-anchor="middle" font-size="12" fill="${cold}">冷區（機房）</text>`;
  s+=`<text x="255" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="${hot}">回風 ${f(tr)} °C</text>`;
  s+=`<text x="520" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">總風量 ${Math.round(va).toLocaleString()} m³/h</text>`;
  s+=`<text x="520" y="150" text-anchor="middle" font-size="12" fill="var(--mute)">冰水 ${f(cs)} → ${f(cr)} °C</text>`;
  $('fwu-sec').innerHTML=s;
}
function drawFans(fc,load,loadN){
  const cols=Math.ceil(fc/2),cw=Math.min(90,560/cols),x0=320-cw*cols/2;
  let s=`<text x="20" y="22" font-size="13" font-weight="700" fill="var(--ink)">單台風牆風扇陣列（${fc} 顆）</text>`;
  for(let i=0;i<fc;i++){
    const r=i%2,c=Math.floor(i/2),cx=x0+cw*c+cw/2,cy=70+r*90,rad=Math.min(34,cw/2-6);
    const dead=fail===1&&i===fc-1;
    const lv=load,col=dead?'var(--mute)':lv>100?'var(--hot)':lv>85?'var(--warn)':'var(--ok)';
    s+=`<circle cx="${cx}" cy="${cy}" r="${rad}" fill="${col}" fill-opacity="${dead?.12:.2}" stroke="${col}" stroke-width="2"/>`;
    s+=dead?`<path d="M${cx-rad*.5} ${cy-rad*.5}L${cx+rad*.5} ${cy+rad*.5}M${cx+rad*.5} ${cy-rad*.5}L${cx-rad*.5} ${cy+rad*.5}" stroke="var(--mute)" stroke-width="3"/>`
      :`<text x="${cx}" y="${cy+5}" text-anchor="middle" font-size="${cw<60?11:13}" font-weight="700" fill="var(--ink)">${f(lv,0)}%</text>`;
  }
  if(fail===2)s+=`<text x="620" y="22" text-anchor="end" font-size="12" fill="var(--hot)">另一台風牆停機，其餘每台負載率 ${f(load,0)}%</text>`;
  $('fwu-fans').innerHTML=s;
}
ids.forEach(id=>$(id).addEventListener('input',run));
$('fwu-fail').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fail=+b.dataset.f;$('fwu-fail').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));run()});
document.querySelectorAll('[data-fw]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.fw.split(',');ids.forEach((id,i)=>$(id).value=v[i]);run()}));
run();
}});
