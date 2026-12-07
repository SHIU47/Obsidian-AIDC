/* RCU 循環空調箱：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('rcu',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>系統定位：RCU 與 MAU、FFU 的分工</h3>
<p>無塵室空調採「外氣與循環空氣分離（MAU + RCU / DCC + FFU）」架構。<b>RCU（Recirculation Air Handling Unit）</b>不承擔全廠外氣除濕，而是專職處理室內顯熱、提供滿足潔淨度等級所需的循環風量與氣流組織。</p>
<dl class="spec">
<dt>顯熱與潛熱分工</dt><dd><a href="#mau">MAU 外氣空調箱</a> 以露點控制包辦外氣與室內人員潛熱；RCU 盤管僅做顯熱冷卻（乾盤管或中溫冰水），避免重複除濕再熱</dd>
<dt>循環風量依據</dt><dd>非單向流（ISO 6–8）依換氣次數（ACH）計算；單向流（ISO 5 以上）依斷面風速（常見 0.35–0.45 m/s <span class="tag">經驗值</span>）計算</dd>
<dt>溫濕度精度</dt><dd>RCU 出風溫度常見維持 ±0.5–1.0 °C <span class="tag">依案場</span>；室內濕度由 MAU 露點主控，RCU 若配電熱／蒸汽加濕則做局部微調</dd>
</dl>
<div class="call tip"><b>何時選 RCU vs DCC + FFU</b>ISO 6（Class 1,000）以下空間、樓高充裕且需集中管理濾網與盤管時，多用 RCU 直送末端 HEPA；ISO 5 以上大面積層流區因風量極大，改採天井滿布 <a href="#ffu">FFU</a> 搭配回風夾道 <a href="#dcc">DCC 乾盤管</a>，可大幅縮減風管空間與靜壓損耗。</div>
</section>

<section><h3>風量、顯熱與靜壓計算</h3>
<p>RCU 選型的三大輸入為：<b>循環風量</b>、<b>盤管總顯熱負荷</b>與<b>系統全壓</b>。安全裕度只在一處套用（例如負載或靜壓計算擇一），不可層層疊乘。</p>
<ul>
<li><b>循環風量（CMH）</b>：非單向流 <code>Q = V_room × ACH</code>；單向流 <code>Q = A_floor × v × 3,600</code>。</li>
<li><b>空氣側顯熱</b>：<code>Q_s [kW] = 1.21 × V [m³/s] × ΔT [K]</code>（標準空氣 ρ ≈ 1.2 kg/m³、cp ≈ 1.006 kJ/kg·K）。</li>
<li><b>盤管負荷必須計入風機發熱</b>：抽風式（Draw-through）或壓風式（Blow-through）風機消耗的電功率幾乎全數轉為氣流顯熱，<code>Q_coil = Q_room + P_fan</code>。大風量低溫差系統中，風機熱常佔總顯熱 15–35% <span class="tag">經驗值</span>。</li>
<li><b>水側流量</b>：<code>V_w [m³/h] = Q_coil [kW] / (1.163 × ΔT_w [K])</code>，常見盤管冰水溫差 5–6 K。</li>
</ul>
<div class="call warn"><b>靜壓必須用「濾網終阻」計算</b>初效／中效濾網與末端 HEPA 的阻力會隨積塵上升。計算風機全壓時，所有濾網都應以「設計終期壓損（Final ΔP）」計入，而非乾淨初阻，否則運轉半年後風量與換氣次數就會掉出潔淨度規範。</div>
</section>

<section><h3>箱體功能段與送風模式比較</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>架構型式</th><th>功能段組成</th><th>靜壓需求</th><th>優缺點與適用</th></tr></thead>
<tbody>
<tr><td><b>混流式 RCU 直送 HEPA</b></td><td>回風混合箱 → 初效/中效濾網 → 顯熱盤管 → 送風機 → 風管至末端 HEPA</td><td>較高（約 600–1,000 Pa <span class="tag">經驗值</span>）</td><td>集中維護容易、機房統一管理；但風管占用夾層大，適用 ISO 6–8</td></tr>
<tr><td><b>RCU + 均壓靜壓箱 + FFU</b></td><td>回風夾道 → RCU（初效濾網 + 盤管 + 助推風機）→ 天井靜壓箱 → FFU</td><td>中等（RCU 僅克服箱內與回風道約 250–450 Pa <span class="tag">經驗值</span>）</td><td>靜壓由 RCU 與 FFU 分擔，減少風管；需注意靜壓箱氣密與均壓分佈</td></tr>
<tr><td><b>無風機循環盤管（純 DCC）</b></td><td>僅含顯熱盤管，靠 FFU 克服全系統阻力</td><td>0 Pa（無風機）</td><td>無風機發熱與維修點，但對 FFU 靜壓餘裕要求高</td></tr>
</tbody></table></div>
</section>

<section><h3>盤管選型與防結露設計</h3>
<ul>
<li><b>中溫冰水（Dry Coil）優先</b>：為避免 RCU 盤管結露造成黴菌滋生與濕度失控，冰水進水溫度應高於室內設計露點溫度至少 2–3 K（例：室內 22 °C / 45% RH 露點約 9.6 °C，盤管進水常採 13–15 °C <span class="tag">經驗值</span>）。</li>
<li><b>面風速限制</b>：盤管迎面風速建議控制於 2.0–2.5 m/s 以下 <span class="tag">經驗值</span>；若兼作除濕用途則須加設擋水板（Eliminator）與不鏽鋼凝結水盤及水封。</li>
<li><b>風機陣列（Fan Array）</b>：大型 RCU 優先選用多顆 EC 離心風機並聯，單顆故障時其餘風機自動升速補風（N+1 冗餘），且大幅縮短箱體長度、免皮帶粉塵污染。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>靜壓計算漏計末端 HEPA 終阻或風門壓損</td><td>新機試車風量勉強達標，濾網微髒即風量不足</td><td>以 HEPA 建議終阻（常見 250–500 Pa <span class="tag">依型錄</span>）及初/中效終阻計算總全壓</td></tr>
<tr><td>顯熱計算漏計風機馬達發熱</td><td>夏季滿載時室內溫度偏高，無法維持設定值</td><td>盤管冷量明確加上風機軸功率 / 輸入電功率（依馬達是否在氣流內）</td></tr>
<tr><td>混用低溫冰水（7°C）進無擋水板 RCU</td><td>盤管結露噴水，浸濕中效濾網甚至 HEPA 破損</td><td>改採 13–15 °C 中溫冰水，或設三通混水/二通閥搭配露點連鎖保護</td></tr>
<tr><td>使用皮帶傳動風機且無後段濾網</td><td>皮帶磨耗產生橡膠微粒進入潔淨室或加速堵塞 HEPA</td><td>優先選直驅 EC 風機；若用皮帶式則風機必須置於中效濾網之前（或後段加設二段濾網）</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 14644-4（Design, construction and start-up）；ASHRAE Handbook—HVAC Systems and Equipment「Clean Spaces」與「Air-Handling Units」；IEST-RP-CC012（Considerations in Cleanroom Design）。經驗值依各案場 BOD 與設備型錄調整。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>送審文件清單</h3>
<p>RCU 廠商送審應備齊以下文件，缺項將無法核對風量、靜壓與潔淨室氣流熱平衡，應要求補件：</p>
<ul class="chk">
<li>設備型錄與規格表（含箱體材質、保溫厚度、斷熱橋設計、漏風等級）</li>
<li>選型計算書（Selection Report），須以<b>案場設計條件</b>輸出<small>含空氣進出溫度、顯熱/潛熱、冰水進出水溫與流量、水側壓降、盤管面風速</small></li>
<li>風機性能曲線與運轉點標示（標出乾淨初阻與濾網終阻兩個工況點、轉速、軸功率、效率）</li>
<li>濾網規格資料（初效/中效等級如 G4/F8、初始壓降、建議終阻、容塵量）</li>
<li>箱體外型尺寸圖、各機能段長度、維修門開啟方向與拉出空間（盤管、濾網抽換空間）</li>
<li>電氣與 VFD/EC 控制資料（馬達效率、滿載電流、諧波與控制介面）<small>電氣部分請相關專業另行審查</small></li>
<li>噪音資料（進風、出風及箱體輻射各頻帶聲功率級 dB）</li>
<li>控制說明與 BMS 點表（冰水比例閥、風機變頻、濾網壓差開關、防凍與露點保護）</li>
</ul>
</section>

<section><h3>選型報告逐項核對</h3>
<ul class="chk">
<li>設計風量與設備台數配置（含 N+1 備援或風機陣列冗餘能力）符合核定空調風量表</li>
<li>總靜壓包含箱內（濾網終阻 + 盤管壓損 + 箱體結構損失）與箱外（風管 + 末端 HEPA 終阻），且在風機高效區內、無喘振風險</li>
<li>盤管面風速 ≤ 2.5 m/s（若有除濕工況更需嚴格限制防帶水）</li>
<li>盤管總冷量 ≥ 室內顯熱負荷 + 風機發熱量</li>
<li>水側進出溫度、流量與水側壓降符合冰水系統水力計算</li>
<li>箱體漏風率符合規範等級（無塵室常用 EN 1886 L1 / L2 或 SMACNA 漏風規範 <span class="tag">依案場</span>）</li>
<li>箱體斷熱橋（Thermal Break）與保溫密度/厚度足以防止在技術夾層環境下外殼結露</li>
</ul>
<div class="call std"><b>選型曲線必須同時標出「初阻」與「終阻」</b>只看終阻選馬達，可能忽略乾淨濾網時風機在低靜壓高風量區的過載風險（尤其前傾葉輪）；反之只看初阻則終期風量不足。兩點都必須落在風機安全運轉範圍與馬達額定功率內。</div>
</section>

<section><h3>圖面與維修界面檢查</h3>
<ul class="chk">
<li>維修門側預留足夠空間（通常不小於箱體寬度或盤管抽管長度），確認未與鄰近管線、柱位衝突</li>
<li>冰水管進出方向（左接/右接）與現場配管平面圖一致，且設獨立支撐</li>
<li>盤管凝結水盤排水口高度與坡度足夠設置 U 型水封（依負壓/正壓段靜壓計算水封高度）</li>
<li>壓差開關／傳送器取壓點位置正確（跨越初效、中效濾網及風機前後段）</li>
<li>振動隔離（彈性軟接與彈簧避震器）及吊裝/基礎負荷已標示並轉結構確認</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見範例</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>審查意見範例（業主方口吻）</th></tr></thead>
<tbody>
<tr><td>風機靜壓僅以濾網初阻計算</td><td>請貴公司以初、中效濾網及末端 HEPA 之設計終阻重新檢核風機靜壓與馬達功率，並於性能曲線上同時標示初阻與終阻運轉點。</td></tr>
<tr><td>選型冷量未扣除或未計入風機熱</td><td>送審選型表未說明盤管冷量是否包含風機發熱，請補充風機軸功率換算之熱負荷並重新確認冰水量。</td></tr>
<tr><td>缺維修門與盤管抽換空間圖示</td><td>未見 RCU 盤管及濾網側向抽換所需淨空尺寸，請於圖面標註並檢討與相鄰管道之干涉。</td></tr>
<tr><td>未說明斷熱橋等級與箱體漏風率</td><td>請補充箱體結構之斷熱橋等級（TB）及出廠漏風測試標準，以確認無塵室夾層運轉不致結露或漏風。</td></tr>
<tr><td>電氣諧波與啟動電流資料缺漏</td><td>請補充 EC 風機或 VFD 諧波抑制（THDi）資料，電氣部分請相關專業另行審查。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Handbook—HVAC Systems and Equipment；EN 1886（Air handling units — Mechanical performance）；業主方工程送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工順序總覽</h3>
<ol class="flow">
<li><b>進場前準備</b>基礎完成、樓板載重與吊裝搬運路徑確認、大型分體箱體組裝空間淨空</li>
<li><b>進場檢查</b>核對銘牌型號、檢視箱體面板有無變形、盤管出廠保壓與鰭片完整度</li>
<li><b>就位與拼裝</b>吊裝就位、分體段對接（鎖固與氣密膠條貼合）、避震器與水平度調整</li>
<li><b>風管與軟接</b>送回風管以防火耐腐蝕帆布軟接頭連接，避免傳遞振動</li>
<li><b>水側配管與水封</b>冰水配管（獨立支撐）、排氣/洩水閥、凝結水盤 U 型水封（如有）</li>
<li><b>試壓與沖洗</b>冰水管路旁通沖洗合格後才連通 RCU 盤管，避免焊渣堵塞細銅管</li>
<li><b>保溫與電控配線</b>配管與閥件保溫防結露；感測器、壓差管、EC/VFD 配線（電氣請相關專業另行審查）</li>
<li><b>濾網安裝</b>待風管清潔與試吹完成後再裝入正式中效濾網，防止施工粉塵污染</li>
</ol>
</section>

<section><h3>箱體組裝與氣密要求</h3>
<ul>
<li>大型 RCU 常分節運送，現場對接處的 EPDM 氣密墊片必須連續無斷點，鎖固螺栓均勻施力，確保箱體漏風率不超標。</li>
<li>組裝完成後應做<b>箱體內部清潔（擦拭無油污與金屬屑）</b>，所有貫穿箱壁的電源線、感測器套管須以矽利康或氣密填料封堵。</li>
<li>檢修門手把與門鎖密合度須逐門檢查，確保負壓段不會吸入未過濾之夾層髒空氣。</li>
</ul>
<div class="call hold"><b>箱體密閉與清潔檢查點</b>箱體拼裝與內部清潔完成後、風管連接封閉前，應通知監造確認箱內無施工垃圾、墊片無破損擠出及穿線孔已密封。</div>
</section>

<section><h3>配管、排水水封與避震</h3>
<ul>
<li><b>盤管獨立支撐</b>：冰水進出管不可將重量壓在盤管集管箱（Header）上，並須注意逆流接法（下進上出以利排氣與換熱）。</li>
<li><b>水封設計</b>：即便作為顯熱盤管，仍建議保留凝結水盤與排水管（預防異常結露或洗管排水）。負壓段排水必須設足夠高度的 U 型水封（水封總高 H ≥ 風機最大負壓水柱高度 + 安全餘裕，如負壓 500 Pa ≈ 51 mmAq，水封深度常設 100 mm 以上 <span class="tag">經驗值</span>）。</li>
<li><b>風機避震</b>：內置彈簧避震器出廠常鎖有運輸固定螺栓，就位後務必拆除並調整水平，否則振動直接傳至結構與無塵室天花板。</li>
</ul>
</section>

<section><h3>常見施工缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>施工缺失</th><th>現場後果</th></tr></thead>
<tbody>
<tr><td>運輸固定螺栓未拆除</td><td>風機振動直接傳導至無塵室結構，產生低頻噪音並影響精密微振設備</td></tr>
<tr><td>負壓段排水未設水封或水封乾涸</td><td>外部髒空氣經排水管被吸入箱內，造成潔淨室污染或積水無法排出</td></tr>
<tr><td>試車前就裝入正式濾網進行管路試吹</td><td>施工粉塵瞬間塞滿濾網，大幅縮短濾網壽命並增加後續 TAB 阻礙</td></tr>
<tr><td>風管與箱體硬接（未裝軟接頭）或軟接繃太緊</td><td>振動傳導、箱體變形漏風，甚至撕裂帆布軟接</td></tr>
<tr><td>穿箱控制線管未封堵</td><td>成為未過濾旁通漏氣口，降低潔淨室正壓或污染送風品質</td></tr>
</tbody></table></div>
<p class="src">出處：SMACNA HVAC Duct Construction Standards；原廠安裝維護手冊（IOM）通則；無塵室潔淨施工管理實務。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>測試階段總覽（對應 L1–L5）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>測試重點</th><th>執行 / 見證</th></tr></thead>
<tbody>
<tr><td><b>L1 出廠測試</b></td><td>風機性能抽測、箱體漏風試驗、外觀與安全連鎖</td><td>設備廠測試，業主/CxA 見證</td></tr>
<tr><td><b>L2 到場檢查</b></td><td>型號核對、盤管保壓檢查、箱體外觀無損</td><td>承包商、監造</td></tr>
<tr><td><b>L3 單機試車</b></td><td>風機轉向、電流、振動、盤管流量確認、濾網壓差歸零</td><td>承包商 / 原廠技師</td></tr>
<tr><td><b>L4 系統測試</b></td><td>BMS 點位、溫控 PID 穩定度、EC/VFD 調速與濾網堵塞警報</td><td>承包商 + 自控廠，CxA 主持</td></tr>
<tr><td><b>L5 整合測試</b></td><td>與 MAU / FFU / 壓差系統聯動、潔淨室恢復時間與溫度均勻性</td><td>全系統，業主見證</td></tr>
</tbody></table></div>
</section>

<section><h3>試車前條件（Pre-start）</h3>
<ul class="chk">
<li>風管系統與 RCU 箱體內部已完成無塵清潔，臨時過濾網已拆除並換裝乾淨之正式初/中效濾網</li>
<li>冰水管路已完成沖洗、充水排氣，並確認盤管流量控制閥可正常開關</li>
<li>風機運輸固定螺栓已拆除，手盤葉輪轉動順暢無摩擦異音</li>
<li>電源相序正確、接地完成、EC 風機或 VFD 參數已依設計風量與最高頻率上限設定</li>
<li>所有風門（防火風門、調節風門）處於全開或初始測試位置</li>
</ul>
<div class="call hold"><b>首次送電啟動前</b>須確認風機箱內無人及工具遺留、檢修門全數鎖緊，並記錄乾淨濾網初始壓差作為日後更換基準。</div>
</section>

<section><h3>單機試車與 TAB 風量平衡</h3>
<ol class="flow">
<li><b>點動確認</b>短暫啟動風機確認葉輪轉向正確（三相馬達若反轉，風量大幅下降且電流異常）</li>
<li><b>電流與振動量測</b>逐段升速至設計轉速，量測三相電流（不超過銘牌 FLA）與軸承/箱體振動值</li>
<li><b>TAB 總風量平衡</b>以皮托管（Pitot Tube）或風速矩陣量測總風量，調整 EC/VFD 轉速使總風量達設計值 ±5–10% <span class="tag">依規範</span></li>
<li><b>分支與 HEPA 風量平衡</b>配合 <a href="#flowtab">TAB 測試調整平衡</a> 調整末端分支風門與 HEPA 擴散器風量均勻度</li>
<li><b>盤管水側平衡</b>調整平衡閥使冰水流量達設計值，記錄冰水進出溫差與水側壓降</li>
</ol>
</section>

<section><h3>系統功能測試與驗收標準</h3>
<ul class="chk">
<li>溫度控制測試：模擬熱負載變化，驗證回風/送風溫度感測器與冰水比例閥 PID 控制穩定不震盪</li>
<li>防結露連鎖測試：若冰水供水低於設定值或接近露點，確認混水閥或警報保護動作正確</li>
<li>風機陣列冗餘測試：手動模擬單顆 EC 風機故障停機，確認其餘風機自動升速維持總風量與壓差</li>
<li>濾網壓差警報測試：模擬壓差超過設定值時，BMS 正確顯示高壓差警報</li>
<li>與火警連鎖測試：接收消防訊號時 RCU 依程序停機並關閉相關防火/防煙風門（消防部分請相關專業另行審查）</li>
</ul>
<dl class="spec">
<dt>總風量容許誤差</dt><dd>設計總風量之 0% 至 +10%（或依案場 TAB 規範 ±5%）<span class="tag">依規範</span></dd>
<dt>溫度控制精度</dt><dd>穩定熱負載下，送風／室溫維持設計值 ±0.5–1.0 °C 以內 <span class="tag">依案場</span></dd>
<dt>振動與噪音</dt><dd>符合設備規格書及 ISO 10816 / AMCA 相關振動噪音標準</dd>
</dl>
<p class="src">出處：ISO 14644-3（Cleanrooms and associated controlled environments — Test methods）；NEBB Procedural Standards for Testing, Adjusting, and Balancing；ASHRAE Guideline 0。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>日常監控與關鍵趨勢指標</h3>
<p>RCU 維運的核心在於透過趨勢數據提早發現濾網老化、盤管積垢或風機異常，避免等到無塵室溫度飆高或潔淨度失格才處理：</p>
<dl class="spec">
<dt>濾網壓差（ΔP）</dt><dd>記錄初效與中效濾網的即時壓差。壓差達初始值 2 倍或設計終阻時排程更換，不可等到壓破濾材</dd>
<dt>EC / VFD 轉速與電流</dt><dd>在固定風量設定下，若轉速（Hz / %）逐月爬升，代表下游濾網或 HEPA 阻塞，或風門異常關小</dd>
<dt>盤管水側 ΔT 與閥開度</dt><dd>閥開度已達 100% 但室溫仍偏高，且水側 ΔT 異常偏小或偏大，代表盤管結垢、氣塞或冰水流量不足</dd>
</dl>
</section>

<section><h3>定期保養週期表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>週期</th><th>保養項目</th></tr></thead>
<tbody>
<tr><td>每日（BMS 自動）</td><td>檢視送/回風溫度、濾網壓差、風機運轉狀態及有無故障警報</td></tr>
<tr><td>每月</td><td>現場巡檢聽音辨識軸承異音、檢視排水水封是否存水、檢查箱體門扣氣密</td></tr>
<tr><td>每季 / 依壓差</td><td>更換或清潔初效濾網；檢查壓差開關取壓軟管有無脫落或折彎</td></tr>
<tr><td>每半年</td><td>檢查 EC/VFD 散熱風扇與電氣端子溫度、冰水過濾器（Y-Strainer）清網、檢查風機避震器</td></tr>
<tr><td>每年</td><td>中效濾網更換（依壓差）、盤管鰭片清潔（吸塵與無塵清洗）、水閥行程與溫度感測器校正</td></tr>
</tbody></table></div>
<p>濾網更換應以「實際壓差達終阻」為主、日曆週期為輔 <span class="tag">經驗值</span>；無塵室更換濾網須於停機或低產能時段進行，並做好下游防塵保護。</p>
</section>

<section><h3>故障排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>異常現象</th><th>可能原因</th><th>先檢查項目</th></tr></thead>
<tbody>
<tr><td><b>循環風量明顯下降</b></td><td>濾網阻塞、風機反轉、皮帶斷裂/打滑（AC 機）、防火風門誤關</td><td>各段濾網壓差、風機電流與轉速、下游風門開關狀態</td></tr>
<tr><td><b>潔淨室溫度偏高（閥全開）</b></td><td>冰水供水溫度偏高、盤管內部空氣氣塞、Y 型過濾器阻塞、風機發熱異常</td><td>盤管進出口水溫與 ΔT、高點排氣、過濾器前後壓差、冰水閥實際開度</td></tr>
<tr><td><b>盤管後段或箱外結露滴水</b></td><td>冰水進水低於室內露點、保溫破損、排水水封堵死溢水</td><td>比對冰水溫度與室內露點、檢視排水盤與 U 型水封、檢查箱體斷熱條</td></tr>
<tr><td><b>振動與噪音突然變大</b></td><td>葉輪積塵不平衡、軸承磨損、避震器彈簧斷裂、軟接破損漏風</td><td>停機檢視葉輪清潔度與軸承間隙、檢查避震器與風機轉速</td></tr>
</tbody></table></div>
</section>

<section><h3>節能運轉與非生產時段（Setback）</h3>
<ul>
<li><b>非生產時段降載（Setback）</b>：當製程設備停機、人員撤離時，經業主與製程確認後，可調降 RCU 轉速以降低 ACH（例如維持基本潔淨度與正壓即可）。依據風機相似定律（<code>P ∝ N³</code>），風量降為 80%，風機耗電與發熱可大幅降至約 51%。</li>
<li><b>濾網壓降最佳化</b>：選用低初始壓損、高容塵量的袋式或摺疊濾網，長期運轉節省的風機電費往往遠高於濾網採購價差。</li>
</ul>
<p class="src">出處：ASHRAE/ACCA Standard 180（Commercial Building HVAC Maintenance）；ASHRAE Handbook—HVAC Applications「Clean Spaces」；風機相似定律。</p>
</section>`
});
