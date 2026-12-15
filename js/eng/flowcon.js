/* 機電施工總流程：工程分頁（施工前整合 / 施工計畫審查 / 管線與設備施作 / 試壓沖洗與查驗 / 缺失收斂與防護）
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('flowcon',{

/* ============================== 施工前整合 (design) ============================== */
design:`
<div class="keys">
  <div><b>CSD/SEM 要含保溫和抽管</b>協調模型要畫進保溫外徑，以及和設備筒身一樣長的抽管空間；協調完就凍結圖資。</div>
  <div><b>依系統移交倒排</b>依機房送電和冷卻需求切成獨立子系統，從 MC 里程碑往回排要徑工序。</div>
  <div><b>試壓分區要算靜水頭</b>高樓層立管每 10 m 大約多 1 bar，要用區段最低點計算，低耐壓元件用盲板隔離。</div>
</div>

<div class="nums">
  <div class="num"><b>1.5 倍</b><span>水壓試驗常見壓力</span><small>系統最高工作壓力乘數（依規範 ASME B31.9）</small></div>
  <div class="num"><b>1 bar / 10 m</b><span>立管靜水頭增量</span><small>以區段最低點核算試壓（換算常數）</small></div>
</div>

<section><h3>CSD / SEM 圖說整合與空間避讓原則</h3>
<p class="gist">四個空間原則：重力排水優先、電氣橋架放在水管上方、做好防滴水隔離、協調完就凍結。</p>
${HV.fig.layers([
  {t:'1. 重力排水與冷凝管', sub:'固定洩水坡度最優先', color:'var(--cold)'},
  {t:'2. 大風管與冰水幹管', sub:'含保溫外徑與抽管區', color:'var(--brand)'},
  {t:'3. 電氣匯流排與橋架', sub:'置於水管上方防滴水', color:'var(--warn)'},
  {t:'4. 小支管與儀控管槽', sub:'最後調整留維修空間', color:'var(--ok)'}
],{label:'CSD / SEM 空間避讓優先序位'})}
<details class="more"><summary>展開：空間避讓序位、防滴水隔離與圖資凍結明細</summary>
<ul>
<li><b>空間避讓序位</b>：重力排水管與冷凝水管（須維持固定洩水坡度）最優先，其次為大型風管與冰水/冷卻水幹管，電氣匯流排與高壓橋架宜置於水管上方，小管徑支管與儀控管槽最後調整。</li>
<li><b>防滴水隔離</b>：電氣室、配電盤、UPS、伺服器機櫃或精密設備正上方原則上不可走水管；無法避免時須設計雙層接水盤（Drip Pan）與漏水偵測連動。</li>
<li><b>模型精度與凍結</b>：協調模型須納入保溫外徑、支吊架與主要閥件實體；每一區協調完成後即「凍結圖資」出施工圖，後續變更一律走 RFI。</li>
</ul>
</details>
</section>

<section><h3>CSD / SEM 管線碰撞與維修 / 抽管淨空檢討</h3>
<p class="gist">軟體清掉硬碰撞還不夠，抽管空間、拆濾網、轉閥門和保溫外徑都要實際建進模型。</p>
<div class="trap">
  <div><b>錯誤</b>BIM / CSD 只依裸管外徑排間距，且未實體標繪冰水機抽管區與 Y 型過濾器拆網空間。</div>
  <div><b>後果</b>包覆 50 mm 保溫後兩管互撞無法做防潮層，設備裝進去卻無法抽管洗管或拆濾網。</div>
  <div><b>正確</b>模型以「含保溫外徑」檢距，並將等同筒身長度抽管區與門片全開空間建入禁止占據。</div>
</div>
<details class="more"><summary>展開：五大硬碰撞與軟碰撞（維修／抽管淨空）檢討表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>檢討項目</th><th>常見碰撞 / 淨空陷阱</th><th>業主把關檢討重點</th></tr></thead>
<tbody>
<tr><td><b>硬碰撞（Hard Clash）</b></td><td>風管穿樑、水管撞電氣橋架或結構斜撐</td><td>軟體自動碰撞檢查清零，逐條指派責任專業修正</td></tr>
<tr><td><b>冰水機抽管空間</b></td><td>機房柱位、鄰機或主幹管擋住蒸發器/冷凝器抽管方向</td><td>CSD 必須畫出「等同筒身長度」之抽管淨空區，且該區內不得設固定支撐</td></tr>
<tr><td><b>CDU / 泵浦 / 過濾器維修</b></td><td>Y 型過濾器朝下被地面擋住、板式熱交換器板片無法抽出、CDU 側門打不開</td><td>標示濾網抽換、板片拆洗、門片全開角度與手推車/吊具作業空間</td></tr>
<tr><td><b>閥門與儀表可達性</b></td><td>高空關斷閥手輪朝上頂到樓板、致動器維修空間不足、壓差計背對走道</td><td>確認手輪轉動半徑、電動頭拆卸高度及巡檢人員可達性（設檢修平台或爬梯）</td></tr>
<tr><td><b>保溫外徑與管托</b></td><td>依裸管外徑排間距，包覆 50 mm 保溫後兩管互撞、防潮層無法施工</td><td>模型與套繪必須以「含保溫層與外護鋁皮外徑」檢查淨距</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>施工順序規劃：以系統移交（MC）倒排</h3>
<p class="gist">不照樓層往上做，而是依送電和冷卻需求切成獨立子系統，從機械完工（MC）往回排要徑。</p>
${HV.fig.flow([
  {t:'切分系統邊界', sub:'依送電冷卻分區'},
  {t:'倒推 MC 里程碑', sub:'預留走檢與 P1 收斂'},
  {t:'建立要徑工序', sub:'預埋→幹管→試壓保溫'},
  {t:'鎖定跨專業節點', sub:'長交期/送電/給水日'}
],{label:'以系統移交（MC）倒排施工順序四步驟'})}
<details class="more"><summary>展開：四步驟 MC 倒排細節與分期擴建隔離技巧</summary>
<ol class="flow">
<li><b>切分系統邊界</b>依機房送電與冷卻需求切分獨立子系統（例如首期冷卻水系統、一次側冰水環網、第一區資料廳 CDU）</li>
<li><b>倒推 MC 里程碑</b>每個子系統的機械完工（MC）日 = 試車開始日 − 聯合走檢與 P1 缺失收斂時間</li>
<li><b>建立工序邏輯</b>依套管預埋 → 支吊架 → 主幹管 → 設備就位 → 支管對接 → 試壓 → 沖洗 → 保溫 → 配線 → MC 檢查排入要徑</li>
<li><b>鎖定跨專業節點</b>將長交期設備進場、永久電源送電日、永久給排水接通日列為跨專業共同里程碑</li>
</ol>
<div class="call tip"><b>分期擴建必須預留運轉隔離點</b>首期投產後，二期往往在運轉中機房旁施工。一期設計與施工時，幹管分支處務必預留雙隔離閥、盲板法蘭與排氣洩水閥，避免日後二期接管被迫全廠停機。</div>
</details>
</section>

<section><h3>預製模組、吊裝路徑與水壓試驗分區</h3>
<p class="gist">預製模組出廠前先做 NDT 和試壓；吊裝口什麼時候封要跟設備進場日綁在一起；試壓要用盲板隔離低耐壓元件。</p>
<div class="call memo"><b>分期擴建與試壓口訣</b>一期分支先留雙隔離閥加盲板；試壓前冰機水室、板熱、膨脹槽與安全閥一律盲板隔離。</div>
<details class="more"><summary>展開：預製模組、吊裝樓板載重與水壓試驗分區規格</summary>
<ul>
<li><b>工廠預製模組（Prefabrication）</b>：泵浦組、CDU 管路模組或多層管架（Pipe Rack）若採工廠預製，施工前須檢核工地吊裝開口、貨梯尺寸、搬運轉彎半徑及模組間對接容許公差。</li>
<li><b>出廠前預先試壓</b>：預製管架應於工廠完成焊道非破壞檢測（NDT）與水壓試驗，現場僅針對模組間對接焊道執行局部試壓，可大幅縮短現場要徑工期。</li>
<li><b>分段隔離與旁通</b>：幹線與分區支管應配置足夠隔離閥與試壓/沖洗旁通接點，確保單一區段試壓或局部維修不影響全區進度。</li>
<li><b>最大單件與淨空核對</b>：依據「核定版設備送審」之運輸尺寸與重量，逐段檢核吊裝口、門洞、貨梯與走廊轉彎淨寬。</li>
<li><b>搬運路徑結構承載</b>：重型設備經過之地下室頂板、樓板與吊車站立處地耐力，須先由結構專業檢核或設計臨時鋼樑支撐 <small>請結構專業另行審查</small>。</li>
<li><b>土建封口與未來更換</b>：外牆吊裝口封閉須綁定設備進場日，並保留壓縮機、馬達、板片與 CDU 泵浦未來大修更換路徑。</li>
</ul>
<dl class="spec">
<dt>常見水壓試驗壓力</dt><dd>通常為系統最高工作壓力的 1.5 倍，且不低於規範最低下限（依案場與 ASME B31.9 / B31.1 規定）<span class="tag">依案場</span></dd>
<dt>立管靜水頭效應</dt><dd>高層建築或跨樓層立管，最低點承受額外靜水壓（每 10 m 約 1 bar），試壓壓力應以「區段最低點」核算，並檢查最高點是否仍達試驗要求</dd>
<dt>耐壓瓶頸元件</dt><dd>冰水機水室、板式熱交換器、膨脹槽、可撓接頭、安全閥與壓差傳送器之額定耐壓常低於管路試壓壓力，施工前須規劃盲板隔離與分段排洩</dd>
</dl>
</details>
</section>

<div class="recall"><p>在 CSD / SEM 套繪與 BIM 協調時，除了軟體自動檢查的「硬碰撞」外，業主最常漏看的「軟碰撞」是什麼？</p><div>冰水機等同筒身長度抽管空間、Y 型過濾器朝下拆網空間、板熱板片抽換、閥門手輪轉動半徑，以及含 50 mm 保溫外徑後的淨距。</div></div>
<div class="recall"><p>高層建築進行管路水壓試驗分區規劃時，應以區段最高點還是最低點核算試驗壓力？為什麼？</p><div>應以「區段最低點」核算（每 10 m 立管增加約 1 bar 靜水壓），避免低點閥件或設備超壓損壞，同時確認最高點壓力仍達試驗下限。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>CSD 空間避讓以重力排水坡度最優先，電氣橋架置水管上方，模型須納入保溫外徑與抽管淨空。</li>
<li>施工排程須以系統移交（MC）倒排，一期分支預留雙隔離閥與盲板法蘭供二期擴建。</li>
<li>工廠預製模組（Skid / Rack）出廠前先完成 NDT 與試壓，大幅縮短現場要徑工期。</li>
<li>外牆吊裝口封閉綁定設備進場日，搬運路徑地耐力與樓板支撐須請結構專業另行審查。</li>
<li>水壓分區須核算立管靜水頭（約 1 bar / 10 m），並規劃盲板隔離板熱、膨脹槽等低耐壓元件。</li>
</ol>
</section>
<p class="src">出處：ASME B31.9；ASHRAE Handbook—HVAC Systems and Equipment；ISO 14644-4。</p>`,

/* ============================== 施工計畫審查 (review) ============================== */
review:`
<div class="keys">
  <div><b>計畫沒核定不動工</b>CSD/SEM、ITP、吊裝、試壓、清洗、保溫和潔淨施工計畫核定前，都不能開工。</div>
  <div><b>ITP 要有數值和停留點</b>預埋、NDT、試壓、沖洗後開閥、保溫和送電前都要列 Hold Point，並寫明合格數值。</div>
  <div><b>試壓和清洗計畫要防作假</b>要附盲板隔離圖、溫度補償判讀方法、除油酸洗鈍化流程，以及廢水中和到合格 pH 再排放。</div>
</div>

<div class="nums">
  <div class="num"><b>24–48 h</b><span>ITP 停留點提前通知</span><small>書面申請會簽放行（依案場）</small></div>
  <div class="num"><b>1.5–2 倍</b><span>試壓錶頭量程倍率</span><small>對應試驗壓力且須有效校正（常見規格）</small></div>
  <div class="num"><b>2 m 以上</b><span>高架作業防墜門檻</span><small>施工架與高空車每日檢點（依規範）</small></div>
</div>

<section><h3>施工階段送審文件清單</h3>
<p class="gist">開工前八類施工圖和專項計畫書都要核定，缺一項就不能開工。</p>
<ul class="chk">
<li>各區段 CSD（綜合管線套繪圖）與 SEM（結構機電預留圖）</li>
<li>以系統移交（MC）為基準之施工總進度表與人機料配置計畫</li>
<li>品質計畫與檢驗試驗計畫（ITP），含各工項自主檢查表與 NCR 管制流程</li>
<li>重型設備吊裝與水平搬運計畫（含吊車作業半徑與樓板支撐）<small>結構承載請結構專業另行審查</small></li>
<li>管路水壓試驗計畫書（含分段試壓表、盲板位置、溫度補償與壓力錶校正證明）</li>
<li>管路沖洗與化學清洗計畫書（含流速計算、臨時旁通、藥劑 SDS、鈍化與中和排放方案）</li>
<li>保溫與防結露施工計畫（含導熱係數認證、管托與閥件可拆盒詳圖）</li>
<li>潔淨施工計畫（Clean Build）與 TCS / PCW 潔淨管路焊接/脫脂程序書</li>
</ul>
</section>

<section><h3>CSD / SEM 套繪與維修淨空審查重點</h3>
<p class="gist">核對設備是不是引用最新核定送審、抽管和拆濾網空間夠不夠、電氣有沒有避開水管，以及防火區劃有沒有標。</p>
<ul class="chk">
<li>機房走廊、高架地板下及天花板內淨高滿足建築與設備維護需求</li>
<li>冰水機抽管區、CDU 門片開啟與濾網拆洗空間、FWU 盤管/濾網抽換空間未被管路擋住</li>
<li>電氣盤、UPS、變壓器上方已避開水管；無法避開者已設計雙層接水盤與漏水偵測 <small>電氣空間介面請電氣專業另行審查</small></li>
<li>防火區劃穿牆套管與樓板開孔之防火填塞（Firestopping）系統已標示 <small>消防防火區劃請消防專業另行審查</small></li>
<li>高點排氣閥、低點洩水閥、冷凝水坡度與水封高度均已標註且人員可到達操作</li>
<li>設備外型與接管座標係引用「最新核定版設備送審」，並於圖面註記送審編號</li>
</ul>
</section>

<section><h3>品質計畫與 ITP 停留點 / 見證點審查重點</h3>
<p class="gist">「目視良好」這種寫法要退回；六大高風險工項要列為 Hold Point，並寫明 24–48 小時前通知。</p>
${HV.fig.flow([
  {t:'自主檢查附照', sub:'位置圖號實測數據'},
  {t:'提前 24–48 h 通知', sub:'書面申請停檢'},
  {t:'聯合見證核對', sub:'不合格當場拒簽'},
  {t:'簽認停檢放行', sub:'歸檔始得下道工序', hold:true}
],{label:'ITP 停留點（Hold Point）標準審查與查驗流程'})}
<ul class="chk">
<li>高風險工項已明確列為停留點（Hold Point, H）：預埋澆置前、焊道 NDT、水壓試驗、沖洗後開設備閥前、保溫施作前、送電前</li>
<li>每一檢查項目均寫出具體「量化合格標準與引用標準」，退回「目視良好」「依規範」等空泛字眼</li>
<li>停留點與見證點（W）之書面通知提前時間（常見 24–48 小時 <span class="tag">依案場</span>）明確</li>
<li>自主檢查表欄位完整（含位置、圖號、實測數值、儀器編號、佐證照片），且明定三級品管簽認流程</li>
<li>不合格品管制（NCR）與施工缺失（P1/P2/P3）之開立、改善時限與複查關閉流程明確</li>
</ul>
</section>

<section><h3>吊裝工安、試壓清洗與潔淨管路審查重點</h3>
<p class="gist">審吊裝的運輸總重和索具、動火和局限空間管制、試壓的溫度補償和隔離，以及化學清洗後的鈍化和排放。</p>
<ul class="chk">
<li>吊物重量採用「核定送審之運輸總重」，並計入吊樑、索具與卸扣重量；吊車額定荷重留有安全餘裕</li>
<li>吊裝路徑與站立處地耐力或樓板臨時支撐已核可 <small>請結構專業另行審查</small></li>
<li>動火作業管制（NFPA 51B 周邊可燃物清除/防火毯覆蓋、滅火器、火警監視人）；運轉中區域之偵測器隔離與復歸程序 <small>請消防專業另行審查</small></li>
<li>高架作業（2 m 以上防墜、施工架/高空作業車每日檢點）與局限空間（水箱/水塔/管道間通風與氣體偵測）符合職安法規</li>
<li>試壓計畫明確列出「須隔離設備清單與盲板位置」，壓力錶量程（試驗壓力 1.5–2 倍）與有效校正報告齊全</li>
<li>試壓保壓判讀納入「環境與水溫變化補償」機制，並標示隔離閥上鎖掛牌（防止偷偷補水）</li>
<li>沖洗流速計算滿足排除焊渣需求（不可只靠一般運轉低流量），且所有精密設備採「關閉主閥＋臨時旁通」隔離</li>
<li>化學清洗計畫含除油、酸洗、鈍化程序、藥劑 SDS 及廢水「中和處理（pH 檢測）後合法排放」方案</li>
<li>潔淨管路（TCS / PCW）施工程序含禁油脫脂要求、焊接充氮保護及潔淨度取樣驗收標準</li>
</ul>
</section>

<section><h3>常見施工圖面與計畫書業主審查意見範例</h3>
<p class="gist">常見退件點：CSD 沒畫保溫和抽管、試壓沒有盲板和溫度補償、化學清洗沒寫鈍化和排放、吊裝用淨重計算。</p>
${HV.fig.compare(
  {ok:false, title:'施工計畫常見退件缺漏', lines:['CSD 未繪保溫外徑與抽管淨空','試壓計畫缺盲板圖與溫補判讀','化學清洗缺酸洗後鈍化與中和排放','吊裝計算只用設備乾重漏計索具']},
  {ok:true, title:'業主端審查要求重點', lines:['補繪保溫外徑並重核通道淨寬','補盲板隔離圖與溫壓補償判讀式','補鈍化防鏽與廢水 pH 檢測紀錄','依核定運輸總重重算荷重比']},
  {label:'施工計畫常見缺漏與業主審查要求'}
)}
<div class="trap">
  <div><b>錯誤</b>吊裝計畫直接拿型錄「設備淨重」計算吊車荷重，或漏算吊樑、索具與卸扣重量。</div>
  <div><b>後果</b>現場設備含運輸包裝與吊具後實際重量超標，導致吊車超載傾覆或臨時改機延誤。</div>
  <div><b>正確</b>一律採用「核定送審之運輸總重」加計所有索具重量，地耐力與支撐請結構專業另審。</div>
</div>
<details class="more"><summary>展開：五大施工圖與計畫書業主審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>專業業主代表審查意見範例</th></tr></thead>
<tbody>
<tr><td>CSD 未納入保溫與抽管淨空</td><td>請貴公司於 CSD 套繪圖補繪冰水管保溫外徑，並標示冰水機抽管淨空及 Y 型過濾器拆網空間，重新檢核機房維護通道淨寬後再送。</td></tr>
<tr><td>水壓計畫未標示設備隔離與溫補</td><td>試壓計畫書未見板式熱交換器與膨脹槽之盲板隔離圖說，且未說明保壓期間水溫變化之壓力補償判讀方式，請貴公司補充修正後再送。</td></tr>
<tr><td>化學清洗缺中和排放與鈍化</td><td>化學清洗計畫未見酸洗後之鈍化防鏽步驟，亦未見清洗廢水中和處理及 pH 值檢測排放紀錄表，請依環保法規與規範補充。</td></tr>
<tr><td>ITP 停留點漏列且標準空白</td><td>ITP 查驗表未將「試壓前」「保溫施作前」及「沖洗合格開設備閥前」列為 Hold Point，且多項合格標準空白，請貴公司逐項補充數值依據。</td></tr>
<tr><td>吊裝計畫誤用設備淨重</td><td>吊裝計算採用型錄乾重，未計入運輸包裝與吊具索具重量，請貴公司依核定送審之運輸重量重新核算吊車荷重比；樓板支撐部分請結構專業另行審查。</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>審查管路水壓試驗計畫書時，為什麼除了壓力錶量程（1.5–2 倍）外，還要求「環境與水溫變化補償」與「隔離閥上鎖掛牌」？</p><div>密閉鋼管內水體熱膨脹係數遠大於鋼管，日夜溫差會使壓力自然升降；同時上鎖掛牌能防止承商在保壓期間偷偷開啟補水閥製造假保壓。</div></div>
<div class="recall"><p>審查化學清洗計畫書時，酸洗除鏽排空後為什麼必須立即執行「鈍化（Passivation）」步驟？</p><div>碳鋼管酸洗後內壁失去保護膜，若暴露於濕空氣中數小時內即會產生嚴重閃鏽（Flash Rust）；另廢水須先中和調 pH 值並檢測合格始得排放。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>CSD/SEM 須套入最新核定版設備尺寸、保溫外徑、抽管淨空與電氣盤上方避水防護。</li>
<li>ITP 須將預埋、NDT、試壓、沖洗後開閥、保溫與送電前列為 Hold Point 並寫明量化標準。</li>
<li>吊裝計畫須用「運輸總重＋吊具索具」核算，結構地耐力、動火與電氣部分請相關專業另審。</li>
<li>試壓計畫須列盲板隔離位置、1.5–2 倍有效校正錶頭及溫度補償判讀機制。</li>
<li>化學清洗計畫須含鹼洗除油、酸洗、即時鈍化防閃鏽及廢水中和 pH 檢測排放方案。</li>
</ol>
</section>
<p class="src">出處：ASME B31.9；BSRIA BG 29；NFPA 51B；職業安全衛生設施規則。</p>`,

/* ============================== 管線與設備施作 (build) ============================== */
build:`
<div class="keys">
  <div><b>守住五個 Hold Point</b>預埋澆置、隱蔽封板、水壓試驗、沖洗合格開閥、送電前，沒簽停檢單就不能進下一步。</div>
  <div><b>潔淨管路禁油、焊接充氮</b>TCS / PCW 的不鏽鋼管不能和碳鋼混放混用；TIG 焊要充高純度氮氣，避免內壁產生氧化皮。</div>
  <div><b>冷管一定用高密度管托</b>鐵吊箍直接夾冰水管會變冷橋，造成結露和保溫下腐蝕（CUI）；防潮層要 100% 連續。</div>
</div>

<div class="nums">
  <div class="num"><b>10–20 cm</b><span>吊裝試吊離地高度</span><small>靜止檢查索具與重心平衡（經驗值）</small></div>
  <div class="num"><b>100%</b><span>冷管防潮層連續性</span><small>高密度管托斷冷橋防 CUI（常見規格）</small></div>
</div>

<section><h3>高風險 Hold Point 停檢單簽認流程</h3>
<p class="gist">屬於停留點的工項，沒拿到監造和業主代表簽的書面放行單前，不能覆蓋或開閥。</p>
${HV.fig.flow([
  {t:'承商自主檢查', sub:'實測數據與照片'},
  {t:'提前 24–48 h 申請', sub:'填寫 Hold Point 單'},
  {t:'現場聯合見證', sub:'核對圖說與隔離'},
  {t:'簽認停檢放行', sub:'歸檔始得下道工序', hold:true}
],{label:'Hold Point 停檢單四步簽認流程'})}
<details class="more"><summary>展開：五大高風險 Hold Point 停檢時機與跳關後果表</summary>
<ol class="flow">
<li><b>承商自主檢查</b>承商完成該階段施作後，先完成一級品管自主檢查並附實測數據與照片</li>
<li><b>提前書面申請</b>依約定時間（常見提前 24–48 小時 <span class="tag">依案場</span>）填寫「Hold Point 查驗申請單」通知監造與業主</li>
<li><b>現場聯合見證</b>監造與業主代表赴現場核對圖說、量測數據與隔離狀態；不合格者當場開立缺失並拒簽</li>
<li><b>停檢單簽認放行</b>查驗合格後於停檢單會簽放行，歸檔至品管專卷，承商始得進行封板、試壓、開閥或保溫</li>
</ol>
<div class="scroll"><table class="stack">
<thead><tr><th>高風險 Hold Point</th><th>停檢把關時機</th><th>擅自跳關的嚴重後果</th></tr></thead>
<tbody>
<tr><td><b>1. 預埋套管與穿牆開孔</b></td><td>結構混凝土澆置前</td><td>事後鑽孔打斷鋼筋或預力鋼腱、防火區劃失效</td></tr>
<tr><td><b>2. 隱蔽管線查驗</b></td><td>管道間封牆或天花板封板前</td><td>漏水、無坡度或漏裝排氣閥，封板後被迫敲牆拆除</td></tr>
<tr><td><b>3. 管路水壓試驗</b></td><td>任何保溫包覆或油漆施作前</td><td>滲漏被保溫層吸覆遮掩，試運轉時大量滴水或管壁腐蝕</td></tr>
<tr><td><b>4. 管路沖洗與水質合格</b></td><td>開啟冰水機 / CDU / 板熱主閥前</td><td>焊渣與鐵屑沖入精密微通道或銅管，造成永久堵塞</td></tr>
<tr><td><b>5. 送電前檢查</b></td><td>動力盤與馬達正式送電前</td><td>相序錯誤反轉、絕緣不良短路燒毀 <small>請電氣專業另行審查</small></td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>材料進場檢驗（L2）與吊裝就位管理</h3>
<p class="gist">管材和設備要比對最新核定送審；碳鋼和不鏽鋼分區存放；接管要有獨立支撐，不能讓設備法蘭承重。</p>
<ul class="chk">
<li>進場管材、閥件與設備逐一比對「最新核定版送審」，核對廠牌、型號、材質證明（Mill Test Certificate）與耐壓等級</li>
<li>不鏽鋼管件與碳鋼管件分區架高儲放，使用專用切割與研磨工具，嚴防碳鋼鐵屑沾染不鏽鋼造成自由鐵污染（Free Iron Contamination）</li>
<li>預充氮氣或冷媒之設備（冰水機、CDU）進場即檢查出廠保壓錶讀值與運輸衝擊記錄器，異常立即拍照存證並通知原廠</li>
<li>設備就位後須設置獨立管架支撐，確認可撓接頭無偏心拉扯，嚴禁由泵浦或主機法蘭承受管路重量</li>
</ul>
<details class="more"><summary>展開：重型設備吊裝三步驟作業</summary>
<ol class="flow">
<li><b>吊裝前工具箱會議</b>確認核定吊裝計畫、風速天候、操作與指揮證照、警戒區圍設</li>
<li><b>試吊確認</b>吊物離地 10–20 cm 靜止檢查吊車穩定性、索具受力與重心平衡</li>
<li><b>正式吊裝與水平搬運</b>單一指揮信號、吊物下方淨空；就位後立即完成防震固定與臨時防塵保護</li>
</ol>
</details>
</section>

<section><h3>潔淨管路（TCS / PCW）禁油脫脂與充氮保護</h3>
<p class="gist">液冷二次側和製程水要禁油脫脂；TIG 焊要充氮並量殘氧，焊完用內視鏡檢查，避免氧化皮之後剝落。</p>
<div class="call memo"><b>潔淨管路三大禁令</b>(1) 嚴禁含油工具或含矽潤滑劑接觸內壁；(2) 嚴禁未充氮保護直接 TIG 焊；(3) 嚴禁管口敞開過夜。</div>
<details class="more"><summary>展開：禁油脫脂、充氮保護焊接與內視鏡抽檢明細</summary>
<div class="call hold"><b>潔淨管路三大禁令</b>(1) 嚴禁使用含油工具或一般含矽潤滑劑接觸管內壁；(2) 嚴禁未充氮保護直接執行 TIG 氬弧焊；(3) 嚴禁管口敞開過夜或於無塵區外隨意堆放。</div>
<ul>
<li><b>禁油與脫脂管理</b>：管材、法蘭、墊片與閥件進場須經脫脂清潔或附無油證明；現場組裝人員配戴無塵/乾淨手套，禁止徒手觸摸管內壁或使用一般機油潤滑螺栓進入流道。</li>
<li><b>充氮保護焊接（Nitrogen Purging）</b>：不鏽鋼管路採用 TIG / 自動軌道焊（Orbital Welding）時，管內必須持續通入高純度氮氣排除氧氣（並以氧氣濃度計監測殘氧），防止焊道背面產生黑色氧化皮（Sugaring）而剝落堵塞微通道。</li>
<li><b>管口封蓋與分區隔離</b>：管段預製完成或當日收工前，所有開口立即以潔淨塑膠蓋與無殘膠膠帶密封；焊道完成後依比例執行內視鏡（Borescope）檢查焊道背面成形。</li>
</ul>
</details>
</section>

<section><h3>管路支吊架、絕熱管托與保溫防結露施作通則</h3>
<p class="gist">冷管吊架要用高密度絕熱管托斷開冷橋；試壓簽認後才能保溫，閥件和過濾器做可拆的保溫盒。</p>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 220" style="width:100%;min-width:520px;height:auto" role="img" aria-label="冷水管吊架斷冷橋保溫管托剖面圖">
  <rect x="8" y="10" width="352" height="200" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="13.5" font-weight="700" fill="var(--bad)">❌ 錯誤施工：鐵抱鐵直接吊掛（冷橋結露）</text>
  <line x1="184" y1="48" x2="184" y2="80" stroke="var(--mute)" stroke-width="4"/>
  <rect x="130" y="76" width="108" height="10" rx="2" fill="var(--mute)"/>
  <!-- 保溫層被壓扁 + 鐵箍直接接觸管壁 -->
  <circle cx="184" cy="126" r="34" fill="none" stroke="var(--brand)" stroke-width="10" stroke-dasharray="4 2" opacity=".4"/>
  <circle cx="184" cy="126" r="24" fill="var(--cold)" opacity=".2" stroke="var(--ink)" stroke-width="3"/>
  <path d="M158 86 L158 126 A26 26 0 0 0 210 126 L210 86" fill="none" stroke="var(--bad)" stroke-width="4"/>
  <text x="184" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">7°C 冰水管</text>
  <text x="234" y="112" font-size="11" fill="var(--bad)">鋼製吊箍直貼管壁</text>
  <text x="234" y="128" font-size="11" fill="var(--bad)">→ 熱橋結露滴水鏽蝕</text>
  <text x="184" y="186" text-anchor="middle" font-size="11" fill="var(--mute)">保溫受壓扁平變薄，失去防結露作用</text>

  <rect x="380" y="10" width="352" height="200" rx="10" fill="none" stroke="var(--line)"/>
  <text x="394" y="34" font-size="13.5" font-weight="700" fill="var(--ok)">✓ 正確做法：高密度絕熱管托＋外包鐵皮</text>
  <line x1="556" y1="48" x2="556" y2="70" stroke="var(--mute)" stroke-width="4"/>
  <!-- 絕熱管托 (高密度發泡玻璃/PU) -->
  <circle cx="556" cy="126" r="42" fill="color-mix(in srgb,var(--ok) 18%,transparent)" stroke="var(--ok)" stroke-width="2.5"/>
  <!-- 外層防潮層與鍍鋅抱箍 -->
  <path d="M510 126 A46 46 0 0 0 602 126" fill="none" stroke="var(--ink)" stroke-width="4"/>
  <line x1="504" y1="126" x2="514" y2="126" stroke="var(--ink)" stroke-width="4"/>
  <line x1="598" y1="126" x2="608" y2="126" stroke="var(--ink)" stroke-width="4"/>
  <circle cx="556" cy="126" r="24" fill="var(--cold)" opacity=".2" stroke="var(--ink)" stroke-width="3"/>
  <text x="556" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">7°C 冰水管</text>
  <text x="615" y="104" font-size="11" fill="var(--ok)">高密度絕熱管托</text>
  <text x="615" y="120" font-size="11" fill="var(--mute)">（高抗壓不斷冷橋）</text>
  <text x="556" y="190" text-anchor="middle" font-size="11" fill="var(--ok)">防潮層 100% 連續密封，外部吊架永不結露</text>
</svg></div></div>
<details class="more"><summary>展開：支吊架耐震斜撐、絕熱管托與可拆盒通則</summary>
<ul>
<li><b>支吊架與耐震支撐</b>：依核定計算書間距施作，大管徑與震動設備周邊須加裝側向與縱向防震斜撐；膨脹錨栓依規定比例執行拉拔測試。</li>
<li><b>絕熱管托防冷橋</b>：冰水與低溫液冷管路吊架處，必須採用高密度絕熱管托（如高密度 PU 或硬木管托），嚴禁裸管直接接觸鐵吊架造成冷橋結露滴水。</li>
<li><b>連續防潮層與可拆盒</b>：保溫須於試壓簽認合格且表面除鏽上漆後施作；冷管防潮層（Vapor Barrier）必須 100% 連續密封，閥門、法蘭與 Y 型過濾器應採用「可拆式保溫盒」，保留日後拆洗維修便利性。</li>
</ul>
</details>
</section>

<section><h3>潔淨施工（Clean Build）與現場施工紅線</h3>
<p class="gist">建築封閉後分灰區和白區管制粉塵；未試壓就保溫、未沖洗就開設備閥，都是不能碰的紅線。</p>
<ul class="chk">
<li>資料廳伺服器機櫃進場前，高架地板下、天花板內及橋架上方完成 HEPA 吸塵與無塵擦拭</li>
<li>確認無鋅鬚（Zinc Whisker）風險之構件表面處理，並於機櫃進場前將空調臨時濾網更換為正式濾網</li>
</ul>
<div class="trap">
  <div><b>錯誤</b>未經試壓見證先行包覆保溫，或未經沖洗水質合格就開啟 CDU／冰水機主閥。</div>
  <div><b>後果</b>滲水點被遮掩或焊渣砂石灌入精密冷板與換熱器微通道，導致拆保溫重作或報廢換熱器。</div>
  <div><b>正確</b>開立 P1 缺失或勒令停工，強制拆除保溫重測或由承商自費拆洗更換受損設備。</div>
</div>
<details class="more"><summary>展開：Clean Build 三階段分級管制與四大施工紅線表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>施工階段</th><th>現場潔淨管制要求</th><th>業主現場稽核重點</th></tr></thead>
<tbody>
<tr><td><b>結構與粗裝階段</b></td><td>一般工地管理；管材進場保持封蓋、每日清掃</td><td>禁止管口朝天無封蓋堆放、嚴禁將管內當成垃圾桶</td></tr>
<tr><td><b>建築封閉（灰區）</b></td><td>入口設置黏塵墊、產塵切割集中於區外指定室、每日吸塵</td><td>查核黏塵墊更換頻率、嚴禁在機房內使用未集塵之砂輪機</td></tr>
<tr><td><b>潔淨施工（白區）</b></td><td>穿戴潔淨服與鞋套、使用 HEPA 吸塵器、禁用紙箱與木棧板、材料工具擦拭後進入</td><td>一旦升級白區後嚴禁再做高產塵鑽孔切割；確保臨時濾網保護空調箱</td></tr>
</tbody></table></div>
<div class="scroll"><table class="stack">
<thead><tr><th>現場違規 / 施作缺失</th><th>直接工程後果</th><th>業主現場處置原則</th></tr></thead>
<tbody>
<tr><td>未經試壓見證即先行包覆保溫</td><td>滲水點被遮蔽，試壓失敗時整段保溫割除重作</td><td>立即開立 P1 缺失，要求全數拆除保溫重新見證試壓</td></tr>
<tr><td>未經沖洗合格即開啟 CDU / 主機閥門</td><td>焊渣與砂石灌入換熱器與微通道，壓降暴增、能力衰退</td><td>勒令停工、責成承商自費拆洗或更換受損換熱器</td></tr>
<tr><td>不鏽鋼管焊接未充氮或混用碳鋼工具</td><td>焊道內壁氧化起渣、管壁日後點蝕生鏽</td><td>內視鏡抽檢不合格者整段切管重焊並酸洗鈍化</td></tr>
<tr><td>冰水管托漏裝或防潮層破損</td><td>運轉後天花板嚴重結露滴水，導致保溫下腐蝕（CUI）</td><td>納入隱蔽前/保溫查驗重點，未改善前不簽認 MC</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>不鏽鋼管材進場儲放與現場切割研磨時，為什麼嚴禁與碳鋼共用工具或混放？</p><div>碳鋼鐵屑沾染不鏽鋼表面會造成自由鐵污染（Free Iron Contamination），破壞鈍化膜導致日後點蝕生鏽；且 TIG 焊須充氮防背面氧化皮（Sugaring）。</div></div>
<div class="recall"><p>7 °C 冰水管路吊架處若直接用鋼製吊箍貼緊裸管而不裝高密度絕熱管托，會引發什麼連鎖問題？</p><div>保溫層被壓扁失去保溫效果，形成熱橋使鋼製吊架結露滴水，進而引發管壁保溫下腐蝕（CUI）穿孔。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>預埋、隱蔽、試壓、沖洗後開閥與送電前五大 Hold Point，未簽停檢放行單嚴禁下道工序。</li>
<li>進場設備須核對充氮保壓與衝擊記錄，碳鋼與不鏽鋼分區隔離且嚴禁設備法蘭承受管重。</li>
<li>TCS / PCW 管路嚴守禁油脫脂、TIG 充氮測殘氧、管口密封與內視鏡抽檢背面焊道。</li>
<li>冰水管吊架須設高密度絕熱管托斷冷橋，試壓簽認後施作連續防潮層與閥件可拆保溫盒。</li>
<li>Clean Build 升級白區後禁高產塵作業，機櫃進場前須完成 HEPA 吸塵並換上正式濾網。</li>
</ol>
</section>
<p class="src">出處：ASME B31.9；ISO 14644-4、14644-5；ASHRAE TC 9.9；工程三級品管與潔淨施工實務。</p>`,

/* ============================== 試壓沖洗與查驗 (test) ============================== */
test:`
<div class="keys">
  <div><b>拆掉補水才算真保壓</b>加壓到位後拆掉補水軟管、邊界閥貼封條，並用數位記錄器同時記錄溫度和壓力。</div>
  <div><b>沖洗時隔離精密設備</b>關掉冰機、CDU 和板熱的主閥改走臨時旁通，用 1.5–2.0 m/s 的高流速把焊渣帶出來。</div>
  <div><b>零 P1 缺失才簽 MC</b>Hold Point 都簽了、濾網洗淨、閥牌一致，而且沒有 P1 缺失，才能 LOTO 移交試車。</div>
</div>

<div class="nums">
  <div class="num"><b>1.5–2.0 m/s</b><span>管路沖洗最小流速</span><small>帶出管內焊渣與鐵屑（經驗值）</small></div>
  <div class="num"><b>5–20 μm</b><span>TCS / PCW 精細過濾袋</span><small>動態沖洗逐級過濾（依型錄）</small></div>
</div>

<section><h3>管路水壓試驗「溫度補償與保壓判讀」（抓出假保壓）</h3>
<p class="gist">實際拆掉補水軟管、邊界閥貼封條、用連續溫壓記錄器，並沿線 100% 目視確認沒有滲漏。</p>
<ul class="chk">
<li>試壓前已用盲板隔離低耐壓設備（冰水機、板熱、膨脹槽、安全閥、壓差計），且盲板處有明顯標示</li>
<li>已從低點充水、高點徹底排氣，壓力錶量程為試驗壓力 1.5–2 倍且在校正效期內</li>
<li>加壓達標後已實體斷開補水泵/軟管，邊界閥門已貼封條並拍照記錄</li>
<li>保壓起訖期間完整記錄水溫/環境溫度與壓力曲線，且沿線焊道法蘭 100% 目視乾燥無滲漏</li>
</ul>
<div class="trap">
  <div><b>錯誤</b>只看承商人工手抄的整點壓力數字，未斷開補水軟管或未比對末端與主錶讀值。</div>
  <div><b>後果</b>承商偷偷微開補水閥或關死錶頭下方針閥鎖壓，製造「零壓降」假象掩蓋真實漏水。</div>
  <div><b>正確</b>加壓達標後實體拆除補水軟管、對邊界閥貼封條，並採用連續時間戳記溫壓記錄器。</div>
</div>
<details class="more"><summary>展開：抓出假保壓三招與水溫變化補償判讀原則</summary>
<div class="call warn"><b>如何抓出承商「偷偷補水假保壓」？</b>
(1) 加壓達標後，<b>拆除或斷開補水軟管</b>，僅保留單一經校正的壓力錶與洩壓閥在試壓迴路內，並對所有邊界隔離閥進行「鉛封或貼封條拍照」；
(2) 採用具連續時間戳記之<b>數位壓力／溫度記錄器（Data Logger）</b>，不採信人工手抄整點數字；
(3) 巡檢時比對區段末端壓力錶與主錶讀值是否一致，防止錶頭下方的針閥被刻意關死鎖壓。</div>
<ul>
<li><b>溫度補償判讀原則</b>：密閉滿水鋼管系統受環境溫度影響極大（水體膨脹係數遠大於鋼管）。若白天日照或機房升溫，壓力會隨之上升甚至可能超壓；若夜間降溫，壓力會自然微降，<b>不代表漏水</b>。</li>
<li><b>現場判讀流程</b>：保壓期間須同時記錄管壁/環境溫度（T1 → T2）與壓力（P1 → P2）。若溫度下降導致壓力微降，應觀察溫度回升時壓力是否同步回升，並全程沿線目視及擦拭檢查所有焊道、法蘭與螺牙無任何滲水珠（零滲漏為最高原則）。</li>
</ul>
</details>
</section>

<section><h3>化學清洗藥劑與鈍化 / 中和排放管制</h3>
<p class="gist">先鹼洗除油再酸洗除鏽，排空後要馬上鈍化防止閃鏽；清洗廢水要中和到合格 pH 才能排放。</p>
${HV.fig.flow([
  {t:'隔離與設警戒', sub:'旁通精密設備備 SDS'},
  {t:'鹼洗除油脫脂', sub:'除加工油與防鏽膜'},
  {t:'酸洗除鏽除垢', sub:'監控緩蝕與鐵離子'},
  {t:'即時鈍化成膜', sub:'防碳鋼數小時閃鏽', hold:true},
  {t:'中和檢驗排放', sub:'調 pH 合格始放流'}
],{label:'管路化學清洗與鈍化排放五步驟'})}
<ul class="chk">
<li>現場備齊所有化學藥劑之安全資料表（SDS），操作人員穿戴對應防護具</li>
<li>臨時過濾器拆洗乾淨並保留前後對比照片，水質取樣（濁度、懸浮物、鐵離子、pH）達標簽認</li>
</ul>
<details class="more"><summary>展開：化學清洗五步驟安全與品質節點明細</summary>
<ol class="flow">
<li><b>前處理與保護</b>確認所有精密設備（冰機、CDU、PHE）仍處於旁通隔離狀態；張貼化學清洗警戒區與備妥急救沖淋設施</li>
<li><b>鹼洗除油脫脂</b>循環注入弱鹼性除油劑去除管內加工油脂與防鏽油膜，隨後以清水置換排放</li>
<li><b>酸洗除鏽除垢</b>依管材選用合規緩蝕劑與清洗藥劑（嚴防過度腐蝕母材），監控迴路內鐵離子濃度至趨於穩定</li>
<li><b>即時鈍化（Passivation）</b>酸洗排空置換後，<b>必須立即執行鈍化成膜與加藥保護</b>，否則碳鋼管內壁暴露於濕空氣中數小時內即產生嚴重閃鏽（Flash Rust）</li>
<li><b>中和處理與合規排放</b>所有清洗廢水須先排入中和槽調整 pH 值（並確認 COD/重金屬等符合當地環保放流標準），經化驗紀錄簽認後方可排放，嚴禁直接排入雨水溝或市政下水道</li>
</ol>
</details>
</section>

<section><h3>潔淨管路（TCS / PCW）沖洗水質與潔淨度驗證</h3>
<p class="gist">精密設備關閥改走旁通高速沖洗，經 5–20 μm 過濾，取樣的粒徑和離子都合格後才充液脫氣。</p>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 220" style="width:100%;min-width:520px;height:auto" role="img" aria-label="管路沖洗設備隔離旁通與雙重隔離閥構造圖">
  <rect x="8" y="10" width="420" height="200" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="13.5" font-weight="700" fill="var(--ink)">管路高速沖洗：精密設備必須關閉隔離＋臨時跨接旁通</text>
  <line x1="26" y1="86" x2="404" y2="86" stroke="var(--cold)" stroke-width="3.5"/>
  <!-- 臨時旁通管 -->
  <path d="M120 86 L120 156 L310 156 L310 86" fill="none" stroke="var(--ok)" stroke-width="3.5" stroke-dasharray="7 4"/>
  <rect x="160" y="140" width="110" height="30" rx="6" fill="var(--bg)" stroke="var(--ok)" stroke-width="2"/>
  <text x="215" y="159" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ok)">臨時旁通管（全開）</text>
  <!-- 精密設備＋關閉隔離閥 -->
  <rect x="172" y="62" width="88" height="48" rx="6" fill="var(--bg)" stroke="var(--bad)" stroke-width="2"/>
  <text x="216" y="83" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--bad)">冰機 / CDU</text>
  <text x="216" y="99" text-anchor="middle" font-size="10.5" fill="var(--mute)">板熱 / 能量閥</text>
  <circle cx="148" cy="86" r="8" fill="var(--bad)"/><text x="148" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bad)">關</text>
  <circle cx="284" cy="86" r="8" fill="var(--bad)"/><text x="284" y="69" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--bad)">關</text>
  <text x="216" y="196" text-anchor="middle" font-size="11" fill="var(--mute)">沖洗流速 ≥ 1.5–2.0 m/s 帶出焊渣，精細濾網濾淨後才開設備閥</text>

  <rect x="442" y="10" width="290" height="200" rx="10" fill="none" stroke="var(--line)"/>
  <text x="456" y="34" font-size="13.5" font-weight="700" fill="var(--ink)">雙重隔離（Double Block &amp; Bleed）</text>
  <line x1="460" y1="100" x2="714" y2="100" stroke="var(--cold)" stroke-width="4"/>
  <rect x="488" y="84" width="38" height="32" rx="5" fill="var(--bg)" stroke="var(--brand)" stroke-width="2"/><text x="507" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--brand)">閥1 關</text>
  <line x1="587" y1="100" x2="587" y2="148" stroke="var(--warn)" stroke-width="3"/>
  <rect x="556" y="146" width="62" height="28" rx="5" fill="var(--bg)" stroke="var(--warn)" stroke-width="2"/><text x="587" y="164" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--warn)">中間洩水閥</text>
  <rect x="646" y="84" width="38" height="32" rx="5" fill="var(--bg)" stroke="var(--brand)" stroke-width="2"/><text x="665" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--brand)">閥2 關</text>
  <text x="587" y="68" text-anchor="middle" font-size="11" fill="var(--mute)">運轉側（有壓）　｜　施工側（零壓）</text>
  <text x="587" y="196" text-anchor="middle" font-size="11" fill="var(--ok)">中間洩水開著洩壓確認，保障帶壓擴充安全</text>
</svg></div></div>
<ul class="chk">
<li>沖洗流速達規範要求（確保足夠雷諾數與剪應力帶出微粒），並於迴路裝設漸進式精細過濾袋（例如逐級降至 5–20 μm 或依設備廠要求 <span class="tag">依型錄</span>）</li>
<li>採用動態沖洗＋靜置取樣，依規範量測水樣濁度、總鐵/銅離子、導電度及粒徑分佈（Particle Count）</li>
<li>TCS 迴路充注去離子水或 PG25 冷卻液前，確認管內殘水排盡並依規定濃度配比充注，同步完成微氣泡脫氣（見 <a href="#tcs">TCS</a> 與 <a href="#pressur">定壓脫氣</a>）</li>
</ul>
</section>

<section><h3>施工完成（MC）條件、移交與暫行運轉管理</h3>
<p class="gist">聯合走檢到零 P1 缺失才簽 MC 和 LOTO 移交；暫行運轉要簽書面協議，而且不能提前起算保固。</p>
<ul class="chk">
<li>該子系統所有施工 Hold Point（焊道、支吊架、試壓、沖洗水質、保溫）停檢單皆已簽認歸檔</li>
<li>所有 Y 型過濾器已拆洗乾淨並更換正式墊片復歸</li>
<li>管線色碼、流向箭頭、閥門掛牌編號（Valve Tag）與最新 P&amp;ID 一致</li>
<li>動力與控制盤已完成送電前安全檢查（Pre-energization Check）<small>電氣部分請相關專業另行審查</small></li>
<li><b>零 P1（A 級）缺失</b>：無任何影響人員安全、設備保護或阻礙啟動之重大缺失</li>
<li>機房地排、冷卻水塔溢流與洩水路徑暢通，漏水偵測與液位警報已接入監控 <small>弱電部分請相關專業另行審查</small></li>
<li>無塵室與資料廳環境清潔完成、無高產塵作業，符合機櫃進場或 ISO 14644-1 / ASHRAE TC 9.9 潔淨要求</li>
</ul>
<details class="more"><summary>展開：MC 移交三步驟與暫行運轉協議三大要件</summary>
<ol class="flow">
<li><b>聯合走檢開立缺失</b>現場走檢逐項確認並產出分級 Punch List</li>
<li><b>簽發 MC 證書</b>P1 缺失全數關閉後，雙方簽署機械完工移交單</li>
<li><b>LOTO 控制權移交</b>執行上鎖掛牌（Lockout / Tagout）權限轉換，系統閥門與開關操作權正式移交試車團隊，嚴禁施工人員擅自操作</li>
</ol>
<div class="call warn"><b>暫行運轉（Temporary Use）不等於驗收</b>裝修期常需提前開啟空調除濕或建立無塵室正壓。未簽署書面「暫行運轉協議」前嚴禁啟動設備，協議須明定：(1) 臨時濾網更換責任；(2) 電費耗材與維運巡檢歸屬；(3) 保固期不因暫行運轉而提前起算。</div>
<p>後續試車與平衡詳見 <a href="#flowcx">Cx L1–L5 試運轉</a> 與 <a href="#flowtab">TAB 測試調整平衡</a>。</p>
</details>
</section>

<div class="recall"><p>管路高速沖洗時，為什麼必須關閉冰機、CDU 與板熱的主隔離閥並改走臨時跨接旁通管？</p><div>沖洗須達 1.5–2.0 m/s 高流速才能帶出焊渣與鐵屑，若未旁通隔離，焊渣會直接灌入換熱器或微通道冷板造成永久堵塞。</div></div>
<div class="recall"><p>裝修期間若業主或承商須提前啟動空調（暫行運轉）來除濕或建正壓，書面協議必須明定哪三件事？</p><div>必須明定：(1) 臨時濾網更換責任；(2) 電費耗材與維運巡檢歸屬；(3) 保固期不因暫行運轉而提前起算。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>水壓試驗達標後須實體斷開補水軟管、封條鎖邊界閥，並以數位溫壓記錄器搭配溫度補償判讀。</li>
<li>化學清洗須經鹼洗除油、酸洗除鏽、排空後立即鈍化防閃鏽，廢水須中和達 pH 標準始得排放。</li>
<li>TCS / PCW 沖洗須隔離精密設備走旁通（≥ 1.5–2.0 m/s），經 5–20 μm 過濾與粒徑離子驗證始充液。</li>
<li>達零 P1 缺失、過濾器洗淨與掛牌一致始簽 MC，隨即執行 LOTO 控制權移交試車團隊。</li>
<li>暫行運轉不等於驗收，啟動前須簽書面協議鎖定濾網、電費責任與保固起算日。</li>
</ol>
</section>
<p class="src">出處：ASME B31.9；BSRIA BG 29；ASHRAE Guideline 0；ISO 14644-1、14644-3。</p>`,

/* ============================== 缺失收斂與防護 (ops) ============================== */
ops:`
<div class="keys">
  <div><b>P1/P2/P3 分級收斂</b>P1 要在 L3 或送電前全部關閉才簽 MC；複查要由原開立方到現場確認，不能讓承商自己結案。</div>
  <div><b>運轉中擴建守 MOP</b>二期併接要雙重隔離加中間洩水，確認零壓；新管自己試壓沖洗合格後，才能開連通閥。</div>
  <div><b>保固期滿前 60–90 天走檢</b>用熱像儀全面複查保溫結露（CUI）、支吊架和閥件內漏，在保固期內把問題修掉。</div>
</div>

<div class="nums">
  <div class="num"><b>3 分鐘內</b><span>緊急漏水關閥目標</span><small>依賴閥門掛牌與竣工圖準確（經驗值）</small></div>
  <div class="num"><b>60–90 天</b><span>保固期滿前走檢時機</span><small>期滿前熱像儀全面複查（經驗值）</small></div>
</div>

<section><h3>施工缺失等級分類（P1 / P2 / P3）與收斂機制</h3>
<p class="gist">P1 是安全和功能會卡關的、P2 是影響性能或完整性的、P3 是外觀和尾項；由原開立方到現場複查銷案。</p>
${HV.fig.layers([
  {t:'P1（重大安全/功能）', sub:'L3 / 送電前 100% 關閉才簽 MC', color:'var(--hot)'},
  {t:'P2（性能與完整性）', sub:'L4 / L5 或最終交機前關閉', color:'var(--warn)'},
  {t:'P3（外觀與收尾）', sub:'PAC 竣工驗收前全數清除', color:'var(--ok)'}
],{label:'施工缺失 P1 / P2 / P3 分級收斂門檻'})}
<details class="more"><summary>展開：P1 / P2 / P3 定義、卡關權限與開立方複查紀律</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失等級</th><th>定義與判斷標準</th><th>收斂期限與卡關權限</th></tr></thead>
<tbody>
<tr><td><b>P1（Critical / 重大安全與功能）</b></td><td>影響人員安全、設備保護或導致無法啟動試車（如管路滲漏、缺流量開關、安全閥未裝、防墜缺漏、錯誤接線）</td><td><b>必須於 L3 試車 / 送電前 100% 關閉</b>；未關閉前拒簽 MC 與送電許可</td></tr>
<tr><td><b>P2（Major / 性能與完整性）</b></td><td>不影響安全啟動，但影響系統完整功能、節能或維運（如部分閥門未掛牌、可拆保溫盒缺件、局部風管漏風、感測器未校正）</td><td>限期於 <b>L4/L5 驗收或最終交機前</b>關閉完成</td></tr>
<tr><td><b>P3（Minor / 外觀與收尾）</b></td><td>純外觀瑕疵、局部油漆補刷、輕微清潔或標示貼紙歪斜</td><td>於 <b>最終竣工驗收（PAC）前</b>全數清除；不得拖延至保固期</td></tr>
</tbody></table></div>
<ul>
<li><b>收斂紀律</b>：每條缺失必須綁定「唯一編號、位置座標、照片、責任承商與預計完成日（Target Date）」。</li>
<li><b>開立方複查原則</b>：承商改善後須附改善後同角度照片申請銷案，由原開立方（業主代表 / 監造 / CxA）現場複查簽認關閉，嚴禁承商自行於系統結案；逾期未改者升級開立 NCR 並依契約扣款或停止計價。</li>
</ul>
</details>
</section>

<section><h3>施工遺留品質對維運的長期影響（CUI / 焊渣 / 應力）</h3>
<p class="gist">投產 1–3 年後的濾網堵塞、CUI 穿孔和泵浦振動，根源多半是施工時的沖洗、防潮層和接管承重。</p>
<div class="trap">
  <div><b>錯誤</b>投產後發現某區過濾器壓差頻繁暴升或軸封漏水，只不斷更換濾心與軸封未查根因。</div>
  <div><b>後果</b>施工殘留焊渣與氧化皮持續磨損設備與阻塞微通道，維修費用與停機風險無限循環。</div>
  <div><b>正確</b>拆檢濾網殘留物判斷是否施工沖洗不完全，必要時執行二次旁通高速沖洗根治。</div>
</div>
<details class="more"><summary>展開：四大維運異常現象、施工根源與排查方向表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>維運異常現象</th><th>施工階段埋下的根源</th><th>維運接手優先排查方向</th></tr></thead>
<tbody>
<tr><td><b>過濾器壓差頻繁暴升、軸封漏水</b></td><td>管路沖洗流速不足、未旁通主機或殘留焊渣鐵屑</td><td>拆檢濾網殘留物（焊渣/氧化皮/布料），評估是否需二次旁通沖洗</td></tr>
<tr><td><b>天花板水漬、管壁鏽蝕穿孔</b></td><td>保溫防潮層未密封、管托漏裝冷橋導致保溫下腐蝕（CUI）</td><td>以紅外線熱像儀掃描低溫結露點，剖開可疑管托檢查腐蝕深度</td></tr>
<tr><td><b>泵浦 / 管路異常振動與異音</b></td><td>接管由設備法蘭承重、未設獨立支撐或對心不良</td><td>檢查可撓接頭是否偏心拉扯、核對雷射對心與避震器壓縮量</td></tr>
<tr><td><b>系統長期積氣、流量波動</b></td><td>高點排氣閥漏裝、裝於盲端或維修通道被擋住</td><td>對照竣工圖與現場高點，確認自動排氣閥前關斷閥是否開啟</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>管線標識、竣工圖核對與 LOTO 權責轉換</h3>
<p class="gist">維運接手前要實際打開檢修口抽查竣工圖準不準，並完成閥門掛牌、點交和 LOTO 權責移交。</p>
<ul class="chk">
<li>所有隔離閥、平衡閥、排氣閥與洩水閥之不鏽鋼/壓克力掛牌（Valve Tag）與最新 P&amp;ID 及 BMS 編號 100% 一致</li>
<li>管線流向箭頭、介質名稱與系統色碼清晰完整（含高架地板下與天花板內隱蔽管段）</li>
<li>維運團隊於接管前執行「竣工圖現場抽測」：實地打開檢修口核對隱蔽閥門位置、管徑與改道路徑是否確已繪入竣工圖</li>
<li>BIM 竣工模型（如有）與 2D 竣工圖版本一致，並可匯入 CMMS 資產系統</li>
<li>竣工圖、O&amp;M 手冊、試壓沖洗報告、TAB 與 L1–L5 試車報告已完整交付並審查通過（見 <a href="#flowhand">交機與維運文件</a>）</li>
<li>承商與原廠已完成現場操作、保養與緊急隔離演練訓練，並留存簽到與考核紀錄</li>
<li>專用工具、備品（Spare Parts）、設備鑰匙與控制器/BMS 管理權限已點交清點</li>
<li>LOTO 安全控制權由試車團隊正式書面移交給業主維運團隊，收回施工期間所有臨時鑰匙與門禁權限</li>
<li>若仍有極少數經業主核准延後處理之 P3 尾項，須建立保固期追蹤清單並預留保留款</li>
</ul>
</section>

<section><h3>運轉中設施二期擴建（MOP）與保固期滿前走檢</h3>
<p class="gist">運轉中擴建要照核定的 MOP 做雙重隔離、新管獨立試壓沖洗；保固期滿前 60–90 天用熱像儀全面檢查。</p>
${HV.fig.flow([
  {t:'核定 MOP 程序', sub:'風險評估與 Back-out'},
  {t:'備援與時段評估', sub:'避開高載保剩餘容量'},
  {t:'雙重隔離確認零壓', sub:'LOTO 開中間排洩閥', hold:true},
  {t:'新管獨立試壓沖洗', sub:'水質合格始開連通閥', hold:true},
  {t:'復原連續監看', sub:'壓差溫度穩始解除'}
],{label:'運轉中設施二期擴建（MOP）五步安全防護'})}
<details class="more"><summary>展開：MOP 擴建隔離、防塵防震與保固瑕疵走檢程序</summary>
<ol class="flow">
<li><b>核定作業程序書（MOP）</b>每次切管、併接、隔離或動火均須編製逐步 MOP，內含風險評估與緊急回復（Back-out）步驟</li>
<li><b>備援與時段評估</b>確認施工隔離期間剩餘備援容量（如 2N 降為 N）仍能支撐當前 IT 負載，並避開高負載時段</li>
<li><b>雙重隔離與零壓確認</b>關閉雙隔離閥並上鎖掛牌（LOTO），開啟排洩閥確認壓力完全歸零後方可切管</li>
<li><b>獨立試壓與沖洗</b>二期新管段必須獨立完成試壓、化學清洗與水質化驗合格，<b>嚴禁未沖洗即開啟連通閥</b>將焊渣灌入一期運轉中 CDU</li>
<li><b>復原監看</b>連通恢復運轉後，連續監看系統壓力、壓差、過濾器狀態與水溫穩定後方可解除 MOP</li>
</ol>
<div class="call warn"><b>跨區施工粉塵與震動隔離</b>運轉中機房內施工須搭設負壓防塵圍籬與 HEPA 集塵，並嚴禁使用重型衝擊鑽頭造成鄰近運轉中硬碟或光纖跳線震動異常。</div>
<h4>保固期施工瑕疵追溯與期滿前全面走檢</h4>
<ol class="flow">
<li><b>現場保全與應急</b>第一時間拍照錄影、記錄運轉壓力溫度，必要時先行切換備援並隔離止漏</li>
<li><b>書面保固通知</b>正式發函通知原承商，載明瑕疵位置、現象與限期到場檢修時間</li>
<li><b>根因判定與復驗</b>調閱原施工 Hold Point、試壓與沖洗紀錄釐清責任；修復後須重新執行試壓或非破壞檢測（NDT）並由業主複驗簽認</li>
</ol>
<p>於<b>保固期滿前 60–90 天</b>，業主應主導進行一次「保固期滿前全面走檢（End-of-Warranty Walkdown）」，使用熱像儀全面複查保溫結露、支吊架鬆動、閥件內漏與設備振動，確保所有施工瑕疵於保固期內完成根治。</p>
</details>
</section>

<div class="recall"><p>在運轉中資料中心進行二期擴建併接管路（MOP）時，切管與開連通閥前必須守住哪兩道防線？</p><div>(1) 關閉雙隔離閥上鎖掛牌（LOTO）並開啟中間排洩閥確認完全零壓始得切管；(2) 二期新管須獨立完成試壓、化學清洗與水質合格，嚴禁未沖洗即開連通閥。</div></div>
<div class="recall"><p>投產後若天花板出現水漬或低溫管壁鏽蝕穿孔（CUI），最常見的施工根源是什麼？應如何全面檢查？</p><div>根源為保溫防潮層未連續密封或管托漏裝造成冷橋結露；應於日常及保固期滿前 60–90 天使用紅外線熱像儀掃描低溫結露點並剖檢。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>施工缺失分 P1/P2/P3 收斂，P1 須於 L3/送電前 100% 關閉才簽 MC，並由原開立方複查銷案。</li>
<li>濾網暴升、CUI 穿孔與泵浦振動多源自施工沖洗、防潮層與接管承重瑕疵。</li>
<li>移交維運前須實地開檢修口抽測竣工圖，並完成閥牌核對與 LOTO 安全權責書面移交。</li>
<li>運轉中擴建（MOP）須採雙重隔離確認零壓，新管獨立試壓清洗合格始得開連通閥。</li>
<li>保固期滿前 60–90 天應執行全面走檢，以熱像儀複查保溫結露、振動與閥件內漏。</li>
</ol>
</section>
<p class="src">出處：ASHRAE/ACCA Standard 180；ASHRAE Guideline 0；NACE CUI 防護原則；MOP 與保固管理實務。</p>`
});
