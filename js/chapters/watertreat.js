/* 模組：水質處理 */
HV.concept({id:'wt_lsi',name:'LSI 飽和指數',home:'watertreat',desc:'Langelier 飽和指數，判斷碳酸鈣結垢（LSI>0）或腐蝕傾向（LSI<0）'});
HV.concept({id:'wt_biofilm',name:'生物膜與退伍軍人菌',home:'watertreat',desc:'僅 0.1 mm 生物膜熱阻即相當於數 mm 水垢，且為退伍軍人菌溫床'});

HV.mod({id:'watertreat',links:['tower','pressur','hex','chiller','scrubber'],concepts:['coc','wt_lsi','wt_biofilm'],sys:'water',dom:['dc','cr'],order:40,name:'水質處理',short:'水質處理',desc:'濃縮倍數、排放控制、結垢腐蝕、菌類管理',
html:`<div class="band">
<div class="intro">
<div><h2>水質處理：結垢、腐蝕、生物膜與節水的平衡</h2>
<p>冷卻水塔靠蒸發散熱，水蒸發後鹽分留在循環水中不斷濃縮；若不控制濃縮倍數（COC）與水質平衡，冷凝器與板熱會在幾個月內結垢、腐蝕穿孔或滋生生物膜。相對地，閉式冰水與液冷 TCS 系統則聚焦於除氧、緩蝕與防止微生物。</p></div>
<div class="key">COC = 補水量 M / (排放量 B + 飛濺 D)　｜　M = E · COC / (COC − 1)　｜　LSI = pH − pH<sub>s</sub></div>
</div>

<div class="sec">
<h3>互動一：冷卻水塔濃縮倍數（COC）與水平衡計算器</h3>
<div class="keys" style="margin-top:18px">
  <div><b>水塔一直蒸發，鹽分一直變濃</b>蒸發掉的是純水，礦物質留在循環水裡。所以要排掉一部分濃水（排放），再補新水，把濃度控制住。</div>
  <div><b>濃縮倍數是在省水和安全之間取捨</b>COC 越高，排放越少、越省水；但太濃就會結垢、腐蝕。從 2 提到 4 省很多，從 5 提到 8 省得不多、風險卻變大。</div>
  <div><b>開式和閉式要擔心的事不一樣</b>開式水塔怕結垢、生物膜和退伍軍人菌；閉式冰水和液冷 TCS 幾乎不耗水，重點是防腐蝕、除氧和抓漏。</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="wt-coc-svg" class="chart" viewBox="0 0 640 310" role="img" aria-label="濃縮倍數與補水排放曲線"></svg></div>
<p class="hint">COC 從 2 提高到 4，補水量大幅下降；但從 5 提高到 8 時，節水邊際效益明顯趨緩，結垢與腐蝕風險卻急劇上升。</p>
</div>
<div class="card">
<div class="grp"><h4>冷卻水系統條件</h4>
<label class="sl"><span class="r"><span>水塔總排熱負載 Q<sub>rej</sub></span><output id="wt-o1"></output></span><input type="range" id="wt-q" min="500" max="20000" step="250" value="4000"></label>
<label class="sl"><span class="r"><span>冷卻水溫差 Range (ΔT)</span><output id="wt-o2"></output></span><input type="range" id="wt-dt" min="3" max="8" step="0.5" value="5"></label>
<label class="sl"><span class="r"><span>濃縮倍數 COC</span><output id="wt-o3"></output></span><input type="range" id="wt-coc" min="1.5" max="8" step="0.2" value="4.0"></label>
<label class="sl"><span class="r"><span>飛濺損失率 Drift（% 循環水量）</span><output id="wt-o4"></output></span><input type="range" id="wt-dr" min="0.002" max="0.05" step="0.002" value="0.005"></label>
<label class="sl"><span class="r"><span>補水導電度</span><output id="wt-o5"></output></span><input type="range" id="wt-cond" min="50" max="800" step="10" value="250"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-wt="4000,5,4.0,0.005,250">標準自來水 COC 4</button>
<button class="chip" data-wt="4000,5,6.0,0.005,120">軟水高濃縮 COC 6</button>
<button class="chip" data-wt="4000,5,2.2,0.005,500">高硬度低 COC 2.2</button>
</div></div>
<div class="grp"><h4>水平衡計算結果（蒸發係數採經驗值 ~80% 潛熱）</h4><div id="wt-coc-ro"></div></div>
</div>
</div>
</div>

<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">這一章的計算和判斷只用到這幾個觀念。</p>
<div class="grid3">
<div class="lc" style="--c:var(--brand)"><h4>COC 濃縮倍數</h4><div class="dir">循環水比補水濃幾倍</div><p>循環水導電度 ÷ 補水導電度。COC 4 就是循環水裡的礦物質是自來水的 4 倍。自動排放就是靠導電度來控制 COC。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>補水 / 蒸發 / 排放</h4><div class="dir">水的進出帳</div><p><b>補水</b> ＝ 蒸發 ＋ 排放 ＋ 飛濺。蒸發量由排熱量決定，改不了；能控制的只有排放。COC 越高，排放越少。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>LSI</h4><div class="dir">水會結垢還是會腐蝕</div><p>LSI ＝ 實際 pH − 飽和 pH。大於 0 偏結垢，小於 0 偏腐蝕。開式冷卻水一般控制在 0 到 +0.5 之間，讓管壁有一層很薄的保護垢。</p></div>
<div class="lc" style="--c:var(--h)"><h4>RSI</h4><div class="dir">另一個結垢指標</div><p>Ryznar 指數，RSI ＝ 2 × 飽和 pH − 實際 pH。小於 6 結垢、6–7 穩定、大於 7 腐蝕。和 LSI 一起看比較準。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>生物膜</h4><div class="dir">管壁上的黏泥</div><p>只有 0.1 mm 的生物膜，隔熱效果就相當於好幾 mm 的水垢，還會讓細菌躲開殺菌劑。25–42 °C 的冷卻水正好適合它長。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>預清潔與鈍化</h4><div class="dir">新管子第一次加藥前</div><p>新管路有防鏽油，先用鹼性藥劑除油，再讓緩蝕劑在乾淨的金屬表面形成保護膜。跳過這步，藥劑附著不上去，很快就出紅水。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>蒸發改不了，排放控制 COC；LSI 告訴你這水會結垢還是會腐蝕。</div>
</div>
<div class="sec">
<h3>算一次給你看：4,000 kW 冷卻水塔</h3>
<p class="lead">用上方兩個計算機的預設值。</p>
<div class="doc">
<p><b>水平衡（COC 4）</b></p>
<ol class="flow">
<li><b>循環水量</b>4,000 kW、溫差 5 K → 約 688 m³/h。</li>
<li><b>蒸發量</b>約 <b>4.78 m³/h</b>，由排熱量決定。</li>
<li><b>排放量</b>COC 4 時要排約 <b>1.56 m³/h</b>，飛濺只有 0.034 m³/h。</li>
<li><b>補水量</b>加起來約 <b>6.37 m³/h</b>，一天約 153 m³。補水導電度 250 μS/cm，循環水會到約 1,000 μS/cm。</li>
</ol>
<div class="call tip"><b>按「高硬度低 COC 2.2」和「軟水高濃縮 COC 6」比較</b>COC 2.2 時一天要補約 210 m³，排掉的水占補水 45%；COC 6 時降到約 138 m³。原水硬度高就不能硬拉 COC，要先看水質化驗報告。</div>
<p><b>結垢傾向（LSI）</b></p>
<ol class="flow">
<li><b>水質條件</b>水溫 35 °C、pH 7.5、鈣硬度 250、總鹼度 180、TDS 800 mg/L。</li>
<li><b>飽和 pH</b>約 7.13。</li>
<li><b>LSI</b>7.5 − 7.13 ≈ <b>+0.37</b>，落在 0 到 +0.5 的微結垢保護區；RSI 約 6.8，屬於穩定。</li>
</ol>
<div class="call warn"><b>pH 只升 0.5，結果就不一樣</b>把 pH 拉到 8.0，LSI 變成約 +0.87，已經是明顯結垢。按「高硬高鹼嚴重結垢」，LSI 超過 +2，一定要降 COC、加酸或換阻垢劑。</div>
</div>
</div>

<div class="sec">
<h3>互動二：Langelier 飽和指數（LSI）結垢 / 腐蝕傾向判斷</h3>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="wt-lsi-svg" class="chart" viewBox="0 0 640 240" role="img" aria-label="LSI 飽和指數量尺"></svg></div>
<p class="hint">LSI = pH − pH<sub>s</sub>。一般開放式冷卻水在無特殊阻垢劑時，常控制於微結垢保護區（0 至 +0.5）；搭配高效聚合物阻垢劑時，可允許在較高 LSI 下運轉而不結垢（依藥劑商規範）。</p>
</div>
<div class="card">
<div class="grp"><h4>循環水水質參數</h4>
<label class="sl"><span class="r"><span>水溫 T</span><output id="lsi-o1"></output></span><input type="range" id="lsi-t" min="15" max="50" step="1" value="35"></label>
<label class="sl"><span class="r"><span>水質 pH 值</span><output id="lsi-o2"></output></span><input type="range" id="lsi-ph" min="6.0" max="9.0" step="0.1" value="7.5"></label>
<label class="sl"><span class="r"><span>鈣硬度 Ca（以 CaCO₃ 計）</span><output id="lsi-o3"></output></span><input type="range" id="lsi-ca" min="30" max="800" step="10" value="250"></label>
<label class="sl"><span class="r"><span>總鹼度 M-Alk（以 CaCO₃ 計）</span><output id="lsi-o4"></output></span><input type="range" id="lsi-alk" min="20" max="600" step="10" value="180"></label>
<label class="sl"><span class="r"><span>總溶解固體 TDS</span><output id="lsi-o5"></output></span><input type="range" id="lsi-tds" min="100" max="3000" step="50" value="800"></label>
<div class="tg" style="margin:4px 0 0">
<button class="chip" data-ls="35,7.5,250,180,800">理想微結垢保護</button>
<button class="chip" data-ls="35,6.8,60,40,200">軟水腐蝕傾向</button>
<button class="chip" data-ls="40,8.6,550,380,1800">高硬高鹼嚴重結垢</button>
</div></div>
<div class="grp"><h4>LSI 計算與傾向診斷</h4><div id="wt-lsi-ro"></div></div>
</div>
</div>
</div>

</div>
<div class="band" style="padding-top:0">
<div class="sec" style="margin-top:0">
<h3>冷卻水系統的四大威脅</h3>
<div class="grid3">
<div class="lc" style="--c:var(--hot)"><h4>結垢 Scaling</h4><div class="eq">Ca²⁺ + 2HCO₃⁻ → CaCO₃↓ + H₂O + CO₂</div><p style="margin-top:8px">水溫升高時碳酸鈣溶解度反而下降（逆溶解度），最容易析出在冷凝器銅管或板熱熱端，造成 Approach 上升與高壓跳機。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>腐蝕 Corrosion</h4><div class="eq">低 pH、高溶氧、高氯離子 Cl⁻</div><p style="margin-top:8px">碳鋼管路電化學腐蝕或氯離子對不鏽鋼板片的點蝕（Pitting）。腐蝕產物（鐵鏽）又會沉積在換熱面形成垢下腐蝕。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>生物膜與菌類 Biofouling</h4><div class="eq">藻類、黏泥、退伍軍人菌</div><p style="margin-top:8px">冷卻水溫 25–42°C 正是微生物與退伍軍人菌繁殖的溫床。生物膜隔熱能力極強，且會保護細菌躲避單一殺菌劑。</p></div>
</div>
</div>

<div class="sec">
<h3>開放式冷卻水 vs 閉式冰水 / TCS 液冷的水處理差異</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>項目</th><th>開放式冷卻水（冷卻水塔）</th><th>閉式冰水 / PCW 迴路</th><th>二次側液冷 TCS（CDU 下游）</th></tr></thead>
<tbody>
<tr><td><b>核心目標</b></td><td>控制 COC 節水、防結垢、防生物膜與退伍軍人菌</td><td>防腐蝕（零結垢消耗）、除氧與抑制厭氧菌</td><td>維持微通道（Cold Plate）極潔淨、防電偶腐蝕、低電導/抑菌</td></tr>
<tr><td><b>補水水質</b></td><td>自來水、再生水或軟化水（視水質與 WUE 目標）</td><td>軟水或 RO 水（降低氯離子與硬度）</td><td>去離子水（DI Water）+ 專用 PG25 抑菌防腐配方（依 BOD）</td></tr>
<tr><td><b>典型藥劑</b></td><td>阻垢分散劑、緩蝕劑、<b>氧化性 + 非氧化性殺菌劑交替</b></td><td>亞硝酸鹽（Nitrite）或鉬酸鹽（Molybdate）緩蝕劑、閉式殺菌劑</td><td>專用乙二醇抑制劑或含 Biocide 預混液（不可隨意混加一般空調藥劑）</td></tr>
<tr><td><b>過濾要求</b></td><td>旁流砂濾 / 袋濾 / 離心除砂 + 板熱前細濾網</td><td>旁流微米級袋濾（5–20 μm <span class="tag">經驗值</span>）+ 除鐵除氣</td><td>機組內建精密過濾（25–50 μm 等級 <span class="tag">依案場</span>）</td></tr>
</tbody></table></div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>先驗原水再定 COC；導電度自動排放、補水比例加藥、兩種殺菌劑交替；閉式和液冷嚴控補水水質</td><td><a href="#watertreat/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>計算書要用本案的實際水源；要附預清潔鈍化計畫；採樣架和藥劑區的環安配置</td><td><a href="#watertreat/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>新管路一定先除油和鈍化；鈍化後馬上滿水保護；計量泵出口裝防虹吸閥</td><td><a href="#watertreat/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>電極和計量泵先校準；實測斷流停藥和高導電度排放；掛腐蝕試片 30–90 天驗 mpy</td><td><a href="#watertreat/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>在線電極每天用手提儀比對；閉式系統看補水表抓漏；停用時不留半滿死水</td><td><a href="#watertreat/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>COC 從 4 提到 8，補水會少一半嗎？</p><div>不會。蒸發量不變，只有排放變少；COC 越高，再往上提省的水越少，結垢風險卻越大。</div></div>
<div class="recall"><p>LSI ＝ +0.87，代表什麼？</p><div>偏向結垢，而且超過 +0.5 的保護區。要降 COC、加酸，或用能撐更高 LSI 的阻垢劑。</div></div>
<div class="recall"><p>閉式冰水的補水表一直在走，代表什麼？</p><div>閉式系統幾乎不耗水，補水持續增加就是有地方漏，要馬上抓漏。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>水塔蒸發讓鹽分變濃，靠排放把 COC 控制住。</li>
<li>COC 越高越省水，但邊際效益遞減、風險上升，要依原水水質決定。</li>
<li>LSI 大於 0 偏結垢、小於 0 偏腐蝕；開式一般控在 0 到 +0.5。</li>
<li>新管路一定先除油鈍化再加藥，鈍化後不能放乾。</li>
<li>閉式系統的補水量就是漏水指標。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
function runCoc(){
  const q=+$('wt-q').value,dt=+$('wt-dt').value,coc=+$('wt-coc').value,drPct=+$('wt-dr').value,cond=+$('wt-cond').value;
  out('wt-o1',f(q,0)+' kW');out('wt-o2',f(dt)+' K');out('wt-o3',f(coc,1));out('wt-o4',f(drPct,3)+' %');out('wt-o5',f(cond,0)+' μS/cm');
  const circ=q/(1.163*dt); // m3/h
  // Evaporation: ~80% latent heat at ~2410 kJ/kg => 0.80 * 3600 / 2410 ≈ 1.195 kg/kWh; in terms of V*dT: 1.195 * 1.163 / 1000 ≈ 0.00139
  const evap=q*0.80*3.6/2410; // m3/h
  const drift=circ*(drPct/100);
  const totalLoss=evap/(coc-1);
  const blow=Math.max(0,totalLoss-drift);
  const makeup=evap+blow+drift;
  const circCond=cond*coc;

  $('wt-coc-ro').innerHTML=ro([
    ['總補水量 Makeup (M)',f(makeup,2),'m³/h（'+f(makeup*24,0)+' m³/日）'],
    ['循環水量',f(circ,0),'m³/h']
  ])+kv([
    ['蒸發損失 E',f(evap,2),'m³/h（'+f(evap/makeup*100,0)+'% 補水）'],
    ['強制排放 B (Blowdown)',f(blow,2),'m³/h'],
    ['飛濺損失 D (Drift)',f(drift,3),'m³/h'],
    ['預期循環水導電度',f(circCond,0),'μS/cm（約）']
  ])+(coc<2.5?`<div class="alert mid"><b>COC 偏低：</b>排放水量過大（佔補水 ${f((blow+drift)/makeup*100,0)}%），水費與藥劑浪費嚴重。</div>`
    :coc>6.0?`<div class="alert bad"><b>COC 偏高 (${f(coc,1)})：</b>除非補水為軟水/RO水並搭配高效阻垢劑，否則極易結垢或氯離子超標腐蝕。</div>`
    :`<div class="alert ok"><b>COC 適中：</b>兼顧節水效益與水質可控性。</div>`);

  // Curve SVG: Makeup vs COC
  const x0=70,x1=590,y0=250,y1=40;
  const maxM=evap*(2.0/(2.0-1))*1.15;
  const px=c=>x0+(c-1.5)/6.5*(x1-x0);
  const py=m=>y0-Math.min(m,maxM)/maxM*(y0-y1);
  let s=`<path class="ax" d="M${x0} ${y1}V${y0}H${x1}"/>`;
  for(let c=2;c<=8;c++){
    s+=`<line x1="${px(c)}" y1="${y1}" x2="${px(c)}" y2="${y0}" stroke="var(--grid2)"/><text x="${px(c)}" y="${y0+18}" text-anchor="middle" font-size="11" fill="var(--mute)">${c}</text>`;
  }
  s+=`<text x="${(x0+x1)/2}" y="${y0+38}" text-anchor="middle" font-size="12" fill="var(--mute)">濃縮倍數 COC</text>`;
  s+=`<text x="22" y="${(y0+y1)/2}" text-anchor="middle" font-size="12" fill="var(--mute)" transform="rotate(-90 22 ${(y0+y1)/2})">總補水量 M (m³/h)</text>`;
  // Evaporation baseline
  s+=`<line x1="${x0}" y1="${py(evap)}" x2="${x1}" y2="${py(evap)}" stroke="var(--ok)" stroke-dasharray="5 4" stroke-width="1.5"/>`;
  s+=`<text x="${x1-4}" y="${py(evap)-6}" text-anchor="end" font-size="11" fill="var(--ok)">理論極限（僅蒸發 E = ${f(evap,1)} m³/h）</text>`;
  // Makeup curve
  let d='';
  for(let i=0;i<=65;i++){
    const c=1.5+i*0.1;
    const m=evap*c/(c-1);
    d+=(i===0?'M':'L')+px(c).toFixed(1)+' '+py(m).toFixed(1)+' ';
  }
  s+=`<path d="${d}" fill="none" stroke="var(--cold)" stroke-width="3"/>`;
  const cx=px(coc),cy=py(makeup);
  s+=`<circle cx="${cx}" cy="${cy}" r="6" fill="var(--hot)"/><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${y0}" stroke="var(--hot)" stroke-dasharray="3 3"/>`;
  s+=`<text x="${cx>450?cx-10:cx+10}" y="${cy-10}" text-anchor="${cx>450?'end':'start'}" font-size="12" font-weight="700" fill="var(--hot)">COC ${f(coc,1)} → ${f(makeup,1)} m³/h</text>`;
  $('wt-coc-svg').innerHTML=s;
}

function runLsi(){
  const T=+$('lsi-t').value,ph=+$('lsi-ph').value,ca=+$('lsi-ca').value,alk=+$('lsi-alk').value,tds=+$('lsi-tds').value;
  out('lsi-o1',f(T,0)+' °C');out('lsi-o2',f(ph,1));out('lsi-o3',f(ca,0)+' mg/L');out('lsi-o4',f(alk,0)+' mg/L');out('lsi-o5',f(tds,0)+' mg/L');
  const A=(Math.log10(tds)-1)/10;
  const B=-13.12*Math.log10(T+273.15)+34.55;
  const C=Math.log10(ca)-0.4;
  const D=Math.log10(alk);
  const phs=(9.3+A+B)-(C+D);
  const lsi=ph-phs;
  const rsi=2*phs-ph;

  let cls='ok',msg='微結垢保護區（0 至 +0.5）：最理想的自然平衡區，管壁形成極薄保護膜且不致嚴重結垢。';
  if(lsi<-0.5){cls='bad';msg='明顯腐蝕傾向（LSI < -0.5）：水體未飽和，會溶解既有碳酸鈣保護膜並加速金屬腐蝕。';}
  else if(lsi<0){cls='mid';msg='輕微腐蝕傾向（-0.5 ≤ LSI < 0）：建議微調 pH 或搭配緩蝕劑配方。';}
  else if(lsi>0.5){cls='bad';msg='明顯結垢傾向（LSI > +0.5）：高風險析出 CaCO₃ 水垢；須調降 COC、加酸或採用對應阻垢劑。';}

  $('wt-lsi-ro').innerHTML=ro([
    ['Langelier 指數 LSI',(lsi>=0?'+':'')+f(lsi,2),''],
    ['飽和 pH (pH<sub>s</sub>)',f(phs,2),'']
  ])+kv([
    ['Ryznar 穩定指數 RSI',f(rsi,2),'（<6 結垢 / 6–7 穩定 / >7 腐蝕）']
  ])+`<div class="alert ${cls}"><b>診斷：</b>${msg}</div>`;

  // LSI gauge SVG (-2.5 to +2.5)
  const x0=60,x1=580,px=v=>x0+(Math.max(-2.5,Math.min(2.5,v))+2.5)/5*(x1-x0);
  let s=`<text x="320" y="34" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ink)">LSI 水質穩定度量尺（−2.5 至 +2.5）</text>`;
  s+=`<rect x="${px(-2.5)}" y="85" width="${px(-0.5)-px(-2.5)}" height="44" fill="var(--cold)" fill-opacity=".3"/>`;
  s+=`<rect x="${px(-0.5)}" y="85" width="${px(0)-px(-0.5)}" height="44" fill="var(--warn)" fill-opacity=".25"/>`;
  s+=`<rect x="${px(0)}" y="85" width="${px(0.5)-px(0)}" height="44" fill="var(--ok)" fill-opacity=".35"/>`;
  s+=`<rect x="${px(0.5)}" y="85" width="${px(2.5)-px(0.5)}" height="44" fill="var(--hot)" fill-opacity=".3"/>`;
  s+=`<text x="${(px(-2.5)+px(-0.5))/2}" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--cold)">腐蝕傾向</text>`;
  s+=`<text x="${(px(0)+px(0.5))/2}" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">平衡</text>`;
  s+=`<text x="${(px(0.5)+px(2.5))/2}" y="112" text-anchor="middle" font-size="12" font-weight="700" fill="var(--hot)">結垢傾向</text>`;
  [-2,-1,-0.5,0,0.5,1,2].forEach(v=>{
    s+=`<line x1="${px(v)}" y1="129" x2="${px(v)}" y2="137" stroke="var(--ink)"/><text x="${px(v)}" y="153" text-anchor="middle" font-size="11" fill="var(--mute)">${v>0?'+'+v:v}</text>`;
  });
  const cx=px(lsi);
  s+=`<path d="M${cx} 82 L${cx-8} 64 L${cx+8} 64 Z" fill="var(--ink)"/>`;
  s+=`<text x="${cx}" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">LSI = ${(lsi>=0?'+':'')+f(lsi,2)}</text>`;
  s+=`<text x="60" y="198" font-size="11.5" fill="var(--mute)">註：LSI 僅反映碳酸鈣析出/溶解熱力學傾向，實際控制上限仍須視阻垢劑配方與矽酸鹽/磷酸鹽限制而定。</text>`;
  $('wt-lsi-svg').innerHTML=s;
}

['wt-q','wt-dt','wt-coc','wt-dr','wt-cond'].forEach(id=>$(id).addEventListener('input',runCoc));
document.querySelectorAll('[data-wt]').forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.wt.split(',');
  ['wt-q','wt-dt','wt-coc','wt-dr','wt-cond'].forEach((id,i)=>$(id).value=v[i]);
  runCoc();
}));
['lsi-t','lsi-ph','lsi-ca','lsi-alk','lsi-tds'].forEach(id=>$(id).addEventListener('input',runLsi));
document.querySelectorAll('[data-ls]').forEach(b=>b.addEventListener('click',()=>{
  const v=b.dataset.ls.split(',');
  ['lsi-t','lsi-ph','lsi-ca','lsi-alk','lsi-tds'].forEach((id,i)=>$(id).value=v[i]);
  runLsi();
}));
rsz.observe($('wt-coc-svg'));rsz.observe($('wt-lsi-svg'));
runCoc();runLsi();
}});
