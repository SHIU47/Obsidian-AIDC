/* 模組：潔淨室壓差與氣流控制 */
HV.concept({id:'pressgrad',name:'壓差梯度與氣流方向',home:'pressure',desc:'從高潔淨度往低潔淨度維持正壓階梯，確保開門或門縫氣流只出不進'});

HV.mod({id:'pressure',links:['mau','exhaust','ffu','rcu'],concepts:['pressgrad'],sys:'clean',dom:['cr'],order:20,name:'潔淨室壓差與氣流控制',short:'壓差控制',desc:'正壓梯度、門縫滲漏計算 Q = Cd·A·√(2ΔP/ρ)、MAU 補給與排氣補償',
html:`<div class="band">
<div class="intro">
<div><h2>潔淨室壓差與氣流控制：以風量差建立防線</h2>
<p>壓差不是憑空產生的，而是<b>「進風大於排風（含滲漏）」</b>的結果。潔淨室透過從高潔淨區往低潔淨區遞減的正壓階梯，確保微粒在開門或結構縫隙處只出不進；同時利用氣閘室（Airlock）緩衝，避免單次開門造成主區失壓。</p></div>
<div style="display:flex;justify-content:flex-end"><div class="seg" id="prs-seg"><button data-s="norm" aria-pressed="true">正常閉門運轉</button><button data-s="door" aria-pressed="false">單門開啟瞬間</button><button data-s="exh" aria-pressed="false">製程排氣突增</button></div></div>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>壓差靠「補進來比排出去多」</b>無塵室的正壓，是 MAU 補進來的外氣比排氣和門縫漏掉的空氣多一點點撐出來的。FFU、RCU 的循環風量不算在內。</div>
  <div><b>一級差 10–15 Pa</b>壓差太小，開門時髒空氣會倒灌；太大，門推不開、門縫會嘯叫。所以相鄰兩區通常差 10–15 Pa。</div>
  <div><b>壓差建不起來，多半是漏風</b>現場壓差上不去，八成不是風量算錯，而是庫板接縫、穿牆孔、門底封條在漏。</div>
</div>
<div class="work">
<div class="chartbox"><div class="scroll"><svg id="prs-svg" viewBox="0 0 760 310" style="width:100%;min-width:560px;height:auto" role="img" aria-label="潔淨室壓差階梯與氣流方向示意圖"></svg></div><p class="hint" id="prs-hint"></p></div>
<div class="card">
<label class="sl"><span class="r"><span>目標壓差 ΔP（對相鄰低壓區）</span><output id="prs-odp"></output></span><input type="range" id="prs-dp" min="5" max="30" step="1" value="15"></label>
<label class="sl"><span class="r"><span>等效門縫 / 結構洩漏面積 A</span><output id="prs-oa"></output></span><input type="range" id="prs-a" min="0.01" max="0.20" step="0.01" value="0.04"></label>
<label class="sl"><span class="r"><span>孔口流量係數 Cd</span><output id="prs-ocd"></output></span><input type="range" id="prs-cd" min="0.55" max="0.75" step="0.01" value="0.65"></label>
<label class="sl"><span class="r"><span>製程排氣總量 Q_exhaust</span><output id="prs-oexh"></output></span><input type="range" id="prs-exh" min="0" max="20000" step="500" value="8000"></label>
<label class="sl"><span class="r"><span>平衡餘裕係數（開門 / 老化緩衝）</span><output id="prs-omrg"></output></span><input type="range" id="prs-mrg" min="0" max="30" step="5" value="10"></label>
<div class="grp"><h4>風量平衡計算結果</h4><div id="prs-res"></div></div>
</div>
</div>
<div class="sec">
<h3>先把幾個名詞講白話</h3>
<p class="lead">壓差這一章的數字都很小，但每一個都和「空氣往哪裡跑」有關。</p>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>壓差梯度</h4><div class="dir">由內往外一級一級降低</div><p>最乾淨的核心區壓力最高，往走道、更衣室、外面一級一級降。這樣門縫的空氣永遠從乾淨的地方往髒的地方吹。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>等效洩漏面積 A</h4><div class="dir">所有縫隙加起來有多大</div><p>門縫、庫板接縫、穿牆孔、天花板縫，全部加總成一個等效的開口面積。上方預設 0.04 m²，大約是一張 20 × 20 cm 的開口。</p></div>
<div class="lc" style="--c:var(--wb)"><h4>門縫流速</h4><div class="dir">空氣從門縫擠出去的速度</div><p>壓差越大，門縫流速越快。15 Pa 時約 3.2 m/s。流速夠快，微粒就跑不進來，這也是 10–15 Pa 的由來之一。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>滲漏風量</h4><div class="dir">從縫隙漏出去的風</div><p>Q ＝ Cd × A × √(2ΔP / ρ)。要維持壓差，MAU 就要一直補這些漏掉的風。</p></div>
<div class="lc" style="--c:var(--h)"><h4>MAU 補風量</h4><div class="dir">要補多少外氣</div><p>MAU 補風 ＝（製程排氣 ＋ 門縫滲漏）× 餘裕。不是隨便抓 1 次換氣，因為房間大小和門縫多少不成正比。</p></div>
<div class="lc" style="--c:var(--cold)"><h4>氣閘室 Airlock</h4><div class="dir">兩扇門中間的小房間</div><p>放在壓差差很多的兩區之間，兩扇門互鎖不能同時開，讓開門時的壓力衝擊只影響這個小空間。</p></div>
</div>
<div class="call memo" style="margin-top:16px"><b>一句話記住</b>MAU 補進的外氣要等於排氣加門縫漏風，再加一點餘裕，壓差才撐得住；縫隙越少，需要補的風越少。</div>
</div>
<div class="sec">
<h3>算一次給你看：要維持 15 Pa 需要多少 MAU</h3>
<p class="lead">用上方計算機的預設值。</p>
<div class="doc">
<ol class="flow">
<li><b>算門縫漏多少風</b>洩漏面積 0.04 m²、流量係數 0.65、壓差 15 Pa。門縫流速 √(2 × 15 ÷ 1.2) ≈ 5 m/s，乘上 Cd 後約 <b>3.25 m/s</b>，漏風 0.65 × 0.04 × 5 × 3,600 ≈ <b>468 CMH</b>。</li>
<li><b>加上製程排氣</b>排氣 8,000 CMH ＋ 漏風 468 CMH ＝ 8,468 CMH。</li>
<li><b>加餘裕</b>乘 1.1，給開門和縫隙老化用 → MAU 外氣約 <b>9,315 CMH</b>，其中餘裕約 847 CMH。</li>
<li><b>看看開門會怎樣</b>一扇 2.1 m² 的門全開時，這 847 CMH 的餘裕分到整個門口，風速只有約 <b>0.17 m/s</b>，擋不住倒灌。這就是為什麼高差壓區之間要做氣閘室和門互鎖。</li>
</ol>
<div class="call warn"><b>漏風面積多一倍會怎樣</b>把洩漏面積拉到 0.08 m²，漏風就變成約 940 CMH。如果 MAU 只照 0.04 m² 設計，餘裕會被吃光，壓差就掉下來。所以現場先把縫封好，比加大 MAU 有用。</div>
</div>
</div>

<div class="sec">
<h3>壓差與風量平衡核心公式</h3>
<p class="lead">潔淨室的壓力控制本質上是質量守恆：任何空間的 MAU 補給風量必須等於製程排氣、回風排氣與圍護結構滲漏風量之和。</p>
<div class="grid3" style="margin-top:14px">
<div class="lc" style="--c:var(--cold)"><h4>空間風量平衡</h4><p><code>Q_MAU = Q_exhaust + Q_leakage + Q_margin</code><br>注意：<b>RCU / FFU 的內部循環風量不改變總質量平衡</b>（僅在空間內循環），決定室壓的是「外氣補風」與「排氣＋滲漏」的淨差值。</p></div>
<div class="lc" style="--c:var(--brand)"><h4>門縫滲漏公式</h4><p>孔口流動（空氣 ρ ≈ 1.2 kg/m³）：<br><code>Q_leak = 3,600 × Cd × A × √(2·ΔP / ρ)</code>（CMH）。<br>通用冪次關係 <code>Q = C·A·ΔPⁿ</code> 中，縫隙流指數 n 約 0.5–0.65；代表壓差加倍，滲漏量約增為 √2 ≈ 1.41 倍。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>氣閘室與開門防逆流</h4><p>當兩區之間的門全開時，壓差會瞬間趨近於 0 Pa。此時改以通過門洞的<b>外吹面風速</b>（常見 0.2–0.5 m/s）阻擋污染逆流，因此潔淨室對外必須設置互鎖氣閘（Airlock）降低同時開門風險。</p></div>
</div></div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>由外往內一級差 10–15 Pa；MAU 補風＝排氣＋門縫滲漏＋餘裕；排氣變動大的區域用風量追蹤</td><td><a href="#pressure/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>要有門縫滲漏計算書；排氣最大和最小兩種工況都要檢查；傳送器量程要配合壓差大小</td><td><a href="#pressure/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>庫板接縫和穿牆孔封實；門底自動密封條要觸地；引壓管不能折、高低壓不能接反</td><td><a href="#pressure/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>先完成風量 TAB 再調壓差 PID；煙霧測試確認門縫往外吹；測開門後多久恢復</td><td><a href="#pressure/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>壓差緩降是漏風或濾網塞，突升是排氣阻塞；夜間和歲修也要維持至少 5–10 Pa 正壓</td><td><a href="#pressure/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>FFU 循環風量有 100 萬 CMH，為什麼對正壓沒幫助？</p><div>循環風是從無塵室抽出去又送回來，進出相等。只有 MAU 補進來比排出去多的那部分，才能撐起正壓。</div></div>
<div class="recall"><p>壓差設定 15 Pa 卻一直只有 5 Pa，第一步該查什麼？</p><div>先查漏風：庫板接縫、天花板上方穿牆孔、門底封條有沒有觸地。八成問題在這裡，不是 MAU 風量不夠。</div></div>
<div class="recall"><p>壓差傳送器為什麼不能選 0–500 Pa 的量程？</p><div>實際只量 10–15 Pa，用 0–500 Pa 量程，誤差可能就有好幾 Pa，控制會不穩。要選 0–50 Pa 或 ±50 Pa。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>正壓來自 MAU 補風比排氣多，循環風量不算。</li>
<li>相鄰兩區通常差 10–15 Pa：夠防倒灌，又推得開門。</li>
<li>MAU 補風＝（製程排氣＋門縫滲漏）× 餘裕，不要直接抓 1 ACH。</li>
<li>壓差建不起來，先查漏風，再查風量。</li>
<li>非生產時段可以降風量，但正壓不能歸零。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
  let scen='norm';
  function drawSvg(dp,qLeak,qExh,qMau){
    const s=$('prs-svg');
    // 定義四個區域：ISO 5 主區, ISO 6 緩衝區, ISO 7 氣閘/更衣室, 大氣/走廊
    let p1=dp*2+10, p2=dp+10, p3=10, p4=0;
    let d12=dp, d23=dp, d34=10;
    let c1='var(--ok)', c2='var(--cold)', c3='var(--brand)', msg='各區維持正常正壓階梯，氣流由高潔淨區單向流出。';
    let doorOpen=false, exhSpike=false;

    if(scen==='door'){
      doorOpen=true;
      // 假設 ISO 6 與 ISO 7 之間氣閘門開啟，兩者壓差崩跌至 ~1 Pa
      p2=p3+1; d12=p1-p2; d23=1;
      c2='var(--warn)';
      msg='氣閘單門開啟：ISO 6 與 ISO 7 壓差驟降，但因有氣閘緩衝，ISO 5 主區仍維持正壓未受污染！';
    }else if(scen==='exh'){
      exhSpike=true;
      // 排氣突增但 MAU 未及時補償，主區失壓成負壓或過低
      p1=2; p2=4; p3=5; d12=-2; d23=-1;
      c1='var(--bad)'; c2='var(--warn)';
      msg='警示：製程排氣突增且 MAU 未前饋補償，主區對相鄰區出現負壓逆流風險！';
    }

    const bar=(x,y,h,p,title,cls,col)=>`
      <rect x="${x}" y="${220-h}" width="125" height="${h}" rx="4" fill="${col}" fill-opacity=".22" stroke="${col}" stroke-width="2"/>
      <text x="${x+62}" y="${210-h}" text-anchor="middle" font-size="13" font-weight="700" fill="${col}">+${p} Pa</text>
      <text x="${x+62}" y="242" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${title}</text>
      <text x="${x+62}" y="258" text-anchor="middle" font-size="11" fill="var(--mute)">${cls}</text>`;

    const h1=Math.min(150,Math.max(25,p1*2.6)), h2=Math.min(130,Math.max(25,p2*2.6)), h3=Math.min(100,Math.max(25,p3*2.6));

    s.innerHTML=`
      <defs><marker id="prs-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="currentColor"/></marker></defs>
      <line x1="25" y1="220" x2="735" y2="220" stroke="var(--ink)" stroke-width="1.5"/>
      ${bar(45,220,h1,p1,'主潔淨室','ISO 5 (Class 100)',c1)}
      ${bar(225,220,h2,p2,'緩衝 / 次潔淨區','ISO 6 (Class 1,000)',c2)}
      ${bar(405,220,h3,p3,'更衣 / 氣閘室','ISO 7 (Airlock)',c3)}
      <rect x="585" y="205" width="125" height="15" rx="3" fill="var(--mute)" fill-opacity=".18" stroke="var(--mute)"/>
      <text x="647" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="var(--mute)">0 Pa (參考)</text>
      <text x="647" y="242" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">一般走廊 / 室外</text>
      <text x="647" y="258" text-anchor="middle" font-size="11" fill="var(--mute)">非潔淨區</text>

      <!-- 級間氣流箭頭 -->
      <path d="${exhSpike?'M220 175 H175':'M175 175 H220'}" fill="none" stroke="${exhSpike?'var(--bad)':'var(--ok)'}" stroke-width="2.5" style="color:${exhSpike?'var(--bad)':'var(--ok)'}" marker-end="url(#prs-ar)"/>
      <text x="197" y="165" text-anchor="middle" font-size="11" font-weight="700" fill="${exhSpike?'var(--bad)':'var(--ink)'}">ΔP=${d12} Pa</text>

      <path d="${exhSpike?'M400 175 H355':'M355 175 H400'}" fill="none" stroke="${doorOpen?'var(--warn)':(exhSpike?'var(--bad)':'var(--ok)')}" stroke-width="2.5" style="color:${doorOpen?'var(--warn)':(exhSpike?'var(--bad)':'var(--ok)')}" marker-end="url(#prs-ar)"/>
      <text x="377" y="165" text-anchor="middle" font-size="11" font-weight="700" fill="${doorOpen?'var(--warn)':(exhSpike?'var(--bad)':'var(--ink)')}">${doorOpen?'門開 ΔP≈1':'ΔP='+d23+' Pa'}</text>

      <path d="M535 175 H580" fill="none" stroke="var(--ok)" stroke-width="2.5" style="color:var(--ok)" marker-end="url(#prs-ar)"/>
      <text x="557" y="165" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">ΔP=${d34} Pa</text>

      <!-- 總平衡摘要 -->
      <text x="380" y="290" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">MAU 設計補風 ${qMau.toLocaleString()} CMH ＝ 製程排氣 ${qExh.toLocaleString()} + 滲漏 ${Math.round(qLeak).toLocaleString()} + 餘裕</text>`;
    $('prs-hint').textContent=msg;
  }

  function run(){
    const dp=+$('prs-dp').value, A=+$('prs-a').value, cd=+$('prs-cd').value;
    const qExh=+$('prs-exh').value, mrg=+$('prs-mrg').value/100;
    out('prs-odp',dp+' Pa'); out('prs-oa',f(A,2)+' m²'); out('prs-ocd',f(cd,2));
    out('prs-oexh',qExh.toLocaleString()+' CMH'); out('prs-omrg',Math.round(mrg*100)+' %');

    const rho=1.2;
    const vGap = cd * Math.sqrt((2*dp)/rho); // m/s 有效流速
    const qLeak = 3600 * A * vGap; // CMH
    const qBase = qExh + qLeak;
    const qMargin = qBase * mrg;
    const qMau = Math.round(qBase + qMargin);
    // 若發生單扇門 (1.0m x 2.1m = 2.1 m2) 全開時，純靠餘裕或現有漏風+餘裕能提供的面風速參考
    const qDoorSupply = qLeak + qMargin;
    const vDoor = (qDoorSupply / 3600) / 2.1;

    $('prs-res').innerHTML = ro([
      ['門縫滲漏風量 Q_leak', Math.round(qLeak).toLocaleString(), 'CMH'],
      ['所需 MAU 外氣總量', qMau.toLocaleString(), 'CMH']
    ]) + kv([
      ['門縫氣流理論流速', f(vGap,2), 'm/s'],
      ['餘裕緩衝風量', Math.round(qMargin).toLocaleString(), 'CMH'],
      ['單門(2.1m²)全開防逆流參考風速', f(vDoor,2), 'm/s']
    ]) + (dp<10 ? `<div class="alert mid">級間壓差低於 10 Pa 時，易受空調啟停或人員走動擾動而波動，ISO 14644-4 常建議維持 5–20 Pa 之間（多數取 10–15 Pa）。</div>` : '');

    drawSvg(dp,qLeak,qExh,qMau);
  }

  $('prs-seg').addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b)return;
    scen=b.dataset.s;
    $('prs-seg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    run();
  });

  ['prs-dp','prs-a','prs-cd','prs-exh','prs-mrg'].forEach(id=>$(id).addEventListener('input',run));
  renders.push(run);
  run();
}});
