/* 模組：設備與材料送審流程 */
HV.mod({id:'flowsub',links:['flowcon','flowcx'],concepts:['subabcd','sublonglead'],sys:'flow',dom:['dc','cr'],order:10,name:'設備與材料送審流程',short:'送審流程',desc:'送審文件分類、A/B/C/D 審查等級、業主審查重點與澄清追蹤',
paneLabels:{learn:'總覽與分級',design:'計畫與排程',review:'業主審查要點',build:'送審與退補作業',test:'核定與廠驗銜接',ops:'變更與文件歸檔'},
html:`<div class="band">
<div class="intro">
<div><h2>設備與材料送審：在訂貨前把規格與界面鎖死</h2>
<p>資料中心與無塵室的關鍵設備（冰水機、CDU、MAU、FFU）製造交期動輒數個月。送審流程的核心目的，是在<b>採購下單前</b>透過書面審查確認廠商選型符合案場條件，並將跨專業界面一次釐清，避免設備進場後才發現裝不下或能力不足。</p></div>
<div class="key">未獲核定（A / B 級）嚴禁採購與施工</div>
</div>

<div class="sec">
<h3>互動流程檢核：送審生命週期與 A/B/C/D 審查等級</h3>
<div class="tg" id="flowsub-tabs" style="margin-bottom:10px">
<button class="chip" data-fsstep="0" style="background:var(--cold);color:#fff">1. 送審台帳與拆解</button>
<button class="chip" data-fsstep="1">2. 承包商提送</button>
<button class="chip" data-fsstep="2">3. 業主 / 監造審查</button>
<button class="chip" data-fsstep="3">4. 結論 A / B / C / D</button>
<button class="chip" data-fsstep="4">5. 澄清與閉環追蹤</button>
<button class="chip" data-fsstep="5">6. 核定下單與進場比對</button>
</div>
<div class="keys" style="margin-top:18px">
  <div><b>訂貨前把規格和界面鎖死</b>關鍵設備製造要好幾個月；送審的目的，是在下單前確認選型符合案場條件，並一次釐清跨專業界面。</div>
  <div><b>沒拿到 A 或 B 不能下單</b>C 退回重送、D 拒絕，都不能採購或施工；B 級的修正條件沒閉環前，不能隱蔽或試車。</div>
  <div><b>長交期從進場日往回推</b>用目標進場日扣掉製造、測試、運輸和兩輪審查的時間，算出最晚哪一天要第一次送審。</div>
</div>
<div class="work">
<div class="card" id="flowsub-stepbox"></div>
<div class="card">
<div class="grp"><h4>切換審查結論等級（A / B / C / D）</h4>
<div class="tg" style="margin-bottom:8px">
<button class="chip" data-fsgrd="A" style="background:var(--ok);color:#fff">A 核定 (Approved)</button>
<button class="chip" data-fsgrd="B">B 修正後核定</button>
<button class="chip" data-fsgrd="C">C 退回重送</button>
<button class="chip" data-fsgrd="D">D 拒絕 (Rejected)</button>
</div>
<div id="flowsub-grdbox"></div>
</div>
</div>
</div>
</div>

<div class="sec">
<h3>算一次給你看：冰水主機最晚哪天要送審</h3>
<p class="lead">用上方長交期試算的預設值。</p>
<div class="doc">
<ol class="flow">
<li><b>目標進場</b>開工後第 210 天設備要到場。</li>
<li><b>製造、測試、運輸</b>18 週 ＝ <b>126 天</b>，從核定並付訂金後才開始算。</li>
<li><b>審查往返</b>每次審查 14 天，假設退一次重送，共審兩次 ＝ 28 天，加上承商修正 10 天，共 <b>38 天</b>。</li>
<li><b>總前置時間</b>126 ＋ 38 ＝ 164 天。</li>
<li><b>最晚首次送審</b>210 − 164 ＝ 開工第 <b>46 天</b>。晚一天送，進場就晚一天，除非壓縮審查或製造時間。</li>
</ol>
<div class="call warn"><b>把退件次數調成 2 次看看</b>多一輪審查（14 天）和修正（10 天），首次送審要再提前約 24 天。招標時就要把這段時間排進去，不能假設一次就過。</div>
</div>
</div>

<div class="sec">
<h3>長交期設備（Long-Lead）最晚送審日倒推試算</h3>
<div class="work">
<div class="card">
<div class="grp"><h4>排程參數設定</h4>
<label class="sl"><span class="r"><span>目標設備進場日（開工後第幾天）</span><output id="flowsub-otgt"></output></span><input type="range" id="flowsub-tgt" min="90" max="360" step="5" value="210"></label>
<label class="sl"><span class="r"><span>設備製造 + 測試 + 運輸交期</span><output id="flowsub-omfg"></output></span><input type="range" id="flowsub-mfg" min="4" max="32" step="1" value="18"></label>
<label class="sl"><span class="r"><span>業主每次審查天數</span><output id="flowsub-orev"></output></span><input type="range" id="flowsub-rev" min="7" max="28" step="1" value="14"></label>
<label class="sl"><span class="r"><span>預估退件重審次數（C 級）</span><output id="flowsub-orej"></output></span><input type="range" id="flowsub-rej" min="0" max="2" step="1" value="1"></label>
<label class="sl"><span class="r"><span>每次退件承商修正天數</span><output id="flowsub-ofix"></output></span><input type="range" id="flowsub-fix" min="5" max="21" step="1" value="10"></label>
</div>
</div>
<div class="card">
<div class="grp"><h4>倒推排程結果</h4><div id="flowsub-ro"></div></div>
<div class="grp"><div id="flowsub-warn"></div></div>
</div>
</div>
</div>

<div class="sec">
<h3>六大類常見送審文件</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>文件類別</th><th>英文名稱</th><th>主要內容與審查重點</th></tr></thead>
<tbody>
<tr><td><b>設備型錄與選型</b></td><td>Equipment Submittal</td><td>型號、案場設計條件選型計算、性能曲線、尺寸重量、電氣與接管資料</td></tr>
<tr><td><b>材料與配件</b></td><td>Material Submittal</td><td>管材、閥件、保溫材、過濾器、避震器之材質證明、耐壓等級與防火認證</td></tr>
<tr><td><b>計算書</b></td><td>Calculation</td><td>熱負載、管路水力壓降、耐震錨栓計算、蓄冷時間或膨脹槽容量計算</td></tr>
<tr><td><b>施工製造圖</b></td><td>Shop Drawing</td><td>CSD/SEM 綜合管線套繪、機房設備基礎圖、風管與水管加工詳圖</td></tr>
<tr><td><b>施工與測試計畫</b></td><td>Method Statement / Test Plan</td><td>吊裝計畫、水壓試驗、化學沖洗、FAT/TAB/Cx 測試程序書與校正證明</td></tr>
<tr><td><b>實物樣品</b></td><td>Sample</td><td>保溫包覆樣品、管路支吊架樣品、潔淨室庫板與密封膠樣品</td></tr>
</tbody></table></div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>招標就定好八大類送審的時機和門檻；長交期設備由進場日倒推；先鎖基礎荷重、接管座標和電氣容量</td><td><a href="#flowsub/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>收件先做五分鐘形式初篩；核對冷卻水溫、積垢係數、認證和壓降總和；空調只審熱工、壓降和控制</td><td><a href="#flowsub/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>守住 A/B/C/D 的採購和施工權限；重送附 CRM 並雲狀標示；核定後把真實尺寸回填 CSD/SEM 才發 AFC</td><td><a href="#flowsub/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>FAT 計畫測試前 21–30 天核定；FAT 沒過不簽放行；從核定送審抓壓降、Q-H 曲線和 Cv 當試車基準</td><td><a href="#flowsub/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>移交前收斂所有 RFI 和變更；O&amp;M 只收最新核定版；保固索賠靠送審、FAT 和維運紀錄形成證據鏈</td><td><a href="#flowsub/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>B 級「修正後核定」可以先下單嗎？</p><div>可以下單，但修正條件要列管；條件沒閉環前不能隱蔽或試車。C、D 級不能下單也不能進場。</div></div>
<div class="recall"><p>送審資料用的是型錄標準工況，不是案場條件，怎麼處理？</p><div>形式初篩就退件，不起算審查天數，要求用案場條件重新選型。</div></div>
<div class="recall"><p>重送 Rev.1 時，複審要從頭全部再看一次嗎？</p><div>不用。承商要附意見回覆矩陣（CRM）並雲狀標示修改處，複審只核修正的地方。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>送審要在下單前把規格和界面鎖死。</li>
<li>A、B 級才能下單；C、D 級不能採購或施工。</li>
<li>長交期設備由進場日倒推最晚送審日。</li>
<li>重送要附 CRM，並雲狀標示修改處。</li>
<li>核定後的真實尺寸要回填施工圖。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
const steps=[
  {t:'1. 送審台帳與拆解（開工初期）',
   who:'主責：承包商編製，監造/業主核備',
   focus:['依契約規範與 BOQ 拆解所有設備、材料、計算書與施工圖清單（Submittal Log / Register）。','標示 Long-Lead 長交期設備，由目標進場日倒推「最晚首次送審日」。','建立統一編碼規則（如系統別-流水號-版次 Rev.0）。'],
   chk:['已涵蓋所有機電設備與消耗性材料','長交期設備已標註優先順序','版次與進度日期欄位完整']},
  {t:'2. 承包商提送（Package 完整性自檢）',
   who:'主責：承包商工程師與品管',
   focus:['提送前須由承包商內部簽認「符合規範聲明」，不可直接把原廠整本型錄丟給業主猜。','明確勾選或高亮標示本次採用的型號、選型條件與配件選項。','若屬同等品（Or Equal）或規格偏離，須主動附上規格比較表與差異說明。'],
   chk:['封面有承商簽章與版次編號','型錄已明確標示選用型號','選型報告已輸入案場水溫/濕球/壓降條件']},
  {t:'3. 業主 / 監造審查（多專業會審）',
   who:'主責：業主機電代表 / 監造 / 設計單位',
   focus:['核對設計條件（水溫、流量、壓降、電源、備援）與規範要求是否一致。','跨專業界面（電氣容量、結構載重、消防連動）轉交相關專業另行審查。','意見撰寫須具體、指出缺漏項目與對應規範/圖說依據，避免模糊退件。'],
   chk:['案場設計條件與選型輸入一致','跨專業界面已分派相關專業審查','審查意見具明確依據與追蹤編號']},
  {t:'4. 審查結論判定（A / B / C / D）',
   who:'主責：業主 / 監造核發正式審查意見表',
   focus:['依缺漏嚴重程度判定 A（核定）、B（修正後核定）、C（退回重送）或 D（拒絕）。','B 級需明確列出附帶條件（例如補充耐震計算或現場尺寸確認），不可口頭放行。','C 級與 D 級嚴禁承包商先行下單或施工。'],
   chk:['審查等級勾選明確','B 級附帶修正條件已條列清楚','審查回覆未超過契約規定工作日']},
  {t:'5. 澄清與閉環追蹤（Rev.1 / Rev.2）',
   who:'主責：承包商逐條回覆，業主複審關閉',
   focus:['承包商重送（Rev.1）時須附「意見回覆對照表（Comment Resolution Matrix）」，逐條說明修正頁次。','未經逐條回應之重送件應直接退件，避免審查人員重複大海撈針。','針對複雜技術爭議召開技術澄清會議（Technical Clarification Meeting）並留會議紀錄。'],
   chk:['已附前次審查意見逐條回覆表','修正處於圖面或型錄中雲狀標示（Clouded）','所有 B/C 級意見皆已追蹤至 Closed']},
  {t:'6. 核定下單與進場比對（L2 驗收基準）',
   who:'主責：承包商採購、現場品管與監造',
   focus:['取得 A 級（或符合條件之 B 級）後始得正式開立採購單（PO）製造。','現場監造室與倉庫留存最新核定版（Approved Copy）作為 L2 進場檢驗唯一依據。','設備到場時核對銘牌型號、馬力、法蘭尺寸與核定送審是否完全相符。'],
   chk:['現場留存最新核定版文件','進場銘牌與核定型號 100% 一致','後續現場變更皆有補辦送審']}
];
const grades={
  A:{title:'A 級：核定（Approved / No Exception Taken）',cls:'ok',
     canOrder:'可以下單採購、製造與施工',
     desc:'文件完全符合設計圖說與技術規範要求，無須再修正提送。承包商可正式下單並依此版次執行後續施工與進場驗收。'},
  B:{title:'B 級：修正後核定（Approved as Noted / Make Corrections Noted）',cls:'mid',
     canOrder:'可依修正意見先行下單/備料（須滿足附帶條件）',
     desc:'大方向符合規範，僅有局部細節需修正或補件（例如補附耐震計算、標示接線端子號）。承商須依審查意見執行，並於規定期限內補送修訂版備查；若不接受意見則視同 C 級不得下單。'},
  C:{title:'C 級：退回重送（Revise and Resubmit）',cls:'bad',
     canOrder:'嚴禁採購下單與現場施工',
     desc:'選型條件錯誤（如用 AHRI 條件代替案場 32°C）、能力不足、缺關鍵計算書或與設計圖衝突。承商必須修正並重新提送（Rev.+1）審查通過後始得下單。'},
  D:{title:'D 級：拒絕（Rejected）',cls:'bad',
     canOrder:'嚴禁採購，須更換品牌或方案重新提送',
     desc:'提送產品完全不符合規範基本要求、非核准廠牌名單或無法滿足系統功能，須徹底更換設備方案並重新辦理送審。'}
};

function renderStep(idx){
  const s=steps[idx];
  document.querySelectorAll('[data-fsstep]').forEach(b=>{
    const on=+b.dataset.fsstep===idx;
    b.style.background=on?'var(--cold)':'';
    b.style.color=on?'#fff':'';
  });
  $('flowsub-stepbox').innerHTML=`<h4 style="margin:0 0 6px">${s.t}</h4>
  <p style="margin:0 0 8px;font-size:13px;color:var(--mute)"><b>${s.who}</b></p>
  <ul style="margin:0 0 10px;padding-left:18px;font-size:14px;line-height:1.6">${s.focus.map(x=>`<li>${x}</li>`).join('')}</ul>
  <div style="border-top:1px solid var(--grid2);padding-top:8px"><b style="font-size:13px">階段檢核重點：</b>
  <ul class="chk" style="margin:4px 0 0">${s.chk.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
}
function renderGrd(g){
  const d=grades[g];
  document.querySelectorAll('[data-fsgrd]').forEach(b=>{
    const on=b.dataset.fsgrd===g;
    b.style.background=on?(g==='A'?'var(--ok)':g==='B'?'var(--warn)':'var(--hot)'):'';
    b.style.color=on?'#fff':'';
  });
  $('flowsub-grdbox').innerHTML=`<div class="alert ${d.cls}" style="margin:0">
  <b>${d.title}</b><br>
  <span style="display:inline-block;margin:4px 0;font-weight:700">採購/施工權限：${d.canOrder}</span><br>
  ${d.desc}</div>`;
}
document.querySelectorAll('[data-fsstep]').forEach(b=>b.addEventListener('click',()=>renderStep(+b.dataset.fsstep)));
document.querySelectorAll('[data-fsgrd]').forEach(b=>b.addEventListener('click',()=>renderGrd(b.dataset.fsgrd)));
renderStep(0);
renderGrd('A');

function flowsubCalc(){
  const tgt=+$('flowsub-tgt').value,mfgW=+$('flowsub-mfg').value,rev=+$('flowsub-rev').value,rej=+$('flowsub-rej').value,fix=+$('flowsub-fix').value;
  out('flowsub-otgt','第 '+tgt+' 天');
  out('flowsub-omfg',mfgW+' 週（'+(mfgW*7)+' 天）');
  out('flowsub-orev',rev+' 天/次');
  out('flowsub-orej',rej+' 次');
  out('flowsub-ofix',fix+' 天/次');
  const mfgD=mfgW*7;
  const subDays=rev*(1+rej)+fix*rej;
  const totalLead=mfgD+subDays;
  const latestStart=tgt-totalLead;
  $('flowsub-ro').innerHTML=ro([
    ['最晚首次送審日',latestStart>=0?'開工第 '+latestStart+' 天':'已逾期 '+Math.abs(latestStart)+' 天',''],
    ['送審＋製造總前置時間',totalLead,'日曆天']
  ])+kv([
    ['審查＋修正耗時',subDays,'天（含 '+(1+rej)+' 次審查）'],
    ['製造＋測試＋運輸耗時',mfgD,'天（'+mfgW+' 週）'],
    ['目標進場日','第 '+tgt+' 天','']
  ]);
  $('flowsub-warn').innerHTML=latestStart<0
    ?`<div class="alert bad"><b>排程已逾期！</b>按此交期與退件次數，開工第 0 天送審都趕不上第 ${tgt} 天進場。必須縮短交期、改選現貨/短交期方案或提升首次送審通過率。</div>`
    :latestStart<=14
    ?`<div class="alert mid"><b>時間極度緊迫：</b>開工後 ${latestStart} 天內就必須提出首次送審，否則將延誤現場進場里程碑。</div>`
    :`<div class="alert ok"><b>排程尚有餘裕：</b>應於開工第 ${latestStart} 天前提出首次送審，並將此日期寫入送審總表（Submittal Log）追蹤。</div>`;
}
['flowsub-tgt','flowsub-mfg','flowsub-rev','flowsub-rej','flowsub-fix'].forEach(id=>$(id).addEventListener('input',flowsubCalc));
flowsubCalc();
}});
HV.concept({id:'subabcd',name:'送審審查等級 A/B/C/D',home:'flowsub',desc:'核定、修正後核定、退回重送與拒絕的採購與施工權限界線'});
HV.concept({id:'sublonglead',name:'長交期設備前置規劃',home:'flowsub',desc:'由目標進場日倒推製造交期與審查退件時間的送審排程法'});
