/* Commissioning L1–L5：工程分頁（設計選型 / 送審審查 / 施工安裝 / 測試試車 / 維運故障） */
HV.eng('flowcx',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>Cx 設計階段介入：OPR 與 BOD 對齊</h3>
<p>Commissioning（Cx）依 ASHRAE Guideline 0 的定義始於設計初期，而非施工末期。設計階段由業主與 CxA（Commissioning Authority）共同建立 <b>OPR（Owner's Project Requirements）</b>，並審查設計團隊的 <b>BOD（Basis of Design）</b> 是否完整回應 OPR 的可靠度、冗餘、能效與可維護性要求。</p>
<dl class="spec">
<dt>OPR 業主需求文件</dt><dd>定義可用度等級（Tier III/IV）、斷電容許中斷時間、設計 IT 負載、PUE/WUE 目標與分段擴充策略</dd>
<dt>BOD 設計基礎文件</dt><dd>說明冷源架構、N+1 / 2N 配置、蓄冷時間計算、液冷與氣冷比例及控制邏輯原則</dd>
<dt>Cx 設計審查重點</dt><dd>確認圖說已預留「可測試性（Testability）」：旁通迴路、假負載介面、感測器校正點與獨立隔離閥</dd>
</dl>
</section>

<section><h3>為測試而設計：旁通迴路與假負載介面</h3>
<ul>
<li><b>冷源測試旁通迴路</b>：冰水主機與冷卻水系統若須在 IT 機櫃進駐前單獨進行高負載測試，可於一次側或二次側幹管預留臨時熱交換或假負載連接法蘭（含隔離閥與盲板）。</li>
<li><b>液冷假負載介面（CDU / TCS）</b>：高密度 AI 資料中心建議於 CDU 二次側分歧管（Manifold）預留快速接頭或法蘭介面，供液冷加熱負載車（Liquid Load Bank）直接接入模擬晶片發熱。</li>
<li><b>無塵室測試條件</b>：無塵室在未裝設製程機台前，應考量製程排氣（Exhaust）替代風量或臨時負載平衡方式，避免無法驗證 MAU 與壓差控制極限。</li>
</ul>
</section>

<section><h3>假負載配置原則與電水容量預留</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>假負載類型</th><th>適用測試對象</th><th>配置與設計注意</th></tr></thead>
<tbody>
<tr><td><b>風冷式電熱假負載（Air-Cooled Load Bank）</b></td><td>CRAH、FWU、In-Row、冷熱通道氣流與溫場驗證</td><td>單台常見 100–500 kW <span class="tag">經驗值</span>；須模擬機櫃進排風方向並保留臨時電源插座盤</td></tr>
<tr><td><b>水冷／液冷假負載（Liquid Load Bank）</b></td><td>CDU、二次側 TCS 迴路、高溫水散熱系統</td><td>須含電加熱器、流量計、溫度計與自動超溫切斷；流體須與案場（如 PG25）相容</td></tr>
<tr><td><b>主機測試用熱源（混合熱水／蒸汽）</b></td><td>大型冰水主機高負載測試（無足夠室內假負載時）</td><td>須計算臨時電容量與接管壓損，並確保不污染正式冰水系統水質</td></tr>
</tbody></table></div>
<div class="call tip"><b>臨時電力不要忘記算</b>假負載本身消耗大量電力（例如 2,000 kW 假負載幾乎等同該區 IT 滿載用電），設計與規劃測試時須確認臨時變壓器、PDU／配電盤饋線及發電機在 L5 IST 時能同步承載（電氣部分請相關專業另行審查）。</div>
</section>

<section><h3>測試分區（Phased Commissioning）與隔離閥設計</h3>
<ul>
<li>大型資料中心常分期（Phase 1 / Phase 2）上線，設計時應在空調水系統、TCS 液冷幹管及電力匯流排之間設置<b>雙隔離閥（Double Block and Bleed）</b>或盲板法蘭。</li>
<li>確保 Phase 1 進行 L5 帶電測試或正式營運時，Phase 2 的施工、試壓沖洗與 L2/L3 測試可安全隔離，不致誤觸發 Phase 1 跳機或水壓波動。</li>
</ul>
</section>

<section><h3>常見設計錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>圖面未預留假負載臨時電源與接管空間</td><td>L4/L5 無法執行滿載測試，只能低載草率驗收</td><td>設計階段即於機房預留假負載接電盤與管路盲板法蘭</td></tr>
<tr><td>未規劃分期隔離閥</td><td>二期施工沖洗或試壓干擾一期營運</td><td>分期介面設雙隔離閥與獨立洩水排氣點</td></tr>
<tr><td>控制說明（SOO）與現場圖面邏輯矛盾</td><td>L4 FPT 時程式一直改寫、Cx 進度嚴重延誤</td><td>設計階段由 CxA 審查控制說明書（Sequence of Operations）</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 0（The Commissioning Process）；ASHRAE Guideline 1.1（HVAC&amp;R Technical Requirements for the Commissioning Process）；Uptime Institute Tier Standard: Operational Sustainability 通則。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>Cx 計畫書與廠商送審文件清單</h3>
<p>業主方與 CxA 在施工與測試前，須審查總包商與各系統廠商提送的 Cx 相關文件，確保測試方法與驗收標準無模糊空間。</p>
<ul class="chk">
<li>總體 Commissioning Plan（含組織架構、L1–L5 時程、Hold Point 定義與缺失管理 Issue Log 規則）</li>
<li>L1 出廠見證測試（FAT）計畫書與測試項目表（冰水機、CDU、大型 AHU/FWU、配電盤等）</li>
<li>L2 靜態安裝查驗表（Pre-functional Checklists）各設備範本</li>
<li>L3 原廠 Start-up 程序書與 TAB 執行計畫書（見 <a href="#flowtab/review">TAB 送審審查</a>）</li>
<li>L4 功能性能測試（FPT）逐項測試腳本（Test Scripts），含輸入條件、預期反應與合格門檻</li>
<li>L5 整合系統測試（IST）總體劇本（含假負載配置圖、電力切換時序與安全應變計畫）</li>
</ul>
</section>

<section><h3>L1–L4 測試腳本（Test Scripts）審查重點</h3>
<ul class="chk">
<li>每個測試腳本皆明確定義：<b>前置條件、測試步驟、預期系統反應、量化合格標準（Pass/Fail Criteria）</b></li>
<li>控制邏輯測試不僅驗證「正常動作」，須包含「感測器斷線／超限、通訊中斷、單機跳脫、復電重啟」等異常工況</li>
<li>BMS 點表與警報優先權（Critical / Major / Minor）與 SOO 設計文件完全一致</li>
<li>所有量測驗證儀器（溫度計、壓差計、熱像儀、功率計）具備有效校正報告</li>
</ul>
</section>

<section><h3>L5 IST 整合測試腳本與風險評估審查</h3>
<ul class="chk">
<li><b>跨專業協調矩陣（Cause &amp; Effect Matrix）</b>：清楚列出火警、EPO、市電斷電、漏液警報觸發時，空調、液冷、電力與消防各系統的連動順序（電氣與消防部分請相關專業另行審查）</li>
<li><b>假負載配置計畫</b>：標示假負載擺放位置、單機容量、總熱負載比例（25 / 50 / 75 / 100%）、臨時電纜路徑與散熱／排水安全保護</li>
<li><b>風險評估與應變計畫（Risk &amp; Contingency Plan）</b>：執行 Pull-the-Plug 斷電測試前，須明確定義「何種情況立即中止測試（Abort Criteria）」及手動復歸救援程序</li>
</ul>
</section>

<section><h3>常見缺漏與審查意見寫法</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>意見範例（業主口吻）</th></tr></thead>
<tbody>
<tr><td>L4 FPT 腳本只有「正常啟停」，無故障切換</td><td>所送冰水機／CDU 功能測試腳本僅涵蓋正常啟停，未見單機故障跳脫後備援機自動接管及溫度恢復測試步驟，請補充異常工況測試劇本。</td></tr>
<tr><td>測試合格標準寫「運轉正常」無量化值</td><td>腳本中多處驗收標準僅記載「正常運轉」，未明確訂定水溫控制誤差（如 ±0.5 K）、切換時間上限及壓差門檻，請依規格量化修正。</td></tr>
<tr><td>L5 IST 缺少中止條件與安全措施</td><td>L5 斷電整合測試計畫書未見測試中止準則（Abort Criteria）及假負載高溫保護處置程序，請補充風險評估及安全應變計畫。</td></tr>
<tr><td>未附 Hold Point 簽認流程</td><td>Cx 計畫書未明確定義 L2 至 L3 及 L4 至 L5 間之 Hold Point 停檢點簽認權責，請補充說明。</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 0；ASHRAE Guideline 1.1；業主方資料中心 Cx 送審審查實務。</p>
</section>`,

/* ============================== 施工安裝 ============================== */
build:`
<section><h3>施工期 Cx 工作流程與角色分工</h3>
<ol class="flow">
<li><b>L1 出廠見證與出貨放行（HP1）</b>設備於工廠完成 FAT 測試並簽認後才可運抵工地。</li>
<li><b>進場開箱與 L2 表格建立</b>設備到場時核對型號、保壓與外觀，建立設備專屬編號（Asset Tag）與 L2 查驗表。</li>
<li><b>施工中配合查驗</b>於保溫覆蓋前、管路封閉前完成水壓試驗、沖洗清潔與隱蔽工程確認。</li>
<li><b>L2 靜態查驗簽認（HP2 / Red-Tag）</b>確認配管、接線、保護元件與維修空間 100% 完成，解除停檢限制。</li>
<li><b>移交 L3 原廠 Start-up</b>設備具備安全送電與試運轉條件，由原廠技師進場開機。</li>
</ol>
</section>

<section><h3>L2 靜態檢查（Red-Tag / Pre-functional Checklists）</h3>
<ul>
<li><b>機械與配管</b>：設備水平度與避震限位完成、配管設獨立支撐（不壓迫法蘭）、Y 型過濾器已清潔、感測器套管與測壓孔完整、流體方向正確。</li>
<li><b>電氣與控制</b>：絕緣阻抗測試合格、相序確認、VFD 參數與保護設定核對、控制線號牌清楚且接線緊固（電氣部分請相關專業另行審查）。</li>
<li><b>安全與標示</b>：設備銘牌與 Asset Tag 編號牌已掛設、管路流向箭頭標示完成、安全閥排放管引至室外安全處。</li>
</ul>
</section>

<section><h3>Hold Point 管理與缺失追蹤（Issue Log）</h3>
<div class="call hold"><b>嚴禁跳級測試（Bypassing Hold Points）</b>工程趕工時最常發生「L2 管路尚未徹底沖洗或濾網未裝，就急著送電跑 L3 單機試車」，結果導致水泵軸封磨損、板熱／冷板堵塞或控制閥卡死。任何 Hold Point 未經 CxA 與業主代表簽認，不得進入下一階段。</div>
<ul>
<li><b>Issue Log 分級管理</b>：測試過程發現的所有缺失須即時登錄於 Cx Issue Log（含照片、責任廠商、風險等級與預計完成日），重大缺失未關閉前不得簽認該階段完成。</li>
</ul>
</section>

<section><h3>L3 原廠 Start-up 前的現場就緒條件</h3>
<ul>
<li>確認冷源、熱負載或臨時循環水已就位（不可乾轉水泵或無冷卻水啟動冰水機）。</li>
<li>油加熱器（如有）已依原廠手冊提前通電預熱（常見 12–24 小時 <span class="tag">依型錄</span>）。</li>
<li>確認緊急停機按鈕（EMO）、漏液偵測器與機房通風聯鎖已測試有效，保障現場人員安全。</li>
</ul>
</section>

<section><h3>常見施工與 Cx 配合缺失</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>缺失</th><th>後果</th></tr></thead>
<tbody>
<tr><td>趕工未完成 L2 查驗即偷開 L3 設備</td><td>逆轉燒毀、異物打傷葉輪、保固爭議</td></tr>
<tr><td>缺失未登入 Issue Log，口頭交代了事</td><td>到 L5 IST 時舊問題集體爆發，無法追責</td></tr>
<tr><td>感測器未校正或安裝位置錯誤（如測溫套管無導熱膏）</td><td>L4 測試 PID 控制震盪，誤以為主機故障</td></tr>
<tr><td>施工粉塵未清理即啟動空調 / FFU</td><td>新安裝的 HEPA 與盤管瞬間髒污堵塞</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 0；ASHRAE Guideline 1.1；現場 Cx 執行與施工管理實務。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>L1–L5 測試架構與 Hold Point 總表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>階段</th><th>核心驗證內容</th><th>主導／見證</th><th>進入下一級 Hold Point</th></tr></thead>
<tbody>
<tr><td><b>L1 FAT</b></td><td>原廠性能曲線、能力、COP、耐壓與出廠邏輯</td><td>原廠／業主、CxA</td><td>FAT 報告簽認，嚴重缺失結案後出貨</td></tr>
<tr><td><b>L2 安裝查驗</b></td><td>靜態安裝、水平、試壓沖洗、配線與安全空間</td><td>MEP／監造、CxA</td><td>L2 Checklists 100% 簽認（Red-Tag 解除）</td></tr>
<tr><td><b>L3 單機與 TAB</b></td><td>原廠 Start-up、保護設定、全系統風水量 TAB</td><td>原廠、TAB／CxA</td><td>Start-up 與 TAB 報告核可，單體無異常</td></tr>
<tr><td><b>L4 FPT</b></td><td>子系統自動控溫／控壓、序控加減載、故障切換、BMS</td><td>CxA／MEP、自控</td><td>FPT 腳本全數通過，假負載與安全檢查就緒</td></tr>
<tr><td><b>L5 IST</b></td><td>跨專業整合：斷電復電、滿載燒機、消防聯動、N+1/2N 韌性</td><td>CxA／全專業、業主</td><td>IST 劇本通過、一級缺失歸零，正式移交</td></tr>
</tbody></table></div>
</section>

<section><h3>L3 單機啟動與 L4 功能性能測試（FPT）檢查清單</h3>
<ul class="chk">
<li>L3 原廠 Start-up 報告完整記錄運轉電流、電壓、油壓、振動、Approach 與保護跳脫設定值</li>
<li>L3 TAB 完成全系統平衡並鎖定 Memory Stop 與標記線（詳見 <a href="#flowtab/test">TAB 測試試車</a>）</li>
<li>L4 BMS 點對點測試完成：AI/AO/DI/DO 讀值精度、硬接點狀態、強制覆寫與警報延時正確</li>
<li>L4 控制迴路穩定度（PID Tuning）：在 25% / 50% / 75% / 100% 階躍負載變動下，供水溫度／送風溫度／壓差無劇烈震盪</li>
<li>L4 備援切換測試：模擬主運轉泵浦、CDU 或冰水機故障訊號，確認備援機在規定時間內自動啟動並維持系統穩定</li>
</ul>
</section>

<section><h3>L5 整合系統測試（IST）典型測試劇本</h3>
<ul class="chk">
<li><b>滿載熱負載測試（Heat Load / Soak Test）</b>：使用假負載將機房推升至設計負載（如 100%）連續穩定運轉（常見 4–24 小時 <span class="tag">依案場</span>），確認溫度場、PUE 與設備散熱極限</li>
<li><b>市電全斷（Pull-the-Plug）測試</b>：切斷市電進線，驗證 UPS 供電、發電機啟動併聯、冰水機／CDU／水泵依序重啟時間，以及蓄冷水槽能否撐過冷量空窗期</li>
<li><b>單點故障（Single Point of Failure）測試</b>：切斷單迴路電源（2N 系統中切斷 A 路或 B 路）或單台設備跳機，驗證另一路全額接管且 IT 進風溫度不超標</li>
<li><b>消防與緊急切斷連鎖</b>：模擬火警／EPO 動作，驗證防火風門關閉、排煙風機動作與相關空調／液冷設備依 Cause &amp; Effect 矩陣停機（消防與電氣部分請相關專業另行審查）</li>
</ul>
</section>

<section><h3>熱負載不足時的假負載與分段測試策略</h3>
<ul>
<li>若案場電力或假負載總容量無法一次達到全棟 100% 負載，常見做法為<b>分區滿載測試（Zone-by-Zone Full Load）</b>，將假負載集中於單一機房模組驗證末端與空調容量，再搭配冷源分台滿載驗證主機能力。</li>
<li>水側測試應於測試期間同步開啟 BMS 高頻率趨勢紀錄（Trend Log，如每 10–60 秒一筆 <span class="tag">經驗值</span>），事後檢視溫度恢復曲線與瞬間壓差衝擊。</li>
</ul>
</section>

<section><h3>驗收合格標準與移交門檻</h3>
<dl class="spec">
<dt>量化基準</dt><dd>IT 進風溫濕度維持於 ASHRAE TC 9.9 建議範圍（或案場 BOD 規範），液冷供水溫度與壓差穩定於規格容許內</dd>
<dt>缺失關閉原則</dt><dd>影響系統安全、備援切換或核心功能的 Class A（一級）缺失必須 100% 關閉，始得簽發移交證書；次要缺失（Class B/C）列入限期改善清單</dd>
<dt>最終報告</dt><dd>彙整 L1–L5 所有簽認表單、TAB 報告、Trend Log 與 Issue Log 結案紀錄成為 Cx 最終報告</dd>
</dl>
<p class="src">出處：ASHRAE Guideline 0；ASHRAE Guideline 1.1；ASHRAE TC 9.9《Thermal Guidelines for Data Processing Environments》；業主方資料中心 L1–L5 IST 驗收實務。</p>
</section>`,

/* ============================== 維運故障 ============================== */
ops:`
<section><h3>從 Cx 移交到維運：Cx 報告與趨勢基準</h3>
<p>L5 IST 結束不代表 Commissioning 畫下句點。Cx 期間錄製的 BMS 高頻率 Trend Log、各設備效率基準與斷電切換波形，是維運團隊建立 <b>SOP（標準作業程序）與 EOP（緊急應變程序）</b> 的唯一真實依據。</p>
<ul>
<li>維運團隊應於 L4/L5 期間全程參與見證（Shadowing），熟悉故障切換後的復歸步驟與警報解除順序。</li>
<li>將 L5 測得之各負載點 PUE、主機 Approach、泵浦與風機頻率存為「Day-1 基準線」。</li>
</ul>
</section>

<section><h3>Seasonal Cx（季節性測試）與保固期滿前檢核</h3>
<ul>
<li><b>跨季測試（Seasonal / Off-Season Cx）</b>：若交機時正值冬季，冷卻水塔與冰水機無法在夏季極端濕球條件下滿載測試（或反之夏季無法測冬季自然冷卻 Free Cooling 切換），應於交機後第一個極端季節進行補測與調適。</li>
<li><b>保固期滿前審查（End-of-Warranty Review）</b>：在設備保固屆滿前 1–2 個月，由 CxA 或維運團隊調閱全年運轉趨勢與警報歷史，找出隱藏性缺陷並要求原廠於保固內修復。</li>
</ul>
</section>

<section><h3>Re-commissioning / Retro-commissioning 時機</h3>
<ul>
<li><b>Re-commissioning（重新調適）</b>：已完成 Cx 的建築／資料中心，當發生大規模 IT 擴容、液冷改裝、控制程式大改版或長期運轉能耗（PUE）惡化時，重新執行 L4/L5 驗證。</li>
<li><b>Ongoing Cx（持續性調適）</b>：利用 BMS 與能源管理系統的自動故障偵測與診斷（FDD），持續比對實際能耗與設計模型，及早發現閥門內漏、感測器漂移或序控失效。</li>
</ul>
</section>

<section><h3>常見 Cx 遺留問題與維運對策</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見遺留問題</th><th>可能影響</th><th>維運對策</th></tr></thead>
<tbody>
<tr><td><b>測試時臨時強制（Override）點位未復原</b></td><td>系統無法自動加減載、長期高耗電或保護失效</td><td>L5 結束後與定期巡檢時，清查 BMS 所有手動強制（Manual / Override）清單並歸零</td></tr>
<tr><td><b>季節切換邏輯未經實際高低溫驗證</b></td><td>換季時水側自然冷卻（Free Cooling）頻繁切換震盪</td><td>安排 Seasonal Cx 現場驗證切換遲滯區間（Deadband）與閥門動作時間</td></tr>
<tr><td><b>警報設定過度靈敏（Nuisance Alarms）</b></td><td>值班人員「警報疲勞」而忽略真正致命的故障</td><td>依運轉初期趨勢重新整理警報等級與延遲時間（Alarm Rationalization）</td></tr>
<tr><td><b>假負載測試後殘留臨時盲板或異物</b></td><td>局部支管無流量或過濾器頻繁堵塞</td><td>核對 L5 復原檢查表（Restoration Checklist），確認臨時管件拆除與閥門復位</td></tr>
</tbody></table></div>
<p class="src">出處：ASHRAE Guideline 0（Ongoing Commissioning 與保固期檢核）；ASHRAE Handbook—HVAC Applications「Operation and Maintenance Management」、「HVAC Commissioning」。</p>
</section>`
});
