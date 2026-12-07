/* 模組：DCC 乾盤管 */
HV.mod({id:'dcc',links:['ffu','mau','coil','rcu'],concepts:['dp','shf','dewmargin'],sys:'air',dom:['cr'],order:55,name:'DCC 乾盤管',short:'DCC',desc:'只處理顯熱、進水溫度高於露點、防結露',
html:`<div class="band">
<div class="intro">
<div><h2>DCC 乾盤管：顯潛熱分離與露點防結露控制</h2>
<p>無塵室的潛熱（人員、外氣）集中由 <a href="#mau">MAU</a> 控制，室內製程機台、照明與 <a href="#ffu">FFU</a> 產生的大量<b>純顯熱</b>則由安裝在回風豎井或夾道的 DCC（Dry Cooling Coil）移除。DCC 的最高指導原則是「<b>進水溫度高於室內露點</b>」，維持盤管表面乾燥不結露，才能使用高溫冰水、提升冰機效率並避免滴水風險。</p></div>
<div class="key">Tw_in &gt; T_dp + 安全餘裕（≥ 2 K）</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="dcc-svg" viewBox="0 0 640 300" role="img" aria-label="DCC 乾盤管逆流溫度剖面與露點餘裕示意"></svg></div>
<p class="hint">逆流溫度剖面：藍線為冰水升溫（Tw_in → Tw_out）、紅/橘線為空氣降溫（Tr → Ta_out）。綠色虛線為室內露點 DP；當冰水進水 Tw_in 落入露點以下紅色危險區時，盤管表面將結露。</p>
</div>
<div class="card">
<div class="grp"><h4>無塵室空氣側條件</h4>
<label class="sl"><span class="r"><span>室內回風乾球 Tr</span><output id="dcc-o-tr"></output></span><input type="range" id="dcc-tr" min="18" max="26" step="0.5" value="22"></label>
<label class="sl"><span class="r"><span>室內相對濕度 RH</span><output id="dcc-o-rh"></output></span><input type="range" id="dcc-rh" min="30" max="65" step="1" value="45"></label>
<label class="sl"><span class="r"><span>區域顯熱負荷 Qs（含 FFU 發熱）</span><output id="dcc-o-qs"></output></span><input type="range" id="dcc-qs" min="50" max="1000" step="10" value="300"></label>
<label class="sl"><span class="r"><span>通過 DCC 循環風量</span><output id="dcc-o-cmh"></output></span><input type="range" id="dcc-cmh" min="20000" max="200000" step="5000" value="80000"></label>
</div>
<div class="grp"><h4>冰水側條件</h4>
<label class="sl"><span class="r"><span>DCC 冰水進水 Tw_in</span><output id="dcc-o-twi"></output></span><input type="range" id="dcc-twi" min="7" max="20" step="0.5" value="14"></label>
<label class="sl"><span class="r"><span>冰水設計溫差 ΔTw</span><output id="dcc-o-dtw"></output></span><input type="range" id="dcc-dtw" min="3" max="8" step="0.5" value="5"></label>
<div class="tg" style="margin-top:6px">
<button class="chip" data-dcc="22,45,300,80000,14,5">標準中溫 14/19°C</button>
<button class="chip" data-dcc="22,45,300,80000,7,5">誤用 7°C 冰水（結露）</button>
<button class="chip" data-dcc="23,55,300,80000,14,5">高濕度餘裕不足</button>
</div>
</div>
<div class="grp"><h4>計算結果</h4><div id="dcc-res"></div></div>
<div class="grp"><h4>結露與熱傳檢核</h4><div id="dcc-chk"></div></div>
</div>
</div>

<div class="sec">
<h3>為什麼無塵室要分開做 MAU 與 DCC</h3>
<p class="lead">如果把所有顯熱都交給 7 °C 冰水盤管處理，空氣被冷卻到露點以下會大量凝結水氣，不僅白白除濕浪費潛熱冷量，還會把整個無塵室的濕度拉偏，逼迫 MAU 消耗額外蒸汽或電熱來補濕。</p>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>顯潛熱分離（Decoupling）</h4><div class="dir">MAU 管濕度，DCC 管溫度</div><p>無塵室總風量極大（動輒數十萬 CMH），但製程幾乎只有顯熱。讓 MAU 以低溫冰水鎖定外氣露點並維持正壓，DCC 只用中溫冰水移除顯熱，兩者控制互不打架。</p><div class="eq">RSHF ≈ 1.0，DCC 盤管過程線在空氣線圖上為水平向左（等含濕量 W）。</div></div>
<div class="lc" style="--c:var(--ok)"><h4>高溫冰水拉高主機 COP</h4><div class="dir">常見 13–15 °C 供水</div><p>冰水供水從 7 °C 提高到 14 °C，蒸發溫度大幅上升、壓縮機揚程（Lift）縮小，冰水機 COP 可顯著提升；在氣候涼爽季節也能大幅增加自然冷卻（Free Cooling）時數。</p></div>
<div class="lc" style="--c:var(--dp)"><h4>露點安全餘裕</h4><div class="dir">Tw_in − T_dp ≥ 2–3 K</div><p>理論上只要進水溫度高於空氣露點就不會結露，但工程上必須預留感測器誤差、空間濕度分佈不均與控制反應時間，通常要求至少 2–3 K 安全餘裕。</p></div>
<div class="lc" style="--c:var(--v)"><h4>低面風速、低壓損設計</h4><div class="dir">面風速常見 1.5–2.2 m/s</div><p>DCC 裝在循環風路中，空氣側壓損會直接疊加在所有 FFU 的靜壓需求上。因此 DCC 盤管迎風面積通常做大、鰭片間距不過密，壓損控制在約 30–80 Pa 級距。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>高溫水從哪來</h4><div class="dir">獨立主機 / 板熱 / 混水</div><p>中溫冰水可由專用的高溫冰水機直接產出（效率最佳），也可由 7 °C 主冰水透過板式熱交換器（PHE）或三通混水旁通降溫取得（初設成本低但主機沒吃到高蒸發溫度紅利）。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>滴水盤與漏水偵測</h4><div class="dir">Dry Coil 還是要防萬一</div><p>理想狀態 DCC 永不結露，但開機初期室內尚未除濕完成、閥件內漏或濕度異常飆高時仍可能短暫結露；實務上常設不鏽鋼乾式滴水盤搭配漏水偵測線（Leak Sensor）。</p></div>
</div></div>
</div>`,
init(){
  const ids=['dcc-tr','dcc-rh','dcc-qs','dcc-cmh','dcc-twi','dcc-dtw'];
  function draw(tr, taOut, twi, two, dp){
    const allT=[tr,taOut,twi,two,dp,dp+2];
    const tMin=Math.floor(Math.min(...allT,4)/2)*2;
    const tMax=Math.ceil(Math.max(...allT,28)/2)*2;
    const Y=t=>255-(t-tMin)/(tMax-tMin)*215;
    const xL=110, xR=530;
    let s='';
    // 背景危險區 (<= dp)
    const yDp=Y(dp), ySafe=Y(dp+2);
    s+=`<rect x="${xL}" y="${yDp}" width="${xR-xL}" height="${255-yDp}" fill="var(--hot)" fill-opacity=".10"/>`;
    s+=`<rect x="${xL}" y="${ySafe}" width="${xR-xL}" height="${yDp-ySafe}" fill="var(--warn)" fill-opacity=".10"/>`;
    // 水平格線
    const step=tMax-tMin>20?4:2;
    for(let t=tMin;t<=tMax;t+=step){
      s+=`<line x1="${xL}" x2="${xR}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)" stroke-width="1"/>`;
      s+=`<text x="${xL-8}" y="${Y(t)+4}" text-anchor="end" font-size="11" fill="var(--mute)">${t}°C</text>`;
    }
    s+=`<path d="M${xL} 35V255H${xR}V35" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
    s+=`<text x="${xL}" y="275" text-anchor="middle" font-size="11" fill="var(--ink)">進風側 / 出水側</text>`;
    s+=`<text x="${xR}" y="275" text-anchor="middle" font-size="11" fill="var(--ink)">出風側 / 進水側</text>`;
    s+=`<text x="320" y="293" text-anchor="middle" font-size="11" fill="var(--mute)">DCC 盤管熱交換長度方向（逆流配置）</text>`;

    // 露點與安全餘裕線
    s+=`<line x1="${xL}" x2="${xR}" y1="${yDp}" y2="${yDp}" stroke="var(--dp)" stroke-width="2" stroke-dasharray="6 4"/>`;
    s+=`<text x="${xR+6}" y="${yDp+4}" font-size="11" font-weight="700" fill="var(--dp)">露點 ${f(dp,1)}°C</text>`;
    s+=`<line x1="${xL}" x2="${xR}" y1="${ySafe}" y2="${ySafe}" stroke="var(--warn)" stroke-width="1.4" stroke-dasharray="3 3"/>`;
    s+=`<text x="${xR+6}" y="${ySafe+4}" font-size="10" fill="var(--warn)">+2K 安全線</text>`;

    // 空氣側降溫線 (左 Tr -> 右 taOut)
    s+=`<line x1="${xL}" y1="${Y(tr)}" x2="${xR}" y2="${Y(taOut)}" stroke="var(--hot)" stroke-width="3"/>`;
    s+=`<circle cx="${xL}" cy="${Y(tr)}" r="5" fill="var(--hot)"/><text x="${xL+8}" y="${Y(tr)-8}" font-size="12" font-weight="700" fill="var(--hot)">Tr ${f(tr,1)}°C</text>`;
    s+=`<circle cx="${xR}" cy="${Y(taOut)}" r="5" fill="var(--hot)"/><text x="${xR-8}" y="${Y(taOut)-8}" text-anchor="end" font-size="12" font-weight="700" fill="var(--hot)">Ta_out ${f(taOut,1)}°C</text>`;

    // 水側升溫線 (右 twi -> 左 two)
    const wCol=twi<=dp?'var(--bad, var(--hot))':'var(--cold)';
    s+=`<line x1="${xR}" y1="${Y(twi)}" x2="${xL}" y2="${Y(two)}" stroke="${wCol}" stroke-width="3"/>`;
    s+=`<circle cx="${xR}" cy="${Y(twi)}" r="5.5" fill="${wCol}"/><text x="${xR-8}" y="${Y(twi)+16}" text-anchor="end" font-size="12" font-weight="700" fill="${wCol}">Tw_in ${f(twi,1)}°C</text>`;
    s+=`<circle cx="${xL}" cy="${Y(two)}" r="5" fill="${wCol}"/><text x="${xL+8}" y="${Y(two)+16}" font-size="12" font-weight="700" fill="${wCol}">Tw_out ${f(two,1)}°C</text>`;

    $('dcc-svg').innerHTML=s;
  }

  function run(){
    const tr=+$('dcc-tr').value, rh=+$('dcc-rh').value, qs=+$('dcc-qs').value;
    const cmh=+$('dcc-cmh').value, twi=+$('dcc-twi').value, dtw=+$('dcc-dtw').value;
    out('dcc-o-tr',f(tr,1)+' °C'); out('dcc-o-rh',rh+' %');
    out('dcc-o-qs',qs+' kW'); out('dcc-o-cmh',cmh.toLocaleString()+' CMH');
    out('dcc-o-twi',f(twi,1)+' °C'); out('dcc-o-dtw',f(dtw,1)+' K');

    const R=stRH(tr,rh);
    const dp=R.dp;
    const margin=twi-dp;
    const mAir=cmh/3600/R.v;
    const cpAir=1.006+1.86*R.W;
    const dTa=qs/(mAir*cpAir);
    const taOut=tr-dTa;
    const two=twi+dtw;
    const vw=qs/(1.163*dtw); // m3/h
    const lpm=vw*1000/60;

    $('dcc-res').innerHTML=
      ro([['室內露點溫度 DP',f(dp,1),'°C'],['露點安全餘裕',f(margin,1),'K']])+
      kv([
        ['室內含濕量 W',f(R.W*1000,2),'g/kg\''],
        ['空氣側溫降 ΔTa',f(dTa,1),'K'],
        ['DCC 出風溫度 Ta_out',f(taOut,1),'°C'],
        ['冰水出水溫度 Tw_out',f(two,1),'°C'],
        ['所需冰水流量',f(vw,1),'m³/h'],
        ['冰水流量（LPM）',Math.round(lpm).toLocaleString(),'LPM']
      ]);

    const chk=[];
    if(margin<=0){
      chk.push(`<div class="alert bad"><b>必然結露！</b>冰水進水 ${f(twi,1)} °C 低於室內露點 ${f(dp,1)} °C（餘裕 ${f(margin,1)} K）。盤管將產生冷凝水並破壞無塵室濕度控制。</div>`);
    }else if(margin<2){
      chk.push(`<div class="alert mid"><b>露點餘裕不足（${f(margin,1)} K &lt; 2.0 K）：</b>感測器誤差、閥門微漏或室內局部濕度波動即可能導致結露，建議提高冰水進水溫度或降低 MAU 露點。</div>`);
    }else{
      chk.push(`<div class="alert ok"><b>防結露檢核通過：</b>露點餘裕 ${f(margin,1)} K ≥ 2.0 K，可維持純顯熱乾工況運轉。</div>`);
    }
    if(taOut<=twi){
      chk.push(`<div class="alert bad"><b>熱傳不可行：</b>計算出風溫度 ${f(taOut,1)} °C 低於或等於進水溫度 ${f(twi,1)} °C，需增加循環風量或降低進水溫度。</div>`);
    }else if(two>=tr){
      chk.push(`<div class="alert bad"><b>出水溫度高於進風：</b>冰水出水 ${f(two,1)} °C ≥ 進風 ${f(tr,1)} °C，違反熱力學第二定律，請縮小冰水 ΔTw。</div>`);
    }else if((taOut-twi)<2){
      chk.push(`<div class="alert mid">盤管趨近溫差（Ta_out − Tw_in = ${f(taOut-twi,1)} K）極小，需要多排數大面積盤管，空氣側壓損會上升。</div>`);
    }
    $('dcc-chk').innerHTML=chk.join('');

    draw(tr,taOut,twi,two,dp);
  }

  document.querySelectorAll('[data-dcc]').forEach(b=>b.addEventListener('click',()=>{
    const v=b.dataset.dcc.split(',');
    ids.forEach((id,i)=>$(id).value=v[i]);
    run();
  }));
  ids.forEach(id=>$(id).addEventListener('input',run));
  run();
}});
