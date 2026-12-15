/* 模組：BMS / DDC 控制系統 */
HV.mod({id:'bms',links:['chiller','cdu','pressure'],concepts:['bmspid','bmsseq','lowdt'],sys:'mep',dom:['dc','cr'],order:30,name:'BMS / DDC 控制系統',short:'BMS / DDC',desc:'序控、PID 迴路、IO 點表規劃、通訊協定與警報趨勢',
html:`<div class="band">
<div class="intro">
<div><h2>BMS / DDC 控制：讓冷源與末端系統穩定的神經中樞</h2>
<p>資料中心與無塵室的空調系統靠 DDC（直接數位控制器）與 BMS（建築管理系統）串聯。控制品質的好壞，取決於<b>PID 迴路是否穩定不震盪</b>、<b>安全連鎖是否走硬接點</b>，以及<b>加卸載序控是否避免短週期啟停</b>。</p></div>
<div class="key">安全連鎖走硬接點 · 監視與最佳化走通訊</div>
</div>

<div class="keys" style="margin-top:18px">
  <div><b>保護走硬接點，監視走通訊</b>急停、火警、氣體洩漏和斷流開關要用實體接線直接連鎖；運轉數據、警報和設定值寫入才走 BACnet 或 Modbus。</div>
  <div><b>關鍵迴路要能獨立運轉</b>冰機群控、CDU 和壓差控制放在區域 PLC 或 DDC，BMS 主機斷線時冷卻照樣不中斷。</div>
  <div><b>序控要防短週期啟停</b>加機、卸機靠遲滯、延遲計時和最小運轉時間，不是溫度一變就開關。</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="bms-svg" class="chart" viewBox="0 0 680 400" role="img" aria-label="PID 階躍響應模擬圖"></svg></div>
<p class="hint">PID 階躍響應模擬（設定值由 0% 階躍至 60% 目標位置，含 5 秒感測與傳輸延遲；超調、誤差與振幅都以設定值的百分比表示，如冰水閥或壓差迴路）。藍線為系統實際反應（PV），虛線為目標設定值（SP），橘線為控制器輸出（OP）。觀察 Kp 過大時的震盪與純 P 控制的穩態誤差。</p>
</div>
<div class="card">
<div class="grp"><h4>PID 控制參數與系統特性</h4>
<label class="sl"><span class="r"><span>比例增益 Kp</span><output id="bms-okp"></output></span><input type="range" id="bms-kp" min="0.2" max="4.0" step="0.1" value="1.4"></label>
<label class="sl"><span class="r"><span>積分時間 Ti（0 = 關閉積分）</span><output id="bms-oti"></output></span><input type="range" id="bms-ti" min="0" max="120" step="2" value="28"></label>
<label class="sl"><span class="r"><span>微分時間 Td</span><output id="bms-otd"></output></span><input type="range" id="bms-td" min="0" max="20" step="0.5" value="2"></label>
<label class="sl"><span class="r"><span>系統時間常數 τ（熱惰性/延遲）</span><output id="bms-otau"></output></span><input type="range" id="bms-tau" min="5" max="45" step="1" value="18"></label>
<div class="tg" style="margin:6px 0 0">
<button class="chip" data-bms="0.8,0,0,18">純 P 控制（有誤差）</button>
<button class="chip" data-bms="1.4,28,0,18">PI 標準調校（冰水閥）</button>
<button class="chip" data-bms="3.2,12,0,22">Kp 過大（震盪發散）</button>
<button class="chip" data-bms="1.8,20,4.5,12">PID 快速反應（壓差）</button>
</div></div>
<div class="grp"><h4>響應指標</h4><div id="bms-ro"></div></div>
<div class="grp"><div id="bms-status"></div></div>
</div>
</div>

<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">這一章的計算只用到這幾個觀念。</p>
<div class="grid3">
<div class="lc" style="--c:var(--brand)"><h4>SP / PV / OP</h4><div class="dir">設定值 / 實際值 / 輸出</div><p>SP 是你要的值，例如冰水供水 15 °C；PV 是感測器量到的值；OP 是控制器給閥門或變頻器的開度。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>P 比例</h4><div class="dir">誤差越大，動作越大</div><p>反應快，但只靠 P 永遠會差一點（穩態誤差）。Kp 太大會讓閥門來回擺動。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>I 積分</h4><div class="dir">把殘留的誤差慢慢補掉</div><p>只要還有誤差就繼續修正，直到 PV 等於 SP。Ti 越短作用越強，但也越容易衝過頭。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>D 微分</h4><div class="dir">看誤差變多快，提早踩煞車</div><p>適合反應快、雜訊小的壓差或風量迴路。溫度訊號有雜訊時 D 會讓閥門抖動，所以溫度迴路多用 PI。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>純延遲</h4><div class="dir">輸出改了，量測過一陣子才看到</div><p>感測器位置、管路長度和通訊都會造成延遲。延遲越長，Kp 越不能大，否則一定震盪。</p></div>
<div class="lc" style="--c:var(--h)"><h4>硬接點 / 通訊點</h4><div class="dir">實體接線 / 網路傳的資料</div><p>硬接點在網路斷線時仍有效，用在保護連鎖；通訊點量多又便宜，用在監視、趨勢和最佳化。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>溫度迴路用 PI 加防積分飽和，壓差迴路可加一點 D；保護一律走硬接點。</div>
</div>
<div class="sec">
<h3>看一次給你看：四種調校的差別</h3>
<p class="lead">用上方 PID 模擬的四個預設按鈕。設定值從 0% 階躍到 60%，模型含 5 秒的感測與傳輸延遲。</p>
<div class="doc">
<ol class="flow">
<li><b>純 P 控制</b>Kp 0.8、沒有積分：PV 停在設定值的一半左右，穩態誤差約 <b>56%</b>。這就是只用 P 消不掉的誤差。</li>
<li><b>PI 標準調校</b>Kp 1.4、Ti 28 s：幾乎不超調，約 1.5 分鐘內穩定在 ±3%。冰水閥這種慢迴路用這種調法。</li>
<li><b>Kp 過大</b>Kp 3.2、Ti 12 s：PV 一直上下擺，尾段振幅約設定值的三成，<b>沒有收斂</b>。現場就是閥門和變頻器來回動作、壽命縮短。</li>
<li><b>PID 快速反應</b>Kp 1.8、Ti 20 s、Td 4.5 s、時間常數 12 s：不超調，約 50 秒穩定。壓差這種反應快的迴路可以加 D。</li>
</ol>
<div class="call"><b>IO 試算怎麼用</b>輸入各類淨點數和備用率，結果是每一類各自無條件進位後的點數。備用率要每面控制盤、每一類分開算，不能全案加總後才算。</div>
</div>
</div>

<div class="sec">
<h3>PID 三項作用：為什麼冰水閥少用 D、壓差可用 D</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>P（比例 Proportional）</h4><div class="dir">依「目前誤差」比例輸出</div>
<p>Kp 越大反應越快，但永遠消不掉「穩態誤差（Offset）」；Kp 太大會讓閥門或變頻器來回大幅震盪（Hunting），縮短致動器壽命。</p>
<div class="eq">u<sub>P</sub> = K<sub>p</sub> · e(t)</div></div>
<div class="lc" style="--c:var(--ok)"><h4>I（積分 Integral）</h4><div class="dir">累積「過去誤差」消除殘差</div>
<p>只要有誤差存在就持續修正輸出，直到 PV 真正等於 SP（穩態誤差 = 0）。Ti 越小積分作用越強，但也更容易超調或低頻震盪；閥門飽和時需防積分飽和（Anti-windup）。</p>
<div class="eq">u<sub>I</sub> = (K<sub>p</sub> / T<sub>i</sub>) ∫ e(t) dt</div></div>
<div class="lc" style="--c:var(--hot)"><h4>D（微分 Derivative）</h4><div class="dir">預判「誤差變化率」抑制超調</div>
<p>在系統剛衝過頭前先踩煞車，適合反應快、雜訊小的壓差或風量控制；但溫度/流量感測器若有高頻雜訊，D 項會放大雜訊導致閥門抖動，故溫度迴路多採 PI 控制。</p>
<div class="eq">u<sub>D</sub> = K<sub>p</sub> · T<sub>d</sub> · (de/dt)</div></div>
</div>
</div>

<div class="sec">
<h3>DDC IO 點數與備用率規劃試算</h3>
<div class="work">
<div class="card">
<div class="grp"><h4>輸入各類設備所需點數（不含備用）</h4>
<label class="sl"><span class="r"><span>AI 類比輸入（溫度/壓力/流量 4-20mA）</span><output id="bms-oai"></output></span><input type="range" id="bms-ai" min="0" max="60" step="1" value="18"></label>
<label class="sl"><span class="r"><span>AO 類比輸出（比例閥/VFD 頻率 0-10V）</span><output id="bms-oao"></output></span><input type="range" id="bms-ao" min="0" max="30" step="1" value="6"></label>
<label class="sl"><span class="r"><span>DI 數位輸入（運轉/跳脫/壓差開關）</span><output id="bms-odi"></output></span><input type="range" id="bms-di" min="0" max="80" step="1" value="32"></label>
<label class="sl"><span class="r"><span>DO 數位輸出（啟停命令/電磁閥）</span><output id="bms-odo"></output></span><input type="range" id="bms-do" min="0" max="40" step="1" value="14"></label>
<label class="sl"><span class="r"><span>規範要求備用點率</span><output id="bms-osp"></output></span><input type="range" id="bms-sp" min="10" max="30" step="5" value="20"></label>
</div>
</div>
<div class="card">
<div class="grp"><h4>IO 規劃結果（各類無條件進位）</h4><div id="bms-ioro"></div></div>
<div class="grp"><h4>硬接點 vs 通訊點分工原則</h4>
<ul style="margin:6px 0 0;padding-left:18px;font-size:13.5px;line-height:1.6">
<li><b>硬接點（Hardwired）</b>：急停、火災/氣體洩漏連鎖、冰機/泵浦斷流開關、主機強制啟停、總故障訊號。通訊斷線時仍須確保保護有效。</li>
<li><b>通訊點（BACnet / Modbus）</b>：內部電流、冷媒高低壓、運轉時數、警報代碼、歷史趨勢與節能最佳化設定值寫入。</li>
</ul>
</div>
</div>
</div>
</div>

<div class="sec">
<h3>冰水機群控序控：加機、卸機與防短循環</h3>
<p class="lead">冰水機頻繁啟停會燒毀壓縮機馬達或破壞油膜；序控的核心不是「溫度一變就開關」，而是<b>遲滯（Deadband）＋ 延遲計時器（Timer）＋ 最小運轉/停機時間</b>。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>序控動作</th><th>常見觸發條件</th><th>防呆與保護機制</th></tr></thead>
<tbody>
<tr><td><b>加機（Stage Up）</b></td><td>運轉中主機平均電流 / 負載率 &gt; 85–90% 持續 10–15 分鐘，或冰水總管供水溫度高於設定 +1.0 K 持續設定時間 <span class="tag">經驗值</span></td><td>先確認備援冷卻水泵與冰水泵啟動並建立流量後，才發送主機啟動訊號</td></tr>
<tr><td><b>卸機（Stage Down）</b></td><td>運轉中主機平均負載率 &lt; 40–45%（或低於減機後單機可承擔上限減去遲滯）持續 15–20 分鐘 <span class="tag">經驗值</span></td><td>確保主機已達「最小運轉時間」（常見 15–30 分鐘），卸機後關主機再延時停水泵</td></tr>
<tr><td><b>輪替（Lead/Lag）</b></td><td>依累積運轉時數自動輪替主從順序（如每週或時數差達設定值切換）</td><td>避免備援機長期閒置卡死；切換時先啟新機穩定後再停舊機（先加後減）</td></tr>
<tr><td><b>通訊斷線保護</b></td><td>BMS 主機與區域 DDC 斷線超過設定秒數（如 60 秒）</td><td>DDC 執行本地端獨立邏輯（Standalone），維持最後安全設定或切換至備援模式</td></tr>
</tbody></table></div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>劃清管理、控制、現場三層網路；保護走硬接點；每面盤四類點各留 15–20% 備用；定義斷線和復電的 Fail-safe</td><td><a href="#bms/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>逐盤實算備用率；SOO 要含 4–20 mA 斷線、通訊中斷和復電序控；核對感測器直管段、插深和精度</td><td><a href="#bms/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>強弱電分管；遮蔽層只在控制盤側一點接地；RS-485 菊花鏈、兩端 120 Ω；電動閥執行器朝上</td><td><a href="#bms/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>L3 點對點 100% 通過；L4 先測硬接點保護再調 PID；拔線驗證 Fail-safe 和跳機備援切換</td><td><a href="#bms/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>每天清手動強制點和無效警報；用趨勢圖抓輸出飽和或微幅震盪；任何修改都走 MOC 並異地備份</td><td><a href="#bms/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>冰水閥迴路用純 P 控制，Kp 調不大，會有什麼現象？</p><div>PV 一直停在設定值附近但差一截，消不掉。要加積分（Ti > 0）。</div></div>
<div class="recall"><p>急停和冰機斷流開關可以只用 BACnet 傳給 BMS 嗎？</p><div>不行。網路斷線時保護就失效，一定要走硬接點直接連鎖。</div></div>
<div class="recall"><p>RS-485 的 Modbus RTU 可以從主幹拉星狀分支到各設備嗎？</p><div>不行。要菊花鏈串接，兩端加 120 Ω 終端電阻，否則訊號反射、通訊不穩。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>保護連鎖走硬接點，監視和最佳化走通訊。</li>
<li>溫度迴路用 PI，壓差迴路可以加 D。</li>
<li>Kp 太大或延遲太長，迴路會持續震盪。</li>
<li>序控靠遲滯、延遲和最小運轉時間防短週期。</li>
<li>備用點要每面盤、每一類分開預留。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
function bmsPidRun(){
  const Kp=+$('bms-kp').value,Ti=+$('bms-ti').value,Td=+$('bms-td').value,tau=+$('bms-tau').value;
  out('bms-okp',f(Kp,1));
  out('bms-oti',Ti===0?'關閉 (∞)':Ti+' s');
  out('bms-otd',f(Td,1)+' s');
  out('bms-otau',tau+' s');
  // Simulate 2nd-order + lag discrete system over 0..180s, dt=0.5s
  const dt=0.5,N=360,sp=60,dead=5;const opBuf=[];
  let pv=0,v=0,integ=0,prevErr=sp,op=0;
  const pvs=[],ops=[];
  let maxPv=0,settle=-1;
  for(let i=0;i<=N;i++){
    const err=sp-pv;
    const deriv=(i===0)?0:(err-prevErr)/dt;
    let rawOp=Kp*err+(Ti>0?Kp/Ti*integ:0)+Kp*Td*deriv;
    op=Math.max(0,Math.min(100,rawOp));
    // Anti-windup
    if(Ti>0&&((rawOp>=100&&err>0)||(rawOp<=0&&err<0))){
      // hold integral
    }else if(Ti>0){
      integ+=err*dt;
    }
    prevErr=err;
    // Plant dynamics: second-order lag with time constant tau
    opBuf.push(op);const nd=Math.round(dead/dt);const opD=opBuf.length>nd?opBuf[opBuf.length-1-nd]:0;
    const a=(opD-pv)/tau;
    v+=(a-v*1.15)/(tau*0.25)*dt;
    pv+=v*dt;
    if(!isFinite(pv)||pv>250)pv=250;
    if(pv<0)pv=0;
    pvs.push(pv);
    ops.push(op);
    if(pv>maxPv)maxPv=pv;
  }
  const steady=pvs[N];
  const ssErr=Math.abs(sp-steady)/sp*100;
  const os=Math.max(0,maxPv-sp)/sp*100;
  // Find settling time within +-2% of steady or SP
  for(let i=N;i>=0;i--){
    if(Math.abs(pvs[i]-sp)>0.03*sp){settle=(i+1)*dt;break;}
  }
  if(settle<0)settle=0;
  // Check oscillation at tail
  let tailMin=1e9,tailMax=-1e9;
  for(let i=Math.floor(N*0.7);i<=N;i++){if(pvs[i]<tailMin)tailMin=pvs[i];if(pvs[i]>tailMax)tailMax=pvs[i];}
  const osc=(tailMax-tailMin)/sp*100;

  const X0=60,X1=650,Y0=30,Y1=340;
  const px=i=>X0+(i/N)*(X1-X0);
  const py=val=>Y1-Math.min(140,Math.max(0,val))/140*(Y1-Y0);
  let s=`<path class="ax" d="M${X0} ${Y0}V${Y1}H${X1}"/>`;
  for(let yv=0;yv<=140;yv+=20){
    const yy=py(yv);
    s+=`<line x1="${X0}" x2="${X1}" y1="${yy}" y2="${yy}" stroke="var(--grid2)"/><text class="tk" x="${X0-8}" y="${yy+4}" text-anchor="end">${yv}%</text>`;
  }
  for(let t=0;t<=180;t+=30){
    const xx=px(t/dt);
    s+=`<line x1="${xx}" x2="${xx}" y1="${Y0}" y2="${Y1}" stroke="var(--grid2)"/><text class="tk" x="${xx}" y="${Y1+16}" text-anchor="middle">${t}s</text>`;
  }
  // SP line
  s+=`<line x1="${X0}" x2="${X1}" y1="${py(sp)}" y2="${py(sp)}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="6 4"/>`;
  s+=`<text class="o-sm" x="${X1-4}" y="${py(sp)-6}" text-anchor="end">設定值 SP = 60%</text>`;
  // OP curve
  const opPath=ops.map((val,i)=>`${i===0?'M':'L'}${px(i).toFixed(1)},${py(val).toFixed(1)}`).join('');
  s+=`<path d="${opPath}" fill="none" stroke="var(--hot)" stroke-width="1.6" opacity="0.65"/>`;
  // PV curve
  const pvPath=pvs.map((val,i)=>`${i===0?'M':'L'}${px(i).toFixed(1)},${py(val).toFixed(1)}`).join('');
  s+=`<path d="${pvPath}" fill="none" stroke="var(--cold)" stroke-width="2.8"/>`;
  s+=`<text class="at" x="${(X0+X1)/2}" y="382" text-anchor="middle">時間（秒）</text>`;
  s+=`<text class="at" x="18" y="${(Y0+Y1)/2}" text-anchor="middle" transform="rotate(-90 18 ${(Y0+Y1)/2})">百分比（%）</text>`;
  // Legend
  s+=`<line x1="80" y1="18" x2="105" y2="18" stroke="var(--cold)" stroke-width="3"/><text class="tk" x="110" y="22">PV 實際值</text>`;
  s+=`<line x1="190" y1="18" x2="215" y2="18" stroke="var(--hot)" stroke-width="2"/><text class="tk" x="220" y="22">OP 輸出</text>`;
  $('bms-svg').innerHTML=s;

  $('bms-ro').innerHTML=ro([
    ['超調量 Overshoot',f(os,1),'%'],
    ['穩態誤差 Offset',osc>5?'震盪中':f(ssErr,1),osc>5?'':'%']
  ])+kv([
    ['尾段振幅',f(osc,1),'%'],
    ['安定時間 (±3%)',osc>5?'未收斂':(settle>=180?'>180 s':f(settle,0)+' s'),'']
  ]);

  let stHtml='';
  if(osc>5){
    stHtml=`<div class="alert bad"><b>迴路持續震盪（Hunting）：</b>Kp 過大或 Ti 過短，閥門與變頻器將反覆動作磨損。請降低 Kp 或拉長積分時間 Ti。</div>`;
  }else if(Ti===0&&ssErr>3){
    stHtml=`<div class="alert mid"><b>存在穩態誤差（Offset）：</b>純比例控制無法完全消除誤差（差 ${f(ssErr,1)}%），需加入積分作用（Ti &gt; 0）使 PV 貼近 SP。</div>`;
  }else if(os>15){
    stHtml=`<div class="alert mid"><b>超調量偏高（${f(os,1)}%）：</b>系統衝過頭較多，冰水閥可能短暫過冷。可適度降低 Kp、拉長 Ti 或加入少量 Td。</div>`;
  }else{
    stHtml=`<div class="alert ok"><b>控制穩定：</b>超調量小且無持續震盪，適合實際現場運轉。</div>`;
  }
  $('bms-status').innerHTML=stHtml;
}

function bmsIoRun(){
  const ai=+$('bms-ai').value,ao=+$('bms-ao').value,di=+$('bms-di').value,d0=+$('bms-do').value,sp=+$('bms-sp').value;
  out('bms-oai',ai+' 點');out('bms-oao',ao+' 點');out('bms-odi',di+' 點');out('bms-odo',d0+' 點');out('bms-osp',sp+' %');
  const m=1+sp/100;
  const rAI=Math.ceil(ai*m),rAO=Math.ceil(ao*m),rDI=Math.ceil(di*m),rDO=Math.ceil(d0*m);
  const rawTot=ai+ao+di+d0,reqTot=rAI+rAO+rDI+rDO;
  $('bms-ioro').innerHTML=ro([
    ['設計淨點數',rawTot,'點'],
    ['含備用總點數',reqTot,'點']
  ])+kv([
    ['AI（含 '+sp+'% 備用）',rAI,'點（淨 '+ai+'）'],
    ['AO（含 '+sp+'% 備用）',rAO,'點（淨 '+ao+'）'],
    ['DI（含 '+sp+'% 備用）',rDI,'點（淨 '+di+'）'],
    ['DO（含 '+sp+'% 備用）',rDO,'點（淨 '+d0+'）'],
    ['實際總備用率',rawTot>0?f((reqTot-rawTot)/rawTot*100,1):'0.0','%']
  ]);
}

['bms-kp','bms-ti','bms-td','bms-tau'].forEach(id=>$(id).addEventListener('input',bmsPidRun));
document.querySelectorAll('[data-bms]').forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.bms.split(',');
  ['bms-kp','bms-ti','bms-td','bms-tau'].forEach((id,i)=>$(id).value=v[i]);
  bmsPidRun();
}));
['bms-ai','bms-ao','bms-di','bms-do','bms-sp'].forEach(id=>$(id).addEventListener('input',bmsIoRun));
bmsPidRun();
bmsIoRun();
}});
HV.concept({id:'bmspid',name:'PID 控制迴路',home:'bms',desc:'比例、積分、微分對反應速度、穩態誤差與震盪的影響'});
HV.concept({id:'bmsseq',name:'序控與連鎖',home:'bms',desc:'設備加減載條件、開停機順序與安全硬接點連鎖'});
