/* 無塵室驗證 ISO 14644：工程分頁 */
HV.eng('flowcert',{

/* ============================== 設計選型 ============================== */
design:`
<section><h3>驗證基準定義：ISO 等級與三態設定</h3>
<p>無塵室設計書（BOD）與規格書在設計初期即須鎖定「在哪一個佔用狀態下，要達到哪一個 ISO 等級與粒徑」。若未寫明三態（Occupancy States），施工驗收時極易因製程設備與人員是否進場而產生合約爭議。</p>
<dl class="spec">
<dt>As-Built（空態）</dt><dd>機電與建築本體完工運轉，無製程設備與人員；通常作為 MEP 統包商之完工驗收基準</dd>
<dt>At-Rest（靜態）</dt><dd>製程機台就位且局部排氣運轉，無人員作業；常見為無塵室廠務系統交機基準 <span class="tag">依案場</span></dd>
<dt>Operational（動態）</dt><dd>機台與操作人員依正常生產程序運作；通常由業主製程/環安衛團隊或第三方進行認證</dd>
<dt>目標粒徑</dt><dd>須明確指定判定粒徑（例如 ISO 5 常驗 ≥0.3 / ≥0.5 μm，半導體高階製程可能要求 ≥0.1 μm）<span class="tag">依案場</span></dd>
</dl>
</section>

<section><h3>潔淨室分區與採樣點佈置規劃</h3>
<ul>
<li><b>分區原則</b>：不同 ISO 等級、不同氣流型態（單向流 vs 非單向流）或實體隔間，須分別獨立計算面積 A 與最小採樣點數 N<sub>L</sub>。</li>
<li><b>點位均勻分佈</b>：ISO 14644-1:2015 規定依面積 A 查 Table A.1 決定 N<sub>L</sub>，將房間劃分為 N<sub>L</sub> 個等面積網格，於各網格代表位置採樣；關鍵製程區（如機台裝載口）可額外增加指定採樣點。</li>
<li><b>單向流採樣高度</b>：通常於工作面高度（約離地 0.8–1.2 m）採樣，且採樣探頭朝向氣流方向（等速採樣）。</li>
<li><b>大面積計算</b>：當單一潔淨區面積超過 1,000 m² 時，採樣點數公式為 <code>N_L = ⌈27 × (A / 1,000)⌉</code>。</li>
</ul>
</section>

<section><h3>關鍵物理性能指標（ISO 14644-3 / IEST）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>性能項目</th><th>單向流（ISO 3–5 常見）</th><th>非單向流（ISO 6–8 常見）</th><th>設計注意</th></tr></thead>
<tbody>
<tr><td><b>氣流風速 / 換氣次數</b></td><td>面風速常見 0.35–0.45 m/s <span class="tag">經驗值</span></td><td>依等級常見 20–60+ ACH <span class="tag">經驗值</span></td><td>配合 <a href="#ffu">FFU</a> 覆蓋率與均勻度設定（常見 ±20% 以內）</td></tr>
<tr><td><b>壓差梯度</b></td><td>相鄰不同等級區間常見 10–15 Pa</td><td>同左，對非潔淨區維持正壓</td><td>搭配 <a href="#pressure">壓差控制</a>，考慮開門與排氣變動</td></tr>
<tr><td><b>HEPA/ULPA 洩漏</b></td><td>氣膠光度計掃描穿透率 ≤ 0.01%</td><td>同左（或依規格採 DPC 法）</td><td>設計須預留上游氣膠注入孔與均勻混合段</td></tr>
<tr><td><b>恢復時間（100:1）</b></td><td>不適用（單向流以沖刷為主）</td><td>常見要求 ≤ 15–20 分鐘 <span class="tag">經驗值</span></td><td>驗證系統稀釋污染物的能力，多於 At-Rest 測試</td></tr>
</tbody></table></div>
</section>

<section><h3>HEPA/ULPA 掃描測試與上游注入預留設計</h3>
<ul>
<li><b>上游氣膠注入點</b>：MAU / RCU 系統須於風機上游或靜壓箱預留氣膠（PAO/DEHS）發煙口及上游濃度取樣管，確保氣膠在抵達濾網前充分混合（均勻度通常要求 ±15% 以內）。</li>
<li><b>FFU 系統挑戰測試</b>：高架地板＋高架天花板（Plenum）配置下，若 FFU 數量龐大，設計時應規劃 Plenum 氣膠注入分區與獨立上游採樣口（Sampling Port），避免測試時需爬上天花板拆風管。</li>
<li><b>濾網選型對應</b>：確認濾網效率等級（H14 / U15 / U17 等，依 EN 1822 / IEST-RP-CC001）與氣膠測試方法匹配；ULPA 濾網在部分半導體案場禁用油性 PAO，須改採離散粒子計數器（DPC）法或固態氣膠（PSL），設計階段須定案。</li>
</ul>
</section>

<section><h3>常見設計與規劃錯誤</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>錯誤</th><th>後果</th><th>正確做法</th></tr></thead>
<tbody>
<tr><td>未區分 As-Built 與 At-Rest 驗收條件</td><td>機台進場產塵或排氣未開導致驗收爭議</td><td>合約與設計書明確定義 MEP 驗收態（As-Built 或 At-Rest）</td></tr>
<tr><td>Plenum 未預留上游氣膠取樣管</td><td>洩漏掃描時無法測得穩定 C<sub>up</sub>，測試停擺</td><td>設計圖面標示 Plenum 取樣口與注入閥位置</td></tr>
<tr><td>沿用 1999 版 √A 估算測試點數</td><td>大型無塵室採樣點數與工時低估（2015 版點數較多）</td><td>依 ISO 14644-1:2015 Table A.1 或大面積公式編列測試計畫</td></tr>
<tr><td>非單向流風口佈置死角</td><td>恢復時間測試超標或局部微粒累積</td><td>送回風口對角佈置，必要時做 CFD 氣流模擬</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 14644-1:2015（Classification of air cleanliness by particle concentration）、ISO 14644-3:2019（Test methods）；IEST-RP-CC006（Testing Cleanrooms）；ASHRAE Handbook—HVAC Applications「Clean Spaces」。風速、換氣次數與恢復時間為業界經驗值，依案場 BOD。</p>
</section>`,

/* ============================== 送審審查 ============================== */
review:`
<section><h3>驗證計畫書（Validation Protocol）送審清單</h3>
<p>無塵室驗證執行前，承包商或第三方驗證機構須提送驗證計畫書審查核可，缺項應退回補件。</p>
<ul class="chk">
<li>驗證範圍與分區圖：標明各區 ISO 等級、佔用狀態（As-Built / At-Rest / Operational）、面積及氣流型態</li>
<li>採樣點位平面圖：依 ISO 14644-1:2015 計算 N<sub>L</sub> 並標示各點編號與座標</li>
<li>微粒計數參數：目標粒徑、採樣器流量、單點最小採樣體積 V<sub>s</sub> 與採樣時間計算</li>
<li>ISO 14644-3 測試清單：氣流風速/換氣次數、壓差、HEPA 洩漏掃描、流向視覺化、恢復時間、溫濕度（依合約）</li>
<li>測試儀器清單與有效校正報告（Calibration Certificate，須可追溯至國家/國際標準）</li>
<li>不合格處理程序（OOS / Deviation）：明確定義局部超標或洩漏修補後之重測範圍</li>
</ul>
</section>

<section><h3>測試儀器校正與規格核對</h3>
<ul class="chk">
<li><b>光學粒子計數器（OPC）</b>：校正報告在效期內（通常 1 年內 <span class="tag">經驗值</span>），校正粒徑涵蓋規範要求之粒徑，且零計數測試（Zero Count）合格</li>
<li><b>氣膠光度計（Aerosol Photometer）</b>：具備有效校正，上游 100% 基準校正能力與測試氣膠（PAO/DEHS）對應</li>
<li><b>氣膠發生器（Aerosol Generator）</b>：產氣量與粒徑分佈符合測試風量需求（Laskin 噴嘴或熱發煙式，依風量選定）</li>
<li><b>微壓差計與風速計</b>：解析度須足夠（壓差計解析度建議 ≤ 1 Pa），具效期內校正證書</li>
</ul>
</section>

<section><h3>測試程序與判定標準核對</h3>
<ul class="chk">
<li>微粒計數採樣點數依 2015 版 Table A.1（≤ 1,000 m²）或公式（&gt; 1,000 m²）核對無誤</li>
<li>單點最小採樣體積 V<sub>s</sub> ≥ 2 L 且採樣時間 ≥ 1 分鐘；採樣管長度符合規範建議（避免過長造成大微粒沉降損失）</li>
<li>判定邏輯正確：ISO 14644-1:2015 要求<b>所有採樣點之平均濃度皆須 ≤ 等級上限</b>（不可再用 1999 版 UCL 掩蓋單點超標）</li>
<li>HEPA 掃描速度（通常 ≤ 5 cm/s，視探頭寬度與規格）與重疊率明確寫入程序</li>
</ul>
<div class="call std"><b>ISO 14644-1:2015 版重要變更</b>2015 版已取消 95% UCL（上信賴限）計算；只要有任一採樣點之濃度超過表列上限，即判為不合格，必須查明原因並排除後重測該點及相鄰受影響區域。</div>
</section>

<section><h3>常見缺漏與審查意見範例（業主口吻）</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>審查意見範例</th></tr></thead>
<tbody>
<tr><td>沿用 1999 版 √A 計算採樣點數</td><td>請貴公司依 ISO 14644-1:2015 Table A.1 重新核計各分區之最小採樣點數 N<sub>L</sub>，並更新採樣點位圖。</td></tr>
<tr><td>未計算單點最小採樣體積 V<sub>s</sub></td><td>未見目標粒徑之單點最小採樣體積 V<sub>s</sub> 計算說明，請依 V<sub>s</sub> = (20/C<sub>n,m</sub>)×1000 檢核並確認採樣時間不少於 1 分鐘。</td></tr>
<tr><td>儀器校正證書過期或缺少零計數</td><td>所附粒子計數器校正報告已逾效期，請更換效期內之合格儀器並補附零計數測試紀錄。</td></tr>
<tr><td>未說明 FFU 上游氣膠取樣方式</td><td>請補充 FFU 天花板 Plenum 上游氣膠注入均勻度確認方式及 C<sub>up</sub> 量測點位圖。</td></tr>
</tbody></table></div>
<p class="src">出處：ISO 14644-1:2015、ISO 14644-3:2019；IEST-RP-CC006；業主方無塵室驗證審查實務。儀器校正週期與掃描速度為經驗值，依規範。</p>
</section>`,

/* ============================== 施工與準備 ============================== */
build:`
<section><h3>施工清潔與氣密管制流程</h3>
<p>無塵室驗證失敗最常見的原因不是空調能力不足，而是施工殘留粉塵與建築氣密洩漏。必須在安裝末期建立分級清潔管制（Clean Construction Protocol）。</p>
<ol class="flow">
<li><b>土建濕式作業完成</b>粉刷、地坪自流平、矽利康填縫養生完成，禁止再有切割打鑿</li>
<li><b>空調風管與 Plenum 吹淨</b>風管擦拭清潔，開啟 MAU / 風機吹淨管路與靜壓箱殘塵</li>
<li><b>預濾網保護運轉</b>未裝終端 HEPA 前先以臨時中效濾網運轉換氣，過濾施工懸浮微粒</li>
<li><b>氣密與庫板收邊檢查</b>庫板接縫、穿牆套管、燈具與電氣盒氣密填縫完成</li>
<li><b>HEPA/ULPA 拆封安裝</b>進場檢視無破損後安裝，嚴禁施工人員觸碰濾紙</li>
<li><b>全面無塵室擦拭清潔</b>由上而下（天花板 → 牆面 → 機台表面 → 高架地板下與地板面）進行超純水/無塵布擦拭</li>
</ol>
</section>

<section><h3>預濾網保護、管路吹淨與粗清潔</h3>
<ul>
<li>施工期間不可過早安裝昂貴的終端 HEPA/ULPA 濾網，否則施工粉塵會使初壓損急速上升、壽命劇減。</li>
<li>高架地板下（Sub-fab / Return Plenum）在蓋板封閉前須徹底吸塵與濕擦，避免日後開啟 FFU 時捲起地面積塵。</li>
<li>所有進入潔淨區的設備與工具在進場前須經「擦拭清潔區（Wipe-down Area）」清潔。</li>
</ul>
</section>

<section><h3>HEPA/ULPA 安裝與框架氣密檢查</h3>
<ul>
<li>開箱前檢查外箱無撞擊受潮；開箱後拿取濾網只能握持鋁框，絕不可碰觸濾紙表面與摺痕。</li>
<li>安裝前清潔靜壓箱刀口（Knife-edge）或墊片接觸面（Gasket surface），確認無油污、毛邊或鋁屑。</li>
<li>液槽密封型（Gel-seal）濾網須確認膠槽連續無氣泡、無缺口，並將刀口均勻壓入膠槽到底。</li>
<li>壓條或夾具鎖固力矩均勻，避免濾網外框變形造成對角線漏風。</li>
</ul>
<div class="call hold"><b>HEPA 安裝與氣膠測試前</b>所有庫板打膠、風管封口及擦拭清潔必須完成並經監造確認，否則一旦開始氣膠測試或微粒採樣，施工污染會直接導致重測。</div>
</section>

<section><h3>常見施工缺失與對驗證的影響</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>施工缺失</th><th>對驗證的影響</th></tr></thead>
<tbody>
<tr><td>庫板穿牆管線套管未填縫</td><td>壓差無法建立、鄰室未過濾空氣倒灌導致微粒超標</td></tr>
<tr><td>HEPA 邊框墊片接縫錯位或未鎖緊</td><td>PAO/DOP 洩漏測試出現邊框線性洩漏，須拆裝重測</td></tr>
<tr><td>Plenum 內遺留施工垃圾或電線屑</td><td>FFU 啟動後持續吹出微粒，恢復時間與潔淨度不穩</td></tr>
<tr><td>過早撕除不鏽鋼或地板保護膜</td><td>人員走動磨耗產生大量大微粒（≥5.0 μm 超標）</td></tr>
</tbody></table></div>
<p class="src">出處：IEST-RP-CC006；NEBB《Procedural Standards for Certified Testing of Cleanrooms》；無塵室潔淨施工管理實務。</p>
</section>`,

/* ============================== 測試試車 ============================== */
test:`
<section><h3>ISO 14644 驗證前置條件</h3>
<p>現場驗證機構進場前，承包商須完成單機試車與基礎 <a href="#flowtab">TAB 風量平衡</a>，並確認下列前置條件：</p>
<ul class="chk">
<li>無塵室清潔完成並實施人員進場管制（著無塵服、人員數量受控）</li>
<li>MAU、RCU、FFU、製程排氣系統全數穩定運轉（通常建議連續運轉 24 小時以上進行系統自淨 <span class="tag">經驗值</span>）</li>
<li>驗證範圍內不再進行任何施工、焊接、打膠或搬運作業</li>
<li>氣膠發煙口、上游取樣口及壓差測孔已備妥</li>
<li>所有測試儀器之有效校正證書已於現場核對無誤</li>
</ul>
</section>

<section><h3>氣流風速、換氣次數與均勻度測試</h3>
<ul>
<li><b>單向流區（FFU 滿佈區）</b>：於濾網下游規定距離（常見 150–300 mm <span class="tag">依規範</span>）以多點熱線風速計或風速矩陣量測面風速，計算平均風速與均勻度（常見要求各點在平均風速 ±20% 以內）。</li>
<li><b>非單向流區（HEPA 風口）</b>：以風罩（Capture Hood）或風速法量測各送風口風量，加總後除以房間體積得換氣次數（ACH）。</li>
</ul>
</section>

<section><h3>HEPA/ULPA 安裝洩漏測試（PAO/DOP 掃描）</h3>
<ol class="flow">
<li><b>確認上游濃度 C<sub>up</sub></b>於濾網上游導入挑戰氣膠（常見濃度設定 10–20 μg/L 以上 <span class="tag">經驗值</span>），待穩定後設定光度計 100% 基準</li>
<li><b>執行濾紙與邊框掃描</b>探頭距濾網表面約 25 mm（1 inch），以不超過規定掃描速度（常見 ≤ 5 cm/s）重疊移動掃描整個濾面、濾框接縫與靜壓箱接縫</li>
<li><b>局部修補判定</b>若讀值超過 0.01%（或規格限值），須停留確認峰值；符合規範允許修補面積上限（常見單片 ≤ 3% 面積且修補點不超過規定大小）者可使用矽利康修補，超過則更換濾網並整片重測</li>
</ol>
<div class="call warn"><b>注意測試順序</b>必須先完成「風速平衡調整」與「HEPA 洩漏測試」，確認無漏且風量穩定後，才可進行最終的「微粒計數分級驗證」。</div>
</section>

<section><h3>壓差、氣流流向與恢復時間測試</h3>
<ul class="chk">
<li><b>壓差測試</b>：關閉所有門窗，依壓差梯度圖逐一量測相鄰空間壓差（常見 ≥ 10–15 Pa），確認高潔淨區對低潔淨區為正壓</li>
<li><b>氣流流向（煙霧測試）</b>：於門縫、傳遞窗、機台介面釋放無污染純水霧或微粒煙霧，錄影確認氣流由高潔淨區流向低潔淨區且無明顯渦流回捲</li>
<li><b>恢復時間測試（100:1 Recovery）</b>：於非單向流潔淨室人為發煙使微粒濃度達到目標上限的 100 倍以上，停止發煙後計時，量測濃度降至目標值（或 1% 起點值）所需時間，確認符合設計標準</li>
<li><b>溫濕度與輔助測試</b>：依合約測試空間溫度、相對濕度、照度與背景噪音</li>
</ul>
</section>

<section><h3>微粒計數驗證步驟與驗收判定</h3>
<ol class="flow">
<li><b>執行零計數檢查</b>測試前為 OPC 裝上零計數過濾器，確認儀器背景讀值合格</li>
<li><b>依點位圖逐點採樣</b>採樣探頭朝向氣流（等速採樣），單點體積 ≥ V<sub>s</sub>（且 ≥ 2 L）、時間 ≥ 1 分鐘；人為干擾須避開採樣口上風處</li>
<li><b>計算單點平均值</b>若同一點採樣多次，取該點算術平均值作為該點濃度</li>
<li><b>合格判定</b>所有採樣點之各目標粒徑濃度皆 ≤ ISO 14644-1:2015 Table 1 限值，即判定該分區通過分級驗證</li>
<li><b>簽發驗證報告</b>彙整所有原始數據、點位圖、儀器校正證書與異常修補紀錄，由測試人員、CxA 與業主三方簽認</li>
</ol>
<p class="src">出處：ISO 14644-1:2015、ISO 14644-3:2019；NEBB《Procedural Standards for Certified Testing of Cleanrooms》；IEST-RP-CC006。自淨運轉時間、掃描距離與速度為業界常見值，依案場規範。</p>
</section>`,

/* ============================== 維運與再驗證 ============================== */
ops:`
<section><h3>定期再驗證週期（ISO 14644-2）</h3>
<p>ISO 14644-2（Monitoring to provide evidence of cleanroom performance）強調以「風險評估」決定監測與再驗證頻率。一般無塵室常見參考週期如下（實際依業主品質系統、製程規範或法規如 GMP 要求）：</p>
<div class="scroll"><table class="stack">
<thead><tr><th>測試項目</th><th>ISO 5 及更嚴等級（參考）</th><th>ISO 6–8（參考）</th><th>說明</th></tr></thead>
<tbody>
<tr><td><b>微粒濃度測試</b></td><td>每 6 個月 <span class="tag">經驗值</span></td><td>每 12 個月 <span class="tag">經驗值</span></td><td>有連續微粒監測系統（FMS）者可依風險評估延長</td></tr>
<tr><td><b>壓差確認</b></td><td>連續監測 / 每日紀錄</td><td>連續監測 / 每日紀錄</td><td>確保氣流方向不逆轉</td></tr>
<tr><td><b>氣流風速 / 風量</b></td><td>每 12 個月 <span class="tag">經驗值</span></td><td>每 12 個月 <span class="tag">經驗值</span></td><td>確認 FFU 壓損增加未導致風量衰減</td></tr>
<tr><td><b>HEPA 洩漏掃描</b></td><td>每 12–24 個月或換濾網後</td><td>每 24 個月或換濾網後</td><td>動到濾網本體或框架即須重掃</td></tr>
</tbody></table></div>
</section>

<section><h3>連續微粒監測（FMS）警報與趨勢</h3>
<ul>
<li>關鍵製程區常設固定式微粒監測探頭（Facility Monitoring System, FMS），設定兩級門檻：<b>警戒限（Alert Level）</b>與<b>行動限（Action Level）</b>。</li>
<li>警戒限用於觀察趨勢偏移（例如濾網老化、人員動線頻繁）；行動限觸發時須立即排查原因並評估對產品良率之影響。</li>
<li>注意等速採樣管（Isokinetic Probe）及軟管彎曲半徑，避免管線折損導致 ≥5.0 μm 微粒沉降而產生假性低值。</li>
</ul>
</section>

<section><h3>異常排查表</h3>
<div class="scroll"><table class="stack">
<thead><tr><th>異常現象</th><th>可能原因</th><th>先檢查</th></tr></thead>
<tbody>
<tr><td><b>單點微粒數突升</b></td><td>附近 HEPA 濾網破損/邊框漏風、設備排氣漏氣、人員動作產生</td><td>先確認是否為單一區域或特定人員/機台旁；執行局部 PAO 洩漏掃描</td></tr>
<tr><td><b>全室微粒同步上升</b></td><td>MAU 外氣壓差不足、FFU 集體降頻或跳脫、室內正壓喪失</td><td>檢查壓差計數值、MAU 與 FFU 運轉狀態、大門或傳遞窗是否未關</td></tr>
<tr><td><b>壓差大幅下降</b></td><td>製程排氣量突然增加、門窗未密閉、MAU 補風量不足</td><td>核對製程排氣閥位與風量、門禁與互鎖狀態、MAU 中效濾網壓差</td></tr>
<tr><td><b>風速下降但壓差正常</b></td><td>FFU 或送風機濾網積塵阻塞、VFD 頻率被調降</td><td>檢查 FFU 運轉轉速/電流與預濾網、HEPA 壓差趨勢</td></tr>
</tbody></table></div>
</section>

<section><h3>觸發非計畫性再驗證之條件</h3>
<ul>
<li>更換任一片終端 HEPA/ULPA 濾網，或對濾網框架進行拆卸/重新填膠後（至少須重測該濾網洩漏與鄰近微粒）。</li>
<li>大型製程機台移入、移出、改機或新增大量局部排氣，改變室內氣流分佈時。</li>
<li>空調系統（MAU / RCU / FFU）進行重大維修、風機更換或風量平衡重新調整後。</li>
<li>無塵室長時間停機（如年度歲修斷電）重新復歸運轉前，須依程序進行自淨與再驗證。</li>
</ul>
<p class="src">出處：ISO 14644-2:2015（Monitoring to provide evidence of cleanroom performance related to air cleanliness by particle concentration）；ISO 14644-3:2019；ASHRAE Handbook—HVAC Applications「Clean Spaces」。再驗證週期為業界常見經驗值，依業主 SOP 或 GMP/SEMI 規範。</p>
</section>`
});
