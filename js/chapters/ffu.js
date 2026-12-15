/* 模組：FFU 與 HEPA / ULPA */
HV.concept({id:'mpps',name:'MPPS 最易穿透粒徑',home:'ffu',desc:'濾材捕集效率最低的粒徑區間（約 0.1–0.3 μm），HEPA / ULPA 分級以此粒徑的最低效率為準'});
HV.concept({id:'ach',name:'換氣次數 ACH 與覆蓋率',home:'ffu',desc:'每小時循環風量除以室體積；非單向流看 ACH，單向流看斷面風速與 FFU 覆蓋率'});

HV.mod({id:'ffu',links:['dcc','pressure','rcu','flowcert'],concepts:['mpps','ach'],sys:'clean',dom:['cr'],order:10,name:'FFU 與 HEPA / ULPA',short:'FFU / HEPA',desc:'風機濾網機組、過濾效率、覆蓋率、氣流均勻度',
html:`<div class="band">
<div class="intro">
<div><h2>FFU 與 HEPA / ULPA：無塵室循環氣流與微粒控制核心</h2>
<p>FFU（Fan Filter Unit）把風機與高效濾網整合在天花板模組中，將回風夾道（plenum）的空氣加壓垂直送入無塵室，再經高架地板或側牆回風、通過 <a href="#dcc">DCC 乾盤管</a>降溫後循環使用。調整下方參數，觀察覆蓋率、換氣次數 ACH、總循環風量與 FFU 耗電（此耗電同時變成 DCC 的顯熱負荷）如何連動。</p></div>
<div class="key">P [W] = Q [m³/s] × ΔP [Pa] / η</div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>等級先決定覆蓋率</b>ISO 5 以下要單向流，天花板要鋪滿 FFU；ISO 6–8 靠換氣稀釋，可以少鋪一點。先定等級，台數和耗電才跟著出來。</div>
  <div><b>靜壓要算到濾網變髒</b>濾網用久了壓損會變成新的 2 倍左右。只用新濾網的壓損選風機，幾年後風量就不夠。</div>
  <div><b>FFU 的電最後都變成熱</b>每一台 FFU 吃進去的電，幾乎全部變成空氣裡的熱，要算進 DCC 的冷卻負荷。</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="ffu-svg" viewBox="0 0 640 300" role="img" aria-label="FFU 與無塵室氣流循環剖面示意"></svg></div>
<p class="hint">剖面示意：天花板由 FFU（紫）與盲板（灰）組成，覆蓋率決定氣流型態；回風經高架地板或側牆回風豎井通過 DCC 乾盤管後回到上部回風夾道。</p>
<div class="scroll"><svg id="ffu-curve" viewBox="0 0 640 210" role="img" aria-label="濾網壓損上升時定轉速與 EC 恆風量對比"></svg></div>
<p class="hint">濾網積塵使系統阻抗從「初壓損」移往「2× 終壓損」：定轉速風機風量會下降；EC 恆風量風機自動升速維持風量，但功率顯著上升。</p>
</div>
<div class="card">
<div class="grp"><h4>潔淨室等級預設（可再微調）</h4>
<div class="seg" id="ffu-seg">
<button data-p="80,0.45" aria-pressed="true">ISO 5 單向流</button>
<button data-p="45,0.42" aria-pressed="false">ISO 6 混流</button>
<button data-p="25,0.40" aria-pressed="false">ISO 7 混流</button>
<button data-p="10,0.38" aria-pressed="false">ISO 8 混流</button>
</div>
<div class="seg" id="ffu-sz" style="margin-top:6px">
<button data-s="1.44,1.30" aria-pressed="true">1200×1200 mm（有效 1.30 m²）</button>
<button data-s="0.72,0.63" aria-pressed="false">1200×600 mm（有效 0.63 m²）</button>
</div>
</div>
<div class="grp"><h4>空間與氣流參數</h4>
<label class="sl"><span class="r"><span>潔淨室面積</span><output id="ffu-o-area"></output></span><input type="range" id="ffu-area" min="100" max="5000" step="50" value="1000"></label>
<label class="sl"><span class="r"><span>潔淨室淨高</span><output id="ffu-o-h"></output></span><input type="range" id="ffu-h" min="2.5" max="6.0" step="0.1" value="3.5"></label>
<label class="sl"><span class="r"><span>FFU 天花板覆蓋率</span><output id="ffu-o-cov"></output></span><input type="range" id="ffu-cov" min="10" max="95" step="5" value="80"></label>
<label class="sl"><span class="r"><span>濾網面風速</span><output id="ffu-o-v"></output></span><input type="range" id="ffu-v" min="0.25" max="0.55" step="0.01" value="0.45"></label>
</div>
<div class="grp"><h4>靜壓與效率</h4>
<label class="sl"><span class="r"><span>FFU 總靜壓（濾網 + 系統）</span><output id="ffu-o-dp"></output></span><input type="range" id="ffu-dp" min="80" max="300" step="10" value="150"></label>
<label class="sl"><span class="r"><span>風機＋馬達總效率 η</span><output id="ffu-o-eta"></output></span><input type="range" id="ffu-eta" min="35" max="75" step="1" value="58"></label>
</div>
<div class="grp"><h4>計算結果</h4><div id="ffu-res"></div></div>
<div class="grp"><h4>工程檢核</h4><div id="ffu-chk"></div></div>
</div>
</div>

<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">讀 FFU 型錄和無塵室規格時，這幾個詞一直出現。先弄懂它們，上面的計算機就很好讀。</p>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>FFU</h4><div class="dir">天花板上的「風扇＋濾網」模組</div><p>Fan Filter Unit。上方從回風夾道吸氣，經過 HEPA / ULPA 濾網往下吹進無塵室。一間 1,000 m² 的 ISO 5 無塵室，常常就要五、六百台。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>覆蓋率</h4><div class="dir">天花板有多少比例是 FFU</div><p>其他地方是盲板或燈具。覆蓋率越高，下吹的氣流越整齊，越能把微粒一路往下推走。ISO 5 單向流常見 60–100%，ISO 7–8 可能只要 10–25%。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>面風速 vs 斷面風速</h4><div class="dir">出風口的風速 vs 整個房間平均</div><p><b>面風速</b>是濾網表面的風速，常見 0.30–0.50 m/s。<b>斷面風速</b>是把總風量平均攤到整個房間面積，因為有盲板，所以一定比面風速小。上方預設：面風速 0.45 m/s × 覆蓋率 80%，房間平均約 0.33 m/s。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>換氣次數 ACH</h4><div class="dir">一小時把房間空氣換幾輪</div><p>總風量 ÷ 房間體積。ISO 6–8 這種亂流無塵室，主要看 ACH 稀釋微粒；ISO 5 以下單向流，看的是斷面風速夠不夠均勻，ACH 只是結果。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>靜壓與終壓損</h4><div class="dir">風機要克服的阻力</div><p>FFU 風機要推過濾網、回風路徑、DCC 盤管和 AMC 化學濾網。新濾網壓損常見 80–130 Pa，用到要換的時候約是新的 2 倍。選風機要用「變髒以後」的靜壓。</p></div>
<div class="lc" style="--c:var(--h)"><h4>功耗＝顯熱</h4><div class="dir">電費和冷卻費要一起算</div><p>FFU 吃的電幾乎 100% 變成熱，留在無塵室的空氣裡。所以 FFU 越耗電，DCC 要帶走的熱越多，冰水機也越耗電，等於付兩次錢。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>等級決定覆蓋率和風速，台數乘上每台風量就是總風量，總風量乘靜壓就是耗電，而耗電又全部變成要冷卻的熱。</div>
</div>
<div class="sec">
<h3>算一次給你看：1,000 m² 的 ISO 5 無塵室</h3>
<p class="lead">用上方計算機的預設值，一步一步算。你可以邊看邊拉滑桿對照。</p>
<div class="doc">
<ol class="flow">
<li><b>算台數</b>面積 1,000 m²、覆蓋率 80% → 要鋪 FFU 的面積 800 m²。每台 1200 × 1200 mm 外框佔 1.44 m²，800 ÷ 1.44 ≈ <b>556 台</b>。</li>
<li><b>算每台風量</b>注意要用「有效出風面積」1.30 m²，不是外框 1.44 m²：1.30 × 0.45 m/s × 3,600 ≈ <b>2,106 CMH</b>。用外框面積算會多算約 10% 的風量。</li>
<li><b>算總風量和 ACH</b>556 × 2,106 ≈ <b>117 萬 CMH</b>。房間體積 1,000 × 3.5 = 3,500 m³，ACH ≈ 335 次/h。這個數字看起來很誇張，但對單向流無塵室是正常的。</li>
<li><b>算每台耗電</b>每台風量 0.585 m³/s × 靜壓 150 Pa ÷ 效率 0.58 ≈ <b>151 W</b>。</li>
<li><b>算總耗電，也就是 DCC 要多帶走的熱</b>556 × 151 W ≈ <b>84 kW</b>。這 84 kW 一年 8,760 小時不停，而且全部變成熱，DCC 和冰水機要再花電把它帶走。</li>
</ol>
<div class="call warn"><b>濾網變髒以後會怎樣</b>同樣的風量，靜壓從 150 Pa 變成約 250 Pa 時，每台耗電就變成約 1.7 倍。EC 恆風量 FFU 會自己升速補風量，所以你在 FMCS 上看到的是 % RPM 慢慢往上爬。選型時風機轉速要留餘裕，不能一開始就跑到 90% 以上。</div>
</div>
</div>

<div class="sec">
<h3>HEPA 與 ULPA 的核心物理與規格差異</h3>
<p class="lead">高效濾網並非「篩子」，小粒徑靠擴散、大粒徑靠攔截與慣性撞擊，兩者之間存在一個最難攔截的粒徑低谷（MPPS）。</p>
<div class="grid3">
<div class="lc" style="--c:var(--v)"><h4>MPPS 最易穿透粒徑</h4><div class="dir">約 0.1–0.3 μm（視濾材與風速）</div><p>小於 0.1 μm 的微粒受布朗運動劇烈擴散撞擊纖維；大於 0.3 μm 則因慣性與直接攔截被捕集；介於兩者之間的 MPPS 捕集效率最低。</p><div class="eq">EN 1822 / ISO 29463 以 MPPS 的最低局部與整體效率作為分級基準，而非固定 0.3 μm。</div></div>
<div class="lc" style="--c:var(--cold)"><h4>HEPA vs ULPA 分級</h4><div class="dir">EN 1822 / ISO 29463</div><p>常見等級（MPPS 整體效率）：H13 ≥ 99.95%、H14 ≥ 99.995%、U15 ≥ 99.9995%、U16 ≥ 99.99995%。美國 IEST-RP-CC001 則依測試粒徑區分 Type C / F / J 等級。</p><div class="eq">ULPA 穿透率比 H14 低一個數量級以上，但相同面風速下壓損較高、成本也高。</div></div>
<div class="lc" style="--c:var(--hot)"><h4>濾材：玻纖 vs PTFE</h4><div class="dir">壓損、強度與釋氣</div><p>傳統超細玻璃纖維（Glass Fiber）成本低、容塵量佳，但較脆且含硼，在半導體製程可能造成硼污染（Boron outgassing）；PTFE 薄膜濾材壓損更低、抗化學性佳且無硼釋出，但單價較高。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>單向流 vs 非單向流</h4><div class="dir">斷面風速 vs 換氣次數 ACH</div><p>ISO 1–5 採單向流（層流），依賴高覆蓋率與均勻斷面風速（常見 0.30–0.50 m/s）將微粒垂直推離工作區；ISO 6–8 採非單向流（亂流稀釋），以換氣次數 ACH 控制微粒濃度。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>EC vs AC 馬達</h4><div class="dir">低載效率與群控彈性</div><p>無塵室 FFU 動輒數千台，24 小時運轉。EC（電子換向直流無刷）馬達在降速運轉時效率遠高於 AC 馬達，且可透過 Modbus / 群控系統微調轉速、監測故障與壓損。</p><div class="eq">FFU 所有輸入電功率最終幾乎 100% 轉為空氣顯熱，必須計入 DCC 散熱負荷。</div></div>
<div class="lc" style="--c:var(--warn)"><h4>壓損與更換週期</h4><div class="dir">初壓損 vs 2× 終壓損</div><p>新濾網在額定面風速下的初壓損常見 80–130 Pa（依濾材與褶深）。隨積塵壓損升高，若採恆風量運轉，耗電隨 ΔP 線性上升；通常壓損達初壓損約 2 倍時評估更換。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>等級 → 覆蓋率 → 台數；用有效面積算風量；靜壓算到終壓損；功耗算進 DCC</td><td><a href="#ffu/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>型錄 Q–P 曲線有沒有標出濾網變髒後的操作點、有效面積、噪音和釋氣資料</td><td><a href="#ffu/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>濾網一定要等現場清潔簽認後才拆封安裝；盲板和 Gel Seal 要密封，不讓空氣繞過濾網</td><td><a href="#ffu/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>風速均勻度、PAO / DEHS 掃描找漏點、微粒計數</td><td><a href="#ffu/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>看 % RPM 和電流趨勢判斷積塵；壓損到新網約 2 倍時分批換網</td><td><a href="#ffu/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>同樣 556 台 FFU，為什麼用外框 1.44 m² 算風量會出問題？</p><div>真正出風的只有約 1.30 m²。用外框算會多算約 10% 風量，現場實測風速就達不到設計值。</div></div>
<div class="recall"><p>FFU 總耗電 84 kW，為什麼冷卻設計也要關心？</p><div>FFU 的電幾乎全部變成空氣中的顯熱，DCC 要多帶走這 84 kW，冰水機也跟著多耗電。</div></div>
<div class="recall"><p>EC 恆風量 FFU 在 FMCS 上轉速慢慢上升，代表什麼？</p><div>多半是濾網正常積塵、阻力上升，風機自己升速補風量。如果是單台電流突然跳高，才要懷疑軸承或驅動板。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>ISO 等級先決定氣流型態（單向流或亂流）和覆蓋率，台數和風量都從這裡推出來。</li>
<li>算風量用濾網的有效出風面積，不用外框面積。</li>
<li>風機靜壓要用濾網變髒後（約新網 2 倍）的壓損來選，轉速留餘裕。</li>
<li>FFU 的電幾乎全部變成熱，一定要算進 DCC 負荷。</li>
<li>濾網最難攔的是 0.1–0.3 μm 的 MPPS，等級分類就是用它的效率來分。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
  let modArea=1.44, effArea=1.30;
  const ids=['ffu-area','ffu-h','ffu-cov','ffu-v','ffu-dp','ffu-eta'];
  function drawSec(cov, v, ach, nFfu, qTot){
    const s=[];
    // 外框：無塵室結構
    s.push(`<rect x="30" y="20" width="580" height="255" rx="6" fill="none" stroke="var(--ink)" stroke-width="2"/>`);
    // 回風夾道 Plenum
    s.push(`<rect x="31" y="21" width="578" height="58" fill="var(--cold)" fill-opacity=".06"/>`);
    s.push(`<text x="320" y="45" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">回風夾道 Return Air Plenum（微正壓 / 經 DCC 降溫後回風）</text>`);
    // T-bar 天花板位置 y=80, 共 10 格模擬覆蓋率
    const cells=10, wCell=46, xStart=120;
    const nActive=Math.max(1,Math.round(cov/100*cells));
    // 左右側回風豎井
    s.push(`<rect x="31" y="79" width="75" height="195" fill="var(--panel)" stroke="var(--line)"/>`);
    s.push(`<rect x="534" y="79" width="75" height="195" fill="var(--panel)" stroke="var(--line)"/>`);
    s.push(`<text x="68" y="130" text-anchor="middle" font-size="11" fill="var(--mute)">回風豎井</text>`);
    s.push(`<text x="571" y="130" text-anchor="middle" font-size="11" fill="var(--mute)">回風豎井</text>`);
    // DCC 盤管示意
    s.push(`<rect x="44" y="150" width="48" height="55" rx="3" fill="var(--cold)" fill-opacity=".18" stroke="var(--cold)" stroke-width="1.8"/>`);
    s.push(`<text x="68" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="var(--cold)">DCC</text>`);
    s.push(`<rect x="548" y="150" width="48" height="55" rx="3" fill="var(--cold)" fill-opacity=".18" stroke="var(--cold)" stroke-width="1.8"/>`);
    s.push(`<text x="572" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="var(--cold)">DCC</text>`);

    // 均勻分佈 FFU 與盲板
    for(let i=0;i<cells;i++){
      const x=xStart+i*wCell;
      // 均勻挑選啟動格
      const isFfu=Math.floor((i+0.5)*nActive/cells)>Math.floor((i-0.5)*nActive/cells)||i===0&&nActive>=1;
      // 更精確的均勻分佈: Bresenham
      const active=Math.floor((i+1)*nActive/cells)>Math.floor(i*nActive/cells);
      if(active){
        s.push(`<rect x="${x+2}" y="78" width="${wCell-4}" height="24" rx="2" fill="var(--v)" fill-opacity=".28" stroke="var(--v)" stroke-width="1.6"/>`);
        s.push(`<line x1="${x+4}" y1="95" x2="${x+wCell-4}" y2="95" stroke="var(--v)" stroke-width="1.5" stroke-dasharray="3 2"/>`);
        // 向下氣流箭頭
        s.push(`<line x1="${x+wCell/2}" y1="106" x2="${x+wCell/2}" y2="215" stroke="var(--v)" stroke-width="1.6" marker-end="url(#ffu-ar)" opacity=".85"/>`);
      }else{
        s.push(`<rect x="${x+2}" y="84" width="${wCell-4}" height="12" rx="1" fill="var(--mute)" fill-opacity=".25" stroke="var(--mute)" stroke-width="1"/>`);
      }
    }
    // 高架地板 Raised Floor
    s.push(`<line x1="106" y1="238" x2="534" y2="238" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 4"/>`);
    s.push(`<text x="320" y="258" text-anchor="middle" font-size="11" fill="var(--mute)">高架地板 / 下回風層（氣流經側牆 DCC 回到 Plenum）</text>`);
    // 回風箭頭
    s.push(`<path d="M160 255H68V212M68 142V55H110" fill="none" stroke="var(--cold)" stroke-width="2" marker-end="url(#ffu-arc)"/>`);
    s.push(`<path d="M480 255H572V212M572 142V55H530" fill="none" stroke="var(--cold)" stroke-width="2" marker-end="url(#ffu-arc)"/>`);
    // 中央文字摘要
    s.push(`<rect x="195" y="138" width="250" height="58" rx="6" fill="var(--bg)" fill-opacity=".9" stroke="var(--line)"/>`);
    s.push(`<text x="320" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">FFU ${nFfu.toLocaleString()} 台 · 覆蓋率 ${cov}%</text>`);
    s.push(`<text x="320" y="180" text-anchor="middle" font-size="12" fill="var(--v)">總風量 ${Math.round(qTot).toLocaleString()} CMH · ${f(ach,0)} ACH</text>`);
    s.unshift(`<defs><marker id="ffu-ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--v)"/></marker><marker id="ffu-arc" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--cold)"/></marker></defs>`);
    $('ffu-svg').innerHTML=s.join('');
  }

  function drawCurve(qUnit, dp){
    // 繪製單台 FFU Q-P 曲線與 1x / 2x 壓損系統曲線
    const X=q=>65+q/3000*530, Y=p=>175-p/350*145;
    let s='';
    for(let p=0;p<=300;p+=100)s+=`<line x1="65" x2="595" y1="${Y(p)}" y2="${Y(p)}" stroke="var(--line)" stroke-width="1"/><text x="58" y="${Y(p)+4}" text-anchor="end" font-size="10" fill="var(--mute)">${p}</text>`;
    for(let q=0;q<=3000;q+=600)s+=`<line x1="${X(q)}" x2="${X(q)}" y1="25" y2="175" stroke="var(--line)" stroke-width="1"/><text x="${X(q)}" y="190" text-anchor="middle" font-size="10" fill="var(--mute)">${q}</text>`;
    s+=`<path d="M65 25V175H595" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
    s+=`<text x="330" y="205" text-anchor="middle" font-size="11" fill="var(--mute)">單台風量 Q (CMH)</text>`;
    s+=`<text x="18" y="100" text-anchor="middle" font-size="11" fill="var(--mute)" transform="rotate(-90 18 100)">靜壓 ΔP (Pa)</text>`;

    // 系統曲線 1: 通過 (qUnit, dp) -> P = k1 * Q^2
    const k1=dp/(qUnit*qUnit);
    // 系統曲線 2: 積塵終期 2*dp (濾網壓損約占大宗，示意 1.8x 總壓損)
    const k2=(dp*1.8)/(qUnit*qUnit);
    const mkSys=(k,col,dash)=>{
      const pts=[];
      for(let q=0;q<=2800;q+=100){
        const p=k*q*q;
        if(p<=340)pts.push(`${X(q).toFixed(1)},${Y(p).toFixed(1)}`);
      }
      return pts.length>1?`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2" ${dash?`stroke-dasharray="${dash}"`:''}/>`:'';
    };
    s+=mkSys(k1,'var(--cold)','');
    s+=mkSys(k2,'var(--hot)','5 4');

    // 定轉速風機曲線 (示意二次曲線，通過 qUnit, dp，假設 0 風量靜壓為 280 Pa)
    const p0=Math.max(dp+90,260);
    const kf=(p0-dp)/(qUnit*qUnit);
    const fpts=[];
    for(let q=0;q<=2900;q+=100){
      const p=p0-kf*q*q;
      if(p>=0)fpts.push(`${X(q).toFixed(1)},${Y(p).toFixed(1)}`);
    }
    s+=`<polyline points="${fpts.join(' ')}" fill="none" stroke="var(--v)" stroke-width="2.2"/>`;

    // 定轉速在新阻抗下的交點: p0 - kf*q^2 = k2*q^2 => q = sqrt(p0/(kf+k2))
    const qDrop=Math.sqrt(p0/(kf+k2)), pDrop=k2*qDrop*qDrop;
    // EC 恆風量目標點: (qUnit, dp*1.8)
    const pEc=Math.min(340,dp*1.8);
    s+=`<circle cx="${X(qUnit)}" cy="${Y(dp)}" r="5" fill="var(--cold)"/>`;
    s+=`<text x="${X(qUnit)+8}" y="${Y(dp)+14}" font-size="11" font-weight="700" fill="var(--cold)">初期設計點 (${Math.round(qUnit)} CMH, ${dp} Pa)</text>`;
    if(pEc<=330){
      s+=`<line x1="${X(qUnit)}" y1="${Y(dp)}" x2="${X(qUnit)}" y2="${Y(pEc)}" stroke="var(--ok)" stroke-width="2" stroke-dasharray="3 3"/>`;
      s+=`<circle cx="${X(qUnit)}" cy="${Y(pEc)}" r="5" fill="var(--ok)"/>`;
      s+=`<text x="${X(qUnit)+8}" y="${Y(pEc)-6}" font-size="11" font-weight="700" fill="var(--ok)">EC 恆風量升速補壓</text>`;
    }
    s+=`<circle cx="${X(qDrop)}" cy="${Y(pDrop)}" r="5" fill="var(--hot)"/>`;
    s+=`<text x="${X(qDrop)-8}" y="${Y(pDrop)-8}" text-anchor="end" font-size="11" fill="var(--hot)">定轉速掉風量 (${Math.round(qDrop)} CMH)</text>`;
    $('ffu-curve').innerHTML=s;
  }

  function run(){
    const area=+$('ffu-area').value, h=+$('ffu-h').value, cov=+$('ffu-cov').value;
    const v=+$('ffu-v').value, dp=+$('ffu-dp').value, eta=+$('ffu-eta').value;
    out('ffu-o-area',area.toLocaleString()+' m²');
    out('ffu-o-h',f(h,1)+' m');
    out('ffu-o-cov',cov+' %');
    out('ffu-o-v',f(v,2)+' m/s');
    out('ffu-o-dp',dp+' Pa');
    out('ffu-o-eta',eta+' %');

    const nFfu=Math.ceil(area*(cov/100)/modArea);
    const qUnit=effArea*v*3600; // CMH
    const qTot=nFfu*qUnit;
    const ach=qTot/(area*h);
    const vRoom=qTot/(area*3600);
    const pUnit=(qUnit/3600)*dp/(eta/100); // W
    const pTotKw=(nFfu*pUnit)/1000;
    const wPerM2=(pTotKw*1000)/area;

    $('ffu-res').innerHTML=
      ro([['FFU 總台數',nFfu.toLocaleString(),'台'],['總循環風量',Math.round(qTot).toLocaleString(),'CMH']])+
      kv([
        ['單台額定風量',Math.round(qUnit).toLocaleString(),'CMH'],
        ['換氣次數 ACH',f(ach,1),'次/h'],
        ['全室平均斷面風速',f(vRoom,3),'m/s'],
        ['單台輸入電功率',f(pUnit,1),'W'],
        ['FFU 總耗電（＝DCC 新增顯熱）',f(pTotKw,1),'kW'],
        ['單位面積風機功耗',f(wPerM2,1),'W/m²']
      ]);

    const chk=[];
    if(v<0.30)chk.push(`<div class="alert mid">濾網面風速 ${f(v,2)} m/s 偏低，單向流區建議 0.35–0.45 m/s 以維持氣流平行度與抗干擾能力。</div>`);
    else if(v>0.50)chk.push(`<div class="alert mid">濾網面風速 ${f(v,2)} m/s 偏高，壓損與功耗以接近平方/三次方關係急升，且局部可能產生亂流捲吸。</div>`);
    else chk.push(`<div class="alert ok">濾網面風速 ${f(v,2)} m/s 落在常見設計區間（0.30–0.50 m/s）。</div>`);

    if(cov>=60&&vRoom<0.25)chk.push(`<div class="alert mid">覆蓋率 ${cov}% 但全室斷面平均風速僅 ${f(vRoom,2)} m/s，單向流維持困難。</div>`);
    if(dp>=220)chk.push(`<div class="alert bad">總靜壓 ${dp} Pa 偏高，請確認是否已屆濾網更換終壓損，或回風夾道/DCC 壓損過大。</div>`);
    $('ffu-chk').innerHTML=chk.join('');

    drawSec(cov,v,ach,nFfu,qTot);
    drawCurve(qUnit,dp);
  }

  $('ffu-seg').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    $('ffu-seg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const [c,v]=b.dataset.p.split(',');
    $('ffu-cov').value=c;$('ffu-v').value=v;
    run();
  });
  $('ffu-sz').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    $('ffu-sz').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const [m,ef]=b.dataset.s.split(',');
    modArea=+m;effArea=+ef;
    run();
  });
  ids.forEach(id=>$(id).addEventListener('input',run));
  run();
}});
