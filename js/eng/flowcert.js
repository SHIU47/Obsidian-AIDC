/* 無塵室驗證 ISO 14644：工程分頁
   V4 樣板：圖解優先、重點先行、主動回想、重點收斂 */
HV.eng('flowcert',{

/* ============================== 驗收基準與三態 ============================== */
design:`
<div class="keys">
  <div><b>合約寫死狀態和粒徑</b>設計時就要寫清楚 As-Built、At-Rest、Operational 各由誰負責，以及要看哪些粒徑，避免互推責任。</div>
  <div><b>2015 版取消 95% UCL</b>全面改用 Table A.1 和 ⌈27 × (A ÷ 1,000)⌉ 算點數，而且「每一個採樣點」都不能超標。</div>
  <div><b>預留氣膠和上游採樣孔</b>FFU Plenum 要預留氣膠注入口和上游濃度採樣口；ULPA 不能用油性 PAO。</div>
</div>

<div class="nums">
  <div class="num"><b>⌈27×(A/1,000)⌉</b><span>大面積最小採樣點</span><small>A &gt; 1,000 m² 公式（ISO 14644-1:2015）</small></div>
  <div class="num"><b>≥ 2 L / ≥ 1 min</b><span>單點最小採樣門檻</span><small>Vs = (20/Cn,m)×1,000 計算（ISO 14644-1:2015）</small></div>
  <div class="num"><b>10–15 Pa</b><span>相鄰潔淨區壓差梯度</span><small>維持高潔淨對低潔淨正壓（經驗值）</small></div>
  <div class="num"><b>0.35–0.45 m/s</b><span>單向流區目標面風速</span><small>均勻度常見 ±20%（經驗值）</small></div>
</div>

<section><h3>驗證基準定義：ISO 等級、粒徑與合約鎖定</h3>
<p class="gist">BOD 和招標規格書要寫死佔用狀態、ISO 等級、考量粒徑和氣流型態，避免交界處的爭議。</p>
<details class="more"><summary>展開：目標 ISO 等級、考量粒徑、氣流型態與標準依據明細</summary>
<p>無塵室設計基準（BOD）與招標規格書在設計階段即須鎖定「在哪一個佔用狀態下，由誰負責達到哪一個 ISO 等級與考量粒徑」。業主現場代表最常遇到統包商與製程設備商互相推諉，根源多半是合約未將三態切分與判定粒徑寫死。</p>
<dl class="spec">
<dt>目標 ISO 等級</dt><dd>依各分區定義（如黃光/核心區 ISO 5、一般製程區 ISO 6–7、走廊與更衣室 ISO 7–8）<span class="tag">依案場</span></dd>
<dt>指定考量粒徑</dt><dd>須明訂分級粒徑；ISO 5 常見 ≥0.3 / ≥0.5 μm（高階製程可要求 ≥0.1 μm），ISO 6–8 常見 ≥0.5 / ≥5.0 μm <span class="tag">依案場</span></dd>
<dt>氣流型態匹配</dt><dd>ISO 5 及更嚴等級通常採單向流（FFU 滿佈或高覆蓋率）；ISO 6–8 多採非單向流（混合稀釋流）</dd>
<dt>驗證依據標準</dt><dd>分級與採樣依 ISO 14644-1:2015；物理性能測試依 ISO 14644-3:2019；週期監測依 ISO 14644-2:2015</dd>
</dl>
</details>
</section>

<section><h3>As-Built / At-Rest / Operational 三態權責切分與進場條件</h3>
<p class="gist">三種狀態決定機電統包什麼時候可以完工請款、什麼時候換業主接管；合約沒寫狀態，一定會為機台產塵吵起來。</p>
${HV.fig.timeline([
  {t:'As-Built',d:'空態 · MEP 完工'},
  {t:'At-Rest',d:'靜態 · 機台待機'},
  {t:'Operational',d:'動態 · 人員量產'}
],{label:'無塵室三態（Occupancy States）驗收演進軸'})}
<details class="more"><summary>展開：空態、靜態、動態進場邊界、主責方與業主合約防呆</summary>
<p>無塵室三態（Occupancy States）不只是名詞定義，而是決定「MEP 統包商何時可以請領完工款、業主何時簽發移交、製程發塵誰負責」的合約分界線。</p>
<div class="scroll"><table class="stack">
<thead><tr><th>佔用狀態</th><th>現場邊界與進場條件</th><th>主責方</th><th>業主驗收實務重點</th></tr></thead>
<tbody>
<tr><td><b>As-Built（空態）</b></td><td>建築庫板、高架地板、MAU/RCU/FFU 及基礎排氣全數完工運轉；<b>無製程機台、無材料、無生產人員</b></td><td>MEP 統包商</td><td>常見為機電工程完工驗收基準；必須在此階段把建築氣密、壓差與 HEPA 洩漏全數清零</td></tr>
<tr><td><b>At-Rest（靜態）</b></td><td>製程機台已定位接管，<b>局部排氣（Exhaust）與機台待機運轉</b>，但無人員在場操作</td><td>廠務 / 統包協調製程商</td><td>業主接管最關鍵基準；機台進駐常破壞壓差與氣流，須確認排氣平衡與自淨恢復能力</td></tr>
<tr><td><b>Operational（動態）</b></td><td>全數機台正常生產、<b>規定上限人數著無塵服依 SOP 作業</b></td><td>業主製程 / 環安衛（或第三方）</td><td>微粒負荷最高；用來確認實際量產環境合規與設定連續監測（FMS）警報門檻</td></tr>
</tbody></table></div>
<div class="call warn"><b>業主合約防呆</b>若合約僅寫「交機時達 ISO 6」卻未註明狀態，機台進駐產塵或人員走動後，統包商必以「超出現有空態責任」拒賠；務必明確約定 MEP 驗收採 As-Built 或 At-Rest，並訂定機台進駐後之複測介面。</div>
</details>
</section>

<section><h3>ISO 14644-1:2015 查表法、大面積公式與 1999 舊版 UCL 對比</h3>
<p class="gist">2015 版大幅增加採樣點數，並取消 95% UCL，強制每一個採樣點的平均濃度都要低於上限。</p>
${HV.fig.compare(
  {ok:false, title:'1999 舊版（已廢止做法）', lines:['採 N_L = ⌈√A⌉（120 m² 僅 11 點）','2–9 點須計算 95% 上信賴限 (UCL)','允許少數單點偏高只要統計合格','大型廠房點數低估近半']},
  {ok:true, title:'2015 現版（強制單點合格）', lines:['A ≤ 1,000 m² 查 Table A.1（120 m²=19 點）','A > 1,000 m² 用 ⌈27×(A/1,000)⌉','全面取消 95% UCL 統計放水','每一個採樣點平均值皆不可超標']},
  {label:'ISO 14644-1:1999 與 2015 版採樣判定對照'}
)}
<details class="more"><summary>展開：Table A.1 查表點數、大面積公式與分區網格原則</summary>
<ul>
<li><b>2015 版查表法（A ≤ 1,000 m²）</b>：依各獨立分區面積 A 查 ISO 14644-1:2015 Table A.1 決定最小採樣點數 N<sub>L</sub>（例如 120 m² 對應 19 點；500 m² 對應 26 點；1,000 m² 對應 27 點）。</li>
<li><b>大面積公式（A &gt; 1,000 m²）</b>：超過 1,000 m² 時使用公式 <code>N<sub>L</sub> = ⌈27 × (A / 1,000)⌉</code>（無條件進位，例如 1,200 m² 為 ⌈32.4⌉ = 33 點）。</li>
<li><b>與 1999 舊版對比（取消 95% UCL）</b>：1999 版採 <code>N<sub>L</sub> = ⌈√A⌉</code>（如 120 m² 僅 11 點），當點數在 2–9 點時須計算 95% 上信賴限（UCL），曾允許少數單點偏高只要整體統計合格即可。<b>2015 版已全面取消 UCL 計算</b>，改以 95% 信賴區間推導較高之點數表，並強制規定<b>「每一個採樣點」之平均濃度皆不可超過等級上限</b>。</li>
<li><b>分區與網格原則</b>：不同等級、氣流型態或實體隔間須分別計算 A 與 N<sub>L</sub>；房間劃分為 N<sub>L</sub> 個等面積網格均勻採樣，業主可額外指定機台裝載口等關鍵點（不計入或外加皆可，須寫明）。</li>
</ul>
</details>
</section>

<section><h3>單點最小採樣體積 V<sub>s</sub> 與採樣時間設計檢核</h3>
<p class="gist">V<sub>s</sub> 要依「最大考量粒徑」的上限計算；低濃度的區域，每點 1 分鐘往往不夠。</p>
<div class="call memo"><b>V<sub>s</sub> 計算公式</b><code>Vs = (20 / Cn,m) × 1,000 [L]</code>（且 ≥ 2 L、≥ 1 分鐘）；如 ISO 4 (≥0.5 μm) Cn,m=352 須採 56.8 L，1 CFM 儀器須 ≥ 2.01 分鐘（實務取 3 分鐘）。</div>
<details class="more"><summary>展開：V<sub>s</sub> 公式與 ISO 5 / ISO 4 / ISO 6（≥5.0 μm）三組算例</summary>
<p>採樣體積不足會造成低濃度區間統計失真（抓不到偶發微粒）。ISO 14644-1:2015 規定每個採樣點之最小採樣體積 V<sub>s</sub> 須依該等級「所考量之最大粒徑」上限濃度 C<sub>n,m</sub> 計算：</p>
<div class="eq">V<sub>s</sub> = (20 / C<sub>n,m</sub>) × 1,000 [L]　（且單點不得少於 2 L、時間不得少於 1 分鐘）</div>
<ul>
<li><b>算例 A（ISO 5，考量最大粒徑 ≥ 0.5 μm）</b>：Table 1 上限 C<sub>n,m</sub> = 3,520 particles/m³ → V<sub>s</sub> = (20 / 3,520) × 1,000 = <b>5.68 L</b>。若使用 1 CFM（28.3 L/min）粒子計數器，雖僅需 0.2 分鐘即可抽滿 5.68 L，但規範要求至少採樣 <b>1 分鐘</b>（實際採 28.3 L）。</li>
<li><b>算例 B（ISO 4，考量最大粒徑 ≥ 0.5 μm）</b>：上限 C<sub>n,m</sub> = 352 particles/m³ → V<sub>s</sub> = (20 / 352) × 1,000 = <b>56.8 L</b>。用 1 CFM 計數器至少需採樣 56.8 / 28.3 = <b>2.01 分鐘（實務常設定 3 分鐘/點）</b>，若廠商仍只設定 1 分鐘即屬違規。</li>
<li><b>算例 C（ISO 6，考量 ≥ 5.0 μm）</b>：上限 C<sub>n,m</sub> = 293 particles/m³ → V<sub>s</sub> = (20 / 293) × 1,000 = <b>68.3 L</b>，1 CFM（28.3 L/min）儀器需 ≥ 2.4 分鐘/點，實務取 3 分鐘（若不考量 ≥5.0 μm 只看 ≥0.5 μm 則為 2 L / 1 分鐘）。</li>
</ul>
</details>
</section>

<section><h3>ISO 14644-3 六項核心物理性能與氣膠注入預留設計</h3>
<p class="gist">壓差、風速和流線、HEPA 掃描、微粒、100:1 自淨恢復和溫濕度六項，都要在設計圖上預留測試介面。</p>
<details class="more"><summary>展開：ISO 14644-3 六項核心測試項目、限值與設計預留表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>核心測試項目</th><th>單向流（ISO 3–5 常見）</th><th>非單向流（ISO 6–8 常見）</th><th>設計預留與業主把關</th></tr></thead>
<tbody>
<tr><td><b>1. 壓差梯度</b></td><td>相鄰區常見 10–15 Pa <span class="tag">經驗值</span></td><td>同左，維持階梯正壓</td><td>配合 <a href="#pressure">壓差控制</a>，預留門縫與製程排氣變動餘裕</td></tr>
<tr><td><b>2. 氣流風速 / 流線</b></td><td>面風速 0.35–0.45 m/s（±20%）<span class="tag">經驗值</span></td><td>依等級 20–60+ ACH <span class="tag">經驗值</span></td><td>單向流區設計須確認平行度與低死角；搭配 <a href="#ffu">FFU</a> 分區調速</td></tr>
<tr><td><b>3. HEPA/ULPA 掃描</b></td><td>穿透率常見 ≤ 0.01%</td><td>同左（或依規格採 DPC 法）</td><td>設計須預留 MAU/Plenum 氣膠發煙口與上游 C<sub>up</sub> 採樣管</td></tr>
<tr><td><b>4. 微粒潔淨度</b></td><td>等速採樣朝上（離地 0.8–1.2 m）</td><td>均勻網格佈點</td><td>確認高架地板與回風豎井無死區</td></tr>
<tr><td><b>5. 自淨恢復（100:1）</b></td><td>不適用（單向流靠活塞沖刷）</td><td>常見要求 ≤ 15–20 分鐘 <span class="tag">經驗值</span></td><td>送回風對角配置；必要時做 CFD 確認無短路氣流</td></tr>
<tr><td><b>6. 溫濕度均勻度</b></td><td>常見 ±0.5–1.0 °C / ±3–5% RH <span class="tag">依案場</span></td><td>同左（依製程要求放寬）</td><td>確認空調分區與顯熱/潛熱耦合控制，感測器避開熱源</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>常見設計與規劃錯誤</h3>
<p class="gist">最常見的規劃錯誤：沒留 Plenum 的發煙和採樣口、ULPA 用了油性 PAO、沒考慮排氣變動對靜態的影響。</p>
<div class="trap">
  <div><b>錯誤</b>Plenum 未預留氣膠注入與上游 C<sub>up</sub> 採樣口，或 ULPA 案場未禁用油性 PAO。</div>
  <div><b>後果</b>掃描須拆天花板盲板破壞氣密，或油性氣膠殘留污染晶圓鏡片且無法清洗。</div>
  <div><b>正確</b>圖面標明 Plenum 注入閥與 C<sub>up</sub> 孔，ULPA 改用 DEHS、PSL 或 DPC 法。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>沿用 1999 版 √A 編列點數預算，或忽略機台進駐後製程排氣造成之壓差流失。</div>
  <div><b>後果</b>大型廠房點數低估近半致追加預算，且 At-Rest 排氣啟動後房間變負壓。</div>
  <div><b>正確</b>依 2015 版 Table A.1 及公式估算點數，並預留 MAU 變頻補風裕度。</div>
</div>
<details class="more"><summary>展開：四大無塵室設計與規劃錯誤對照表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>設計錯誤</th><th>現場後果</th><th>業主把關做法</th></tr></thead>
<tbody>
<tr><td>Plenum 未預留氣膠注入與 C<sub>up</sub> 採樣口</td><td>掃描 HEPA 時必須拆開天花板盲板或風管，破壞氣密且無法測得均勻上游濃度</td><td>審查設計圖時，要求標明每區 FFU Plenum 注入閥與 C<sub>up</sub> 取樣孔位置</td></tr>
<tr><td>ULPA 案場未禁用油性 PAO</td><td>油性氣膠殘留導致高階製程鏡片或晶圓表面污染，事後無法清洗</td><td>設計階段依製程需求確認使用 DEHS、PSL 或離散粒子計數器（DPC）法</td></tr>
<tr><td>沿用 1999 版 √A 編列測試預算</td><td>大型廠房點數低估近半，進場驗證時廠商要求追加費用與工期</td><td>招標文件明訂依 ISO 14644-1:2015 Table A.1 與公式估算測試點數</td></tr>
<tr><td>忽略製程排氣未開時的壓差模擬</td><td>As-Built 正常，At-Rest 機台排氣啟動後房間變負壓</td><td>設計階段同步檢核空態與靜態排氣量差異，預留 MAU 變頻補風裕度</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為何 ISO 6 同時考量 ≥5.0 μm 粒徑時，1 CFM 計數器每點不能只測 1 分鐘？</p><div>ISO 6 考量最大粒徑 ≥5.0 μm 上限 Cn,m = 293 particles/m³，依 Vs = (20/293)×1,000 = 68.3 L，1 CFM（28.3 L/min）儀器至少須採樣 2.4 分鐘（實務取 3 分鐘）。</div></div>
<div class="recall"><p>為何合約中「交機時達 ISO 6」若未寫明三態（As-Built / At-Rest / Operational）會造成爭議？</p><div>製程機台進駐產塵與人員作業會大幅增加微粒負荷並改變排氣平衡；未寫明驗收狀態，機台進駐後超標時統包商必以「超出空態責任」拒賠。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
  <li>招標與 BOD 須鎖定驗收狀態（As-Built / At-Rest / Operational）、目標 ISO 等級與指定考量粒徑。</li>
  <li>ISO 14644-1:2015 已取消 95% UCL，A ≤ 1,000 m² 查 Table A.1，A &gt; 1,000 m² 用 ⌈27×(A/1,000)⌉，且每一點皆不可超標。</li>
  <li>單點最小採樣體積 Vs = (20 / Cn,m) × 1,000 [L]（取最大考量粒徑），且不得少於 2 L、1 分鐘。</li>
  <li>設計圖須預留 Plenum 氣膠注入與 C<sub>up</sub> 採樣口、MAU 變頻補風裕度，高階 ULPA 禁用油性 PAO。</li>
  <li>ISO 14644-3 六項測試涵蓋壓差（10–15 Pa）、風速（0.35–0.45 m/s）、HEPA 掃描（≤ 0.01%）、微粒、100:1 恢復（≤ 15–20 分）與溫濕度。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-1:2015、ISO 14644-3:2019；IEST-RP-CC006；ASHRAE Handbook—HVAC Applications「Clean Spaces」。</p>`,

/* ============================== 驗證計畫審查 ============================== */
review:`
<div class="keys">
  <div><b>核對點數和計算書</b>不能人為把分區拆小，也不能把不同等級合在一起；N<sub>L</sub> 和 V<sub>s</sub> 要照 2015 版核實。</div>
  <div><b>儀器校正和零計數</b>粒子計數器要有合約粒徑的校正，現場要做 Zero Count；採樣軟管 ≤ 1–1.5 m，避免大微粒沉在管裡。</div>
  <div><b>先講定修補和重測規則</b>HEPA 修補面積上限（例如 ≤ 3% 或零修補），以及超標時重測要擴大到哪裡，都要先寫進計畫書並核可。</div>
</div>

<div class="nums">
  <div class="num"><b>≤ 1–1.5 m</b><span>OPC 採樣軟管上限</span><small>避免 ≥5.0 μm 大微粒沉降失真（經驗值）</small></div>
  <div class="num"><b>≤ 5 cm/s</b><span>HEPA 光度計掃描速度</span><small>探頭距濾面約 25 mm 重疊掃描（ISO 14644-3）</small></div>
  <div class="num"><b>≤ 3%</b><span>單片 HEPA 修補面積上限</span><small>嚴格案場可規定零修補直接更換（經驗值）</small></div>
</div>

<section><h3>驗證計畫書（Validation Protocol）送審必備清單</h3>
<p class="gist">第三方驗證進場前，要交齊分區圖、N<sub>L</sub> 和 V<sub>s</sub> 計算、六項測試程序、儀器證書和 OOS 處理流程。</p>
<ul class="chk">
  <li>驗證範圍與分區平面圖：明確標示各室 ISO 等級、佔用狀態（As-Built / At-Rest / Operational）、淨面積與氣流型態</li>
  <li>採樣點位圖與 N<sub>L</sub> 計算表：逐室列出面積、查表/公式計算之 N<sub>L</sub>、網格編號與座標</li>
  <li>採樣參數計算書：明確寫出目標考量粒徑、OPC 流量（如 28.3 或 50 L/min）、V<sub>s</sub> 計算與單點採樣分鐘數</li>
  <li>ISO 14644-3 六大測試程序：壓差、風速/換氣/流線、HEPA 洩漏掃描、微粒、100:1 恢復時間、溫濕度之步驟與合格限值</li>
  <li>測試儀器清冊與效期內可追溯校正證書（Traceable Calibration Certificate）</li>
  <li>偏差與不合格處理程序（OOS / Deviation）：定義超標調查、濾網修補上限、更換與重測擴及範圍</li>
</ul>
</section>

<section><h3>採樣點位、N<sub>L</sub> 與 V<sub>s</sub> 計算書審查要點</h3>
<p class="gist">不能把房間拆小來減少點數，也不能用 1999 版的 UCL；要檢查採樣軟管長度和最大粒徑的 V<sub>s</sub>。</p>
${HV.fig.flow([
  {t:'核對獨立分區 A',sub:'禁拆小或合併等級'},
  {t:'核算點數 NL',sub:'Table A.1 或公式'},
  {t:'核算 Vs 與時間',sub:'依最大粒徑 ≥2L/1m'},
  {t:'單點不超標判定',sub:'禁用 1999 版 UCL'}
],{label:'ISO 14644-1:2015 採樣計算書審查四步驟'})}
<ul class="chk">
  <li>核對分區面積是否涵蓋不可分割之相連潔淨區，嚴禁廠商「將大房間人為拆小」或「合併不同等級」來減少點數</li>
  <li>核對 N<sub>L</sub> 依 ISO 14644-1:2015 Table A.1（≤ 1,000 m²）或 <code>⌈27×(A/1000)⌉</code>（&gt; 1,000 m²）計算無誤</li>
  <li>確認單點體積 V<sub>s</sub> ≥ 2 L 且時間 ≥ 1 分鐘；若同時測 ≥ 5.0 μm，確認 V<sub>s</sub> 是以「最大考量粒徑」上限計算</li>
  <li>核對採樣軟管材質與長度（建議 ≤ 1–1.5 m 且避免急彎 <span class="tag">經驗值</span>），避免 ≥5.0 μm 大微粒靜電吸附或沉降失真</li>
  <li>確認判定邏輯為「單點不超標」：計畫書內不可出現 1999 版 95% UCL 計算公式來掩飾單點失敗</li>
</ul>
<details class="more"><summary>展開：ISO 14644-1:2015 單點判定紅線說明</summary>
<div class="call std"><b>ISO 14644-1:2015 判定紅線</b>業主審查時務必檢查報告模板：2015 版已刪除 95% UCL，只要任一採樣點平均濃度超過表列上限即判不合格，必須查明原因改善後重測該點（及受影響相鄰點）。</div>
</details>
</section>

<section><h3>測試儀器規格、校正溯源與零計數核對</h3>
<p class="gist">核對粒子計數器、光度計、氣膠發生器、熱線風速計和微壓差計的校正效期、解析度和零計數程序。</p>
<ul class="chk">
  <li><b>光學粒子計數器（OPC）</b>：校正報告在效期內（通常 1 年內 <span class="tag">經驗值</span>），校正粒徑涵蓋契約要求粒徑，並附「現場零計數測試（Zero Count）」標準程序</li>
  <li><b>氣膠光度計（Aerosol Photometer）</b>：效期內校正，具備上游 100% 基準設定與線性驗證，且氣膠種類（PAO/DEHS）設定正確</li>
  <li><b>氣膠發生器（Aerosol Generator）</b>：產氣能力（Laskin 噴嘴數量或熱發煙量）與系統總風量匹配，確保上游濃度足夠</li>
  <li><b>熱線風速計 / 風罩（Capture Hood）</b>：涵蓋預期風速範圍（0.2–1.0 m/s 低風速段解析度須足夠），附最新風洞校正曲線</li>
  <li><b>微壓差計與溫濕度計</b>：微壓差計解析度建議 ≤ 1 Pa（或 ≤ 0.1 Pa）；溫濕度計校正點涵蓋無塵室控制範圍（如 20–24 °C、40–55% RH）</li>
</ul>
</section>

<section><h3>六項核心測試程序與修補上限審查</h3>
<p class="gist">程序要寫清楚上游濃度均勻度 ±15%、掃速 ≤ 5 cm/s、濾網修補上限，以及 100:1 的採樣間隔。</p>
<ul class="chk">
  <li><b>HEPA 掃描程序</b>：明確規定上游濃度 C<sub>up</sub> 確認方式（均勻度 ±15% 以內）、探頭距濾網約 25 mm、掃描速度 ≤ 5 cm/s 且重疊掃描，並涵蓋濾框與靜壓箱接縫</li>
  <li><b>濾網修補上限</b>：明確寫出修補材料（低揮發性矽利康等）及上限規定（常見單片總修補面積 ≤ 3% 且單處修補長度/寬度受限；高階案場或業主規範禁止修補者須註明「零修補直接更換」<span class="tag">依案場</span>）</li>
  <li><b>氣流平行度與流線</b>：明確標示煙霧測試位置（各等級交界門縫、傳遞窗、機台上方與牆角迴流處）及錄影角度</li>
  <li><b>100:1 恢復時間</b>：明確定義發煙劑量須達基準上限 100 倍以上、記錄時間間隔（建議 ≤ 10–15 秒/筆）及 1% 起點衰減計算方式</li>
</ul>
</section>

<section><h3>異常處理（OOS / Deviation）與重測邊界審查</h3>
<p class="gist">計畫書要規定：換濾網、調風壓、人員誤開門時，哪些數據作廢，以及相鄰區要重測到哪裡。</p>
<ul class="chk">
  <li>明訂 HEPA 更換或修補後，除重測該片濾網洩漏外，須同步確認相鄰濾網與下游微粒濃度</li>
  <li>明訂壓差或風速調整後，因牽動風量平衡，須對同一支管或同一 Plenum 區域重新確認</li>
  <li>明訂測試期間若發生門禁誤開、人員未依規定著裝或電源瞬間波動，該筆數據應作廢重測並記錄偏差原因</li>
</ul>
</section>

<section><h3>常見送審缺漏與業主審查意見範例</h3>
<p class="gist">還在用 1999 版 UCL、缺 V<sub>s</sub> 計算、沒訂修補上限，或缺上游濃度量測位置圖，都要退審。</p>
${HV.fig.compare(
  {ok:false, title:'退件：沿用舊版與缺項', lines:['引用 1999 版 √A 與 95% UCL','缺 ≥5.0 μm 之 Vs 計算與時間','僅寫矽利康修補無面積上限','缺 Plenum 上游 Cup 量測位置']},
  {ok:true, title:'核可：合規可執行計畫書', lines:['依 2015 版 Table A.1 與單點判定','逐粒徑核計 Vs 與採樣分鐘數','明訂 ≤ 3% 修補上限或零修補','附 1 年內校正、Zero Count 與 Cup 圖']},
  {label:'無塵室驗證計畫書送審審查對照'}
)}
<details class="more"><summary>展開：五大常見送審缺漏與業主審查意見範例表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見缺漏</th><th>業主審查意見範例</th></tr></thead>
<tbody>
<tr><td>沿用 1999 版 √A 或出現 UCL 計算</td><td>所送計畫書仍引用 ISO 14644-1:1999 計算採樣點數與 95% UCL，請貴公司改依 ISO 14644-1:2015 Table A.1 重新核計 N<sub>L</sub>，並修正判定標準為各採樣點皆不可超標。</td></tr>
<tr><td>未計算 V<sub>s</sub> 或採樣時間過短</td><td>未見目標粒徑（如 ≥0.5 / ≥5.0 μm）之單點最小採樣體積 V<sub>s</sub> 計算表，請依公式檢核並確認使用 1 CFM 計數器時單點時間不少於規範要求。</td></tr>
<tr><td>未定義 HEPA 修補面積上限</td><td>計畫書僅寫「洩漏處以矽利康修補」，未依合約規定載明單處及單片總修補面積上限與超限更換標準，請補充並註明修補後重掃程序。</td></tr>
<tr><td>儀器校正證書缺漏或未寫零計數</td><td>所附粒子計數器校正報告缺 0.3 μm 粒徑校正點且已近效期，請更換效期內合格儀器並納入測試前現場 Zero Count 紀錄表。</td></tr>
<tr><td>未說明 Plenum 上游 C<sub>up</sub> 量測位置</td><td>請補充 FFU 天花板靜壓箱上游氣膠注入點與 C<sub>up</sub> 多點均勻度量測位置圖，以證明測試濃度穩定均勻。</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為何 OPC 粒子計數器之採樣軟管建議限制在 ≤ 1–1.5 m 且避免急彎？</p><div>較大粒徑微粒（如 ≥5.0 μm）在長軟管或急彎處容易因重力沉降與靜電吸附而損失，造成下游讀值偏低的假性合格。</div></div>
<div class="recall"><p>若驗證過程中局部調整了壓差或風速，為何不能只重測單一項目？</p><div>壓差與風速調整會牽動同一支管或同一 Plenum 的風量平衡，且可能改變微粒稀釋分佈，因此須對同支管或同區重新確認風速、壓差與微粒。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
  <li>嚴禁將房間人為拆小減點數或沿用 1999 版 95% UCL；2015 版須逐點核算 N<sub>L</sub>、V<sub>s</sub> 且單點皆不可超標。</li>
  <li>OPC 須附 1 年內含契約粒徑之校正報告、現場 Zero Count 程序，採樣軟管建議 ≤ 1–1.5 m。</li>
  <li>HEPA 掃描程序須明訂上游 C<sub>up</sub> 均勻度 ±15%、距濾面約 25 mm、掃速 ≤ 5 cm/s 與修補面積上限（常見 ≤ 3%）。</li>
  <li>100:1 恢復時間須達基準上限 100 倍以上起算，記錄間隔建議 ≤ 10–15 秒/筆。</li>
  <li>OOS 程序須明訂濾網換修、風量調整及門禁誤開時之數據作廢與相鄰區重測範圍。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-1:2015、ISO 14644-3:2019；IEST-RP-CC006；NEBB《Certified Testing of Cleanrooms》。經驗值依案場審查實務。</p>`,

/* ============================== 預測與條件確認 ============================== */
build:`
<div class="keys">
  <div><b>八成失敗是因為沒清乾淨</b>施工期間建築氣密沒封死、風管或 Sub-fab 的積塵被吹出來，是驗證失敗的主因。</div>
  <div><b>太早裝 HEPA 一定受損</b>風管還沒吹淨、預濾網保護運轉還沒做，就不能拆封安裝終端 HEPA / ULPA。</div>
  <div><b>過停檢點才拆封</b>庫板打膠、穿牆封堵和由上往下的精密擦拭都簽認後，才可以裝 HEPA 並開始驗證。</div>
</div>

<div class="nums">
  <div class="num"><b>24 小時 +</b><span>驗證前連續自淨運轉</span><small>TAB 初版完成後穩定運轉（經驗值）</small></div>
  <div class="num"><b>±15%</b><span>Plenum 上游 C<sub>up</sub> 均勻度</span><small>注入孔不可離第一排濾網太近（ISO 14644-3）</small></div>
</div>

<section><h3>潔淨施工分級管制流程（Clean Construction Protocol）</h3>
<p class="gist">照順序落實潔淨管制：濕式作業退場、風管吹淨、預濾網保護運轉、氣密封堵，最後精密擦拭。</p>
${HV.fig.flow([
  {t:'濕式作業退場',sub:'地坪打膠養生完成'},
  {t:'吹淨與預濾運轉',sub:'排除鐵屑先用中效'},
  {t:'氣密封堵簽認',sub:'穿牆套管盲板',hold:true},
  {t:'裝 HEPA 與擦拭',sub:'由上而下超純水拭'}
],{label:'無塵室潔淨施工分級管制流程'})}
<details class="more"><summary>展開：Clean Construction Protocol 六階段詳細步驟</summary>
<p>無塵室驗證失敗有八成不是空調設備容量不足，而是施工期建築氣密未封死、風管與夾層積塵在驗收時被吹出。業主現場代表必須在施工末期強制落實分級清潔管制。</p>
<ol class="flow">
<li><b>土建濕式作業退場</b>粉刷、地坪 Epoxy / 自流平、庫板切割與矽利康填縫養生完成，禁止再有產生粉塵之作業</li>
<li><b>風管與 Plenum 吹淨</b>風管內部擦拭清潔，啟動 MAU 進行高風速吹淨（Blow-out），排除安裝殘留金屬屑與灰塵</li>
<li><b>臨時預濾網保護運轉</b>未安裝終端 HEPA 前，先以臨時中效濾網運轉換氣，攔截空氣中施工懸浮微粒</li>
<li><b>建築氣密與庫板收邊檢查</b>庫板接縫、穿牆管線套管、燈具與電氣盒背面氣密填縫全數完成</li>
<li><b>HEPA/ULPA 拆封安裝</b>於潔淨管控環境下開箱檢視無損後安裝，嚴禁徒手觸碰濾紙</li>
<li><b>由上而下全面精密擦拭</b>依天花板 → 庫板牆面 → 機台/風管表面 → 高架地板下方 Sub-fab → 地板面順序以超純水與無塵布擦拭</li>
</ol>
</details>
</section>

<section><h3>預濾網保護運轉、風管與 Plenum 吹淨標準</h3>
<p class="gist">絕對不能太早裝終端濾網；高架地板下的 Sub-fab 封閉前，一定要徹底吸塵並濕擦。</p>
<details class="more"><summary>展開：預濾網保護、Sub-fab 死角清潔與進場 Wipe-down 規範</summary>
<ul>
<li><b>嚴禁過早裝上 HEPA/ULPA</b>：施工環境粉塵濃度極高，過早安裝終端濾網會導致初壓損暴增、壽命減半甚至破損。</li>
<li><b>高架地板下（Sub-fab / Return Plenum）死角</b>：高架地板蓋板封閉前，下方混凝土樓板、線槽架、冰水保溫管表面必須徹底吸塵並濕擦，否則 FFU 啟動形成正負壓循環時會持續捲起底層積塵。</li>
<li><b>進場潔淨管制（Wipe-down）</b>：進入潔淨室之工具箱、鋁梯與儀器須經過緩衝區擦拭清潔，鞋底換穿潔淨室專用鞋套或無塵鞋。</li>
</ul>
</details>
</section>

<section><h3>建築氣密、庫板收邊與壓差隔離確認</h3>
<p class="gist">穿牆的管線和橋架要兩面封堵；氣閘門的門底條、天花板格柵、燈具和盲板都要氣密不漏。</p>
<details class="more"><summary>展開：穿牆套管、門框互鎖與天花板氣密查核細節</summary>
<ul>
<li><b>穿牆套管與橋架密封</b>：冰水管、製程管線及電氣匯流排穿過庫板處是最大漏風源，須確認防火填塞與氣密矽利康雙面封堵完整，不可只封單面或表面敷衍。</li>
<li><b>門框、氣閘與互鎖（Interlock）</b>：確認門底自動下降氣密條貼合地坪、雙門互鎖功能正常，否則相鄰區域無法維持 10–15 Pa 壓差梯度。</li>
<li><b>燈具與盲板氣密</b>：Ceiling Grid 內所有燈具、感測器開孔及盲板墊片須壓實，避免 Plenum 正壓空氣未經過濾從縫隙漏入室內，或回風夾層髒空氣被吸入正壓不足區。</li>
</ul>
</details>
</section>

<section><h3>HEPA/ULPA 進場檢驗與安裝氣密檢查</h3>
<p class="gist">開箱核對出廠掃描報告；清潔刀口後，均勻壓入 Gel-seal，或對角鎖緊壓扣。</p>
<div class="call memo"><b>HEPA 拆封前 Hold Point</b>庫板打膠、穿牆封堵、風管吹淨與精密擦拭須經業主現場簽認，始准拆封安裝 HEPA，避免施工粉塵污染整批新濾網。</div>
<details class="more"><summary>展開：HEPA 進場檢驗、刀口清潔、Gel-seal 安裝與 Hold Point 條文</summary>
<ul>
<li><b>進場開箱檢驗</b>：核對廠牌、效率等級（H14 / U15 等）、序號及出廠單片掃描合格報告（Factory Scan Report）；檢查外箱無受潮撞擊。</li>
<li><b>接觸面清潔</b>：安裝前擦拭靜壓箱刀口（Knife-edge）或墊片接觸面，確保無鋁屑、焊渣或毛邊。</li>
<li><b>液槽密封（Gel-seal）與壓條鎖固</b>：液槽內矽膠須連續平整無氣泡；壓入刀口時須垂直均勻施力到底。墊片密封型須對角均勻鎖緊壓扣，避免外框扭曲造成邊角洩漏。</li>
</ul>
<div class="call hold"><b>HEPA 安裝與氣膠驗證前 Hold Point</b>所有庫板打膠、管道間封堵、風管清潔與精密擦拭必須經業主/監造現場點檢簽認後方可進行 HEPA 拆封安裝與進場驗證，避免驗證期間施工粉塵污染整批新濾網。</div>
</details>
</section>

<section><h3>驗證進場前「業主預測（Pre-test Readiness）」條件確認</h3>
<p class="gist">第三方進場前要完成：初版 TAB、連續自淨 24 小時以上、發煙孔就位，以及門禁清場。</p>
<details class="more"><summary>展開：避免第三方空轉的 Pre-test Readiness 確認清單</summary>
<p>業主在核准第三方驗證機構進場計費前，應先會同統包商逐項確認現場已具備「可驗證狀態」，避免驗證人員到場乾等產生空轉費用：</p>
<ul>
<li><a href="#flowtab">TAB 風量平衡</a>初版已完成，MAU、RCU、FFU 與製程排氣全數依設計風量穩定運轉（建議連續自淨運轉 24 小時以上 <span class="tag">經驗值</span>）。</li>
<li>所有氣膠發煙口、上游 C<sub>up</sub> 採樣口及壓差量測接頭已安裝妥當並可順利開啟操作。</li>
<li>驗證分區內所有無關人員清場，出入口貼妥「驗證管制中，禁止進入」告示，門禁權限鎖定。</li>
</ul>
</details>
</section>

<section><h3>常見施工缺失與對驗證的致命影響</h3>
<p class="gist">驗證最常卡關的原因：穿牆沒填實、HEPA 壓扣沒鎖緊、Sub-fab 積塵，以及發煙孔離濾網太近。</p>
${HV.fig.compare(
  {ok:false, title:'錯誤：未清場與不均勻發煙', lines:['高架地板下遺留剪屑與灰塵','穿牆橋架未填實致壓差失敗','發煙孔離第一排濾網太近','C_up 偏差 > ±15% 致掃描無效']},
  {ok:true, title:'正確：潔淨氣密與均勻挑戰', lines:['Sub-fab 封板前徹底吸塵濕擦','穿牆雙面氣密填塞與門封貼合','發煙孔留足混合距離達 ±15% 內','自淨運轉 24 小時後清場驗證']},
  {label:'無塵室驗證前施工狀態對照'}
)}
<div class="trap">
  <div><b>錯誤</b>高架地板封板前未徹底吸塵濕擦 Sub-fab，或電氣橋架穿牆處未內部填實。</div>
  <div><b>後果</b>≥5.0 μm 大微粒數據忽高忽低不通過，且煙霧測試顯示氣流從孔洞倒灌。</div>
  <div><b>正確</b>封板前完成底層吸塵濕擦，並現場抽檢穿牆套管與橋架雙面氣密封堵。</div>
</div>
<div class="trap">
  <div><b>錯誤</b>氣膠注入孔設在離第一排 HEPA 濾網太近的位置。</div>
  <div><b>後果</b>上游 C<sub>up</sub> 濃度分佈極度不均（偏差 &gt; ±15%），導致整區 HEPA 掃描數據無效。</div>
  <div><b>正確</b>確保發煙注入孔距濾網留足混合距離，或增設多點注入與均流擴散器。</div>
</div>
<details class="more"><summary>展開：五大施工缺失與對驗證的致命影響表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>常見施工缺失</th><th>對驗證測試的致命影響</th></tr></thead>
<tbody>
<tr><td>電氣管線或橋架穿牆處內部未填實</td><td>壓差梯度建立失敗，煙霧測試顯示氣流從孔洞倒灌入高潔淨室</td></tr>
<tr><td>HEPA 邊框壓扣未鎖緊或膠槽缺角</td><td>PAO 掃描時出現連續性邊框洩漏，必須拆下重新安裝並延誤整區微粒測試</td></tr>
<tr><td>高架地板下遺留電線剪屑與灰塵</td><td>微粒計數時 ≥5.0 μm 大微粒數據忽高忽低，無法通過單點上限</td></tr>
<tr><td>過早撕除不鏽鋼包板或地板保護膜</td><td>驗證前人員搬運設備磨耗表面，產生大量發塵源且難以清除</td></tr>
<tr><td>氣膠注入孔離第一排濾網太近</td><td>上游 C<sub>up</sub> 濃度分佈極度不均（偏差 &gt; ±15%），導致 HEPA 掃描數據無效</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為何無塵室在未裝終端 HEPA 前，必須先做風管吹淨與臨時中效濾網保護運轉？</p><div>施工環境粉塵與金屬屑濃度極高，若過早安裝 HEPA/ULPA 會導致初壓損暴增、壽命減半甚至破損；先吹淨並以中效預濾保護可攔截施工懸浮微粒。</div></div>
<div class="recall"><p>驗證進場前（Pre-test Readiness），業主應確認哪三項現場條件避免第三方乾等空轉？</p><div>① TAB 初版完成且連續自淨運轉 24 小時以上；② 氣膠發煙口、C<sub>up</sub> 採樣口與壓差接頭可順利操作；③ 無關人員清場並鎖定門禁管制。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
  <li>濕式作業退場 → 風管 Plenum 吹淨 → 臨時中效預濾運轉 → 氣密簽認 → 安裝 HEPA → 由上而下精密擦拭。</li>
  <li>高架地板下 Sub-fab 封板前必須徹底吸塵濕擦，否則 FFU 氣流循環會持續捲起底層大微粒。</li>
  <li>穿牆管線、橋架雙面填塞、氣閘門底條與天花板燈具盲板氣密，是維持 10–15 Pa 壓差梯度的關鍵。</li>
  <li>HEPA 拆封前須過 Hold Point；安裝須核對出廠掃描報告、清潔刀口並均勻壓入 Gel-seal 或對角鎖緊。</li>
  <li>驗證進場前須完成 TAB 初版、連續自淨 24 小時以上、確認 C<sub>up</sub> 均勻度 ±15% 與驗證區清場管制。</li>
</ol>
</section>
<p class="src">出處：IEST-RP-CC006；NEBB《Procedural Standards for Certified Testing of Cleanrooms》；無塵室潔淨施工實務。</p>`,

/* ============================== 六項核心實測 ============================== */
test:`
<div class="keys">
  <div><b>六項測試順序不能倒</b>照「風速風量 → 壓差 → HEPA 檢漏 → 流線 → 100:1 恢復 → 微粒和溫濕度」的順序做。</div>
  <div><b>HEPA 掃描要重疊</b>上游濃度均勻度達 ±15% 後，探頭離濾面約 25 mm、掃速 ≤ 5 cm/s，漏點限值 ≤ 0.01%。</div>
  <div><b>嚴防現場作弊</b>用膠帶貼門縫、探頭貼著濾網、採樣管太長又折彎，或刪掉超標的點，業主都要到場盯。</div>
</div>

<div class="nums">
  <div class="num"><b>≤ 0.01%</b><span>HEPA/ULPA 掃描限值</span><small>超過即判洩漏並停留確認峰值（ISO 14644-3 / 依案場）</small></div>
  <div class="num"><b>~25 mm</b><span>光度計探頭距濾面</span><small>以 ≤ 5 cm/s 速度重疊掃描（ISO 14644-3）</small></div>
  <div class="num"><b>≤ 15–20 分鐘</b><span>100:1 自淨恢復上限</span><small>非單向流區發煙 100 倍後衰減至 1%（經驗值）</small></div>
</div>

<section><h3>實測進場前條件與測試順序鎖定</h3>
<p class="gist">六項測試有嚴格的先後關係；如果先量微粒，再去檢漏或調風門，之前的微粒數據就失效了。</p>
${HV.fig.timeline([
  {t:'①②',d:'風速風量→壓差'},
  {t:'③',d:'HEPA 洩漏掃描'},
  {t:'④',d:'煙霧流線錄影'},
  {t:'⑤',d:'100:1 自淨恢復'},
  {t:'⑥',d:'微粒與溫濕度'}
],{label:'ISO 14644-3 六項核心實測法定順序'})}
<ul class="chk">
  <li>前置文件與儀器核對：確認驗證計畫書已核可，現場儀器序號與校正證書一致，OPC 已通過零計數（Zero Count）</li>
  <li>系統穩定運轉確認：MAU、FFU 與排氣系統已連續自淨運轉達標（常見 ≥ 24 小時 <span class="tag">經驗值</span>），且佔用狀態符合合約約定（如 As-Built / At-Rest）</li>
  <li>測試順序鎖定：<b>① 氣流風速/風量 → ② 壓差梯度 → ③ HEPA 洩漏掃描 → ④ 氣流流線（煙霧） → ⑤ 自淨恢復時間 → ⑥ 最終微粒潔淨度與溫濕度</b></li>
</ul>
<details class="more"><summary>展開：測試順序不可倒置之原因說明</summary>
<div class="call warn"><b>嚴禁倒置順序</b>若先測微粒計數再掃描 HEPA 或調風速，一旦修補濾網或調整風閥開度，先前通過的微粒數據即失效，必須重測。</div>
</details>
</section>

<section><h3>核心實測（一）（二）：壓差梯度與氣流風速／流線測試</h3>
<p class="gist">用解析度 ≤ 1 Pa 的微壓差計確認 10–15 Pa 的階梯正壓；在濾網下方 150–300 mm 量面風速，並做煙霧錄影。</p>
<div class="chartbox" style="margin-top:12px"><div class="scroll"><svg viewBox="0 0 740 215" style="width:100%;min-width:520px;height:auto" role="img" aria-label="無塵室壓差階梯與 HEPA PAO 掃描檢漏示意圖">
  <rect x="8" y="10" width="352" height="195" rx="10" fill="none" stroke="var(--line)"/>
  <text x="22" y="34" font-size="13.5" font-weight="700" fill="var(--ink)">壓差階梯（高潔淨 → 低潔淨 正壓保護）</text>
  <rect x="26" y="60" width="84" height="110" rx="6" fill="color-mix(in srgb,var(--brand) 16%,transparent)" stroke="var(--brand)" stroke-width="2"/>
  <text x="68" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">核心潔淨區</text>
  <text x="68" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="var(--brand)">+45 Pa</text>
  <text x="68" y="138" text-anchor="middle" font-size="10.5" fill="var(--mute)">ISO 5</text>

  <line x1="110" y1="115" x2="142" y2="115" stroke="var(--ok)" stroke-width="3"/><text x="126" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">→</text>
  <rect x="142" y="75" width="76" height="95" rx="6" fill="color-mix(in srgb,var(--ok) 12%,transparent)" stroke="var(--ok)" stroke-width="2"/>
  <text x="180" y="108" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">製程區</text>
  <text x="180" y="128" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ok)">+30 Pa</text>
  <text x="180" y="146" text-anchor="middle" font-size="10.5" fill="var(--mute)">ISO 6–7</text>

  <line x1="218" y1="122" x2="248" y2="122" stroke="var(--ok)" stroke-width="3"/><text x="233" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ok)">→</text>
  <rect x="248" y="92" width="92" height="78" rx="6" fill="var(--hover)" stroke="var(--line)" stroke-width="2"/>
  <text x="294" y="120" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink)">氣閘 / 更衣</text>
  <text x="294" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="var(--mute)">+15 Pa → 0</text>
  <text x="184" y="192" text-anchor="middle" font-size="11" fill="var(--mute)">相鄰區域維持 10–15 Pa 正壓差，門縫氣流絕不倒灌</text>

  <rect x="380" y="10" width="352" height="195" rx="10" fill="none" stroke="var(--line)"/>
  <text x="394" y="34" font-size="13.5" font-weight="700" fill="var(--ink)">PAO / DOP HEPA 掃描檢漏規範</text>
  <!-- Plenum & HEPA -->
  <rect x="404" y="54" width="304" height="36" rx="4" fill="var(--hover)" stroke="var(--line)"/>
  <text x="556" y="76" text-anchor="middle" font-size="11.5" fill="var(--ink)">上游 Plenum（均勻注入 PAO 氣膠 ＝ 100% 基準）</text>
  <rect x="404" y="90" width="304" height="20" fill="color-mix(in srgb,var(--brand) 25%,transparent)" stroke="var(--brand)" stroke-width="2"/>
  <text x="556" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">HEPA / ULPA 濾網與刀口密封框</text>
  <!-- 掃描探頭 -->
  <path d="M430 135 L680 135" stroke="var(--hot)" stroke-width="2.5" stroke-dasharray="5 3"/>
  <rect x="526" y="124" width="60" height="22" rx="4" fill="var(--bg)" stroke="var(--hot)" stroke-width="2"/>
  <text x="556" y="139" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--hot)">光度計探頭</text>
  <text x="556" y="164" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink)">距濾面 ~25 mm · 掃速 ≤ 5 cm/s · 洩漏限值 ≤ 0.01%</text>
  <text x="556" y="186" text-anchor="middle" font-size="11" fill="var(--mute)">須完整重疊掃描「濾紙＋邊框密封膠條＋壓條接縫」</text>
</svg></div></div>
<details class="more"><summary>展開：壓差梯度、面風速/ACH 與煙霧流線實測步驟明細</summary>
<ul>
<li><b>壓差梯度實測</b>：儀器為經校正之數位微壓差計（解析度 ≤ 1 Pa）。所有門窗與傳遞窗關閉後，依壓差階梯圖逐室量測並比對 BMS 壓差傳感器顯示值，確認高潔淨區對低潔淨區維持 10–15 Pa 正壓 <span class="tag">經驗值</span>，氣流方向絕不逆轉。</li>
<li><b>氣流風速與換氣次數實測</b>：單向流區於 HEPA/FFU 下游規定距離（常見 150–300 mm <span class="tag">依規範</span>）以多點熱線風速計量測面風速，計算平均值與均勻度（常見 ±20%）；非單向流區以風罩（Capture Hood）量測各送風口風量，加總除以室體積得換氣次數（ACH）。</li>
<li><b>氣流平行度與流線（Visualization）</b>：以超純水冷霧或中性氣膠煙霧發生器，於單向流工作面、設備上方、牆角與門縫釋放煙霧並錄影，確認單向流流線垂直平順（無明顯捲吸渦流）、門縫氣流穩定外吹。</li>
</ul>
</details>
</section>

<section><h3>核心實測（三）：PAO/DOP HEPA 掃描檢漏與修補上限判定</h3>
<p class="gist">上游濃度達 10–20 μg/L 且均勻度在 ±15% 以內後，整個表面和邊框都要重疊掃描；超過限值就換新重測。</p>
<details class="more"><summary>展開：PAO/DOP 掃描三步驟與修補面積判定規則</summary>
<ol class="flow">
<li><b>上游挑戰濃度（C<sub>up</sub>）建立</b>於風機上游或 Plenum 注入 PAO/DEHS 氣膠（常見光度計目標濃度 10–20 μg/L 以上 <span class="tag">經驗值</span>），於濾網上游多點採樣確認均勻度在 ±15% 以內後，設定光度計 100% 基準</li>
<li><b>全表面與邊框重疊掃描</b>光度計探頭距濾面約 25 mm（1 inch），以不超過 5 cm/s 之速度（視探頭口徑）重疊掃描全部濾紙、濾框密封膠條、靜壓箱接縫及壓條鎖點</li>
<li><b>洩漏判定與修補上限</b>讀值超過 0.01%（依規格限值）即為洩漏點，須停留探頭確認最高峰值。若符合修補規範（常見單片總修補面積 ≤ 3% 且單處尺寸受限 <span class="tag">經驗值</span>；嚴格案場禁修補 <span class="tag">依案場</span>）者以專用膠修補並待乾後重掃；超限者必須整片更換新濾網並全面重測</li>
</ol>
</details>
</section>

<section><h3>核心實測（四）：微粒潔淨度分級實測（ISO 14644-1:2015）</h3>
<p class="gist">每天先做 Zero Count；單向流區用等速探頭、離地 0.8–1.2 m，而且每一個點的平均值都要達標。</p>
<ul class="chk">
<li><b>零計數確認</b>：每日測試前及更換測試區域時，為 OPC 裝上零計數過濾器，確認各粒徑通道讀值歸零（或符合原廠規格）</li>
<li><b>等速採樣與探頭定位</b>：單向流區採用等速採樣頭（Isokinetic Probe）朝上迎向氣流，高度位於工作面（離地約 0.8–1.2 m）；非單向流區探頭朝上均勻佈點</li>
<li><b>採樣時間與人員管制</b>：確保單點體積 ≥ V<sub>s</sub>（且 ≥ 2 L）、時間 ≥ 1 分鐘；測試人員須站在採樣口下風處並減少走動</li>
<li><b>單點不超標判定</b>：同一點若重複採樣多次，取算術平均值；所有採樣點平均值均須 ≤ Table 1 上限，任一點超標即判失敗並排查原因</li>
</ul>
</section>

<section><h3>核心實測（五）（六）：自淨恢復時間（100:1）與溫濕度均勻度</h3>
<p class="gist">非單向流區要驗證 100:1 自淨時間（≤ 15–20 分鐘）；溫濕度要多點同時記錄，避開燈具和出風口。</p>
<ul class="chk">
<li><b>100:1 恢復時間測試</b>：僅適用於非單向流區。於室內人為發煙使目標粒徑（通常看 ≥0.5 μm）達到目標上限之 100 倍以上後立即停煙，記錄濃度下降至目標值（或起始高點 1%）所需時間，常見要求 ≤ 15–20 分鐘 <span class="tag">經驗值</span></li>
<li><b>溫濕度均勻度測試</b>：空調連續穩定運轉後，於工作面高度依網格佈設經校正之溫濕度記錄器（避開照明燈具輻射與直接出風口），連續記錄一定時間（常見 30–60 分鐘或 24 小時穩定性測試 <span class="tag">依案場</span>），確認空間分佈偏差與時間漂移皆在規格內</li>
</ul>
</section>

<section><h3>六大測試常見作弊／誤判手法與業主抓漏對策</h3>
<p class="gist">現場見證時要防：膠帶封門縫、快速掠過漏點、採樣管過長又折彎，或事後刪掉超標的點。</p>
<div class="trap">
  <div><b>錯誤</b>測試前用膠帶貼門縫製造假正壓，或 OPC 採樣管過長折彎使 ≥5.0 μm 沉降。</div>
  <div><b>後果</b>交機後門縫壓差無法維持，且大微粒實際超標卻出現假性合格。</div>
  <div><b>正確</b>現場抽查門底密封與排氣電流，限制採樣管長且要求原始電子檔不可刪點。</div>
</div>
<details class="more"><summary>展開：六大測試常見作弊／誤判手法與業主抓漏表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>測試項目</th><th>常見作弊或誤判手法</th><th>業主現場抓漏與排查對策</th></tr></thead>
<tbody>
<tr><td><b>壓差梯度</b></td><td>測試前用膠帶貼住門縫、關閉鄰室排氣機，製造假正壓</td><td>現場隨機要求開啟/檢查各室門底密封與確認排氣機運轉電流/閥位</td></tr>
<tr><td><b>風速與平行度</b></td><td>探頭貼近濾網測到局部射流高值、故意避開 FFU 盲板與牆角低風速區</td><td>強制要求使用固定高度支架（150–300 mm）且依網格抽點見證</td></tr>
<tr><td><b>HEPA 掃描</b></td><td>上游 C<sub>up</sub> 濃度未達標或未均勻即歸 100%、掃描速度過快（&gt; 10 cm/s）掠過漏點</td><td>現場隨機測試已知基準洩漏孔或要求親自觀看光度計即時數值與移動速度</td></tr>
<tr><td><b>微粒計數</b></td><td>採樣管過長折彎使 ≥5.0 μm 微粒沉降假性合格；超標點未排除原因直接重複採樣洗掉</td><td>限制採樣管長度與彎曲半徑；要求 OPC 原始列印/電子檔不可事後刪減點位</td></tr>
<tr><td><b>100:1 恢復時間</b></td><td>發煙濃度未達 100 倍即開始計時，縮短衰減時間</td><td>現場確認起算峰值確實 ≥ 100 倍目標上限，且停煙後無殘煙持續逸出</td></tr>
<tr><td><b>溫濕度均勻度</b></td><td>只放一個探頭在回風口旁代表全室、縮短記錄時間</td><td>要求依空間分區佈設多點同時記錄，並同步比對 BMS 趨勢曲線</td></tr>
</tbody></table></div>
</details>
</section>

<div class="recall"><p>為何 ISO 14644-3 規定「微粒潔淨度」必須排在「風速、壓差、HEPA 檢漏」之後？</p><div>因為若先測微粒再修補 HEPA 洩漏或調整風量壓差，會改變室內的氣流稀釋與壓差邊界，導致先前測得的微粒數據全部失效必須重測。</div></div>
<div class="recall"><p>現場見證 PAO/DOP HEPA 掃描時，業主應盯住哪三個核心數值？</p><div>① 上游濃度 C<sub>up</sub> 均勻度是否達 ±15% 內（10–20 μg/L）；② 探頭是否距濾面約 25 mm 且掃速 ≤ 5 cm/s；③ 是否完整重疊掃描濾紙與邊框膠條，穿透率 ≤ 0.01%。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
  <li>嚴守順序：①風速風量 → ②壓差 → ③HEPA 檢漏 → ④煙霧流線 → ⑤100:1 自淨恢復 → ⑥微粒與溫濕度。</li>
  <li>單向流面風速應於濾網下游 150–300 mm 固定高度支架量測，並以煙霧錄影確認無捲吸渦流。</li>
  <li>HEPA 掃描須先確認上游 C<sub>up</sub> 均勻度 ±15%，探頭距濾面 ~25 mm、掃速 ≤ 5 cm/s，限值 ≤ 0.01%。</li>
  <li>微粒採樣前每日須測 Zero Count，單點平均值皆須 ≤ Table 1 上限，嚴禁重複採樣洗掉超標點。</li>
  <li>100:1 恢復時間僅測非單向流區，起算濃度須達目標上限 100 倍以上（常見 ≤ 15–20 分鐘）。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-1:2015、ISO 14644-3:2019；NEBB《Certified Testing of Cleanrooms》；IEST-RP-CC006。</p>`,

/* ============================== 週期監測與異常 ============================== */
ops:`
<div class="keys">
  <div><b>依 ISO 14644-2 定週期</b>ISO 5 的微粒常見每 6 個月、ISO 6–8 每 12 個月再驗證一次；有 FMS 連續監測可以依風險調整。</div>
  <div><b>設警戒和行動兩個門檻</b>FMS 要設兩個比法規上限更低的門檻，並定期檢查採樣管氣密、輪流送校探頭。</div>
  <div><b>有變動就要復測</b>換濾網、重打膠、機台進出（Move-in / out）或歲修停機後，都要做局部或全面的再驗證。</div>
</div>

<div class="nums">
  <div class="num"><b>6 / 12 個月</b><span>微粒定期再驗證週期</span><small>ISO 5 每 6 月 / ISO 6–8 每 12 月（ISO 14644-2 / 經驗值）</small></div>
  <div class="num"><b>10–20%</b><span>FMS 備用探頭比例</span><small>用於年度送校輪替避免監測盲窗（經驗值）</small></div>
</div>

<section><h3>ISO 14644-2 風險評估與定期再驗證週期</h3>
<p class="gist">依潔淨等級和製程風險，訂出定期監測和再驗證的週期，並配合 BMS 連續追蹤壓差。</p>
${HV.fig.bars([
  ['ISO 5 微粒再驗證', 6, 'var(--hot)'],
  ['ISO 6–8 微粒再驗證', 12, 'var(--brand)'],
  ['氣流風速 / 風量', 12, 'var(--brand)'],
  ['HEPA 洩漏掃描(ISO6-8)', 24, 'var(--ok)']
],{unit:'個月', label:'無塵室各項目定期再驗證常見週期參考'})}
<details class="more"><summary>展開：ISO 14644-2 定期再驗證週期與業主維運備註表</summary>
<p>交機後進入長期維運階段，依 ISO 14644-2:2015，業主須建立定期監測（Monitoring）與週期性再驗證（Re-classification）計畫，依潔淨度等級與製程風險決定頻率：</p>
<div class="scroll"><table class="stack">
<thead><tr><th>測試項目</th><th>ISO 5 及更嚴等級（參考）</th><th>ISO 6–8（參考）</th><th>業主維運備註</th></tr></thead>
<tbody>
<tr><td><b>微粒濃度再驗證</b></td><td>每 6 個月 <span class="tag">經驗值</span></td><td>每 12 個月 <span class="tag">經驗值</span></td><td>設有連續 FMS 且風險評估通過者，可依品質系統延長或調整</td></tr>
<tr><td><b>壓差梯度確認</b></td><td>連續監測（BMS/FMS）＋每日巡檢</td><td>同左</td><td>確保任何時段氣流方向不逆轉，門禁異常即時發報</td></tr>
<tr><td><b>氣流風速 / 風量</b></td><td>每 12 個月 <span class="tag">經驗值</span></td><td>每 12 個月 <span class="tag">經驗值</span></td><td>配合 FFU 壓損上升確認風機是否已達滿頻無法維持風量</td></tr>
<tr><td><b>HEPA 洩漏掃描</b></td><td>每 12–24 個月或換濾網後</td><td>每 24 個月或換濾網後</td><td>動到濾網本體、壓條或框架即須對該片重掃</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>連續微粒監測（FMS）警報門檻與等速採樣管維護</h3>
<p class="gist">FMS 要設 Alert 和 Action 兩個門檻；定期檢查採樣管有沒有積塵、漏氣，並留 10–20% 備品輪流送校。</p>
<details class="more"><summary>展開：FMS 警戒／行動限、採樣管路維護與感測器校正要點</summary>
<ul>
<li><b>警戒限（Alert Level）與行動限（Action Level）</b>：在關鍵製程區裝設固定式粒子監測系統（FMS），應設定低於 ISO 上限之「警戒限」（觀察趨勢偏移，如人員動線增加或濾網老化預兆）與「行動限」（立即停機調查與排查）。</li>
<li><b>採樣管路定期檢修</b>：固定式 FMS 之不鏽鋼或防靜電採樣管，須定期檢查接頭氣密性與彎曲半徑（避免管內積塵或大微粒沉降造成長期假性低值，誤以為環境很乾淨）。</li>
<li><b>感測器定期校正</b>：線上粒子計數器亦須納入年度校正計畫，建議保留 10–20% 備用探頭進行輪替送校，避免監測盲窗 <span class="tag">經驗值</span>。</li>
</ul>
</details>
</section>

<section><h3>日常壓差、風速與濾網壓損趨勢管理</h3>
<p class="gist">用 BMS 追蹤 MAU 預濾網的壓差和 FFU 群組的轉速電流，在微粒超標之前就換濾網。</p>
<details class="more"><summary>展開：預濾網壓損與 FFU 轉速趨勢預警管理</summary>
<ul>
<li>不要等到微粒超標才換濾網！業主維運團隊應在 BMS 中追蹤「MAU 中效濾網壓差」與「FFU 群組運轉轉速（RPM）或電流」趨勢。</li>
<li>當初/中效預濾網未及時更換時，MAU 風量會大幅衰減導致全室正壓喪失；而當終端 HEPA 接近終壓損時，FFU 即使開到 100% 轉速仍無法維持 0.35–0.45 m/s 面風速。</li>
</ul>
</details>
</section>

<section><h3>跨系統異常與現場故障排查表</h3>
<p class="gist">分清楚是單點還是全室微粒上升、壓差突然下降，或風速下降，就能快速找到是濾網、MAU 還是排氣出問題。</p>
${HV.fig.tree({
  q:'微粒濃度異常升高是全室還是單點？',
  yes:{q:'同時伴隨正壓壓差梯度下降？', yes:{t:'查 MAU 跳機 / 濾網 / 大門未關',sub:'檢查排氣閥位與庫板門封'}, no:{t:'查人員作業或大範圍發塵源',sub:'核對氣流流線與換氣次數'}},
  no:{q:'以攜帶式 OPC 比對探頭讀值仍高？', yes:{t:'局部 HEPA 掃描與管路檢漏',sub:'查濾紙破損、邊框或機台漏氣'}, no:{t:'校正 FMS 探頭與採樣管',sub:'清潔採樣管路並送校更換'}}
},{label:'無塵室維運期微粒與壓差異常排查樹'})}
<details class="more"><summary>展開：五大跨系統異常現象、可能原因與優先排查表</summary>
<div class="scroll"><table class="stack">
<thead><tr><th>異常現象</th><th>可能原因</th><th>業主維運優先排查動作</th></tr></thead>
<tbody>
<tr><td><b>單點微粒數突升</b></td><td>鄰近 HEPA 破損/邊框漏膠、機台排氣管漏氣、人員操作異常</td><td>先核對是否為單一探頭異常（交叉比對便攜式 OPC），再對上方濾網進行局部 PAO 掃描</td></tr>
<tr><td><b>全室微粒同步上升</b></td><td>MAU 跳機或中效濾網阻塞、室內正壓喪失、大門或氣閘未關</td><td>立即檢查 BMS 壓差梯度、MAU 送風量與風門開度、確認門禁互鎖狀態</td></tr>
<tr><td><b>壓差梯度突然下降</b></td><td>製程新增排氣設備、排氣閥被開大、庫板或門封破損</td><td>核對製程排氣總管壓力與閥位、巡檢氣閘門底密封條與穿牆填塞</td></tr>
<tr><td><b>風速下降但壓差正常</b></td><td>FFU 馬達故障/降頻、FFU 上游預濾網積塵阻塞、VFD 參數被改</td><td>檢查 BMS/FFU 群組轉速報警、抽查 Plenum 內預濾網與供電電壓</td></tr>
<tr><td><b>溫濕度局部漂移</b></td><td>機台新增發熱源、冰水閥卡滯、露點溫度失控</td><td>檢查 RCU/DRY COIL 冰水閥開度與溫差，確認感測器是否被新機台熱風直吹</td></tr>
</tbody></table></div>
</details>
</section>

<section><h3>觸發非計畫性再驗證之條件與局部復測邊界</h3>
<p class="gist">動到濾網框架、機台進出，或歲修全斷電後重新啟動，都要依影響範圍做復測。</p>
<div class="trap">
  <div><b>錯誤</b>更換 HEPA 濾網或製程機台 Move-in 變更排氣量後，未做局部復測直接恢復量產。</div>
  <div><b>後果</b>濾框微漏或負壓倒灌未即時發現，造成整批晶圓或產品良率受微粒污染。</div>
  <div><b>正確</b>換濾網必重掃 PAO 與鄰點微粒；機台移入或歲修重啟須完成復歸驗證始得復產。</div>
</div>
<details class="more"><summary>展開：三大非計畫性再驗證觸發條件與復測邊界</summary>
<ul>
<li><b>濾網更換或框架維修</b>：更換任一片終端 HEPA/ULPA 或重新施打膠槽後，至少須對該片濾網執行 PAO 洩漏掃描、面風速量測及鄰近點位微粒複測。</li>
<li><b>製程機台 Move-in / Move-out</b>：大型設備移入/移出、變更排氣量或改變高架地板開孔率後，須對受影響分區執行 At-Rest 壓差、風速與微粒再驗證。</li>
<li><b>重大空調維修或長期停機</b>：MAU/RCU 更換風機、年度歲修全面斷電停機後，重啟須執行自淨運轉（常見 24 小時以上 <span class="tag">經驗值</span>）並依 SOP 進行復歸驗證後方可恢復生產。</li>
</ul>
</details>
</section>

<section><h3>業主接管後的驗證紀錄歸檔與稽核要點</h3>
<p class="gist">初次交機的驗證報告要當作基準，歸檔到 CMMS，並保存原始數據、偏差單和校正證書。</p>
<details class="more"><summary>展開：驗證紀錄歸檔與稽核三大檢查要點</summary>
<ul>
<li>將歷次「初始交機驗證報告（As-Built / At-Rest）」作為黃金基準（Baseline），與日後每次定期再驗證報告並列歸檔於 CMMS 或品質系統中。</li>
<li>稽核時重點檢視：原始數據（Raw Data）是否完整保存、偏差單（Deviation）是否皆有根因分析與複驗簽認、以及歷次儀器校正證書是否在當時測試日期內有效。</li>
</ul>
</details>
</section>

<div class="recall"><p>為何固定式 FMS 粒子監測系統必須定期檢查採樣管氣密與管內積塵？</p><div>若採樣管路接頭漏氣或管徑彎折造成大微粒沉降，會讓 FMS 長期呈現假性低值，誤以為無塵室很乾淨而錯失污染警訊。</div></div>
<div class="recall"><p>哪些非計畫性變動發生後，無塵室必須重新執行局部或全區再驗證？</p><div>① 更換 HEPA/ULPA 或重打膠槽；② 製程機台 Move-in/out 改變排氣量或地板開孔率；③ MAU/RCU 大修或年度歲修全面斷電停機重啟（須自淨 24 小時以上並復歸驗證）。</div></div>

<section class="recap"><h3>這頁要記住的 5 件事</h3>
<ol>
  <li>依 ISO 14644-2 風險評估定再驗證週期（ISO 5 常每 6 月、ISO 6–8 每 12 月），壓差則須連續監測。</li>
  <li>FMS 須設 Alert 與 Action 雙門檻，保留 10–20% 備用探頭輪替送校，並定期檢查採樣管路氣密。</li>
  <li>在 BMS 追蹤 MAU 預濾網壓差與 FFU 轉速電流，提早於正壓或面風速衰減前更換濾網。</li>
  <li>單點微粒突升須先以攜帶式 OPC 交叉確認再局部 PAO 掃描；全室上升與壓差驟降則先查 MAU、大門與排氣。</li>
  <li>換濾網、機台 Move-in/out 或歲修全斷電重啟，皆須完成對應之局部復測或自淨復歸驗證才可恢復生產。</li>
</ol>
</section>
<p class="src">出處：ISO 14644-2:2015、ISO 14644-3:2019；ASHRAE Handbook—HVAC Applications「Clean Spaces」。週期為業界經驗值。</p>`
});
