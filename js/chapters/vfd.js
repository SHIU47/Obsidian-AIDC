/* 模組：變頻器與馬達 */
HV.concept({id:'vfd_thd',name:'諧波失真 THDi 與 IEEE 519',home:'vfd',desc:'非線性整流產生特徵諧波電流，導致變壓器發熱與電容共振，需於 PCC 點檢核 IEEE 519'});
HV.concept({id:'vfd_bearing',name:'軸電壓與軸電流電蝕',home:'vfd',desc:'PWM 共模電壓感應軸電壓，擊穿軸承油膜產生電蝕（Fluting），需軸接地碳刷或絕緣軸承'});

HV.mod({id:'vfd',links:['pump','fwu','tower'],concepts:['affinity','vfd_thd','vfd_bearing'],sys:'mep',dom:['dc','cr'],order:20,
name:'變頻器與馬達',short:'變頻器與馬達',desc:'VFD 控制、靜揚程與相似定律偏差、諧波抑制（THDi）與軸電流防護',
html:`<div class="band">
<div class="intro">
<div><h2>降頻真的能省到 N³ 的電力嗎？看「靜揚程」與「定壓差」</h2>
<p>理想相似定律 <b>P ∝ N³</b> 只在系統曲線通過原點（純摩擦、Hs = 0）時成立。冷卻水塔有高差靜揚程，二次冰水系統有末端定壓差設定（ΔP<sub>set</sub>），這兩者都會在降頻時形成「保底壓力」，使流量掉得比轉速快、甚至無法降頻到太低，省電幅度小於立方律。</p></div>
<div class="key"><span><i style="background:var(--mute)"></i>理想立方律 P∝N³</span><span><i style="background:var(--brand)"></i>含靜揚程 / 定壓差實際功率</span><span><i style="background:var(--hot)"></i>節能損失差距</span></div>
</div>

<div class="keys" style="margin-top:18px">
  <div><b>立方律只在沒有靜揚程時成立</b>P ∝ N³ 的前提是系統曲線通過原點。冷卻水塔有高差，二次冰水有末端定壓差，降頻時都有一段「保底壓力」，省電沒有立方律那麼多。</div>
  <div><b>VFD 自己也會發熱、產生諧波</b>VFD 會把 2–4% 的馬達功率變成電氣室的熱，整流器會讓電流變形。多台加起來，要在全廠的 PCC 點檢查 IEEE 519。</div>
  <div><b>PWM 會傷馬達的絕緣和軸承</b>電纜太長會讓馬達端電壓疊到兩倍；高頻共模電壓會在軸承放電，形成搓衣板狀的蝕紋。要用濾波器、軸接地和絕緣軸承防護。</div>
</div>
<div class="work">
<div class="chartbox">
  <div class="scroll"><svg id="c-vfd" class="chart" viewBox="0 0 700 400" role="img" aria-label="VFD降頻與靜揚程功率曲線"></svg></div>
  <p class="hint">橫軸為 VFD 輸出頻率（25–60 Hz），縱軸為相對滿載功率百分比（%）。灰色虛線為純摩擦系統的理想 N³ 曲線；綠線為含靜揚程 Hs 的實際水力功率曲線（假設泵/風機曲線為拋物線 H = H₀·n² − k₀·Q²）。</p>
</div>
<div class="card">
  <label class="sl"><span class="r"><span>VFD 操作頻率</span><output id="vf-fo"></output></span><input type="range" id="vf-f" min="25" max="60" step="1" value="48"></label>
  <label class="sl"><span class="r"><span>靜揚程 / 定壓差占比（Hs / Hdesign）</span><output id="vf-hso"></output></span><input type="range" id="vf-hs" min="0" max="60" step="5" value="20"></label>
  <label class="sl"><span class="r"><span>馬達額定功率 Pdesign</span><output id="vf-po"></output></span><input type="range" id="vf-p" min="15" max="200" step="5" value="75"></label>
  <div id="vf-res"></div>
</div>
</div>

<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">這一章的計算和判斷只用到這幾個觀念。</p>
<div class="grid3">
<div class="lc" style="--c:var(--brand)"><h4>相似定律</h4><div class="dir">轉速和流量、揚程、功率的關係</div><p>純摩擦系統裡，流量 ∝ N、揚程 ∝ N²、功率 ∝ N³。轉速 80%，功率約剩 51%。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>靜揚程 / 定壓差</h4><div class="dir">降頻也降不掉的壓力</div><p>水塔的高差、末端要維持的壓差，不管流量多少都要克服。占比越大，降頻時流量掉得越快，省電越少。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>失速頻率</h4><div class="dir">低於這個頻率就打不出水</div><p>泵浦在這個頻率的截止揚程剛好等於靜揚程，再降頻水就送不出去，葉輪只在泵殼裡空轉發熱。</p></div>
<div class="lc" style="--c:var(--h)"><h4>THDi</h4><div class="dir">電流諧波失真</div><p>VFD 整流讓電流變形。6 脈波約 30–40%，12 脈波 10–15%，18 脈波 4–7%，AFE 低於 3–5%。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>dv/dt 與長線反射</h4><div class="dir">馬達端的電壓突波</div><p>電纜超過約 30–50 m，反射波會讓馬達端電壓疊到直流母線的兩倍，要加 dv/dt 或正弦波濾波器。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>軸電流</h4><div class="dir">軸承被電蝕</div><p>共模電壓耦合到轉軸，擊穿軸承油膜放電。小馬達加軸接地環，大馬達（約 75 kW 以上）用絕緣軸承加軸接地。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>有靜揚程就省不到 N³；VFD 的發熱和諧波要算進電氣室和全廠；馬達要防長線突波和軸電流。</div>
</div>
<div class="sec">
<h3>算一次給你看：75 kW 泵浦、靜揚程占 20%</h3>
<p class="lead">用上方計算機的預設值，並把頻率往下拉比較。</p>
<div class="doc">
<ol class="flow">
<li><b>48 Hz（轉速 80%）</b>流量只剩約 <b>76%</b>，實際功率約 37.5 kW。同樣 76% 的流量，在沒有靜揚程的系統只要約 32.7 kW，多花了約 4.9 kW。</li>
<li><b>35 Hz（轉速 58%）</b>流量掉到約 47%，功率約 13.5 kW；純摩擦系統送 47% 的流量只要約 7.8 kW，差距接近一倍。</li>
<li><b>失速頻率</b>靜揚程 20% 時約 <b>23.5 Hz</b>，低於這個頻率就打不出水。實務上最低頻率常設在 30–35 Hz。</li>
</ol>
<div class="call warn"><b>把靜揚程拉到 40% 看看</b>流量掉得更快，失速頻率升到約 33 Hz，能降頻的空間變很小。冷卻水塔泵浦就是這種情況，不要期待它照立方律省電。</div>
<p><b>諧波和發熱（6 脈波＋電抗器、75 kW、載波 4 kHz、電纜 30 m）</b></p>
<ol class="flow">
<li><b>THDi</b>約 30–40%，單台問題不大，但大型資料中心多台並聯時，PCC 點常常過不了 IEEE 519。</li>
<li><b>VFD 發熱</b>約 1.88 kW（2.5%），要算進電氣室的空調負荷。</li>
</ol>
<div class="call tip"><b>切到 18 脈波或 AFE 比較</b>THDi 降到 4–7% 或低於 3–5%，但 18 脈波要移相變壓器、占地大；AFE 本身發熱略高。拉高載波頻率可以降低馬達嘯叫，但 VFD 發熱和 dv/dt 都會增加。</div>
</div>
</div>

<div class="sec">
<div class="work" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
<div class="card" style="background:var(--bg)">
  <h3 style="font-size:20px;margin-bottom:8px">諧波拓撲比較與載波頻率熱耗評估</h3>
  <p style="font-size:14.5px;margin:0 0 8px;color:var(--mute)">切換前端整流拓撲比較 THDi 與變壓器負擔；調整載波頻率觀察 VFD 熱耗與馬達絕緣應力。</p>
  <div class="seg" style="margin-bottom:10px">
    <button type="button" class="on" id="vf-t-6p">6 脈波+電抗</button>
    <button type="button" id="vf-t-12p">12 脈波</button>
    <button type="button" id="vf-t-18p">18 脈波</button>
    <button type="button" id="vf-t-afe">AFE 主動前端</button>
  </div>
  <label class="sl"><span class="r"><span>PWM 載波頻率 fc</span><output id="vf-fco"></output></span><input type="range" id="vf-fc" min="2" max="12" step="1" value="4"></label>
  <label class="sl"><span class="r"><span>VFD 至馬達電纜長度</span><output id="vf-lo"></output></span><input type="range" id="vf-l" min="5" max="150" step="5" value="30"></label>
  <div id="vf-topo-res"></div>
</div>
<div class="card" style="background:var(--bg)">
  <h3 style="font-size:20px;margin-bottom:8px">PWM 共模電壓、軸電流與長線反射波</h3>
  <table><tbody>
  <tr><td>PWM 輸出本質</td><td>IGBT 高速切換產生高頻方波（高 dv/dt），馬達線圈靠電感濾波近似正弦電流</td></tr>
  <tr><td>長線反射波效應</td><td>電纜過長（常見 &gt; 30–50 m <span class="tag">經驗值</span>）時，脈波反射疊加在馬達端可達直流母線 2 倍電壓，需加裝 <b>dv/dt 濾波器</b>或正弦波濾波器</td></tr>
  <tr><td>軸電壓與軸電流</td><td>高頻共模電壓透過定子-轉子雜散電容耦合至轉軸，擊穿軸承油膜放電（EDM），形成搓衣板狀蝕紋</td></tr>
  <tr><td>軸電流防護</td><td>小馬達常加裝<b>軸接地碳刷（Shaft Grounding Ring）</b>；中大馬達（如 ≥ 75 kW）常採<b>非驅動端絕緣軸承 + 驅動端軸接地</b></td></tr>
  <tr><td>載波頻率權衡</td><td>fc 調高可降低馬達電磁嘯叫（異音），但 IGBT 切換損失增加（VFD 需降容且電氣室發熱上升）、dv/dt 與漏電流也增加</td></tr>
  </tbody></table>
</div>
</div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>長時間低頻用 Inverter-Duty 馬達；VFD 發熱算進電氣室；電纜過長加濾波；大馬達配絕緣軸承和軸接地</td><td><a href="#vfd/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>VFD 電流要乘降容係數；THDi 要報 50% 和 75% 負載；關鍵泵要有飛車啟動</td><td><a href="#vfd/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>搖測絕緣前一定拆開 VFD 出力線；屏蔽 360° 壓接；動力和訊號線分槽</td><td><a href="#vfd/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>低頻點動確認轉向；掃頻找共振設跳躍頻率；實測瞬斷飛車啟動</td><td><a href="#vfd/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>看散熱片溫度和直流母線電壓；保養前等電容放電歸零；長期庫存備品要先賦能</td><td><a href="#vfd/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>冷卻水塔泵浦轉速降到 80%，耗電會剩約 51% 嗎？</p><div>不會。水塔有靜揚程，流量掉得比轉速快，送出同樣流量要的功率比立方律多。</div></div>
<div class="recall"><p>為什麼搖測馬達絕緣前一定要拆開 VFD 輸出線？</p><div>高阻計的高電壓會打壞 VFD 的 IGBT 和電路板。</div></div>
<div class="recall"><p>馬達用了幾個月軸承就出現異音，可能是什麼原因？</p><div>軸電流電蝕。檢查軸接地碳刷有沒有接觸好、絕緣軸承有沒有被外部元件跨接短路。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>有靜揚程或定壓差時，降頻省電少於立方律。</li>
<li>靜揚程越大，失速頻率越高，最低頻率要設下限。</li>
<li>VFD 會產生 2–4% 的發熱和諧波，要算進電氣室和全廠 PCC。</li>
<li>長電纜要加濾波器；大馬達要防軸電流。</li>
<li>搖測前拆 VFD、屏蔽 360° 接地、保養前等電容放電。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
  let topo='6p';

  const TOPOS={
    '6p':{name:'6 脈波 + 直流/交流電抗器 (5%)', thdi:'30–40%', harm:'5, 7, 11, 13 次為主', xfmr:'普通配電變壓器即可', space:'小（單櫃）', note:'單台不貴，但大型資料中心多台並聯時，PCC 點常無法滿足 IEEE 519（通常需搭配集中或主動濾波器 APF）。'},
    '12p':{name:'12 脈波整流（需移相變壓器）', thdi:'10–15%', harm:'11, 13 次為主（抵銷 5, 7 次）', xfmr:'需專用雙繞組移相變壓器', space:'大（變壓器＋盤體）', note:'依賴三相電壓平衡，電壓不平衡時 5/7 次諧波會重新出現。'},
    '18p':{name:'18 脈波整流（需移相變壓器）', thdi:'4–7%', harm:'17, 19 次為主', xfmr:'需專用三繞組移相變壓器', space:'最大', note:'通常可直接符合 IEEE 519 嚴格限制，但設備重且占地大。'},
    'afe':{name:'AFE 主動前端（IGBT 整流）', thdi:'< 3–5%', harm:'高頻切換微弱諧波', xfmr:'普通變壓器即可', space:'中（含 LCL 濾波器）', note:'功率因數接近 1.0、支援能量回饋，但本身切換損耗略高（發熱較大）且需注意高頻共模雜訊。'}
  };

  function runCurve(){
    const freq=+$('vf-f').value, hsPct=+$('vf-hs').value/100, pDes=+$('vf-p').value;
    out('vf-fo',freq+' Hz（'+f(freq/60*100,0)+'% 轉速）');
    out('vf-hso',Math.round(hsPct*100)+' %');
    out('vf-po',pDes+' kW');

    // 設 60Hz 時 Q=1, H=1。泵曲線 H_p(Q,n) = H0*n^2 - (H0-1)*Q^2，取截止揚程比 H0 = 1.3
    // 系統曲線 H_sys(Q) = hsPct + (1 - hsPct)*Q^2
    // 交點：H0*n^2 - (H0-1)*Q^2 = hsPct + (1-hsPct)*Q^2 => Q^2 = (H0*n^2 - hsPct) / (H0 - hsPct)
    const H0=1.3;
    const calcPt=fr=>{
      const n=fr/60;
      const num=H0*n*n-hsPct;
      if(num<=0)return {n, q:0, h:hsPct, pActual:0.08*n*pDes, pIdeal:Math.pow(n,3)*pDes, stall:true};
      const q=Math.sqrt(num/(H0-hsPct));
      const h=hsPct+(1-hsPct)*q*q;
      // 簡化效率：偏離 BEP (Q/n) 時水力效率下降，低頻時 VFD+馬達固定損耗約佔 3–5%
      const qRatio=q/n;
      const etaHyd=Math.max(0.35, 1-0.45*Math.pow(qRatio-1,2));
      const pShaft=q*h/etaHyd;
      const pActual=pShaft*pDes;
      const pIdeal=Math.pow(n,3)*pDes;
      return {n, q, h, pActual, pIdeal, stall:false};
    };

    const PX=fr=>70+(fr-25)/35*560;
    const PY=pct=>340-pct/110*290;

    let s='';
    for(let p=0;p<=100;p+=20){
      s+=`<line class="g2" x1="70" x2="630" y1="${PY(p)}" y2="${PY(p)}"/>`;
      s+=`<text class="tk" x="62" y="${PY(p)+4}" text-anchor="end">${p}%</text>`;
    }
    for(let fr=25;fr<=60;fr+=5){
      s+=`<line class="g1" x1="${PX(fr)}" x2="${PX(fr)}" y1="50" y2="340"/>`;
      s+=`<text class="tk" x="${PX(fr)}" y="360" text-anchor="middle">${fr} Hz</text>`;
    }
    s+=`<path class="ax" d="M70 50V340H630"/>`;
    s+=`<text class="at" x="350" y="388" text-anchor="middle">VFD 輸出頻率 (Hz)</text>`;
    s+=`<text class="at" x="22" y="195" text-anchor="middle" transform="rotate(-90 22 195)">相對滿載功率 (%)</text>`;

    const ptsIdeal=[], ptsActual=[];
    for(let fr=25;fr<=60;fr+=1){
      const pt=calcPt(fr);
      ptsIdeal.push([PX(fr), PY(pt.pIdeal/pDes*100)]);
      ptsActual.push([PX(fr), PY(pt.pActual/pDes*100)]);
    }
    s+=`<path d="${pth(ptsIdeal)}" fill="none" stroke="var(--mute)" stroke-width="2" stroke-dasharray="5 4"/>`;
    s+=`<path d="${pth(ptsActual)}" fill="none" stroke="var(--brand)" stroke-width="3.2"/>`;

    const cur=calcPt(freq);
    const cx=PX(freq), cyA=PY(cur.pActual/pDes*100), cyI=PY(cur.pIdeal/pDes*100);
    if(cur.pActual>cur.pIdeal){
      s+=`<line x1="${cx}" y1="${cyA}" x2="${cx}" y2="${cyI}" stroke="var(--hot)" stroke-width="2.5" stroke-dasharray="3 2"/>`;
    }
    s+=`<circle cx="${cx}" cy="${cyA}" r="6.5" fill="var(--brand)" stroke="#fff" stroke-width="1.5"/>`;
    s+=`<circle cx="${cx}" cy="${cyI}" r="4.5" fill="var(--mute)"/>`;
    s+=`<text class="o-pl" x="${cx>480?cx-12:cx+12}" y="${cyA-10}" text-anchor="${cx>480?'end':'start'}">實際 ${f(cur.pActual,1)} kW (${f(cur.pActual/pDes*100,0)}%)</text>`;

    $('c-vfd').innerHTML=s;

    $('vf-res').innerHTML=
      '<div class="grp"><h4>'+freq+' Hz 運轉比較</h4>'+
      ro([['實際預估功率',f(cur.pActual,1),'kW'],['理想 N³ 功率',f(cur.pIdeal,1),'kW']])+
      kv([['預估流量比',f(cur.q*100,0),'%（轉速 '+f(cur.n*100,0)+'%）'],['同流量純摩擦系統只需',f(Math.pow(cur.q,3)*pDes,1),'kW'],['無載失速臨界頻率',f(60*Math.sqrt(hsPct/H0),1),'Hz']])+
      '</div>'+
      (cur.stall
        ? `<div class="alert bad"><b>流量歸零（Dead-head）：</b>此頻率下泵浦截止揚程已低於系統靜揚程（Hs = ${Math.round(hsPct*100)}%），水無法打出去，葉輪只會在泵殼內空轉發熱！</div>`
        : cur.q<0.4
          ? `<div class="alert mid"><b>極低流量區（${f(cur.q*100,0)}%）：</b>靜揚程占比高使流量急降，建議設定 VFD 最低頻率下限（常見 30–35 Hz）。</div>`
          : `<div class="alert ok"><b>正常調速區間：</b>流量 ${f(cur.q*100,0)}% 掉得比轉速 ${f(cur.n*100,0)}% 快；要送出同樣流量，比純摩擦系統多耗電約 ${f(Math.max(0,cur.pActual-Math.pow(cur.q,3)*pDes),1)} kW（靜揚程造成的保底壓力）。</div>`);

    runTopo();
  }

  function runTopo(){
    const fc=+$('vf-fc').value, len=+$('vf-l').value, pDes=+$('vf-p').value;
    out('vf-fco',fc+' kHz');
    out('vf-lo',len+' m');

    const T=TOPOS[topo];
    // VFD 發熱估算：基礎損耗約 2.5%，載波每高出 4 kHz 增加約 0.3%/2kHz，AFE 基礎損耗較高約 3.5% <span class="tag est">⚠ 推測</span>
    const baseLossPct=(topo==='afe'?3.5:2.5)+Math.max(0,fc-4)*0.15;
    const heatLoss=pDes*(baseLossPct/100);
    const reflectRisk=len>50||(len>30&&fc>=8);

    $('vf-topo-res').innerHTML=
      '<div class="grp"><h4>'+T.name+'</h4>'+
      kv([['典型 THDi',T.thdi,''],['主要特徵諧波',T.harm,''],['變壓器需求',T.xfmr,''],['估算 VFD 發熱量',f(heatLoss,2),'kW（約 '+f(baseLossPct,1)+'%）']])+
      '</div>'+
      `<p class="note" style="margin:6px 0">${T.note}</p>`+
      (reflectRisk
        ? `<div class="alert bad"><b>長線反射波 / dv/dt 風險（${len} m, ${fc} kHz）：</b>建議於 VFD 輸出側加裝 dv/dt 濾波器或輸出電抗器，並確認馬達為 Inverter-Duty（NEMA MG1 Part 31）絕緣等級。</div>`
        : `<div class="alert ok"><b>電纜長度與載波尚在一般範圍：</b>仍建議採用屏蔽雙絞動力電纜（兩端 360° 接地）並依馬達容量配置軸電流防護。</div>`);
  }

  ['6p','12p','18p','afe'].forEach(k=>{
    $('vf-t-'+k).addEventListener('click',()=>{
      topo=k;
      ['6p','12p','18p','afe'].forEach(x=>$('vf-t-'+x).classList.toggle('on',x===k));
      runTopo();
    });
  });
  ['vf-f','vf-hs','vf-p'].forEach(id=>$(id).addEventListener('input',runCurve));
  ['vf-fc','vf-l'].forEach(id=>$(id).addEventListener('input',runTopo));

  rsz.observe($('c-vfd'));
  runCurve();
}});
