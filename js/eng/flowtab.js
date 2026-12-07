/* TAB 測試調整平衡：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('flowtab',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>設計可平衡性：沒有測孔與平衡閥就做不了 TAB</h3>
<p>TAB（Testing, Adjusting, and Balancing）不是施工收尾時才外包給測試商的工作，而是<b>從設計階段就必須埋入系統的可測試性（Testability）與可平衡性（Balanceability）</b>。圖面上若未預留平衡元件與直管段，現場即使花雙倍人力也量不到準確流量，最終只能靠「關小閥門、猜測開度」交差。</p>
<dl class="spec">
<dt>核心目標</dt><dd>確認風側與水側各末端流量符合設計值，同時使系統總阻力與風機／泵浦能耗降至最低</dd>
<dt>共通容許誤差</dt><dd>一般空調風量／水量常見 ±10% <span class="tag">經驗值</span>；資料中心關鍵末端、無塵室層流風速與液冷支管依規範可能要求 ±5% <span class="tag">依案場</span></dd>
<dt>獨立 TAB 原則</dt><dd>關鍵案場（Tier III/IV 資料中心、半導體無塵室）建議由獨立第三方（NEBB / AABC 認證機構）執行，避免施工包商球員兼裁判</dd>
</dl>
</section>

<section><h3>風側平衡元件與測風量設計</h3>
<ul>
<li><b>分支風門（Volume Damper, VD）</b>：每條分支幹管與每個末端風口前（或送風箱頸部）應設手動對開／平行葉片調整風門，不可只依賴擴散器葉片節流（會產生高噪音）。</li>
<li><b>電動風門與風量量測站（AFMS）</b>：外氣進風（MAU / OAU）、回風與排風總管應設置多點均速皮託管或熱式風量站，供 BMS 監控與 TAB 交叉比對。</li>
<li><b>風機調整裕度</b>：皮帶傳動風機須確認皮帶輪可調範圍；直驅 EC Fan 或 VFD 風機須保留轉速調整空間（不可設計時即選在 60 Hz 滿頻上限）。</li>
</ul>
</section>

<section><h3>水側平衡閥配置：手動、動態與 PICV</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>閥件型式</th><th>工作原理</th><th>適用場景</th><th>設計注意</th></tr></thead>
<tbody>
<tr><td><b>手動平衡閥（手動節流 + 測壓孔）</b></td><td>固定 Kv 開度，透過文氏管或孔板壓差換算流量</td><td>定流量系統、幹管分支、冰水機／泵浦出口</td><td>須預留上游直管段；單獨用於變流量末端會造成過流／欠流</td></tr>
<tr><td><b>動態流量限制閥（自動平衡閥）</b></td><td>內部彈簧膜片在壓差範圍內維持定流量</td><td>定流量盤管、風機盤管、不常變動之冷卻支管</td><td>壓差須落入工作區間（常見約 15–200 kPa <span class="tag">依型錄</span>）；高壓差損失較大</td></tr>
<tr><td><b>壓差控制閥（DPCV）</b></td><td>維持分支迴路兩端壓差恆定</td><td>大型變流量系統分支、CDU 群組或機房層幹管</td><td>降低系統遠近端壓力互相干擾，使末端控制閥權度（Authority）穩定</td></tr>
<tr><td><b>壓力無關型控制閥（PICV）</b></td><td>整合壓差調節與比例控制閥，開度直接對應流量</td><td>CRAH / FWU / DCC 乾盤管等變流量末端</td><td>選型依設計最大流量與最低工作壓差；仍須檢核全系統水力阻力與除氣</td></tr>
</tbody></table></div>
<div class="call tip"><b>閥權度（Valve Authority）不要忘</b>控制閥兩端壓降至少占該分支迴路總壓降的 30–50% <span class="tag">經驗值</span>，否則部分負載關閥時流量線性度極差，TAB 後仍無法穩定控溫。</div>
</section>

<section><h3>量測直管段與檢修空間預留</h3>
<ul>
<li><b>皮託管 Traverse 直管段</b>：圖面設計測風量位置應避開彎頭、變徑、三通與風門；一般經驗建議上游保留 5–10 倍當量直徑（常見 7.5 D<sub>e</sub> 上游、2.5–3 D<sub>e</sub> 下游 <span class="tag">經驗值</span>）。</li>
<li><b>水側流量計與平衡閥直管段</b>：孔板、文氏管或超音波流量計對上下游直管段要求依原廠規範（常見上游 5–10D、下游 2–5D <span class="tag">依型錄</span>）。</li>
<li><b>可及性</b>：所有平衡閥測壓孔、風門把手與測孔位置不得被冰水管保溫層封死或被天花板、橋架遮擋，須留檢修口與操作空間。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>只靠末端風口葉片調風量</td><td>風聲過大（NC 超標）、無法精細平衡</td><td>支管分叉處加設獨立手動調節風門（VD）</td></tr>
<tr><td>變流量系統只裝一般電動兩通閥無 DPCV/PICV</td><td>近端過流搶水、遠端欠流，部分負載失控</td><td>分支設壓差旁通／DPCV 或末端選用 PICV</td></tr>
<tr><td>主幹管彎頭緊接風機出口，毫無直管段</td><td>皮託管讀值跳動劇烈、Traverse 誤差超過 20%</td><td>風機出口保留擴散直管段，或改用多點均速風量站</td></tr>
<tr><td>設備壓降與平衡閥最小壓差未計入泵浦揚程</td><td>最不利迴路全開仍達不到 100% 設計流量</td><td>水力計算計入平衡閥／PICV 最低工作壓差</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Standard 111（Measurement, Testing, Adjusting, and Balancing of Building HVAC Systems）；NEBB《Procedural Standards for Testing, Adjusting and Balancing of Environmental Systems》；ASHRAE Handbook—HVAC Applications「Testing, Adjusting, and Balancing」。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>TAB 廠商資格與送審文件清單</h3>
<p>業主方審查 TAB 送審文件時，須先確認執行單位獨立性與計畫書完整性，避免現場無依據可循。</p>
<ul class="chk">
<li>TAB 機構與主任技師認證資格（如 NEBB、AABC 或規格認可之等效資格證明）</li>
<li>TAB 執行計畫書（Method Statement）：涵蓋風側、水側、設備清單、測試順序與比例法平衡程序</li>
<li>預先標註所有量測點位之系統單線圖／平面圖（標示 Traverse 測孔位置、平衡閥編號與設計流量表）</li>
<li>量測儀器清單與有效校正報告（Calibration Certificates，含校正日期、有效期限、精度等級）</li>
<li>空白 TAB 表格範本（設備名牌資料表、風管 Traverse 計算表、水側平衡紀錄表、風機／泵浦曲線核對表）</li>
<li>偏差回報與不合格處理程序（Deficiency Report 流程）</li>
</ul>
</section>

<section><h3>儀器校正與量測方法審查</h3>
<ul class="chk">
<li>微壓差計、皮託管、風罩（Flow Hood）、熱線風速計、超音波流量計、水側壓差計均在校正有效期內（通常要求 12 個月內或依標準規定）</li>
<li>低風速區域（如無塵室 FFU 下吹風速 0.35–0.45 m/s）不可僅用標準皮託管量測，應審查是否配置熱線風速計或校正合格之風罩</li>
<li>水側量測方法明確：優先使用平衡閥內建測壓孔／文氏管換算，超音波流量計僅作輔助或無平衡閥管段使用，並須註明管壁厚度與管材設定</li>
<li>乙二醇／丙二醇液冷系統（如 TCS 迴路 PG25）須確認流量計與密度／黏度修正係數設定，不可直接套用純水參數</li>
</ul>
</section>

<section><h3>施工圖可測試性（Testability）核對</h3>
<ul class="chk">
<li>風管昇位圖與平面圖已標示所有 Traverse 測孔位置與檢修門，且具備足夠直管段</li>
<li>每台冰水機、CDU、水泵、盤管及各主要分支皆設有平衡閥或流量量測點</li>
<li>無塵室壓差梯度圖與風量平衡表一致（正壓餘風量 = 送風 − 回風 − 排風）</li>
<li>所有風門連桿與平衡閥標示清楚，施工圖未出現「封死在無檢修孔天花板內」的情況</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>儀器校正報告過期或缺少追溯編號</td><td>所附風罩及微壓差計校正報告已逾有效期限，請貴公司補充有效校正證明後再行進場量測。</td></tr>
<tr><td>計畫書未標示 Traverse 測孔位置圖</td><td>未見風管 Traverse 測孔位置標註圖面，請於系統平面圖標示各測點位置及前後直管段長度，並說明不符合建議直管段處之替代量測方式。</td></tr>
<tr><td>液冷管路未說明流體物性修正</td><td>本案二次側採用乙二醇／丙二醇溶液，TAB 計畫書未說明超音波流量計及平衡閥壓差換算之密度與黏度修正方式，請補充說明。</td></tr>
<tr><td>缺少現場與設計值比對表格範本</td><td>送審表格未包含「設計值、初測值、調整後實測值、偏差百分比」欄位，請依規範格式修正。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Standard 111；NEBB《Procedural Standards for TAB》；AABC《National Standards for Total System Balance》；業主方送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>TAB 前的系統就緒流程</h3>
<ol class="flow">
<li><b>管路系統試壓、沖洗與清潔</b>水側管路完成試壓、沖洗、清網與水質處理；風管完成內部清潔（無塵室案場含封口與擦拭）。</li>
<li><b>保溫前查核測點與閥件</b>確認平衡閥延伸桿、測壓孔、溫度計套管均外露於保溫層之外且加裝保溫塞蓋。</li>
<li><b>設備單機試車完成</b>風機與水泵完成轉向檢查、對心、皮帶張力檢查與電流實測，VFD 參數設定就緒。</li>
<li><b>全開路徑確認</b>所有防火風門（FD）、防煙風門（SD）、電動風門、手動風門及平衡閥置於全開位置（控制閥強制 100% 開啟）。</li>
<li><b>發出 Pre-TAB 就緒通知</b>由 MEP 承包商完成 Pre-TAB 檢查表並會同監造確認，通知 TAB 團隊進場。</li>
</ol>
</section>

<section><h3>平衡閥與流量計安裝要點</h3>
<ul>
<li><b>安裝方向</b>：手動平衡閥、動態平衡閥與 PICV 本體箭頭必須與水流方向完全一致；測壓孔朝向操作人員易於接管讀錶之側（不可朝向牆面或樓板）。</li>
<li><b>濾網配套</b>：動態平衡閥與 PICV 內部孔道精密，上游必須裝設 Y 型過濾器並於沖洗後拆洗乾淨，避免卡死閥芯。</li>
<li><b>直管段與偏心</b>：孔板、平衡閥與流量計上下游須留足直管段，管徑縮放採用同心或偏心異徑管（水平管頂平接防積氣），不可在閥門正前方緊接彎頭或半開蝶閥。</li>
</ul>
</section>

<section><h3>風管測孔與檢修門施作規範</h3>
<ul>
<li><b>測孔開孔與封蓋</b>：皮託管 Traverse 測孔應開在預定直管段且間隔均勻，直徑符合皮託管尺寸並加裝原廠氣密橡膠塞或金屬滑蓋；無塵室／高潔淨區風管測孔須確保無漏風與微粒洩漏風險。</li>
<li><b>保溫層開孔</b>：有保溫之風管（如 MAU 送風管、冰水區域風管）須在測孔處製作可拆式保溫套塞，不可直接把鐵皮測孔包死或撕破鋁箔不修補。</li>
<li><b>防火／調節風門檢修門</b>：每個手動調節風門旁應設檢修門，風門軸心與葉片開度指示標記應清晰可見且能穩固鎖定。</li>
</ul>
<div class="call hold"><b>Hold Point：Pre-TAB 現場查驗</b>進入正式 TAB 量測前，監造／CxA 須現場確認：管路沖洗與 Y 型過濾器已清洗、系統空氣已排盡、所有風門與平衡閥處於設計全開位置、風機／泵浦轉向正確，未簽認前 TAB 數據不予採計。</div>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>Y 型過濾器未清洗即進行水側 TAB</td><td>壓降虛高、平衡閥讀值失真，清網後流量全跑掉須重測</td></tr>
<tr><td>風門或平衡閥被保溫層或輕鋼架天花板封死</td><td>現場找不到或轉不動風門，延誤 TAB 與交機進度</td></tr>
<tr><td>測孔開在彎頭正後方或未封蓋</td><td>流場嚴重紊亂導致讀值錯誤；未封蓋造成漏風與哨音</td></tr>
<tr><td>控制閥處於部分關閉或自動控制狀態下做 TAB</td><td>各末端開度隨室溫浮動，平衡比例毫無意義</td></tr>
<tr><td>風機／水泵三相接反逆轉</td><td>流量僅達設計約 40–60% 卻以為選型不足</td></tr>
</tbody></table></div>
<p class="src">出處：SMACNA《HVAC Systems Testing, Adjusting &amp; Balancing》；ASHRAE Standard 111；現場施工品質查驗實務。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>Pre-TAB 就緒檢查表</h3>
<ul class="chk">
<li>水側管路沖洗完成、Y 型過濾器清潔、膨脹水箱與定壓系統運轉正常、系統完全排氣</li>
<li>空調箱、FWU、CRAH、FFU 濾網已安裝（或依規格加裝模擬壓損片模擬潔淨／設計終期壓損）</li>
<li>風機、水泵轉向正確、電流未超載、VFD 手動模式可調頻、聯鎖保護正常</li>
<li>所有防火風門（FD）、電動風門與末端控制閥均鎖定在 100% 設計開啟位置</li>
<li>空間門窗、隔間、高架地板及機櫃盲板（資料中心）已就位，模擬真實氣流邊界條件</li>
</ul>
</section>

<section><h3>比例法（Proportional Method）現場步驟</h3>
<ol class="flow">
<li><b>總量初調與風機／泵浦設定</b>先測量總風量或總水量，若過高或過低先微調 VFD 至接近設計總量 100–110%，避免某支管壓差過大或過小。</li>
<li><b>逐一量測並換算比例</b>量測同一分支內所有末端實測流量 $Q_{meas}$，計算比例 $R = Q_{meas} / Q_{design}$。</li>
<li><b>鎖定最不利支管（Index Terminal）</b>找出比例 $R$ 最低的支管，確認其平衡閥／風門為 100% 全開（若未全開則打開重測）。</li>
<li><b>逐支管節流對齊比例</b>從比例最高（或最遠端）支管依序調整平衡閥／風門，使所有支管的 $R$ 值均收斂至與 Index Run 相同（誤差內）；調整後段會微幅影響前段，必要時複測微調一輪。</li>
<li><b>多層級幹線平衡</b>所有末端支管對齊後，再以相同比例法平衡各樓層／各區分支幹管對總幹管的比例。</li>
<li><b>總機最終調校（Final Fan/Pump Trim）</b>全部支管比例一致後，調整總風機／泵浦 VFD 頻率（依相似定律 $N_{new} = N_0 \times Q_{design}/Q_{after\_bal}$），使全數末端同步達到 100% 設計值。</li>
</ol>
</section>

<section><h3>風量／水量量測方法與誤差容許</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>量測項目</th><th>常用儀器與方法</th><th>常見誤差要求 <span class="tag">依案場</span></th></tr></thead>
<tbody>
<tr><td>主／支風管風量</td><td>皮託管 + 微壓差計（Traverse 等面積網格）</td><td>±5% 至 ±10%（總量通常要求較嚴）</td></tr>
<tr><td>末端風口風量</td><td>風罩（Flow Hood / Balometer）或旋轉葉片風速計</td><td>±10%（無塵室層流風速依 ISO 14644-3 另有均勻度要求）</td></tr>
<tr><td>水側支管與設備流量</td><td>平衡閥壓差計讀值換算（或文氏管／孔板）</td><td>±5% 至 ±10%（冰水機／CDU 主設備通常要求 ±5%）</td></tr>
<tr><td>設備電氣與壓差</td><td>勾表／功率計量測電壓電流；壓差計量測過濾網／盤管壓降</td><td>運轉電流不得超過馬達銘牌 FLA</td></tr>
</tbody></table></div>
<div class="call warn"><b>模擬濾網壓損不可忘</b>新安裝的初效／中效／HEPA 濾網壓損極低（潔淨狀態），若直接把風機調到 100% 風量後就結束，日後濾網積塵風量會不足；或若依設計終期壓損選型，新濾網狀態下風機可能過載，須依規範決定以潔淨狀態或加裝節流板模擬中期壓損測試。</div>
</section>

<section><h3>TAB 驗收與標記（Memory Stop / 鎖定）</h3>
<ul class="chk">
<li>業主／CxA 現場抽測見證（常見抽測比例 10–25% 末端與 100% 主要設備 <span class="tag">依案場</span>）</li>
<li>所有手動風門轉軸以油漆筆劃線標記（Match Mark）並鎖緊固定螺帽</li>
<li>所有手動平衡閥設定記憶止擋器（Memory Stop）並掛上編號吊牌（標示閥號、設計流量、實測流量、壓差與設定開度）</li>
<li>確認調校後風機／泵浦運轉頻率、電流、振動無異常，且系統總壓降合理（無全系統閥門皆被過度節流之現象）</li>
</ul>
</section>

<section><h3>TAB 報告應包含內容與退件條件</h3>
<ul>
<li><b>必備報告內容</b>：報告摘要與偏差清單（Deficiency List）、儀器校正證書影本、設備名牌與實測電流電壓紀錄（風機／泵浦／冰水機／CDU）、風管 Traverse 原始數據與計算表、各末端風口／水側分支平衡前後對照表、標記完成之系統圖。</li>
<li><b>退件條件</b>：出現多個支管「實測值與設計值 100.0% 完全一致」（疑似造假未實測）、缺少原始 Traverse 逐點風速、主總管流量與各支管總和誤差過大（漏風或量測錯誤）、未註明液冷流體修正係數。</li>
</ul>
<p class="src">出處：ASHRAE Standard 111；NEBB《Procedural Standards for TAB》；ASHRAE Guideline 1.1；業主方試車驗收實務。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>把 TAB 報告當作維運基準線（Baseline）</h3>
<p>竣工移交的 TAB 報告不是鎖進檔案櫃的紙本，而是機電系統在「健康、設計開度、設計流量」下的<b>指紋基準線</b>。日後任何空間溫度異常、泵浦電流飆升或冰水機低 ΔT 發生時，第一動作就是把當下量測值與 TAB 基準比對。</p>
<dl class="spec">
<dt>關鍵基準參數</dt><dd>各泵浦／風機操作頻率（Hz）、運轉電流（A）、進出口壓差（kPa）、主幹管流量、各區壓差</dd>
<dt>系統漂移警訊</dt><dd>同頻率下泵浦揚程上升且流量下降（濾網堵塞或閥門被誤關）；風機電流下降且風量不足（皮帶打滑或濾網滿載）</dd>
</dl>
</section>

<section><h3>何時需要重新 TAB（Re-balancing）</h3>
<ul>
<li>機房內 IT 機櫃大規模增減或冷熱通道佈局變更，導致局部熱負載劇變。</li>
<li>無塵室製程機台移入／移出、排氣量（Exhaust）增減，破壞原有壓差梯度。</li>
<li>更換不同型號或葉輪直徑之水泵／風機，或管路進行局部改管、增設分支。</li>
<li>空調箱／FWU 更改濾網等級（壓損特性改變）或系統長期失衡且調整控制參數無效時。</li>
</ul>
</section>

<section><h3>定期巡檢與平衡閥檢查</h3>
<ul>
<li>確認手動風門 Match Mark 標記線是否移位、固定螺帽是否鬆動（常見施工或維修人員誤調）。</li>
<li>定期確認手動平衡閥 Memory Stop 未被破壞；若有拆修閥件或清過濾器，復原時須回到原設定開度。</li>
<li>檢查各處固定式風量站（AFMS）與超音波／電磁流量計零點漂移與積垢狀況，與 BMS 趨勢對照。</li>
</ul>
</section>

<section><h3>常見失衡故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>某區冷量不足，其餘區過冷</b></td><td>平衡閥開度被誤調、近端分支搶水、遠端濾網阻塞</td><td>對照 TAB 報告檢查閥門開度標記、量測該支管壓差與濾網前後壓降</td></tr>
<tr><td><b>泵浦達 60 Hz 仍總流量不足</b></td><td>Y 型過濾器阻塞、系統積氣氣鎖、泵浦轉向或葉輪問題</td><td>過濾器壓差、高點排氣閥排氣、對照泵浦 H-Q 曲線與運轉電流</td></tr>
<tr><td><b>風口產生明顯哨音或風聲過大</b></td><td>末端風門過度節流（代表系統總靜壓設定過高）</td><td>確認是否能調降總風機轉速並放大各支管風門（重做比例平衡）</td></tr>
<tr><td><b>無塵室無法維持正壓梯度</b></td><td>排氣風量增加、門封條／建築氣密破損、MAU 外氣濾網堵塞</td><td>比對 MAU 實測風量與排氣總風量差值是否仍符合 TAB 正壓餘風量</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」、「Testing, Adjusting, and Balancing」；ASHRAE/ACCA Standard 180。</p>
</section>`
});
