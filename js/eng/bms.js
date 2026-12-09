/* BMS / DDC 控制系統：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('bms',{

/* ============================== 設計選型 ============================== */
design:`
<div class="keys">
  <div><b>關鍵迴路獨立執行</b>冰機群控、CDU 與壓差由區域 PLC / 獨立 DDC 執行，BMS 斷線冷卻不中斷。</div>
  <div><b>安全連鎖走硬接點</b>急停、火警、氣體洩漏與流量開關保護必須硬接點直連，不可只靠通訊。</div>
  <div><b>各盤分算 IO 備用率</b>每面控制盤 AI / AO / DI / DO 各別預留 15–20% 以上備用空間。</div>
</div>

<div class="nums">
  <div class="num"><b>15–20 %</b><span>IO 點位備用率</span><small>各盤 AI / AO / DI / DO 分別保留（經驗值）</small></div>
  <div class="num"><b>10–60 s</b><span>Trend Log 取樣週期</span><small>關鍵設備點位或 COV 變化量觸發（經驗值）</small></div>
  <div class="num"><b>15–30 min</b><span>壓縮機最小運轉時間</span><small>防止短週期啟停損壞設備（依型錄）</small></div>
</div>

<section><h3>BMS 架構與三層網路定位</h3>
<p class="gist">明確劃分管理層、控制層與現場層的通訊邊界與故障隔離，確保單一網路斷線不致全廠失控。</p>
${HV.fig.layers([
  {t:'管理層 (Management Level)', sub:'BMS 伺服器 · 圖控工作站 · 歷史資料庫 (BACnet/IP · OPC UA)'},
  {t:'控制層 (Automation Level)', sub:'區域 PLC / 獨立 DDC · PID 運算 · 序控 · Standalone 獨立運轉'},
  {t:'現場層 (Field Level)', sub:'感測器 (4–20 mA / PT1000) · 致動器 (0–10 V / VFD / 乾接點)'}
],{label:'BMS 自動控制三層網路架構'})}
<div class="call memo"><b>控制權下放原則</b>「監視與最佳化在 BMS，安全連鎖與本地閉迴路在區域 PLC/DDC」——BMS 重開機也不能影響冰機與 CDU 運轉。</div>
<details class="more"><summary>展開：三層網路功能明細與關鍵系統獨立盤建議</summary>
<dl class="spec">
<dt>管理層（Management Level）</dt><dd>BMS 伺服器、圖控工作站、歷史資料庫與警報推播，通常透過乙太網路（BACnet/IP 或 OPC UA）與控制層溝通</dd>
<dt>控制層（Automation Level）</dt><dd>DDC（直接數位控制器）或 PLC（可程式邏輯控制器），負責執行 PID 運算、序控與本地端獨立運轉（Standalone）</dd>
<dt>現場層（Field Level）</dt><dd>感測器（4–20 mA、PT1000 等）與致動器（0–10 V 比例閥、VFD、流量開關乾接點）</dd>
</dl>
<div class="call tip"><b>關鍵系統宜採 PLC 或獨立 DDC 盤</b>資料中心冰水主機群控、CDU 與無塵室壓差控制等關鍵迴路，建議由區域 PLC 或專用 DDC 獨立執行邏輯，BMS 僅負責監視、趨勢記錄與設定值最佳化，確保 BMS 伺服器重開或網路斷線時冷卻不中斷。</div>
</details>
</section>

<section><h3>IO 點表分類與備用率規劃</h3>
<p class="gist">點表須區分硬接點與通訊點（HLI），並於每面控制盤 AI / AO / DI / DO 分別保留 15–20% 備用率。</p>
${HV.fig.compare(
  {ok:true, title:'硬接點（Hardwired）必走項目', lines:['緊急停止 (EPO / E-stop)','火警與冷媒 / 氣體洩漏連鎖','流量開關保護與關鍵設備啟停','關鍵設備綜合故障跳脫訊號']},
  {ok:null, title:'通訊點（HLI / Software）適用', lines:['歷史趨勢記錄與運轉時數讀取','設定值遠端寫入與最佳化調校','多項次要警示與設備詳細狀態','須定義斷線時之 Fail-safe 預設值']},
  {label:'硬接點與通訊點（HLI）分工對照'}
)}
<details class="more"><summary>展開：AI/AO/DI/DO 訊號型式表與備用點率計算要點</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>點位類型</th><th>常見訊號型式</th><th>典型應用</th></tr></thead>
<tbody>
<tr><td><b>AI（類比輸入）</b></td><td>4–20 mA、0–10 V、PT100 / PT1000</td><td>供回水溫度、管路壓差、流量計、冰機電流百分比、環境溫濕度</td></tr>
<tr><td><b>AO（類比輸出）</b></td><td>4–20 mA、0–10 V</td><td>冰水比例閥開度、冷卻水塔/泵浦 VFD 頻率命令、風門開度</td></tr>
<tr><td><b>DI（數位輸入）</b></td><td>無電壓乾接點（Dry Contact）</td><td>泵浦運轉狀態、故障跳脫警報、過濾器壓差開關、水流開關、手動/自動狀態</td></tr>
<tr><td><b>DO（數位輸出）</b></td><td>繼電器輸出（Relay）</td><td>設備啟停命令、二通切斷閥啟閉、警報燈/蜂鳴器連動</td></tr>
</tbody></table></div>
<ul>
<li><b>硬接點不可省</b>：緊急停止（EPO/E-stop）、火警與冷媒/氣體洩漏連鎖、流量開關保護、關鍵設備啟停與總故障，必須走硬接點直連控制盤。</li>
<li><b>備用點率</b>：每面 DDC 控制盤之 AI / AO / DI / DO 應各別預留 15–20% 以上備用空間（含端子台與控制器 IO 通道）<span class="tag">經驗值</span> <span class="tag">依案場</span>，計算時各類點數分別乘上備用率並無條件進位。</li>
</ul>
</details>
</section>

<section><h3>核心控制迴路與 PID 調校原則</h3>
<p class="gist">溫度與板熱迴路採 PI 搭配 Anti-windup 防飽和；壓差與風扇控制須設死區或前饋抑制震盪。</p>
<details class="more"><summary>展開：四大控制對象模式與整定重點表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>控制對象</th><th>建議控制模式</th><th>設計與整定重點</th></tr></thead>
<tbody>
<tr><td><b>冰水閥 / 板熱溫度控制</b></td><td>PI 控制</td><td>熱交換具熱惰性且感測器可能有雜訊，少用 D 項；需設 Anti-windup 防積分飽和</td></tr>
<tr><td><b>冰水泵 / 風牆壓差控制</b></td><td>PI 或 PID（微 D）</td><td>壓差變化快，Kp 過大易造成水錘或閥門震盪；需設定合理採樣週期與死區</td></tr>
<tr><td><b>冷卻水塔風扇 / 備援切換</b></td><td>階段式 / 遲滯（Deadband）</td><td>避免水溫在臨界點上下微幅波動時風扇頻繁啟停</td></tr>
<tr><td><b>潔淨室正壓 / 排氣補償</b></td><td>前饋（Feedforward）+ PI</td><td>排氣 VAV 變動時先由風量差前饋補償 MAU，再由壓差 PI 微調</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>冷源群控與設備連鎖邏輯</h3>
<p class="gist">嚴守「先建流量後開主機、先停主機延時停泵」，並定義防短週期與通訊斷線 Fail-safe。</p>
${HV.fig.flow([
  {t:'冷卻水塔', sub:'先啟動並確認風門'},
  {t:'冷卻水泵', sub:'建立冷凝器側水流'},
  {t:'冰水泵', sub:'建立蒸發器側水流'},
  {t:'確認流量開關', sub:'雙側硬接點確認', hold:true},
  {t:'冰水機啟動', sub:'緩載投入 · 停機反之'}
],{label:'冷源系統標準啟動連鎖順序'})}
<details class="more"><summary>展開：開停機順序、防短週期啟停與 Fail-safe 規定</summary>
<ul>
<li><b>開停機順序</b>：先建流量後開主機（冷卻水塔 → 冷卻水泵 → 冰水泵 → 確認流量開關 → 主機緩載啟動）；停機反之，主機停機後水泵延時數分鐘再停以帶走殘熱。</li>
<li><b>防短週期啟停</b>：壓縮機與大型馬達需定義「最小運轉時間」（如 15–30 分鐘）及「兩次啟動最小間隔」（依原廠型錄），搭配加卸載遲滯區間。</li>
<li><b>斷電復電與 Fail-safe</b>：明確定義控制盤失電或通訊中斷時，冰水閥、旁通閥與風門的故障安全位置（Fail-open / Fail-close / Fail-in-place）。</li>
</ul>
</details>
</section>

<section><h3>常見設計錯誤</h3>
<p class="gist">設計雷區包含安全連鎖走通訊、未分盤預留備用點、漏定義 Fail-safe 及趨勢取樣過長。</p>
<div class="trap">
  <div><b>錯誤</b>將急停、冷媒洩漏排風或水流開關保護僅透過 BACnet/Modbus 通訊執行。</div>
  <div><b>後果</b>網路延遲、交換器當機或斷線時保護失效，造成設備損壞或安全事故。</div>
  <div><b>正確</b>安全保護、急停與流量連鎖一律走硬接點直連區域控制盤。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>Trend Log 取樣週期設為 15 分鐘，且未定義通訊斷線 Fail-safe 預設位置。</div>
  <div><b>後果</b>跳機瞬間水溫壓力變化抓不到原因，斷線時閥門誤關恐致泵浦憋壓。</div>
  <div><b>正確</b>關鍵點位設 10–60 秒或 COV 記錄，並在 SOO 逐一列表定義 Fail-safe 位置。</div>
</div>
<details class="more"><summary>展開：四大常見設計錯誤與正確做法對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>安全連鎖僅透過 BACnet/Modbus 通訊</td><td>網路延遲或斷線時保護失效，造成設備損壞或安全事故</td><td>安全保護、急停與流量連鎖一律走硬接點</td></tr>
<tr><td>IO 點表未分盤預留備用點</td><td>施工變更或試車增設感測器時控制器容量不足，被迫擴充機櫃</td><td>各控制盤 AI/AO/DI/DO 分別保留規定備用率（如 20%）</td></tr>
<tr><td>未定義通訊斷線與停電 Fail-safe 狀態</td><td>斷線時閥門全關導致泵浦憋壓或設備斷流跳機</td><td>在控制說明書（SOO）逐一列表定義常開/常閉與斷線預設值</td></tr>
<tr><td>Trend Log 取樣週期過長（如 15 分鐘）</td><td>設備跳機瞬間水溫與壓力變化抓不到，無法排查原因</td><td>關鍵設備點位設 10–60 秒或變化量觸發（COV）記錄</td></tr>
</tbody></table></div>
</details>
</section>


<div class="recall"><p>為什麼冰機群控、CDU 與無塵室壓差等關鍵迴路建議由區域 PLC 或獨立 DDC 執行，而非由 BMS 伺服器直接運算？</p><div>為了確保管理層 BMS 伺服器重開機或乙太網路斷線時，控制層仍能 Standalone 獨立運轉，維持冷卻與壓差不中斷。</div></div>
<div class="recall"><p>計算 DDC 控制盤 IO 備用點率（如 20%）時，正確的統計方式是什麼？</p><div>必須針對「每一面控制盤」的 AI、AO、DI、DO 四種類型「分別」乘上備用率並無條件進位，不可把全廠點數混在一起平均計算。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>BMS 分管理、控制、現場三層，關鍵冷源與壓差迴路須由 PLC/DDC 獨立執行。</li>
<li>EPO、火警、氣體洩漏與水流開關等安全連鎖必須採硬接點直連，不可只走通訊。</li>
<li>每面控制盤 AI / AO / DI / DO 須各別預留 15–20% 以上備用通道與端子台空間。</li>
<li>冷源群控嚴守「先建流量後開主機、先停主機延時停泵」，並設防短週期啟停。</li>
<li>SOO 須逐項定義斷線與失電 Fail-safe 位置，關鍵點位 Trend Log 設 10–60 秒或 COV。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 13（Specifying Building Automation Systems）</p>
<p class="src">ASHRAE Guideline 36（High-Performance Sequences of Operation for HVAC Systems）</p>
<p class="src">ASHRAE Standard 135（BACnet）。備用率與延遲時間為經驗值，依案場規範。</p>`,

/* ============================== 送審審查 ============================== */
review:`
<div class="keys">
  <div><b>關鍵保護必硬接點</b>急停、冷媒洩漏與流量開關須為硬接點。</div>
  <div><b>逐盤實算 IO 備用率</b>AI / AO / DI / DO 各類皆須達備用率（如 ≥ 20%）。</div>
  <div><b>SOO 必含斷線復電</b>須寫明 4–20 mA 斷線、通訊中斷 Fail-safe 與復電序控。</div>
</div>

<div class="nums">
  <div class="num"><b>&lt; 3.5 mA</b><span>4–20 mA 斷線判斷</span><small>低於此值觸發感測器斷線保護（常見規格）</small></div>
  <div class="num"><b>±0.15 °C</b><span>冰水溫度感測精度</span><small>送審型錄須核對量程與校正方式（常見規格）</small></div>
</div>

<section><h3>送審文件清單</h3>
<p class="gist">BMS 送審須齊備系統架構、控制器硬體、IO 點表、SOO、通訊點對應表與感測器型錄。</p>
<ul class="chk">
<li>BMS 系統架構圖（標示管理層、控制層、現場層網路拓樸與通訊協定）</li>
<li>DDC / PLC 控制器與擴充模組型錄（含 CPU 處理能力、記憶體、通訊介面與電源需求）</li>
<li>完整 IO 點表（Point List），逐點區分硬接點（AI/AO/DI/DO）與通訊點（HLI），並計算各盤備用率</li>
<li>控制說明書（Sequence of Operation, SOO），含各設備啟停順序、PID 目標、警報設定與 Fail-safe 狀態</li>
<li>通訊點位對應表（BACnet PICs / Object List 或 Modbus Register Map）</li>
<li>現場感測器與致動器型錄（量測範圍、輸出訊號、精度、防護等級 IP 等級與校正報告範本）</li>
<li>控制盤電源配置與 UPS 備援計算 <small>電氣部分請相關專業另行審查</small></li>
</ul>
<details class="more"><summary>展開：送審文件核心審查邊界與 PICs 核對要點</summary>
<dl class="spec">
<dt>BACnet PICs 核對</dt><dd>確認第三方設備支援之 BIBBs（BACnet Interoperability Building Blocks）與物件清單可被 BMS 伺服器正常讀取與寫入。</dd>
<dt>電氣審查邊界</dt><dd>控制盤進線電源、斷路器規格與 UPS 備援時間計算資料齊全後，標註「電氣部分請相關專業另行審查」。</dd>
</dl>
</details>
</section>

<section><h3>IO 點表與控制邏輯核對</h3>
<p class="gist">依序核對硬接點保護、各盤備用率、SOO 全模式、防短週期遲滯與斷線異常保護。</p>
${HV.fig.flow([
  {t:'硬接點保護', sub:'急停·洩漏·水流·消防'},
  {t:'備用率 ≥ 20%', sub:'各盤 AI/AO/DI/DO 分算'},
  {t:'SOO 全模式', sub:'N+1·故障·復電·換季'},
  {t:'遲滯與延遲', sub:'防加卸機頻繁啟停'},
  {t:'斷線與警報', sub:'< 3.5 mA 保護與分級', hold:true}
],{label:'BMS 點表與 SOO 五步核對流程'})}
<ul class="chk">
<li>關鍵保護連鎖（急停、冷媒洩漏排風、冰水/冷卻水流量開關、消防連動）皆為硬接點設計</li>
<li>各控制盤 AI / AO / DI / DO 實際備用率均不低於規範要求（例：≥ 20%）</li>
<li>SOO 已涵蓋正常運轉、N+1 備援切換、單機故障替代、斷電復電與季節切換模式</li>
<li>加卸機條件具備遲滯（Deadband）與時間延遲設定，避免頻繁啟停</li>
<li>通訊中斷與感測器斷線（如 4–20 mA 低於 3.5 mA）之異常判斷與預設保護動作明確</li>
<li>圖控介面（HMI）與警報分級規劃符合業主維運需求（區分緊急跳機警報與一般保養提示）</li>
</ul>
<details class="more"><summary>展開：警報分級與感測器斷線保護設計要點</summary>
<dl class="spec">
<dt>感測器斷線保護</dt><dd>4–20 mA 訊號低於 3.5 mA（或高於 21 mA）時，控制器須判定為斷線或短路故障並觸發警報，同時將關聯比例閥切換至安全開度而非維持錯誤 PID 輸出。</dd>
</dl>
</details>
</section>

<section><h3>圖面與界面檢查</h3>
<p class="gist">核對感測器直管段與插深、控制盤防滴水位置、第三方通訊相容性及跨專業連鎖邊界。</p>
<ul class="chk">
<li>現場感測器安裝位置正確（溫度計插深足夠、流量計與壓差測點符合直管段要求）</li>
<li>控制盤安裝位置遠離水管正下方或設防滴水保護，維修門開門空間足夠</li>
<li>冰機、CDU、VFD 等第三方設備之通訊協定與 BMS 相容（避免出現未經協議轉換之孤島設備）</li>
<li>與火警、氣體偵測及電力監控系統（EPMS）的連鎖邊界清楚 <small>相關界面請消防、弱電及電氣專業另行審查</small></li>
</ul>
<details class="more"><summary>展開：跨專業連鎖邊界審查說明</summary>
<dl class="spec">
<dt>跨專業介面</dt><dd>火警連動排煙與空調停機屬消防介面、氣體偵測與門禁屬弱電介面、EPMS 電力數據屬電氣介面，審查時須核對乾接點或通訊邊界並標註請相關專業另行審查。</dd>
</dl>
</details>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<p class="gist">退件高頻缺漏包含保護點走通訊、部分盤別備用率不足、缺 Fail-safe 與漏標感測器精度。</p>
${HV.fig.compare(
  {ok:false, title:'退件高頻缺漏', lines:['點表未區分硬接點/通訊或保護走通訊','部分控制盤 AO/DI 備用率低於 20%','SOO 缺通訊斷線 Fail-safe 與復電順序','未標冰水溫度感測器精度與校正方式']},
  {ok:true, title:'業主端審查意見重點', lines:['要求明確區分並改為硬接點接入控制盤','要求擴充模組或重分配達 20% 備用率','要求補充斷線預設位置與復電序控','要求補附感測器型錄並註明電源電氣另審']},
  {label:'BMS 送審常見缺漏與業主意見對應'}
)}

<div class="trap">
  <div><b>錯誤</b>審查點表只看「全廠總備用點率達 20%」，未逐盤逐類（AI/AO/DI/DO）檢核。</div>
  <div><b>後果</b>某面機房控制盤 AO 只剩 8% 備用率，施工變更增設閥門時無點位可接被迫加櫃。</div>
  <div><b>正確</b>要求點表列出每一面盤的 AI / AO / DI / DO 各自備用率，任一類不足即退件擴充。</div>
</div>
<details class="more"><summary>展開：四大常見缺漏與業主口吻審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>未區分硬接點與通訊點，或保護走通訊</td><td>請貴公司於 IO 點表中明確標示硬接點與通訊點；關鍵安全連鎖（含流量開關與急停）須採硬接點接入控制盤，不得僅依賴通訊訊號。</td></tr>
<tr><td>部分控制盤備用 IO 點數不足</td><td>經核對部分控制盤之 AO 備用點率僅 8%，未達規範 20% 要求，請擴充模組或調整點位分配後重送。</td></tr>
<tr><td>SOO 缺乏斷線與復電邏輯</td><td>控制說明書未見通訊中斷時之 Fail-safe 預設位置及斷電復電後之序控重啟順序，請補充說明。</td></tr>
<tr><td>感測器精度與量程未標示</td><td>未見冰水供回水溫度感測器之量測精度（如 ±0.15 °C）與校正方式說明，請補附原廠型錄；控制盤電源與 UPS 容量請電氣專業另行審查。</td></tr>
</tbody></table></div>
</details>
</section>


<div class="recall"><p>審查 BMS IO 點表時，為什麼必須要求清楚區分「硬接點」與「通訊點（HLI）」？</p><div>因為急停、冷媒洩漏排風、水流開關與消防連動等安全保護必須走硬接點直連控制盤，不能依賴可能延遲或斷線的通訊訊號。</div></div>
<div class="recall"><p>4–20 mA 類比訊號在控制邏輯中通常以多少電流作為「感測器斷線」的判斷基準？</p><div>低於 3.5 mA（超出正常 4–20 mA 下限範圍），觸發斷線警報並依預設安全機制處置，避免控制器誤判低值而暴衝輸出。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>送審須齊備網路架構圖、控制器型錄、逐盤 IO 點表、SOO、BACnet PICs 與感測器型錄。</li>
<li>急停、火警、氣體洩漏與水流開關等關鍵保護連鎖必須確認為硬接點設計。</li>
<li>逐盤核對 AI / AO / DI / DO 實際備用率（如 ≥ 20%），不足者要求擴充模組。</li>
<li>SOO 須涵蓋 N+1 切換、斷電復電順序、4–20 mA 斷線（&lt; 3.5 mA）與通訊 Fail-safe。</li>
<li>控制盤電源、UPS 容量及與火警/EPMS 連鎖界面，審查意見標註請相關專業另行審查。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 13；ASHRAE Standard 135（BACnet PICs）；業主方機電送審審查實務。</p>`,

/* ============================== 施工安裝 ============================== */
build:`
<div class="keys">
  <div><b>強弱電分離單端接地</b>訊號線不可與動力線共管，遮蔽層僅於控制盤側一點接地防接地迴路。</div>
  <div><b>RS-485 必走菊花鏈</b>BACnet MS/TP 與 Modbus RTU 嚴禁星狀分接，兩端須加裝 120 Ω 終端電阻。</div>
  <div><b>電動閥執行器朝上</b>執行器切勿倒裝（馬達朝下），以免管路微漏沿閥桿滲水燒毀電路板。</div>
</div>

<div class="nums">
  <div class="num"><b>120 Ω</b><span>RS-485 終端電阻</span><small>匯流排兩端依手冊加裝防反射（常見規格）</small></div>
  <div class="num"><b>1/2–2/3</b><span>溫度套管插入深度</span><small>插至管徑中心並塗導熱膏（經驗值）</small></div>
</div>

<section><h3>施工與配線順序</h3>
<p class="gist">從控制盤定位、套管儀表安裝、強弱電分槽佈線、單端接地結線到絕緣導通與上電核對。</p>
${HV.fig.flow([
  {t:'控制盤定位', sub:'防塵防潮與開門空間'},
  {t:'現場儀表安裝', sub:'套管·流量計·電動閥'},
  {t:'管槽與佈線', sub:'強弱電分離·兩端掛牌'},
  {t:'盤內結線', sub:'遮蔽層僅盤端接地'},
  {t:'導通絕緣測試', sub:'上電前查線對地短路', hold:true},
  {t:'送電 P2P 核對', sub:'確認 UPS 後逐點測試'}
],{label:'BMS 施工與配線六階段流程'})}
<details class="more"><summary>展開：六階段施工與配線明細</summary>
<ol class="flow">
<li><b>控制盤定位</b>依核可平面圖固定控制盤與端子箱，確認防塵防潮保護</li>
<li><b>現場儀表安裝</b>安裝溫度套管（Thermowell）、壓差管、流量計與電動閥，配合管路試壓</li>
<li><b>管槽與佈線</b>強弱電分槽敷設（動力線與 4–20 mA / 通訊線分離），線纜兩端留餘裕並掛牌編號</li>
<li><b>盤內結線</b>依線號表壓接端子、施作遮蔽線單端接地，不跨越強電區域</li>
<li><b>迴路導通測試</b>上電前執行絕緣電阻與線對線導通/短路檢查</li>
<li><b>送電與點位核對</b>確認電源電壓與 UPS 後上電，逐點進行 Point-to-Point 測試</li>
</ol>
</details>
</section>

<section><h3>訊號佈線與抗干擾要點</h3>
<p class="gist">強弱電分離、遮蔽層 DDC 側單端接地、RS-485 菊花鏈加 120 Ω 電阻及感測器正確插深。</p>
${HV.fig.compare(
  {ok:true, title:'正確：單端接地 + RS-485 菊花鏈', lines:['強弱電分槽敷設並採金屬隔板隔離','訊號遮蔽層僅於 DDC 控制盤側一點接地','RS-485 採菊花鏈串接，兩端裝 120 Ω 終端電阻']},
  {ok:false, title:'錯誤：兩端接地 + 星狀分接', lines:['訊號線與 VFD 動力線共管造成電磁干擾','遮蔽層兩端皆接地產生電位差接地迴路','RS-485 星狀分接且無終端電阻導致封包遺失']},
  {label:'BMS 訊號佈線與抗干擾施作對照'}
)}
<details class="more"><summary>展開：強弱電分離、單端接地、RS-485 拓樸與感測器安裝細節</summary>
<ul>
<li><b>強弱電分離</b>：類比訊號（4–20 mA / 0–10 V）與通訊線（RS-485 / Cat.6）不可與馬達動力線或 VFD 輸出線共管，平行敷設時應保持規範間距並採金屬隔板隔離。</li>
<li><b>遮蔽線單端接地</b>：訊號線遮蔽層（Shield）僅於<b>控制盤端（DDC 側）一點接地</b>，現場感測器端絕緣包覆不接地，避免形成接地迴路（Ground Loop）導致讀值漂移或跳動。</li>
<li><b>RS-485 拓樸規範</b>：BACnet MS/TP 或 Modbus RTU 必須採菊花鏈（Daisy-chain）串接，不可星狀分接；匯流排兩端須依設備手冊加裝終端電阻（通常 120 Ω）。</li>
<li><b>感測器安裝</b>：水管溫度套管應迎向水流或插至管徑中心 1/2–2/3 處並塗導熱膏；風管平均溫度感測器須呈 Z 字形跨越斷面佈設，避免只測到單點分層溫度。</li>
</ul>
</details>
</section>

<section><h3>現場查核點（Hold Point）</h3>
<p class="gist">上電與封板前須完成導通絕緣、永久線號標示、溫度套管防積水及閥體流向查核。</p>
<ul class="chk">
<li>控制盤進線端已標示電源來源（含是否接至 UPS）與斷路器編號</li>
<li>所有現場線纜兩端皆有永久性線號套管，與竣工配線圖一致</li>
<li>溫度套管內無積水且感測棒確實頂到底部</li>
<li>比例閥手動操作機構方向與閥體流向標示正確</li>
</ul>
<details class="more"><summary>展開：上電與覆蓋前 Hold Point 查核說明</summary>
<div class="call hold"><b>上電與覆蓋前查核</b>所有現場配線完成但尚未上電前，應完成導通、對地絕緣與線號核對；天花板或管道間封板前，須確認感測器接線盒可檢修且通訊線路由標示清楚。</div>
</details>
</section>

<section><h3>常見施工缺失</h3>
<p class="gist">常見施工缺失包含訊號線與 VFD 共管、遮蔽線雙端接地、RS-485 星狀接線及閥執行器倒裝。</p>
<div class="trap">
  <div><b>錯誤</b>將電動比例閥執行器倒裝（馬達與電路板朝下）。</div>
  <div><b>後果</b>冰水管路結露或閥桿填料微漏水沿軸滲入執行器，直接燒毀電路板。</div>
  <div><b>正確</b>依原廠安裝姿態將執行器朝上或水平側裝，並配合管路保溫與防滴水保護。</div>
</div>

<div class="trap">
  <div><b>錯誤</b>圖省事將訊號線遮蔽層在控制盤與現場感測器「兩端皆接地」，或 RS-485 採星狀分接。</div>
  <div><b>後果</b>兩端電位差形成接地迴路使 4–20 mA 讀值漂移；星狀接線造成訊號反射頻繁離線。</div>
  <div><b>正確</b>遮蔽層嚴格僅在 DDC 盤端單端接地，RS-485 依菊花鏈串接並於兩端加裝 120 Ω 電阻。</div>
</div>
<details class="more"><summary>展開：四大常見施工缺失與現場後果對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>現場後果</th></tr></thead>
<tbody>
<tr><td>訊號線與 VFD 動力線共管</td><td>電磁干擾導致溫度、壓差讀值劇烈跳動，PID 迴路無法穩定</td></tr>
<tr><td>遮蔽線兩端皆接地或未接地</td><td>產生雜訊電位差，4–20 mA 訊號出現固定偏差或隨機雜訊</td></tr>
<tr><td>RS-485 採星狀接線且未裝終端電阻</td><td>訊號反射造成通訊封包遺失、設備頻繁離線</td></tr>
<tr><td>電動閥執行器倒裝（馬達朝下）</td><td>管路結露或微漏水沿閥桿滲入執行器燒毀電路板</td></tr>
</tbody></table></div>
</details>
</section>


<div class="recall"><p>為什麼 4–20 mA 或通訊訊號線的遮蔽層（Shield）只能「單端接地」，不能兩端都接地？</p><div>若控制盤端與現場端同時接地，兩點之間的地電位差會在遮蔽層上產生電流（接地迴路 Ground Loop），反而感應雜訊導致讀值漂移或跳動。</div></div>
<div class="recall"><p>RS-485 總線（BACnet MS/TP 或 Modbus RTU）在佈線拓樸上有哪兩項鐵則？</p><div>一、必須採菊花鏈（Daisy-chain）串接，不可星狀分接；二、匯流排最遠兩端須加裝終端電阻（通常 120 Ω）以消除訊號反射。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>類比與通訊線嚴禁與動力線或 VFD 輸出線共管，平行敷設須分槽並採金屬隔板隔離。</li>
<li>訊號線遮蔽層僅於控制盤端（DDC 側）一點接地，現場端絕緣包覆防止接地迴路。</li>
<li>RS-485 須採菊花鏈串接並於匯流排兩端加裝 120 Ω 終端電阻，嚴禁星狀分接。</li>
<li>溫度套管插至管徑中心 1/2–2/3 處塗導熱膏；風管平均溫度計採 Z 字形跨斷面佈設。</li>
<li>上電前完成線號核對與導通絕緣測試（Hold Point），且電動閥執行器不可倒裝。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 13；各廠 DDC 安裝手冊通則；工業儀控佈線與抗干擾實務。</p>`,

/* ============================== 測試試車 ============================== */
test:`
<div class="keys">
  <div><b>P2P 必須 100% 通過</b>L3 逐點核對實體動作與 BMS 畫面，無接反或錯單位。</div>
  <div><b>安全連鎖先行測試</b>L4 調 PID 前先實測低流量、高壓與急停硬接點保護。</div>
  <div><b>實測斷線與復電切換</b>L4/L5 拔線驗證 Fail-safe，並模擬跳機備援切換與假負載。</div>
</div>

<div class="nums">
  <div class="num"><b>100 %</b><span>P2P 點對點通過率</span><small>全數 IO 與通訊點位完成簽認（ASHRAE Guideline 13）</small></div>
  <div class="num"><b>±0.5 K</b><span>穩態控溫容許範圍</span><small>L4 閉迴路調校常見基準（常見規格）</small></div>
</div>

<section><h3>測試階段總覽（L1–L5）</h3>
<p class="gist">從 L1 出廠盤內測試、L3 點對點 P2P 核對到 L4 SOO 功能測試與 L5 整合復電連鎖。</p>
${HV.fig.timeline([
  {t:'L1', d:'盤內接線與模擬'},
  {t:'L2', d:'型號 IP 與線號'},
  {t:'L3', d:'P2P 逐點核對'},
  {t:'L4', d:'FPT 邏輯與 PID'},
  {t:'L5', d:'IST 復電與假負載'}
],{label:'BMS 測試五階段 (L1–L5) 時間軸'})}
<details class="more"><summary>展開：L1–L5 測試內容與參與人員一覽表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>測試內容</th><th>參與人員</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試（FAT）</b></td><td>控制盤盤內接線、電源模組、模擬 IO 動作與基礎通訊測試</td><td>控制盤廠、監造 / CxA 抽驗</td></tr>
<tr><td><b>L2 到場檢驗</b></td><td>核對控制器型號、盤體尺寸、防護等級、線號與型錄一致</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機與點對點（P2P）</b></td><td>逐點核對現場感測器至 BMS 畫面的讀值、單位、警報與致動器方向</td><td>自控商、承包商、CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試（FPT）</b></td><td>驗證 SOO 全邏輯：PID 穩定度、加卸機序控、備援切換、斷線保護</td><td>自控商 + 設備商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試（IST）</b></td><td>模擬斷電復電、高負載假負載動態反應、跨專業火警/急停連鎖</td><td>全體團隊，業主見證</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>試車前條件與點對點檢查（L3）</h3>
<p class="gist">確認電源 UPS 與網路連通後，以標準表計校正 AI，並逐點實測 AO 開度與 DI/DO 動作。</p>
<ul class="chk">
<li>控制盤主電源與 UPS 已送電正常，通訊網路（乙太網/RS-485）測試連通</li>
<li>AI 點：以標準校正儀器（如校正溫度槽、微壓計）比對現場感測器與 BMS 讀值誤差在規格內</li>
<li>AO 點：下達 0%、25%、50%、75%、100% 指令，現場目視確認閥門或風門開度與回饋一致（無反接）</li>
<li>DI 點：現場人為觸發流量開關、壓差開關或跳脫接點，確認 BMS 顯示狀態與警報正確</li>
<li>DO 點：由 BMS 下達啟停指令，確認現場繼電器吸合與設備實際動作一致，並測試「手動/自動」切換優先權</li>
</ul>
<details class="more"><summary>展開：P2P 實體查驗重點與 HOA 優先權確認</summary>
<dl class="spec">
<dt>AO 0–100% 實體目視</dt><dd>不可只看 BMS 回授數值，必須派員在現場目視閥桿或風門葉片實際位置，確認正反向動作（Fail-open/close）與標示一致。</dd>
<dt>HOA 優先權</dt><dd>確認現場盤切至「Hand（手動）」或「Off」時，BMS 遠端 DO 命令無法強制啟動設備，確保現場維修安全。</dd>
</dl>
</details>
</section>

<section><h3>功能測試與 PID 整定步驟（L4）</h3>
<p class="gist">先驗證硬接點保護有效，再依序執行開迴路階躍、閉迴路 PID 調校、故障切換與斷線驗證。</p>
${HV.fig.flow([
  {t:'安全連鎖先行', sub:'測低流量·高壓·急停', hold:true},
  {t:'開迴路階躍', sub:'觀測反應時間設初值'},
  {t:'閉迴路調校', sub:'Step Change 無震盪'},
  {t:'序控故障切換', sub:'跳脫計時備援接手'},
  {t:'斷線與趨勢', sub:'拔線測 Fail-safe 與 Log'}
],{label:'L4 功能測試與 PID 整定五步驟流程'})}
<details class="more"><summary>展開：L4 五步驟測試與整定詳細操作說明</summary>
<ol class="flow">
<li><b>安全連鎖先行</b>測試前先驗證所有硬接點保護（低流量跳機、高壓、急停）確實有效</li>
<li><b>開迴路與階躍測試</b>手動固定輸出觀察系統反應時間與增益，初步設定 PID 參數</li>
<li><b>閉迴路調校</b>切入自動模式，調整設定值（Step Change），觀察超調量與收斂速度，確認無持續震盪</li>
<li><b>序控與故障切換</b>模擬運轉機組故障跳脫，計時確認備援機自動接手且系統溫度/壓差不超標</li>
<li><b>斷線與趨勢驗證</b>拔除通訊線測試 Fail-safe 動作，並檢查歷史趨勢（Trend Log）取樣正常</li>
</ol>
</details>
</section>

<section><h3>驗收標準與交付文件</h3>
<p class="gist">驗收須達 P2P 100% 通過、穩態 ±0.5 K 控溫與警報即時紀錄，並交付程式原始碼備份。</p>
<details class="more"><summary>展開：四項驗收標準與完整交付文件明細</summary>
<dl class="spec">
<dt>Point-to-Point 通過率</dt><dd>100% IO 點位與通訊點位完成測試並簽認，無接反、無單位錯誤</dd>
<dt>控制穩定度</dt><dd>穩定負載下溫度、壓差維持在設計容許範圍內（常見水溫 ±0.5 K、壓差依規範）<span class="tag">常見規格</span>，且閥門無持續大幅擺動</dd>
<dt>警報與反應時間</dt><dd>關鍵警報於規定秒數內顯示於工作站並記錄時間戳記</dd>
<dt>交付文件</dt><dd>點對點測試報告、L4 功能測試紀錄表、最終 PID 參數清單、As-built IO 點表與控制程式原始碼備份</dd>
</dl>
</details>
</section>


<div class="recall"><p>進行 L3 點對點（P2P）檢查時，為什麼 AO 控制閥不能只看 BMS 畫面的開度回授，還必須到現場目視閥桿？</p><div>因為若執行器正反作用接反或連桿脫落，BMS 回授訊號可能仍顯示正常，唯有現場目視閥桿實際行程才能確認無接反或卡滯。</div></div>
<div class="recall"><p>BMS 系統驗收時，除了測試報告與 As-built IO 點表外，還必須要求廠商交付哪一項關鍵備份？</p><div>最終的「PID 參數清單」與「控制程式原始碼（Source Code）備份」，確保日後控制器故障更換或邏輯變更時有完整程式可還原。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>L3 點對點（P2P）須達成 100% IO 與通訊點簽認，AI 用標準表計比對、AO 須現場目視開度。</li>
<li>L4 功能測試前必須先實測所有硬接點安全連鎖（低流量、高壓、急停）確實有效。</li>
<li>PID 整定先以開迴路觀察反應時間，再切閉迴路執行 Step Change 確認穩態（±0.5 K）無震盪。</li>
<li>必須實體拔除通訊線與模擬機組跳脫，驗證 Fail-safe 位置、備援切換時間與 Trend Log。</li>
<li>驗收交付文件須包含 P2P/L4 報告、PID 參數清單、As-built 點表與控制程式原始碼備份。</li>
</ol>
</section>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）；ASHRAE Guideline 1.1；ASHRAE Guideline 13。</p>`,

/* ============================== 維運故障 ============================== */
ops:`
<div class="keys">
  <div><b>每日盤點手動強制點</b>忘記切回自動的 Override 點位會失去保護與負載追蹤，導致能耗暴增。</div>
  <div><b>治理高頻重複警報</b>定期調整 Chattering Alarms 延遲與死區，避免無效警報淹沒關鍵跳機訊息。</div>
  <div><b>變更須走 MOC 與備份</b>任何 PID 或邏輯調整皆須記錄變更原因，並立即異地備份最新程式。</div>
</div>

<section><h3>日常監控與趨勢分析</h3>
<p class="gist">利用 Trend Log 提早抓出輸出飽和或微開震盪，並每日清除無效警報與遺留的手動強制點。</p>
${HV.fig.compare(
  {ok:null, title:'趨勢輸出飽和與微開診斷', lines:['閥長期 100% 仍不降溫 → 冷量不足或結垢','閥長期 5–10% 微開震盪 → 閥門選型過大','透過 Trend Log 提早發現而非等跳機']},
  {ok:null, title:'警報與手動強制（Override）治理', lines:['調整高頻重複警報延遲與死區防淹沒','每日交班盤點所有手動強制 Override 點位','確認強制原因與預計恢復自動之時間']},
  {label:'BMS 日常趨勢監控與維運治理兩大核心'}
)}
<div class="call memo"><b>維運防呆口訣</b>「每天清 Override、每週抓 Chattering、改程式必 MOC 兼備份。」</div>
<details class="more"><summary>展開：三大日常監控項目與長期 Override 風險警告</summary>
<ul>
<li><b>閥門 / VFD 輸出飽和檢查</b>：若某支冰水閥長期維持 100% 開度但溫度仍降不下來，代表冷量不足、過濾器阻塞或結垢；長期在 5–10% 微開震盪則代表閥門選型過大。</li>
<li><b>警報管理（Alarm Management）</b>：定期檢討「高頻重複警報（Chattering Alarms）」，調整延遲時間或死區，避免大量無效警報掩蓋真正的關鍵跳機訊息（Alarm Flooding）。</li>
<li><b>手動強制（Override）盤點</b>：每日交班檢查所有處於手動強制狀態的點位，確認原因與預計恢復自動的時間。</li>
</ul>
<div class="call warn"><b>長期 Override 的風險</b>試車或維修時將點位強制設為手動固定值（如固定開度或旁路警報），若忘記切回自動，系統將失去負載追蹤與保護功能，極易造成能耗暴增或設備損壞。</div>
</details>
</section>

<section><h3>定期保養與校驗週期</h3>
<p class="gist">依日、月、季、年巡檢警報與 Override 清單、盤內風扇濾網、手持表比對及年度正式校正備份。</p>
${HV.fig.timeline([
  {t:'每日', d:'警報與 Override'},
  {t:'每月', d:'輪替與盤內濾網'},
  {t:'每季', d:'手持表比對飄移'},
  {t:'每年', d:'校正與資料庫備份'}
],{label:'BMS 定期保養與校驗四級週期'})}
<details class="more"><summary>展開：定期保養週期明細表與 ISO 14644 校驗注意</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>保養與檢查項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>檢視未解除警報清單、Override 點位清單、伺服器磁碟空間與趨勢記錄狀態</td></tr>
<tr><td>每月</td><td>抽查關鍵設備主從輪替紀錄、檢查控制盤散熱風扇與濾網、比對通訊斷線統計</td></tr>
<tr><td>每季</td><td>使用手持標準表計比對關鍵溫濕度與壓差感測器讀值，檢查是否有零點飄移</td></tr>
<tr><td>每年</td><td>關鍵感測器（如潔淨室壓差、冰水供回水高精溫度計）正式校正；完整備份控制器程式與 BMS 資料庫</td></tr>
</tbody></table></div>
<p>以上週期為維運經驗值 <span class="tag">經驗值</span>，無塵室驗證相關感測器校正週期須符合 ISO 14644 或廠務品質規範。</p>
</details>
</section>

<section><h3>常見故障排查表</h3>
<p class="gist">設備不聽 BMS 命令先查現場 HOA 開關與硬接點連鎖；AI 顯示極端值先在盤內端子量測 mA。</p>
<div class="trap">
  <div><b>錯誤</b>BMS 下達啟動命令設備卻無反應，直接修改 DDC 程式或強迫輸出。</div>
  <div><b>後果</b>未發現現場盤面被切在「本地/手動」或急停安全連鎖跳脫，強迫動作危及人員設備。</div>
  <div><b>正確</b>先確認現場盤面 Hand-Off-Auto（HOA）開關位置，再逐一檢查硬接點安全連鎖。</div>
</div>
<details class="more"><summary>展開：四大常見故障現象、可能原因與先檢查項目表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>控制迴路持續震盪（Hunting）</b></td><td>Kp 過大、Ti 過短、控制閥選型過大（閥權度差）、閥桿卡滯</td><td>檢視趨勢圖中 PV 與 OP 波形；嘗試調降 Kp 或暫切手動觀察 PV 是否平穩</td></tr>
<tr><td><b>AI 讀值顯示極大/極小值（如 -999）</b></td><td>感測器斷線、接線鬆脫、24V 電源跳脫、模組通道損壞</td><td>盤內端子台量測 mA 電流或電阻值，確認是現場感測器問題還是 DDC 模組故障</td></tr>
<tr><td><b>BMS 下達命令但設備無反應</b></td><td>現場控制盤切在「本地/手動（Hand）」、急停或安全連鎖跳脫、DO 繼電器燒毀</td><td>先確認現場盤面 Hand-Off-Auto（HOA）開關位置，再查硬接點連鎖狀態</td></tr>
<tr><td><b>特定區域通訊集體離線</b></td><td>DDC 當機、網路交換器斷電、RS-485 某節點短路或終端電阻脫落</td><td>檢查控制器電源與通訊指示燈（TX/RX），分段隔離 RS-485 總線測試</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>系統變更與備份管理</h3>
<p class="gist">所有參數與邏輯修改皆須執行變更管理（MOC）紀錄，並於修改後立即執行異地備份。</p>
<details class="more"><summary>展開：變更管理（MOC）與異地備份規範</summary>
<ul>
<li><b>變更管理（MOC）</b>：任何 PID 參數大幅修改、序控邏輯調整或警報門檻變更，皆應填寫變更紀錄並註明修改前/後數值與原因。</li>
<li><b>異地備份</b>：每次修改控制程式或圖控畫面後，應立即備份最新程式檔案至離線或異地儲存空間，避免控制器故障更換時無程式可灌入。</li>
</ul>
</details>
</section>


<div class="recall"><p>為什麼維運交班時必須每日盤點 BMS 上的「手動強制（Override）」點位？</p><div>因為維修時設定的強制開度或旁路警報若忘記切回自動，會使該迴路失去負載追蹤與安全保護，造成能耗暴增或設備損壞。</div></div>
<div class="recall"><p>當某支溫度 AI 點位在 BMS 畫面上突然顯示極大或極小值（如 -999）時，第一步應如何快速區分是現場感測器還是 DDC 模組故障？</p><div>直接於控制盤內端子台以三用電錶量測 4–20 mA 電流或電阻值；若量測正常則屬 DDC 模組或設定問題，若開路或無電流則屬現場感測器或配線故障。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
<li>每日透過 Trend Log 檢查閥門飽和（100%）或微開震盪（5–10%），提早抓出異常。</li>
<li>每日交班盤點所有手動強制（Override）點位，並定期治理高頻重複警報（Chattering）。</li>
<li>每季以手持標準表計比對讀值防飄移，每年正式校正關鍵感測器並完整備份資料庫。</li>
<li>設備不聽 BMS 命令先查現場 HOA 開關與硬接點連鎖；AI 異常先在端子台量測 mA/電阻。</li>
<li>任何 PID 或邏輯調整皆須走變更管理（MOC）紀錄，修改後立即異地備份程式。</li>
</ol>
</section>
<p class="src">出處：ASHRAE/ACCA Standard 180</p>
<p class="src">ASHRAE Handbook—HVAC Applications「Supervisory Control Strategies and Optimization」；ISA-18.2 警報管理原則。</p>`
});
