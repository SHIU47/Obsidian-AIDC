/* 模組：Commissioning L1–L5 */
HV.concept({id:'flowcx_hold',name:'Hold Point 停檢點',home:'flowcx',desc:'上一階段查驗與文件未簽認前，禁止進入下一級測試的強制把關點'});
HV.concept({id:'flowcx_ist',name:'IST 整合系統測試',home:'flowcx',desc:'L5 階段模擬斷電、故障切換與滿載工況，驗證跨專業系統真實韌性'});

HV.mod({id:'flowcx',links:['flowtab','flowhand','bms','chiller','cdu'],concepts:['flowcx_hold','flowcx_ist','lowdt'],sys:'flow',dom:['dc','cr'],order:40,name:'Commissioning L1–L5',short:'Cx L1–L5',desc:'從 L1 工廠測試到 L5 整合系統測試（IST）的驗證架構、Hold Point 與假負載配置',
paneLabels:{learn:'L1–L5 架構',design:'OPR/BOD 與計畫',review:'測試程序書審查',build:'L1–L3 預試連鎖',test:'L4–L5 功能與 IST',ops:'季後測試與結案'},
html:`<div class="band">
<div class="intro">
<div><h2>分級把關、先單機後整合，用真實或模擬負載驗證設計意圖</h2>
<p>Commissioning（Cx）不是完工前幾天開機跑一遍，而是從設計階段訂定 OPR（業主專案需求），經過 L1 出廠、L2 安裝、L3 單機、L4 功能到 L5 跨專業整合測試的系統化品質驗證。每一級之間設有強制 <b>Hold Point（停檢點）</b>，確保問題在成本最低的階段被攔截。</p></div>
<div class="key"><span><i style="background:var(--cold)"></i>當前選取階段</span><span><i style="background:var(--hot)"></i>Hold Point 停檢點</span><span><i style="background:var(--wb)"></i>測試產出與見證</span></div>
</div>

<div class="card" style="margin-bottom:14px">
  <div class="scroll"><svg id="fc-svg" class="chart" viewBox="0 0 820 120" style="min-height:95px" role="img" aria-label="L1至L5流程與Hold Point"></svg></div>
  <div class="seg" id="fc-tabs" role="tablist" aria-label="Commissioning 階段切換" style="margin:8px 0 12px">
    <button type="button" class="on" data-lv="1">L1 出廠測試 FAT</button>
    <button type="button" class="on-off" data-lv="2">L2 安裝查驗</button>
    <button type="button" data-lv="3">L3 單機啟動</button>
    <button type="button" data-lv="4">L4 功能測試 FPT</button>
    <button type="button" data-lv="5">L5 整合測試 IST</button>
  </div>
  <div id="fc-stage-detail"></div>
</div>

<div class="keys" style="margin-top:18px">
  <div><b>Cx 從設計就開始</b>先把業主需求（OPR）寫成能量測、有合格門檻的驗收標準；旁通、假負載接口和臨時電盤也要在設計圖就留好。</div>
  <div><b>L1 到 L5 一關一關過</b>出廠測試、靜態查驗、預試、功能測試、整合測試依序進行，前一關沒簽認，下一關就不能開始。</div>
  <div><b>測試數據就是維運基準</b>L5 的高頻趨勢、實測 PUE 和設備 Approach 要封存成 Day-1 基準，之後維運都拿來對照。</div>
</div>
<div class="sec">
<div class="work" style="grid-template-columns:minmax(0,1.05fr) minmax(0,0.95fr)">
  <div class="card" style="background:var(--bg)">
    <h3 style="font-size:20px;margin-bottom:8px">L4 / L5 假負載（Load Bank）配置計算機</h3>
    <p style="font-size:14.5px;margin:0 0 8px;color:var(--mute)">資料中心在 IT 機櫃未進駐前進行 L4/L5 測試，須配置電熱假負載（風冷 Load Bank 或液冷加熱負載車）模擬發熱，確保冷源、散熱、空調與液冷系統在真實熱負載下運作。</p>
    <label class="sl"><span class="r"><span>區域設計 IT 熱負載</span><output id="fc-ito"></output></span><input type="range" id="fc-it" min="500" max="10000" step="250" value="2000"></label>
    <label class="sl"><span class="r"><span>測試目標負載率</span><output id="fc-plro"></output></span><input type="range" id="fc-plr" min="25" max="100" step="25" value="100"></label>
    <label class="sl"><span class="r"><span>單台假負載額定容量</span><output id="fc-unito"></output></span><input type="range" id="fc-unit" min="100" max="500" step="50" value="250"></label>
    <label class="sl"><span class="r"><span>空氣側設計溫差 ΔT<sub>air</sub></span><output id="fc-dtao"></output></span><input type="range" id="fc-dta" min="10" max="20" step="1" value="14"></label>
    <label class="sl"><span class="r"><span>水側／液冷設計溫差 ΔT<sub>w</sub></span><output id="fc-dtwo"></output></span><input type="range" id="fc-dtw" min="4" max="12" step="0.5" value="8"></label>
    <label class="sl"><span class="r"><span>連續穩態測試時數</span><output id="fc-hro"></output></span><input type="range" id="fc-hr" min="2" max="24" step="1" value="4"></label>
  </div>
  <div class="card" style="background:var(--bg)">
    <h3 style="font-size:20px;margin-bottom:8px">配置與公用需求試算</h3>
    <div id="fc-lb-res"></div>
    <table style="margin-top:10px"><tbody>
      <tr><td>空氣顯熱風量</td><td>V<sub>air</sub> [m³/s] = Q [kW] / (1.21 × ΔT<sub>air</sub> [K])</td></tr>
      <tr><td>水側循環流量</td><td>V<sub>w</sub> [m³/h] = Q [kW] / (1.163 × ΔT<sub>w</sub> [K])</td></tr>
      <tr><td>電力與配電提示</td><td>假負載為純電阻性負載（PF ≈ 1.0），須確認臨時配電盤、電纜載流量與 UPS／發電機接點協調</td></tr>
    </tbody></table>
  </div>
</div>
</div>
<div class="sec">
<h3>算一次給你看：L5 滿載測試要準備多少假負載</h3>
<p class="lead">用上方假負載試算的預設值。</p>
<div class="doc">
<ol class="flow">
<li><b>目標熱負載</b>IT 設計負載 2000 kW，滿載（100%）測試。</li>
<li><b>假負載台數</b>2000 ÷ 每台 250 kW ＝ <b>8 台</b>。</li>
<li><b>空氣側風量</b>2000 kW 的熱，用 14 K 的進出風溫差帶走，大約需要 <b>425,000 m³/h</b>（約 118 m³/s）。這就是 CRAH 或 FWU 要在測試時真正送出的風量。</li>
<li><b>水側流量</b>同樣 2000 kW，用 8 K 的冰水溫差帶走，大約需要 <b>215 m³/h</b>。可以拿來對照泵浦和 CDU 在滿載時的實際流量。</li>
<li><b>測試耗電</b>2000 kW × 4 小時 ＝ <b>8000 kWh</b>，臨時電源和電費都要先排好。</li>
</ol>
<div class="call warn"><b>假負載擺錯位置，測試就白做</b>熱風如果直接吹回空調的回風感測器，或熱通道沒封好，量到的溫度不是真實工況。8 台要平均擺在模擬的機櫃列位，開測前用熱像儀掃一遍溫場，並裝好超溫跳脫和漏水偵測連動。</div>
</div>
</div>

<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>把 OPR 寫成有 Pass/Fail 門檻的指標；設計圖留冷源旁通、液冷快接頭和臨時電盤；分期案場用雙閥加中間洩水或盲板</td><td><a href="#flowcx/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>Cx 計畫先定權責和 Issues Log 規則；每個腳本要有前置、步驟、預期反應和量化門檻；L5 要有因果矩陣和中止準則</td><td><a href="#flowcx/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>L1 FAT、L2 IVC、L3 預試和 TAB 逐關簽認；管路沒沖洗完不准啟動泵浦或冰機；所有異常登錄 Issues Log</td><td><a href="#flowcx/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>L4 驗 BMS 點對點、PID 階躍、群控輪替和 CDU 切換；L5 做滿載燒機和斷電測試，調高頻 Trend Log 看時間軸</td><td><a href="#flowcx/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>封存 Day-1 基準；首個夏季和冬季補做季節性測試並綁尾款；保固期滿前 1–2 個月做全年趨勢體檢</td><td><a href="#flowcx/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>腳本寫「系統運轉正常」可以接受嗎？</p><div>不行。每一項 FPT 都要寫清楚前置條件、操作步驟、系統預期反應和量化限值，例如「主機跳脫後 X 秒內備機接管，出水溫度不超過 Y °C」。</div></div>
<div class="recall"><p>L4 還有一項 Class A 缺失沒關，可以先開始 L5 嗎？</p><div>不行。L5 的入場前提是 L4 100% 簽認、Class A 歸零，而且假負載和應變計畫都已就位。</div></div>
<div class="recall"><p>交機時是冬天，夏季高濕球的工況怎麼驗？</p><div>列成季節性延後測試，在交機後第一個夏季補測，並在合約裡把它和尾款綁在一起。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>OPR 要寫成能量測、有合格門檻的指標。</li>
<li>設計時就要留假負載、旁通和臨時電的接口。</li>
<li>L1 到 L5 前一關沒簽認，下一關不能開始。</li>
<li>Class A 缺失沒有歸零，不能過 Hold Point。</li>
<li>L5 數據封存成 Day-1 基準，季節性測試綁尾款。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
  const STAGES={
    1:{
      code:'L1',name:'工廠測試（Factory Acceptance Test, FAT）',
      who:'設備原廠執行；業主、設計單位或 CxA 現場／遠端見證',
      goal:'在設備運抵工地前，於工廠測試台驗證性能曲線、能力、效率、耐壓及控制器邏輯符合採購規格。',
      items:[
        '冰水機依 AHRI 550/590（或案場條件）進行滿載與部分負載性能測試',
        'CDU 進行換熱能力、二次側泵浦曲線、冗餘切換與洩漏測試',
        '大型空調箱 / FWU / 控制盤進行風量或電氣絕緣、點對點 I/O 預測'
      ],
      hp:'Hold Point 1（出廠放行）：FAT 測試報告簽認合格且缺失項目（Punch List）結案或訂定補償方案，才准許設備裝櫃出貨。',
      docs:'FAT 程序書、儀器校正報告、測試原始紀錄與見證簽認單'
    },
    2:{
      code:'L2',name:'到場與安裝查驗（Installation & Pre-functional Checklists）',
      who:'MEP 承包商填報；監造與 CxA 抽查核對',
      goal:'確認設備「正確運送、正確安裝、接線配管完成、具備安全送電與啟動條件」的靜態品質查驗。',
      items:[
        '到場開箱檢查：銘牌型號與核可送審一致、無運輸損傷、出廠氮氣保壓正常',
        '安裝檢查：基礎水平、避震器與限位（Snubber）、維修與抽管空間、配管獨立支撐',
        '前置清潔：管路試壓合格、沖洗清潔完成、Y 型過濾器清洗、高點排氣'
      ],
      hp:'Hold Point 2（啟動前放行 Red-Tag / Pre-start）：L2 靜態檢查表（Pre-functional Checklists）100% 簽認、安全連鎖就緒，才准許進行 L3 送電啟動。',
      docs:'到場驗收單、試壓沖洗紀錄、L2 靜態查驗表（Red-Tag Checklists）'
    },
    3:{
      code:'L3',name:'單機啟動與 TAB（Start-up & Pre-commissioning）',
      who:'設備原廠技師（Start-up）與獨立 TAB 團隊執行；CxA 見證',
      goal:'完成各單體設備首次送電啟動、保護參數校驗、以及全系統風量／水量 TAB 平衡。',
      items:[
        '原廠技師執行首次啟動（Start-up）：轉向、油壓、電流、振動與保護點測試',
        '執行全系統 TAB（風側 Traverse / 風罩、水側平衡閥與壓差調校）',
        '單機通訊點表上傳 BMS 並確認初步讀值與硬接點一致'
      ],
      hp:'Hold Point 3（單機移交系統測試）：原廠 Start-up 報告與 TAB 初版／定版報告提交且關鍵偏差消除，才准許進入 L4 系統功能測試。',
      docs:'原廠 Start-up 報告、TAB 測試報告、單機電氣與保護設定紀錄'
    },
    4:{
      code:'L4',name:'系統功能性能測試（Functional Performance Testing, FPT）',
      who:'CxA 主導；MEP 承包商、控制（BMS）與設備原廠配合操作',
      goal:'在正常與部分負載下，驗證各子系統（冰水系統、冷卻塔、CDU、空調系統）的自動控制邏輯、PID 穩定度與故障保護。',
      items:[
        'BMS 逐點測試（Point-to-Point）與 HMI 畫面、警報等級、趨勢紀錄確認',
        '冰水機群控序控（加卸機、輪替、低 ΔT 反應）、VPF 最小流量旁通驗證',
        '冷卻水塔濕球追隨、CDU 雙泵切換與二次側壓差控制、無塵室壓差追蹤測試'
      ],
      hp:'Hold Point 4（IST 前置門檻）：所有 L4 子系統 FPT 腳本通過、BMS 警報清理完畢、假負載與電力安全檢查就緒，始得進行 L5 IST。',
      docs:'已簽認之 L4 FPT 測試腳本、BMS 點位測試表、FPT Issue Log 追蹤表'
    },
    5:{
      code:'L5',name:'整合系統測試（Integrated Systems Testing, IST）',
      who:'CxA 總指揮；電力（UPS / 發電機 / ATS）、空調液冷、消防、BMS 共同執行，業主見證',
      goal:'模擬真實營運與極端故障情境（Pull-the-Plug），驗證機電全系統跨專業聯動與資料中心連續冷卻韌性。',
      items:[
        '滿載熱負載測試（Load Bank 燒機）：驗證 PUE 趨勢、冷熱通道溫場與 CDU 換熱極限',
        '市電斷電（Pull-the-Plug）→ 發電機啟動 → 冰水機快速重啟與蓄冷水槽放冷接續測試',
        '模擬單台主機／泵浦／CDU／控制電源故障，驗證 N+1 或 2N 自動接管與壓差維持',
        '火災警報（EPO / 氣體滅火）與空調排煙／風門／設備停機連鎖驗證'
      ],
      hp:'最終移交門檻（Handover Gate）：L5 IST 全數劇本通過、一級嚴重缺失（Class A）歸零、竣工圖與 O&M 手冊齊備，正式移交維運團隊。',
      docs:'L5 IST 總結報告、熱像儀／溫場紀錄、斷電復電時序波形、Cx 最終總報告'
    }
  };

  let curLv=1;
  const tabBtns=document.querySelectorAll('#fc-tabs button');
  function drawPipeline(){
    const svg=$('fc-svg');
    let s='';
    for(let i=1;i<=5;i++){
      const x=20+(i-1)*162;
      const active=i===curLv,done=i<curLv;
      const fill=active?'var(--cold)':done?'var(--wb)':'var(--bg)';
      const stroke=active?'var(--cold)':done?'var(--wb)':'var(--mute)';
      const tc=active||done?'#fff':'var(--ink)';
      s+=`<rect x="${x}" y="22" width="118" height="56" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
      s+=`<text x="${x+59}" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="${tc}">L${i}</text>`;
      s+=`<text x="${x+59}" y="65" text-anchor="middle" font-size="11.5" fill="${tc}">${['FAT','安裝查驗','單機啟動','FPT 功能','IST 整合'][i-1]}</text>`;
      if(i<5){
        const hx=x+118+22;
        s+=`<line x1="${x+118}" y1="50" x2="${x+162}" y2="50" stroke="var(--mute)" stroke-width="2"/>`;
        s+=`<polygon points="${hx},32 ${hx+12},50 ${hx},68 ${hx-12},50" fill="${i===curLv?'var(--hot)':'var(--bg)'}" stroke="var(--hot)" stroke-width="1.8"/>`;
        s+=`<text x="${hx}" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="${i===curLv?'#fff':'var(--hot)'}">HP${i}</text>`;
      }
    }
    s+=`<text class="tk" x="410" y="104" text-anchor="middle">菱形 HP1–HP4 為強制 Hold Point：未簽認合格不得進入下一階段</text>`;
    svg.innerHTML=s;
  }

  function showStage(lv){
    curLv=+lv;
    tabBtns.forEach(b=>b.classList.toggle('on',+b.dataset.lv===curLv));
    drawPipeline();
    const d=STAGES[curLv];
    $('fc-stage-detail').innerHTML=`
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;margin-bottom:8px">
        <span class="qtag calc" style="font-size:13px">${d.code}</span>
        <h3 style="margin:0;font-size:20px">${d.name}</h3>
      </div>
      <p style="margin:0 0 8px"><b>執行與見證：</b>${d.who}</p>
      <p style="margin:0 0 8px"><b>階段目標：</b>${d.goal}</p>
      <ul style="margin:0 0 10px">${d.items.map(x=>`<li>${x}</li>`).join('')}</ul>
      <div class="alert mid" style="margin-bottom:8px"><b>${d.hp.split('：')[0]}：</b>${d.hp.split('：')[1]}</div>
      <p class="note" style="margin:0"><b>主要產出文件：</b>${d.docs}</p>`;
  }
  tabBtns.forEach(b=>b.addEventListener('click',()=>showStage(b.dataset.lv)));

  function runLB(){
    const qit=+$('fc-it').value,plr=+$('fc-plr').value,unit=+$('fc-unit').value;
    const dta=+$('fc-dta').value,dtw=+$('fc-dtw').value,hr=+$('fc-hr').value;
    out('fc-ito',qit+' kW');out('fc-plro',plr+' %');out('fc-unito',unit+' kW/台');
    out('fc-dtao',dta+' K');out('fc-dtwo',f(dtw,1)+' K');out('fc-hro',hr+' hr');
    const qTest=qit*(plr/100);
    const nUnits=Math.ceil(qTest/unit);
    const vAirS=qTest/(1.21*dta);
    const vAirH=vAirS*3600;
    const vWater=qTest/(1.163*dtw);
    const kwh=qTest*hr;
    $('fc-lb-res').innerHTML=`<div class="grp"><h4>假負載配置試算</h4>`+
      ro([['目標測試熱負載',f(qTest,0),'kW'],['需調度假負載台數',nUnits+' 台',`(${unit} kW/台)`]])+
      kv([['對應空氣側總風量',f(vAirH,0),'m³/h ('+f(vAirS,1)+' m³/s)'],['對應水側總流量',f(vWater,1),'m³/h'],['總測試電能消耗',f(kwh,0),'kWh']])+`</div>`+
      `<div class="alert ${qTest>5000?'mid':'ok'}"><b>現場安全與配置提示：</b>${nUnits} 台假負載須均勻佈置於模擬機櫃列位（Cold/Hot Aisle）；進風前確認無高溫回流短路，並加裝超溫跳脫保護與漏水偵測連動（液冷假負載車）。</div>`;
  }
  ['fc-it','fc-plr','fc-unit','fc-dta','fc-dtw','fc-hr'].forEach(id=>$(id).addEventListener('input',runLB));

  rsz.observe($('fc-svg'));
  showStage(1);
  runLB();
}});
