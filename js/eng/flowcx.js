/* Commissioning L1–L5：工程分頁（OPR/BOD 與計畫 / 測試程序書審查 / L1–L3 預試連鎖 / L4–L5 功能與 IST / 季後測試與結案） */
HV.eng('flowcx',{

/* ============================== 設計選型（OPR/BOD 與計畫） ============================== */
design:`
<section>
<h3>OPR 業主需求轉譯為可測試的驗收標準</h3>
<p>Commissioning（Cx）依 ASHRAE Guideline 0 的精神始於專案定義階段。業主方工程主管的首要任務，是確保抽象的 <b>OPR（Owner's Project Requirements，業主專案需求）</b> 透過設計團隊的 <b>BOD（Basis of Design）</b> 精準轉譯為「<b>可量測、可重複驗證、有明確 Pass/Fail 門檻</b>」的測試驗收標準，而非交給包商自由發揮。</p>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>OPR 業主核心需求</th><th>BOD 設計轉譯方向</th><th>轉譯後之可測試驗收指標（Cx 門檻）</th></tr>
</thead>
<tbody>
  <tr>
    <td><b>營運可用度與備援等級（N+1 / 2N）</b></td>
    <td>雙迴路供電、環狀管網、備援主機／泵浦／CDU 配置</td>
    <td>單點故障（SPOF）測試時，備援機於規定秒數內無縫接管，IT 供水／進風不超限</td>
  </tr>
  <tr>
    <td><b>斷電連續冷卻韌性（Ride-through）</b></td>
    <td>蓄冷／緩衝水槽（TES / Buffer Tank）容量、UPS 供電範圍與冰機快重啟</td>
    <td>模擬雙迴路斷電期間，蓄冷槽放冷維持供水溫度斜率與末端冷量直至冰機復歸</td>
  </tr>
  <tr>
    <td><b>IT 氣冷與液冷環境條件</b></td>
    <td>ASHRAE TC 9.9 溫濕度範圍、液冷 W 等級與 CDU Approach 設計</td>
    <td>100% 假負載燒機下，冷通道進風／TCS 供水溫度與壓差穩定於容許誤差內</td>
  </tr>
  <tr>
    <td><b>能效與節水目標（PUE / WUE）</b></td>
    <td>高溫冰水、水側自然冷卻（Free Cooling）切換溫度與變頻曲線</td>
    <td>L4/L5 各負載點（25–100%）實測 PUE 趨勢與自由冷卻切換遲滯區間（Deadband）</td>
  </tr>
</tbody>
</table></div>
</section>

<section>
<h3>可測試性設計（Design for Testability）：旁通與假負載介面</h3>
<ul>
  <li><b>冷源測試旁通迴路</b>：冰水主機與散熱系統若須在機房尚未完工或 IT 機櫃未進場前單獨進行高負載測試，設計階段須於一次側或二次側幹管預留熱源接入法蘭（含隔離閥與盲板），避免現場臨時切管動火。</li>
  <li><b>液冷假負載介面（CDU / TCS）</b>：高密度 AI 資料中心應於 CDU 二次側分歧管（Row Manifold）或機房預留液冷加熱負載車（Liquid Load Bank）專用快接頭／法蘭介面與洩水排氣閥，供模擬晶片高熱負載與驗證高溫水切換。</li>
  <li><b>無塵室排氣與負載替代</b>：半導體無塵室在製程機台未移入前，設計圖須考量如何以臨時旁通風門或模擬排氣量維持 MAU 與壓差控制邊界，否則 L4 無法驗證滿載外氣除濕與正壓穩定度。</li>
</ul>
</section>

<section>
<h3>假負載（Load Bank）容量規劃與臨時電水界面</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>假負載型式</th><th>驗證對象</th><th>業主設計階段審查重點</th></tr>
</thead>
<tbody>
  <tr>
    <td><b>風冷式電熱假負載（Air-Cooled Load Bank）</b></td>
    <td>CRAH、FWU、In-Row、冷熱通道氣流與溫場分佈</td>
    <td>單台常見 100–500 kW <span class="tag">經驗值</span>；須符合機櫃列寬度與前後進排風方向，並預留臨時配電盤與防超溫保護</td>
  </tr>
  <tr>
    <td><b>水冷／液冷假負載（Liquid Load Bank）</b></td>
    <td>CDU 換熱能力、二次側泵浦切換、TCS 流量與溫控</td>
    <td>須自帶循環加熱器、流量計、測溫孔與安全洩壓閥；流體材質與密封件須與案場（如 PG25）相容</td>
  </tr>
  <tr>
    <td><b>主機測試臨時熱源</b></td>
    <td>大型冰水機於低環境負載下之高負載性能驗證</td>
    <td>須檢核臨時接管壓損與水質隔離，嚴禁未經處理之工業水混入正式冰水迴路</td>
  </tr>
</tbody>
</table></div>
<div class="call tip">
  <b>臨時電力容量必須提前鎖定</b>
  2,000 kW 的電熱假負載在 L5 IST 時幾乎等同該區 IT 滿載用電（PF ≈ 1.0）。設計階段須確認臨時電源盤、電纜路徑、PDU 保護開關及發電機在 L5 斷電測試時能安全承載（配電與保護電驛部分請相關專業另行審查）。
</div>
</section>

<section>
<h3>分期施工隔離（Phased Commissioning）與邊界設計</h3>
<ul>
  <li>大型資料中心多採分期（Phase 1 / Phase 2）投產。設計階段須於空調冰水幹管、TCS 液冷管網與電力匯流排介面設置<b>雙隔離閥加中間洩水閥（Double Block and Bleed）</b>或盲板法蘭。</li>
  <li>確保 Phase 1 進行 L5 帶電燒機或正式商業營運時，Phase 2 進行管路水壓試驗、化學沖洗與 L2/L3 預試可完全物理隔離，不致因施工誤開閥門造成 Phase 1 系統失壓、水質污染或跳機。</li>
</ul>
</section>

<section>
<h3>業主方 Cx 設計審查常見錯誤與對策</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>常見設計錯誤</th><th>L4/L5 現場後果</th><th>業主設計審查要求之正確做法</th></tr>
</thead>
<tbody>
  <tr>
    <td>圖面未預留假負載臨時電源盤與接管盲板</td>
    <td>L5 無法拉高至 100% 設計熱負載，只能低載草率驗收</td>
    <td>設計階段即於機房預留假負載接電容量、電纜穿牆孔與管路法蘭介面</td>
  </tr>
  <tr>
    <td>分期介面只裝單顆蝶閥，無雙閥或盲板</td>
    <td>二期試壓沖洗水漏入一期營運管網，引發水質或壓力事故</td>
    <td>分期介面一律設 Double Block and Bleed 或加裝實體盲板</td>
  </tr>
  <tr>
    <td>控制說明書（SOO）與現場儀控圖邏輯矛盾</td>
    <td>L4 FPT 現場不斷改寫 PLC/DDC 程式，Cx 時程嚴重失控</td>
    <td>設計階段即由 CxA 主導跨專業 SOO（Sequence of Operations）邏輯審查</td>
  </tr>
</tbody>
</table></div>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）；ASHRAE Guideline 1.1（HVAC&amp;R Technical Requirements for the Commissioning Process）；Uptime Institute Tier Standard 通則。</p>
</section>`,

/* ============================== 送審審查（測試程序書審查） ============================== */
review:`
<section>
<h3>Cx 總體計畫書與 L1–L5 送審文件清單</h3>
<p>業主方工程主管與 CxA（Commissioning Authority）在測試展開前，必須先鎖定各階段程序書與驗收標準，杜絕現場「邊測邊改標準、測不過就降標準」的灰色地帶。</p>
<ul class="chk">
  <li>總體 Commissioning Plan<small>明訂業主、CxA、統包商、原廠與 TAB 權責矩陣、L1–L5 時程、Hold Point 定義與 Issues Log 關閉規則</small></li>
  <li>L1 出廠見證測試（FAT）程序書<small>涵蓋冰水機、CDU、大型 FWU/AHU、冷卻水塔、配電設備等測試台條件與精度等級</small></li>
  <li>L2 靜態安裝查驗表（IVC / Pre-functional Checklists）各類設備專用範本</li>
  <li>L3 原廠開機啟動（Start-up）程序書與獨立 TAB 執行計畫書（見 <a href="#flowtab/review">TAB 計畫審查</a>）</li>
  <li>L4 功能性能測試（FPT）逐項測試腳本（Test Scripts）<small>涵蓋正常、部分負載與異常故障切換</small></li>
  <li>L5 整合系統測試（IST）總體劇本<small>含假負載佈置圖、全廠斷電時序表、Abort Criteria 中止準則與安全應變計畫</small></li>
</ul>
</section>

<section>
<h3>L1–L4 測試腳本（Test Scripts）審查重點</h3>
<ul class="chk">
  <li>每份測試腳本皆須具備結構化四要素：<b>前置入場條件、逐條操作步驟、預期系統反應、量化合格門檻（Pass/Fail Criteria）</b></li>
  <li>異常與故障工況必須完整納入<small>不可只測「按鈕開機／關機」，須涵蓋「感測器斷線或超限、DDC 通訊中斷、主運轉設備跳脫、電源瞬斷後自動復歸」</small></li>
  <li>BMS 點表、警報優先權分級（Critical / Major / Minor）與趨勢紀錄採樣頻率（如 10–60 秒 <span class="tag">經驗值</span>）與 SOO 設計一致</li>
  <li>所有輔助驗證儀器（精密溫度計、壓差計、紅外線熱像儀、電力品質分析儀）均附有效校正證書</li>
</ul>
</section>

<section>
<h3>L5 IST 整合測試程序書與 Risk &amp; Contingency 審查</h3>
<ul class="chk">
  <li><b>跨專業連動矩陣（Cause &amp; Effect Matrix）</b><small>清楚列出火警偵測、EPO 緊急斷電、市電雙迴路全斷、CDU 漏液警報觸發時，空調、液冷、電力與消防系統之精確動作順序（電力與消防邏輯請相關專業另行審查）</small></li>
  <li><b>時間軸模擬腳本</b><small>明確定義斷電測試時從 T=0 s 斷電至復電穩態各節點的預期秒數／分鐘數與觀察指標</small></li>
  <li><b>測試中止準則（Abort Criteria）與救援程序</b><small>執行 Pull-the-Plug 前必須明文規定「設備溫度、系統壓力、UPS 電量或人員安全達何種紅線時立即中止測試並手動復歸」</small></li>
</ul>
</section>

<section>
<h3>假負載佈置陷阱審查：短路回風與排熱不均</h3>
<p>現場審查 L4/L5 假負載佈置計畫時，常見統包商只算「總 kW 夠不夠」，卻忽略氣流組織與安全邊界，導致測試數據嚴重失真或觸發假警報：</p>
<ul class="chk">
  <li><b>進排風方向與通道一致性</b><small>風冷假負載進風面必須朝向冷通道、熱排風面朝向熱通道，且機櫃列缺口須裝設臨時盲板，嚴禁熱風直接繞回進風口造成短路回風（Short-circuiting）</small></li>
  <li><b>集中熱點與排熱不均</b><small>假負載不可全部堆放在機房角落或單一 CRAH/FWU 正前方，須依設計機櫃功率密度均勻分佈，避免局部進風溫度過高跳機而其餘區域仍低載</small></li>
  <li><b>上方管線與消防灑水頭熱害</b><small>確認假負載垂直或高溫排風口上方無低耐溫電纜橋架或消防灑水頭（高熱排風可能誤觸發灑水頭，消防部分請相關專業另行審查）</small></li>
  <li><b>液冷假負載安全連鎖</b><small>液冷加熱負載車須確認設有低流量跳脫、超溫切斷與接頭防漏盤偵測，避免乾燒損壞加熱器或 TCS 管路</small></li>
</ul>
</section>

<section>
<h3>業主方常見退審缺漏與審查意見範例</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>常見程序書缺漏</th><th>業主方審查意見範例（沉穩實務口吻）</th></tr>
</thead>
<tbody>
  <tr>
    <td>L4 FPT 腳本僅測正常啟停，無故障切換</td>
    <td>所送冰水機／CDU 功能測試腳本僅涵蓋正常啟停程序，未見單機故障跳脫後備援機自動接管、閥門聯動及供水溫度恢復時間之驗證步驟，請補充異常工況測試腳本。</td>
  </tr>
  <tr>
    <td>合格標準寫「運轉正常」無量化值</td>
    <td>測試腳本多處合格標準僅記載「系統運轉正常」，未明訂控溫誤差（如 ±0.5 K）、備援切換時間上限及壓差門檻，請依 BOD 規格逐項量化修正。</td>
  </tr>
  <tr>
    <td>L5 IST 缺少 Abort Criteria 與應變計畫</td>
    <td>L5 斷電整合測試程序書未見測試中止準則（Abort Criteria）、假負載緊急卸載步驟及手動復歸程序，請補充風險評估與安全應變計畫後再行審查。</td>
  </tr>
  <tr>
    <td>假負載配置圖未標示冷熱方向與臨時配電</td>
    <td>所送假負載配置圖僅標示台數，未標註進排風方向、通道盲板隔離方式及臨時配電盤位置，請補充詳細平面配置圖以避免氣流短路影響測試可信度。</td>
  </tr>
</tbody>
</table></div>
<p class="src">出處：ASHRAE Guideline 0；ASHRAE Guideline 1.1；業主方資料中心 Cx 送審審查實務。</p>
</section>`,

/* ============================== 施工安裝（L1–L3 預試連鎖） ============================== */
build:`
<section>
<h3>L1 出廠（FAT）→ L2 靜態查驗（IVC）→ L3 預試（Pre-Cx）執行流程</h3>
<ol class="flow">
  <li><b>L1 出廠見證與放行（FAT → HP1）</b>主設備於原廠測試台完成性能與邏輯驗證，FAT 報告簽認且重大缺失結案後，核發裝運放行通知。</li>
  <li><b>設備到場開箱與 Asset Tag 建立</b>設備進場時核對銘牌型號與核可送審一致、檢查運輸衝擊紀錄與氮氣保壓，建立全廠統一 Asset Tag 設備履歷。</li>
  <li><b>施工隱蔽與試壓沖洗查驗</b>於保溫包覆與封板前，完成水壓試驗、管路循環沖洗、Y 型過濾器拆洗及感測器套管確認。</li>
  <li><b>L2 靜態安裝查驗簽認（IVC → HP2 / Red-Tag）</b>確認機械配管、電氣絕緣相序、保護元件與維修空間 100% 合格，解除 Red-Tag 停檢限制。</li>
  <li><b>L3 單機啟動（Start-up）與 TAB 平衡（→ HP3）</b>由原廠技師執行首次送電試運轉並設定保護參數，隨後由獨立團隊完成全系統風水量 TAB。</li>
</ol>
</section>

<section>
<h3>L1–L3 各階段「入場前提」與「退場／簽認門檻」</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>階段</th><th>入場前提（Entry Prerequisites）</th><th>退場／簽認門檻（Exit / Sign-off Gate）</th></tr>
</thead>
<tbody>
  <tr>
    <td><b>L1 FAT<br>出廠測試</b></td>
    <td>設備製造完成、送審規格與 FAT 程序書核可、測試台儀器校正有效、原廠內檢合格</td>
    <td>性能曲線（能力／COP／壓降）符合合約容許誤差、控制保護邏輯通過、FAT 報告簽認且重大缺失關閉後始准出貨</td>
  </tr>
  <tr>
    <td><b>L2 IVC<br>靜態安裝查驗</b></td>
    <td>設備就位安裝完成、配管接線與保溫前檢查完成、管路試壓與沖洗清網紀錄齊備</td>
    <td>L2 IVC Checklists 100% 完成且無未解決之安全／施工瑕疵（Red-Tag 解除），業主與 CxA 簽認始准送電</td>
  </tr>
  <tr>
    <td><b>L3 Pre-Cx<br>單機啟動與 TAB</b></td>
    <td>L2 IVC 簽認通過、永久／測試電源就緒、冷源或循環水路就位（禁乾轉）、油加熱器預熱完成</td>
    <td>原廠 Start-up 報告簽認、轉向／電流／振動／保護設定正常、TAB 最終報告核可且關鍵偏差消除，始准進入 L4</td>
  </tr>
</tbody>
</table></div>
</section>

<section>
<h3>L2 靜態安裝查驗（IVC / Red-Tag）現場查核要點</h3>
<ul>
  <li><b>機械與水路查核</b>：設備水平度、避震彈簧壓縮量與防震限位（Snubber）間隙正確；配管具獨立吊架支撐（不壓迫設備法蘭）；測溫套管已注入導熱介質；Y 型過濾器與平衡閥流向箭頭正確且有檢修空間。</li>
  <li><b>電氣與控盤查核</b>：盤內線號牌清楚、接線端子力矩鎖固、馬達絕緣阻抗測試合格、CT/PT 極性與 VFD 參數表核對完成（電氣細節請相關專業另行審查）。</li>
  <li><b>安全與清潔度</b>：急停按鈕（EMO）、漏液偵測線、安全閥排洩管引至安全處均已就緒；機房與空調箱內部施工粉塵徹底清除，嚴禁帶塵啟動 FFU 或盤管風機。</li>
</ul>
</section>

<section>
<h3>Hold Point 停檢點管制與 Issues Log 缺失分級追蹤</h3>
<div class="call hold">
  <b>Hold Point 紅線管制：嚴禁跳級偷開設備</b>
  現場趕工最常見的致命錯誤，是「L2 管路尚未徹底沖洗或 L2 表格未簽認，包商就私自送電啟動水泵或冰水機（跳過 HP2）」，結果異物瞬間打傷葉輪、堵塞板式熱交換器或燒毀軸封。凡未經 CxA 與業主代表簽認解除 Hold Point 者，一律視為無效測試並追究保固責任。
</div>
<p>所有 L1–L5 階段發現之異常皆須統一登錄於 <b>Cx Issues Log（缺失追蹤表）</b>，採透明化三級管理：</p>
<ul>
  <li><b>Class A（一級嚴重缺失）</b>：影響人身安全、系統備援切換（N+1/2N）、核心冷卻能力或控制邏輯失效者——<b>未 100% 關閉前禁止簽認該階段 Hold Point 與最終移交</b>。</li>
  <li><b>Class B（二級一般缺失）</b>：不影響安全與主要功能，但影響長期維運便利性、標示不清或次要趨勢點位異常——須訂定明確改善期限，原則於移交前關閉。</li>
  <li><b>Class C（三級輕微缺失）</b>：外觀修補、文件格式微調等不影響系統性能項目——列管追蹤至結案。</li>
</ul>
</section>

<section>
<h3>施工期常見 Cx 配合缺失與搶工後果</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>現場缺失</th><th>工程後果與風險</th></tr>
</thead>
<tbody>
  <tr>
    <td>L2 管路未徹底沖洗即啟動 CDU／冰水機</td>
    <td>焊渣與鐵屑堵塞板熱或晶片冷板微流道，清洗困難甚至造成設備報廢</td>
  </tr>
  <tr>
    <td>感測器未做點對點校驗或套管無導熱膏</td>
    <td>L4 測得水溫滯後或偏差 1–2 K，導致主機群控加減載誤動作與 PID 震盪</td>
  </tr>
  <tr>
    <td>缺失只口頭交代、未登錄 Issues Log</td>
    <td>問題被施工進度掩蓋，到 L5 IST 全廠測試時才集體爆發造成重工延誤</td>
  </tr>
  <tr>
    <td>無塵室裝修未清潔即開機運轉 FFU</td>
    <td>新安裝 HEPA 濾網瞬間積塵阻塞，壓損飆高且潔淨度測試失敗</td>
  </tr>
</tbody>
</table></div>
<p class="src">出處：ASHRAE Guideline 0；ASHRAE Guideline 1.1；業主方現場 Cx 管理與施工查驗實務。</p>
</section>`,

/* ============================== 測試試車（L4–L5 功能與 IST） ============================== */
test:`
<section>
<h3>L4 FPT 與 L5 IST 入場前提與簽認門檻</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>階段</th><th>入場前提（Entry Prerequisites）</th><th>退場／簽認門檻（Exit / Sign-off Gate）</th></tr>
</thead>
<tbody>
  <tr>
    <td><b>L4 FPT<br>功能性能測試</b></td>
    <td>L3 Start-up 與 TAB 報告核可（HP3 通過）、BMS 點對點（P2P）預檢完成、感測器校正有效、測試腳本核可</td>
    <td>全數子系統 FPT 腳本（含正常與故障模式）通過、BMS 警報邏輯正確且無持續假警報、Class A 缺失歸零（HP4 通過）</td>
  </tr>
  <tr>
    <td><b>L5 IST<br>整合系統測試</b></td>
    <td>L4 FPT 100% 簽認通過（HP4 通過）、假負載佈置與臨時電力安全查驗合格、跨專業人員（電力/空調/消防/BMS）與應變計畫就位</td>
    <td>全數 IST 劇本（滿載燒機、Pull-the-Plug、SPOF、消防連動）通過、系統恢復穩態達標、Class A 缺失歸零，始得簽發移交證書</td>
  </tr>
</tbody>
</table></div>
</section>

<section>
<h3>L4 功能性能測試（FPT）檢查清單</h3>
<ul class="chk">
  <li><b>BMS 點對點（Point-to-Point）與 HMI 核對</b><small>現場感測器實測值與 BMS 顯示誤差在容許內，所有 DI/DO/AI/AO、硬接點連鎖與警報延時正確</small></li>
  <li><b>多負載階躍 PID 穩定度測試</b><small>於 25% / 50% / 75% / 100% 負載變化下，冰水供水、CDU 二次側供水、送風溫度與管網壓差無持續震盪</small></li>
  <li><b>冷源群控與低 ΔT 反應</b><small>驗證冰水機加卸機邏輯、輪替均衡運轉時間、VPF 最小流量旁通閥動作與冷卻水塔濕球追隨控制</small></li>
  <li><b>液冷 CDU 與無塵室關鍵控制</b><small>驗證 CDU 雙泵自動切換時間、二次側 ΔP 控制、漏液警報切斷連動，以及無塵室壓差追蹤閥反應速度</small></li>
</ul>
</section>

<section>
<h3>L5 整合系統測試（IST）檢查清單與現場風險管制</h3>
<ul class="chk">
  <li><b>滿載熱負載燒機（Heat Load / Soak Test）</b><small>以假負載維持目標設計負載（如 100%）連續穩定運轉（常見 4–24 小時 <span class="tag">依案場</span>），確認熱像儀溫場無局部過熱與設備散熱極限</small></li>
  <li><b>全廠雙迴路斷電測試（Pull-the-Plug）</b><small>模擬市電雙迴路全斷，驗證電力、蓄冷放冷與冰水機快重啟全自動無縫銜接</small></li>
  <li><b>單點故障（SPOF）測試</b><small>切斷 2N 單路電源或模擬單台主機／水泵／CDU／控制盤斷電，驗證冗餘系統全額接管且 IT 環境不超標</small></li>
  <li><b>消防與 EPO 緊急連鎖</b><small>模擬火警與 EPO 動作，驗證空調停機、防火／排煙風門與洩壓機制依 Cause &amp; Effect 矩陣動作（消防與電氣細節請相關專業另行審查）</small></li>
</ul>
</section>

<section>
<h3>實戰劇本：全廠雙迴路斷電（Pull-the-Plug）時間軸與觀察重點</h3>
<p>以下是大型 AI／高密度資料中心在 L5 IST 最關鍵的「全廠雙迴路斷電＋發電機併聯＋蓄冷放冷＋冰機快重啟」典型時間軸腳本（實際秒數依各案場設備規格與 BOD 而定，電力切換細節請電氣專業另行審查）：</p>
<ol class="flow">
  <li><b>T = 0 s（觸發雙迴路市電切斷）</b>切斷市電 A/B 進線總開關；IT／假負載核心電力與關鍵控制盤（BMS、CDU、關鍵閥門）由 UPS 電池瞬間無縫撐住，記錄各泵浦／風機是否因非 UPS 供電而停機，以及止回閥關閉有無劇烈水錘。</li>
  <li><b>T = 10–30 s（發電機啟動併聯與 ATS 切換）</b>緊急發電機自動啟動並於規定時間內達額定電壓頻率，ATS 切換至發電機供電；確認非中斷冷卻迴路（如由 UPS 或發電機優先饋線供電之末端風牆 FWU／CDU 泵浦）持續維持循環。</li>
  <li><b>T = 30 s – 數分鐘（蓄冷槽 TES 放冷接續空窗期）</b>在冰水主機尚未重啟前，蓄冷槽自動切換為「放冷模式（Discharge）」，釋放低溫冰水供給機房 FWU 與 CDU 一次側，防止冷通道與晶片供水溫度飆升。業主須緊盯蓄冷槽出水溫度斜率與末端壓差是否平穩。</li>
  <li><b>T = 1–5 min（冰水機快速重啟與依序加載）</b>發電機母線穩定後，EMS／BMS 依「先冷卻水泵／水塔風機 → 再冰水泵 → 最後冰水機」的電力步階順序（Load Stepping）逐台啟動冰水機（具 Fast Restart 功能者於規定時間內恢復製冷），確認未觸發發電機過載或主機高壓／低流量跳脫。</li>
  <li><b>T + 15–30 min（系統恢復穩態與市電復歸切換）</b>確認冰水供水與 TCS 液冷溫度完全回穩至設定點，蓄冷槽停止放冷並視策略回充；隨後執行市電恢復（Re-transfer）測試，驗證系統再次平順切回市電運轉且無設備異常跳機。</li>
</ol>
</section>

<section>
<h3>假負載佈置陷阱與高頻率趨勢紀錄（Trend Log）判讀</h3>
<ul>
  <li><b>現場佈置陷阱防範</b>：IST 開測前業主代表須實地巡視假負載區：確認沒有把 500 kW 假負載的熱風直接吹向天花板回風溫度感測器（會騙使 CRAH 誤判滿載而過早全速）、確認熱通道封閉門板無漏風縫隙、確認測試期間走道無臨時堆放易燃包裝材。</li>
  <li><b>高頻率 Trend Log 判讀</b>：L4/L5 測試期間 BMS 必須開啟高頻率紀錄（例如每 10–30 秒一筆 <span class="tag">經驗值</span>），事後不可只看「測試結束時的單一截圖」，必須調閱完整波形確認斷電瞬間最大溫度過衝（Overshoot）、閥門切換瞬間的壓力突波（Surge）與恢復穩態所需時間。</li>
</ul>
<div class="call warn">
  <b>蓄冷放冷時間驗算提醒</b>
  若蓄冷槽設計為滿載支撐 10 分鐘，則在 L5 Pull-the-Plug 時不可只測「2 分鐘就手動恢復市電」，必須讓蓄冷槽真實放冷直到冰水主機完成快重啟並達到 100% 冷量接管為止，驗證「冷量銜接無斷層」。
</div>
</section>

<section>
<h3>驗收合格標準、Class A 缺失歸零與移交門檻</h3>
<dl class="spec">
  <dt>量化驗收基準</dt>
  <dd>IT 進風溫濕度維持於 ASHRAE TC 9.9 建議範圍（或案場 BOD 規範），液冷 TCS 供水溫度與壓差穩定於規格容許內，斷電恢復曲線符合 OPR 要求</dd>
  <dt>缺失關閉鐵律</dt>
  <dd>所有影響安全、備援切換與核心冷卻功能之 <b>Class A（一級）缺失必須 100% 關閉</b>，始得簽發移交證書；次要缺失（Class B/C）列入限期改善清單並保留對應尾款</dd>
  <dt>最終 Cx 報告</dt>
  <dd>彙整 L1–L5 所有簽認表單、TAB 定版報告、高頻率 Trend Log 波形圖、熱像儀紀錄與 Issues Log 結案證明，成為正式 Cx 最終報告</dd>
</dl>
<p class="src">出處：ASHRAE Guideline 0；ASHRAE Guideline 1.1；ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》；業主方資料中心 L4–L5 IST 驗收實務。</p>
</section>`,

/* ============================== 維運故障（季後測試與結案） ============================== */
ops:`
<section>
<h3>Cx 結案移交與 Day-1 運轉基準線建立</h3>
<p>L5 IST 簽認移交不代表 Commissioning 任務結束。L4/L5 期間取得的高頻率 BMS Trend Log、各負載點實測 PUE、主機 Approach 與斷電復歸時間波形，是維運團隊建立 <b>SOP（標準作業程序）與 EOP（緊急應變程序）</b> 的黃金基準。</p>
<ul>
  <li><b>維運跟隨學習（O&amp;M Shadowing）</b>：業主維運團隊須於 L4/L5 全程參與見證，實際演練異常警報排除、手動強制復歸與故障後設備重啟順序。</li>
  <li><b>Day-1 基準線封存</b>：將 L5 測得之各負載率下之設備頻率、壓差、溫差與能效數據封存為 Day-1 Baseline，作為日後系統老化與故障診斷對照依據。</li>
</ul>
</section>

<section>
<h3>季節性延後測試（Seasonal / Off-Season Testing）計畫與執行</h3>
<ul>
  <li><b>為何需要季節性測試</b>：資料中心若於冬季完工交機，室外濕球溫度遠低於夏季設計極值，冷卻水塔與冰水機無法驗證高濕球散熱極限；反之若於夏季交機，則無法在現場實測冬季低溫環境下「水側自然冷卻（Water-side Economizer）自動切換與防凍保護」。</li>
  <li><b>業主方合約與排程控管</b>：對於因氣候限制而延後至交機後第一個夏季或冬季執行之測試項目，須於移交前明確列入 <b>Seasonal Testing 清單</b>，約定測試時間窗口、CxA 見證權責與對應保固／尾款保留條件，避免包商交機後失聯。</li>
</ul>
</section>

<section>
<h3>Cx Issues Log 結案追蹤與保固期滿前檢核（End-of-Warranty Review）</h3>
<ul>
  <li><b>移交後缺失追蹤</b>：對於移交時允許暫緩之 Class B/C 缺失，業主主管須每週追蹤包商進場銷案進度，未完成前不得核退工程保留款。</li>
  <li><b>保固期滿前 1–2 個月總體檢</b>：由 CxA 會同維運團隊執行 <b>End-of-Warranty Review</b>，調閱全年運轉 Trend Log、警報歷史與維修紀錄，盤點是否有隱藏性控制缺陷、感測器漂移或閥門內漏，於保固屆滿前正式發函要求原廠免費修復。</li>
</ul>
</section>

<section>
<h3>Re-commissioning 與 Ongoing Cx（持續性調適）</h3>
<ul>
  <li><b>Re-commissioning（重新調適）</b>：系統投入營運後，若發生大規模 IT 機櫃擴容、氣冷機房局部改裝液冷（CDU/TCS）、BMS 控管策略大改版或 PUE 持續惡化，須針對受影響範圍重新執行簡化版 L4/L5 驗證。</li>
  <li><b>Ongoing Cx（持續性調適）</b>：結合 BMS 與故障偵測診斷（FDD）工具，持續比對即時能耗與設計模型，自動抓出三通閥內漏、冷卻水塔接近溫度（Approach）惡化或盤管同時加熱又冷卻（Simultaneous Heating and Cooling）等隱性浪費。</li>
</ul>
</section>

<section>
<h3>常見 Cx 遺留問題與維運對策</h3>
<div class="scroll"><table class="stack">
<thead>
  <tr><th>常見 Cx 遺留問題</th><th>營運期間潛在風險</th><th>業主維運對策</th></tr>
</thead>
<tbody>
  <tr>
    <td><b>L4/L5 測試時的手動強制（Override）未復原</b></td>
    <td>設備無法隨負載自動加減載、泵浦長期全速耗電或保護聯鎖失效</td>
    <td>L5 結束後立即執行 BMS 全點位 Override 清單盤點並全數歸零（Release to Auto）</td>
  </tr>
  <tr>
    <td><b>換季 Free Cooling 切換邏輯未經實際驗證</b></td>
    <td>春秋換季時冰機與板熱頻繁切換震盪，甚至觸發低水溫保護跳機</td>
    <td>於第一個冬季／換季期執行 Seasonal Cx，實測切換遲滯區間（Deadband）與閥門動作時間</td>
  </tr>
  <tr>
    <td><b>大量無效警報（Nuisance Alarms）未清理</b></td>
    <td>值班人員產生「警報疲勞」，忽略真正致命的跳機或漏液前兆</td>
    <td>於試營運初期執行警報合理化（Alarm Rationalization），調整延遲時間與死區設定</td>
  </tr>
  <tr>
    <td><b>假負載測試後殘留臨時盲板或未復原閥位</b></td>
    <td>局部機房冷卻支管無流量或過濾器在正式上線後頻繁堵塞</td>
    <td>核對 L5 復原檢查表（Restoration Checklist），現場見證臨時管件拆除與所有閥門復位</td>
  </tr>
</tbody>
</table></div>
<p class="src">出處：ASHRAE Guideline 0（Ongoing Commissioning 與保固期檢核）；ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」、「HVAC Commissioning」。</p>
</section>`
});
