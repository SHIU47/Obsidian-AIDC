/* 模組：交機與維運文件 */
HV.concept({id:'flowhand_turnover',name:'交機文件包 Turnover Package',home:'flowhand',desc:'系統移交給業主維運團隊時必須齊備之竣工圖、測試報告、O&M 手冊與備品總成'});
HV.concept({id:'flowhand_om',name:'O&M 操作與維護手冊',home:'flowhand',desc:'包含系統操作順序、保養週期、故障排查、原廠型錄與零件清冊的現場維運聖經'});

HV.mod({id:'flowhand',links:['flowcx','flowtab','flowcert'],concepts:['flowhand_turnover','flowhand_om'],sys:'flow',dom:['dc','cr'],order:60,name:'交機與維運文件',short:'交機文件',desc:'竣工圖、O&M 手冊、TAB/Cx 報告、備品與特殊工具、教育訓練、保固起算之交接管理',
paneLabels:{learn:'交機總覽',design:'文件架構與分包',review:'竣工與 O&M 審查',build:'現場盤點與點交',test:'訓練與保固啟動',ops:'維運移轉與接管'},
html:`<div class="band">
<div class="intro">
<div><h2>交機與維運文件：從工程完工到長期維運的最後一哩路</h2>
<p>機電系統試車完成並不代表專案結束；若缺少準確的竣工圖（As-Built）、完整的操作維護手冊（O&M）、經簽認的 TAB/Cx 報告、備品與教育訓練，業主維運團隊將無法接手日常保養與緊急應變。點選下方交機階段並勾選文件包檢核項目，模擬實質完工與保固起算判定。</p></div>
<div class="key">Systems Manual · Turnover Package</div>
</div>
<div class="work">
<div class="chartbox">
<div class="scroll"><svg id="fh-svg" class="chart" viewBox="0 0 680 230" role="img" aria-label="交機移交四階段流程圖"></svg></div>
<div id="fh-st-info" style="margin-top:8px"></div>
<p class="hint">流程圖顯示交機移交的四個關鍵階段。點擊圖上節點或右側階段按鈕可切換檢視各階段的卡關重點與權責分工。</p>
</div>
<div class="card">
<div class="grp"><h4>交機階段與案場類型</h4>
<div class="tg" id="fh-stages">
<button class="chip on" data-fh-st="0">1. 竣工前預審</button><button class="chip" data-fh-st="1">2. 實質完工</button><button class="chip" data-fh-st="2">3. 試車與移交</button><button class="chip" data-fh-st="3">4. 保固與維運</button>
</div>
<div class="tg" style="margin-top:6px" id="fh-doms">
<button class="chip on" data-fh-dom="dc">資料中心（DC）</button><button class="chip" data-fh-dom="cr">無塵室（CR）</button>
</div>
</div>
<div class="grp"><h4>交機文件包互動檢核清單</h4>
<div id="fh-chk-list" style="display:grid;gap:6px;font-size:13.5px"></div>
<div class="tg" style="margin-top:8px">
<button class="chip" id="fh-all">全選</button><button class="chip" id="fh-clear">清空</button><button class="chip" id="fh-crit">只勾關鍵項</button>
</div>
</div>
<div class="grp"><h4>移交與保固起算判定</h4><div id="fh-ro"></div></div>
</div>
</div>

<div class="sec">
<h3>交機文件包六大核心支柱（ASHRAE Guideline 4 / 業主實務）</h3>
<div class="grid3">
<div class="lc" style="--c:var(--cold)"><h4>1. 竣工圖（As-Built / Record）</h4>
<p>反映現場最終配管、閥位、風管尺寸、設備編號、控制接線與檢修空間；不可直接拿原設計圖改個圖框交差，必須由現場紅線圖（Red-line）彙整更新。</p></div>
<div class="lc" style="--c:var(--ok)"><h4>2. O&amp;M 手冊與系統手冊</h4>
<p>依 ASHRAE Guideline 0 / Guideline 4，除單機原廠 IOM 外，應包含<b>系統操作手冊（Systems Manual）</b>：跨設備啟停序控、季節切換、緊急應變程序與建議保養週期。</p></div>
<div class="lc" style="--c:var(--h)"><h4>3. TAB 與 Cx 驗證報告</h4>
<p>經 CxA 與業主簽認的風水水量平衡（TAB）報告、L1–L5 試車紀錄、保護設定值清單、BMS 點表測試（P2P）及無塵室 ISO 14644 驗證報告（如適用）。</p></div>
<div class="lc" style="--c:var(--warn)"><h4>4. 備品、耗材與專用工具</h4>
<p>依合約備品清冊點交：濾網、機械軸封、皮帶、保險絲、感測器、專用拆裝工具與軟體授權（License / 密碼），並標註保存期限與原廠料號。</p></div>
<div class="lc" style="--c:var(--mix)"><h4>5. 教育訓練（含錄影與簽到）</h4>
<p>分課堂理論（系統架構與控制邏輯）與現場實操（手動操作、保養拆裝、故障復歸）。須留存簽到表、教材簡報與操作錄影供後續輪班人員複習。</p></div>
<div class="lc" style="--c:var(--hot)"><h4>6. 保固書與保固起算證明</h4>
<p>明載設備與系統保固起迄日、原廠聯保承諾、緊急報修 SLA（到場時限）及「未完成缺失清單（Punch List）」之改善期限與保留款條件。</p></div>
</div>
</div>
</div>`,
init(){
  const STAGES=[
    {id:0,title:'1. 竣工前預審（Pre-Turnover）',cls:'mid',owner:'承包商編製 → 監造 / CxA 預審',desc:'於實質完工前 30–60 天提出文件目錄與初稿（竣工圖、O&M 草稿），避免完工當天一次補件造成移交延誤。'},
    {id:1,title:'2. 實質完工（Substantial Completion）',cls:'ok',owner:'監造 / 業主查驗簽認',desc:'主要設備與安全功能已可運轉，Critical 缺失已清零，僅剩不影響運轉與安全之 Minor Punch List；通常需提交基本 O&M 與安全操作指引。'},
    {id:2,title:'3. 試車與正式移交（Cx & Handover）',cls:'ok',owner:'CxA / 業主維運團隊接收',desc:'完成 L4/L5 整合測試、TAB 最終報告、教育訓練、備品點交與正式竣工圖，簽發系統移交證書（TOC / FAC）。'},
    {id:3,title:'4. 保固與維運接軌（DLP & Ops）',cls:'warn',owner:'業主維運主導 · 承包商保固支援',desc:'文件匯入 CMMS 設備履歷，依 O&M 週期執行保養（保留保養紀錄以免保固爭議），保固期滿前執行總檢並結清保留款。'}
  ];
  const ITEMS=[
    {id:'asbuilt',name:'竣工圖（As-Built 圖說 + CAD/BIM 檔）',crit:true,dc:true,cr:true},
    {id:'om',name:'O&M 手冊與系統操作手冊（Systems Manual）',crit:true,dc:true,cr:true},
    {id:'tabcx',name:'TAB 平衡報告與 L1–L5 Cx 試車簽認報告',crit:true,dc:true,cr:true},
    {id:'spare',name:'備品、耗材與專用工具點交清冊',crit:false,dc:true,cr:true},
    {id:'train',name:'維運教育訓練（課堂+實操簽到與錄影）',crit:true,dc:true,cr:true},
    {id:'warranty',name:'原廠保固書、保固起算證明與報修 SLA',crit:true,dc:true,cr:true},
    {id:'bms',name:'BMS/EPMS 控制邏輯、點表與軟體權限密碼',crit:false,dc:true,cr:false},
    {id:'cert',name:'ISO 14644 無塵室第三方驗證報告',crit:true,dc:false,cr:true}
  ];
  let curSt=0,curDom='dc';
  const checked=new Set(['asbuilt','om','tabcx']);

  function renderList(){
    const vis=ITEMS.filter(x=>x[curDom]);
    $('fh-chk-list').innerHTML=vis.map(x=>{
      const on=checked.has(x.id);
      return `<label style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:4px 6px;border-radius:6px;background:var(--bg2)">
        <input type="checkbox" data-fh-chk="${x.id}" ${on?'checked':''}>
        <span style="flex:1">${x.name}</span>
        ${x.crit?'<span class="tag" style="background:var(--hot);color:#fff;font-size:11px">關鍵 Hold</span>':'<span class="tag" style="font-size:11px">一般項</span>'}
      </label>`;
    }).join('');
    document.querySelectorAll('[data-fh-chk]').forEach(el=>el.addEventListener('change',()=>{
      if(el.checked)checked.add(el.dataset.fhChk);else checked.delete(el.dataset.fhChk);
      update();
    }));
  }

  function drawSVG(){
    const boxes=[
      {x:20,y:65,w:140,h:76,t1:'1. 竣工前預審',t2:'目錄與草稿預審'},
      {x:185,y:65,w:140,h:76,t1:'2. 實質完工',t2:'Critical 缺失清零'},
      {x:350,y:65,w:140,h:76,t1:'3. 試車與移交',t2:'Cx / 訓練 / 備品'},
      {x:515,y:65,w:145,h:76,t1:'4. 保固與維運',t2:'CMMS / 期滿總檢'}
    ];
    let s='';
    boxes.forEach((b,i)=>{
      const act=i===curSt;
      const done=i<curSt;
      const stroke=act?'var(--hot)':done?'var(--ok)':'var(--mute)';
      const fill=act?'var(--hot)':done?'var(--ok)':'var(--bg2)';
      s+=`<g data-fh-box="${i}" style="cursor:pointer">
        <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="10" fill="${fill}" fill-opacity="${act?0.16:done?0.1:0.6}" stroke="${stroke}" stroke-width="${act?2.6:1.5}"/>
        <text x="${b.x+b.w/2}" y="${b.y+32}" text-anchor="middle" font-size="13.5" font-weight="700" fill="${act?'var(--hot)':done?'var(--ok)':'var(--ink)'}">${b.t1}</text>
        <text x="${b.x+b.w/2}" y="${b.y+54}" text-anchor="middle" font-size="11.5" fill="var(--mute)">${b.t2}</text>
      </g>`;
      if(i<boxes.length-1){
        const x1=b.x+b.w+4,x2=boxes[i+1].x-4,ym=b.y+b.h/2;
        s+=`<line x1="${x1}" y1="${ym}" x2="${x2-6}" y2="${ym}" stroke="var(--mute)" stroke-width="2"/><path d="M${x2} ${ym}l-8-5v10z" fill="var(--mute)"/>`;
      }
    });
    s+=`<text x="340" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">設備與系統交機移交生命週期（點擊節點切換）</text>`;
    s+=`<text x="340" y="190" text-anchor="middle" font-size="12" fill="var(--mute)">原則：無文件不驗收、無訓練不接管、無簽認不起算保固</text>`;
    $('fh-svg').innerHTML=s;
    document.querySelectorAll('[data-fh-box]').forEach(g=>g.addEventListener('click',()=>{
      curSt=+g.dataset.fhBox;
      document.querySelectorAll('[data-fh-st]').forEach(x=>x.classList.toggle('on',+x.dataset.fhSt===curSt));
      update();
    }));
  }

  function update(){
    const vis=ITEMS.filter(x=>x[curDom]);
    const doneCnt=vis.filter(x=>checked.has(x.id)).length;
    const pct=vis.length?Math.round(doneCnt/vis.length*100):0;
    const missCrit=vis.filter(x=>x.crit&&!checked.has(x.id)).map(x=>x.name.split('（')[0]);
    const canHandover=missCrit.length===0&&pct===100;
    const statusHtml=canHandover
      ?`<div class="alert ok"><b>具備正式移交條件：</b>所有文件與點交項目齊備，可簽發移交證書並起算保固。</div>`
      :missCrit.length===0
      ?`<div class="alert mid"><b>關鍵文件齊備，仍有一般項目待補：</b>可評估有條件移交並列入 Punch List 限期補件。</div>`
      :`<div class="alert bad"><b>不可簽發正式移交 / 起算保固：</b>尚缺關鍵 Hold Point 項目（${missCrit.join('、')}）。</div>`;

    $('fh-ro').innerHTML=ro([['文件齊備率',pct+' %',`${doneCnt} / ${vis.length} 項`],['關鍵項缺漏',missCrit.length,'項']])+statusHtml;
    const stObj=STAGES[curSt];
    $('fh-st-info').innerHTML=`<div class="alert ${stObj.cls}"><b>${stObj.title}（${stObj.owner}）：</b>${stObj.desc}</div>`;
    drawSVG();
  }

  document.querySelectorAll('[data-fh-st]').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('[data-fh-st]').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');curSt=+b.dataset.fhSt;update();
  }));
  document.querySelectorAll('[data-fh-dom]').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('[data-fh-dom]').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');curDom=b.dataset.fhDom;renderList();update();
  }));
  $('fh-all').addEventListener('click',()=>{ITEMS.filter(x=>x[curDom]).forEach(x=>checked.add(x.id));renderList();update();});
  $('fh-clear').addEventListener('click',()=>{checked.clear();renderList();update();});
  $('fh-crit').addEventListener('click',()=>{checked.clear();ITEMS.filter(x=>x[curDom]&&x.crit).forEach(x=>checked.add(x.id));renderList();update();});

  rsz.observe($('fh-svg'));renderList();update();
}});
