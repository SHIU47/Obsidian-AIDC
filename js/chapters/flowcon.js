/* 模組：機電施工總流程 */
HV.mod({id:'flowcon',links:['flowsub','flowtab','piping'],concepts:['conhold','concsd'],sys:'flow',dom:['dc','cr'],order:20,name:'機電施工總流程',short:'施工總流程',desc:'CSD/SEM 套繪、進場檢驗、配管試壓、化學沖洗與保溫復原管理',
paneLabels:{learn:'總覽與界面',design:'施工前整合',review:'施工計畫審查',build:'管線與設備施作',test:'試壓沖洗與查驗',ops:'缺失收斂與防護'},
html:`<div class="band">
<div class="intro">
<div><h2>機電施工總流程：工序不顛倒、Hold Point 不跳關</h2>
<p>資料中心與無塵室機電施工最忌「邊畫邊做」與「跳過查核點直接包保溫」。只要試壓前未隔離精密設備、沖洗不淨或試壓前先包保溫，後續抓漏、拆管清垢與結露腐蝕的代價將以數十倍計。</p></div>
<div class="key">先圖面整合 → 再配管試壓 → 沖洗合格 → 始得保溫</div>
</div>

<div class="sec">
<h3>互動流程檢核：機電施工七大階段與 Hold Point</h3>
<div class="tg" id="flowcon-tabs" style="margin-bottom:10px">
<button class="chip" data-fcstep="0" style="background:var(--cold);color:#fff">1. CSD/SEM 整合</button>
<button class="chip" data-fcstep="1">2. 進場檢驗 (L2)</button>
<button class="chip" data-fcstep="2">3. 放樣與吊架</button>
<button class="chip" data-fcstep="3">4. 就位與配管</button>
<button class="chip" data-fcstep="4">5. 水壓試驗 (HP)</button>
<button class="chip" data-fcstep="5">6. 沖洗與水處理</button>
<button class="chip" data-fcstep="6">7. 保溫與復原</button>
</div>
<div class="card" id="flowcon-stepbox"></div>
</div>

<div class="sec">
<h3>水壓試驗壓力與元件耐壓衝突檢核計算器</h3>
<div class="keys" style="margin-top:18px">
  <div><b>先畫對再施工</b>CSD/SEM 套繪要把保溫外徑、抽管和拆濾網的空間都畫進去，協調完就凍結，現場不再邊畫邊改。</div>
  <div><b>照系統移交倒排工序</b>不是一層一層往上做，而是依哪個機房先要送電、先要冷卻，切成獨立子系統，從機械完工（MC）日往回排。</div>
  <div><b>停留點沒簽就不往下做</b>預埋、隱蔽、試壓、沖洗後開閥、送電前這幾個 Hold Point，沒拿到書面放行就不能覆蓋或開閥。</div>
</div>
<div class="work">
<div class="card">
<div class="grp"><h4>試壓參數設定</h4>
<label class="sl"><span class="r"><span>系統最高工作壓力 Pop</span><output id="flowcon-opop"></output></span><input type="range" id="flowcon-pop" min="2.0" max="12.0" step="0.5" value="6.5"></label>
<label class="sl"><span class="r"><span>規範要求試驗倍數</span><output id="flowcon-omul"></output></span><input type="range" id="flowcon-mul" min="1.25" max="2.0" step="0.05" value="1.5"></label>
<label class="sl"><span class="r"><span>規範最低試驗壓力下限</span><output id="flowcon-omin"></output></span><input type="range" id="flowcon-min" min="4.0" max="10.0" step="0.5" value="8.5"></label>
<label class="sl"><span class="r"><span>區段內設備/元件最大耐壓上限 Pmax</span><output id="flowcon-opmax"></output></span><input type="range" id="flowcon-pmax" min="6.0" max="16.0" step="0.5" value="10.0"></label>
</div>
</div>
<div class="card">
<div class="grp"><h4>試驗壓力計算與隔離判斷</h4><div id="flowcon-ro"></div></div>
<div class="grp"><div id="flowcon-warn"></div></div>
</div>
</div>
</div>

<div class="sec">
<h3>算一次給你看：試壓壓力會不會壓壞元件</h3>
<p class="lead">用上方試壓計算器的預設值。</p>
<div class="doc">
<ol class="flow">
<li><b>工作壓力</b>這段管路最低點的工作壓力是 6.5 bar(g)。高樓層立管每往下 10 m 大約多 1 bar，所以一定要用區段最低點來算。</li>
<li><b>試壓壓力</b>6.5 × 1.5 倍 ＝ <b>9.75 bar(g)</b>（975 kPa）。</li>
<li><b>對照規範下限</b>規範要求至少 8.5 bar(g)，9.75 有達到。</li>
<li><b>對照元件耐壓</b>這段管上耐壓最低的元件是 10.0 bar(g)，餘裕只剩 0.25 bar。</li>
<li><b>壓力錶</b>錶的量程取試壓壓力的 1.5–2 倍，也就是 14.6–19.5 bar(g)，讀數才會落在錶的中段。</li>
</ol>
<div class="call warn"><b>餘裕只有 0.25 bar 時怎麼辦</b>加壓時稍微超過一點，或是溫度上升讓壓力漲上去，就可能超過元件耐壓。實務上會用盲板把這類低耐壓元件（像板熱、CDU、部分閥件）隔離在試壓範圍外，另外依廠商條件單獨測試。</div>
</div>
</div>

<div class="sec">
<h3>CSD / SEM 空間避讓優先順序通則</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>優先序</th><th>管線 / 系統類型</th><th>空間避讓原因</th></tr></thead>
<tbody>
<tr><td><b>1（最優先）</b></td><td>重力排水管、冷凝水排水管</td><td>需維持固定洩水坡度（如 1/100），無法任意上爬或彎繞閃避</td></tr>
<tr><td><b>2</b></td><td>大型風管與冰水 / 冷卻水主幹管</td><td>斷面尺寸大、保溫後佔用空間多，轉彎與法蘭拆裝成本高</td></tr>
<tr><td><b>3</b></td><td>電氣匯流排（Busway）與高壓電纜橋架</td><td>須位於水管上方或採獨立垂直通道，嚴禁設於水管正下方（防滴水風險）</td></tr>
<tr><td><b>4</b></td><td>小管徑支管、儀控管槽、消防支管</td><td>管徑小、繞行彈性高，配合主幹管與結構樑閃避調整</td></tr>
</tbody></table></div>
</div>
<div class="sec">
<h3>這些觀念在工作裡用在哪</h3>
<p class="lead">原理頁講為什麼，後面五個分頁講怎麼做。看完這頁，可以照你手上的工作直接跳過去。</p>
<div class="doc">
<div class="scroll"><table class="stack">
<thead><tr><th>工作</th><th>會用到的觀念</th><th>去哪一頁</th></tr></thead>
<tbody><tr><td><b>設計選型</b></td><td>CSD/SEM 守重力排水優先、電氣在水管上方；抽管、拆濾網、轉閥和保溫外徑都要建進模型；依 MC 倒排工序；試壓分區算靜水頭</td><td><a href="#flowcon/design">設計選型</a></td></tr><tr><td><b>送審審查</b></td><td>八類施工圖和計畫書核定才開工；ITP 要寫數值和停留點；查吊裝總重、試壓盲板和溫補、清洗後鈍化和排放</td><td><a href="#flowcon/review">送審審查</a></td></tr><tr><td><b>施工安裝</b></td><td>進場比對核定送審；不鏽鋼和碳鋼分開放；TIG 焊充氮；冷管用高密度管托；試壓簽認後才保溫</td><td><a href="#flowcon/build">施工安裝</a></td></tr><tr><td><b>測試試車</b></td><td>加壓後拆掉補水管、封條鎖邊界閥、用記錄器錄溫壓；沖洗時精密設備關閥走旁通，流速 1.5–2.0 m/s</td><td><a href="#flowcon/test">測試試車</a></td></tr><tr><td><b>維運故障</b></td><td>零 P1 缺失才簽 MC 和 LOTO 移交；P1/P2/P3 由原開立方複查；運轉中擴建守 MOP；保固期滿前 60–90 天走檢</td><td><a href="#flowcon/ops">維運故障</a></td></tr></tbody></table></div>
<div class="recall"><p>試壓保壓 24 小時，壓力掉了 0.2 bar，就一定是漏嗎？</p><div>不一定。水溫下降也會讓壓力下降，所以要用連續溫壓記錄器對照溫度曲線判讀，再加上沿線目視檢查有沒有滲漏。</div></div>
<div class="recall"><p>沖洗時為什麼不能讓水直接流過冰機和 CDU？</p><div>焊渣和鐵屑會卡在板熱、蒸發器管束和 CDU 濾網裡。要關掉設備主閥改走臨時旁通，沖到水質合格才開閥。</div></div>
<div class="recall"><p>冰水管可以用鐵吊箍直接夾在管子上嗎？</p><div>不行。鐵吊箍會變成冷橋，外面結露，水滲進保溫層造成保溫下腐蝕（CUI）。冷管要用高密度絕熱管托，防潮層要完整連續。</div></div>
<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>CSD/SEM 要把保溫、抽管和維修空間畫進去，協調完就凍結。</li>
<li>工序依系統移交倒排，不是依樓層。</li>
<li>Hold Point 沒簽放行，不能覆蓋或開閥。</li>
<li>試壓用區段最低點算，低耐壓元件用盲板隔離。</li>
<li>零 P1 缺失才簽 MC 移交。</li>
</ol>
</section>
</div>
</div>
</div>`,
init(){
const steps=[
  {t:'1. CSD / SEM 圖說整合（開工套繪階段）',
   hp:'Hold Point：CSD/SEM 套繪圖未經各專業會簽核定前，不得進行穿牆套管預埋與現場放樣。',
   doList:['整合空調風管、冰水/液冷管路、電力橋架、弱電、消防與給排水於同一空間座標。','產出 SEM（結構機電預留圖），確認樓板穿孔、吊點預埋件與設備基礎位置。','逐區檢討機房淨高、走廊維護通道、冰水機抽管空間及過濾器拆網空間。'],
   chk:['重力排水坡度與最低點高程已確認','電氣盤與橋架上方避開水管（或設防水滴水盤）','保溫層外徑與閥門操作手輪空間已納入淨距']},
  {t:'2. 材料與設備進場檢驗（L2）',
   hp:'Hold Point：無核定版送審比對紀錄或出廠保壓歸零者，禁止進入安裝程序。',
   doList:['核對進場材料/設備之廠牌、型號、材質證明（Mill Test Certificate）、法蘭壓力等級與最新核定版送審一致。','檢查預充氮氣/冷媒之設備（如冰水機、CDU）出廠保壓壓力錶讀值。','碳鋼管與不鏽鋼管分區架高堆放，管口維持封蓋防止異物與雨水進入。'],
   chk:['現場留存最新核定版送審對照表','管材厚度與閥件耐壓標示符合規範','不鏽鋼與碳鋼工具/儲放區已隔離避免鐵粉污染']},
  {t:'3. 現場放樣與支吊架預埋',
   hp:'Hold Point：支吊架型式、間距與耐震斜撐須依核定計算書施作，封板前查驗。',
   doList:['依核定 CSD 圖於樓板/牆面放樣，標示管線中心線與高程。','安裝膨脹螺栓或預埋鋼板，大管徑或震動管路依耐震規範加裝側向/縱向防震斜撐。','冰水管吊架處需預留高密度保溫管托（如 PU/木質絕熱管托）位置，避免冷橋結露。'],
   chk:['錨栓拉拔測試合格（依規範抽驗）','絕熱管托位置與管徑吻合','預留孔洞防火/氣密填塞方案已確認']},
  {t:'4. 設備就位與管路安裝（配管）',
   hp:'Hold Point：焊道外觀/非破壞檢測（NDT）及設備對心校正完成前，不得進入試壓。',
   doList:['設備就位找平並完成避震器安裝，接管須設獨立管架支撐，嚴禁由設備法蘭承受管重。','焊接作業（尤其不鏽鋼管路）依程序執行氬弧焊打底或充氮保護，避免管內氧化皮產生。','泵浦與可撓接頭安裝後確認無偏心拉扯；Y 型過濾器與流量開關依規定直管段安裝。'],
   chk:['設備獨立管架已完成，可撓接頭無變形偏心','水流開關與感測器直管段長度達標','高點排氣閥與低點洩水閥位置正確']},
  {t:'5. 管路水壓試驗（Hold Point）',
   hp:'Hold Point：水壓試驗未經監造/業主書面見證合格簽認前，嚴禁施作任何保溫包覆或封牆！',
   doList:['使用盲板或關閉閥門隔離耐壓較低之設備（如冰水機、板熱、膨脹槽、安全閥、儀表）。','從低點緩慢充水並於高點排盡空氣，使用經校正之壓力錶（量程宜為試驗壓力 1.5–2 倍 <span class="tag">經驗值</span>）。','加壓至試驗壓力並保壓規定時間（依規範，常見 2–24 小時），巡檢所有焊道與法蘭無滲漏、壓降在容許內。'],
   chk:['低耐壓設備與儀表已確實隔離','管內空氣已排盡且壓力錶在校正效期內','保壓期間壓力曲線穩定無滲漏並已簽認']},
  {t:'6. 管路沖洗與化學清洗',
   hp:'Hold Point：水質取樣與過濾網清潔未經簽認合格前，嚴禁開啟主機/CDU/板熱進出口閥門！',
   doList:['關閉精密設備進出口閥並接設臨時旁通管，以設計流速或規定最小沖洗流速（常見 ≥ 1.5–2.0 m/s <span class="tag">經驗值</span>）分段沖洗。','若規範要求化學清洗（除油脫脂、酸洗除鏽、鈍化成膜），須依化學品安全資料（SDS）作業並妥善中和廢水。','拆除臨時旁通、徹底清理所有 Y 型過濾器濾網並更換正式墊片後，始得充注處理水/冷卻液。'],
   chk:['精密設備（冰機/CDU/PHE）已旁通隔離','排水濁度/鐵離子/pH 值符合水質標準','Y 型過濾器已拆洗乾淨並記錄簽認']},
  {t:'7. 保溫包覆與標識復原',
   hp:'Hold Point：保溫接縫氣密密封與防結露檢查完成，始得進行潔淨清潔與移交試車（MC）。',
   doList:['確認試壓合格且管壁乾燥除鏽上漆後，依規格厚度施作保溫（冰水與液冷管路須全密封防潮）。','法蘭、閥門與過濾器應施作「可拆式保溫盒」，保留日後拆檢與清網空間。','完成管線色碼標示、流向箭頭、閥門掛牌編號及現場施工清潔（潔淨室須達 Clean Build 要求）。'],
   chk:['保溫接縫與管托交接處無露冷（防結露）','銘牌、測壓孔、溫度計與檢修口未被保溫遮蓋','流向箭頭、閥門編號與竣工圖一致']}
];

function renderFcStep(idx){
  const s=steps[idx];
  document.querySelectorAll('[data-fcstep]').forEach(b=>{
    const on=+b.dataset.fcstep===idx;
    b.style.background=on?'var(--cold)':'';
    b.style.color=on?'#fff':'';
  });
  $('flowcon-stepbox').innerHTML=`<h4 style="margin:0 0 8px">${s.t}</h4>
  <div class="call hold" style="margin:0 0 10px"><b>階段關鍵卡關點</b>${s.hp}</div>
  <ul style="margin:0 0 10px;padding-left:18px;font-size:14px;line-height:1.6">${s.doList.map(x=>`<li>${x}</li>`).join('')}</ul>
  <div style="border-top:1px solid var(--grid2);padding-top:8px"><b style="font-size:13px">本階段驗收檢核：</b>
  <ul class="chk" style="margin:4px 0 0">${s.chk.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
}
document.querySelectorAll('[data-fcstep]').forEach(b=>b.addEventListener('click',()=>renderFcStep(+b.dataset.fcstep)));
renderFcStep(0);

function flowconCalc(){
  const pop=+$('flowcon-pop').value,mul=+$('flowcon-mul').value,pmin=+$('flowcon-min').value,pmax=+$('flowcon-pmax').value;
  out('flowcon-opop',f(pop,1)+' bar(g)');
  out('flowcon-omul',f(mul,2)+' ×');
  out('flowcon-omin',f(pmin,1)+' bar(g)');
  out('flowcon-opmax',f(pmax,1)+' bar(g)');
  const calcP=pop*mul;
  const testP=Math.max(calcP,pmin);
  const ratio=testP/pmax;
  $('flowcon-ro').innerHTML=ro([
    ['建議水壓試驗壓力',f(testP,2),'bar(g)'],
    ['換算 kPa(g)',f(testP*100,0),'kPa']
  ])+kv([
    ['工作壓力 × 倍數',f(calcP,2),'bar(g)'],
    ['規範最低下限',f(pmin,1),'bar(g)'],
    ['元件最大耐壓上限',f(pmax,1),'bar(g)'],
    ['建議壓力錶量程上限',f(testP*1.5,1)+'–'+f(testP*2,1),'bar(g)']
  ]);
  if(testP>pmax){
    $('flowcon-warn').innerHTML=`<div class="alert bad"><b>耐壓衝突警告！</b>試驗壓力（${f(testP,2)} bar）已超過區段內設備/元件耐壓上限（${f(pmax,1)} bar）。試壓前<b>必須使用盲板隔離或拆除該元件</b>（如板式熱交換器、膨脹槽、低壓閥件），否則會造成設備爆裂損壞！</div>`;
  }else if(ratio>=0.9){
    $('flowcon-warn').innerHTML=`<div class="alert mid"><b>接近元件耐壓上限（達 ${f(ratio*100,0)}%）：</b>建議仍將精密熱交換器、安全閥與儀表隔離，僅針對管路本體執行高壓試驗。</div>`;
  }else{
    $('flowcon-warn').innerHTML=`<div class="alert ok"><b>未超過元件耐壓上限：</b>管路本體可依 ${f(testP,2)} bar(g) 進行試驗；惟實務上仍建議隔離安全閥、膨脹槽及精密壓差感測器，避免誤動作或損壞。</div>`;
  }
}
['flowcon-pop','flowcon-mul','flowcon-min','flowcon-pmax'].forEach(id=>$(id).addEventListener('input',flowconCalc));
flowconCalc();
}});
HV.concept({id:'conhold',name:'施工查核點 Hold Point',home:'flowcon',desc:'未經監造或業主書面簽認前，嚴禁進入下一道覆蓋或試運轉工序的停檢點'});
HV.concept({id:'concsd',name:'CSD / SEM 圖說整合',home:'flowcon',desc:'機電綜合管線套繪（CSD）與結構機電預留圖（SEM）的空間碰撞檢討'});
