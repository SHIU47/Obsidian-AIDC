/* BMS / DDC 控制系統：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('bms',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>BMS 架構與三層網路定位</h3>
<p>資料中心與無塵室的自動控制通常分為三層，設計階段必須釐清各層的通訊協定與故障隔離邊界，避免單一網路設備當機導致全廠失控：</p>
<dl class="spec">
<dt>管理層（Management Level）</dt><dd>BMS 伺服器、圖控工作站、歷史資料庫與警報推播，通常透過乙太網路（BACnet/IP 或 OPC UA）與控制層溝通</dd>
<dt>控制層（Automation Level）</dt><dd>DDC（直接數位控制器）或 PLC（可程式邏輯控制器），負責執行 PID 運算、序控與本地端獨立運轉（Standalone）</dd>
<dt>現場層（Field Level）</dt><dd>感測器（4–20 mA、PT1000 等）與致動器（0–10 V 比例閥、VFD、流量開關乾接點）</dd>
</dl>
<div class="call tip"><b>關鍵系統宜採 PLC 或獨立 DDC 盤</b>資料中心冰水主機群控、CDU 與無塵室壓差控制等關鍵迴路，建議由區域 PLC 或專用 DDC 獨立執行邏輯，BMS 僅負責監視、趨勢記錄與設定值最佳化，確保 BMS 伺服器重開或網路斷線時冷卻不中斷。</div>
</section>

<section><h3>IO 點表分類與備用率規劃</h3>
<p>IO 點表（Point Schedule）是設計與送審的核心文件，必須明確區分<b>硬接點（Hardwired）</b>與<b>通訊點（HLI / Software Point）</b>：</p>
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
</section>

<section><h3>核心控制迴路與 PID 調校原則</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>控制對象</th><th>建議控制模式</th><th>設計與整定重點</th></tr></thead>
<tbody>
<tr><td><b>冰水閥 / 板熱溫度控制</b></td><td>PI 控制</td><td>熱交換具熱惰性且感測器可能有雜訊，少用 D 項；需設 Anti-windup 防積分飽和</td></tr>
<tr><td><b>冰水泵 / 風牆壓差控制</b></td><td>PI 或 PID（微 D）</td><td>壓差變化快，Kp 過大易造成水錘或閥門震盪；需設定合理採樣週期與死區</td></tr>
<tr><td><b>冷卻水塔風扇 / 備援切換</b></td><td>階段式 / 遲滯（Deadband）</td><td>避免水溫在臨界點上下微幅波動時風扇頻繁啟停</td></tr>
<tr><td><b>潔淨室正壓 / 排氣補償</b></td><td>前饋（Feedforward）+ PI</td><td>排氣 VAV 變動時先由風量差前饋補償 MAU，再由壓差 PI 微調</td></tr>
</tbody></table></div>
</section>

<section><h3>冷源群控與設備連鎖邏輯</h3>
<ul>
<li><b>開停機順序</b>：先建流量後開主機（冷卻水塔 → 冷卻水泵 → 冰水泵 → 確認流量開關 → 主機緩載啟動）；停機反之，主機停機後水泵延時數分鐘再停以帶走殘熱。</li>
<li><b>防短週期啟停</b>：壓縮機與大型馬達需定義「最小運轉時間」（如 15–30 分鐘）及「兩次啟動最小間隔」（依原廠型錄），搭配加卸載遲滯區間。</li>
<li><b>斷電復電與 Fail-safe</b>：明確定義控制盤失電或通訊中斷時，冰水閥、旁通閥與風門的故障安全位置（Fail-open / Fail-close / Fail-in-place）。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>安全連鎖僅透過 BACnet/Modbus 通訊</td><td>網路延遲或斷線時保護失效，造成設備損壞或安全事故</td><td>安全保護、急停與流量連鎖一律走硬接點</td></tr>
<tr><td>IO 點表未分盤預留備用點</td><td>施工變更或試車增設感測器時控制器容量不足，被迫擴充機櫃</td><td>各控制盤 AI/AO/DI/DO 分別保留規定備用率（如 20%）</td></tr>
<tr><td>未定義通訊斷線與停電 Fail-safe 狀態</td><td>斷線時閥門全關導致泵浦憋壓或設備斷流跳機</td><td>在控制說明書（SOO）逐一列表定義常開/常閉與斷線預設值</td></tr>
<tr><td>Trend Log 取樣週期過長（如 15 分鐘）</td><td>設備跳機瞬間水溫與壓力變化抓不到，無法排查原因</td><td>關鍵設備點位設 10–60 秒或變化量觸發（COV）記錄</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 13（Specifying Building Automation Systems）；ASHRAE Guideline 36（High-Performance Sequences of Operation for HVAC Systems）；ASHRAE Standard 135（BACnet）。備用率與延遲時間為經驗值，依案場規範。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<p>BMS / 自控系統送審應包含系統架構、硬體、點表與邏輯四大部分，缺一不可：</p>
<ul class="chk">
<li>BMS 系統架構圖（標示管理層、控制層、現場層網路拓樸與通訊協定）</li>
<li>DDC / PLC 控制器與擴充模組型錄（含 CPU 處理能力、記憶體、通訊介面與電源需求）</li>
<li>完整 IO 點表（Point List），逐點區分硬接點（AI/AO/DI/DO）與通訊點（HLI），並計算各盤備用率</li>
<li>控制說明書（Sequence of Operation, SOO），含各設備啟停順序、PID 目標、警報設定與 Fail-safe 狀態</li>
<li>通訊點位對應表（BACnet PICs / Object List 或 Modbus Register Map）</li>
<li>現場感測器與致動器型錄（量測範圍、輸出訊號、精度、防護等級 IP 等級與校正報告範本）</li>
<li>控制盤電源配置與 UPS 備援計算 <small>電氣部分請相關專業另行審查</small></li>
</ul>
</section>

<section><h3>IO 點表與控制邏輯核對</h3>
<ul class="chk">
<li>關鍵保護連鎖（急停、冷媒洩漏排風、冰水/冷卻水流量開關、消防連動）皆為硬接點設計</li>
<li>各控制盤 AI / AO / DI / DO 實際備用率均不低於規範要求（例：≥ 20%）</li>
<li>SOO 已涵蓋正常運轉、N+1 備援切換、單機故障替代、斷電復電與季節切換模式</li>
<li>加卸機條件具備遲滯（Deadband）與時間延遲設定，避免頻繁啟停</li>
<li>通訊中斷與感測器斷線（如 4–20 mA 低於 3.5 mA）之異常判斷與預設保護動作明確</li>
<li>圖控介面（HMI）與警報分級規劃符合業主維運需求（區分緊急跳機警報與一般保養提示）</li>
</ul>
</section>

<section><h3>圖面與界面檢查</h3>
<ul class="chk">
<li>現場感測器安裝位置正確（溫度計插深足夠、流量計與壓差測點符合直管段要求）</li>
<li>控制盤安裝位置遠離水管正下方或設防滴水保護，維修門開門空間足夠</li>
<li>冰機、CDU、VFD 等第三方設備之通訊協定與 BMS 相容（避免出現未經協議轉換之孤島設備）</li>
<li>與火警、氣體偵測及電力監控系統（EPMS）的連鎖邊界清楚 <small>相關界面請消防、弱電及電氣專業另行審查</small></li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>業主審查意見範例</th></tr></thead>
<tbody>
<tr><td>未區分硬接點與通訊點，或保護走通訊</td><td>請貴公司於 IO 點表中明確標示硬接點與通訊點；關鍵安全連鎖（含流量開關與急停）須採硬接點接入控制盤，不得僅依賴通訊訊號。</td></tr>
<tr><td>部分控制盤備用 IO 點數不足</td><td>經核對 C-02 控制盤之 AO 備用點率僅 8%，未達規範 20% 要求，請擴充模組或調整點位分配後重送。</td></tr>
<tr><td>SOO 缺乏斷線與復電邏輯</td><td>控制說明書未見通訊中斷時之 Fail-safe 預設位置及斷電復電後之序控重啟順序，請補充說明。</td></tr>
<tr><td>感測器精度與量程未標示</td><td>未見冰水供回水溫度感測器之量測精度（如 ±0.15 °C）與校正方式說明，請補附原廠型錄；控制盤電源與 UPS 容量請電氣專業另行審查。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 13；ASHRAE Standard 135（BACnet PICs）；業主方機電送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工與配線順序</h3>
<ol class="flow">
<li><b>控制盤定位</b>依核可平面圖固定控制盤與端子箱，確認防塵防潮保護</li>
<li><b>現場儀表安裝</b>安裝溫度套管（Thermowell）、壓差管、流量計與電動閥，配合管路試壓</li>
<li><b>管槽與佈線</b>強弱電分槽敷設（動力線與 4–20 mA / 通訊線分離），線纜兩端留餘裕並掛牌編號</li>
<li><b>盤內結線</b>依線號表壓接端子、施作遮蔽線單端接地，不跨越強電區域</li>
<li><b>迴路導通測試</b>上電前執行絕緣電阻與線對線導通/短路檢查</li>
<li><b>送電與點位核對</b>確認電源電壓與 UPS 後上電，逐點進行 Point-to-Point 測試</li>
</ol>
</section>

<section><h3>訊號佈線與抗干擾要點</h3>
<ul>
<li><b>強弱電分離</b>：類比訊號（4–20 mA / 0–10 V）與通訊線（RS-485 / Cat.6）不可與馬達動力線或 VFD 輸出線共管，平行敷設時應保持規範間距並採金屬隔板隔離。</li>
<li><b>遮蔽線單端接地</b>：訊號線遮蔽層（Shield）僅於<b>控制盤端（DDC 側）一點接地</b>，現場感測器端絕緣包覆不接地，避免形成接地迴路（Ground Loop）導致讀值漂移或跳動。</li>
<li><b>RS-485 拓樸規範</b>：BACnet MS/TP 或 Modbus RTU 必須採菊花鏈（Daisy-chain）串接，不可星狀分接；匯流排兩端須依設備手冊加裝終端電阻（通常 120 Ω）。</li>
<li><b>感測器安裝</b>：水管溫度套管應迎向水流或插至管徑中心 1/2–2/3 處並塗導熱膏；風管平均溫度感測器須呈 Z 字形跨越斷面佈設，避免只測到單點分層溫度。</li>
</ul>
</section>

<section><h3>現場查核點（Hold Point）</h3>
<div class="call hold"><b>上電與覆蓋前查核</b>所有現場配線完成但尚未上電前，應完成導通、對地絕緣與線號核對；天花板或管道間封板前，須確認感測器接線盒可檢修且通訊線路由標示清楚。</div>
<ul class="chk">
<li>控制盤進線端已標示電源來源（含是否接至 UPS）與斷路器編號</li>
<li>所有現場線纜兩端皆有永久性線號套管，與竣工配線圖一致</li>
<li>溫度套管內無積水且感測棒確實頂到底部</li>
<li>比例閥手動操作機構方向與閥體流向標示正確</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>現場後果</th></tr></thead>
<tbody>
<tr><td>訊號線與 VFD 動力線共管</td><td>電磁干擾導致溫度、壓差讀值劇烈跳動，PID 迴路無法穩定</td></tr>
<tr><td>遮蔽線兩端皆接地或未接地</td><td>產生雜訊電位差，4–20 mA 訊號出現固定偏差或隨機雜訊</td></tr>
<tr><td>RS-485 採星狀接線且未裝終端電阻</td><td>訊號反射造成通訊封包遺失、設備頻繁離線</td></tr>
<tr><td>電動閥執行器倒裝（馬達朝下）</td><td>管路結露或微漏水沿閥桿滲入執行器燒毀電路板</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 13；各廠 DDC 安裝手冊通則；工業儀控佈線與抗干擾實務。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>測試內容</th><th>參與人員</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試（FAT）</b></td><td>控制盤盤內接線、電源模組、模擬 IO 動作與基礎通訊測試</td><td>控制盤廠、監造 / CxA 抽驗</td></tr>
<tr><td><b>L2 到場檢驗</b></td><td>核對控制器型號、盤體尺寸、防護等級、線號與型錄一致</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機與點對點（P2P）</b></td><td>逐點核對現場感測器至 BMS 畫面的讀值、單位、警報與致動器方向</td><td>自控商、承包商、CxA 見證</td></tr>
<tr><td><b>L4 系統功能測試（FPT）</b></td><td>驗證 SOO 全邏輯：PID 穩定度、加卸機序控、備援切換、斷線保護</td><td>自控商 + 設備商，CxA 主持</td></tr>
<tr><td><b>L5 整合測試（IST）</b></td><td>模擬斷電復電、高負載假負載動態反應、跨專業火警/急停連鎖</td><td>全體團隊，業主見證</td></tr>
</tbody></table></div>
</section>

<section><h3>試車前條件與點對點檢查（L3）</h3>
<ul class="chk">
<li>控制盤主電源與 UPS 已送電正常，通訊網路（乙太網/RS-485）測試連通</li>
<li>AI 點：以標準校正儀器（如校正溫度槽、微壓計）比對現場感測器與 BMS 讀值誤差在規格內</li>
<li>AO 點：下達 0%、25%、50%、75%、100% 指令，現場目視確認閥門或風門開度與回饋一致（無反接）</li>
<li>DI 點：現場人為觸發流量開關、壓差開關或跳脫接點，確認 BMS 顯示狀態與警報正確</li>
<li>DO 點：由 BMS 下達啟停指令，確認現場繼電器吸合與設備實際動作一致，並測試「手動/自動」切換優先權</li>
</ul>
</section>

<section><h3>功能測試與 PID 整定步驟（L4）</h3>
<ol class="flow">
<li><b>安全連鎖先行</b>測試前先驗證所有硬接點保護（低流量跳機、高壓、急停）確實有效</li>
<li><b>開迴路與階躍測試</b>手動固定輸出觀察系統反應時間與增益，初步設定 PID 參數</li>
<li><b>閉迴路調校</b>切入自動模式，調整設定值（Step Change），觀察超調量與收斂速度，確認無持續震盪</li>
<li><b>序控與故障切換</b>模擬運轉機組故障跳脫，計時確認備援機自動接手且系統溫度/壓差不超標</li>
<li><b>斷線與趨勢驗證</b>拔除通訊線測試 Fail-safe 動作，並檢查歷史趨勢（Trend Log）取樣正常</li>
</ol>
</section>

<section><h3>驗收標準與交付文件</h3>
<dl class="spec">
<dt>Point-to-Point 通過率</dt><dd>100% IO 點位與通訊點位完成測試並簽認，無接反、無單位錯誤</dd>
<dt>控制穩定度</dt><dd>穩定負載下溫度、壓差維持在設計容許範圍內（常見水溫 ±0.5 K、壓差依規範）<span class="tag">常見規格</span>，且閥門無持續大幅擺動</dd>
<dt>警報與反應時間</dt><dd>關鍵警報於規定秒數內顯示於工作站並記錄時間戳記</dd>
<dt>交付文件</dt><dd>點對點測試報告、L4 功能測試紀錄表、最終 PID 參數清單、As-built IO 點表與控制程式原始碼備份</dd>
</dl>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）；ASHRAE Guideline 1.1；ASHRAE Guideline 13。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常監控與趨勢分析</h3>
<p>BMS 的價值在於透過<b>歷史趨勢（Trend Log）</b>提早發現異常，而非等到跳機警報響起才處理：</p>
<ul>
<li><b>閥門 / VFD 輸出飽和檢查</b>：若某支冰水閥長期維持 100% 開度但溫度仍降不下來，代表冷量不足、過濾器阻塞或結垢；長期在 5–10% 微開震盪則代表閥門選型過大。</li>
<li><b>警報管理（Alarm Management）</b>：定期檢討「高頻重複警報（Chattering Alarms）」，調整延遲時間或死區，避免大量無效警報掩蓋真正的關鍵跳機訊息（Alarm Flooding）。</li>
<li><b>手動強制（Override）盤點</b>：每日交班檢查所有處於手動強制狀態的點位，確認原因與預計恢復自動的時間。</li>
</ul>
<div class="call warn"><b>長期 Override 的風險</b>試車或維修時將點位強制設為手動固定值（如固定開度或旁路警報），若忘記切回自動，系統將失去負載追蹤與保護功能，極易造成能耗暴增或設備損壞。</div>
</section>

<section><h3>定期保養與校驗週期</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>保養與檢查項目</th></tr></thead>
<tbody>
<tr><td>每日</td><td>檢視未解除警報清單、Override 點位清單、伺服器磁碟空間與趨勢記錄狀態</td></tr>
<tr><td>每月</td><td>抽查關鍵設備主從輪替紀錄、檢查控制盤散熱風扇與濾網、比對通訊斷線統計</td></tr>
<tr><td>每季</td><td>使用手持標準表計比對關鍵溫濕度與壓差感測器讀值，檢查是否有零點飄移</td></tr>
<tr><td>每年</td><td>關鍵感測器（如潔淨室壓差、冰水供回水高精溫度計）正式校正；完整備份控制器程式與 BMS 資料庫</td></tr>
</tbody></table></div>
<p>以上週期為維運經驗值 <span class="tag">經驗值</span>，無塵室驗證相關感測器校正週期須符合 ISO 14644 或廠務品質規範。</p>
</section>

<section><h3>常見故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>控制迴路持續震盪（Hunting）</b></td><td>Kp 過大、Ti 過短、控制閥選型過大（閥權度差）、閥桿卡滯</td><td>檢視趨勢圖中 PV 與 OP 波形；嘗試調降 Kp 或暫切手動觀察 PV 是否平穩</td></tr>
<tr><td><b>AI 讀值顯示極大/極小值（如 -999）</b></td><td>感測器斷線、接線鬆脫、24V 電源跳脫、模組通道損壞</td><td>盤內端子台量測 mA 電流或電阻值，確認是現場感測器問題還是 DDC 模組故障</td></tr>
<tr><td><b>BMS 下達命令但設備無反應</b></td><td>現場控制盤切在「本地/手動（Hand）」、急停或安全連鎖跳脫、DO 繼電器燒毀</td><td>先確認現場盤面 Hand-Off-Auto（HOA）開關位置，再查硬接點連鎖狀態</td></tr>
<tr><td><b>特定區域通訊集體離線</b></td><td>DDC 當機、網路交換器斷電、RS-485 某節點短路或終端電阻脫落</td><td>檢查控制器電源與通訊指示燈（TX/RX），分段隔離 RS-485 總線測試</td></tr>
</tbody></table></div>
</section>

<section><h3>系統變更與備份管理</h3>
<ul>
<li><b>變更管理（MOC）</b>：任何 PID 參數大幅修改、序控邏輯調整或警報門檻變更，皆應填寫變更紀錄並註明修改前/後數值與原因。</li>
<li><b>異地備份</b>：每次修改控制程式或圖控畫面後，應立即備份最新程式檔案至離線或異地儲存空間，避免控制器故障更換時無程式可灌入。</li>
</ul>
<p class="src">出處：ASHRAE/ACCA Standard 180；ASHRAE Handbook—HVAC Applications「Supervisory Control Strategies and Optimization」；ISA-18.2 警報管理原則。</p>
</section>`
});
